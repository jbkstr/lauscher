// Lauscher • Wissen (it) – erzeugt von scripts/build-knowledge.py
// Quelle: knowledge/ – nie von Hand bearbeiten!
"use strict";
function renderArrangingReferenceHTML_IT() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Che cos’è l’arrangiamento?</span>
        <span class="k-ratio-chip">Bozza → brano completo</span>
      </div>
      <h4>L’arte di trasformare un’idea musicale in un universo sonoro vivo</h4>
      <p>
        Se la <strong>composizione</strong> è il progetto di una canzone (melodia, accordi base e testo), l’<strong>arrangiamento</strong> è tutta la sua architettura, l’illuminazione e la tavolozza dei colori: <em>Chi suona cosa, in quale momento, in quale ottava, con quale ritmo, quale dinamica e quale timbro?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Strumentazione &amp; timbri</strong>
          Scegliere quali strumenti o voci portano la melodia, il basso, il tappeto armonico e il ritmo, e come si fondono i loro timbri.
        </div>
        <div class="physics-fact-item">
          <strong>Forma &amp; drammaturgia</strong>
          Costruire l’arco emotivo da un’intro intima fino al ritornello, al bridge e al finale.
        </div>
        <div class="physics-fact-item">
          <strong>Registri &amp; voicing</strong>
          Distribuire le note dal grave profondo agli acuti cristallini così che ogni strumento respiri senza impastare l’insieme.
        </div>
        <div class="physics-fact-item">
          <strong>Dialogo, tessitura &amp; pause</strong>
          Decidere quando suonano tutti (<em>tutti</em>), quando uno strumento risponde nelle pause del canto e quando il vuoto crea il brivido.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Funzione &amp; impieghi</span>
        <span class="k-ratio-chip">Perché arrangiare?</span>
      </div>
      <h4>A cosa serve un arrangiamento e quando si usa?</h4>
      <p>
        La stessa canzone con gli stessi quattro accordi può diventare una <strong>ballad intima per pianoforte</strong>, un <strong>brano funk travolgente</strong>, un <strong>coro a cappella a quattro voci</strong> oppure un <strong>affresco orchestrale da cinema</strong>:
      </p>
      <ul class="article-steps-list">
        <li><strong>1. Guidare l’attenzione dell’orecchio:</strong> L’orecchio umano segue in modo cosciente solo <strong>2 o 3 piani sonori simultanei</strong>. Un buon arrangiamento lascia libero il registro medio per la voce o la melodia principale.</li>
        <li><strong>2. Tradurre l’emozione e lo stile:</strong> I tappeti d’archi portano calore e ampiezza, gli ottoni brevi danno impatto e una chitarra acustica crea intimità.</li>
        <li><strong>3. Evitare la fatica d’ascolto:</strong> Se tutti gli strumenti suonano fin dalla prima battuta, l’orecchio si satura subito. Aggiungere e togliere strati mantiene coinvolgenti ogni strofa e ogni ritornello.</li>
        <li><strong>4. Adattare la musica a un organico reale:</strong> Band, quartetto d’archi, coro SATB, big band o pianoforte solo: l’arrangiamento modella la scrittura sulle tessiture e sui musicisti presenti.</li>
        <li><strong>5. Curare le transizioni:</strong> Fill di batteria, discese di basso, crescendo e pause nette (<em>break</em>) collegano le sezioni con fluidità.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. I 4 piani sonori</span>
        <span class="k-ratio-chip">Ripartizione dei ruoli</span>
      </div>
      <h4>I 4 strati fondamentali di un arrangiamento nitido</h4>
      <ul class="k-physics-list">
        <li><strong>1. Primo piano (lead / melodia):</strong> Voce o strumento solista che racconta la storia principale.</li>
        <li><strong>2. Fondamenta (basso &amp; groove):</strong> Il basso posa la fondamentale armonica mentre batteria e percussioni ancorano la pulsazione.</li>
        <li><strong>3. Tappeto armonico (pad &amp; comping):</strong> Archi tenuti, cori, organo o accordi ritmici di chitarra/pianoforte al centro dello spettro.</li>
        <li><strong>4. Controcanto &amp; abbellimenti (fill):</strong> Piccole risposte melodiche inserite esattamente quando la melodia principale prende fiato.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Bozza nuda (melodia &amp; basso)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. Arrangiamento completo a 4 strati</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Registri &amp; voicing</span>
        <span class="k-ratio-chip">Chiarezza vs. impasto confuso</span>
      </div>
      <h4>Perché alcuni arrangiamenti suonano nitidi e altri fangosi</h4>
      <ul class="k-physics-list">
        <li><strong>La legge degli armonici (ampio in basso, stretto in alto):</strong> Sotto il <code>Do3 (C3)</code>, le terze strette sporcano il registro grave (<em>Low-Interval Limit</em>). Riserva i bassi a fondamentali, quinte e ottave, e colloca terze, settime ed estensioni nel registro medio e acuto.</li>
        <li><strong>Posizione stretta vs. posizione lata (drop-2):</strong> Abbassare di un’ottava la seconda nota dall’alto di un accordo stretto apre all’istante lo spazio sonoro.</li>
        <li><strong>Complementarità ritmica:</strong> Abbina valori lunghi (tappeti) a motivi brevi e precisi per evitare il mascheramento.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Confuso: terze strette nel grave</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Nitido: voicing aperto ben distribuito</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Dinamica &amp; dialogo</span>
        <span class="k-ratio-chip">Call &amp; response • drop</span>
      </div>
      <h4>Mantenere vivo l’interesse dall’inizio alla fine</h4>
      <ul class="article-steps-list">
        <li><strong>Call &amp; response (domanda / risposta):</strong> L’accompagnamento risponde nelle pause della voce principale.</li>
        <li><strong>Moto contrario &amp; controcanto:</strong> Una seconda linea melodica scende quando la melodia sale, oppure si muove durante una nota tenuta.</li>
        <li><strong>La forza del togliere (il «drop»):</strong> Togliere all’improvviso quasi tutti gli strumenti per una battuta crea spesso più impatto che aggiungere.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Call &amp; response (domanda / risposta)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Contrappunto per moto contrario</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Riarmonizzazione &amp; checklist</span>
        <span class="k-ratio-chip">Stesse note, altro colore</span>
      </div>
      <h4>Cambiare tutta l’emozione senza toccare una sola nota della melodia</h4>
      <p>
        La <strong>riarmonizzazione</strong> lascia intatta la melodia sostituendo gli accordi sottostanti (ad es. <code>Fmaj7 – Fm6 – Am9</code> al posto di un semplice <code>Do – Sol – Do</code>).
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Melodia su accordi semplici (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ La stessa melodia riarmonizzata in stile cinema</button>
      </div>
      <div class="k-meta-box">
        <div><strong>5 domande chiave per i tuoi arrangiamenti:</strong></div>
        <div>1. <strong>Chi ha la parola?</strong> Un solo elemento principale in primo piano alla volta.</div>
        <div>2. <strong>Dove sono i respiri?</strong> Colloca le risposte nelle pause del canto.</div>
        <div>3. <strong>Il grave è pulito?</strong> Niente terze strette sotto il <code>Do3 (C3)</code>.</div>
        <div>4. <strong>Strofa e ritornello contrastano davvero?</strong> Gioca con l’estensione delle ottave e la densità.</div>
        <div>5. <strong>La prova del tasto Mute:</strong> Se silenziare una traccia non toglie nulla al brano, dalle un ruolo vero oppure eliminala!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">Vai a Orchestre &amp; ensemble →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">Vai a Cadenze &amp; armonia →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">Vai a Fisica &amp; armonici →</button>
      </div>
    </article>
  `;
}
function renderCircleOfFifthsTheoryHTML_IT() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. L’idea chiave</span>
        <span class="k-ratio-chip">3:2 • 12 tonalità</span>
      </div>
      <h4>Che cos’è il circolo delle quinte e perché è un cerchio?</h4>
      <p>
        Subito dopo l’ottava (<code>2:1</code>), la <strong>quinta giusta (3:2)</strong> è il legame acustico più potente della musica. Salendo di quinta in quinta da <strong>Do</strong> (<code>Do → Sol → Re → La → Mi → Si → Fa♯…</code>), ogni passo alza una sola nota per creare la sensibile successiva, aggiungendo <strong>un diesis (♯)</strong> in senso orario. Scendendo per quinte (cioè salendo per <strong>quarte</strong>: <code>Do → Fa → Si♭ → Mi♭ → La♭ → Re♭ → Sol♭</code>), il colore si ammorbidisce a ogni passo e si aggiunge <strong>un bemolle (♭)</strong> in senso antiorario.
      </p>
      <p>
        Dopo 6 passi in ciascuna direzione, il lato dei diesis e quello dei bemolli si incontrano a <strong>ore 6 (Fa♯ / Sol♭)</strong>, dove nel temperamento equabile 6 diesis e 6 bemolli cadono esattamente sugli stessi tasti del pianoforte. Dopo 12 quinte torni a Do (<strong>enarmonia</strong>). Invece di memorizzare 12 scale isolate, hai una sola bussola musicale!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Senso orario (+1 ♯) • quinte ascendenti</h5>
          <p><code>Do → Sol → Re → La → Mi → Si → Fa♯</code><br>La brillantezza sale passo dopo passo. Ordine dei diesis: <code>Fa♯ – Do♯ – Sol♯ – Re♯ – La♯ – Mi♯</code> (<em>Fa – Do – Sol – Re – La – Mi – Si</em>).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Senso antiorario (+1 ♭) • quarte ascendenti</h5>
          <p><code>Do → Fa → Si♭ → Mi♭ → La♭ → Re♭ → Sol♭</code><br>Il colore si scalda e si distende. Ordine inverso dei bemolli: <code>Si♭ – Mi♭ – La♭ – Re♭ – Sol♭ – Do♭</code> (<em>Si – Mi – La – Re – Sol – Do – Fa</em>).</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. Istruzioni per l’uso</span>
            <span class="k-ratio-chip">Logica dell’orologio</span>
          </div>
          <h4>Leggere e usare la ruota in 20 secondi</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Anello esterno = maggiore, anello interno = relativa minore:</strong> Ogni spicchio abbina una tonalità maggiore alla sua <strong>relativa minore</strong> proprio sotto (<code>Do / Lam</code>, <code>Sol / Mim</code>, <code>Re / Sim</code>…). Entrambe condividono esattamente <em>le stesse 7 note e la stessa armatura di chiave</em>: il minore sposta semplicemente il centro 3 semitoni più in basso (6° grado / <em>La</em>).</li>
          <li><strong>Il trucco lampo per i diesis:</strong> Guarda l’<em>ultimo diesis</em> in chiave e sali di <strong>un semitono</strong>: ecco la tua tonica maggiore! (ad es. 2 diesis <code>Fa♯, Do♯</code> → un semitono sopra <code>Do♯</code> = <strong>Re maggiore</strong>).</li>
          <li><strong>Il trucco lampo per i bemolli:</strong> Il <em>penultimo bemolle</em> in chiave dà direttamente il nome alla tonalità maggiore! (ad es. 3 bemolli <code>Si♭, Mi♭, La♭</code> → il penultimo è <strong>Mi♭ maggiore</strong>; solo <code>1♭ = Fa maggiore</code> si ricorda così com’è).</li>
          <li><strong>Leggere sinistra, centro e destra come una bussola:</strong> Ogni casella scelta vale <code>I</code> (tonica). La vicina di sinistra è sempre la <strong>sottodominante (IV)</strong> e la vicina di destra è sempre la <strong>dominante (V)</strong>!</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. Un superpotere musicale</span>
            <span class="k-ratio-chip">Applicazioni concrete</span>
          </div>
          <h4>Cosa cambia appena padroneggi il circolo?</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. Mappa istantanea degli accordi di una tonalità</strong>
            Osserva i 3 spicchi illuminati sopra: la tonica e le sue due vicine immediate riuniscono i <strong>6 accordi diatonici principali</strong> della tonalità (<code>IV – I – V</code> all’esterno + <code>ii – vi – iii</code> all’interno)! Migliaia di successi pop, rock e folk stanno tutti in questa sola fetta di torta.
          </div>
          <div class="physics-fact-item">
            <strong>2. Trasportare senza calcoli mentali</strong>
            Troppo acuto per cantare? Ruota questo blocco di 3 spicchi lungo l’orologio: tutti i rapporti restano identici (<code>I–V–vi–IV</code> in Do diventa di un passo <code>Sol–Re–Mim–Do</code> oppure, a sinistra, <code>Fa–Do–Rem–Si♭</code>).
          </div>
          <div class="physics-fact-item">
            <strong>3. Modulazioni morbide &amp; colpi di scena</strong>
            Due caselle vicine differiscono per <strong>una sola nota</strong> (6 note in comune su 7!), offrendo modulazioni fluide tra strofa e ritornello. Attraversare il circolo fino al lato opposto (6 passi / tritono) rinnova quasi tutte le note per il massimo effetto drammatico.
          </div>
          <div class="physics-fact-item">
            <strong>4. Orecchio armonico &amp; lettura più rapidi</strong>
            Nota come le fondamentali delle celebri progressioni jazz e pop (<code>iii – vi – ii – V – I</code>) avanzino <em>in senso antiorario</em> passo dopo passo sulla ruota (<code>Mi → La → Re → Sol → Do</code>)! Il tuo orecchio anticipa geometricamente la fondamentale successiva.
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. Esercizi pratici</span>
            <span class="k-ratio-chip">Suonare &amp; ascoltare</span>
          </div>
          <h4>4 modi concreti per esercitarti con il circolo</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Uscire dal duo «Do &amp; Sol»:</strong> Prendi qualsiasi frase, scala o progressione e spostala di un passo in senso orario ogni giorno (<code>Do → Sol → Re → La</code>) oppure lungo le tonalità dei fiati (<code>Fa → Si♭ → Mi♭ → La♭</code>). In 12 giorni avrai esplorato l’intero manico o tutta la tastiera.</li>
          <li><strong>Ascoltare le progressioni per quinte (<code>vi–ii–V–I</code>):</strong> Torna indietro passo passo verso ore 12: ogni accordo agisce come una mini-dominante attratta dallo spicchio successivo! Premi il pulsante qui sotto per sentire questa gravità magnetica in Do maggiore.</li>
          <li><strong>Prendere in prestito un colore vicino (dominanti secondarie):</strong> In Do maggiore vuoi più slancio prima di <code>Sol (V)</code>? Prendi in prestito il <code>Fa♯</code> dalla vicina di destra per trasformare il minore <code>ii (Rem)</code> in un luminoso <strong>Re7 (V/V)</strong> che punta dritto a Sol.</li>
          <li><strong>Mettere a confronto calore e slancio luminoso:</strong> Girare a sinistra sulla ruota (<code>I → IV → ♭VII</code>) dona una base soul e ben piantata; salire a destra (<code>I → V → V/V</code>) infonde slancio e luminosità.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ Ascolta la gravità del circolo (Lam–Rem–Sol7–Do)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ Ascolta lo slancio orario (Do–Re (V/V)–Sol–Do)</button>
        </div>
      </div>
    </details>
  `;
}
function renderInstrumentModuleHTML_IT(refKey) {
  const mod = INSTRUMENT_MODULES_DATA_IT[refKey];
  if (!mod) return "";

  const introCard = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${mod.intro.tagClass}">${mod.intro.tag}</span>
        <span class="k-ratio-chip">${mod.intro.chip}</span>
      </div>
      <h4>${mod.intro.heading}</h4>
      <p>${mod.intro.body}</p>
    </article>
  `;

  const itemCards = mod.items.map(item => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${item.tagClass}">${item.tag}</span>
        <span class="k-ratio-chip">${item.role.split("&")[0].trim()}</span>
      </div>
      <h4>${item.name}</h4>
      <div class="inst-meta-row">
        <span class="inst-meta-pill">Estensione: ${item.range}</span>
        <span class="inst-meta-pill">${item.tuning}</span>
      </div>
      <p><strong>Funzione:</strong> ${item.role}</p>
      <p>${item.desc}</p>
      ${item.demos && item.demos.length ? `
        <div class="k-btn-row">
          ${item.demos.map(d => `<button class="btn-tool" data-play-inst="true" data-style="${d.style}" data-notes="${d.notes}" data-dur="${d.dur}" data-step="${d.step}">▶ ${d.label}</button>`).join("")}
        </div>
      ` : ""}
    </article>
  `).join("");

  const extraCard = mod.extraBox ? `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Tecnica &amp; consigli d’ascolto</span>
        <span class="k-ratio-chip">Per approfondire</span>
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
function getIntervalNamingGuideHTML_IT() {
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
}
function renderKeysReferenceHTML_IT(circleFilter = "all") {
  const list = KEYS_CIRCLE_DATA_IT.filter(k => circleFilter === "all" || k.group === circleFilter);

  const theoryIntro = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Concetto base</span>
        <span class="k-ratio-chip">Tonalità &amp; armature di chiave</span>
      </div>
      <h4>Scala vs. tonalità: che cosa fa davvero una tonalità?</h4>
      <p>
        Una <strong>scala</strong> non è altro che una lista ordinata di altezze (ad es. Do–Re–Mi–Fa–Sol–La–Si–Do). Una <strong>tonalità</strong> descrive l’intero <em>sistema di gravità magnetica</em> attorno a un centro: stabilisce il punto di riposo (<strong>tonica / fondamentale</strong>), il colore (<strong>maggiore</strong> luminoso vs. <strong>minore</strong> profondo) e le alterazioni permanenti tramite l’<strong>armatura di chiave</strong> (♯ o ♭).
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Perché esistono le armature di chiave?</strong>
          Ogni scala maggiore richiede esattamente lo stesso schema di distanze: <code>T – T – S – T – T – T – S</code> (semitoni tra 3–4 e 7–8). Se si parte da <code>Sol</code> invece che da Do, il 7° grado (<code>Fa</code>) risulta troppo basso: bisogna alzarlo a <code>Fa♯</code> per ritrovare la sensibile!
        </div>
        <div class="physics-fact-item">
          <strong>Armatura di chiave vs. alterazione transitoria</strong>
          L’<strong>armatura di chiave</strong>, posta subito accanto alla chiave, vale per tutto il brano. Un’<strong>alterazione transitoria</strong> (accidentale) nel mezzo di una battuta vale solo fino alla stanghetta successiva, per una sfumatura passeggera.
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>Esplora con gli occhi &amp; l’orecchio:</strong> Apri la ruota interattiva del circolo delle quinte con accordi e modulazioni dal vivo.</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Apri il circolo delle quinte →</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Logica del circolo delle quinte</span>
        <span class="k-ratio-chip">3:2 → 12 tonalità</span>
      </div>
      <h4>Perché le 12 tonalità formano un orologio perfetto</h4>
      <p>
        Subito dopo l’ottava (2:1), la <strong>quinta giusta (3:2)</strong> è il legame armonico più forte della musica. Procedi in senso orario per quinte ascendenti (<code>Do → Sol → Re → La → Mi → Si → Fa♯</code>): ogni passo aggiunge un nuovo <strong>diesis (♯)</strong>. Procedi in senso antiorario per quarte ascendenti (<code>Do → Fa → Si♭ → Mi♭ → La♭ → Re♭ → Sol♭</code>): ogni passo aggiunge un nuovo <strong>bemolle (♭)</strong>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Senso orario: tonalità con i diesis (♯)</h5>
          <p><strong>Ordine delle tonalità:</strong> <em>Sol, Re, La, Mi, Si, Fa♯</em>.<br><strong>Ordine dei diesis:</strong> <code>Fa♯ – Do♯ – Sol♯ – Re♯ – La♯ – Mi♯</code> (<em>Fa Do Sol Re La Mi Si</em>: l’ultimo diesis è sempre la sensibile, un semitono sotto la tonica!).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Senso antiorario: tonalità con i bemolli (♭)</h5>
          <p><strong>Ordine delle tonalità:</strong> <em>Fa, Si♭, Mi♭, La♭, Re♭, Sol♭</em>.<br><strong>Ordine dei bemolli:</strong> <code>Si♭ – Mi♭ – La♭ – Re♭ – Sol♭ – Do♭</code> (<em>Si Mi La Re Sol Do Fa</em>). Trucco: il <strong>penultimo bemolle</strong> dà il nome alla tonalità maggiore!</p>
        </div>
      </div>
      <p class="k-tip"><strong>Comma pitagorico &amp; enarmonia:</strong> Impilare 12 quinte pure 3:2 supera 7 ottave di circa 23,5 cent (il <em>comma pitagorico</em>). Il <strong>temperamento equabile moderno</strong> distribuisce questa microdifferenza sulle 12 quinte, così <code>Fa♯ maggiore</code> (6♯) e <code>Sol♭ maggiore</code> (6♭) cadono esattamente sugli stessi tasti del pianoforte.</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. Atlante completo delle 12 tonalità</h2>
    </div>

    <div class="k-filter-row" aria-label="Filtra le tonalità per armatura di chiave">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">Tutte le 12 tonalità</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">Do / Lam (0 alt.)</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">Diesis (♯)</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">Bemolli (♭)</button>
    </div>
  `;

  const keyCards = list.map(k => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${k.group === "neutral" ? "tag-sage" : k.group === "sharp" ? "tag-peach" : "tag-lilac"}">${k.sigBadge}</span>
        <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
      </div>
      <h4>${k.majorName} &amp; relativa ${k.minorName}</h4>
      <p><strong>Armatura di chiave:</strong> ${k.accidentalList}</p>
      <p><strong>Accordi diatonici:</strong> <code>${k.chords}</code></p>
      <p class="k-tip">${k.instrumentTip}</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ Cadenza ${k.majorName.split(" ")[0]} magg.</button>
        <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName}</button>
      </div>
    </article>
  `).join("");

  const extraSections = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. I 3 volti del minore</span>
        <span class="k-ratio-chip">Perché esistono 3 scale minori</span>
      </div>
      <h4>Minore naturale, armonica &amp; melodica (in La minore)</h4>
      <p>
        Mentre il maggiore mantiene un’unica forma, la musica in minore usa tre varianti complementari perché al minore naturale manca una sensibile a un semitono dalla tonica (<code>Sol → La</code> è un tono intero, meno incisivo di <code>Sol♯ → La</code>):
      </p>
      <ul class="k-physics-list">
        <li><strong>Minore naturale (eolia):</strong> Riprende esattamente l’armatura della sua relativa maggiore (<code>La–Si–Do–Re–Mi–Fa–Sol–La</code>). Folk, autentica e scorrevole.</li>
        <li><strong>Minore armonica:</strong> Alza il 7° grado (<code>Sol → Sol♯</code>) così che il V grado diventi una vera <strong>dominante maggiore (Mi7)</strong>. Crea un intervallo espressivo di 3 semitoni tra <code>Fa</code> e <code>Sol♯</code>.</li>
        <li><strong>Minore melodica:</strong> Addolcisce quel salto per chi canta alzando anche il 6° grado in salita (<code>Fa → Fa♯, Sol → Sol♯</code>); la musica classica di solito scende di nuovo in minore naturale, mentre il jazz mantiene la forma alterata in entrambi i sensi.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ La minore naturale</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ La minore armonica</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ La minore melodica</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Relazioni tra tonalità &amp; modulazioni</span>
        <span class="k-ratio-chip">Cambiare tonalità</span>
      </div>
      <h4>Come dialogano le tonalità &amp; come modulano con naturalezza</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Relativa minore / maggiore (3 semitoni di distanza)</strong>
          Condividono esattamente le stesse note e la stessa armatura di chiave: <code>Do maggiore ↔ La minore</code>, <code>Sol maggiore ↔ Mi minore</code>. Passare da un centro all’altro suona naturale e immediato.
        </div>
        <div class="physics-fact-item">
          <strong>Omonima maggiore / minore (stessa tonica)</strong>
          Mantengono la stessa tonica ma scambiano maggiore e minore: <code>Do maggiore ↔ Do minore</code> (3 bemolli di differenza!). Regala svolte teatrali come la celebre «terza piccarda».
        </div>
        <div class="physics-fact-item">
          <strong>Tonalità vicine (adiacenti sul circolo)</strong>
          Le vicine a un passo in senso orario o antiorario (<code>Do maggiore ↔ Sol</code> o <code>Fa</code>) differiscono per una sola nota. Gli accordi perno (come <code>Lam</code>) assicurano passaggi impercettibili.
        </div>
        <div class="physics-fact-item">
          <strong>Medianti cromatiche &amp; modulazione di un tono</strong>
          Scivolare di una terza (<code>Do → La♭</code> o <code>Mi</code>) cambia più alterazioni di colpo per un effetto cinematografico immediato, mentre una salita diretta di un semitono o di un tono nell’ultimo ritornello moltiplica l’energia.
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ Omonime Do ↔ Dom</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ Mediante Do → La♭ → Do</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. Strumenti traspositori &amp; colore delle tonalità</span>
        <span class="k-ratio-chip">Pratica d’insieme</span>
      </div>
      <h4>Perché i fiati non leggono la stessa armatura del pianoforte</h4>
      <p>
        Mentre pianoforte, archi e flauto leggono in <strong>Do (suono reale)</strong>, molti strumenti a fiato traspositori sono costruiti così per permettere le stesse diteggiature da un taglio all’altro:
      </p>
      <ul class="k-physics-list">
        <li><strong>Strumenti in Si♭ (tromba, clarinetto, sax tenore):</strong> Un <code>Do</code> scritto suona come un <code>Si♭</code> reale (una seconda maggiore più grave per tromba e clarinetto; nel sax tenore un’ottava in più: una nona maggiore). Quando il gruppo suona in <code>Si♭ maggiore (2♭)</code>, la tromba legge tranquillamente in <code>Do maggiore (0 alterazioni)</code>!</li>
        <li><strong>Strumenti in Mi♭ (sax contralto, sax baritono):</strong> Un <code>Do</code> scritto suona come un <code>Mi♭</code> reale (una sesta maggiore sotto nel sax contralto; nel baritono un’ottava in più). Quando l’ensemble suona in <code>Mi♭ maggiore (3♭)</code>, il sax contralto legge in <code>Do maggiore</code>.</li>
        <li><strong>Strumenti in Fa (corno francese, corno inglese):</strong> Un <code>Do</code> scritto suona una quinta giusta più grave, come un <code>Fa</code> reale.</li>
      </ul>
      <p class="k-tip"><strong>«Carattere» delle tonalità:</strong> Prima del temperamento equabile, le disuguaglianze d’accordatura davano a ogni tonalità un sapore proprio (<em>Re♭</em> vellutato, <em>Re</em> brillante). Oggi le 12 tonalità condividono le stesse proporzioni matematiche, ma gli strumenti reali continuano a colorare ogni tonalità con le corde a vuoto, la risonanza del canneggio e la tessitura vocale.</p>
    </article>
  `;

  return theoryIntro + `<div class="knowledge-list">${keyCards}</div>` + extraSections;
}
function renderModesReferenceHTML_IT(familyFilter = "all") {
  const list = MODES_ENCYCLOPEDIA_IT.filter(m => familyFilter === "all" || m.family === familyFilter);

  const introHeader = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Principio fondamentale</span>
        <span class="k-ratio-chip">Relativo vs. parallelo</span>
      </div>
      <h4>Che cos’è esattamente un modo?</h4>
      <p>
        Un <strong>modo</strong> nasce quando si usano esattamente le stesse note ma si sceglie un’altra nota come <strong>centro di riposo (tonica)</strong>. Resta solo sui tasti bianchi del pianoforte (le note di Do maggiore) e ogni punto di partenza disegna una nuova sequenza di toni e semitoni: parti da <code>Re</code> per il <em>dorico</em>, <code>Mi</code> per il <em>frigio</em>, <code>Fa</code> per il <em>lidio</em>, <code>Sol</code> per il <em>misolidio</em>, <code>La</code> per l’<em>eolio</em> o <code>Si</code> per il <em>locrio</em>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. Approccio relativo (stessi tasti)</h5>
          <p>Pratico sulla tastiera: «Re dorico usa gli stessi tasti di Do maggiore». All’inizio inganna di più l’orecchio, perché Do continua ad attirarlo.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. Approccio parallelo (stessa fondamentale!)</h5>
          <p><strong>La chiave dell’ascolto:</strong> suona tutti i 7 modi partendo da <code>Do</code>! Una sola nota distintiva rivela subito il colore del modo (ad es. <code>Do → Fa♯</code> = lidio, <code>Do → Si♭</code> = misolidio).</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Lo spettro di luminosità modale</span>
        <span class="k-ratio-chip">Chiaro → scuro</span>
      </div>
      <h4>Ordinati dal più luminoso al più scuro (secondo il circolo delle quinte)</h4>
      <p>
        Ordina i 7 modi ecclesiastici dal più radioso al più cupo anziché per gradi 1–7: a ogni passo, <strong>una sola nota scende di un semitono</strong>, esattamente nell’ordine del circolo delle quinte:
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. Lidio (♯4)</span>
        <span class="mode-spec-chip">2. Ionico</span>
        <span class="mode-spec-chip">3. Misolidio (♭7)</span>
        <span class="mode-spec-chip">4. Dorico (♭3, ♭7)</span>
        <span class="mode-spec-chip">5. Eolio (+♭6)</span>
        <span class="mode-spec-chip">6. Frigio (+♭2)</span>
        <span class="mode-spec-chip is-dark">7. Locrio (+♭5)</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="Filtra i modi">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">Tutti (9)</button>
      <button class="k-filter-pill ${familyFilter === "major" ? "active" : ""}" aria-pressed="${familyFilter === "major"}" data-mfilter="major">Famiglia maggiore (3)</button>
      <button class="k-filter-pill ${familyFilter === "minor" ? "active" : ""}" aria-pressed="${familyFilter === "minor"}" data-mfilter="minor">Famiglia minore (4)</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">Varianti minori (2)</button>
    </div>
  `;

  const cards = list.map(m => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${m.family === "major" ? "tag-peach" : m.family === "minor" ? "tag-lilac" : "tag-sage"}">${m.familyLabel} • ${m.brightness}</span>
        <span class="k-ratio-chip">${m.formula}</span>
      </div>
      <h4>${m.name} (esempio su ${m.rootLabel})</h4>
      <p class="k-char">${m.stammton}</p>
      <p><strong>Nota caratteristica:</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>Struttura:</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
      <p>${m.desc}</p>
      <p>${m.usage}</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-mode-scale="${m.id}">▶ Scala (${m.rootLabel})</button>
        <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ Loop: ${m.vamp}</button>
      </div>
    </article>
  `).join("");

  const tipsCard = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Composizione &amp; armonia modale</span>
        <span class="k-ratio-chip">Mantenere il centro modale</span>
      </div>
      <h4>Scrivere in modo modale senza ricadere involontariamente nel maggiore</h4>
      <ul class="k-physics-list">
        <li><strong>Evita il tritono della scala madre:</strong> Nelle note di Do maggiore, <code>Fa</code> e <code>Si</code> formano il tritono di Sol7, che trascina subito l’orecchio verso Do. Stai componendo in Re dorico o Sol misolidio? Evita di insistere su Sol7 → Do per proteggere il centro del modo.</li>
        <li><strong>Appoggiati su loop di due accordi:</strong> Al posto di lunghe cadenze funzionali, fai respirare il brano tra la tonica e l’accordo vicino che contiene la <strong>nota caratteristica</strong> (ad es. <code>Dom – Fa</code> in Do dorico fa brillare il <code>La</code> luminoso).</li>
        <li><strong>Ancora il brano con un bordone (pedale):</strong> Tenere una quinta vuota al basso fissa all’istante il centro modale: ogni intervallo caratteristico risalta subito al di sopra.</li>
      </ul>
    </article>
  `;

  return introHeader + `<div class="knowledge-list">${cards}</div>` + tipsCard;
}
function renderNotationReferenceHTML_IT() {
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
        <span class="k-card-tag tag-peach">1. Il pentagramma a 5 linee</span>
        <span class="k-ratio-chip">Linee &amp; spazi</span>
      </div>
      <h4>Come la musica diventa leggibile sulla carta</h4>
      <p>
        Lo spartito funziona come un sistema di coordinate: l’<strong>asse verticale</strong> rappresenta l’altezza (più in alto = più acuto, più in basso = più grave) e l’<strong>asse orizzontale</strong> fa scorrere il tempo da sinistra a destra.
      </p>
      <ul class="k-physics-list">
        <li><strong>Conta sempre dal basso verso l’alto:</strong> Un pentagramma ha <strong>5 linee</strong> (dalla 1ª in basso alla 5ª in alto) e <strong>4 spazi</strong> tra di esse.</li>
        <li><strong>Alternanza linea – spazio:</strong> Passare da una linea allo spazio vicino equivale sempre a salire o scendere di <strong>un solo gradino diatonico</strong> (<code>C → D → E → F → G → A → B</code> / da Do a Si).</li>
        <li><strong>Perché la chiave è indispensabile:</strong> Senza chiave, le linee restano mute: è la chiave che fissa una <em>nota di riferimento precisa</em> su una delle linee.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Nomi delle note &amp; ottave</span>
        <span class="k-ratio-chip" dir="ltr">C3 • C4 • C5</span>
      </div>
      <h4>Quale do? Numeri d’ottava &amp; do centrale</h4>
      <p>
        Le sette note <code>do re mi fa sol la si</code> (<code>C D E F G A B</code>) si ripetono su tutta la tastiera. Il nome da solo indica quindi <em>quale</em> tasto del modello si intende, ma non <em>dove</em> si trova. Con il numero d’ottava si individua un solo tasto: <code>C4</code> non è un do qualsiasi, ma il do centrale del pianoforte.
      </p>
      <ul class="k-physics-list">
        <li><strong>Ogni ottava inizia dal do:</strong> ogni numero va da <code>do</code> a <code>si</code> e cambia solo al do successivo. Il si subito <em>sotto</em> <code>C4</code> è quindi <code>B3</code>.</li>
        <li><strong>Notazione scientifica (internazionale):</strong> il do centrale è <code>C4</code>, il la del diapason <code>A4</code> = 440 Hz. Un’ottava sopra: <code>C5</code>, un’ottava sotto: <code>C3</code>. Il pianoforte va da <code>A0</code> a <code>C8</code>.</li>
        <li><strong>Attenzione alla numerazione italiana:</strong> nella tradizione italiana si conta spesso un’ottava più in basso. Il do centrale si chiama <em>do3</em> e il la del diapason <em>la3</em>. <code>C4</code> e <em>do3</em> sono quindi lo stesso tasto.</li>
        <li><strong>Notazione tedesca (Helmholtz):</strong> maiuscole, minuscole e apici. <code>C</code> (ottava grande) = C2, <code>c</code> (ottava piccola) = C3, <code>c'</code> = C4, <code>c''</code> = C5, <code>c'''</code> = C6. Più in basso: <code>C₁</code> (controttava, = C1) e <code>C₂</code> (= C0). I nomi derivano dall’antica intavolatura d’organo tedesca, dove si tracciava una lineetta sopra la lettera per ogni ottava più acuta.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>Chiave di basso: C2, C3, C4</h5>
          <p>Tre do a distanza d’ottava: <code>C2</code> sul 2° taglio addizionale sotto, <code>C3</code> nel 2° spazio e <code>C4</code> sul 1° taglio addizionale sopra.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C2</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ C3</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>Chiave di violino: C4, C5, C6</h5>
          <p>La chiave di violino prosegue: <code>C4</code> sul 1° taglio addizionale sotto, <code>C5</code> nel 3° spazio e <code>C6</code> sul 2° taglio addizionale sopra.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ C5</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ C6</button>
          </div>
        </div>
      </div>
      <p><strong>Tutte le ottave del pianoforte a colpo d’occhio:</strong></p>
      <ul class="k-physics-list">
        <li><strong>Ottava 0</strong> (<code>C₂ – B₂</code>): solo i tre tasti più gravi del pianoforte, a partire da <code>A0</code> (27,5 Hz).</li>
        <li><strong>Ottava 1</strong> (controttava, <code>C₁ – B₁</code>): i bassi più profondi, ad es. il <code>E1</code> grave di contrabbasso e basso elettrico (41 Hz).</li>
        <li><strong>Ottava 2</strong> (ottava grande, <code>C – B</code>): ad es. la corda do del violoncello e il mi grave (<code>E2</code>) della chitarra.</li>
        <li><strong>Ottava 3</strong> (ottava piccola, <code>c – b</code>): il cuore delle voci maschili; la nota più grave del violino è <code>G3</code>.</li>
        <li><strong>Ottava 4</strong> (<code>c' – b'</code>): il do centrale e il la del diapason <code>A4</code> = 440 Hz.</li>
        <li><strong>Ottava 5</strong> (<code>c'' – b''</code>): voci femminili acute, flauto e violino.</li>
        <li><strong>Ottava 6</strong> (<code>c''' – b'''</code>): ottavino e sopracuti del soprano – la Regina della Notte sale fino al <code>F6</code>.</li>
        <li><strong>Ottava 7</strong> (<code>c'''' – b''''</code>), sopra la quale resta solo il <code>C8</code>, il tasto più acuto del pianoforte.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>In questa app:</strong> i nomi sotto le note seguono l’impostazione «Sistema di notazione» nelle impostazioni dell’app: «Internazionale» mostra <code>C4</code>, <code>F♯5</code>, <code>B2</code>; «Tedesca» mostra <code>c'</code>, <code>fis''</code>, <code>H</code>.</div>
        <div><strong>Attenzione con tastiere &amp; DAW:</strong> alcuni programmi e strumenti (ad es. Ableton Live o le tastiere Yamaha) chiamano il do centrale <code>C3</code> invece di <code>C4</code>. Il numero MIDI è univoco: il do centrale è sempre la nota 60.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Le 3 chiavi principali (e chiavi speciali)</span>
        <span class="k-ratio-chip">Sol • Fa • Do (3° rigo)</span>
      </div>
      <h4>Tre sguardi sulla stessa tastiera</h4>
      <p>
        La linea evidenziata in arancione indica il <strong>punto di ancoraggio</strong> esatto di ogni chiave. Memorizza quell’unico riferimento per ricavare tutte le note vicine in un attimo.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>Chiave di violino / Sol (G)</h5>
          <p>Il suo ricciolo centrale abbraccia la <strong>2ª linea = Sol4 (G4)</strong>. Standard per canto (soprano/contralto), violino, flauto, tromba, chitarra e mano destra del pianoforte.</p>
          <p><strong>Riferimenti (basso → alto):</strong> linee <em>Mi – Sol – Si – Re – Fa</em>; spazi <em>Fa – La – Do – Mi</em>.</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Ascolta l’ancoraggio Sol4 (G4)</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>Chiave di basso / Fa (F)</h5>
          <p>I due puntini racchiudono la <strong>4ª linea = Fa3 (F3)</strong>. Indispensabile per la mano sinistra del pianoforte, violoncello, contrabbasso, basso, trombone e voci gravi.</p>
          <p><strong>Riferimenti (basso → alto):</strong> linee <em>Sol – Si – Re – Fa – La</em>; spazi <em>La – Do – Mi – Sol</em>.</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Ascolta l’ancoraggio Fa3 (F3)</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Chiave di contralto / Do sul 3° rigo</h5>
          <p>Il suo centro punta dritto sulla <strong>3ª linea (centrale) = Do centrale (C4)</strong>. Chiave naturale della viola in orchestra e di molte partiture polifoniche.</p>
          <p><strong>Trucco di simmetria:</strong> <code>C4</code> al centro colloca <em>Mi</em> (4ª) e <em>Sol</em> (5ª) sopra, e <em>La</em> (2ª) poi <em>Fa</em> (1ª) subito sotto.</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Ascolta l’ancoraggio Do4 (C4)</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>Lo stesso Do centrale (C4) collega le tre chiavi:</strong> In <strong>chiave di violino</strong> sta sul 1° taglio addizionale <em>sotto</em>; in <strong>chiave di contralto</strong> proprio al <em>centro (3ª linea)</em>; in <strong>chiave di basso</strong> sul 1° taglio addizionale <em>sopra</em>.</div>
        <div><strong>Chiavi speciali (anteprima):</strong> La <strong>chiave di tenore (Do sul 4° rigo)</strong> posiziona lo stesso Do centrale sulla 4ª linea per i passaggi acuti di violoncello, fagotto o trombone, mentre le chiavi ottavate (chiave di violino con un piccolo 8 sotto o sopra) evitano l’affollamento di tagli addizionali per chitarra o ottavino.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Fino a 3 tagli addizionali</span>
        <span class="k-ratio-chip">±3 tagli addiz.</span>
      </div>
      <h4>Leggere sopra e sotto senza contare riga per riga</h4>
      <p>
        Quando la melodia esce dalle 5 linee, piccoli trattini chiamati <strong>tagli addizionali</strong> prolungano localmente il pentagramma. Qui ti alleni fino a <strong>3 tagli addizionali sopra e sotto</strong>: la tessitura reale delle partiture orchestrali e pianistiche.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>Chiave di violino: ±3 tagli addizionali</h5>
          <p>A sinistra: 3°, 2° e 1° taglio sotto (<code>F3 – A3 – C4</code>); al centro: <code>B4</code>; a destra: 1°, 2° e 3° taglio sopra (<code>A5 – C6 – E6</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>Chiave di basso: gravi profondi &amp; registro acuto melodico</h5>
          <p>Verso il basso: 3 tagli scendono fino a <code>A1</code>; verso l’alto: il Do centrale (<code>C4</code>) si apre fino a <code>E4</code> e <code>G4</code>.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Memorizza 2 punti di riferimento fuori dal pentagramma:</strong> Fissa il 1° e il 2° taglio addizionale (ad es. <code>C4</code> e <code>A3</code> sotto la chiave di violino, <code>A5</code> e <code>C6</code> sopra) per riconoscere all’istante ogni grado vicino.</li>
        <li><strong>Individua i salti di terza:</strong> Passare direttamente da un taglio addizionale al successivo salta sempre una <strong>terza</strong> (lo stesso principio degli accordi sovrapposti).</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Alterazioni &amp; sistemi di denominazione</span>
        <span class="k-ratio-chip">♯ • ♭ • B vs H</span>
      </div>
      <h4>Tasti neri, enarmonia &amp; la particolarità tedesca</h4>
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
            <li><strong>Diesis (<code>♯</code>):</strong> Alza la nota di <strong>1 semitono</strong> (un tasto a destra). <code>F</code> diventa <code>F♯</code>.</li>
            <li><strong>Bemolle (<code>♭</code>):</strong> Abbassa la nota di <strong>1 semitono</strong> (un tasto a sinistra). <code>G</code> diventa <code>G♭</code>.</li>
            <li><strong>Enarmonia:</strong> Su una tastiera, <code>F♯</code> e <code>G♭</code> corrispondono esattamente allo stesso tasto nero: cambia solo la scrittura in base alla funzione armonica.</li>
            <li><strong>Attenzione alla notazione tedesca:</strong> Nella notazione tedesca la nota bianca <em>Si (B)</em> si scrive <strong>H</strong>, mentre il <em>Si♭ (B♭)</em> si scrive <strong>B</strong>! Passa comodamente da un sistema all’altro nelle <em>Impostazioni dell’app</em>.</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Armature di chiave &amp; lettura a prima vista</span>
        <span class="k-ratio-chip">Armatura ♯/♭ + ♮</span>
      </div>
      <h4>Quando le alterazioni valgono per l’intero pentagramma</h4>
      <p>
        Invece di riscrivere un <code>♯</code> o un <code>♭</code> davanti a ogni nota, l’armatura posta <strong>subito dopo la chiave</strong> modifica automaticamente quei gradi in <strong>tutte le ottave</strong> finché non compare un bequadro (<code>♮</code>).
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Tonalità con i diesis (ordine: Fa – Do – Sol – Re – La – Mi)</h5>
          <p>In <strong>Re maggiore (2♯)</strong>, ogni <code>Fa</code> diventa <code>Fa♯</code> e ogni <code>Do</code> diventa <code>Do♯</code>; solo il bequadro (<code>♮</code>) davanti alla 3ª nota riporta il Fa naturale.</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>Tonalità con i bemolli (ordine: Si – Mi – La – Re – Sol – Do)</h5>
          <p>In <strong>Mi♭ maggiore (3♭)</strong>, <code>Si♭</code>, <code>Mi♭</code> e <code>La♭</code> governano l’intero pentagramma fin dall’inizio, fino a un eventuale bequadro (<code>♮</code>).</p>
        </div>
      </div>
    </article>
  `;
}
function renderPhysicsReferenceHTML_IT() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Come nasce il suono</span>
        <span class="k-ratio-chip">circa 343 m/s</span>
      </div>
      <h4>Dall’aria che vibra alla curva sinusoidale</h4>
      <p>
        Pizzica una corda di chitarra o canticchia una nota: qualcosa vibra molto rapidamente avanti e indietro. Questo tremito spinge le molecole d’aria vicine e invia un’onda di pressione a circa <strong>343 metri al secondo</strong> (oltre 1200 km/h!). Quando raggiunge il tuo orecchio, il timpano vibra allo stesso ritmo e il cervello lo traduce in musica.
      </p>
      <p>
        Immagina un’altalena che va avanti e indietro senza il minimo strappo: se tracci quel movimento regolare nel tempo, ottieni una <strong>sinusoide</strong> (<em>curva seno</em>). È il mattoncino elementare del suono: <strong>una sola frequenza pura</strong>, senz’altro attorno. Gli strumenti reali disegnano onde molto più frastagliate, perché mescolano più vibrazioni contemporaneamente.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Sinusoide pura (1 frequenza)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Curva a S ben arrotondata e senza spigoli: suona liscia e neutra, come un diapason o un fischio dolce.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Suono reale (fondamentale + armonici)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Più sinusoidi si sommano tra loro. Quei picchi e avvallamenti danno a ogni strumento la sua personalità.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Hertz (Hz) = velocità</strong>
          <span><code>65 Hz</code> (<code>Do2</code> grave) vibra 65 volte al secondo: un’onda lunga <strong>5,24 metri</strong> nella stanza! <code>440 Hz</code> (<code>La4</code>) misura solo <strong>78 cm</strong>.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Ottava = velocità raddoppiata</strong>
          <span>Il tuo orecchio ragiona per rapporti: saltare <code>220 → 440 Hz</code> (+220 Hz) e <code>440 → 880 Hz</code> (+440 Hz) dà esattamente la stessa sensazione: 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Ampiezza = volume</strong>
          <span>L’ampiezza del movimento (in decibel, dB) rende il suono più forte o più debole, senza mai cambiare l’altezza della nota.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Forma d’onda = timbro</strong>
          <span>Onda liscia = suono morbido tipo flauto. Onda seghettata = suono incisivo tipo tromba o chitarra distorta.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>Da provare: salti d’ottava &amp; forme d’onda sul Do4 (261,6 Hz):</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Sinusoide pura</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Triangolare (più morbida)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Dente di sega (incisiva)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Lo spettro di frequenze</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>L’impronta digitale del suono: che cosa nasconde una nota?</h4>
      <p>
        Se un pianoforte e una chitarra suonano esattamente lo stesso <code>Do4</code>, li riconosci all’istante, anche se la nota di base ha la stessa identica frequenza! Il segreto è lo <strong>spettro di frequenze</strong>: ogni suono reale è in realtà una squadra di sinusoidi che risuonano insieme.
      </p>
      <p>
        Uno spettro (come un analizzatore EQ) mostra, come una radiografia, quali frequenze stanno suonando e a quale volume: all’estrema sinistra c’è la fondamentale (<code>1×</code>) e verso destra i suoi armonici più veloci (da <code>2×</code> a <code>10×</code>). Scegli un suono per vedere e ascoltare la sua ricetta:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Sinusoide pura:</strong> Una sola barra su 1×, zero armonici. Un suono molto liscio, quasi neutro, senza frequenze acute che lo colorino.">▶ Sinusoide (Do4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Pianoforte (sample):</strong> Fondamentale solida e primi armonici rotondi che si attenuano dolcemente verso l’alto: ecco da dove nasce quella rotondità calda.">▶ Pianoforte (sample Do4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Chitarra (sample):</strong> La corda pizzicata immette molta più energia nella parte media e medio-alta dello spettro: è ciò che conferisce mordente e schiocco all’attacco.">▶ Chitarra (sample Do4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Archi (sample):</strong> L’archetto sostiene con continuità anche gli armonici acuti (6×–10×), regalando quella grana setosa che emerge con facilità in un mix.">▶ Archi (sample Do4)</button>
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
          <strong>Sinusoide pura:</strong> Una sola barra su 1×, zero armonici. Un suono molto liscio, quasi neutro, senza frequenze acute che lo colorino.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Sub-bassi &amp; bassi (20 – 250 Hz)</strong>
          <span>Cassa, basso, fondamenta. Onde così ampie che spesso si avvertono nel petto prima ancora di distinguerle.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Medi &amp; corpo (250 Hz – 2 kHz)</strong>
          <span>Voce, corpo del pianoforte, accordi di chitarra. Troppa energia qui rende subito il suono «ovattato».</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Presenza &amp; attacco (2 – 6 kHz)</strong>
          <span>Consonanti («T», «K»), schiocco del plettro e definizione. Zona in cui l’orecchio è ultrasensibile.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Aria &amp; brillantezza (6 – 20 kHz)</strong>
          <span>Scintillio dei piatti, soffio sottile e dettagli setosi fino ai limiti dell’udito umano.</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Laboratorio d’onde interattivo</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Pausa</button>
      </div>
      <h4>Osservare dal vivo come si fondono due onde</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        Le linee tratteggiate segnano <strong>1 ciclo completo della fondamentale (verde)</strong>. Sotto vibra la <strong>2ª nota (arancione)</strong>, e la traccia 3, in fondo, mostra la loro vera <strong>onda combinata</strong> proprio come raggiunge il tuo timpano.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_IT["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Ottava (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">Quinta (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">Quarta (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">3ª magg (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">3ª min (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">6ª magg (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Tritono (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">2ª min (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. La scala nascosta della natura</span>
        <span class="k-ratio-chip">da 1× a 12× la fondamentale</span>
      </div>
      <h4>Onde stazionarie &amp; serie degli armonici (1°–12°)</h4>
      <p>
        Fissa una corda ai due estremi e pizzicala: poiché i bordi restano fermi, vibra per intero E allo stesso tempo si divide a metà (2× più veloce), in terzi (3×), in quarti (4×)… Una sola nota contiene per natura un’intera scala di armonici nascosti!
      </p>
      <p>
        Tocca i riquadri! I suoni segnati in viola <strong>7</strong> e <strong>11</strong> («Fa del corno alpino») cadono <em>tra</em> due tasti del pianoforte: armonici naturali puri.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_IT.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">Arm. #${ot.num}</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Perché il maggiore suona così naturale:</strong> Gli armonici <strong>4 : 5 : 6</strong> formano subito una triade maggiore luminosa vicino alla base. L’accordo minore puro si nasconde molto più in alto, verso <strong>10 : 12 : 15</strong>!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_IT.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Serie completa (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Accordo maggiore (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Accordo minore (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Battimenti acustici</span>
        <span class="k-ratio-chip">Differenza in Hz = puls./s</span>
      </div>
      <h4>Quando le onde «pulsano»: accordare a orecchio</h4>
      <p>
        Suona due corde quasi all’unisono: le loro creste si sommano per un istante (ampiezza doppia, quindi più forti) e poi si oppongono (un breve vuoto). Quel va e vieni («ua-ua-ua») si chiama <strong>battimento</strong>. Il numero di pulsazioni al secondo indica esattamente la <strong>differenza in hertz</strong>: quando le corde sono perfettamente accordate, il tremolio sparisce!
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · stabile)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2 puls./s)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · scintillio)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · attrito)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Accordatura &amp; il compromesso del pianoforte</span>
        <span class="k-ratio-chip">Scarto +23,5 cent</span>
      </div>
      <h4>Perché nessun pianoforte al mondo è accordato «100% puro»</h4>
      <p>
        Uno strano scherzo della matematica: impila 12 quinte pure (3:2) di fila e superi leggermente 7 ottave giuste, di circa <strong>23,5 cent</strong>! Se un accordatore regolasse il pianoforte perfettamente puro in Do maggiore, le tonalità lontane come Fa♯ maggiore suonerebbero terribilmente stonate.
      </p>
      <p>
        Il trucco della musica moderna si chiama <strong>temperamento equabile</strong>: l’ottava viene divisa in 12 micro-passi rigorosamente uguali. Ogni brano funziona in tutte e 12 le tonalità, al prezzo di una terza maggiore (Do–Mi) più alta di circa <strong>14 cent</strong> sul pianoforte. Confronta l’intonazione giusta con veri sample di pianoforte:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Intonazione giusta (pura 5:4)</h5>
          <p>Zero battimenti: fusione liscia, ma inutilizzabile in tutte le tonalità:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ Terza pura (5:4 · liscia)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Triade di Do maggiore pura</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Pianoforte / temperamento equabile (+14 ct)</h5>
          <p>Veri sample di pianoforte da studio: leggero luccichio ondeggiante, suonabile in tutte e 12 le tonalità:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ Terza di pianoforte (sample Do4 + Mi4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ Do maggiore di pianoforte (sample)</button>
        </div>
      </div>
    </article>
  `;
}
function renderRhythmInstrumentsHTML_IT(filterCat = "all") {
  const ensembleCard = `
    <div class="article-highlight-box" style="margin-bottom:0.2rem;">
      <h4>Come le percussioni si spartiscono lo stesso groove (distribuzione delle frequenze):</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-dark); line-height:1.4;">
        Ogni strumento occupa la propria fascia sonora per mantenere un groove nitido: la <strong>grancassa</strong> in fondo, il <strong>rullante</strong> che schiocca sui medi, <strong>hi-hat &amp; shaker</strong> che brillano in alto.
      </p>
      <div class="k-btn-row" style="margin-top:0.35rem;">
        <button class="btn-tool" data-play-rhythm="band-groove">▶ Groove d’insieme (kick + snare + hi-hat + shaker)</button>
      </div>
    </div>
  `;

  const items = RHYTHM_INSTRUMENTS_DATA_IT.filter(item => filterCat === "all" || item.category === filterCat);
  return (filterCat === "all" ? ensembleCard : "") + items.map(item => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${item.tagClass}">${item.tag}</span>
        <span class="k-ratio-chip">${item.role.split("(")[0].trim()}</span>
      </div>
      <h4>${item.name}</h4>
      <p><strong>Funzione:</strong> ${item.role}</p>
      <p>${item.desc}</p>
      ${item.rhythmKey ? `
        <div class="k-btn-row">
          <button class="btn-tool" data-play-rhythm="${item.rhythmKey}">▶ ${item.btnLabel}</button>
        </div>
      ` : ""}
    </article>
  `).join("");
}
function renderRhythmReferenceHTML_IT() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Pulsazione &amp; metri</span>
        <span class="k-ratio-chip">Indicazione di tempo</span>
      </div>
      <h4>Ciò che struttura ogni brano nel tempo</h4>
      <p>
        Quasi tutta la musica respira grazie a un battito regolare chiamato <strong>pulsazione (o battito)</strong>. La sua velocità si misura in <strong>BPM</strong> (<em>battiti al minuto</em>). La <strong>battuta</strong> raggruppa queste pulsazioni in cicli regolari, particolarmente percepibili sul <strong>primo movimento (tempo forte / battere)</strong>.
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Tempo di 4/4 (quattro quarti)</strong>
          <span>Quattro semiminime per battuta (<strong>1</strong>–2–3–4). Il pilastro di quasi tutto il pop, il rock, l’hip-hop e il funk.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Tempo di 3/4 (valzer)</strong>
          <span>Tre semiminime per battuta (<strong>1</strong>–2–3). Un dondolio circolare (<em>Il bel Danubio blu</em>, <em>Tanti auguri a te</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Tempo di 6/8 (binario composto)</strong>
          <span>Sei crome raggruppate in due grandi movimenti ternari (<strong>1</strong>-2-3-<strong>4</strong>-5-6): la spinta ondeggiante delle ballate (<em>Nothing Else Matters</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Tempo di 5/4 (tempo irregolare)</strong>
          <span>Raggruppamento asimmetrico 3 + 2 (o 2 + 3), reso celebre da <em>Take Five</em> di Dave Brubeck o dal tema di <em>Mission: Impossible</em>.</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4 standard</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4 valzer</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8 ternario</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4 asimmetrico (3+2)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Figure &amp; suddivisioni</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>Come si divide ogni pulsazione</h4>
      <p>
        Mentre la grancassa ancora la pulsazione principale, i musicisti dividono ogni movimento in frazioni più sottili (<strong>suddivisioni</strong>). Aggiungere un <strong>punto di valore</strong> dopo una nota ne prolunga la durata della metà, creando quel tipico slancio «lunga-breve».
      </p>
      <ul class="k-physics-list">
        <li><strong>Semibrevi &amp; minime:</strong> Note lunghe che coprono rispettivamente 4 movimenti o 2 movimenti.</li>
        <li><strong>Semiminime:</strong> Un colpo esattamente su ogni movimento principale (<em>1 – 2 – 3 – 4</em>).</li>
        <li><strong>Crome:</strong> Due colpi uguali per movimento (<em>1-e – 2-e</em>).</li>
        <li><strong>Terzine:</strong> Tre note regolari dentro un solo movimento (<em>ter-zi-na</em> / <em>1-2-3 – 2-2-3</em>).</li>
        <li><strong>Semicrome:</strong> Quattro colpi serrati per movimento (<em>1-ta-te-ta</em>): il motore dei groove funk e degli hi-hat trap.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ Semiminime (1×)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ Crome (2×)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ Terzine (3×)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Semicrome (4×)</button>
      </div>
    </article>

    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. La Ruota del Ritmo</span>
        <span class="k-ratio-chip">9 figure · 1 battito</span>
      </div>
      <h4>Ascoltare ogni suddivisione sullo stesso impulso</h4>
      <p>
        La semiminima al centro mantiene una pulsazione costante. Tocca una figura esterna per passare senza interruzioni sul battito successivo – oppure avvia il <strong>Tour automatico</strong> in senso orario.
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Groove, backbeat &amp; swing</span>
        <span class="k-ratio-chip">Battere vs. levare</span>
      </div>
      <h4>Perché lo stesso tempo di 4/4 cambia completamente anima</h4>
      <p>
        Che un ritmo faccia marciare a passo di parata o muovere la testa senza accorgersene dipende interamente da dove cadono gli accenti:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Marcia vs. backbeat (2 &amp; 4)</h5>
          <p>Accentuare i movimenti <strong>1 &amp; 3</strong> suona come una banda di paese. Sposta il colpo di rullante su <strong>2 &amp; 4</strong> (il <em>backbeat</em>) e all’istante nascono il pop, il rock e il soul!</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ Marcia (1 &amp; 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ Backbeat (2 &amp; 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Sincope &amp; swing / shuffle</h5>
          <p>La <strong>sincope</strong> sposta l’accento sui tempi deboli in levare («e»). Nello <strong>swing</strong>, le crome rimbalzano in modo disuguale (circa 2:1 in terzina invece di un 1:1 binario dritto).</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ Groove sincopato</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ Feeling swing</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Poliritmia &amp; brani di riferimento</span>
        <span class="k-ratio-chip">3 contro 2</span>
      </div>
      <h4>Due orologi simultanei + brani di riferimento indimenticabili</h4>
      <p>
        La <strong>poliritmia</strong> sovrappone allo stesso tempo due griglie ritmiche contrastanti; la più celebre è il <strong>3 contro 2</strong> (il woodblock divide la battuta in 3 mentre la grancassa scandisce 2 colpi regolari nello stesso intervallo). Ricorda Fisica &amp; suono: in altezza, questo stesso rapporto <code>3:2</code> genera la quinta giusta.
      </p>
      <div class="k-meta-box">
        <strong>Associare i metri a brani indimenticabili:</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>4/4:</strong> «We Will Rock You» (Queen) • «Billie Jean» (Michael Jackson)</li>
          <li><strong>3/4:</strong> «Piano Man» (Billy Joel) • valzer viennese classico</li>
          <li><strong>6/8:</strong> «Nothing Else Matters» (Metallica) • «We Are the Champions» (Queen)</li>
          <li><strong>5/4:</strong> «Take Five» (Dave Brubeck) • «Mission: Impossible»</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ Ascolta la poliritmia «3 contro 2»</button>
      </div>
    </article>
  `;
}
function renderSingAndPlayReferenceHTML_IT() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. Perché all’inizio la coordinazione si inceppa</span>
        <span class="k-ratio-chip">Pilota automatico &amp; focus</span>
      </div>
      <h4>Perché cantare accompagnandosi sembra così difficile all’inizio</h4>
      <p>
        Nel momento in cui suoni e canti insieme, due sistemi del tutto indipendenti condividono esattamente lo stesso tempo: le tue <strong>mani</strong> (memoria motoria, posizioni degli accordi, strumming) e la tua <strong>voce</strong> (respiro, intonazione, testo). La memoria di lavoro semplicemente non riesce a controllare con la lente d’ingrandimento due novità nello stesso istante.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Metti almeno una parte con il pilota automatico</strong>
          Finché voce e mani si intralciano, il tuo cervello sta ancora dirigendo attivamente entrambe. Soluzione: ripeti l’accompagnamento (o la linea vocale) finché scorre da solo, come salire le scale.
        </div>
        <div class="physics-fact-item">
          <strong>Metti al sicuro il ritmo prima delle note</strong>
          La maggior parte dei blocchi è ritmica, non melodico! Quando una sillaba cade tra due battiti, le mani si congelano finché i due ritmi non vengono allineati con chiarezza.
        </div>
        <div class="physics-fact-item">
          <strong>Canticchia prima con «La» o «Du»</strong>
          Ricordare un testo assorbe un’energia mentale enorme. Canticchiare la melodia su una sola sillaba neutra libera subito attenzione per l’intonazione e il groove.
        </div>
        <div class="physics-fact-item">
          <strong>Una sola pulsazione interna condivisa</strong>
          Lascia che comandi un leggero battito di piede o un metronomo: la voce non rincorre le mani e le mani non aspettano la voce; <em>entrambe</em> rispondono allo stesso battito.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Esercitarsi con metodo in 5 passi</span>
        <span class="k-ratio-chip">Metodo passo passo</span>
      </div>
      <h4>La routine collaudata in 5 passi per qualsiasi canzone</h4>
      <p>
        Invece di ripartire sempre dalla battuta 1 e inciampare nello stesso punto, scomponi brevemente la coordinazione in cinque passaggi concreti:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. La prova della conversazione (automatizzare le mani):</strong> Ripeti in loop l’accompagnamento per 1–2 minuti finché riesci a contare a voce alta fino a 20 o a chiacchierare tranquillamente sopra. Se le mani si bloccano mentre parli, regalati altri 5 minuti di solo strumento.
        </li>
        <li>
          <strong>2. Recitare il testo a ritmo:</strong> Suona i tuoi accordi mentre <strong>reciti il testo rigorosamente a tempo</strong> su una normale altezza parlata. Togliere la melodia rivela subito quali sillabe cadono sui battiti e quali tra un colpo e l’altro.
        </li>
        <li>
          <strong>3. Individuare i punti d’incontro fisici:</strong> Segna riferimenti precisi: <em>«Il pollice suona il basso sulla parola “notte”»</em> oppure <em>«“libero” cade sulla pennata in su tra 2 e 3»</em>. Il cervello si sincronizza senza fatica su appigli concreti!
        </li>
        <li>
          <strong>4. Alleggerire gli accordi &amp; mandare in loop 1–2 battute:</strong> Inizia letteralmente con <strong>un solo accordo tenuto sul battere del 1</strong> mentre canti liberamente sopra. Quando è solido, aggiungi il battito 3 e poi reinserisci il ritmo completo, sempre su piccoli loop di 1–2 battute!
        </li>
        <li>
          <strong>5. Rallentatore (60%) &amp; «canto fantasma»:</strong> Riduci il tempo quasi a metà. Sugli attacchi difficili, articola in silenzio o pensa la melodia per un giro di accompagnamento, canticchiala al giro seguente e poi cantala con decisione.
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. Esercizi quotidiani di indipendenza</span>
        <span class="k-ratio-chip">Da provare subito</span>
      </div>
      <h4>6 esercizi concreti di coordinazione &amp; indipendenza</h4>
      <p>
        Cinque o otto minuti con uno o due di questi esercizi prima del tuo repertorio sbloccano l’indipendenza molto più in fretta del ripetere a forza:
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>Esercizio 1 – Prova del parlare &amp; contare:</strong> Suona una progressione scorrevole di quattro accordi (<code>I – V – vi – IV</code>) con un groove regolare mentre leggi a voce alta un breve testo o conti alla rovescia da 20 a 1. Regola: il groove non deve spostarsi di un millimetro.
        </li>
        <li>
          <strong>Esercizio 2 – Accordi in semibrevi sul battere del 1:</strong> Suona ogni accordo una sola volta sul battito 1 (tenuto come semibreve) e canta l’intera strofa su quella risonanza aperta. Sviluppa il fraseggio, la gestione del fiato e i cambi d’accordo senza fretta.
        </li>
        <li>
          <strong>Esercizio 3 – Bordone fisso di quinta:</strong> Mantieni sullo strumento un semplice bordone di fondamentale + quinta (<code>Do3 + Sol3</code>) mentre canti melodie o intervalli sopra. Allena l’orecchio senza affaticare la mano sinistra.
        </li>
        <li>
          <strong>Esercizio 4 – Anticipi &amp; la trappola del «4-e»:</strong> Nel pop e nel soul, la voce inizia spesso mezzo battito <em>prima</em> (sul levare del <code>4-e</code>) mentre chitarra o pianoforte cambiano puliti sul battere del 1. Batti semiminime regolari mentre la voce entra esattamente sulla «e».
        </li>
        <li>
          <strong>Esercizio 5 – Basso in movimento vs. nota cantata tenuta:</strong> Fai camminare una semplice linea di basso (ad es. <code>Do – Fa – Sol – Do</code>) mentre la voce tiene ferma una nota (<code>Sol</code>, che su Fa diventa per un attimo una nona), oppure viceversa: tieni un accordo fisso mentre canti la scala.
        </li>
        <li>
          <strong>Esercizio 6 – Il controllo di 20 secondi con lo smartphone:</strong> Registra un breve loop con il telefono e riascoltalo subito. Ascoltarti dall’esterno rivela all’istante i battiti persi o le accelerazioni.
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Es. 1: groove su cui parlare sopra</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ Es. 3: bordone + melodia</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ Es. 4: battere vs. anticipo</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ Es. 5: basso in movimento, nota tenuta</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Trucchi per strumento &amp; errori frequenti</span>
        <span class="k-ratio-chip">Chitarra, pianoforte &amp; voce</span>
      </div>
      <h4>Consigli pratici per risparmiarti settimane di fatica</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Chitarra: tieni il pendolo in movimento</strong>
          Il tuo avambraccio destro è un metronomo ininterrotto (<em>giù – su – giù – su</em>). Anche durante le pause o le sincopi vocali, non fermare mai il braccio: passa semplicemente sopra le corde senza toccarle.
        </div>
        <div class="physics-fact-item">
          <strong>Pianoforte: aggiungi un ritmo alla volta</strong>
          Inizia solo con <em>fondamentali alla mano sinistra sul battito 1 + canto</em>. Poi aggiungi accordi tranquilli alla mano destra su 1 e 3. Arpeggi fitti o controcanti arrivano solo alla fine.
        </div>
        <div class="physics-fact-item">
          <strong>Trasporta nella tua tessitura comoda</strong>
          Sforzare acuti scomodi distrugge all’istante la coordinazione delle mani. Non esitare mai a usare un <strong>capotasto</strong> o a trasportare di ±2 semitoni perché la voce scorra con naturalezza.
        </div>
        <div class="physics-fact-item">
          <strong>Programma i respiri come se fossero note</strong>
          Gli inciampi accadono quasi sempre tra due frasi e non a metà battuta! Riserva consapevolmente un respiro di un quarto prima del ritornello mentre lo strumento prosegue tranquillo.
        </div>
      </div>
      <p class="k-tip"><strong>Trucco extra di Lauscher:</strong> Nei moduli <strong>Solfeggio</strong> e <strong>Melodie</strong> di Lauscher, prova a cantare a voce alta la nota cercata <em>prima</em> di premere il tasto: così unisci orecchio, voce e dita in un unico riflesso.</p>
    </article>
  `;
}
function renderVocalsReferenceHTML_IT() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">La voce umana</span>
        <span class="k-ratio-chip">Il primo strumento</span>
      </div>
      <h4>Come produce il suono la voce umana</h4>
      <p>La tua voce riunisce tre sistemi acustici completi in un solo strumento vivo. A differenza di una chitarra o di un flauto, la sua «cassa di risonanza» cambia forma in pochi millisecondi, scolpendo insieme altezza, potenza, armonici, vocali e consonanti.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. La fonte di energia (respiro &amp; appoggio)</strong>
          Inspirando, il <em>diaframma</em> scende per espandere i polmoni. Nel canto, addominali e intercostali regolano una <em>pressione sottoglottica</em> costante («appoggio del fiato») senza mai stringere la gola.
        </div>
        <div class="physics-fact-item">
          <strong>2. Il vibratore (laringe &amp; corde vocali)</strong>
          Nella laringe sono tese due <em>pliche vocali</em> elastiche. Il flusso d’aria le attira l’una contro l’altra e poi le separa a ritmo regolare (da 100 a 1000 volte al secondo grazie all’<em>effetto Bernoulli</em>), generando un suono grezzo ricco di armonici.
        </div>
        <div class="physics-fact-item">
          <strong>3. Il risonatore (tratto vocale &amp; formanti)</strong>
          Gola, bocca e cavità nasali filtrano quel suono grezzo. Muovere lingua, mandibola, labbra e palato molle sposta dei picchi di risonanza chiamati <em>formanti</em>, che trasformano una «U» rotonda in una «I» brillante.
        </div>
        <div class="physics-fact-item">
          <strong>4. La formante del cantante (~3000 Hz)</strong>
          Ampliando la faringe inferiore, i cantanti lirici concentrano l’energia attorno a 2,8–3,2 kHz, proprio dove lo spettro dell’orchestra lascia spazio. Così una voce senza microfono può svettare sopra 80 strumenti!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Ascolta un accordo corale</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Registri &amp; tecniche</span>
        <span class="k-ratio-chip">Colori vocali</span>
      </div>
      <h4>Registri vocali &amp; tecniche di canto</h4>
      <p>A seconda dei muscoli laringei coinvolti, e a seconda che le corde vocali vibrino in tutto il loro spessore o solo sui bordi sottili, la voce cambia radicalmente carattere:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Voce di petto (registro modale, M1)</strong>
          L’intera massa muscolare delle corde vocali vibra insieme. Offre un timbro caldo, radicato e corposo: è il nostro registro naturale nel parlato e la base di potenza nel registro grave e medio.
        </div>
        <div class="physics-fact-item">
          <strong>Voce di testa &amp; falsetto (M2)</strong>
          Le corde vocali si allungano e si assottigliano per vibrare solo lungo il bordo esterno. Regala un colore leggero, flautato e arioso (voce di testa lirica omogenea o <em>falsetto</em> velato).
        </div>
        <div class="physics-fact-item">
          <strong>Voce mista</strong>
          Costruisce un ponte fluido attraverso il <em>passaggio</em> (la transizione tra i registri). Un equilibrio muscolare preciso mantiene un timbro uniforme dal grave all’acuto senza scalini improvvisi.
        </div>
        <div class="physics-fact-item">
          <strong>Belting (pop, musical, gospel)</strong>
          Porta la solidità della voce di petto fino agli acuti grazie a un appoggio fermo e a vocali aperte: presenza diretta e potente, di solito fino a Re5–Fa5 (voci femminili) o La4–Do5 (maschili).
        </div>
        <div class="physics-fact-item">
          <strong>Vibrato</strong>
          Un’oscillazione naturale, elastica e periodica di altezza e intensità attorno ai 5–7 Hz. Dona calore alle note tenute e aiuta una voce solista a emergere sul coro.
        </div>
        <div class="physics-fact-item">
          <strong>Scat &amp; canto difonico (armonico)</strong>
          Lo <em>scat</em> jazzistico imita gli assoli degli strumenti a fiato con sillabe ritmiche («shoo-be-doo»). Nel <em>canto difonico</em>, la posizione precisa della lingua amplifica uno stretto armonico sopra un bordone, fino a far sentire due note simultanee!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Scrittura corale (SATB)</span>
        <span class="k-ratio-chip">Sezioni &amp; tessiture</span>
      </div>
      <h4>Nel cuore del coro: sezioni SATB &amp; tessiture</h4>
      <p>I cori misti di tutto il mondo seguono l’ordine <strong>SATB</strong>, nominato dall’acuto al grave secondo le quattro grandi sezioni vocali. I grandi cori sinfonici dividono spesso ogni sezione in divisi I e II, formando otto voci: <em>SSAATTBB</em>.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Soprano (S) • Estensione tipica Do4–Do6 (C4–C6)</strong>
          La voce femminile o bianca più acuta. Porta di solito la melodia principale, le armonie superiori e la brillantezza cristallina.
        </div>
        <div class="physics-fact-item">
          <strong>Contralto (A) • Estensione tipica Fa3–Mi5 (F3–E5)</strong>
          La voce femminile grave (o controtenore). Alimenta il calore interno dell’armonia (terze, settime, ritardi espressivi) subito sotto la melodia.
        </div>
        <div class="physics-fact-item">
          <strong>Tenore (T) • Estensione tipica Do3–La4 (C3–A4)</strong>
          La voce maschile acuta (spesso scritta in chiave di violino ottavata, che suona un’ottava sotto!). Collega la metà alta e quella bassa con controcanti lirici o acuti luminosi.
        </div>
        <div class="physics-fact-item">
          <strong>Basso (B) • Estensione tipica Mi2–Mi4 (E2–E4)</strong>
          La sezione maschile più grave e la base acustica del coro. I bassi fissano la fondamentale: quando sono perfettamente intonati, l’intero accordo si allinea di colpo.
        </div>
        <div class="physics-fact-item">
          <strong>Mezzosoprano, baritono &amp; controtenore</strong>
          Tre voci intermedie fondamentali: <em>mezzosoprano</em> (La3–La5, ricco ponte tra soprano e contralto), <em>baritono</em> (Sol2–Sol4, la tessitura maschile più diffusa) e <em>controtenore</em> (tessitura maschile di contralto con voce di testa educata).
        </div>
        <div class="physics-fact-item">
          <strong>Altre formazioni vocali</strong>
          I <em>cori a voci pari femminili (SSAA)</em> e i <em>cori maschili (TTBB / barbershop)</em> stringono gli accordi per esaltare gli armonici. I gruppi <em>a cappella</em> moderni aggiungono il beatbox come batteria.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Registro di soprano</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Registro di contralto</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Registro di tenore</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Base del basso</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Intonazione &amp; ascolto</span>
        <span class="k-ratio-chip">Intonazione giusta</span>
      </div>
      <h4>Perché un coro a cappella suona a volte più puro di un pianoforte</h4>
      <p>I pianoforti sono accordati secondo il <strong>temperamento equabile a 12 semitoni</strong>: le loro terze maggiori risultano circa 14 cent più alte affinché tutte le dodici tonalità restino praticabili. I cantanti, invece, non sono vincolati a tasti o martelletti fissi.</p>
      <p>Quando cantano senza accompagnamento, i buoni coristi regolano istintivamente i propri intervalli verso i <strong>rapporti puri dell’intonazione giusta</strong> (2:1 ottava, 3:2 quinta, 5:4 terza maggiore). Nell’istante in cui la terza maggiore si incastra senza alcun battimento, gli armonici comuni si rinforzano a vicenda e l’intero accordo sboccia all’improvviso con una brillantezza sorprendente (il celebre «barbershop ring»).</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ Impila voce per voce (basso → sop.)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Accordo corale SATB completo</button>
        <button class="btn-tool" data-open-warmup="true">▶ Apri il riscaldamento vocale di 5 min</button>
      </div>
    </article>
  `;
}
const INTERVAL_ENCYCLOPEDIA_IT = [{"key":"P1","symbol":"P1","name":"Unisono giusto","semitones":0,"ratio":"1 : 1","ratioExplain":"1 : 1 significa che le due note vibrano esattamente alla stessa velocità. Mentre la nota 1 completa un ciclo, la nota 2 ne completa un altro: è esattamente la stessa altezza.","category":"pure","mood":"Fusione totale, riposo, identità","physics":"I due suoni condividono esattamente la stessa frequenza (ad es. 261,6 Hz e 261,6 Hz). Le loro onde sonore si sovrappongono in un unisono perfetto.","songsAsc":"«One Note Samba» (melodia della strofa su una sola nota), inizio di «Thank You for the Music» (ABBA, prime due sillabe)","songsDesc":"Qualsiasi nota ripetuta in un motivo ritmico (ad es. l’intro di «Poker Face» di Lady Gaga)"},{"key":"m2","symbol":"m2","name":"Seconda minore","semitones":1,"ratio":"16 : 15","ratioExplain":"16 : 15 significa che la nota acuta vibra appena un po’ più veloce di quella grave. Le creste delle due onde coincidono solo ogni 16 cicli (o 15 di quella grave), generando evidenti battimenti tra le due.","category":"tension","mood":"Furtiva, tesa, misteriosa, incalzante (sensibile!)","physics":"Le onde impiegano 16 cicli per risincronizzarsi. Poiché le due altezze sono molto vicine nell’orecchio interno, producono una marcata asprezza acustica.","songsAsc":"Tema di «Lo squalo» (Jaws), «La Pantera Rosa» (passo cromatico), «Per Elisa» (Mi–Re♯–Mi)","songsDesc":"«Per Elisa» (Beethoven, prime due note Mi → Re♯), «Joy to the World» (primo passo discendente)"},{"key":"M2","symbol":"M2","name":"Seconda maggiore","semitones":2,"ratio":"9 : 8","ratioExplain":"9 : 8 significa che 8 vibrazioni della nota grave coincidono con 9 della nota acuta. Abbastanza vicine da restare legate, ma abbastanza distanti da tracciare un chiaro passo melodico.","category":"major","mood":"Passo naturale, narrativo, aperto, inizio di melodia","physics":"Il rapporto 9:8 nasce naturalmente sovrapponendo due quinte giuste e scendendo di un’ottava. Suona come un primo passo fuori di casa.","songsAsc":"«Fra Martino» (Do → Re), «Tanti auguri a te» (Happy Birthday), «Astro del ciel» (Silent Night)","songsDesc":"«Yesterday» (The Beatles, «Yes-ter-day»), «Mary Had a Little Lamb»"},{"key":"m3","symbol":"m3","name":"Terza minore","semitones":3,"ratio":"6 : 5","ratioExplain":"6 : 5 significa che mentre la nota grave vibra 5 volte, quella acuta vibra 6 volte. Un rapporto compatto e stabile che suona caldo, morbido e profondamente espressivo.","category":"minor","mood":"Intima, calda, malinconica, raccolta ed espressiva","physics":"Con 6:5 il rapporto resta molto morbido (consonante), ma più stretto rispetto alla terza maggiore: è il cuore emotivo di ogni accordo minore.","songsAsc":"«Seven Nation Army» (The White Stripes, primo salto del riff), «Greensleeves», «Smoke on the Water» (primo passo)","songsDesc":"«Hey Jude» (The Beatles, «Hey Jude»), il canto del cuculo nel bosco, «So Long, Farewell»"},{"key":"M3","symbol":"M3","name":"Terza maggiore","semitones":4,"ratio":"5 : 4","ratioExplain":"5 : 4 significa che 5 cicli della nota acuta rientrano perfettamente in 4 cicli della fondamentale. Poiché 5 e 4 sono numeri interi piccoli, i due suoni si fondono in un colore maggiore radioso.","category":"major","mood":"Luminosa, cordiale, schietta, sicura (il cuore della triade maggiore)","physics":"Il rapporto 5:4 compare naturalmente molto presto nella serie degli armonici (5° armonico) di qualsiasi voce o corda pizzicata.","songsAsc":"«When the Saints Go Marching In», «Morning Has Broken» (Cat Stevens), «Kumbaya»","songsDesc":"«Summertime» (Gershwin), «Swing Low, Sweet Chariot», il motivo iniziale della 5ª sinfonia di Beethoven"},{"key":"P4","symbol":"P4","name":"Quarta giusta","semitones":5,"ratio":"4 : 3","ratioExplain":"4 : 3 significa che mentre la nota grave vibra 3 volte, quella acuta vibra 4 volte. Ogni 3 onde le due creste tornano ad allinearsi perfettamente!","category":"pure","mood":"Richiamo, solenne, fanfara, grande spazio aperto","physics":"Rivolto della quinta giusta dentro l’ottava, la quarta ha un rapporto nitido di 4:3. Da sola è molto stabile; sopra un basso, spesso chiede di scendere alla terza.","songsAsc":"«La Marsigliese» («Al-lons en-FANTS»), «Marcia nuziale» (Wagner), tema di «Harry Potter» (Hedwig)","songsDesc":"«Eine kleine Nachtmusik» (Mozart, primo intervallo), «Adeste Fideles»"},{"key":"TT","symbol":"TT","name":"Tritono (4ª aum. / 5ª dim.)","semitones":6,"ratio":"circa 45 : 32","ratioExplain":"45 : 32 significa che le due onde faticano a trovare un punto d’accordo: si riallineano solo dopo 32 e 45 cicli. L’orecchio percepisce questo incrocio continuo come una tensione elettrica!","category":"tension","mood":"Sospeso, misterioso, elettrizzante, irrisolto","physics":"Sul pianoforte divide l’ottava esattamente a metà (6 semitoni). Senza un semplice multiplo comune, genera un attrito armonico inconfondibile: il motore interno dell’accordo di dominante (V7).","songsAsc":"Sigla de «I Simpson» («The Simp-sons»), «Maria» (West Side Story)","songsDesc":"«Black Sabbath» (riff iniziale), «YYZ» (Rush)"},{"key":"P5","symbol":"P5","name":"Quinta giusta","semitones":7,"ratio":"3 : 2","ratioExplain":"3 : 2 significa che la nota acuta vibra esattamente una volta e mezza (1,5×) più veloce della fondamentale. Due onde gravi racchiudono tre onde acute senza oscillazioni: stabilità pura!","category":"pure","mood":"Eroica, potente, radicata, limpida (lo scheletro dei power chord)","physics":"Subito dopo l’ottava, 3:2 è il rapporto di frequenze più semplice della musica. Ecco perché persino una chitarra elettrica molto distorta che suona quinte resta perfettamente definita.","songsAsc":"Tema principale di «Star Wars», «Twinkle, Twinkle, Little Star» (Brilla, brilla, stellina), «Così parlò Zarathustra» (2001)","songsDesc":"Sigla de «I Flintstones» (The Flintstones), sigla de «Il Trono di Spade» (Game of Thrones, primo salto discendente)"},{"key":"m6","symbol":"m6","name":"Sesta minore","semitones":8,"ratio":"8 : 5","ratioExplain":"8 : 5 significa che 5 cicli della fondamentale corrispondono a 8 cicli della nota acuta. Il gesto appare ampio, lirico e velato di una dolce nostalgia.","category":"minor","mood":"Nostalgica, drammatica, agrodolce, cinematografica","physics":"Rivolto della terza maggiore (8:5). Unisce una grande ampiezza melodica alla tenerezza del modo minore.","songsAsc":"«The Entertainer» (Scott Joplin, dopo l’anacrusi), «In My Life» (The Beatles, intro di chitarra)","songsDesc":"Tema del film «Love Story» (Where Do I Begin)"},{"key":"M6","symbol":"M6","name":"Sesta maggiore","semitones":9,"ratio":"5 : 3","ratioExplain":"5 : 3 significa che mentre la fondamentale vibra 3 volte, la nota acuta vibra 5 volte. Questi piccoli numeri interi donano a questo ampio salto una cantabilità calorosa del tutto speciale.","category":"major","mood":"Radiosa, generosa, pastorale, accogliente","physics":"Strettamente legata alla terza minore (il suo rivolto), la proporzione 5:3 suona fluida, lirica e molto naturale da cantare.","songsAsc":"«My Bonnie Lies Over the Ocean», «Jingle Bells» (strofa), jingle della NBC","songsDesc":"«The Music of the Night» (Il fantasma dell’Opera), «Man in the Mirror» (Michael Jackson, «I’m gonna make a change»)"},{"key":"m7","symbol":"m7","name":"Settima minore","semitones":10,"ratio":"16 : 9","ratioExplain":"16 : 9 (o 7 : 4 nella serie naturale degli armonici) si ferma un passo prima del raddoppio dell’ottava (2:1). Quella lieve differenza regala al blues, al soul e al funk il loro fascino rilassato.","category":"tension","mood":"Blues, rilassata, soul, con una morbida attrazione verso il basso","physics":"Compare naturalmente come 7° armonico (7:4). Anziché suonare aspra, ammorbidisce la rigidità e spinge in avanti gli accordi di settima di dominante.","songsAsc":"«The Winner Takes It All» (ABBA), «Somewhere» (West Side Story, «There’s a place for us»), tema originale di «Star Trek»","songsDesc":"«Watermelon Man» (Herbie Hancock)"},{"key":"M7","symbol":"M7","name":"Settima maggiore","semitones":11,"ratio":"15 : 8","ratioExplain":"15 : 8 è a un solo semitono da 16 : 8 (l’ottava 2:1!). Poiché i due suoni si sfiorano senza fondersi nell’ottava, l’intervallo scintilla di una tensione raffinata.","category":"tension","mood":"Sognante e vellutata (in un accordo Maj7) oppure pungente e tesa (isolata)","physics":"Un semitono sotto l’ottava (15:8). Suonata nuda contro il basso, sfrega con vivacità; ma avvolta in una triade maggiore (Cmaj7) diventa pura dolcezza jazzistica.","songsAsc":"«Take On Me» (a-ha, inizio del ritornello), «Don’t Know Why» (Norah Jones), tema di «Superman» (bridge)","songsDesc":"«I Love You» (Cole Porter)"},{"key":"P8","symbol":"P8","name":"Ottava giusta","semitones":12,"ratio":"2 : 1","ratioExplain":"2 : 1 significa che la nota acuta vibra esattamente il doppio più veloce della grave (metà lunghezza d’onda). Ogni onda lunga racchiude nettamente due onde corte: si fondono quasi in un unico suono!","category":"pure","mood":"Spazio, chiarezza, pienezza: la stessa nota al piano superiore","physics":"Raddoppio esatto della frequenza (2:1). Quando gli uomini cantano la «stessa» melodia insieme a donne o bambini, la cantano spontaneamente all’ottava.","songsAsc":"«Somewhere Over the Rainbow» (Il mago di Oz), «Singin’ in the Rain»","songsDesc":"«Willow Weep for Me»"},{"key":"m9","symbol":"m9","name":"Nona minore","semitones":13,"ratio":"32 : 15","ratioExplain":"32 : 15 significa che la nota acuta vibra poco più del doppio rispetto alla fondamentale (ottava + seconda minore). Questo rapporto teso crea un morso armonico intenso e ardente.","category":"tension","mood":"Esotica, drammatica, ad alta tensione (flamenco e jazz alterato)","physics":"Un’ottava più un semitono. La distanza di ottava addolcisce leggermente l’asprezza ravvicinata della seconda minore, ma ne conserva intatto il carattere incisivo.","songsAsc":"Accordi di dominante alterati nel jazz (V7♭9) e passaggi di chitarra flamenca","songsDesc":"Accenti drammatici nelle colonne sonore"},{"key":"M9","symbol":"M9","name":"Nona maggiore","semitones":14,"ratio":"9 : 4","ratioExplain":"9 : 4 significa che mentre la fondamentale vibra 4 volte, la nota acuta compie 9 cicli (più del doppio). Questa grande distanza dona un colore arioso, luminoso e moderno.","category":"major","mood":"Ariosa, moderna, fluttuante e setosa (pop e neo-soul)","physics":"Un’ottava più una seconda maggiore (oppure due quinte sovrapposte: Do → Sol → Re). Conferisce un’ampiezza scintillante agli accordi add9 e maj9.","songsAsc":"«Every Breath You Take» (The Police: il celebre arpeggio di chitarra sale dritto fino alla 9ª!)","songsDesc":"Voicing pianistici pop e R&B contemporanei"}];
const CADENCE_ENCYCLOPEDIA_IT = [{"id":"authentic","category":"classic","name":"La cadenza autentica classica","formula":"I – IV – V – I","tag":"Base & casa","tagClass":"tag-sage","bars":["I","IV","V","I"],"whyItWorks":"Racconta una storia completa in quattro battute: **I (tonica)** stabilisce casa. **IV (sottodominante)** apre la porta ed esce a esplorare. **V (dominante)** crea la massima tensione grazie alla sua sensibile, e **I** riporta tutto alla quiete.","songs":["«Twist and Shout» – The Beatles (I – IV – V)","«La Bamba» – Ritchie Valens","«Three Little Birds» – Bob Marley","Innumerevoli canti popolari e standard intramontabili"]},{"id":"plagal-amen","category":"classic","name":"La cadenza plagale («Amen»)","formula":"I – IV – I","tag":"Dolce & solenne","tagClass":"tag-sage","bars":["I","IV","I"],"whyItWorks":"A differenza della dominante tesa (**V**), l’accordo **IV** non contiene una sensibile che reclami bruscamente la tonica. Così **IV → I** non colpisce: si posa con calore e morbidezza, proprio come il celebre «Amen» degli inni.","songs":["«Hey Jude» – The Beatles (lunga coda «Na-na-na» su ♭VII–IV–I)","«Let It Be» – The Beatles (interludio F–C)","Finali gospel e corali tradizionali («Amen»)"]},{"id":"half-cadence","category":"classic","name":"La semicadenza (domanda aperta)","formula":"I – IV – ii – V","tag":"Tensione sospesa","tagClass":"tag-peach","bars":["I","IV","ii","V"],"whyItWorks":"Fermarsi a metà frase sulla **dominante (V)** funziona come i due punti nella musica: «attenzione, ecco cosa arriva adesso!». In una strofa o in un pre-ritornello, questa sospensione rende l’ingresso del ritornello su **I** ancora più potente.","songs":["Temi di sonate classiche (Mozart, Haydn)","Quasi tutti i pre-ritornelli pop subito prima che esploda il ritornello","«Inno alla gioia» – Ludwig van Beethoven (fine della prima frase)"]},{"id":"pachelbel","category":"classic","name":"La progressione di Pachelbel","formula":"I – V – vi – iii – IV – I – IV – V","tag":"Dal barocco al pop","tagClass":"tag-lilac","bars":["I","V","vi","iii","IV","I","IV","V"],"stepMs":1500,"chordDur":1.38,"whyItWorks":"Un colpo di genio al basso risalente al 1700 circa: il basso scende e salta con totale naturalezza (**Do → Sol → La → Mi → Fa → Do → Fa → Sol**). Ogni anello s’incastra senza sforzo, creando un ciclo di otto accordi calmo e al tempo stesso trascinante.","songs":["«Canone in Re» – Johann Pachelbel","«Basket Case» – Green Day","«Memories» – Maroon 5","«Go West» – Village People / Pet Shop Boys"]},{"id":"pop4","category":"pop","name":"I «4 accordi magici» del pop","formula":"I – V – vi – IV","tag":"Classico del pop","tagClass":"tag-peach","bars":["I","V","vi","IV"],"whyItWorks":"Probabilmente la progressione di maggior successo degli ultimi 50 anni! Il suo segreto: proprio al centro nasconde una **cadenza d’inganno (V → vi)** che stringe il cuore all’istante. E chiudere su **IV** lascia l’accordo aperto per ripetere il ritornello all’infinito.","songs":["«Let It Be» – The Beatles (strofa)","«Someone Like You» – Adele (ritornello)","«With or Without You» – U2","«No Woman, No Cry» – Bob Marley","«Don’t Stop Believin’» – Journey"]},{"id":"doowop","category":"pop","name":"La progressione anni ’50 / doo-wop","formula":"I – vi – IV – V","tag":"Soul & rétro","tagClass":"tag-lilac","bars":["I","vi","IV","V"],"whyItWorks":"Dalla tonica luminosa (**I**), l’armonia scivola con tenerezza verso la sua **relativa minore (vi)**, con cui condivide ben due note in comune! Da lì, **IV** e **V** creano uno slancio nostalgico irresistibile verso la prima battuta.","songs":["«Stand By Me» – Ben E. King","«Every Breath You Take» – The Police","«Unchained Melody» – The Righteous Brothers","«Happiness Is a Warm Gun» – The Beatles (coda)"]},{"id":"sad-pop","category":"pop","name":"Il loop pop emotivo in minore","formula":"vi – IV – I – V","tag":"Malinconia & slancio","tagClass":"tag-lilac","bars":["vi","IV","I","V"],"whyItWorks":"Il trucco geniale: sono esattamente gli stessi quattro accordi di «I – V – vi – IV», solo spostati per iniziare dalla **relativa minore (vi)**. Partire in minore trasforma l’atmosfera solare in un’intensità toccante, conservando tutta la spinta di **I** e **V**.","songs":["«Zombie» – The Cranberries (Em – C – G – D)","«Save Tonight» – Eagle-Eye Cherry","«Numb» – Linkin Park","«Despacito» – Luis Fonsi"]},{"id":"minor-plagal","category":"pop","name":"La sottodominante minore (agrodolce)","formula":"I – IV – iv – I","tag":"Cinema & nostalgia","tagClass":"tag-peach","bars":["I","IV","iv","I"],"whyItWorks":"Uno dei gesti più toccanti dell’armonia: avanziamo con slancio verso **IV (Fa maggiore)**, prima che quello stesso accordo si sciolga in **iv (Fa minore)**, un *prestito modale* da Do minore. All’interno, il **La** scende di un semitono a **La♭** e poi scivola verso **Sol** su I.","songs":["«In My Life» – The Beatles","«Don’t Look Back in Anger» – Oasis (pre-ritornello F → Fm → C)","«Wake Me Up When September Ends» – Green Day","Ballate classiche Disney e finali dei film dell’età d’oro"]},{"id":"creep-chromatic","category":"pop","name":"La linea cromatica ascendente («Creep»)","formula":"I – III7 – IV – iv","tag":"Classico struggente","tagClass":"tag-lilac","bars":["I","III7","IV","iv"],"whyItWorks":"Ascolta la voce interna nascosta: **C (I)** tiene il **Sol**; l’inaspettato accordo maggiore **E7 (III7)** lo solleva a **Sol♯**; **F (IV)** sale a **La**; e **Fm (iv)** ridiscende con nostalgia a **La♭**. Questo filo cromatico (**Sol → Sol♯ → La → La♭**) tiene insieme l’intera progressione.","songs":["«Creep» – Radiohead","«The Air That I Breathe» – The Hollies","«Get Free» – Lana Del Rey"]},{"id":"royal-road","category":"pop","name":"La «Via Regia» (Ōdō Shinkō)","formula":"IV – V – iii – vi","tag":"Inno J-pop & anime","tagClass":"tag-sage","bars":["IV","V","iii","vi"],"whyItWorks":"Celebre in Giappone come la progressione regale: parte già lanciata su **IV**, attraversa **V** a tutta velocità e poi schiva **I** per scivolare lungo **iii** fino a **vi**. Evitare la risoluzione completa crea quello slancio cinematografico senza fine.","songs":["«Kimi wa Rock o Kikanai» – Aimyon (J-pop, ritornello)","«Never Gonna Give You Up» – Rick Astley (ritornello)","Innumerevoli sigle anime e temi Nintendo (Mario Kart / Zelda)"]},{"id":"sus4-resolve","category":"pop","name":"La risoluzione di dominante sospesa (sus4)","formula":"I – IV – Vsus4 – V – I","tag":"Sospensione elegante","tagClass":"tag-sage","bars":["I","IV","Vsus4","V","I"],"whyItWorks":"In **Vsus4**, la terza maggiore della dominante (il **Si** nell’accordo di Sol) viene trattenuta e sostituita dalla quarta (**Do**). Questa sospensione luminosa scivola poi di un semitono (**Do → Si**) nel **V** puro prima di atterrare su **I**.","songs":["«Crazy Little Thing Called Love» – Queen","«Pinball Wizard» – The Who"]},{"id":"deceptive","category":"epic","name":"La cadenza d’inganno (evitata)","formula":"I – IV – V – vi","tag":"Colpo di scena","tagClass":"tag-lilac","bars":["I","IV","V","vi"],"whyItWorks":"Dopo **I – IV – V**, il tuo cervello si aspetta con certezza un **I** maggiore trionfale. La sensibile sale davvero al Do, ma sotto il basso cade sul **La** invece che sul Do (formando **La minore**). Brivido di sorpresa garantito!","songs":["«Hallelujah» – Leonard Cohen (su «the minor fall, the major lift…»)","«Livin’ on a Prayer» – Bon Jovi","Grandi climax di colonne sonore (Hans Zimmer, John Williams)"]},{"id":"mario-cadence","category":"epic","name":"La cadenza «Mario» (fanfara di vittoria)","formula":"I – ♭VI – ♭VII – I","tag":"Fanfara da videogioco","tagClass":"tag-peach","bars":["I","bVI","bVII","I"],"whyItWorks":"Due accordi maggiori presi direttamente dal minore parallelo, **♭VI (La♭ maggiore)** e **♭VII (Si♭ maggiore)**, salgono di due toni interi (**La♭ → Si♭ → Do**) scatenando subito una sensazione di avventura e di livello completato.","songs":["«Super Mario Bros.» – Fanfara di fine livello (Nintendo)","«With a Little Help from My Friends» – The Beatles / Joe Cocker (finale)","«P.S. I Love You» – The Beatles e grandiosi finali rock"]},{"id":"mixolydian-rock","category":"epic","name":"La cadenza rock da stadio (misolidia)","formula":"I – ♭VII – IV – I","tag":"Rock & grinta","tagClass":"tag-sage","bars":["I","bVII","IV","I"],"whyItWorks":"Niente sensibile accademica: sostituire V con **♭VII (Si♭ maggiore in Do)** dona alla tonica un incedere rock misolidio, terreno e ribelle. Si scende di un tono intero da **I** a **♭VII** per poi rotolare con forza attraverso **IV** fino a **I**.","songs":["«Sweet Child o’ Mine» – Guns N’ Roses","«Sympathy for the Devil» – The Rolling Stones","«Hey Jude» – The Beatles (vamp del ritornello)","«Royals» – Lorde"]},{"id":"andalusian","category":"epic","name":"La cadenza andalusa","formula":"vi – V – IV – III7","tag":"Flamenco & dramma","tagClass":"tag-peach","bars":["vi","V","IV","III7"],"whyItWorks":"Secoli di passione in quattro accordi: il basso scende implacabile grado dopo grado (**La → Sol → Fa → Mi**) prima di accendersi nella dominante maggiore **E7 (III7)**, che rilancia irresistibilmente il ciclo.","songs":["«Hit the Road Jack» – Ray Charles","«Smooth Criminal» – Michael Jackson","«Sultans of Swing» – Dire Straits (strofa)"]},{"id":"jazz251","category":"jazz","name":"Il II–V–I (la cadenza regina del jazz)","formula":"ii – V7 – I – I","tag":"Jazz & soul","tagClass":"tag-sage","bars":["ii","V7","I","I"],"whyItWorks":"Nel jazz e nel soul, la sopratonica minore (**ii**, Dm in Do) sostituisce IV. Il collegamento **ii → V7 → I** fa scendere il basso di una quinta giusta a ogni accordo (Re → Sol → Do): il movimento armonico più naturale della musica occidentale.","songs":["«Sunday Morning» – Maroon 5 (quasi l’intero brano si basa su ii – V7 – I!)","«Autumn Leaves» (Les Feuilles mortes) – standard jazz","«Fly Me to the Moon» – Frank Sinatra"]},{"id":"jazz1625","category":"jazz","name":"La progressione swing (I–vi–ii–V)","formula":"Imaj7 – vi – ii – V7 – Imaj7","tag":"Swing & standard","tagClass":"tag-lilac","bars":["Imaj7","vi","ii","V7","Imaj7"],"whyItWorks":"La cugina adulta e jazzistica del doo-wop: aggiungere la settima maggiore a **Imaj7 (Cmaj7)** avvolge casa in un bagliore vellutato prima che **vi → ii → V7** ruoti con fluidità lungo il circolo delle quinte.","songs":["«I Got Rhythm» – George Gershwin (Rhythm Changes)","«Blue Moon» – Richard Rodgers","«Heart and Soul» – Hoagy Carmichael"]},{"id":"tritonesub","category":"jazz","name":"La sostituzione di tritono","formula":"ii – ♭II7 – I – I","tag":"Arma segreta del jazz","tagClass":"tag-peach","bars":["ii","bII7","I","I"],"whyItWorks":"Come può **D♭7 (♭II7)** sostituire **G7 (V7)** in Do maggiore? Perché entrambi condividono esattamente lo stesso **tritono** guida (**Fa e Si/Do♭**)! Intanto il basso scivola cromaticamente verso casa: **Re → Re♭ → Do**.","songs":["«The Girl from Ipanema» – Antônio Carlos Jobim","Cadenze caratteristiche del lo-fi hip-hop, del neo-soul e del gospel"]},{"id":"blues12","category":"jazz","name":"La progressione blues con dominanti","formula":"I7 – IV7 – I7 – V7 – IV7 – I7","tag":"Blues & rock and roll","tagClass":"tag-peach","bars":["I7","IV7","I7","V7","IV7","I7"],"whyItWorks":"L’armonia classica riserva l’accordo di settima di dominante solo al V grado. Il blues getta quella regola dalla finestra e veste ogni grado principale (**I7, IV7, V7**) con l’attrito graffiante fra terza maggiore e settima minore: blues allo stato puro.","songs":["«Johnny B. Goode» – Chuck Berry","«Hound Dog» – Elvis Presley","«Sweet Home Chicago» – Robert Johnson / The Blues Brothers"]}];
const CADENCES_REFERENCE_COPY_IT = {"sec1Tag":"1. Riposo e tensione","sec1Chip":"Quattro cadenze finali","sec1Title":"Perché gli accordi hanno una meta","sec1Lead":"In una tonalità gli accordi hanno tre compiti: la <strong>tonica</strong> (I) riposa, la <strong>sottodominante</strong> (IV) si allontana, la <strong>dominante</strong> (V) spinge verso casa. L’effetto di una frase dipende soprattutto dall’ultimo passo.","sec1Aria":"Finale","sec1Captions":{"authentic":"<strong>V → I: arrivo.</strong> La sensibile della dominante sale alla fondamentale e la tensione si scioglie del tutto.","half":"<strong>… → V: aperto.</strong> La frase si ferma sulla tensione, come un testo sui due punti. La risoluzione (tratteggiata) arriva solo dopo.","deceptive":"<strong>V → vi: deviazione.</strong> L’orecchio si aspetta I (tratteggiato). La sensibile risolve, ma il basso va alla fondamentale della relativa minore.","plagal":"<strong>IV → I: ritorno dolce.</strong> IV non ha la sensibile. Per questo il finale suona calmo e solenne, noto come «Amen»."},"sec2Tag":"2. Lessico delle cadenze","sec2Chip":"{n} progressioni da ascoltare","sec2Title":"Progressioni famose e che cosa contengono","sec2Lead":"Tocca una progressione: la senti in do maggiore e vedi dove va ogni voce. Le fasce larghe sono note che restano ferme.","sec2GroupAria":"Stile","sec2Aria":"Progressione di accordi","sec2Line":"Linea spessa:","sec2Bass":"basso","sec2Inner":"voce interna","sec2Top":"voce superiore","sec3Tag":"3. Loop","sec3Chip":"Stessi accordi, altro inizio","sec3Title":"Il primo accordo decide l’atmosfera","sec3Lead":"Molte canzoni pop girano sugli stessi quattro accordi. Sposta l’inizio del loop e confronta.","sec3Aria":"Inizio del loop","sec3Major":"Inizio in maggiore","sec3Minor":"Inizio in minore","sec3MajorCaption":"<strong>Chiaro e aperto</strong>, come in «Let It Be» o «With or Without You». Il loop finisce su IV invece che su I, non si ferma mai del tutto e vuole ripartire.","sec3MinorCaption":"<strong>Pensoso e nostalgico</strong>, come in «Zombie» o «Numb». Gli accordi sono gli stessi, ma è la relativa minore vi a dare l’atmosfera. Con I e V l’energia risale."};
const CHORDS_ENCYCLOPEDIA_IT = [{"id":"maj","family":"triad","tagClass":"tag-peach","badge":"Triade • Livello 1","formula":"1 – 3 – 5","name":"Triade maggiore (Do / C)","notesC":"Do · Mi · Sol","structure":"terza maggiore (4 ST) + terza minore (3 ST)","character":"Luminoso, stabile, aperto e disteso. È la triade acusticamente più equilibrata perché rispecchia i primi armonici naturali (4:5:6) della fondamentale.","usage":"Accordo di casa e chiusura di quasi ogni brano in maggiore (Tonica I), ritornelli solari, inni e melodie popolari.","offsets":[0,4,7],"bassMidi":48},{"id":"min","family":"triad","tagClass":"tag-peach","badge":"Triade • Livello 1","formula":"1 – ♭3 – 5","name":"Triade minore (Dom / Cm)","notesC":"Do · Mi♭ · Sol","structure":"terza minore (3 ST) + terza maggiore (4 ST)","character":"Caldo, riflessivo, dolcemente malinconico o serio. Abbassare la terza di un solo semitono trasforma l’intera atmosfera.","usage":"Tonica nei brani minori (i) e relativo minore espressivo (vi) in innumerevoli ballate pop.","offsets":[0,3,7],"bassMidi":48},{"id":"dim","family":"triad","tagClass":"tag-peach","badge":"Triade • Livello 1","formula":"1 – ♭3 – ♭5","name":"Triade diminuita (Do° / Cdim)","notesC":"Do · Mi♭ · Sol♭","structure":"terza minore (3 ST) + terza minore (3 ST)","character":"Stretto, teso, inquieto e misterioso. Tra fondamentale e ♭5 si crea un tritono (6 ST) che spinge con urgenza verso la risoluzione.","usage":"Accordo di sensibile sul VII grado maggiore (vii°) e sul II grado minore (ii°), nonché accordo di passaggio drammatico.","offsets":[0,3,6],"bassMidi":48},{"id":"aug","family":"triad","tagClass":"tag-peach","badge":"Triade • Livello 1","formula":"1 – 3 – ♯5","name":"Triade aumentata (Do+ / Caug)","notesC":"Do · Mi · Sol♯","structure":"terza maggiore (4 ST) + terza maggiore (4 ST)","character":"Sospeso, sognante, surreale e leggermente enigmatico. Avendo due intervalli identici (divide l’ottava in 3 parti simmetriche), l’orecchio perde per un attimo la gravità.","usage":"Linee cromatiche ascendenti (es. C → C+ → C6 → C7), ballate dei Beatles («Oh! Darling»), colonne sonore e scene oniriche.","offsets":[0,4,8],"bassMidi":48},{"id":"sus4","family":"sus","tagClass":"tag-sage","badge":"Sospeso • Livello 2","formula":"1 – 4 – 5","name":"Accordo sospeso 4 (Csus4 / Csus)","notesC":"Do · Fa · Sol","structure":"quarta giusta (5 ST) + seconda maggiore (2 ST)","character":"Aperto, in attesa e sospeso: né maggiore né minore, perché la terza è sostituita dalla quarta.","usage":"Risolve classicamente sulla terza maggiore (Csus4 → C). Celebre nei riff rock (The Who «Pinball Wizard»), folk e finali solenni.","offsets":[0,5,7],"bassMidi":48},{"id":"sus2","family":"sus","tagClass":"tag-sage","badge":"Sospeso • Livello 3","formula":"1 – 2 – 5","name":"Accordo sospeso 2 (Csus2)","notesC":"Do · Re · Sol","structure":"seconda maggiore (2 ST) + quarta giusta (5 ST)","character":"Arioso, ampio, limpido e moderno: ancora più aperto e meno pressante del sus4, lascia molto spazio alla voce.","usage":"Pop acustico, indie, ambient e arpeggi di chitarra (The Police, Coldplay, Tom Petty «Free Fallin’»).","offsets":[0,2,7],"bassMidi":48},{"id":"5","family":"sus","tagClass":"tag-sage","badge":"Colore pratico • Bicordo","formula":"1 – 5 (– 8)","name":"Power chord / Accordo di quinta (C5)","notesC":"Do · Sol (· Do)","structure":"quinta giusta (7 ST), volutamente senza terza","character":"Potente, diretto, grezzo e neutro. Senza terza, gli armonici si fondono in modo pulito anche con forte distorsione chitarristica.","usage":"Spina dorsale di rock, punk e metal: un’unica forma spostabile lungo tutta la tastiera.","offsets":[0,7,12],"bassMidi":48},{"id":"6","family":"sus","tagClass":"tag-sage","badge":"Colore pratico • 4 note","formula":"1 – 3 – 5 – 6","name":"Accordo maggiore di sesta (C6)","notesC":"Do · Mi · Sol · La","structure":"triade maggiore + sesta maggiore (9 ST)","character":"Solare, affascinante, nostalgico e accogliente, senza l’attrito della settima. (Contiene esattamente le stesse note di Am7!)","usage":"Swing, finali dei Beatles («She Loves You»), chitarra hawaiana, chanson e alternativa morbida a maj7 sulla tonica.","offsets":[0,4,7,9],"bassMidi":48},{"id":"m6","family":"sus","tagClass":"tag-sage","badge":"Colore pratico • 4 note","formula":"1 – ♭3 – 5 – 6","name":"Accordo minore di sesta (Cm6)","notesC":"Do · Mi♭ · Sol · La","structure":"triade minore + sesta maggiore (9 ST)","character":"Agrodolce, elegante e un po’ misterioso: la sesta maggiore schiarisce il minore e tra terza minore e sesta c’è un tritono. (Contiene esattamente le stesse note di Aø7!)","usage":"Come sottodominante minore con sesta aggiunta prima della dominante, come tonica minore nel jazz e nella bossa nova e nelle colonne sonore gialle.","offsets":[0,3,7,9],"bassMidi":48},{"id":"add9","family":"sus","tagClass":"tag-sage","badge":"Colore pratico • 4 note","formula":"1 – 3 – 5 – 9","name":"Accordo add9 (Cadd9)","notesC":"Do · Mi · Sol · Re","structure":"triade maggiore + nona maggiore (14 ST), senza 7ª","character":"Scintillante, fresco, emotivo e moderno. Diversamente da sus2 conserva la terza maggiore; diversamente da maj9 non ha la settima jazz.","usage":"Uno degli accordi più amati del pop e dei cantautori (Oasis «Wonderwall», Green Day, ballate acustiche).","offsets":[0,4,7,14],"bassMidi":48},{"id":"7","family":"seventh","tagClass":"tag-lilac","badge":"Settima • Livello 2","formula":"1 – 3 – 5 – ♭7","name":"Settima di dominante (C7)","notesC":"Do · Mi · Sol · Si♭","structure":"triade maggiore + settima minore (10 ST)","character":"Energico, bluesy e propulsivo. Tra la terza maggiore (Mi) e la settima minore (Si♭) vibra un tritono che attira come una calamita verso la tonica (Fa).","usage":"Motore dell’armonia occidentale sul V grado (V7 → I) e colore tipico di tutti e tre gli accordi del blues (I7, IV7, V7).","offsets":[0,4,7,10],"bassMidi":48},{"id":"maj7","family":"seventh","tagClass":"tag-lilac","badge":"Settima • Livello 2","formula":"1 – 3 – 5 – 7","name":"Settima maggiore (Cmaj7 / CΔ7)","notesC":"Do · Mi · Sol · Si","structure":"triade maggiore + settima maggiore (11 ST)","character":"Setoso, sognante, raffinato, caldo e fluttuante. Il lieve luccichio tra la settima maggiore e l’ottava dona subito eleganza e profondità.","usage":"Bossa nova, neo-soul, lo-fi, ballate jazz e accordi raffinati di tonica o sottodominante (Imaj7, IVmaj7).","offsets":[0,4,7,11],"bassMidi":48},{"id":"m7","family":"seventh","tagClass":"tag-lilac","badge":"Settima • Livello 2","formula":"1 – ♭3 – 5 – ♭7","name":"Minore settima (Cm7 / Cmin7)","notesC":"Do · Mi♭ · Sol · Si♭","structure":"triade minore + settima minore (10 ST)","character":"Vellutato, rilassato, morbido e avvolgente. La settima minore attenua la serietà del minore puro rendendolo scorrevole.","usage":"Onnipresente in funk, R&amp;B, soul, lo-fi e primo accordo della celebre cadenza jazz ii7 – V7 – Imaj7.","offsets":[0,3,7,10],"bassMidi":48},{"id":"m7b5","family":"seventh","tagClass":"tag-lilac","badge":"Settima • Livello 3","formula":"1 – ♭3 – ♭5 – ♭7","name":"Semidiminuito (Cm7♭5 / Cø7)","notesC":"Do · Mi♭ · Sol♭ · Si♭","structure":"triade diminuita + settima minore (10 ST)","character":"Agrodolce, nostalgico, pensoso ed elegantemente scuro. Meno pungente del diminuito 7, ricco di tensione autunnale.","usage":"Il II grado cardine della cadenza minore (iiø7 – V7 – i), celebre in «Autumn Leaves» e nelle colonne sonore.","offsets":[0,3,6,10],"bassMidi":48},{"id":"dim7","family":"seventh","tagClass":"tag-lilac","badge":"Settima • Livello 3","formula":"1 – ♭3 – ♭5 – ♭♭7","name":"Settima diminuita (C°7 / Cdim7)","notesC":"Do · Mi♭ · Sol♭ · Si♭♭ (La)","structure":"3 terze minori sovrapposte (3 + 3 + 3 ST)","character":"Altamente drammatico e teatrale: racchiude due tritoni intrecciati. Totalmente simmetrico: ognuna delle 4 note può fungere da fondamentale!","usage":"Tensione in musica classica e cinema muto, accordo di passaggio cromatico (C → C♯°7 → Dm7) e jolly per modulare.","offsets":[0,3,6,9],"bassMidi":48},{"id":"mMaj7","family":"seventh","tagClass":"tag-lilac","badge":"Settima • Livello 3","formula":"1 – ♭3 – 5 – 7","name":"Minore settima maggiore (Cm(maj7))","notesC":"Do · Mi♭ · Sol · Si","structure":"triade minore + settima maggiore (11 ST)","character":"Misterioso, cinematografico e teso. Nelle tre note superiori (Mi♭–Sol–Si) si nasconde una triade aumentata!","usage":"Il celebre accordo finale «James Bond» e da film noir, oltre alle linee cromatiche minori («Stairway to Heaven», «My Funny Valentine»).","offsets":[0,3,7,11],"bassMidi":48},{"id":"maj9","family":"extended","tagClass":"tag-peach","badge":"Jazz ed estensioni • Livello 4","formula":"1 – 3 – 5 – 7 – 9","name":"Accordo maggiore 9 (Cmaj9)","notesC":"Do · Mi · Sol · Si · Re","structure":"accordo maj7 + nona maggiore (14 ST)","character":"Ricco, brillante, leggero e lussuoso. Sopra la base di Do fluttua un’intera triade di Sol maggiore (Sol–Si–Re).","usage":"Neo-soul, fusion, smooth jazz, R&amp;B e finali luminosi negli arrangiamenti moderni.","offsets":[0,4,7,11,14],"bassMidi":48},{"id":"7b9","family":"extended","tagClass":"tag-peach","badge":"Jazz ed estensioni • Livello 4","formula":"1 – 3 – 5 – ♭7 – ♭9","name":"Dominante 7♭9 (C7♭9)","notesC":"Do · Mi · Sol · Si♭ · Re♭","structure":"dominante 7 + nona minore (13 ST)","character":"Focoso, drammatico, speziato e impaziente di risolvere. Sopra la fondamentale Do poggia un intero accordo di settima diminuita (Mi–Sol–Si♭–Re♭)!","usage":"La dominante classica di jazz e flamenco verso un accordo minore (V7♭9 → i): spinta irresistibile.","offsets":[0,4,7,10,13],"bassMidi":48},{"id":"7s9","family":"extended","tagClass":"tag-peach","badge":"Jazz ed estensioni • Livello 4","formula":"1 – 3 – 5 – ♭7 – ♯9","name":"Dominante 7♯9 • «Accordo Hendrix» (C7♯9)","notesC":"Do · Mi · Sol · Si♭ · Re♯","structure":"dominante 7 + nona aumentata (15 ST)","character":"Ruvido, funky, graffiante ed elettrizzante! Suona maggiore e minore insieme perché la terza maggiore (Mi) in basso urta con la ♯9 (che suona come Mi♭) in alto.","usage":"Reso immortale da Jimi Hendrix («Purple Haze»), funk, blues-rock, soul e dominanti jazz moderne.","offsets":[0,4,7,10,15],"bassMidi":48}];
const CHORDS_REFERENCE_COPY_IT = {"sec1Tag":"1. Principio base","sec1Chip":"Sovrapposizione di terze","sec1Title":"Cos’è un accordo e come si costruisce?","sec1Lead":"Un <strong>accordo</strong> riunisce almeno <strong>tre note diverse</strong> che suonano insieme o in rapida successione (<em>arpeggio</em>). La ricetta classica è sovrapporre <strong>terze</strong>: prendi una nota della scala, salta la successiva e aggiungi quella dopo.","sec1Captions":{"maj":"<strong>Terza maggiore sotto, terza minore sopra.</strong> Le note esterne formano una quinta giusta di 7 semitoni (ST): brillante, limpida e stabile.","min":"<strong>Terza minore sotto, terza maggiore sopra.</strong> Solo la nota centrale è un semitono più bassa che in maggiore. La quinta resta giusta, ma il suono diventa caldo e riflessivo.","dim":"<strong>Due terze minori.</strong> Tra le note esterne restano solo 6 semitoni, un tritono: stretto, teso e inquieto.","aug":"<strong>Due terze maggiori.</strong> La quinta si allarga a 8 semitoni. Le due distanze sono uguali, perciò il suono fluttua senza un appoggio saldo."},"sec1After":"Un’altra terza in cima trasforma la triade in un <strong>accordo di settima</strong> (<code>7</code>).","sec1BtnBuild":"▶ Nota per nota","sec1BtnCompare":"▶ Confronto: Maggiore ↔ Minore","lexTag":"2. Enciclopedia degli accordi","lexChip":"19 tipi da ascoltare","lexTitle":"Tutti i principali tipi di accordi a colpo d’occhio","lexIntro":"Tocca un simbolo: senti l’accordo e vedi quali note richiede sopra <code>C</code>.","filterTriad":"Triadi","filterSus":"Sus e colori","filterSeventh":"Settime","filterExtended":"Jazz ed estensioni","lblStructure":"Struttura:","lblCharacter":"Carattere:","lblUsage":"Uso e appiglio uditivo:","btnBlock":"▶ Accordo pieno","btnArpUp":"▶ Arpeggio ↗","btnArpDown":"▶ Arpeggio ↘","sec3Tag":"3. Rivolti e Slash Chords","sec3Chip":"Basso: 1 • 3 • 5 • 7","sec3Title":"Perché la nota più grave trasforma l’accordo","sec3Lead":"Un accordo mantiene il suo nome anche quando le note si scambiano di posto. Quanto risulta stabile dipende dalla <strong>nota più grave</strong>.","sec3Captions":["<strong>Fondamentale al basso.</strong> La posizione più stabile, ideale per iniziare e per concludere.","<strong>Terza al basso</strong> (basso numerato <code>6</code>). La fondamentale è passata in alto. Più leggero e scorrevole, collega con dolcezza gli accordi vicini.","<strong>Quinta al basso</strong> (basso numerato <code>6/4</code>). Sospeso e in attesa: prima della dominante prepara spesso la cadenza finale.","<strong>Settima al basso</strong>, possibile solo negli accordi di settima (basso numerato <code>2</code>). Tira un grado in giù, verso la terza dell’accordo di arrivo: <code>G7/F → C/E</code>."],"sec3WalkTitle":"I rivolti trasformano il basso in una linea","sec3Slash":"<strong>Leggere gli accordi con la barra:</strong> a sinistra della barra c’è l’accordo, a destra la nota più grave. <code>C/E</code> è un rivolto. In <code>F/G</code> il basso non fa parte dell’accordo, e nasce così il suono pop sospeso <code>G9sus4</code>.","sec3BtnWalkdown":"▶ Basso discendente (C – G/B – Am – C/G – F)","sec4Tag":"4. Accordi diatonici della tonalità","sec4Chip":"Scala → Accordi","sec4Title":"Quali accordi vivono naturalmente in una tonalità","sec4Lead":"Sovrapponi due terze su ogni grado di una scala usando <em>solo le sue note</em> e appare uno schema fisso. È <strong>uguale in tutte le tonalità maggiori</strong>, e allo stesso modo in tutte le minori naturali. I numeri maiuscoli indicano maggiore, i minuscoli minore, ° diminuito.","sec4KeyMajor":"Do maggiore","sec4KeyMinor":"La minore (naturale)","sec4Quality":{"major":"triade maggiore,","minor":"triade minore,","dim":"triade diminuita,"},"sec4Seventh":"con la settima","sec4MajorNote":"In due punti la scala avanza solo di un semitono: E–F (Mi–Fa) e B–C (Si–Do). Per questo la terza inferiore è a volte maggiore, a volte minore.","sec4MinorNote":"Gli stessi tasti di Do maggiore, partendo dal grado vi. In minore, v è spesso sostituito da Mi maggiore o E7: il suo Sol♯ è la sensibile e riporta alla fondamentale.","sec4MajorDegrees":[{"roman":"I","name":"C (Do)","sub":"Cmaj7 • Mag","cls":"is-major","seq":"48:60,64,67"},{"roman":"ii","name":"Dm (Rem)","sub":"Dm7 • Min","cls":"is-minor","seq":"50:62,65,69"},{"roman":"iii","name":"Em (Mim)","sub":"Em7 • Min","cls":"is-minor","seq":"52:64,67,71"},{"roman":"IV","name":"F (Fa)","sub":"Fmaj7 • Mag","cls":"is-major","seq":"53:65,69,72"},{"roman":"V","name":"G (Sol)","sub":"G7 • Mag","cls":"is-major","seq":"55:67,71,74"},{"roman":"vi","name":"Am (Lam)","sub":"Am7 • Min","cls":"is-minor","seq":"57:69,72,76"},{"roman":"vii°","name":"B° (Si°)","sub":"Bm7♭5 • Dim","cls":"is-dim","seq":"59:71,74,77"}],"sec4MinorDegrees":[{"roman":"i","name":"Am (Lam)","sub":"Am7 • Min","cls":"is-minor","seq":"45:57,60,64"},{"roman":"ii°","name":"B° (Si°)","sub":"Bm7♭5 • Dim","cls":"is-dim","seq":"47:59,62,65"},{"roman":"III","name":"C (Do)","sub":"Cmaj7 • Mag","cls":"is-major","seq":"48:60,64,67"},{"roman":"iv","name":"Dm (Rem)","sub":"Dm7 • Min","cls":"is-minor","seq":"50:62,65,69"},{"roman":"v","name":"Em (Mim)","sub":"Em7 (o E7)","cls":"is-minor","seq":"52:64,67,71"},{"roman":"VI","name":"F (Fa)","sub":"Fmaj7 • Mag","cls":"is-major","seq":"53:65,69,72"},{"roman":"VII","name":"G (Sol)","sub":"G7 • Mag","cls":"is-major","seq":"55:67,71,74"}],"sec4BtnMajScale":"▶ Ascolta tutti i 7 gradi in Do maggiore (I → vii° → I)","sec4BtnMinScale":"▶ Ascolta tutti i 7 gradi in La minore (i → VII → i)","sec5Tag":"5. Estensioni, Voicing e Condotta delle parti","sec5Chip":"9 • 11 • 13 e Voice Leading","sec5Title":"Dalla posizione base a un suono professionale","sec5ExtTitle":"9, 11 e 13: contare oltre l’ottava","sec5ExtText":"Se continui a contare oltre l’ottava (<code>8</code>), ritrovi 2, 4 e 6 come <strong>nona</strong>, <strong>undicesima</strong> e <strong>tredicesima</strong>. Lassù non si scontrano quasi più con la fondamentale e aggiungono colore.","sec5ExtLow":"sotto","sec5ExtHigh":"sopra","sec5MixTitle":"sus2, add9, 9 o maj9?","sec5MixText":"<code>sus2</code> sostituisce la terza, <code>add9</code> la mantiene. Se c’è la settima, conta la sua ampiezza: <code>C9</code> ha quella minore, <code>Cmaj9</code> quella maggiore. Tocca un simbolo per ascoltarlo.","sec5Guide":"<strong>Note guida:</strong> la terza e la settima definiscono quasi tutto il carattere di un accordo di settima. Nei voicing pieni la quinta giusta può mancare, perché risuona già negli armonici della fondamentale.","sec5VoiceTitle":"Condotta delle voci: passi brevi invece di salti","sec5VoiceAria":"Condotta delle voci","sec5VoiceJumpy":"Solo stati fondamentali","sec5VoiceSmooth":"Passi brevi","sec5JumpyCaption":"Salta tutta la mano: insieme le tre voci percorrono {n} semitoni.","sec5SmoothCaption":"Gli stessi accordi: <strong>le note comuni restano ferme</strong> (linee larghe) e le altre vanno alla nota più vicina. In tutto sono solo {n} semitoni, e la progressione suona calma e cantabile.","sec6Tag":"6. Prontuario Lead Sheet","sec6Chip":"Leggere i simboli","sec6Title":"Decifrare i simboli degli accordi ovunque","sec6Intro":"Lo stesso accordo si scrive spesso in più modi. Ecco i più comuni a colpo d’occhio:","sec6Rows":[{"code":"C","meaning":"Triade maggiore (1–3–5)"},{"code":"Cm · Cmin · C-","meaning":"Triade minore (1–♭3–5)"},{"code":"C7","meaning":"Settima di dominante (1–3–5–♭7)"},{"code":"Cmaj7 · CΔ · CΔ7 · CM7","meaning":"Settima maggiore (1–3–5–7)"},{"code":"Cm7 · C-7","meaning":"Minore settima (1–♭3–5–♭7)"},{"code":"C° · Cdim / C°7","meaning":"Diminuito / Settima diminuita"},{"code":"Cø7 · Cm7♭5","meaning":"Semidiminuito (1–♭3–♭5–♭7)"},{"code":"C+ · Caug · C(♯5)","meaning":"Triade aumentata (1–3–♯5)"},{"code":"Csus4 (Csus) · Csus2","meaning":"Sospeso: 3ª sostituita da 4ª o 2ª"},{"code":"Cadd9 · C6 · C/E","meaning":"9ª aggiunta (senza 7ª) · Sesta · Basso Mi"}],"sec6Note":"<strong>M maiuscola o minuscola?</strong> <code>CM7</code> significa <em>maggiore 7</em>, <code>Cm7</code> significa <em>minore 7</em>. Negli spartiti tedeschi e dell’Europa centrale il <code>B</code> internazionale si scrive di solito <code>H</code>, e il <code>B♭</code> si scrive <code>B</code>. Scegli la notazione nelle Impostazioni.","sec7Tag":"7. Bussola per l’orecchio","sec7Chip":"Metodo in 4 passi","sec7Title":"Come riconoscere gli accordi a orecchio","sec7Steps":["<strong>1. Colore di base:</strong> l’accordo suona luminoso (maggiore), caldo (minore), aperto (sus2/sus4) o teso (diminuito/aumentato)?","<strong>2. Quinta:</strong> è solida (giusta), stretta (♭5: diminuito, semidiminuito) o allargata (♯5: aumentato)?","<strong>3. Settima:</strong> senti un luccichio sottile (<code>maj7</code>), una spinta in avanti (<code>7</code>) o un suono morbido e rotondo (<code>m7</code>)?","<strong>4. Rivolto:</strong> canticchia la nota più grave. La senti come un terreno solido (<code>1</code>), una terza leggera (<code>3</code>) o una quinta sospesa (<code>5</code>)?"],"sec7JumpIntervals":"Vai agli Intervalli →","sec7JumpCadences":"Vai a Cadenze e Armonia →","sec7JumpCircle":"Vai al Circolo delle quinte →","sec7JumpArranging":"Vai ad Arrangiamento →"};
const PRODUCTION_REFERENCE_COPY_IT = {"sec1Tag":"1. Mappa delle frequenze","sec1Chip":"63 Hz → 12 kHz","sec1Title":"Lo spettro delle frequenze: dove vive ogni strumento","sec1Lead":"L’orecchio umano percepisce circa da <strong>20 Hz a 20 kHz</strong>, ma in modo <strong>logaritmico per ottave</strong>: ogni raddoppio (es. <code>125 Hz → 250 Hz → 500 Hz → 1 kHz</code>) suona come un passo uguale verso l’alto. Per questo gli esercizi EQ usano il <strong>rumore rosa</strong>, che distribuisce la stessa energia in ogni ottava. Tocca una banda per ascoltare l’EQ A/B o il tono puro:","btnEqAb":"▶ EQ A/B","btnTone":"▶ Tono","bands":[{"hz":63,"title":"63 Hz • Sub-bassi","range":"20 – 80 Hz","desc":"Più avvertito fisicamente che udito: fondamenta profonde di cassa, sub 808 e impatto cinematografico. In eccesso consuma headroom e rimbomba sui piccoli diffusori."},{"hz":125,"title":"125 Hz • Bassi e Punch","range":"80 – 180 Hz","desc":"Calore e spinta fisica di basso elettrico, corpo della cassa e voci gravi. Determina se la base è solida o gonfia."},{"hz":250,"title":"250 Hz • Corpo / Fango","range":"180 – 350 Hz","desc":"Corposità per chitarre, pianoforte e voce — ma è la classica <strong>zona fangosa</strong> se troppe tracce si sovrappongono. Un lieve taglio ripulisce subito."},{"hz":500,"title":"500 Hz • Legno e Cartone","range":"350 – 750 Hz","desc":"Calore legnoso degli strumenti acustici; se esagerata, il mix suona cavo o «a scatola di cartone»."},{"hz":1000,"title":"1 kHz • Nucleo e Nasale","range":"750 Hz – 1,5 kHz","desc":"Ancora centrale di quasi ogni melodia: resta leggibile anche dagli altoparlanti di uno smartphone. In eccesso diventa nasale."},{"hz":2000,"title":"2 kHz • Presenza e Attacco","range":"1,5 – 3 kHz","desc":"Intelligibilità vocale, attacco del plettro e schiocco del rullante. L’orecchio umano è molto sensibile in questa fascia."},{"hz":4000,"title":"4 kHz • Morso e Vicinanza","range":"3 – 5,5 kHz","desc":"Consonanti, graffio delle chitarre e senso di immediatezza in primo piano. Dosare con cautela per evitare affaticamento."},{"hz":8000,"title":"8 kHz • Brillantezza","range":"6 – 10 kHz","desc":"Sibilanti («S» intorno a 6–7 kHz), luccichio dei piatti e freschezza da studio su chitarra acustica e voce."},{"hz":12000,"title":"12 kHz • Aria (Air)","range":"10 – 16 kHz","desc":"Seta luminosa e ariosa sopra l’intero mix, come aprire una finestra senza aggiungere asprezza."}],"sec2Tag":"2. Capire l’equalizzatore (EQ)","sec2Chip":"Filtri • Fattore Q • Taglio vs Boost","sec2Title":"Le 4 forme di filtro e la regola «Ripulisci prima di colorare»","sec2Lead":"Un <strong>equalizzatore</strong> è un controllo di volume mirato per singole fasce di frequenza. Conoscere le quattro forme di base ti fa riconoscere subito ogni intervento:","sec2Items":["<strong>Low-Cut (Passa-alto):</strong> Rimuove tutto sotto una soglia. È lo strumento n. 1 per pulire il mix da rimbombi e bassi superflui su voci, chitarre, archi e piatti.","<strong>High-Cut (Passa-basso):</strong> Attenua tutto sopra una soglia. Ammorbidisce tracce aspre o spinge con discrezione i tappeti sullo sfondo.","<strong>Filtro a campana (Bell) e Fattore Q:</strong> Alza o abbassa attorno a una frequenza scelta. Un <em>Q basso</em> (es. <code>0,7</code>) modella in modo ampio e musicale; un <em>Q alto</em> (es. <code>4–6</code>) interviene in modo stretto e chirurgico su singole risonanze.","<strong>Low e High Shelf:</strong> Solleva o abbassa in modo uniforme tutta la gamma grave o acuta (es. +2 dB di «aria» sopra i 10 kHz).","<strong>Tagliare prima di alzare e Mascheramento:</strong> Se due strumenti competono nella stessa fascia (es. cassa e basso su 80–120 Hz), <em>attenuare</em> leggermente la parte secondaria suona quasi sempre più pulito che alzare all’infinito la principale."],"sec2BtnLowcut":"▶ A/B: Low-Cut (380 Hz)","sec2BtnHighcut":"▶ A/B: High-Cut (1,15 kHz)","sec2BtnWideQ":"▶ A/B: Q ampio (0,75)","sec2BtnNarrowQ":"▶ A/B: Q stretto (4,6)","sec2BtnCutMid":"▶ A/B: Taglio medi (−11 dB a 500 Hz)","sec3Tag":"3. Immagine stereo e Panning","sec3Chip":"Sinistra • Centro • Destra","sec3Title":"Creare ampiezza senza perdere stabilità","sec3Lead":"Con il <strong>panning</strong> distribuiamo gli strumenti tra sinistra (<code>L 100 %</code>), centro (<code>C 0 %</code>) e destra (<code>R 100 %</code>). Ascolta con cuffie o due diffusori per apprezzare l’apertura:","sec3LeftTitle":"Cosa resta al centro","sec3LeftText":"<strong>Cassa, basso, rullante e voce principale</strong> costituiscono l’asse portante centrale. I bassi portano molta energia: spostati tutti da un lato sbilanciano il mix e perdono peso in mono.","sec3RightTitle":"Cosa può aprirsi ai lati","sec3RightText":"<strong>Chitarre ritmiche, pianoforte/tastiere, cori, percussioni e contromelodie</strong> lasciano respiro alla voce. Coppie bilanciate (es. chitarra a sinistra, piano a destra) mantengono l’equilibrio.","sec3Note":"<strong>Verifica la compatibilità mono:</strong> Impianti da club, casse Bluetooth e telefoni sommano spesso L+R in <em>mono</em>. Se un effetto larghissimo suona vuoto o sottile in mono, c’è cancellazione di fase.","sec3BtnMono":"▶ 1. Mix mono stretto (tutto al centro)","sec3BtnStereo":"▶ 2. Mix stereo ampio (Chitarra S · Piano D)","sec3BtnPanSweep":"▶ 3. Corsa panoramica (Sinistra → Centro → Destra)","sec4Tag":"4. Profondità (Vicino e Lontano)","sec4Chip":"Riverbero • Delay • Suono diretto","sec4Title":"La terza dimensione: in primo piano o sullo sfondo","sec4Lead":"Un mix vivo lavora su tre assi: <strong>altezza</strong> (frequenze), <strong>larghezza</strong> (panning) e <strong>profondità</strong> (davanti ↔ dietro). Il cervello stima la distanza da tre segnali:","sec4Steps":["<strong>1. Asciutto vs Riverberato (Dry/Wet):</strong> Più suono diretto arriva, più il musicista sembra vicino. Molto <em>riverbero</em> spinge subito il suono indietro nella sala.","<strong>2. Luminosità (attenuazione acuti):</strong> L’aria assorbe gli acuti con la distanza. Un suono brillante appare vicino; uno leggermente scuro (high-cut) appare più distante.","<strong>3. Pre-Delay e Delay al posto del riverbero eccessivo:</strong> Un breve <em>pre-delay</em> (20–50 ms prima della coda) lascia la voce chiara davanti. I <em>delay</em> ritmici creano spesso più profondità con meno confusione."],"sec4BtnDry":"▶ Vicino e diretto (asciutto, davanti)","sec4BtnWet":"▶ Lontano e morbido (più basso, molto riverbero)","sec5Tag":"5. Dinamica, Compressore e Headroom","sec5Chip":"Threshold • Ratio • Attack • Release","sec5Title":"Controllare i livelli senza schiacciare la musica","sec5Lead":"La <strong>dinamica</strong> è la distanza tra i passaggi piano e forte. Un <strong>compressore</strong> è come un fader automatico rapidissimo che contiene i picchi per far emergere i dettagli:","sec5Facts":[{"title":"Threshold (Soglia)","text":"Il livello (es. −18 dBFS) oltre il quale il compressore interviene. Ciò che sta sotto passa intatto."},{"title":"Ratio (Rapporto)","text":"Quanto riduce oltre la soglia: <code>2:1</code> morbido, <code>4:1</code> deciso, da <code>10:1</code> in su agisce come limiter."},{"title":"Attack (Attacco)","text":"Rapidità di presa: <em>veloce</em> (1–5 ms) smussa i picchi; <em>lento</em> (20–40 ms) lascia passare il colpo iniziale (punch)."},{"title":"Release (Rilascio)","text":"Velocità di ritorno al livello normale — più musicale quando respira col groove del brano."}],"sec5Headroom":"<strong>Headroom e clipping digitale (<code>0 dBFS</code>):</strong> Nel digitale <code>0 dBFS</code> è un tetto rigido oltre il quale il segnale distorce duramente. Mantieni circa <code>6 dB</code> di margine durante il mix e affida il volume finale a un <strong>limiter</strong> pulito.","sec6Tag":"6. Ascolto pratico e Cura dell’udito","sec6Chip":"Fletcher-Munson e Pause","sec6Title":"Perché ascoltare a volume moderato migliora i mix e protegge le orecchie","sec6Steps":["<strong>La trappola del volume (curva di Fletcher-Munson):</strong> A volumi più alti l’orecchio percepisce automaticamente più bassi e acuti. Per questo «+1 dB più forte» sembra quasi sempre migliore: pareggia sempre i volumi nei confronti A/B!","<strong>Controllare a basso volume:</strong> Abbassa il mix a livello di conversazione. Se voce, rullante e melodia restano chiari, il bilanciamento funziona.","<strong>Pause e salute uditiva:</strong> Dopo 30–45 minuti di ascolto intenso l’orecchio si assuefà ad acuti aspri o troppi bassi. Cinque minuti di vero silenzio ricalibrano la percezione e tutelano il tuo udito."],"sec6JumpArticle":"Articolo: Corpo, Mordente e Aria →","sec6JumpPhysics":"Vai a Fisica e Suono →","sec6JumpArranging":"Vai ad Arrangiamento →"};
const MELODY_REFERENCE_COPY_IT = {"sec1Tag":"1. Gradi congiunti, Salti e Profilo","sec1Chip":"Perché una melodia resta in mente","sec1Title":"Cosa rende indimenticabile una melodia","sec1Lead":"Le melodie cantabili hanno un equilibrio semplice: molti <strong>passi</strong> verso la nota vicina e pochi <strong>salti</strong> mirati. Nell’immagine l’altezza indica l’altezza del suono e la lunghezza la durata. I salti da una quarta in su sono disegnati più spessi.","sec1Aria":"Tipo di melodia","sec1Options":{"steps":"Passi + un salto","leaps":"Solo salti"},"sec1Captions":{"steps":"<strong>I passi sostengono, il salto segna l’apice.</strong> Per gradi congiunti l’orecchio segue la linea come una frase parlata. Il salto verso l’alto apre lo spazio, poi alcuni passi in senso opposto lo bilanciano.","leaps":"<strong>Ogni movimento è un salto.</strong> La linea suona inquieta ed è difficile da ricordare."},"sec1ShapeTitle":"Quattro profili classici","sec1ShapeAria":"Profilo","sec1ShapeOptions":{"arch":"Arco","wave":"Onda","rise":"Ascesa","fall":"Discesa"},"sec1ShapeCaptions":{"arch":"<strong>Arco:</strong> sale a un apice e scende con calma. Il classico senza tempo.","wave":"<strong>Onda:</strong> ondeggia dolcemente su e giù.","rise":"<strong>Ascesa:</strong> accumula energia, per esempio verso un ritornello.","fall":"<strong>Discesa:</strong> suona come un sospiro e scioglie la tensione."},"sec2Tag":"2. Motivo, Variazione e Progressione","sec2Chip":"Da 3 note nasce una canzone","sec2Title":"Ripetere con una piccola svolta: il segreto dei tormentoni","sec2Lead":"Un <strong>motivo</strong> è la più piccola idea musicale riconoscibile, spesso solo 3–5 note con un ritmo incisivo, come il <em>ta-ta-ta-taaa</em> della Quinta di Beethoven. Una buona melodia non porta sempre idee nuove, ma <strong>ne sviluppa una</strong>.","sec2Aria":"Che cosa succede al motivo","sec2Options":{"repeat":"Ripetizione","sequence":"Progressione","rhythm":"Altro ritmo","climax":"Apice"},"sec2Captions":{"repeat":"<strong>Ripetizione esatta:</strong> l’orecchio ama riconoscere. Già la seconda volta il motivo resta in memoria.","sequence":"<strong>Progressione (sequenza):</strong> lo stesso motivo sale ogni volta di un grado, e verso il basso funziona altrettanto bene. Spinge in avanti e resta familiare.","rhythm":"<strong>Variazione ritmica:</strong> le stesse note, prima puntate, poi sincopate con una pausa. Suona fresco e resta imparentato.","climax":"<strong>Apice:</strong> alla terza volta la melodia esce dallo schema e raggiunge la nota più alta."},"sec3Tag":"3. Fraseggio e Domanda–Risposta","sec3Chip":"Antecedente • Conseguente • Respiro","sec3Title":"Punteggiatura musicale: perché le pause contano quanto le note","sec3Lead":"Senza pause una melodia suona come un testo senza punti né virgole. Di solito 2 o 4 battute formano una <strong>frase</strong>. Due frasi si comportano spesso come <strong>domanda (antecedente)</strong> e <strong>risposta (conseguente)</strong>.","sec3BtnQuestion":"▶ Domanda","sec3BtnAnswer":"▶ Risposta","sec3BtnPeriod":"▶ Domanda e risposta","sec3Question":"Domanda","sec3Answer":"Risposta","sec3Caption":"<strong>Iniziano uguali, cambia solo il finale.</strong> La domanda resta sospesa su una nota della dominante (V), spesso Re o Si: una semicadenza. La pausa la lascia agire, dà respiro alla voce e spazio per un piccolo fill. La risposta arriva sulla fondamentale sopra I: una cadenza perfetta.","sec4Tag":"4. Note dell’accordo vs Note di tensione","sec4Chip":"Melodia e Armonia","sec4Title":"Come le note melodiche si appoggiano e risolvono sugli accordi","sec4Lead":"Sopra ogni accordo le note della scala hanno ruoli diversi. Le fasce colorate mostrano le note di do maggiore: <code>1</code>, <code>3</code> e <code>5</code>. Le note con il bordo non fanno parte dell’accordo.","sec4Aria":"Note della melodia sopra do maggiore","sec4Options":{"chord":"Solo note dell’accordo","passing":"Nota di passaggio","leaning":"Appoggiatura"},"sec4Captions":{"chord":"<strong>Le note dell’accordo sono ancore stabili.</strong> Se la melodia vi si posa, soprattutto sui tempi forti, suona chiara e salda, ma anche semplice.","passing":"<strong>Nota di passaggio e nota di volta:</strong> D (re) collega C (do) ed E (mi). F (fa) si scosta un attimo e torna a E (mi). Entrambe stanno di solito sui tempi deboli.","leaning":"<strong>Appoggiatura:</strong> A (la) cade proprio sul tempo forte, fuori dall’accordo, e solo dopo scende di un grado a G (sol). Questo breve attrito crea struggimento."},"sec5Tag":"5. Forme della canzone e Arco drammatico","sec5Chip":"Intro • Strofa • Ritornello • Bridge","sec5Title":"L’architettura dei brani completi","sec5Lead":"Una canzone unisce parti contrastanti in un arco. Tocca un blocco e guarda dove si trova. Più alto è il blocco, maggiore è la tensione, a grandi linee.","sec5Parts":[{"name":"Intro","role":"Apertura e Atmosfera","desc":"Presenta tempo, tonalità e timbro — spesso con il riff o il giro d’accordi prima della voce."},{"name":"Strofa (Verse)","role":"Racconto e Base","desc":"Sviluppa il testo in un registro più calmo e grave per lasciare spazio alla crescita."},{"name":"Pre-Chorus","role":"Rampa di tensione","desc":"Breve passaggio (2–4 battute) che carica armonia e melodia per massimizzare l’attesa."},{"name":"Ritornello (Chorus)","role":"Apice e Hook","desc":"Il cuore emotivo del brano: melodia più memorabile, registro più alto e arrangiamento pieno."},{"name":"Bridge","role":"Contrasto e Svolta","desc":"Spezza lo schema dopo il 2° ritornello (nuovi accordi e profilo) per rilanciare il finale."},{"name":"Outro","role":"Chiusura","desc":"Accompagna l’energia al riposo, ripete l’hook o chiude con un accordo memorabile."}],"sec5FormLink":"La forma musicale","sec5Note":"Le canzoni moderne seguono per lo più la <strong>forma strofa–ritornello</strong> qui sopra. Gli standard jazz, i musical e molte canzoni dei Beatles (come «Yesterday») usano la <strong>forma AABA</strong>: due volte il tema principale, una parte centrale contrastante (bridge) e poi il ritorno.","sec5Aria":"Parte della canzone","sec5AabaTitle":"AABA: l’altra grande forma","sec6Tag":"6. Bussola uditiva per il dettato melodico","sec6Chip":"Metodo in 4 passi","sec6Title":"Come ricordare e riconoscere le melodie con sicurezza","sec6Steps":["<strong>1. Prima il profilo:</strong> dove sale, scende o salta la linea? Le singole note vengono dopo.","<strong>2. Partenza e arrivo:</strong> dopo la cadenza di riferimento, su quale grado (<code>Do, Mi, Sol …</code>) inizia la frase, e dove si posa?","<strong>3. Separa ritmo e altezza:</strong> prima batti o pronuncia il ritmo, poi aggiungi le note.","<strong>4. Canta dentro di te:</strong> ciò che sai ricantare in silenzio è memorizzato. Ora puoi controllare ogni nota con calma."],"sec6JumpSolfege":"Vai a Solfeggio e Gradi →","sec6JumpIntervals":"Vai agli Intervalli →","sec6JumpRhythm":"Vai a Ritmo e Tempi →","sec6JumpArranging":"Vai ad Arrangiamento →"};
const COUNTERPOINT_REFERENCE_COPY_IT = {"sec1Tag":"1. Che cos’è il contrappunto?","sec1Chip":"Punctus contra punctum","sec1Title":"Quando due melodie dialogano alla pari","sec1Lead":"<strong>Contrappunto</strong> viene dal latino <em>punctus contra punctum</em>, «punto contro punto» (punto = nota). Al posto di una melodia accompagnata si intrecciano <strong>due o più linee indipendenti</strong>. Ognuna è cantabile da sola e insieme formano un’armonia coerente.","sec1Aria":"Tessitura","sec1Options":{"homo":"Omofonia","poly":"Contrappunto"},"sec1Captions":{"homo":"<strong>Una linea guida (pensiero verticale).</strong> Le altre voci stanno sotto come accordi. Ideale quando il testo è al centro.","poly":"<strong>Due linee alla pari (pensiero orizzontale, polifonia).</strong> Ognuna ha il suo profilo e il suo ritmo. L’orecchio può seguire una voce o entrambe."},"sec2Tag":"2. I 4 moti delle parti","sec2Chip":"L’ABC della condotta vocale","sec2Title":"Come due voci possono muoversi l’una rispetto all’altra","sec2Lead":"Quando due voci passano alla nota successiva, esistono <strong>quattro tipi di moto</strong>. Decidono se le voci si fondono o restano indipendenti. I numeri in basso indicano l’intervallo: 3 è una terza, 8 un’ottava.","sec2Aria":"Tipo di moto","sec2Options":{"contrary":"Contrario","oblique":"Obliquo","parallel":"Parallelo","similar":"Retto"},"sec2Captions":{"contrary":"<strong>Una sale, l’altra scende</strong> (<em>motus contrarius</em>). Il cuore del contrappunto: la massima indipendenza e ampiezza.","oblique":"<strong>Una resta ferma, l’altra si muove</strong> (<em>motus obliquus</em>). Dà calma e orientamento ed è la base dei ritardi.","parallel":"<strong>Stessa direzione, stesso intervallo</strong> (<em>motus parallelus</em>). In terze e seste suona caldo e pieno. In quinte e ottave le voci si fondono troppo.","similar":"<strong>Stessa direzione, altro intervallo</strong> (<em>motus rectus</em>), qui terze e seste alternate. Usato con misura, mantiene l’equilibrio."},"sec3Tag":"3. Consonanza e quinte parallele","sec3Chip":"Acustica, non burocrazia","sec3Title":"Perché si evitano quinte e ottave parallele nel contrappunto","sec3Lead":"Le regole del contrappunto hanno uno scopo: <strong>ogni voce deve restare chiara e indipendente.</strong> Confronta due voci superiori sopra la stessa voce inferiore.","sec3Aria":"Voce superiore","sec3Options":{"fifths":"Quinte parallele","contrary":"Moto contrario"},"sec3Captions":{"fifths":"<strong>Sempre 5: la voce superiore diventa una copia.</strong> L’orecchio fonde per un attimo le due linee in una sola voce dal suono vuoto. La polifonia crolla.","contrary":"<strong>Ogni linea mantiene il suo profilo.</strong> Una raggiunge la nota più alta quando l’altra è sulla più bassa. Anche il ritmo può separarle: se una voce riposa su una nota lunga, l’altra può fiorire."},"sec3OvertoneTitle":"Perché le quinte si fondono","sec3OvertoneText":"Ogni nota porta con sé una serie di armonici. Più semplice è il rapporto di frequenza tra due note, più armonici coincidono. Gli armonici collegati coincidono, qui in intonazione naturale sopra C (do).","sec3Groups":{"perfect":"Consonanza perfetta","imperfect":"Consonanza imperfetta","dissonant":"Dissonanza"},"sec3OvertoneLabel":"Armonici di {a} e {b}: dei primi {max} armonici di {a}, {n} coincidono con {b}","sec3OvertoneCaptions":{"perfect":"Molti armonici coincidono e le note si fondono. Per questo, in parallelo, le voci perdono la loro indipendenza.","imperfect":"Ne coincidono pochi. Terze e seste suonano calde e colorate, e le due voci restano distinte. Sono la spina dorsale del contrappunto, anche come terza minore e sesta minore.","dissonant":"In questa zona non coincide nulla. L’attrito dà vita e slancio. Nello stile severo arriva preparato, come nota di passaggio o ritardo legato, e risolve per grado congiunto.","fourth":"Un caso particolare: dal punto di vista acustico la quarta è una consonanza. Sopra la voce più grave, però, lo stile severo la tratta come dissonanza."},"sec4Tag":"4. Le 5 specie di Fux","sec4Chip":"Gradus ad Parnassum (1725)","sec4Title":"Passo dopo passo verso il contrappunto libero","sec4Lead":"Johann Joseph Fux ideò un metodo con cui impararono Haydn, Mozart e Beethoven. Sopra una melodia calma, il <strong>cantus firmus</strong>, la seconda voce diventa più mobile in cinque livelli (<em>specie</em>). I numeri cerchiati sono dissonanze.","sec4Species":[{"name":"1ª specie","role":"1 : 1 • Nota contro nota","desc":"Una nota consonante contro ogni nota del cantus firmus. Affina il senso del moto contrario e degli intervalli puliti."},{"name":"2ª specie","role":"2 : 1 • Due contro una","desc":"Due minime per ogni nota data. Introduce ritmo scorrevole e note di passaggio dissonanti sul tempo debole."},{"name":"3ª specie","role":"4 : 1 • Quattro contro una","desc":"Quattro semiminime per nota data. Nascono archi melodici vivaci con note di passaggio e di volta."},{"name":"4ª specie","role":"Sincopi e ritardi","desc":"Una consonanza legata oltre la stanghetta crea un breve attrito dissonante (es. 7–6 o 4–3) e risolve scendendo di grado."},{"name":"5ª specie","role":"Contrappunto fiorito","desc":"Combina liberamente tutte le specie in un controcanto morbido ed espressivo — vera musica!"}],"sec4Aria":"Specie","sec4Hint":"Ascolta il breve attrito su ogni nuova nota del basso: 7, poi 6. Questo effetto di <strong>ritardo</strong> dà i brividi da Palestrina e Bach fino alle colonne sonore.","sec5Tag":"5. Imitazione, Canone e Fuga","sec5Chip":"Un’idea, molte voci","sec5Title":"Quando le voci si imitano e si rispecchiano","sec5Lead":"Il contrappunto diventa molto denso quando le voci si passano <strong>lo stesso tema</strong>. Se la voce 2 riprende il motivo poco dopo la voce 1, si parla di <strong>imitazione</strong>, spesso alla stessa altezza, un’ottava sotto o una quinta sopra.","sec5Aria":"Forma di imitazione","sec5Options":{"canon":"Canone","fugue":"Fuga"},"sec5Theme":"Tema","sec5Countersubject":"Controsoggetto","sec5Captions":{"canon":"<strong>Canone: la stessa melodia, solo più tardi.</strong> La forma più rigorosa di imitazione, mantenuta per tutto il brano, come in «Fra Martino». Nel Canone di Pachelbel tre violini formano il canone sopra un basso ripetuto.","fugue":"<strong>Fuga: risposta alla quinta.</strong> Una voce espone da sola il tema (<em>dux</em>). La successiva risponde una quinta sopra (<em>comes</em>), mentre la prima prosegue con una propria contromelodia (<em>controsoggetto</em>). Johann Sebastian Bach la portò alla perfezione."},"sec5TransformTitle":"Trasformare un tema","sec5TransformAria":"Trasformazione","sec5TransformOptions":{"inversion":"Inversione","retrograde":"Retrogrado","augmentation":"Aumentazione"},"sec5TransformCaptions":{"inversion":"<strong>A testa in giù:</strong> ogni salita diventa una discesa uguale, riflessa nella linea tratteggiata.","retrograde":"<strong>All’indietro:</strong> l’ultima nota viene per prima.","augmentation":"<strong>Al rallentatore:</strong> ogni nota dura il doppio."},"sec6Tag":"6. Il contrappunto oggi e bussola d’ascolto","sec6Chip":"Da Bach al pop e al cinema","sec6Title":"Dove incontri il contrappunto ogni giorno — e come ascoltarlo","sec6Lead":"Un <strong>walking bass</strong> nel jazz, le linee di basso di Paul McCartney con i Beatles, due chitarre che si rispondono nel rock, controcanti in un ritornello pop o in una colonna sonora: ovunque valgono gli stessi principi.","sec6Steps":["<strong>1. Segui una voce alla volta:</strong> al primo ascolto canta dentro di te la linea più alta, al secondo solo il basso.","<strong>2. Apertura e chiusura:</strong> se la linea superiore sale e il basso scende, senti fiorire il moto contrario.","<strong>3. Senti i ritardi:</strong> una breve tensione sui tempi forti che si scioglie un grado più in basso.","<strong>4. Usalo tu:</strong> tieni calma una voce quando la melodia è fitta e falla rispondere nei respiri."],"sec6JumpMelody":"Vai a Melodia e Forma →","sec6JumpIntervals":"Vai agli Intervalli →","sec6JumpChords":"Vai agli Accordi →","sec6JumpArranging":"Vai ad Arrangiamento →"};
const INTONATION_REFERENCE_COPY_IT = {"sec1Tag":"1. Che cos’è l’intonazione?","sec1Chip":"Cent e regolazione fine","sec1Title":"Più di «giusto o sbagliato»: l’arte di centrare l’altezza esatta","sec1Lead":"L’<strong>intonazione</strong> consiste nel centrare con precisione una nota nel contesto musicale — rispetto a una tonica, a un accordo o all’ensemble, non in isolamento. Le micro-variazioni si misurano in <strong>cent</strong>: 100 cent equivalgono a un semitono, 1.200 cent a un’ottava.","sec1LeftTitle":"Calante (flat, − cent)","sec1LeftText":"Suona opaca, pesante o «cedevole». Nel coro, negli archi e nei fiati accade spesso quando cala il sostegno o nelle frasi discendenti.","sec1RightTitle":"Crescente (sharp, + cent)","sec1RightText":"Suona stretta, forzata o stridula. Nasce spesso da troppa tensione, pressione d’aria o spinta — specie nel registro acuto e nei passi forti.","sec1BtnFlat":"▶ Calante (−25 ct)","sec1BtnClean":"▶ Intonata (0 ct)","sec1BtnSharp":"▶ Crescente (+25 ct)","sec2Tag":"2. Ascoltare i battimenti","sec2Chip":"Bussola acustica","sec2Title":"Perché l’orecchio sente una stonatura come un «ondeggiamento»","sec2Lead":"Quando due note sono leggermente scordate, le loro onde sonore si rafforzano e si annullano a vicenda, creando una pulsazione ritmica chiamata <strong>battimento</strong>. Più ampio è lo scarto, più rapido è lo sfarfallio. Quando la nota raggiunge il punto esatto, il battimento rallenta e svanisce in una calma luminosa. La velocità dipende anche dall’altezza: sul La4 (440 Hz) 30 cent danno circa 8 battimenti al secondo e 10 cent circa 2,5; un’ottava sotto, la metà.","sec2Facts":[{"name":"±30–35 ct (netto)","desc":"Sfarfallio veloce e agitato — facile da riconoscere e ideale per iniziare."},{"name":"±15–20 ct (medio)","desc":"Pulsazione ben udibile, simile a un leggero tremolo sopra il suono."},{"name":"±5–10 ct (fine)","desc":"Ondeggiamento lento e sottile — la fascia di precisione per coro, orchestra e studio."},{"name":"0 ct (agganciato)","desc":"Luce calma e risonanza piena — la nota «scatta al suo posto»."}],"sec2BtnFast":"▶ Battimento rapido (+30 ct)","sec2BtnSlow":"▶ Ondeggiamento lento (+10 ct)","sec2BtnLocked":"▶ Agganciato (0 ct)","sec3Tag":"3. Intonazione giusta vs. temperamento equabile","sec3Chip":"Perché 5 : 4 si aggancia","sec3Title":"In un accordo, «intonato» suona diverso dal pianoforte","sec3Lead":"Il pianoforte usa il <strong>temperamento equabile</strong> (ogni semitono misura esattamente 100 cent) così tutte le 24 tonalità funzionano allo stesso modo. Voci, archi e fiati possono modellare ogni nota in tempo reale e accordare gli accordi in <strong>intonazione giusta</strong>, allineando gli armonici senza battimenti:","sec3Ratios":[{"name":"Ottava (2 : 1)","offset":"0 ct","desc":"Identica in entrambi i sistemi — del tutto ferma, aperta e priva di attrito."},{"name":"Quinta pura (3 : 2)","offset":"+2 ct","desc":"Appena 2 cent più ampia del pianoforte — la spina dorsale stabile di ogni ensemble."},{"name":"Terza maggiore (5 : 4)","offset":"−14 ct","desc":"Sensibilmente più bassa del pianoforte! Nell’accordo maggiore crea quel caldo effetto di fusione luminosa."},{"name":"Terza minore (6 : 5)","offset":"+16 ct","desc":"Sensibilmente più alta del pianoforte — dona agli accordi minori limpidezza calma anziché pesantezza."}],"sec3Note":"<strong>Utile per l’allenamento:</strong> Nell’Allenamento intonazione vale quindi l’<em>intonazione giusta</em> rispetto al bordone o all’accordo come «intonata», proprio come in coro, quartetto e orchestra.","sec3BtnThirdEt":"▶ 3.ª maggiore equabile (+14 ct)","sec3BtnThirdJust":"▶ 3.ª maggiore giusta (5 : 4)","sec3BtnChordCompare":"▶ Accordo maggiore: equabile → giusto","sec4Tag":"4. Intonazione nel contesto musicale","sec4Chip":"Armonia e melodia","sec4Title":"La stessa nota cambia micro-intonazione a seconda del ruolo","sec4Lead":"Una buona intonazione non è mai rigida: i musicisti bilanciano di continuo l’ascolto <strong>verticale</strong> (armonico) e quello <strong>orizzontale</strong> (melodico):","sec4Items":["<strong>Terze dell’accordo (verticale):</strong> Rilassa leggermente la terza maggiore (−14 ct) negli accordi maggiori tenuti e sostieni leggermente la terza minore (+16 ct) nei minori finché i battimenti spariscono.","<strong>Sensibili (orizzontale):</strong> In una melodia la sensibile (es. Si verso Do) tende spesso un po’ verso l’alto, aumentando l’attrazione verso la nota d’arrivo.","<strong>Tonica e quinta come ancore:</strong> Basso e quinta reggono le fondamenta. Quando sono fermi, terze e seste trovano posto quasi da sole.","<strong>Volume e registro:</strong> Nei crescendo o nell’acuto voci e strumenti tendono a crescere — resta morbido e ascolta verso il basso."],"sec4BtnChordSharp":"▶ Accordo maggiore: 3.ª crescente (+18 ct sulla giusta)","sec4BtnChordJust":"▶ Accordo maggiore: intonazione giusta","sec4BtnMinorJust":"▶ Accordo minore: intonazione giusta","sec5Tag":"5. Insidie tipiche nella pratica","sec5Chip":"Voce, archi, fiati","sec5Title":"A che cosa presta particolare attenzione ogni strumento","sec5Lead":"Ogni strumento ha le sue abitudini d’intonazione: conoscerle permette di correggere all’istante a orecchio:","sec5Tips":[{"name":"Canto e coro","desc":"Linee discendenti e note lunghe tendono a calare; al contrario, tieni rilassata la terza maggiore nell’accordo finale senza spingerla in alto."},{"name":"Archi (violino, violoncello …)","desc":"Usa le corde a vuoto come riferimento di quinte pure e ascolta interiormente la nota d’arrivo prima del cambio di posizione."},{"name":"Fiati (legni e ottoni)","desc":"Imboccatura, colonna d’aria e temperatura spostano singole note — esercitarsi col bordone rende automatico il compenso."},{"name":"Chitarra e tasti","desc":"Premere troppo forte o tirare lateralmente fa crescere la nota; premi appena dietro la barretta con pressione leggera."}],"sec6Tag":"6. Bussola di studio","sec6Chip":"Strategia pratica","sec6Title":"4 passi verso un’intonazione sicura","sec6Lead":"L’intonazione fine non è un dono innato, ma un’abitudine d’ascolto: pochi minuti al giorno su un suono di riferimento affinano subito l’orecchio:","sec6Steps":["<strong>1. Lascia prima assestare la base:</strong> Assorbi per un attimo il bordone o l’accordo prima di giudicare — cerca l’«aggancio» calmo, non una nota isolata.","<strong>2. Canticchia sottovoce:</strong> Nel dubbio, canticchia prima il riferimento e poi la nota bersaglio: il corpo sente spesso subito se vuole salire o scendere.","<strong>3. Cuffie e volume moderato:</strong> Specie tra ±5 e 15 cent, i battimenti sottili sono molto più nitidi in cuffia che dall’altoparlante del telefono.","<strong>4. Unisci Bordone e Allenamento:</strong> Suona o canta scale lente con lo strumento <em>Bordone e nota di riferimento</em> e affina il giudizio dal livello 1 al 5 nell’<em>Allenamento intonazione</em>."],"sec6JumpIntervals":"Vai agli Intervalli →","sec6JumpVocals":"Vai a Canto e voce →","sec6JumpPhysics":"Vai a Fisica e suono →","sec6JumpTemperament":"Articolo: Temperamento e comma →"};
const TABLATURE_REFERENCE_COPY_IT = {"sec1Tag":"1. Sei linee, sei corde","sec1Chip":"Corda acuta in alto","sec1Title":"Un’immagine della tastiera","sec1Lead":"Una <strong>tablatura</strong>, in breve <strong>tab</strong>, ti mostra dove mettere le dita sulla chitarra. Ogni linea rappresenta una corda: in alto la <strong>corda e</strong>, sottile e acuta, in basso la <strong>corda E</strong>, spessa e grave.","sec1Memory":"<strong>Per ricordarlo:</strong> Appoggia la chitarra in piano sulle gambe, con le corde verso il soffitto. Dal tuo punto di vista la corda e acuta ora è la più lontana, quindi in alto, proprio come nella tablatura.","sec1FigTitle":"Accordo di Do maggiore: prima nota per nota, poi insieme","sec1FigText":"Da sinistra: corda A al tasto 3, corda D al tasto 2, corda G a vuoto, corda {h} al tasto 1, corda e acuta a vuoto. All’estrema destra suonano tutte e cinque insieme.","sec1BtnSeq":"Una alla volta","sec1BtnAll":"Insieme","sec1Points":["Le lettere a sinistra sono i nomi delle corde: E è Mi, A è La, D è Re, G è Sol, B è Si. Molte tablature le omettono.","«TAB» all’inizio dice solo che questa è una tablatura e non un pentagramma."],"sec2Tag":"2. Leggere i numeri","sec2Chip":"Il tasto, non il dito","sec2Title":"Ogni numero è un tasto","sec2Lead":"Il numero ti dice a quale <strong>tasto</strong> premere la corda. I tasti sono gli spazi tra le barrette di metallo sul manico. Si contano a partire dalla paletta della chitarra.","sec2Points":["<strong>3</strong> significa: premere al tasto 3. Non dice quale dito usare.","<strong>0</strong> significa corda a vuoto: pizzicare senza premere.","<strong>x</strong> significa stoppata: sfiori soltanto la corda e senti un clic.","<strong>Uno accanto all’altro</strong> significa uno dopo l’altro, da sinistra a destra. <strong>Uno sopra l’altro</strong> significa insieme.","Se su una linea non c’è un numero, quella corda non si suona."],"sec2FigTitle":"Un breve riff da seguire","sec2FigText":"Inizia così: corda A due volte a vuoto, corda A al tasto 3, corda D a vuoto. Alla fine suonano due corde insieme. L’indicatore ti mostra a che punto sei.","sec2Btn":"Ascolta il riff","sec3Tag":"3. Tablatura, diagramma o note?","sec3Chip":"Tre modi di scrivere","sec3Title":"Tre volte lo stesso accordo di La minore","sec3Lead":"Qui la tablatura e le note mostrano l’accordo nota per nota. Il diagramma lo mostra tutto in una volta.","sec3Btn":"Ascolta","sec3TabTitle":"Tablatura","sec3TabText":"<strong>Mostra</strong> corda, tasto e ordine. <strong>Mancano</strong> i nomi delle note e spesso il ritmo.","sec3GripTitle":"Diagramma dell’accordo","sec3GripLabel":"Diagramma di La minore, dalla corda E grave: non suonare, a vuoto, tasto 2, tasto 2, tasto 1, a vuoto","sec3GripText":"<strong>Mostra</strong> l’intera posizione. Le corde sono verticali, la corda E grave a sinistra, e x significa non suonare. <strong>Mancano</strong> l’ordine e il ritmo.","sec3NotesTitle":"Note","sec3NotesText":"<strong>Mostrano</strong> altezza e durata, per qualsiasi strumento. <strong>Manca</strong> la corda su cui suonare la nota.","sec3Tool":"La tastiera della chitarra può mostrarti ogni accordo anche in tablatura. Tocca lì «In tablatura».","sec4Tag":"4. Il ritmo nella tablatura","sec4Chip":"A volte c’è, a volte no","sec4Title":"Stessi numeri, ritmo diverso","sec4Lead":"I numeri ti dicono cosa suonare, ma non per quanto tempo. Troverai tre soluzioni:","sec4Points":["<strong>Nessun ritmo:</strong> Molte tablature in internet sono così. La distanza tra i numeri è al massimo un indizio.","<strong>Gambi sulla tablatura:</strong> Trattini e travature stanno vicino ai numeri o sotto le linee.","<strong>Note sopra:</strong> Il pentagramma mostra il ritmo, la tablatura la posizione."],"sec4LegendTitle":"Così scrive Lauscher","sec4LegendText":"Da sinistra: <strong>semiminima</strong> con gambo, due <strong>crome</strong> con travatura, <strong>minima</strong> con cerchio e gambo, <strong>semibreve</strong> con cerchio senza gambo. Non c’è una regola fissa, altri libri scrivono in modo diverso.","sec4ATitle":"Ritmo A","sec4AText":"Due semiminime, due crome, una semiminima.","sec4ABtn":"Ascolta il ritmo A","sec4BTitle":"Ritmo B","sec4BText":"Quattro crome, poi una minima.","sec4BBtn":"Ascolta il ritmo B","sec4Tip":"<strong>Consiglio:</strong> Prima ascolta, poi suona. Quando hai il suono nell’orecchio, la tablatura deve solo mostrarti dove trovarlo.","sec4Article":"Articolo: Questa tablatura è giusta? →","sec5Tag":"5. Segni di esecuzione","sec5Chip":"Stampati e in internet","sec5Title":"Come si suona una nota","sec5Lead":"I segni accanto ai numeri indicano la tecnica. Nell’immagine vedi il segno stampato, accanto al nome la scrittura usata nelle tablature in internet.","sec5Hammer":"Pizzica solo la prima nota. Per la seconda batti un dito sulla corda.","sec5Pull":"Pizzica solo la prima nota. Poi togli il dito e suona la nota più grave.","sec5Slide":"Il dito scivola sulla corda fino al numero successivo, verso l’alto o verso il basso.","sec5Bend":"Spingi la corda di lato finché la nota sale. ½ significa: un semitono più in alto.","sec5Vibrato":"Il dito che preme muove leggermente la corda e la nota oscilla.","sec5Palm":"Il taglio della mano poggia leggermente sulle corde vicino al ponte. Il suono è breve e smorzato.","sec5MuteName":"Nota stoppata","sec5Mute":"La mano sul manico sfiora soltanto la corda. Senti un clic, senza una nota chiara.","sec5Note":"Le tablature in internet non sono uniformi. Spesso all’inizio o alla fine c’è una legenda.","sec6Tag":"6. Accordatura e capotasto","sec6Chip":"Di solito all’inizio","sec6Title":"Prima accordare, poi suonare","sec6Lead":"Se non è indicato nulla, vale l’<strong>accordatura standard</strong>, dal grave all’acuto: E A D G {h} e. Un’altra accordatura o un capotasto è indicato di solito all’inizio della tablatura.","sec6FigTitle":"Drop D","sec6FigText":"La corda E grave si accorda un tono sotto, in D (Re). Così suoni accordi potenti sulle tre corde gravi con un solo dito.","sec6Points":["<strong>Con il capotasto</strong> i numeri si contano dal capotasto: 0 è la corda che parte dal capotasto, 2 è il secondo tasto dopo il capotasto.","Con il capotasto al tasto 2 tutto suona due semitoni più in alto. I numeri restano uguali."],"sec7Tag":"7. Basso e altri strumenti","sec7Chip":"Linee = corde","sec7Title":"Quattro corde, quattro linee","sec7Lead":"Esistono tablature per molti strumenti a pizzico, di solito con una linea per corda. Per il <strong>basso</strong> sono quattro: in alto la corda G acuta, in basso la corda E grave.","sec7FigTitle":"Linea di basso in Do maggiore","sec7FigText":"Sul telefono le note gravi si sentono meglio con le cuffie.","sec7Btn":"Ascolta la linea di basso","sec7Points":["<strong>Ukulele:</strong> anche qui quattro linee, dal basso G C E A. Di solito il G è acuto; in quel caso la linea più bassa non è la corda più grave.","<strong>Un’ottava sotto:</strong> Chitarra e basso suonano un’ottava sotto rispetto alle note scritte. Per la tablatura non cambia nulla, perché mostra la posizione."],"linkTitle":"Tablature per chitarra e basso","linkText":"Oltre alle note c’è la tablatura: le linee rappresentano le corde, i numeri i tasti.","linkBtn":"Sapere: tablatura →"};
const SOLFEGE_STEPS_IT = [{"syllable":"Do","degree":"1° grado (tonica)","semitones":0,"resolvePath":[0],"resolveDesc":"Già a riposo a casa, sulla tonica (ripetere Do conferma la stabilità)","color":"sage","character":"Saldo, pacifico, arrivo a casa","desc":"Ogni altro grado trae la propria tensione unicamente dal suo rapporto con Do. Quando una melodia si posa sul Do, il tuo orecchio finalmente respira."},{"syllable":"Re","degree":"2° grado (sopratonica)","semitones":2,"resolvePath":[2,0],"resolveDesc":"Risolve verso il basso, sulla tonica: Re → Do","color":"peach","character":"Fluttuante, curioso, in cammino","desc":"Re si accomoda tra Do e Mi. Terminare una frase su Re suona aperto e interrogativo: tende naturalmente verso Do."},{"syllable":"Mi","degree":"3° grado (terza maggiore)","semitones":4,"resolvePath":[4,2,0],"resolveDesc":"Scende con calma lungo la scala: Mi → Re → Do","color":"sage","character":"Caldo, luminoso, rassicurante, stabile","desc":"Mi definisce il carattere maggiore della tonalità. Per tornare a casa, scivola placidamente attraverso Re fino alla tonica Do."},{"syllable":"Fa","degree":"4° grado (sottodominante)","semitones":5,"resolvePath":[5,4,2,0],"resolveDesc":"Risolve verso il basso, sulla tonica: Fa → Mi → Re → Do","color":"peach","character":"Grave, appoggiato, attratto verso il basso","desc":"Fa si trova a un solo semitono sopra Mi! Quel passo stretto crea una forte gravità discendente: Fa cade prima su Mi e poi scende per Re fino a Do."},{"syllable":"Sol","degree":"5° grado (dominante)","semitones":7,"resolvePath":[7,9,11,12],"resolveDesc":"Sale verso la tonica superiore: Sol → La → Ti → Do","color":"sage","character":"Radioso, aperto, solido, secondo pilastro","desc":"A partire da Sol, la metà superiore dell’ottava si slancia verso il Do acuto (Sol → La → Ti → Do)."},{"syllable":"La","degree":"6° grado (relativa minore)","semitones":9,"resolvePath":[9,11,12],"resolveDesc":"Sale verso la tonica superiore: La → Ti → Do","color":"lilac","character":"Lirico, tenero, leggermente agrodolce","desc":"La è anche la fondamentale della scala relativa minore. Nell’ascolto tonale maggiore, La passa attraverso la sensibile Ti per raggiungere il Do acuto."},{"syllable":"Ti","degree":"7° grado (sensibile)","semitones":11,"resolvePath":[11,12],"resolveDesc":"Risoluzione magnetica diretta della sensibile: Ti → Do","color":"peach","character":"Magnetico, urgente, teso verso l’alto","desc":"Ti si sporge a un minuscolo semitono sotto il Do acuto. Nessun’altra nota della scala invoca la propria risoluzione con tanto ardore quanto Ti → Do!"}];
const SOLFEGE_STEPS_MINOR_IT = [{"syllable":"Do","degree":"1° grado (Tonica)","semitones":0,"resolvePath":[0],"resolveDesc":"Riposa già sulla tonica minore (Do viene ripetuto per confermare la stabilità)","color":"sage","character":"Casa seria, punto di riposo scuro","desc":"Anche in minore Do resta la tonica a cui tutto ritorna. L’accordo minore Do – Me – Sol colora questa casa in modo più scuro e serio che in maggiore."},{"syllable":"Re","degree":"2° grado (Sopratonica)","semitones":2,"resolvePath":[2,0],"resolveDesc":"Risolve verso il basso alla tonica: Re → Do","color":"peach","character":"Inquieto, in cerca, come un sospiro","desc":"Re sta un tono sopra Do. Poiché subito sopra arriva il Me più basso, in minore Re suona più stretto e inquieto – ricade su Do."},{"syllable":"Me","degree":"3° grado ♭ (terza minore)","semitones":3,"resolvePath":[3,2,0],"resolveDesc":"Scende lungo la scala: Me → Re → Do","color":"lilac","character":"Malinconico, caldo e scuro, riflessivo","desc":"Me è la terza minore che rende minore la tonalità – esattamente un semitono sotto il Mi del maggiore. Questa sola nota colora tutto il suono di tristezza o riflessione."},{"syllable":"Fa","degree":"4° grado (Sottodominante)","semitones":5,"resolvePath":[5,3,2,0],"resolveDesc":"Risolve verso il basso alla tonica: Fa → Me → Re → Do","color":"peach","character":"Pesante, lamentoso, attratto verso il basso","desc":"In minore Fa sta un tono sopra Me. Porta la sottodominante minore (iv) e scende per Me e Re fino a Do."},{"syllable":"Sol","degree":"5° grado (Dominante)","semitones":7,"resolvePath":[7,8,10,12],"resolveDesc":"Sale verso la tonica superiore: Sol → Le → Te → Do","color":"sage","character":"Stabile, aperto, secondo punto d’appoggio","desc":"La quinta è uguale in maggiore e in minore. Da Sol la linea sale attraverso la metà superiore della scala minore fino al Do acuto."},{"syllable":"Le","degree":"6° grado ♭ (sesta minore)","semitones":8,"resolvePath":[8,10,12],"resolveDesc":"Sale verso la tonica superiore: Le → Te → Do","color":"lilac","character":"Struggente, doloroso, drammatico","desc":"Le sta solo un semitono sopra Sol e perciò tira con forza verso il basso (Le → Sol) – tipico delle melodie minori lamentose. Qui senti la strada verso l’alto attraverso Te fino al Do acuto."},{"syllable":"Te","degree":"7° grado ♭ (settima minore)","semitones":10,"resolvePath":[10,12],"resolveDesc":"Risolve verso l’alto alla tonica superiore: Te → Do","color":"peach","character":"Morbido, modale, senza spinta di sensibile","desc":"Te sta un tono sotto il Do acuto e quindi spinge molto meno di Ti in maggiore. Per una chiusura forte, il minore armonico lo rialza a Ti – lo senti nell’accordo maggiore V della cadenza."}];
const KNOWLEDGE_ARTICLES_IT = [{"id":"art-why-ear-training","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 8.5a6 6 0 1 1 11.4 2.5c-.6 1.3-1.4 1.9-1.9 3.1-.4 1-.5 2.4-1.7 3.2A2.5 2.5 0 0 1 10 15\"/><path d=\"M10.5 8.5a2.2 2.2 0 0 1 4 1.2c0 .9-.6 1.4-1 2.2\"/><path d=\"M19.5 6.5a8 8 0 0 1 0 7\"/></svg>","badgeClass":"badge-sage","title":"Perché allenare l’orecchio?","subtitle":"Cosa sblocca un orecchio allenato, a chi serve e come iniziare","tag":"Basi & motivazione","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Perché allenare l’orecchio?</span>
        <h2>Il ponte tra la tua immaginazione e il tuo strumento</h2>
        <p class="article-lead">
          Ti sarà sicuramente capitato: senti in testa una melodia orecchiabile o ascolti una canzone che ami, ma davanti al tuo strumento vai a tentoni cercando le note giuste. L’<strong>allenamento dell’orecchio (ear training)</strong> unisce questi due mondi, rendendo motivi, tensioni armoniche e groove subito chiari all’ascolto.
        </p>

        <h3>Quali abilità concrete ti regala?</h3>
        <ul class="article-steps-list">
          <li><strong>Ricavare melodie e brani più velocemente:</strong> Anziché cercare ogni nota a caso, riconosci subito i salti (<em>«È una quinta giusta ascendente!»</em>) e le progressioni familiari (<em>«È un I–V–vi–IV!»</em>).</li>
          <li><strong>Suonare con più libertà, improvvisare e comporre:</strong> Appena senti l’effetto di una sottodominante, di una sensibile o di una sincope, suonare in gruppo, scrivere brani e arrangiare nella DAW scorre con naturalezza.</li>
          <li><strong>Intonazione migliore e intesa d’insieme:</strong> Ti accorgi prima se la tua voce o la tua corda è intonata, come si fondono due timbri e dov’è il «pocket» della band.</li>
          <li><strong>Sentire interiormente spartiti e progressioni:</strong> Una sequenza di accordi smette di essere inchiostro su carta: la ascolti dentro di te ancora prima di posare le dita.</li>
        </ul>

        <h3>A chi è utile questo allenamento?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Principianti &amp; curiosi (dagli 8 anni)</h5>
            <p>Non servono solfeggio accademico né lunghi studi. Impari ascoltando con curiosità e confrontando direttamente, sviluppando una vera intuizione musicale fin dal primo giorno.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Strumentisti &amp; cantanti</h5>
            <p>Ideale per conquistare autonomia senza spartito alla chitarra, al pianoforte o agli strumenti a fiato, e per affinare l’ascolto armonico nel coro o nella band.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Compositori, beatmaker &amp; producer</h5>
            <p>Velocizza il lavoro in studio per individuare giri di accordi, linee di basso, groove di batteria ed equilibri di frequenza nel mix.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Musicisti avanzati &amp; esami</h5>
            <p>Avanza fino alle sostituzioni di tritono, ai 15 intervalli cromatici, ai metri asimmetrici, all’equalizzazione chirurgica e alle modulazioni nel solfeggio.</p>
          </div>
        </div>

        <h3>Il grande mito: serve l’«orecchio assoluto»?</h3>
        <p>
          <strong>Assolutamente no!</strong> L’orecchio assoluto (nominare una nota isolata senza alcun riferimento) è raro e raramente indispensabile nella pratica quotidiana. Quasi tutta la musica viva si fonda sull’<strong>orecchio relativo (funzionale)</strong>: il modo in cui altezze e accordi dialogano <em>tra loro</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Prova immediata: il tuo orecchio percepisce già il contesto</h4>
          <p>Che sia in Do maggiore o in Fa maggiore, appena si stabilisce una tonalità, avverti in modo naturale il richiamo della dominante (<strong>V</strong>) e il sollievo del ritorno alla tonica (<strong>I</strong>):</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Ascolta la cadenza autentica (I – IV – V7 – I)</button>
        </div>

        <h3>Migliorare con costanza (la routine da 10 minuti)</h3>
        <ul class="article-steps-list">
          <li><strong>Breve e frequente vince sempre:</strong> Dai 5 ai 10 minuti concentrati quattro volte a settimana valgono molto più di una maratona di due ore la domenica.</li>
          <li><strong>Coinvolgi il corpo:</strong> Canticchia piano la nota obiettivo, batti il tempo col piede e confronta <strong>La tua scelta</strong> con <strong>Cercato</strong> dopo un errore.</li>
          <li><strong>Curiosità prima della pressione:</strong> Ogni errore insegna quanto una risposta esatta: è proprio il confronto diretto fianco a fianco a scolpire l’orecchio.</li>
        </ul>
      </div>
    `},{"id":"art-talking-about-music","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z\"/><path d=\"M9.5 10v3\"/><path d=\"M12.5 8.5v6\"/><path d=\"M15.5 10.5v2\"/></svg>","badgeClass":"badge-peach","title":"Come parlare di musica?","subtitle":"Condividere emozioni, immagini e impressioni con semplicità, senza gergo teorico","tag":"Ascolto & dialogo","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Percezione &amp; espressione</span>
        <h2>Parlare di musica senza note, senza accordi e senza gergo</h2>
        <p class="article-lead">
          Un brano ti commuove, ti mette all’erta o disegna un intero paesaggio interiore, ma appena ti chiedono <em>«Allora, che ne pensi?»</em>, esce solo un vago <em>«Non male»</em> o <em>«Non fa per me»</em>. Perché è così difficile mettere a parole l’ascolto, e come riuscirci con naturalezza?
        </p>

        <p>
          Molte persone si trattengono per paura di non conoscere termini tecnici o solfeggio. Eppure, tra amici, a lezione o alle prove, una bella conversazione non ha quasi mai bisogno del <strong>perché</strong> tecnico. Ciò che conta è il <strong>cosa</strong>: che cosa arriva alle tue orecchie? Che cosa si muove dentro di te? Come cambia il suono dall’inizio alla fine?
        </p>

        <div class="k-song-ref">
          <strong>Buono a sapersi:</strong> Anche grandi direttori d’orchestra, compositori di colonne sonore, fonici e direttori di coro usano ogni giorno <em>immagini sensoriali</em>. Dire <em>«L’inizio sembra una nebbia fitta e poi, all’improvviso, a metà si apre una finestra»</em> comunica spesso molto più di qualche termine tecnico asciutto.
        </div>

        <h3>1. La svolta d’oro: passare dal giudizio alla percezione</h3>
        <p>
          Verdetti secchi come <em>«noioso»</em>, <em>«strano»</em> o <em>«fantastico»</em> chiudono il discorso perché non spiegano nulla di ciò che hai sentito. Condividere una <strong>percezione</strong>, invece, apre il dialogo con 3 punti di riferimento semplici:
        </p>
        <ul class="article-steps-list">
          <li><strong>Dove, nel brano?</strong> Colloca il momento: <em>«Proprio all’inizio»</em>, <em>«Quando cresce a metà»</em>, <em>«Poco prima del finale»</em> o <em>«In quello stacco improvviso.»</em></li>
          <li><strong>Che cosa provo lì?</strong> Parla dal tuo vissuto: <em>«Per me è…»</em>, <em>«Ho l’impressione che…»</em>, <em>«Lì sento come un richiamo…»</em></li>
          <li><strong>Quale immagine quotidiana calza a pennello?</strong> Prendi in prestito parole dallo spazio, dalla luce, dal tatto o dal movimento: <em>«stretto»</em>, <em>«caldo»</em>, <em>«affannato»</em>, <em>«come lasciare finalmente uscire il respiro.»</em></li>
        </ul>

        <h3>2. Sei dimensioni quotidiane per descrivere l’ascolto</h3>
        <p>
          Non serve un dizionario accademico: quasi tutto ciò che provi ascoltando rientra in questi sei campi sensoriali che chiunque comprende:
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>A. Clima &amp; sfumature emotive</h5>
            <p>Fai un passo oltre «allegro / triste»: è <em>placido, nostalgico, fiero, giocoso, inquieto, fragile, solenne, ironico, radicato</em> o <em>agrodolce</em>? I contrasti funzionano a meraviglia: <em>«Luminoso fuori, ma stanco dentro.»</em></p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>B. Spazio, vicinanza &amp; densità</h5>
            <p>Il passaggio sembra stretto o ampio? Coppie utili: <em>fitto, pesante, carico, denso</em> contro <em>ampio, arioso, trasparente, sgombro</em>, oppure <em>sussurrato vicinissimo all’orecchio</em> contro <em>lontano, risonante in una grande cattedrale</em>.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>C. Colore, temperatura &amp; trama</h5>
            <p>Immagina di toccare o vedere il suono: è <em>caldo, dorato, vellutato, opaco, terroso, fumoso, morbido</em>, oppure <em>fresco, cristallino, argenteo, abbagliante, tagliente, granuloso, friabile, metallico</em>? Pensa anche al peso: <em>pesante come un sasso</em> contro <em>leggero come una piuma</em>.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>D. Movimento, slancio &amp; appoggio</h5>
            <p>Osserva come reagisce il tuo corpo: <em>spinto in avanti, saltellante, strascicato, esitante, cullato, circolare, senza fiato, ben piantato</em>. Chiediti: <em>Spinge avanti, culla dolcemente o congela il tempo?</em></p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>E. Curva, tensione &amp; respiro</h5>
            <p>La musica racconta una microstoria: <em>rincorsa, attesa, punto di svolta, liberazione improvvisa, ritirata, eco che si spegne, domanda lasciata nell’aria, ritorno alla calma</em>. Dire <em>«Qui trattengo il respiro»</em> lo capiscono tutti.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>F. Dialogo tra le voci</h5>
            <p>Anche senza nominare gli strumenti, descrivi i loro ruoli: <em>«Una voce si fa avanti per parlare mentre il resto tesse un tappeto morbido»</em>, <em>«come una palla che si passano»</em>, <em>«un blocco compatto»</em> oppure <em>«ognuno parla per conto suo.»</em></p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Prova sonora: ascolta contrasti senza teoria</h4>
          <p>Dimentica la teoria per dieci secondi e nota quale <strong>sensazione concreta</strong> emerge in ogni coppia:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-dense">▶ Fitto &amp; compatto</button>
            <button class="btn-tool" data-play-custom="talk-open">▶ Ampio &amp; arioso</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-warm">▶ Caldo &amp; vellutato</button>
            <button class="btn-tool" data-play-custom="talk-sharp">▶ Chiaro &amp; tagliente</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-drive">▶ Che spinge in avanti</button>
            <button class="btn-tool" data-play-custom="talk-float">▶ Fluttuante &amp; sospeso</button>
          </div>
        </div>

        <h3>3. Ciò che facilita il dialogo e ciò che lo blocca</h3>
        <p>
          Alcune abitudini frenano involontariamente il dialogo musicale o creano malintesi, soprattutto tra ascoltatori con riferimenti diversi.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Bloccante &amp; vago</h5>
            <p><strong>Etichette vuote:</strong> «Bello / brutto / scadente / professionale / antimusicale.» Sono sentenze che costringono l’altro a indovinare che cosa hai davvero sentito.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Chiaro &amp; aperto</h5>
            <p><strong>Descrivere l’evoluzione:</strong> «L’inizio morbido mi ha subito conquistato, ma a metà ho avuto l’impressione che corresse un po’ troppo e diventasse aggressivo per le mie orecchie.»</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Falsi amici tecnici</h5>
            <p>Lanciare parole come «stonato», «atonale», «satura» o «troppa dinamica» quando si intende «sfrega molto» o «manca dolcezza»: i professionisti danno a quei termini un significato preciso.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Immagini quotidiane sincere</h5>
            <p>Resta semplice: «Non conosco il termine tecnico, ma in questo punto ho la sensazione che due spigoli si sfreghino prima di ammorbidirsi.»</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Giudizi su persone o generi</h5>
            <p>«Zero emozione» o «pura musica da ascensore / commerciale». Etichettare persone o generi spegne subito la curiosità.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Nominare trama &amp; contrasto</h5>
            <p>«Per me questo passaggio scorre così liscio e uniforme che finisco per desiderare una piccola sorpresa o un rilievo che catturi l’attenzione.»</p>
          </div>
        </div>

        <h3>4. Traduttore di idee: dal vago alla chiarezza viva</h3>
        <p>
          Spesso basta una sola immagine concreta per trasformare una sensazione sfumata in qualcosa di limpidissimo per tutti:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Invece di: «Suona un po’ strano.»</strong>
              <span>Di’: «Qui per me qualcosa sfrega in modo instabile, quasi come una momentanea perdita di equilibrio.»</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Invece di: «È noiosissimo.»</strong>
              <span>Di’: «Resta a lungo esattamente nella stessa stanza emotiva; aspetto una scintilla o una svolta.»</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Invece di: «Fantastico!»</strong>
              <span>Di’: «Questa transizione si apre così all’improvviso che sembra di uscire finalmente all’aria aperta.»</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Invece di: «È troppo veloce.»</strong>
              <span>Di’: «Per me qui gli elementi si accalcano uno sull’altro: sembra affrettato anche se il tempo non cambia.»</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Invece di: «Troppo forte / fastidioso!»</strong>
              <span>Di’: «Nel passaggio potente tutto si accavalla e diventa molto penetrante per le mie orecchie.»</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Invece di: «Semplicemente triste.»</strong>
              <span>Di’: «Non è tragico: piuttosto calmo, raccolto e dolcemente consolatorio, come il tramonto.»</span>
            </div>
          </div>
        </div>

        <h3>5. Consigli pratici in base alla situazione</h3>
        <ul class="article-steps-list">
          <li><strong>Dopo un concerto o ascoltando tra amici:</strong> Sostituisci <em>«Ti è piaciuto?»</em> con domande calorose: <em>«Quale momento ti è rimasto impresso?»</em>, <em>«Che clima o scena di film abbineresti a questo brano?»</em> oppure <em>«Dove ti ha portato, e dove hai staccato?»</em></li>
          <li><strong>Nel coro, nella band o a lezione:</strong> Sottolinea prima ciò che funziona già (<em>«L’inizio ha un’intimità bellissima; nella ripresa vorrei ancora più slancio luminoso»</em>). E da allievo, osa dire <em>«Qui lo sento pesante / teso / affrettato»</em>: un bravo insegnante tradurrà subito quell’indizio sensoriale in uno strumento concreto.</li>
          <li><strong>Quando due persone sentono l’esatto opposto:</strong> Dove tu provi <em>pace</em>, un altro potrebbe percepire <em>solitudine</em>. I nostri ricordi e il nostro stato d’animo ascoltano sempre con noi: confrontare queste sensazioni sincere è ciò che rende appassionanti le conversazioni sulla musica.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Promemoria tascabile (4 domande semplici per ogni occasione)</h4>
          <p>Quando mancano le parole, scegli semplicemente <strong>uno</strong> di questi quattro spunti:</p>
          <ul class="article-steps-list">
            <li><strong>Colore &amp; clima:</strong> Caldo, morbido e scuro, oppure chiaro, fresco e tagliente?</li>
            <li><strong>Spazio:</strong> Stretto e vicinissimo, oppure ampio, aperto e arioso?</li>
            <li><strong>Movimento:</strong> Avanza, dondola, inciampa oppure resta sospeso immobile?</li>
            <li><strong>Momento chiave:</strong> Quale istante preciso fa cambiare atmosfera?</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-musical-form","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-melody",{size:24}):"","badgeClass":"badge-sage","title":"La forma musicale","subtitle":"Riconoscere la forma binaria e ternaria, il rondò e le variazioni","tag":"Ascolto e analisi","extraCopy":{"sentence":["Il «Satz» prende la rincorsa","Le stesse tre note possono aprire anche un’altra costruzione, chiamata «Satz» in tedesco e «sentence» in inglese. L’idea si ripete subito, spesso a un’altra altezza. Poi gli elementi si accorciano e spingono verso la cadenza. Il periodo domanda e risponde, il «Satz» corre verso una meta.","▶ Ascolta il «Satz»"],"strophic":["Canzone strofica","Ogni strofa porta parole nuove, ma la musica resta la stessa. Dopo la prima puoi già cantare anche tu. Molti canti popolari funzionano così, e anche «Heidenröslein» di Schubert."],"through":["Composizione continua","Qui ogni sezione ha una musica tutta sua. Così il canto può seguire la storia passo dopo passo, come in «Erlkönig» di Schubert. Lì il pianoforte, con le sue note ribattute, tiene insieme tutto. Ascolta ogni cambio di sezione: ritorna qualcosa che conosci?"],"bar":["Forma bar AAB","Due sezioni uguali, gli «Stollen», portano a una terza nuova, l’«Abgesang». Già i Minnesänger tedeschi costruivano così le loro strofe, e più tardi anche molti corali, per esempio «Wachet auf, ruft uns die Stimme». A differenza di AABA, qui la musica finisce con B."],"blues":["Blues in dodici battute","Anche molte strofe blues seguono lo schema AAB, qui con tre frasi di quattro battute. La prima si ripete, la terza risponde. Sotto, gli accordi si muovono tra il primo, il quarto e il quinto grado: I, IV e V. Ascolta l’inizio di ogni frase. La seconda comincia sul IV, la terza sul V."],"aaba":["Forma canzone AABA","Molti standard jazz seguono questo schema, e anche «Yesterday» dei Beatles. Il tema A si sente due volte, finché non ti resta nell’orecchio. Poi B, il bridge, porta qualcosa di nuovo e lascia il finale aperto. Canticchia come potrebbe continuare prima che ritorni A. Spesso ogni sezione dura otto battute. Qui sono solo due."],"verseChorus":"Le canzoni pop e rock alternano per lo più strofa e ritornello. Ogni strofa porta parole nuove, mentre il ritornello torna con le stesse parole. Qui puoi leggere come si aggiungono intro, pre-chorus e bridge:","sonataKey":"Ecco un intero movimento in miniatura. 1 è il tema principale, 2 il secondo tema e la freccia indica la transizione. 1′ è il tema principale trasformato.","sonataCompare":"La nota lunga del tema principale è il do, la tonica. Ascolta l’esposizione e la ripresa una dopo l’altra e canticchia quella nota alla fine di ognuna. Nell’esposizione il secondo tema finisce su un’altra nota, il sol. Nella ripresa ritrovi il tuo do un’ottava più in basso."},"render":() => renderMusicalFormArticle({
      heading: "Quando ritorna l’inizio?",
      lead: "La forma di un brano è il modo in cui si organizzano le sue parti. Canticchia l’inizio, poi ascolta le ripetizioni, le variazioni e i contrasti. Che cosa ritorna uguale? Che cosa cambia? Che cosa suona del tutto nuovo?",
      periodTitle: "Dal motivo al periodo",
      period: "Un motivo è un’idea breve e riconoscibile. Più motivi possono formare una frase che canti in un solo fiato. Ascolta le tre note che aprono entrambe le metà di questo periodo. L’antecedente lascia in sospeso una domanda. Il conseguente risponde con una cadenza più conclusiva.",
      periodPlay: "▶ Ascolta domanda e risposta",
      letters: "Indichiamo le sezioni più ampie con le lettere. La prima è A. Se ritorna identica, scriviamo di nuovo A. Una variante si chiama A′ e una nuova sezione B. In queste miniature ogni sezione dura due battute.",
      binary: ["Forma binaria", "A sale con due salti e torna alla nota iniziale. B parte nel registro acuto e scende con tre note più lunghe. Qui il brano finisce con B."],
      ternary: ["Forma ternaria", "L’inizio è lo stesso. Alla fine di B, canticchia le prime note di A. Questa volta la prima sezione ritorna per intero e incornicia la parte centrale."],
      rondo: ["Rondò", "A ritorna più volte come ritornello. Tra una ripresa e l’altra si inseriscono episodi diversi. Riconosci C dalle tre rapide ripetizioni di una nota grave?"],
      variations: ["Tema con variazioni", "Il tema A rimane riconoscibile in ogni variazione. In A′ cambia solo il ritmo. In A″ alcune note di passaggio riempiono i salti della melodia. Ascolta la prima e l’ultima nota."],
      sonataTitle: "Forma sonata",
      sonata: "Una sonata può avere più movimenti. La forma sonata descrive la struttura di un singolo movimento. Ascolta in quale tonalità ritorna un tema che conosci.",
      stages: [
        ["Esposizione", "Il tema principale inizia per esempio in do maggiore. Una transizione porta al secondo tema, qui in sol maggiore."],
        ["Sviluppo", "Un breve motivo attraversa diverse tonalità. Forse lo riconosci solo dal ritmo."],
        ["Ripresa", "Ritorna il tema principale. Ora anche il secondo tema è nella tonalità d’impianto di do maggiore. Una coda può concludere il movimento."]
      ],
      tipTitle: "Disegna la forma a orecchio",
      tip: "Scegli una canzone che ti piace. Al primo ascolto segna i punti in cui senti pause o cadenze nette. Al secondo verifica se dopo ogni segno inizia qualcosa di nuovo e scrivi le lettere in ordine. Se nella strofa successiva cambiano solo le parole, mantieni la stessa lettera.",
      more: "Melodia e forma della canzone"
    })},{"id":"art-music-history","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("nav-knowledge",{size:24}):"","badgeClass":"badge-lilac","title":"Storia della musica ed epoche","subtitle":"Sette tappe dal Medioevo a oggi, con esempi e brani da scoprire","tag":"Ascolto e studio","render":() => renderMusicHistoryArticle({
      heading: "Quante voci senti?",
      lead: "Ascolta i primi due esempi di seguito. La melodia resta la stessa. Che cosa cambia quando entra una seconda voce?",
      examples: "Le date orientano nell’ascolto della musica colta occidentale. Gli stili si sovrappongono. I pulsanti riproducono brevi esempi composti per questo articolo. I brani indicati sono suggerimenti per proseguire l’ascolto.",
      since: "Dal 1945",
      listen: "Da ascoltare",
      medieval: ["Medioevo", "Nel suo monastero Ildegarda di Bingen componeva canti per la liturgia. Anche se molte persone cantano insieme la stessa melodia, senti una sola linea. È la monodia. Nel Medioevo si sviluppò anche la polifonia.", "Una melodia"],
      renaissance: ["Rinascimento", "La stampa musicale favorì la circolazione delle opere. Nei mottetti di Josquin des Prez le voci riprendono le idee l’una dell’altra. Ascolta come la voce grave riprende l’inizio di quella acuta. È l’imitazione.", "Due voci"],
      baroque: ["Barocco", "A Venezia aprirono i primi teatri d’opera pubblici. Da Vivaldi a Bach, il basso continuo sosteneva spesso la musica. Il clavicembalo o il liuto suonava accordi sopra una linea di basso. Qui una figura scende per gradi sopra il basso. È una progressione melodica.", "Progressione"],
      classical: ["Classicismo viennese", "Haydn, Mozart e Beethoven segnarono la vita musicale di Vienna. Ascolta gli accordi spezzati dell’accompagnamento. La melodia inizia due volte allo stesso modo. Quale conclusione sembra una domanda e quale una risposta?", "Domanda e risposta"],
      romantic: ["Romanticismo", "Nei salotti e nelle sale da concerto si faceva cantare il pianoforte. Clara Schumann e Frédéric Chopin si esibivano come pianisti. Segui la voce superiore che scende per semitoni prima di risalire alla fine.", "Linea cromatica"],
      modern: ["Primo modernismo", "A Parigi i compositori sperimentavano con timbri e ritmi. Nel balletto La sagra della primavera di Stravinskij gli accenti sorprendono. Conta qui otto pulsazioni regolari. Gli accenti le dividono in due gruppi di tre e uno di due.", "Accenti 3 + 3 + 2"],
      contemporary: ["Dal dopoguerra a oggi", "Musica elettronica, minimalismo e molti altri stili convivono. Steve Reich lavora con figure ripetute. In Partita for 8 Voices Caroline Shaw fonde canto, parlato e sussurri. Qui a ogni ripetizione si aggiunge una nota.", "Figura crescente"],
      tipTitle: "Un solo indizio raramente basta",
      tip: "Confronta l’esempio barocco con quello minimalista. Entrambi usano la ripetizione. La figura cambia altezza o si allunga? Descrivi ciò che senti prima di collocare la musica in un’epoca.",
      world: "Sistemi musicali del mondo"
    })},{"id":"art-musical-genres","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-ensembles",{size:24}):"","badgeClass":"badge-peach","title":"Generi musicali","subtitle":"Dalla sonata al requiem. Chi suona e per quale occasione?","tag":"Ascolto e studio","render":() => renderMusicalGenresArticle({
      heading: "Che cosa rivela l’organico?",
      lead: "Un violino e un pianoforte suonano insieme. È una sonata? L’organico offre un primo indizio. Anche l’occasione, il testo e la struttura aiutano a riconoscere il genere di un brano.",
      exampleTitle: "Un’opera, tre domande",
      example: "Che cos’è la Quinta di Beethoven? Una sinfonia, il suo genere. Com’è costruito il primo movimento? Segue la forma sonata. A quale epoca appartiene? Al classicismo viennese.",
      demos: "I pulsanti riproducono brevi esempi composti per questo articolo. I brani indicati sono suggerimenti per proseguire l’ascolto.",
      listen: "Da ascoltare",
      instruments: "Chi suona la melodia?",
      sonata: ["Sonata", "La sonata ha spesso più movimenti. Può essere scritta per uno strumento solo o per due. Qui il pianoforte risponde al violino. Alla fine suonano insieme.", "Violino e pianoforte"],
      quartet: ["Quartetto d’archi", "Il nome indica sia il gruppo sia la composizione. Due violini, una viola e un violoncello hanno ciascuno la propria parte. Conta le entrate dal grave all’acuto.", "Quattro entrate"],
      symphony: ["Sinfonia", "La sinfonia è una composizione per orchestra, di solito in più movimenti. Uno strumento può emergere per un momento. Ascolta come gli ottoni riprendono la melodia degli archi.", "Orchestra"],
      concerto: ["Concerto solistico", "Uno strumento solista dialoga con l’orchestra. L’inizio è uguale a quello della sinfonia. Stavolta risponde il pianoforte con un passaggio rapido, poi torna l’intera orchestra. Quando suona tutto il gruppo si parla di tutti.", "Solo e tutti"],
      movement: "Come si muove la musica?",
      march: ["Marcia", "Un passo regolare caratterizza la marcia, spesso in 2/4 o 4/4. Conta uno, due per tutto l’esempio. La nota grave cade sul primo tempo.", "Tempo binario"],
      waltz: ["Valzer", "Il valzer è una danza in tre tempi. Qui la melodia usa le stesse note della marcia. Quanti accordi leggeri seguono ora ogni nota del basso?", "Tempo ternario"],
      suite: ["Suite", "La suite riunisce più brani autonomi. In una suite barocca si susseguono spesso danze come allemanda, corrente, sarabanda e giga. Si può anche ricavare una suite dalle musiche di un balletto."],
      voices: "Che cosa racconta la voce?",
      lied: ["Lied", "Spesso il Lied mette in musica una poesia per voce e pianoforte. Il pianoforte può evocare l’azione o commentare le parole. Qui riprende la melodia che la voce canta senza parole.", "Voce e pianoforte"],
      opera: ["Opera", "I cantanti interpretano i personaggi di una vicenda sulla scena. Il recitativo segue spesso il ritmo del parlato. In un’aria un personaggio può soffermarsi su un sentimento."],
      oratorio: ["Oratorio", "Solisti, coro e orchestra raccontano spesso una storia biblica, di solito senza messa in scena. Anche qui ci sono arie e recitativi. Un’aria isolata raramente permette di distinguere un’opera da un oratorio."],
      texts: "Quale testo viene musicato?",
      cantata: ["Cantata", "Una cantata riunisce spesso più sezioni per voci e strumenti. Può essere sacra o profana. Bach scrisse molte cantate sacre per domeniche e festività precise."],
      mass: ["Messa", "Una messa mette in musica testi liturgici come Kyrie, Gloria, Credo, Sanctus e Agnus Dei. Ascolta le quattro voci del coro passare da un accordo all’altro con lo stesso ritmo.", "Coro a quattro voci"],
      requiem: ["Requiem", "In origine il requiem è una messa per i defunti. Il nome deriva dalle parole iniziali «Requiem aeternam», riposo eterno. In seguito sono nate anche composizioni commemorative su testi scelti liberamente."],
      tipTitle: "Ascolta ancora",
      tip: "Confronta sinfonia e concerto. Chi risponde allo stesso inizio? In un brano intero, ascolta se quello strumento torna più volte in primo piano. Un breve assolo da solo non basta a riconoscere un concerto.",
      more: "Orchestre e gruppi"
    })},{"id":"art-4chords","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>","badgeClass":"badge-peach","title":"Il fenomeno dei 4 accordi","subtitle":"Perché centinaia di successi mondiali poggiano sulla stessa progressione","tag":"Cadenze & pop","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Armonia nel pop</span>
        <h2>Perché 4 accordi sorreggono 1000 successi mondiali?</h2>
        <p class="article-lead">
          Dai Beatles (<em>Let It Be</em>) ad Adele (<em>Someone Like You</em>), dai Green Day fino a Taylor Swift, una formula ricorre ovunque: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Ascolta subito la formula (in Do maggiore: C – G – Am – F):</h4>
          <p>Nota come cambia il colore emotivo battuta dopo battuta:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Ascolta i 4 accordi del pop (I – V – vi – IV)</button>
        </div>

        <h3>La psicologia nascosta in queste quattro battute</h3>
        <ul class="article-steps-list">
          <li>
            <strong>Battuta 1 – Tonica (I):</strong> Tutto inizia nitido, radicato ed evidente. Sappiamo all’istante dov’è casa.
          </li>
          <li>
            <strong>Battuta 2 – Dominante (V):</strong> Apre l’orizzonte e lancia un bello slancio in avanti.
          </li>
          <li>
            <strong>Battuta 3 – Relativa minore (vi):</strong> Ecco la svolta emotiva! Invece di rientrare docilmente a casa, l’armonia devia con una <em>cadenza d’inganno</em> e inietta un tocco agrodolce nel cuore del ritornello.
          </li>
          <li>
            <strong>Battuta 4 – Sottodominante (IV):</strong> Anziché chiudere la porta, la battuta 4 rimane aperta come un grande respiro, pronta a rilanciare la battuta 1 all’infinito!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>Spostare il punto di partenza</h4>
          <p>
            Molti producer conservano esattamente questi quattro accordi ma fanno partire il loop dal 3° accordo (la relativa minore: <strong>vi – IV – I – V</strong>), come i Toto nel ritornello di <em>Africa</em>. All’istante il giro diventa più scuro, malinconico e intenso (come <em>Numb</em> dei Linkin Park o <em>Save Tonight</em>):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Confronta la partenza in minore (vi – IV – I – V)</button>
        </div>
      </div>
    `},{"id":"art-gravity","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 4v7a6 6 0 0 0 12 0V4\"/><line x1=\"4\" y1=\"4\" x2=\"8\" y2=\"4\"/><line x1=\"16\" y1=\"4\" x2=\"20\" y2=\"4\"/><line x1=\"6\" y1=\"8\" x2=\"8\" y2=\"8\"/><line x1=\"16\" y1=\"8\" x2=\"18\" y2=\"8\"/></svg>","badgeClass":"badge-sage","title":"Magnetismo musicale: sensibile e tritono","subtitle":"Come due semitoni fanno venire al cervello la voglia di risolvere","tag":"Tensione & distensione","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Gravità armonica</span>
        <h2>Perché la musica ci attira verso la tonica come una calamita?</h2>
        <p class="article-lead">
          Quando ascoltiamo musica tonale non udiamo punti isolati: avvertiamo vere e proprie forze di attrazione. Due minuscoli meccanismi di un semitono spiegano quasi tutto.
        </p>

        <h3>1. La sensibile (7 → 1)</h3>
        <p>
          In una scala maggiore, un solo semitono separa il 7° grado (<strong>Si</strong> in Do maggiore) dalla tonica acuta (<strong>Do</strong>). Suona la scala di Do fino al Si e fermati lì: il tuo orecchio reclama letteralmente la nota finale:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Scala ferma sul Si (irrisolta!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Ascolta la risoluzione Si → Do</button>
        </div>

        <h3>2. La morsa del tritono (V7 → I)</h3>
        <p>
          Aggiungi la settima minore (<strong>Fa</strong>) all’accordo di dominante (Sol maggiore) per ottenere <strong>G7</strong>: all’improvviso due note si fronteggiano a distanza di <strong>tritono</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>Si</strong> (7° grado) vuole salire di un semitono verso <strong>Do</strong>.</li>
          <li><strong>Fa</strong> (4° grado) vuole scendere di un semitono verso <strong>Mi</strong>.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Ascolta come le due note guida convergono verso l’interno:</h4>
          <p>Prima Fa e Si vibrano insieme in una tensione viva, poi si richiudono su Mi e Do (distensione pura):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Risoluzione del tritono (Fa+Si → Mi+Do)</button>
        </div>
      </div>
    `},{"id":"art-minor-plagal","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z\"/></svg>","badgeClass":"badge-lilac","title":"L’effetto brivido: sottodominante minore iv → I","subtitle":"Dai Beatles ai Radiohead e a Disney: quando il maggiore si fa agrodolce","tag":"Segreto di composizione","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Colore armonico</span>
        <h2>Il cambio d’accordo più commovente del pop?</h2>
        <p class="article-lead">
          Immagina un pomeriggio estivo di sole (tonica maggiore <strong>I</strong>), una nuvola chiara di passaggio (sottodominante <strong>IV</strong>) e, un attimo dopo, una luce dorata e nostalgica proprio prima che torni il sereno.
        </p>

        <h3>Che cosa succede in IV → iv → I?</h3>
        <p>
          In Do maggiore, la sottodominante è un <strong>Fa maggiore (Fa – La – Do)</strong>. Abbassa la sua terza <strong>La</strong> di un semitono fino a <strong>La♭</strong> e l’accordo diventa <strong>Fa minore (iv)</strong>. Quel <strong>La♭</strong>, preso in prestito dal modo di Do minore, scivola poi con totale naturalezza verso <strong>Sol</strong> sulla tonica (disegnando una setosa linea cromatica: <strong>La → La♭ → Sol</strong>).
        </p>

        <div class="article-highlight-box">
          <h4>Ascolta il confronto diretto:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Classico: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ Tocco minore: C – F – Fm – C</button>
          </div>
        </div>

        <h3>Brani cult costruiti su questa svolta armonica</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles – «In My Life»</strong></li>
          <li><strong>Radiohead – «Creep»</strong> (l’intero giro del brano: G – B – C – Cm)</li>
          <li><strong>Oasis – «Don’t Look Back in Anger»</strong> (nel pre-ritornello)</li>
          <li><strong>Green Day – «Wake Me Up When September Ends»</strong></li>
          <li>Innumerevoli finali dell’età d’oro di <strong>Disney &amp; Pixar</strong></li>
        </ul>
      </div>
    `},{"id":"art-physics-waves","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 12c2.5-6 5.5-6 8 0s5.5 6 8 0 3.5-3 4-2\"/></svg>","badgeClass":"badge-sage","title":"Consonanza e dissonanza: la danza delle onde","subtitle":"Dai rapporti numerici semplici alle bande critiche dell’orecchio interno","tag":"Fisica & acustica","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Fisica &amp; psicoacustica</span>
        <h2>La dissonanza non è «sbagliata»: è il movimento in avanti!</h2>
        <p class="article-lead">
          Molti principianti credono che <strong>consonanza</strong> significhi «bello» e <strong>dissonanza</strong> «rotto». In realtà sono lo yin e lo yang del racconto musicale: la consonanza incarna il <em>riposo e l’approdo</em>; la dissonanza è <em>la spinta, la spezia e il desiderio</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Test lampo: la tensione ha bisogno di una risoluzione</h4>
          <p>Ascolta prima una consonanza statica e poi un attrito sospeso che si scioglie verso casa:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Solo consonanza pura (statica)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ Attrito → risoluzione</button>
          </div>
        </div>

        <h3>1. Non è tutto bianco o nero: lo spettro a 4 gradi</h3>
        <p>
          Pitagora lo misurò già su una corda tesa: più piccoli sono i numeri interi di un rapporto di frequenze, più morbidamente si fondono i due suoni. La teoria classifica gli intervalli in quattro sfumature:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Consonanza perfetta (fusione totale)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Ottava (2:1), quinta giusta (3:2) &amp; quarta giusta (4:3): così pure e incastrate da sembrare un solo suono; fatte apposta per power chord, bordoni e cadenze finali.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Ottava (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ Quinta (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ Quarta (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Consonanza imperfetta (calda &amp; colorata)</span>
              <span>5:4 · 6:5 · 5:3 · 8:5</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Terze e seste maggiori o minori: abbastanza distinte da irradiare un’emozione maggiore o minore. Curiosità: nel Medioevo le terze erano ancora classificate come dissonanze, finché il Rinascimento le trasformò nel cuore dell’armonia!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ 3ª magg. (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ 3ª min. (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ 6ª magg. (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. Dissonanza morbida (elasticità &amp; soul)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">La seconda maggiore e la settima minore offrono uno sfregamento elastico e mobile: indispensabile nel blues, nel soul R&amp;B e negli accordi di settima del jazz.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ 2ª magg. (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ 7ª min. (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Dissonanza marcata (alta tensione &amp; asprezza)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">La seconda minore, la settima maggiore e il tritono si scontrano in battimenti rapidi: come lo squalo di «Lo squalo» o una sensibile tesa verso la tonica.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Tritono (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ 7ª magg. (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ 2ª min. (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. Che cosa succede biologicamente nel tuo orecchio</h3>
        <ul class="article-steps-list">
          <li><strong>Banda critica (coclea):</strong> Sulla membrana basilare dell’orecchio interno, i sensori di frequenza sono disposti in fila. Quando due suoni si avvicinano a meno di circa il 15–20% di differenza in Hz, stimolano contemporaneamente le stesse cellule ciliate generando una sensazione di «asprezza».</li>
          <li><strong>La trappola del registro grave (Lower Interval Limit):</strong> Nelle frequenze basse i valori in hertz sono vicinissimi! Tra <code>Do2</code> (65 Hz) e <code>Mi2</code> (82 Hz) ci sono solo 17 Hz: una terza maggiore di solito «morbida» affolla la stessa banda critica e suona fangosa. Portala nel registro medio (<code>Do4 + Mi4</code>, 68 Hz di scarto) e sboccia all’istante!</li>
          <li><strong>Armonici che sfregano:</strong> Ogni nota naturale porta con sé armonici più acuti. In <code>Do4 + Si4</code> (7ª maggiore), il 2° armonico di Do4 è <code>Do5</code>: appena un semitono sopra <code>Si4</code>!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Stretto &amp; torbido (registro grave)</h5>
            <p>Due altezze si comprimono nella stessa banda critica dell’orecchio:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ 3ª maggiore grave (Do2+Mi2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ 2ª minore grave (Do2+Re♭2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Aperto &amp; nitido (registro medio / distanziato)</h5>
            <p>Lo stesso intervallo diventa cristallino appena si sale o lo si apre:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ 3ª maggiore media (Do4+Mi4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Composto e distanziato (Do3+Re♭5)</button>
          </div>
        </div>

        <h3>3. La magia del contesto: trasformare l’attrito in splendore</h3>
        <p>
          Il fatto che un’altezza risulti aspra o sontuosa dipende tanto dal suo ambiente armonico quanto dalla fisica pura. Ascolta due note nude e poi esattamente lo stesso intervallo vestito con un accordo:
        </p>

        <div class="article-highlight-box">
          <h4>Esperimento: la settima maggiore Do + Si (15 : 8)</h4>
          <p>Nudo, <strong>Do4 + Si4</strong> sfrega con forza. Infila Mi4 e Sol4 in mezzo (formando <strong>Cmaj7</strong>) e il tuo orecchio percepisce un sostegno di armonici che trasforma l’attrito in una dorata morbidezza jazzistica.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ Isolato: Do4 + Si4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ Nel contesto: Cmaj7 (Do–Mi–Sol–Si)</button>
          </div>
        </div>
      </div>
    `},{"id":"art-song-tricks","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"Le migliori canzoni di riferimento per gli intervalli","subtitle":"Da «Lo squalo» a Star Wars, «Fra Martino» e I Simpson","tag":"Metodo pratico","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Ancoraggi melodici</span>
        <h2>Riconoscere gli intervalli grazie a incipit famosi</h2>
        <p class="article-lead">
          Il trucco mentale più rapido per identificare un salto è associarlo all’inizio di un tema indimenticabile. In «Tanti auguri a te», «Seven Nation Army», «La Marsigliese» e «Twinkle, Twinkle, Little Star» la prima nota si ripete prima del salto. Ecco il tuo promemoria ascendente:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Seconda minore (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong>
              <span>Jaws (Lo squalo) / La Pantera Rosa</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Ascolta</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Seconda maggiore (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong>
              <span>Fra Martino / Tanti auguri a te (Happy Birthday)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Ascolta</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Terza minore (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Ascolta</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Terza maggiore (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong>
              <span>When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Ascolta</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Quarta giusta (P4)</strong>
              <span>La Marsigliese / Harry Potter / Marcia nuziale (Wagner)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Ascolta</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tritono (TT)</strong>
              <span>I Simpson («The Simp-sons») / Maria</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Ascolta</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Quinta giusta (P5)</strong>
              <span>Star Wars / Twinkle, Twinkle, Little Star</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Ascolta</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Sesta maggiore (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Ascolta</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ottava giusta (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Ascolta</button>
          </div>
        </div>
      </div>
    `},{"id":"art-functional","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><polygon points=\"15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5\"/></svg>","badgeClass":"badge-lilac","title":"Orecchio relativo vs. orecchio assoluto","subtitle":"Perché sentire le funzioni armoniche vale più che dare un nome alle singole note","tag":"Metodo","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Filosofia d’ascolto</span>
        <h2>Perché le relazioni contano più delle frequenze assolute</h2>
        <p class="article-lead">
          Si pensa spesso che avere «orecchio musicale» significhi sentire una tazzina tintinnare ed esclamare «Fa#!» (<em>l’orecchio assoluto</em>). Nella musica viva, invece, l’emozione nasce dalla funzione armonica.
        </p>

        <h3>Una nota isolata non ha emozione</h3>
        <p>
          La stessa nota <strong>Mi</strong> suona luminosa, calda e distesa in <strong>Do maggiore</strong> (perché lì svolge il ruolo di terza maggiore rilassata, <em>Mi</em>). Suona esattamente lo stesso <strong>Mi</strong> nella tonalità di <strong>Fa maggiore</strong>: all’improvviso arde di una tensione verso l’alto (perché è diventato la sensibile, <em>Ti</em>!).
        </p>

        <div class="article-highlight-box">
          <h4>Esperimento chiave: lo stesso Mi4 in due ruoli</h4>
          <p>Ascolta esattamente la stessa nota target <strong>Mi4</strong> due volte: prima dopo un accordo di Do maggiore (riposo tranquillo) e poi dopo un accordo di Fa maggiore (attrazione urgente):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ Mi4 in Do maggiore (Mi rilassato)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ Mi4 in Fa maggiore (sensibile Ti)</button>
          </div>
        </div>

        <p>
          Ecco perché Lauscher sviluppa <strong>l’ascolto funzionale (relativo)</strong>: non appena il tuo orecchio riconosce il <em>ruolo</em> di una nota o di un accordo dentro una tonalità, puoi trasferire subito quella sicurezza in tutte e 12 le tonalità!
        </p>
      </div>
    `},{"id":"art-world-music-cultures","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"2\" y1=\"12\" x2=\"22\" y2=\"12\"/><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"/></svg>","badgeClass":"badge-lilac","title":"Sistemi musicali del mondo: 12 note, microtonalità e cultura","subtitle":"Perché il pianoforte occidentale è solo un universo sonoro tra tanti","tag":"Musiche del mondo & acustica","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Culture, accordatura &amp; microtonalità</span>
        <h2>La griglia di 12 semitoni è un’invenzione, non una legge di natura</h2>
        <p class="article-lead">
          Se cresci con un pianoforte, una chitarra o il pop occidentale, i nostri 12 semitoni fissi per ottava sembrano ovvi. Eppure un giro del mondo sonoro rivela tutt’altro: alcune culture dividono l’ottava in 22 o 53 sfumature, piegano l’intonazione tra un tasto e l’altro del pianoforte, accordano intere orchestre con un battimento cercato apposta o costruiscono drammi interi senza la minima progressione d’accordi occidentale.
        </p>

        <h3>1. Il compromesso occidentale: perché il pianoforte è «leggermente scordato»</h3>
        <p>
          In acustica, gli intervalli più puri vibrano secondo rapporti di numeri interi semplici (<em>intonazione giusta</em>): una quinta pura vale <code>3:2</code> (~701,96 cent) e una terza maggiore pura <code>5:4</code> (386,31 cent). Ma se impili dodici quinte pure non arrivi esattamente sette ottave più in alto: resta una piccola eccedenza di circa <strong>23,5 cent</strong> (il <em>comma pitagorico</em>). Su una tastiera fissa, accordare alla perfezione una tonalità fa suonare dolorosamente stonate le tonalità lontane.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>La soluzione occidentale (XIX sec. → oggi)</h5>
            <p>Dopo i <em>buoni temperamenti</em> (come in Bach, dove ogni tonalità conservava il proprio colore), l’Occidente ha adottato il <strong>temperamento equabile a 12 note (12-TET)</strong>: ogni semitono misura esattamente <code>100 cent</code>. L’orecchio paga un piccolo pegno (ogni terza maggiore è circa <strong>+14 cent</strong> più alta e ogni quinta leggermente stretta di <strong>−2 cent</strong>), ma in cambio si può modulare liberamente in tutte e 12 le tonalità e sovrapporre una polifonia orchestrale complessa (architettura <em>verticale</em>).</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>La via di molte altre culture</h5>
            <p>Le tradizioni incentrate su una linea melodica magistrale (architettura <em>orizzontale</em>) sostenuta da una nota fissa (<em>bordone / drone</em>) non hanno bisogno di spostare accordi lungo tutto il circolo delle quinte. Per questo conservano armonici puri e cristallini, esplorano sfumature sottili tra i tasti del nostro pianoforte e costruiscono immensi universi modali (<em>Maqâmât</em>, <em>Râga</em>, <em>Dastgâh</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Confronto sonoro: accordo puro vs. temperamento equabile (12-TET)</h4>
          <p>Ascolta prima la triade maggiore acusticamente pura (<code>4:5:6</code>: quinta <code>3:2</code>, terza <code>5:4</code>) e subito dopo lo stesso accordo di Do maggiore nel temperamento equabile (12-TET). Nota il leggero tremolio della terza temperata!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Accordo puro (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Temperamento equabile 12-TET</button>
          </div>
        </div>

        <h3>2. Che cosa significa davvero «microtonalità»? (cent &amp; comma)</h3>
        <p>
          Per misurare le altezze oltre la tastiera occidentale, l’acustica divide ogni ottava in esattamente <strong>1200 cent</strong>. Ogni semitono del pianoforte equivale a <code>100 cent</code>, ma lo spazio intermedio è ricchissimo di sfumature:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>Ciò che l’orecchio riesce ancora a distinguere</strong>
            Nel registro medio, un orecchio allenato percepisce differenze di appena <strong>3–6 cent</strong>, soprattutto su note tenute, grazie ai battimenti o ai cambi di colore.
          </div>
          <div class="physics-fact-item">
            <strong>Quarto di tono &amp; tre quarti di tono</strong>
            Un vero <strong>quarto di tono</strong> vale <code>50 cent</code>, mentre un intervallo neutro di <strong>tre quarti di tono</strong> misura <code>150 cent</code>: esattamente tra il semitono e il tono, sospeso nella propria luce.
          </div>
          <div class="physics-fact-item">
            <strong>Il comma (~22–24 cent)</strong>
            La teoria turca del makam divide il tono intero in <strong>9 comma di Holder</strong> (~22,6 cent ciascuno), formando una scala finissima di <strong>53 gradi per ottava</strong>!
          </div>
          <div class="physics-fact-item">
            <strong>La nota come movimento, non come punto</strong>
            In molte culture, un suono non è un tocco fisso su un tasto, ma una curva viva fatta di appoggiature, glissandi e oscillazioni attorno a un polo tonale.
          </div>
        </div>

        <h3>3. Mondi arabo, persiano e turco: maqâm, makam &amp; dastgâh</h3>
        <p>
          Dal Maghreb al Cairo, da Baghdad e Teheran fino a Istanbul, la musica colta non avanza per concatenazioni d’accordi, ma per percorsi melodici raffinati: i <strong>Maqâmât</strong> (arabi), i <strong>Makamlar</strong> (turchi) o i <strong>Dastgâh-hâ</strong> (persiani, con le loro alterazioni <em>Koron</em> e <em>Sori</em>). Invece di una semplice scala fissa di 7 note, il musicista combina piccole cellule di 3–5 note chiamate <strong>Jins</strong> (pl. <em>Ajnâs</em>). Ogni maqâm stabilisce al tempo stesso l’intonazione fine, l’itinerario melodico (<em>Sayr</em>: da dove parte la frase, dove respira, dove risolve) e un clima interiore.
        </p>
        <p>
          Il suo emblema sonoro più celebre è l’<strong>intervallo neutro</strong>, soprattutto la <em>terza neutra</em> intorno ai <strong>350 cent</strong> (proprio a metà strada tra la nostra terza minore di 300 cent e la nostra terza maggiore di 400 cent!). Assente dal pianoforte occidentale, questo colore caldo e luminoso è il cuore dell’intero repertorio dell’<em>oud</em> e del flauto <em>ney</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Laboratorio microtonale: tre terze a confronto (maqâm Rast &amp; Bayâtî)</h4>
          <p>Confronta sulla stessa fondamentale una terza maggiore occidentale (<code>400 ct</code>), una terza neutra araba (<code>350 ct</code>) e una terza minore (<code>300 ct</code>); poi ascolta un giro in <strong>maqâm Rast</strong> e l’inflessione tipica del <strong>maqâm Bayâtî</strong>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ Maggiore vs. neutra vs. minore</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Maqâm Rast (350 &amp; 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Maqâm Bayâtî (grado a 150 ct)</button>
          </div>
        </div>

        <h3>4. Asia meridionale (Pakistan &amp; India): râga, 22 shruti, tanpura &amp; tâla</h3>
        <p>
          Nella musica classica indostana, condivisa tra l’India settentrionale e il Pakistan (dal canto <em>khyal</em> e il <em>qawwali</em> mistico al sitar, al sarangi e al bansuri), l’intero edificio poggia su un tappeto sonoro continuo e ricco di armonici: il bordone della <strong>tanpura</strong> (spesso tonica <code>Sa</code> e quinta <code>Pa</code>). Poiché l’armonia non cambia mai centro tonale, non serve alcun temperamento di compromesso.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 shruti (riferimenti microtonali):</strong> Anche se un <em>râga</em> seleziona 5, 6 o 7 gradi principali (<em>svara</em>), la loro intonazione viene scelta tra <strong>22 posizioni microtonali (shruti)</strong>. Il bassissimo <code>Ati-Komal Re</code> del râga Bhairav sta a circa 90 cent dalla tonica, un po’ più vicino di una seconda minore temperata (100 cent), creando quella gravità solenne dell’alba.</li>
          <li><strong>L’arte tra le note (meend, andolan &amp; gamak):</strong> Nel sitar come nel canto, una nota dritta e priva di ornamento sembra nuda. La bellezza nasce dal <em>meend</em> (glissando elastico che collega due altezze), dall’<em>andolan</em> (ondulazione lenta attorno a un microtono) e dal <em>gamak</em> (impulsi ornamentali vigorosi). L’arco tra le note conta quanto le note stesse.</li>
          <li><strong>Râga e momento della giornata:</strong> Un râga possiede una personalità completa: profilo ascendente (<em>aroha</em>) e discendente (<em>avaroha</em>), nota perno (<em>vadi</em>) e ora preferita (l’alba per <em>Bhairav</em> contro la notte fonda per <em>Darbari Kanada</em>).</li>
          <li><strong>Tâla (tempo ciclico):</strong> Invece di battute lineari, le <em>tabla</em> ruotano in cicli chiusi di 16 battiti (<em>teental</em>), 10 battiti (<em>jhaptal</em>) o 7 battiti (<em>rupak</em>), che convergono ogni volta verso il primo battito magnetico, il <strong>sam</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Esempio d’ascolto: râga Bhairav su bordone di tanpura (Sa–Pa)</h4>
          <p>Fai attenzione alla seconda molto bassa (<code>Ati-Komal Re</code>) e alla distensione progressiva verso il riposo finale su <code>Sa</code>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ Râga Bhairav (tanpura + intonazione a 22 shruti)</button>
          </div>
        </div>

        <h3>5. Indonesia (Giava &amp; Bali): gamelan, sléndro, pélog &amp; l’onda ombak</h3>
        <p>
          Poche tradizioni scardinano i nostri riferimenti occidentali quanto le grandi orchestre di bronzo del <strong>gamelan</strong> giavanese e balinese. Qui non esiste un diapason universale <code>La = 440 Hz</code>: <strong>ogni ensemble gamelan ha la propria accordatura unica</strong>, custodita gelosamente, tanto che due ensemble diversi di solito non possono suonare insieme.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Sléndro: 5 passi quasi equidistanti</h5>
            <p>Divide l’ottava non in 12 semitoni, ma in <strong>5 intervalli ampi e simili</strong> di circa <code>240 cent</code>. In uno sléndro puro non esiste né la terza maggiore occidentale né la quinta o la quarta esatta, costringendo l’orecchio a lasciare andare i propri automatismi legati alle triadi.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pélog &amp; ombak (l’«onda marina»)</h5>
            <p>Il <strong>pélog</strong> offre 7 gradi asimmetrici da cui si ricavano modi pentatonici ricchi di contrasto. A Bali, i metallofoni lavorano in coppia: uno leggermente più grave (<em>pengumbang</em>) e il suo gemello più acuto di circa <strong>5–8 Hz</strong> (<em>pengisep</em>). Percossi insieme, generano l’<strong>ombak</strong> («onda»): un battimento cangiante che respira, cercato come l’anima acustica dell’orchestra.</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ Scala sléndro (~240 ct equidistanti)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ Scintillio ombak balinese (~7 Hz)</button>
        </div>

        <h3>6. Africa subsahariana &amp; Asia orientale: poliritmia, blue notes e silenzio</h3>
        <ul class="article-steps-list">
          <li><strong>Africa subsahariana: cicli intrecciati &amp; asimmetria:</strong> Mentre l’Europa esplora l’armonia verticale, l’Africa occidentale e centrale dispiega architetture ritmiche vertiginose. Più voci sovrappongono pulsazioni contrapposte (<strong>3 contro 4</strong> o <strong>3 contro 2</strong>: vera <em>poliritmia</em>), tenute insieme da una campana guida asimmetrica chiamata <strong>bell timeline</strong> (come il pattern standard in 12/8 <code>x . x . x x . x . x . x</code>). Nessuno brilla da solo: tutto nasce dall’incastro collettivo e dal dialogo di <em>botta e risposta (call and response)</em>.</li>
          <li><strong>Dall’Africa occidentale al blues, al jazz &amp; al soul (blue notes!):</strong> Quando i musicisti africani deportati in Nordamerica incontrarono chitarre, pianoforti e fiati occidentali, le loro terze, quinte e settime vocali piegate verso il basso non entravano nelle caselle fisse del 12-TET. Quell’incontro creativo ha dato vita alle celebri <strong>blue notes</strong> microtonali: il cuore espressivo del blues, del gospel, del jazz e del rock moderni.</li>
          <li><strong>Asia orientale: timbro, pressione delle dita &amp; l’arte del «Ma»:</strong> Le musiche colte cinese (la cetra <em>guqin</em>, con le sue cento tecniche di attacco e glissando) o giapponese (il flauto <em>shakuhachi</em>) si appoggiano spesso a strutture pentatoniche, investendo però un universo infinito nelle inflessioni microtonali, nella grana del soffio e nel concetto temporale di <strong>Ma (間)</strong>: il silenzio vibrante tra due suoni, eloquente quanto la nota stessa.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ Timeline di campana 12/8 + poliritmia 4 contro 3</button>
        </div>

        <h3>7. Quattro assi di confronto mondiale — e che cosa guadagna il tuo orecchio</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. Scala &amp; accordatura</strong>
              <span>Occidente: 12 passi fissi da 100 cent (12-TET). Mondo: sléndro a 5 note (~240 ct), 22 shruti, makam a 53 comma o poli cantati fluidi.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. Verticale vs. orizzontale</strong>
              <span>L’Occidente racconta tramite progressioni d’accordi. Il maqâm e il râga scolpiscono linee microtonali sottili sopra un centro stabile.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. Ideale sonoro</strong>
              <span>Fusione liscia contro battimenti oceanici (<em>ombak</em>), ricchezza ronzante del ponticello del sitar (<em>jawari</em>) o timbro soffiato del bambù.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. Percezione del tempo</strong>
              <span>Battute lineari in 3/4 o 4/4 contro cicli chiusi (<em>tâla</em>), timeline asimmetriche in 12/8 o il respiro del silenzio (<em>Ma</em>).</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>Che cosa guadagna il tuo ascolto:</strong> Ogni cultura coltiva un superpotere uditivo diverso. L’armonia occidentale affina l’ascolto delle funzioni degli accordi; il maqâm e il râga affinano il tuo <strong>radar microtonale</strong> e la tua intonazione nel canto o sugli strumenti senza tasti; il gamelan e la poliritmia africana ti liberano dal conteggio rigido e radicano il ritmo in tutto il corpo. In Lauscher, allenare gli intervalli significa ascoltare <em>relazioni vive invece di semplici etichette</em>: la chiave universale di tutte le musiche del mondo.
        </div>
      </div>
    `},{"id":"art-mnemonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/><path d=\"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1.1 2h5.8c.1-.8.5-1.5 1.1-2A7 7 0 0 0 12 2z\"/></svg>","badgeClass":"badge-peach","title":"Regole mnemoniche in musica","subtitle":"Le formule classiche della teoria musicale per armature di chiave, chiavi, corde, intervalli e ritmo","tag":"Trucchi & memoria","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Trucchi &amp; memoria</span>
        <h2>Regole mnemoniche: ricordare la teoria musicale senza sforzo</h2>
        <p class="article-lead">
          Perché ricordiamo una filastrocca o un’immagine buffa in dieci secondi, mentre una lista astratta svanisce in cinque minuti? La nostra memoria adora <strong>il ritmo delle parole, le storie e gli appigli visivi</strong>. Ecco le formule mnemoniche essenziali del solfeggio in italiano.
        </p>

        <h3>1. Ordine dei diesis e dei bemolli e lettura immediata dell’armatura di chiave</h3>
        <p>
          Nel solfeggio italiano, l’ordine dei sette diesis e quello dei sette bemolli si imparano come due filastrocche ritmiche esattamente speculari l’una all’altra:
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Ordine dei 7 diesis (♯): Fa – Do – Sol – Re – La – Mi – Si</h5>
            <p>
              Si recita in due gruppi ritmici:<br>
              <strong>«Fa – Do – Sol / Re – La – Mi – Si»</strong><br>
              Tonalità maggiori in senso orario a partire dal Do (0): <strong>Sol</strong> (1♯), <strong>Re</strong> (2♯), <strong>La</strong> (3♯), <strong>Mi</strong> (4♯), <strong>Si</strong> (5♯), <strong>Fa♯</strong> (6♯).
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Ordine dei 7 bemolli (♭): Si – Mi – La – Re – Sol – Do – Fa</h5>
            <p>
              È l’ordine dei diesis letto <strong>al contrario</strong>:<br>
              <strong>«Si – Mi – La – Re / Sol – Do – Fa»</strong><br>
              (Trucco: pensa a <em>«<strong>Fa</strong>, <strong>Do</strong>, <strong>Sol</strong>, <strong>Re</strong>…»</em> e riavvolgi semplicemente il nastro).<br>
              Tonalità maggiori: <strong>Fa</strong> (1♭), <strong>Si♭</strong> (2♭), <strong>Mi♭</strong> (3♭), <strong>La♭</strong> (4♭), <strong>Re♭</strong> (5♭), <strong>Sol♭</strong> (6♭).
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Due trucchi infallibili per trovare la tonalità maggiore dall’armatura</h4>
          <ul class="article-steps-list">
            <li><strong>Con i diesis (♯):</strong> L’<em>ultimo diesis</em> è sempre la <strong>sensibile (7° grado)</strong>. Sali semplicemente di <strong>un semitono</strong> e ottieni la tonalità maggiore! (Esempio: ultimo diesis = <em>Do♯</em> → un semitono sopra = <strong>Re maggiore</strong>).</li>
            <li><strong>Con i bemolli (♭):</strong> Il <em>penultimo bemolle</em> dà direttamente il nome della tonalità maggiore! (Esempio: 3 bemolli = Si♭, <strong>Mi♭</strong>, La♭ → <strong>Mi♭ maggiore</strong>. Solo 1♭ = <strong>Fa maggiore</strong> va ricordato a parte).</li>
            <li><strong>Trovare la relativa minore:</strong> Scendi di <strong>una terza minore (3 semitoni)</strong> dalla tonica maggiore (Do maggiore → La minore, Sol maggiore → Mi minore).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Apri il circolo delle quinte interattivo</button>
        </div>

        <h3>2. Punti di riferimento sul pentagramma: chiave di violino, chiave di basso e chiave di contralto</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Chiave di violino / Sol (2ª riga) • Spazi e righe</strong>
              <span>• Il ricciolo centrale circonda la 2ª riga: <strong>Sol4</strong>.<br>• I 4 spazi dal basso verso l’alto: <strong>Fa – La – Do – Mi</strong> (la parola inglese <strong>«FACE»</strong> in notazione internazionale F–A–C–E).<br>• Le 5 righe per terze ascendenti: <strong>Mi – Sol – Si – Re – Fa</strong>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Chiave di basso / Fa (4ª riga) • Il trucco dello spostamento di terza</strong>
              <span>• I due punti circondano la 4ª riga: <strong>Fa3</strong>.<br>• <strong>Scorciatoia di lettura:</strong> Ogni nota scritta in chiave di basso si legge <strong>due nomi di nota (una terza) più in alto</strong> rispetto alla chiave di violino (es. la posizione di un <em>Do</em> in chiave di violino diventa un <em>Mi</em> in chiave di basso).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Chiave di contralto / Do sulla 3ª riga • Il Do centrale nel mezzo</strong>
              <span>La punta centrale della chiave indica esattamente la 3ª riga (quella di mezzo) = il <strong>Do4 (Do centrale)</strong>.</span>
            </div>
          </div>
        </div>

        <h3>3. Corde a vuoto: chitarra, basso, violino, viola, violoncello &amp; ukulele</h3>
        <p>
          Dalla corda più grave (la più spessa) alla più acuta (la più sottile):
        </p>
        <ul class="article-steps-list">
          <li><strong>Chitarra (6 corde: Mi – La – Re – Sol – Si – Mi / E – A – D – G – B – E):</strong> <em>«<strong>M</strong>olti <strong>L</strong>eoni <strong>R</strong>uggiscono <strong>S</strong>empre <strong>S</strong>ulla <strong>M</strong>ontagna»</em> (o con le lettere internazionali: <em>«<strong>E</strong>ddie <strong>A</strong>te <strong>D</strong>ynamite, <strong>G</strong>ood <strong>B</strong>ye <strong>E</strong>ddie»</em>).</li>
          <li><strong>Basso &amp; contrabbasso (4 corde: Mi – La – Re – Sol):</strong> Le quattro corde gravi della chitarra un’ottava sotto, accordate per quarte giuste.</li>
          <li><strong>Violino (4 corde: Sol – Re – La – Mi):</strong> Quattro quinte giuste ascendenti (come l’inizio dell’ordine dei diesis dopo Fa e Do!).</li>
          <li><strong>Viola &amp; violoncello (4 corde: Do – Sol – Re – La):</strong> Quattro quinte giuste ascendenti a partire dal Do.</li>
          <li><strong>Ukulele (Sol – Do – Mi – La / G – C – E – A):</strong> Accordatura standard in Do con la 4ª corda (Sol) acuta.</li>
        </ul>

        <h3>4. Canzoni di riferimento per riconoscere gli intervalli a orecchio</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Seconda minore (1 st) &amp; seconda maggiore (2 st)</strong>
              <span>• <strong>2ª minore:</strong> <em>Jaws (Lo squalo)</em> ascendente / <em>Per Elisa (Für Elise)</em> discendente.<br>• <strong>2ª maggiore:</strong> <em>Fra Martino</em> (le prime due note: Do–Re) o <em>Tanti auguri a te</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ 2ª min.</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Terza minore (3 st) &amp; terza maggiore (4 st)</strong>
              <span>• <strong>3ª minore:</strong> <em>Greensleeves</em> o la <em>Ninna nanna di Brahms</em> ascendente / <em>Il cuculo</em> o <em>Hey Jude</em> discendente.<br>• <strong>3ª maggiore:</strong> <em>Oh When the Saints</em> ascendente / <em>Summertime</em> discendente.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ 3ª magg.</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Quarta giusta (5 st) &amp; tritono (6 st)</strong>
              <span>• <strong>Quarta giusta:</strong> <em>La Marsigliese («Allons en-fants»)</em> o la <em>Marcia nuziale</em> (Wagner).<br>• <strong>Tritono (4ª aum. / 5ª dim.):</strong> <em>I Simpson</em> o <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Tritono</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Quinta giusta (7 st), sesta maggiore (9 st) &amp; ottava (12 st)</strong>
              <span>• <strong>Quinta giusta:</strong> <em>Star Wars</em> o <em>Twinkle, Twinkle, Little Star (Do → Sol)</em>.<br>• <strong>Sesta maggiore:</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Ottava:</strong> <em>Somewhere Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ Quinta</button>
          </div>
        </div>

        <h3>5. Modi, triadi &amp; sillabe ritmiche</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>I 7 modi e la loro nota caratteristica</h5>
            <p>
              Sui tasti bianchi da <strong>Do a Si</strong>:<br>
              <strong>Ionico (Do) – Dorico (Re) – Frigio (Mi) – Lidio (Fa) – Misolidio (Sol) – Eolio (La) – Locrio (Si)</strong>.<br>
              <strong>Riferimenti uditivi immediati:</strong><br>
              • Maggiore + <strong>♯4</strong> luminosa = <strong>Lidio</strong><br>
              • Maggiore + <strong>♭7</strong> blues/rock = <strong>Misolidio</strong><br>
              • Minore + <strong>♮6</strong> chiara = <strong>Dorico</strong><br>
              • Minore + <strong>♭2</strong> flamenca = <strong>Frigio</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Parole ritmiche &amp; formule degli accordi</h5>
            <p>
              <strong>Dire il ritmo prima di contarlo:</strong><br>
              • Semiminima (♩): <em>«Pan»</em> / <em>«Ta»</em><br>
              • Due crome (♪♪): <em>«Ca-sa»</em> / <em>«Ti-ti»</em><br>
              • Terzina (3 per battito): <em>«Mu-si-ca»</em> / <em>«Ter-zi-na»</em><br>
              • Quattro semicrome (4 per battito): <em>«Cioc-co-la-to»</em><br>
              <strong>Ricetta delle triadi (semitoni):</strong><br>
              • <strong>Maggiore = 4 + 3</strong> • <strong>Minore = 3 + 4</strong><br>
              • <strong>Diminuita = 3 + 3</strong> • <strong>Aumentata = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `},{"id":"art-nashville-number-system","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3.5\" width=\"18\" height=\"17\" rx=\"2.5\"/><line x1=\"3\" y1=\"12\" x2=\"21\" y2=\"12\" opacity=\"0.55\"/><line x1=\"12\" y1=\"3.5\" x2=\"12\" y2=\"20.5\" opacity=\"0.55\"/><text x=\"7.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">1</text><text x=\"16.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"7.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">5</text><text x=\"16.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"5.8\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">6-</text></svg>","badgeClass":"badge-peach","title":"Il sistema numerico di Nashville","subtitle":"Come i numeri al posto dei nomi degli accordi permettono di trasporre in pochi secondi","tag":"Studio e pratica","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Pratica in studio e armonia</span>
        <h2>Il sistema numerico di Nashville (NNS)</h2>
        <p class="article-lead">
          Immagina una sessione di registrazione: cinque musicisti ascoltano una canzone per la prima volta, buttano giù in tre minuti un foglio con numeri come <strong>1 – 5 – 6- – 4</strong> e, quando il cantante dice <em>«Abbassiamola di un tono!»</em>, nessuno cambia un solo numero. Ecco perché è nato il <strong>Nashville Number System</strong>.
        </p>

        <h3>1. Come è nato questo sistema?</h3>
        <p>
          Le sue radici affondano nella <strong>Nashville di fine anni ’50</strong>, lungo la leggendaria <em>Music Row</em>:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Neal Matthews Jr. e The Jordanaires (fine anni ’50):</strong> Come coristi di Elvis Presley e delle stelle del country, adattavano ogni giorno arrangiamenti vocali a cantanti e tonalità sempre diversi. Neal Matthews iniziò ad annotare gli accordi con i numeri della scala invece di lettere fisse.
          </li>
          <li>
            <strong>Charlie McCoy e gli studi (anni ’60):</strong> Il polistrumentista <strong>Charlie McCoy</strong> riprese l’idea e la perfezionò per l’intera sezione ritmica (chitarra, basso, pianoforte, batteria). In sessioni di 3 ore con il mitico <em>Nashville A-Team</em> si incidevano tre o quattro brani di fila senza spartiti scritti in anticipo.
          </li>
          <li>
            <strong>Da codice di studio a standard mondiale:</strong> Poiché funziona all’istante in tutte e 12 le tonalità, oggi si usa nel pop, nel rock, nel gospel e nelle band live di tutto il mondo.
          </li>
        </ul>

        <h3>2. Come funziona?</h3>
        <p>
          Al posto dei nomi fissi degli accordi, numeri i <strong>7 gradi della scala maggiore</strong> da <strong>1 a 7</strong> e annoti la tonalità una sola volta in cima (ad esempio <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 — I tre accordi maggiori (Tonica, Sottodominante, Dominante)</strong>
              <span>Senza simboli aggiuntivi: in Do maggiore sono <strong>C (1)</strong>, <strong>F (4)</strong> e <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- — I tre accordi minori</strong>
              <span>Un trattino (<strong>-</strong>) o <strong>m</strong> indica minore: in Do maggiore sono <strong>Dm (2-)</strong>, <strong>Em (3-)</strong> e <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° — Il grado diminuito (o 5/7)</strong>
              <span>Il 7° grado è diminuito (in Do: <strong>B°</strong>), ma nel pop e nel country viene spesso sostituito dal rivolto <strong>5/7</strong> (G/B).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Differenza rispetto ai numeri romani (I – V – vi – IV)</h4>
          <p>
            Armonicamente significano esattamente la stessa cosa. Le cifre arabe sono semplicemente più veloci da scrivere a mano e si leggono senza errori da un leggio poco illuminato (nessuno confonde <code>4</code> con <code>6-</code>, mentre <code>iv</code> e <code>vi</code> si assomigliano molto).
          </p>
        </div>

        <h3>3. Simboli chiave di una chart (stenografia da studio)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">Trattino (o m) = accordo minore</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">Barra = accordo su un altro basso</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">Sottolineato = 2 accordi in una battuta (Split Bar)</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">Rombo = suona una volta e lascia risuonare</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">Cerchietto = triade diminuita</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">Push = ingresso anticipato (sincope)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li><strong>1 numero = 1 battuta intera:</strong> Ogni cifra occupa in genere 4 battiti.</li>
          <li><strong>Brani minori:</strong> Molti turnisti li annotano nella relativa maggiore (partendo da <strong>6-</strong>) per mantenere gli stessi schemi.</li>
        </ul>

        <h3>4. Colori da studio e accordi con barra (Slash)</h3>
        <p>
          Oltre ai 7 gradi diatonici, queste sei soluzioni compaiono ogni giorno in studio (esempi in <strong>Do maggiore</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row"><div><strong>1/3 (C/E) — Primo rivolto</strong><span>Collega in modo fluido <strong>1 → 1/3 → 4</strong> (C → C/E → F) con una linea di basso ascendente.</span></div></div>
          <div class="song-cheat-row"><div><strong>4/5 (F/G) — Sospensione gospel / pop</strong><span>Tensione calda e sospesa prima di risolvere su <strong>1</strong>.</span></div></div>
          <div class="song-cheat-row"><div><strong>5/7 (G/B) — Basso sensibile verso 1</strong><span>Sostituisce spesso il 7° nelle discese classiche come <strong>1 → 5/7 → 6-</strong>.</span></div></div>
          <div class="song-cheat-row"><div><strong>♭7 (B♭) — Colore rock e country</strong><span>Prestito misolidio classico (<strong>1 – ♭7 – 4 – 1</strong>).</span></div></div>
          <div class="song-cheat-row"><div><strong>4- (Fm) — Sottodominante minore</strong><span>Il passaggio <strong>4 → 4- → 1</strong> aggiunge subito una sfumatura malinconica.</span></div></div>
          <div class="song-cheat-row"><div><strong>2 (D maggiore) — Dominante secondaria → 5</strong><span>Senza trattino, il 2 maggiore spinge direttamente verso il <strong>5</strong> (D → G → C).</span></div></div>
        </div>

        <div class="article-highlight-box">
          <h4>Provalo dal vivo nel diagramma interattivo</h4>
          <p>
            Apri lo <strong>strumento Sistema numerico di Nashville</strong> per esplorare tutte e 12 le tonalità e ascoltare ogni grado, oppure apri il <strong>Traduttore di capotasto</strong> dedicato per convertire tonalità reale, tasto e posizioni:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Apri strumento Nashville</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Apri traduttore di capotasto</button>
        </div>
      </div>
    `},{"id":"art-review-mistakes","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 12a8.5 8.5 0 0 1 14.6-5.9L20.5 8.5\"/><path d=\"M20.5 3.5v5h-5\"/><path d=\"M20.5 12a8.5 8.5 0 0 1-14.6 5.9L3.5 15.5\"/><path d=\"M3.5 20.5v-5h5\"/><path d=\"M10 12.2l1.6 1.6 3-3.3\"/></svg>","badgeClass":"badge-sage","title":"Perché i miei errori ritornano?","subtitle":"Come Lauscher ripropone ciò che confondi – e perché la ripetizione distanziata funziona così bene","tag":"Apprendimento e metodo","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Imparare con metodo</span>
        <h2>I tuoi errori sono il tuo piano di studio personale</h2>
        <p class="article-lead">
          Forse l’hai già notato: hai appena scambiato una sesta minore per una maggiore, e qualche domanda dopo quella stessa sesta minore ricompare. Non è un caso. Lauscher ricorda ciò che confondi e lo ripropone finché non lo padroneggi – senza punti, senza contatori, discretamente in sottofondo.
        </p>

        <h3>Cosa succede dietro le quinte</h3>
        <ul class="article-steps-list">
          <li><strong>Prima una breve pausa:</strong> Un elemento confuso non torna mai subito, ma al più presto 2–3 domande dopo. Così devi riconoscerlo davvero, invece di ricordare soltanto la tua ultima risposta.</li>
          <li><strong>Poi con intervalli crescenti:</strong> Dopo la prima risposta giusta aspetta 5–8 domande, poi 8–11. Ogni intervallo è un po’ più lungo – proprio così il sapere passa nella memoria a lungo termine.</li>
          <li><strong>Finché non è davvero acquisito:</strong> Conta come imparato solo dopo 2 risposte giuste al primo colpo. Se l’hai confuso più volte, ne servono 3.</li>
          <li><strong>Anche l’altro lato:</strong> Anche la risposta che hai scelto per errore torna una volta. Ogni confusione ha due lati – li eserciti entrambi.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>Ecco come può apparire in una sessione:</strong></div>
          <div>Domanda 4: senti la sesta minore come sesta maggiore. ✗</div>
          <div>Domanda 7: la sesta minore ritorna – stavolta giusta. ✓</div>
          <div>Domanda 8: per confronto suona una volta la sesta maggiore.</div>
          <div>Domanda 14: ancora la sesta minore – di nuovo giusta. ✓ Imparata!</div>
        </div>

        <h3>Nel corso dei giorni: i tuoi pesi dei punti deboli</h3>
        <p>
          La memoria della sessione corrente dura solo finché l’app è aperta. Perché le cose difficili non spariscano dopo un riavvio, Lauscher conserva anche piccoli <strong>pesi dei punti deboli</strong>: ogni errore aumenta il peso di un elemento, ogni risposta giusta al primo colpo lo diminuisce. Nella normale scelta casuale, i candidati difficili vengono così estratti fino a quattro volte più spesso.
        </p>
        <p>
          E poiché i progressi sono reali, i pesi si attenuano da soli: dopo quattro giorni un vecchio errore conta solo la metà. Ciò che nel frattempo padroneggi torna automaticamente nel mix normale.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Dove agisce</h5>
            <p>In tutti gli esercizi con risposte fisse: intervalli, accordi, gradi di cadenza, modi, solfeggio, lettura delle note, tempi e bande di frequenza.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Dove, di proposito, no</h5>
            <p>Gli esami restano equamente casuali e la modalità Solo ascolto non viene valutata. I pesi restano solo in locale sul tuo dispositivo e viaggiano con il backup del profilo.</p>
          </div>
        </div>

        <h3>Perché funziona così bene</h3>
        <ul class="article-steps-list">
          <li><strong>Ripetizione distanziata:</strong> Hermann Ebbinghaus descrisse già nell’Ottocento la curva dell’oblio. Da allora la ricerca sulla memoria lo conferma più e più volte: ciò che ripetiamo con pause crescenti lo ricordiamo molto più a lungo di ciò che studiamo tutto d’un fiato.</li>
          <li><strong>Richiamare invece di riascoltare:</strong> Ogni ripetizione è un piccolo test. Ricordare attivamente rafforza la traccia nella memoria più del semplice riascolto.</li>
          <li><strong>Poi continuare ad ascoltare in sottofondo:</strong> Probabilmente le due cose funzionano meglio insieme. Dopo l’esercizio attiva «Solo ascolto» e lascia scorrere gli stessi suoni ancora per qualche minuto mentre fai altro.</li>
          <li><strong>Il contrasto affina l’orecchio:</strong> Ascoltare suoni simili uno accanto all’altro insegna al tuo orecchio proprio la differenza che conta.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Prova d’ascolto: una confusione tipica</h4>
          <p>La sesta minore e quella maggiore distano solo un semitono. Ascoltale una dopo l’altra e concentrati sul colore: morbido e malinconico – o aperto e luminoso?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Sesta minore</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Sesta maggiore</button>
          </div>
        </div>

        <h3>Come sfruttarlo al meglio</h3>
        <ul class="article-steps-list">
          <li><strong>Non saltare gli errori:</strong> Dopo una risposta sbagliata usa i pulsanti di confronto A/B e ascolta consapevolmente entrambi i suoni.</li>
          <li><strong>Poco e spesso:</strong> Diverse sessioni brevi distribuite nella settimana si adattano perfettamente agli intervalli crescenti.</li>
          <li><strong>Ascoltare invece di tirare a indovinare:</strong> Un errore onesto aiuta più di un colpo di fortuna – mostra esattamente dove il tuo orecchio ha ancora bisogno di nutrimento.</li>
        </ul>
      </div>
    `},{"id":"art-modes-colors","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 20h4v-3.5h4V13h4V9.5h4V6\"/><circle cx=\"19\" cy=\"4.5\" r=\"1.6\"/><path d=\"M3 20h18\"/></svg>","badgeClass":"badge-lilac","title":"Perché il dorico suona come Santana?","subtitle":"Una sola nota fa la differenza: così riconosci i modi dalla loro nota caratteristica","tag":"Modi e colore","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Ascoltare i modi</span>
        <h2>Sette colori dalle stesse sette note</h2>
        <p class="article-lead">
          Suona al pianoforte solo i tasti bianchi – una volta da Do a Do, una volta da Re a Re. Sono esattamente le stesse note, eppure una suona come una filastrocca e l’altra come <em>«Oye Como Va»</em> di Santana. Il motivo: quando si sposta la tonica, si sposta anche la «casa», e i semitoni cadono in punti diversi. È questo che dà a ogni modo il suo colore.
        </p>

        <h3>Il trucco: confronta sempre con il maggiore o il minore</h3>
        <p>
          Nessuno impara a memoria sette scale a orecchio. Le orecchie allenate si pongono invece due domande: <strong>l’accordo di base suona maggiore o minore?</strong> E poi: <strong>quale singola nota si discosta dal maggiore o minore normale?</strong> Questa nota si chiama <strong>nota caratteristica</strong> – è tutta la personalità del modo.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Lidio = maggiore con ♯4</h5>
            <p>La quarta aumentata stacca il maggiore da terra: fluttuante, meravigliato, cinematografico. Tipico delle colonne sonore di John Williams, della sigla dei <em>Simpson</em> e di Joe Satriani.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ Giro caratteristico</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ Pendolo I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Misolidio = maggiore con ♭7</h5>
            <p>La settima abbassata rende il maggiore terroso, rilassato e rock – senza la sensibile che spinge. Lo senti in <em>«Sweet Home Alabama»</em>, <em>«Norwegian Wood»</em> e in innumerevoli riff rock e folk.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ Giro caratteristico</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ Pendolo I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Dorico = minore con ♮6</h5>
            <p>La sesta maggiore schiarisce il minore: cool, groovy, un po’ fiducioso. <em>«Oye Como Va»</em>, <em>«So What»</em> di Miles Davis e <em>«Scarborough Fair»</em> vivono di questo.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ Giro caratteristico</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ Pendolo i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Frigio = minore con ♭2</h5>
            <p>La seconda abbassata subito sopra la tonica suona scura, spagnola e minacciosa – il flamenco e i riff metal la adorano.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ Giro caratteristico</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ Pendolo i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>Vicini con una sola differenza</h3>
        <p>La maggior parte delle confusioni avviene tra due modi che differiscono per una sola nota. Ascolta le coppie una dopo l’altra, sempre partendo da Do:</p>
        <p><strong>Ionico ↔ lidio:</strong> solo la quarta (Fa o Fa♯)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ Do ionico</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ Do lidio</button>
        </div>
        <p><strong>Ionico ↔ misolidio:</strong> solo la settima (Si o Si♭)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ Do ionico</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ Do misolidio</button>
        </div>
        <p><strong>Eolio ↔ dorico:</strong> solo la sesta (La♭ o La)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ Do eolio</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ Do dorico</button>
        </div>
        <p><strong>Eolio ↔ frigio:</strong> solo la seconda (Re o Re♭)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ Do eolio</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ Do frigio</button>
        </div>

        <h3>Dal chiaro allo scuro</h3>
        <p>
          Se ordini i sette modi in base a quante note sono abbassate rispetto al lidio, ottieni una scala dal suono più chiaro al più scuro: <strong>lidio → ionico → misolidio → dorico → eolio → frigio → locrio</strong>. Ogni passo verso destra abbassa esattamente una nota. Il locrio sta in fondo: con la sua quinta diminuita non ha un accordo di base stabile e compare quasi solo nel metal e nel jazz.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">Vai alla guida dei modi →</button>
        </div>

        <div class="article-highlight-box">
          <h4>Consigli per l’allenamento sui modi</h4>
          <ul class="article-steps-list">
            <li><strong>Decidi prima maggiore o minore:</strong> La terza sopra la tonica dimezza subito le possibilità.</li>
            <li><strong>Attiva il tappeto di tonica:</strong> Su una tonica tenuta senti molto più chiaramente ogni attrito della nota caratteristica.</li>
            <li><strong>Canticchia la tonica:</strong> Nota quale suono ti sembra «estraneo, ma bello». È quasi sempre la nota caratteristica.</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-frequency-words","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 21v-6\"/><path d=\"M5 11V3\"/><path d=\"M12 21v-9\"/><path d=\"M12 8V3\"/><path d=\"M19 21v-4\"/><path d=\"M19 13V3\"/><path d=\"M2.5 15h5\"/><path d=\"M9.5 8h5\"/><path d=\"M16.5 17h5\"/></svg>","badgeClass":"badge-peach","title":"Medi, mordente e aria","subtitle":"Come i fonici parlano di frequenze – e cosa significano le bande negli esercizi di produzione","tag":"Produzione e mixaggio","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Ascoltare le frequenze</span>
        <h2>Una mappa da 20 Hz a 20 kHz</h2>
        <p class="article-lead">
          In studio quasi nessuno dice: «Alza di 3 dB a 2,5 kHz, per favore». Si sente piuttosto: «Alla chitarra manca mordente», «Il mix è fangoso» o «Dai un po’ d’aria alla voce». Dietro queste immagini ci sono gamme di frequenza piuttosto precise. Se le conosci, capisci subito i consigli di mixaggio – e collochi più in fretta le bande negli esercizi di produzione.
        </p>

        <p>
          Il nostro orecchio sente all’incirca da 20 Hz a 20 kHz, e il limite superiore scende con l’età. Poiché percepiamo l’altezza per rapporti e non in modo lineare, ogni raddoppio della frequenza è un’ottava: 63 → 125 → 250 → 500 Hz sono passi uguali per il tuo orecchio, anche se i numeri saltano sempre più lontano.
        </p>

        <div class="article-highlight-box">
          <h4>Prova d’ascolto: un viaggio attraverso lo spettro</h4>
          <p>Un suono sinusoidale sale a grandi passi da 63 Hz a 12 kHz. Per gli estremi gravi e acuti servono buone cuffie – gli altoparlanti del telefono li riproducono a malapena. Inizia a basso volume!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Sweep sinusoidale 63 Hz → 12 kHz</button>
        </div>

        <h3>Le bande e i loro soprannomi</h3>
        <p>Ogni pulsante riproduce rumore rosa, prima neutro e poi con una forte enfasi in quella banda – proprio come nell’esercizio di equalizzazione. Nota cosa cambia e trova una parola tutta tua per descriverlo.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Bassi: fondamenta e impatto</h5>
            <p>Qui vivono cassa, basso e le fondamentali degli strumenti gravi. I sub-bassi si sentono più nel corpo che con le orecchie. Troppo: rimbombante. Troppo poco: sottile e senza forza.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Medio-bassi: calore o fango</h5>
            <p>Quasi tutti gli strumenti hanno energia qui, perciò questa zona si accumula in fretta. Un po’ suona caldo e pieno, troppo suona fangoso o «scatolato». È qui che nel mix si taglia più spesso.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Medi: corpo e centro</h5>
            <p>Il cuore di chitarra, pianoforte e voce. Troppo suona nasale, metallico o «da telefono», troppo poco suona vuoto. Qui si decide se uno strumento resta riconoscibile.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Presenza: mordente e chiarezza</h5>
            <p>Qui il nostro orecchio è più sensibile. Una piccola enfasi porta avanti voce e chitarra e rende chiare le consonanti. Troppo diventa presto duro, aggressivo e faticoso.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Acuti: brillantezza e aria</h5>
            <p>Intorno a 6–8 kHz stanno le sibilanti e i piatti (troppo: tagliente e sibilante), sopra la brillantezza e l’«aria» che rende un mix aperto e pregiato.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Perché parole invece di numeri?</h3>
        <p>
          I numeri sono precisi, le parole descrivono ciò che senti. Inoltre ogni valore di frequenza è in realtà una zona: un equalizzatore largo (come al livello 1 dell’esercizio di equalizzazione) agisce su quasi un’ottava, uno chirurgico (livello 3) solo su una striscia stretta. Una parola come «mordente» indica quindi un quartiere, non un punto esatto.
        </p>
        <div class="k-song-ref">
          <strong>Trucco da professionisti «boost &amp; sweep»:</strong> I fonici enfatizzano molto una banda stretta e la spostano lentamente nello spettro finché il problema non salta all’orecchio. Proprio lì tagliano. L’esercizio di equalizzazione allena questo tipo di ascolto.
        </div>

        <h3>Proteggi le tue orecchie</h3>
        <p>
          L’allenamento sulle frequenze funziona meglio a basso volume. Ad alto volume bassi e acuti risaltano di più, e l’orecchio si stanca presto. Regola il volume in modo da poter ancora conversare normalmente accanto e fai una pausa dopo 20–30 minuti.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Vai alla guida della produzione →</button>
        </div>
      </div>
    `},{"id":"art-temperament","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.5 2.5v8a3.5 3.5 0 0 0 7 0v-8\"/><path d=\"M12 14v7.5\"/><path d=\"M9.5 21.5h5\"/><path d=\"M18.5 5.5c1 1.2 1 3 0 4.2\"/><path d=\"M20.8 3.8c2 2.2 2 5.4 0 7.6\"/></svg>","badgeClass":"badge-sage","title":"Perché il pianoforte è stonato di proposito?","subtitle":"Intonazione naturale e temperamento equabile, il comma pitagorico e cosa significa «Sweetened» nell’accordatore","tag":"Accordatura e acustica","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Accordatura e acustica</span>
        <h2>Un compromesso che senti ogni giorno</h2>
        <p class="article-lead">
          A rigore, un pianoforte appena accordato è leggermente stonato in quasi tutti gli intervalli – ed è del tutto voluto. È l’unico modo per suonare in tutte le 24 tonalità maggiori e minori sulla stessa tastiera. Dietro c’è un problema di calcolo che occupa i musicisti da oltre 2.000 anni.
        </p>

        <h3>Intervalli puri: rapporti semplici</h3>
        <p>
          Quando due note suonano particolarmente calme insieme, le loro frequenze formano un rapporto semplice: ottava <strong>2 : 1</strong>, quinta <strong>3 : 2</strong>, terza maggiore <strong>5 : 4</strong>. I loro armonici allora coincidono esattamente e nulla batte.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">Vai a «Consonanza e dissonanza» →</button>
        </div>

        <h3>Il problema: dodici quinte non tornano</h3>
        <p>
          Sovrapponi dodici quinte pure (Do – Sol – Re – La – Mi – …) e torni a Do, sette ottave più in alto. In teoria. In realtà la torre di quinte è un pochino troppo alta: (3/2)¹² fa circa 129,75, ma sette ottave sono esattamente 2⁷ = 128. Questo scarto di circa 23,5 cent – quasi un quarto di semitono – si chiama <strong>comma pitagorico</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Prova d’ascolto: il comma</h4>
          <p>Prima il Do normale, poi entrambi insieme: il Do alla fine di dodici quinte pure (riportato nell’ottava di partenza) insieme all’originale. Quell’ondeggiare è lo scarto che deve sparire da qualche parte nel sistema.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Do originale</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ Do delle quinte + Do originale</button>
          </div>
        </div>

        <h3>La soluzione: tutti i semitoni uguali</h3>
        <p>Il <strong>temperamento equabile</strong> distribuisce equamente il comma su tutte e dodici le quinte. Ogni semitono ha esattamente la stessa ampiezza (100 cent). Le conseguenze:</p>
        <ul class="article-steps-list">
          <li><strong>Quinte:</strong> appena 2 cent troppo strette – praticamente pure. Al massimo senti un battimento lento.</li>
          <li><strong>Terze maggiori:</strong> circa 14 cent troppo larghe. Ascoltando con attenzione si nota un rapido tremolio nel suono.</li>
          <li><strong>In cambio:</strong> ogni tonalità suona ugualmente bene, e modulare o trasporre è possibile senza limiti.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Prova d’ascolto: naturale contro equabile</h4>
          <p>Ascolta il rapido sfarfallio della terza equabile – nella terza pura il suono resta immobile. Con le quinte la differenza è molto più piccola.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Terza maggiore pura (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Terza maggiore equabile</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Quinta pura (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Quinta equabile</button>
          </div>
        </div>

        <h3>Uno sguardo alla storia</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Pitagorico (Medioevo)</h5>
            <p>Quinte pure, ma terze molto tese – adatto a una musica fondata soprattutto su quinte e ottave.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Mesotonico (Rinascimento e primo Barocco)</h5>
            <p>Terze maggiori pure, ma una «quinta del lupo» inutilizzabile. Le tonalità lontane suonavano stonate e venivano evitate.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Ben temperato ed equabile</h5>
            <p><em>Il clavicembalo ben temperato</em> di Bach (1722) dimostrò che si può suonare in tutte le 24 tonalità – ancora con lievi differenze di colore. Il temperamento del tutto equabile si affermò nell’Ottocento ed è oggi lo standard.</p>
          </div>
        </div>

        <h3>Cosa c’entra l’accordatore</h3>
        <ul class="article-steps-list">
          <li><strong>Equabile:</strong> l’impostazione predefinita. Ogni corda viene accordata sulla sua altezza nel temperamento equabile.</li>
          <li><strong>Sweetened (chitarra, sotto «Intonazione»):</strong> I tasti sono posizionati per il temperamento equabile, ma premendo, la tensione della corda e la pressione del dito alzano leggermente molte note. L’accordatura Sweetened abbassa quindi la maggior parte delle corde da 0,5 a poco più di 2 cent, con la corda Si come riferimento. Gli accordi aperti in prima posizione suonano così più rotondi.</li>
          <li><strong>Railsback (pianoforte, sotto «Stiramento»):</strong> Le corde del pianoforte sono rigide, quindi i loro armonici sono un po’ crescenti. Gli accordatori allargano perciò le ottave: i bassi più bassi, gli acuti più alti – fino a 30 cent agli estremi. La curva prende il nome dal fisico O. L. Railsback.</li>
          <li><strong>Diapason:</strong> 440 Hz per il La è lo standard internazionale. Molte orchestre accordano un po’ più in alto, a 442 o 443 Hz, gli ensemble barocchi spesso più in basso, a 415 Hz. Nell’accordatore imposti il valore con il controllo del La.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Apri l’accordatore →</button>
        </div>
      </div>
    `},{"id":"art-jazz-voicings","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 19h18M3 12h18M3 5h18\"/><circle cx=\"7\" cy=\"19\" r=\"2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"currentColor\"/><circle cx=\"17\" cy=\"5\" r=\"2\" fill=\"currentColor\"/></svg>","badgeClass":"badge-peach","title":"Ascoltare i voicing jazz","subtitle":"Come la terza e la settima plasmano il suono e quando conta la quinta","tag":"Armonia jazz","render":() => `
      <div class="article-body">
        <h2>Un accordo, due voicing</h2>
        <p class="article-lead">Un voicing è il modo in cui le note di un accordo vengono distribuite tra le voci. Ascolta C7 due volte. La fondamentale Do resta al basso. Quale nota sale?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 stretto</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 aperto</button>
          <p>La terza, Mi, salta di un’ottava verso l’alto. Ora la settima minore si trova sotto la terza. Questa nota (Si♭) si chiama B♭ nella notazione internazionale e B in quella tedesca.</p>
        </div>
        <h3>Cosa puoi tralasciare</h3>
        <p>Entrambi gli esempi omettono la quinta, Sol. Sopra Do, la terza maggiore e la settima minore bastano già a riconoscere C7. Alza la settima di un semitono per ottenere Cmaj7. Aggiungi Re, la nona maggiore, per formare Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 senza quinta</button>
        <h3>Quando un semitono fa la differenza</h3>
        <p>I due accordi seguenti condividono la stessa fondamentale, terza minore e settima minore. Segui la quinta, Sol, tra le altre note. Nel secondo esempio scende di un semitono.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>Proprio quella quinta diminuita rende riconoscibile l’accordo semidiminuito.</p>
        </div>
        <p>Per esercitarti ancora con maj9, 7♭9 e 7♯9, prova il livello 4 di «Accordi (simultanei)».</p>
      </div>`},{"id":"art-jazz-progressions","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 8h4m3 4h4m3 4h4M3 14h4m3 4h4m3 4h4M3 2h4m3 4h4m3 4h4\"/></svg>","badgeClass":"badge-sage","title":"Ascoltare le progressioni jazz","subtitle":"Dal ii–V–I ai turnaround e alla sostituzione di tritono","tag":"Armonia jazz","render":() => `
      <div class="article-body">
        <h2>Due strade verso Do maggiore</h2>
        <p class="article-lead">Segui il basso. Parte da D o da F? Entrambe le progressioni passano per G7 e tornano alla tonica Cmaj7. Questi esempi partono subito. Nell'esercizio senti prima la tonica per orientarti.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 si trova sul secondo grado. Chiamiamo ii7–V7–Imaj7 in breve ii–V–I. Il F di Dm7 resta in G7 e poi scende di un semitono fino a E. Nel secondo esempio il basso parte dal quarto grado.</p>
        </div>
        <h3>In minore</h3>
        <p>Sopra D ora senti F, A♭ e C. La quinta diminuita A♭ trasforma Dm7 in un accordo semidiminuito (iiø7). Confrontalo con Fm7 (iv7). Qui G7 risolve su una semplice triade di Do minore.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>Un turnaround riporta all'inizio</h3>
        <p>Ascolta la progressione due volte di fila. Il finale aperto su G7 richiama di nuovo verso Cmaj7. Nel secondo esempio la terza di Am7 sale da C a C♯. Così vi7 diventa la dominante secondaria A7 (VI7), che spinge verso Dm7.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Sostituzione di tritono</h3>
        <p>Sostituisci G7 con D♭7 (♭II7). Le loro fondamentali G e D♭ distano un tritono. Entrambe le note guida di G7, B e F, continuano a suonare. In D♭7 scriviamo B come C♭. Terza e settima si scambiano i ruoli. Il basso scende di due semitoni da D passando per D♭ fino a C.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – D♭7 – Cmaj7</button>
      </div>`},{"id":"art-jazz-phrasing","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V6l10-2v12\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"16\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"Fraseggio jazz e swing","subtitle":"Note dell’accordo, approcci cromatici, sincopi e crome dritte vs swing","tag":"Jazz e melodia","render":() => `
      <div class="article-body">
        <h2>Note dell’accordo e note obiettivo</h2>
        <p class="article-lead">Una linea jazz raramente vaga a caso nella scala. Punta verso punti d’appoggio ben udibili dell’armonia, soprattutto terza e settima. Quando un motivo su Cmaj7 approda sulla settima maggiore B, riconosci subito il colore tipico del jazz.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Motivo su Cmaj7 (nota obiettivo B)</button>
          <p>Individua prima la nota iniziale e poi ascolta su quale nota dell’accordo si ferma la frase.</p>
        </div>
        <h3>Approcci cromatici e sincopi</h3>
        <p>Per raggiungere una nota obiettivo con maggiore slancio, spesso si inserisce appena prima un semitono estraneo alla scala, come F♯ verso G o E♭ verso E. Allo stesso tempo le frasi jazz accentano volentieri il levare legandolo sul movimento successivo: queste sincopi danno spinta alla melodia.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Sincope e approccio cromatico</button>
        <h3>Fraseggio su ii–V–I</h3>
        <p>Su Dm7 – G7 – Cmaj7 le note guida si collegano per semitono: F (settima di G7) scende direttamente su E (terza di Cmaj7). Seguire gli accordi durante il dettato rende molto più semplice cogliere le note obiettivo.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Frase dritta su ii–V–I</button>
        <h3>Crome dritte vs swing — stessa notazione, diversa esecuzione</h3>
        <p>Nella notazione jazz le crome swing si scrivono quasi sempre come normali crome dritte. Il tipico andamento lungo–corto nasce nell’esecuzione all’interno del singolo movimento, mentre pause, legature, stanghette e accompagnamento restano metricamente stabili.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Stessa frase: dritta</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Stessa frase: swing</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Solo melodia swing</button>
          <p><strong>Nota pratica:</strong> il rapporto 2:1 usato qui (come una terzina di semiminima e croma) è una variante didattica semplificata. Nel jazz reale lo swing non è mai una griglia rigida: cambia con tempo, stile ed espressività. Nel dettato scrivi comunque sempre le stesse crome.</p>
        </div>
      </div>`},{"id":"art-enharmonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.5 5v14M9.5 4v14M3 10l9-2M3 15.5l9-2\"/><path d=\"M16 3.5V19c3-1.6 5-3.6 5-5.7 0-2.6-3.2-2.9-5-.6\"/></svg>","badgeClass":"badge-lilac","title":"Enarmonia: Fa♯ è uguale a Sol♭?","subtitle":"Un tasto, due nomi: perché la scrittura rivela dove vuole andare una nota","tag":"Armonia e notazione","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Armonia e notazione</span>
        <h2>Un tasto, due nomi</h2>
        <p class="article-lead">
          Tra Fa e Sol il pianoforte ha un solo tasto nero. A volte si chiama Fa♯, a volte Sol♭. Le note che suonano uguali ma si scrivono in modo diverso si dicono <strong>enarmoniche</strong>. Sostituire un nome con l’altro si chiama <strong>cambio enarmonico</strong>.
        </p>

        <h3>Queste note condividono un tasto</h3>
        <ul class="article-steps-list">
          <li><strong>Tasti neri:</strong> Do♯ = Re♭, Re♯ = Mi♭, Fa♯ = Sol♭, Sol♯ = La♭, La♯ = Si♭. In tedesco Si♭ si chiama semplicemente B.</li>
          <li><strong>Tasti bianchi:</strong> Mi♯ = Fa, Fa♭ = Mi, Si♯ = Do, Do♭ = Si. Anche i tasti bianchi possono quindi avere un’alterazione.</li>
          <li><strong>Doppie alterazioni:</strong> Fa doppio diesis = Sol, Si doppio bemolle = La.</li>
        </ul>

        <h3>Perché un nome solo non basta</h3>
        <p>
          Le scale maggiori e minori usano ogni nome di nota esattamente una volta. Per questo Re maggiore si scrive Re – Mi – <strong>Fa♯</strong> – Sol – La – Si – Do♯. Con Sol♭ la scala avrebbe due Sol diversi e nessun Fa. In Re♭ maggiore è il contrario: Re♭ – Mi♭ – Fa – <strong>Sol♭</strong> – La♭ – Si♭ – Do. Qui sarebbe Fa♯ a rompere l’ordine.
        </p>
        <p>
          Lo stesso vale per gli accordi. Le triadi si costruiscono per terze, cioè prendendo un nome di nota sì e uno no. Do minore si scrive Do – Mi♭ – Sol. Do – Re♯ – Sol suona uguale al pianoforte, ma non sembra più una triade.
        </p>

        <h3>La scrittura mostra la direzione</h3>
        <p>
          Un diesis punta spesso verso l’alto, un bemolle spesso verso il basso: Sol♯ tende a La, La♭ a Sol. Ascolta prima il tasto da solo, poi in due contesti.
        </p>
        <div class="article-highlight-box">
          <h4>Prova d’ascolto: Sol♯ o La♭?</h4>
          <p>L’accordo centrale contiene entrambe le volte lo stesso tasto. In La minore è la terza di Mi7 e sale a La come sensibile. In Do maggiore è la terza di Fa minore e scende a Sol.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ Solo la nota</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ Come Sol♯: Lam – Mi7 – Lam</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ Come La♭: Do – Fam – Do</button>
          </div>
        </div>
        <p>
          Anche gli intervalli cambiano nome allo stesso modo. Fa – La♭ è una <strong>terza minore</strong>, Fa – Sol♯ una <strong>seconda eccedente</strong>. Entrambe comprendono tre semitoni. L’orecchio decide in base al contesto e la notazione fissa questa decisione.
        </p>

        <h3>Un tritono, due destinazioni</h3>
        <p>
          Con il tritono la faccenda si fa particolarmente interessante. I tasti Si e Fa fanno parte di Sol7 e, scritti Do♭ e Fa, anche di Re♭7. I due accordi condividono quindi il loro nucleo più teso, eppure risolvono in tonalità completamente diverse.
        </p>
        <div class="article-highlight-box">
          <h4>Prova d’ascolto: stessa tensione, due risoluzioni</h4>
          <p>Si – Fa è una quinta diminuita e si chiude su Do – Mi. Do♭ – Fa è una quarta eccedente e si apre su Si♭ – Sol♭.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ Solo il tritono</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ Sol7 → Do</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ Re♭7 → Sol♭</button>
          </div>
        </div>
        <p>
          Chi compone sfrutta questa ambiguità per passare a sorpresa in tonalità lontane. Si parla di <strong>modulazione enarmonica</strong>. Nel jazz si sostituisce spesso Sol7 direttamente con Re♭7: è la <strong>sostituzione di tritono</strong>.
        </p>

        <h3>Anche le tonalità hanno un doppio</h3>
        <p>
          Fa♯ maggiore (6 ♯) e Sol♭ maggiore (6 ♭) usano gli stessi tasti e si incontrano in basso nel circolo delle quinte. Nelle altre coppie di solito vince la scrittura con meno alterazioni: Re♭ maggiore (5 ♭) invece di Do♯ maggiore (7 ♯), Si maggiore (5 ♯) invece di Do♭ maggiore (7 ♭).
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Vai al circolo delle quinte →</button>
        </div>

        <h3>Suonano davvero sempre uguali?</h3>
        <p>
          Su pianoforte e tastiera sì, perché il temperamento equabile rende uguali tutti i semitoni. Nell’intonazione naturale no: sali di due terze maggiori pure da Do e arrivi a un Sol♯. La♭ si trova una terza maggiore pura sotto il Do superiore ed è più alto di circa 41 cent, quasi mezzo semitono.
        </p>
        <div class="article-highlight-box">
          <h4>Prova d’ascolto: Sol♯ puro contro La♭ puro</h4>
          <p>Confronta prima le singole note. Insieme stridono chiaramente.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ Sol♯ puro</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ La♭ puro</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ Entrambi insieme</button>
          </div>
        </div>
        <p>
          Per questo alcuni organi e clavicembali del Rinascimento e del Barocco avevano i tasti neri spezzati. Chi canta o suona uno strumento ad arco adatta ancora oggi l’intonazione al contesto. Nelle melodie una sensibile come Sol♯ spesso si avvicina ancora di più alla sua meta e finisce più in alto di La♭.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">Vai all’articolo sull’accordatura →</button>
        </div>

        <h3>Come trovare la scrittura giusta</h3>
        <ul class="article-steps-list">
          <li><strong>Controlla la tonalità:</strong> Se la nota appartiene alla scala, usa l’alterazione della scala.</li>
          <li><strong>Controlla l’accordo:</strong> Scrivi triadi e accordi di settima in modo che si sovrappongano per terze.</li>
          <li><strong>Controlla la direzione:</strong> Le note di passaggio cromatiche si scrivono di solito con ♯ salendo (Fa – Fa♯ – Sol) e con ♭ scendendo (Sol – Sol♭ – Fa).</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">Guarda le alterazioni sul pentagramma →</button>
        </div>
      </div>
    `},{"id":"art-check-tabs","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 5h18M3 10h18M3 15h6M3 20h6\"/><path d=\"m12.5 17.5 3 3 5.5-6\"/></svg>","badgeClass":"badge-peach","title":"Questa tablatura è giusta?","subtitle":"Cinque passi per controllare a orecchio se i numeri sono giusti","tag":"Pratica","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Pratica</span>
        <h2>Questa tablatura è giusta?</h2>
        <p class="article-lead">Le tablature su internet sono spesso scritte a orecchio da appassionati. Alcune sono molto precise, altre contengono numeri sbagliati. Con cinque passi scopri se puoi fidarti di una tablatura.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Il nostro esempio</h4>
          <p>Così è scritto il riff nella tablatura. Quando viene suonato, in un punto è diverso. Riesci a trovarlo prima di continuare a leggere?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Scritto</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Suonato</span></button>
          </div>
        </div>

        <h3>1. Chiarire accordatura e capotasto</h3>
        <p>Guarda prima l’inizio della tablatura. Di solito lì trovi l’accordatura e il tasto del capotasto. Se <strong>tutto suona troppo alto o troppo basso della stessa distanza</strong>, i numeri sono probabilmente giusti e mancano solo il capotasto o l’accordatura.</p>
        <div class="article-highlight-box tab-example">
          <h4>Stesse posizioni, con e senza capotasto</h4>
          <p>Con il capotasto al tasto 2 tutto il riff suona un tono più in alto.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Senza capotasto</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Capotasto al tasto 2</span></button>
          </div>
        </div>

        <h3>2. Confrontare la prima nota</h3>
        <p>Suona solo la prima nota e cantala. Poi ascolta l’inizio della registrazione. È la stessa nota? Solo se l’inizio è giusto vale la pena controllare il resto.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">Prima nota</span></button>
        </div>

        <h3>3. Seguire la melodia</h3>
        <p>Canticchia la melodia e segui la tablatura con il dito. Se il dito passa a una corda più acuta o a un tasto più alto, di solito la melodia sale. Attenzione al cambio di corda: il tasto 5 della corda A suona esattamente come la corda D a vuoto.</p>

        <h3>4. Battere il ritmo</h3>
        <p>In molte tablature su internet manca il ritmo. Battilo insieme alla registrazione e di’ i numeri ad alta voce. Così capisci quali note sono brevi.</p>
        <div class="article-highlight-box tab-example">
          <h4>Stessi numeri, altro ritmo</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Il nostro riff</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Altro ritmo</span></button>
          </div>
        </div>

        <h3>5. Controllare uno per uno i punti sospetti</h3>
        <p>Se qualcosa suona male, suona solo quella nota e la precedente. Poi prova un tasto più in alto e uno più in basso. Spesso si tratta solo di un tasto o della corda vicina.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>La soluzione</h4>
          <p>La terza nota era sbagliata: la tablatura indicava il tasto 2 della corda A, ma si suona il tasto 3.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Scritto</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Suonato</span></button>
          </div>
        </div>

        <h3>Anche la tua posizione può essere diversa</h3>
        <p>La stessa nota si trova spesso in più punti. Se in un video qualcuno suona in un punto diverso dalla tablatura, possono avere ragione entrambi. Conta quello che senti.</p>

        <div class="article-highlight-box">
          <h4>Le tablature sono più antiche di quanto pensi</h4>
          <p>Già più di 500 anni fa i liutisti scrivevano in tablatura. Nel 1507 uscirono a Venezia i primi libri per liuto a stampa, di Francesco Spinacino. In Italia la corda più acuta stava allora di solito <strong>in basso</strong>. In Francia si usavano <strong>lettere</strong> al posto dei numeri: a per la corda a vuoto, b per il tasto 1. Nel 1536 lo spagnolo Luis de Milán scrisse numeri e mise la corda più acuta in alto, come oggi.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Teoria: Tablatura →</button>
        </div>
      </div>
    `},{"id":"art-piano-comping","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M9 13v7M15 13v7\"/><path d=\"M7.5 4v9h3V4M13.5 4v9h3V4\"/></svg>","badgeClass":"badge-sage","title":"Pianoforte: dal foglio degli accordi alla canzone","subtitle":"Perché il basso a sinistra e la triade a destra non suonano ancora come la canzone","tag":"Pratica al pianoforte","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Pratica</span>
        <h2>Dal foglio degli accordi alla canzone</h2>
        <p class="article-lead">Gli accordi li conosci. Suoni il basso a sinistra e la triade a destra, eppure non sembra la canzone. Il problema non sono le tue posizioni. Il foglio degli accordi lascia fuori quasi tutto quello che senti nella registrazione.</p>
        <p>Mancano il percorso del basso, la disposizione delle note, il ritmo, i riempimenti e la costruzione del brano. Qui si aggiungono uno dopo l’altro, strato dopo strato, sempre sugli stessi quattro accordi.</p>
        <div class="article-highlight-box comping-example">
          <h4>Tutte e due le volte sul foglio c’è C, G, Am, F</h4>
          <p>Ascolta prima le due versioni. Nello schema ogni riga è un tasto, dall’acuto al grave, e le caselle mostrano quando suona. Tocca un accordo per sentire solo quella battuta.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Come sul foglio</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Come nella canzone</span></button>
          </div>
        </div>
        <h3>1. Prima ascolta: chi suona cosa?</h3>
        <p>Nella registrazione di solito suona un’intera band, tu hai due mani. Quindi non rifare tutto: traduci l’essenziale.</p>
        <ul class="article-steps-list">
          <li><strong>Basso e cassa</strong> diventano la mano sinistra.</li>
          <li><strong>Rullante o battiti di mani</strong> diventano accenti a destra, di solito su 2 e 4.</li>
          <li><strong>Hi-hat o chitarra</strong> diventano note leggere tra un tempo e l’altro, spesso con il pollice.</li>
          <li><strong>Archi e tappeti sonori</strong> diventano note tenute e pedale.</li>
          <li><strong>Il riff che tutti riconoscono</strong> va in alto, nella mano destra.</li>
          <li><strong>Il canto</strong> non lo suoni. Gli lasci spazio.</li>
        </ul>
        <p>Ascolta il ritornello tre volte: una solo il basso, una solo la batteria e una quello che canticchieresti. Da lì scegli <strong>una linea di basso, un ritmo e un segno di riconoscimento</strong>. Raramente serve di più.</p>
        <h3>2. Sinistra: il basso va da qualche parte</h3>
        <p>Se metti solo la fondamentale sull’1, hai quattro accordi separati. In una canzone il basso suona una linea che li collega. Ci sono tre modi per farlo:</p>
        <ul class="article-steps-list">
          <li><strong>Prendere il ritmo della cassa.</strong> Molto comune è 1, «2 e», 3.</li>
          <li><strong>Camminare invece di saltare.</strong> Metti un Si (B) al basso sotto l’accordo di G e la linea scende Do, Si, La. Sul foglio si scrive G/B.</li>
          <li><strong>Suonare una nota di collegamento poco prima del cambio.</strong> Qui un Sol (G) porta da La a Fa e più avanti da Fa di nuovo a Do.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Dalla fondamentale alla linea</h4>
          <p>La destra resta uguale. Cambia solo la mano sinistra.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Solo fondamentali</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Linea di basso</span></button>
          </div>
        </div>
        <h3>3. Destra: colore invece di triadi</h3>
        <p>Nelle canzoni pop la triade semplice si sente meno di quanto il foglio faccia pensare. Tre cose fanno la differenza:</p>
        <ul class="article-steps-list">
          <li><strong>Una nota resta ferma.</strong> Qui il Sol (G) va bene per tutti e quattro gli accordi. Trasforma Am in Am7 e, senza la sua terza, La, l’accordo di F suona aperto e ampio (Fsus2).</li>
          <li><strong>Le note doppie si tolgono.</strong> Se il Si è già al basso, a destra non serve ripeterlo.</li>
          <li><strong>La nota più alta conta di più.</strong> Si sente come una piccola melodia, qui Do, Re, Do, Do. Se stride con il canto, cerca un’altra posizione.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Triade o suono aperto?</h4>
          <p>La linea di basso è la stessa. A destra si muove solo ciò che deve muoversi.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Triadi</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Suono aperto</span></button>
          </div>
        </div>
        <h3>4. Le due mani suonano un solo groove</h3>
        <p>Spesso è qui che ci si blocca di più. Molti studiano destra e sinistra separatamente e poi le uniscono. Ma il groove nasce solo <strong>tra</strong> le mani. Dividi quindi la destra: le note alte vanno sui tempi, il pollice suona piano nel mezzo. Insieme al basso ottieni crome continue, come un hi-hat.</p>
        <p>Prima battilo sul tavolo e di’: «insieme, pollice, alto, insieme, insieme, pollice, alto, pollice». Aggiungi i tasti solo quando scorre bene.</p>
        <div class="article-highlight-box comping-example">
          <h4>Tenuto o con groove?</h4>
          <p>Le stesse note, solo distribuite diversamente nella battuta.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Accordi tenuti</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Con groove</span></button>
          </div>
        </div>
        <h3>5. L’accordo arriva prima di quanto pensi</h3>
        <p>In molte canzoni pop l’accordo non cambia sull’1, ma già su «4 e». Il basso arriva comunque sull’1. Questo piccolo spostamento dà spinta, e senza una canzone può suonare rigida. Nello schema il contorno tratteggiato indica una nota ancora tenuta dalla battuta precedente.</p>
        <div class="article-highlight-box comping-example">
          <h4>Sull’1 o in anticipo?</h4>
          <p>Ascolta il passaggio tra una battuta e l’altra. Esercita l’anticipo prima in un solo punto, per esempio prima del F.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Cambio sull’1</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">In anticipo</span></button>
          </div>
        </div>
        <h3>6. Suonare negli spazi vuoti</h3>
        <p>Quando nessuno canta, il pianoforte può rispondere. Bastano da tre a cinque note, e l’ultima porta all’accordo successivo. In Do maggiore, <strong>Do, Re, Mi, Sol e La</strong> stanno bene su tutti e quattro gli accordi. Se la canzone ha un riff famoso, usa quello al posto di un tuo riempimento. Fa capire che canzone è più in fretta di qualsiasi bell’accordo.</p>
        <div class="article-highlight-box comping-example">
          <h4>La quarta battuta risponde</h4>
          <p>Lo schema mostra la battuta con il riempimento.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Senza riempimento</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Con riempimento</span></button>
          </div>
        </div>
        <h3>7. Strofa e ritornello non sono uguali</h3>
        <p>Spesso gli stessi pochi accordi tornano per tutta la canzone. Se comunque succede qualcosa, è grazie a quattro regolazioni: quante note, quanto alte, quanto forti e quanto si muove il basso.</p>
        <ul class="article-steps-list">
          <li><strong>Intro:</strong> il riff o solo le note alte.</li>
          <li><strong>Strofa:</strong> basso lungo, poche note, tanto spazio per il testo.</li>
          <li><strong>Prima del ritornello:</strong> entra il groove e cresce il volume. Oppure lasci un tempo di silenzio.</li>
          <li><strong>Ritornello:</strong> ottave a sinistra (note singole se hai la mano piccola), accordi pieni a destra, accenti su 2 e 4.</li>
          <li><strong>Ultima strofa o bridge:</strong> ancora una volta quasi niente. Così l’ultimo ritornello fa effetto.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Quattro battute di strofa, quattro di ritornello</h4>
          <p>Le due parti hanno gli stessi accordi e lo stesso tempo.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Strofa, poi ritornello</span></button>
          </div>
        </div>
        <h3>8. Di che tipo è la tua canzone?</h3>
        <p>Non tutte le canzoni ondeggiano in crome. Tieni la linea di basso e la posizione e cambia solo il ritmo. Le canzoni citate rappresentano un modo di suonare. Gli esempi sono piccoli schemi nostri.</p>
        <div class="article-highlight-box comping-example">
          <h4>Semicrome arpeggiate</h4>
          <p>Senti uno scorrere regolare, come in «Someone Like You» di Adele. La destra alterna basso, alto, medio, alto sopra una lunga nota di basso. Si accenta solo la prima nota di ogni gruppo di quattro.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Semicrome arpeggiate</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Tre, tre, due</h4>
          <p>Senti uno schema che gira e tira contro il tempo, come in «Clocks» dei Coldplay. Dividi otto crome in 3 + 3 + 2 e accenta ogni volta la nota più alta. Il piede continua a battere semiminime regolari.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Tre, tre, due</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Ballata in sei ottavi</h4>
          <p>Puoi contare «1 2 3 4 5 6» e dondoli su 1 e 4, come in «Hallelujah» di Leonard Cohen. Il basso arriva su 1 e 4, la destra sale lungo l’accordo e poi ridiscende.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Ballata in sei ottavi</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Canzone per chitarra</h4>
          <p>Nell’originale suona soprattutto una chitarra. Trasferisci il suo schema di pennate invece di tenere triadi. Uno molto diffuso è «giù, giù su, su giù su»: destra su 1, 2, «2 e», «3 e», 4, «4 e». Sul 3 manca il colpo, quindi ci pensa la mano sinistra.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Canzone per chitarra</span></button>
          </div>
        </div>
        <h3>Come affrontare una nuova canzone</h3>
        <ol class="article-steps-list">
          <li><strong>Ascoltare:</strong> il ritornello tre volte, come sopra. Segna sul foglio dove suona il basso e se l’accordo cambia sull’1 o prima.</li>
          <li><strong>Basso:</strong> suona solo la linea di basso e canticchia la melodia.</li>
          <li><strong>Posizione:</strong> cerca la nota che può restare ferma e scrivi le note più alte.</li>
          <li><strong>Groove:</strong> ripetilo in giro su due soli accordi, lentamente, finché riesci a parlare mentre suoni.</li>
          <li><strong>Canzone:</strong> suonala tutta d’un fiato. Poi alleggerisci la strofa e aggiungi per ultimi riff e riempimenti.</li>
        </ol>
        <h3>Quando ti blocchi</h3>
        <ul class="article-steps-list">
          <li><strong>È troppo tutto insieme:</strong> togli strati in quest’ordine: riempimenti, anticipi, pollice. Il basso resta.</li>
          <li><strong>Il groove inciampa al cambio:</strong> esercita solo la giuntura, l’ultimo tempo di una battuta e il primo della successiva.</li>
          <li><strong>Suona rigido:</strong> controlla i volumi. Il basso e le note alte reggono il suono, il pollice si intuisce appena.</li>
          <li><strong>Suona impastato:</strong> alza il pedale a ogni nuova nota di basso e ripremilo subito dopo. E nel registro grave suona a sinistra note singole, quinte o ottave invece di triadi strette.</li>
          <li><strong>Quando canti crolla tutto:</strong> torna indietro di uno strato, finché le due cose funzionano insieme.</li>
          <li><strong>Nessuno canta:</strong> suona la melodia in alto con la destra e, sotto, una o due note dell’accordo sui tempi. Alle note in mezzo pensa la mano sinistra.</li>
          <li><strong>Suona comunque sbagliato:</strong> fidati più del tuo orecchio che del foglio. Gli accordi trovati su Internet spesso tralasciano note di basso e cambi veloci.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Strumento: Tastiera →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Teoria: Cantare e suonare →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Articolo: Il fenomeno dei 4 accordi →</button>
        </div>
      </div>
    `},{"id":"art-earworms","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12a9 9 0 1 1-2.6-6.4\"/><polyline points=\"18.4 2.6 18.4 5.6 15.4 5.6\"/><circle cx=\"10.2\" cy=\"14.8\" r=\"2\"/><path d=\"M12.2 14.8V8.4l3.6 1.2\"/></svg>","badgeClass":"badge-lilac","title":"Perché una melodia ci resta in testa?","subtitle":"Come ripetizione, attesa e memoria musicale fanno girare una melodia in testa","tag":"Ascolto e memoria","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Ascolto e memoria</span>
        <h2>Un loop infinito che il tuo cervello costruisce da solo</h2>
        <p class="article-lead">
          Senti di sfuggita poche battute di una canzone – e ore dopo quella stessa riga continua a girarti in testa. In psicologia della musica si chiama <strong>immaginazione musicale involontaria</strong>, nella vita di tutti i giorni un <strong>tormentone in testa</strong>. Il fatto che una melodia resti così ostinata non è un errore del sistema, ma l’incontro tra <strong>ripetizione</strong>, <strong>attesa</strong> e <strong>memoria musicale</strong>.
        </p>

        <h3>1. Ripetizione: perché il cervello ama gli schemi</h3>
        <p>
          Quasi mai ci resta in testa un brano intero, ma un frammento compatto – di solito un ritornello o un breve motivo di due o quattro battute. Il cervello afferra questi piccoli blocchi in un colpo solo e li ripete senza fatica:
        </p>
        <ul class="article-steps-list">
          <li><strong>Profilo breve e cantabile:</strong> le melodie che restano impresse procedono soprattutto per piccoli intervalli facili da cantare (seconde e terze). L’orecchio segue la linea con la naturalezza di una frase parlata.</li>
          <li><strong>Un solo gancio memorabile:</strong> troppo lineare annoia presto, troppo spigoloso si dimentica facilmente. Una melodia si fissa quando a una linea scorrevole affianca <em>un</em> salto spiccato o un piccolo spostamento ritmico.</li>
          <li><strong>Ripetizione con una leggera svolta:</strong> quando lo stesso motivo ritorna subito dopo – un po’ spostato o con una nota d’arrivo diversa –, suona familiare ma resta vivo.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Ascolta e confronta: che cosa resta più impresso?</h4>
          <p>Entrambi gli esempi hanno la stessa tonalità e lo stesso tempo. Il primo si basa su un motivo ripetuto con un netto salto verso l’alto; il secondo vaga tra salti ampi senza ripetizioni:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Loop orecchiabile (motivo + gancio)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Contrasto: senza ripetizione</button>
          </div>
        </div>

        <h3>2. Attesa: il richiamo del loop aperto</h3>
        <p>
          Il cervello non ascolta mai la musica in modo passivo: prova continuamente a prevedere il passo successivo. Si aspetta la prossima pulsazione, il prossimo grado della scala e soprattutto la risoluzione armonica verso la nota di riposo (la <strong>tonica</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>Ciò che resta incompiuto rimane attivo:</strong> se una frase familiare si ferma su un grado teso – come la dominante o la sensibile –, l’orecchio avverte che manca il punto di arrivo. In modo simile all’<strong>effetto Zeigarnik</strong> per le attività interrotte, il cervello tiene più vive le idee musicali aperte rispetto a quelle concluse.</li>
          <li><strong>Costruita per ricominciare:</strong> molti ritornelli pop e giri di 4 accordi non si fermano mai su una tonica conclusiva. L’ultima battuta rilancia armonia e ritmo direttamente verso la prima, creando un cerchio continuo.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Senti la spinta: aperta o risolta?</h4>
          <p>Ascolta prima la versione aperta: si ferma sulla sensibile <strong>Si</strong> sopra la dominante, così che la tua mente aggiunge quasi da sola il <strong>Do</strong> mancante. Poi ascolta la stessa frase arrivare a riposo:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Finale aperto (spinge avanti)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Finale chiuso (arriva a riposo)</button>
          </div>
        </div>

        <h3>3. Memoria musicale: il circuito dell’ascolto interiore</h3>
        <p>
          Se riesci a sentire una melodia in testa senza altoparlanti è merito del <strong>circuito fonologico</strong> della memoria di lavoro. È lo stesso breve taccuino mentale che usi per ricordare un numero di telefono ripetendolo in silenzio – qui dedicato ad altezze, timbri e ritmi.
        </p>
        <p>
          Ascolto e movimento sono strettamente intrecciati: anche cantare in silenzio attiva le aree motorie di voce, respiro e pulsazione. Quando una melodia è ben consolidata nella memoria a lungo termine, riemerge appena la tua attenzione è poco impegnata – mentre ti lavi i denti, cammini, fai la doccia o prima di addormentarti.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Inneschi comuni di ogni giorno</h5>
            <p>Una singola parola del testo, un ritmo simile come dei passi o una freccia dell’auto, un luogo familiare o una semplice routine tranquilla a mente libera.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Il tuo vantaggio nell’allenamento dell’orecchio</h5>
            <p>Quello stesso circuito interiore rende possibile l’<strong>audiazione</strong> – ascoltare dentro di sé intervalli, gradi e melodie. Se una melodia ti resta in testa, la tua memoria musicale è già molto sveglia.</p>
          </div>
        </div>

        <h3>4. Usare una melodia in testa – e lasciarla andare</h3>
        <p>
          Invece di combattere una melodia ostinata, trasformala in un breve esercizio d’ascolto: quale salto crea il gancio? La frase resta sospesa o scende con calma sulla tonica? Spesso basta questo ascolto curioso per sciogliere il loop.
        </p>
        <p>
          Se la melodia continua comunque a girare, aiutano quattro strategie semplici:
        </p>
        <ul class="article-steps-list">
          <li><strong>Ascoltarla fino a un vero finale:</strong> offri al cervello la risoluzione che cerca. Sentire il brano chiudersi in modo chiaro spegne spesso l’attesa aperta.</li>
          <li><strong>Impegnare la memoria di lavoro con altro:</strong> un piccolo gioco di parole, leggere ad alta voce o fare due calcoli a mente usano lo stesso spazio di lavoro e spostano la melodia.</li>
          <li><strong>Ascoltare un breve motivo ben concluso:</strong> una melodia semplice con una cadenza finale chiara può sostituire il frammento bloccato.</li>
          <li><strong>Non scacciarla a forza:</strong> sforzarti di <em>non</em> pensare a una canzone ti porta a controllare di continuo se c’è ancora – riavviando il loop ogni volta.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">Alla guida sulla melodia →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Articolo: Magnetismo musicale →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Articolo: Perché i miei errori ritornano? →</button>
        </div>
      </div>
    `},{"id":"art-major-mood","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-chords",{size:24}):"","badgeClass":"badge-lilac","title":"Perché il modo maggiore a volte suona triste?","subtitle":"Quattro accordi, tre versioni. Come cambia l’atmosfera con il tempo e la melodia?","tag":"Modo maggiore ed emozioni","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Esperimento di ascolto</span>
        <h2>Un incontro o un addio?</h2>
        <p class="article-lead">Due persone si salutano con la mano sul binario. Il treno arriva o parte? Ascolta entrambe le versioni. Quale sceglieresti per ciascuna scena?</p>

        <div class="article-highlight-box">
          <h3>Cosa cambia la seconda volta?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Vivace</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Lento</button>
          </div>
        </div>

        <p>In entrambe le versioni senti <strong>Do maggiore, Fa maggiore, Sol maggiore e di nuovo Do maggiore</strong>. Anche le note più acute salgono allo stesso modo. In B, però, l’attesa tra un accordo e l’altro dura due volte e mezzo tanto. Canta la nota più acuta di ogni accordo. Al terzo, senti quanto si fa aspettare l’ultima nota?</p>

        <h3>Cosa ti dice la parola «maggiore»?</h3>
        <p>Suona insieme Do, Mi e Sol. Sentirai la triade di Do maggiore. Tra Do e Mi c’è una terza maggiore. È da questa che riconosci la triade maggiore. Che la musica ti sembri allegra, tranquilla o malinconica dipende anche da <strong>come si muovono le note</strong>.</p>

        <div class="article-highlight-box">
          <h3>Segui la nota più acuta</h3>
          <p>Confronta B e C. Sono lente allo stesso modo. Canticchia prima una linea, poi l’altra.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Ascendente</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · Discendente</button>
          </div>
        </div>

        <p>In B la voce superiore sale per gradi fino alla tonica <strong>(Sol – La – Si – Do)</strong>. In C scende <strong>(Do – La – Sol – Mi)</strong>. Tutte le altre voci restano uguali. La discesa può sembrare un sospiro. Magari ci senti anche un po’ di sollievo.</p>
        <p>Prova con la tua voce. Di’ «A presto» due volte, prima in fretta e alzando il tono, poi lentamente e abbassandolo. La seconda volta potresti già sentire un po’ della tristezza del distacco. Anche in una melodia possiamo riconoscere queste inflessioni del parlato.</p>
        <h3>Di nuovo in stazione</h3>
        <p>Riascolta C e immagina che la persona che aspetti scenda finalmente dal treno. Poi ascolta la stessa versione immaginando il treno che si allontana. Cambia la tua impressione? Anche la storia che hai in mente influisce su ciò che provi.</p>
        <p><strong>La prossima volta che ascolti una canzone,</strong> descrivi prima l’atmosfera. Poi fai attenzione al tempo e canta la melodia. Solo alla fine controlla se l’ultimo accordo è maggiore o minore. Così imparerai a distinguere le due cose, anche quando un addio suona in maggiore.</p>
      </div>
    `},{"id":"art-missing-fundamental","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"La nota che non c’è","subtitle":"Che cosa senti quando Lauschebär toglie il suono più grave?","tag":"Psicoacustica","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Esperimento di ascolto</span>
        <h2>Riesci a continuare a canticchiare la stessa nota?</h2>
        <p class="article-lead">Lauschebär ha mescolato cinque toni puri in un unico suono. La seconda volta toglie il più grave. Ascolta a volume moderato. Se vuoi, usa le cuffie.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Prima ascolta, poi canticchia</h3>
          <p>Ascolta il suono 1 e canticchia la nota che ti rimane nell’orecchio. Ora ascolta il suono 2. Devi salire con la voce?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ Suono 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Suono 2</button>
          </div>
        </div>

        <p>Forse il secondo suono ti sembra più sottile o brillante, eppure riesci a cantare alla stessa altezza. In questo caso per te cambia soprattutto il <strong>timbro</strong>. Se distingui più note acute, ascolta la nota grave da sola e riprova a fare il confronto.</p>

        <h3>Quale nota manca?</h3>
        <p>Nel suono 1 il tono più grave vibra 220 volte al secondo. È la <strong>fondamentale</strong>, un La a 220 Hz. Al di sopra ci sono quattro <strong>armonici</strong> a 440, 660, 880 e 1100 Hz. Nel suono 2 Lauschebär suona solo questi quattro.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Scomponi il suono 2</h3>
          <p>Ascolta prima la nota che manca. Nota quanto sono acuti i quattro armonici presi singolarmente. Riesci a sentire di nuovo il La grave quando suonano insieme?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ Solo 220 Hz</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Armonici uno alla volta</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Armonici insieme</button>
          </div>
        </div>

        <h3>Da dove viene il La grave?</h3>
        <p>Immagina quattro ruote, ciascuna con un punto rosso sul bordo. All’inizio i punti sono tutti in alto. Mentre la prima ruota fa due giri, le altre ne fanno esattamente tre, quattro e cinque. Ora tutti i punti sono di nuovo in alto.</p>
        <p>I quattro armonici vibrano a una frequenza pari a due, tre, quattro e cinque volte quella della fondamentale mancante. La forma d’onda che creano insieme si ripete <strong>220 volte al secondo</strong>. Il tuo orecchio può percepire un’altezza di 220 Hz anche se l’app non genera alcuna sinusoide a quella frequenza. È il fenomeno della <strong>fondamentale mancante</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>Il La resta così grave?</h3>
          <p>Confronta i suoni 2 e 3. La frequenza più bassa riprodotta è sempre 440 Hz. I numeri sotto le barre indicano le frequenze in hertz. Le linee tratteggiate segnano i toni mancanti.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Suono 2 · Quattro armonici
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ Suono 3 · Solo 440 e 880 Hz
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>Se togli i toni a 660 e 1100 Hz, restano due ruote. Mentre una fa un giro, l’altra ne fa due. I punti tornano in alto in metà tempo. Ora la forma d’onda si ripete 440 volte al secondo. Se prima sentivi il La grave, potresti sentire un salto di <strong>un’ottava verso l’alto</strong>.</p>
        <h3>Il basso dall’altoparlante del telefono</h3>
        <p>Forse l’hai notato con un piccolo altoparlante. Riproduce appena le note più gravi di una linea di basso, eppure riesci a canticchiarla. Spesso bastano gli armonici per seguire il movimento del basso.</p>
      </div>
    `},{"id":"art-song-intervals","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Perché non riconosco gli intervalli nelle canzoni?","subtitle":"Trova una terza maggiore in una melodia e canta la nota mancante.","tag":"Intervalli nelle canzoni","render":() => `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Esperimento di ascolto</span>
        <h2>Dov’è il salto?</h2>
        <p class="article-lead">Due note, un attimo per pensarci e sai la risposta. In una canzone, mentre ci pensi, la melodia è già tre note più avanti. Prova a ritrovare quel passaggio con questi accorgimenti.</p>

        <div class="article-highlight-box">
          <h3>Prima da solo, poi nella melodia</h3>
          <p>Ascolta le due note del flauto e canticchiale. Dal Do al Mi si sale di quattro semitoni, una <strong>terza maggiore</strong>. Ora ascolta la melodia con il pianoforte. Alza un dito quando senti il flauto fare lo stesso salto.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ Solo Do e Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Flauto e pianoforte</button>
          </div>
        </div>

        <h3>Perché è più difficile?</h3>
        <p>Nell’esercizio sai già quali note confrontare. In una canzone devi prima <strong>seguire una voce</strong> e <strong>scegliere due note consecutive</strong> di quella voce. Se passi da una nota grave del pianoforte al flauto, senti un intervallo completamente diverso.</p>
        <p>Anche il ritmo conta. Prima avevi il tempo di canticchiare il Do. Nella melodia il Mi arriva appena un quarto di secondo dopo il Do. Quel Mi lungo si nota molto di più. Parti da lì.</p>

        <div class="article-highlight-box">
          <h3>Dalla nota lunga torna indietro di una nota</h3>
          <p>Ascolta il flauto senza il pianoforte. Canta insieme al flauto il Mi lungo al centro. Riascolta e aggiungi la nota breve che lo precede.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Flauto solo</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">Mi</span><span data-pitch="D">Re</span><span class="target" data-pitch="C">Do</span><span class="target" data-pitch="E">Mi</span><span data-pitch="F">Fa</span><span data-pitch="D">Re</span><span data-pitch="C">Do</span>
          </div>
          <p>Il flauto suona Mi – Re – <strong>Do – Mi</strong> – Fa – Re – Do. La terza e la quarta nota formano la terza maggiore che cerchi.</p>
        </div>

        <h3>Senti già la nota successiva?</h3>
        <p>Stavolta il flauto si ferma dopo il Do. Immagina la nota successiva e cantala sulla sillaba «la». Poi ascolta la frase intera e canta insieme al flauto con l’accompagnamento del pianoforte.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ Fino al Do</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Verifica col pianoforte</button>
        </div>

        <h3>Come ti aiuta una canzone che conosci?</h3>
        <p>L’inizio di una canzone può aiutarti a dare un nome a una terza. Ma forse riconosci il salto solo se anche il ritmo e le note successive coincidono con la canzone. Canta solo le due note del salto. Fermati dopo la seconda. Cantale velocemente, poi lentamente e infine da un’altra nota iniziale.</p>

        <div class="article-highlight-box">
          <h3>Prova con una nuova nota iniziale</h3>
          <p>Entrambe le melodie iniziano con Sol e Fa. Ascolta il salto dalla <strong>seconda alla terza nota</strong>. In quale melodia il flauto sale di una terza maggiore a partire dal Fa?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ Melodia A</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ Melodia B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Soluzione della prova</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>Melodia B.</strong> Dal Fa al La ci sono quattro semitoni, come dal Do al Mi. Nella melodia A il flauto va dal Fa al La♭, salendo di soli tre semitoni. È una terza minore. Canta il Fa in entrambi gli esempi e nota di quanto devi salire subito dopo.</p>
            </div>
          </details>
        </div>

        <h3>La prossima canzone che ascolti</h3>
        <p>Cerca una nota lunga nel ritornello. Torna indietro di qualche secondo. Canta solo la nota che la precede e poi la nota lunga. Ripeti le due note sulla sillaba «la», senza le parole. Hai appena creato il tuo esercizio sugli intervalli.</p>
      </div>
    `},{"id":"art-downbeat","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-rhythm",{size:24}):"","badgeClass":"badge-sage","title":"Dov’è l’uno?","subtitle":"Entra nel groove già avviato e trova l’inizio della battuta.","tag":"Pulsazione e battuta","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Esperimento di ascolto</span>
        <h2>Il piede va già a tempo. Quando dici «uno»?</h2>
        <p class="article-lead">Accendi la radio. Il gruppo sta già suonando e in pochi secondi batti il piede a tempo. Prova a dire «uno» al momento giusto. Da cosa capisci che inizia una nuova battuta?</p>
        <div class="article-highlight-box">
          <h3>Entra a metà battuta</h3>
          <p>Batti il piede sui colpi acuti e regolari del charleston. Continua con il piede e batti la mano solo dove pensi che cada l’uno. Per ogni quattro colpi del piede, dai un colpo con la mano.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Groove A</span><span class="demo-action">Riproduci</span></button>
          <p>Il brano parte sul primo, secondo, terzo o quarto battito? Se vuoi, riascolta prima di controllare.</p>
        </div>

        <h3>Gli indizi di ogni strumento</h3>
        <p>Qui il <strong>charleston</strong> ti dà la pulsazione. I colpi sono equidistanti. In una <strong>battuta di 4/4</strong> raggruppi i battiti a quattro a quattro. Il primo di ogni gruppo è l’uno.</p>
        <p>Il <strong>rullante</strong> suona come un secco battito di mani. In questo groove cade sul due e sul quattro. Di’ «due» e «quattro» a colpi alterni. Anche se li scambi, coincidono sempre con il rullante.</p>
        <p>Ora ascolta il suono grave della <strong>grancassa</strong>. Alterna un colpo singolo a due colpi ravvicinati. Quale dei due coincide con il pianoforte?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Controlla il groove A e conta</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Entri sul <strong>secondo battito</strong>. Conta «due – tre e – quattro – <strong>uno</strong>». Il secondo colpo grave cade sulla «e». Mantieni il piede a tempo. Solo al quarto colpo del piede senti il pianoforte insieme al colpo singolo di grancassa.</p>
            <p>Ora un colpo di legno acuto segna ogni uno. I numeri indicano dove ti trovi nella battuta.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Conta il groove A</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Riproduci</span></button>
          </div>
        </details>

        <h3>L’uno deve essere il colpo più forte?</h3>
        <p>No. L’uno è una posizione nella battuta. Il gruppo può suonare piano in quel punto o persino lasciare una pausa. Conta «uno, due, tre, quattro» ad alta voce. Al giro successivo pensa l’uno in silenzio e riprendi a voce alta sul due. Il piede tiene il posto dell’uno.</p>

        <div class="article-highlight-box">
          <h3>Prova senza grancassa sull’uno</h3>
          <p>Il secondo esempio inizia in un punto diverso. La grancassa suona solo il colpo doppio. Batti di nuovo la mano sull’uno. Su quale battito inizia l’esempio?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Groove B</span><span class="demo-action">Riproduci</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Controlla il groove B e conta</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Il doppio colpo rivela il <strong>terzo battito</strong>. Conta «tre e – quattro – <strong>uno</strong>». Il pianoforte entra già al terzo colpo del piede. Lì inizia la nuova battuta anche se la grancassa tace.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Conta il groove B</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Riproduci</span></button>
          </div>
        </details>

        <h3>E nella prossima canzone?</h3>
        <p>Prima batti il piede senza contare. Ascolta quando ricomincia una figura del basso o cambia un accordo. Prova a mettere lì il tuo uno e continua a contare per qualche battuta. Funziona anche al giro successivo? Se senti solo una pulsazione regolare, possono funzionare più modi di contare. Aspetta che entri un’altra voce.</p>
      </div>
    `},{"id":"art-finding-key","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-sage","title":"Come riconoscere la tonalità a orecchio?","subtitle":"Canticchia la tonica e distingui il maggiore dal minore","tag":"Riconoscere la tonalità","render":() => `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Prova d’ascolto</span>
        <h2>Come finiresti la melodia?</h2>
        <p class="article-lead">Flauto e pianoforte si fermano poco prima della fine. Nel silenzio canticchia la nota su cui concluderesti il brano. Tra poco potrai darle un nome.</p>

        <div class="article-highlight-box">
          <h3>Confronta la tua nota</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Melodia senza finale</button>
          </div>
          <p>Continua a canticchiare e suona queste note una alla volta. Quale coincide con la tua? Va bene anche un’ottava sopra o sotto.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Do</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ Re</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ Mi</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Quale nota dà un senso di riposo?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Il flauto si ferma sul Mi. Hai continuato a cantare quel Mi? Prova a scendere di un tono intero fino al <strong>Re</strong>. Ascolta come si scioglie la tensione al pianoforte. Il Re è la <strong>tonica</strong>, il centro di questa tonalità.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Verifica con il finale</button>
            </div>
          </details>
        </div>

        <h3>Maggiore o minore?</h3>
        <p>Canticchia la stessa tonica sui due finali. Il flauto arriva sempre al Re. Fai attenzione alla nota più acuta del pianoforte nell’ultimo accordo.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Re maggiore</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ Re minore</button>
        </div>
        <p>Il Fa♯ che senti all’inizio ritorna nel finale in <strong>Re maggiore</strong>. Nel secondo finale cambia solo il Fa♯, che scende di un semitono fino al Fa. La terza maggiore sopra il Re diventa minore. L’accordo finale cambia colore mentre tu continui a cantare la stessa nota.</p>

        <div class="article-highlight-box">
          <h3>Ora senza suggerimenti</h3>
          <p>Il flauto parte dal Mi. Dove vorresti arrivare? Canticchia l’ultima nota e cercala su uno strumento. Riascolta il primo accordo del pianoforte. Ti sembra maggiore o minore?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Seconda melodia</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Scopri la tonalità</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Dall’ultimo Sol♯ del flauto sali di un semitono fino al <strong>La</strong>. Il pianoforte torna al primo accordo. La, Do e Mi formano l’accordo di <strong>La minore</strong>. Per ottenere La maggiore dovresti alzare il Do a Do♯.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Canticchia il La</button>
            </div>
          </details>
        </div>

        <h3>Prova con una canzone</h3>
        <p>Metti in pausa poco prima che finisca una frase del ritornello. Canticchia la nota su cui la concluderesti. Cercala sul pianoforte, tasto dopo tasto. Non serve l’orecchio assoluto. Su quella nota costruisci una triade maggiore e una minore e confrontale con il punto in cui il ritornello trova riposo.</p>
        <p>Prova in un altro punto. Una melodia può finire anche sulla terza o sulla quinta. A volte nemmeno conoscere tutte le note basta. Do maggiore e La minore naturale hanno le stesse sette note. A quale ti viene da tornare ogni volta, al Do o al La?</p>
        <p>Ti convincono entrambe? Alcuni giri di accordi lasciano la questione aperta. E se nella strofa senti il riposo su una nota diversa rispetto al ritornello, la tonalità potrebbe essere cambiata.</p>
      </div>`},{"id":"art-hearing-the-band","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Perché sento sempre e solo la melodia?","subtitle":"Ritrova il basso, la batteria e il pianoforte quando suona tutta la band.","tag":"Ascolto mirato","render":() => `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Esperimento di ascolto</span>
        <h2>Che cosa canticchierai?</h2>
        <p class="article-lead">Ascolta la band una volta. Quando torna il silenzio, canticchia o batti con le dita la prima cosa che ti è rimasta in testa.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Tutta la band</span><span class="demo-action">Riproduci</span></button>
        <p>Erano quattro note acute che scendevano sempre più in basso? Hai seguito gli archi. Forse ti hanno colpito le note veloci del pianoforte o i colpi profondi della grancassa.</p>

        <h3>Una voce fra tante</h3>
        <p>Immagina una lunga tavolata di amici. Tutti parlano insieme. A un tratto senti il tuo nome e riesci a seguire la conversazione all’altro capo del tavolo.</p>
        <p>Anche nella musica puoi dirigere la tua attenzione. Suoni di timbro simile che restano alla stessa altezza o si muovono a piccoli passi si legano facilmente in un’unica linea all’orecchio. Quando inizi a cantarla dentro di te, tendi a seguirla.</p>
        <p>Come trovi il basso? Dai al tuo orecchio qualcosa da riconoscere. Lauschebär chiede agli altri di fermarsi un attimo.</p>

        <div class="article-highlight-box">
          <h3>Prima da soli, poi insieme</h3>
          <p>Scegli uno strumento. Dopo due battute ricomincia da capo e si uniscono gli altri. Continua a seguirlo. Spesso il basso si sente meglio in cuffia che dall’altoparlante del telefono.</p>
          <p><strong>Basso</strong> · Canticchia le quattro note gravi. In che direzione salta l’ultima?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Basso, poi band</span><span class="demo-action">Riproduci</span></button>
          <p><strong>Batteria</strong> · Batti sul ginocchio sul colpo grave e batti le mani su quello più chiaro. Riesci ad alternarli anche quando entra la band?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Batteria, poi band</span><span class="demo-action">Riproduci</span></button>
          <p><strong>Pianoforte</strong> · Fai camminare le dita sul tavolo seguendo le prime quattro note. Senti come il gruppo successivo riparte più in basso?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Pianoforte, poi band</span><span class="demo-action">Riproduci</span></button>
        </div>

        <h3>Ora senza il solo iniziale</h3>
        <p>Ecco lo stesso mix dell’inizio. Segui il basso fino alla fine. Il basso e gli archi vanno nella stessa direzione sull’ultima nota?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Ancora la band</span><span class="demo-action">Riproduci</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Confronta le ultime due note</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Il basso salta <strong>verso l’alto</strong>. Poco dopo gli archi fanno un altro passo <strong>verso il basso</strong>. Ascolta il brano due volte e disegna in aria con la mano prima un movimento e poi l’altro.</p>
          </div>
        </details>

        <h3>Prova con la tua canzone preferita</h3>
        <p>Scegli un ritornello che sai cantare. Al primo ascolto batti solo il ritmo del basso. Al secondo canta anche tu. Che cosa fa il basso mentre tieni una nota lunga?</p>
        <p>Anche la direzione del suono ti aiuta a ritrovare uno strumento. In <strong>Immagine stereo e Panorama</strong>, usa le cuffie per capire dove si trova tra sinistra e destra.</p>
      </div>`},{"id":"art-shepard","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"La scala che non finisce mai","subtitle":"Ascolta la scala di Shepard e scopri come tre voci creano una scala senza fine.","tag":"Illusione sonora","render":() => `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Esperimento di ascolto</span>
        <h2>Quanto sale la scala?</h2>
        <p class="article-lead">Lauschebär ha costruito una scala fatta di suoni. Chiudi gli occhi e sposta un po’ la mano a ogni gradino. Dove si trova la tua mano quando si spegne l’ultima nota?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>La scala di suoni</span><span class="demo-action">Riproduci</span></button>
        <p>Quanto ti sembra più acuta l’ultima nota rispetto alla prima? Prova a stimare la distanza. Un piccolo intervallo, un’ottava o addirittura più ottave?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Solo l’inizio e la fine</span><span class="demo-action">Riproduci</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>A che punto sei?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Sei di nuovo al punto di partenza. Dopo dodici semitoni senti esattamente lo stesso suono dell’inizio. In questo esempio hai fatto tre giri. Se hai la mano in alto, l’illusione ha funzionato.</p>
          </div>
        </details>

        <h3>Chi prende il posto di chi?</h3>
        <p>Immagina tre persone che cantano la stessa melodia. Una canta nel registro grave, la seconda un’ottava sopra e la terza un’altra ottava più in alto. Salgono tutte insieme, semitono dopo semitono.</p>
        <p>La voce più acuta si affievolisce. Intanto una voce sommessa si fa sentire sempre più chiaramente nel registro grave. Riesci a seguire la salita anche se il suono d’insieme resta nello stesso registro. Questa illusione si chiama <strong>scala di Shepard</strong>.</p>

        <div class="article-highlight-box">
          <h3>Ascolta le tre voci</h3>
          <p>Lauschebär usa suoni sinusoidali puri. Ogni barra rappresenta un suono del giro. La sua altezza indica il volume di quella voce nel mix. Inizia dalla voce acuta.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Acuta</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Riproduci</span></button>
          <p>Le note salgono e svaniscono quasi senza che tu te ne accorga. Quando smetti di sentirle?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Grave</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Riproduci</span></button>
          <p>Qui si parte dal silenzio. Senti come le note gravi emergono a poco a poco?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Media</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Riproduci</span></button>
          <p>Questa voce raggiunge il massimo volume a metà percorso. Collega le altre due.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Un giro a tre voci</span><span class="demo-action">Riproduci</span></button>
          <p>Alla fine la voce grave ha la stessa altezza e lo stesso volume che aveva la voce media all’inizio. La voce media ha preso il posto di quella acuta. Può iniziare il giro successivo.</p>
        </div>

        <h3>Funziona anche in discesa?</h3>
        <p>Percorri la scala al contrario. A quale estremità deve affievolirsi una voce perché la discesa possa continuare?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>Giù per la scala</span><span class="demo-action">Riproduci</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Controlla la direzione</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Stavolta scompare la voce più grave. In alto ne entra una nuova. Se senti il cambio, al prossimo ascolto concentrati solo sulla distanza fra due suoni consecutivi.</p>
          </div>
        </details>

        <h3>Al prossimo ascolto</h3>
        <p>Quando senti una lunga salita prima di un ritornello, fai attenzione al basso. Sale con la melodia, resta su una nota o a un certo punto riparte più in basso? Ascolta il passaggio due volte seguendo ogni volta una voce diversa.</p>
        <p>Nell’allenamento sulle frequenze puoi esercitarti a distinguere i registri grave, medio e acuto con singoli suoni sinusoidali.</p>
      </div>`},{"id":"art-matching-pitch","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("type-mic",{size:24}):"","badgeClass":"badge-sage","title":"Perché sento la nota ma non riesco a intonarla?","subtitle":"Tieni a mente una nota e canticchiala senza microfono","tag":"Intonare le note","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Prova d’ascolto</span>
        <h2>Senti ancora la nota quando torna il silenzio?</h2>
        <p class="article-lead">Scegli una nota che riesci a canticchiare senza sforzo. Lascia che il suono si spenga. Ripeti la nota nella mente e solo allora cantala a bocca chiusa, facendo «mmm». Per questa prova non serve il microfono.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Nota grave</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Nota media</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Nota acuta</button>
        </div>
        <p>Continua a canticchiare e tocca di nuovo lo stesso pulsante. La tua voce è sopra la nota, sotto o proprio alla stessa altezza? Se hai dubbi, fai scivolare la voce un po’ verso l’alto. Se la distanza aumenta, prova a scendere.</p>

        <div class="article-highlight-box">
          <h3>La seconda nota è più acuta o più grave?</h3>
          <p>Ascolta le due coppie di note e decidi per ciascuna se si sale o si scende. Per ora limitati ad ascoltare. Poi riascolta ogni coppia e canticchia solo la seconda nota.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Coppia A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Coppia B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Dove arrivano le due coppie di note?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Nella coppia <strong>A</strong> si sale, nella coppia <strong>B</strong> si scende. Entrambe arrivano sulla stessa nota. Continua a canticchiare la seconda nota di A mentre ascolti B. La prima nota di B è più acuta della tua voce. Se hai mantenuto l’altezza, la seconda coincide con la tua voce.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Riascolta la nota di riferimento</button>
            </div>
          </details>
        </div>

        <h3>Perché l’orecchio ci riesce prima della voce?</h3>
        <p>Per dire «più acuta» basta <strong>confrontare</strong> due note. Per cantarne una devi anche <strong>immaginarne</strong> l’altezza nel silenzio. Poi la voce deve <strong>attaccare</strong> proprio a quell’altezza fin dal primo «mmm». Puoi sentire subito che hai iniziato troppo in basso e avere comunque bisogno di un istante per trovare la nota.</p>
        <p>Riprova. Stavolta comincia a canticchiare mentre la nota risuona ancora. Fermati un attimo e riparti nel silenzio. Quando ti viene facile, aspetta un respiro in più prima di ricominciare.</p>

        <h3>Un po’ più in alto o un’ottava sopra?</h3>
        <p>Entrambi gli esempi iniziano con la nota grave di prima. Di quanto dovresti salire con la voce in ciascun caso?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Piccola distanza</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Un’ottava</button>
        </div>
        <p>Nel primo esempio la seconda nota è più alta di meno di un semitono. Basta una piccola correzione. Nel secondo senti due <strong>Re</strong>. Il Re acuto vibra a velocità doppia. Le due note si fondono così bene che potresti cantare un’ottava sopra senza accorgertene subito.</p>
        <p>Se il Re grave è troppo basso per te, prendi come riferimento il Re acuto. Ora che la voce è in una zona comoda, ascolta se devi salire o scendere ancora un po’.</p>

        <h3>Il tuo attacco nel ritornello</h3>
        <p>Ascolta l’inizio di un ritornello che conosci bene e metti in pausa subito dopo la prima nota. Torna indietro di qualche secondo. Canticchia piano la nota prima che entri la voce. Su che nota arrivi se riprovi cantando subito la prima parola?</p>
        <p>Se vuoi un riscontro tramite il microfono, prova «<strong>Cantare i gradi</strong>».</p>
      </div>`},{"id":"art-kodaly-method","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-lilac","title":"Il metodo Kodály","subtitle":"Sviluppare l’orecchio interiore con voce, sillabe e segni manuali","tag":"Metodo","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Pedagogia musicale e formazione dell’orecchio</span>
        <h2>La musica appartiene a tutti — partendo dalla tua voce</h2>
        <p class="article-lead">
          <em>“La musica appartiene a tutti”</em> — questa convinzione guidò il compositore e pedagogo ungherese <strong>Zoltán Kodály</strong> (1882–1967). Invece di iniziare da uno strumento o da aride regole teoriche, il suo metodo parte dallo strumento che ognuno porta già con sé: <strong>la voce umana</strong>. Prima cantare e ascoltare, poi dare un nome e leggere — è così che cresce l’<strong>orecchio interiore</strong>.
        </p>

        <div class="article-highlight-box">
          <h3>Esperimento d’ascolto: dal richiamo So–Mi alla scala completa</h3>
          <p>
            Kodály non parte da tutti e dodici i semitoni. Il punto di partenza è l’intervallo più naturale nei canti infantili di tutto il mondo: la terza minore discendente <strong>So–Mi</strong> (chiamata <strong>Sol–Mi</strong> negli esercizi di Lauscher), come un gioioso richiamo del <em>“cucù!”</em>. Poi arriva <strong>La</strong>, quindi <strong>Do</strong> e <strong>Re</strong>: ecco pronta la <strong>scala pentatonica</strong>, priva di semitoni. Solo quando queste cinque altezze sono ben salde entrano <strong>Fa</strong> e <strong>Ti</strong> (il 7° grado relativo, distinto dal Si fisso) con la tensione del loro semitono.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ So–Mi (terza minore)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ So–La–So–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Pentatonica (Do–Re–Mi–So–La)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ Con Fa e Ti (scala maggiore)</button>
          </div>
          <p>
            Canticchia prima <strong>So–Mi</strong> a bassa voce. Poi ascolta quanto suona aperta e distesa la scala pentatonica — e come <strong>Fa</strong> e <strong>Ti</strong>, nel quarto esempio, introducano all’improvviso una spinta verso Mi e Do.
          </p>
        </div>

        <h3>Quattro strumenti che si rafforzano a vicenda</h3>
        <p>
          Kodály non inventò da zero ogni elemento del suo metodo. Insieme a insegnanti e colleghi ungheresi, raccolse idee collaudate da tutta Europa e le unì in un percorso coerente, dai primi canti fino alla lettura cantata a prima vista.
        </p>

        <h3>1. Solmisazione relativa o do mobile (Do–Re–Mi–Fa–So–La–Ti)</h3>
        <p>
          Ricollegandosi a <em>Guido d’Arezzo</em> e alla <em>Tonic Sol-fa</em> inglese (Sarah Glover e John Curwen), il do mobile colloca sempre <strong>Do</strong> sulla tonica di una tonalità maggiore — che un brano sia in Do maggiore, Fa maggiore o Mi♭ maggiore. Il tuo orecchio impara il <strong>ruolo</strong> di ogni suono nella tonalità anziché nomi fissi isolati.
        </p>
        <div class="article-highlight-box">
          <h4>Confronto d’ascolto: tonalità diversa, stesse sillabe</h4>
          <p>
            Entrambi gli esempi eseguono esattamente lo stesso motivo <strong>Do–Mi–So–La–So–Mi–Do</strong> — prima con Do come Do, poi con Fa come Do. Concentrati sulla sensazione dei gradi anziché sui nomi fissi delle note:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Motivo in Do maggiore (Do = Do)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Motivo in Fa maggiore (Do = Fa)</button>
          </div>
        </div>
        <p>
          <strong>E per le tonalità minori?</strong> Nella didattica Kodály ungherese, la relativa minore inizia su <strong>La</strong> (<em>La–Ti–Do–Re–Mi–Fa–So</em>), mantenendo le stesse sillabe tra maggiore e relativa minore. In Lauscher, Solfeggio in inglese e tedesco usa come predefinito il <strong>minore basato su Do</strong> (<em>Do–Re–Me–Fa–Sol–Le–Te</em> con ♭3, ♭6, ♭7), mentre ungherese, giapponese e coreano usano il <strong>minore basato su La</strong>. Entrambi allenano lo stesso orecchio funzionale.
        </p>

        <h3>2. I segni manuali di Curwen</h3>
        <p>
          Sviluppati da John Curwen nell’Ottocento e diffusi in tutto il mondo tramite il metodo Kodály, i segni manuali associano ogni sillaba a una forma precisa della mano all’altezza giusta davanti al corpo. Puoi letteralmente vedere e sentire la tensione melodica: nel <strong>Fa</strong> il pollice punta verso il basso verso Mi, mentre nel <strong>Ti</strong> l’indice punta verso l’alto verso il Do acuto.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">Pugno chiuso all’altezza della vita — punto fermo calmo</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">Mano piatta inclinata verso l’alto — lieve slancio</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Mano piatta orizzontale — calda ed equilibrata</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">Pollice verso il basso — netta attrazione verso Mi</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">Palmo rivolto verso il corpo — aperto e luminoso</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">Mano dolcemente arcuata — morbida e sospesa</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Indice rivolto verso l’alto — spinge verso il Do acuto</span>
          </div>
        </div>

        <h3>3. Sillabe ritmiche (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          Adattate dal sistema francese di Aimé Paris ed Émile Chevé, le sillabe ritmiche ti permettono di pronunciare i ritmi ad alta voce prima di fare calcoli con le frazioni. Ogni durata ha la sua sensazione vocale — nelle classi ungheresi la semiminima si dice <em>tá</em>, la minima si prolunga (<em>ta-a</em>) e la pausa si avverte con un leggero <em>sh</em> o aprendo le mani.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — Semiminima (1 movimento)</strong>
              <span>Un passo regolare che cade esattamente sulla pulsazione.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (semiminima)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — Due crome (2 per movimento)</strong>
              <span>Due sillabe svelte e uguali nello spazio di un solo battito.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (crome)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Quattro semicrome (4 per movimento)</strong>
              <span>Quattro sillabe rapide e regolari dentro una sola pulsazione.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (semicrome)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Formula combinata: Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>Pronuncia le sillabe ad alta voce due volte sopra la pulsazione costante.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Ascolta formula</button>
          </div>
        </div>

        <h3>4. Prima vivere l’esperienza, poi leggere</h3>
        <p>
          Al centro della pedagogia Kodály c’è una sequenza in tre fasi:
        </p>
        <ul class="article-steps-list">
          <li><strong>Preparare:</strong> Canti, batti le mani e ascolti un nuovo elemento musicale dentro canti semplici molto prima di dargli un nome.</li>
          <li><strong>Presentare:</strong> Quando il tuo orecchio conosce già bene il suono, questo riceve il suo nome, il segno manuale e il simbolo scritto.</li>
          <li><strong>Praticare:</strong> Riconosci, leggi e canti lo schema in nuove melodie — spesso partendo dalla <strong>notazione ritmica semplificata</strong> (i gambi del ritmo con sotto le sole iniziali delle sillabe <code>d r m s l</code>) come ponte verso il pentagramma completo.</li>
        </ul>

        <h3>Canti popolari e l’obiettivo: l’orecchio interiore</h3>
        <p>
          Insieme a <strong>Béla Bartók</strong>, Kodály raccolse migliaia di canti popolari. Era convinto che le melodie semplici cresciute nel corso delle generazioni formino una “lingua madre” musicale — la base più naturale per il canto corale, la musica d’arte e la polifonia. I suoi esercizi di canto a due voci senza accompagnamento allenano inoltre un’intonazione pulita e attenta senza appoggiarsi al pianoforte.
        </p>
        <p>
          Ogni passo serve a un unico traguardo: l’<strong>orecchio interiore</strong> (audiation). Guardi una frase scritta e la senti nella tua mente — e quando ascolti musica, i suoi gradi e ritmi prendono subito forma.
        </p>

        <h3>Come usare l’approccio Kodály in Lauscher</h3>
        <ul class="article-steps-list">
          <li><strong>Solfeggio e Cantare i gradi:</strong> Canticchia prima la nota a bassa voce sulla sua sillaba prima di toccare la risposta.</li>
          <li><strong>Ruota ritmica con sillabe Kodály:</strong> Apri <strong>Ritmo e battute</strong>, imposta la <strong>ruota ritmica</strong> su <strong>Kodály</strong> e pronuncia <em>Ta</em>, <em>Ti-ti</em> e tutte e nove le figure sulla pulsazione costante.</li>
          <li><strong>Cantare brevi frasi per intero:</strong> Negli esercizi di melodia e ritmo, cogli prima il piccolo inciso nel suo insieme — cantalo o battilo interiormente prima di inserire le note.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">Vai al riferimento Solfeggio →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">Vai alla ruota ritmica (sillabe Kodály) →</button>
        </div>
      </div>
    `}];
const PHYSICS_WAVE_EXPLANATIONS_IT = {"2,1":"<strong>Ottava (2 : 1):</strong> In 2 onde verdi lunghe entrano esattamente <strong>4 onde arancioni lunghe la metà</strong>. Nella traccia 3, il disegno complessivo si ripete identico a ogni linea tratteggiata: per questo l’ottava si fonde quasi in un unico suono.","3,2":"<strong>Quinta giusta (3 : 2):</strong> Mentre la fondamentale traccia 2 onde verdi lunghe, la nota acuta disegna esattamente <strong>3 onde arancioni</strong>. Tornano a coincidere in modo pulito ogni 2 onde: stabile, aperta e potente.","4,3":"<strong>Quarta giusta (4 : 3):</strong> 3 onde verdi si incontrano esattamente con 4 onde arancioni, e poi l’intero schema ricomincia sincronizzato da zero.","5,4":"<strong>Terza maggiore (5 : 4):</strong> 4 cicli verdi si incrociano con 5 cicli arancioni. Nella traccia 3 si forma una curva morbida e arrotondata: il calore degli accordi maggiori.","6,5":"<strong>Terza minore (6 : 5):</strong> 5 onde verdi contro 6 arancioni: un po’ più serrato della terza maggiore; quel leggero movimento d’onda dona al minore il suo colore emotivo.","5,3":"<strong>Sesta maggiore (5 : 3):</strong> Rapporto 1,67 : 1, il rivolto della terza minore. Ampia, cantabile e piacevolmente distesa.","45,32":"<strong>Tritono (45 : 32):</strong> Le creste arancioni si rifiutano di allinearsi alla griglia verde. Osserva la traccia 3: una curva a denti di sega carica di tensione!","16,15":"<strong>Seconda minore (16 : 15):</strong> Le due onde hanno quasi la stessa velocità, ma si sfasano pian piano creando quei rigonfiamenti prima larghi e poi sottili nella traccia 3 (battimento)."};
const PHYSICS_OVERTONES_IT = [{"num":1,"note":"Do2","ratio":"1× · Fondam.","freq":65.41,"special":false},{"num":2,"note":"Do3","ratio":"2× · Ottava","freq":130.82,"special":false},{"num":3,"note":"Sol3","ratio":"3× · Quinta g.","freq":196.23,"special":false},{"num":4,"note":"Do4","ratio":"4× · 2ª ottava","freq":261.64,"special":false},{"num":5,"note":"Mi4","ratio":"5× · 3ª magg.","freq":327.05,"special":false},{"num":6,"note":"Sol4","ratio":"6× · Quinta g.","freq":392.46,"special":false},{"num":7,"note":"~Sib4*","ratio":"7× · 7ª nat.","freq":457.87,"special":true},{"num":8,"note":"Do5","ratio":"8× · 3ª ottava","freq":523.28,"special":false},{"num":9,"note":"Re5","ratio":"9× · 2ª magg.","freq":588.69,"special":false},{"num":10,"note":"Mi5","ratio":"10× · 3ª magg.","freq":654.1,"special":false},{"num":11,"note":"~Fa5/Fa#*","ratio":"11× · Fa alpino","freq":719.51,"special":true},{"num":12,"note":"Sol5","ratio":"12× · Quinta g.","freq":784.92,"special":false}];
const CATEGORY_HELP_GUIDES_IT = {"cadence":{"tagClass":"tag-sage","tag":"Istruzioni • Cadenze","title":"Come funziona l’allenamento sulle cadenze","lead":"Invece di indovinare accordi fuori contesto, ascolti un’intera progressione di quattro battute — in <strong>maggiore</strong> e in <strong>minore</strong> — e riconosci la funzione mancante sul punto interrogativo. Ti eserciti anche con tipi di cadenza, modulazioni, progressioni jazz e dettati.","sections":"\n      <h3>Trovare l’accordo mancante (maggiore &amp; minore)</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Maggiore • Obiettivo: battuta 4</h5>\n          <p>Le battute da 1 a 3 stabiliscono la tonalità maggiore. Ascolta i quattro accordi e scegli l’armonia mancante nella <strong>battuta 4</strong>.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Maggiore • Battuta casuale (1–4)</h5>\n          <p>Il punto interrogativo si sposta tra le battute 1 e 4. Anche quando la battuta 1 è nascosta, resta visibile un riferimento di tonica (<strong>I</strong>).</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Minore • Obiettivo: battuta 4</h5>\n          <p>Gli stessi esercizi in vere tonalità minori (es. <code>i–iv–V</code>): ascolta tre battute di contesto e identifica la 4ª funzione.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Minore • Battuta casuale (1–4)</h5>\n          <p>La battuta nascosta varia da 1 a 4; almeno una tonica minore (<strong>i</strong>) rimane visibile sullo schermo per orientare il tuo orecchio.</p>\n        </div>\n      </div>\n\n      <h3>Livelli di difficoltà (maggiore &amp; minore)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Livello 1 – Basi (I–V / i–V):</strong> I quattro pilastri essenziali: <code>I, IV, V, vi</code> in maggiore oppure <code>i, iv, V, VI</code> in minore.</li>\n        <li><strong>Livello 2 – Diatonico (ii–vi / ii°–VII):</strong> Altri accordi della tonalità (maggiore con <code>ii</code> &amp; <code>iii</code>; minore con <code>ii°, III, v, V, VII</code>).</li>\n        <li><strong>Livello 3 – Esteso (V/V / N6):</strong> Introduce <code>V7</code>, la dominante secondaria <code>V/V</code> e l’accordo napoletano <code>N6</code> in minore.</li>\n        <li><strong>Livello 4 – Jazz &amp; tritono (♭II7 / iiø7):</strong> Vocabolario completo fino alla sostituzione di tritono <code>♭II7</code> e al <code>ii–V</code> minore (<code>iiø7</code>).</li>\n        <li><strong>Livello 5 – Rivolti (I⁶, I⁶₄–V, V⁶₅ …):</strong> riconosci l’accordo <em>e</em> la posizione: accordi di sesta (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), di quinta e sesta (<code>ii⁶₅</code>, <code>V⁶₅</code>) e la quarta e sesta di cadenza <code>I⁶₄</code> prima della dominante – a quattro voci con basso condotto (minore: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>\n      </ul>\n\n      <h3>Riconoscere le cadenze</h3>\n      <p>Qui le battute 3 e 4 sono nascoste. Stabilisci <strong>come finisce la frase</strong>. <strong>Cadenza perfetta</strong> (<code>V → I</code>, arrivo), <strong>cadenza sospesa</strong> (<code>… → V</code>, aperta), <strong>cadenza d’inganno</strong> (<code>V → vi</code> o <code>V → VI</code>, sorpresa) e <strong>cadenza plagale</strong> (<code>IV → I</code> o <code>iv → i</code>, come un «Amen»). Il livello 1 inizia con perfetta e sospesa, il livello 4 mescola tutte e quattro con rivolti e quarta e sesta di cadenza. In minore si sente sempre la dominante maggiore con la sensibile.</p>\n\n      <h3>Riconosci la modulazione</h3>\n      <p>Quattro accordi stabiliscono la tonalità iniziale e altri quattro portano alla nuova. Da do maggiore, la dominante porta a sol maggiore, la sottodominante a fa maggiore e la relativa a la minore. Da la minore si passa a mi minore, re minore e do maggiore. Gli ultimi due accordi confermano la nuova tonica.</p>\n\n      <h3>Altri esercizi</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Cadenze e accordi:</strong> Senti la tonica e poi la cadenza. Scegli prima il tipo di cadenza, poi gli accordi.</li>\n        <li><strong>Quale accordo si adatta?</strong> Ascolta una breve melodia e scegli un accordo per ogni battuta. «Riproduci» include i tuoi accordi. Spesso se ne adattano diversi, e dopo la verifica puoi ascoltare un altro accompagnamento.</li>\n        <li><strong>Progressioni jazz:</strong> Ascolta la tonica e poi la progressione. Completa gli accordi mancanti, da <code>ii–V–I</code> alla sostituzione di tritono.</li>\n        <li><strong>Dettato di progressioni:</strong> Scrivi progressioni a quattro voci. All’inizio bastano i simboli, poi si aggiungono rivolto, basso e voce superiore.</li>\n      </ul>\n\n      <h3>Gradi o funzioni?</h3>\n      <p>Sopra l’elenco dei livelli (o nelle impostazioni, alla voce «Notazione degli accordi») passi dai numeri romani (<code>I – IV – V</code>) ai simboli funzionali tedeschi (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, in minore <code>t – s – D</code>). Un numero in pedice indica il basso (<code>T₃</code> = terza al basso). I tuoi progressi restano invariati.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Comandi, solo ascolto &amp; esame</h4>\n        <p>In alto nella schermata puoi regolare <strong>Tonalità</strong> e <strong>Tempo (BPM)</strong>. Sotto, <strong>Tonica (I)</strong> / <strong>Tonica (i)</strong> e <strong>Riascolta l’accordo</strong> ancorano il tuo orecchio; il pulsante <strong>Loop</strong> ripete in modo continuo e <strong>Solo ascolto</strong> fa scorrere gli esercizi con rivelazione automatica. Dopo un errore, <strong>La tua scelta</strong> e <strong>Cercato</strong> fanno sentire i due accordi, e <strong>Ascolta il basso</strong> suona solo il basso. Nell’<strong>Esame di categoria</strong> hai un tentativo per domanda.</p>\n      </div>\n    "},"interval":{"tagClass":"tag-peach","tag":"Istruzioni • Intervalli","title":"Come funziona l’allenamento sugli intervalli","lead":"Affina l’orecchio su distanze pure di due note: melodiche ascendenti, melodiche discendenti, armoniche simultanee e su un tappeto d’archi. Gli intervalli melodici all’inizio partono sempre dal Do; con un po’ di pratica la nota di partenza cambia. Sul tappeto cambia a ogni domanda, sempre entro un registro medio chiaro. (Per accordi &amp; rivolti, vai al modulo <strong>Accordi</strong>!)","sections":"\n      <h3>Ascoltare gli intervalli</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-peach\">\n          <h5>Intervalli melodici (ascendenti)</h5>\n          <p>Due altezze si susseguono verso l’acuto: la battuta 1 dà la nota di partenza (<code>Fa3–Mi4</code>) e la battuta 2 ti invita a nominare il salto ascendente.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Intervalli melodici (discendenti)</h5>\n          <p>Due altezze scendono una dopo l’altra: la battuta 1 parte da una nota acuta (<code>Fa♯4–Fa5</code>) e la battuta 2 chiede il salto discendente: un grande classico dell’ear training! Si misura dalla nota superiore. Maggiore e minore indicano qui l’ampiezza degli intervalli, non la tonalità: una terza maggiore sotto il Do c’è il La♭.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Intervalli armonici</h5>\n          <p>Le due note suonano insieme. Ascolta la fusione o i battimenti; una volta risolto, le schede mostrano entrambe le altezze (es. <code>Do4 + Sol4</code> / <code>C4 + G4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Intervalli su tappeto di fondamentale (archi ➔ pianoforte)</h5>\n          <p>Un caldo <strong>tappeto d’archi</strong> sostiene la fondamentale in modo continuo. Dopo una breve pausa, il <strong>pianoforte</strong> suona la nota target al di sopra, con controlli dedicati per <strong>Pedale di tonica</strong> (50% predefinito) e <strong>Intervallo</strong>.</p>\n        </div>\n      </div>\n\n      <h3>Altri esercizi</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Intonazione:</strong> Sopra una nota tenuta ne suona una seconda. È calante, intonata o crescente?</li>\n        <li><strong>Leggere gli intervalli:</strong> Sul pentagramma compaiono due note. Scegli l’intervallo giusto.</li>\n        <li><strong>Cantare gli intervalli:</strong> Senti la nota di partenza e canti l’intervallo indicato. Lauscher ascolta dal microfono.</li>\n        <li><strong>Suonare gli intervalli:</strong> Suona l’intervallo indicato sulla tua tastiera o su quella dello schermo.</li>\n      </ul>\n\n      <h3>Livelli: Maggiore, Minore, Estensione, Cromatico &amp; Modalità libera</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Principiante (Livello 1 in maggiore / Minore 1):</strong> Quattro punti di riferimento della triade: unisono (<code>P1</code>), terza maggiore (<code>M3</code>) o terza minore (<code>m3</code>), quinta giusta (<code>P5</code>) e ottava (<code>P8</code>).</li>\n        <li><strong>Metà inferiore 1–4 (Livello 2 in maggiore / Minore 2):</strong> Il tetracordo inferiore (4 intervalli): unisono (<code>P1</code>), seconda maggiore (<code>M2</code>), terza maggiore o minore (<code>M3</code> / <code>m3</code>) e quarta giusta (<code>P4</code>).</li>\n        <li><strong>Metà superiore 5–8 (Livello 3 in maggiore / Minore 3):</strong> Il tetracordo superiore (4 intervalli): quinta giusta (<code>P5</code>), sesta maggiore o minore (<code>M6</code> / <code>m6</code>), settima maggiore o minore (<code>M7</code> / <code>m7</code>) e ottava (<code>P8</code>).</li>\n        <li><strong>Tutti gli intervalli 1–8 (Livello 4 in maggiore / Minore 4):</strong> Tutti gli 8 intervalli diatonici dall’unisono all’ottava in maggiore o minore naturale.</li>\n        <li><strong>Per estensione:</strong> Gruppi fissi senza unisono, come in molti esami: prima fino alla quinta, poi fino all’ottava, infine con il tritono.</li>\n        <li><strong>Livello 5 – Cromatico:</strong> Tutti i 15 intervalli dall’unisono alla nona maggiore (<code>M9</code>), inclusi tutti gli intervalli minori e il tritono (<code>TT</code>).</li>\n        <li><strong>Tonalità &amp; modi liberi (Allenamento su misura):</strong> Scegli una <strong>Tonica fissa</strong> (da <code>Do</code> a <code>Si</code>) o <strong>Casuale</strong>, una <strong>Scala o modo</strong> (<em>Maggiore/Ionico</em>, <em>Minore naturale/armonica/melodica</em>, <em>Dorico</em>, <em>Frigio</em>, <em>Lidio</em>, <em>Misolidio</em>, <em>Locrio</em>, <em>Cromatica</em>), l’<strong>Ambito</strong> (<em>Principiante</em>, <em>1–4</em>, <em>5–8</em>, <em>1–8</em>) oppure attiva ogni singolo intervallo, sia nella pagina di categoria sia dal vivo dal badge in alto a destra.</li>\n      </ul>\n\n      <h3>Capire la notazione abbreviata degli intervalli</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Lettera = specie (giusta, maggiore, minore), numero = grado (<code>1</code>–<code>9</code>):</strong> Il numero conta i nomi di nota dal punto di partenza (<code>1</code> = unisono, <code>2</code> = seconda, <code>3</code> = terza … fino a <code>9</code> = nona), mentre la lettera precisa il numero esatto di semitoni.</li>\n        <li><strong><code>P</code> = giusto (<em>Perfect</em>):</strong> Si applica a unisono (<code>P1</code>), quarta (<code>P4</code>), quinta (<code>P5</code>) e ottava (<code>P8</code>). Questi intervalli non hanno variante maggiore/minore: solo la forma «giusta».</li>\n        <li><strong><code>M</code> &amp; <code>m</code> (internazionale) oppure <code>G</code> &amp; <code>k</code> (tedesco):</strong> Si usano per 2ª (<code>2</code>), 3ª (<code>3</code>), 6ª (<code>6</code>), 7ª (<code>7</code>) e 9ª (<code>9</code>):<br>\n          – <strong><code>M</code> maiuscola</strong> (<em>Major</em>, in tedesco <strong><code>G</code></strong> = <em>Groß</em>) indica l’intervallo maggiore, più ampio e luminoso (es. <code>M3</code> / <code>G3</code> = terza maggiore, 4 semitoni).<br>\n          – <strong><code>m</code> minuscola</strong> (<em>minor</em>, in tedesco <strong><code>k</code></strong> = <em>klein</em>) è sempre <strong>un semitono più stretto</strong>, più intimo o teso (es. <code>m3</code> / <code>k3</code> = terza minore, 3 semitoni). Fai attenzione a maiuscola e minuscola tra <code>m</code> e <code>M</code>: suonano molto diversi!</li>\n        <li><strong><code>TT</code> = tritono:</strong> Il punto mediano elettrico di 6 semitoni, esattamente tra <code>P4</code> e <code>P5</code>.</li>\n      </ul>\n      <p><em>Cambiare le abbreviazioni:</em> Puoi passare in qualsiasi momento da <strong>Internazionale (P / M / m)</strong> a <strong>Tedesco (P / G / k)</strong> in <strong>Impostazioni → Notazione musicale → Nomi degli intervalli</strong>.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Cantare, confrontare &amp; esame</h4>\n        <p>In alto, il pulsante <strong>Canta</strong> (con <em>pausa per canticchiare</em> opzionale) aiuta la tua voce a sentire la distanza. Sotto, <strong>Nota di partenza</strong> ripete la nota iniziale; dopo un errore, <strong>La tua scelta</strong> e <strong>Cercato</strong> ripetono i due intervalli da quella stessa nota e nella stessa direzione. Usa <strong>Loop</strong> per ripetere senza sosta (oppure attiva <strong>Avanti automatico</strong> nelle Impostazioni), <strong>Solo ascolto</strong> per il ripasso passivo e affronta l’<strong>Esame di categoria</strong> in maggiore, in minore, con entrambi combinati, in cromatico, per estensione o nella tua tonalità libera.</p>\n      </div>\n    "},"chords":{"tagClass":"tag-sage","tag":"Istruzioni • Accordi","title":"Come funziona l’allenamento sugli accordi","lead":"Sviluppa un riconoscimento immediato dei colori degli accordi — sgranati nota per nota (arpeggi ascendenti o discendenti) o suonati in blocco — e individua quale nota dell’accordo si trova al basso nei rivolti.","sections":"\n      <h3>Gli esercizi</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Arpeggio d’accordo (ascendente ↗)</h5>\n          <p>Le note dell’accordo suonano dal grave all’acuto per seguire con chiarezza ogni terza, quinta e settima; una volta indovinato, l’app riunisce le note in un accordo completo simultaneo.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Arpeggio d’accordo (discendente ↘)</h5>\n          <p>L’accordo si apre dalla nota più acuta verso il basso. Ideale per non dipendere dal solito senso d’ascolto; dopo la risposta, l’accordo simultaneo rivela l’armonia completa.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Accordi (simultanei)</h5>\n          <p>Da tre a cinque note suonano insieme. Ascolta la limpidezza o la tensione globale; una scheda risolta si apre in arpeggio ascendente mostrando tutte le sue note (es. <code>Do4 · Mi4 · Sol4 · Si4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Rivolti degli accordi</h5>\n          <p>Identifica quale nota occupa la voce del basso in fondo: <code>Basso: 1</code> (stato fondamentale), <code>Basso: 3</code> (1° rivolto), <code>Basso: 5</code> (2° rivolto) o <code>Basso: 7</code> (3° rivolto). Il basso resta centrato in un registro medio stabile così giudichi il colore della sovrapposizione e non l’altezza assoluta.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Tipo di accordo + rivolto</h5>\n          <p>Riconosci entrambi insieme: tocca il tipo di accordo e il rivolto nell’ordine che preferisci – la risposta viene valutata appena li hai scelti entrambi. Le coppie impossibili, come una triade in 3° rivolto, sono bloccate; dopo un errore la parte giusta resta selezionata.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Voicing jazz</h5>\n          <p>Ascolta terza, settima e tensioni in disposizioni diverse e riconosci il tipo di accordo.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Suonare gli accordi</h5>\n          <p>Suona l’accordo indicato sulla tua tastiera o su quella dello schermo, più avanti anche con rivolti e accordi di settima.</p>\n        </div>\n      </div>\n\n      <h3>Difficoltà – tipi di accordo</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Livello iniziale – Maggiore o minore:</strong> Solo questi due colori, luminoso o morbido. Ideale prima che si aggiungano diminuito e aumentato.</li>\n        <li><strong>Livello 1 – Triadi di base:</strong> Le quattro triadi essenziali: maggiore (<code>maj</code>), minore (<code>m</code>), diminuita (<code>dim</code>) e aumentata (<code>aug</code>).</li>\n        <li><strong>Livello 2 – Settime &amp; sus:</strong> Aggiunge quarta sospesa (<code>sus4</code>), settima di dominante (<code>7</code>), settima maggiore (<code>maj7</code>) e minore settima (<code>m7</code>).</li>\n        <li><strong>Livello 3 – Settime estese:</strong> Aggiunge <code>sus2</code>, semidiminuito (<code>m7♭5</code>), settima diminuita (<code>°7</code>) e minore-maggiore settima (<code>m(maj7)</code>).</li>\n        <li><strong>Livello 4 – Jazz &amp; tensioni:</strong> Tutti e 15 i colori d’accordo, comprese estensioni jazz come <code>maj9</code>, <code>7♭9</code> e <code>7♯9</code>.</li>\n        <li><strong>Livello 5 – Stile esame a quattro voci:</strong> maggiore, minore, aumentato, <code>7</code>, <code>maj7</code>, <code>m7</code>, <code>°7</code> e maggiore e minore con sesta aggiunta (<code>6</code>, <code>m6</code>) – stato fondamentale, a quattro voci in posizione stretta tra sol2 e do5.</li>\n      </ul>\n\n      <h3>Difficoltà – rivolti</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Livello 1 – Triade maggiore (3):</strong> Stato fondamentale (<code>Basso: 1</code>), 1° rivolto (<code>Basso: 3</code>) e 2° rivolto (<code>Basso: 5</code>).</li>\n        <li><strong>Livello 2 – Maggiore &amp; minore (3):</strong> Le tre posizioni della triade mescolate tra accordi maggiori luminosi e minori profondi.</li>\n        <li><strong>Livello 3 – Accordi di settima (4):</strong> Accordi di quattro note (<code>7</code>, <code>maj7</code>, <code>m7</code>) che introducono il 3° rivolto con la settima al basso (<code>Basso: 7</code>).</li>\n        <li><strong>Livello 4 – Maggiore, minore &amp; diminuito (3):</strong> ora anche la triade diminuita. L’aumentato è escluso di proposito: i suoi rivolti suonano come altre triadi aumentate allo stato fondamentale.</li>\n        <li><strong>Livello 5 – A quattro voci, posizione stretta:</strong> basso più tre voci superiori entro un’ottava; la nota del basso è raddoppiata.</li>\n        <li><strong>Livello 6 – A quattro voci, posizione lata:</strong> le voci superiori si estendono oltre un’ottava – come nella scrittura corale.</li>\n      </ul>\n\n      <h3>Difficoltà – tipo di accordo + rivolto</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Livello 1 – Triadi:</strong> maggiore, minore e diminuito allo stato fondamentale, in 1° o 2° rivolto.</li>\n        <li><strong>Livello 2 – Triadi a quattro voci:</strong> gli stessi accordi in posizione stretta e lata.</li>\n        <li><strong>Livello 3 – Accordi di settima:</strong> <code>7</code>, <code>maj7</code>, <code>m7</code> e <code>ø7</code>, 3° rivolto compreso.</li>\n        <li><strong>Livello 4 – Triadi &amp; accordi di 7ª:</strong> tutti e sette i tipi di accordo mescolati, in posizione stretta e lata.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Consigli per l’allenamento</h4>\n        <p><strong>Fondamentale</strong> ripete la fondamentale dell’accordo in qualsiasi momento; dopo un errore, <strong>La tua scelta</strong> e <strong>Cercato</strong> ripetono i due accordi sulla stessa fondamentale, e nei rivolti <strong>Ascolta il basso</strong> isola la nota più grave. Attiva anche <strong>Loop</strong>, <strong>Solo ascolto</strong> e l’<strong>Esame</strong>.</p>\n      </div>\n    "},"melody":{"tagClass":"tag-lilac","tag":"Istruzioni • Melodie","title":"Come funziona l’allenamento melodico","lead":"Unisci l’orecchio del solfeggio al senso del ritmo direttamente sul pentagramma: dopo una breve cadenza e una battuta di conteggio senti una frase e la risolvi nota per nota. Altri esercizi servono a confrontare, seguire una voce e cantare.","sections":"\n      <h3>Risolvere melodie a orecchio</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Cadenza, conteggio iniziale &amp; vero pentagramma:</strong> Una progressione di ancoraggio (<code>I – vi – IV – V</code> in maggiore, <code>i – VI – iv – V</code> in minore) fissa la tonalità, seguita da una battuta di conteggio iniziale e da una breve frase visualizzata direttamente sul pentagramma.</li>\n        <li><strong>2. Stili a scelta:</strong> Nella pagina di selezione scegli <strong>Melodia ritmica</strong> (le durate sono già visibili sul pentagramma per concentrarti sulle altezze), <strong>Dettato combinato</strong> (trova l’altezza sulla tastiera <em>e</em> la figura ritmica <code>1/8</code>, <code>1/4</code>, <code>1/4.</code>, <code>1/2</code> sotto, in qualsiasi ordine) oppure <strong>Regolare (basi)</strong> (minime regolari per iniziare).</li>\n        <li><strong>3. Risoluzione passo dopo passo sul pentagramma:</strong> Non appena una nota è confermata, il suo nome (<code>Do–Ti</code> o numero di grado <code>1–7</code>) compare sotto il pentagramma e il cursore passa al punto interrogativo successivo.</li>\n        <li><strong>4. Riascoltare &amp; toccare direttamente le note:</strong> Tocca <strong>▶ Ascolta</strong> per risentire tutta la frase senza perdere i tuoi progressi. <strong>Ripeti</strong> (oppure toccare direttamente una nota già risolta o attiva sul pentagramma) isola quella singola nota con un breve riferimento ritmico.</li>\n      </ul>\n\n      <h3>Livelli, tonalità &amp; comandi</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Livello 1 – Do–Fa:</strong> Frasi brevi del tetracordo inferiore (<code>Do, Re, Mi, Fa</code>).</li>\n        <li><strong>Livello 2 – Sol–Do:</strong> Frasi brevi sulla metà superiore (<code>Sol, La, Ti, Do</code>).</li>\n        <li><strong>Livello 3 – Tonalità completa:</strong> Tutti e sette i gradi (da <code>Do</code> a <code>Do</code>).</li>\n        <li><strong>Livello 4 – Minore armonica:</strong> La scala minore con il 7° grado alzato, che diventa sensibile (<code>Ti</code>).</li>\n        <li><strong>Livelli 5 &amp; 6 – Frasi lunghe:</strong> Più note e salti di triade, prima in maggiore, poi in minore armonica.</li>\n        <li><strong>Tonalità ed estensione:</strong> Sopra l’elenco dei livelli scegli <strong>Do maggiore / Do minore</strong> o <strong>Tonalità casuali</strong>, e <strong>1 ottava</strong> o <strong>Più ottave</strong>. I progressi contano separatamente per ogni combinazione. «Già esercitato» indica in ogni livello le altre combinazioni che conosci già.</li>\n        <li><strong>Aiuti:</strong> In alto regoli <strong>Tonalità</strong>, <strong>Battito: sì/no</strong> e <strong>Tempo (BPM)</strong>; sotto trovi <strong>Tonica (Do)</strong>, <strong>Avanti automatico</strong> (a sinistra), <strong>Solo ascolto</strong> e l’<strong>Esame di categoria</strong>.</li>\n      </ul>\n\n      <h3>Confronto e caratteristiche musicali</h3>\n      <p><strong>Trova la differenza:</strong> Confronta A e B. Al livello 3 ogni battuta ha due pulsazioni. Al livello 5 ascolti una sola versione. Conta da sinistra per trovare la nota errata sullo spartito.</p>\n      <p><strong>Caratteristiche musicali:</strong> Il volume aumenta o diminuisce? Ascolta i silenzi per riconoscere l’articolazione e la distanza tra gli attacchi per il tempo. La terza sopra la nota finale aiuta a distinguere maggiore e minore.</p>\n\n      <h3>Più voci, jazz e canto</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Riconosci le voci:</strong> Più voci suonano insieme. Scegli la notazione della voce richiesta.</li>\n        <li><strong>Due domande d’ascolto:</strong> Ascolta una frase e rispondi a entrambe le domande prima di verificare.</li>\n        <li><strong>Frasi jazz:</strong> Brevi motivi jazz: riconoscerli, completarli e infine scriverli in un dettato swing.</li>\n        <li><strong>Ripetere una voce cantando:</strong> Ascolta più voci, poi canta senza accompagnamento quella richiesta. Conta solo la successione delle note.</li>\n        <li><strong>Cantare le melodie:</strong> Lauscher suona una breve melodia e tu la ripeti cantando. Il microfono ti dà un riscontro per ogni nota.</li>\n      </ul>\n    "},"solfege":{"tagClass":"tag-sage","tag":"Istruzioni • Solfeggio","title":"Come funziona il solfeggio relativo (Do mobile)","lead":"Il solfeggio relativo (Do mobile) costruisce l’orecchio relativo in maggiore e in minore: impari a riconoscere ogni grado (Do–Ti, Do–Re–Me–Fa–Sol–Le–Te o numeri) dalla sua tensione caratteristica dentro la tonalità.","sections":"\n      <h3>Come funziona ogni domanda</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Cadenza di contesto:</strong> Una breve progressione sintonizza l’orecchio sul centro tonale: <code>I – vi – IV – V</code> in maggiore o <code>i – VI – iv – V</code> in minore.</li>\n        <li><strong>2. Nota target:</strong> Dopo un istante, ascolti un singolo grado isolato dall’ambito attivo.</li>\n        <li><strong>3. Rispondere sulla tastiera:</strong> Solo i tasti attivi mostrano il proprio riferimento (maggiore: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, minore: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em> oppure <em>numeri</em> in opzione), circondati da un tasto di margine; il resto rimane attenuato.</li>\n        <li><strong>4. Errori silenziosi &amp; risoluzione naturale:</strong> Un tasto sbagliato lampeggia senza suono per preservare la tua memoria tonale. Il tasto corretto si illumina e suona la sua risoluzione verso la tonica (<code>Do–Fa</code> verso il basso, <code>Sol–Ti/Te</code> verso l’alto).</li>\n      </ul>\n\n      <h3>Cantare i gradi</h3>\n      <p>Qui canti tu: dopo la cadenza compare un grado e lo canti. Lauscher ascolta dal microfono.</p>\n\n      <h3>Maggiore, Minore &amp; Tonalità libera (progressione)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Livelli 1 &amp; 2 – Metà di scala (4 note):</strong> Ingresso graduale con soli 4 tasti attivi: prima la metà inferiore <code>Do–Fa</code> e poi la superiore <code>Sol–Do</code> in <code>Do maggiore</code> o <code>Do minore</code> fisso.</li>\n        <li><strong>Livelli 3 &amp; 4 – Scala completa (1 ottava):</strong> Tutti e 7 i gradi in <code>Do maggiore</code> / <code>Do minore</code> (livello 3) o in una tonalità casuale fissa per tutta la sessione (livello 4).</li>\n        <li><strong>Livelli 5 &amp; 6 – Più ottave:</strong> I gradi saltano in ottave gravi o acute in <code>Do maggiore</code> / <code>Do minore</code> fisso (livello 5) o in una tonalità casuale fissa (livello 6).</li>\n        <li><strong>Livelli 7 &amp; 8 – Modulazioni:</strong> Ogni risposta corretta cambia tonalità: prima in 1 ottava (livello 7) e poi su più ottave (livello 8).</li>\n        <li><strong>Maggiore e Minore completi:</strong> Tutti i livelli esistono in modo simmetrico per maggiore e minore naturale.</li>\n        <li><strong>Tonalità libera (Maggiore e Minore):</strong> Scegli modo (maggiore/minore), una qualsiasi delle 12 tonalità (o casuale), ambito (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>Scala completa</code>) e ottava prima di iniziare o in qualsiasi momento dal badge in alto a destra dell’esercizio.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Aiuti, cantare, etichette &amp; esame</h4>\n        <p>In alto, <strong>Canta</strong> (con <em>pausa per canticchiare</em> opzionale) ti invita a cantare fino al Do / 1, accanto alla regolazione del <strong>Tempo (BPM)</strong>. Sopra la tastiera trovi il <strong>badge della tonalità</strong> (suona l’accordo di tonica maggiore o minore), <strong>Tonica (Do)</strong> e <strong>Ripeti</strong>. Sotto, il pulsante <strong>Loop</strong> ripete la nota ogni 3 secondi e <strong>Solo ascolto</strong> risolve automaticamente. Alterna tra <strong>Sillabe</strong> e <strong>Numeri</strong> (<code>1–7</code> / <code>♭3, ♭6, ♭7</code>) o <strong>Avanti automatico</strong> nelle <strong>Impostazioni</strong>, e affronta l’<strong>Esame di categoria</strong> (Maggiore, Minore, Metà, Maggiore e Minore alternati o Tonalità libera).</p>\n      </div>\n    "},"rhythm":{"tagClass":"tag-sage","tag":"Istruzioni • Ritmo","title":"Come funziona l’allenamento ritmico","lead":"Allena pulsazione e metro, dettato ritmico, ritmi a orecchio &amp; a prima vista e il timing del groove, su un rigo a una linea e con il tempo (BPM) che preferisci.","sections":"\n      <h3>Gli esercizi in breve</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Riconoscere tempo &amp; metro:</strong> Ascolta due battute di percussione (battito <code>1</code> accentato) e distingui <code>4/4</code> &amp; <code>3/4</code> (livello 1), <code>2/4</code> &amp; <code>6/8</code> (livello 2) e i tempi irregolari <code>5/4</code> &amp; <code>7/8</code> (livello 3). <strong>Pulsazione di semiminima</strong> offre in qualsiasi momento il riferimento neutro.</li>\n        <li><strong>Dettato ritmico:</strong> Dopo una battuta di conteggio iniziale senti un ritmo alle claves. Fino al livello 4 risolvi uno schema battito per battito: da semiminime, crome e pause, attraverso controtempi e terzine, fino a semicrome e sincopi. Dal livello 5 senti più battute e scegli la notazione giusta per ciascuna. Ti aiutano <strong>Metronomo (1–4)</strong>, <strong>Ripeti battito</strong> o <strong>Ripeti battuta</strong> e <strong>Avanti automatico</strong>.</li>\n        <li><strong>Pulsazione ed eco:</strong> Batti a tempo finché tutte le caselle sono piene. Più avanti riconosci anche il metro o ripeti due battute.</li>\n        <li><strong>Riproduci il ritmo:</strong> Lauscher suona il conteggio iniziale e il modello, poi tu ripeti il ritmo sul <strong>Tap-Pad</strong> (o con <code>Spazio</code>). Il <strong>clic</strong> e <strong>Ascolta il ritmo</strong> ti aiutano; al livello 4 (<em>Alla cieca</em>) il clic tace durante il tuo turno.</li>\n        <li><strong>Batti il ritmo a prima vista:</strong> Qui non c’è alcun esempio sonoro. Leggi il ritmo direttamente sul rigo e battilo col metronomo dopo una battuta di conteggio iniziale (livello 4: <em>senza metronomo</em>).</li>\n        <li><strong>Linea temporale:</strong> Dopo aver battuto vedi se ogni colpo era <code>esatto</code>, <code>vicino</code>, <code>mancato</code> o <code>di troppo</code>.</li>\n        <li><strong>Groove, accenti &amp; microtiming:</strong> Livello 1: <em>stili di groove</em> (marcia, backbeat, sincope, swing, 3 contro 2); livello 2: <em>accento di campanaccio</em> in levare (<code>1</code>–<code>4+</code>); livello 3: <em>microtiming (±55 ms)</em> e livello 4: <em>microtiming pro (±28 ms)</em> (in anticipo, in the pocket o laid-back).</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Consigli &amp; esame di categoria</h4>\n        <p>Inizia <strong>Riproduci il ritmo</strong> con il <strong>click attivo</strong> intorno a 80–95 BPM e attiva <strong>Avanti automatico</strong> in basso a sinistra se preferisci. Quando la tua pulsazione è salda, accetta la sfida della <strong>modalità alla cieca</strong>, della <strong>lettura ritmica senza metronomo</strong>, di <strong>Solo ascolto</strong> o dell’<strong>Esame</strong>.</p>\n      </div>\n    "},"production":{"tagClass":"tag-lilac","tag":"Istruzioni • Produzione & mix","title":"Come funziona l’allenamento di produzione & mix","lead":"Allena il tuo orecchio da studio dalle basi fino al mix della band: sinusoidi pure ed EQ su rumore rosa, oltre a immagine stereo, boost/cut di EQ, bilanciamento del volume, profondità di riverbero e compressione su veri groove multitraccia.","sections":"\n      <h3>Gli esercizi</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Riconoscere le frequenze (tono puro / sinusoide):</strong> Ascolta un tono puro calibrato dai sub-bassi (<code>63 Hz</code>) agli alti d’aria (<code>12 kHz</code>) su <strong>5 bande</strong>, <strong>8 bande d’ottava</strong> o <strong>12 bande</strong>. Tocca <strong>«Rif.: 1 kHz»</strong> per ricalibrare l’orecchio in qualsiasi momento.</li>\n        <li><strong>Boost EQ nel rumore rosa:</strong> Nella <strong>pratica libera</strong>, il rumore rosa parte subito in modo continuo con il boost EQ selezionato (livello 1: EQ largo <code>+10 dB / Q 1,6</code>, livello 2: EQ d’ottava <code>+8,5 dB / Q 2,6</code>, livello 3: chirurgico <code>+7 dB / Q 4,2</code>). Con la scheda superiore <strong>Neutro</strong> o il pulsante <strong>«Ascolta neutro»</strong> passi in qualsiasi momento al rumore neutro. Nella modalità <strong>Solo ascolto</strong> l’app suona prima brevemente <em>rumore neutro</em>, poi più a lungo il <em>boost EQ</em> e mostra automaticamente la banda dopo una breve pausa di riflessione.</li>\n        <li><strong>Immagine stereo e Panorama:</strong> Ascolta brevi arrangiamenti multitraccia (es. <em>Soul-Funk, Pop acustico, Jazz-Bossa, Chamber Pop</em>) e localizza lo strumento cercato da sinistra a destra: il <strong>livello 1</strong> propone <strong>5 zone</strong> (<code>L 100 %</code> a <code>R 100 %</code>), il <strong>livello 2</strong> affina a <strong>7 sfumature</strong>, il <strong>livello 3</strong> usa un <strong>cursore continuo</strong> (tolleranza <code>±15 %</code>) e il <strong>livello 4</strong> ti fa posizionare <strong>3 strumenti insieme</strong> sul palco. Il <strong>Loop</strong> si attiva in automatico; con <strong>«Test S / D»</strong> verifichi i lati delle cuffie, e dopo la risposta il <strong>palco semicircolare</strong> e <strong>«Mix completo» / «Solo»</strong> mostrano l’intero mix.</li>\n        <li><strong>EQ nel mix della band (Boost &amp; Cut):</strong> Ascolta interventi parametrici di EQ direttamente sul bus della band o su una singola traccia — da <strong>5 bande principali (+Boost)</strong> fino a <strong>Boost &amp; Cut</strong>, <strong>7 bande</strong> e <strong>Traccia singola nel mix</strong> (con selettore A/B dal vivo rispetto a <strong>Neutro</strong> e confronto Solo dopo la risposta).</li>\n        <li><strong>Bilanciamento del volume:</strong> Valuta gli scarti di livello di uno strumento in <strong>5 o 7 zone in dB</strong>, oppure nei <strong>livelli 3 e 4</strong> regola uno o due strumenti con i <strong>fader dal vivo</strong> esattamente sul bilanciamento di riferimento (tolleranza <code>±1,5 dB</code>).</li>\n        <li><strong>Profondità di riverbero e spazio:</strong> Riconosci la terza dimensione del mix — quanto è vicino o profondo uno strumento nello spazio (<strong>3 o 4 piani di profondità</strong>), distingui le <strong>dimensioni della stanza</strong> (<em>Asciutto · Stanza piccola · Plate · Sala grande</em>) e al <strong>livello 4</strong> disponi <strong>3 strumenti</strong> dal davanti al fondo nello spazio.</li>\n        <li><strong>Compressione e dinamica:</strong> Allena l’ascolto della dinamica senza trucchi di volume (con compensazione automatica del volume): individua nel <strong>confronto A/B</strong> il mix compresso, distingui l’<strong>intensità di compressione</strong>, il <strong>tempo di attacco</strong> (<em>Veloce / morbido</em> vs. <em>Lento / incisivo</em>) e il <strong>carattere dinamico</strong> (<em>Punchy · Morbido · Effetto pump</em>) — con curva caratteristica e misuratore di gain reduction dal vivo dopo la soluzione.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Cuffie, protezione uditiva &amp; esame</h4>\n        <p>Per <strong>Immagine stereo e Panorama</strong> sono consigliate <strong>cuffie</strong> chiuse o aperte (o monitor da studio ben allineati); gli esercizi sui mix della band sono inoltre calibrati per restare chiaramente udibili anche in mobilità su dispositivi mobili. Un limiter di protezione a -14 dBFS, la compensazione di loudness attorno a 2–4 kHz e dissolvenze morbide prevengono picchi affaticanti. Dopo gli errori aiutano <strong>Perché? (con soluzione)</strong>, il confronto diretto con <strong>Neutro</strong> e nell’immagine stereo un leggero <strong>aumento di focus</strong> dello strumento cercato. Quando ti senti pronto, mettiti alla prova nell’<strong>Esame di categoria</strong> — fino agli esami di mix da studio <strong>Livello 5 (EQ e bilanciamento)</strong> e <strong>Livello 6 (Spazio e dinamica)</strong>.</p>\n      </div>\n    "},"modes":{"tagClass":"tag-peach","tag":"Istruzioni • Scale & modi","title":"Come funziona l’allenamento su scale & modi","lead":"Dimentica la memorizzazione astratta: ascolta ogni modo in tutto il suo colore musicale — sulla stessa fondamentale o trasposto in altre tonalità — con un tappeto d’archi sulla fondamentale attivabile a piacere.","sections":"\n      <h3>Gli esercizi in breve</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Riconoscere un modo / una scala:</strong> Prima suona una <strong>quinta di ancoraggio</strong> neutra (senza terza), seguita dalla scala ascendente di 8 note: 4 modi di base al livello 1 (<code>ionico, eolio, dorico, misolidio</code>), tutti e 7 su <code>Do</code> al livello 2 e tutti e 7 trasposti al livello 3.</li>\n        <li><strong>Nota caratteristica &amp; colore:</strong> Dopo la quinta di ancoraggio, un breve giro isola il grado distintivo (<code>♯4</code> lidio, <code>♭7</code> misolidio, <code>♮6</code> dorico, <code>♭2</code> frigio oppure la sensibile <code>♮7</code> della <strong>minore armonica</strong>), suddiviso in modi maggiori (livello 1), minori (livello 2) e tutti + minore armonica su fondamentali variate (livello 3).</li>\n        <li><strong>Cadenze modali &amp; loop di accordi:</strong> Concatenazioni caratteristiche di due o tre accordi (<code>i – IV</code> dorico, <code>I – ♭VII</code> misolidio, <code>I – II</code> lidio, <code>i – ♭II</code> frigio): 4 loop standard in <code>Do</code> (livello 1) e poi tutti e 6 i loop modali trasposti (livello 2). Qui un loop di accordi è una breve successione di accordi che rende subito udibile il colore del modo.</li>\n        <li><strong>Suonare scale e modi:</strong> Suona la scala indicata passo dopo passo verso l’alto, sulla tua tastiera o su quella dello schermo. Dopo maggiore e minore arrivano i modi, poi le minori armonica e melodica e le pentatoniche.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Tappeto di fondamentale, quinta di ancoraggio &amp; confronto</h4>\n        <p>Ragiona in parallelo e non in relativo: confronta ogni modo sulla <strong>stessa fondamentale</strong>. Il pulsante <strong>«Tappeto di fondamentale: sì/no»</strong> aggiunge un tappeto d’archi continuo sotto il modo; tocca <strong>«Quinta di ancoraggio»</strong> (o la scheda a sinistra) in qualsiasi momento e confronta i due colori dopo un errore con <strong>La tua scelta</strong> e <strong>Cercato</strong>. <strong>Loop</strong>, <strong>Solo ascolto</strong> e l’<strong>Esame</strong> sono inclusi.</p>\n      </div>\n    "},"warmup":{"tagClass":"tag-sage","tag":"Istruzioni • Riscaldamento vocale","title":"Come funziona il riscaldamento vocale guidato","lead":"Pensato per prove di coro, lezioni di canto e routine quotidiane: scegli tra 5 registri vocali (SATB) e avvia uno dei 5 programmi guidati, con sfera di respirazione, tastiera interattiva e trasposizione istantanea.","sections":"\n      <h3>5 programmi a scelta &amp; 4 fasi</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>5 programmi mirati:</strong> In base al tempo che hai, avvia il <strong>Riscaldamento completo (5 min)</strong> (4 fasi, 11 esercizi con scale maggiori e minori), il <strong>Riscaldamento rapido (~3 min)</strong>, <strong>Scale (Maggiore e Minore)</strong>, <strong>Arpeggi &amp; passaggio di registro</strong> oppure <strong>Respirazione corale &amp; intonazione</strong>.</li>\n        <li><strong>Fase 1 – Respiro &amp; corpo:</strong> Una sfera di respirazione su <code>ffff / ssss</code> e morbidi impulsi (<code>P – T – K</code>) risvegliano il sostegno addominale senza tensioni alla laringe.</li>\n        <li><strong>Fase 2 – Risonanza &amp; impostazione:</strong> Bocca chiusa / vibrazione labiale (<code>Mmm / Brrr</code>) e sospiri discendenti di quinta (<code>5–4–3–2–1</code>) collegano dolcemente i registri.</li>\n        <li><strong>Fasi 3 &amp; 4 – Scale, arpeggi &amp; coro:</strong> Scale complete d’ottava in <strong>maggiore e minore naturale, armonica e melodica</strong> insieme ad arpeggi che modulano per semitoni adattati a <strong>coro medio, soprano, contralto, tenore o basso</strong>, seguiti dallo scorrimento vocalico (<code>U → O → A → E → I</code>) e da un accordo SATB sovrapposto.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Comandi dal vivo &amp; tastiera</h4>\n        <p>In alto cambi in qualsiasi momento <strong>Registro vocale (SATB)</strong>, <strong>Suono di accompagnamento</strong> (pianoforte, pianoforte + voce o voce) e <strong>Tempo</strong>, oppure navighi tra i passaggi con le <strong>pillole di fase</strong>. Sotto regoli con <strong>«−1 / +1 semitono»</strong> e <strong>«Ripeti»</strong>, oppure suoni direttamente note di riferimento sulla <strong>tastiera interattiva</strong>.</p>\n      </div>\n    "},"notation":{"tagClass":"tag-sage","tag":"Istruzioni • Notazione & lettura delle note","title":"Come funziona l’allenamento di lettura delle note","lead":"Leggi note, intervalli e accordi in varie chiavi, scrivili tu e annota ciò che senti.","sections":"\n      <h3>Leggere le note</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Note singole:</strong> In chiave di <strong>violino</strong>, <strong>basso</strong>, <strong>contralto</strong>, <strong>tenore</strong>, in <strong>mix di chiavi</strong> (alterna ogni 3 note con avviso) o sul <strong>doppio pentagramma</strong> (Sol + Fa uniti da una graffa), la fascia colorata a sinistra indica la nota da suonare sulla tastiera per far avanzare la fila.</li>\n        <li><strong>Leggere gli accordi:</strong> Sul pentagramma compaiono triadi e accordi di settima sovrapposti. Scegli la <strong>scheda simbolo</strong> corretta (es. <code>E, Em, E7, Esus4</code>): livello 1 (triadi in Sol), livello 2 (triadi in Fa), livello 3 (rivolti in entrambe le chiavi) e livello 4 (tutti i tipi &amp; settime).</li>\n        <li><strong>Leggere gli intervalli:</strong> Le note sono affiancate negli intervalli melodici e sovrapposte in quelli armonici. Contale entrambe. Dal livello 3 indica anche la qualità. La tonalità casuale cambia ogni otto coppie.</li>\n        <li><strong>Lettura con armature:</strong> Leggi frasi intere con l’armatura all’inizio del rigo.</li>\n        <li><strong>Canto a prima vista:</strong> Senti la prima nota e canti al tuo ritmo. Il microfono controlla le altezze.</li>\n        <li><strong>Errori &amp; Salta:</strong> Un tasto o una scheda sbagliati vengono segnati come errore e mettono in pausa la fila per verificare con calma posizione, chiave o rivolto. Tocca <strong>Salta</strong> per vedere la risposta e proseguire.</li>\n      </ul>\n\n      <h3>Scrivere le note</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Scrivere intervalli:</strong> Tocca il pentagramma per inserire la seconda nota, scegli la sua alterazione e verifica.</li>\n        <li><strong>Scrivere accordi:</strong> Aggiungi le note mancanti sopra il basso in posizione stretta. Per cambiare una nota, selezionala in basso.</li>\n        <li><strong>Scrivere scale:</strong> Le otto note ci sono già. Aggiungi i diesis e i bemolli che mancano e ascolta la tua scala prima di verificarla.</li>\n      </ul>\n\n      <h3>Dettati</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Melodia con lacune:</strong> Ascolta tutta la melodia, scegli una lacuna e inserisci l’altezza sul pentagramma. Il ritmo è già dato.</li>\n        <li><strong>Notazione ritmica:</strong> Scrivi liberamente ogni battuta sulla linea ritmica, con figure, pause, punti, legature e terzine.</li>\n        <li><strong>Dettato melodico (libero):</strong> Scegli la figura e inserisci l’altezza sul pentagramma. Qui scrivi tu sia il ritmo sia le note.</li>\n        <li><strong>Dettato a due voci:</strong> Due voci suonano insieme. All’inizio ne scrivi una, poi entrambe.</li>\n      </ul>\n\n      <h3>Teoria musicale e tablatura</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Riconosci la tonalità:</strong> Riconosci la tonalità dall’armatura. La stessa armatura può indicare maggiore o minore.</li>\n        <li><strong>Riconosci la scala:</strong> I semitoni rivelano il tipo.</li>\n        <li><strong>Leggi il metro:</strong> Ogni parentesi indica un battito. Il 2/2 (alla breve) ha due battiti di minima, il 4/4 quattro di semiminima.</li>\n        <li><strong>Simboli e indicazioni:</strong> Dinamica, tempo, articolazione, abbellimenti e segni di percorso come <strong>Segno</strong> e <strong>Coda</strong>. Per consultarli, apri <strong>Segni e indicazioni</strong> nella sezione Sapere, con esempi sonori.</li>\n        <li><strong>Tablatura:</strong> Leggi numeri e accordi per chitarra e basso, posiziona le dita e scrivi frasi a orecchio. La tablatura ha istruzioni proprie.</li>\n      </ul>\n\n      <h3>Livelli &amp; armature di chiave</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Note singole:</strong> Livello 1 (5 righe &amp; 4 spazi), livello 2 (<code>±2 tagli addizionali</code>), livello 3 (<code>±3 tagli addizionali</code>) e livello 4 con diesis/bemolli (<code>♯</code>/<code>♭</code>) o <strong>bequadri (<code>♮</code>)</strong> quando è attiva un’armatura di chiave, in notazione internazionale o tedesca.</li>\n        <li><strong>Armature (1–6 ♯/♭):</strong> Seleziona una tonalità precisa o un gruppo a rotazione (facile, intermedio, tutte) nella pagina di notazione oppure tramite <strong>Tonalità</strong> durante l’esercizio.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Comandi audio, solo ascolto &amp; esame</h4>\n        <p>Sopra le risposte, <strong>Suono della nota: sì/no</strong> silenzia del tutto l’audio per leggere a prima vista in silenzio. Sotto, <strong>▶ Ascolta la nota</strong> / <strong>▶ Ascolta l’accordo</strong> offre un riferimento opzionale nella pratica libera, mentre nell’<strong>Esame di categoria</strong> il pulsante diventa <strong>▶ Riferimento</strong> (<code>Sol4</code> / <code>Fa3</code> / <code>Do4</code>) per non svelare la soluzione. A destra, <strong>Solo ascolto</strong> avanza con lettura automatica secondo il <strong>Tempo</strong> scelto (da <em>molto lento</em> a <em>molto veloce</em>).</p>\n      </div>\n    "},"tablature":{"tagClass":"tag-sage","tag":"Istruzioni • Tablatura","title":"Come funziona «Leggere le tablature»","lead":"Una tablatura ti mostra dove mettere le dita. Qui impari a dire il nome della corda e della nota.","sections":"\n      <h3>Come si svolge un turno</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Guarda il primo numero:</strong> La domanda riguarda sempre il primo numero, quello più marcato. I numeri chiari vengono dopo.</li>\n        <li><strong>2. Rispondi:</strong> Al livello 1 tocchi la corda, dal livello 2 la nota sulla tastiera. L’ottava non conta.</li>\n        <li><strong>3. Ascolta:</strong> Dopo la risposta giusta senti la nota e la fila avanza. Con <strong>Ascolta la nota</strong> la senti già prima.</li>\n        <li><strong>4. Errori:</strong> Il palco ti mostra come contare fino alla soluzione. Lo stesso punto ritorna più avanti.</li>\n      </ul>\n\n      <h3>I quattro livelli</h3>\n      <ul class=\"article-steps-list\">\n        <li data-tab-instrument=\"guitar\"><strong>Livello 1, linee e corde:</strong> In alto c’è la corda e acuta, in basso la corda E grave. La corda 1 è la più acuta.</li>\n        <li data-tab-instrument=\"bass\"><strong>Livello 1, linee e corde:</strong> In alto c’è la corda G acuta, in basso la corda E grave. La corda 1 è la più acuta.</li>\n        <li><strong>Livello 2, note fino al tasto 3:</strong> Conta a salire dalla corda a vuoto: ogni tasto è un semitono.</li>\n        <li><strong>Livello 3, prima posizione con ♯ e ♭:</strong> Ora si aggiungono tutte le note fino al tasto 4.</li>\n        <li data-tab-instrument=\"guitar\"><strong>Livello 4, tasti da 5 a 12:</strong> Il tasto 5 suona come la corda a vuoto successiva, più acuta. Sulla corda G è già il tasto 4. Al tasto 12 ritorna il nome della corda.</li>\n        <li data-tab-instrument=\"bass\"><strong>Livello 4, tasti da 5 a 12:</strong> Il tasto 5 suona come la corda a vuoto successiva, più acuta. Al tasto 12 ritorna il nome della corda.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Esercitarsi senza suono</h4>\n        <p>Con <strong>Suono nota: Sì/No</strong>, sopra le risposte, disattivi la nota dopo la risposta. <strong>Solo ascolto</strong> suona i numeri uno dopo l’altro e ti dice la soluzione.</p>\n      </div>\n    "},"tablature-ear":{"tagClass":"tag-sage","tag":"Istruzioni • Tablatura","title":"Come funziona «Tablatura a orecchio»","lead":"Senti una breve frase e controlli quale tablatura le corrisponde. Così ti accorgi anche nelle tablature in internet se un numero è sbagliato.","sections":"\n      <h3>Come si svolge un turno</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Ascolta:</strong> Tocca <strong>Riproduci</strong>. Tutte e tre le tablature iniziano nello stesso punto. <strong>Nota iniziale</strong> suona solo la prima nota, <strong>Frase</strong> ripete tutto.</li>\n        <li><strong>2. Confronta:</strong> Cerca i punti in cui le tablature sono diverse e ascolta bene proprio lì.</li>\n        <li><strong>3. Rispondi:</strong> Tocca la tablatura giusta. Poi la frase suona ancora una volta e il segno la segue. Con un tocco prosegui subito.</li>\n        <li><strong>4. Errori:</strong> Il numero diverso viene incorniciato. Con <strong>La tua scelta</strong> e <strong>Cercato</strong> senti le due versioni a confronto. La stessa frase ritorna più avanti.</li>\n      </ul>\n\n      <h3>I quattro livelli</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Livello 1, su o giù:</strong> Tre o quattro note. Conta dove la melodia sale e dove scende.</li>\n        <li><strong>Livello 2, il tasto esatto:</strong> Cinque note. Un numero è spostato di uno o due tasti, oppure due note sono scambiate.</li>\n        <li><strong>Livello 3, riff con il ritmo:</strong> Una battuta dopo quattro clic leggeri. Gambi e travature mostrano quali note sono brevi.</li>\n        <li><strong>Livello 4, trovare l’errore:</strong> Ora c’è una sola tablatura e un suo numero è sbagliato. Trova la nota che suona diversa. La prima è sempre giusta. Dopo un errore confronti <strong>Scritto</strong> e <strong>Suonato</strong>.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Troppo veloce?</h4>\n        <p>Abbassa il tempo. Canticchiare aiuta: se canti una nota, senti più facilmente se la successiva è più acuta o più grave.</p>\n      </div>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>Sentire bene le note gravi</h4>\n        <p>Indossa preferibilmente le cuffie. L’altoparlante del telefono riproduce solo debolmente le note gravi del basso.</p>\n      </div>\n    "},"tablature-symbols":{"tagClass":"tag-lilac","tag":"Istruzioni • Tablatura","title":"Come funzionano i «Segni di esecuzione»","lead":"I numeri dicono dove premere. I segni dicono come si suona la nota. Qui impari entrambe le forme: stampata e come appare nelle tablature in internet.","sections":"\n      <h3>Come si svolge un turno</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Leggi:</strong> A volte vedi un segno e cerchi il significato, a volte è il contrario. <strong>Indizio</strong> ti dà un suggerimento.</li>\n        <li><strong>2. Rispondi:</strong> Poi il nome del segno appare sul palco e senti come suona. Prima, entrambi rivelerebbero la soluzione.</li>\n        <li><strong>3. Errori:</strong> Scopri a quale segno appartiene la tua scelta e puoi riprovare. Entrambi ritornano più avanti.</li>\n      </ul>\n\n      <h3>Livello 1: segni di base</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Corda a vuoto</strong> <code>0</code>: Suoni la corda senza premerla.</li>\n        <li><strong>Nota stoppata</strong> <code>x</code>: La mano sul manico sfiora soltanto la corda. Senti un clic, senza una nota chiara.</li>\n        <li><strong>Numeri sovrapposti:</strong> Tutte le note si suonano insieme.</li>\n        <li><strong>Hammer-on</strong> <code>5h7</code>: Pizzichi solo la prima nota. Per la seconda, un dito della mano sul manico batte sulla corda.</li>\n        <li><strong>Pull-off</strong> <code>7p5</code>: Togli il dito e suona la nota più grave.</li>\n        <li><strong>Slide</strong> <code>5/7</code> e <code>7&#92;5</code>: Il dito scivola sulla corda fino al numero successivo, verso l’alto o verso il basso.</li>\n        <li><strong>Bend</strong> <code>7b8</code>: Spingi la corda di lato finché la nota sale.</li>\n        <li><strong>Vibrato</strong> <code>7~</code>: Il dito che preme muove leggermente la corda e la nota oscilla.</li>\n      </ul>\n\n      <h3>Livello 2: altri segni</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Bend di un semitono</strong> <code>7b8</code>: La freccia porta ½. Sali di un semitono, quanto un tasto.</li>\n        <li><strong>Bend di un tono</strong> <code>7b9</code>: La freccia porta «full». Sali di un tono intero, quanto due tasti.</li>\n        <li><strong>Bend e release</strong> <code>7b9r7</code>: Tiri la corda e poi la lasci tornare.</li>\n        <li><strong>Palm mute</strong> <code>PM---</code>: Il taglio della mano poggia leggermente sulle corde vicino al ponte. Il suono è breve e smorzato. La linea tratteggiata mostra per quanto tempo.</li>\n        <li><strong>Let ring</strong> <code>let ring---</code>: Le note continuano a suonare e si sovrappongono.</li>\n        <li><strong>Armonico naturale</strong> <code>&lt;12&gt;</code>: Sfiori la corda proprio sopra la barretta del tasto, senza premerla. La nota è limpida come una campana.</li>\n        <li><strong>Tapping</strong> <code>12t</code>: Un dito della mano che plettra batte sul tasto.</li>\n        <li><strong>Trillo</strong> <code>5tr7</code>: Alterni velocemente due note.</li>\n        <li><strong>Pennata in giù</strong> <code>d</code>: Colpisci la corda verso il basso, verso il pavimento. Stampato, il segno è squadrato e aperto in basso.</li>\n        <li><strong>Pennata in su</strong> <code>u</code>: Colpisci la corda verso l’alto. Stampato, il segno sembra una V.</li>\n        <li><strong>Numero tra parentesi</strong> <code>(5)</code>: La nota continua soltanto a suonare, oppure la suoni piano. La legenda ti dice quale delle due vale.</li>\n      </ul>\n\n      <h3>Livello 3: a orecchio</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Ascolta:</strong> Tutte le risposte partono dallo stesso tasto. Ascolta bene e scegli il segno giusto.</li>\n        <li><strong>In salita:</strong> Con l’hammer-on la seconda nota sale di colpo senza un nuovo pizzico. Con lo slide scivola tasto dopo tasto. Con il bend sale senza gradini.</li>\n        <li><strong>In discesa:</strong> Senti un secondo pizzico? Allora entrambe le note sono pizzicate. Con il pull-off la nota scende di colpo. Con lo slide senti per un attimo la nota del tasto intermedio.</li>\n        <li><strong>Una nota:</strong> Resta ferma, oscilla o sale di uno o due tasti?</li>\n        <li><strong>Confronta:</strong> Dopo un errore, <strong>La tua scelta</strong> e <strong>Cercato</strong> riproducono i due suoni.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Nessuna norma fissa</h4>\n        <p>Le tablature non sono uniformi. Lo stesso segno può avere un altro aspetto o un altro significato. Spesso all’inizio o alla fine c’è una legenda, ed è quella che vale.</p>\n      </div>\n    "},"tablature-chords":{"tagClass":"tag-lilac","tag":"Istruzioni • Tablatura","title":"Come funziona «Accordi in tablatura»","lead":"In una tablatura un accordo forma un disegno di numeri. Qui impari a riconoscerlo a colpo d’occhio, senza leggere ogni numero da solo.","sections":"\n      <h3>Come si svolge un turno</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Guarda:</strong> I numeri uno sopra l’altro si suonano insieme, quelli uno accanto all’altro in successione. Su una linea senza numero la corda non suona.</li>\n        <li><strong>2. Ascolta, se vuoi:</strong> <strong>Ascolta l’accordo</strong> suona l’accordo. Così senti anche se è maggiore o minore.</li>\n        <li><strong>3. Rispondi:</strong> Tocca il nome giusto. Poi il palco mostra le note dell’accordo.</li>\n        <li><strong>4. Errori:</strong> Il palco ti dice da cosa riconosceresti l’accordo che hai scelto. Con <strong>La tua scelta</strong> e <strong>Cercato</strong> confronti il suono dei due.</li>\n      </ul>\n\n      <h3>I quattro livelli</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Livello 1, accordi aperti:</strong> Otto accordi con corde a vuoto, prima insieme, poi nota per nota.</li>\n        <li><strong>Livello 2, accordi di settima:</strong> Otto accordi aperti con la settima, che porta tensione nel suono.</li>\n        <li><strong>Livello 3, arpeggiati:</strong> Accordi dei livelli 1 e 2 come arpeggi. Ricomponi mentalmente i numeri in un solo accordo.</li>\n        <li><strong>Livello 4, barré e power chord:</strong> Queste forme si possono spostare e il nome cambia con loro. Un power chord ha solo fondamentale e quinta, quindi non è né maggiore né minore.</li>\n      </ul>\n\n      <h3>A cosa fare attenzione</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Il numero più in basso:</strong> In tutti gli accordi di questo esercizio la nota più grave è la fondamentale.</li>\n        <li><strong>Stessi numeri, altre corde:</strong> E e Am hanno quasi lo stesso disegno. In Am sta una linea più in alto.</li>\n        <li><strong>Maggiore o minore:</strong> La differenza è un solo numero, a un tasto di distanza.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Un accordo, tante posizioni</h4>\n        <p>Ogni accordo si può suonare in più punti. Nei livelli da 1 a 3 vedi sempre la stessa posizione, nel livello 4 alcuni accordi compaiono in due punti. Ne trovi altre sulla tastiera, in «Strumenti».</p>\n      </div>\n    "},"tablature-place":{"tagClass":"tag-lilac","tag":"Istruzioni • Tablatura","title":"Come funziona «Posizionare le dita»","lead":"Qui posizioni tu: leggi una nota o un accordo e tocchi corda e tasto sulla tastiera.","sections":"\n      <h3>Come si svolge un turno</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Leggi:</strong> Il palco nomina una nota o un accordo. La tastiera è orientata come la tablatura, con la corda acuta in alto.</li>\n        <li><strong>2. Posiziona:</strong> Tocca una corda e un tasto. Ogni nota suona. Negli accordi un secondo tocco trasforma la nota in una <strong>X</strong>: questa corda non si suona. Il terzo tocco svuota di nuovo il punto. Un altro tasto della stessa corda sposta il dito.</li>\n        <li><strong>3. Verifica:</strong> Le note contano subito. Con gli accordi tocca <strong>Verifica</strong> quando la tua posizione è pronta.</li>\n        <li><strong>4. Errori:</strong> Viene segnato solo ciò che non va. Con <strong>Cercato</strong> senti allora come deve suonare l’accordo. Con <strong>Avanti</strong> vedi la soluzione.</li>\n      </ul>\n\n      <h3>I cinque livelli</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Livello 1, una nota:</strong> Note naturali fino al 4º tasto. Basta un punto giusto, poi i cerchietti mostrano gli altri.</li>\n        <li><strong>Livello 2, tutti i punti:</strong> Tutte e dodici le note, in sezioni fino al 12º tasto. Qui cerchi ogni punto in cui si trova la nota.</li>\n        <li><strong>Livello 3, accordi aperti:</strong> Otto accordi con corde a vuoto.</li>\n        <li><strong>Livello 4, accordi di settima:</strong> Otto accordi aperti con la settima.</li>\n        <li><strong>Livello 5, barré e power chord:</strong> Forme mobili fino al 9º tasto, senza corde a vuoto.</li>\n      </ul>\n      <p>I livelli 1 e 2 ci sono anche per il basso, quelli con gli accordi solo per la chitarra.</p>\n\n      <h3>Quando vale una posizione</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Solo note dell’accordo:</strong> Nessuna nota è di troppo e nessuna manca. Negli accordi di settima può mancare la quinta, come nel solito C7.</li>\n        <li><strong>Fondamentale in basso:</strong> La nota più grave è la fondamentale.</li>\n        <li><strong>Suonabile:</strong> Bastano quattro dita. Non deve essere la posizione più nota, e spesso bastano tre corde.</li>\n        <li><strong>Corde mute:</strong> Una corda con la X e una corda non toccata contano allo stesso modo, nessuna delle due suona. La X ti aiuta a ragionare, ma non è obbligatoria. Una corda a vuoto che suona porta lo 0.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Con la tastiera del computer</h4>\n        <p>Le frecce ti spostano sul manico, Invio o la barra spaziatrice tocca il punto scelto, Canc svuota la corda. Se le scorciatoie da tastiera sono attive, una cifra imposta direttamente quel tasto sulla corda attuale.</p>\n      </div>\n    "},"tablature-dictation":{"tagClass":"tag-lilac","tag":"Istruzioni • Tablatura","title":"Come funziona «Dettato in tablatura»","lead":"Senti una breve frase e la scrivi in tablatura nota per nota. È proprio quello che ti serve per ricavare i brani a orecchio.","sections":"\n      <h3>Come si svolge un turno</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Ascolta:</strong> La frase suona subito. Con <strong>Ascolta la frase</strong> la risenti quante volte vuoi. Un segno scorre nella tablatura e mostra quale nota sta suonando.</li>\n        <li><strong>2. Scrivi:</strong> Tocca una corda e un tasto sulla tastiera. La nota suona, il suo numero compare nel posto evidenziato della tablatura e si passa al posto successivo.</li>\n        <li><strong>3. Confronta:</strong> <strong>La mia tab</strong> suona quello che hai scritto finora. Tocca un posto nella tablatura per ascoltarlo e cambiarlo. Il pulsante di cancellazione toglie una nota.</li>\n        <li><strong>4. Verifica:</strong> Nulla conta finché non tocchi <strong>Verifica</strong>. Le note giuste ricevono un segno di spunta e restano. Per la prima nota sbagliata scopri se è troppo acuta o troppo grave.</li>\n      </ul>\n      <p><strong>Avanti</strong> risolve l’esercizio e ti mostra tutta la tablatura.</p>\n\n      <h3>I quattro livelli</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Livello 1, frase breve:</strong> Tre o quattro note. La prima è data.</li>\n        <li><strong>Livello 2, cinque note:</strong> Piccole melodie. La prima nota è data.</li>\n        <li><strong>Livello 3, riff:</strong> Una battuta. Il ritmo è scritto sotto le linee, tu cerchi le note. Quattro movimenti leggeri danno l’attacco.</li>\n        <li><strong>Livello 4, senza nota iniziale:</strong> Melodie e riff in cui trovi da te anche la prima nota.</li>\n      </ul>\n\n      <h3>Quando una nota conta</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Decide il suono:</strong> Molte note si trovano su più corde. Ogni punto che suona esattamente alla stessa altezza è giusto.</li>\n        <li><strong>La sezione aiuta:</strong> Tutte le note della frase sono nei cinque tasti che vedi.</li>\n        <li><strong>Conta il primo tentativo:</strong> Dopo puoi correggere con calma.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>Per il basso</h4>\n        <p>Indossa preferibilmente le cuffie. L’altoparlante del telefono riproduce solo debolmente le note gravi del basso.</p>\n      </div>\n\n      <div class=\"article-highlight-box\">\n        <h4>Con la tastiera del computer</h4>\n        <p>Le frecce ti spostano sul manico, Invio o la barra spaziatrice scrive la nota, Canc la cancella. Se le scorciatoie da tastiera sono attive, una cifra scrive direttamente quel tasto sulla corda attuale.</p>\n      </div>\n    "}};
const RHYTHM_INSTRUMENTS_DATA_IT = [{"category":"drumset","icon":"inst-kick","tag":"Batteria • Base grave","tagClass":"tag-peach","name":"Grancassa / kick","role":"Peso e impatto sulle basse (~50–120 Hz)","earTip":"Colpo profondo e asciutto al petto sui tempi forti: insieme al basso forma le fondamenta del brano.","desc":"Il tamburo più grande della batteria, suonato con il piede tramite un pedale. Ancora i tempi pesanti (spesso 1 e 3, oppure tutte e quattro le semiminime nella musica elettronica) e si aggancia al basso.","rhythmKey":"inst-kick","btnLabel":"Ascolta la grancassa"},{"category":"drumset","icon":"inst-snare","tag":"Batteria • Schiocco del backbeat","tagClass":"tag-peach","name":"Rullante (snare)","role":"Accento secco sui movimenti 2 e 4","earTip":"Schiocco breve e sferzante della cordiera al centro dello spettro: dà struttura a quasi ogni groove pop e rock.","desc":"Una cordiera metallica tesa sotto la pelle risonante vibra a ogni colpo, producendo lo schiocco incisivo del pop/rock, le sottili ghost note e i rulli serrati.","rhythmKey":"inst-snare","btnLabel":"Ascolta rullante e rullo"},{"category":"drumset","icon":"inst-cymbals","tag":"Batteria • Suddivisioni","tagClass":"tag-peach","name":"Hi-hat (charleston) & piatti (ride / crash)","role":"Precisione del flusso e punteggiatura della struttura","earTip":"Sibilio argenteo e brillante in cima al mix: chiuso è breve e nitido, aperto si espande in un fruscio ampio.","desc":"Due piatti azionati a pedale (hi-hat) suddividono crome o semicrome con scioltezza. Il grande piatto ride sostiene lo swing del jazz, mentre i piatti crash sottolineano l’ingresso del ritornello.","rhythmKey":"inst-hat","btnLabel":"Ascolta la suddivisione dell’hi-hat"},{"category":"drumset","icon":"inst-toms","tag":"Batteria • Fill melodici","tagClass":"tag-peach","name":"Tom (tom acuti & timpano)","role":"Transizioni, fill e discese a cascata","earTip":"Colpi di tamburo rotondi e cavi, senza fruscio di cordiera, che scendono a gradini dall’acuto al grave.","desc":"Tamburi intonati privi di cordiera inferiore. Disposti dall’acuto al grave, percorrono la batteria per annunciare l’arrivo del ritornello.","rhythmKey":"inst-toms","btnLabel":"Ascolta un fill di tom"},{"category":"world","icon":"inst-cajon","tag":"Percussione a mano • Versatile","tagClass":"tag-lilac","name":"Cajón (cajón peruviano)","role":"Minibatteria acustica portatile","earTip":"Alternanza tra un basso caldo e legnoso al centro e uno schiocco secco da rullante sul bordo superiore.","desc":"Originario del Perù, questa cassa di legno su cui ci si siede produce un basso profondo al centro e uno schiocco da rullante grazie alle corde interne tese sotto il bordo superiore.","rhythmKey":"inst-cajon","btnLabel":"Ascolta un groove di cajón"},{"category":"world","icon":"inst-congas","tag":"Percussione a mano • Latina & pop","tagClass":"tag-lilac","name":"Conga & bongo","role":"Groove cantabili e fioriture frizzanti","earTip":"Coppie di altezze calde e ben distinguibili suonate a mano nuda: rotolanti e organiche, mai metalliche.","desc":"Grandi tamburi afrocubani suonati in coppia. Le conga dispiegano tumbao caldi e cantabili, mentre i piccoli bongo brillano sopra con i loro attacchi schioccanti.","rhythmKey":"inst-conga","btnLabel":"Ascolta un tumbao di conga"},{"category":"world","icon":"inst-timpani","tag":"Mani & orchestra sinfonica","tagClass":"tag-lilac","name":"Djembé, darbuka & timpani d’orchestra","role":"Dinamica dal sussurro al tuono","earTip":"Slap taglienti sugli acuti accanto a un basso pieno e profondo; nei timpani si percepisce perfino una nota precisa.","desc":"I tamburi a calice come il djembé dell’Africa occidentale uniscono bassi rotondi e slap taglienti. Nell’orchestra sinfonica, i timpani intonati a pedale danno un’altezza precisa ai colpi di tuono.","rhythmKey":"inst-djembe-timpani","btnLabel":"Ascolta djembé & timpani"},{"category":"world","icon":"inst-mallet","tag":"Strumenti a barre • Percussioni melodiche","tagClass":"tag-lilac","name":"Marimba, xilofono, vibrafono & glockenspiel","role":"Ritmo unito a melodie e accordi completi","earTip":"La marimba suona calda, legnosa e breve; il vibrafono scintilla morbido e metallico con un tremolo motorizzato fluttuante.","desc":"Piastre di legno o metallo disposte come una tastiera, quasi sempre con tubi risonatori sottostanti (il glockenspiel ne fa a meno). <strong>Marimba</strong> (grave, calda) e <strong>xilofono</strong> (brillante, asciutto) sono in legno duro; <strong>vibrafono</strong> (con pedale di risonanza e tremolo a motore, amatissimo nel jazz) e <strong>glockenspiel</strong> sono in metallo.","demos":[{"label":"Marimba (arpeggio di legno)","style":"marimba","notes":"C4,E4,G4,B4,C5,G4,E4,C4","dur":0.55,"step":155,"articulation":"arpeggio"},{"label":"Vibrafono (riflesso jazz)","style":"vibraphone","notes":"F4,A4,C5,E5,G5","dur":1.55,"step":170,"articulation":"arpeggio"}]},{"category":"small","icon":"inst-claves","tag":"Riferimento temporale • Legno","tagClass":"tag-sage","name":"Claves & woodblock","role":"Bussola ritmica di precisione chirurgica","earTip":"Clic legnoso acuto e asciuttissimo, senza coda, capace di bucare anche una sezione fiati al massimo volume.","desc":"Due legnetti di legno duro percossi l’uno contro l’altro. Anche se stanno in una mano, il loro attacco secco buca un’intera big band, formando l’ossatura della clave di son 3–2 nella salsa e nelle musiche latine.","rhythmKey":"inst-clave","btnLabel":"Ascolta la clave di son 3–2"},{"category":"small","icon":"inst-shaker","tag":"Piccola percussione • Movimento","tagClass":"tag-sage","name":"Shaker, maracas & tamburello","role":"Spinta in avanti e trama ariosa","earTip":"Fruscio fine e regolare sulle alte frequenze che mantiene la pulsazione viva senza sforzo.","desc":"Gli shaker riempiti di pallini tessono un flusso continuo di semicrome che lega grancassa e rullante, iniettando una spinta immediata anche nei tempi lenti.","rhythmKey":"inst-shaker","btnLabel":"Ascolta il tappeto di shaker"},{"category":"small","icon":"inst-cowbell","tag":"Piccola percussione • Metallo","tagClass":"tag-sage","name":"Campanaccio (cowbell), agogò & triangolo","role":"Levari penetranti e accenti brillanti","earTip":"Colpo metallico brillante e leggermente smorzato, dal colore inconfondibile che emerge subito dal mix.","desc":"Voci metalliche incisive, amatissime nel funk, nella disco e nelle musiche afrolatine, come il dialogo su due altezze delle campane agogò.","rhythmKey":"inst-cowbell","btnLabel":"Ascolta il riff di campanaccio"},{"category":"small","icon":"inst-rhythm-section","tag":"Mai sottovalutarli!","tagClass":"tag-sage","name":"Basso elettrico, contrabbasso & chitarra ritmica","role":"Il ponte tra ritmo e armonia","earTip":"Le note gravi del basso si incastrano esattamente sulla grancassa, mentre gli accordi brevi di chitarra su 2 e 4 agiscono come un secondo rullante.","desc":"Il groove non dipende solo dal batterista! Grancassa e basso formano il motore della sezione ritmica, mentre le pennate stoppate di chitarra o di Clavinet funzionano come una vera percussione melodica.","ensembleKey":"ens-rhythm-section","btnLabel":"Ascolta la sezione ritmica insieme"}];
const INSTRUMENT_MODULES_DATA_IT = {"strings":{"title":"Archi","subtitle":"Fisica dell’arco, famiglia degli archi d’orchestra, estensioni e tecniche esecutive","intro":{"tag":"Fisica & liuteria","tagClass":"tag-peach","chip":"Moto «stick-slip» di Helmholtz","heading":"Come l’arco fa cantare le corde","body":"I crini di cavallo strofinati con la <em>pece greca (colofonia)</em> agganciano e rilasciano la corda centinaia di volte al secondo in un ciclo netto di aderenza e scorrimento. Un <em>ponticello</em> intagliato in acero trasmette queste vibrazioni alla tavola armonica cava in abete rosso, sostenuta all’interno dall’anima e dalla catena. Senza tasti, gli archi intonano ogni nota liberamente con purezza."},"items":[{"name":"Violino","tag":"Soprano degli archi","tagClass":"tag-peach","range":"Sol3 – La7 (G3 – A7)","tuning":"Accordato per quinte: Sol3 – Re4 – La4 – Mi5","role":"Melodia principale, brillantezza e virtuosismo agile","earTip":"Luminoso, cantabile e agilissimo nel registro più acuto degli archi; i passaggi veloci rispondono con leggerezza.","desc":"Il membro più acuto e agile della famiglia. In orchestra, i violini si dividono in violini I (spesso librati nel registro acuto) e violini II (voci interne e armonia). Le corde corte e leggere rispondono all’istante ai passaggi più veloci.","demos":[{"label":"Violino con arco (legato)","style":"violin","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":310,"articulation":"legato"},{"label":"Violino pizzicato (pizzicato)","style":"pizzicato","notes":"G4,B4,D5,G5,D5,B4","dur":0.45,"step":210}]},{"name":"Viola","tag":"Contralto degli archi","tagClass":"tag-sage","range":"Do3 – Mi6 (C3 – E6)","tuning":"Accordata per quinte: Do3 – Sol3 – Re4 – La4","role":"Calore armonico interno e controcanti velati","earTip":"Più morbida, vellutata e velatamente malinconica del violino: il caldo anello di congiunzione al centro.","desc":"Accordata una quinta sotto il violino e scritta tradizionalmente in <em>chiave di contralto (Do sul 3° rigo)</em>. La sua cassa è leggermente più piccola di quanto richiederebbe la fisica per il suo registro grave: proprio questo dona alla viola il suo timbro scuro, vellutato e profondamente espressivo.","demos":[{"label":"Viola (legato vellutato)","style":"viola","notes":"C3,E3,G3,A3,G3,D4","dur":1,"step":350,"articulation":"legato"}]},{"name":"Violoncello","tag":"Tenore & baritono","tagClass":"tag-lilac","range":"Do2 – La5 (C2 – A5)","tuning":"Accordato per quinte: Do2 – Sol2 – Re3 – La3","role":"Base profonda e grandi melodie liriche","earTip":"Sorprendentemente vicino alla voce umana: sonoro e ricco nel grave, caldo e appassionato nell’acuto.","desc":"Un’ottava intera sotto la viola e straordinariamente vicino alla voce umana. Le corde gravi offrono una base calda, mentre la corda di La canta intensi assoli da baritono a tenore.","demos":[{"label":"Cantilena di violoncello (legato)","style":"cello","notes":"C2,G2,E3,D3,C3,G3","dur":1.05,"step":370,"articulation":"legato"}]},{"name":"Contrabbasso","tag":"Base sub-grave","tagClass":"tag-peach","range":"Mi1 (o Do1 con estensione) – Sol4","tuning":"Accordato per quarte: Mi1 – La1 – Re2 – Sol2","role":"Basso d’orchestra e walking bass jazz","earTip":"Brontolio profondo e terreno con l’arco, oppure pulsazione rotonda e legnosa nel walking bass pizzicato del jazz.","desc":"Accordato <em>per quarte</em> anziché per quinte per mantenere distanze comode per la mano sinistra, suona <strong>un’ottava più grave</strong> di quanto scritto. Con l’arco offre una profondità maestosa; in pizzicato spinge il jazz e lo swing.","demos":[{"label":"Contrabbasso con arco (orchestrale)","style":"contrabass","notes":"E1,A1,D2,G2","dur":1.05,"step":420,"articulation":"legato"},{"label":"Walking bass jazz (pizzicato)","style":"pizzicato","notes":"C2,E2,G2,A2,Bb2,A2,G2,E2","dur":0.42,"step":270}]},{"name":"Viola da gamba, violino Hardanger & violino elettrico","tag":"Storico, folk & elettrico","tagClass":"tag-sage","range":"La1 – La7 (a seconda del modello)","tuning":"Gamba: 6–7 corde con tasti • Elettrico: come il violino","role":"Musica antica, tradizione folk nordica e pop/rock dal vivo","earTip":"La viola da gamba suona argentea, intima e delicata; le corde di simpatia dell’Hardanger creano aloni scintillanti; il violino elettrico usa effetti come una chitarra elettrica.","desc":"Prima della famiglia moderna del violino, le <em>viole da gamba</em> con 6–7 corde di budello e tasti dominavano il Rinascimento e il Barocco. In Norvegia il <em>violino Hardanger</em> arricchisce il timbro grazie a corde di risonanza. I moderni <em>violini</em> e <em>violoncelli elettrici</em> rinunciano alla cassa acustica e usano pickup con riverbero, delay o distorsione.","demos":[{"label":"Ascolta gli armonici eterei","style":"strings-harmonics","notes":"E5,B5,E6","dur":1.25,"step":440,"articulation":"legato"}]}],"extraBox":{"heading":"Principali articolazioni degli archi a confronto","facts":[{"title":"Arco vs. pizzicato","text":"<em>Arco</em> indica l’esecuzione con l’archetto, per linee tenute e cantabili; <em>pizzicato</em> indica la corda pizzicata col dito, per note brevi, calde e percussive."},{"title":"Spiccato & martellato","text":"Lo <em>spiccato</em> fa rimbalzare leggermente l’arco sulla corda per un’agilità scintillante; il <em>martellato (martelé)</em> attacca con un morso secco e preciso."},{"title":"Tremolo & sul ponticello","text":"Rapidi movimenti avanti e indietro dell’arco creano un brivido di suspense (un classico del cinema). Suonare vicinissimo al ponticello (<em>sul ponticello</em>) rende il timbro vitreo e spettrale."},{"title":"Armonici & con sordina","text":"Sfiorare la corda nei suoi nodi di vibrazione isola suoni flautati e cristallini. Applicare una sordina (<em>con sordina</em>) sul ponticello vela il timbro di un riflesso setoso."}],"demos":[{"label":"Arco (con archetto)","style":"violin","notes":"D4,F#4,A4,D5","dur":0.9,"step":300,"articulation":"legato"},{"label":"Spiccato (rimbalzato)","style":"violin","notes":"D4,F#4,A4,D5,A4,F#4","dur":0.4,"step":190,"articulation":"staccato"},{"label":"Tremolo (tensione)","style":"strings","notes":"D4,F4,A4","dur":1.6,"step":0,"articulation":"tremolo"},{"label":"Con sordina (velato)","style":"strings-sordino","notes":"D4,F#4,A4,D5","dur":0.95,"step":320,"articulation":"legato"}]}},"woodwinds":{"title":"Legni","subtitle":"Imboccatura libera, ancia semplice, ancia doppia, colori timbrici e sassofono","intro":{"tag":"Acustica della colonna d’aria","tagClass":"tag-sage","chip":"3 modi di eccitazione","heading":"Perché il sassofono di metallo appartiene ai legni","body":"Ciò che definisce un legno non è il materiale (i flauti traversi oggi sono in argento o oro, i sassofoni in ottone), bensì <strong>la produzione del suono e i fori lungo il tubo</strong>: il flusso d’aria si spezza su uno spigolo (flauti), oppure una o due ance elastiche di canna mettono in vibrazione la colonna d’aria interna."},"items":[{"name":"Flauto traverso & ottavino","tag":"Getto d’aria su spigolo (senza ancia)","tagClass":"tag-peach","range":"Do4 – Re7 (ottavino Re5 – Do8)","tuning":"In Do (ottavino +1 ottava)","role":"Linee aeree argentee, trilli e canti d’uccello","earTip":"Suono puro, arioso e argenteo con un soffio delicato e quasi privo di asperità: più limpido di qualsiasi strumento ad ancia.","desc":"Il soffio si spezza contro il bordo della boccola oscillando rapidamente verso l’interno e l’esterno. Il grave è morbido e scuro, mentre la terza ottava attraversa l’intera orchestra con uno splendore argenteo. Il piccolo ottavino corona spesso i tutti.","demos":[{"label":"Flauto traverso (legato lirico)","style":"flute","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":290,"articulation":"legato"}]},{"name":"Flauto dolce & flauto di Pan","tag":"Flauti a fischietto & a canne","tagClass":"tag-sage","range":"Fa3 – Re7 in suono reale (dal basso al soprano)","tuning":"Di solito in Do (soprano/tenore) o Fa (contralto/basso)","role":"Musica da camera barocca, folk e primo approccio musicale","earTip":"Diretto, puro, legnoso e lineare senza vibrato: più nitido del flauto traverso, con un lieve soffio all’attacco.","desc":"Nel <em>flauto dolce</em> un blocchetto di legno nell’imboccatura dirige l’aria contro lo spigolo (labium). La famiglia spazia dal minuscolo sopranino al contrabbasso alto quanto una persona. Nel <em>flauto di Pan</em> ogni nota possiede una canna dedicata di lunghezza diversa.","demos":[{"label":"Flauto dolce (timbro legnoso)","style":"recorder","notes":"C5,D5,E5,G5,E5,C5","dur":0.85,"step":260,"articulation":"legato"}]},{"name":"Oboe & corno inglese","tag":"Ancia doppia (canneggio conico stretto)","tagClass":"tag-lilac","range":"Si♭3 – La6 (corno inglese in Fa: Mi3 – Do6 in suono reale)","tuning":"Oboe in Do • dà il La4 d’accordatura","role":"Riferimento d’accordatura dell’orchestra e assoli commoventi","earTip":"Subito riconoscibile per il nucleo concentrato, lievemente nasale e intenso che attraversa sottilmente l’intera orchestra.","desc":"Due sottilissime lamelle di canna legate vibrano l’una contro l’altra in un tubo conico stretto, producendo un canto penetrante, ricco di armonici e carico di nostalgia. Poiché la sua intonazione è molto stabile, tutta l’orchestra si accorda sul <strong>La4 dell’oboe</strong>. Il fratello maggiore, il corno inglese, ha una campana a forma di pera perfetta per gli assoli malinconici.","demos":[{"label":"Oboe (legato ad ancia doppia)","style":"oboe","notes":"A4,C5,E5,D5,C5,A4","dur":0.95,"step":330,"articulation":"legato"}]},{"name":"Clarinetto & clarinetto basso","tag":"Ancia semplice (canneggio cilindrico)","tagClass":"tag-sage","range":"Re3 – Si♭6 in suono reale (clarinetto basso fino a Si♭1)","tuning":"Di solito in Si♭ o in La (traspositore)","role":"Calore vellutato, dal grave ai voli jazz e klezmer","earTip":"Nel registro grave è vellutato, cavo e legnoso (quasi solo armonici dispari); nell’acuto diventa chiaro, rotondo e agilissimo.","desc":"Un’ancia di canna batte contro un bocchino rigido su un tubo cilindrico. Particolarità acustica: si comporta come una canna chiusa a un’estremità! Il registro grave, lo <em>chalumeau</em>, privilegia gli armonici dispari e, cambiando registro, lo strumento non salta all’ottava ma alla <strong>duodecima (ottava + quinta)</strong>.","demos":[{"label":"Clarinetto (chalumeau → acuto)","style":"clarinet","notes":"D3,F3,A3,C4,E4,A4","dur":0.95,"step":300,"articulation":"legato"}]},{"name":"Fagotto & controfagotto","tag":"Ancia doppia (basso)","tagClass":"tag-peach","range":"Si♭1 – Mi5 (controfagotto fino a Si♭0)","tuning":"In Do (tubo di legno ripiegato a U)","role":"Bassi staccati incisivi e registro tenorile cantabile","earTip":"Asciutto, scattante e malizioso nello staccato; caldo e legnoso nel legato, simile a un baritono malinconico.","desc":"Oltre 2,60 m di tubo conico di legno ripiegato a U. Nello staccato secco sul grave ha uno spirito arguto e incisivo; legato nel registro medio canta con un calore vicino al baritono umano. Il controfagotto suona un’ottava sotto lo scritto e scende fino al Si♭0.","demos":[{"label":"Fagotto staccato (asciutto)","style":"bassoon","notes":"Bb1,F2,Bb2,D3,F3,D3","dur":0.5,"step":240,"articulation":"staccato"},{"label":"Fagotto legato (registro tenorile)","style":"bassoon","notes":"F2,A2,C3,D3,C3","dur":0.95,"step":340,"articulation":"legato"}]},{"name":"Famiglia dei sassofoni (soprano, contralto, tenore, baritono)","tag":"Ponte moderno dei legni","tagClass":"tag-lilac","range":"Re♭2 a Mi♭6 in suono reale (secondo la taglia)","tuning":"Alternanza Mi♭ (contralto/baritono) & Si♭ (soprano/tenore)","role":"Jazz, big band, funk, soul e assoli pop","earTip":"Più caldo e corposo del clarinetto, più rotondo dell’oboe, con un morso vocale inconfondibile.","desc":"Inventato intorno al 1840 da Adolphe Sax come geniale ibrido: l’ancia semplice e flessibile del clarinetto unita a un ampio tubo conico in ottone. Salta regolarmente all’ottava e proietta quasi come un ottone, conservando l’agilità dei legni, dal sussurro subtone al growl graffiante.","demos":[{"label":"Sax contralto / tenore (frase blues)","style":"sax","notes":"C4,Eb4,F4,F#4,G4,Bb4","dur":0.95,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Confronto timbrico & strumenti a fiato traspositori","facts":[{"title":"La stessa nota La4, quattro mondi diversi","text":"Ascolta qui sotto in sequenza la stessa nota <strong>La4 (440 Hz)</strong>: il <em>flauto</em> resta arioso e puro, l’<em>oboe</em> concentrato e nasale, il <em>clarinetto</em> rotondo e cavo, il <em>sassofono</em> caldo e corposo."},{"title":"Perché alcuni fiati leggono in Si♭, Mi♭ o Fa?","text":"Così un sassofonista che passa dal contralto al baritono, o un clarinettista che cambia taglia, mantiene esattamente le stesse diteggiature! Suonare un <em>Do</em> scritto su uno strumento in Si♭ produce un <em>Si♭</em> reale (un tono più grave)."},{"title":"L’arte orchestrale di mescolare i timbri","text":"A differenza degli archi, omogenei, ogni legno ha un profilo spettrale marcato e gli orchestratori adorano combinarli: flauto + oboe unisce brillantezza e nucleo; clarinetto + corno crea un velluto setoso."}],"demos":[{"label":"Flauto su La4","style":"flute","notes":"A4","dur":1.35,"step":0},{"label":"Oboe su La4 (diapason)","style":"oboe","notes":"A4","dur":1.35,"step":0},{"label":"Clarinetto su La4","style":"clarinet","notes":"A4","dur":1.35,"step":0},{"label":"Sassofono su La4","style":"sax","notes":"A4","dur":1.35,"step":0}]}},"brass":{"title":"Ottoni","subtitle":"Serie degli armonici, pistoni, coulisse e sordine a confronto","intro":{"tag":"Vibrazione delle labbra","tagClass":"tag-lilac","chip":"Armonici + lunghezza del tubo","heading":"Non vibra il metallo: vibrano le tue labbra!","body":"Nella tromba, nel corno, nel trombone o nella tuba, le labbra del musicista agiscono come una membrana viva contro il bocchino. Senza azionare alcun pistone, un ottone suona solo gli <strong>armonici naturali</strong> del suo tubo (come una tromba militare). I <strong>pistoni, i cilindri</strong> o la <strong>coulisse</strong> aggiungono all’istante porzioni calibrate di tubo per ottenere tutte le 12 note cromatiche."},"items":[{"name":"Tromba & flicorno soprano (flugelhorn)","tag":"Ottoni acuti (cilindrico vs. conico)","tagClass":"tag-peach","range":"Mi3 – Do6 (in suono reale)","tuning":"Quasi sempre in Si♭ o in Do","role":"Splendore di fanfara, lead di big band e temi eroici","earTip":"La tromba squilla chiara, tagliente e brillante; sulle stesse note il flicorno suona sensibilmente più morbido, scuro e vellutato.","desc":"Circa due terzi del tubo della tromba sono strettamente cilindrici prima della campana, rendendo i forte brillanti, taglienti ed elettrici. Suo cugino, il <em>flicorno soprano</em>, si allarga conicamente da un capo all’altro e avvolge le stesse note in un velluto scuro, ideale per le ballate jazz.","demos":[{"label":"Fanfara di tromba (brillante)","style":"trumpet","notes":"C4,G4,C5,E5","dur":0.95,"step":290,"articulation":"legato"},{"label":"Flicorno soprano (morbido & scuro)","style":"flugelhorn","notes":"C4,G4,C5,E5","dur":1,"step":340,"articulation":"legato"}]},{"name":"Corno (corno doppio Fa / Si♭)","tag":"Conico stretto + mano nella campana","tagClass":"tag-sage","range":"Si1 – Fa5 (in suono reale)","tuning":"Corno doppio Fa / Si♭","role":"Temi epici da cinema e collante naturale dell’orchestra","earTip":"Ampio, nobile e rotondo, con un attacco soffice: splende come un ponte dorato tra legni e ottoni.","desc":"Deriva dai lunghi corni da caccia avvolti a spirale (~3,7 m di tubo). Muoversi nella parte alta dei suoi armonici gli conferisce una rotondità nobile che lega i legni agli ottoni gravi. Infilare la mano destra nella campana scurisce il timbro o genera il morso metallico dei <em>suoni chiusi (bouché)</em>.","demos":[{"label":"Richiamo di corno (quinta & terza)","style":"horn","notes":"F3,C4,F4,A4","dur":1.05,"step":380,"articulation":"legato"}]},{"name":"Trombone (tenore & basso)","tag":"Coulisse continua (7 posizioni)","tagClass":"tag-lilac","range":"Mi2 – Fa5 (fino a Do2 con ritorta in Fa, trombone basso fino a Si1)","tuning":"Non traspositore, in Do (fondamentale Si♭)","role":"Tappeti d’accordi corposi, glissandi fluidi e spinta jazz","earTip":"Medi gravi pieni e definiti — e inconfondibile non appena la coulisse scivola senza gradini da una nota all’altra.","desc":"Al posto dei pistoni, una coulisse telescopica allunga il tubo cilindrico in 7 posizioni cromatiche. Il musicista rifinisce ogni intonazione a orecchio ed esegue incomparabili <strong>glissandi</strong> continui.","demos":[{"label":"Trombone (medi gravi)","style":"trombone","notes":"Bb2,F3,Bb3,D4","dur":1,"step":330,"articulation":"legato"},{"label":"Glissando di trombone (coulisse)","style":"trombone-gliss","notes":"F3,Bb3","dur":1.2,"step":520}]},{"name":"Tuba & eufonio","tag":"Gravi conici larghi","tagClass":"tag-peach","range":"Re1 – Fa4 (tuba contrabbassa fino a Si♭0)","tuning":"In Fa, Mi♭, Do o Si♭","role":"Profondità maestosa e bassi armonici setosi","earTip":"Pieno, rotondo e vellutato nei bassi, senza asprezze metalliche: sostiene tutti gli ottoni come una base soffice.","desc":"Da 3,7 m (tuba in Fa) a 5,5 m (tuba in Si♭) di ottone ampiamente conico producono una base sorprendentemente morbida, rotonda e generosa, senza alcuna durezza metallica. Nella banda, la tuba e il cantabile <em>eufonio</em> costruiscono un fondamento vellutato.","demos":[{"label":"Base di tuba (ottava + quinta)","style":"tuba","notes":"F1,C2,F2","dur":1.05,"step":420,"articulation":"legato"}]}],"extraBox":{"heading":"Trasformare gli ottoni con le sordine a confronto","facts":[{"title":"Sordina dritta (straight mute)","text":"Cono in alluminio o fibra: asciuga le basse e rende tromba o trombone penetranti, metallici e affilati (jazz e musica da film)."},{"title":"Sordina Harmon (wah-wah)","text":"Resa leggendaria da Miles Davis: chiude la campana lasciando aperto solo un tubicino centrale, dal suono intimo e nasale; aprire e chiudere la mano davanti al tubo crea il celebre effetto «wah-wah». Miles Davis stesso toglieva quel tubicino."},{"title":"Sordina cup & plunger","text":"La sordina cup ammorbidisce la brillantezza in un velluto smorzato; nella big band si fanno letteralmente «parlare» gli ottoni agitando una ventosa di gomma (<em>plunger</em>) davanti alla campana."}],"demos":[{"label":"Tromba aperta","style":"trumpet","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Straight mute (affilata)","style":"brass-mute","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Harmon / wah-wah mute","style":"brass-wah","notes":"G4,Bb4,C5,G4","dur":1.05,"step":340,"articulation":"legato"}]}},"keyboards":{"title":"Strumenti a tastiera","subtitle":"Martelletti, plettri, canne d’organo, elettromeccanica e mantice","intro":{"tag":"Giganti polifonici","tagClass":"tag-peach","chip":"La stessa interfaccia a 12 tasti","heading":"Una sola tastiera, universi sonori completamente diversi","body":"Pianoforte, clavicembalo, organo a canne, Fender Rhodes e fisarmonica condividono la stessa geometria intuitiva di 12 tasti per ottava (7 bianchi, 5 neri), che permette a due mani di suonare insieme basso, accordi e melodia. Ma ciò che accade dietro al tasto risponde a meccanismi fisici opposti."},"items":[{"name":"Pianoforte verticale & pianoforte a coda da concerto","tag":"Corde percosse (meccanica a martelletti)","tagClass":"tag-peach","range":"La0 – Do8 (88 tasti • 27,5 – 4186 Hz)","tuning":"Temperamento equabile stirato (~230 corde)","role":"Pilastro universale di classica, jazz, pop e composizione","earTip":"Attacco netto e dinamico del martelletto seguito da un lungo decadimento naturale, dal sussurro al fortissimo.","desc":"Martelletti rivestiti di feltro <strong>percuotono</strong> corde d’acciaio ad alta tensione (fino a 3 corde all’unisono per nota!) e rimbalzano subito per lasciarle vibrare liberamente. Il <em>pedale di risonanza</em> solleva tutti gli smorzatori insieme facendo vibrare per simpatia anche le corde non percosse.","demos":[{"label":"Pianoforte a coda (arpeggio con pedale)","style":"piano","notes":"C3,G3,E4,G4,B4,D5","dur":1.25,"step":210,"articulation":"arpeggio"}]},{"name":"Clavicembalo","tag":"Corde pizzicate (plettri / penne)","tagClass":"tag-sage","range":"Fa1 – Fa6","tuning":"Spesso temperamenti storici (Werckmeister / Vallotti)","role":"Basso continuo barocco e attacco nitido e argenteo","earTip":"Pizzico rapido, metallico e argenteo con coda breve e volume quasi uniforme: inconfondibilmente barocco.","desc":"Invece di un martelletto, un minuscolo plettro (un tempo di penna di corvo, oggi in Delrin) <strong>pizzica</strong> la corda quando abbassi il tasto. La forza del dito cambia pochissimo il volume: i contrasti nascono dai registri (4', 8', unione) e dalla densità della scrittura. Ricchissimo di armonici acuti.","demos":[{"label":"Argento del clavicembalo","style":"cembalo","notes":"D4,F4,A4,D5,C#5,D5","dur":0.72,"step":195,"articulation":"arpeggio"}]},{"name":"Organo a canne & armonium","tag":"Aerofono (somiere & registri)","tagClass":"tag-lilac","range":"Pedale fino a 32' (Do0 ≈ 16,4 Hz), registri fino a 1'","tuning":"Canne ad anima e ad ancia per altezza in piedi","role":"Polifonia monumentale a tenuta infinita","earTip":"Il suono non decade dopo l’attacco ma riempie stabilmente lo spazio finché il tasto non viene rilasciato.","desc":"Tastiere e pedaliera aprono valvole che inviano aria in pressione a centinaia o migliaia di canne di stagno e legno. I <em>registri ad anima</em> cantano come immensi flauti; i <em>registri ad ancia</em> squillano come trombe. Ogni nota resta a piena intensità finché il dito rimane abbassato! L’<strong>armonium</strong> invece suona con ance libere di metallo, parenti di quelle di fisarmonica e armonica a bocca.","demos":[{"label":"Organo a canne (ripieno)","style":"organ","notes":"C3,G3,C4,E4,G4","dur":2,"step":0}]},{"name":"Fender Rhodes & stage piano","tag":"Astine metalliche elettromeccaniche","tagClass":"tag-peach","range":"73–88 tasti (Mi1 – Mi7)","tuning":"Astine metalliche (tines) sopra pickup magnetici","role":"Jazz, neo-soul, ballate pop e lo-fi","earTip":"Attacco caldo e campanellato (come un fine tintinnio metallico) su un fondo morbido, spesso con un dolce tremolo.","desc":"Il leggendario <strong>Fender Rhodes</strong> percuote vere astine metalliche (<em>tines</em>) con martelletti in feltro e gomma, captate elettromagneticamente come in una chitarra elettrica. Suonato piano è cristallino e vellutato; colpito con forza sprigiona il tipico «bark» caldo e graffiante. Gli stage piano moderni riuniscono Rhodes, Wurlitzer e coda in un formato da palco.","demos":[{"label":"Fender Rhodes (voicing neo-soul)","style":"rhodes","notes":"F3,A3,C4,E4,G4","dur":1.75,"step":110,"articulation":"arpeggio"}]},{"name":"Hammond B3 & Clavinet","tag":"Ruote foniche, drawbar & culto funk","tagClass":"tag-sage","range":"2 manuali + pedaliera (Do2 – Do7)","tuning":"9 drawbar armonici + cassa Leslie","role":"Gospel, soul, trio jazz, funk e rock classico","earTip":"Breve clic percussivo all’attacco del tasto, armonici d’organo cremosi e scintillio rotante del Leslie.","desc":"L’<strong>Hammond B3</strong> miscela tramite 9 <em>drawbar</em> onde sinusoidali generate da ruote foniche rotanti e le invia in un altoparlante rotante <em>Leslie</em>. Anche il <strong>Clavinet</strong> è elettromeccanico: percuote vere corde con tamponcini di gomma, creando lo scatto funk reso celebre da Stevie Wonder.","demos":[{"label":"Drawbar Hammond (voicing jazz)","style":"hammond","notes":"G3,B3,D4,F4,A4","dur":1.65,"step":0}]},{"name":"Fisarmonica & bandoneon","tag":"Ance libere + mantice","tagClass":"tag-lilac","range":"Fa3 – La6 (mano destra; i bassi suonano più gravi)","tuning":"Voci ad ance (spesso con battimento musette)","role":"Tango, chanson, world music, folk e musica contemporanea","earTip":"Suono caldo e respirante del mantice con un leggero battimento (tremolo) tra ance lievemente scordate.","desc":"Aprendo e chiudendo il <em>mantice</em> l’aria fa vibrare decine di sottili ance metalliche. Come sugli archi, si può gonfiare il volume durante una nota tenuta (crescendo su un solo suono!). Il <em>bandoneon</em>, nato in Germania, incarna l’anima malinconica del tango.","demos":[{"label":"Fisarmonica (melodia musette)","style":"accordion","notes":"A3,C4,E4,A4,G4,E4","dur":0.9,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Un tasto, quattro mondi fisici a confronto diretto","facts":[{"title":"L’inviluppo fa tutta la differenza","text":"Ascolta lo stesso accordo di Do maggiore sui quattro strumenti qui sotto: il <em>pianoforte</em> percuote e sfuma dolcemente, il <em>clavicembalo</em> pizzica brillante e breve, l’<em>organo</em> tiene senza fine, il <em>Rhodes</em> canta morbido e campanellato."},{"title":"Dinamica dalle dita vs. dall’aria","text":"Su pianoforte e Rhodes la velocità del tasto controlla il volume. Su clavicembalo e organo a canne sono i registri a variare la pienezza, mentre nella fisarmonica decide la pressione del mantice."}],"demos":[{"label":"Pianoforte (Do maggiore)","style":"piano","notes":"C4,E4,G4","dur":1.5,"step":0},{"label":"Clavicembalo (Do maggiore)","style":"cembalo","notes":"C4,E4,G4","dur":1.2,"step":0},{"label":"Organo (Do maggiore)","style":"organ","notes":"C4,E4,G4","dur":1.6,"step":0},{"label":"Rhodes (Do maggiore)","style":"rhodes","notes":"C4,E4,G4","dur":1.6,"step":0}]}},"plucked":{"title":"Strumenti a pizzico & chitarre","subtitle":"Nylon, acciaio, pickup magnetici, basso elettrico, arpa e corde dal mondo","intro":{"tag":"Impulso pizzicato","tagClass":"tag-sage","chip":"Attacco franco e decadimento naturale","heading":"Il punto in cui pizzichi scolpisce subito il timbro","body":"Pizzicare una corda con il polpastrello, l’unghia o il plettro crea un attacco netto i cui armonici acuti si spengono prima della fondamentale. Pizzica vicino al <strong>ponticello</strong> (<em>sul ponticello</em>) per uno schiocco metallico e tagliente; suona sopra la <strong>tastiera</strong> (<em>sul tasto</em>) per un calore rotondo vicino all’arpa."},"items":[{"name":"Chitarra classica (nylon) & chitarra acustica (acciaio)","tag":"Casse di risonanza acustiche","tagClass":"tag-peach","range":"Mi2 – Si5 (in suono reale • scritta +1 ottava)","tuning":"Accordatura standard: Mi2 – La2 – Re3 – Sol3 – Si3 – Mi4","role":"Accompagnamento ritmico, fingerpicking, flamenco e canzone","earTip":"Il nylon è morbido, rotondo e legnoso; le corde d’acciaio brillano molto più a lungo con un tintinnio metallico e presente.","desc":"Le <em>chitarre classiche con corde in nylon</em> conquistano per la morbidezza calda e la nitidezza polifonica del tocco con le dita. Le <em>chitarre acustiche con corde in acciaio</em> hanno una tensione maggiore e bucano un mix grazie ad accordi brillanti e ricchi di acuti.","demos":[{"label":"Chitarra classica (nylon, calda)","style":"nylon","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"},{"label":"Chitarra acustica (acciaio, brillante)","style":"guitar","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"}]},{"name":"Chitarra elettrica & catena del segnale","tag":"Pickup magnetici + amplificatore","tagClass":"tag-lilac","range":"Mi2 – Mi6 (in suono reale • scritta +1 ottava; con bending e armonici)","tuning":"Mi – La – Re – Sol – Si – Mi (e accordature ribassate)","role":"Riff funk, arpeggi puliti e cristallini, crunch e assoli cantabili","earTip":"Pulita risuona cristallina e diretta; con overdrive o distorsione gli armonici si addensano in riff rock sostenuti.","desc":"Una chitarra elettrica solid-body produce pochissimo volume acustico da sola: delle bobine (<em>pickup</em>) captano la vibrazione delle corde d’acciaio trasformandola in segnale elettrico. I <strong>pickup single-coil</strong> (Strat/Tele) suonano schioccanti e cristallini; gli <strong>humbucker</strong> a doppia bobina eliminano il ronzio e offrono medi cremosi, plasmati poi da amplificatore valvolare, saturazione, delay e riverbero.","demos":[{"label":"Chitarra elettrica pulita (voicing per quarte)","style":"eguitar-clean","notes":"A2,D3,G3,C4,E4","dur":1.35,"step":120,"articulation":"arpeggio"},{"label":"Chitarra elettrica overdrive (riff rock)","style":"eguitar-overdrive","notes":"E2,G2,A2,E2,G2,B2,A2","dur":0.55,"step":220,"articulation":"legato"}]},{"name":"Basso elettrico (4, 5 corde & fretless)","tag":"Il legame tra grancassa & armonia","tagClass":"tag-sage","range":"Mi1 (o Si0 sul 5 corde) – Sol4 (in suono reale • scritto +1 ottava)","tuning":"Mi1 – La1 – Re2 – Sol2","role":"Base del groove insieme alla batteria, fondamento armonico universale","earTip":"Attacco grave saldo e definito un’ottava sotto la chitarra: unisce il ritmo alle fondamentali degli accordi.","desc":"Accordato un’ottava sotto la chitarra, come un contrabbasso, ma dotato di tasti per un’intonazione immediata. Suonato con le dita è rotondo e profondo; col plettro attraversa i mix rock; in <strong>slap &amp; pop</strong> (pollice che percuote + corda strappata) elettrizza il funk; senza tasti (<em>fretless</em>) scivola con un vibrato vocale liquido.","demos":[{"label":"Groove di basso elettrico (ottava & quinta)","style":"ebass","notes":"E1,E1,G1,A1,B1,E2","dur":0.65,"step":260,"articulation":"legato"}]},{"name":"Arpa da concerto (arpa a doppia azione)","tag":"47 corde & 7 pedali doppi","tagClass":"tag-peach","range":"Do♭1 – Sol♭7 (oltre 6,5 ottave)","tuning":"Diatonica (rosso = Do, blu/nero = Fa)","role":"Glissandi scintillanti, arpeggi e splendore orchestrale","earTip":"Scintillio leggero, scorrevole e campanellato con lunga risonanza, inconfondibile nei rapidi glissandi.","desc":"Ciascuna delle 47 corde di un’arpa da concerto ha la propria nota diatonica. Sette pedali a tre tacche (♭, ♮, ♯) cambiano all’istante l’intonazione di tutte le ottave di una nota, permettendo persino di spazzolare tutte le corde in un glissando costruito su un unico accordo.","demos":[{"label":"Glissando d’arpa (pentatonico)","style":"harp","notes":"C3,D3,E3,G3,A3,C4,D4,E4,G4","dur":1.15,"step":115,"articulation":"arpeggio"}]},{"name":"Ukulele, mandolino & banjo","tag":"Colori folk & acustici compatti","tagClass":"tag-sage","range":"Re3 – La6 (banjo da Re3, mandolino da Sol3, ukulele da Do4)","tuning":"Ukulele: Sol4–Do4–Mi4–La4 • Mandolino: come il violino","role":"Accompagnamenti solari, bluegrass, folk e indie pop","earTip":"Ukulele leggero, acuto e solare; mandolino argenteo col tremolo su corde doppie; banjo incisivo e percussivo grazie alla pelle tesa.","desc":"L’<strong>ukulele</strong> hawaiano monta 4 morbide corde di nylon con accordatura rientrante (la corda superiore è acuta!). Il <strong>mandolino</strong> ha quattro coppie di corde d’acciaio accordate come il violino. Nel <strong>banjo</strong> il ponticello poggia su una membrana da tamburo, generando il suo «twang» brillante e immediato.","demos":[{"label":"Ukulele (arpeggio solare)","style":"ukulele","notes":"G4,C4,E4,A4,G4,C5","dur":0.85,"step":150,"articulation":"arpeggio"},{"label":"Banjo (twang secco)","style":"banjo","notes":"G4,D3,G3,B3,D4,B3","dur":0.55,"step":155,"articulation":"arpeggio"}]},{"name":"Strumenti a pizzico del mondo: oud, sitar & koto","tag":"Tradizioni globali a corda","tagClass":"tag-lilac","range":"Ca. Re2 – Sol5 (a seconda della tradizione)","tuning":"Oud: senza tasti (maqam) • Sitar: corde di simpatia","role":"Musica araba maqam, raga indiani e classica giapponese","earTip":"L’oud è caldo, rotondo e legnoso senza tasti; il sitar vibra ricco di armonici sopra un tappeto di corde risonanti.","desc":"L’<strong>oud</strong> arabo senza tasti è l’antenato storico del liuto europeo e permette quarti di tono e terze neutre. Il <strong>sitar</strong> indiano aggiunge fino a 13 corde di simpatia per un alone cangiante di armonici, mentre il <strong>koto</strong> giapponese pizzica 13 lunghe corde su ponticelli mobili.","demos":[{"label":"Oud (frase maqam calda)","style":"oud","notes":"D3,Eb3,F#3,G3,A3,G3,F#3,D3","dur":0.85,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Ascolta il punto di pizzico: sul tasto vs. sul ponticello","facts":[{"title":"Sul tasto (sopra la tastiera)","text":"Pizzicando vicino al centro della corda prevalgono la fondamentale e gli armonici gravi: il suono diventa rotondo, morbido e quasi campanellato."},{"title":"Sul ponticello (vicino al ponte)","text":"Vicino al ponticello si eccitano soprattutto gli armonici acuti: la stessa nota diventa subito brillante, metallica, asciutta e penetrante."}],"demos":[{"label":"Sul tasto (morbido sulla tastiera)","style":"sul-tasto","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"},{"label":"Sul ponticello (brillante al ponte)","style":"sul-ponticello","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"}]}},"electronic":{"title":"Elettronica & studio","subtitle":"Sintetizzatori, FM, sampler, effetti e missaggio nella DAW","intro":{"tag":"Sound design & produzione","tagClass":"tag-sage","chip":"Elettrofoni & digitale","heading":"Dalla risonanza fisica alla scultura diretta delle forme d’onda","body":"Gli strumenti acustici ereditano il loro timbro dal legno, dall’ottone o da una pelle tesa. Gli strumenti elettronici partono da onde grezze elettriche o digitali, permettendoti di scolpire con precisione la ricchezza armonica, la velocità d’attacco e l’evoluzione del timbro nel tempo."},"items":[{"name":"Sintetizzatori sottrattivi (analogici & virtuali)","tag":"Oscillatore + filtro + inviluppo","tagClass":"tag-sage","range":"Tutto lo spettro udibile (dal sub-basso a 20 Hz agli acuti)","tuning":"Volt/ottava o MIDI (inclusi microintervalli)","role":"Bassi massicci, lead incisivi, pad analogici vellutati","earTip":"Timbro pieno e ricco di armonici che, aprendo e chiudendo il filtro risonante, passa fluidamente da cupo a splendente.","desc":"L’architettura classica resa celebre dal Minimoog: <strong>1. L’oscillatore (VCO)</strong> genera forme d’onda ricche come il <em>dente di sega</em> (tutti gli armonici: ampio e vicino agli archi), l’<em>onda quadra/impulso</em> (armonici dispari: legnosa e cava) o il <em>triangolo/sinusoide</em> (puro/sub). <strong>2. Il filtro (VCF)</strong> scolpisce la brillantezza con <em>cutoff</em> e <em>risonanza</em>! <strong>3. L’inviluppo (ADSR)</strong> modella attacco, decadimento, sostegno e rilascio.","demos":[{"label":"Lead a dente di sega (legato)","style":"synth-saw","notes":"C3,E3,G3,B3,C4","dur":0.85,"step":240,"articulation":"legato"},{"label":"Filter sweep (cutoff + risonanza)","style":"synth-filter","notes":"C2,G2,C3,E3","dur":2.2,"step":0},{"label":"Pad analogico caldo","style":"synth-pad","notes":"C3,G3,B3,D4,E4","dur":2.2,"step":0}]},{"name":"Sintesi FM, wavetable & granulare","tag":"Universi sonori digitali","tagClass":"tag-lilac","range":"Dai suoni cristallini alle trame cinematografiche in movimento","tuning":"Precisione al singolo campione / microtonale","role":"Campane vitree e piani elettrici anni ’80, bassi moderni e pad","earTip":"Armonici cristallini, campanellati o metallici che cambiano fulmineamente già nell’istante d’attacco.","desc":"La <strong>sintesi FM</strong> (leggendaria sullo Yamaha DX7) modula la frequenza di un’onda a velocità audio con un’altra, creando senza filtri campane metalliche gelide, piani elettrici anni ’80 e bassi schioccanti. I synth <strong>wavetable</strong> scorrono tra forme d’onda mutevoli, mentre la <strong>sintesi granulare</strong> frammenta registrazioni in grani da 10–50 ms per tessere nuvole sonore.","demos":[{"label":"Campane FM / carattere DX7","style":"fm-bell","notes":"C5,G4,E5,B4,C5","dur":1.25,"step":260,"articulation":"arpeggio"},{"label":"Pad fluttuante ricco di armonici","style":"synth-pad","notes":"A2,E3,G3,B3,D4","dur":2.2,"step":0}]},{"name":"Sampler, Mellotron & drum machine (808 / 909 / MPC)","tag":"Campionamento & step sequencer","tagClass":"tag-peach","range":"Estensione cromatica completa tramite ricampionamento","tuning":"Suonabili cromaticamente su tastiera e pad","role":"Hip-hop, house, techno, beat pop e mockup orchestrali","earTip":"La linea di sub-basso 808 si riconosce per la spinta sinusoidale rotonda e profonda preceduta da un breve colpo di cassa.","desc":"Un <strong>sampler (campionatore)</strong> cattura qualsiasi suono reale (cori, loop in vinile, rumori quotidiani) e lo distribuisce lungo tutta una tastiera (anticipato dal <em>Mellotron</em> a nastri magnetici!). Drum machine di culto come la Roland <em>TR-808</em> hanno regalato rullanti sintetici, clap e campanacci, e allungare la sua cassa sinusoidale crea le celebri linee di sub-basso dell’hip-hop e della trap.","demos":[{"label":"Ascolta una linea di sub-basso 808","style":"sub-808","notes":"C2,C2,Eb2,G2,C2","dur":0.72,"step":310,"articulation":"legato"}]},{"name":"Effetti & modellazione del suono (riverbero, delay, chorus, drive)","tag":"Spazio, movimento & saturazione","tagClass":"tag-lilac","range":"Dopo qualsiasi sorgente, acustica o elettronica","tuning":"Bilanciamento dry / wet","role":"Profondità spaziale, echi ritmici e carattere timbrico","earTip":"Il riverbero avvolge la nota in una morbida coda ambientale; il delay la ripete nitidamente come un eco ritmico.","desc":"Gli effetti sono veri strumenti espressivi: il <strong>riverbero (reverb)</strong> ricrea ambienti dalla piccola stanza alla cattedrale; il <strong>delay</strong> genera ripetizioni ritmiche; <strong>chorus e phaser</strong> animano il suono con micro-sfasamenti, mentre <strong>saturazione e overdrive</strong> aggiungono armonici caldi.","demos":[{"label":"Asciutto (dry)","style":"fx-dry","notes":"A3,C4,E4,A4","dur":1,"step":140,"articulation":"arpeggio"},{"label":"+ Riverbero (reverb)","style":"fx-reverb","notes":"A3,C4,E4,A4","dur":1.1,"step":140,"articulation":"arpeggio"},{"label":"+ Eco (delay)","style":"fx-delay","notes":"A3,C4,E4,A4","dur":0.9,"step":160,"articulation":"arpeggio"}]},{"name":"DAW, strumenti virtuali & missaggio in studio","tag":"L’officina dello studio moderno","tagClass":"tag-sage","range":"Ambiente musicale informatico completo","tuning":"Altezza e automazione in tempo reale","role":"Composizione, arrangiamento, missaggio e mastering","earTip":"Un buon mix suona ordinato perché EQ, compressione e panorama assegnano a ogni strumento uno spazio nitido.","desc":"Una <em>Digital Audio Workstation (DAW)</em> riunisce registratori, rack di processori e orchestre virtuali su un solo schermo. Con il <strong>MIDI</strong> controlli synth software e librerie campionate; nel mix gli <strong>equalizzatori (EQ)</strong> scolpiscono le frequenze, i <strong>compressori</strong> controllano la dinamica e le <strong>automazioni</strong> mantengono vivo il brano.","demos":[{"label":"Ascolta uno strato synth caldo","style":"synth-pad","notes":"F2,C3,A3,E4","dur":1.9,"step":0}]}],"extraBox":{"heading":"I 4 mattoni fondamentali di ogni sintetizzatore","facts":[{"title":"1. Oscillatore (OSC)","text":"Genera la forma d’onda grezza (sinusoide, triangolo, dente di sega, quadra) e definisce altezza e contenuto armonico iniziale."},{"title":"2. Filtro (VCF)","text":"Scolpisce la brillantezza come uno scalpello: il passa-basso attenua gli acuti, mentre la <em>risonanza</em> enfatizza la frequenza di taglio."},{"title":"3. Inviluppo (ADSR)","text":"Disegna l’evoluzione nel tempo: <em>Attack</em> (attacco), <em>Decay</em> (decadimento), <em>Sustain</em> (livello tenuto) e <em>Release</em> (rilascio)."},{"title":"4. LFO (modulazione)","text":"Un oscillatore lentissimo e non udibile (0,1–10 Hz) che muove ritmicamente intonazione (vibrato), volume (tremolo) o apertura del filtro."}]}},"ensembles":{"title":"Orchestre, band & ensemble","subtitle":"Perché decine di strumenti suonano nitidi insieme invece di impastarsi","intro":{"tag":"Arrangiamento & spazio di frequenze","tagClass":"tag-peach","chip":"Suddivisione acustica dei compiti","heading":"Il segreto di una grande orchestrazione: frequenza + funzione","body":"Quando 80 musicisti sinfonici o 5 componenti di una band rock suonano insieme, ogni strumento deve occupare la propria <strong>banda di frequenza</strong> (bassi, medi, alti) e svolgere una <strong>funzione ritmica o armonica chiara</strong>. Ogni formazione classica è nata proprio per risolvere questa equazione."},"items":[{"name":"L’orchestra sinfonica (~70–100 musicisti)","tag":"Le 4 grandi famiglie","tagClass":"tag-peach","range":"Dal sub-grave del contrabbasso allo splendore dell’ottavino (~29 Hz – > 4 kHz)","tuning":"La4 da concerto = 440–443 Hz","role":"Immense escursioni dinamiche e tavolozza orchestrale completa","earTip":"Ampio tappeto d’archi come base, sopra il quale spiccano i colori mirati dei legni e i culmini splendenti degli ottoni.","desc":"Perché oltre 50 archi contro appena 2–4 legni o ottoni? Perché una sola tromba supera dieci violini! La grande sezione d’archi tesse il <em>tappeto</em> continuo, i legni solisti disegnano linee agili, gli ottoni innalzano le vette eroiche e timpani &amp; percussioni infondono il respiro drammatico.","demos":[{"label":"Tappeto d’archi + fanfara d’ottoni","ensembleKey":"ens-orchestra"}]},{"name":"Musica da camera (quartetto d’archi & quintetto di fiati)","tag":"Trasparenza solistica","tagClass":"tag-sage","range":"4 o 5 voci paritarie in dialogo","tuning":"Intonazione giusta adattiva d’insieme","role":"Gioco d’insieme intimo, paragonabile al quartetto vocale SATB","earTip":"Ogni singola voce resta limpida e seguibile, come una conversazione tra quattro persone alla pari.","desc":"Il <strong>quartetto d’archi</strong> classico (2 violini, viola, violoncello) rispecchia idealmente un coro a quattro voci: timbro unificato, leggibilità chirurgica e contrappunto flessibile. Il <strong>quintetto di fiati</strong> (flauto, oboe, clarinetto, fagotto + corno!) affronta la sfida opposta: cinque colori contrastanti fusi grazie al calore del corno.","demos":[{"label":"Quartetto d’archi (4 voci in entrata)","ensembleKey":"ens-quartet"}]},{"name":"Big band & formazione jazz","tag":"Sezione ritmica vs. sezioni di fiati","tagClass":"tag-lilac","range":"Scrittura stretta a blocchi d’accordi (block voicings)","tuning":"Fraseggio swing e domanda-risposta","role":"Walking bass e batteria propulsivi sotto gli ottoni sovrapposti","earTip":"Pulsazione swing continua di piatto ride e walking bass sotto interventi sincopati e precisi dei fiati.","desc":"La big band si regge su due poli: la <strong>sezione ritmica</strong> (batteria, contrabbasso/basso, pianoforte, chitarra) fornisce senza sosta swing e armonia, mentre i <strong>fiati</strong> (5 sassofoni, 4 tromboni, 4 trombe) si scambiano accordi ampi (come i <em>drop-2</em>) in un vivace botta e risposta.","demos":[{"label":"Big band (walking bass + sezione fiati)","ensembleKey":"ens-bigband"}]},{"name":"Band moderna di pop, rock & funk","tag":"Corsie di frequenza ben definite","tagClass":"tag-peach","range":"Dalla base di sub-basso all’aria della presenza vocale","tuning":"Pocket serrato tra grancassa e basso","role":"Groove solido, ritornelli memorabili e risalto della voce","earTip":"Grancassa e basso saldano il fondo, il rullante scandisce 2 e 4, tastiere e chitarre riempiono i medi lasciando aria alla voce.","desc":"<strong>Grancassa + basso elettrico (o 808)</strong> sigillano le fondamenta gravi (40–250 Hz). <strong>Rullante &amp; hi-hat</strong> scolpiscono la cornice ritmica. <strong>Chitarre, tastiere o synth</strong> vestono i medi (300 Hz – 3 kHz) ritraendosi leggermente nelle strofe per lasciare respirare la <strong>voce principale</strong> (1–4 kHz).","demos":[{"label":"Groove di band (batteria + basso + piano)","ensembleKey":"ens-rockband"}]},{"name":"Coro & ensemble vocale (SATB)","tag":"Le voci come strumento","tagClass":"tag-lilac","range":"Dal basso Mi2 al soprano Do6 (SATB)","tuning":"Intonazione giusta flessibile senza tasti fissi","role":"Fusione pura degli accordi, testo e calore umano","earTip":"Fusione omogenea di soprano, contralto, tenore e basso: a cappella gli accordi risuonano spesso più puri e luminosi di una tastiera.","desc":"Un coro misto si divide come un quartetto d’archi in quattro registri (<strong>soprano, contralto, tenore, basso</strong>). Poiché la voce umana può affinare ogni altezza senza gradini, terze e quinte pure si incastrano senza battimenti: un effetto chiarissimo nel canto a cappella e nel barbershop.","demos":[{"label":"Coro SATB (dal basso al soprano)","ensembleKey":"ens-choir"}]}],"extraBox":{"heading":"Regole d’oro per un suono d’insieme trasparente","facts":[{"title":"A ognuno il proprio piano di frequenza","text":"Se basso, mano sinistra del pianoforte e trombone suonano insieme accordi fitti sotto i 150 Hz, il suono si impasta subito. Un buon arrangiamento distribuisce in modo ordinato bassi, medi e acuti."},{"title":"Domanda e risposta (call & response)","text":"Invece di suonare tutti insieme, i gruppi si danno il cambio: mentre la voce canta la melodia i fiati tacciono, e nelle pause entra il riff."},{"title":"Disposizione sul palco & panorama stereo","text":"In sala da concerto gli archi più delicati siedono davanti e ottoni e percussioni dietro; in studio il panorama stereo distribuisce gli strumenti tra sinistra, centro e destra."}]}}};
const MODES_ENCYCLOPEDIA_IT = [{"id":"lydian","name":"Lidio","family":"major","familyLabel":"Famiglia maggiore","brightness":"1 / 7 • Radioso & aereo","badgeClass":"badge-peach","rootLabel":"Do","stammton":"4° modo della scala maggiore (come Do maggiore partendo da Fa)","formula":"1 · 2 · 3 · ♯4 · 5 · 6 · 7","steps":"T – T – T – ½T – T – T – ½T","charNote":"Quarta aumentata (♯4, es. Fa♯ su Do)","vamp":"I – II (Do – Re)","desc":"Il più luminoso dei sette modi diatonici. Alzare il 4° grado a ♯4 elimina lo sfregamento di semitono con la terza maggiore, donando al lidio la sua leggerezza onirica, sospesa e cinematografica.","usage":"<strong>Uso musicale:</strong> Amatissimo al cinema per stupore e fantascienza (John Williams <em>E.T.</em>, sigla de <em>I Simpson</em>, Danny Elfman), nel rock strumentale (Joe Satriani, Steve Vai) e sugli accordi sospesi Maj7(♯11) del jazz.","notes":"C4,D4,E4,F#4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["D3","F#4","A4"]]},{"id":"ionian","name":"Ionico (maggiore)","family":"major","familyLabel":"Famiglia maggiore","brightness":"2 / 7 • Equilibrato & nitido","badgeClass":"badge-sage","rootLabel":"Do","stammton":"1° modo: la nostra scala maggiore naturale (Do maggiore)","formula":"1 · 2 · 3 · 4 · 5 · 6 · 7","steps":"T – T – ½T – T – T – T – ½T","charNote":"Quarta giusta (4) + sensibile netta (7 → 1)","vamp":"I – IV – V – I","desc":"Il modo maggiore classico. Il tritono tra il 4° e il 7° grado risolve con chiarezza verso tonica e terza, creando stabilità, nitidezza e un senso di risoluzione universale.","usage":"<strong>Uso musicale:</strong> Il pilastro dell’armonia tonale occidentale, delle sinfonie classiche, dei ritornelli pop luminosi e delle canzoni folk in cui regnano gioia e immediatezza.","notes":"C4,D4,E4,F4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["F3","A4","C5"],["G3","B4","D5"],["C3","E4","G4"]]},{"id":"mixolydian","name":"Misolidio","family":"major","familyLabel":"Famiglia maggiore","brightness":"3 / 7 • Terreno & spigliato","badgeClass":"badge-peach","rootLabel":"Do","stammton":"5° modo della scala maggiore (come Do maggiore partendo da Sol)","formula":"1 · 2 · 3 · 4 · 5 · 6 · ♭7","steps":"T – T – ½T – T – T – ½T – T","charNote":"Settima minore (♭7, es. Si♭ su Do)","vamp":"I – ♭VII (Do – Si♭)","desc":"Un modo maggiore che scambia la sensibile classica con una ♭7 rilassata, regalandogli all’istante una tinta blues, rock e sicura di sé.","usage":"<strong>Uso musicale:</strong> Re del classic rock, del funk, del folk celtico e del reggae (The Beatles <em>Norwegian Wood</em>, AC/DC, Deep Purple), e scala d’elezione nel jazz sugli accordi di settima di dominante (V7).","notes":"C4,D4,E4,F4,G4,A4,Bb4,C5","vampChords":[["C3","E4","G4"],["Bb3","D4","F4"]]},{"id":"dorian","name":"Dorico","family":"minor","familyLabel":"Famiglia minore","brightness":"4 / 7 • Vellutato & groovy","badgeClass":"badge-lilac","rootLabel":"Do","stammton":"2° modo della scala maggiore (come Do maggiore partendo da Re)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · ♭7","steps":"T – ½T – T – T – T – ½T – T","charNote":"Sesta maggiore naturale in minore (♮6, es. La su Do)","vamp":"i – IV (Do m – Fa)","desc":"Proprio al centro dello spettro di luminosità: una terza minore e una 7ª minore illuminate da una 6ª maggiore piena d’anima (♮6). Elegante, fluido, mai lacrimoso: puro movimento.","usage":"<strong>Uso musicale:</strong> Campione indiscusso del funk, del soul, del jazz modale e del rock (Miles Davis <em>So What</em>, Santana <em>Oye Cómo Va</em>, Daft Punk <em>Get Lucky</em>, Pink Floyd) e delle melodie celtiche.","notes":"C4,D4,Eb4,F4,G4,A4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["F3","A4","C5"]]},{"id":"aeolian","name":"Eolio (minore naturale)","family":"minor","familyLabel":"Famiglia minore","brightness":"5 / 7 • Profondo & malinconico","badgeClass":"badge-sage","rootLabel":"Do","stammton":"6° modo della scala maggiore (come Do maggiore partendo da La)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"T – ½T – T – T – ½T – T – T","charNote":"Sesta minore (♭6, es. La♭) + settima minore (♭7)","vamp":"i – ♭VI – ♭VII (Do m – La♭ – Si♭)","desc":"Il minore naturale. Abbassare la 6ª a un semitono sopra la quinta (♭6) sprigiona pathos, respiro drammatico e tenera nostalgia.","usage":"<strong>Uso musicale:</strong> Onnipresente nelle ballate rock, nel pop in minore (Adele, <em>All Along the Watchtower</em>), nell’R&amp;B e nei trailer epici. A differenza della ♮6 dorica, la ♭6 sospira dolcemente verso la quinta.","notes":"C4,D4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Ab3","C4","Eb4"],["Bb3","D4","F4"]]},{"id":"phrygian","name":"Frigio","family":"minor","familyLabel":"Famiglia minore","brightness":"6 / 7 • Scuro & ipnotico","badgeClass":"badge-lilac","rootLabel":"Do","stammton":"3° modo della scala maggiore (come Do maggiore partendo da Mi)","formula":"1 · ♭2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"½T – T – T – T – ½T – T – T","charNote":"Seconda minore subito sopra la tonica (♭2, es. Re♭ → Do)","vamp":"i – ♭II (Do m – Re♭)","desc":"Collocare una frizione di un solo semitono sopra la tonica crea all’istante mistero e una sfumatura ispano-orientale. Quella ♭2 si inclina in modo irresistibile verso la fondamentale.","usage":"<strong>Uso musicale:</strong> L’anima del flamenco (spesso con terza maggiore nel <em>frigio dominante</em>), del metal e del djent (Metallica), della trap cupa e dei thriller ad alta tensione.","notes":"C4,Db4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Db3","F4","Ab4"]]},{"id":"locrian","name":"Locrio","family":"minor","familyLabel":"Famiglia minore","brightness":"7 / 7 • Diminuito & instabile","badgeClass":"badge-lilac","rootLabel":"Do","stammton":"7° modo della scala maggiore (come Do maggiore partendo da Si)","formula":"1 · ♭2 · ♭3 · 4 · ♭5 · ♭6 · ♭7","steps":"½T – T – T – ½T – T – T – T","charNote":"Quinta diminuita (♭5, es. Sol♭) + ♭2","vamp":"iø7 – ♭II (Do m7♭5 – Re♭)","desc":"L’unico modo diatonico privo di una quinta giusta stabile sulla propria fondamentale. Al suo posto, la stessa triade di tonica è diminuita / semidiminuita (m7♭5), carica di inquietudine.","usage":"<strong>Uso musicale:</strong> Raro come tonalità di un intero brano (es. Björk <em>Army of Me</em>, progressive metal), ma indispensabile nel jazz sugli accordi semidiminuiti (iiø7 nei ii–V–i minori) e nelle scene di tensione.","notes":"C4,Db4,Eb4,F4,Gb4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","Gb4","Bb4"],["Db3","F4","Ab4"]]},{"id":"harmonic-minor","name":"Minore armonica (variante extra)","family":"variant","familyLabel":"Variante minore","brightness":"Drammatica • classica, neoclassica & orientale","badgeClass":"badge-peach","rootLabel":"Do","stammton":"Minore naturale con il 7° grado alterato a sensibile (♭7 → 7)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · 7","steps":"T – ½T – T – T – ½T – 1½ – ½T","charNote":"Sensibile (settima maggiore, 7) + salto di seconda aumentata (♭6 → 7, 3 semitoni!)","vamp":"i – V7 (Do m – Sol7)","desc":"Unisce la cupa ♭6 dell’eolio a una brillante sensibile maggiore (7). Tra le due si apre un salto espressivo di 3 semitoni che evoca subito il dramma barocco, il tango o la fioritura orientale.","usage":"<strong>Uso musicale:</strong> Offre alle tonalità minori una vera dominante maggiore V7 (Bach, Mozart, flamenco, metal neoclassico alla Yngwie Malmsteen). Il suo 5° modo genera il <em>frigio dominante</em>.","notes":"C4,D4,Eb4,F4,G4,Ab4,B4,C5","vampChords":[["C3","Eb4","G4"],["G3","B4","D5","F5"]]},{"id":"melodic-minor","name":"Minore melodica (minore jazz)","family":"variant","familyLabel":"Variante minore","brightness":"Raffinata • cinema noir, jazz moderno & fusion","badgeClass":"badge-sage","rootLabel":"Do","stammton":"Identica alla maggiore, con la sola terza abbassata (♭3)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · 7","steps":"T – ½T – T – T – T – T – ½T","charNote":"♭3 unita alla 6ª maggiore (♮6) e alla sensibile (7)","vamp":"imMaj7 – IV7 (Do mMaj7 – Fa7)","desc":"In origine veniva usata in senso ascendente per addolcire l’ampio salto della minore armonica (per poi scendere in minore naturale). Il jazz moderno mantiene questa forma innalzata in entrambe le direzioni come universo armonico autonomo.","usage":"<strong>Uso musicale:</strong> Quella tinta misteriosa da cinema noir (mMaj7) e scala madre di colori chiave del jazz come il lidio dominante (4° modo) o la scala alterata (7° modo).","notes":"C4,D4,Eb4,F4,G4,A4,B4,C5","vampChords":[["C3","Eb4","G4","B4"],["F3","A4","C5","Eb5"]]}];
const KEYS_CIRCLE_DATA_IT = [{"id":"key-0","group":"neutral","sigBadge":"0 alterazioni","majorName":"Do maggiore","minorName":"La minore","rootMidi":60,"minorMidi":57,"accidentalList":"Nessun diesis né bemolle (solo tasti bianchi)","chords":"I Do · ii Rem · iii Mim · IV Fa · V Sol · vi Lam · vii° Si°","instrumentTip":"Punto di partenza classico al pianoforte, al flauto dolce e nel riscaldamento vocale"},{"id":"key-1s","group":"sharp","sigBadge":"1 ♯","majorName":"Sol maggiore","minorName":"Mi minore","rootMidi":55,"minorMidi":52,"accidentalList":"1♯: Fa♯ (sensibile verso Sol)","chords":"I Sol · ii Lam · iii Sim · IV Do · V Re · vi Mim · vii° Fa♯°","instrumentTip":"Amatissima dagli archi (corde a vuoto Sol/Re/La/Mi) e dalla chitarra acustica"},{"id":"key-2s","group":"sharp","sigBadge":"2 ♯","majorName":"Re maggiore","minorName":"Si minore","rootMidi":62,"minorMidi":59,"accidentalList":"2♯: Fa♯, Do♯","chords":"I Re · ii Mim · iii Fa♯m · IV Sol · V La · vi Sim · vii° Do♯°","instrumentTip":"Tonalità orchestrale brillante e festosa (trombe barocche, violino, violoncello)"},{"id":"key-3s","group":"sharp","sigBadge":"3 ♯","majorName":"La maggiore","minorName":"Fa♯ minore","rootMidi":57,"minorMidi":54,"accidentalList":"3♯: Fa♯, Do♯, Sol♯","chords":"I La · ii Sim · iii Do♯m · IV Re · V Mi · vi Fa♯m · vii° Sol♯°","instrumentTip":"Aperta, radiosa e scorrevole sia sulla chitarra sia sugli archi"},{"id":"key-4s","group":"sharp","sigBadge":"4 ♯","majorName":"Mi maggiore","minorName":"Do♯ minore","rootMidi":64,"minorMidi":61,"accidentalList":"4♯: Fa♯, Do♯, Sol♯, Re♯","chords":"I Mi · ii Fa♯m · iii Sol♯m · IV La · V Si · vi Do♯m · vii° Re♯°","instrumentTip":"Firma inconfondibile della chitarra elettrica, del blues e del rock (corda grave di Mi a vuoto)"},{"id":"key-5s","group":"sharp","sigBadge":"5 ♯ / 7 ♭","majorName":"Si maggiore (= Do♭ maggiore)","minorName":"Sol♯ minore (= La♭ minore)","rootMidi":59,"minorMidi":56,"accidentalList":"5♯: Fa♯, Do♯, Sol♯, Re♯, La♯ (enarmonica di Do♭ maggiore con 7♭)","chords":"I Si · ii Do♯m · iii Re♯m · IV Mi · V Fa♯ · vi Sol♯m · vii° La♯°","instrumentTip":"Sorprendentemente comoda al pianoforte, perché tutti i 5 tasti neri seguono la forma della mano"},{"id":"key-6","group":"sharp","sigBadge":"6 ♯ / 6 ♭","majorName":"Fa♯ maggiore / Sol♭ maggiore","minorName":"Re♯ minore / Mi♭ minore","rootMidi":54,"minorMidi":51,"accidentalList":"6♯ (Fa♯, Do♯, Sol♯, Re♯, La♯, Mi♯) o 6♭ (Si♭, Mi♭, La♭, Re♭, Sol♭, Do♭)","chords":"I Fa♯/Sol♭ · ii Sol♯m/La♭m · iii La♯m/Si♭m · IV Si/Do♭ · V Do♯/Re♭ · vi Re♯m/Mi♭m · vii° Mi♯°/Fa°","instrumentTip":"Esattamente sul lato opposto di Do maggiore nel circolo (polo del tritono!). Crocevia enarmonico"},{"id":"key-5f","group":"flat","sigBadge":"5 ♭ / 7 ♯","majorName":"Re♭ maggiore (= Do♯ maggiore)","minorName":"Si♭ minore (= La♯ minore)","rootMidi":61,"minorMidi":58,"accidentalList":"5♭: Si♭, Mi♭, La♭, Re♭, Sol♭ (enarmonica di Do♯ maggiore con 7♯)","chords":"I Re♭ · ii Mi♭m · iii Fam · IV Sol♭ · V La♭ · vi Si♭m · vii° Do°","instrumentTip":"Molto amata nel pianoforte romantico, nel soul e nelle ballad jazz (vellutata sotto i tasti neri)"},{"id":"key-4f","group":"flat","sigBadge":"4 ♭","majorName":"La♭ maggiore","minorName":"Fa minore","rootMidi":56,"minorMidi":53,"accidentalList":"4♭: Si♭, Mi♭, La♭, Re♭","chords":"I La♭ · ii Si♭m · iii Dom · IV Re♭ · V Mi♭ · vi Fam · vii° Sol°","instrumentTip":"Grande protagonista degli standard jazz, delle armonie per fiati e delle ballad R&B/pop"},{"id":"key-3f","group":"flat","sigBadge":"3 ♭","majorName":"Mi♭ maggiore","minorName":"Do minore","rootMidi":63,"minorMidi":60,"accidentalList":"3♭: Si♭, Mi♭, La♭","chords":"I Mi♭ · ii Fam · iii Solm · IV La♭ · V Si♭ · vi Dom · vii° Re°","instrumentTip":"Tonalità sinfonica eroica (l’Eroica di Beethoven); ideale per sax contralto e ottoni"},{"id":"key-2f","group":"flat","sigBadge":"2 ♭","majorName":"Si♭ maggiore","minorName":"Sol minore","rootMidi":58,"minorMidi":55,"accidentalList":"2♭: Si♭, Mi♭","chords":"I Si♭ · ii Dom · iii Rem · IV Mi♭ · V Fa · vi Solm · vii° La°","instrumentTip":"Tonalità regina del jazz, delle big band, delle bande musicali e di trombe e clarinetti in Si♭"},{"id":"key-1f","group":"flat","sigBadge":"1 ♭","majorName":"Fa maggiore","minorName":"Re minore","rootMidi":53,"minorMidi":62,"accidentalList":"1♭: Si♭ (il Si♮ scende a Si♭)","chords":"I Fa · ii Solm · iii Lam · IV Si♭ · V Do · vi Rem · vii° Mi°","instrumentTip":"Risonanza morbida e pastorale; registro naturale e comodo per corni, flauti e cori"}];
const CIRCLE_OF_FIFTHS_IT_DATA = {"C":{"sig":"0 alterazioni","major":"Do maggiore","minor":"La minore","enharmonic":"","acc":"Nessun diesis né bemolle (solo i tasti bianchi del pianoforte)","trick":"Punto zero a ore 12 del circolo: tutte le note naturali fanno da riferimento.","vibe":"Aperta e neutra: ideale per iniziare, per il coro e per la lettura."},"G":{"sig":"1 diesis (♯)","major":"Sol maggiore","minor":"Mi minore","enharmonic":"","acc":"1♯: Fa♯ (sensibile verso Sol)","trick":"Ultimo diesis (Fa♯) + 1 semitono sopra = Sol maggiore.","vibe":"Aperta e risonante sulla chitarra acustica, sugli archi e nel folk/pop."},"D":{"sig":"2 diesis (♯)","major":"Re maggiore","minor":"Si minore","enharmonic":"","acc":"2♯: Fa♯, Do♯","trick":"Ultimo diesis = Do♯ → un semitono sopra = Re maggiore.","vibe":"Tonalità brillante per archi, rock e orchestra."},"A":{"sig":"3 diesis (♯)","major":"La maggiore","minor":"Fa♯ minore","enharmonic":"","acc":"3♯: Fa♯, Do♯, Sol♯","trick":"Ultimo diesis = Sol♯ → un semitono sopra = La maggiore.","vibe":"Calda e luminosa su chitarra, violino e voce."},"E":{"sig":"4 diesis (♯)","major":"Mi maggiore","minor":"Do♯ minore","enharmonic":"","acc":"4♯: Fa♯, Do♯, Sol♯, Re♯","trick":"Ultimo diesis = Re♯ → un semitono sopra = Mi maggiore.","vibe":"Il regno della chitarra elettrica, del blues e del rock classico."},"B":{"sig":"5 diesis (♯) / 7♭","major":"Si maggiore","minor":"Sol♯ minore","enharmonic":"Enarmonica: Do♭ maggiore (7♭) / La♭ minore","acc":"5♯: Fa♯, Do♯, Sol♯, Re♯, La♯","trick":"Ultimo diesis = La♯ → un semitono sopra = Si maggiore.","vibe":"Cade con grande naturalezza sotto le dita al pianoforte (usa tutti i 5 tasti neri)."},"F#":{"sig":"6 diesis / 6 bemolli","major":"Fa♯ maggiore","minor":"Re♯ / Mi♭ minore","enharmonic":"Ponte enarmonico a ore 6: Fa♯ maggiore (6♯) suona esattamente come Sol♭ maggiore (6♭: Sol♭–La♭–Si♭–Do♭–Re♭–Mi♭–Fa).","acc":"6♯: Fa♯, Do♯, Sol♯, Re♯, La♯, Mi♯  (o 6♭: Si♭, Mi♭, La♭, Re♭, Sol♭, Do♭)","trick":"Esattamente di fronte a Do maggiore (polo del tritono!): da qui in poi i bemolli sono spesso più comodi da leggere.","vibe":"Colore ricco e cangiante, molto apprezzato nel gospel, nell’R&B e nell’impressionismo."},"Db":{"sig":"5 bemolli (♭) / 7♯","major":"Re♭ maggiore","minor":"Si♭ minore","enharmonic":"Enarmonica: Do♯ maggiore (7♯) / La♯ minore","acc":"5♭: Si♭, Mi♭, La♭, Re♭, Sol♭","trick":"Il penultimo bemolle è Re♭ → Re♭ maggiore!","vibe":"Timbro vellutato e romantico, adorato dai pianisti jazz e nelle ballad."},"Ab":{"sig":"4 bemolli (♭)","major":"La♭ maggiore","minor":"Fa minore","enharmonic":"","acc":"4♭: Si♭, Mi♭, La♭, Re♭","trick":"Penultimo bemolle = La♭ → La♭ maggiore.","vibe":"Morbida e ampia: un grande classico degli standard jazz, del soul e delle armonie per fiati."},"Eb":{"sig":"3 bemolli (♭)","major":"Mi♭ maggiore","minor":"Do minore","enharmonic":"","acc":"3♭: Si♭, Mi♭, La♭","trick":"Penultimo bemolle = Mi♭ → Mi♭ maggiore.","vibe":"Tonalità nobile ed eroica per gli ottoni, il sax contralto e la sinfonia."},"Bb":{"sig":"2 bemolli (♭)","major":"Si♭ maggiore","minor":"Sol minore","enharmonic":"","acc":"2♭: Si♭, Mi♭","trick":"Penultimo bemolle = Si♭ → Si♭ maggiore.","vibe":"La tonalità regina di big band, tromba, clarinetto e jazz moderno."},"F":{"sig":"1 bemolle (♭)","major":"Fa maggiore","minor":"Re minore","enharmonic":"","acc":"1♭: Si♭ (il Si naturale scende a Si♭)","trick":"L’unica da ricordare direttamente: un solo bemolle in chiave è sempre Fa maggiore.","vibe":"Tonalità calda e pastorale, amata da cori, corni e ballate folk."}};
const CIRCLE_ROLES_IT = {"major":{"I":"Tonica","ii":"Sopratonica","iii":"Mediante","IV":"Sottodom.","V":"Dominante","V7":"Dom. 7ª","vi":"Relativa min.","vii°":"Sensibile dim."},"minor":{"i":"Tonica min.","ii°":"Diminuito","III":"Relativa magg.","iv":"Sottodom. min.","v":"Dom. naturale","V7":"Dom. arm. 7","VI":"Sopradominante","VII":"Sottotonica"}};
registerKnowledgeBundle("it",{"data":{"intervalEncyclopedia":INTERVAL_ENCYCLOPEDIA_IT,"cadenceEncyclopedia":CADENCE_ENCYCLOPEDIA_IT,"cadencesReferenceCopy":CADENCES_REFERENCE_COPY_IT,"chordsEncyclopedia":CHORDS_ENCYCLOPEDIA_IT,"chordsReferenceCopy":CHORDS_REFERENCE_COPY_IT,"productionReferenceCopy":PRODUCTION_REFERENCE_COPY_IT,"melodyReferenceCopy":MELODY_REFERENCE_COPY_IT,"counterpointReferenceCopy":COUNTERPOINT_REFERENCE_COPY_IT,"intonationReferenceCopy":INTONATION_REFERENCE_COPY_IT,"tablatureReferenceCopy":TABLATURE_REFERENCE_COPY_IT,"solfegeSteps":SOLFEGE_STEPS_IT,"solfegeStepsMinor":SOLFEGE_STEPS_MINOR_IT,"knowledgeArticles":KNOWLEDGE_ARTICLES_IT,"physicsWaveExplanations":PHYSICS_WAVE_EXPLANATIONS_IT,"physicsOvertones":PHYSICS_OVERTONES_IT,"categoryHelpGuides":CATEGORY_HELP_GUIDES_IT,"rhythmInstruments":RHYTHM_INSTRUMENTS_DATA_IT,"instrumentModules":INSTRUMENT_MODULES_DATA_IT,"modesEncyclopedia":MODES_ENCYCLOPEDIA_IT,"keysCircleData":KEYS_CIRCLE_DATA_IT},"renderers":{"arranging":renderArrangingReferenceHTML_IT,"circleOfFifthsTheory":renderCircleOfFifthsTheoryHTML_IT,"instrumentModule":renderInstrumentModuleHTML_IT,"intervalNamingGuide":getIntervalNamingGuideHTML_IT,"keys":renderKeysReferenceHTML_IT,"modes":renderModesReferenceHTML_IT,"notation":renderNotationReferenceHTML_IT,"physics":renderPhysicsReferenceHTML_IT,"rhythmInstruments":renderRhythmInstrumentsHTML_IT,"rhythm":renderRhythmReferenceHTML_IT,"singAndPlay":renderSingAndPlayReferenceHTML_IT,"vocals":renderVocalsReferenceHTML_IT},"circleData":CIRCLE_OF_FIFTHS_IT_DATA,"circleRoles":CIRCLE_ROLES_IT});
