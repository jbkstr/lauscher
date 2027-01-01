// Lauscher • Wissen (fr) – erzeugt von scripts/build-knowledge.py
// Quelle: knowledge/ – nie von Hand bearbeiten!
"use strict";
function renderArrangingReferenceHTML_FR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Qu’est-ce que l’arrangement ?</span>
        <span class="k-ratio-chip">Esquisse → Œuvre complète</span>
      </div>
      <h4>L’art de transformer une idée musicale en univers sonore vivant</h4>
      <p>
        Si la <strong>composition</strong> est le plan d’une chanson (mélodie, accords de base et paroles), l’<strong>arrangement</strong> en est toute l’architecture, la mise en lumière et la palette de couleurs : <em>Qui joue quoi, à quel moment, dans quelle octave, avec quel rythme, quelle dynamique et quel timbre ?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Instrumentation &amp; Timbres</strong>
          Choisir quels instruments ou voix portent la mélodie, la basse, le tapis harmonique et le rythme — et comment leurs timbres se marient.
        </div>
        <div class="physics-fact-item">
          <strong>Forme &amp; Dramaturgie</strong>
          Construire l’arc émotionnel depuis une intro intime jusqu’au refrain, au pont et au final.
        </div>
        <div class="physics-fact-item">
          <strong>Registres &amp; Voicings</strong>
          Répartir les notes du grave profond aux aigus cristallins pour que chaque instrument respire sans brouiller l’ensemble.
        </div>
        <div class="physics-fact-item">
          <strong>Dialogue, Texture &amp; Silences</strong>
          Décider quand tout le monde joue (<em>tutti</em>), quand un instrument répond dans les silences du chant et quand le vide crée le frisson.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Rôle &amp; Utilisations</span>
        <span class="k-ratio-chip">Pourquoi arranger ?</span>
      </div>
      <h4>À quoi sert un arrangement — et quand l’utilise-t-on ?</h4>
      <p>
        Une même chanson aux quatre mêmes accords peut devenir une <strong>ballade piano intimiste</strong>, un <strong>morceau funk entraînant</strong>, un <strong>chœur a cappella à quatre voix</strong> ou une <strong>fresque orchestrale de film</strong> :
      </p>
      <ul class="article-steps-list">
        <li><strong>1. Guider l’attention de l’oreille :</strong> L’oreille humaine ne suit consciemment que <strong>2 à 3 plans sonores simultanés</strong>. Un bon arrangement dégage le registre médium pour la voix ou la mélodie principale.</li>
        <li><strong>2. Traduire l’émotion et le style :</strong> Des nappes de cordes apportent chaleur et ampleur, des cuivres brefs donnent de l’impact, une guitare acoustique crée la proximité.</li>
        <li><strong>3. Éviter la fatigue auditive :</strong> Si tous les instruments jouent dès la première mesure, l’oreille sature vite. Ajouter et retirer des couches garde chaque couplet et refrain captivant.</li>
        <li><strong>4. Adapter la musique à un ensemble réel :</strong> Groupe, quatuor à cordes, chœur SATB, big band ou piano solo — l’arrangement ajuste l’écriture aux tessitures et aux musiciens présents.</li>
        <li><strong>5. Soigner les transitions :</strong> Relances de batterie, marches de basse, crescendos et pauses franches (<em>breaks</em>) relient les parties avec fluidité.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Les 4 plans sonores</span>
        <span class="k-ratio-chip">Répartition des rôles</span>
      </div>
      <h4>Les 4 couches fondamentales d’un arrangement limpide</h4>
      <ul class="k-physics-list">
        <li><strong>1. Premier plan (Lead / Mélodie) :</strong> Voix ou instrument soliste qui raconte l’histoire principale.</li>
        <li><strong>2. Fondation (Basse &amp; Groove) :</strong> La basse pose la fondamentale harmonique tandis que la batterie et les percussions ancrent la pulsation.</li>
        <li><strong>3. Tapis harmonique (Pad &amp; Comping) :</strong> Cordes tenues, chœurs, orgue ou accords rythmiques de guitare/piano au centre du spectre.</li>
        <li><strong>4. Contre-chant &amp; Ornements (Fills) :</strong> Petites réponses mélodiques placées précisément lorsque la mélodie principale reprend son souffle.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Esquisse nue (mélodie &amp; basse)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. Arrangement complet à 4 couches</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Registres &amp; Voicings</span>
        <span class="k-ratio-chip">Clarté vs Boue sonore</span>
      </div>
      <h4>Pourquoi certains arrangements sonnent limpides — et d’autres confus</h4>
      <ul class="k-physics-list">
        <li><strong>La loi des harmoniques (Large en bas, serré en haut) :</strong> Sous <code>Do3 (C3)</code>, les tierces serrées brouillent le grave (<em>Low-Interval Limit</em>). Réserve le grave aux fondamentales, quintes et octaves, et place tierces, septièmes et extensions dans le médium et l’aigu.</li>
        <li><strong>Position serrée vs Position ouverte (Drop-2) :</strong> Baisser d’une octave la deuxième note depuis le haut d’un accord serré ouvre immédiatement l’espace sonore.</li>
        <li><strong>Complémentarité rythmique :</strong> Associe des valeurs longues (nappes) à des motifs courts et précis pour éviter le masquage.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Confus : Tierces serrées dans le grave</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Limpide : Voicing ouvert bien étagé</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Dynamique &amp; Dialogue</span>
        <span class="k-ratio-chip">Call &amp; Response • Drop</span>
      </div>
      <h4>Maintenir l’intérêt d’un bout à l’autre du morceau</h4>
      <ul class="article-steps-list">
        <li><strong>Call &amp; Response (Question / Réponse) :</strong> L’accompagnement répond dans les silences de la voix principale.</li>
        <li><strong>Mouvement contraire &amp; Contre-chant :</strong> Une seconde ligne mélodique descend quand la mélodie monte, ou bouge pendant une note tenue.</li>
        <li><strong>La force du retrait (Le « Drop ») :</strong> Retirer soudainement presque tous les instruments pendant une mesure crée souvent plus d’impact que d’en ajouter.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Call &amp; Response (question / réponse)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Contrepoint en mouvement contraire</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Réharmonisation &amp; Liste de contrôle</span>
        <span class="k-ratio-chip">Mêmes notes, autre couleur</span>
      </div>
      <h4>Changer toute l’émotion sans modifier une seule note de la mélodie</h4>
      <p>
        La <strong>réharmonisation</strong> conserve la mélodie intacte tout en remplaçant les accords sous-jacents (par ex. <code>Fmaj7 – Fm6 – Am9</code> au lieu d’un simple <code>Do – Sol – Do</code>).
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Mélodie sur accords simples (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ Même mélodie réharmonisée façon cinéma</button>
      </div>
      <div class="k-meta-box">
        <div><strong>5 questions clés pour tes arrangements :</strong></div>
        <div>1. <strong>Qui a la parole ?</strong> Un seul élément principal à la fois au premier plan.</div>
        <div>2. <strong>Où sont les respirations ?</strong> Place les réponses dans les pauses du chant.</div>
        <div>3. <strong>Le grave est-il aéré ?</strong> Pas de tierces serrées sous <code>Do3 (C3)</code>.</div>
        <div>4. <strong>Couplet et refrain contrastent-ils vraiment ?</strong> Joue sur l’étendue des octaves et la densité.</div>
        <div>5. <strong>Le test du bouton Mute :</strong> Si couper une piste ne retire rien au morceau, donne-lui un vrai rôle ou supprime-la !</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">Vers Orchestres &amp; Groupes →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">Vers Cadences &amp; Harmonie →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">Vers Physique &amp; Harmoniques →</button>
      </div>
    </article>
  `;
}
function renderCircleOfFifthsTheoryHTML_FR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. L’idée clé</span>
        <span class="k-ratio-chip">3:2 • 12 Tonalités</span>
      </div>
      <h4>Qu’est-ce que le Cycle des quintes — et pourquoi un cercle ?</h4>
      <p>
        Juste après l’octave (<code>2:1</code>), la <strong>quinte juste (3:2)</strong> est le lien acoustique le plus puissant en musique. En montant de quinte en quinte depuis <strong>Do</strong> (<code>Do → Sol → Ré → La → Mi → Si → Fa♯…</code>), chaque pas élève une seule note pour former la sensible suivante — ajoutant <strong>un dièse (♯)</strong> dans le sens horaire. En descendant par quintes (soit en montant par <strong>quartes</strong> : <code>Do → Fa → Si♭ → Mi♭ → La♭ → Ré♭ → Sol♭</code>), la couleur s’adoucit à chaque pas et ajoute <strong>un bémol (♭)</strong> dans le sens antihoraire.
      </p>
      <p>
        Après 6 pas dans chaque sens, le côté des dièses et celui des bémols se rejoignent à <strong>6 heures (Fa♯ / Sol♭)</strong>, où, en tempérament égal, 6 dièses et 6 bémols tombent exactement sur les mêmes touches du piano. Après 12 quintes, tu reviens à Do (<strong>enharmonie</strong>). Au lieu de mémoriser 12 gammes isolées, tu tiens une seule boussole musicale !
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Sens horaire (+1 ♯) • Quintes montantes</h5>
          <p><code>Do → Sol → Ré → La → Mi → Si → Fa♯</code><br>L’éclat monte pas à pas. Ordre des dièses : <code>Fa♯ – Do♯ – Sol♯ – Ré♯ – La♯ – Mi♯</code> (<em>Fa – Do – Sol – Ré – La – Mi – Si</em>).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Sens antihoraire (+1 ♭) • Quartes montantes</h5>
          <p><code>Do → Fa → Si♭ → Mi♭ → La♭ → Ré♭ → Sol♭</code><br>La couleur se réchauffe et s’apaise. Ordre inversé des bémols : <code>Si♭ – Mi♭ – La♭ – Ré♭ – Sol♭ – Do♭</code> (<em>Si – Mi – La – Ré – Sol – Do – Fa</em>).</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. Mode d’emploi</span>
            <span class="k-ratio-chip">Logique horaire</span>
          </div>
          <h4>Lire et utiliser la roue en 20 secondes</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Cercle extérieur = Majeur, Cercle intérieur = Relatif mineur :</strong> Chaque part associe une tonalité majeure à son <strong>relatif mineur</strong> juste en dessous (<code>Do / Lam</code>, <code>Sol / Mim</code>, <code>Ré / Sim</code>…). Les deux partagent exactement les <em>7 mêmes notes et la même armure</em> — le mineur déplace simplement le centre 3 demi-tons plus bas (6e degré / <em>La</em>).</li>
          <li><strong>L’astuce instantanée pour les dièses :</strong> Regarde le <em>dernier dièse</em> à la clé et monte d’<strong>un demi-ton</strong> — c’est ta tonique majeure ! (ex. 2 dièses <code>Fa♯, Do♯</code> → un demi-ton au-dessus de <code>Do♯</code> = <strong>Ré majeur</strong>).</li>
          <li><strong>L’astuce instantanée pour les bémols :</strong> L’<em>avant-dernier bémol</em> à la clé nomme directement la tonalité majeure ! (ex. 3 bémols <code>Si♭, Mi♭, La♭</code> → l’avant-dernier est <strong>Mi♭ majeur</strong> ; seul <code>1♭ = Fa majeur</code> se retient tel quel).</li>
          <li><strong>Lire gauche, centre et droite comme une boussole :</strong> Toute case choisie vaut <code>I</code> (Tonique). Son voisin de gauche est toujours la <strong>Sous-dominante (IV)</strong> et son voisin de droite est toujours la <strong>Dominante (V)</strong> !</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. Un super-pouvoir musical</span>
            <span class="k-ratio-chip">Applications concrètes</span>
          </div>
          <h4>Qu’est-ce qui change dès que tu maîtrises le cycle ?</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. Carte instantanée des accords d’une tonalité</strong>
            Observe les 3 parts mises en lumière ci-dessus : la tonique et ses deux voisins immédiats regroupent les <strong>6 accords diatoniques principaux</strong> de la tonalité (<code>IV – I – V</code> à l’extérieur + <code>ii – vi – iii</code> à l’intérieur) ! Des milliers de tubes pop, rock et folk tiennent dans cette seule part de tarte.
          </div>
          <div class="physics-fact-item">
            <strong>2. Transposer sans calcul mental</strong>
            Trop aigu pour chanter ? Fais pivoter ce bloc de 3 parts autour de l’horloge : tous les rapports restent intacts (<code>I–V–vi–IV</code> en Do glisse d’un cran en <code>Sol–Ré–Mim–Do</code> ou à gauche en <code>Fa–Do–Rém–Si♭</code>).
          </div>
          <div class="physics-fact-item">
            <strong>3. Modulations douces &amp; Surprises</strong>
            Deux cases voisines ne diffèrent que d’<strong>une seule note</strong> (6 notes communes sur 7 !), offrant des modulations coulées entre couplet et refrain. Traverser le cercle en face (6 pas / triton) renouvelle presque toutes les notes pour un effet dramatique maximum.
          </div>
          <div class="physics-fact-item">
            <strong>4. Oreille harmonique &amp; Lecture accélérées</strong>
            Remarque comment les fondamentales des célèbres marches jazz/pop (<code>iii – vi – ii – V – I</code>) avancent <em>dans le sens antihoraire</em> cran après cran sur la roue (<code>Mi → La → Ré → Sol → Do</code>) ! Ton oreille anticipe géométriquement la fondamentale suivante.
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. Exercices pratiques</span>
            <span class="k-ratio-chip">Jouer &amp; Écouter</span>
          </div>
          <h4>4 façons concrètes de s’entraîner avec le Cycle</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Sortir du duo « Do &amp; Sol » :</strong> Prends n’importe quelle phrase, gamme ou grille et décale-la d’un cran horaire par jour (<code>Do → Sol → Ré → La</code>) ou dans les tonalités de vents (<code>Fa → Si♭ → Mi♭ → La♭</code>). En 12 jours, tu couvres tout le manche ou tout le clavier.</li>
          <li><strong>Écouter les marches de quintes (<code>vi–ii–V–I</code>) :</strong> Compte en reculant vers midi : chaque accord agit comme une mini-dominante attirée par la part suivante ! Lance l’écoute ci-dessous pour ressentir cette gravité magnétique en Do majeur.</li>
          <li><strong>Emprunter une couleur voisine (Dominantes secondaires) :</strong> En Do majeur, tu veux plus d’élan avant <code>Sol (V)</code> ? Emprunte le <code>Fa♯</code> du voisin de droite pour transformer le mineur <code>ii (Rém)</code> en un lumineux <strong>Ré7 (V/V)</strong> pointé droit vers Sol !</li>
          <li><strong>Opposer appel chaleureux et envol lumineux :</strong> Tourner à gauche sur la roue (<code>I → IV → ♭VII</code>) donne une assise soul et posée ; grimper à droite (<code>I → V → V/V</code>) insuffle élan et luminosité.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ Écouter la gravité du cycle (Lam–Rém–Sol7–Do)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ Écouter l’élan horaire (Do–Ré (V/V)–Sol–Do)</button>
        </div>
      </div>
    </details>
  `;
}
function renderInstrumentModuleHTML_FR(refKey) {
  const mod = INSTRUMENT_MODULES_DATA_FR[refKey];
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
        <span class="inst-meta-pill">Étendue : ${item.range}</span>
        <span class="inst-meta-pill">${item.tuning}</span>
      </div>
      <p><strong>Rôle :</strong> ${item.role}</p>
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
        <span class="k-card-tag tag-lilac">Technique &amp; Conseils d’écoute</span>
        <span class="k-ratio-chip">Approfondissement</span>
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
function getIntervalNamingGuideHTML_FR() {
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
}
function renderKeysReferenceHTML_FR(circleFilter = "all") {
  const list = KEYS_CIRCLE_DATA_FR.filter(k => circleFilter === "all" || k.group === circleFilter);

  const theoryIntro = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Notion de base</span>
        <span class="k-ratio-chip">Tonalité &amp; Armures</span>
      </div>
      <h4>Gamme vs Tonalité : qu’est-ce qui fait vraiment une tonalité ?</h4>
      <p>
        Une <strong>gamme</strong> n’est qu’une liste ordonnée de hauteurs (ex. Do–Ré–Mi–Fa–Sol–La–Si–Do). Une <strong>tonalité</strong> décrit tout le <em>système de gravité magnétique</em> autour d’un foyer : elle fixe le point de repos (<strong>Tonique / Fondamentale</strong>), la couleur (<strong>Majeur</strong> lumineux vs <strong>Mineur</strong> profond) et les altérations permanentes à la clé via l’<strong>armure</strong> (♯ ou ♭).
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Pourquoi existe-t-il des armures ?</strong>
          Chaque gamme majeure exige exactement le même schéma d’écarts : <code>T – T – ½T – T – T – T – ½T</code> (demi-tons entre 3–4 et 7–8). En partant de <code>Sol</code> au lieu de Do, le 7e degré (<code>Fa</code>) est trop bas — il faut l’élever en <code>Fa♯</code> pour retrouver la sensible !
        </div>
        <div class="physics-fact-item">
          <strong>Armure à la clé vs Altération accidentelle</strong>
          L’<strong>armure</strong> placée juste à côté de la clé s’applique à tout le morceau. Une <strong>altération accidentelle</strong> au milieu d’une mesure ne vaut que jusqu’à la barre de mesure suivante pour une nuance passagère.
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>Explorer à l’œil &amp; à l’oreille :</strong> Ouvre la roue interactive du Cycle des quintes avec accords et modulations en direct.</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Ouvrir le Cycle des quintes →</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Logique du Cycle des quintes</span>
        <span class="k-ratio-chip">3:2 → 12 Tonalités</span>
      </div>
      <h4>Pourquoi les 12 tonalités forment une horloge parfaite</h4>
      <p>
        Juste après l’octave (2:1), la <strong>Quinte juste (3:2)</strong> est le lien harmonique le plus fort en musique. Avance dans le sens horaire par quintes ascendantes (<code>Do → Sol → Ré → La → Mi → Si → Fa♯</code>) : chaque pas ajoute un nouveau <strong>dièse (♯)</strong>. Recule dans le sens antihoraire par quartes ascendantes (<code>Do → Fa → Si♭ → Mi♭ → La♭ → Ré♭ → Sol♭</code>) : chaque pas ajoute un nouveau <strong>bémol (♭)</strong>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Sens horaire : tonalités à dièses (♯)</h5>
          <p><strong>Ordre des tonalités :</strong> <em>Sol, Ré, La, Mi, Si, Fa♯</em>.<br><strong>Ordre des dièses :</strong> <code>Fa♯ – Do♯ – Sol♯ – Ré♯ – La♯ – Mi♯</code> (<em>Fa Do Sol Ré La Mi Si</em> — le dernier dièse est toujours la sensible, un demi-ton sous la tonique !).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Sens antihoraire : tonalités à bémols (♭)</h5>
          <p><strong>Ordre des tonalités :</strong> <em>Fa, Si♭, Mi♭, La♭, Ré♭, Sol♭</em>.<br><strong>Ordre des bémols :</strong> <code>Si♭ – Mi♭ – La♭ – Ré♭ – Sol♭ – Do♭</code> (<em>Si Mi La Ré Sol Do Fa</em>). Astuce : l’<strong>avant-dernier bémol</strong> nomme la tonalité majeure !</p>
        </div>
      </div>
      <p class="k-tip"><strong>Comma pythagoricien &amp; Enharmonie :</strong> Empiler 12 quintes pures 3:2 dépasse 7 octaves d’environ 23,5 cents (le <em>comma pythagoricien</em>). Le <strong>tempérament égal moderne</strong> répartit ce micro-écart sur les 12 quintes si bien que <code>Fa♯ majeur</code> (6♯) et <code>Sol♭ majeur</code> (6♭) coïncident exactement sur les mêmes touches du piano.</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. Atlas complet des 12 tonalités</h2>
    </div>

    <div class="k-filter-row" aria-label="Filtrer les tonalités par armure">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">Les 12 tonalités</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">Do / Lam (0 alt.)</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">Dièses (♯)</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">Bémols (♭)</button>
    </div>
  `;

  const keyCards = list.map(k => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${k.group === "neutral" ? "tag-sage" : k.group === "sharp" ? "tag-peach" : "tag-lilac"}">${k.sigBadge}</span>
        <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
      </div>
      <h4>${k.majorName} &amp; Relatif ${k.minorName}</h4>
      <p><strong>Armure :</strong> ${k.accidentalList}</p>
      <p><strong>Accords diatoniques :</strong> <code>${k.chords}</code></p>
      <p class="k-tip">${k.instrumentTip}</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ Cadence ${k.majorName.split(" ")[0]} maj.</button>
        <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName}</button>
      </div>
    </article>
  `).join("");

  const extraSections = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Les 3 visages du Mineur</span>
        <span class="k-ratio-chip">Pourquoi 3 gammes mineures</span>
      </div>
      <h4>Mineur naturel, harmonique &amp; mélodique (en La mineur)</h4>
      <p>
        Là où le majeur garde une forme unique, la musique en mineur utilise trois variantes complémentaires parce que le mineur naturel manque de sensible à un demi-ton sous la tonique (<code>Sol → La</code> fait un ton entier, moins incisif que <code>Sol♯ → La</code>) :
      </p>
      <ul class="k-physics-list">
        <li><strong>Mineur naturel (Éolien) :</strong> Reprend exactement l’armure de son relatif majeur (<code>La–Si–Do–Ré–Mi–Fa–Sol–La</code>). Folk, authentique et fluide.</li>
        <li><strong>Mineur harmonique :</strong> Rehausse le 7e degré (<code>Sol → Sol♯</code>) afin que le degré V devienne une vraie <strong>Dominante majeure (Mi7)</strong>. Laisse un intervalle expressif de 3 demi-tons entre <code>Fa</code> et <code>Sol♯</code>.</li>
        <li><strong>Mineur mélodique :</strong> Adoucit ce saut pour les chanteurs en haussant aussi le 6e degré à la montée (<code>Fa → Fa♯, Sol → Sol♯</code>) ; le classique redescend souvent en mineur naturel, tandis que le jazz conserve la forme relevée dans les deux sens.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ La mineur naturel</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ La mineur harmonique</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ La mineur mélodique</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Liens entre tonalités &amp; Modulations</span>
        <span class="k-ratio-chip">Changer de tonalité</span>
      </div>
      <h4>Comment les tonalités dialoguent &amp; modulent en douceur</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Ton relatif mineur / majeur (3 demi-tons d’écart)</strong>
          Partagent exactement les mêmes notes et la même armure : <code>Do majeur ↔ La mineur</code>, <code>Sol majeur ↔ Mi mineur</code>. Basculer d’un centre à l’autre paraît naturel et évident.
        </div>
        <div class="physics-fact-item">
          <strong>Ton homonyme majeur / mineur (Même tonique)</strong>
          Gardent la même tonique tout en inversant majeur et mineur : <code>Do majeur ↔ Do mineur</code> (3 bémols d’écart !). Offre des bascules théâtrales comme la célèbre « tierce picarde ».
        </div>
        <div class="physics-fact-item">
          <strong>Tonalités voisines (voisines du cycle)</strong>
          Les voisines à un cran horaire ou antihoraire (<code>Do majeur ↔ Sol</code> ou <code>Fa</code>) ne diffèrent que d’une seule note. Des accords pivots (comme <code>Lam</code>) assurent des transitions imperceptibles.
        </div>
        <div class="physics-fact-item">
          <strong>Médiantes chromatiques &amp; Modulation d’un ton</strong>
          Glisser d’une tierce (<code>Do → La♭</code> ou <code>Mi</code>) change plusieurs altérations d’un coup pour un effet grand écran immédiat — tandis qu’une montée directe d’un demi-ton ou d’un ton au dernier refrain décuple l’énergie.
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ Homonymes Do ↔ Dom</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ Médiante Do → La♭ → Do</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. Instruments transpositeurs &amp; Couleur des tons</span>
        <span class="k-ratio-chip">Pratique d’ensemble</span>
      </div>
      <h4>Pourquoi les vents ne lisent pas la même armure que le piano</h4>
      <p>
        Alors que piano, cordes et flûte lisent en <strong>ut (son réel)</strong>, de nombreux vents transposent afin que des doigtés identiques restent valables d’un modèle à l’autre :
      </p>
      <ul class="k-physics-list">
        <li><strong>Instruments en Si♭ (Trompette, Clarinette, Saxophone ténor) :</strong> Un <code>Do</code> écrit sonne comme un <code>Si♭</code> réel (une seconde majeure plus bas pour la trompette et la clarinette, une octave de plus – une neuvième majeure – pour le sax ténor). Quand le groupe joue en <code>Si♭ majeur (2♭)</code>, la trompette lit tranquillement en <code>Do majeur (0 altération)</code> !</li>
        <li><strong>Instruments en Mi♭ (Saxophone alto, Sax baryton) :</strong> Un <code>Do</code> écrit sonne comme un <code>Mi♭</code> réel (une sixte majeure en dessous pour le sax alto, une octave de plus pour le sax baryton). Quand l’ensemble joue en <code>Mi♭ majeur (3♭)</code>, le sax alto lit en <code>Do majeur</code>.</li>
        <li><strong>Instruments en Fa (Cor d’harmonie, Cor anglais) :</strong> Un <code>Do</code> écrit sonne une quinte juste plus bas sur un <code>Fa</code> réel.</li>
      </ul>
      <p class="k-tip"><strong>« Caractère » des tonalités :</strong> Avant le tempérament égal, les inégalités d’accordage donnaient à chaque tonalité un parfum propre (<em>Ré♭</em> velouté, <em>Ré</em> éclatant). Aujourd’hui, les 12 tons partagent les mêmes rapports mathématiques — mais les vrais instruments continuent de colorer chaque tonalité par leurs cordes à vide, leur perce acoustique et la tessiture vocale.</p>
    </article>
  `;

  return theoryIntro + `<div class="knowledge-list">${keyCards}</div>` + extraSections;
}
function renderModesReferenceHTML_FR(familyFilter = "all") {
  const list = MODES_ENCYCLOPEDIA_FR.filter(m => familyFilter === "all" || m.family === familyFilter);

  const introHeader = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Principe fondamental</span>
        <span class="k-ratio-chip">Relatif vs Parallèle</span>
      </div>
      <h4>Qu’est-ce qu’un mode, exactement ?</h4>
      <p>
        Un <strong>mode</strong> naît lorsqu’on utilise exactement les mêmes notes mais que l’on élit une autre note comme <strong>centre de repos (tonique)</strong>. Reste sur les seules touches blanches du piano (notes de Do majeur) et chaque point de départ dessine un nouvel enchaînement de tons et demi-tons : pars de <code>Ré</code> pour le <em>Dorien</em>, <code>Mi</code> pour le <em>Phrygien</em>, <code>Fa</code> pour le <em>Lydien</em>, <code>Sol</code> pour le <em>Mixolydien</em>, <code>La</code> pour l’<em>Éolien</em> ou <code>Si</code> pour le <em>Locrien</em>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. Approche relative (Mêmes touches)</h5>
          <p>Pratique sur le clavier : « Ré Dorien utilise les mêmes touches que Do majeur. » Plus trompeur pour l’oreille au début, car Do continue d’attirer vers lui.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. Approche parallèle (Même fondamentale !)</h5>
          <p><strong>La clé de l’écoute :</strong> joue les 7 modes en partant de <code>Do</code> ! Une seule note signature révèle alors aussitôt la couleur (ex. <code>Do → Fa♯</code> = Lydien, <code>Do → Si♭</code> = Mixolydien).</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Le spectre de luminosité modale</span>
        <span class="k-ratio-chip">Clair → Sombre</span>
      </div>
      <h4>Classés du plus lumineux au plus sombre (selon le cycle des quintes)</h4>
      <p>
        Aligne les 7 modes ecclésiastiques du plus radieux au plus ténébreux plutôt que par degrés 1–7 : à chaque étape, une <strong>seule note descend d’un demi-ton</strong> — exactement dans l’ordre du cycle des quintes :
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. Lydien (♯4)</span>
        <span class="mode-spec-chip">2. Ionien</span>
        <span class="mode-spec-chip">3. Mixolydien (♭7)</span>
        <span class="mode-spec-chip">4. Dorien (♭3, ♭7)</span>
        <span class="mode-spec-chip">5. Éolien (+♭6)</span>
        <span class="mode-spec-chip">6. Phrygien (+♭2)</span>
        <span class="mode-spec-chip is-dark">7. Locrien (+♭5)</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="Filtrer les modes">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">Tous (9)</button>
      <button class="k-filter-pill ${familyFilter === "major" ? "active" : ""}" aria-pressed="${familyFilter === "major"}" data-mfilter="major">Famille majeure (3)</button>
      <button class="k-filter-pill ${familyFilter === "minor" ? "active" : ""}" aria-pressed="${familyFilter === "minor"}" data-mfilter="minor">Famille mineure (4)</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">Variantes mineures (2)</button>
    </div>
  `;

  const cards = list.map(m => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${m.family === "major" ? "tag-peach" : m.family === "minor" ? "tag-lilac" : "tag-sage"}">${m.familyLabel} • ${m.brightness}</span>
        <span class="k-ratio-chip">${m.formula}</span>
      </div>
      <h4>${m.name} (Exemple sur ${m.rootLabel})</h4>
      <p class="k-char">${m.stammton}</p>
      <p><strong>Note de couleur :</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>Structure :</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
      <p>${m.desc}</p>
      <p>${m.usage}</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-mode-scale="${m.id}">▶ Gamme (${m.rootLabel})</button>
        <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ Boucle : ${m.vamp}</button>
      </div>
    </article>
  `).join("");

  const tipsCard = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Composition &amp; Harmonie modale</span>
        <span class="k-ratio-chip">Tenir le centre modal</span>
      </div>
      <h4>Écrire modal sans retomber malgré soi en Majeur</h4>
      <ul class="k-physics-list">
        <li><strong>Évite le triton de la gamme mère :</strong> Dans les notes de Do majeur, <code>Fa</code> et <code>Si</code> forment le triton de Sol7 qui tire l’oreille tout droit vers Do. Tu composes en Ré Dorien ou Sol Mixolydien ? Évite d’appuyer sur Sol7 → Do pour protéger le foyer du mode.</li>
        <li><strong>Appuie-toi sur des boucles à deux accords :</strong> Au lieu de longues cadences fonctionnelles, fais respirer ton morceau entre la tonique et l’accord voisin contenant la <strong>note caractéristique</strong> (ex. <code>Dom – Fa</code> en Do Dorien met en relief le <code>La</code> lumineux).</li>
        <li><strong>Ancre avec un bourdon (pédale) :</strong> Tenir une quinte vide à vide à la basse fixe immédiatement le centre modal — chaque intervalle caractéristique rayonne aussitôt au-dessus.</li>
      </ul>
    </article>
  `;

  return introHeader + `<div class="knowledge-list">${cards}</div>` + tipsCard;
}
function renderNotationReferenceHTML_FR() {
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
        <span class="k-card-tag tag-peach">1. La portée à 5 lignes</span>
        <span class="k-ratio-chip">Lignes &amp; Interlignes</span>
      </div>
      <h4>Comment la musique devient lisible sur le papier</h4>
      <p>
        La partition fonctionne comme un repère géométrique : l’<strong>axe vertical</strong> représente la hauteur (plus haut = plus aigu, plus bas = plus grave) et l’<strong>axe horizontal</strong> fait défiler le temps de gauche à droite.
      </p>
      <ul class="k-physics-list">
        <li><strong>Toujours compter de bas en haut :</strong> Une portée comporte <strong>5 lignes</strong> (1re en bas jusqu’à la 5e en haut) et <strong>4 interlignes</strong> entre elles.</li>
        <li><strong>Alternance ligne – interligne :</strong> Passer d’une ligne à l’interligne voisin correspond toujours à avancer d’<strong>une seule marche diatonique</strong> (<code>C → D → E → F → G → A → B</code> / Do à Si).</li>
        <li><strong>Pourquoi la clé est indispensable :</strong> Sans clé, les lignes sont muettes : c’est elle qui fixe une <em>note de référence précise</em> sur l’une des lignes.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Noms de notes &amp; octaves</span>
        <span class="k-ratio-chip" dir="ltr">C3 • C4 • C5</span>
      </div>
      <h4>Quel do ? Numéros d’octave &amp; do central</h4>
      <p>
        Les sept notes <code>do ré mi fa sol la si</code> (<code>C D E F G A B</code>) se répètent sur tout le clavier. Le nom seul indique donc <em>quelle</em> touche du motif est visée, mais pas <em>où</em> elle se trouve. Avec le numéro d’octave, on désigne une seule touche : <code>C4</code> n’est pas n’importe quel do, c’est le do central du piano.
      </p>
      <ul class="k-physics-list">
        <li><strong>Une octave commence toujours sur do :</strong> chaque numéro va de <code>do</code> à <code>si</code> et ne change qu’au do suivant. Le si juste <em>en dessous</em> de <code>C4</code> est donc <code>B3</code>.</li>
        <li><strong>Notation internationale (scientifique) :</strong> le do central est <code>C4</code>, le la du diapason <code>A4</code> = 440 Hz. Une octave plus haut : <code>C5</code>, une octave plus bas : <code>C3</code>. Le piano va de <code>A0</code> à <code>C8</code>.</li>
        <li><strong>Attention, convention franco-belge :</strong> en France et en Belgique, on numérote souvent une octave plus bas. Le do central s’y appelle <em>do3</em> et le la du diapason <em>la3</em>. <code>C4</code> et <em>do3</em> désignent donc la même touche.</li>
        <li><strong>Notation allemande (Helmholtz) :</strong> majuscules, minuscules et apostrophes. <code>C</code> (grande octave) = C2, <code>c</code> (petite octave) = C3, <code>c'</code> = C4, <code>c''</code> = C5, <code>c'''</code> = C6. Plus bas : <code>C₁</code> (contre-octave, = C1) et <code>C₂</code> (= C0). Ces noms viennent de l’ancienne tablature d’orgue allemande, où l’on traçait un trait au-dessus de la lettre pour chaque octave plus haute.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>Clé de fa : C2, C3, C4</h5>
          <p>Trois do à l’octave : <code>C2</code> sur la 2ᵉ ligne supplémentaire en dessous, <code>C3</code> dans le 2ᵉ interligne et <code>C4</code> sur la 1ʳᵉ ligne supplémentaire au-dessus.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C2</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ C3</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>Clé de sol : C4, C5, C6</h5>
          <p>La clé de sol prend le relais : <code>C4</code> sur la 1ʳᵉ ligne supplémentaire en dessous, <code>C5</code> dans le 3ᵉ interligne et <code>C6</code> sur la 2ᵉ ligne supplémentaire au-dessus.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ C5</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ C6</button>
          </div>
        </div>
      </div>
      <p><strong>Toutes les octaves du piano en un coup d’œil :</strong></p>
      <ul class="k-physics-list">
        <li><strong>Octave 0</strong> (<code>C₂ – B₂</code>) : seulement les trois touches les plus graves du piano, à partir de <code>A0</code> (27,5 Hz).</li>
        <li><strong>Octave 1</strong> (contre-octave, <code>C₁ – B₁</code>) : les basses les plus profondes, p. ex. le <code>E1</code> grave de la contrebasse et de la basse électrique (41 Hz).</li>
        <li><strong>Octave 2</strong> (grande octave, <code>C – B</code>) : p. ex. la corde de do du violoncelle et le mi grave (<code>E2</code>) de la guitare.</li>
        <li><strong>Octave 3</strong> (petite octave, <code>c – b</code>) : le cœur des voix d’hommes ; la note la plus grave du violon est <code>G3</code>.</li>
        <li><strong>Octave 4</strong> (<code>c' – b'</code>) : le do central et le la du diapason <code>A4</code> = 440 Hz.</li>
        <li><strong>Octave 5</strong> (<code>c'' – b''</code>) : voix de femmes aiguës, flûte et violon.</li>
        <li><strong>Octave 6</strong> (<code>c''' – b'''</code>) : piccolo et suraigus de soprano – la Reine de la Nuit monte jusqu’au <code>F6</code>.</li>
        <li><strong>Octave 7</strong> (<code>c'''' – b''''</code>), suivie seulement du <code>C8</code>, la touche la plus aiguë du piano.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>Dans cette app :</strong> les noms sous les notes suivent ton réglage « Notation des hauteurs » dans les paramètres de l’app : « International » affiche <code>C4</code>, <code>F♯5</code>, <code>B2</code> ; « Allemand » affiche <code>c'</code>, <code>fis''</code>, <code>H</code>.</div>
        <div><strong>Attention avec les claviers &amp; DAW :</strong> certains logiciels et instruments (p. ex. Ableton Live ou les claviers Yamaha) appellent le do central <code>C3</code> au lieu de <code>C4</code>. Le numéro MIDI ne trompe pas : le do central est toujours la note 60.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Les 3 clés principales (et clés spéciales)</span>
        <span class="k-ratio-chip">Sol • Fa • Ut 3</span>
      </div>
      <h4>Trois regards sur le même clavier</h4>
      <p>
        La ligne surlignée en orange indique le <strong>point d’ancrage</strong> exact de chaque clé. Retiens ce repère unique pour déduire toutes les notes voisines en un instant.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>Clé de Sol (G)</h5>
          <p>Sa boucle centrale encercle la <strong>2e ligne = Sol4 (G4)</strong>. Standard pour le chant (soprano/alto), le violon, la flûte, la trompette, la guitare et la main droite du piano.</p>
          <p><strong>Repères (bas → haut) :</strong> Lignes <em>Mi – Sol – Si – Ré – Fa</em> ; Interlignes <em>Fa – La – Do – Mi</em>.</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Écouter l’ancrage G4</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>Clé de Fa (F)</h5>
          <p>Les deux points encadrent la <strong>4e ligne = Fa3 (F3)</strong>. Incontournable pour la main gauche du piano, le violoncelle, la contrebasse, la basse, le trombone et les voix graves.</p>
          <p><strong>Repères (bas → haut) :</strong> Lignes <em>Sol – Si – Ré – Fa – La</em> ; Interlignes <em>La – Do – Mi – Sol</em>.</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Écouter l’ancrage F3</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Clé d’Ut 3e ligne (Alto)</h5>
          <p>Son cœur pointe droit sur la <strong>3e ligne (centrale) = Do central (C4)</strong>. Clé naturelle de l’alto (orchestre) et de nombreuses partitions polyphoniques.</p>
          <p><strong>Astuce de symétrie :</strong> <code>C4</code> au centre place <em>Mi</em> (4e) et <em>Sol</em> (5e) au-dessus, et <em>La</em> (2e) puis <em>Fa</em> (1re) juste en dessous.</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Écouter l’ancrage C4</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>Le même Do central (C4) relie les trois clés :</strong> En <strong>clé de Sol</strong>, il est sur la 1re ligne supplémentaire <em>en bas</em> ; en <strong>clé d’Ut 3</strong>, pile au <em>centre (3e ligne)</em> ; en <strong>clé de Fa</strong>, sur la 1re ligne supplémentaire <em>en haut</em> !</div>
        <div><strong>Clés spéciales (Aperçu) :</strong> La <strong>clé d’Ut 4 (Ténor)</strong> place le même Do central sur la 4e ligne pour les passages aigus du violoncelle, du basson ou du trombone, tandis que les clés octaviantes (clé de sol avec un petit 8 dessous ou dessus) évitent l’empilement de lignes pour la guitare ou le piccolo.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Jusqu’à 3 lignes supplémentaires</span>
        <span class="k-ratio-chip">±3 lignes suppl.</span>
      </div>
      <h4>Lire haut et bas sans jamais compter une par une</h4>
      <p>
        Lorsque la mélodie sort des 5 lignes, de courts traits appelés <strong>lignes supplémentaires</strong> prolongent localement la portée. Tu travailles ici jusqu’à <strong>3 lignes supplémentaires en haut et en bas</strong> — la tessiture réelle des partitions d’orchestre et de piano.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>Clé de Sol : ±3 lignes supplémentaires</h5>
          <p>À gauche : 3e, 2e et 1re lignes dessous (<code>F3 – A3 – C4</code>) ; au centre : <code>B4</code> ; à droite : 1re, 2e et 3e lignes dessus (<code>A5 – C6 – E6</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>Clé de Fa : graves profonds &amp; aigu mélodique</h5>
          <p>Vers le bas : 3 lignes descendent jusqu’à <code>A1</code> ; vers le haut : le Do central (<code>C4</code>) ouvre jusqu’à <code>E4</code> et <code>G4</code>.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Mémorise 2 balises hors portée :</strong> Fixe la 1re et la 2e ligne supplémentaire (ex. <code>C4</code> et <code>A3</code> sous la clé de Sol, <code>A5</code> et <code>C6</code> au-dessus) pour identifier instantanément chaque degré voisin.</li>
        <li><strong>Repère les sauts de tierce :</strong> Passer directement d’une ligne supplémentaire à la suivante saute toujours une <strong>tierce</strong> (principe des accords empilés).</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Altérations &amp; Systèmes de noms</span>
        <span class="k-ratio-chip">♯ • ♭ • B vs H</span>
      </div>
      <h4>Touches noires, enharmonie &amp; particularité allemande</h4>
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
            <li><strong>Dièse (<code>♯</code>) :</strong> Monte la note d’<strong>1 demi-ton</strong> (une touche à droite). <code>F</code> devient <code>F♯</code>.</li>
            <li><strong>Bémol (<code>♭</code>) :</strong> Abaisse la note d’<strong>1 demi-ton</strong> (une touche à gauche). <code>G</code> devient <code>G♭</code>.</li>
            <li><strong>Enharmonie :</strong> Sur un clavier, <code>F♯</code> et <code>G♭</code> frappent exactement la même touche noire — seule leur fonction harmonique change l’écriture.</li>
            <li><strong>Attention notation allemande :</strong> En notation allemande, la note blanche <em>Si (B)</em> s’écrit <strong>H</strong>, et le <em>Si♭ (B♭)</em> s’écrit <strong>B</strong> ! Bascule facilement entre les deux systèmes dans les <em>Réglages de l’application</em>.</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Armures &amp; Lecture à vue</span>
        <span class="k-ratio-chip">Armure ♯/♭ + ♮</span>
      </div>
      <h4>Quand les altérations s’appliquent à toute la portée</h4>
      <p>
        Plutôt que de réécrire un <code>♯</code> ou un <code>♭</code> devant chaque note, l’armure placée <strong>juste après la clé</strong> modifie automatiquement ces degrés dans <strong>toutes les octaves</strong> jusqu’à l’arrivée d’un bécarre (<code>♮</code>).
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Tonalités à dièses (Ordre : Fa – Do – Sol – Ré – La – Mi)</h5>
          <p>En <strong>Ré majeur (2♯)</strong>, chaque <code>Fa</code> devient <code>Fa♯</code> et chaque <code>Do</code> devient <code>Do♯</code> — seul le bécarre (<code>♮</code>) devant la 3e note rétablit le Fa naturel.</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>Tonalités à bémols (Ordre : Si – Mi – La – Ré – Sol – Do)</h5>
          <p>En <strong>Mi♭ majeur (3♭)</strong>, <code>Si♭</code>, <code>Mi♭</code> et <code>La♭</code> gouvernent toute la portée dès le début jusqu’à l’apparition éventuelle d’un bécarre (<code>♮</code>).</p>
        </div>
      </div>
    </article>
  `;
}
function renderPhysicsReferenceHTML_FR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Comment naît le son</span>
        <span class="k-ratio-chip">env. 343 m/s</span>
      </div>
      <h4>De l’air qui vibre jusqu’à la courbe sinusoïdale</h4>
      <p>
        Pince une corde de guitare ou fredonne une note : quelque chose vibre très vite d’avant en arrière. Ce frémissement pousse les molécules d’air voisines, envoyant une vague de pression à environ <strong>343 mètres par seconde</strong> (plus de 1 200 km/h !). Lorsqu’elle atteint ton oreille, ton tympan vibre au même rythme et ton cerveau traduit cela en musique.
      </p>
      <p>
        Imagine une balançoire qui va et vient sans le moindre à-coup : si l’on trace ce mouvement régulier dans le temps, on obtient une <strong>sinusoïde</strong> (<em>courbe sinus</em>). C’est la brique élémentaire du son : <strong>une seule fréquence pure</strong>, sans rien autour. Les vrais instruments dessinent des ondes bien plus bosselées, car ils mélangent plusieurs vibrations à la fois.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Sinusoïde pure (1 fréquence)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Courbe en S bien ronde sans pointes — sonne lisse et neutre, comme un diapason ou un sifflement doux.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Vrai son (Fondamentale + Harmoniques)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Plusieurs sinusoïdes s’empilent. Ces pics et creux donnent à chaque instrument sa personnalité.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Hertz (Hz) = Vitesse</strong>
          <span><code>65 Hz</code> (<code>Do2</code> grave) vibre 65 fois par seconde — une vague de <strong>5,24 mètres</strong> dans la pièce ! <code>440 Hz</code> (<code>La4</code>) ne fait plus que <strong>78 cm</strong>.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Octave = Vitesse doublée</strong>
          <span>Ton oreille raisonne en proportions : sauter <code>220 → 440 Hz</code> (+220 Hz) et <code>440 → 880 Hz</code> (+440 Hz) donne exactement la même impression — 2:1 !</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Amplitude = Volume</strong>
          <span>L’ampleur du mouvement (en décibels, dB) rend le son plus fort ou plus faible, sans jamais changer la hauteur de la note.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Forme d’onde = Timbre</strong>
          <span>Onde lisse = son doux façon flûte. Onde dentelée = son mordant façon trompette ou guitare saturée.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>À tester – Sauts d’octave &amp; Formes d’onde sur Do4 (261,6 Hz) :</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Sinusoïde pure</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Triangle (plus doux)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Dents de scie (mordant)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Le spectre fréquentiel</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>L’empreinte digitale du son : que cache une note ?</h4>
      <p>
        Si un piano et une guitare jouent exactement le même <code>Do4</code>, tu les reconnais instantanément — même si la note de base a la même fréquence ! Le secret, c’est le <strong>spectre fréquentiel</strong> : chaque son réel est en fait une équipe de sinusoïdes qui résonnent ensemble.
      </p>
      <p>
        Un spectre (comme un analyseur d’égaliseur) montre telle une radio quelles fréquences jouent et à quel volume : tout à gauche se tient la fondamentale (<code>1×</code>), et à droite ses harmoniques plus rapides (<code>2×</code> à <code>10×</code>). Choisis un son pour voir et entendre sa recette :
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Sinusoïde pure :</strong> Une seule barre à 1× — zéro harmonique. Un son très lisse, presque neutre, sans fréquences aiguës pour le colorer.">▶ Sinusoïde (Do4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Piano (Sample) :</strong> Fondamentale solide et premiers harmoniques ronds qui s’éteignent en douceur vers le haut — d’où cette rondeur chaleureuse.">▶ Piano (Sample Do4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Guitare (Sample) :</strong> La corde pincée injecte nettement plus d’énergie dans le milieu et le haut du spectre — c’est ce qui donne le mordant et le claquement d’attaque.">▶ Guitare (Sample Do4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Cordes (Sample) :</strong> L’archet entretient même les harmoniques aigus (6×–10×) en continu — offrant ce grain soyeux qui perce facilement dans un mix.">▶ Cordes (Sample Do4)</button>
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
          <strong>Sinusoïde pure :</strong> Une seule barre à 1× — zéro harmonique. Un son très lisse, presque neutre, sans fréquences aiguës pour le colorer.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Sub &amp; Basses (20 – 250 Hz)</strong>
          <span>Grosse caisse, basse, assise. Des ondes si amples qu’on les sent souvent dans la poitrine avant de les détailler.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Médiums &amp; Corps (250 Hz – 2 kHz)</strong>
          <span>Voix, corps du piano, accords de guitare. Trop d’énergie ici rend vite le son « étouffé ».</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Présence &amp; Attaque (2 – 6 kHz)</strong>
          <span>Consonnes (« T », « K »), claquement du médiator et clarté. Zone où l’oreille est ultra-sensible.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Air &amp; Brillance (6 – 20 kHz)</strong>
          <span>Scintillement des cymbales, souffle subtil et détails soyeux jusqu’aux limites de l’audition humaine.</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Labo d’ondes interactif</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Mettre en pause</button>
      </div>
      <h4>Observer deux ondes fusionner en direct</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        Les pointillés marquent <strong>1 cycle complet de la fondamentale (vert)</strong>. Dessous vibre la <strong>2e note (orange)</strong> — et la piste 3 tout en bas montre leur véritable <strong>onde combinée</strong> telle qu’elle arrive sur ton tympan.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_FR["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Octave (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">Quinte (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">Quarte (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">3ce maj (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">3ce min (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">6te maj (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Triton (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">2de min (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. La gamme cachée de la nature</span>
        <span class="k-ratio-chip">1× à 12× Fondamentale</span>
      </div>
      <h4>Ondes stationnaires &amp; Série des harmoniques (1er–12e)</h4>
      <p>
        Bloque une corde à ses deux extrémités et pince-la : comme les bords ne bougent pas, elle vibre d’un seul bloc ET se découpe en même temps par moitiés (2× plus vite), par tiers (3×), par quarts (4×)… Une seule note renferme donc naturellement toute une échelle d’harmoniques cachés !
      </p>
      <p>
        Touche les tuiles ! Les sons marqués en violet <strong>7</strong> et <strong>11</strong> (« Fa du cor des Alpes ») tombent <em>entre</em> deux touches de piano : de purs harmoniques naturels.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_FR.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">Harm. #${ot.num}</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Pourquoi le Majeur semble si naturel :</strong> Les harmoniques <strong>4 : 5 : 6</strong> forment tout de suite un accord majeur lumineux près de la base. L’accord mineur pur se cache bien plus haut vers <strong>10 : 12 : 15</strong> !</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_FR.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Série complète (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Accord majeur (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Accord mineur (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Battements acoustiques</span>
        <span class="k-ratio-chip">Écart en Hz = Puls./s</span>
      </div>
      <h4>Quand les ondes « pompent » : accorder à l’oreille</h4>
      <p>
        Joue deux cordes presque à l’unisson : leurs sommets s’additionnent un instant (amplitude double, donc plus fort) puis s’opposent (bref creux). Ce balancement (« oua-oua-oua ») s’appelle un <strong>battement</strong>. Le nombre de pulsations par seconde donne exactement l’<strong>écart en Hertz</strong> — quand les cordes sont parfaitement justes, le tremblement disparaît !
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · Stable)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2 puls./s)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · Scintillement)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · Frottement)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Accordage &amp; Compromis du piano</span>
        <span class="k-ratio-chip">Écart +23,5 cents</span>
      </div>
      <h4>Pourquoi aucun piano au monde n’est accordé « à 100 % pur »</h4>
      <p>
        Un étrange caprice des maths : empile 12 quintes pures (3:2) à la suite et tu dépasses légèrement 7 octaves justes — d’environ <strong>23,5 cents</strong> ! Si un accordeur réglait le piano parfaitement pur en Do majeur, les tonalités lointaines comme Fa♯ majeur sonneraient terriblement faux.
      </p>
      <p>
        L’astuce de la musique moderne s’appelle le <strong>tempérament égal</strong> : l’octave est découpée en 12 mini-pas strictement égaux. Chaque morceau fonctionne dans les 12 tons — au prix d’une tierce majeure (Do–Mi) un peu plus haute de <strong>14 cents</strong> sur le piano. Compare l’intonation juste et de vrais samples de piano :
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Intonation juste (Pur 5:4)</h5>
          <p>Zéro battement — fusion lisse, mais inutilisable dans toutes les tonalités :</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ Tierce pure (5:4 · lisse)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Triade Do majeur pure</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Piano / Tempérament égal (+14 ct)</h5>
          <p>Vrais samples studio de piano : léger miroitement — jouable dans les 12 tons :</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ Tierce piano (Sample Do4 + Mi4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ Do majeur piano (Sample)</button>
        </div>
      </div>
    </article>
  `;
}
function renderRhythmInstrumentsHTML_FR(filterCat = "all") {
  const ensembleCard = `
    <div class="article-highlight-box" style="margin-bottom:0.2rem;">
      <h4>Comment les percussions partagent un seul groove (Répartition fréquentielle) :</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-dark); line-height:1.4;">
        Chaque instrument occupe sa propre bande sonore pour garder un groove limpide : la <strong>Grosse caisse</strong> tout en bas, la <strong>Caisse claire</strong> qui claque dans le médium, le <strong>Charleston &amp; Shaker</strong> qui scintillent en haut.
      </p>
      <div class="k-btn-row" style="margin-top:0.35rem;">
        <button class="btn-tool" data-play-rhythm="band-groove">▶ Groove d’ensemble (Kick + Snare + Charly + Shaker)</button>
      </div>
    </div>
  `;

  const items = RHYTHM_INSTRUMENTS_DATA_FR.filter(item => filterCat === "all" || item.category === filterCat);
  return (filterCat === "all" ? ensembleCard : "") + items.map(item => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${item.tagClass}">${item.tag}</span>
        <span class="k-ratio-chip">${item.role.split("(")[0].trim()}</span>
      </div>
      <h4>${item.name}</h4>
      <p><strong>Rôle :</strong> ${item.role}</p>
      <p>${item.desc}</p>
      ${item.rhythmKey ? `
        <div class="k-btn-row">
          <button class="btn-tool" data-play-rhythm="${item.rhythmKey}">▶ ${item.btnLabel}</button>
        </div>
      ` : ""}
    </article>
  `).join("");
}
function renderRhythmReferenceHTML_FR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Pulsation &amp; Mesures</span>
        <span class="k-ratio-chip">Chiffrage de mesure</span>
      </div>
      <h4>Ce qui structure chaque morceau dans le temps</h4>
      <p>
        Presque toute musique respire grâce à un battement régulier appelé la <strong>pulsation (ou temps)</strong>. Sa vitesse se mesure en <strong>BPM</strong> (<em>Battements par Minute</em>). La <strong>mesure</strong> regroupe ces temps en cycles réguliers — particulièrement sensibles sur le <strong>premier temps (temps fort)</strong>.
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Mesure à 4/4 (Quatre temps)</strong>
          <span>Quatre noires par mesure (<strong>1</strong>–2–3–4). Le pilier de presque toute la pop, du rock, du hip-hop et du funk.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Mesure à 3/4 (Valse)</strong>
          <span>Trois noires par mesure (<strong>1</strong>–2–3). Balancement tournoyant (<em>Le Beau Danube bleu</em>, <em>La Valse à mille temps</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Mesure à 6/8 (Binaire composé)</strong>
          <span>Six croches groupées en deux grands temps ternaires (<strong>1</strong>-2-3-<strong>4</strong>-5-6) : l’élan roulant des ballades (<em>Nothing Else Matters</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Mesure à 5/4 (Mesure asymétrique)</strong>
          <span>Regroupement asymétrique 3 + 2 (ou 2 + 3), célèbre grâce à <em>Take Five</em> de Dave Brubeck ou au thème de <em>Mission : Impossible</em>.</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4 Standard</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4 Valse</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8 Ternaire</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4 Asymétrique (3+2)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Valeurs &amp; Subdivisions</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>Comment se divise chaque battement</h4>
      <p>
        Pendant que la grosse caisse ancre la pulsation principale, les musiciens découpent chaque temps en éclats plus fins (<strong>subdivisions</strong>). Ajouter un <strong>point</strong> après une note prolonge sa durée de la moitié — créant ce saut caractéristique « long-court ».
      </p>
      <ul class="k-physics-list">
        <li><strong>Rondes &amp; Blanches :</strong> Tenues larges couvrant respectivement 4 temps ou 2 temps.</li>
        <li><strong>Noires :</strong> Un coup exactement sur chaque temps principal (<em>1 – 2 – 3 – 4</em>).</li>
        <li><strong>Croches :</strong> Deux frappes égales par temps (<em>1-et – 2-et</em>).</li>
        <li><strong>Triolets :</strong> Trois notes régulières logées dans un seul temps (<em>1-tri-o-let</em> / <em>1-2-3 – 2-2-3</em>).</li>
        <li><strong>Doubles croches :</strong> Quatre frappes nerveuses par temps (<em>1-e-et-a</em>) — le moteur des grooves funk et des charleys trap.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ Noires (1×)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ Croches (2×)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ Triolets (3×)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Doubles croches (4×)</button>
      </div>
    </article>

    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. La Roue des Rythmes</span>
        <span class="k-ratio-chip">9 figures · 1 temps</span>
      </div>
      <h4>Entendre chaque subdivision sur la même pulsation</h4>
      <p>
        La noire au centre bat une pulsation constante. Touche une figure autour pour basculer sans coupure sur le temps suivant – ou active le <strong>Tour auto</strong> dans le sens horaire.
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Groove, Backbeat &amp; Swing</span>
        <span class="k-ratio-chip">Temps vs Contretemps</span>
      </div>
      <h4>Pourquoi une même mesure à 4/4 change totalement d’âme</h4>
      <p>
        Qu’un rythme marche au pas ou fasse irrésistiblement hocher la tête tient tout entier à l’endroit où tombent les accents :
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Marche vs Backbeat (2 &amp; 4)</h5>
          <p>Accentuer les temps <strong>1 &amp; 3</strong> sonne comme une fanfare. Bascule le claquement de caisse claire sur <strong>2 &amp; 4</strong> (le <em>backbeat</em>) et la pop, le rock et la soul naissent aussitôt !</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ Marche (1 &amp; 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ Backbeat (2 &amp; 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Syncope &amp; Swing / Shuffle</h5>
          <p>La <strong>syncope</strong> déplace l’accent sur les contretemps faibles (« et »). Dans le <strong>swing</strong>, les croches rebondissent de manière inégale (environ 2:1 en triolet au lieu d’un 1:1 binaire droit).</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ Groove syncopé</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ Ressenti Swing</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Polyrythmie &amp; Repères célèbres</span>
        <span class="k-ratio-chip">3 pour 2</span>
      </div>
      <h4>Deux horloges simultanées + Morceaux repères inoubliables</h4>
      <p>
        La <strong>polyrythmie</strong> superpose deux grilles de pulsation contrastées en même temps — la plus célèbre étant le <strong>3 pour 2</strong> (le woodblock divise la mesure en 3 pendant que la grosse caisse frappe 2 temps réguliers dans le même intervalle). Souviens-toi de Physique &amp; Son : en hauteur, ce même rapport <code>3:2</code> donne la Quinte juste !
      </p>
      <div class="k-meta-box">
        <strong>Associer les mesures à des tubes inoubliables :</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>4/4 :</strong> « We Will Rock You » (Queen) • « Billie Jean » (Michael Jackson)</li>
          <li><strong>3/4 :</strong> « Piano Man » (Billy Joel) • Valse viennoise classique</li>
          <li><strong>6/8 :</strong> « Nothing Else Matters » (Metallica) • « We Are the Champions » (Queen)</li>
          <li><strong>5/4 :</strong> « Take Five » (Dave Brubeck) • « Mission : Impossible »</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ Écouter la polyrythmie « 3 pour 2 »</button>
      </div>
    </article>
  `;
}
function renderSingAndPlayReferenceHTML_FR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. Pourquoi la coordination coince au début</span>
        <span class="k-ratio-chip">Pilote automatique &amp; Focus</span>
      </div>
      <h4>Pourquoi chanter en s’accompagnant semble si difficile au départ</h4>
      <p>
        À la seconde où tu joues et chantes ensemble, deux systèmes totalement indépendants se partagent exactement le même tempo : tes <strong>mains</strong> (mémoire motrice, positions d’accords, battement) et ta <strong>voix</strong> (souffle, justesse, paroles). La mémoire de travail ne peut tout simplement pas piloter à la loupe deux nouveautés à la fois.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Mets au moins une partie en pilote automatique</strong>
          Dès que voix et mains s’entrechoquent, ton cerveau dirige encore activement les deux. Solution : répète l’accompagnement (ou la ligne vocale) jusqu’à ce qu’il coule tout seul comme monter un escalier.
        </div>
        <div class="physics-fact-item">
          <strong>Verrouille le rythme avant les notes</strong>
          La plupart des blocages sont rythmiques, pas mélodiques ! Quand une syllabe tombe entre deux frappes, les mains figent — tant que les deux rythmes n’ont pas été alignés clairement.
        </div>
        <div class="physics-fact-item">
          <strong>Fredonne d’abord sur « La » ou « Dou »</strong>
          Mémoriser un texte consomme une énergie mentale énorme. Fredonner l’air sur une seule syllabe neutre libère aussitôt de l’attention pour la justesse et le groove.
        </div>
        <div class="physics-fact-item">
          <strong>Une seule pulsation interne partagée</strong>
          Laisse un léger battement de pied ou un métronome commander — ta voix ne court pas après tes mains et tes mains n’attendent pas la voix ; <em>les deux</em> répondent au même temps.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Travailler efficacement en 5 étapes</span>
        <span class="k-ratio-chip">Méthode pas à pas</span>
      </div>
      <h4>La routine éprouvée en 5 étapes pour n’importe quel morceau</h4>
      <p>
        Au lieu de tout reprendre de la mesure 1 et de trébucher toujours au même passage, décompose brièvement la coordination en cinq étapes ciblées :
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Le test de la conversation (Automatiser les mains) :</strong> Tourne en boucle ton accompagnement 1–2 minutes jusqu’à pouvoir compter à voix haute jusqu’à 20 ou discuter calmement par-dessus. Si tes mains accrochent quand tu parles, offre 5 minutes d’instrument seul en plus.
        </li>
        <li>
          <strong>2. Parler le texte en rythme :</strong> Joue tes accords tout en <strong>scandant les paroles strictement en mesure</strong> sur une hauteur parlée confortable. Enlever la mélodie révèle aussitôt quelles syllabes tombent sur les temps vs entre les coups.
        </li>
        <li>
          <strong>3. Repérer les points de rencontre physiques :</strong> Note les repères exacts : <em>« Le pouce joue la basse sur le mot “nuit” »</em> ou <em>« “libre” tombe sur le retour entre 2 et 3 »</em>. Le cerveau se synchronise sans effort sur des repères concrets !
        </li>
        <li>
          <strong>4. Alléger les accords &amp; Boucler 1–2 mesures :</strong> Commence par littéralement <strong>un seul accord plaqué sur le Temps 1</strong> en chantant librement par-dessus. Une fois solide, ajoute le Temps 3, puis réintroduis la rythmique complète — toujours en petites boucles de 1–2 mesures !
        </li>
        <li>
          <strong>5. Ralenti (60 %) &amp; « Chant fantôme » :</strong> Divise presque le tempo par deux. Sur les départs pièges, articule silencieusement ou pense la mélodie durant un tour d’accompagnement, fredonne au tour suivant, puis chante franchement.
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. Exercices quotidiens d’indépendance</span>
        <span class="k-ratio-chip">À essayer maintenant</span>
      </div>
      <h4>6 exercices ciblés de coordination &amp; d’indépendance</h4>
      <p>
        Cinq à huit minutes avec un ou deux de ces exercices avant ton répertoire débloquent l’indépendance bien plus vite que de répéter en force :
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>Exercice 1 – Test Parler &amp; Compter :</strong> Joue une suite fluide à quatre accords (<code>I – V – vi – IV</code>) sur un groove régulier tout en lisant un court texte à voix haute ou en comptant à rebours de 20 à 1. Règle : le groove ne doit pas bouger d’un millimètre.
        </li>
        <li>
          <strong>Exercice 2 – Accords ronds sur le Temps 1 :</strong> Joue chaque accord une seule fois sur le Temps 1 (tenu en ronde) et chante tout le couplet dans cette résonance ouverte. Développe phrasé, gestion du souffle et changements d’accords sans précipitation.
        </li>
        <li>
          <strong>Exercice 3 – Bourdon fixe à la quinte :</strong> Tiens un bourdon simple fondamentale + quinte (<code>Do3 + Sol3</code>) à l’instrument tout en chantant mélodies ou intervalles au-dessus. Travaille l’oreille sans charger la main gauche.
        </li>
        <li>
          <strong>Exercice 4 – Anticipations &amp; Piège du « 4-et » :</strong> En pop et soul, le chant démarre souvent un demi-temps en <em>avance</em> (sur le <code>4-et</code>) tandis que guitare ou piano change proprement sur le Temps 1. Marque des noires égales pendant que la voix démarre pile sur « et ».
        </li>
        <li>
          <strong>Exercice 5 – Basse mobile vs Note chantée tenue :</strong> Fais marcher une ligne de basse simple (ex. <code>Do – Fa – Sol – Do</code>) pendant que la voix tient une note stable (<code>Sol</code>, brièvement une neuvième sur Fa) — ou inversement : tiens un accord fixe tout en chantant la gamme.
        </li>
        <li>
          <strong>Exercice 6 – Le contrôle téléphone de 20 secondes :</strong> Enregistre une courte boucle au smartphone et réécoute tout de suite. Écouter de l’extérieur révèle immédiatement les temps manqués ou les accélérations.
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Ex. 1 : Groove pour parler par-dessus</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ Ex. 3 : Bourdon + Mélodie</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ Ex. 4 : Temps vs Anticipation</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ Ex. 5 : Basse mobile, note tenue</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Astuces d’instrument &amp; Pièges courants</span>
        <span class="k-ratio-chip">Guitare, Piano &amp; Voix</span>
      </div>
      <h4>Conseils ciblés pour gagner des semaines d’effort</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Guitare : garde le pendule en mouvement</strong>
          Ton avant-bras droit est un métronome ininterrompu (<em>Bas – Haut – Bas – Haut</em>). Même pendant les silences ou syncopes vocales, n’arrête jamais le bras — effleure simplement au-dessus des cordes à vide.
        </div>
        <div class="physics-fact-item">
          <strong>Piano : superpose un rythme à la fois</strong>
          Commence uniquement avec <em>fondamentales main gauche sur le Temps 1 + chant</em>. Ajoute ensuite des accords calmes à droite sur 1 et 3. Les arpèges serrés ou contre-chants n’arrivent qu’à la toute fin.
        </div>
        <div class="physics-fact-item">
          <strong>Transpose dans ta tessiture de confort</strong>
          Forcer sur des aigus inconfortables détruit aussitôt la coordination des mains. N’hésite jamais à poser un <strong>capodastre</strong> ou transposer de ±2 demi-tons pour que la voix coule avec aisance.
        </div>
        <div class="physics-fact-item">
          <strong>Programme tes respirations comme des notes</strong>
          Les accrocs surviennent souvent entre deux phrases plutôt qu’en milieu de mesure ! Réserve consciemment une respiration sur un quart de temps avant le refrain pendant que l’instrument déroule tranquillement.
        </div>
      </div>
      <p class="k-tip"><strong>Astuce bonus Lauscher :</strong> Dans les modules <strong>Solfège</strong> et <strong>Mélodies</strong> de Lauscher, essaie de chanter à voix haute la note cherchée <em>avant</em> d’appuyer sur la touche — tu relies ainsi oreille, voix et doigts en un seul réflexe.</p>
    </article>
  `;
}
function renderVocalsReferenceHTML_FR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">La voix humaine</span>
        <span class="k-ratio-chip">Le premier instrument</span>
      </div>
      <h4>Comment la voix humaine produit le son</h4>
      <p>Ta voix réunit trois systèmes acoustiques complets au sein d’un seul instrument vivant. Contrairement à une guitare ou à une flûte, sa « caisse de résonance » se métamorphose en quelques millisecondes — sculptant hauteur, puissance, harmoniques, voyelles et consonnes à la fois.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. La source d’énergie (Souffle &amp; Soutien)</strong>
          À l’inspiration, le <em>diaphragme</em> s’abaisse pour ouvrir les poumons. Au chant, abdominaux et intercostaux régulent une <em>pression sous-glottique</em> régulière (« appui du souffle ») sans jamais serrer la gorge.
        </div>
        <div class="physics-fact-item">
          <strong>2. Le vibrateur (Larynx &amp; Cordes vocales)</strong>
          Dans le larynx s’étirent deux <em>plis vocaux</em> élastiques. Le flux d’air les aspire l’un contre l’autre puis les écarte en cadence (100 à 1 000 fois par seconde via l’<em>effet Bernoulli</em>), produisant un timbre brut riche en harmoniques.
        </div>
        <div class="physics-fact-item">
          <strong>3. Le résonateur (Conduit vocal &amp; Formants)</strong>
          Gorge, bouche et fosses nasales filtrent ce son brut. Bouger langue, mâchoire, lèvres et voile du palais déplace des pics de résonance appelés <em>formants</em> — transformant un « Ou » rond en un « I » éclatant.
        </div>
        <div class="physics-fact-item">
          <strong>4. Le formant du chanteur (~3 000 Hz)</strong>
          En élargissant le pharynx inférieur, les chanteurs lyriques concentrent l’énergie autour de 2,8–3,2 kHz — là où le spectre de l’orchestre se creuse — permettant à une voix sans micro de porter au-dessus de 80 instruments !
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Écouter un accord choral</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Registres &amp; Techniques</span>
        <span class="k-ratio-chip">Couleurs vocales</span>
      </div>
      <h4>Registres vocaux &amp; Techniques de chant</h4>
      <p>Selon les muscles laryngés engagés — et selon que les cordes vocales vibrent dans toute leur épaisseur ou uniquement sur leurs bords fins — la voix change radicalement de caractère :</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Voix de poitrine (Registre modal, M1)</strong>
          Toute la masse musculaire des cordes vocales vibre ensemble. Donne un timbre chaud, ancré et charnu — notre registre naturel de parole et la base de puissance dans le grave et le médium.
        </div>
        <div class="physics-fact-item">
          <strong>Voix de tête &amp; Fausset (M2)</strong>
          Les cordes vocales s’étirent et s’affinent pour ne vibrer que sur leur bord externe. Offre une couleur légère, flûtée et aérienne (voix de tête lyrique homogène ou <em>falsetto / fausset</em> voilé).
        </div>
        <div class="physics-fact-item">
          <strong>Voix mixte</strong>
          Jette un pont fluide à travers le <em>passaggio</em> (passage entre registres). Un équilibre musculaire précis garde un timbre unifié du grave à l’aigu sans cassure soudaine.
        </div>
        <div class="physics-fact-item">
          <strong>Belting (Pop, Comédie musicale, Gospel)</strong>
          Projette l’assise de la voix de poitrine jusque dans l’aigu grâce à un soutien franc et des voyelles ouvertes — présence directe et puissante, en général jusqu’à Ré5–Fa5 (voix de femmes) ou La4–Do5 (voix d’hommes).
        </div>
        <div class="physics-fact-item">
          <strong>Vibrato</strong>
          Une oscillation naturelle, souple et périodique de hauteur et d’intensité autour de 5–7 Hz. Apporte chaleur aux notes tenues et aide une voix soliste à se détacher du chœur.
        </div>
        <div class="physics-fact-item">
          <strong>Scat &amp; Chant diphonique (harmonique)</strong>
          Le <em>scat</em> jazz imite les chorus d’instruments à vent sur des syllabes rythmées (« shoo-be-doo »). Dans le <em>chant diphonique</em>, la forme précise de la langue amplifie une harmonique étroite sur un bourdon jusqu’à faire entendre deux notes simultanées !
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Écriture chorale (SATB)</span>
        <span class="k-ratio-chip">Pupitres &amp; Tessitures</span>
      </div>
      <h4>Au cœur du chœur : pupitres SATB &amp; Tessitures</h4>
      <p>Les chœurs mixtes du monde entier suivent l’ordre <strong>SATB</strong> — nommé de l’aigu au grave d’après les quatre grands pupitres. Les grands chœurs symphoniques divisent souvent chaque pupitre en Divisi I et II, formant huit voix : <em>SSAATTBB</em>.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Soprano (S) • Tessiture typique Do4–Do6 (C4–C6)</strong>
          La voix féminine ou d’enfant la plus aiguë. Porte le plus souvent la mélodie principale, les harmonies supérieures et l’éclat cristallin.
        </div>
        <div class="physics-fact-item">
          <strong>Alto (A) • Tessiture typique Fa3–Mi5 (F3–E5)</strong>
          La voix féminine grave (ou contre-ténor). Nourrit la chaleur intérieure de l’harmonie (tierces, septièmes, retards expressifs) juste sous la mélodie.
        </div>
        <div class="physics-fact-item">
          <strong>Ténor (T) • Tessiture typique Do3–La4 (C3–A4)</strong>
          La voix masculine aiguë (souvent notée en clé de sol octaviée sonnant une octave plus bas !). Relie les moitiés haute et basse avec des contre-chants lyriques ou des aigus solaires.
        </div>
        <div class="physics-fact-item">
          <strong>Basse (B) • Tessiture typique Mi2–Mi4 (E2–E4)</strong>
          Le pupitre masculin le plus grave et la fondation acoustique du chœur. Les basses fixent la fondamentale — quand elles sont parfaitement justes, tout l’accord s’aligne d’un coup.
        </div>
        <div class="physics-fact-item">
          <strong>Mezzo-soprano, Baryton &amp; Contre-ténor</strong>
          Trois voix intermédiaires essentielles : <em>Mezzo</em> (La3–La5, pont riche entre Soprano et Alto), <em>Baryton</em> (Sol2–Sol4, la tessiture masculine la plus fréquente) et <em>Contre-ténor</em> (tessiture d’alto masculin par voix de tête travaillée).
        </div>
        <div class="physics-fact-item">
          <strong>Autres formations vocales</strong>
          Les <em>chœurs à voix égales (SSAA)</em> et <em>chœurs d’hommes (TTBB / Barbershop)</em> serrent les accords pour exalter les harmoniques. Les groupes <em>a cappella</em> modernes ajoutent du beatbox en guise de batterie.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Registre Soprano</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Registre Alto</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Registre Ténor</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Fondation Basse</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Justesse &amp; Écoute</span>
        <span class="k-ratio-chip">Intonation juste</span>
      </div>
      <h4>Pourquoi un chœur a cappella sonne parfois plus pur qu’un piano</h4>
      <p>Les pianos sont accordés en <strong>tempérament égal à 12 demi-tons</strong> : leurs tierces majeures sont environ 14 cents trop hautes afin que les douze tonalités restent jouables. Les chanteurs, eux, ne sont liés ni à des frettes ni à des marteaux fixes.</p>
      <p>En chantant sans accompagnement, de bons choristes ajustent instinctivement leurs intervalles vers des <strong>rapports purs d’intonation juste</strong> (2:1 octave, 3:2 quinte, 5:4 tierce majeure). À l’instant où la tierce majeure se cale sans aucun battement, les harmoniques communes se renforcent mutuellement — et tout l’accord s’épanouit soudainement avec un éclat saisissant (le fameux « barbershop ring »).</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ Empiler voix par voix (Basse → Sop.)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Accord choral SATB complet</button>
        <button class="btn-tool" data-open-warmup="true">▶ Ouvrir l’échauffement vocal 5 min</button>
      </div>
    </article>
  `;
}
const INTERVAL_ENCYCLOPEDIA_FR = [{"key":"P1","symbol":"P1","name":"Unisson juste","semitones":0,"ratio":"1 : 1","ratioExplain":"1 : 1 signifie que les deux notes vibrent exactement à la même vitesse. Pendant que la note 1 accomplit un cycle, la note 2 en accomplit un : c’est rigoureusement la même hauteur.","category":"pure","mood":"Fusion totale, repos, identité","physics":"Les deux sons partagent exactement la même fréquence (ex. 261,6 Hz et 261,6 Hz). Leurs ondes sonores se superposent à l’unisson parfait.","songsAsc":"« One Note Samba » (mélodie du couplet sur une seule note), début de « Thank You for the Music » (ABBA – deux premières syllabes)","songsDesc":"Toute note répétée en motif rythmique (ex. l’intro de « Poker Face » de Lady Gaga)"},{"key":"m2","symbol":"m2","name":"Seconde mineure","semitones":1,"ratio":"16 : 15","ratioExplain":"16 : 15 signifie que la note aiguë vibre à peine plus vite que la note grave. Leurs crêtes ne coïncident que tous les 16 cycles (ou 15 de la note grave), créant de nets battements entre les deux.","category":"tension","mood":"Furtive, tendue, mystérieuse, pressante (Note sensible !)","physics":"Les ondes mettent 16 cycles à se resynchroniser. Comme les deux hauteurs sont très proches dans l’oreille interne, elles produisent une forte rugosité acoustique.","songsAsc":"Thème des « Dents de la mer » (Jaws), « La Panthère rose » (pas chromatique), « La Lettre à Élise » (Mi–Ré#–Mi)","songsDesc":"« La Lettre à Élise » (Beethoven – deux premières notes Mi → Ré#), « Joy to the World » (premier pas descendant)"},{"key":"M2","symbol":"M2","name":"Seconde majeure","semitones":2,"ratio":"9 : 8","ratioExplain":"9 : 8 signifie que 8 vibrations de la note grave coïncident avec 9 vibrations de la note aiguë. Assez proches pour rester liées, mais assez espacées pour dessiner un pas mélodique clair.","category":"major","mood":"Pas naturel, narratif, ouvert, début de mélodie","physics":"Le rapport 9:8 naît naturellement en empilant deux quintes justes avant de redescendre d’une octave. On l’entend comme un premier pas hors de chez soi.","songsAsc":"« Frère Jacques » (Do → Ré), « Joyeux Anniversaire » (« Jo-yeux anni-VER-saire »), « Douce nuit »","songsDesc":"« Yesterday » (The Beatles – « Yes-ter-day »), « Marie avait un petit agneau »"},{"key":"m3","symbol":"m3","name":"Tierce mineure","semitones":3,"ratio":"6 : 5","ratioExplain":"6 : 5 signifie que pendant que la note grave vibre 5 fois, la note aiguë vibre 6 fois. Un rapport compact et stable qui sonne chaleureux, doux et profondément expressif.","category":"minor","mood":"Intime, chaleureuse, mélancolique, posée et expressive","physics":"À 6:5, le rapport reste très doux (consonant), mais plus resserré que la tierce majeure — c’est le cœur émotionnel de tout accord mineur.","songsAsc":"« Seven Nation Army » (The White Stripes – premier saut du riff), « Greensleeves », « Smoke on the Water » (premier pas)","songsDesc":"« Hey Jude » (The Beatles – « Hey Jude »), le chant du coucou dans les bois, « So Long, Farewell »"},{"key":"M3","symbol":"M3","name":"Tierce majeure","semitones":4,"ratio":"5 : 4","ratioExplain":"5 : 4 signifie que 5 cycles de la note aiguë tiennent proprement dans 4 cycles de la fondamentale. Comme 5 et 4 sont de petits entiers, les deux sons fusionnent en une couleur majeure rayonnante.","category":"major","mood":"Lumineuse, amicale, franche, confiante (le cœur de la triade majeure)","physics":"Le rapport 5:4 apparaît naturellement très tôt dans la série des harmoniques (5e harmonique) de toute voix ou corde pincée.","songsAsc":"« When the Saints Go Marching In », « Morning Has Broken » (Cat Stevens), « Kumbaya »","songsDesc":"« Summertime » (Gershwin), « Swing Low, Sweet Chariot », le motif initial de la 5e Symphonie de Beethoven"},{"key":"P4","symbol":"P4","name":"Quarte juste","semitones":5,"ratio":"4 : 3","ratioExplain":"4 : 3 signifie que pendant que la note grave vibre 3 fois, la note aiguë vibre 4 fois. Toutes les 3 vagues, les deux crêtes se retrouvent exactement alignées !","category":"pure","mood":"Appel, solennelle, fanfare, grand espace ouvert","physics":"Renversement de la quinte juste dans l’octave, la quarte possède un rapport net de 4:3. Seule, elle est très stable ; au-dessus d’une basse, elle appelle souvent une descente vers la tierce.","songsAsc":"« La Marseillaise » (« Al-lons en-FANTS »), « Marche nuptiale » (Wagner), thème d’« Harry Potter » (Hedwig)","songsDesc":"« Une petite musique de nuit » (Mozart – premier intervalle), « Adeste Fideles »"},{"key":"TT","symbol":"TT","name":"Triton (4te aug. / 5te dim.)","semitones":6,"ratio":"env. 45 : 32","ratioExplain":"45 : 32 signifie que les deux ondes peinent à trouver un point d’entente : elles ne se réalignent qu’après 32 et 45 cycles. L’oreille perçoit ce croisement permanent comme une tension électrique !","category":"tension","mood":"Flottant, mystérieux, électrisant, irrésolu","physics":"Au piano, il coupe l’octave exactement en deux (6 demi-tons). Faute de multiple simple commun, il engendre un frottement harmonique indubitable — le moteur interne de l’accord de dominante (V7).","songsAsc":"Générique des « Simpson » (« The Simp-sons »), « Maria » (West Side Story)","songsDesc":"« Black Sabbath » (riff d’ouverture), « YYZ » (Rush)"},{"key":"P5","symbol":"P5","name":"Quinte juste","semitones":7,"ratio":"3 : 2","ratioExplain":"3 : 2 signifie que la note aiguë vibre exactement une fois et demie (1,5×) plus vite que la fondamentale. Deux vagues graves contiennent trois vagues aiguës sans aucune oscillation : stabilité pure !","category":"pure","mood":"Héroïque, puissante, enracinée, limpide (ossature des power chords)","physics":"Juste après l’octave, 3:2 est le rapport de fréquences le plus simple de la musique. C’est pourquoi même une guitare électrique très saturée jouant des quintes garde un son net.","songsAsc":"Thème principal de « Star Wars », « Ah ! vous dirai-je, maman », « Ainsi parlait Zarathoustra » (2001)","songsDesc":"Thème des « Pierrafeu » (The Flintstones), générique de « Game of Thrones » (premier saut descendant)"},{"key":"m6","symbol":"m6","name":"Sixte mineure","semitones":8,"ratio":"8 : 5","ratioExplain":"8 : 5 signifie que 5 cycles de la fondamentale correspondent à 8 cycles de la note aiguë. Le geste paraît ample, lyrique et teinté d’une douce nostalgie.","category":"minor","mood":"Nostalgique, dramatique, douce-amère, cinématographique","physics":"Renversement de la tierce majeure (8:5). Elle associe une grande amplitude mélodique à la tendresse du mode mineur.","songsAsc":"« The Entertainer » (Scott Joplin – après l’anacrouse), « In My Life » (The Beatles – intro guitare)","songsDesc":"Thème du film « Love Story » (Where Do I Begin)"},{"key":"M6","symbol":"M6","name":"Sixte majeure","semitones":9,"ratio":"5 : 3","ratioExplain":"5 : 3 signifie que pendant que la fondamentale vibre 3 fois, la note aiguë vibre 5 fois. Ces petits nombres entiers donnent à ce grand saut une chaleur chantante toute particulière.","category":"major","mood":"Rayonnante, généreuse, pastorale, accueillante","physics":"Étroitement liée à la tierce mineure (son renversement), le rapport 5:3 sonne fluide, lyrique et très naturel à chanter.","songsAsc":"« My Bonnie Lies Over the Ocean », « Vive le vent » (couplet), jingle NBC","songsDesc":"« The Music of the Night » (Le Fantôme de l’Opéra), « Man in the Mirror » (Michael Jackson – « I’m gonna make a change »)"},{"key":"m7","symbol":"m7","name":"Septième mineure","semitones":10,"ratio":"16 : 9","ratioExplain":"16 : 9 (ou 7 : 4 dans la série naturelle des harmoniques) s’arrête juste avant le doublement de l’octave (2:1). Ce léger écart confère au blues, à la soul et au funk leur attrait détendu.","category":"tension","mood":"Bluesy, décontractée, soul, avec une attraction douce vers le bas","physics":"Apparaît naturellement comme le 7e harmonique (7:4). Plutôt que de sonner dure, elle assouplit la rigidité et propulse les accords de 7e de dominante.","songsAsc":"« The Winner Takes It All » (ABBA), « Somewhere » (West Side Story – « There’s a place for us »), thème original de « Star Trek »","songsDesc":"« Watermelon Man » (Herbie Hancock)"},{"key":"M7","symbol":"M7","name":"Septième majeure","semitones":11,"ratio":"15 : 8","ratioExplain":"15 : 8 se trouve à un seul petit demi-ton de 16 : 8 (l’octave 2:1 !). Comme les deux sons se frôlent sans fusionner à l’octave, l’intervalle scintille d’une tension raffinée.","category":"tension","mood":"Rêveuse et veloutée (dans un accord Maj7) ou mordante et tendue (isolée)","physics":"À un demi-ton sous l’octave (15:8). Jouée nue contre la basse, elle frotte vivement ; mais enveloppée dans une triade majeure (DoMaj7), elle devient toute douceur jazz.","songsAsc":"« Take On Me » (a-ha – début du refrain), « Don’t Know Why » (Norah Jones), thème de « Superman » (pont)","songsDesc":"« I Love You » (Cole Porter)"},{"key":"P8","symbol":"P8","name":"Octave juste","semitones":12,"ratio":"2 : 1","ratioExplain":"2 : 1 signifie que la note aiguë vibre exactement deux fois plus vite que la note grave (demi-longueur d’onde). Chaque vague longue encadre proprement deux vagues courtes : elles fusionnent presque en un seul son !","category":"pure","mood":"Espace, clarté, accomplissement — la même note à l’étage supérieur","physics":"Doublement exact de la fréquence (2:1). Quand des hommes chantent la « même » mélodie avec des femmes ou des enfants, ils chantent spontanément à l’octave.","songsAsc":"« Somewhere Over the Rainbow » (Le Magicien d’Oz), « Singin’ in the Rain »","songsDesc":"« Willow Weep for Me »"},{"key":"m9","symbol":"m9","name":"Neuvième mineure","semitones":13,"ratio":"32 : 15","ratioExplain":"32 : 15 signifie que la note aiguë vibre un peu plus de deux fois plus vite que la fondamentale (octave + seconde mineure). Ce rapport tendu crée un mordant harmonique intense et ardent.","category":"tension","mood":"Exotique, dramatique, haute tension (flamenco & jazz altéré)","physics":"Une octave plus un demi-ton. L’écart d’octave adoucit un peu la dureté rapprochée de la seconde mineure, tout en conservant son caractère incisif.","songsAsc":"Accords de dominante altérés en jazz (V7♭9) et traits de guitare flamenco","songsDesc":"Accents dramatiques de musiques de film"},{"key":"M9","symbol":"M9","name":"Neuvième majeure","semitones":14,"ratio":"9 : 4","ratioExplain":"9 : 4 signifie que pendant que la fondamentale vibre 4 fois, la note aiguë accomplit 9 cycles (plus du double). Ce grand écart donne une couleur aérienne, lumineuse et moderne.","category":"major","mood":"Aérienne, moderne, flottante et soyeuse (pop & néo-soul)","physics":"Une octave plus une seconde majeure (ou deux quintes empilées : Do → Sol → Ré). Donne une largeur scintillante aux accords add9 et maj9.","songsAsc":"« Every Breath You Take » (The Police – le célèbre arpège de guitare monte tout droit jusqu’à la 9e !)","songsDesc":"Voicings de piano pop et R&B contemporains"}];
const CADENCE_ENCYCLOPEDIA_FR = [{"id":"authentic","category":"classic","name":"La cadence parfaite classique","formula":"I – IV – V – I","tag":"Fondation & Maison","tagClass":"tag-sage","bars":["I","IV","V","I"],"whyItWorks":"Raconte une histoire complète en quatre mesures : **I (Tonique)** pose le décor de la maison. **IV (Sous-dominante)** ouvre la porte et part explorer. **V (Dominante)** crée la tension maximale grâce à sa note sensible, puis **I** ramène tout au repos.","songs":["« Twist and Shout » – The Beatles (I – IV – V)","« La Bamba » – Ritchie Valens","« Three Little Birds » – Bob Marley","D’innombrables chansons populaires et standards intemporels"]},{"id":"plagal-amen","category":"classic","name":"La cadence plagale (« Amen »)","formula":"I – IV – I","tag":"Douce & Solennelle","tagClass":"tag-sage","bars":["I","IV","I"],"whyItWorks":"Contrairement à la Dominante tendue (**V**), l’accord **IV** ne comporte pas de note sensible appelant brutalement la tonique. Ainsi **IV → I** ne claque pas : il se pose avec chaleur et douceur, comme le célèbre « Amen » des cantiques.","songs":["« Hey Jude » – The Beatles (longue coda « Na-na-na » sur ♭VII–IV–I)","« Let It Be » – The Beatles (interlude Fa–Do)","Fins de gospels et chorals traditionnels (« Amen »)"]},{"id":"half-cadence","category":"classic","name":"La demi-cadence (Question ouverte)","formula":"I – IV – ii – V","tag":"Tension suspendue","tagClass":"tag-peach","bars":["I","IV","ii","V"],"whyItWorks":"S’arrêter en pleine phrase sur la **Dominante (V)** agit comme deux points musicaux : « attention, la suite arrive ! » Dans un couplet ou pré-refrain, cette suspension rend l’entrée du refrain sur **I** d’autant plus forte.","songs":["Thèmes de sonates classiques (Mozart, Haydn)","Presque tous les pré-refrains pop juste avant l’explosion du refrain","« Ode à la joie » – Ludwig van Beethoven (fin de la première phrase)"]},{"id":"pachelbel","category":"classic","name":"La marche de Pachelbel","formula":"I – V – vi – iii – IV – I – IV – V","tag":"Du Baroque à la Pop","tagClass":"tag-lilac","bars":["I","V","vi","iii","IV","I","IV","V"],"stepMs":1500,"chordDur":1.38,"whyItWorks":"Un coup de génie à la basse datant des alentours de 1700 : la basse descend et bondit avec évidence (**Do → Sol → La → Mi → Fa → Do → Fa → Sol**). Chaque maillon s’emboîte sans accroc, créant une boucle de huit accords à la fois sereine et propulsive.","songs":["« Canon en Ré » – Johann Pachelbel","« Basket Case » – Green Day","« Memories » – Maroon 5","« Go West » – Village People / Pet Shop Boys"]},{"id":"pop4","category":"pop","name":"Les « 4 accords magiques » de la pop","formula":"I – V – vi – IV","tag":"Classique Pop","tagClass":"tag-peach","bars":["I","V","vi","IV"],"whyItWorks":"Sans doute la suite la plus fructueuse des 50 dernières années ! Son secret : au beau milieu se cache une **cadence rompue (V → vi)** qui pince instantanément le cœur. Et terminer sur **IV** laisse l’accord ouvert pour boucler le refrain à l’infini.","songs":["« Let It Be » – The Beatles (couplet)","« Someone Like You » – Adele (refrain)","« With or Without You » – U2","« No Woman, No Cry » – Bob Marley","« Don’t Stop Believin’ » – Journey"]},{"id":"doowop","category":"pop","name":"L’anatole des années 50 / Doo-Wop","formula":"I – vi – IV – V","tag":"Soul & Rétro","tagClass":"tag-lilac","bars":["I","vi","IV","V"],"whyItWorks":"Depuis la Tonique lumineuse (**I**), l’harmonie glisse tendrement vers son **relatif mineur (vi)** — qui partage deux notes communes ! De là, **IV** et **V** créent un élan nostalgique irrésistible vers la première mesure.","songs":["« Stand By Me » – Ben E. King","« Every Breath You Take » – The Police","« Unchained Melody » – The Righteous Brothers","« Happiness Is a Warm Gun » – The Beatles (coda)"]},{"id":"sad-pop","category":"pop","name":"La boucle pop émotionnelle en mineur","formula":"vi – IV – I – V","tag":"Mélancolie & Élan","tagClass":"tag-lilac","bars":["vi","IV","I","V"],"whyItWorks":"L’astuce géniale : ce sont exactement les quatre mêmes accords que « I – V – vi – IV », simplement décalés pour démarrer sur le **relatif mineur (vi)** ! Ce départ mineur transforme l’humeur solaire en intensité poignante tout en gardant la puissance de **I** et **V**.","songs":["« Zombie » – The Cranberries (Mim – Do – Sol – Ré)","« Save Tonight » – Eagle-Eye Cherry","« Numb » – Linkin Park","« Despacito » – Luis Fonsi"]},{"id":"minor-plagal","category":"pop","name":"La sous-dominante mineure (douce-amère)","formula":"I – IV – iv – I","tag":"Cinéma & Nostalgie","tagClass":"tag-peach","bars":["I","IV","iv","I"],"whyItWorks":"L’un des gestes les plus émouvants de l’harmonie : on se dirige avec entrain vers **IV (Fa majeur)**, avant que ce même accord ne fonde en **iv (Fa mineur)** — un *emprunt modal* au Do mineur. À l’intérieur, le **La** descend d’un demi-ton vers **Lab**, puis glisse vers **Sol** sur I.","songs":["« In My Life » – The Beatles","« Don’t Look Back in Anger » – Oasis (pré-refrain Fa → Fam → Do)","« Wake Me Up When September Ends » – Green Day","Ballades Disney classiques & fins de films de l’âge d’or"]},{"id":"creep-chromatic","category":"pop","name":"La ligne chromatique ascendante (« Creep »)","formula":"I – III7 – IV – iv","tag":"Classique poignant","tagClass":"tag-lilac","bars":["I","III7","IV","iv"],"whyItWorks":"Écoute la voix intérieure cachée : **Do (I)** tient **Sol** ; le majeur inattendu **Mi7 (III7)** le hisse vers **Sol#** ; **Fa (IV)** monte à **La** ; et **Fam (iv)** redescend avec nostalgie vers **Lab**. Ce fil chromatique (**Sol → Sol# → La → Lab**) soude toute la grille.","songs":["« Creep » – Radiohead","« The Air That I Breathe » – The Hollies","« Get Free » – Lana Del Rey"]},{"id":"royal-road","category":"pop","name":"La « Voie Royale » (Ōdō Shinkō)","formula":"IV – V – iii – vi","tag":"Hymne J-Pop & Anime","tagClass":"tag-sage","bars":["IV","V","iii","vi"],"whyItWorks":"Célèbre au Japon comme la progression royale : elle démarre déjà lancée sur **IV**, traverse **V** à toute allure, puis esquive **I** pour glisser par **iii** vers **vi**. Éviter la résolution complète crée cet élan cinématographique sans fin.","songs":["« Kimi wa Rock o Kikanai » – Aimyon (J-pop, refrain)","« Never Gonna Give You Up » – Rick Astley (refrain)","Innombrables génériques d’anime & thèmes Nintendo (Mario Kart / Zelda)"]},{"id":"sus4-resolve","category":"pop","name":"La résolution de dominante suspendue (sus4)","formula":"I – IV – Vsus4 – V – I","tag":"Suspension élégante","tagClass":"tag-sage","bars":["I","IV","Vsus4","V","I"],"whyItWorks":"Sur **Vsus4**, la tierce majeure de la dominante (**Si** dans l’accord de Sol) est retenue et remplacée par la quarte (**Do**). Cette suspension lumineuse glisse ensuite d’un demi-ton (**Do → Si**) vers le **V** pur avant d’atterrir sur **I**.","songs":["« Crazy Little Thing Called Love » – Queen","« Pinball Wizard » – The Who"]},{"id":"deceptive","category":"epic","name":"La cadence rompue (Évitée)","formula":"I – IV – V – vi","tag":"Rebondissement","tagClass":"tag-lilac","bars":["I","IV","V","vi"],"whyItWorks":"Après **I – IV – V**, ton cerveau attend avec certitude un **I** majeur triomphant. La sensible monte bien vers Do — mais dessous, la basse tombe sur **La** au lieu de Do (donnant **La mineur**). Frisson de surprise garanti !","songs":["« Hallelujah » – Leonard Cohen (sur « the minor fall, the major lift… »)","« Livin’ on a Prayer » – Bon Jovi","Grands climax de musiques de film (Hans Zimmer, John Williams)"]},{"id":"mario-cadence","category":"epic","name":"La cadence « Mario » (Fanfare de victoire)","formula":"I – ♭VI – ♭VII – I","tag":"Fanfare Jeu Vidéo","tagClass":"tag-peach","bars":["I","bVI","bVII","I"],"whyItWorks":"Deux accords majeurs empruntés directement au mineur parallèle — **♭VI (Lab majeur)** et **♭VII (Sib majeur)** — gravissent deux tons entiers (**Lab → Sib → Do**), déclenchant aussitôt une sensation d’aventure et de niveau gagné !","songs":["« Super Mario Bros. » – Fanfare de fin de niveau (Nintendo)","« With a Little Help from My Friends » – The Beatles / Joe Cocker (final)","« P.S. I Love You » – The Beatles & finales rock grandioses"]},{"id":"mixolydian-rock","category":"epic","name":"La cadence Rock de stade (Mixolydienne)","formula":"I – ♭VII – IV – I","tag":"Rock & Assurance","tagClass":"tag-sage","bars":["I","bVII","IV","I"],"whyItWorks":"Sans sensible académique : remplacer V par **♭VII (Sib majeur en Do)** confère à la tonique une démarche rock mixolydienne terrienne et rebelle. On descend d’un ton entier de **I** à **♭VII**, puis on roule avec puissance sur **IV** vers **I**.","songs":["« Sweet Child o’ Mine » – Guns N’ Roses","« Sympathy for the Devil » – The Rolling Stones","« Hey Jude » – The Beatles (vamp du refrain)","« Royals » – Lorde"]},{"id":"andalusian","category":"epic","name":"La cadence andalouse","formula":"vi – V – IV – III7","tag":"Flamenco & Drame","tagClass":"tag-peach","bars":["vi","V","IV","III7"],"whyItWorks":"Des siècles de fougue en quatre accords : la basse descend implacablement degré par degré (**La → Sol → Fa → Mi**) avant de s’embraser sur la dominante majeure **Mi7 (III7)**, qui relance irrésistiblement le cycle.","songs":["« Hit the Road Jack » – Ray Charles","« Smooth Criminal » – Michael Jackson","« Sultans of Swing » – Dire Straits (couplet)"]},{"id":"jazz251","category":"jazz","name":"Le II–V–I (Cadence reine du Jazz)","formula":"ii – V7 – I – I","tag":"Jazz & Soul","tagClass":"tag-sage","bars":["ii","V7","I","I"],"whyItWorks":"En jazz et en soul, la sus-tonique mineure (**ii**, Rém en Do) remplace IV. L’enchaînement **ii → V7 → I** fait descendre la basse d’une quinte juste à chaque accord (Ré → Sol → Do) : le mouvement harmonique le plus naturel d’Occident.","songs":["« Sunday Morning » – Maroon 5 (quasi tout le morceau repose sur ii – V7 – I !)","« Les Feuilles mortes » (Autumn Leaves) – Standard jazz","« Fly Me to the Moon » – Frank Sinatra"]},{"id":"jazz1625","category":"jazz","name":"L’anatole Swing (I–vi–ii–V)","formula":"Imaj7 – vi – ii – V7 – Imaj7","tag":"Swing & Standards","tagClass":"tag-lilac","bars":["Imaj7","vi","ii","V7","Imaj7"],"whyItWorks":"Le cousin adulte et jazzy du doo-wop : ajouter la septième majeure à **Imaj7 (DoMaj7)** drape le foyer d’un éclat velouté avant que **vi → ii → V7** ne glisse autour du cycle des quintes.","songs":["« I Got Rhythm » – George Gershwin (Anatole / Rhythm Changes)","« Blue Moon » – Richard Rodgers","« Heart and Soul » – Hoagy Carmichael"]},{"id":"tritonesub","category":"jazz","name":"La substitution tritonique","formula":"ii – ♭II7 – I – I","tag":"Arme secrète Jazz","tagClass":"tag-peach","bars":["ii","bII7","I","I"],"whyItWorks":"Comment **Réb7 (♭II7)** peut-il remplacer **Sol7 (V7)** en Do majeur ? Parce que les deux partagent exactement le même **triton** directeur (**Fa et Si/Dob**) ! Pendant ce temps, la basse glisse chromatiquement vers la maison : **Ré → Réb → Do**.","songs":["« The Girl from Ipanema » – Antônio Carlos Jobim","Cadences signatures du lo-fi hip-hop, néo-soul et gospel"]},{"id":"blues12","category":"jazz","name":"La grille de Blues dominante","formula":"I7 – IV7 – I7 – V7 – IV7 – I7","tag":"Blues & Rock’n’Roll","tagClass":"tag-peach","bars":["I7","IV7","I7","V7","IV7","I7"],"whyItWorks":"L’harmonie classique réserve l’accord 7e de dominante au seul degré V. Le blues jette cette règle par la fenêtre et pare chaque degré principal (**I7, IV7, V7**) du frottement mordant entre tierce majeure et septième mineure — pur jus blues.","songs":["« Johnny B. Goode » – Chuck Berry","« Hound Dog » – Elvis Presley","« Sweet Home Chicago » – Robert Johnson / The Blues Brothers"]}];
const CADENCES_REFERENCE_COPY_FR = {"sec1Tag":"1. Repos et tension","sec1Chip":"Quatre conclusions","sec1Title":"Pourquoi les accords ont un but","sec1Lead":"Dans une tonalité, les accords jouent trois rôles : la <strong>tonique</strong> (I) est au repos, la <strong>sous-dominante</strong> (IV) s’en éloigne, la <strong>dominante</strong> (V) y ramène. L’effet d’une phrase dépend surtout du dernier pas.","sec1Aria":"Conclusion","sec1Captions":{"authentic":"<strong>V → I : arrivée.</strong> La sensible de la dominante monte vers la fondamentale et la tension se résout entièrement.","half":"<strong>… → V : ouvert.</strong> La phrase s’arrête sur la tension, comme un texte sur deux-points. La résolution (en pointillé) ne vient qu’après.","deceptive":"<strong>V → vi : détourné.</strong> L’oreille attend I (en pointillé). La sensible se résout bien, mais la basse va vers la fondamentale du relatif mineur.","plagal":"<strong>IV → I : retour en douceur.</strong> IV n’a pas de sensible. Cette fin sonne donc calme et solennelle, c’est le fameux « Amen »."},"sec2Tag":"2. Lexique des cadences","sec2Chip":"{n} enchaînements à écouter","sec2Title":"Des enchaînements célèbres et ce qu’ils cachent","sec2Lead":"Touche un enchaînement : tu l’entends en do majeur et tu vois où va chaque voix. Les bandes larges sont des notes qui restent en place.","sec2GroupAria":"Style","sec2Aria":"Enchaînement d’accords","sec2Line":"Ligne épaisse :","sec2Bass":"basse","sec2Inner":"voix intermédiaire","sec2Top":"voix supérieure","sec3Tag":"3. Boucles","sec3Chip":"Mêmes accords, autre départ","sec3Title":"Le premier accord donne l’ambiance","sec3Lead":"Beaucoup de chansons pop tournent sur les quatre mêmes accords. Décale le début de la boucle et compare.","sec3Aria":"Début de la boucle","sec3Major":"Départ en majeur","sec3Minor":"Départ en mineur","sec3MajorCaption":"<strong>Clair et ouvert</strong>, comme dans « Let It Be » ou « With or Without You ». La boucle finit sur IV au lieu de I, ne se pose jamais tout à fait et veut repartir.","sec3MinorCaption":"<strong>Pensif et nostalgique</strong>, comme dans « Zombie » ou « Numb ». Les accords sont les mêmes, mais le relatif mineur vi donne l’ambiance. Avec I et V, l’énergie remonte."};
const CHORDS_ENCYCLOPEDIA_FR = [{"id":"maj","family":"triad","tagClass":"tag-peach","badge":"Triade • Niveau 1","formula":"1 – 3 – 5","name":"Accord parfait majeur (Do / C)","notesC":"Do · Mi · Sol","structure":"tierce majeure (4 ½T) + tierce mineure (3 ½T)","character":"Lumineux, stable, ouvert et apaisé. C’est la triade la plus équilibrée acoustiquement, car ses notes reflètent les premiers harmoniques (4:5:6) d’une fondamentale.","usage":"Accord de repos et de conclusion de presque tous les morceaux majeurs (Tonique I), refrains rayonnants, hymnes et chansons populaires.","offsets":[0,4,7],"bassMidi":48},{"id":"min","family":"triad","tagClass":"tag-peach","badge":"Triade • Niveau 1","formula":"1 – ♭3 – 5","name":"Accord parfait mineur (Dom / Cm)","notesC":"Do · Mi♭ · Sol","structure":"tierce mineure (3 ½T) + tierce majeure (4 ½T)","character":"Chaleureux, introspectif, doucement mélancolique ou grave. Abaisser la tierce d’un seul demi-ton transforme toute l’atmosphère.","usage":"Tonique des tonalités mineures (i) et degré relatif émouvant (vi) d’innombrables ballades pop.","offsets":[0,3,7],"bassMidi":48},{"id":"dim","family":"triad","tagClass":"tag-peach","badge":"Triade • Niveau 1","formula":"1 – ♭3 – ♭5","name":"Accord diminué (Do° / Cdim)","notesC":"Do · Mi♭ · Sol♭","structure":"tierce mineure (3 ½T) + tierce mineure (3 ½T)","character":"Serré, tendu, inquiet et mystérieux. Entre la fondamentale et la ♭5 se cache un triton (6 ½T) qui réclame une résolution.","usage":"Accord de sensible sur le 7e degré en majeur (vii°) et sur le 2e degré en mineur (ii°), ainsi qu’accord de passage dramatique.","offsets":[0,3,6],"bassMidi":48},{"id":"aug","family":"triad","tagClass":"tag-peach","badge":"Triade • Niveau 1","formula":"1 – 3 – ♯5","name":"Accord augmenté (Do+ / Caug)","notesC":"Do · Mi · Sol♯","structure":"tierce majeure (4 ½T) + tierce majeure (4 ½T)","character":"Flottant, onirique, irréel et légèrement étrange. Comme ses intervalles sont identiques (division symétrique de l’octave en 3), l’oreille perd brièvement ses repères.","usage":"Lignes chromatiques montantes (ex. C → C+ → C6 → C7), ballades des Beatles (« Oh! Darling »), musiques de film et scènes de rêve.","offsets":[0,4,8],"bassMidi":48},{"id":"sus4","family":"sus","tagClass":"tag-sage","badge":"Suspendu • Niveau 2","formula":"1 – 4 – 5","name":"Accord suspendu 4 (Csus4 / Csus)","notesC":"Do · Fa · Sol","structure":"quarte juste (5 ½T) + seconde majeure (2 ½T)","character":"Ouvert, en attente et suspendu — ni majeur ni mineur, car la tierce est remplacée (retardée) par la quarte.","usage":"Se résout classiquement vers la tierce majeure (Csus4 → C). Célébrissime en rock (The Who « Pinball Wizard »), folk et fins solennelles.","offsets":[0,5,7],"bassMidi":48},{"id":"sus2","family":"sus","tagClass":"tag-sage","badge":"Suspendu • Niveau 3","formula":"1 – 2 – 5","name":"Accord suspendu 2 (Csus2)","notesC":"Do · Ré · Sol","structure":"seconde majeure (2 ½T) + quarte juste (5 ½T)","character":"Aérien, vaste, limpide et moderne — encore plus ouvert et moins pressant que sus4, laissant beaucoup d’espace à la voix.","usage":"Pop acoustique, indie, ambient et arpèges de guitare (The Police, Coldplay, Tom Petty « Free Fallin’ »).","offsets":[0,2,7],"bassMidi":48},{"id":"5","family":"sus","tagClass":"tag-sage","badge":"Couleur pratique • Dyade","formula":"1 – 5 (– 8)","name":"Power chord / Accord de quinte (C5)","notesC":"Do · Sol (· Do)","structure":"quinte juste (7 ½T), volontairement sans tierce","character":"Puissant, brut, direct et neutre. Sans tierce, les harmoniques fusionnent proprement même avec une forte distorsion de guitare.","usage":"Pilier du rock, du punk et du metal — une seule position déplaçable sur tout le manche.","offsets":[0,7,12],"bassMidi":48},{"id":"6","family":"sus","tagClass":"tag-sage","badge":"Couleur pratique • 4 sons","formula":"1 – 3 – 5 – 6","name":"Accord majeur de sixte (C6)","notesC":"Do · Mi · Sol · La","structure":"triade majeure + sixte majeure (9 ½T)","character":"Ensoleillé, charmant, nostalgique et chaleureux — sans le frottement d’une septième. (Contient exactement les mêmes notes que Am7 !)","usage":"Swing, fins des Beatles (« She Loves You »), chanson française, guitare hawaïenne et alternative douce à maj7 sur la tonique.","offsets":[0,4,7,9],"bassMidi":48},{"id":"m6","family":"sus","tagClass":"tag-sage","badge":"Couleur pratique • 4 sons","formula":"1 – ♭3 – 5 – 6","name":"Accord mineur de sixte (Cm6)","notesC":"Do · Mi♭ · Sol · La","structure":"triade mineure + sixte majeure (9 ½T)","character":"Doux-amer, élégant et un peu mystérieux : la sixte majeure éclaircit le mineur, et un triton sépare la tierce mineure de la sixte. (Contient exactement les mêmes notes que Aø7 !)","usage":"Sous-dominante mineure avec sixte ajoutée avant la dominante, tonique mineure en jazz et bossa-nova, musique de film et de polar.","offsets":[0,3,7,9],"bassMidi":48},{"id":"add9","family":"sus","tagClass":"tag-sage","badge":"Couleur pratique • 4 sons","formula":"1 – 3 – 5 – 9","name":"Accord add9 (Cadd9)","notesC":"Do · Mi · Sol · Ré","structure":"triade majeure + neuvième majeure (14 ½T), sans 7e","character":"Brillant, frais, émouvant et moderne. Contrairement à sus2, il garde la tierce majeure ; contrairement à maj9, il n’a pas de 7e jazzy.","usage":"Un des accords favoris de la pop et des auteurs-compositeurs (Oasis « Wonderwall », Green Day, ballades acoustiques).","offsets":[0,4,7,14],"bassMidi":48},{"id":"7","family":"seventh","tagClass":"tag-lilac","badge":"Accord de 7e • Niveau 2","formula":"1 – 3 – 5 – ♭7","name":"Accord de septième de dominante (C7)","notesC":"Do · Mi · Sol · Si♭","structure":"triade majeure + septième mineure (10 ½T)","character":"Énergique, bluesy et dynamique. Entre la tierce majeure (Mi) et la septième mineure (Si♭) se tend un triton qui attire fortement vers la tonique (Fa).","usage":"Moteur de l’harmonie occidentale sur le Ve degré (V7 → I) — et dans le blues, couleur terrienne sur les trois accords (I7, IV7, V7).","offsets":[0,4,7,10],"bassMidi":48},{"id":"maj7","family":"seventh","tagClass":"tag-lilac","badge":"Accord de 7e • Niveau 2","formula":"1 – 3 – 5 – 7","name":"Accord de septième majeure (Cmaj7 / CΔ7)","notesC":"Do · Mi · Sol · Si","structure":"triade majeure + septième majeure (11 ½T)","character":"Soyeux, rêveur, raffiné, chaud et suspendu. Le léger frémissement entre la 7e majeure et l’octave donne immédiatement élégance et profondeur.","usage":"Bossa nova, néo-soul, lo-fi, ballades jazz et accords de tonique ou sous-dominante raffinés (Imaj7, IVmaj7).","offsets":[0,4,7,11],"bassMidi":48},{"id":"m7","family":"seventh","tagClass":"tag-lilac","badge":"Accord de 7e • Niveau 2","formula":"1 – ♭3 – 5 – ♭7","name":"Accord mineur 7 (Cm7 / Cmin7)","notesC":"Do · Mi♭ · Sol · Si♭","structure":"triade mineure + septième mineure (10 ½T)","character":"Velouté, détendu, cool et souple. La 7e mineure adoucit la gravité du mineur simple et le rend rond et fluide.","usage":"Omniprésent en funk, R&amp;B, soul, lo-fi et premier maillon de la cadence jazz ii7 – V7 – Imaj7.","offsets":[0,3,7,10],"bassMidi":48},{"id":"m7b5","family":"seventh","tagClass":"tag-lilac","badge":"Accord de 7e • Niveau 3","formula":"1 – ♭3 – ♭5 – ♭7","name":"Accord demi-diminué (Cm7♭5 / Cø7)","notesC":"Do · Mi♭ · Sol♭ · Si♭","structure":"triade diminuée + septième mineure (10 ½T)","character":"Doux-amer, nostalgique, pensif et élégamment sombre. Moins tranchant que le diminué 7, riche d’une tension automnale.","usage":"Le degré II central de toute cadence mineure (iiø7 – V7 – i), célèbre dans « Les Feuilles mortes » (Autumn Leaves) et le cinéma.","offsets":[0,3,6,10],"bassMidi":48},{"id":"dim7","family":"seventh","tagClass":"tag-lilac","badge":"Accord de 7e • Niveau 3","formula":"1 – ♭3 – ♭5 – ♭♭7","name":"Accord de septième diminuée (C°7 / Cdim7)","notesC":"Do · Mi♭ · Sol♭ · Si♭♭ (La)","structure":"3 tierces mineures empilées (3 + 3 + 3 ½T)","character":"Très dramatique et théâtral — renferme deux tritons entrelacés. Parfaitement symétrique : chacune de ses 4 notes peut jouer le rôle de fondamentale !","usage":"Montées de tension en classique et cinéma muet, accord de passage chromatique (C → C♯°7 → Dm7) et joker de modulation.","offsets":[0,3,6,9],"bassMidi":48},{"id":"mMaj7","family":"seventh","tagClass":"tag-lilac","badge":"Accord de 7e • Niveau 3","formula":"1 – ♭3 – 5 – 7","name":"Accord mineur-majeur 7 (Cm(maj7))","notesC":"Do · Mi♭ · Sol · Si","structure":"triade mineure + septième majeure (11 ½T)","character":"Mystérieux, cinématographique et trouble. Ses trois notes supérieures (Mi♭–Sol–Si) dissimulent un accord augmenté !","usage":"Le célèbre accord final « James Bond » et film noir, ainsi que les lignes chromatiques en mineur (« Stairway to Heaven », « My Funny Valentine »).","offsets":[0,3,7,11],"bassMidi":48},{"id":"maj9","family":"extended","tagClass":"tag-peach","badge":"Jazz &amp; Extension • Niveau 4","formula":"1 – 3 – 5 – 7 – 9","name":"Accord majeur 9 (Cmaj9)","notesC":"Do · Mi · Sol · Si · Ré","structure":"accord maj7 + neuvième majeure (14 ½T)","character":"Luxueux, chatoyant, ample et aérien. Un accord complet de Sol majeur (Sol–Si–Ré) flotte au-dessus de la basse Do.","usage":"Néo-soul, fusion, smooth jazz, R&amp;B et accords finaux radieux des arrangements modernes.","offsets":[0,4,7,11,14],"bassMidi":48},{"id":"7b9","family":"extended","tagClass":"tag-peach","badge":"Jazz &amp; Extension • Niveau 4","formula":"1 – 3 – 5 – ♭7 – ♭9","name":"Accord 7♭9 (C7♭9)","notesC":"Do · Mi · Sol · Si♭ · Ré♭","structure":"accord de 7e de dominante + neuvième mineure (13 ½T)","character":"Ardent, dramatique, épicé et avide de résolution. Au-dessus du Do se dresse un accord de 7e diminuée complet (Mi–Sol–Si♭–Ré♭) !","usage":"Dominante classique du jazz et du flamenco vers un accord mineur (V7♭9 → i) — attraction irrésistible.","offsets":[0,4,7,10,13],"bassMidi":48},{"id":"7s9","family":"extended","tagClass":"tag-peach","badge":"Jazz &amp; Extension • Niveau 4","formula":"1 – 3 – 5 – ♭7 – ♯9","name":"Accord 7♯9 • « Accord Hendrix » (C7♯9)","notesC":"Do · Mi · Sol · Si♭ · Ré♯","structure":"accord de 7e de dominante + neuvième augmentée (15 ½T)","character":"Brut, funky, mordant et électrisant ! Donne l’illusion du majeur et du mineur en même temps : la tierce majeure (Mi) en bas frotte contre la ♯9 (sonnant comme Mi♭) en haut.","usage":"Immortalisé par Jimi Hendrix (« Purple Haze »), funk, blues-rock, soul et dominantes jazz modernes.","offsets":[0,4,7,10,15],"bassMidi":48}];
const CHORDS_REFERENCE_COPY_FR = {"sec1Tag":"1. Principe de base","sec1Chip":"Empilement de tierces","sec1Title":"Qu’est-ce qu’un accord — et comment le construit-on ?","sec1Lead":"Un <strong>accord</strong> réunit au moins <strong>trois notes différentes</strong>, jouées ensemble ou en succession rapide (<em>arpège</em>). La recette classique consiste à empiler des <strong>tierces</strong> : prends une note de la gamme, saute la suivante, ajoute celle d’après.","sec1Captions":{"maj":"<strong>Tierce majeure en bas, tierce mineure en haut.</strong> Les notes extrêmes forment une quinte juste de 7 demi-tons (DT) : clair, net et stable.","min":"<strong>Tierce mineure en bas, tierce majeure en haut.</strong> Seule la note du milieu est un demi-ton plus bas qu’en majeur. La quinte reste juste, mais le son devient chaud et pensif.","dim":"<strong>Deux tierces mineures.</strong> Entre les notes extrêmes, il ne reste que 6 demi-tons, un triton : serré, tendu et instable.","aug":"<strong>Deux tierces majeures.</strong> La quinte s’élargit à 8 demi-tons. Les deux écarts sont égaux, si bien que le son flotte sans appui solide."},"sec1After":"Une tierce de plus au sommet transforme la triade en <strong>accord de septième</strong> (<code>7</code>).","sec1BtnBuild":"▶ Note par note","sec1BtnCompare":"▶ Comparer : Majeur ↔ Mineur","lexTag":"2. Encyclopédie des accords","lexChip":"19 types à écouter","lexTitle":"Tous les accords essentiels en un coup d’œil","lexIntro":"Touche un symbole : tu entends l’accord et tu vois les notes qu’il demande au-dessus de <code>C</code>.","filterTriad":"Triades","filterSus":"Sus & Couleurs","filterSeventh":"Accords de 7e","filterExtended":"Jazz & Extensions","lblStructure":"Structure :","lblCharacter":"Caractère :","lblUsage":"Usage & repère auditif :","btnBlock":"▶ Accord plaqué","btnArpUp":"▶ Arpège ↗","btnArpDown":"▶ Arpège ↘","sec3Tag":"3. Renversements & Slash Chords","sec3Chip":"Basse : 1 • 3 • 5 • 7","sec3Title":"Pourquoi la note la plus grave change tout","sec3Lead":"Un accord garde son nom même quand ses notes changent de place. Sa stabilité dépend de la <strong>note la plus grave</strong>.","sec3Captions":["<strong>Fondamentale à la basse.</strong> La position la plus stable, idéale pour commencer et pour conclure.","<strong>Tierce à la basse</strong> (chiffrage <code>6</code>). La fondamentale est passée en haut. Plus léger et plus fluide, l’accord relie ses voisins en douceur.","<strong>Quinte à la basse</strong> (chiffrage <code>6/4</code>). Suspendu, en attente : avant la dominante, il prépare souvent la cadence finale.","<strong>Septième à la basse</strong>, possible seulement avec les accords de septième (chiffrage <code>2</code>). Elle est attirée un degré plus bas, vers la tierce de l’accord d’arrivée : <code>G7/F → C/E</code>."],"sec3WalkTitle":"Les renversements transforment la basse en ligne","sec3Slash":"<strong>Lire les accords avec barre oblique :</strong> l’accord est à gauche de la barre, la note la plus grave à droite. <code>C/E</code> est un renversement. Dans <code>F/G</code>, la basse n’appartient pas à l’accord, ce qui donne le son pop flottant <code>G9sus4</code>.","sec3BtnWalkdown":"▶ Basse descendante (C – G/B – Am – C/G – F)","sec4Tag":"4. Accords diatoniques des degrés","sec4Chip":"Gamme → Accords","sec4Title":"Quels accords vivent naturellement dans une tonalité","sec4Lead":"Empile deux tierces sur chaque degré d’une gamme avec <em>uniquement ses propres notes</em> et un schéma fixe apparaît. Il est <strong>le même dans toutes les tonalités majeures</strong>, et de même dans toutes les tonalités mineures naturelles. Les chiffres en majuscules indiquent le majeur, en minuscules le mineur, ° le diminué.","sec4KeyMajor":"Do majeur","sec4KeyMinor":"La mineur (naturel)","sec4Quality":{"major":"triade majeure,","minor":"triade mineure,","dim":"triade diminuée,"},"sec4Seventh":"avec la septième","sec4MajorNote":"À deux endroits, la gamme n’avance que d’un demi-ton : E–F (Mi–Fa) et B–C (Si–Do). C’est pourquoi la tierce du bas est tantôt majeure, tantôt mineure.","sec4MinorNote":"Les mêmes touches qu’en Do majeur, à partir du degré vi. En mineur, v est souvent remplacé par Mi majeur ou E7 : son Sol♯ est la sensible et ramène à la fondamentale.","sec4MajorDegrees":[{"roman":"I","name":"C (Do)","sub":"Cmaj7 • Maj","cls":"is-major","seq":"48:60,64,67"},{"roman":"ii","name":"Dm (Rém)","sub":"Dm7 • Min","cls":"is-minor","seq":"50:62,65,69"},{"roman":"iii","name":"Em (Mim)","sub":"Em7 • Min","cls":"is-minor","seq":"52:64,67,71"},{"roman":"IV","name":"F (Fa)","sub":"Fmaj7 • Maj","cls":"is-major","seq":"53:65,69,72"},{"roman":"V","name":"G (Sol)","sub":"G7 • Maj","cls":"is-major","seq":"55:67,71,74"},{"roman":"vi","name":"Am (Lam)","sub":"Am7 • Min","cls":"is-minor","seq":"57:69,72,76"},{"roman":"vii°","name":"B° (Si°)","sub":"Bm7♭5 • Dim","cls":"is-dim","seq":"59:71,74,77"}],"sec4MinorDegrees":[{"roman":"i","name":"Am (Lam)","sub":"Am7 • Min","cls":"is-minor","seq":"45:57,60,64"},{"roman":"ii°","name":"B° (Si°)","sub":"Bm7♭5 • Dim","cls":"is-dim","seq":"47:59,62,65"},{"roman":"III","name":"C (Do)","sub":"Cmaj7 • Maj","cls":"is-major","seq":"48:60,64,67"},{"roman":"iv","name":"Dm (Rém)","sub":"Dm7 • Min","cls":"is-minor","seq":"50:62,65,69"},{"roman":"v","name":"Em (Mim)","sub":"Em7 (ou E7)","cls":"is-minor","seq":"52:64,67,71"},{"roman":"VI","name":"F (Fa)","sub":"Fmaj7 • Maj","cls":"is-major","seq":"53:65,69,72"},{"roman":"VII","name":"G (Sol)","sub":"G7 • Maj","cls":"is-major","seq":"55:67,71,74"}],"sec4BtnMajScale":"▶ Écouter les 7 degrés en Do majeur (I → vii° → I)","sec4BtnMinScale":"▶ Écouter les 7 degrés en La mineur (i → VII → i)","sec5Tag":"5. Enrichissements, Voicings & Conduite des voix","sec5Chip":"9 • 11 • 13 & Voice Leading","sec5Title":"De la position de base au son professionnel","sec5ExtTitle":"9, 11 et 13 : compter au-delà de l’octave","sec5ExtText":"Si tu continues à compter au-delà de l’octave (<code>8</code>), tu retrouves 2, 4 et 6 sous le nom de <strong>neuvième</strong>, <strong>onzième</strong> et <strong>treizième</strong>. Là-haut, elles ne frottent presque plus contre la fondamentale et colorent le son.","sec5ExtLow":"en bas","sec5ExtHigh":"au-dessus","sec5MixTitle":"sus2, add9, 9 ou maj9 ?","sec5MixText":"<code>sus2</code> remplace la tierce, <code>add9</code> la garde. Avec une septième, c’est sa taille qui décide : <code>C9</code> contient la mineure, <code>Cmaj9</code> la majeure. Touche un symbole pour l’entendre.","sec5Guide":"<strong>Notes guides :</strong> la tierce et la septième définissent presque tout le caractère d’un accord de septième. Dans un voicing fourni, la quinte juste peut manquer, car elle résonne déjà dans les harmoniques de la fondamentale.","sec5VoiceTitle":"Conduite des voix : de petits pas au lieu de sauts","sec5VoiceAria":"Conduite des voix","sec5VoiceJumpy":"États fondamentaux seuls","sec5VoiceSmooth":"Petits pas","sec5JumpyCaption":"Toute la main saute : ensemble, les trois voix parcourent {n} demi-tons.","sec5SmoothCaption":"Les mêmes accords : <strong>les notes communes restent en place</strong> (lignes larges) et les autres vont à la note la plus proche. Cela ne fait que {n} demi-tons en tout, et l’enchaînement sonne calme et chantant.","sec6Tag":"6. Mémo Lead Sheet","sec6Chip":"Lire les symboles","sec6Title":"Déchiffrer tous les symboles d’accords","sec6Intro":"Le même accord s’écrit souvent de plusieurs façons. Voici les plus courantes en un coup d’œil :","sec6Rows":[{"code":"C","meaning":"Triade majeure (1–3–5)"},{"code":"Cm · Cmin · C-","meaning":"Triade mineure (1–♭3–5)"},{"code":"C7","meaning":"Septième de dominante (1–3–5–♭7)"},{"code":"Cmaj7 · CΔ · CΔ7 · CM7","meaning":"Septième majeure (1–3–5–7)"},{"code":"Cm7 · C-7","meaning":"Accord mineur 7 (1–♭3–5–♭7)"},{"code":"C° · Cdim / C°7","meaning":"Diminué / Septième diminuée"},{"code":"Cø7 · Cm7♭5","meaning":"Demi-diminué (1–♭3–♭5–♭7)"},{"code":"C+ · Caug · C(♯5)","meaning":"Triade augmentée (1–3–♯5)"},{"code":"Csus4 (Csus) · Csus2","meaning":"Suspendu : 3e remplacée par 4e ou 2e"},{"code":"Cadd9 · C6 · C/E","meaning":"9e ajoutée (sans 7e) · Sixte · Basse Mi"}],"sec6Note":"<strong>M majuscule ou minuscule ?</strong> <code>CM7</code> signifie <em>majeur 7</em>, <code>Cm7</code> signifie <em>mineur 7</em>. Dans les partitions allemandes et d’Europe centrale, le <code>B</code> international s’écrit en général <code>H</code> et le <code>B♭</code> s’écrit <code>B</code>. Choisis ta notation dans les Paramètres.","sec7Tag":"7. Boussole auditive","sec7Chip":"Méthode en 4 étapes","sec7Title":"Comment reconnaître les accords à l’oreille","sec7Steps":["<strong>1. Couleur de base :</strong> l’accord sonne-t-il clair (majeur), chaud (mineur), ouvert (sus2/sus4) ou tendu (diminué/augmenté) ?","<strong>2. Quinte :</strong> est-elle solide (juste), resserrée (♭5 : diminué, demi-diminué) ou étirée (♯5 : augmenté) ?","<strong>3. Septième :</strong> entends-tu un fin scintillement (<code>maj7</code>), un élan vers l’avant (<code>7</code>) ou un son doux et rond (<code>m7</code>) ?","<strong>4. Renversement :</strong> fredonne la note la plus grave. La ressens-tu comme un appui solide (<code>1</code>), une tierce légère (<code>3</code>) ou une quinte flottante (<code>5</code>) ?"],"sec7JumpIntervals":"Vers les Intervalles →","sec7JumpCadences":"Vers Cadences & Harmonie →","sec7JumpCircle":"Vers le Cycle des quintes →","sec7JumpArranging":"Vers l’Arrangement →"};
const PRODUCTION_REFERENCE_COPY_FR = {"sec1Tag":"1. Carte des fréquences","sec1Chip":"63 Hz → 12 kHz","sec1Title":"Le spectre de fréquences : où vit chaque instrument","sec1Lead":"L’oreille humaine perçoit environ <strong>20 Hz à 20 kHz</strong>, mais de manière <strong>logarithmique par octaves</strong> : chaque doublement (ex. <code>125 Hz → 250 Hz → 500 Hz → 1 kHz</code>) sonne comme un pas égal vers l’aigu. C’est pourquoi l’entraînement EQ utilise le <strong>bruit rose</strong>, qui répartit exactement la même énergie par octave. Touche chaque bande pour entendre l’EQ A/B ou le son pur :","btnEqAb":"▶ EQ A/B","btnTone":"▶ Son","bands":[{"hz":63,"title":"63 Hz • Infra-basse","range":"20 – 80 Hz","desc":"Plus ressenti qu’entendu : assise profonde de grosse caisse, sub 808 et ampleur cinéma. En excès, il dévore la marge (headroom) et fait vibrer les petites enceintes."},{"hz":125,"title":"125 Hz • Basse & Punch","range":"80 – 180 Hz","desc":"Chaleur et impact physique de la basse, du fût de grosse caisse et des voix graves. Décide si la fondation porte ou bourdonne."},{"hz":250,"title":"250 Hz • Corps / Boue","range":"180 – 350 Hz","desc":"Épaisseur des guitares, du piano et du chant — mais <strong>zone boueuse</strong> classique quand trop de pistes s’y empilent. Un léger creux nettoie tout de suite."},{"hz":500,"title":"500 Hz • Bois & Carton","range":"350 – 750 Hz","desc":"Chaleur boisée des instruments acoustiques ; trop poussée, elle donne un son creux ou « en boîte en carton »."},{"hz":1000,"title":"1 kHz • Noyau & Nasal","range":"750 Hz – 1,5 kHz","desc":"Ancre centrale de presque chaque mélodie — reste lisible même sur un haut-parleur de téléphone. En excès, le timbre devient nasal."},{"hz":2000,"title":"2 kHz • Présence & Attaque","range":"1,5 – 3 kHz","desc":"Intelligibilité des paroles, attaque du médiator, claquement de caisse claire. L’oreille humaine est très sensible dans cette zone."},{"hz":4000,"title":"4 kHz • Mordant & Proximité","range":"3 – 5,5 kHz","desc":"Consonnes, mordant des guitares et sensation de proximité immédiate. À doser avec soin pour éviter la fatigue auditive."},{"hz":8000,"title":"8 kHz • Brillance & Éclat","range":"6 – 10 kHz","desc":"Sifflantes (« S » autour de 6–7 kHz), scintillement des cymbales et fraîcheur studio sur la guitare acoustique et la voix."},{"hz":12000,"title":"12 kHz • Air","range":"10 – 16 kHz","desc":"Voile soyeux et ouvert au-dessus de tout le mix — comme ouvrir une fenêtre sans ajouter d’agressivité."}],"sec2Tag":"2. Comprendre l’égaliseur (EQ)","sec2Chip":"Filtres • Facteur Q • Couper vs Booster","sec2Title":"Les 4 formes de filtres et la règle « Nettoyer avant de colorer »","sec2Lead":"Un <strong>égaliseur</strong> est un réglage de volume ciblé par bande de fréquences. Connaître ses quatre formes de base permet d’entendre instantanément chaque correction :","sec2Items":["<strong>Coupe-bas (Passe-haut / Low-Cut) :</strong> Supprime tout sous une fréquence de coupure. Outil n° 1 de nettoyage : enlève les bruits de pas et le grave inutile des voix, guitares, cordes et cymbales.","<strong>Coupe-haut (Passe-bas / High-Cut) :</strong> Atténue tout au-dessus d’une fréquence. Adoucit les pistes agressives ou repousse discrètement une nappe à l’arrière-plan.","<strong>Filtre en cloche (Bell) &amp; Facteur Q :</strong> Monte ou baisse autour d’une fréquence précise. Un <em>Q faible</em> (ex. <code>0,7</code>) sculpte largement et musicalement ; un <em>Q élevé</em> (ex. <code>4–6</code>) cible chirurgicalement une résonance gênante.","<strong>Plateau (Low / High Shelf) :</strong> Relève ou abaisse tout le bas ou tout le haut du spectre de façon homogène (ex. +2 dB d’« air » dès 10 kHz).","<strong>Couper avant de booster &amp; Masquage :</strong> Si deux instruments luttent sur la même zone (ex. grosse caisse et basse vers 80–120 Hz), <em>creuser</em> légèrement le rôle secondaire sonne presque toujours plus propre que de pousser sans cesse le rôle principal."],"sec2BtnLowcut":"▶ A/B : Coupe-bas (380 Hz)","sec2BtnHighcut":"▶ A/B : Coupe-haut (1,15 kHz)","sec2BtnWideQ":"▶ A/B : Q large (0,75)","sec2BtnNarrowQ":"▶ A/B : Q étroit (4,6)","sec2BtnCutMid":"▶ A/B : Creux médium (−11 dB à 500 Hz)","sec3Tag":"3. Image stéréo & Panoramique","sec3Chip":"Gauche • Centre • Droite","sec3Title":"Créer de la largeur sans déséquilibrer le mix","sec3Lead":"Le <strong>panoramique</strong> place chaque instrument entre l’extrême gauche (<code>L 100 %</code>), le centre (<code>C 0 %</code>) et l’extrême droite (<code>R 100 %</code>). Écoute de préférence au casque ou sur deux enceintes :","sec3LeftTitle":"Ce qui reste au centre","sec3LeftText":"<strong>Grosse caisse, basse, caisse claire et voix principale</strong> forment la colonne vertébrale au milieu. Le grave porte énormément d’énergie : placé d’un seul côté, il déséquilibre l’écoute et perd de sa force en mono.","sec3RightTitle":"Ce qui s’ouvre à gauche &amp; à droite","sec3RightText":"<strong>Guitares d’accompagnement, piano/claviers, chœurs, percussions et contre-chants</strong> libèrent le centre pour la voix. Des partenaires en miroir (ex. guitare à gauche, piano à droite) maintiennent l’équilibre.","sec3Note":"<strong>Vérifier la compatibilité mono :</strong> Clubs, enceintes Bluetooth et téléphones somment souvent gauche et droite en <em>mono</em>. Si un effet trop large sonne soudain creux ou fin en mono, ses phases s’annulent.","sec3BtnMono":"▶ 1. Mix mono serré (tout au centre)","sec3BtnStereo":"▶ 2. Mix stéréo large (Guitare G · Piano D)","sec3BtnPanSweep":"▶ 3. Balayage panoramique (G → Centre → D)","sec4Tag":"4. Profondeur (Avant & Arrière)","sec4Chip":"Réverbe • Delay • Son direct","sec4Title":"La troisième dimension : devant le nez ou loin dans la salle","sec4Lead":"Un mix vivant joue sur trois axes : <strong>hauteur</strong> (fréquences), <strong>largeur</strong> (panoramique) et <strong>profondeur</strong> (devant ↔ derrière). Le cerveau juge la distance grâce à trois indices :","sec4Steps":["<strong>1. Sec vs Réverbéré (Dry/Wet) :</strong> Plus le son direct domine, plus le musicien semble proche. Une forte <em>réverbération</em> recule aussitôt l’instrument dans l’espace.","<strong>2. Clarté des aigus :</strong> L’air absorbe les hautes fréquences avec la distance. Un timbre brillant paraît proche ; un timbre légèrement assombri (coupe-haut) semble plus lointain.","<strong>3. Pre-Delay &amp; Delay plutôt qu’un bain de réverbe :</strong> Un court <em>pre-delay</em> (20–50 ms avant la queue de réverbe) garde la voix bien devant. Un <em>delay</em> rythmé crée souvent plus de relief avec moins de brouillard qu’une grande réverbe."],"sec4BtnDry":"▶ Proche & direct (sec, devant)","sec4BtnWet":"▶ Lointain & doux (plus bas, grande réverbe)","sec5Tag":"5. Dynamique, Compresseur & Headroom","sec5Chip":"Threshold • Ratio • Attack • Release","sec5Title":"Maîtriser les écarts de niveau sans écraser la musique","sec5Lead":"La <strong>dynamique</strong> est l’écart entre les passages doux et forts. Un <strong>compresseur</strong> agit comme un fader automatique ultra-rapide qui retient doucement les crêtes pour rendre les détails plus lisibles :","sec5Facts":[{"title":"Threshold (Seuil)","text":"Niveau (ex. −18 dBFS) à partir duquel le compresseur agit. En dessous, le signal reste intact."},{"title":"Ratio (Taux)","text":"Force de réduction au-dessus du seuil : <code>2:1</code> doux, <code>4:1</code> ferme, à partir de <code>10:1</code> on parle de limiteur."},{"title":"Attack (Attaque)","text":"Rapidité d’action : <em>rapide</em> (1–5 ms) lisse les crêtes ; <em>lente</em> (20–40 ms) laisse passer l’impact initial (punch)."},{"title":"Release (Relâchement)","text":"Vitesse de retour au niveau normal — idéale lorsqu’elle respire au tempo du morceau."}],"sec5Headroom":"<strong>Headroom &amp; saturation numérique (<code>0 dBFS</code>) :</strong> En numérique, <code>0 dBFS</code> est un plafond absolu — au-delà, le signal écrête durement (clipping). Garde environ <code>6 dB</code> de marge au mixage ; seul un <strong>limiteur</strong> propre en fin de chaîne monte le volume final sans danger.","sec6Tag":"6. Pratique d’écoute & Protection auditive","sec6Chip":"Fletcher-Munson & Pauses","sec6Title":"Pourquoi écouter à volume modéré améliore tes mixages et protège tes oreilles","sec6Steps":["<strong>Le piège du volume (courbe de Fletcher-Munson) :</strong> Plus c’est fort, plus l’oreille perçoit naturellement les graves et les aigus. Un son « +1 dB plus fort » paraît presque toujours meilleur : égalise donc toujours les niveaux en A/B !","<strong>Vérifier à bas volume :</strong> Baisse le mix au niveau d’une conversation calme. Si voix, caisse claire et mélodie restent nettes, ton équilibre est réussi.","<strong>Pauses &amp; santé auditive :</strong> Après 30 à 45 minutes d’écoute intense, l’oreille s’habitue aux excès d’aigus ou de basses. Cinq minutes de vrai silence réinitialisent tes repères et protègent ton audition durablement."],"sec6JumpArticle":"Article : Corps, Mordant & Air →","sec6JumpPhysics":"Vers Physique & Son →","sec6JumpArranging":"Vers l’Arrangement →"};
const MELODY_REFERENCE_COPY_FR = {"sec1Tag":"1. Degrés conjoints, Sauts & Contour","sec1Chip":"Pourquoi un air reste en tête","sec1Title":"Ce qui rend une mélodie inoubliable","sec1Lead":"Une mélodie chantable garde un équilibre simple : beaucoup de <strong>pas</strong> vers la note voisine et peu de <strong>sauts</strong>, bien placés. Dans l’image, la hauteur montre la hauteur du son et la longueur montre la durée. Les sauts à partir d’une quarte sont tracés en gras.","sec1Aria":"Type de mélodie","sec1Options":{"steps":"Pas + un saut","leaps":"Que des sauts"},"sec1Captions":{"steps":"<strong>Les pas portent, le saut marque le sommet.</strong> Par degrés conjoints, l’oreille suit la ligne comme une phrase parlée. Le saut vers le haut ouvre l’espace, puis des pas en sens inverse l’équilibrent.","leaps":"<strong>Chaque mouvement est un saut.</strong> La ligne semble agitée et se retient mal."},"sec1ShapeTitle":"Quatre contours classiques","sec1ShapeAria":"Contour","sec1ShapeOptions":{"arch":"Arche","wave":"Vague","rise":"Montée","fall":"Descente"},"sec1ShapeCaptions":{"arch":"<strong>Arche :</strong> monte vers un sommet et redescend calmement. Le grand classique.","wave":"<strong>Vague :</strong> ondule doucement.","rise":"<strong>Montée :</strong> accumule l’énergie, par exemple avant un refrain.","fall":"<strong>Descente :</strong> sonne comme un soupir et relâche la tension."},"sec2Tag":"2. Motif, Variation & Marche harmonique","sec2Chip":"3 notes font une chanson","sec2Title":"Répéter avec une petite nuance : le secret des airs entêtants","sec2Lead":"Un <strong>motif</strong> est la plus petite idée musicale reconnaissable, souvent 3 à 5 notes au rythme marquant, comme le <em>ta-ta-ta-taaa</em> de la Cinquième de Beethoven. Une bonne mélodie n’empile pas les idées, elle <strong>en développe une</strong>.","sec2Aria":"Ce que devient le motif","sec2Options":{"repeat":"Répétition","sequence":"Séquence","rhythm":"Autre rythme","climax":"Sommet"},"sec2Captions":{"repeat":"<strong>Répétition exacte :</strong> l’oreille aime reconnaître. Dès la deuxième fois, le motif est ancré dans la mémoire.","sequence":"<strong>Séquence :</strong> le même motif monte chaque fois d’un degré, et cela marche aussi vers le bas. Il pousse vers l’avant et reste familier.","rhythm":"<strong>Variation rythmique :</strong> les mêmes notes, d’abord pointées, puis syncopées avec un silence. C’est neuf et pourtant apparenté.","climax":"<strong>Sommet :</strong> la troisième fois, la mélodie sort du schéma et atteint sa note la plus haute."},"sec3Tag":"3. Phrasé & Question–Réponse","sec3Chip":"Antécédent • Conséquent • Respiration","sec3Title":"La ponctuation musicale : pourquoi les silences comptent autant que les notes","sec3Lead":"Sans silences, une mélodie ressemble à un texte sans points ni virgules. Le plus souvent, 2 ou 4 mesures forment une <strong>phrase</strong>. Deux phrases se répondent souvent comme une <strong>question (antécédent)</strong> et une <strong>réponse (conséquent)</strong>.","sec3BtnQuestion":"▶ Question","sec3BtnAnswer":"▶ Réponse","sec3BtnPeriod":"▶ Question et réponse","sec3Question":"Question","sec3Answer":"Réponse","sec3Caption":"<strong>Même début, seule la fin change.</strong> La question reste suspendue sur une note de la dominante (V), souvent Ré ou Si : une demi-cadence. Le silence la laisse agir, donne de l’air à la voix et de la place pour un petit break. La réponse se pose sur la fondamentale, au-dessus de I : une cadence parfaite.","sec4Tag":"4. Notes de l’accord vs Notes de tension","sec4Chip":"Mélodie & Harmonie","sec4Title":"Comment les notes se frottent aux accords puis se résolvent","sec4Lead":"Sur chaque accord, les notes de la gamme jouent des rôles différents. Les bandes colorées montrent les notes de do majeur : <code>1</code>, <code>3</code> et <code>5</code>. Les notes entourées n’appartiennent pas à l’accord.","sec4Aria":"Notes de la mélodie sur do majeur","sec4Options":{"chord":"Notes de l’accord","passing":"Passage","leaning":"Appoggiature"},"sec4Captions":{"chord":"<strong>Les notes de l’accord sont des points d’ancrage stables.</strong> Quand la mélodie s’y pose, surtout sur un temps fort, elle sonne claire et assurée, mais aussi un peu simple.","passing":"<strong>Note de passage et broderie :</strong> D (ré) relie C (do) et E (mi). F (fa) s’écarte à peine et revient à E (mi). Toutes deux tombent le plus souvent sur un temps faible.","leaning":"<strong>Appoggiature :</strong> A (la) tombe en plein sur le temps fort, hors de l’accord, et ne se résout qu’ensuite d’un pas vers G (sol). Ce bref frottement crée le désir."},"sec5Tag":"5. Formes de chansons & Arc dramatique","sec5Chip":"Intro • Couplet • Refrain • Pont","sec5Title":"L’architecture d’un morceau complet","sec5Lead":"Une chanson relie des parties contrastées en un seul arc. Touche un élément pour voir où il se place. Plus le bloc est haut, plus la tension est forte, en gros.","sec5Parts":[{"name":"Intro","role":"Ouverture & Climat","desc":"Installe le tempo, la tonalité et la couleur sonore — souvent via le riff ou la boucle d’accords avant la voix."},{"name":"Couplet","role":"Récit & Mise en place","desc":"Raconte l’histoire dans une tessiture plus calme et plus grave, gardant de la marge pour s’élever ensuite."},{"name":"Pré-refrain","role":"Rampe de tension","desc":"Courte transition (2–4 mesures) qui resserre l’harmonie et crée l’impatience avant le refrain."},{"name":"Refrain","role":"Sommet & Hook","desc":"Le cœur émotionnel du morceau : mélodie la plus mémorable, registre plus haut et arrangement plus plein."},{"name":"Pont (Bridge)","role":"Contraste & Tournant","desc":"Casse volontairement la routine après le 2e refrain (nouveaux accords, autre contour) pour relancer le final."},{"name":"Outro","role":"Conclusion","desc":"Ramène calmement l’énergie, répète le motif clé ou pose un accord final marquant."}],"sec5FormLink":"La forme musicale","sec5Note":"Les chansons d’aujourd’hui suivent surtout la <strong>forme couplet–refrain</strong> ci-dessus. Les standards de jazz, les comédies musicales et bien des chansons des Beatles (comme « Yesterday ») utilisent la <strong>forme AABA</strong> : deux fois le thème principal, une partie centrale contrastée (pont), puis le retour.","sec5Aria":"Partie de la chanson","sec5AabaTitle":"AABA : l’autre grande forme","sec6Tag":"6. Boussole auditive pour la dictée mélodique","sec6Chip":"Méthode en 4 étapes","sec6Title":"Comment mémoriser et reconnaître une mélodie à coup sûr","sec6Steps":["<strong>1. D’abord le contour :</strong> où la ligne monte-t-elle, descend-elle, saute-t-elle ? Les notes isolées viennent après.","<strong>2. Départ et arrivée :</strong> après la cadence de référence, sur quel degré (<code>Do, Mi, Sol …</code>) la phrase commence-t-elle, et où se pose-t-elle ?","<strong>3. Séparer rythme et hauteur :</strong> frappe ou dis d’abord le rythme, puis ajoute les notes.","<strong>4. Chanter intérieurement :</strong> ce que tu peux rechanter en silence est mémorisé. Tu peux alors vérifier chaque note au calme."],"sec6JumpSolfege":"Vers Solfège & Degrés →","sec6JumpIntervals":"Vers les Intervalles →","sec6JumpRhythm":"Vers Rythme & Mesures →","sec6JumpArranging":"Vers l’Arrangement →"};
const COUNTERPOINT_REFERENCE_COPY_FR = {"sec1Tag":"1. Qu’est-ce que le contrepoint ?","sec1Chip":"Punctus contra punctum","sec1Title":"Quand deux mélodies dialoguent d’égal à égal","sec1Lead":"Le mot <strong>contrepoint</strong> vient du latin <em>punctus contra punctum</em>, « point contre point » (point = note). Au lieu d’une mélodie accompagnée, <strong>deux lignes indépendantes ou plus</strong> s’entrelacent. Chacune se chante seule, et ensemble elles forment une harmonie cohérente.","sec1Aria":"Texture","sec1Options":{"homo":"Homophonie","poly":"Contrepoint"},"sec1Captions":{"homo":"<strong>Une ligne mène (pensée verticale).</strong> Les autres voix forment des accords en dessous. Idéal quand le texte est au premier plan.","poly":"<strong>Deux lignes égales (pensée horizontale, polyphonie).</strong> Chacune a son contour et son rythme. L’oreille peut suivre une seule voix ou les deux ensemble."},"sec2Tag":"2. Les 4 mouvements mélodiques","sec2Chip":"L’ABC de la conduite des voix","sec2Title":"Comment deux voix peuvent évoluer l’une par rapport à l’autre","sec2Lead":"Quand deux voix passent à la note suivante, il existe <strong>quatre types de mouvement</strong>. Ils décident si les voix fusionnent ou restent indépendantes. Les chiffres du bas donnent l’intervalle : 3 est une tierce, 8 une octave.","sec2Aria":"Type de mouvement","sec2Options":{"contrary":"Contraire","oblique":"Oblique","parallel":"Parallèle","similar":"Direct"},"sec2Captions":{"contrary":"<strong>L’une monte, l’autre descend</strong> (<em>motus contrarius</em>). Le cœur du contrepoint : un maximum d’indépendance et d’espace.","oblique":"<strong>L’une tient, l’autre bouge</strong> (<em>motus obliquus</em>). Ce mouvement apporte calme et repères, et il est à la base des retards.","parallel":"<strong>Même direction, même intervalle</strong> (<em>motus parallelus</em>). En tierces et en sixtes, c’est chaud et plein. En quintes et en octaves, les voix fusionnent trop.","similar":"<strong>Même direction, autre intervalle</strong> (<em>motus rectus</em>), ici tierces et sixtes en alternance. À petite dose, l’équilibre est préservé."},"sec3Tag":"3. Consonance & quintes parallèles","sec3Chip":"Acoustique, pas bureaucratie","sec3Title":"Pourquoi les quintes et octaves parallèles sont évitées","sec3Lead":"Les règles du contrepoint ont un seul but : <strong>chaque voix doit rester bien audible et indépendante.</strong> Compare deux voix supérieures sur la même voix inférieure.","sec3Aria":"Voix supérieure","sec3Options":{"fifths":"Quintes parallèles","contrary":"Mouvement contraire"},"sec3Captions":{"fifths":"<strong>Toujours 5 : la voix supérieure devient une copie.</strong> L’oreille fond un instant les deux lignes en une seule voix au son creux. La polyphonie s’effondre.","contrary":"<strong>Chaque ligne garde son profil.</strong> L’une atteint sa note la plus haute quand l’autre est au plus bas. Le rythme aussi peut les séparer : quand une voix se pose sur une note longue, l’autre peut s’épanouir."},"sec3OvertoneTitle":"Pourquoi les quintes fusionnent","sec3OvertoneText":"Chaque note porte en elle une série d’harmoniques. Plus le rapport de fréquences de deux notes est simple, plus leurs harmoniques coïncident. Les harmoniques reliées coïncident, ici en intonation juste au-dessus de C (do).","sec3Groups":{"perfect":"Consonance parfaite","imperfect":"Consonance imparfaite","dissonant":"Dissonance"},"sec3OvertoneLabel":"Harmoniques de {a} et {b} : sur les {max} premiers harmoniques de {a}, {n} coïncident avec {b}","sec3OvertoneCaptions":{"perfect":"Beaucoup d’harmoniques coïncident, les notes fusionnent. En mouvement parallèle, les voix perdent donc leur indépendance.","imperfect":"Peu d’harmoniques coïncident. Tierces et sixtes sonnent chaudes et colorées, et les deux voix restent distinctes. Elles sont la colonne vertébrale du contrepoint, tierce mineure et sixte mineure comprises.","dissonant":"Rien ne coïncide dans cette zone. Le frottement donne vie et élan. En style rigoureux, la dissonance est préparée, comme note de passage ou retard lié, et se résout par degré conjoint.","fourth":"Un cas à part : acoustiquement, la quarte est une consonance. Au-dessus de la voix la plus grave, le style rigoureux la traite pourtant comme une dissonance."},"sec4Tag":"4. Les 5 espèces de Fux","sec4Chip":"Gradus ad Parnassum (1725)","sec4Title":"Étape par étape vers le contrepoint libre","sec4Lead":"Johann Joseph Fux a conçu une méthode avec laquelle Haydn, Mozart et Beethoven ont appris. Sur une mélodie calme, le <strong>cantus firmus</strong>, la deuxième voix gagne en mobilité en cinq étapes (<em>espèces</em>). Les chiffres entourés sont des dissonances.","sec4Species":[{"name":"1re espèce","role":"1 : 1 • Note contre note","desc":"Une seule note consonante face à chaque note du cantus firmus. Affûte le sens du mouvement contraire et des intervalles justes."},{"name":"2e espèce","role":"2 : 1 • Deux contre une","desc":"Deux blanches par note donnée. Introduit la fluidité rythmique et les notes de passage dissonantes sur temps faible."},{"name":"3e espèce","role":"4 : 1 • Quatre contre une","desc":"Quatre noires par note donnée. Fait naître des arches mélodiques vivantes avec notes de passage et broderies."},{"name":"4e espèce","role":"Syncopes & Retards","desc":"Une consonance tenue par-dessus la barre frotte brièvement en dissonance (ex. 7–6 ou 4–3) avant de se résoudre doucement vers le bas."},{"name":"5e espèce","role":"Contrepoint fleuri","desc":"Mêle librement les quatre espèces en un contre-chant souple et expressif — de la vraie musique !"}],"sec4Aria":"Espèce","sec4Hint":"Guette le bref frottement sur chaque nouvelle note de basse : 7, puis 6. Cet effet de <strong>retard</strong> donne des frissons, de Palestrina et Bach jusqu’aux musiques de film.","sec5Tag":"5. Imitation, Canon & Fugue","sec5Chip":"Une idée, plusieurs voix","sec5Title":"Quand les voix se répondent et se reflètent","sec5Lead":"Le contrepoint devient très dense quand les voix se transmettent <strong>le même thème</strong>. Si la voix 2 reprend le motif peu après la voix 1, on parle d’<strong>imitation</strong>, souvent à la même hauteur, une octave plus bas ou une quinte plus haut.","sec5Aria":"Forme d’imitation","sec5Options":{"canon":"Canon","fugue":"Fugue"},"sec5Theme":"Thème","sec5Countersubject":"Contre-sujet","sec5Captions":{"canon":"<strong>Canon : la même mélodie, mais plus tard.</strong> La forme la plus stricte de l’imitation, tenue d’un bout à l’autre du morceau, comme dans « Frère Jacques ». Dans le Canon de Pachelbel, trois violons forment le canon sur une basse répétée.","fugue":"<strong>Fugue : réponse à la quinte.</strong> Une voix expose seule le thème (<em>dux</em>). La suivante répond une quinte plus haut (<em>comes</em>), pendant que la première poursuit avec sa propre contre-mélodie (<em>contre-sujet</em>). Jean-Sébastien Bach en est le maître."},"sec5TransformTitle":"Transformer un thème","sec5TransformAria":"Transformation","sec5TransformOptions":{"inversion":"Renversement","retrograde":"Rétrograde","augmentation":"Augmentation"},"sec5TransformCaptions":{"inversion":"<strong>La tête en bas :</strong> chaque montée devient une descente égale, en miroir de la ligne pointillée.","retrograde":"<strong>À l’envers :</strong> la dernière note vient en premier.","augmentation":"<strong>Au ralenti :</strong> chaque note dure deux fois plus longtemps."},"sec6Tag":"6. Le contrepoint aujourd’hui & Boussole","sec6Chip":"De Bach à la pop & au cinéma","sec6Title":"Où l’on entend du contrepoint chaque jour — et comment le suivre","sec6Lead":"Une <strong>walking bass</strong> en jazz, les lignes de basse de Paul McCartney chez les Beatles, deux guitares qui se répondent dans le rock, des contre-chants dans un refrain pop ou une musique de film : partout, les mêmes principes.","sec6Steps":["<strong>1. Suivre une voix à la fois :</strong> à la première écoute, chante intérieurement la ligne la plus haute, à la deuxième seulement la basse.","<strong>2. Ouverture et fermeture :</strong> quand la ligne du haut monte et que la basse descend, tu entends s’épanouir le mouvement contraire.","<strong>3. Sentir les retards :</strong> une brève tension sur un temps fort, qui se détend un degré plus bas.","<strong>4. L’utiliser soi-même :</strong> garde une voix calme quand la mélodie est chargée, et laisse-la répondre dans les respirations."],"sec6JumpMelody":"Vers Mélodie & Forme →","sec6JumpIntervals":"Vers les Intervalles →","sec6JumpChords":"Vers les Accords →","sec6JumpArranging":"Vers l’Arrangement →"};
const INTONATION_REFERENCE_COPY_FR = {"sec1Tag":"1. Qu’est-ce que l’intonation ?","sec1Chip":"Cents & réglage fin","sec1Title":"Plus que « juste ou faux » — l’art de poser la note avec précision","sec1Lead":"L’<strong>intonation</strong> consiste à atteindre une hauteur exactement juste dans son contexte musical — par rapport à une tonique, un accord ou un ensemble, et non de façon isolée. Les musiciens mesurent ces micro-écarts en <strong>cents</strong> : 100 cents valent un demi-ton, 1 200 cents une octave.","sec1LeftTitle":"Trop bas (bémol, − cents)","sec1LeftText":"Sonne terne, lourd ou « affaissé ». En chœur, aux cordes ou aux vents, cela arrive souvent quand le soutien baisse ou dans les lignes descendantes.","sec1RightTitle":"Trop haut (dièse, + cents)","sec1RightText":"Sonne pincé, tendu ou criard. Souvent causé par un excès de pression, d’air ou de crispation — surtout dans l’aigu et les nuances fortes.","sec1BtnFlat":"▶ Trop bas (−25 ct)","sec1BtnClean":"▶ Juste (0 ct)","sec1BtnSharp":"▶ Trop haut (+25 ct)","sec2Tag":"2. Entendre les battements","sec2Chip":"Boussole acoustique","sec2Title":"Pourquoi l’oreille perçoit une fausseté comme une « oscillation »","sec2Lead":"Lorsque deux notes sont légèrement désaccordées, leurs ondes se renforcent et s’annulent tour à tour, créant une pulsation rythmique appelée <strong>battement</strong>. Plus l’écart est grand, plus le tremblement est rapide. Quand la note rejoint le point juste, le battement ralentit puis disparaît dans une lumière stable. La vitesse dépend aussi de la hauteur : au La4 (440 Hz), 30 cents donnent environ 8 battements par seconde et 10 cents environ 2,5 — une octave plus bas, deux fois moins.","sec2Facts":[{"name":"±30–35 ct (net)","desc":"Tremblement rapide et agité — facile à repérer et idéal pour débuter."},{"name":"±15–20 ct (moyen)","desc":"Pulsation clairement audible, comme un léger trémolo dans le son."},{"name":"±5–10 ct (fin)","desc":"Ondulation lente et souple — le domaine de précision du chœur, de l’orchestre et du studio."},{"name":"0 ct (verrouillé)","desc":"Calme lumineux et résonance ouverte — la note « s’enclenche »."}],"sec2BtnFast":"▶ Battement rapide (+30 ct)","sec2BtnSlow":"▶ Ondulation lente (+10 ct)","sec2BtnLocked":"▶ Verrouillé (0 ct)","sec3Tag":"3. Intonation juste vs. tempérament égal","sec3Chip":"Pourquoi 5 : 4 s’enclenche","sec3Title":"Dans un accord, « juste » ne sonne pas comme au piano","sec3Lead":"Un piano utilise le <strong>tempérament égal</strong> (chaque demi-ton fait exactement 100 cents) afin que les 24 tonalités fonctionnent pareillement. Voix, cordes et vents peuvent ajuster chaque note en direct et accorder les accords en <strong>intonation juste</strong> pour aligner les harmoniques sans battements :","sec3Ratios":[{"name":"Octave (2 : 1)","offset":"0 ct","desc":"Identique dans les deux systèmes — parfaitement stable, ouverte et sans frottement."},{"name":"Quinte pure (3 : 2)","offset":"+2 ct","desc":"À peine 2 cents plus large qu’au piano — la colonne vertébrale stable de tout ensemble."},{"name":"Tierce majeure (5 : 4)","offset":"−14 ct","desc":"Nettement plus basse qu’au piano ! Dans l’accord majeur, c’est ce léger relâchement qui crée la chaleur lumineuse."},{"name":"Tierce mineure (6 : 5)","offset":"+16 ct","desc":"Nettement plus haute qu’au piano — apporte aux accords mineurs un calme clair plutôt qu’une lourdeur sourde."}],"sec3Note":"<strong>Bon à savoir pour l’exercice :</strong> Dans l’entraîneur d’intonation, c’est l’<em>intonation juste</em> par rapport au bourdon ou à l’accord qui compte comme « juste » — exactement comme en chœur, quatuor ou orchestre.","sec3BtnThirdEt":"▶ Tierce majeure tempérée (+14 ct)","sec3BtnThirdJust":"▶ Tierce majeure juste (5 : 4)","sec3BtnChordCompare":"▶ Accord majeur : tempéré → juste","sec4Tag":"4. L’intonation selon le contexte","sec4Chip":"Harmonie & mélodie","sec4Title":"Une même note demande un micro-réglage différent selon son rôle","sec4Lead":"Une belle intonation n’est jamais figée — les musiciens équilibrent sans cesse écoute <strong>verticale</strong> (harmonique) et écoute <strong>horizontale</strong> (mélodique) :","sec4Items":["<strong>Tierces d’accord (vertical) :</strong> Détendre légèrement la tierce majeure (−14 ct) dans un accord majeur tenu, et relever doucement la tierce mineure (+16 ct) en mineur jusqu’à ce que le battement cesse.","<strong>Sensibles (horizontal) :</strong> Dans une mélodie, la sensible (par ex. Si vers Do) tire souvent un peu vers le haut pour renforcer l’attraction mélodique.","<strong>Tonique &amp; quinte comme ancres :</strong> Basse et quinte forment le socle. Quand elles sont stables, tierces et sixtes trouvent leur place presque seules.","<strong>Volume &amp; registre :</strong> Dans les crescendos ou l’aigu, beaucoup de voix et d’instruments montent trop haut — rester détendu et écouter vers la basse."],"sec4BtnChordSharp":"▶ Accord majeur : tierce trop haute (+18 ct sur la juste)","sec4BtnChordJust":"▶ Accord majeur : accordage juste","sec4BtnMinorJust":"▶ Accord mineur : accordage juste","sec5Tag":"5. Pièges courants en pratique","sec5Chip":"Voix, cordes, vents","sec5Title":"Ce à quoi chaque famille d’instruments fait particulièrement attention","sec5Lead":"Chaque instrument a ses propres tendances d’intonation — les connaître permet de corriger instantanément à l’oreille :","sec5Tips":[{"name":"Voix &amp; chœur","desc":"Les lignes descendantes et les notes longues ont tendance à baisser ; à l’inverse, garder la tierce majeure finale détendue sans la pousser vers le haut."},{"name":"Cordes (violon, violoncelle …)","desc":"Utiliser les cordes à vide comme repères de quintes pures et entendre intérieurement la note cible avant de démancher."},{"name":"Vents (bois &amp; cuivres)","desc":"L’embouchure, le débit d’air et la température déplacent certaines notes — travailler sur bourdon automatise la correction."},{"name":"Guitare &amp; frettes","desc":"Appuyer trop fort ou tirer latéralement fait monter la note ; poser le doigt juste derrière la frette avec une pression légère."}],"sec6Tag":"6. Boussole d’entraînement","sec6Chip":"Stratégie pratique","sec6Title":"4 étapes vers une intonation sûre","sec6Lead":"La justesse n’est pas un don inné, mais une habitude fine : quelques minutes par jour sur une référence stable affinent nettement l’écoute :","sec6Steps":["<strong>1. Laisser le socle s’installer :</strong> Imprègne-toi du bourdon ou de l’accord avant de juger — cherche le « verrouillage » calme plutôt qu’une hauteur isolée.","<strong>2. Fredonner doucement :</strong> En cas de doute, fredonne d’abord la référence puis la note cible — le corps sent souvent aussitôt si la note veut monter ou descendre.","<strong>3. Casque &amp; volume modéré :</strong> Surtout entre ±5 et 15 cents, les battements subtils ressortent bien mieux au casque que sur un haut-parleur de téléphone.","<strong>4. Associer Bourdon et Entraîneur :</strong> Joue ou chante des gammes lentes sur l’outil <em>Bourdon &amp; Diapason</em>, puis affine ton oreille du niveau 1 au niveau 5 dans l’<em>Entraîneur d’intonation</em>."],"sec6JumpIntervals":"Vers les Intervalles →","sec6JumpVocals":"Vers Voix &amp; Chant →","sec6JumpPhysics":"Vers Physique &amp; Son →","sec6JumpTemperament":"Article : Tempérament &amp; Comma →"};
const TABLATURE_REFERENCE_COPY_FR = {"sec1Tag":"1. Six lignes, six cordes","sec1Chip":"Corde aiguë en haut","sec1Title":"Une image du manche","sec1Lead":"Une <strong>tablature</strong>, ou <strong>tab</strong> en abrégé, te montre où poser les doigts sur la guitare. Chaque ligne représente une corde : tout en haut la <strong>corde e</strong>, fine et aiguë, tout en bas la <strong>corde E</strong>, épaisse et grave.","sec1Memory":"<strong>Pour t’en souvenir :</strong> Pose la guitare à plat sur tes genoux, les cordes vers le plafond. Vue de ta place, la corde e aiguë est maintenant la plus éloignée, donc en haut, exactement comme sur la tablature.","sec1FigTitle":"Accord de Do majeur : d’abord note par note, puis ensemble","sec1FigText":"De gauche à droite : corde A à la case 3, corde D à la case 2, corde G à vide, corde {h} à la case 1, corde e aiguë à vide. Tout à droite, les cinq sonnent en même temps.","sec1BtnSeq":"Une par une","sec1BtnAll":"Ensemble","sec1Points":["Les lettres à gauche sont les noms des cordes : E pour mi, A pour la, D pour ré, G pour sol, B pour si. Beaucoup de tablatures les omettent.","« TAB » au début signifie seulement : ceci est une tablature, pas une portée."],"sec2Tag":"2. Lire les chiffres","sec2Chip":"La case, pas le doigt","sec2Title":"Chaque chiffre est une case","sec2Lead":"Le chiffre t’indique dans quelle <strong>case</strong> appuyer sur la corde. Les cases sont les espaces entre les barrettes de métal du manche. On les compte à partir de la tête de la guitare.","sec2Points":["<strong>3</strong> signifie : appuyer à la case 3. Le doigt à utiliser n’est pas indiqué.","<strong>0</strong> signifie corde à vide : pincer sans appuyer.","<strong>x</strong> signifie corde étouffée : tu ne fais qu’effleurer la corde, et on entend un clic.","<strong>Côte à côte</strong> signifie l’un après l’autre, de gauche à droite. <strong>L’un au-dessus de l’autre</strong> signifie en même temps.","S’il n’y a pas de chiffre sur une ligne, tu ne joues pas cette corde."],"sec2FigTitle":"Un petit riff à suivre","sec2FigText":"Il commence ainsi : corde A deux fois à vide, corde A à la case 3, corde D à vide. À la fin, deux cordes sonnent en même temps. Le repère te montre où tu en es.","sec2Btn":"Écouter le riff","sec3Tag":"3. Tablature, diagramme ou notes ?","sec3Chip":"Trois écritures","sec3Title":"Trois fois le même accord de La mineur","sec3Lead":"Ici, la tablature et les notes montrent l’accord note par note. Le diagramme le montre d’un seul coup.","sec3Btn":"Écouter","sec3TabTitle":"Tablature","sec3TabText":"<strong>Montre</strong> la corde, la case et l’ordre. <strong>Il manque</strong> le nom des notes et souvent le rythme.","sec3GripTitle":"Diagramme d’accord","sec3GripLabel":"Diagramme de La mineur, à partir de la corde E grave : ne pas jouer, à vide, case 2, case 2, case 1, à vide","sec3GripText":"<strong>Montre</strong> toute la position. Les cordes sont verticales, la corde E grave à gauche, et x signifie ne pas jouer. <strong>Il manque</strong> l’ordre et le rythme.","sec3NotesTitle":"Notes","sec3NotesText":"<strong>Montrent</strong> la hauteur et la durée, pour tout instrument. <strong>Il manque</strong> la corde sur laquelle jouer la note.","sec3Tool":"Le manche peut aussi afficher chaque accord en tablature. Touche simplement « En tablature ».","sec4Tag":"4. Le rythme en tablature","sec4Chip":"Parfois là, parfois non","sec4Title":"Mêmes chiffres, autre rythme","sec4Lead":"Les chiffres te disent quoi jouer, mais pas combien de temps. Tu rencontreras trois solutions :","sec4Points":["<strong>Pas de rythme :</strong> C’est le cas de beaucoup de tablatures sur Internet. L’écart entre les chiffres est tout au plus un indice.","<strong>Hampes sur la tablature :</strong> Des traits et des ligatures se trouvent près des chiffres ou sous les lignes.","<strong>Notes au-dessus :</strong> La portée donne le rythme, la tablature la position."],"sec4LegendTitle":"L’écriture de Lauscher","sec4LegendText":"De gauche à droite : <strong>noire</strong> avec hampe, deux <strong>croches</strong> avec ligature, <strong>blanche</strong> avec cercle et hampe, <strong>ronde</strong> avec cercle sans hampe. Il n’y a pas de règle fixe, d’autres recueils l’écrivent autrement.","sec4ATitle":"Rythme A","sec4AText":"Deux noires, deux croches, une noire.","sec4ABtn":"Écouter le rythme A","sec4BTitle":"Rythme B","sec4BText":"Quatre croches, puis une blanche.","sec4BBtn":"Écouter le rythme B","sec4Tip":"<strong>Astuce :</strong> Écoute d’abord, joue ensuite. Une fois le son dans l’oreille, la tablature n’a plus qu’à te montrer où le trouver.","sec4Article":"Article : Cette tablature est-elle juste ? →","sec5Tag":"5. Signes de jeu","sec5Chip":"Imprimés et sur Internet","sec5Title":"Comment jouer une note","sec5Lead":"Les signes près des chiffres révèlent la technique. L’image montre le signe imprimé ; à côté du nom, tu vois l’écriture des tablatures sur Internet.","sec5Hammer":"Pince seulement la première note. Pour la seconde, frappe la corde avec un doigt de la main gauche.","sec5Pull":"Pince seulement la première note. Retire ensuite le doigt, et la note plus grave sonne.","sec5Slide":"Le doigt glisse sur la corde jusqu’au chiffre suivant, vers le haut ou vers le bas.","sec5Bend":"Pousse la corde sur le côté jusqu’à ce que la note monte. ½ signifie : un demi-ton plus haut.","sec5Vibrato":"Le doigt qui appuie bouge légèrement la corde, la note ondule.","sec5Palm":"Le tranchant de la main repose légèrement sur les cordes, près du chevalet. Le son est court et mat.","sec5MuteName":"Note étouffée","sec5Mute":"La main du manche ne fait qu’effleurer la corde. On entend un clic, sans note claire.","sec5Note":"Les tablatures sur Internet ne sont pas uniformes. On trouve souvent une légende au début ou à la fin.","sec6Tag":"6. Accordage et capodastre","sec6Chip":"En général au début","sec6Title":"D’abord accorder, ensuite jouer","sec6Lead":"Sans indication, c’est l’<strong>accordage standard</strong> qui s’applique, du grave à l’aigu : E A D G {h} e. Un autre accordage ou un capodastre est en général noté au début de la tablature.","sec6FigTitle":"Drop D","sec6FigText":"La corde E grave est accordée un ton plus bas, en D (ré). Tu joues ainsi des accords puissants sur les trois cordes graves avec un seul doigt.","sec6Points":["<strong>Avec un capodastre,</strong> les chiffres se comptent à partir du capo : 0 est la corde qui commence au capo, 2 est la deuxième case après le capo.","Avec le capo à la case 2, tout sonne deux demi-tons plus haut. Les chiffres restent les mêmes."],"sec7Tag":"7. Basse et autres instruments","sec7Chip":"Lignes = cordes","sec7Title":"Quatre cordes, quatre lignes","sec7Lead":"Il existe des tablatures pour beaucoup d’instruments à cordes pincées, en général avec une ligne par corde. Pour la <strong>basse</strong>, il y en a quatre : en haut la corde G aiguë, en bas la corde E grave.","sec7FigTitle":"Ligne de basse en Do majeur","sec7FigText":"Sur un téléphone, on entend mieux les notes graves avec un casque.","sec7Btn":"Écouter la ligne de basse","sec7Points":["<strong>Ukulélé :</strong> quatre lignes aussi, de bas en haut G C E A. Le G est en général accordé aigu ; la ligne du bas n’est alors pas la corde la plus grave.","<strong>Une octave plus bas :</strong> La guitare et la basse sonnent une octave plus bas que leurs notes écrites. Pour la tablature, cela ne change rien, car elle montre la position."],"linkTitle":"Tablatures pour guitare et basse","linkText":"À côté des notes, il y a la tablature : les lignes représentent les cordes, les chiffres les cases.","linkBtn":"Savoir : tablature →"};
const SOLFEGE_STEPS_FR = [{"syllable":"Do","degree":"1er degré (Tonique)","semitones":0,"resolvePath":[0],"resolveDesc":"Déjà au repos à la maison sur la Tonique (Do répété confirme la stabilité)","color":"sage","character":"Inébranlable, paisible, arrivée à la maison","desc":"Chaque autre degré tire sa tension uniquement de son lien avec Do. Lorsqu’une mélodie se pose sur Do, ton oreille souffle enfin."},{"syllable":"Re","degree":"2e degré (Sus-tonique)","semitones":2,"resolvePath":[2,0],"resolveDesc":"Se résout vers le bas sur la Tonique : Re → Do","color":"peach","character":"Flottant, curieux, en mouvement","desc":"Re s’installe confortablement entre Do et Mi. Finir une phrase sur Re sonne ouvert et interrogatif — il penche naturellement vers Do."},{"syllable":"Mi","degree":"3e degré (Tierce majeure)","semitones":4,"resolvePath":[4,2,0],"resolveDesc":"Descend calmement la gamme : Mi → Re → Do","color":"sage","character":"Chaleureux, lumineux, rassurant, stable","desc":"Mi définit le caractère majeur de la tonalité. Pour rentrer à la maison, il glisse paisiblement par Re jusqu’à la tonique Do."},{"syllable":"Fa","degree":"4e degré (Sous-dominante)","semitones":5,"resolvePath":[5,4,2,0],"resolveDesc":"Se résout vers le bas sur la Tonique : Fa → Mi → Re → Do","color":"peach","character":"Grave, appuyé, attiré vers le bas","desc":"Fa n’est qu’à un seul demi-ton au-dessus de Mi ! Ce pas serré crée une forte gravité descendante : Fa tombe d’abord sur Mi puis descend par Re jusqu’à Do."},{"syllable":"Sol","degree":"5e degré (Dominante)","semitones":7,"resolvePath":[7,9,11,12],"resolveDesc":"Grimpe vers la Tonique supérieure : Sol → La → Ti → Do","color":"sage","character":"Rayonnant, ouvert, solide, deuxième pilier","desc":"À partir de Sol, la moitié supérieure de l’octave s’élance vers le Do aigu (Sol → La → Ti → Do)."},{"syllable":"La","degree":"6e degré (Relatif mineur)","semitones":9,"resolvePath":[9,11,12],"resolveDesc":"Grimpe vers la Tonique supérieure : La → Ti → Do","color":"lilac","character":"Lyrique, tendre, légèrement doux-amer","desc":"La est aussi la fondamentale de la gamme relative mineure. Dans l’écoute tonale majeure, La passe par la sensible Ti pour rejoindre le Do aigu."},{"syllable":"Ti","degree":"7e degré (Note sensible)","semitones":11,"resolvePath":[11,12],"resolveDesc":"Résolution magnétique directe de la sensible : Ti → Do","color":"peach","character":"Magnétique, urgent, tendu vers le haut","desc":"Ti se penche à un minuscule demi-ton sous le Do aigu. Aucune autre note de la gamme n’appelle sa résolution aussi ardemment que Ti → Do !"}];
const SOLFEGE_STEPS_MINOR_FR = [{"syllable":"Do","degree":"1er degré (Tonique)","semitones":0,"resolvePath":[0],"resolveDesc":"Déjà au repos sur la tonique mineure (Do répété confirme la stabilité)","color":"sage","character":"Maison grave, point de repos sombre","desc":"En mineur aussi, Do reste la tonique vers laquelle tout retombe. L’accord mineur Do – Me – Sol colore cette maison de façon plus sombre et plus grave qu’en majeur."},{"syllable":"Re","degree":"2e degré (Sus-tonique)","semitones":2,"resolvePath":[2,0],"resolveDesc":"Résolution descendante vers la tonique : Re → Do","color":"peach","character":"Inquiet, en quête, comme un soupir","desc":"Re se trouve un ton au-dessus de Do. Comme le Me plus bas suit juste au-dessus, Re paraît plus serré et plus inquiet en mineur – il retombe vers Do."},{"syllable":"Me","degree":"3e degré ♭ (tierce mineure)","semitones":3,"resolvePath":[3,2,0],"resolveDesc":"Descend la gamme : Me → Re → Do","color":"lilac","character":"Mélancolique, chaud et sombre, pensif","desc":"Me est la tierce mineure qui rend la tonalité mineure – exactement un demi-ton sous le Mi du majeur. Cette seule note colore tout le son de tristesse ou de réflexion."},{"syllable":"Fa","degree":"4e degré (Sous-dominante)","semitones":5,"resolvePath":[5,3,2,0],"resolveDesc":"Résolution descendante vers la tonique : Fa → Me → Re → Do","color":"peach","character":"Lourd, plaintif, attiré vers le bas","desc":"En mineur, Fa se trouve un ton au-dessus de Me. Il porte la sous-dominante mineure (iv) et redescend par Me et Re jusqu’à Do."},{"syllable":"Sol","degree":"5e degré (Dominante)","semitones":7,"resolvePath":[7,8,10,12],"resolveDesc":"Monte vers la tonique supérieure : Sol → Le → Te → Do","color":"sage","character":"Stable, ouvert, second point d’ancrage","desc":"La quinte est la même en majeur et en mineur. À partir de Sol, la ligne monte par la moitié supérieure de la gamme mineure jusqu’au Do aigu."},{"syllable":"Le","degree":"6e degré ♭ (sixte mineure)","semitones":8,"resolvePath":[8,10,12],"resolveDesc":"Monte vers la tonique supérieure : Le → Te → Do","color":"lilac","character":"Nostalgique, douloureux, dramatique","desc":"Le n’est qu’à un demi-ton au-dessus de Sol et tire donc fortement vers le bas (Le → Sol) – typique des mélodies mineures plaintives. Ici, tu entends le chemin vers le haut par Te jusqu’au Do aigu."},{"syllable":"Te","degree":"7e degré ♭ (septième mineure)","semitones":10,"resolvePath":[10,12],"resolveDesc":"Résolution ascendante vers la tonique supérieure : Te → Do","color":"peach","character":"Doux, modal, sans tension de sensible","desc":"Te se trouve un ton sous le Do aigu et pousse donc bien moins que Ti en majeur. Pour une conclusion forte, le mineur harmonique le rehausse en Ti – tu l’entends dans l’accord majeur V de la cadence."}];
const KNOWLEDGE_ARTICLES_FR = [{"id":"art-why-ear-training","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 8.5a6 6 0 1 1 11.4 2.5c-.6 1.3-1.4 1.9-1.9 3.1-.4 1-.5 2.4-1.7 3.2A2.5 2.5 0 0 1 10 15\"/><path d=\"M10.5 8.5a2.2 2.2 0 0 1 4 1.2c0 .9-.6 1.4-1 2.2\"/><path d=\"M19.5 6.5a8 8 0 0 1 0 7\"/></svg>","badgeClass":"badge-sage","title":"Pourquoi éduquer son oreille ?","subtitle":"Ce qu’une oreille entraînée débloque, à qui cela sert et comment commencer","tag":"Bases & Motivation","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Pourquoi travailler l’oreille ?</span>
        <h2>Le pont entre ton imagination et ton instrument</h2>
        <p class="article-lead">
          Tu as sûrement déjà vécu cela : tu entends une mélodie entraînante dans ta tête ou écoutes un morceau préféré, mais devant ton instrument tu tâtonnes pour trouver les bonnes notes. La <strong>formation de l’oreille</strong> relie ces deux mondes pour que motifs, tensions harmoniques et groove deviennent immédiatement limpides à l’écoute.
        </p>

        <h3>Quelles compétences concrètes cela t’apporte-t-il ?</h3>
        <ul class="article-steps-list">
          <li><strong>Relever mélodies et morceaux plus vite :</strong> Au lieu de chercher chaque note au hasard, tu reconnais d’emblée les sauts (<em>« C’est une quinte juste montante ! »</em>) et les grilles familières (<em>« C’est un I–V–vi–IV ! »</em>).</li>
          <li><strong>Jouer plus librement, improviser et composer :</strong> Dès que tu sens l’effet d’une sous-dominante, d’une sensible ou d’une syncope, le jeu en groupe, la composition et l’arrangement en STAN coulent de source.</li>
          <li><strong>Meilleure justesse et mise en place collective :</strong> Tu sens plus tôt si ta voix ou ta corde est juste, comment deux timbres fusionnent et où se niche le « pocket » du groupe.</li>
          <li><strong>Entendre les partitions et grilles intérieurement :</strong> Une grille d’accords cesse d’être de l’encre sur papier — tu l’entends avant même de poser les doigts.</li>
        </ul>

        <h3>À qui profite cet entraînement ?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Débutants &amp; Curieux (dès 8 ans)</h5>
            <p>Pas besoin de solfège académique ni de longues études. Apprends par l’écoute curieuse et la comparaison directe en développant une vraie intuition musicale dès le premier jour.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Instrumentistes &amp; Chanteurs</h5>
            <p>Idéal pour gagner en autonomie sans partition à la guitare, au piano ou dans les vents, et affiner ton écoute harmonique en chœur ou en groupe.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Auteurs-compositeurs, Beatmakers &amp; Producteurs</h5>
            <p>Accélère ton travail en studio pour repérer boucles d’accords, lignes de basse, grooves de batterie et équilibres de fréquences dans le mix.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Musiciens avancés &amp; Examens</h5>
            <p>Progresse jusqu’aux substitutions tritoniques, aux 15 intervalles chromatiques, aux mesures asymétriques, à l’égalisation chirurgicale et aux modulations en solfège.</p>
          </div>
        </div>

        <h3>Le plus grand mythe : faut-il « l’oreille absolue » ?</h3>
        <p>
          <strong>Pas du tout !</strong> L’oreille absolue (nommer une note isolée sans aucun repère) est rare et guère indispensable au quotidien. Presque toute la musique vivante repose sur <strong>l’oreille relative (fonctionnelle)</strong> : la façon dont hauteurs et accords dialoguent <em>les uns par rapport aux autres</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Preuve immédiate : ton oreille entend déjà le contexte</h4>
          <p>En Do majeur comme en Fa majeur, dès qu’une tonalité est posée, tu ressens naturellement l’appel de la Dominante (<strong>V</strong>) et le soulagement du retour à la Tonique (<strong>I</strong>) :</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Écouter la cadence parfaite (I – IV – V7 – I)</button>
        </div>

        <h3>Progresser régulièrement (la routine des 10 minutes)</h3>
        <ul class="article-steps-list">
          <li><strong>Court et fréquent gagne toujours :</strong> 5 à 10 minutes attentives quatre fois par semaine valent bien mieux qu’un marathon de deux heures le dimanche.</li>
          <li><strong>Implique ton corps :</strong> Fredonne doucement la note cible, marque le temps au pied et compare <strong>Ton choix</strong> et <strong>Recherché</strong> après une erreur.</li>
          <li><strong>La curiosité avant la pression :</strong> Chaque erreur enseigne autant qu’une réussite — c’est précisément la comparaison côte à côte qui sculpte l’oreille.</li>
        </ul>
      </div>
    `},{"id":"art-talking-about-music","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z\"/><path d=\"M9.5 10v3\"/><path d=\"M12.5 8.5v6\"/><path d=\"M15.5 10.5v2\"/></svg>","badgeClass":"badge-peach","title":"Comment parler de musique ?","subtitle":"Partager émotions, images & impressions simplement — sans jargon théorique","tag":"Écoute & Dialogue","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Perception &amp; Expression</span>
        <h2>Parler de musique sans notes, sans accords ni jargon</h2>
        <p class="article-lead">
          Un morceau te touche, te met en alerte ou dessine tout un paysage intérieur — mais dès qu’on te demande <em>« Alors, qu’est-ce que tu en penses ? »</em>, il ne sort qu’un vague <em>« C’est pas mal »</em> ou <em>« Pas trop mon truc »</em>. Pourquoi est-ce si difficile de mettre des mots sur l’écoute, et comment y arriver naturellement ?
        </p>

        <p>
          Beaucoup se retiennent par peur de manquer de vocabulaire technique ou de solfège. Pourtant, que ce soit entre amis, en cours ou en répétition, un bon échange n’a presque jamais besoin du <strong>pourquoi</strong> technique. Ce qui compte, c’est le <strong>quoi</strong> : qu’est-ce qui arrive à tes oreilles ? Qu’est-ce qui bouge en toi ? Comment le son évolue-t-il du début à la fin ?
        </p>

        <div class="k-song-ref">
          <strong>Bon à savoir :</strong> Même les grands chefs d’orchestre, compositeurs de film, ingénieurs du son et chefs de chœur utilisent au quotidien des <em>images sensorielles</em>. Dire <em>« Le début ressemble à un brouillard épais, puis au milieu une fenêtre s’ouvre soudain »</em> communique souvent bien plus que des termes techniques secs.
        </div>

        <h3>1. Le déclic d’or : passer du jugement à la perception</h3>
        <p>
          Des verdicts secs comme <em>« ennuyeux »</em>, <em>« bizarre »</em> ou <em>« génial »</em> coupent court à l’échange car ils n’expliquent rien de ce que tu as perçu. Partager une <strong>perception</strong> ouvre au contraire la discussion en 3 repères simples :
        </p>
        <ul class="article-steps-list">
          <li><strong>Où dans le morceau ?</strong> Situe le moment : <em>« Tout au début »</em>, <em>« Quand ça monte au milieu »</em>, <em>« Juste avant la fin »</em> ou <em>« Sur cette cassure soudaine. »</em></li>
          <li><strong>Qu’est-ce que je ressens là ?</strong> Parle depuis ton vécu : <em>« Pour moi c’est… »</em>, <em>« J’ai l’impression que… »</em>, <em>« Là je sens comme un appel… »</em></li>
          <li><strong>Quelle image du quotidien correspond ?</strong> Emprunte aux mots de l’espace, de la lumière, du toucher ou du mouvement : <em>« serré »</em>, <em>« chaleureux »</em>, <em>« bousculé »</em>, <em>« comme expirer enfin. »</em></li>
        </ul>

        <h3>2. Six dimensions du quotidien pour décrire l’écoute</h3>
        <p>
          Pas besoin de dictionnaire savant : presque tout ce que l’on ressent en écoutant tient dans ces six champs sensoriels compréhensibles par tous :
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>A. Climat &amp; Nuances émotionnelles</h5>
            <p>Va un cran plus loin que « joyeux / triste » : est-ce <em>apaisant, nostalgique, fier, espiègle, agité, fragile, solennel, ironique, enraciné</em> ou <em>doux-amer</em> ? Les contrastes fonctionnent à merveille : <em>« Lumineux en surface, mais fatigué dessous. »</em></p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>B. Espace, Proximité &amp; Densité</h5>
            <p>L’instant paraît-il étroit ou vaste ? Oppositions utiles : <em>serré, lourd, chargé, dense</em> vs <em>large, aérien, transparent, épuré</em> — ou encore <em>chuchoté tout près de l’oreille</em> vs <em>lointain, résonnant dans une immense cathédrale</em>.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>C. Couleur, Température &amp; Texture</h5>
            <p>Imagine toucher ou voir le son : est-il <em>chaud, doré, velouté, mat, terreux, fumé, doux</em> — ou <em>frais, cristallin, argenté, éblouissant, tranchant, granuleux, cassant, métallique</em> ? Pense aussi au poids : <em>lourd comme la pierre</em> vs <em>léger comme une plume</em>.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>D. Mouvement, Élan &amp; Appui</h5>
            <p>Observe comment ton corps réagit : <em>propulsé, rebondissant, traînant, hésitant, balancé, circulaire, à bout de souffle, posé</em>. Demande-toi : <em>Est-ce que ça pousse en avant, berce doucement ou fige le temps ?</em></p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>E. Courbe, Tension &amp; Souffle</h5>
            <p>La musique raconte une micro-histoire : <em>prise d’élan, attente, point de bascule, délivrance soudaine, repli, écho qui s’efface, question restée en suspens, retour au calme</em>. Dire <em>« Ici je retiens mon souffle »</em> parle à tout le monde.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>F. Jeu entre les voix</h5>
            <p>Même sans nommer les instruments, décris leurs rôles : <em>« Une voix s’avance pour parler tandis que le reste tisse un tapis doux »</em>, <em>« comme une balle qu’on se lance »</em>, <em>« un bloc soudé »</em> ou <em>« chacun parle de son côté. »</em></p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Test sonore : écoute des contrastes sans théorie</h4>
          <p>Oublie la théorie dix secondes et note quelle <strong>sensation concrète</strong> surgit sur chaque paire :</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-dense">▶ Serré &amp; compact</button>
            <button class="btn-tool" data-play-custom="talk-open">▶ Large &amp; aérien</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-warm">▶ Chaud &amp; feutré</button>
            <button class="btn-tool" data-play-custom="talk-sharp">▶ Clair &amp; tranchant</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-drive">▶ Qui pousse en avant</button>
            <button class="btn-tool" data-play-custom="talk-float">▶ Flottant &amp; suspendu</button>
          </div>
        </div>

        <h3>3. Ce qui facilite le dialogue — et ce qui le bloque</h3>
        <p>
          Certaines habitudes coupent involontairement le dialogue musical ou créent des malentendus, surtout entre auditeurs aux repères différents.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Bloquant &amp; Vague</h5>
            <p><strong>Étiquettes vides :</strong> « Bien / nul / bas de gamme / pro / antimusical. » Ce sont des sentences qui laissent l’autre deviner ce que tu as vraiment entendu.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Clair &amp; Ouvert</h5>
            <p><strong>Décrire l’évolution :</strong> « Le début doux m’a tout de suite happé, mais au milieu j’ai senti que ça se pressait un peu et devenait agressif à mes oreilles. »</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Faux amis techniques</h5>
            <p>Lancer des mots comme « faux », « atonal », « ça sature » ou « trop de dynamique » quand on veut dire « ça frotte fort » ou « ça manque de douceur » : les pros donnent un sens strict à ces mots.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Images sincères du quotidien</h5>
            <p>Reste simple : « Je n’ai pas le mot savant, mais à cet endroit j’ai l’impression que deux bords se frottent avant de s’adoucir. »</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Jugements sur les personnes ou styles</h5>
            <p>« Zéro émotion » ou « pure musique d’ascenseur / commerciale ». Étiqueter des gens ou un genre étouffe la curiosité sur-le-champ.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Nommer texture &amp; contraste</h5>
            <p>« Pour moi le passage s’écoule de manière si lisse et égale que j’en viens à espérer une petite surprise ou un relief accrocheur. »</p>
          </div>
        </div>

        <h3>4. Traducteur d’idées : du flou à la clarté vivante</h3>
        <p>
          Il suffit souvent d’une seule image concrète pour transformer un ressenti flou en quelque chose de limpide pour tout le monde :
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Au lieu de : « Ça sonne un peu bizarre. »</strong>
              <span>Dis : « Quelque chose frotte de façon instable pour moi ici — presque comme une perte d’équilibre passagère. »</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Au lieu de : « C’est super ennuyeux. »</strong>
              <span>Dis : « Ça reste longtemps exactement dans la même pièce émotionnelle ; j’attends une étincelle ou un virage. »</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Au lieu de : « Trop bien ! »</strong>
              <span>Dis : « Cette transition s’ouvre tellement d’un coup qu’on a l’impression de sortir enfin au grand air. »</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Au lieu de : « C’est trop rapide. »</strong>
              <span>Dis : « Pour moi les éléments s’empilent les uns sur les autres ici — ça semble pressé même si le tempo ne bouge pas. »</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Au lieu de : « Trop fort / agaçant ! »</strong>
              <span>Dis : « Dans le passage puissant tout se bouscule et devient très perçant pour mes oreilles. »</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Au lieu de : « Juste triste. »</strong>
              <span>Dis : « Pas tragique — plutôt calme, recueilli et doucement consolant, comme la tombée du soir. »</span>
            </div>
          </div>
        </div>

        <h3>5. Conseils pratiques selon la situation</h3>
        <ul class="article-steps-list">
          <li><strong>Après un concert ou en écoutant entre amis :</strong> Remplace <em>« T’as aimé ? »</em> par des questions chaleureuses : <em>« Quel moment t’est resté en tête ? »</em>, <em>« Quelle météo ou scène de film irait avec ce morceau ? »</em> ou <em>« Où est-ce que ça t’a embarqué — et où as-tu décroché ? »</em></li>
          <li><strong>En chœur, en groupe ou en cours :</strong> Souligne d’abord ce qui fonctionne déjà (<em>« Le début a une intimité superbe — sur la reprise j’aimerais encore plus d’élan lumineux »</em>). Et comme élève, ose dire <em>« Ici ça me paraît lourd / tendu / précipité »</em> — un bon professeur traduira tout de suite cette piste sensorielle en outil concret.</li>
          <li><strong>Quand deux personnes entendent tout l’opposé :</strong> Là où tu ressens de la <em>paix</em>, un autre entend peut-être de la <em>solitude</em>. Nos souvenirs et notre humeur écoutent toujours avec nous — confronter ces ressentis sincères est ce qui rend les échanges musicaux passionnants.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Mémo de poche (4 questions simples partout)</h4>
          <p>Quand les mots manquent, pioche simplement <strong>une</strong> de ces quatre pistes :</p>
          <ul class="article-steps-list">
            <li><strong>Couleur &amp; Climat :</strong> Chaud, doux et sombre — ou clair, frais et tranchant ?</li>
            <li><strong>Espace :</strong> Étroit et tout près — ou vaste, ouvert et aérien ?</li>
            <li><strong>Mouvement :</strong> Qui avance, se balance, trébuche — ou flotte immobile ?</li>
            <li><strong>Moment charnière :</strong> Quel instant précis fait basculer l’atmosphère ?</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-musical-form","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-melody",{size:24}):"","badgeClass":"badge-sage","title":"La forme musicale","subtitle":"Reconnaître les formes binaire et ternaire, le rondo et les variations","tag":"Analyse musicale","extraCopy":{"sentence":["Le « Satz » prend son élan","Les trois mêmes notes peuvent aussi ouvrir une autre construction, que l’on appelle « Satz » en allemand et « sentence » en anglais. L’idée est répétée aussitôt, souvent à une autre hauteur. Puis les éléments raccourcissent et poussent vers la cadence. La période pose une question et y répond, le « Satz » file vers un but.","▶ Écouter le « Satz »"],"strophic":["Chanson strophique","Chaque strophe apporte de nouvelles paroles, mais la musique reste la même. Après la première, tu peux déjà chanter avec les autres. Beaucoup de chansons traditionnelles fonctionnent ainsi, tout comme « Heidenröslein » de Schubert."],"through":["Composition continue","Ici, chaque partie reçoit sa propre musique. Le chant peut ainsi suivre son histoire pas à pas, comme dans « Erlkönig » de Schubert. Le piano et ses notes martelées y assurent l’unité. Écoute chaque changement de partie : retrouves-tu quelque chose de connu ?"],"bar":["Forme bar AAB","Deux parties identiques, les « Stollen », mènent à une troisième, nouvelle, l’« Abgesang ». Les Minnesänger allemands construisaient déjà ainsi leurs strophes, et plus tard beaucoup de chorals ont suivi, par exemple « Wachet auf, ruft uns die Stimme ». Contrairement à la forme AABA, la musique s’achève ici sur B."],"blues":["Blues de douze mesures","Beaucoup de couplets de blues suivent eux aussi le plan AAB, ici en trois phrases de quatre mesures. La première est répétée, la troisième répond. Dessous, les accords passent par les premier, quatrième et cinquième degrés : I, IV et V. Écoute le début de chaque phrase. La deuxième commence sur IV, la troisième sur V."],"aaba":["Forme AABA","Beaucoup de standards de jazz suivent ce plan, tout comme « Yesterday » des Beatles. Le thème A passe deux fois, le temps de bien l’avoir dans l’oreille. Puis B, le pont, apporte du nouveau et reste en suspens. Fredonne la suite avant le retour de A. Chaque partie dure souvent huit mesures. Ici, il n’y en a que deux."],"verseChorus":"Les chansons pop et rock alternent le plus souvent couplet et refrain. Chaque couplet apporte de nouvelles paroles, tandis que le refrain revient avec les mêmes mots. Découvre ici comment s’y ajoutent l’intro, le pré-refrain et le pont :","sonataKey":"Voici un mouvement entier en miniature. 1 désigne le premier thème, 2 le second et la flèche la transition. 1′ est le premier thème transformé.","sonataCompare":"La note longue du premier thème est do, la tonique. Écoute l’exposition puis la réexposition à la suite et fredonne cette note à la fin de chacune. Dans l’exposition, le second thème se termine sur une autre note, sol. Dans la réexposition, tu retrouves ton do une octave plus bas."},"render":() => renderMusicalFormArticle({
      heading: "Quand le début revient-il ?",
      lead: "La forme d’un morceau, c’est la manière dont ses parties s’organisent. Fredonne le début, puis écoute les répétitions, les variations et les contrastes. Qu’est-ce qui revient à l’identique ? Qu’est-ce qui change ? Qu’y a-t-il de nouveau ?",
      periodTitle: "Du motif à la période",
      period: "Un motif est une courte idée qui se retient facilement. Plusieurs motifs peuvent former une phrase que tu chantes d’un seul souffle. Écoute les trois notes qui ouvrent chacune des deux parties de cette période. L’antécédent laisse une question en suspens. Le conséquent y répond par une cadence plus marquée.",
      periodPlay: "▶ Écouter la question et la réponse",
      letters: "On désigne les grandes parties par des lettres. La première s’appelle A. Si elle revient à l’identique, on écrit encore A. Une version modifiée devient A′ et une nouvelle partie prend la lettre B. Ici, chaque partie dure deux mesures.",
      binary: ["Forme binaire", "A monte par deux sauts et revient à sa note de départ. B commence dans l’aigu et descend en trois notes plus longues. Ici, le morceau s’achève sur B."],
      ternary: ["Forme ternaire", "Le début est le même. À la fin de B, fredonne les premières notes de A. Cette fois, la première partie revient en entier et encadre la partie centrale."],
      rondo: ["Rondo", "A revient plusieurs fois et joue le rôle de refrain. Les couplets qui alternent avec lui sont différents. Reconnais-tu C aux trois répétitions rapides d’une note grave ?"],
      variations: ["Thème et variations", "Le thème A reste reconnaissable dans chaque variation. Dans A′, seul le rythme change. Dans A″, des notes supplémentaires comblent les sauts de la mélodie. Repère la première et la dernière note."],
      sonataTitle: "Forme sonate",
      sonata: "Une sonate peut avoir plusieurs mouvements. La forme sonate décrit la structure d’un mouvement. Dans quelle tonalité un thème familier revient-il ?",
      stages: [
        ["Exposition", "Le premier thème commence par exemple en do majeur. Une transition mène au second thème, ici en sol majeur."],
        ["Développement", "Un court motif passe par plusieurs tonalités. Seul son rythme te permet peut-être de le reconnaître."],
        ["Réexposition", "Le premier thème revient. Le second se fait entendre lui aussi dans la tonalité principale, do majeur. Une coda peut conclure le mouvement."]
      ],
      tipTitle: "À toi de tracer le plan",
      tip: "Choisis une chanson que tu aimes. À la première écoute, marque les pauses et les cadences nettes. À la seconde, vérifie si chaque repère annonce une nouvelle partie et note les lettres dans l’ordre. Si seules les paroles changent au couplet suivant, garde la même lettre.",
      more: "Mélodie et forme de la chanson"
    })},{"id":"art-music-history","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("nav-knowledge",{size:24}):"","badgeClass":"badge-lilac","title":"Histoire de la musique","subtitle":"Sept périodes du Moyen Âge à nos jours, avec des exemples et des œuvres à découvrir","tag":"Repères musicaux","render":() => renderMusicHistoryArticle({
      heading: "Combien de voix entends-tu ?",
      lead: "Écoute les deux premiers exemples à la suite. La mélodie reste la même. Qu’est-ce qui change quand la deuxième voix entre ?",
      examples: "Ces dates donnent des repères pour la musique savante occidentale. Les styles se chevauchent. Les boutons jouent de courts exemples composés pour cet article. Les œuvres citées sont des pistes pour prolonger l’écoute.",
      since: "Depuis 1945",
      listen: "À découvrir",
      medieval: ["Moyen Âge", "Dans son monastère, Hildegarde de Bingen composait des chants pour les offices. Même si plusieurs personnes chantent ensemble la même mélodie, on entend une seule ligne. C’est la monodie. La polyphonie s’est aussi développée au Moyen Âge.", "Une mélodie"],
      renaissance: ["Renaissance", "L’imprimerie musicale permet aux œuvres de circuler au loin. Dans les motets de Josquin des Prez, les voix reprennent les idées les unes des autres. Écoute la voix grave reprendre le début de la voix aiguë. C’est l’imitation.", "Deux voix"],
      baroque: ["Baroque", "Les premières salles d’opéra publiques ouvrent à Venise. De Vivaldi à Bach, la basse continue soutient souvent la musique. Le clavecin ou le luth joue des accords sur une ligne de basse. Ici, un motif descend par paliers au-dessus de la basse. C’est une marche mélodique.", "Marche mélodique"],
      classical: ["Classicisme viennois", "Haydn, Mozart et Beethoven marquent la vie musicale de Vienne. Écoute les accords brisés de l’accompagnement. Au-dessus, la mélodie commence deux fois de la même façon. Quelle fin évoque une question et laquelle une réponse ?", "Question et réponse"],
      romantic: ["Romantisme", "Dans les salons et les salles de concert, on fait chanter le piano. Clara Schumann et Frédéric Chopin se produisent tous deux comme pianistes. Suis la voix supérieure qui descend par demi-tons avant de remonter à la fin.", "Ligne chromatique"],
      modern: ["Début du modernisme", "À Paris, les compositeurs explorent les timbres et les rythmes. Les accents du Sacre du printemps de Stravinsky surprennent. Compte ici huit pulsations régulières. Les accents les répartissent en deux groupes de trois et un de deux.", "Accents 3 + 3 + 2"],
      contemporary: ["De l’après-guerre à nos jours", "La musique électronique, le minimalisme et bien d’autres courants coexistent. Steve Reich joue sur la répétition de motifs. Dans Partita for 8 Voices, Caroline Shaw mêle chant, parole et chuchotements. Ici, le motif gagne une note à chaque reprise.", "Motif qui s’allonge"],
      tipTitle: "Un seul indice suffit rarement",
      tip: "Compare le baroque et le minimalisme. Tous deux utilisent la répétition. Le motif change-t-il de hauteur ou s’allonge-t-il ? Décris ce que tu entends avant de proposer une époque.",
      world: "Systèmes musicaux du monde"
    })},{"id":"art-musical-genres","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-ensembles",{size:24}):"","badgeClass":"badge-peach","title":"Les genres musicaux","subtitle":"De la sonate au requiem. Qui joue et pour quelle occasion ?","tag":"Repères musicaux","render":() => renderMusicalGenresArticle({
      heading: "Que révèle le choix des instruments ?",
      lead: "Un violon et un piano jouent ensemble. Est-ce forcément une sonate ? L’effectif donne un premier indice. L’occasion, le texte et la structure aident aussi à identifier le genre de l’œuvre.",
      exampleTitle: "Une œuvre, trois questions",
      example: "Qu’est-ce que la Cinquième de Beethoven ? Une symphonie, c’est son genre. Comment s’organise le premier mouvement ? Il suit la forme sonate. À quelle époque appartient l’œuvre ? Au classicisme viennois.",
      demos: "Les boutons jouent de courts exemples composés pour cet article. Les œuvres indiquées sont des suggestions pour prolonger l’écoute.",
      listen: "À découvrir",
      instruments: "Qui joue la mélodie ?",
      sonata: ["Sonate", "Une sonate comporte souvent plusieurs mouvements. Elle peut être écrite pour un seul instrument ou pour deux. Ici, le piano répond au violon. Ils terminent ensemble.", "Violon et piano"],
      quartet: ["Quatuor à cordes", "Le nom désigne le groupe et l’œuvre qui lui est destinée. Deux violons, un alto et un violoncelle ont chacun leur partie. Compte les entrées du grave à l’aigu.", "Quatre entrées"],
      symphony: ["Symphonie", "Une symphonie est une œuvre pour orchestre, généralement en plusieurs mouvements. Un instrument peut se détacher un instant. Écoute les cuivres reprendre la mélodie des cordes.", "Orchestre"],
      concerto: ["Concerto pour soliste", "Un instrument soliste dialogue avec l’orchestre. Le début est le même que dans l’exemple de la symphonie. Cette fois, le piano répond par un trait rapide, puis tout l’orchestre revient. Quand tous jouent ensemble, on parle de tutti.", "Solo et tutti"],
      movement: "Comment bouge la musique ?",
      march: ["Marche", "Un pas régulier anime la marche, souvent à 2/4 ou à 4/4. Compte un, deux tout au long de l’exemple. La basse tombe sur le premier temps.", "Deux temps"],
      waltz: ["Valse", "La valse est une danse à trois temps. Ici, la mélodie reprend les mêmes notes que la marche. Combien d’accords légers suivent maintenant chaque note de basse ?", "Trois temps"],
      suite: ["Suite", "Une suite réunit plusieurs pièces distinctes. Dans une suite baroque se succèdent souvent des danses comme l’allemande, la courante, la sarabande et la gigue. On peut aussi tirer une suite d’un ballet."],
      voices: "Que raconte la voix ?",
      lied: ["Mélodie et lied", "Une voix et un piano donnent souvent vie à un poème. Le piano peut évoquer l’action ou commenter les paroles. Ici, il reprend la mélodie chantée sans paroles.", "Voix et piano"],
      opera: ["Opéra", "Sur scène, les chanteurs incarnent les personnages d’une histoire. Le récitatif suit souvent le rythme de la parole. Dans un air, un personnage peut s’attarder sur une émotion."],
      oratorio: ["Oratorio", "Solistes, chœur et orchestre racontent souvent une histoire biblique, généralement sans mise en scène. On y trouve aussi des airs et des récitatifs. Un air isolé suffit rarement à distinguer un opéra d’un oratorio."],
      texts: "Quel texte est mis en musique ?",
      cantata: ["Cantate", "Une cantate réunit souvent plusieurs parties pour voix et instruments. Elle peut être sacrée ou profane. Bach a écrit de nombreuses cantates d’église pour des dimanches et des fêtes précis."],
      mass: ["Messe", "Une messe met en musique des textes liturgiques tels que le Kyrie, le Gloria, le Credo, le Sanctus et l’Agnus Dei. Écoute les quatre voix du chœur passer d’un accord à l’autre dans le même rythme.", "Chœur à quatre voix"],
      requiem: ["Requiem", "À l’origine, le requiem est une messe pour les morts. Il tire son nom des premiers mots « Requiem aeternam », le repos éternel. Plus tard, des compositeurs ont aussi choisi librement des textes en mémoire des défunts."],
      tipTitle: "Écoute encore une fois",
      tip: "Compare la symphonie et le concerto. Qui répond au même début ? Dans une œuvre entière, écoute si cet instrument revient régulièrement au premier plan. Un bref solo suffit rarement à identifier un concerto.",
      more: "Orchestres et ensembles"
    })},{"id":"art-4chords","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>","badgeClass":"badge-peach","title":"Le phénomène des 4 accords","subtitle":"Pourquoi des centaines de tubes mondiaux reposent sur la même grille","tag":"Cadences & Pop","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Harmonie dans la Pop</span>
        <h2>Pourquoi 4 accords portent-ils 1 000 tubes mondiaux ?</h2>
        <p class="article-lead">
          Des Beatles (<em>Let It Be</em>) à Adele (<em>Someone Like You</em>), en passant par Green Day ou Taylor Swift — une formule revient partout : <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Écoute la formule tout de suite (en Do majeur : Do – Sol – Lam – Fa) :</h4>
          <p>Observe comment la couleur émotionnelle bascule de mesure en mesure :</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Écouter les 4 accords Pop (I – V – vi – IV)</button>
        </div>

        <h3>La psychologie cachée dans ces quatre mesures</h3>
        <ul class="article-steps-list">
          <li>
            <strong>Mesure 1 – Tonique (I) :</strong> Tout commence net, enraciné et évident. Nous savons immédiatement où se trouve le foyer.
          </li>
          <li>
            <strong>Mesure 2 – Dominante (V) :</strong> Ouvre l’horizon et lance un bel élan vers l’avant.
          </li>
          <li>
            <strong>Mesure 3 – Relatif mineur (vi) :</strong> Voici le virage émotionnel ! Au lieu de rentrer sagement à la maison, l’harmonie bifurque par une <em>cadence rompue</em>, injectant une touche douce-amère au cœur du refrain.
          </li>
          <li>
            <strong>Mesure 4 – Sous-dominante (IV) :</strong> Plutôt que de fermer la porte, la mesure 4 reste ouverte comme une grande inspiration — prête à relancer la mesure 1 à l’infini !
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>Décaler le point de départ</h4>
          <p>
            Beaucoup de producteurs gardent exactement ces quatre mêmes accords mais commencent la boucle sur le 3e degré (le relatif mineur : <strong>vi – IV – I – V</strong>), comme Toto dans le refrain d’<em>Africa</em>. Aussitôt la boucle devient plus sombre, mélancolique et intense (comme <em>Numb</em> de Linkin Park ou <em>Save Tonight</em>) :
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Comparer le départ mineur (vi – IV – I – V)</button>
        </div>
      </div>
    `},{"id":"art-gravity","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 4v7a6 6 0 0 0 12 0V4\"/><line x1=\"4\" y1=\"4\" x2=\"8\" y2=\"4\"/><line x1=\"16\" y1=\"4\" x2=\"20\" y2=\"4\"/><line x1=\"6\" y1=\"8\" x2=\"8\" y2=\"8\"/><line x1=\"16\" y1=\"8\" x2=\"18\" y2=\"8\"/></svg>","badgeClass":"badge-sage","title":"Magnétisme musical : Note sensible & Triton","subtitle":"Comment deux demi-tons donnent à ton cerveau envie de se résoudre","tag":"Tension & Détente","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Gravité harmonique</span>
        <h2>Pourquoi la musique nous attire-t-elle vers la tonique comme un aimant ?</h2>
        <p class="article-lead">
          En écoutant de la musique tonale, nous n’entendons pas des points isolés — nous ressentons de véritables forces d’attraction. Deux minuscules mécanismes d’un demi-ton expliquent presque tout.
        </p>

        <h3>1. La note sensible (7 → 1)</h3>
        <p>
          Dans une gamme majeure, un seul demi-ton sépare le 7e degré (<strong>Si</strong> en Do majeur) de la Tonique aiguë (<strong>Do</strong>). Joue la gamme de Do jusqu’au Si et arrête-toi là : ton oreille réclame littéralement la note finale :
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Gamme arrêtée sur Si (Irrésolu !)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Écouter la résolution Si → Do</button>
        </div>

        <h3>2. Le pincement du triton (V7 → I)</h3>
        <p>
          Ajoute la septième mineure (<strong>Fa</strong>) à l’accord de Dominante (Sol majeur) pour obtenir <strong>Sol7</strong> : soudain deux notes s’affrontent à distance de <strong>triton</strong> :
        </p>
        <ul class="article-steps-list">
          <li><strong>Si</strong> (7e degré) veut monter d’un demi-ton vers <strong>Do</strong>.</li>
          <li><strong>Fa</strong> (4e degré) veut fondre d’un demi-ton vers <strong>Mi</strong>.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Écouter les deux notes guides converger vers l’intérieur :</h4>
          <p>D’abord Fa et Si vibrent ensemble dans une tension vive, puis ils se resserrent sur Mi et Do (détente pure) :</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Résolution du triton (Fa+Si → Mi+Do)</button>
        </div>
      </div>
    `},{"id":"art-minor-plagal","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z\"/></svg>","badgeClass":"badge-lilac","title":"L’effet frisson : Sous-dominante mineure iv → I","subtitle":"Des Beatles à Radiohead & Disney : quand le majeur devient doux-amer","tag":"Secret de composition","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Couleur harmonique</span>
        <h2>Le changement d’accord le plus touchant de la pop ?</h2>
        <p class="article-lead">
          Imagine un après-midi d’été ensoleillé (Tonique majeure <strong>I</strong>), un nuage clair qui passe (Sous-dominante <strong>IV</strong>) — puis l’instant d’après une lumière dorée et nostalgique juste avant que le soleil ne revienne.
        </p>

        <h3>Que se passe-t-il dans IV → iv → I ?</h3>
        <p>
          En Do majeur, la sous-dominante est un <strong>Fa majeur (Fa – La – Do)</strong>. Abaisse sa tierce <strong>La</strong> d’un demi-ton vers <strong>Lab</strong> et l’accord devient <strong>Fa mineur (iv)</strong>. Ce <strong>Lab</strong> emprunté au mode de Do mineur glisse ensuite tout naturellement vers <strong>Sol</strong> sur la tonique (dessinant une ligne chromatique soyeuse : <strong>La → Lab → Sol</strong>).
        </p>

        <div class="article-highlight-box">
          <h4>Écoute la comparaison directe :</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Classique : Do – Fa – Do</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ Touche mineure : Do – Fa – Fam – Do</button>
          </div>
        </div>

        <h3>Morceaux cultes bâtis sur ce tour harmonique</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles – « In My Life »</strong></li>
          <li><strong>Radiohead – « Creep »</strong> (toute la boucle du morceau : Sol – Si – Do – Dom)</li>
          <li><strong>Oasis – « Don’t Look Back in Anger »</strong> (dans le pré-refrain)</li>
          <li><strong>Green Day – « Wake Me Up When September Ends »</strong></li>
          <li>D’innombrables finales de l’âge d’or <strong>Disney &amp; Pixar</strong></li>
        </ul>
      </div>
    `},{"id":"art-physics-waves","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 12c2.5-6 5.5-6 8 0s5.5 6 8 0 3.5-3 4-2\"/></svg>","badgeClass":"badge-sage","title":"Consonance & Dissonance : la danse des ondes","subtitle":"Des rapports numériques simples aux bandes critiques de l’oreille interne","tag":"Physique & Acoustique","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Physique &amp; Psychoacoustique</span>
        <h2>La dissonance n’est pas « fausse » — c’est le mouvement vers l’avant !</h2>
        <p class="article-lead">
          Beaucoup de débutants pensent que <strong>consonance</strong> signifie « joli » et <strong>dissonance</strong> « cassé ». En réalité, ce sont le yin et le yang du récit musical : la consonance incarne le <em>repos et l’arrivée</em>, la dissonance est <em>l’élan, l’épice et le désir</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Test express : la tension a besoin d’une résolution</h4>
          <p>Écoute d’abord une consonance statique, puis une friction suspendue qui se libère vers le foyer :</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Consonance pure uniquement (Statique)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ Friction → Résolution</button>
          </div>
        </div>

        <h3>1. Pas tout noir ou blanc : le spectre à 4 degrés</h3>
        <p>
          Pythagore l’avait déjà mesuré sur une corde tendue : plus les entiers d’un rapport de fréquences sont petits, plus les deux sons fusionnent doucement. La théorie classe les intervalles selon quatre nuances :
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Consonance parfaite (Fusion totale)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Octave (2:1), Quinte juste (3:2) &amp; Quarte juste (4:3) : si pures et verrouillées qu’on croit entendre un seul son — taillées pour les power chords, bourdons et cadences finales.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Octave (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ Quinte (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ Quarte (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Consonance imparfaite (Chaude &amp; colorée)</span>
              <span>5:4 · 6:5 · 5:3 · 8:5</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Tierces et sixtes majeures ou mineures : assez distinctes pour rayonner d’une émotion majeure ou mineure. Anecdote : au Moyen Âge, on classait encore les tierces parmi les dissonances avant que la Renaissance en fasse le cœur de l’harmonie !</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ 3ce maj (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ 3ce min (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ 6te maj (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. Dissonance douce (Souplesse &amp; Soul)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">Seconde majeure et septième mineure apportent un frottement souple et mobile — indispensable au blues, au R&amp;B soul et aux accords de 7e jazz.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ 2de maj (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ 7e min (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Dissonance marquée (Haute tension &amp; rugosité)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">Seconde mineure, septième majeure et triton s’entrechoquent en battements rapides — comme le requin des Dents de la mer ou une sensible tendue vers la tonique.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Triton (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ 7e maj (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ 2de min (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. Ce qui se passe biologiquement dans ton oreille</h3>
        <ul class="article-steps-list">
          <li><strong>Bande critique (Cochlée) :</strong> Sur la membrane basilaire de l’oreille interne, les capteurs de fréquences sont alignés. Quand deux sons se rapprochent à moins de 15–20 % d’écart en Hz, ils excitent les mêmes cellules ciliées en même temps, produisant une sensation de « rugosité ».</li>
          <li><strong>Le piège du grave (Lower Interval Limit) :</strong> Dans les basses fréquences, les valeurs en Hertz sont très rapprochées ! Entre <code>Do2</code> (65 Hz) et <code>Mi2</code> (82 Hz), il n’y a que 17 Hz : une tierce majeure habituellement « douce » brouille la même bande critique et sonne boueuse. Monte au médium (<code>Do4 + Mi4</code>, 68 Hz d’écart) et elle s’épanouit aussitôt !</li>
          <li><strong>Harmoniques qui se frottent :</strong> Chaque note naturelle porte des harmoniques plus aigus. Dans <code>Do4 + Si4</code> (7e majeure), le 2e harmonique de Do4 est <code>Do5</code> — à un demi-ton seulement au-dessus de <code>Si4</code> !</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Serré &amp; trouble (Registre grave)</h5>
            <p>Deux hauteurs se compressent dans la même bande critique de l’oreille :</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ 3ce majeure grave (Do2+Mi2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ 2de mineure grave (Do2+Réb2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Ouvert &amp; limpide (Médium / Écarté)</h5>
            <p>Le même intervalle devient cristallin dès qu’on le monte ou l’aère :</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ 3ce majeure médium (Do4+Mi4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Redoublé espacé (Do3+Réb5)</button>
          </div>
        </div>

        <h3>3. Magie du contexte : transformer la friction en éclat</h3>
        <p>
          Qu’une hauteur paraisse acide ou somptueuse dépend autant de son entourage harmonique que de la physique brute. Écoute deux notes nues, puis ce exactement même intervalle habillé d’un accord :
        </p>

        <div class="article-highlight-box">
          <h4>Expérience : la Septième majeure Do + Si (15 : 8)</h4>
          <p>À nu, <strong>Do4 + Si4</strong> frotte vivement. Glisse Mi4 et Sol4 au milieu (formant <strong>DoMaj7</strong>), et ton oreille entend un soutien d’harmoniques qui change le frottement en douceur jazz dorée !</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ Isolé : Do4 + Si4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ En contexte : DoMaj7 (Do–Mi–Sol–Si)</button>
          </div>
        </div>
      </div>
    `},{"id":"art-song-tricks","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"Les meilleurs airs repères pour les intervalles","subtitle":"Des Dents de la mer à Star Wars, Frère Jacques et Les Simpson","tag":"Méthode pratique","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Ancrages mélodiques</span>
        <h2>Reconnaître les intervalles grâce aux débuts célèbres</h2>
        <p class="article-lead">
          L’astuce mentale la plus rapide pour identifier un saut est de le rattacher au début d’un thème inoubliable. Dans « Joyeux Anniversaire », « Seven Nation Army », « La Marseillaise » et « Ah ! vous dirai-je, maman », la première note se répète avant le saut. Voici ton antisèche ascendante :
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Seconde mineure (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong>
              <span>Les Dents de la mer (Jaws) / La Panthère rose</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Écouter</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Seconde majeure (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong>
              <span>Frère Jacques / Joyeux Anniversaire</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Écouter</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tierce mineure (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Écouter</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tierce majeure (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong>
              <span>When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Écouter</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Quarte juste (P4)</strong>
              <span>La Marseillaise / Harry Potter / Marche nuptiale (Wagner)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Écouter</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Triton (TT)</strong>
              <span>Les Simpson (« The Simp-sons ») / Maria</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Écouter</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Quinte juste (P5)</strong>
              <span>Star Wars / Ah ! vous dirai-je, maman</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Écouter</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Sixte majeure (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Écouter</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Octave juste (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Écouter</button>
          </div>
        </div>
      </div>
    `},{"id":"art-functional","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><polygon points=\"15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5\"/></svg>","badgeClass":"badge-lilac","title":"Oreille relative vs Oreille absolue","subtitle":"Pourquoi entendre les fonctions harmoniques bat le simple nom des notes","tag":"Méthode","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Philosophie d’écoute</span>
        <h2>Pourquoi les relations comptent plus que les fréquences brutes</h2>
        <p class="article-lead">
          On croit souvent qu’avoir « l’oreille musicale » consiste à entendre une tasse tintinnabuler et crier « Fa# ! » (<em>l’oreille absolue</em>). En musique vivante, l’émotion naît au contraire de la fonction harmonique.
        </p>

        <h3>Une note seule n’a aucune émotion</h3>
        <p>
          La même note <strong>Mi</strong> sonne lumineuse, chaleureuse et paisible en <strong>Do majeur</strong> (car elle y joue la Tierce majeure détendue, <em>Mi</em>). Joue exactement ce même <strong>Mi</strong> dans une tonalité de <strong>Fa majeur</strong> : soudain il brûle d’une tension montante (car le voilà devenu Note sensible, <em>Ti</em> !).
        </p>

        <div class="article-highlight-box">
          <h4>Expérience déclic : le même Mi4 dans deux rôles</h4>
          <p>Écoute exactement la même note cible <strong>Mi4</strong> deux fois : d’abord après un accord de Do majeur (repos apaisé), puis après un accord de Fa majeur (attraction pressante) :</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ Mi4 en Do majeur (Mi détendu)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ Mi4 en Fa majeur (Sensible Ti)</button>
          </div>
        </div>

        <p>
          C’est pourquoi Lauscher développe <strong>l’écoute fonctionnelle (relative)</strong> : dès que ton oreille identifie le <em>rôle</em> d’une note ou d’un accord dans une tonalité, tu peux transposer cette aisance dans les 12 tonalités instantanément !
        </p>
      </div>
    `},{"id":"art-world-music-cultures","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"2\" y1=\"12\" x2=\"22\" y2=\"12\"/><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"/></svg>","badgeClass":"badge-lilac","title":"Systèmes musicaux du monde : 12 tons, microtonalité et culture","subtitle":"Pourquoi le piano occidental n’est qu’un univers sonore parmi d’autres","tag":"Musiques du monde & Acoustique","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Cultures, Accordage &amp; Microtonalité</span>
        <h2>La grille à 12 demi-tons est une invention — pas une loi naturelle</h2>
        <p class="article-lead">
          Lorsqu’on grandit avec un piano, une guitare ou la pop occidentale, nos 12 demi-tons fixes par octave semblent aller de soi. Pourtant, un tour du monde sonore révèle tout autre chose : certaines cultures subdivisent l’octave en 22 ou 53 nuances, infléchissent la hauteur entre les touches du clavier, accordent des orchestres entiers avec un battement délibéré, ou déploient des drames entiers sans la moindre progression d’accords occidentale.
        </p>

        <h3>1. Le compromis occidental : pourquoi le piano est « légèrement faux »</h3>
        <p>
          En physique acoustique, les intervalles les plus purs vibrent selon des rapports de nombres entiers simples (<em>intonation juste</em>) : une quinte pure vaut <code>3:2</code> (~701,96 cents) et une tierce majeure pure <code>5:4</code> (386,31 cents). Mais si l’on empile douze quintes pures, on ne retombe pas exactement sept octaves plus haut : il reste un léger surplus d’environ <strong>23,5 cents</strong> (le <em>comma pythagoricien</em>). Sur un clavier fixe, accorder parfaitement une tonalité rend les tonalités éloignées péniblement fausses.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>La solution occidentale (XIXᵉ s. → aujourd’hui)</h5>
            <p>Après les <em>tempéraments bien tempérés</em> (comme chez Bach, où chaque tonalité gardait sa couleur propre), l’Occident a généralisé le <strong>tempérament égal à 12 tons (12-TET)</strong> : chaque demi-ton mesure exactement <code>100 cents</code>. L’oreille paie un tribut discret — chaque tierce majeure est trop haute d’environ <strong>+14 cents</strong> et chaque quinte légèrement rétrécie (<strong>−2 cents</strong>) — mais en échange, on peut moduler librement dans les 12 tonalités et superposer une polyphonie orchestrale complexe (architecture <em>verticale</em>).</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>La voie de nombreuses cultures</h5>
            <p>Les traditions centrées sur une ligne mélodique magistrale (architecture <em>horizontale</em>) soutenue par une note fixe (<em>bourdon / drone</em>) n’ont pas besoin de changer d’accords à travers tout le cycle des quintes. Elles conservent donc des harmoniques purs et cristallins, déploient des nuances subtiles entre nos touches de piano et bâtissent d’immenses univers modaux (<em>Maqâmât</em>, <em>Râgas</em>, <em>Dastgâh</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Comparaison audio : Accord parfait pur vs. tempérament égal (12-TET)</h4>
          <p>Écoute d’abord l’accord majeur acoustiquement pur (<code>4:5:6</code> — quinte <code>3:2</code>, tierce <code>5:4</code>), puis immédiatement le même accord de Do majeur au tempérament égal (12-TET). Perçois le léger frémissement dans la tierce tempérée !</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Accord pur (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Tempérament égal 12-TET</button>
          </div>
        </div>

        <h3>2. Que veut vraiment dire « microtonalité » ? (Cents &amp; commas)</h3>
        <p>
          Pour mesurer les hauteurs au-delà du clavier occidental, l’acoustique découpe chaque octave en exactement <strong>1 200 cents</strong>. Chaque demi-ton pianistique équivaut à <code>100 cents</code> — mais l’espace intermédiaire regorge de finesse :
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>Ce que l’oreille distingue encore</strong>
            Dans le médium, une oreille entraînée détecte des écarts de seulement <strong>3 à 6 cents</strong> — surtout sur des tenues grâce aux battements ou changements de couleur.
          </div>
          <div class="physics-fact-item">
            <strong>Quart de ton &amp; trois-quarts de ton</strong>
            Un véritable <strong>quart de ton</strong> vaut <code>50 cents</code>, tandis qu’un intervalle neutre de <strong>trois-quarts de ton</strong> mesure <code>150 cents</code> — pile entre le demi-ton et le ton, suspendu dans sa propre lumière.
          </div>
          <div class="physics-fact-item">
            <strong>Le comma (~22–24 cents)</strong>
            La théorie turque du Makam divise le ton entier en <strong>9 commas holdériens</strong> (~22,6 cents chacun) — formant une échelle ultra-fine de <strong>53 degrés par octave</strong> !
          </div>
          <div class="physics-fact-item">
            <strong>La note comme mouvement, pas comme point</strong>
            Dans bien des cultures, un son n’est pas un impact figé sur une touche mais une courbe vivante faite d’appogiatures, de glissés et d’oscillations autour d’un pôle tonal.
          </div>
        </div>

        <h3>3. Mondes arabe, persan et turc : Maqâm, Makam &amp; Dastgâh</h3>
        <p>
          Du Maghreb au Caire, de Bagdad et Téhéran jusqu’à Istanbul, la musique savante ne progresse pas par enchaînements d’accords mais par parcours mélodiques raffinés : les <strong>Maqâmât</strong> (arabes), <strong>Makamlar</strong> (turcs) ou <strong>Dastgâh-hâ</strong> (persans, avec leurs altérations <em>Koron</em> et <em>Sori</em>). Au lieu d’une simple gamme à 7 sons figés, le musicien assemble de petites cellules de 3 à 5 notes appelées <strong>Jins</strong> (pl. <em>Ajnâs</em>). Chaque Maqâm dicte à la fois la justesse fine, l’itinéraire mélodique (<em>Sayr</em> — d’où part la phrase, où elle respire, où elle se résout) et un climat intérieur.
        </p>
        <p>
          Son emblème sonore le plus célèbre est l’<strong>intervalle neutre</strong> — notamment la <em>tierce neutre</em> vers <strong>350 cents</strong> (à mi-chemin exact entre notre tierce mineure à 300 cents et notre tierce majeure à 400 cents !). Absente du piano occidental, cette couleur chaude et lumineuse forme le cœur de tout le répertoire de l’<em>Oud</em> et de la flûte <em>Ney</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Atelier microtonal : Trois tierces comparées (Maqâm Rast &amp; Bayâtî)</h4>
          <p>Compare sur la même fondamentale une tierce majeure occidentale (<code>400 ct</code>), une tierce neutre arabe (<code>350 ct</code>) et une tierce mineure (<code>300 ct</code>) — puis écoute une tournure en <strong>Maqâm Rast</strong> et l’inflexion typique du <strong>Maqâm Bayâtî</strong> :</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ Majeure vs Neutre vs Mineure</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Maqâm Rast (350 &amp; 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Maqâm Bayâtî (degré à 150 ct)</button>
          </div>
        </div>

        <h3>4. Asie du Sud (Pakistan &amp; Inde) : Râga, 22 Shrutis, Tanpura &amp; Tâla</h3>
        <p>
          Dans la musique classique hindoustanie — partagée entre l’Inde du Nord et le Pakistan (du chant <em>Khyal</em> et du <em>Qawwali</em> mystique au Sitar, au Sarangi et à la Bansuri) — tout l’édifice repose sur un tapis sonore continu et riche en harmoniques : le bourdon de la <strong>Tanpura</strong> (souvent tonique <code>Sa</code> et quinte <code>Pa</code>). L’harmonie ne changeant jamais de centre, aucun tempérament compromis n’est nécessaire.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 Shrutis (reères microtonaux) :</strong> Bien qu’un <em>Râga</em> retienne 5, 6 ou 7 degrés principaux (<em>Svara</em>), leur intonation puise parmi <strong>22 positions microtonales (Shrutis)</strong>. Le très bas <code>Ati-Komal Re</code> du Râga Bhairav se tient à environ 90 cents de la tonique, un peu plus près qu’une seconde mineure tempérée (100 cents) — créant cette gravité solennelle de l’aube.</li>
          <li><strong>L’art entre les notes (Meend, Andolan &amp; Gamak) :</strong> Au Sitar comme au chant, une note droite sans ornement semble nue. La beauté naît du <em>Meend</em> (glissando souple liant deux hauteurs), de l’<em>Andolan</em> (ondulation lente autour d’un microton) et du <em>Gamak</em> (élans ornementaux vigoureux). L’arc entre les notes compte autant que les notes elles-mêmes.</li>
          <li><strong>Râga et heure du jour :</strong> Un Râga possède une personnalité complète : profil ascendant (<em>Aroha</em>) et descendant (<em>Avaroha</em>), note pivot (<em>Vadi</em>) et moment privilégié (aube pour <em>Bhairav</em> vs nuit profonde pour <em>Darbari Kanada</em>).</li>
          <li><strong>Tâla (temps cyclique) :</strong> Au lieu de mesures linéaires, les <em>Tablas</em> tournent en cycles fermés — 16 temps (<em>Teental</em>), 10 temps (<em>Jhaptal</em>) ou 7 temps (<em>Rupak</em>) — convergeant sans cesse vers le premier temps aimanté, le <strong>Sam</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Exemple d’écoute : Râga Bhairav sur bourdon de Tanpura (Sa–Pa)</h4>
          <p>Porte attention à la seconde très basse (<code>Ati-Komal Re</code>) et à la détente progressive vers le repos final sur <code>Sa</code> :</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ Râga Bhairav (Tanpura + intonation 22-Shruti)</button>
          </div>
        </div>

        <h3>5. Indonésie (Java &amp; Bali) : Gamelan, Sléndro, Pélog &amp; houle Ombak</h3>
        <p>
          Peu de traditions bousculent autant nos repères occidentaux que les grands orchestres de bronze du <strong>Gamelan</strong> javanais et balinais. Ici, pas de diapason universel <code>La = 440 Hz</code> : <strong>chaque ensemble de Gamelan possède son propre accordage unique</strong>, jalousement préservé — deux ensembles différents ne peuvent donc généralement pas fusionner.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Sléndro : 5 pas presque équidistants</h5>
            <p>Découpe l’octave non pas en 12 demi-tons, mais en <strong>5 intervalles larges voisins</strong> d’environ <code>240 cents</code>. Dans un Sléndro pur, il n’existe ni tierce majeure occidentale ni quinte ou quarte exacte — obligeant l’oreille à lâcher ses automatismes triadiques.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pélog &amp; Ombak (la « vague marine »)</h5>
            <p><strong>Pélog</strong> propose 7 degrés asymétriques d’où l’on extrait des modes pentatoniques contrastés. À Bali, les métallophones vont par paires : l’un légèrement plus grave (<em>Pengumbang</em>) et son jumeau environ <strong>5 à 8 Hz plus aigu</strong> (<em>Pengisep</em>). Frappés ensemble, ils génèrent l’<strong>Ombak</strong> (« vague ») : un battement chatoyant et respirant recherché comme âme acoustique de l’orchestre.</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ Échelle Sléndro (~240 ct équidistants)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ Scintillement Ombak balinais (~7 Hz)</button>
        </div>

        <h3>6. Afrique subsaharienne &amp; Asie de l’Est : polyrythmie, Blue Notes et silence</h3>
        <ul class="article-steps-list">
          <li><strong>Afrique subsaharienne — Cycles imbriqués &amp; asymétrie :</strong> Tandis que l’Europe explore l’harmonie verticale, l’Afrique de l’Ouest et centrale déploie des architectures rythmiques vertigineuses. Plusieurs voix superposent des pulsations contraires (<strong>3 contre 4</strong> ou <strong>3 contre 2</strong> — vraie <em>polyrythmie</em>), unifiées par une cloche conductrice asymétrique appelée <strong>Bell Timeline</strong> (comme le motif 12/8 standard <code>x . x . x x . x . x . x</code>). Nul ne brille isolément : tout naît de l’imbrication collective et du dialogue <em>Appel-Réponse</em>.</li>
          <li><strong>De l’Afrique de l’Ouest au Blues, Jazz &amp; Soul (Blue Notes !) :</strong> Lorsque les musiciens africains déportés en Amérique du Nord croisèrent guitares, pianos et cuivres occidentaux, leurs tierces, quintes et septièmes vocales infléchies vers le bas ne rentraient pas dans les cases figées du 12-TET. Ce choc créatif engendra les célèbres <strong>Blue Notes</strong> microtonales — cœur expressif du Blues, du Gospel, du Jazz et du Rock modernes.</li>
          <li><strong>Asie de l’Est — Timbre, pression du doigt &amp; art du « Ma » :</strong> Les musiques savantes chinoise (cithare <em>Guqin</em> aux cent techniques d’attaque et de glissando) ou japonaise (flûte <em>Shakuhachi</em>) s’appuient souvent sur des ossatures pentatoniques tout en investissant l’infini dans les inflexions microtonales, le grain du souffle et le concept temporel de <strong>Ma (間)</strong> : le silence vibrant entre deux sons, aussi parlant que la note elle-même.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ Timeline cloche 12/8 + polyrythmie 4-vs-3</button>
        </div>

        <h3>7. Quatre axes de comparaison mondiale — et ce que gagne ton oreille</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. Échelle &amp; accordage</strong>
              <span>Occident : 12 pas fixes de 100 cents (12-TET). Monde : Sléndro à 5 tons (~240 ct), 22 Shrutis, Makam à 53 commas ou pôles chantés fluides.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. Vertical vs. Horizontal</strong>
              <span>L’Occident raconte par progressions d’accords. Maqâm et Râga sculptent des lignes microtonales subtiles sur un centre stable.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. Idéal sonore</strong>
              <span>Fusion lisse vs battements océaniques (<em>Ombak</em>), richesse bourdonnante du chevalet du sitar (<em>Jawari</em>) ou timbre soufflé du bambou.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. Perception du temps</strong>
              <span>Mesures linéaires 3/4 ou 4/4 vs cycles fermés (<em>Tâla</em>), timelines asymétriques en 12/8 ou respiration du silence (<em>Ma</em>).</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>Ce que ton écoute y gagne :</strong> Chaque culture cultive un super-pouvoir auditif distinct. L’harmonie occidentale aiguise l’écoute des fonctions d’accords ; Maqâm et Râga affinent ton <strong>radar microtonal</strong> et ta justesse au chant ou sur instrument non fretté ; Gamelan et polyrythmie africaine libèrent du comptage rigide et ancrent le rythme dans tout le corps. Dans Lauscher, entraîner les intervalles signifie écouter des <em>relations vivantes plutôt que de simples étiquettes</em> — la clé universelle de toutes les musiques du monde.
        </div>
      </div>
    `},{"id":"art-mnemonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/><path d=\"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1.1 2h5.8c.1-.8.5-1.5 1.1-2A7 7 0 0 0 12 2z\"/></svg>","badgeClass":"badge-peach","title":"Moyens mnémotechniques en musique","subtitle":"Les formules classiques du solfège pour l’armure, les clés, les cordes, les intervalles & le rythme","tag":"Astuces & Mémoire","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Astuces &amp; Mémoire</span>
        <h2>Moyens mnémotechniques : retenir le solfège sans effort</h2>
        <p class="article-lead">
          Pourquoi retient-on une comptine ou une image amusante en dix secondes, alors qu’une liste abstraite s’efface en cinq minutes ? Notre mémoire adore <strong>le rythme verbal, les histoires et les repères visuels</strong>. Voici les formules mnémotechniques incontournables de la formation musicale francophone.
        </p>

        <h3>1. Ordre des dièses, des bémols et lecture instantanée de l’armure</h3>
        <p>
          En solfège francophone, l’ordre des sept dièses et celui des sept bémols s’apprennent comme deux vers rythmés exactement inverses l’un de l’autre :
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Ordre des 7 dièses (♯) : Fa – Do – Sol – Ré – La – Mi – Si</h5>
            <p>
              Se récite en deux groupes rythmiques :<br>
              <strong>« Fa – Do – Sol / Ré – La – Mi – Si »</strong><br>
              Tonalités majeures dans le sens horaire à partir de Do (0) : <strong>Sol</strong> (1♯), <strong>Ré</strong> (2♯), <strong>La</strong> (3♯), <strong>Mi</strong> (4♯), <strong>Si</strong> (5♯), <strong>Fa♯</strong> (6♯).
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Ordre des 7 bémols (♭) : Si – Mi – La – Ré – Sol – Do – Fa</h5>
            <p>
              C’est l’ordre des dièses lu <strong>à l’envers</strong> :<br>
              <strong>« Si – Mi – La – Ré / Sol – Do – Fa »</strong><br>
              (Phrase classique : <em>« <strong>Si</strong> <strong>Mi</strong>rabeau <strong>La</strong>vait <strong>Ré</strong>gulièrement <strong>Sol</strong>, <strong>Do</strong>, <strong>Fa</strong> »</em>).<br>
              Tonalités majeures : <strong>Fa</strong> (1♭), <strong>Si♭</strong> (2♭), <strong>Mi♭</strong> (3♭), <strong>La♭</strong> (4♭), <strong>Ré♭</strong> (5♭), <strong>Sol♭</strong> (6♭).
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Deux astuces infaillibles pour trouver la tonalité majeure à la clé</h4>
          <ul class="article-steps-list">
            <li><strong>Avec des dièses (♯) :</strong> Le <em>dernier dièse</em> est toujours la <strong>sensible (7e degré)</strong>. Monte simplement d’<strong>un demi-ton</strong> pour obtenir la tonalité majeure ! (Exemple : dernier dièse = <em>Do♯</em> → un demi-ton plus haut = <strong>Ré majeur</strong>).</li>
            <li><strong>Avec des bémols (♭) :</strong> L’<em>avant-dernier bémol</em> porte directement le nom de la tonalité majeure ! (Exemple : 3 bémols = Si♭, <strong>Mi♭</strong>, La♭ → <strong>Mi♭ majeur</strong>. Seul 1♭ = <strong>Fa majeur</strong> est à retenir à part).</li>
            <li><strong>Trouver la relative mineure :</strong> Descends d’<strong>une tierce mineure (3 demi-tons)</strong> sous la tonique majeure (Do majeur → La mineur, Sol majeur → Mi mineur).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Ouvrir le cycle des quintes interactif</button>
        </div>

        <h3>2. Repères sur la portée : clé de Sol, clé de Fa et clé d’Ut</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Clé de Sol (2e ligne) • Interlignes et lignes</strong>
              <span>• La boucle centrale entoure la 2e ligne : <strong>Sol4</strong>.<br>• Les 4 interlignes de bas en haut : <strong>Fa – La – Do – Mi</strong> (soit le mot <strong>« FACE »</strong> en notation internationale F–A–C–E).<br>• Les 5 lignes en tierces montantes : <strong>Mi – Sol – Si – Ré – Fa</strong>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Clé de Fa (4e ligne) • L’astuce du décalage d’une tierce</strong>
              <span>• Les deux points encadrent la 4e ligne : <strong>Fa3</strong>.<br>• <strong>Raccourci de lecture :</strong> Toute note écrite en clé de Fa se lit <strong>deux noms de notes (une tierce) plus haut</strong> que si elle était en clé de Sol (ex. la position d’un <em>Do</em> en clé de Sol devient un <em>Mi</em> en clé de Fa !).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Clé d’Ut 3 (Clé d’alto) • Le Do central au milieu</strong>
              <span>La pointe centrale de la clé indique exactement la 3e ligne (ligne du milieu) = le <strong>Do4 (Do serrure)</strong>.</span>
            </div>
          </div>
        </div>

        <h3>3. Cordes à vide : Guitare, Basse, Violon, Alto, Violoncelle &amp; Ukulélé</h3>
        <p>
          De la corde la plus grave (la plus épaisse) à la plus aiguë (la plus fine) :
        </p>
        <ul class="article-steps-list">
          <li><strong>Guitare (6 cordes : Mi – La – Ré – Sol – Si – Mi / E – A – D – G – B – E) :</strong> <em>« <strong>M</strong>on <strong>L</strong>apin <strong>R</strong>egarde <strong>S</strong>ouvent <strong>S</strong>a <strong>M</strong>ontre »</em> (ou en lettres internationales : <em>« <strong>E</strong>lle <strong>A</strong> <strong>D</strong>u <strong>G</strong>rand <strong>B</strong>onheur <strong>E</strong>nfin »</em>).</li>
          <li><strong>Basse &amp; Contrebasse (4 cordes : Mi – La – Ré – Sol) :</strong> Les quatre cordes graves de la guitare une octave plus bas, accordées en quartes justes.</li>
          <li><strong>Violon (4 cordes : Sol – Ré – La – Mi) :</strong> Quatre quintes justes montantes (comme le début de l’ordre des dièses après Fa et Do !).</li>
          <li><strong>Alto &amp; Violoncelle (4 cordes : Do – Sol – Ré – La) :</strong> Quatre quintes justes montantes à partir de Do.</li>
          <li><strong>Ukulélé (Sol – Do – Mi – La / G – C – E – A) :</strong> Accord standard en Do avec la 4e corde (Sol) aiguë.</li>
        </ul>

        <h3>4. Chansons-repères pour reconnaître les intervalles à l’oreille</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Seconde mineure (1 DT) &amp; Seconde majeure (2 DT)</strong>
              <span>• <strong>2de mineure :</strong> <em>Les Dents de la mer (Jaws)</em> en montant / <em>La Lettre à Élise</em> en descendant.<br>• <strong>2de majeure :</strong> <em>Frère Jacques</em> (les deux premières notes : Do–Ré) ou <em>Joyeux Anniversaire</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ 2de min.</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tierce mineure (3 DT) &amp; Tierce majeure (4 DT)</strong>
              <span>• <strong>3ce mineure :</strong> <em>Greensleeves</em> ou <em>Berceuse de Brahms</em> en montant / <em>Le coucou</em> ou <em>Hey Jude</em> en descendant.<br>• <strong>3ce majeure :</strong> <em>Oh When the Saints</em> en montant / <em>Summertime</em> en descendant.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ 3ce maj.</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Quarte juste (5 DT) &amp; Triton (6 DT)</strong>
              <span>• <strong>Quarte juste :</strong> <em>La Marseillaise (« Allons en-fants »)</em> ou la <em>Marche nuptiale</em> (Wagner).<br>• <strong>Triton (4te aug. / 5te dim.) :</strong> <em>Les Simpson</em> ou <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Triton</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Quinte juste (7 DT), Sixte majeure (9 DT) &amp; Octave (12 DT)</strong>
              <span>• <strong>Quinte juste :</strong> <em>Star Wars</em> ou <em>Ah ! vous dirai-je, maman (Do → Sol)</em>.<br>• <strong>Sixte majeure :</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Octave :</strong> <em>Somewhere Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ Quinte</button>
          </div>
        </div>

        <h3>5. Modes, triades &amp; onomatopées rythmiques</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>Les 7 modes et leur note caractéristique</h5>
            <p>
              Sur les touches blanches de <strong>Do à Si</strong> :<br>
              <strong>Ionien (Do) – Dorien (Ré) – Phrygien (Mi) – Lydien (Fa) – Mixolydien (Sol) – Éolien (La) – Locrien (Si)</strong>.<br>
              <strong>Repères auditifs immédiats :</strong><br>
              • Majeur + <strong>♯4</strong> lumineuse = <strong>Lydien</strong><br>
              • Majeur + <strong>♭7</strong> blues/rock = <strong>Mixolydien</strong><br>
              • Mineur + <strong>♮6</strong> claire = <strong>Dorien</strong><br>
              • Mineur + <strong>♭2</strong> espagnole = <strong>Phrygien</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Mots rythmiques &amp; formules des accords</h5>
            <p>
              <strong>Parler le rythme avant de le compter :</strong><br>
              • Noire (♩) : <em>« Pas »</em> / <em>« Noir »</em><br>
              • Deux croches (♪♪) : <em>« Ca-fé »</em> / <em>« Cour-ir »</em><br>
              • Triolet (3 par temps) : <em>« A-na-nas »</em> / <em>« Tri-o-let »</em><br>
              • Quatre doubles (4 par temps) : <em>« Cho-co-la-té »</em><br>
              <strong>Recette des triades (demi-tons) :</strong><br>
              • <strong>Majeur = 4 + 3</strong> • <strong>Mineur = 3 + 4</strong><br>
              • <strong>Diminué = 3 + 3</strong> • <strong>Augmenté = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `},{"id":"art-nashville-number-system","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3.5\" width=\"18\" height=\"17\" rx=\"2.5\"/><line x1=\"3\" y1=\"12\" x2=\"21\" y2=\"12\" opacity=\"0.55\"/><line x1=\"12\" y1=\"3.5\" x2=\"12\" y2=\"20.5\" opacity=\"0.55\"/><text x=\"7.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">1</text><text x=\"16.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"7.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">5</text><text x=\"16.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"5.8\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">6-</text></svg>","badgeClass":"badge-peach","title":"Le système numérique de Nashville","subtitle":"Comment de simples chiffres permettent à tout un groupe de transposer en un instant","tag":"Studio & Pratique","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Pratique studio &amp; harmonie</span>
        <h2>Le système numérique de Nashville (Nashville Number System)</h2>
        <p class="article-lead">
          Imagine une séance d’enregistrement : cinq musiciens découvrent une chanson pour la première fois, notent en trois minutes une grille de chiffres comme <strong>1 – 5 – 6- – 4</strong> – et quand le chanteur demande <em>« On la baisse d’un ton ? »</em>, personne ne change un seul chiffre. C’est la force du <strong>Nashville Number System</strong>.
        </p>

        <h3>1. Comment ce système est-il né ?</h3>
        <p>
          Le système est apparu à <strong>Nashville à la fin des années 1950</strong>, sur la célèbre <em>Music Row</em> :
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Neal Matthews Jr. &amp; The Jordanaires (fin des années 1950) :</strong> Choristes d’Elvis Presley et de nombreux artistes country, ils devaient adapter leurs harmonies vocales à chaque chanteur et aux changements de tonalité de dernière minute. Neal Matthews eut l’idée de noter les degrés par des chiffres plutôt que par des noms d’accords fixes.
          </li>
          <li>
            <strong>Charlie McCoy &amp; les studios (années 1960) :</strong> Le multi-instrumentiste <strong>Charlie McCoy</strong> reprit cette méthode et l’étendit à toute la section rythmique (guitare, basse, piano, batterie). Lors des séances très rythmées du légendaire <em>Nashville A-Team</em> (souvent 3 ou 4 titres enregistrés en trois heures), il n’y avait pas de temps pour réécrire des partitions complètes.
          </li>
          <li>
            <strong>D’un code de studio à un standard mondial :</strong> Comme une seule grille fonctionne immédiatement dans les 12 tonalités, le NNS s’est imposé en pop, rock, gospel et sur scène partout dans le monde.
          </li>
        </ul>

        <h3>2. Comment ça marche ?</h3>
        <p>
          Au lieu de noms d’accords absolus, on numérote les <strong>7 degrés de la gamme majeure</strong> de <strong>1 à 7</strong>. La tonalité n’est indiquée qu’en haut de la feuille (ex. <strong>Key : G</strong>) :
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 — Les trois accords majeurs (Tonique, Sous-dominante, Dominante)</strong>
              <span>Chiffres simples : en Do majeur, cela donne <strong>C (1)</strong>, <strong>F (4)</strong> et <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- — Les trois accords mineurs</strong>
              <span>Un tiret (<strong>-</strong>) ou <strong>m</strong> indique le mineur : en Do majeur, <strong>Dm (2-)</strong>, <strong>Em (3-)</strong> et <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° — Le degré diminué (ou 5/7)</strong>
              <span>Le 7e degré est naturellement diminué (en Do : <strong>B°</strong>), mais en pop et country on utilise souvent le renversement <strong>5/7</strong> (G/B).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Différence avec les chiffres romains (I – V – vi – IV)</h4>
          <p>
            Sur le plan harmonique, <strong>I – V – vi – IV</strong> et <strong>1 – 5 – 6- – 4</strong> sont identiques. Les chiffres arabes sont simplement plus rapides à écrire à la main et lisibles sans confusion à distance (personne ne confond <code>4</code> et <code>6-</code>, alors que <code>iv</code> et <code>vi</code> se ressemblent dans la pénombre).
          </p>
        </div>

        <h3>3. Les symboles essentiels d’une grille studio</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">Tiret (ou m) = accord mineur</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">Barre oblique = accord sur une autre basse</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">Souligné = 2 accords dans une mesure (Split Bar)</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">Losange = plaquer une fois &amp; laisser résonner</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">Cercle = accord diminué</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">Push = attaque anticipée (syncope)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li><strong>1 chiffre = 1 mesure complète :</strong> Chaque chiffre vaut généralement 4 temps.</li>
          <li><strong>Chansons mineures :</strong> En studio, on les note souvent en relatif majeur (en commençant sur <strong>6-</strong>) afin de garder les mêmes repères visuels.</li>
        </ul>

        <h3>4. Couleurs studio &amp; accords slash typiques</h3>
        <p>
          En plus des 7 degrés diatoniques, ces six tournures reviennent sans cesse en studio (exemples en <strong>Do majeur</strong>) :
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row"><div><strong>1/3 (C/E) — Basse à la tierce</strong><span>Enchaîne en douceur <strong>1 → 1/3 → 4</strong> (C → C/E → F).</span></div></div>
          <div class="song-cheat-row"><div><strong>4/5 (F/G) — Suspension gospel / pop</strong><span>Tension douce et chaleureuse avant la résolution sur <strong>1</strong>.</span></div></div>
          <div class="song-cheat-row"><div><strong>5/7 (G/B) — Basse sensible</strong><span>Remplace souvent 7° dans la descente <strong>1 → 5/7 → 6-</strong>.</span></div></div>
          <div class="song-cheat-row"><div><strong>♭7 (B♭) — Couleur rock &amp; country</strong><span>Emprunt mixolydien typique (<strong>1 – ♭7 – 4 – 1</strong>).</span></div></div>
          <div class="song-cheat-row"><div><strong>4- (Fm) — Sous-dominante mineure</strong><span>Le passage <strong>4 → 4- → 1</strong> apporte une touche nostalgique immédiate.</span></div></div>
          <div class="song-cheat-row"><div><strong>2 (D majeur) — Dominante secondaire → 5</strong><span>Sans tiret, le 2 majeur pousse directement vers le <strong>5</strong> (D → G → C).</span></div></div>
        </div>

        <div class="article-highlight-box">
          <h4>Essayer directement dans l’outil interactif</h4>
          <p>
            Ouvre l’<strong>outil Nashville Number System</strong> pour explorer le diagramme des 12 tonalités et écouter chaque degré, ou le <strong>Traducteur de capodastre</strong> autonome pour convertir tonalité réelle, case et positions :
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Ouvrir l’outil Nashville</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Ouvrir le traducteur de capodastre</button>
        </div>
      </div>
    `},{"id":"art-review-mistakes","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 12a8.5 8.5 0 0 1 14.6-5.9L20.5 8.5\"/><path d=\"M20.5 3.5v5h-5\"/><path d=\"M20.5 12a8.5 8.5 0 0 1-14.6 5.9L3.5 15.5\"/><path d=\"M3.5 20.5v-5h5\"/><path d=\"M10 12.2l1.6 1.6 3-3.3\"/></svg>","badgeClass":"badge-sage","title":"Pourquoi mes erreurs reviennent-elles ?","subtitle":"Comment Lauscher fait revenir ce que tu confonds – et pourquoi la répétition espacée est si efficace","tag":"Apprentissage & Méthode","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Apprendre avec méthode</span>
        <h2>Tes erreurs sont ton programme d’entraînement personnel</h2>
        <p class="article-lead">
          Tu l’as peut-être déjà remarqué : tu viens de prendre une sixte mineure pour une sixte majeure, et quelques questions plus tard, cette même sixte mineure revient. Ce n’est pas un hasard. Lauscher retient ce que tu confonds et le fait revenir jusqu’à ce que ce soit acquis – sans points, sans compteur, discrètement en arrière-plan.
        </p>

        <h3>Ce qui se passe en coulisses</h3>
        <ul class="article-steps-list">
          <li><strong>D’abord une courte pause :</strong> Un élément confondu ne revient jamais tout de suite, mais au plus tôt 2 à 3 questions plus tard. Tu dois donc vraiment le reconnaître, au lieu de simplement te souvenir de ta dernière réponse.</li>
          <li><strong>Puis avec des écarts croissants :</strong> Après la première bonne réponse, il attend 5 à 8 questions, puis 8 à 11. Chaque écart est un peu plus long – c’est exactement ainsi que le savoir passe dans la mémoire à long terme.</li>
          <li><strong>Jusqu’à ce que ce soit vraiment acquis :</strong> Il n’est considéré comme appris qu’après 2 bonnes réponses du premier coup. Si tu l’as confondu plusieurs fois, il en faut 3.</li>
          <li><strong>L’autre côté aussi :</strong> La réponse que tu as choisie par erreur revient elle aussi une fois. Une confusion a toujours deux côtés – tu travailles les deux.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>Voici à quoi cela peut ressembler dans une séance :</strong></div>
          <div>Question 4 : tu entends la sixte mineure comme une sixte majeure. ✗</div>
          <div>Question 7 : la sixte mineure revient – juste cette fois. ✓</div>
          <div>Question 8 : pour comparer, la sixte majeure retentit une fois.</div>
          <div>Question 14 : encore la sixte mineure – de nouveau juste. ✓ Acquis !</div>
        </div>

        <h3>Sur plusieurs jours : tes poids de points faibles</h3>
        <p>
          La mémoire de la séance en cours ne dure que tant que l’application est ouverte. Pour que les éléments difficiles ne disparaissent pas après un redémarrage, Lauscher garde aussi de petits <strong>poids de points faibles</strong> : chaque erreur augmente le poids d’un élément, chaque bonne réponse du premier coup le diminue. Lors du tirage aléatoire normal, les éléments difficiles sont alors choisis jusqu’à quatre fois plus souvent.
        </p>
        <p>
          Et comme les progrès sont réels, les poids s’estompent d’eux-mêmes : au bout de quatre jours, une ancienne erreur ne compte plus qu’à moitié. Ce que tu maîtrises entre-temps rejoint donc automatiquement le mélange normal.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Où cela agit</h5>
            <p>Dans tous les exercices à réponses fixes : intervalles, accords, degrés de cadence, modes, solfège, lecture de notes, mesures et bandes de fréquences.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Où, volontairement, non</h5>
            <p>Les examens restent équitablement aléatoires, et le mode Écoute seule n’est pas évalué. Les poids restent uniquement en local sur ton appareil et suivent ta sauvegarde de profil.</p>
          </div>
        </div>

        <h3>Pourquoi cela fonctionne si bien</h3>
        <ul class="article-steps-list">
          <li><strong>Répétition espacée :</strong> Hermann Ebbinghaus décrivait déjà la courbe de l’oubli au XIXᵉ siècle. Depuis, la recherche sur la mémoire le confirme encore et encore : ce que l’on répète avec des pauses croissantes reste bien plus longtemps que ce que l’on bachote d’une traite.</li>
          <li><strong>Se rappeler plutôt que réécouter :</strong> Chaque répétition est un petit test. Se souvenir activement renforce la trace en mémoire davantage qu’une simple nouvelle écoute.</li>
          <li><strong>Continuer ensuite à écouter à côté :</strong> Les deux ensemble sont sans doute le plus efficace. Après l’entraînement, active « Écoute seule » et laisse tourner les mêmes sons encore quelques minutes pendant que tu fais autre chose.</li>
          <li><strong>Le contraste affine l’oreille :</strong> Entendre des sons proches l’un après l’autre apprend à ton oreille exactement la différence qui compte.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Test d’écoute : une confusion typique</h4>
          <p>Les sixtes mineure et majeure ne sont séparées que d’un demi-ton. Écoute-les l’une après l’autre et concentre-toi sur la couleur : douce et mélancolique – ou ouverte et lumineuse ?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Sixte mineure</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Sixte majeure</button>
          </div>
        </div>

        <h3>Comment en tirer le meilleur parti</h3>
        <ul class="article-steps-list">
          <li><strong>Ne zappe pas tes erreurs :</strong> Après une mauvaise réponse, utilise les boutons de comparaison A/B et écoute consciemment les deux sons.</li>
          <li><strong>Court et souvent :</strong> Plusieurs courtes séances réparties sur la semaine correspondent parfaitement aux écarts croissants.</li>
          <li><strong>Écouter plutôt que deviner :</strong> Une erreur honnête aide davantage qu’un coup de chance – elle montre exactement où ton oreille a encore besoin de matière.</li>
        </ul>
      </div>
    `},{"id":"art-modes-colors","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 20h4v-3.5h4V13h4V9.5h4V6\"/><circle cx=\"19\" cy=\"4.5\" r=\"1.6\"/><path d=\"M3 20h18\"/></svg>","badgeClass":"badge-lilac","title":"Pourquoi le dorien sonne-t-il comme Santana ?","subtitle":"Une seule note fait la différence : reconnaître les modes à leur note caractéristique","tag":"Modes & Couleur","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Entendre les modes</span>
        <h2>Sept couleurs à partir des mêmes sept notes</h2>
        <p class="article-lead">
          Joue uniquement les touches blanches d’un piano – une fois de do à do, une fois de ré à ré. Ce sont exactement les mêmes notes, et pourtant l’une sonne comme une comptine et l’autre comme <em>« Oye Como Va »</em> de Santana. La raison : quand la tonique se déplace, la « maison » se déplace avec elle, et les demi-tons tombent à d’autres endroits. C’est ce qui donne à chaque mode sa couleur.
        </p>

        <h3>L’astuce : toujours comparer avec le majeur ou le mineur</h3>
        <p>
          Personne n’apprend sept gammes par cœur à l’oreille. Les oreilles entraînées se posent plutôt deux questions : <strong>l’accord de base sonne-t-il majeur ou mineur ?</strong> Puis : <strong>quelle note unique s’écarte du majeur ou du mineur habituel ?</strong> Cette note s’appelle la <strong>note caractéristique</strong> – elle porte toute la personnalité du mode.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Lydien = majeur avec ♯4</h5>
            <p>La quarte augmentée décolle le majeur du sol : flottant, émerveillé, cinématographique. Typique des musiques de film de John Williams, du générique des <em>Simpson</em> et de Joe Satriani.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ Tournure caractéristique</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ Balancement I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Mixolydien = majeur avec ♭7</h5>
            <p>La septième abaissée rend le majeur terreux, détendu et rock – sans la sensible qui pousse. À écouter dans <em>« Sweet Home Alabama »</em>, <em>« Norwegian Wood »</em> et d’innombrables riffs rock et folk.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ Tournure caractéristique</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ Balancement I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Dorien = mineur avec ♮6</h5>
            <p>La sixte majeure éclaircit le mineur : cool, groovy, un peu plein d’espoir. <em>« Oye Como Va »</em>, <em>« So What »</em> de Miles Davis et <em>« Scarborough Fair »</em> en vivent.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ Tournure caractéristique</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ Balancement i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Phrygien = mineur avec ♭2</h5>
            <p>La seconde abaissée juste au-dessus de la tonique sonne sombre, espagnole et menaçante – le flamenco et les riffs metal l’adorent.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ Tournure caractéristique</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ Balancement i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>Des voisins à une seule note près</h3>
        <p>La plupart des confusions se produisent entre deux modes qui ne diffèrent que d’une note. Écoute les paires l’une après l’autre, toujours à partir de do :</p>
        <p><strong>Ionien ↔ lydien :</strong> seulement la quarte (fa ou fa♯)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ Do ionien</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ Do lydien</button>
        </div>
        <p><strong>Ionien ↔ mixolydien :</strong> seulement la septième (si ou si♭)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ Do ionien</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ Do mixolydien</button>
        </div>
        <p><strong>Éolien ↔ dorien :</strong> seulement la sixte (la♭ ou la)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ Do éolien</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ Do dorien</button>
        </div>
        <p><strong>Éolien ↔ phrygien :</strong> seulement la seconde (ré ou ré♭)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ Do éolien</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ Do phrygien</button>
        </div>

        <h3>Du plus clair au plus sombre</h3>
        <p>
          Si l’on classe les sept modes selon le nombre de notes abaissées par rapport au lydien, on obtient une échelle allant du son le plus clair au plus sombre : <strong>lydien → ionien → mixolydien → dorien → éolien → phrygien → locrien</strong>. Chaque pas vers la droite abaisse exactement une note. Le locrien se trouve tout en bas : avec sa quinte diminuée, il n’a pas d’accord de base stable et n’apparaît presque que dans le metal et le jazz.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">Vers la référence des modes →</button>
        </div>

        <div class="article-highlight-box">
          <h4>Conseils pour l’entraînement aux modes</h4>
          <ul class="article-steps-list">
            <li><strong>Décide d’abord majeur ou mineur :</strong> La tierce au-dessus de la tonique divise aussitôt le choix par deux.</li>
            <li><strong>Active la nappe de tonique :</strong> Sur une tonique tenue, tu entends beaucoup plus nettement chaque frottement de la note caractéristique.</li>
            <li><strong>Fredonne la tonique :</strong> Remarque quelle note te semble « étrangère, mais belle ». C’est presque toujours la note caractéristique.</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-frequency-words","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 21v-6\"/><path d=\"M5 11V3\"/><path d=\"M12 21v-9\"/><path d=\"M12 8V3\"/><path d=\"M19 21v-4\"/><path d=\"M19 13V3\"/><path d=\"M2.5 15h5\"/><path d=\"M9.5 8h5\"/><path d=\"M16.5 17h5\"/></svg>","badgeClass":"badge-peach","title":"Médium, mordant & air","subtitle":"Comment les ingénieurs du son parlent des fréquences – et ce que signifient les bandes des exercices de production","tag":"Production & Mixage","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Entendre les fréquences</span>
        <h2>Une carte de 20 Hz à 20 kHz</h2>
        <p class="article-lead">
          En studio, presque personne ne dit : « Ajoute 3 dB à 2,5 kHz, s’il te plaît. » On entend plutôt : « La guitare manque de mordant », « Le mix est boueux » ou « Donne un peu d’air à la voix ». Derrière ces images se cachent des plages de fréquences assez précises. Une fois que tu les connais, les conseils de mixage deviennent immédiatement clairs – et tu situes plus vite les bandes dans les exercices de production.
        </p>

        <p>
          Notre oreille entend à peu près de 20 Hz à 20 kHz, et la limite supérieure baisse avec l’âge. Comme nous percevons les hauteurs par rapports plutôt que de façon linéaire, chaque doublement de fréquence est une octave : 63 → 125 → 250 → 500 Hz sont des pas égaux pour ton oreille, même si les nombres sautent de plus en plus loin.
        </p>

        <div class="article-highlight-box">
          <h4>Test d’écoute : une traversée du spectre</h4>
          <p>Un son sinusoïdal monte par grands paliers de 63 Hz à 12 kHz. Pour l’extrême grave et l’extrême aigu, il te faut un bon casque – les haut-parleurs de téléphone reproduisent à peine les extrêmes. Commence à faible volume !</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Balayage sinus 63 Hz → 12 kHz</button>
        </div>

        <h3>Les bandes et leurs surnoms</h3>
        <p>Chaque bouton joue un bruit rose, d’abord neutre puis avec une forte accentuation dans cette bande – exactement comme dans l’exercice d’égalisation. Observe ce qui change et trouve ton propre mot pour le décrire.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Graves : fondation &amp; impact</h5>
            <p>C’est ici que vivent la grosse caisse, la basse et les fondamentales des instruments graves. L’infra-basse se ressent plus dans le corps qu’elle ne s’entend. Trop : ça gronde et ça bourdonne. Pas assez : maigre et sans force.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Bas-médiums : chaleur ou boue</h5>
            <p>Presque tous les instruments ont de l’énergie ici, si bien que cette zone s’accumule vite. Un peu sonne chaud et plein, trop sonne boueux ou « carton ». C’est là qu’on coupe le plus souvent au mixage.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Médiums : corps &amp; cœur</h5>
            <p>Le centre de la guitare, du piano et de la voix. Trop sonne nasal, métallique ou « téléphone », pas assez sonne creux. C’est ici que se joue la reconnaissance d’un instrument.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Présence : mordant &amp; intelligibilité</h5>
            <p>C’est là que notre oreille est la plus sensible. Une légère accentuation pousse la voix et la guitare vers l’avant et rend les consonnes nettes. Trop devient vite dur, agressif et fatigant.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Aigus : brillance &amp; air</h5>
            <p>Vers 6–8 kHz se trouvent les sifflantes et les cymbales (trop : perçant et sifflant), au-dessus la brillance et « l’air » qui donne à un mix un son ouvert et haut de gamme.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Pourquoi des mots plutôt que des chiffres ?</h3>
        <p>
          Les chiffres sont précis, les mots décrivent ce que tu entends. Et chaque valeur de fréquence est en réalité une zone : un égaliseur large (comme au niveau 1 de l’exercice d’égalisation) agit sur presque une octave, un égaliseur chirurgical (niveau 3) seulement sur une bande étroite. Un mot comme « mordant » désigne donc un quartier, pas un point exact.
        </p>
        <div class="k-song-ref">
          <strong>Astuce de pro « boost &amp; sweep » :</strong> Les ingénieurs du son accentuent fortement une bande étroite et la déplacent lentement dans le spectre jusqu’à ce que le problème ressorte. C’est précisément là qu’ils coupent. L’exercice d’égalisation entraîne cette écoute.
        </div>

        <h3>Protège tes oreilles</h3>
        <p>
          L’entraînement aux fréquences fonctionne mieux à faible volume. Fort, les graves et les aigus ressortent davantage, et l’oreille se fatigue vite. Règle le volume pour pouvoir encore tenir une conversation normale à côté, et fais une pause au bout de 20 à 30 minutes.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Vers la référence Production →</button>
        </div>
      </div>
    `},{"id":"art-temperament","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.5 2.5v8a3.5 3.5 0 0 0 7 0v-8\"/><path d=\"M12 14v7.5\"/><path d=\"M9.5 21.5h5\"/><path d=\"M18.5 5.5c1 1.2 1 3 0 4.2\"/><path d=\"M20.8 3.8c2 2.2 2 5.4 0 7.6\"/></svg>","badgeClass":"badge-sage","title":"Pourquoi le piano est-il volontairement faux ?","subtitle":"Accord juste et tempérament égal, le comma pythagoricien et ce que signifie « Sweetened » dans l’accordeur","tag":"Accord & Acoustique","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Accord &amp; Acoustique</span>
        <h2>Un compromis que tu entends tous les jours</h2>
        <p class="article-lead">
          À strictement parler, un piano fraîchement accordé est légèrement faux dans presque tous les intervalles – et c’est tout à fait voulu. C’est la seule façon de jouer dans les 24 tonalités majeures et mineures sur le même clavier. Derrière cela se cache un problème de calcul qui occupe les musiciens depuis plus de 2 000 ans.
        </p>

        <h3>Les intervalles purs : des rapports simples</h3>
        <p>
          Quand deux notes sonnent particulièrement calmes ensemble, leurs fréquences forment un rapport simple : octave <strong>2 : 1</strong>, quinte <strong>3 : 2</strong>, tierce majeure <strong>5 : 4</strong>. Leurs harmoniques coïncident alors exactement, et rien ne bat.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">Vers l’article « Consonance &amp; dissonance » →</button>
        </div>

        <h3>Le problème : douze quintes ne tombent pas juste</h3>
        <p>
          Empile douze quintes pures (do – sol – ré – la – mi – …) et tu reviens à do, sept octaves plus haut. En théorie. En réalité, la tour de quintes est un tout petit peu trop haute : (3/2)¹² vaut environ 129,75, mais sept octaves font exactement 2⁷ = 128. Cet écart d’environ 23,5 cents – presque un quart de demi-ton – s’appelle le <strong>comma pythagoricien</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Test d’écoute : le comma</h4>
          <p>D’abord le do normal, puis les deux en même temps : le do obtenu au bout de douze quintes pures (ramené dans l’octave de départ) avec l’original. Ce flottement, c’est l’écart qui doit disparaître quelque part dans le système.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Do original</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ Do des quintes + do original</button>
          </div>
        </div>

        <h3>La solution : tous les demi-tons de même taille</h3>
        <p>Le <strong>tempérament égal</strong> répartit équitablement le comma sur les douze quintes. Chaque demi-ton a exactement la même taille (100 cents). Les conséquences :</p>
        <ul class="article-steps-list">
          <li><strong>Quintes :</strong> à peine 2 cents trop petites – pratiquement pures. Tout au plus entends-tu un battement lent.</li>
          <li><strong>Tierces majeures :</strong> environ 14 cents trop grandes. En écoutant attentivement, on remarque un frémissement rapide dans le son.</li>
          <li><strong>En échange :</strong> chaque tonalité sonne aussi bien, et moduler ou transposer devient possible sans limite.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Test d’écoute : juste contre tempéré</h4>
          <p>Écoute le battement rapide de la tierce tempérée – dans la tierce pure, le son reste immobile. Pour les quintes, la différence est bien plus petite.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Tierce majeure pure (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Tierce majeure tempérée</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Quinte pure (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Quinte tempérée</button>
          </div>
        </div>

        <h3>Un coup d’œil sur l’histoire</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Pythagoricien (Moyen Âge)</h5>
            <p>Des quintes pures, mais des tierces très tendues – adapté à une musique fondée surtout sur les quintes et les octaves.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Mésotonique (Renaissance &amp; début du baroque)</h5>
            <p>Des tierces majeures pures, mais une « quinte du loup » inutilisable. Les tonalités éloignées sonnaient faux et étaient évitées.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Bien tempéré &amp; égal</h5>
            <p><em>Le Clavier bien tempéré</em> de Bach (1722) a montré qu’on pouvait jouer dans les 24 tonalités – avec encore de légères différences de couleur. Le tempérament entièrement égal s’est imposé au XIXᵉ siècle et constitue la norme aujourd’hui.</p>
          </div>
        </div>

        <h3>Le rapport avec l’accordeur</h3>
        <ul class="article-steps-list">
          <li><strong>Tempéré :</strong> le réglage par défaut. Chaque corde est accordée sur sa hauteur en tempérament égal.</li>
          <li><strong>Sweetened (guitare, sous « Intonation ») :</strong> Les frettes sont placées pour le tempérament égal, mais en appuyant, la tension des cordes et la pression du doigt font monter légèrement de nombreuses notes. L’accord Sweetened abaisse donc la plupart des cordes de 0,5 à un peu plus de 2 cents, la corde de si servant de référence. Les accords ouverts en première position sonnent ainsi plus ronds.</li>
          <li><strong>Railsback (piano, sous « Écartement ») :</strong> Les cordes de piano sont rigides, leurs harmoniques sont donc un peu trop hautes. Les accordeurs écartent donc les octaves : les graves plus bas, les aigus plus haut – jusqu’à 30 cents aux extrémités. La courbe porte le nom du physicien O. L. Railsback.</li>
          <li><strong>Diapason :</strong> 440 Hz pour le la est la norme internationale. Beaucoup d’orchestres accordent un peu plus haut, à 442 ou 443 Hz, les ensembles baroques souvent plus bas, à 415 Hz. Dans l’accordeur, tu règles la valeur avec le réglage du la.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Ouvrir l’accordeur →</button>
        </div>
      </div>
    `},{"id":"art-jazz-voicings","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 19h18M3 12h18M3 5h18\"/><circle cx=\"7\" cy=\"19\" r=\"2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"currentColor\"/><circle cx=\"17\" cy=\"5\" r=\"2\" fill=\"currentColor\"/></svg>","badgeClass":"badge-peach","title":"Entendre les voicings de jazz","subtitle":"Comment la tierce et la septième façonnent le son et quand la quinte fait la différence","tag":"Harmonie jazz","render":() => `
      <div class="article-body">
        <h2>Un accord, deux voicings</h2>
        <p class="article-lead">Un voicing est la manière dont les notes d’un accord sont réparties entre les voix. Écoute C7 deux fois. La fondamentale Do reste à la basse. Quelle note monte ?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 serré</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 large</button>
          <p>La tierce, Mi, saute d’une octave vers le haut. La septième mineure se trouve maintenant sous la tierce. Cette note (Si♭) s’appelle B♭ en notation internationale et B en notation allemande.</p>
        </div>
        <h3>Ce que tu peux omettre</h3>
        <p>Les deux exemples se passent de la quinte, Sol. Au-dessus de Do, la tierce majeure et la septième mineure suffisent déjà à reconnaître C7. Monte la septième d’un demi-ton pour obtenir Cmaj7. Ajoute Ré, la neuvième majeure, pour former Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 sans quinte</button>
        <h3>Quand un demi-ton décide tout</h3>
        <p>Les deux accords suivants partagent la même fondamentale, la même tierce mineure et la même septième mineure. Repère la quinte, Sol, parmi les autres notes. Dans le deuxième exemple, elle descend d’un demi-ton.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>C’est cette quinte diminuée qui rend l’accord demi-diminué reconnaissable.</p>
        </div>
        <p>Pour t’exercer davantage avec maj9, 7♭9 et 7♯9, essaie le niveau 4 d’« Accords (Simultanés) ».</p>
      </div>`},{"id":"art-jazz-progressions","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 8h4m3 4h4m3 4h4M3 14h4m3 4h4m3 4h4M3 2h4m3 4h4m3 4h4\"/></svg>","badgeClass":"badge-sage","title":"Entendre les progressions jazz","subtitle":"Du ii–V–I aux turnarounds et à la substitution tritonique","tag":"Harmonie jazz","render":() => `
      <div class="article-body">
        <h2>Deux chemins vers do majeur</h2>
        <p class="article-lead">Suis la basse. Commence-t-elle par D ou par F ? Les deux progressions passent par G7 pour revenir à la tonique Cmaj7. Ces exemples démarrent tout de suite. Dans l'exercice, tu entends d'abord la tonique pour te repérer.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 est construit sur le deuxième degré. On appelle ii7–V7–Imaj7 un ii–V–I en abrégé. Le F de Dm7 reste dans G7, puis descend d'un demi-ton vers E. Dans le deuxième exemple, la basse commence sur le quatrième degré.</p>
        </div>
        <h3>En mineur</h3>
        <p>Au-dessus de D, tu entends maintenant F, A♭ et C. La quinte diminuée A♭ transforme Dm7 en accord demi-diminué (iiø7). Compare-le avec Fm7 (iv7). Ici, G7 se résout sur une simple triade de do mineur.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>Un turnaround ramène au début</h3>
        <p>Écoute la progression deux fois de suite. La fin ouverte sur G7 attire de nouveau vers Cmaj7. Dans le deuxième exemple, la tierce de Am7 monte de C à C♯. Cela transforme vi7 en dominante secondaire A7 (VI7), qui mène vers Dm7.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Substitution tritonique</h3>
        <p>Remplace G7 par D♭7 (♭II7). Leurs fondamentales G et D♭ sont séparées par un triton. Les deux notes guides de G7, B et F, continuent de sonner. Dans D♭7, B s'écrit C♭. La tierce et la septième échangent leurs rôles. La basse descend de deux demi-tons, de D à C en passant par D♭.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – D♭7 – Cmaj7</button>
      </div>`},{"id":"art-jazz-phrasing","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V6l10-2v12\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"16\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"Phrasé jazz et swing","subtitle":"Notes d’accord, approches chromatiques, syncopes et croches binaires vs swing","tag":"Jazz & mélodie","render":() => `
      <div class="article-body">
        <h2>Notes d’accord et notes cibles</h2>
        <p class="article-lead">Une ligne jazz erre rarement au hasard dans la gamme. Elle vise des points d’ancrage audibles de l’harmonie — surtout la tierce et la septième. Lorsqu’un motif sur Cmaj7 se pose sur la septième majeure B, on entend aussitôt la couleur typique du jazz.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Motif sur Cmaj7 (note cible B)</button>
          <p>Repère d’abord la note de départ, puis écoute sur quelle note d’accord la phrase se stabilise.</p>
        </div>
        <h3>Approches chromatiques et syncopes</h3>
        <p>Pour amener une note cible avec plus d’élan, on place souvent juste avant elle un demi-ton extérieur à la gamme — par exemple F♯ vers G ou E♭ vers E. En parallèle, les phrases jazz accentuent volontiers les contretemps (« et ») en les liant sur le temps suivant. Ces syncopes donnent de l’élan à la mélodie.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Syncope et approche chromatique</button>
        <h3>Phrasé sur ii–V–I</h3>
        <p>Sur Dm7 – G7 – Cmaj7, les notes guides s’enchaînent par demi-ton : le F (septième de G7) descend directement vers le E (tierce de Cmaj7). Suivre les accords pendant la dictée rend ces notes cibles beaucoup plus faciles à repérer.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Phrase binaire sur ii–V–I</button>
        <h3>Croches binaires vs swing — même notation, autre jeu</h3>
        <p>Dans les partitions jazz, les croches swing s’écrivent presque toujours comme de simples croches binaires. L’effet long–court naît à l’exécution à l’intérieur de chaque temps, tandis que les silences, liaisons, barres de mesure et accords d’accompagnement restent métronomiquement stables.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Même phrase : binaire</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Même phrase : swing</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Mélodie swing seule</button>
          <p><strong>Repère pratique :</strong> le rapport 2:1 utilisé ici (comme un triolet noire + croche) est une variante d’entraînement simplifiée. En situation réelle, le swing n’est jamais une grille figée : selon le tempo, le style et l’expression, il peut être plus léger, plus profond ou plus droit. En dictée, tu écris dans tous les cas les mêmes croches.</p>
        </div>
      </div>`},{"id":"art-enharmonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.5 5v14M9.5 4v14M3 10l9-2M3 15.5l9-2\"/><path d=\"M16 3.5V19c3-1.6 5-3.6 5-5.7 0-2.6-3.2-2.9-5-.6\"/></svg>","badgeClass":"badge-lilac","title":"Enharmonie : Fa♯ est-il identique à Sol♭ ?","subtitle":"Une touche, deux noms : pourquoi l’écriture révèle où une note veut aller","tag":"Harmonie & Notation","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmonie &amp; Notation</span>
        <h2>Une touche, deux noms</h2>
        <p class="article-lead">
          Entre Fa et Sol, le piano n’a qu’une seule touche noire. Elle s’appelle tantôt Fa♯, tantôt Sol♭. Des notes qui sonnent pareil mais s’écrivent différemment sont dites <strong>enharmoniques</strong>. Remplacer un nom par l’autre s’appelle un <strong>changement enharmonique</strong>.
        </p>

        <h3>Ces notes partagent une touche</h3>
        <ul class="article-steps-list">
          <li><strong>Touches noires :</strong> Do♯ = Ré♭, Ré♯ = Mi♭, Fa♯ = Sol♭, Sol♯ = La♭, La♯ = Si♭. En allemand, Si♭ s’appelle simplement B.</li>
          <li><strong>Touches blanches :</strong> Mi♯ = Fa, Fa♭ = Mi, Si♯ = Do, Do♭ = Si. Une touche blanche peut donc aussi porter une altération.</li>
          <li><strong>Doubles altérations :</strong> Fa double dièse = Sol, Si double bémol = La.</li>
        </ul>

        <h3>Pourquoi un seul nom ne suffit pas</h3>
        <p>
          Les gammes majeures et mineures utilisent chaque nom de note exactement une fois. C’est pourquoi Ré majeur s’écrit Ré – Mi – <strong>Fa♯</strong> – Sol – La – Si – Do♯. Avec Sol♭, la gamme aurait deux Sol différents et aucun Fa. En Ré♭ majeur, c’est l’inverse : Ré♭ – Mi♭ – Fa – <strong>Sol♭</strong> – La♭ – Si♭ – Do. Ici, c’est Fa♯ qui romprait l’ordre.
        </p>
        <p>
          Il en va de même pour les accords. Les accords de trois sons se construisent en tierces, donc en prenant un nom de note sur deux. Do mineur s’écrit Do – Mi♭ – Sol. Do – Ré♯ – Sol sonne pareil au piano, mais ne ressemble plus à un accord de trois sons.
        </p>

        <h3>L’écriture montre la direction</h3>
        <p>
          Un dièse pointe souvent vers le haut, un bémol souvent vers le bas : Sol♯ tend vers La, La♭ vers Sol. Écoute d’abord la touche seule, puis dans deux contextes.
        </p>
        <div class="article-highlight-box">
          <h4>Test d’écoute : Sol♯ ou La♭ ?</h4>
          <p>L’accord du milieu contient les deux fois la même touche. En La mineur, c’est la tierce de Mi7, et elle monte vers La comme note sensible. En Do majeur, c’est la tierce de Fa mineur, et elle descend vers Sol.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ La note seule</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ En Sol♯ : Lam – Mi7 – Lam</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ En La♭ : Do – Fam – Do</button>
          </div>
        </div>
        <p>
          Les intervalles changent de nom de la même façon. Fa – La♭ est une <strong>tierce mineure</strong>, Fa – Sol♯ une <strong>seconde augmentée</strong>. Les deux comptent trois demi-tons. L’oreille tranche selon le contexte, et la partition garde la trace de ce choix.
        </p>

        <h3>Un triton, deux destinations</h3>
        <p>
          Avec le triton, cela devient particulièrement passionnant. Les touches Si et Fa font partie de Sol7 et, écrites Do♭ et Fa, aussi de Ré♭7. Les deux accords partagent donc leur noyau le plus tendu, et se résolvent pourtant dans des tonalités très différentes.
        </p>
        <div class="article-highlight-box">
          <h4>Test d’écoute : même tension, deux résolutions</h4>
          <p>Si – Fa est une quinte diminuée et se resserre vers Do – Mi. Do♭ – Fa est une quarte augmentée et s’ouvre vers Si♭ – Sol♭.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ Le triton seul</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ Sol7 → Do</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ Ré♭7 → Sol♭</button>
          </div>
        </div>
        <p>
          Les compositeurs exploitent cette ambiguïté pour glisser par surprise vers des tonalités éloignées. C’est la <strong>modulation enharmonique</strong>. En jazz, on remplace souvent directement Sol7 par Ré♭7 : c’est la <strong>substitution tritonique</strong>.
        </p>

        <h3>Les tonalités aussi ont leur double</h3>
        <p>
          Fa♯ majeur (6 ♯) et Sol♭ majeur (6 ♭) utilisent les mêmes touches et se rejoignent en bas du cycle des quintes. Pour les autres paires, l’écriture avec le moins d’altérations l’emporte en général : Ré♭ majeur (5 ♭) plutôt que Do♯ majeur (7 ♯), Si majeur (5 ♯) plutôt que Do♭ majeur (7 ♭).
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Vers le cycle des quintes →</button>
        </div>

        <h3>Est-ce que ça sonne vraiment toujours pareil ?</h3>
        <p>
          Au piano et au clavier, oui, car le tempérament égal donne la même taille à tous les demi-tons. En intonation juste, non : monte de deux tierces majeures pures à partir de Do et tu arrives à un Sol♯. La♭ se trouve une tierce majeure pure sous le Do supérieur et sonne environ 41 cents plus haut, soit presque un demi demi-ton.
        </p>
        <div class="article-highlight-box">
          <h4>Test d’écoute : Sol♯ pur contre La♭ pur</h4>
          <p>Compare d’abord les notes seules. Ensemble, elles frottent nettement.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ Sol♯ pur</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ La♭ pur</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ Les deux ensemble</button>
          </div>
        </div>
        <p>
          C’est pourquoi certains orgues et clavecins de la Renaissance et du baroque avaient des touches noires divisées. Aujourd’hui encore, les personnes qui chantent ou jouent d’un instrument à cordes frottées adaptent la hauteur au contexte. Dans une mélodie, une sensible comme Sol♯ se rapproche même souvent de son but et finit plus haut que La♭.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">Vers l’article sur le tempérament →</button>
        </div>

        <h3>Comment trouver la bonne écriture</h3>
        <ul class="article-steps-list">
          <li><strong>Vérifie la tonalité :</strong> Si la note appartient à la gamme, garde l’altération de la gamme.</li>
          <li><strong>Vérifie l’accord :</strong> Écris les accords de trois sons et de septième de façon à empiler des tierces.</li>
          <li><strong>Vérifie la direction :</strong> Les notes de passage chromatiques s’écrivent en général avec ♯ en montant (Fa – Fa♯ – Sol) et avec ♭ en descendant (Sol – Sol♭ – Fa).</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">Voir les altérations sur la portée →</button>
        </div>
      </div>
    `},{"id":"art-check-tabs","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 5h18M3 10h18M3 15h6M3 20h6\"/><path d=\"m12.5 17.5 3 3 5.5-6\"/></svg>","badgeClass":"badge-peach","title":"Cette tablature est-elle juste ?","subtitle":"Cinq étapes pour vérifier à l’oreille si les chiffres sont justes","tag":"Pratique","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Pratique</span>
        <h2>Cette tablature est-elle juste ?</h2>
        <p class="article-lead">Les tablatures sur Internet sont souvent écrites à l’oreille par des fans. Certaines sont très précises, d’autres contiennent des chiffres faux. En cinq étapes, tu sauras si tu peux te fier à une tablature.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Notre exemple</h4>
          <p>Voici le riff tel qu’il est écrit. Une fois joué, il sonne autrement à un endroit. Le trouves-tu avant de lire la suite ?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Écrit</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Joué</span></button>
          </div>
        </div>

        <h3>1. Vérifier l’accordage et le capo</h3>
        <p>Regarde d’abord le début de la tablature. L’accordage et la case du capodastre y sont en général indiqués. Si <strong>tout sonne trop haut ou trop bas du même écart</strong>, les chiffres sont sans doute justes et il manque seulement le capo ou l’accordage.</p>
        <div class="article-highlight-box tab-example">
          <h4>Mêmes positions, avec et sans capo</h4>
          <p>Avec le capo à la case 2, tout le riff sonne un ton plus haut.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Sans capo</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Capo à la case 2</span></button>
          </div>
        </div>

        <h3>2. Comparer la première note</h3>
        <p>Joue seulement la première note et chante-la. Écoute ensuite le début de l’enregistrement. Est-ce la même note ? Le reste ne vaut la peine d’être vérifié que si le départ est juste.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">Première note</span></button>
        </div>

        <h3>3. Suivre la mélodie</h3>
        <p>Fredonne la mélodie et suis la tablature du doigt. Si ton doigt passe à une corde plus aiguë ou à une case plus haute, la mélodie monte en général. Attention quand tu changes de corde : la case 5 de la corde A sonne exactement comme la corde D à vide.</p>

        <h3>4. Taper le rythme</h3>
        <p>Beaucoup de tablatures sur Internet n’indiquent pas le rythme. Tape-le avec l’enregistrement en disant les chiffres. Tu remarqueras ainsi quelles notes sont courtes.</p>
        <div class="article-highlight-box tab-example">
          <h4>Mêmes chiffres, autre rythme</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Notre riff</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Autre rythme</span></button>
          </div>
        </div>

        <h3>5. Vérifier les passages douteux un par un</h3>
        <p>Si quelque chose sonne faux, joue seulement cette note et la précédente. Essaie ensuite une case plus haut et une case plus bas. Souvent, l’erreur n’est que d’une case ou d’une corde.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>La réponse</h4>
          <p>La troisième note était fausse : la tablature indiquait la case 2 de la corde A, mais on joue la case 3.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Écrit</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Joué</span></button>
          </div>
        </div>

        <h3>Tes doigts peuvent aussi être ailleurs</h3>
        <p>La même note se trouve souvent à plusieurs endroits. Si quelqu’un joue ailleurs que la tablature dans une vidéo, les deux peuvent avoir raison. Ce qui compte, c’est ce que tu entends.</p>

        <div class="article-highlight-box">
          <h4>Les tablatures sont plus anciennes que tu ne le crois</h4>
          <p>Il y a plus de 500 ans, les luthistes écrivaient déjà en tablature. En 1507 parurent à Venise les premiers livres de luth imprimés, de Francesco Spinacino. En Italie, la corde la plus aiguë était alors le plus souvent <strong>en bas</strong>. En France, on utilisait des <strong>lettres</strong> au lieu de chiffres : a pour la corde à vide, b pour la case 1. En 1536, l’Espagnol Luis de Milán écrivit des chiffres et plaça la corde la plus aiguë en haut, comme aujourd’hui.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Théorie : Tablature →</button>
        </div>
      </div>
    `},{"id":"art-piano-comping","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M9 13v7M15 13v7\"/><path d=\"M7.5 4v9h3V4M13.5 4v9h3V4\"/></svg>","badgeClass":"badge-sage","title":"Piano : de la grille d’accords à la chanson","subtitle":"Pourquoi la basse à gauche et la triade à droite ne sonnent pas encore comme la chanson","tag":"Pratique du piano","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Pratique</span>
        <h2>De la grille d’accords à la chanson</h2>
        <p class="article-lead">Tu connais les accords. Tu joues la basse à gauche et la triade à droite, et pourtant ça ne sonne pas comme la chanson. Tes positions ne sont pas en cause. La grille d’accords laisse de côté presque tout ce que tu entends sur l’enregistrement.</p>
        <p>Il manque le chemin de la basse, la disposition des notes, le rythme, les petites réponses et la construction du morceau. Ici, tu les ajoutes l’un après l’autre, couche par couche, toujours sur les quatre mêmes accords.</p>
        <div class="article-highlight-box comping-example">
          <h4>Les deux fois, la grille indique C, G, Am, F</h4>
          <p>Écoute d’abord les deux versions. Dans le schéma, chaque ligne est une touche, de l’aigu au grave, et les cases montrent quand elle sonne. Touche un accord pour n’entendre que cette mesure.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Comme sur la grille</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Comme dans la chanson</span></button>
          </div>
        </div>
        <h3>1. Écoute d’abord : qui joue quoi ?</h3>
        <p>Sur l’enregistrement, il y a le plus souvent tout un groupe. Toi, tu as deux mains. N’essaie donc pas de tout reproduire, traduis l’essentiel.</p>
        <ul class="article-steps-list">
          <li><strong>La basse et la grosse caisse</strong> passent à la main gauche.</li>
          <li><strong>La caisse claire ou les claps</strong> deviennent des accents à la main droite, en général sur 2 et 4.</li>
          <li><strong>Le charleston ou la guitare</strong> deviennent des notes douces entre les temps, souvent jouées au pouce.</li>
          <li><strong>Les cordes et les nappes</strong> deviennent des notes tenues et de la pédale.</li>
          <li><strong>Le riff que tout le monde reconnaît</strong> se place en haut, à la main droite.</li>
          <li><strong>Le chant,</strong> tu ne le joues pas. Tu lui laisses de la place.</li>
        </ul>
        <p>Écoute le refrain trois fois : une fois seulement la basse, une fois seulement la batterie, une fois ce que tu fredonnerais. Choisis-y <strong>une ligne de basse, un rythme et un signe distinctif</strong>. Il en faut rarement plus.</p>
        <h3>2. À gauche : la basse va quelque part</h3>
        <p>Si tu poses seulement la fondamentale sur le premier temps, tu obtiens quatre accords isolés. Dans une chanson, la basse joue une ligne qui les relie. Il y a trois moyens pour cela :</p>
        <ul class="article-steps-list">
          <li><strong>Reprendre le rythme de la grosse caisse.</strong> Très souvent, c’est 1, « 2 et », 3.</li>
          <li><strong>Marcher au lieu de sauter.</strong> Mets un Si (B) à la basse sous l’accord de G, et la ligne descend Do, Si, La. Sur la grille, cela s’écrit G/B.</li>
          <li><strong>Jouer une note de liaison juste avant le changement.</strong> Ici, un Sol (G) mène de La à Fa, puis plus tard de Fa à Do.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>De la fondamentale à la ligne</h4>
          <p>La main droite ne change pas. Seule la main gauche change.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Fondamentales seules</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Ligne de basse</span></button>
          </div>
        </div>
        <h3>3. À droite : une couleur plutôt qu’une triade</h3>
        <p>Dans les chansons pop, la triade toute simple est plus rare que la grille ne le laisse penser. Trois choses font la différence :</p>
        <ul class="article-steps-list">
          <li><strong>Une note reste en place.</strong> Ici, le Sol (G) convient aux quatre accords. Il transforme Am en Am7, et sans sa tierce, La, l’accord de F sonne ouvert et large (Fsus2).</li>
          <li><strong>Les notes doublées disparaissent.</strong> Si le Si est déjà à la basse, pas besoin de le rejouer à droite.</li>
          <li><strong>La note du haut compte le plus.</strong> On l’entend comme une petite mélodie, ici Do, Ré, Do, Do. Si elle frotte avec le chant, cherche une autre position.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Triade ou son ouvert ?</h4>
          <p>La ligne de basse est la même. À droite, seules bougent les notes qui doivent bouger.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Triades</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Son ouvert</span></button>
          </div>
        </div>
        <h3>4. Les deux mains jouent un seul groove</h3>
        <p>C’est souvent là que ça coince le plus. Beaucoup travaillent la droite et la gauche séparément, puis les assemblent. Mais le groove ne naît qu’<strong>entre</strong> les mains. Partage donc ta main droite : les notes du haut tombent sur les temps, le pouce joue doucement entre les deux. Avec la basse, cela donne des croches régulières, comme un charleston.</p>
        <p>Tape-le d’abord sur la table en disant : « ensemble, pouce, haut, ensemble, ensemble, pouce, haut, pouce ». N’ajoute les touches que lorsque ça tourne bien.</p>
        <div class="article-highlight-box comping-example">
          <h4>Tenu ou dans le groove ?</h4>
          <p>Les mêmes notes, simplement réparties autrement dans la mesure.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Accords tenus</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Avec groove</span></button>
          </div>
        </div>
        <h3>5. L’accord arrive plus tôt que tu ne le crois</h3>
        <p>Dans beaucoup de chansons pop, l’accord ne change pas sur le 1, mais déjà sur « 4 et ». La basse, elle, tombe quand même sur le 1. Ce petit décalage pousse la musique vers l’avant, et sans lui une chanson peut vite sembler raide. Dans le schéma, un contour en pointillé marque une note encore tenue de la mesure précédente.</p>
        <div class="article-highlight-box comping-example">
          <h4>Sur le 1 ou en avance ?</h4>
          <p>Écoute le passage d’une mesure à l’autre. Travaille d’abord l’anticipation à un seul endroit, par exemple avant le F.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Changement sur le 1</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">En avance</span></button>
          </div>
        </div>
        <h3>6. Jouer dans les silences</h3>
        <p>Quand personne ne chante, le piano peut répondre. Trois à cinq notes suffisent, et la dernière mène à l’accord suivant. En Do majeur, <strong>Do, Ré, Mi, Sol et La</strong> vont sur les quatre accords. Si la chanson a un riff connu, joue-le plutôt qu’une réponse à toi. Il fait reconnaître la chanson plus vite que n’importe quel bel accord.</p>
        <div class="article-highlight-box comping-example">
          <h4>La quatrième mesure répond</h4>
          <p>Le schéma montre la mesure avec la réponse.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Sans réponse</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Avec réponse</span></button>
          </div>
        </div>
        <h3>7. Couplet et refrain ne se jouent pas pareil</h3>
        <p>Souvent, les mêmes accords reviennent pendant toute la chanson. Si elle évolue quand même, c’est grâce à quatre réglages : le nombre de notes, leur hauteur, le volume et l’activité de la basse.</p>
        <ul class="article-steps-list">
          <li><strong>Intro :</strong> le riff, ou seulement les notes du haut.</li>
          <li><strong>Couplet :</strong> basses longues, peu de notes, beaucoup de place pour le texte.</li>
          <li><strong>Avant le refrain :</strong> le groove démarre et monte en volume. Ou bien tu laisses un temps de silence.</li>
          <li><strong>Refrain :</strong> octaves à gauche (une seule note de basse si ta main est petite), accords pleins à droite, accents sur 2 et 4.</li>
          <li><strong>Dernier couplet ou pont :</strong> encore une fois presque rien. Le dernier refrain n’en aura que plus d’effet.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Quatre mesures de couplet, quatre mesures de refrain</h4>
          <p>Les deux parties ont les mêmes accords et le même tempo.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Couplet, puis refrain</span></button>
          </div>
        </div>
        <h3>8. De quel type est ta chanson ?</h3>
        <p>Toutes les chansons ne se balancent pas en croches. Garde la ligne de basse et la position, change seulement le rythme. Les chansons citées illustrent une façon de jouer. Les exemples sont de petits motifs à nous.</p>
        <div class="article-highlight-box comping-example">
          <h4>Doubles croches arpégées</h4>
          <p>Tu entends un ruissellement régulier, comme dans « Someone Like You » d’Adele. La main droite alterne bas, haut, milieu, haut sur une longue basse. Seule la première note de chaque groupe de quatre est accentuée.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Doubles croches arpégées</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Trois, trois, deux</h4>
          <p>Tu entends un motif qui tourne et tire contre le temps, comme dans « Clocks » de Coldplay. Partage huit croches en 3 + 3 + 2 et accentue à chaque fois la note du haut. Ton pied continue à battre des noires régulières.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Trois, trois, deux</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Ballade à six-huit</h4>
          <p>Tu peux compter « 1 2 3 4 5 6 » et tu te balances sur 1 et 4, comme dans « Hallelujah » de Leonard Cohen. La basse vient sur 1 et 4, la main droite monte l’accord puis le redescend.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Ballade à six-huit</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Chanson à la guitare</h4>
          <p>Dans l’original, c’est surtout une guitare. Reprends sa rythmique au lieu de tenir des accords. Un motif très répandu est « bas, bas haut, haut bas haut » : main droite sur 1, 2, « 2 et », « 3 et », 4, « 4 et ». Il n’y a pas de coup sur le 3, c’est donc la main gauche qui le joue.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Chanson à la guitare</span></button>
          </div>
        </div>
        <h3>Comment aborder une nouvelle chanson</h3>
        <ol class="article-steps-list">
          <li><strong>Écouter :</strong> le refrain trois fois, comme plus haut. Note sur la grille où joue la basse et si l’accord change sur le 1 ou plus tôt.</li>
          <li><strong>Basse :</strong> joue seulement la ligne de basse et fredonne la mélodie.</li>
          <li><strong>Position :</strong> cherche la note qui peut rester en place et écris les notes du haut.</li>
          <li><strong>Groove :</strong> fais-le tourner sur deux accords seulement, lentement, jusqu’à pouvoir parler en jouant.</li>
          <li><strong>Chanson :</strong> joue-la d’un bout à l’autre. Allège ensuite le couplet et ajoute le riff et les réponses en dernier.</li>
        </ol>
        <h3>Quand ça coince</h3>
        <ul class="article-steps-list">
          <li><strong>C’est trop à la fois :</strong> enlève des couches dans cet ordre : réponses, anticipations, pouce. La basse reste.</li>
          <li><strong>Le groove accroche au changement :</strong> ne travaille que la jointure, le dernier temps d’une mesure et le premier de la suivante.</li>
          <li><strong>Ça sonne raide :</strong> vérifie les volumes. La basse et les notes du haut portent le son, le pouce se devine à peine.</li>
          <li><strong>Ça sonne brouillon :</strong> relève la pédale à chaque nouvelle note de basse et remets-la juste après. Et dans le grave, joue à gauche des notes seules, des quintes ou des octaves plutôt que des triades serrées.</li>
          <li><strong>Tout s’écroule quand tu chantes :</strong> reviens une couche en arrière, jusqu’à ce que les deux tiennent ensemble.</li>
          <li><strong>Personne ne chante :</strong> joue la mélodie en haut à la main droite, avec une ou deux notes de l’accord en dessous sur les temps. La main gauche prend en charge les notes intermédiaires.</li>
          <li><strong>Ça sonne faux malgré tout :</strong> fie-toi à ton oreille plus qu’à la grille. Les grilles trouvées sur Internet oublient souvent des notes de basse et des changements rapides.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Outil : Clavier →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Théorie : Chanter &amp; Jouer →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Article : Le phénomène des 4 accords →</button>
        </div>
      </div>
    `},{"id":"art-earworms","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12a9 9 0 1 1-2.6-6.4\"/><polyline points=\"18.4 2.6 18.4 5.6 15.4 5.6\"/><circle cx=\"10.2\" cy=\"14.8\" r=\"2\"/><path d=\"M12.2 14.8V8.4l3.6 1.2\"/></svg>","badgeClass":"badge-lilac","title":"Pourquoi a-t-on un air coincé dans la tête ?","subtitle":"Comment répétition, attente et mémoire musicale font tourner une mélodie en boucle","tag":"Écoute & Mémoire","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Écoute &amp; Mémoire</span>
        <h2>Une boucle sans fin que ton cerveau construit tout seul</h2>
        <p class="article-lead">
          Tu entends au passage quelques mesures d’une chanson – et des heures plus tard, cette même phrase tourne encore dans ta tête. En psychologie de la musique, on appelle cela l’<strong>imagerie musicale involontaire</strong>, et au quotidien un <strong>ver d’oreille</strong>. Si une mélodie s’accroche ainsi, ce n’est pas un défaut : c’est le jeu combiné de la <strong>répétition</strong>, de l’<strong>attente</strong> et de la <strong>mémoire musicale</strong>.
        </p>

        <h3>1. La répétition : pourquoi ton cerveau aime les motifs</h3>
        <p>
          Un air qui reste en tête n’est presque jamais une chanson entière, mais un extrait compact – souvent un refrain ou un court motif de deux à quatre mesures. Ton cerveau saisit facilement ces petits blocs et les rejoue sans effort :
        </p>
        <ul class="article-steps-list">
          <li><strong>Un contour court et chantant :</strong> les mélodies accrocheuses avancent surtout par petits intervalles faciles à chanter (secondes et tierces). Ton oreille suit la ligne aussi naturellement qu’une phrase parlée.</li>
          <li><strong>Un seul crochet marquant :</strong> trop lisse devient vite fade, trop heurté reste difficile à retenir. Une mélodie marque l’esprit lorsqu’une ligne calme par degrés conjoints s’accompagne d’<em>un</em> saut expressif ou d’un petit décalage rythmique.</li>
          <li><strong>La répétition avec un léger détour :</strong> quand le même motif revient aussitôt – un peu déplacé ou avec une note d’arrivée différente –, il paraît familier tout en gardant de l’élan.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Écoute et compare : qu’est-ce qui reste le mieux ?</h4>
          <p>Les deux exemples partagent la même tonalité et le même tempo. Le premier repose sur un motif répété avec un crochet ascendant net ; le second erre par grands sauts sans répétition :</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Boucle accrocheuse (motif + crochet)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Contraste : sans répétition</button>
          </div>
        </div>

        <h3>2. L’attente : l’attrait d’une boucle ouverte</h3>
        <p>
          Ton cerveau n’écoute jamais la musique de manière passive : il devine sans cesse l’étape suivante. Il anticipe la prochaine pulsation, le prochain degré et surtout la détente harmonique vers la note de repos (la <strong>tonique</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>L’inachevé reste actif :</strong> quand une phrase familière s’arrête sur un degré tendu – comme la dominante ou la note sensible –, ton oreille remarque l’absence de repos. Un peu comme l’<strong>effet Zeigarnik</strong> pour les tâches inachevées, le cerveau garde plus longtemps en mémoire une idée musicale ouverte qu’une phrase bien close.</li>
          <li><strong>Conçue pour repartir au début :</strong> beaucoup de refrains pop et de boucles de 4 accords ne s’installent jamais durablement sur une tonique finale. Les derniers temps et les notes d’anacrouse relancent directement la première mesure : une boucle prête à tourner sans fin.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Sens l’élan : ouvert ou résolu ?</h4>
          <p>Écoute d’abord la version ouverte : elle s’arrête sur la note sensible <strong>Si</strong> au-dessus de la dominante, si bien que ton esprit complète presque seul le <strong>Do</strong> manquant. Écoute ensuite la même phrase qui se pose calmement :</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Fin ouverte (pousse vers la suite)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Fin fermée (arrive au repos)</button>
          </div>
        </div>

        <h3>3. La mémoire musicale : la boucle d’écoute intérieure</h3>
        <p>
          Si tu arrives à entendre un air dans ta tête sans haut-parleur, c’est grâce à la <strong>boucle phonologique</strong> de ta mémoire de travail. C’est le même court bloc-notes mental qui te sert à retenir un numéro de téléphone en le répétant en silence – appliqué ici aux hauteurs, aux timbres et au rythme.
        </p>
        <p>
          Écoute et mouvement y sont liés : chanter silencieusement dans sa tête active aussi les zones motrices de la voix, du souffle et de la pulsation. Une fois qu’une mélodie est bien ancrée dans la mémoire à long terme, elle refait surface dès que ton attention tourne au ralenti – en te brossant les dents, en marchant, sous la douche ou juste avant de dormir.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Déclencheurs courants du quotidien</h5>
            <p>Un mot isolé tiré des paroles, un rythme proche comme des pas ou un clignotant, un lieu familier ou simplement une routine calme quand ton esprit vagabonde.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Ton atout pour la formation de l’oreille</h5>
            <p>Cette même boucle intérieure rend possible l’<strong>audiation</strong> – entendre intérieurement des intervalles, des degrés et des mélodies. Avoir un air en tête montre déjà une mémoire musicale très éveillée.</p>
          </div>
        </div>

        <h3>4. Tirer parti d’un air en tête – et le laisser partir</h3>
        <p>
          Au lieu de lutter contre une mélodie tenace, utilise-la comme un petit exercice d’écoute : quel intervalle crée le crochet ? La phrase reste-t-elle suspendue ou retombe-t-elle calmement sur la tonique ? Ce simple passage à une écoute curieuse suffit souvent à dénouer la boucle.
        </p>
        <p>
          Si l’air refuse malgré tout de partir, quatre moyens simples aident souvent :
        </p>
        <ul class="article-steps-list">
          <li><strong>L’écouter jusqu’à une vraie fin :</strong> donne à ton cerveau la résolution qu’il attend. Entendre la chanson se conclure proprement referme souvent l’attente ouverte.</li>
          <li><strong>Confier une autre tâche à la mémoire de travail :</strong> un petit jeu de mots, lire à voix haute ou un peu de calcul mental occupent la même boucle intérieure et chassent doucement la mélodie.</li>
          <li><strong>Jouer une courte mélodie bien résolue :</strong> un motif simple qui conclut sur une cadence nette remplace facilement l’extrait coincé.</li>
          <li><strong>Ne pas forcer pour l’oublier :</strong> essayer à tout prix de ne <em>pas</em> penser à une chanson oblige ton esprit à vérifier sans cesse si elle est encore là – ce qui relance la boucle à chaque fois.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">Vers la référence Mélodie →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Article : Magnétisme musical →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Article : Pourquoi mes erreurs reviennent-elles ? →</button>
        </div>
      </div>
    `},{"id":"art-major-mood","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-chords",{size:24}):"","badgeClass":"badge-lilac","title":"Pourquoi le majeur sonne-t-il parfois triste ?","subtitle":"Quatre accords, trois versions. Comment le tempo et la mélodie changent-ils l’ambiance ?","tag":"Majeur et émotions","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Expérience d’écoute</span>
        <h2>Retrouvailles ou adieux ?</h2>
        <p class="article-lead">Sur le quai, deux personnes se font signe. Le train arrive ou il repart ? Écoute les deux versions. Laquelle choisirais-tu pour chaque scène ?</p>

        <div class="article-highlight-box">
          <h3>Qu’est-ce qui change à la deuxième écoute ?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Vif</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Lent</button>
          </div>
        </div>

        <p>Dans les deux versions, tu entends <strong>Do majeur, Fa majeur, Sol majeur et à nouveau Do majeur</strong>. Même les notes les plus aiguës montent de la même façon. Mais dans B, il faut attendre deux fois et demie plus longtemps entre deux accords. Chante la note la plus aiguë de chaque accord. Au troisième, tu sens comme la dernière note se fait attendre ?</p>

        <h3>Que veut dire « majeur » ?</h3>
        <p>Joue Do, Mi et Sol ensemble. Tu entends l’accord parfait de Do majeur. Du Do au Mi, il y a une tierce majeure. C’est à elle que tu reconnais ici le majeur. Que la musique te semble joyeuse, paisible ou mélancolique dépend aussi du <strong>mouvement des notes</strong>.</p>

        <div class="article-highlight-box">
          <h3>Suis la note la plus aiguë</h3>
          <p>Compare B et C. Les deux versions sont aussi lentes l’une que l’autre. Fredonne une ligne, puis l’autre.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · En montant</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · En descendant</button>
          </div>
        </div>

        <p>Dans B, la voix du haut monte pas à pas vers la tonique <strong>(Sol – La – Si – Do)</strong>. Dans C, elle descend <strong>(Do – La – Sol – Mi)</strong>. Toutes les autres voix restent identiques. La descente peut évoquer un soupir. Peut-être même un soupir de soulagement.</p>
        <p>Essaie avec ta voix. Dis deux fois « À bientôt », d’abord vite en montant, puis lentement en descendant. La deuxième fois, tu ressens peut-être déjà un peu la tristesse du départ. On retrouve ces inflexions familières de la parole dans les mélodies.</p>
        <h3>Retour sur le quai</h3>
        <p>Réécoute C en imaginant que la personne que tu attends descend enfin du train. Puis écoute la même version en imaginant le train qui s’éloigne. Ton impression change ? L’histoire que tu imagines joue aussi sur ce que tu ressens.</p>
        <p><strong>La prochaine fois que tu écoutes une chanson,</strong> décris d’abord son ambiance. Écoute ensuite le tempo et chante la mélodie. Puis vérifie si le dernier accord est majeur ou mineur. Tu apprendras à distinguer les deux, même quand les adieux sont en majeur.</p>
      </div>
    `},{"id":"art-missing-fundamental","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"La note qui n’est pas là","subtitle":"Qu’entends-tu quand Lauschebär retire le son le plus grave ?","tag":"Psychoacoustique","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Expérience d’écoute</span>
        <h2>Peux-tu continuer à fredonner la même note ?</h2>
        <p class="article-lead">Lauschebär a mélangé cinq sons purs pour former un seul son. La deuxième fois, il retire le plus grave. Écoute à volume modéré, au casque si tu veux.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Écoute, puis fredonne</h3>
          <p>Écoute le son 1 et fredonne la note qui te reste dans l’oreille. Passe au son 2. Dois-tu chanter plus haut ?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ Son 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Son 2</button>
          </div>
        </div>

        <p>Le deuxième son te paraît peut-être plus fin ou plus brillant, mais tu peux continuer à fredonner à la même hauteur. Dans ce cas, c’est surtout le <strong>timbre</strong> qui change pour toi. Si tu entends plusieurs notes aiguës distinctes, écoute la note grave seule avant de refaire la comparaison.</p>

        <h3>Quelle note manque ?</h3>
        <p>Dans le son 1, la note la plus grave vibre 220 fois par seconde. C’est la <strong>fondamentale</strong>, un La à 220 Hz. Au-dessus, on trouve quatre <strong>harmoniques</strong> à 440, 660, 880 et 1100 Hz. Dans le son 2, Lauschebär ne joue que ces quatre-là.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Décompose le son 2</h3>
          <p>Écoute d’abord la note absente. Remarque comme les quatre harmoniques sont aigus quand tu les écoutes séparément. Retrouves-tu le La grave quand ils sonnent ensemble ?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ 220 Hz seulement</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Harmoniques un par un</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Harmoniques ensemble</button>
          </div>
        </div>

        <h3>D’où vient le La grave ?</h3>
        <p>Imagine quatre roues avec un point rouge sur le bord de chacune. Au départ, tous les points sont en haut. Le temps que la première roue fasse deux tours, les autres en font exactement trois, quatre et cinq. Tous les points se retrouvent en haut.</p>
        <p>Les quatre harmoniques vibrent deux, trois, quatre et cinq fois plus vite que la fondamentale absente. Le motif qu’ils forment se répète <strong>220 fois par seconde</strong>. Ton oreille peut percevoir une hauteur de 220 Hz même si l’appli ne joue aucune sinusoïde à cette fréquence. C’est le phénomène de la <strong>fondamentale absente</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>Le La reste-t-il aussi grave ?</h3>
          <p>Compare les sons 2 et 3. La fréquence la plus basse jouée reste de 440 Hz. Les nombres sous les barres indiquent les fréquences en hertz. Les pointillés marquent les sons absents.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Son 2 · Quatre harmoniques
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ Son 3 · Seulement 440 et 880 Hz
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>Retire les sons à 660 et 1100 Hz. Il reste deux roues. Quand l’une fait un tour, l’autre en fait deux. Les points reviennent en haut en deux fois moins de temps. Le motif se répète maintenant 440 fois par seconde. Si tu entendais le La grave, tu peux entendre un saut <strong>d’une octave vers le haut</strong>.</p>
        <h3>Les basses sur ton téléphone</h3>
        <p>Tu l’as peut-être remarqué sur un petit haut-parleur. Il restitue à peine les notes les plus graves d’une ligne de basse, et pourtant tu peux la fredonner. Les harmoniques suffisent souvent pour suivre la basse.</p>
      </div>
    `},{"id":"art-song-intervals","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Pourquoi je ne reconnais pas les intervalles dans les chansons ?","subtitle":"Repère une tierce majeure dans une mélodie et chante la note manquante.","tag":"Intervalles en chanson","render":() => `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Expérience d’écoute</span>
        <h2>Où se cache le saut ?</h2>
        <p class="article-lead">Deux notes, un instant de réflexion et tu as la réponse. Dans une chanson, le temps d’y réfléchir, la mélodie a déjà avancé de trois notes. Essaie ces astuces pour retrouver le passage.</p>

        <div class="article-highlight-box">
          <h3>D’abord seul, puis dans la mélodie</h3>
          <p>Écoute les deux notes de flûte et fredonne-les. De Do à Mi en montant, il y a quatre demi-tons, soit une <strong>tierce majeure</strong>. Écoute maintenant la mélodie avec le piano. Lève un doigt dès que tu entends la flûte faire le même saut.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ Do et Mi seuls</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Flûte et piano</button>
          </div>
        </div>

        <h3>Pourquoi est-ce plus difficile ?</h3>
        <p>Dans l’exercice, tu sais déjà quelles notes comparer. Dans une chanson, il faut d’abord <strong>suivre une voix</strong> et y <strong>choisir deux notes consécutives</strong>. Si tu passes d’une note grave du piano à la flûte, tu entends un tout autre intervalle.</p>
        <p>Le rythme joue aussi. Au début, tu avais le temps de fredonner le Do. Dans la mélodie, le Mi arrive un quart de seconde après le Do. Ce long Mi se remarque bien plus facilement. Prends-le comme point de repère.</p>

        <div class="article-highlight-box">
          <h3>Remonte d’une note à partir de la note tenue</h3>
          <p>Écoute la flûte sans le piano. Chante avec elle le long Mi du milieu. Réécoute et ajoute la note brève juste avant.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Flûte seule</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">Mi</span><span data-pitch="D">Ré</span><span class="target" data-pitch="C">Do</span><span class="target" data-pitch="E">Mi</span><span data-pitch="F">Fa</span><span data-pitch="D">Ré</span><span data-pitch="C">Do</span>
          </div>
          <p>La flûte joue Mi – Ré – <strong>Do – Mi</strong> – Fa – Ré – Do. Les troisième et quatrième notes forment la tierce majeure que tu cherches.</p>
        </div>

        <h3>Entends-tu déjà la note suivante ?</h3>
        <p>Cette fois, la flûte s’arrête après le Do. Imagine la note suivante et chante-la sur « la ». Puis écoute toute la phrase et chante avec la flûte par-dessus le piano.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ Jusqu’au Do</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Vérifier avec le piano</button>
        </div>

        <h3>Comment t’aider d’une chanson connue ?</h3>
        <p>Le début d’une chanson peut t’aider à nommer une tierce. Mais peut-être ne reconnais-tu le saut qu’avec le rythme et la suite de la chanson. Chante juste les deux notes du saut. Arrête-toi après la deuxième. Chante ces deux notes vite, puis lentement, puis à partir d’une autre note de départ.</p>

        <div class="article-highlight-box">
          <h3>Test avec une autre note de départ</h3>
          <p>Les deux mélodies commencent par Sol et Fa. Écoute le saut de la <strong>deuxième à la troisième note</strong>. Dans quelle mélodie la flûte monte-t-elle d’une tierce majeure à partir du Fa ?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ Mélodie A</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ Mélodie B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Réponse au test</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>Mélodie B.</strong> De Fa à La, il y a quatre demi-tons, comme de Do à Mi. Dans la mélodie A, la flûte passe de Fa à La♭, soit trois demi-tons seulement. C’est une tierce mineure. Chante le Fa dans les deux exemples et compare la distance à parcourir en montant.</p>
            </div>
          </details>
        </div>

        <h3>À la prochaine chanson</h3>
        <p>Repère une note tenue dans le refrain. Reviens quelques secondes en arrière. Chante juste la note qui précède, puis la note tenue. Reprends ces deux notes sur « la », sans les paroles. Tu viens de créer ton propre exercice d’intervalles.</p>
      </div>
    `},{"id":"art-downbeat","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-rhythm",{size:24}):"","badgeClass":"badge-sage","title":"Où est le premier temps ?","subtitle":"Prends le groove en cours de route et repère le début de la mesure.","tag":"Pulsation et mesure","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Expérience d’écoute</span>
        <h2>Ton pied bat déjà la mesure. Quand dis-tu « un » ?</h2>
        <p class="article-lead">Tu allumes la radio. Le groupe joue déjà et en quelques secondes, ton pied suit le rythme. Essaie de dire « un » au bon moment. À quoi reconnais-tu le début d’une nouvelle mesure ?</p>
        <div class="article-highlight-box">
          <h3>En plein milieu de la mesure</h3>
          <p>Tape du pied sur les coups clairs et réguliers du charleston. Garde ce mouvement et tape de la main uniquement là où tu situes le premier temps. Pour quatre coups de pied, ta main tape une fois.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Groove A</span><span class="demo-action">Écouter</span></button>
          <p>L’extrait commence-t-il sur le premier, le deuxième, le troisième ou le quatrième temps ? Réécoute si tu veux avant de vérifier.</p>
        </div>

        <h3>Les indices que donne chaque instrument</h3>
        <p>Ici, le <strong>charleston</strong> te donne la pulsation. Les coups sont régulièrement espacés. Dans une <strong>mesure à 4/4</strong>, tu regroupes les temps par quatre. Le premier de chaque groupe est le « un ».</p>
        <p>La <strong>caisse claire</strong> sonne comme un claquement de mains bien net. Dans ce groove, elle marque les temps deux et quatre. Dis « deux » et « quatre » en alternance sur chaque coup. Même en les inversant, tu tombes toujours sur la caisse claire.</p>
        <p>Écoute maintenant le son grave de la <strong>grosse caisse</strong>. Elle alterne un coup isolé et deux coups rapprochés. Que joue-t-elle au moment où le piano entre ?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Vérifie le groove A et compte</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Tu arrives sur le <strong>deuxième temps</strong>. Compte « deux – trois et – quatre – <strong>un</strong> ». Le deuxième coup grave tombe sur le « et ». Garde le pied régulier. C’est au quatrième battement du pied que tu entends le piano et le coup isolé de grosse caisse ensemble.</p>
            <p>Un son de bois clair marque maintenant chaque premier temps. Les chiffres indiquent où tu en es dans la mesure.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Compter le groove A</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Écouter</span></button>
          </div>
        </details>

        <h3>Le premier temps est-il forcément le plus fort ?</h3>
        <p>Non. Le premier temps est une place dans la mesure. Le groupe peut y jouer doucement ou même laisser un silence. Compte « un, deux, trois, quatre » à voix haute. Au tour suivant, pense le « un » en silence et reprends à voix haute sur « deux ». Ton pied garde la place du « un ».</p>

        <div class="article-highlight-box">
          <h3>Essaie sans grosse caisse sur le premier temps</h3>
          <p>Le deuxième extrait commence ailleurs dans la mesure. La grosse caisse ne joue plus que les deux coups rapprochés. Tape de nouveau de la main sur le premier temps. Sur quel temps commence l’extrait ?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Groove B</span><span class="demo-action">Écouter</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Vérifie le groove B et compte</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Le double coup te révèle le <strong>troisième temps</strong>. Compte « trois et – quatre – <strong>un</strong> ». Le piano entre dès le troisième battement du pied. La nouvelle mesure commence là, même si la grosse caisse se tait.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Compter le groove B</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Écouter</span></button>
          </div>
        </details>

        <h3>Et dans la prochaine chanson ?</h3>
        <p>Tape d’abord du pied sans compter. Repère le retour d’un motif de basse ou un changement d’accord. Essaie de placer ton « un » à cet endroit et continue à compter quelques mesures. Est-ce que ça tombe encore juste au tour suivant ? Si tu n’entends qu’une pulsation régulière, plusieurs façons de compter sont possibles. Attends qu’un autre instrument entre.</p>
      </div>
    `},{"id":"art-finding-key","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-sage","title":"Comment trouver la tonalité à l’oreille ?","subtitle":"Fredonne la tonique et distingue le majeur du mineur","tag":"Trouver la tonalité","render":() => `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Expérience d’écoute</span>
        <h2>Comment finirais-tu la mélodie ?</h2>
        <p class="article-lead">La flûte et le piano s’arrêtent juste avant la fin. Dans le silence, fredonne la note sur laquelle tu aimerais terminer. Tu pourras lui donner un nom dans un instant.</p>

        <div class="article-highlight-box">
          <h3>Compare ta note</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Mélodie sans la fin</button>
          </div>
          <p>Continue de fredonner et joue ces notes une à une. Laquelle correspond à la tienne ? Une octave plus haut ou plus bas, ça marche aussi.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Do</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ Ré</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ Mi</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Quelle note donne une impression de repos ?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>La flûte s’arrête sur Mi. Tu as prolongé ce Mi ? Essaie de descendre d’un ton entier jusqu’au <strong>Ré</strong>. Écoute la tension se relâcher au piano. Ré est la <strong>tonique</strong>, la note autour de laquelle s’organise la tonalité.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Vérifier avec la fin</button>
            </div>
          </details>
        </div>

        <h3>Majeur ou mineur ?</h3>
        <p>Fredonne la même tonique sur les deux fins. La flûte arrive chaque fois sur Ré. Écoute la note la plus aiguë du piano dans le dernier accord.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Ré majeur</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ Ré mineur</button>
        </div>
        <p>Tu entends un Fa♯ dès le début. La fin en <strong>Ré majeur</strong> le reprend. Dans la seconde fin, seul ce Fa♯ descend d’un demi-ton pour devenir Fa. La tierce majeure au-dessus de Ré devient mineure. L’accord final change de couleur et tu fredonnes toujours la même note.</p>

        <div class="article-highlight-box">
          <h3>À toi, sans indice</h3>
          <p>La flûte commence sur Mi. Où as-tu envie de finir ? Fredonne ta dernière note et retrouve-la sur un instrument. Réécoute le premier accord du piano. Est-il majeur ou mineur ?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Deuxième mélodie</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Découvrir la tonalité</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Du Sol♯ de la flûte, monte d’un demi-ton jusqu’au <strong>La</strong>. Le piano revient à son premier accord. La, Do et Mi forment un accord de <strong>La mineur</strong>. Pour obtenir La majeur, il faudrait remplacer Do par Do♯.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Fredonner le La</button>
            </div>
          </details>
        </div>

        <h3>Essaie avec une chanson</h3>
        <p>Fais une pause juste avant la fin d’une phrase du refrain. Fredonne la note qui la terminerait pour toi. Cherche-la au piano, touche par touche. Pas besoin d’avoir l’oreille absolue. Sur cette note, joue une triade majeure puis une triade mineure. Compare-les au passage où le refrain se pose.</p>
        <p>Essaie à un autre endroit. Une mélodie peut aussi finir sur la tierce ou la quinte. Même la liste de toutes les notes ne suffit pas toujours. Do majeur et La mineur naturel ont les sept mêmes notes. Vers laquelle as-tu envie de revenir, Do ou La ?</p>
        <p>Les deux te semblent possibles ? Certaines boucles d’accords laissent planer le doute. Et si la note de repos change entre le couplet et le refrain, la tonalité a peut-être changé.</p>
      </div>`},{"id":"art-hearing-the-band","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Pourquoi je n’entends que la mélodie ?","subtitle":"Retrouve la basse, la batterie et le piano quand tout le groupe joue.","tag":"Suivre une voix","render":() => `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Expérience d’écoute</span>
        <h2>Qu’est-ce que tu vas fredonner ?</h2>
        <p class="article-lead">Écoute le groupe une fois. Dès que le silence revient, fredonne ou tape la première chose qui te reste en tête.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Tout le groupe</span><span class="demo-action">Écouter</span></button>
        <p>Quatre notes aiguës qui descendent ? Tu as suivi les cordes. Peut-être que les notes rapides du piano ou les coups sourds de la grosse caisse ont capté ton attention.</p>

        <h3>Une voix parmi les autres</h3>
        <p>Imagine un repas entre amis autour d’une grande table. Tout le monde parle en même temps. Tu entends ton prénom et soudain tu arrives à suivre la conversation à l’autre bout de la table.</p>
        <p>En musique aussi, tu peux diriger ton attention. Des sons de timbre proche, à la même hauteur ou séparés par de petits intervalles, forment facilement une ligne à ton oreille. Dès que tu la chantes dans ta tête, tu as tendance à la suivre.</p>
        <p>Comment repérer la basse ? Donne à ton oreille un point de repère. Lauschebär propose aux autres de faire une petite pause.</p>

        <div class="article-highlight-box">
          <h3>D’abord en solo, puis ensemble</h3>
          <p>Choisis un instrument. Après deux mesures, il reprend depuis le début et les autres le rejoignent. Continue à le suivre. On entend souvent mieux la basse au casque que sur le haut-parleur du téléphone.</p>
          <p><strong>Basse</strong> · Fredonne les quatre notes graves. Dans quel sens saute la dernière ?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Basse, puis groupe</span><span class="demo-action">Écouter</span></button>
          <p><strong>Batterie</strong> · Tape sur ton genou au son grave et dans tes mains au son plus clair. Peux-tu garder cette alternance avec le groupe ?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Batterie, puis groupe</span><span class="demo-action">Écouter</span></button>
          <p><strong>Piano</strong> · Fais marcher tes doigts sur la table au fil des quatre premières notes. Tu entends le groupe de notes suivant repartir plus bas ?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Piano, puis groupe</span><span class="demo-action">Écouter</span></button>
        </div>

        <h3>À toi sans le solo</h3>
        <p>Voici le même extrait qu’au début. Suis la basse jusqu’au bout. Sur la dernière note, la basse et les cordes vont-elles dans le même sens ?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Réécouter le groupe</span><span class="demo-action">Écouter</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Comparer les deux dernières notes</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>La basse fait un saut <strong>vers l’aigu</strong>. Juste après, les cordes font encore un pas <strong>vers le grave</strong>. Écoute deux fois et trace chaque mouvement dans l’air avec la main, l’un après l’autre.</p>
          </div>
        </details>

        <h3>Avec ta chanson préférée</h3>
        <p>Choisis un refrain que tu sais chanter. À la première écoute, tape seulement le rythme de la basse. À la deuxième, chante. Que fait la basse pendant que tu tiens une longue note ?</p>
        <p>La direction du son aussi peut t’aider à retrouver un instrument. Dans <strong>Image stéréo &amp; Panorama</strong>, mets un casque et repère sa position entre la gauche et la droite.</p>
      </div>`},{"id":"art-shepard","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"La gamme sans fin","subtitle":"Écoute la gamme de Shepard et découvre comment trois voix forment un escalier sans fin.","tag":"Illusion sonore","render":() => `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Expérience d’écoute</span>
        <h2>Jusqu’où monte la gamme ?</h2>
        <p class="article-lead">Lauschebär a construit un escalier en sons. Ferme les yeux et déplace un peu la main à chaque marche. Où est ta main quand la dernière note s’éteint ?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>L’escalier sonore</span><span class="demo-action">Écouter</span></button>
        <p>De combien la dernière note te paraît-elle plus aiguë que la première ? Essaie d’estimer l’écart. Un petit intervalle, une octave ou même plusieurs ?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Le début et la fin seuls</span><span class="demo-action">Écouter</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Où en es-tu ?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Te voilà au point de départ. Après douze demi-tons, tu entends exactement le même son qu’au début. Ici, tu as fait trois tours. Si ta main est tout en haut, l’illusion a fonctionné.</p>
          </div>
        </details>

        <h3>Qui prend le relais ?</h3>
        <p>Imagine trois personnes qui chantent la même mélodie. La première chante dans le grave, la deuxième une octave plus haut et la troisième encore une octave au-dessus. Toutes trois montent ensemble, demi-ton par demi-ton.</p>
        <p>La voix la plus aiguë s’estompe peu à peu. En même temps, une voix discrète se fait de mieux en mieux entendre dans le grave. Tu peux suivre la montée alors que l’ensemble reste dans le même registre. Cette illusion s’appelle la <strong>gamme de Shepard</strong>.</p>

        <div class="article-highlight-box">
          <h3>Écoute les trois voix</h3>
          <p>Lauschebär utilise des sons sinusoïdaux purs. Chaque barre correspond à un son du cycle. Sa hauteur indique le volume de la voix dans le mélange. Commence par la voix aiguë.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Aigu</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Écouter</span></button>
          <p>Les notes montent et s’effacent presque sans que tu t’en aperçoives. À quel moment cesses-tu de les entendre ?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Grave</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Écouter</span></button>
          <p>Tout commence dans le silence. Entends-tu les notes graves passer peu à peu au premier plan ?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Médium</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Écouter</span></button>
          <p>Cette voix est la plus forte à mi-chemin. Elle relie les deux autres.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Un tour à trois voix</span><span class="demo-action">Écouter</span></button>
          <p>À la fin, la voix grave a la même hauteur et le même volume que la voix du milieu au départ. Celle du milieu a pris la place de la voix aiguë. Le tour suivant peut commencer.</p>
        </div>

        <h3>Et si on descendait ?</h3>
        <p>Prends l’escalier dans l’autre sens. De quel côté une voix doit-elle s’effacer pour que la descente puisse continuer ?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>En descendant</span><span class="demo-action">Écouter</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Vérifie le sens</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Cette fois, la voix la plus grave disparaît. Une autre entre dans l’aigu. Si tu entends le passage de relais, essaie de suivre seulement l’écart entre deux sons successifs à la prochaine écoute.</p>
          </div>
        </details>

        <h3>À ta prochaine écoute</h3>
        <p>La prochaine fois que tu entends une longue montée avant un refrain, écoute la basse. Monte-t-elle avec la mélodie, reste-t-elle sur une note ou repart-elle plus bas en cours de route ? Écoute deux fois le passage en suivant une voix différente à chaque fois.</p>
        <p>Dans l’entraînement aux fréquences, des sons sinusoïdaux isolés t’aident à distinguer le grave, le médium et l’aigu.</p>
      </div>`},{"id":"art-matching-pitch","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("type-mic",{size:24}):"","badgeClass":"badge-sage","title":"Pourquoi j’entends la note mais je n’arrive pas à la chanter juste ?","subtitle":"Garde une note en tête et fredonne-la sans micro","tag":"Chanter juste","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Expérience d’écoute</span>
        <h2>Entends-tu encore la note quand le silence revient ?</h2>
        <p class="article-lead">Choisis une note que tu peux fredonner sans effort. Laisse le son s’éteindre. Rejoue la note dans ta tête, puis fredonne-la sur « mmm ». Pas besoin de micro pour cette expérience.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Note grave</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Note médium</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Note aiguë</button>
        </div>
        <p>Continue à fredonner et appuie de nouveau sur le même bouton. Ta voix est-elle au-dessus de la note, en dessous ou juste dessus ? Si tu hésites, fais glisser ta voix un peu vers le haut. Si l’écart se creuse, essaie de descendre.</p>

        <div class="article-highlight-box">
          <h3>La deuxième note est-elle plus aiguë ou plus grave ?</h3>
          <p>Écoute les deux paires de notes. Pour chacune, demande-toi si ça monte ou si ça descend. Écoute ensuite chaque paire à nouveau et fredonne seulement la deuxième note.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Paire A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Paire B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Où arrivent les deux paires de notes ?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Dans la paire <strong>A</strong>, ça monte. Dans la paire <strong>B</strong>, ça descend. Les deux arrivent sur la même note. Continue à fredonner la deuxième note de A pendant que tu écoutes B. La première note de B est plus aiguë que ta voix. Si tu as gardé la même hauteur, la seconde rejoint ta voix.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Réécouter la note à chanter</button>
            </div>
          </details>
        </div>

        <h3>Pourquoi l’oreille y arrive-t-elle avant la voix ?</h3>
        <p>Pour dire « plus aigu », il suffit de <strong>comparer</strong> deux notes. Pour en chanter une, il faut aussi <strong>imaginer</strong> sa hauteur dans le silence. Ta voix doit ensuite <strong>démarrer</strong> à cette hauteur dès le premier « mmm ». Tu peux entendre tout de suite que tu as commencé trop bas et avoir besoin d’un instant pour trouver la note.</p>
        <p>Réessaie. Cette fois, fredonne en même temps que la note. Arrête-toi un instant, puis reprends dans le silence. Quand tu y arrives facilement, laisse passer une respiration de plus avant de reprendre.</p>

        <h3>Un peu trop haut ou une octave au-dessus ?</h3>
        <p>Les deux exemples commencent sur la note grave de tout à l’heure. De combien faudrait-il monter la voix dans chaque cas ?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Petit écart</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Une octave</button>
        </div>
        <p>Dans le premier exemple, la deuxième note est plus aiguë de moins d’un demi-ton. Une petite correction suffit. Dans le second, tu entends deux <strong>Ré</strong>. Le Ré aigu vibre deux fois plus vite. Les deux notes se marient si bien que tu peux chanter une octave au-dessus sans t’en rendre compte tout de suite.</p>
        <p>Si le Ré grave est trop bas pour toi, prends le Ré aigu comme modèle. Dans cette zone confortable pour ta voix, écoute si tu dois encore monter ou descendre un peu.</p>

        <h3>Ton entrée sur le refrain</h3>
        <p>Écoute le début d’un refrain que tu connais bien et mets sur pause juste après la première note. Reviens quelques secondes en arrière. Fredonne doucement la note avant l’entrée de la voix. Sur quelle note arrives-tu si tu recommences en chantant directement le premier mot ?</p>
        <p>Pour avoir un retour avec le micro, essaie l’exercice « <strong>Chanter les degrés</strong> ».</p>
      </div>`},{"id":"art-kodaly-method","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-lilac","title":"La méthode Kodály","subtitle":"Développer l’oreille intérieure par la voix, les syllabes et les signes manuels","tag":"Méthode","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Pédagogie musicale &amp; Formation de l’oreille</span>
        <h2>La musique appartient à tout le monde — en commençant par ta propre voix</h2>
        <p class="article-lead">
          <em>« La musique appartient à tout le monde »</em> — cette conviction a guidé le compositeur et pédagogue hongrois <strong>Zoltán Kodály</strong> (1882–1967). Plutôt que de débuter par un instrument ou des règles théoriques arides, sa démarche part de l’instrument que chacun porte déjà en soi : <strong>la voix humaine</strong>. D’abord chanter et écouter, ensuite nommer et lire — c’est ainsi que grandit l’<strong>oreille intérieure</strong>.
        </p>

        <div class="article-highlight-box">
          <h3>Expérience d’écoute : De l’appel So–Mi à la gamme complète</h3>
          <p>
            Kodály ne commence pas avec les douze demi-tons. Le point de départ est l’intervalle le plus naturel des chants d’enfants à travers le monde : la tierce mineure descendante <strong>So–Mi</strong> (appelée <strong>Sol–Mi</strong> dans les exercices de Lauscher), comme un appel joueur de <em>« coucou ! »</em>. Vient ensuite <strong>La</strong>, puis <strong>Do</strong> et <strong>Re</strong> — ce qui donne la <strong>gamme pentatonique</strong>, sans aucun demi-ton. Ce n’est qu’une fois ces cinq hauteurs bien ancrées qu’entrent <strong>Fa</strong> et <strong>Ti</strong> (le 7e degré relatif, distinct du Si fixe) avec leur attraction de demi-ton.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ So–Mi (tierce mineure)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ So–La–So–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Pentatonique (Do–Re–Mi–So–La)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ Avec Fa &amp; Ti (gamme majeure)</button>
          </div>
          <p>
            Fredonne d’abord <strong>So–Mi</strong> à voix basse. Écoute ensuite comme la gamme pentatonique sonne ouverte et apaisée — et comment <strong>Fa</strong> et <strong>Ti</strong>, dans le quatrième exemple, créent soudain une tension qui attire vers Mi et Do.
          </p>
        </div>

        <h3>Quatre outils qui se renforcent mutuellement</h3>
        <p>
          Kodály n’a pas inventé seul chaque élément de sa méthode. Avec des enseignants et collègues hongrois, il a rassemblé des idées éprouvées venues de toute l’Europe pour en faire un parcours cohérent, des premières chansons au déchiffrage chanté fluide.
        </p>

        <h3>1. Solmisation relative (Do–Re–Mi–Fa–So–La–Ti)</h3>
        <p>
          Héritée de <em>Gui d’Arezzo</em> et de la <em>Tonic Sol-fa</em> anglaise (Sarah Glover et John Curwen), la solmisation relative place toujours <strong>Do</strong> sur la tonique d’une tonalité majeure — qu’un morceau soit en Do majeur, Fa majeur ou Mi♭ majeur. Ton oreille apprend le <strong>rôle</strong> de chaque son dans la tonalité plutôt que des hauteurs fixes isolées.
        </p>
        <div class="article-highlight-box">
          <h4>Comparaison auditive : autre tonalité, mêmes syllabes</h4>
          <p>
            Les deux exemples jouent exactement le même motif <strong>Do–Mi–So–La–So–Mi–Do</strong> — d’abord avec Do comme Do relatif, puis avec Fa comme Do. Écoute le ressenti des degrés plutôt que les noms fixes des notes :
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Motif en Do majeur (Do = Do)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Motif en Fa majeur (Do = Fa)</button>
          </div>
        </div>
        <p>
          <strong>Et en mineur ?</strong> Dans la pédagogie Kodály hongroise, le relatif mineur commence sur <strong>La</strong> (<em>La–Ti–Do–Re–Mi–Fa–So</em>), ce qui garde les mêmes syllabes entre majeur et relatif mineur. Dans Lauscher, Solfège en anglais et en allemand utilise par défaut le <strong>mineur basé sur Do</strong> (<em>Do–Re–Me–Fa–Sol–Le–Te</em> avec ♭3, ♭6, ♭7), tandis que le hongrois, le japonais et le coréen utilisent le <strong>mineur basé sur La</strong>. Les deux approches forment la même oreille fonctionnelle.
        </p>

        <h3>2. Les signes manuels de Curwen</h3>
        <p>
          Mis au point par John Curwen au XIXe siècle et popularisés dans le monde entier par l’enseignement Kodály, ces gestes associent chaque syllabe à une forme de main à la hauteur correspondante devant le corps. Tu vois et ressens littéralement la tension mélodique : sur <strong>Fa</strong>, le pouce pointe vers le bas en direction de Mi, tandis que sur <strong>Ti</strong>, l’index pointe vers le haut vers le Do aigu.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">Poing fermé à hauteur de taille — ancrage calme</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">Main plate inclinée vers le haut — léger élan</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Main plate à l’horizontale — chaleureuse et posée</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">Pouce pointé vers le bas — nette attirance vers Mi</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">Paume tournée vers le corps — ouverte et lumineuse</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">Main souplement arrondie — douce et flottante</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Index pointé vers le haut — mène vers le Do aigu</span>
          </div>
        </div>

        <h3>3. Syllabes rythmiques (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          Adaptées du système français d’Aimé Paris et d’Émile Chevé, les syllabes rythmiques te permettent de dire les rythmes à voix haute avant tout calcul de fractions. Chaque durée a sa propre sensation orale — dans les classes hongroises, la noire se dit <em>tá</em>, la blanche se tient (<em>ta-a</em>) et le silence se marque par un discret <em>ch</em> ou en ouvrant les mains.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — Noire (1 temps)</strong>
              <span>Un pas régulier qui tombe exactement sur la pulsation.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (noire)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — Deux croches (2 par temps)</strong>
              <span>Deux syllabes vives et égales dans la durée d’un seul temps.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (croches)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Quatre doubles-croches (4 par temps)</strong>
              <span>Quatre syllabes rapides et régulières sur une pulsation.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (doubles-croches)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Motif combiné : Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>Dis les syllabes à voix haute deux fois par-dessus la pulsation régulière.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Écouter le motif</button>
          </div>
        </div>

        <h3>4. D’abord vivre la musique, ensuite la lire</h3>
        <p>
          Au cœur de la pédagogie Kodály se trouve une progression en trois étapes :
        </p>
        <ul class="article-steps-list">
          <li><strong>Préparer :</strong> Tu chantes, frappes dans tes mains et écoutes un nouvel élément dans des chansons simples bien avant de le nommer.</li>
          <li><strong>Présenter :</strong> Dès que ton oreille connaît déjà le son, celui-ci reçoit son nom, son signe manuel et sa notation.</li>
          <li><strong>Pratiquer :</strong> Tu reconnais, lis et chantes le motif dans de nouvelles mélodies — souvent d’abord en <strong>notation rythmique simplifiée</strong> (des hampes pour le rythme, avec seulement les initiales des syllabes <code>d r m s l</code> dessous) comme passerelle vers la portée à cinq lignes.</li>
        </ul>

        <h3>Chants populaires et objectif : l’oreille intérieure</h3>
        <p>
          Avec <strong>Béla Bartók</strong>, Kodály a recueilli des milliers de chants populaires. Sa conviction : des mélodies simples façonnées au fil des générations forment une « langue maternelle » musicale — le socle le plus naturel pour le chant choral, la musique savante et la polyphonie. Ses exercices de chant à deux voix sans accompagnement entraînent en outre une justesse pure et attentive, sans appui du piano.
        </p>
        <p>
          Chaque étape sert un seul but : l’<strong>oreille intérieure</strong> (audiation). Tu regardes une phrase écrite et tu l’entends dans ta tête — et quand une musique résonne, ses degrés et ses rythmes prennent aussitôt forme.
        </p>

        <h3>Comment appliquer l’approche Kodály dans Lauscher</h3>
        <ul class="article-steps-list">
          <li><strong>Solfège &amp; Chanter les degrés :</strong> Fredonne d’abord doucement la note sur sa syllabe avant d’appuyer sur ta réponse.</li>
          <li><strong>Roue rythmique avec syllabes Kodály :</strong> Ouvre <strong>Rythme &amp; Mesures</strong>, règle la <strong>roue rythmique</strong> sur <strong>Kodály</strong> et prononce <em>Ta</em>, <em>Ti-ti</em> et les neuf figures sur une pulsation régulière.</li>
          <li><strong>Chanter les courtes phrases d’un bloc :</strong> Dans les exercices de mélodie et de rythme, saisis d’abord la petite tournure dans son ensemble — chante-la ou frappe-la intérieurement avant de saisir les notes.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">Ouvrir le guide Solfège →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">Ouvrir la roue rythmique (syllabes Kodály) →</button>
        </div>
      </div>
    `}];
const PHYSICS_WAVE_EXPLANATIONS_FR = {"2,1":"<strong>Octave (2 : 1) :</strong> Sur 2 longues ondes vertes rentrent exactement <strong>4 ondes orange deux fois plus courtes</strong>. Sur la piste 3, le dessin global se répète à l’identique à chaque trait pointillé — c’est pourquoi l’octave fusionne presque en un seul son.","3,2":"<strong>Quinte juste (3 : 2) :</strong> Pendant que la fondamentale trace 2 longues ondes vertes, l’aigu dessine exactement <strong>3 ondes orange</strong>. Elles retombent proprement ensemble toutes les 2 ondes — stable, ouvert et puissant.","4,3":"<strong>Quarte juste (4 : 3) :</strong> 3 vagues vertes rencontrent pile 4 vagues orange, puis tout le motif redémarre synchronisé à zéro.","5,4":"<strong>Tierce majeure (5 : 4) :</strong> 4 cycles verts croisent 5 cycles orange. Sur la piste 3 se forme une courbe douce et ronde — la chaleur des accords majeurs.","6,5":"<strong>Tierce mineure (6 : 5) :</strong> 5 vagues vertes contre 6 orange : un peu plus serré que la tierce majeure, c’est ce léger mouvement d’onde qui donne au mineur sa couleur émouvante.","5,3":"<strong>Sixte majeure (5 : 3) :</strong> Rapport 1,67 : 1 — le renversement de la tierce mineure. Large, chantant et agréablement posé.","45,32":"<strong>Triton (45 : 32) :</strong> Les sommets orange refusent de s’aligner sur la grille verte — observe la piste 3 : une courbe en dents de scie pleine de tension !","16,15":"<strong>Seconde mineure (16 : 15) :</strong> Les deux ondes ont presque la même vitesse, mais glissent peu à peu en décalage — créant ces « ventres » épais puis fins sur la piste 3 (battement)."};
const PHYSICS_OVERTONES_FR = [{"num":1,"note":"Do2","ratio":"1× · Fondam.","freq":65.41,"special":false},{"num":2,"note":"Do3","ratio":"2× · Octave","freq":130.82,"special":false},{"num":3,"note":"Sol3","ratio":"3× · Quinte j.","freq":196.23,"special":false},{"num":4,"note":"Do4","ratio":"4× · 2e Octave","freq":261.64,"special":false},{"num":5,"note":"Mi4","ratio":"5× · 3ce maj.","freq":327.05,"special":false},{"num":6,"note":"Sol4","ratio":"6× · Quinte j.","freq":392.46,"special":false},{"num":7,"note":"~Sib4*","ratio":"7× · 7e nat.","freq":457.87,"special":true},{"num":8,"note":"Do5","ratio":"8× · 3e Octave","freq":523.28,"special":false},{"num":9,"note":"Ré5","ratio":"9× · 2de maj.","freq":588.69,"special":false},{"num":10,"note":"Mi5","ratio":"10× · 3ce maj.","freq":654.1,"special":false},{"num":11,"note":"~Fa5/Fa#*","ratio":"11× · Fa cor","freq":719.51,"special":true},{"num":12,"note":"Sol5","ratio":"12× · Quinte j.","freq":784.92,"special":false}];
const CATEGORY_HELP_GUIDES_FR = {"cadence":{"tagClass":"tag-sage","tag":"Mode d’emploi • Cadences","title":"Comment fonctionne l’entraînement aux cadences","lead":"Au lieu de deviner des accords hors contexte, tu écoutes une progression complète sur quatre mesures — en <strong>Majeur</strong> et en <strong>Mineur</strong> — et identifies la fonction manquante au point d’interrogation. Tu travailles aussi les types de cadences, les modulations, les progressions jazz et les dictées.","sections":"\n      <h3>Trouver l’accord manquant (majeur &amp; mineur)</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Majeur • Cible : Mesure 4</h5>\n          <p>Les mesures 1 à 3 installent la tonalité majeure. Écoute les quatre accords et choisis l’harmonie manquante pour la <strong>mesure 4</strong>.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Majeur • Mesure aléatoire (1–4)</h5>\n          <p>Le point d’interrogation se déplace sur les mesures 1 à 4. Même si la mesure 1 est masquée, un repère visuel de Tonique (<strong>I</strong>) reste affiché.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Mineur • Cible : Mesure 4</h5>\n          <p>Les mêmes exercices en vraies tonalités mineures (ex. <code>i–iv–V</code>) : écoute trois mesures de contexte et identifie la 4e fonction.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Mineur • Mesure aléatoire (1–4)</h5>\n          <p>La mesure cachée varie de 1 à 4 ; au moins une Tonique mineure (<strong>i</strong>) reste visible à l’écran pour orienter l’oreille.</p>\n        </div>\n      </div>\n\n      <h3>Niveaux de difficulté (majeur &amp; mineur)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1 – Bases (I–V / i–V) :</strong> Les quatre piliers essentiels : <code>I, IV, V, vi</code> en majeur ou <code>i, iv, V, VI</code> en mineur.</li>\n        <li><strong>Niveau 2 – Diatonique (ii–vi / ii°–VII) :</strong> D’autres accords de la tonalité (majeur avec <code>ii</code> &amp; <code>iii</code> ; mineur avec <code>ii°, III, v, V, VII</code>).</li>\n        <li><strong>Niveau 3 – Enrichi (V/V / N6) :</strong> Introduit <code>V7</code>, la dominante secondaire <code>V/V</code> ainsi que l’accord napolitain <code>N6</code> en mineur.</li>\n        <li><strong>Niveau 4 – Jazz &amp; Triton (♭II7 / iiø7) :</strong> Vocabulaire complet jusqu’à la substitution tritonique <code>♭II7</code> et le <code>ii–V</code> mineur (<code>iiø7</code>).</li>\n        <li><strong>Niveau 5 – Renversements (I⁶, I⁶₄–V, V⁶₅ …) :</strong> nommer l’accord <em>et</em> sa position : accords de sixte (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), accords de quinte et sixte (<code>ii⁶₅</code>, <code>V⁶₅</code>) et la quarte et sixte de cadence <code>I⁶₄</code> avant la dominante – à quatre voix avec une basse conduite (mineur : <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>\n      </ul>\n\n      <h3>Reconnaître les cadences</h3>\n      <p>Ici, les mesures 3 et 4 sont masquées. Tu détermines <strong>comment finit la phrase</strong>. <strong>Cadence parfaite</strong> (<code>V → I</code>, arrivée), <strong>demi-cadence</strong> (<code>… → V</code>, ouverte), <strong>cadence rompue</strong> (<code>V → vi</code> ou <code>V → VI</code>, surprise) et <strong>cadence plagale</strong> (<code>IV → I</code> ou <code>iv → i</code>, comme un « Amen »). Le niveau 1 commence par parfaite et demi-cadence, le niveau 4 mélange les quatre avec renversements et quarte et sixte de cadence. En mineur, on entend toujours la dominante majeure avec sa sensible.</p>\n\n      <h3>Reconnaître la modulation</h3>\n      <p>Quatre accords établissent la tonalité de départ. Quatre autres mènent à la nouvelle tonalité. En do majeur, la dominante mène à sol majeur, la sous-dominante à fa majeur et la relative à la mineur. En la mineur, les destinations sont mi mineur, ré mineur et do majeur. Les deux derniers accords confirment la nouvelle tonique.</p>\n\n      <h3>Autres exercices</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Cadences et accords :</strong> Tu entends la tonique, puis la cadence. Trouve d’abord le type de cadence, puis les accords.</li>\n        <li><strong>Quel accord convient ?</strong> Écoute une courte mélodie et choisis un accord pour chaque mesure. « Écouter » joue aussi tes accords. Souvent, plusieurs conviennent, et après la vérification tu peux écouter un autre accompagnement.</li>\n        <li><strong>Progressions jazz :</strong> Écoute la tonique, puis la progression. Complète les accords manquants, de <code>ii–V–I</code> à la substitution tritonique.</li>\n        <li><strong>Dictée d’enchaînements d’accords :</strong> Note des enchaînements à quatre voix. Au début, les symboles suffisent. Plus tard s’ajoutent le renversement, la basse et la voix supérieure.</li>\n      </ul>\n\n      <h3>Degrés ou fonctions ?</h3>\n      <p>Au-dessus de la liste des niveaux (ou dans les réglages sous « Notation des accords »), tu passes des chiffres romains (<code>I – IV – V</code>) aux symboles de fonction allemands (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, en mineur <code>t – s – D</code>). Un chiffre en indice indique la basse (<code>T₃</code> = tierce à la basse). Ta progression reste la même.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Commandes, Écoute seule &amp; Examen</h4>\n        <p>En haut de la scène, règle <strong>Tonalité</strong> et <strong>Tempo (BPM)</strong>. En dessous, <strong>Tonique (I)</strong> / <strong>Tonique (i)</strong> et <strong>Réécouter l’accord</strong> ancrent ton oreille ; le bouton <strong>Boucle</strong> répète en continu et <strong>Écoute seule</strong> déroule les exercices avec révélation automatique. Après une erreur, <strong>Ton choix</strong> et <strong>Recherché</strong> font entendre les deux accords, et <strong>Écouter la basse</strong> ne joue que la basse. À l’<strong>Examen de catégorie</strong>, tu as un seul essai par question.</p>\n      </div>\n    "},"interval":{"tagClass":"tag-peach","tag":"Mode d’emploi • Intervalles","title":"Comment fonctionne l’entraînement aux intervalles","lead":"Affûte ton oreille sur des écarts purs à deux notes — mélodiques ascendants, mélodiques descendants, harmoniques simultanés et sur nappe de cordes. Les intervalles mélodiques partent d’abord toujours du Do ; avec un peu de pratique, la note de départ varie. Sur nappe, elle change à chaque question, toujours dans un registre médium clair. (Pour les accords &amp; renversements, rends-toi dans le module <strong>Accords</strong> !)","sections":"\n      <h3>Écouter les intervalles</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-peach\">\n          <h5>Intervalles mélodiques (Ascendants)</h5>\n          <p>Deux hauteurs se succèdent vers l’aigu : la mesure 1 donne la note de départ (<code>Fa3–Mi4</code>), la mesure 2 t’invite à nommer le saut ascendant.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Intervalles mélodiques (Descendants)</h5>\n          <p>Deux hauteurs descendent l’une après l’autre : la mesure 1 part d’une note aiguë (<code>Fa♯4–Fa5</code>), la mesure 2 demande la chute descendante — un grand classique de formation auditive ! On mesure à partir de la note supérieure. Majeur et mineur désignent ici la taille des intervalles, pas la tonalité : une tierce majeure sous Do, c’est La♭.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Intervalles harmoniques</h5>\n          <p>Les deux notes résonnent ensemble. Écoute la fusion ou les battements — une fois résolues, les cartes affichent les deux hauteurs (ex. <code>Do4 + Sol4</code> / <code>C4 + G4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Intervalles sur nappe de fondamentale (Cordes ➔ Piano)</h5>\n          <p>Une chaleureuse <strong>nappe de cordes</strong> tient la fondamentale en continu. Après un bref délai, le <strong>piano</strong> joue la note cible par-dessus — avec deux curseurs dédiés (<strong>Bourdon (tonique)</strong> à 50 % par défaut et <strong>Intervalle</strong>) pour ajuster la balance à tout moment.</p>\n        </div>\n      </div>\n\n      <h3>Autres exercices</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Intonation :</strong> Une deuxième note résonne au-dessus d’une note tenue. Est-elle trop basse, juste ou trop haute ?</li>\n        <li><strong>Lire les intervalles :</strong> Deux notes apparaissent sur la portée. Choisis l’intervalle correspondant.</li>\n        <li><strong>Chanter les intervalles :</strong> La note de départ résonne et tu chantes l’intervalle affiché. Lauscher écoute par le micro.</li>\n        <li><strong>Jouer les intervalles :</strong> Joue l’intervalle affiché sur ton clavier ou sur le clavier à l’écran.</li>\n      </ul>\n\n      <h3>Niveaux : Majeur, Mineur, Étendue, Chromatique &amp; Mode libre</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Débutant (Niveau 1 en majeur / Mineur 1) :</strong> Quatre repères d’arpège : Unisson (<code>P1</code>), Tierce majeure (<code>M3</code>) ou Tierce mineure (<code>m3</code>), Quinte juste (<code>P5</code>) et Octave (<code>P8</code>).</li>\n        <li><strong>Moitié inférieure 1–4 (Niveau 2 en majeur / Mineur 2) :</strong> Le tétracorde inférieur (4 intervalles) : Unisson (<code>P1</code>), Seconde majeure (<code>M2</code>), Tierce majeure ou mineure (<code>M3</code> / <code>m3</code>) et Quarte juste (<code>P4</code>).</li>\n        <li><strong>Moitié supérieure 5–8 (Niveau 3 en majeur / Mineur 3) :</strong> Le tétracorde supérieur (4 intervalles) : Quinte juste (<code>P5</code>), Sixte majeure ou mineure (<code>M6</code> / <code>m6</code>), Septième majeure ou mineure (<code>M7</code> / <code>m7</code>) et Octave (<code>P8</code>).</li>\n        <li><strong>Tous les intervalles 1–8 (Niveau 4 en majeur / Mineur 4) :</strong> Les 8 intervalles diatoniques de l’Unisson à l’Octave en majeur ou en mineur naturel.</li>\n        <li><strong>Par étendue :</strong> Des sélections fixes sans unisson, comme dans beaucoup d’examens : d’abord jusqu’à la quinte, puis jusqu’à l’octave, enfin avec le triton.</li>\n        <li><strong>Niveau 5 – Chromatique :</strong> Les 15 intervalles de l’Unisson à la Neuvième majeure (<code>M9</code>), dont tous les intervalles mineurs et le Triton (<code>TT</code>).</li>\n        <li><strong>Tonalité &amp; modes libres (Entraînement sur mesure) :</strong> Choisis une <strong>Tonique fixe</strong> (<code>Do</code> à <code>Si</code>) ou <strong>Aléatoire</strong>, une <strong>Gamme ou un mode</strong> (<em>Majeur/Ionien</em>, <em>Mineur naturel/harmonique/mélodique</em>, <em>Dorien</em>, <em>Phrygien</em>, <em>Lydien</em>, <em>Mixolydien</em>, <em>Locrien</em>, <em>Chromatique</em>), l’<strong>Étendue</strong> (<em>Débutant</em>, <em>1–4</em>, <em>5–8</em>, <em>1–8</em>) ou active chaque intervalle individuellement — sur la page de catégorie comme en direct via le badge en haut à droite.</li>\n      </ul>\n\n      <h3>Comprendre la notation abrégée des intervalles</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Lettre = Nature (juste, majeure, mineure), Chiffre = Degré (<code>1</code>–<code>9</code>) :</strong> Le chiffre compte les noms de notes depuis le point de départ (<code>1</code> = Unisson, <code>2</code> = Seconde, <code>3</code> = Tierce … jusqu’à <code>9</code> = Neuvième), tandis que la lettre précise le nombre exact de demi-tons.</li>\n        <li><strong><code>P</code> = Juste (<em>Perfect</em>) :</strong> Concerne l’Unisson (<code>P1</code>), la Quarte (<code>P4</code>), la Quinte (<code>P5</code>) et l’Octave (<code>P8</code>). Ces intervalles n’ont pas de variante majeure/mineure — uniquement leur forme « juste ».</li>\n        <li><strong><code>M</code> &amp; <code>m</code> (International) ou <code>G</code> &amp; <code>k</code> (Allemand) :</strong> Utilisés pour les 2des (<code>2</code>), 3ces (<code>3</code>), 6tes (<code>6</code>), 7es (<code>7</code>) et 9es (<code>9</code>) :<br>\n          – <strong><code>M</code> majuscule</strong> (<em>Major</em>, en allemand <strong><code>G</code></strong> = <em>Groß</em>) désigne l’intervalle majeur, plus large et lumineux (ex. <code>M3</code> / <code>G3</code> = Tierce majeure, 4 demi-tons).<br>\n          – <strong><code>m</code> minuscule</strong> (<em>minor</em>, en allemand <strong><code>k</code></strong> = <em>klein</em>) est toujours <strong>plus serré d’un demi-ton</strong>, plus intime ou tendu (ex. <code>m3</code> / <code>k3</code> = Tierce mineure, 3 demi-tons). Fais bien attention à la casse entre <code>m</code> et <code>M</code> — leurs sonorités sont très distinctes !</li>\n        <li><strong><code>TT</code> = Triton :</strong> Le point médian électrique à 6 demi-tons, exactement entre <code>P4</code> et <code>P5</code>.</li>\n      </ul>\n      <p><em>Changer d’abréviations :</em> Tu peux basculer à tout moment entre <strong>International (P / M / m)</strong> et <strong>Allemand (P / G / k)</strong> dans <strong>Paramètres → Notation musicale → Noms des intervalles</strong>.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Chanter, comparer &amp; examen</h4>\n        <p>En haut, le bouton <strong>Chanter</strong> (avec <em>Pause fredonnée</em> en option) aide ta voix à ressentir l’écart. En bas, <strong>Note de départ</strong> rejoue la note initiale ; après une erreur, <strong>Ton choix</strong> et <strong>Recherché</strong> rejouent les deux intervalles depuis cette même note et dans la même direction. Utilise <strong>Boucle</strong> pour répéter sans fin (ou active <strong>Suivant auto</strong> dans les Paramètres), <strong>Écoute seule</strong> pour réviser passivement, et passe l’<strong>Examen de la catégorie</strong> en majeur, en mineur, dans les deux mélangés, en chromatique, par étendue ou dans ta tonalité libre.</p>\n      </div>\n    "},"chords":{"tagClass":"tag-sage","tag":"Mode d’emploi • Accords","title":"Comment fonctionne l’entraînement aux accords","lead":"Développe une reconnaissance instantanée des couleurs d’accords — égrenés note après note (arpèges ascendants ou descendants) ou plaqués d’un bloc — et repère quelle note de l’accord tient la basse dans les renversements.","sections":"\n      <h3>Les exercices</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Arpège d’accord (Ascendant ↗)</h5>\n          <p>Les notes de l’accord résonnent du grave à l’aigu afin de suivre clairement chaque tierce, quinte et septième — une fois trouvé, l’application réunit les notes en un accord plaqué complet.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Arpège d’accord (Descendant ↘)</h5>\n          <p>L’accord se déroule de la note la plus aiguë vers la basse. Idéal pour ne pas dépendre du sens d’écoute habituel — après ta réponse, l’accord simultané révèle l’harmonie d’ensemble.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Accords (Simultanés)</h5>\n          <p>Trois à cinq notes sonnent d’un seul coup. Écoute la clarté ou la tension globale — une carte résolue se déploie en arpège ascendant en affichant toutes ses notes (ex. <code>Do4 · Mi4 · Sol4 · Si4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Renversements d’accords</h5>\n          <p>Identifie quelle note tient la voix de basse tout en bas : <code>Basse : 1</code> (État fondamental), <code>Basse : 3</code> (1er renversement), <code>Basse : 5</code> (2e renversement) ou <code>Basse : 7</code> (3e renversement). La basse reste centrée dans un médium stable pour que tu juges la couleur de l’empilement plutôt que la hauteur absolue.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Type d’accord + renversement</h5>\n          <p>Détermine les deux à la fois : touche le type d’accord et le renversement dans l’ordre de ton choix – la réponse est évaluée dès que les deux sont choisis. Les paires impossibles comme une triade au 3e renversement sont bloquées ; après une erreur, la partie juste reste sélectionnée.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Voicings de jazz</h5>\n          <p>Repère la tierce, la septième et les tensions dans des positions variées et trouve le type d’accord.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Jouer des accords</h5>\n          <p>Joue l’accord affiché sur ton clavier ou sur le clavier à l’écran, plus tard aussi avec des renversements et des accords de septième.</p>\n        </div>\n      </div>\n\n      <h3>Difficulté – Nature des accords</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Initiation – Majeur ou mineur :</strong> Seulement ces deux couleurs, claire ou douce. Idéal avant l’arrivée du diminué et de l’augmenté.</li>\n        <li><strong>Niveau 1 – Triades de base :</strong> Les quatre triades essentielles : Majeur (<code>maj</code>), Mineur (<code>m</code>), Diminué (<code>dim</code>) et Augmenté (<code>aug</code>).</li>\n        <li><strong>Niveau 2 – 7es &amp; Sus :</strong> Ajoute Quarte suspendue (<code>sus4</code>), Septième de dominante (<code>7</code>), Septième majeure (<code>maj7</code>) et Mineure 7 (<code>m7</code>).</li>\n        <li><strong>Niveau 3 – 7es enrichies :</strong> Ajoute <code>sus2</code>, Demi-diminué (<code>m7♭5</code>), Diminué 7 (<code>°7</code>) et Mineur-Majeur 7 (<code>m(maj7)</code>).</li>\n        <li><strong>Niveau 4 – Jazz &amp; Tensions :</strong> Les 15 couleurs d’accords, y compris les extensions jazz comme <code>maj9</code>, <code>7♭9</code> et <code>7♯9</code>.</li>\n        <li><strong>Niveau 5 – Type examen à quatre voix :</strong> majeur, mineur, augmenté, <code>7</code>, <code>maj7</code>, <code>m7</code>, <code>°7</code> ainsi que majeur et mineur avec sixte ajoutée (<code>6</code>, <code>m6</code>) – état fondamental, à quatre voix en position serrée entre sol2 et do5.</li>\n      </ul>\n\n      <h3>Difficulté – Renversements</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1 – Triade majeure (3) :</strong> État fondamental (<code>Basse : 1</code>), 1er renversement (<code>Basse : 3</code>) et 2e renversement (<code>Basse : 5</code>).</li>\n        <li><strong>Niveau 2 – Majeur &amp; Mineur (3) :</strong> Les trois positions de triades mélangées entre accords majeurs lumineux et mineurs profonds.</li>\n        <li><strong>Niveau 3 – Accords de 7e (4) :</strong> Accords à quatre sons (<code>7</code>, <code>maj7</code>, <code>m7</code>) introduisant le 3e renversement avec la septième à la basse (<code>Basse : 7</code>).</li>\n        <li><strong>Niveau 4 – Majeur, mineur &amp; diminué (3) :</strong> désormais avec la triade diminuée. L’accord augmenté est volontairement exclu : ses renversements sonnent comme d’autres accords augmentés à l’état fondamental.</li>\n        <li><strong>Niveau 5 – À quatre voix, position serrée :</strong> basse et trois voix supérieures dans une octave ; la note de basse est doublée.</li>\n        <li><strong>Niveau 6 – À quatre voix, position large :</strong> les voix supérieures s’étendent sur plus d’une octave – comme dans l’écriture chorale.</li>\n      </ul>\n\n      <h3>Difficulté – Type d’accord + renversement</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1 – Triades :</strong> majeur, mineur et diminué à l’état fondamental, au 1er ou au 2e renversement.</li>\n        <li><strong>Niveau 2 – Triades à quatre voix :</strong> les mêmes accords en position serrée et large.</li>\n        <li><strong>Niveau 3 – Accords de septième :</strong> <code>7</code>, <code>maj7</code>, <code>m7</code> et <code>ø7</code>, 3e renversement compris.</li>\n        <li><strong>Niveau 4 – Triades &amp; accords de 7e :</strong> les sept types d’accords mélangés, en position serrée et large.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Conseils d’entraînement</h4>\n        <p><strong>Fondamentale</strong> rejoue la fondamentale de l’accord à tout moment ; après une erreur, <strong>Ton choix</strong> et <strong>Recherché</strong> rejouent les deux accords sur la même fondamentale, et dans les renversements <strong>Écouter la basse</strong> isole la note la plus grave. Active aussi <strong>Boucle</strong>, <strong>Écoute seule</strong> et l’<strong>Examen</strong>.</p>\n      </div>\n    "},"melody":{"tagClass":"tag-lilac","tag":"Mode d’emploi • Mélodies","title":"Comment fonctionne l’entraînement mélodique","lead":"Associe ton oreille de solfège au sens du rythme directement sur la portée : après une courte cadence et une mesure de décompte, tu entends une phrase et la résous note par note. D’autres exercices servent à comparer, à repérer une voix et à chanter.","sections":"\n      <h3>Résoudre les mélodies à l’oreille</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Cadence, décompte &amp; vraie portée musicale :</strong> Une progression d’ancrage (<code>I – vi – IV – V</code> en majeur, <code>i – VI – iv – V</code> en mineur) fixe la tonalité, suivie d’une mesure de décompte et d’une courte phrase affichée directement sur la portée.</li>\n        <li><strong>2. Styles au choix :</strong> Sur la page de sélection, choisis <strong>Mélodie rythmée</strong> (les durées s’affichent déjà sur la portée pour se concentrer sur la hauteur), <strong>Dictée combinée</strong> (trouve la hauteur au clavier <em>et</em> la valeur rythmique <code>1/8</code>, <code>1/4</code>, <code>1/4.</code>, <code>1/2</code> en dessous dans n’importe quel ordre) ou <strong>Régulier (Bases)</strong> (des blanches régulières pour démarrer).</li>\n        <li><strong>3. Résolution pas à pas sur la portée :</strong> Dès qu’une note est validée, son nom (<code>Do–Ti</code> ou chiffre de degré <code>1–7</code>) apparaît sous la portée et le curseur passe au point d’interrogation suivant.</li>\n        <li><strong>4. Réécouter &amp; toucher les notes directement :</strong> Touche <strong>▶ Écouter</strong> pour réentendre toute la phrase sans perdre ta progression. <strong>Réécouter</strong> (ou un appui direct sur une note déjà résolue ou active sur la portée) isole cette note avec un court repère rythmique.</li>\n      </ul>\n\n      <h3>Niveaux, tonalités &amp; commandes</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1 – Do–Fa :</strong> Phrases courtes issues du tétracorde inférieur (<code>Do, Re, Mi, Fa</code>).</li>\n        <li><strong>Niveau 2 – Sol–Do :</strong> Phrases courtes sur la moitié supérieure (<code>Sol, La, Ti, Do</code>).</li>\n        <li><strong>Niveau 3 – Tonalité complète :</strong> Les sept degrés (<code>Do</code> à <code>Do</code>).</li>\n        <li><strong>Niveau 4 – Mineur harmonique :</strong> La gamme mineure dont le 7e degré, haussé, devient sensible (<code>Ti</code>).</li>\n        <li><strong>Niveaux 5 &amp; 6 – Phrases longues :</strong> Plus de notes et des sauts d’accord, d’abord en majeur, puis en mineur harmonique.</li>\n        <li><strong>Tonalité et étendue :</strong> Au-dessus de la liste des niveaux, choisis <strong>Do majeur / Do mineur</strong> ou <strong>Tonalités aléatoires</strong>, puis <strong>1 octave</strong> ou <strong>Plusieurs octaves</strong>. La progression compte séparément pour chaque combinaison. « Déjà travaillé » indique à chaque niveau les autres combinaisons que tu connais déjà.</li>\n        <li><strong>Aides :</strong> En haut, règle <strong>Tonalité</strong>, <strong>Pulsation : Oui/Non</strong> et <strong>Tempo (BPM)</strong> ; en bas se trouvent <strong>Tonique (Do)</strong>, <strong>Suivant auto</strong> (à gauche), <strong>Écoute seule</strong> et l’<strong>Examen de catégorie</strong>.</li>\n      </ul>\n\n      <h3>Comparaison et caractéristiques</h3>\n      <p><strong>Repérer le changement :</strong> Compare A et B. Au niveau 3, chaque mesure compte deux temps. Au niveau 5, tu entends une seule version. Compte depuis la gauche pour trouver la fausse note sur la partition.</p>\n      <p><strong>Caractéristiques musicales :</strong> Le volume augmente-t-il ou diminue-t-il ? Écoute les silences pour distinguer l’articulation et l’intervalle entre les attaques pour le tempo. La tierce au-dessus de la note finale aide à distinguer majeur et mineur.</p>\n\n      <h3>Plusieurs voix, jazz et chant</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Repérer une voix :</strong> Plusieurs voix résonnent ensemble. Choisis la partition de la voix demandée.</li>\n        <li><strong>Deux questions d’écoute :</strong> Écoute une phrase et réponds aux deux questions avant de vérifier.</li>\n        <li><strong>Phrases jazz :</strong> De courts motifs de jazz : les reconnaître, les compléter, puis les écrire en dictée swing.</li>\n        <li><strong>Rechanter une voix :</strong> Écoute plusieurs voix, puis chante sans accompagnement celle qui est demandée. Seule la suite des notes compte.</li>\n        <li><strong>Chanter les mélodies :</strong> Lauscher joue une courte mélodie et tu la chantes à ton tour. Le micro te donne un retour sur chaque note.</li>\n      </ul>\n    "},"solfege":{"tagClass":"tag-sage","tag":"Mode d’emploi • Solfège","title":"Comment fonctionne le solfège relatif (Do mobile)","lead":"Le solfège relatif (Movable-Do) forge l’oreille relative en majeur comme en mineur : tu apprends à reconnaître chaque degré (Do–Ti, Do–Re–Me–Fa–Sol–Le–Te ou chiffres) grâce à sa tension caractéristique au sein de la tonalité.","sections":"\n      <h3>Déroulement de chaque question</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Cadence de contexte :</strong> Une courte progression accorde proprement ton oreille sur le centre tonal — <code>I – vi – IV – V</code> en majeur ou <code>i – VI – iv – V</code> en mineur.</li>\n        <li><strong>2. Note cible :</strong> Après un instant, tu entends un seul degré isolé issu de l’étendue active.</li>\n        <li><strong>3. Répondre au clavier :</strong> Seules les touches actives affichent leur repère (majeur : <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, mineur : <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em> ou les <em>chiffres</em> en option), encadrées d’une touche de marge ; les autres touches restent atténuées.</li>\n        <li><strong>4. Erreurs silencieuses &amp; Résolution naturelle :</strong> Une mauvaise touche clignote discrètement, sans son, afin de préserver ta mémoire tonale. La bonne touche s’illumine et joue sa résolution vers la tonique (<code>Do–Fa</code> vers le bas, <code>Sol–Ti/Te</code> vers le haut).</li>\n      </ul>\n\n      <h3>Chanter les degrés</h3>\n      <p>Ici, c’est toi qui chantes : après la cadence, un degré s’affiche et tu le chantes. Lauscher écoute par le micro.</p>\n\n      <h3>Majeur, Mineur &amp; Tonalité libre (progression)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveaux 1 &amp; 2 – Moitiés de gamme (4 notes) :</strong> Démarrage en douceur sur 4 touches actives : moitié basse <code>Do–Fa</code> puis moitié haute <code>Sol–Do</code> en <code>Do majeur</code> ou <code>Do mineur</code> fixe.</li>\n        <li><strong>Niveaux 3 &amp; 4 – Gamme complète (1 octave) :</strong> Les 7 degrés en <code>Do majeur</code> / <code>Do mineur</code> (Niveau 3) ou dans une tonalité aléatoire fixe pour la session (Niveau 4).</li>\n        <li><strong>Niveaux 5 &amp; 6 – Multi-octaves :</strong> Les degrés sautent dans les octaves graves ou aiguës — en <code>Do majeur</code> / <code>Do mineur</code> fixe (Niveau 5) ou dans une tonalité aléatoire fixe (Niveau 6).</li>\n        <li><strong>Niveaux 7 &amp; 8 – Modulations :</strong> Chaque bonne réponse change de tonalité — d’abord sur 1 octave (Niveau 7), puis sur plusieurs octaves (Niveau 8).</li>\n        <li><strong>Majeur &amp; Mineur en miroir :</strong> Tous les niveaux existent à l’identique en majeur et en mineur naturel.</li>\n        <li><strong>Tonalité libre (Majeur &amp; Mineur) :</strong> Choisis mode (majeur/mineur), tonalité (les 12 ou aléatoire), étendue (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>Gamme complète</code>) et octave — avant de lancer ou à tout moment via le badge cliquable en haut à droite de l’exercice.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Aides, Chanter, Étiquettes &amp; Examen</h4>\n        <p>En haut, <strong>Chanter</strong> (avec <em>Pause fredonnée</em> en option) t’invite à chanter jusqu’au Do / 1, à côté du réglage <strong>Tempo (BPM)</strong>. Au-dessus du clavier se trouvent le <strong>badge de tonalité</strong> (joue l’accord tonique majeur ou mineur), <strong>Tonique (Do)</strong> et <strong>Réécouter</strong>. En bas, le bouton <strong>Boucle</strong> répète la note toutes les 3 secondes, et <strong>Écoute seule</strong> résout automatiquement. Bascule entre <strong>Syllabes</strong> et <strong>Chiffres</strong> (<code>1–7</code> / <code>♭3, ♭6, ♭7</code>) ou <strong>Suivant auto</strong> dans les <strong>Paramètres</strong> — et passe l’<strong>Examen de la catégorie</strong> (Majeur, Mineur, Moitiés, Majeur &amp; Mineur alternés ou Tonalité libre).</p>\n      </div>\n    "},"rhythm":{"tagClass":"tag-sage","tag":"Mode d’emploi • Rythme","title":"Comment fonctionne l’entraînement rythmique","lead":"Travaille la pulsation et la mesure, la dictée rythmique, la frappe d’oreille &amp; à vue et le timing du groove, sur une portée à une ligne et au tempo de ton choix (BPM).","sections":"\n      <h3>Les exercices en un coup d’œil</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Chiffrage &amp; Mesure :</strong> Écoute deux mesures de percussion (Temps <code>1</code> accentué) et distingue <code>4/4</code> &amp; <code>3/4</code> (Niveau 1), <code>2/4</code> &amp; <code>6/8</code> (Niveau 2) et les mesures impaires <code>5/4</code> &amp; <code>7/8</code> (Niveau 3). <strong>Pulsation noire</strong> donne le repère neutre à tout moment.</li>\n        <li><strong>Dictée rythmique :</strong> Après une mesure de décompte, un rythme est joué aux claves. Jusqu’au niveau 4, tu résous un motif temps par temps : noires, croches et silences, puis contretemps et triolets, enfin doubles croches et syncopes. À partir du niveau 5, tu entends plusieurs mesures et choisis la bonne notation pour chacune. <strong>Métronome (1–4)</strong>, <strong>Rejouer le temps</strong> ou <strong>Rejouer la mesure</strong> et <strong>Suivant auto</strong> t’aident.</li>\n        <li><strong>Pulsation et écho :</strong> Tape la pulsation jusqu’à ce que toutes les cases soient remplies. Plus tard, tu trouves aussi la mesure ou reproduis deux mesures.</li>\n        <li><strong>Reproduire un rythme :</strong> Lauscher joue le décompte et le modèle, puis tu reproduis le rythme sur le <strong>pad</strong> (ou avec <code>Espace</code>). Le <strong>clic</strong> et <strong>Écouter le rythme</strong> t’aident ; au niveau 4 (<em>Mode aveugle</em>), le clic se tait pendant ton tour.</li>\n        <li><strong>Taper des rythmes à vue :</strong> Ici, rien n’est joué avant. Lis le rythme directement sur la portée et tape-le avec le métronome après une mesure de décompte (niveau 4 : <em>sans métronome</em>).</li>\n        <li><strong>Chronologie :</strong> Après avoir tapé, tu vois pour chaque frappe si elle était <code>exact</code>, <code>juste</code>, <code>manqué</code> ou <code>en trop</code>.</li>\n        <li><strong>Groove, Accents &amp; Micro-Timing :</strong> Niveau 1 : <em>Styles de groove</em> (marche, backbeat, syncope, swing, 3 pour 2) ; Niveau 2 : <em>Accent de cloche</em> en contretemps (<code>1</code>–<code>4+</code>) ; Niveau 3 : <em>Micro-timing (±55 ms)</em> et Niveau 4 : <em>Micro-timing Pro (±28 ms)</em> (en avance, dans le pocket ou laid-back).</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Conseils &amp; Examen de catégorie</h4>\n        <p>Démarre <strong>Reproduire un rythme</strong> avec le <strong>Clic activé</strong> vers 80–95 BPM et active <strong>Suivant auto</strong> en bas à gauche si souhaité. Une fois ta pulsation solide, relève le défi du <strong>Mode aveugle</strong>, de la <strong>lecture rythmique sans métronome</strong>, de l’<strong>Écoute seule</strong> ou de l’<strong>Examen</strong>.</p>\n      </div>\n    "},"production":{"tagClass":"tag-lilac","tag":"Mode d’emploi • Production & Mixage","title":"Comment fonctionne l’entraînement Production & Mixage","lead":"Affûte ton oreille de studio des bases jusqu’au mix de groupe : ondes sinusoïdales isolées et EQ sur bruit rose, plus placement panoramique, boost/cut EQ, équilibre des volumes, profondeur de réverb et compression sur de vrais grooves multipistes.","sections":"\n      <h3>Les exercices</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Reconnaître les fréquences (onde sinusoïdale) :</strong> Écoute une onde sinusoïdale à niveau égalisé des sub-graves (<code>63 Hz</code>) jusqu’à l’air des aigus (<code>12 kHz</code>) sur <strong>5 bandes principales</strong>, <strong>8 bandes d’octave</strong> ou <strong>12 bandes</strong> et identifie-la. Touche <strong>« Réf. : 1 kHz »</strong> à tout moment pour recalibrer ton oreille.</li>\n        <li><strong>Boost EQ dans du bruit rose :</strong> En <strong>entraînement libre</strong>, un bruit rose continu démarre aussitôt avec le boost EQ cible actif (Niveau 1 : EQ large <code>+10 dB / Q 1,6</code>, Niveau 2 : EQ d’octave <code>+8,5 dB / Q 2,6</code>, Niveau 3 : Chirurgical <code>+7 dB / Q 4,2</code>). Passe en douceur au son brut à tout moment via la carte supérieure <strong>Neutre</strong> ou le bouton <strong>« Écouter neutre »</strong>. En mode <strong>Écoute seule</strong>, l’app joue d’abord un bref <em>bruit neutre</em>, puis plus longuement le <em>boost EQ</em> avant d’afficher automatiquement la bande.</li>\n        <li><strong>Image stéréo &amp; Panorama :</strong> Écoute de courts arrangements multipistes (<em>Soul-Funk, Pop acoustique, Jazz-Bossa, Chamber-Pop</em>) et situe l’instrument demandé de gauche à droite : le <strong>Niveau 1</strong> propose <strong>5 zones</strong> (<code>L 100 %</code> à <code>R 100 %</code>), le <strong>Niveau 2</strong> affine à <strong>7 nuances</strong>, le <strong>Niveau 3</strong> offre un <strong>curseur continu</strong> (tolérance <code>±15 %</code>) et le <strong>Niveau 4</strong> te fait placer <strong>3 instruments à la fois</strong> sur la scène. La <strong>boucle continue (Loop)</strong> s’active automatiquement ; <strong>« Test G / D »</strong> vérifie l’orientation de ton casque et, après résolution, la <strong>scène en demi-cercle</strong> ainsi que <strong>« Mix complet » / « Solo »</strong> dévoilent tout le mix.</li>\n        <li><strong>EQ dans le mix de groupe (Boost &amp; Cut) :</strong> Repère des corrections paramétriques directement sur le bus complet du groupe ou sur une piste isolée — des <strong>5 bandes principales (+Boost)</strong> jusqu’à <strong>Boost &amp; Cut</strong>, <strong>7 bandes</strong> et <strong>Piste seule dans le mix</strong> (avec bascule A/B instantanée contre <strong>Neutre</strong> et écoute Solo après résolution).</li>\n        <li><strong>Équilibre des volumes :</strong> Estime les écarts de niveau d’un instrument sur <strong>5 ou 7 zones en dB</strong> ou, aux <strong>Niveaux 3 et 4</strong>, ajuste <strong>un ou deux faders en direct</strong> jusqu’à retrouver exactement l’équilibre de référence (tolérance <code>±1,5 dB</code>).</li>\n        <li><strong>Profondeur &amp; Espace :</strong> Perçois la troisième dimension du mix — à quel point un instrument se tient devant ou loin dans la pièce (<strong>3 ou 4 plans de profondeur</strong>), distingue les <strong>tailles de salle</strong> (<em>Sec · Petite salle · Plate · Grande salle</em>) et, au <strong>Niveau 4</strong>, étage <strong>3 instruments</strong> d’avant en arrière.</li>\n        <li><strong>Compression &amp; Dynamique :</strong> Entraîne l’écoute dynamique sans piège de volume (avec compensation automatique de gain) : repère le mix compressé en <strong>comparaison A/B</strong>, distingue le <strong>taux de compression</strong>, le <strong>temps d’attaque</strong> (<em>Rapide / doux</em> vs <em>Lent / percutant</em>) et le <strong>caractère dynamique</strong> (<em>Punchy · Doux · Pompant</em>) — avec courbe de transfert et indicateur de réduction de gain en direct une fois résolu.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Casque, protection auditive &amp; examen</h4>\n        <p>Pour <strong>Image stéréo &amp; Panorama</strong>, un <strong>casque</strong> fermé ou ouvert (ou des moniteurs studio bien placés) est idéal ; les exercices de mixage de groupe sont en plus calibrés pour rester parfaitement audibles en déplacement sur smartphone. Un limiteur de sécurité à -14 dBFS, une compensation d’isosonie autour de 2–4 kHz et des fondus doux évitent toute fatigue. Après une erreur, <strong>Pourquoi ? (avec solution)</strong>, la comparaison directe <strong>Neutre</strong> ainsi qu’un léger <strong>rehaussement focus</strong> sur l’instrument cible en stéréo t’aident à progresser. Quand tu te sens prêt, passe l’<strong>examen de la catégorie</strong> — jusqu’aux examens de mix studio <strong>Niveau 5 (EQ &amp; Balance)</strong> et <strong>Niveau 6 (Espace &amp; Dynamique)</strong>.</p>\n      </div>\n    "},"modes":{"tagClass":"tag-peach","tag":"Mode d’emploi • Gammes & Modes","title":"Comment fonctionne l’entraînement aux gammes & modes","lead":"Oublie la mémorisation abstraite : écoute chaque mode en pleine couleur musicale — sur une même fondamentale ou transposé dans d’autres tonalités, avec une nappe de cordes sur la fondamentale activable.","sections":"\n      <h3>Les exercices en un coup d’œil</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Reconnaître un mode / une gamme :</strong> Une <strong>Quinte d’ancrage</strong> neutre résonne d’abord (sans tierce), suivie de la gamme ascendante de 8 notes : 4 modes de base au Niveau 1 (<code>Ionien, Éolien, Dorien, Mixolydien</code>), les 7 en <code>Do</code> au Niveau 2, et les 7 transposés au Niveau 3.</li>\n        <li><strong>Note caractéristique &amp; Couleur :</strong> Après la quinte d’ancrage, une brève tournure isole le degré signature (<code>♯4</code> Lydien, <code>♭7</code> Mixolydien, <code>♮6</code> Dorien, <code>♭2</code> Phrygien ou sensible <code>♮7</code> du <strong>Mineur harmonique</strong>) — séparé en modes majeurs (Niveau 1), mineurs (Niveau 2) et Tous + Mineur harmonique sur fondamentales variées (Niveau 3).</li>\n        <li><strong>Cadences &amp; boucles d’accords modales :</strong> Enchaînements caractéristiques à deux ou trois accords (<code>i – IV</code> Dorien, <code>I – ♭VII</code> Mixolydien, <code>I – II</code> Lydien, <code>i – ♭II</code> Phrygien) : 4 boucles standard en <code>Do</code> (Niveau 1), puis les 6 boucles modales transposées (Niveau 2). Une boucle d’accords est ici une courte suite d’accords qui fait entendre la couleur du mode.</li>\n        <li><strong>Jouer gammes &amp; modes :</strong> Joue la gamme affichée pas à pas vers l’aigu, sur ton clavier ou sur le clavier à l’écran. Après le majeur et le mineur viennent les modes anciens, puis les mineurs harmonique et mélodique et les gammes pentatoniques.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Nappe de fondamentale, Quinte d’ancrage &amp; comparaison</h4>\n        <p>Pense parallèle plutôt que relatif : compare chaque mode sur la <strong>même fondamentale</strong>. Le bouton <strong>« Nappe de fondamentale : oui/non »</strong> ajoute une nappe de cordes continue sous le mode ; touche <strong>« Quinte d’ancrage »</strong> (ou la carte de gauche) à tout moment, et compare les deux couleurs après une erreur avec <strong>Ton choix</strong> et <strong>Recherché</strong>. <strong>Boucle</strong>, <strong>Écoute seule</strong> et l’<strong>Examen</strong> sont inclus.</p>\n      </div>\n    "},"warmup":{"tagClass":"tag-sage","tag":"Mode d’emploi • Échauffement vocal","title":"Comment fonctionne l’échauffement vocal guidé","lead":"Conçu pour les répétitions chorales, cours de chant et routines quotidiennes : choisis parmi 5 tessitures (SATB) puis lance l’un des 5 programmes guidés — avec sphère respiratoire, clavier interactif et transposition instantanée.","sections":"\n      <h3>5 programmes au choix &amp; 4 phases</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>5 programmes adaptés :</strong> Lance selon ton temps l’<strong>Échauffement complet (5 min)</strong> (4 phases, 11 exercices incluant gammes majeure et mineure), l’<strong>Échauffement express (~3 min)</strong>, <strong>Gammes (Majeur &amp; Mineur)</strong>, <strong>Arpèges &amp; Passage des registres</strong> ou <strong>Souffle choral &amp; Justesse</strong>.</li>\n        <li><strong>Phase 1 – Souffle &amp; Corps :</strong> Une sphère respiratoire sur <code>ffff / ssss</code> et de douces impulsions (<code>P – T – K</code>) éveillent le soutien abdominal sans tension laryngée.</li>\n        <li><strong>Phase 2 – Résonance &amp; Placement :</strong> Bouche fermée / trilles de lèvres (<code>Mmm / Brrr</code>) et soupirs descendants de quinte (<code>5–4–3–2–1</code>) unissent en douceur les registres.</li>\n        <li><strong>Phases 3 &amp; 4 – Gammes, Arpèges &amp; Chœur :</strong> Gammes d’octave complètes en <strong>majeur et mineur naturel, harmonique &amp; mélodique</strong> ainsi qu’arpèges modulants par demi-tons adaptés à <strong>Chœur Médium, Soprano, Alto, Ténor ou Basse</strong>, suivis du glissement vocalique (<code>Ou → Ô → A → É → I</code>) et d’un accord SATB empilé.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Contrôles en direct &amp; Clavier</h4>\n        <p>En haut, change à tout moment <strong>Tessiture (SATB)</strong>, <strong>Son d’accompagnement</strong> (Piano, Piano + Voix ou Voix) et <strong>Tempo</strong>, ou navigue entre étapes grâce aux <strong>pastilles de phase</strong>. En bas, ajuste avec <strong>« −1 / +1 demi-ton »</strong> et <strong>« Répéter »</strong>, ou joue directement des notes repères sur le <strong>clavier interactif</strong>.</p>\n      </div>\n    "},"notation":{"tagClass":"tag-sage","tag":"Mode d’emploi • Notation & Lecture de notes","title":"Comment fonctionne l’entraînement à la lecture de notes","lead":"Lis des notes, des intervalles et des accords dans différentes clés, écris-les toi-même et note ce que tu entends.","sections":"\n      <h3>Lire les notes</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Notes seules :</strong> En clés de <strong>Sol</strong>, <strong>Fa</strong>, <strong>Ut 3</strong>, <strong>Ut 4</strong>, en <strong>Mix de clés</strong> (alterne toutes les 3 notes avec annonce) ou sur la <strong>Grand portée</strong> (Sol + Fa réunies par une accolade), la bande colorée à gauche indique la note à jouer sur le clavier pour faire avancer la file.</li>\n        <li><strong>Lire des accords :</strong> Des triades et accords de septième empilés s’affichent sur la portée. Choisis la bonne <strong>tuile de symbole</strong> (ex. <code>E, Em, E7, Esus4</code>) : Niveau 1 (triades en Sol), Niveau 2 (triades en Fa), Niveau 3 (renversements sur les deux clés) et Niveau 4 (tous types &amp; septièmes).</li>\n        <li><strong>Lire les intervalles :</strong> Les notes se suivent pour un intervalle mélodique et se superposent pour un intervalle harmonique. Compte les deux notes. Dès le niveau 3, précise aussi la qualité. En mode aléatoire, la tonalité change après huit paires.</li>\n        <li><strong>Lecture avec armures :</strong> Lis des phrases entières avec l’armure en début de portée.</li>\n        <li><strong>Chant à vue :</strong> Tu entends la première note, puis tu chantes à ton propre tempo. Le micro vérifie les hauteurs.</li>\n        <li><strong>Erreurs &amp; Passer :</strong> Une mauvaise touche ou tuile est signalée comme fausse et met la file en pause, pour vérifier tranquillement la position, la clé ou le renversement. Touche <strong>Passer</strong> pour voir la réponse et continuer.</li>\n      </ul>\n\n      <h3>Écrire soi-même</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Former un intervalle :</strong> Touche la portée pour placer la deuxième note, choisis son altération et vérifie.</li>\n        <li><strong>Former un accord :</strong> Place les notes manquantes au-dessus de la basse, en position serrée. Pour modifier une note, sélectionne-la en bas.</li>\n        <li><strong>Former une gamme :</strong> Les huit notes sont déjà là. Ajoute les dièses et les bémols qui manquent, et écoute ta gamme avant de la vérifier.</li>\n      </ul>\n\n      <h3>Dictées</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Mélodie à trous :</strong> Écoute toute la mélodie, choisis un trou et place la hauteur sur la portée. Le rythme est donné.</li>\n        <li><strong>Noter le rythme :</strong> Écris librement chaque mesure sur la ligne rythmique, avec valeurs, silences, points, liaisons et triolets.</li>\n        <li><strong>Dictée mélodique (libre) :</strong> Choisis la valeur et place la hauteur sur la portée. Ici, tu écris toi-même le rythme et les notes.</li>\n        <li><strong>Dictée à deux voix :</strong> Deux voix résonnent ensemble. Au début, tu en notes une, plus tard les deux.</li>\n      </ul>\n\n      <h3>Théorie musicale et tablature</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Identifier la tonalité :</strong> Lis la tonalité d’après l’armure. Une même armure peut correspondre au majeur ou au mineur.</li>\n        <li><strong>Identifier la gamme :</strong> Les demi-tons révèlent le type.</li>\n        <li><strong>Lire la mesure :</strong> Chaque crochet indique un temps. Le 2/2 (alla breve) se bat à deux temps à la blanche, le 4/4 à quatre temps à la noire.</li>\n        <li><strong>Symboles &amp; indications :</strong> Nuances, tempo, articulation, ornements et signes de parcours comme <strong>Segno</strong> et <strong>Coda</strong>. Pour les retrouver, ouvre <strong>Signes &amp; indications</strong> dans l’espace Savoir, avec exemples sonores.</li>\n        <li><strong>Tablature :</strong> Lis chiffres et accords pour guitare et basse, place des doigtés et note des phrases à l’oreille. La tablature a ses propres modes d’emploi.</li>\n      </ul>\n\n      <h3>Niveaux &amp; Armures</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Notes seules :</strong> Niveau 1 (5 lignes &amp; 4 interlignes), Niveau 2 (<code>±2 lignes suppl.</code>), Niveau 3 (<code>±3 lignes suppl.</code>) et Niveau 4 avec dièses/bémols (<code>♯</code>/<code>♭</code>) ou <strong>bécarres (<code>♮</code>)</strong> lorsqu’une armure est active — en notation internationale ou allemande.</li>\n        <li><strong>Armures (1–6 ♯/♭) :</strong> Sélectionne une tonalité précise ou un groupe tournant (Facile, Intermédiaire, Toutes) sur la page Notation ou via <strong>Tonalité</strong> en cours d’exercice.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Commandes audio, Écoute seule &amp; Examen</h4>\n        <p>Au-dessus des réponses, <strong>Son note : Oui/Non</strong> coupe entièrement l’audio pour lire à vue en silence. En bas, <strong>▶ Écouter la note</strong> / <strong>▶ Écouter l’accord</strong> donne un repère optionnel en jeu libre — alors que dans l’<strong>Examen de catégorie</strong>, le bouton devient <strong>▶ Repère</strong> (<code>Sol4</code> / <code>Fa3</code> / <code>Do4</code>) afin de ne pas révéler la solution. À droite, <strong>Écoute seule</strong> déroule la lecture automatique selon le <strong>Tempo</strong> choisi (<em>Très lent</em> à <em>Très rapide</em>).</p>\n      </div>\n    "},"tablature":{"tagClass":"tag-sage","tag":"Mode d’emploi • Tablature","title":"Comment fonctionne « Lire des tablatures »","lead":"Une tablature te montre où poser les doigts. Ici, tu apprends à nommer la corde et la note.","sections":"\n      <h3>Déroulement d’une série</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Regarde le premier chiffre :</strong> La question porte toujours sur le premier chiffre, celui qui ressort. Les chiffres pâles viennent ensuite.</li>\n        <li><strong>2. Réponds :</strong> Au niveau 1, tu touches la corde, à partir du niveau 2 la note sur le clavier. L’octave ne compte pas.</li>\n        <li><strong>3. Écoute :</strong> Après la bonne réponse, la note sonne et la suite avance. Avec <strong>Écouter la note</strong>, tu l’entends avant de répondre.</li>\n        <li><strong>4. Erreurs :</strong> La scène te montre comment compter jusqu’à la réponse. Le même endroit revient plus tard.</li>\n      </ul>\n\n      <h3>Les quatre niveaux</h3>\n      <ul class=\"article-steps-list\">\n        <li data-tab-instrument=\"guitar\"><strong>Niveau 1, lignes et cordes :</strong> La corde e aiguë est en haut, la corde E grave en bas. La corde 1 est la plus aiguë.</li>\n        <li data-tab-instrument=\"bass\"><strong>Niveau 1, lignes et cordes :</strong> La corde G aiguë est en haut, la corde E grave en bas. La corde 1 est la plus aiguë.</li>\n        <li><strong>Niveau 2, notes jusqu’à la case 3 :</strong> Compte en montant depuis la corde à vide, chaque case est un demi-ton.</li>\n        <li><strong>Niveau 3, première position avec ♯ et ♭ :</strong> Toutes les notes jusqu’à la case 4 s’ajoutent.</li>\n        <li data-tab-instrument=\"guitar\"><strong>Niveau 4, cases 5 à 12 :</strong> La case 5 sonne comme la corde à vide suivante, plus aiguë. Sur la corde G, c’est déjà la case 4. À la case 12, on retrouve le nom de la corde.</li>\n        <li data-tab-instrument=\"bass\"><strong>Niveau 4, cases 5 à 12 :</strong> La case 5 sonne comme la corde à vide suivante, plus aiguë. À la case 12, on retrouve le nom de la corde.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>S’entraîner sans le son</h4>\n        <p>Avec <strong>Son note : Oui/Non</strong> au-dessus des réponses, tu coupes la note qui suit la réponse. <strong>Écoute seule</strong> joue les chiffres l’un après l’autre et te donne la réponse.</p>\n      </div>\n    "},"tablature-ear":{"tagClass":"tag-sage","tag":"Mode d’emploi • Tablature","title":"Comment fonctionne « Tablature à l’oreille »","lead":"Tu entends une courte phrase et tu cherches la tablature qui lui correspond. Tu repères ainsi un chiffre faux, même dans une tablature trouvée sur Internet.","sections":"\n      <h3>Déroulement d’une série</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Écoute :</strong> Touche <strong>Écouter</strong>. Les trois tablatures commencent au même endroit. <strong>Note de départ</strong> joue seulement la première note, <strong>Phrase</strong> rejoue tout.</li>\n        <li><strong>2. Compare :</strong> Cherche les endroits où les tablatures diffèrent et écoute bien à ce moment-là.</li>\n        <li><strong>3. Réponds :</strong> Touche la bonne tablature. La phrase sonne alors encore une fois et le repère avance avec elle. Touche l’écran pour continuer tout de suite.</li>\n        <li><strong>4. Erreurs :</strong> Le chiffre différent est encadré. Avec <strong>Ton choix</strong> et <strong>Recherché</strong>, tu compares les deux à l’écoute. La même phrase revient plus tard.</li>\n      </ul>\n\n      <h3>Les quatre niveaux</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1, monter ou descendre :</strong> Trois ou quatre notes. Ce qui compte, c’est où la mélodie monte et où elle descend.</li>\n        <li><strong>Niveau 2, à la case près :</strong> Cinq notes. Un chiffre est décalé d’une ou deux cases, ou deux notes sont inversées.</li>\n        <li><strong>Niveau 3, riffs en rythme :</strong> Une mesure, précédée de quatre clics discrets. Les hampes et les ligatures montrent quelles notes sont courtes.</li>\n        <li><strong>Niveau 4, trouver l’erreur :</strong> Il n’y a plus qu’une tablature, et un de ses chiffres est faux. Trouve la note qui sonne différemment. La première est toujours juste. Après une erreur, tu compares <strong>Écrit</strong> et <strong>Joué</strong>.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Trop rapide ?</h4>\n        <p>Baisse le tempo. Fredonner aide : en chantant une note, on remarque plus facilement si la suivante est plus haute ou plus basse.</p>\n      </div>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>Bien entendre les notes graves</h4>\n        <p>Mets de préférence un casque. Le haut-parleur du téléphone ne rend les notes graves de la basse que faiblement.</p>\n      </div>\n    "},"tablature-symbols":{"tagClass":"tag-lilac","tag":"Mode d’emploi • Tablature","title":"Comment fonctionnent les « Signes de jeu »","lead":"Les chiffres disent où poser les doigts. Les signes disent comment jouer la note. Ici, tu apprends les deux formes : imprimée et telle qu’on la trouve sur Internet.","sections":"\n      <h3>Déroulement d’une série</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Lis :</strong> Tantôt tu vois un signe et tu cherches sa signification, tantôt c’est l’inverse. <strong>Indice</strong> te donne un conseil.</li>\n        <li><strong>2. Réponds :</strong> Le nom du signe apparaît ensuite sur la scène et tu entends comment il sonne. Avant, les deux trahiraient la réponse.</li>\n        <li><strong>3. Erreurs :</strong> Tu apprends à quel signe correspond ton choix et tu peux réessayer. Les deux reviennent plus tard.</li>\n      </ul>\n\n      <h3>Niveau 1 : signes de base</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Corde à vide</strong> <code>0</code> : Tu joues la corde sans appuyer dessus.</li>\n        <li><strong>Note étouffée</strong> <code>x</code> : La main du manche ne fait qu’effleurer la corde. On entend un clic, sans note claire.</li>\n        <li><strong>Chiffres superposés :</strong> Toutes les notes se jouent en même temps.</li>\n        <li><strong>Hammer-on</strong> <code>5h7</code> : Tu ne joues que la première note. Pour la seconde, un doigt de la main du manche frappe la corde.</li>\n        <li><strong>Pull-off</strong> <code>7p5</code> : Tu retires le doigt, et la note plus grave sonne.</li>\n        <li><strong>Slide</strong> <code>5/7</code> et <code>7&#92;5</code> : Le doigt glisse sur la corde jusqu’au chiffre suivant, vers le haut ou vers le bas.</li>\n        <li><strong>Bend</strong> <code>7b8</code> : Tu pousses la corde sur le côté jusqu’à ce que la note monte.</li>\n        <li><strong>Vibrato</strong> <code>7~</code> : Le doigt qui appuie bouge légèrement la corde, la note ondule.</li>\n      </ul>\n\n      <h3>Niveau 2 : autres signes</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Bend d’un demi-ton</strong> <code>7b8</code> : La flèche porte ½. Tu montes d’un demi-ton, soit une case.</li>\n        <li><strong>Bend d’un ton</strong> <code>7b9</code> : La flèche porte « full ». Tu montes d’un ton entier, soit deux cases.</li>\n        <li><strong>Bend et release</strong> <code>7b9r7</code> : Tu pousses la corde, puis tu la laisses revenir.</li>\n        <li><strong>Palm mute</strong> <code>PM---</code> : Le tranchant de la main repose légèrement sur les cordes, près du chevalet. Le son est court et mat. Les tirets montrent combien de temps.</li>\n        <li><strong>Let ring</strong> <code>let ring---</code> : Les notes continuent de sonner et se chevauchent.</li>\n        <li><strong>Harmonique naturelle</strong> <code>&lt;12&gt;</code> : Tu effleures la corde juste au-dessus de la frette, sans l’enfoncer. La note est claire comme une cloche.</li>\n        <li><strong>Tapping</strong> <code>12t</code> : Un doigt de la main qui joue frappe la case.</li>\n        <li><strong>Trille</strong> <code>5tr7</code> : Tu alternes rapidement entre deux notes.</li>\n        <li><strong>Coup vers le bas</strong> <code>d</code> : Tu attaques la corde vers le bas, en direction du sol. Imprimé, le signe est carré et ouvert en bas.</li>\n        <li><strong>Coup vers le haut</strong> <code>u</code> : Tu attaques la corde vers le haut. Imprimé, le signe ressemble à un V.</li>\n        <li><strong>Chiffre entre parenthèses</strong> <code>(5)</code> : La note continue seulement de sonner, ou tu la joues doucement. La légende te dit ce qui s’applique.</li>\n      </ul>\n\n      <h3>Niveau 3 : à l’oreille</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Écoute :</strong> Toutes les réponses partent de la même frette. Écoute bien et choisis le signe qui convient.</li>\n        <li><strong>En montant :</strong> Avec le hammer-on, la seconde note monte d’un coup sans nouvelle attaque. Avec le slide, elle glisse de frette en frette. Avec le bend, elle monte sans paliers.</li>\n        <li><strong>En descendant :</strong> Tu entends une seconde attaque ? Les deux notes sont alors pincées. Avec le pull-off, la note descend d’un coup. Avec le slide, tu entends brièvement la note de la frette intermédiaire.</li>\n        <li><strong>Une note :</strong> Reste-t-elle stable, ondule-t-elle, ou monte-t-elle d’une ou de deux cases ?</li>\n        <li><strong>Compare :</strong> Après une erreur, <strong>Ton choix</strong> et <strong>Recherché</strong> jouent les deux sons.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Pas de norme fixe</h4>\n        <p>Les tablatures ne sont pas uniformes. Le même signe peut avoir un autre aspect ou un autre sens. On trouve souvent une légende au début ou à la fin, et c’est elle qui compte.</p>\n      </div>\n    "},"tablature-chords":{"tagClass":"tag-lilac","tag":"Mode d’emploi • Tablature","title":"Comment fonctionne « Accords en tablature »","lead":"Dans une tablature, un accord forme un dessin de chiffres. Ici, tu apprends à le reconnaître d’un coup d’œil, sans lire chaque chiffre un par un.","sections":"\n      <h3>Déroulement d’une série</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Regarde :</strong> Des chiffres superposés se jouent ensemble, des chiffres côte à côte l’un après l’autre. Sur une ligne sans chiffre, la corde ne sonne pas.</li>\n        <li><strong>2. Écoute si tu veux :</strong> <strong>Écouter l’accord</strong> joue l’accord. Tu entends ainsi s’il sonne majeur ou mineur.</li>\n        <li><strong>3. Réponds :</strong> Touche le bon nom. La scène indique ensuite les notes de l’accord.</li>\n        <li><strong>4. Erreurs :</strong> La scène te dit à quoi tu reconnaîtrais l’accord que tu as choisi. Avec <strong>Ton choix</strong> et <strong>Recherché</strong>, tu compares les deux à l’oreille.</li>\n      </ul>\n\n      <h3>Les quatre niveaux</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1, accords ouverts :</strong> Huit accords avec des cordes à vide, d’abord ensemble, puis note par note.</li>\n        <li><strong>Niveau 2, accords de septième :</strong> Huit accords ouverts avec une septième, qui met de la tension dans le son.</li>\n        <li><strong>Niveau 3, arpégés :</strong> Les accords des niveaux 1 et 2 en arpèges. Rassemble les chiffres en un seul accord dans ta tête.</li>\n        <li><strong>Niveau 4, barrés et power chords :</strong> Ces formes se déplacent, et le nom change avec elles. Un power chord n’a que la fondamentale et la quinte, il n’est donc ni majeur ni mineur.</li>\n      </ul>\n\n      <h3>À quoi faire attention</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Le chiffre du bas :</strong> Dans tous les accords de cet exercice, la note la plus grave est la fondamentale.</li>\n        <li><strong>Mêmes chiffres, autres cordes :</strong> E et Am ont presque le même dessin. Pour Am, il est une ligne plus haut.</li>\n        <li><strong>Majeur ou mineur :</strong> La différence tient à un seul chiffre, à une case d’écart.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Un accord, plusieurs positions</h4>\n        <p>Chaque accord peut se jouer à plusieurs endroits du manche. Aux niveaux 1 à 3, tu vois toujours la même position ; au niveau 4, certains accords apparaissent à deux endroits. Tu en trouveras d’autres sur le manche, dans « Outils ».</p>\n      </div>\n    "},"tablature-place":{"tagClass":"tag-lilac","tag":"Mode d’emploi • Tablature","title":"Comment fonctionne « Placer les doigts »","lead":"Ici, c’est toi qui places : tu lis une note ou un accord et tu touches la corde et la case sur le manche.","sections":"\n      <h3>Déroulement d’une série</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Lis :</strong> La scène nomme une note ou un accord. Le manche est orienté comme la tablature, la corde aiguë en haut.</li>\n        <li><strong>2. Place :</strong> Touche une corde et une case. Chaque note sonne. Pour les accords, une deuxième touche transforme la note en <strong>X</strong> : tu ne joues pas cette corde. La troisième vide de nouveau l’endroit. Une autre case de la même corde déplace le doigt.</li>\n        <li><strong>3. Vérifie :</strong> Les notes comptent tout de suite. Pour les accords, touche <strong>Vérifier</strong> dès que ton doigté est prêt.</li>\n        <li><strong>4. Erreurs :</strong> Seul ce qui ne convient pas est marqué. <strong>Recherché</strong> te fait alors entendre comment l’accord doit sonner. <strong>Suivant</strong> donne la solution.</li>\n      </ul>\n\n      <h3>Les cinq niveaux</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1, une note :</strong> Notes naturelles jusqu’à la case 4. Un seul endroit correct suffit, les cercles montrent ensuite les autres.</li>\n        <li><strong>Niveau 2, tous les endroits :</strong> Les douze notes, par sections jusqu’à la case 12. Ici, tu cherches chaque endroit où se trouve la note.</li>\n        <li><strong>Niveau 3, accords ouverts :</strong> Huit accords avec des cordes à vide.</li>\n        <li><strong>Niveau 4, accords de septième :</strong> Huit accords ouverts avec une septième.</li>\n        <li><strong>Niveau 5, barrés et power chords :</strong> Formes déplaçables jusqu’à la case 9, sans cordes à vide.</li>\n      </ul>\n      <p>Les niveaux 1 et 2 existent aussi pour la basse, les niveaux d’accords seulement pour la guitare.</p>\n\n      <h3>Quand un doigté compte</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Seulement les notes de l’accord :</strong> Aucune note étrangère, et aucune ne manque. Dans les accords de septième, la quinte peut manquer, comme dans le C7 habituel.</li>\n        <li><strong>Fondamentale en bas :</strong> La note la plus grave est la fondamentale.</li>\n        <li><strong>Jouable :</strong> Quatre doigts suffisent. Le doigté n’a pas besoin d’être le plus connu, et trois cordes suffisent souvent.</li>\n        <li><strong>Cordes muettes :</strong> Une corde avec un X et une corde non touchée comptent pareil, aucune ne sonne. Le X t’aide à réfléchir, mais il n’est pas obligatoire. Une corde à vide qui sonne porte le 0.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Avec le clavier</h4>\n        <p>Les flèches te déplacent sur le manche, Entrée ou Espace touche l’endroit choisi, Suppr vide la corde. Si les raccourcis clavier sont activés, un chiffre place directement cette case sur la corde actuelle.</p>\n      </div>\n    "},"tablature-dictation":{"tagClass":"tag-lilac","tag":"Mode d’emploi • Tablature","title":"Comment fonctionne « Dictée en tablature »","lead":"Tu entends une courte phrase et tu l’écris note par note en tablature. C’est exactement ce qu’il te faut pour relever tes morceaux à l’oreille.","sections":"\n      <h3>Déroulement d’une série</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Écoute :</strong> La phrase sonne tout de suite. Avec <strong>Écouter la phrase</strong>, tu la réentends autant de fois que tu veux. Un repère avance dans la tablature et montre la note qui sonne.</li>\n        <li><strong>2. Écris :</strong> Touche une corde et une case sur le manche. La note sonne, son chiffre apparaît à la place marquée dans la tablature, et c’est au tour de la place suivante.</li>\n        <li><strong>3. Compare :</strong> <strong>Ma tablature</strong> joue ce que tu as écrit jusque-là. Touche une place dans la tablature pour l’entendre et la modifier. La touche d’effacement retire une note.</li>\n        <li><strong>4. Vérifie :</strong> Rien ne compte avant <strong>Vérifier</strong>. Les notes justes reçoivent une coche et restent en place. Pour la première note fausse, tu apprends si elle est trop haute ou trop basse.</li>\n      </ul>\n      <p><strong>Suivant</strong> donne la solution et te montre toute la tablature.</p>\n\n      <h3>Les quatre niveaux</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveau 1, phrase courte :</strong> Trois ou quatre notes. La première est donnée.</li>\n        <li><strong>Niveau 2, cinq notes :</strong> Petites mélodies. La première note est donnée.</li>\n        <li><strong>Niveau 3, riffs :</strong> Une mesure. Le rythme est écrit sous les lignes, à toi de trouver les notes. Quatre temps discrets donnent le départ.</li>\n        <li><strong>Niveau 4, sans note de départ :</strong> Mélodies et riffs dont tu trouves aussi la première note.</li>\n      </ul>\n\n      <h3>Quand une note compte</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Le son décide :</strong> Beaucoup de notes se jouent sur plusieurs cordes. Chaque endroit qui sonne exactement à la même hauteur est juste.</li>\n        <li><strong>La section aide :</strong> Toutes les notes de la phrase se trouvent dans les cinq cases que tu vois.</li>\n        <li><strong>Le premier essai compte :</strong> Ensuite, tu peux corriger tranquillement.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>Pour la basse</h4>\n        <p>Mets de préférence un casque. Le haut-parleur du téléphone ne rend les notes graves de la basse que faiblement.</p>\n      </div>\n\n      <div class=\"article-highlight-box\">\n        <h4>Avec le clavier</h4>\n        <p>Les flèches te déplacent sur le manche, Entrée ou Espace écrit la note, Suppr l’efface. Si les raccourcis clavier sont activés, un chiffre écrit directement cette case sur la corde actuelle.</p>\n      </div>\n    "}};
const RHYTHM_INSTRUMENTS_DATA_FR = [{"category":"drumset","tag":"Batterie • Assise grave","tagClass":"tag-peach","name":"Grosse caisse / Kick","role":"Poids & impact dans le grave (~50–120 Hz)","earTip":"Coup sourd et sec au creux du thorax sur les temps forts — forme le socle avec la basse.","desc":"Le plus grand fût de la batterie, actionné au pied par une pédale. Elle ancre les temps lourds (souvent 1 & 3, ou les quatre noires régulières en musique électronique) et se verrouille avec la basse.","rhythmKey":"inst-kick","btnLabel":"Écouter la grosse caisse"},{"category":"drumset","tag":"Batterie • Claquement du backbeat","tagClass":"tag-peach","name":"Caisse claire (Snare)","role":"Accent sec sur les temps 2 & 4","earTip":"Claquement bref et cinglant du timbre au centre du spectre — donne son assise à presque tout rythme pop ou rock.","desc":"Un timbre métallique tendu sous la peau de résonance vibre à chaque coup, produisant le claquement pop/rock incisif, les subtiles ghost notes et les roulements serrés.","rhythmKey":"inst-snare","btnLabel":"Écouter caisse claire & roulement"},{"category":"drumset","tag":"Batterie • Subdivisions","tagClass":"tag-peach","name":"Charleston (Hi-Hat) & Cymbales (Ride / Crash)","role":"Précision du débit & ponctuations de structure","earTip":"Chuintement clair et argenté tout en haut du spectre — court et précis fermé, large et bruissant ouvert.","desc":"Deux cymbales actionnées au pied (charleston) découpent croches ou doubles croches avec souplesse. La grande cymbale ride porte le swing jazz, tandis que les cymbales crash marquent les départs de refrain.","rhythmKey":"inst-hat","btnLabel":"Écouter la subdivision du charleston"},{"category":"drumset","tag":"Batterie • Breaks mélodiques","tagClass":"tag-peach","name":"Toms (Toms aigus & Tom basse)","role":"Transitions, breaks & descentes en cascade","earTip":"Coups ronds et creux sans grésillement de timbre, descendant par paliers de l’aigu vers le grave.","desc":"Fûts accordés sans timbre inférieur. Réglés de l’aigu vers le grave, ils dévalent la batterie pour annoncer l’arrivée du refrain.","rhythmKey":"inst-toms","btnLabel":"Écouter un break de toms"},{"category":"world","tag":"Percussion à main • Polyvalente","tagClass":"tag-lilac","name":"Cajón (Caisse péruvienne)","role":"Mini-batterie acoustique portable","earTip":"Alternance d’une basse boisée et chaleureuse au centre et d’un claquement sec de timbre sur le bord supérieur.","desc":"Originaire du Pérou, cette caisse de bois sur laquelle on s’assoit produit une basse profonde vers le centre et un claquement de caisse claire grâce aux cordes internes placées sous le bord supérieur.","rhythmKey":"inst-cajon","btnLabel":"Écouter un groove de cajón"},{"category":"world","tag":"Percussion à main • Latine & Pop","tagClass":"tag-lilac","name":"Congas & Bongos","role":"Grooves chantants & ornements pétillants","earTip":"Paires de hauteurs chaudes et bien distinctes frappées à main nue — roulantes et organiques plutôt que métalliques.","desc":"Grands tambours afro-cubains joués par paires. Les congas déroulent des tumbaos chauds et chantants pendant que les petits bongos brillent au-dessus par leurs attaques claquantes.","rhythmKey":"inst-conga","btnLabel":"Écouter un tumbao de congas"},{"category":"world","tag":"Mains & Orchestre symphonique","tagClass":"tag-lilac","name":"Djembé, Darbouka & Timbales d’orchestre","role":"Dynamique du murmure au tonnerre","earTip":"Claques aiguës cinglantes face à un grave puissant ; sur les timbales, on distingue même une note musicale précise.","desc":"Les tambours en gobelet comme le djembé ouest-africain unissent basses rondes et claques cinglantes. À l’orchestre symphonique, les timbales accordées au pied apportent une hauteur précise aux coups de tonnerre.","rhythmKey":"inst-djembe-timpani","btnLabel":"Écouter djembé & timbales"},{"category":"world","tag":"Percussions à clavier • Mélodiques","tagClass":"tag-lilac","name":"Marimba, Xylophone, Vibraphone & Glockenspiel","role":"Rythme avec mélodie complète & accords","earTip":"Le marimba sonne chaud, boisé et court ; le vibraphone scintille avec une douceur métallique et un trémolo motorisé planant.","desc":"Lames de bois ou de métal disposées comme un clavier de piano, le plus souvent au-dessus de tubes résonateurs (le glockenspiel s’en passe). Le <strong>marimba</strong> (grave, chaud) et le <strong>xylophone</strong> (clair, sec) sont en bois dur ; le <strong>vibraphone</strong> (avec pédale de tenue &amp; trémolo motorisé, cher au jazz) et le <strong>glockenspiel</strong> sont en métal.","demos":[{"label":"Marimba (Arpège boisé)","style":"marimba","notes":"C4,E4,G4,B4,C5,G4,E4,C4","dur":0.55,"step":155,"articulation":"arpeggio"},{"label":"Vibraphone (Reflet jazz)","style":"vibraphone","notes":"F4,A4,C5,E5,G5","dur":1.55,"step":170,"articulation":"arpeggio"}]},{"category":"small","tag":"Repère temporel • Bois","tagClass":"tag-sage","name":"Claves & Woodblock","role":"Boussole rythmique d’une précision chirurgicale","earTip":"Clic boisé aigu et ultra-sec sans résonance qui perce même les pupitres de cuivres les plus puissants.","desc":"Deux bâtonnets de bois dur frappés l’un contre l’autre. Bien qu’ils tiennent dans une main, leur attaque sèche traverse tout un big band — formant l’armature de la clave Son 3–2 dans la salsa et les musiques latines.","rhythmKey":"inst-clave","btnLabel":"Écouter la Clave Son 3–2"},{"category":"small","tag":"Petites percussions • Mouvement","tagClass":"tag-sage","name":"Shaker, Maracas & Tambourin","role":"Élan vers l’avant & texture aérienne","earTip":"Bruissement régulier au grain fin dans l’aigu — maintient la pulsation en mouvement sans effort.","desc":"Les shakers emplis de billes tissent un flux continu de doubles croches reliant grosse caisse et caisse claire, injectant un élan immédiat même sur les tempos lents.","rhythmKey":"inst-shaker","btnLabel":"Écouter le tapis de shaker"},{"category":"small","tag":"Petites percussions • Métal","tagClass":"tag-sage","name":"Cloche (Cowbell), Agogô & Triangle","role":"Contretemps perçants & accents brillants","earTip":"Frappe métallique claire et légèrement mate au timbre très reconnaissable — ressort immédiatement dans le mix.","desc":"Voix métalliques incisives adorées en funk, disco et musiques afro-latines — dont le dialogue à deux hauteurs des cloches agogô.","rhythmKey":"inst-cowbell","btnLabel":"Écouter le riff de cowbell"},{"category":"small","tag":"À ne jamais sous-estimer !","tagClass":"tag-sage","name":"Basse électrique, Contrebasse & Guitare rythmique","role":"Le pont entre rythme & harmonie","earTip":"Les notes graves de la basse s’emboîtent exactement sur la grosse caisse, tandis que les accords secs de guitare sur 2 & 4 agissent comme une seconde caisse claire.","desc":"Le groove ne regarde pas que le batteur ! Grosse caisse et basse forment le moteur de la section rythmique, tandis que les cocottes étouffées de guitare ou de clavinet jouent comme une véritable percussion mélodique.","ensembleKey":"ens-rhythm-section","btnLabel":"Écouter la section rythmique ensemble"}];
const INSTRUMENT_MODULES_DATA_FR = {"strings":{"title":"Cordes frottées","subtitle":"Physique de l’archet, famille orchestrale, étendues & articulations","intro":{"tag":"Physique & Lutherie","tagClass":"tag-peach","chip":"Mouvement « Stick-Slip » de Helmholtz","heading":"Comment l’archet fait chanter les cordes","body":"Le crin de cheval frotté de <em>colophane</em> collante accroche puis relâche la corde des centaines de fois par seconde selon un cycle net d’adhérence-glissement. Un <em>chevalet</em> en érable sculpté transmet ces vibrations à la table d’harmonie creuse en épicéa, soutenue à l’intérieur par l’âme et la barre d’harmonie. Sans frettes, les cordes ajustent chaque note librement en intonation pure."},"items":[{"name":"Violon","tag":"Soprano des cordes","tagClass":"tag-peach","range":"Sol3 – La7 (G3 – A7)","tuning":"Accordé par quintes : Sol3 – Ré4 – La4 – Mi5","role":"Mélodie principale, éclat & virtuosité agile","earTip":"Lumineux, chantant et agile dans le registre le plus aigu des cordes ; les traits rapides répondent avec légèreté.","desc":"Le membre le plus aigu et le plus agile de la famille. À l’orchestre, les violons se divisent en Violons I (souvent en vol plané dans l’aigu) et Violons II (voix intérieures et harmonie). Ses cordes courtes et légères répondent instantanément aux traits les plus rapides.","demos":[{"label":"Violon à l’archet (Legato)","style":"violin","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":310,"articulation":"legato"},{"label":"Violon pincé (Pizzicato)","style":"pizzicato","notes":"G4,B4,D5,G5,D5,B4","dur":0.45,"step":210}]},{"name":"Alto","tag":"Alto des cordes","tagClass":"tag-sage","range":"Do3 – Mi6 (C3 – E6)","tuning":"Accordé par quintes : Do3 – Sol3 – Ré4 – La4","role":"Chaleur harmonique intérieure & contre-chants feutrés","earTip":"Plus doux, velouté et légèrement voilé-mélancolique que le violon — le liant chaleureux du centre.","desc":"Accordé une quinte plus bas que le violon et noté traditionnellement en <em>clé d’ut 3e</em>. Sa caisse est légèrement plus petite que ne le voudrait la physique pour son grave — ce qui confère à l’alto son timbre sombre, velouté et profondément expressif.","demos":[{"label":"Alto (Legato velouté)","style":"viola","notes":"C3,E3,G3,A3,G3,D4","dur":1,"step":350,"articulation":"legato"}]},{"name":"Violoncelle","tag":"Ténor & Baryton","tagClass":"tag-lilac","range":"Do2 – La5 (C2 – A5)","tuning":"Accordé par quintes : Do2 – Sol2 – Ré3 – La3","role":"Assise profonde & grandes mélodies lyriques","earTip":"Étonnamment proche de la voix humaine — grave sonore et boisé en bas, chaud et passionné dans l’aigu.","desc":"Une octave entière sous l’alto et remarquablement proche de la voix humaine. Ses cordes graves offrent un socle chaleureux tandis que sa corde de La chante d’émouvants solos de baryton à ténor.","demos":[{"label":"Cantilène de violoncelle (Legato)","style":"cello","notes":"C2,G2,E3,D3,C3,G3","dur":1.05,"step":370,"articulation":"legato"}]},{"name":"Contrebasse","tag":"Fondation sub-grave","tagClass":"tag-peach","range":"Mi1 (ou Do1 avec rallonge) – Sol4","tuning":"Accordée par quartes : Mi1 – La1 – Ré2 – Sol2","role":"Basse d’orchestre & walking bass jazz","earTip":"Grondement profond et terrien à l’archet, ou pulsation ronde et boisée dans un walking bass jazz pincé.","desc":"Accordée <em>en quartes</em> plutôt qu’en quintes pour garder des écarts jouables à la main gauche, elle sonne <strong>une octave plus bas</strong> qu’écrit. À l’archet elle offre une profondeur majestueuse ; en pizzicato elle propulse le jazz et le swing.","demos":[{"label":"Contrebasse Arco (Orchestral)","style":"contrabass","notes":"E1,A1,D2,G2","dur":1.05,"step":420,"articulation":"legato"},{"label":"Walking Bass Jazz (Pizzicato)","style":"pizzicato","notes":"C2,E2,G2,A2,Bb2,A2,G2,E2","dur":0.42,"step":270}]},{"name":"Viole de gambe, Violon Hardanger & Violon électrique","tag":"Historique, Folk & Électrique","tagClass":"tag-sage","range":"La1 – La7 (selon le modèle)","tuning":"Gambe : 6–7 cordes frettées • Violon électrique : comme le violon","role":"Musique ancienne, folk nordique & scène rock/pop","earTip":"La gambe sonne argentée et intime ; les cordes sympathiques du Hardanger créent un halo chatoyant ; le violon électrique accepte les effets d’une guitare.","desc":"Avant la famille moderne du violon, les <em>violes de gambe</em> à 6–7 cordes en boyau et frettes dominaient la Renaissance et le Baroque. En Norvège, le <em>violon Hardanger</em> enrichit le son par des cordes sympathiques résonantes. Les <em>violons</em> et <em>violoncelles électriques</em> modernes remplacent la caisse par des micros avec réverbe, delay ou saturation.","demos":[{"label":"Écouter des harmoniques éthérées","style":"strings-harmonics","notes":"E5,B5,E6","dur":1.25,"step":440,"articulation":"legato"}]}],"extraBox":{"heading":"Principales articulations des cordes en comparaison directe","facts":[{"title":"Arco vs Pizzicato","text":"<em>Arco</em> signifie joué à l’archet pour des lignes tenues et chantantes ; <em>pizzicato</em> signifie pincé du doigt pour des notes courtes, chaudes et percussives."},{"title":"Spiccato & Martelé","text":"Le <em>spiccato</em> fait rebondir légèrement l’archet sur la corde pour une agilité scintillante ; le <em>martelé</em> attaque avec un mordant sec et précis."},{"title":"Tremolo & Sul Ponticello","text":"De rapides allers-retours d’archet créent un frémissement de suspense (classique au cinéma). Jouer tout près du chevalet (<em>sul ponticello</em>) rend le timbre vitreux et fantomatique."},{"title":"Harmoniques & Con Sordino","text":"Effleurer la corde sur ses nœuds vibratoires isole des sons flûtés cristallins. Poser une sourdine (<em>con sordino</em>) sur le chevalet voile le timbre d’un reflet soyeux."}],"demos":[{"label":"Arco (à l’archet)","style":"violin","notes":"D4,F#4,A4,D5","dur":0.9,"step":300,"articulation":"legato"},{"label":"Spiccato (rebondissant)","style":"violin","notes":"D4,F#4,A4,D5,A4,F#4","dur":0.4,"step":190,"articulation":"staccato"},{"label":"Tremolo (Suspense)","style":"strings","notes":"D4,F4,A4","dur":1.6,"step":0,"articulation":"tremolo"},{"label":"Con sordino (en sourdine)","style":"strings-sordino","notes":"D4,F#4,A4,D5","dur":0.95,"step":320,"articulation":"legato"}]}},"woodwinds":{"title":"Bois","subtitle":"Biseau, anche simple, anche double, timbres & saxophone","intro":{"tag":"Tuyaux & Anches","tagClass":"tag-sage","chip":"3 Modes d’excitation","heading":"Du souffle pur aux anches vibrantes","body":"Contrairement aux cordes unifiées, les bois rassemblent trois mécanismes sonores très contrastés : la flûte fend un jet d’air sur une arête vive, la clarinette et le saxophone font battre une lame de roseau (<em>anche simple</em>) sur un bec, et le hautbois comme le basson serrent deux fines lamelles l’une contre l’autre (<em>anche double</em>) — donnant à chaque instrument sa couleur irremplaçable."},"items":[{"name":"Flûte traversière & Piccolo","tag":"Jet d’air sur biseau (sans anche)","tagClass":"tag-peach","range":"Do4 – Ré7 (Piccolo Ré5 – Do8)","tuning":"En Ut (Piccolo +1 octave)","role":"Lignes aériennes argentées, trilles & chants d’oiseaux","earTip":"Son pur, aérien et argenté, entouré d’un doux souffle et presque sans aspérités — plus limpide que toute anche.","desc":"Le souffle vient se briser sur le bord de l’embouchure et oscille rapidement dedans-dehors. Le grave est doux et sombre, tandis que la troisième octave perce tout l’orchestre avec un éclat argenté. Le minuscule piccolo couronne souvent les tuttis.","demos":[{"label":"Flûte traversière (Legato lyrique)","style":"flute","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":290,"articulation":"legato"}]},{"name":"Flûte à bec & Flûte de Pan","tag":"Flûtes à conduit & de Pan","tagClass":"tag-sage","range":"Fa3 – Ré7 en son réel (de la basse à la soprano)","tuning":"Surtout en Ut (soprano/ténor) ou Fa (alto/basse)","role":"Musique de chambre baroque, folk & initiation","earTip":"Directe, boisée et droite sans vibrato — plus franche que la flûte traversière avec une légère attaque soufflée.","desc":"Dans la <em>flûte à bec</em>, un bloc de bois fixe dirige l’air droit sur le biseau (labium). La famille complète va du minuscule sopranino à la contrebasse géante. Sur la <em>flûte de Pan</em>, chaque hauteur possède son propre tuyau de longueur différente.","demos":[{"label":"Flûte à bec (Timbre boisé clair)","style":"recorder","notes":"C5,D5,E5,G5,E5,C5","dur":0.85,"step":260,"articulation":"legato"}]},{"name":"Hautbois & Cor anglais","tag":"Anche double (Perce conique étroite)","tagClass":"tag-lilac","range":"Si♭3 – La6 (cor anglais en Fa : Mi3 – Do6 en son réel)","tuning":"Hautbois en Ut • Donne le La4 d’accord","role":"Référence d’accord de l’orchestre & solos poignants","earTip":"Reconnaissable à son noyau focalisé, légèrement nasillard et expressif qui traverse finement tout l’orchestre.","desc":"Deux très fines lames de roseau liées vibrent l’une contre l’autre dans une perce conique étroite, produisant un chant pénétrant, riche en harmoniques et plein de nostalgie. Sa justesse étant très stable, tout l’orchestre s’accorde sur le <strong>La4 du hautbois</strong>. Son grand frère alto, le cor anglais, possède un pavillon piriforme fait pour les solos mélancoliques.","demos":[{"label":"Hautbois (Legato à anche double)","style":"oboe","notes":"A4,C5,E5,D5,C5,A4","dur":0.95,"step":330,"articulation":"legato"}]},{"name":"Clarinette & Clarinette basse","tag":"Anche simple (Perce cylindrique)","tagClass":"tag-sage","range":"Ré3 – Si♭6 en son réel (clarinette basse jusqu’à Si♭1)","tuning":"Généralement en Si♭ ou en La (transpositrice)","role":"Chaleur veloutée du grave aux envolées jazz & klezmer","earTip":"Veloutée, creuse et boisée dans le grave (harmoniques impaires), puis claire, ronde et agile dans l’aigu.","desc":"Une anche de roseau bat contre un bec rigide sur un tuyau cylindrique. Particularité acoustique : elle réagit comme un tuyau fermé à une extrémité ! Son registre grave <em>chalumeau</em> privilégie les harmoniques impaires — et au changement d’octave, elle octavie à la <strong>douzième (octave + quinte)</strong>.","demos":[{"label":"Clarinette (Chalumeau → Clair)","style":"clarinet","notes":"D3,F3,A3,C4,E4,A4","dur":0.95,"step":300,"articulation":"legato"}]},{"name":"Basson & Contrebasson","tag":"Anche double (Basse)","tagClass":"tag-peach","range":"Si♭1 – Mi5 (Contre jusqu’à Si♭0)","tuning":"En Ut (tuyau en bois replié en U)","role":"Basses staccato incisives & ténor chantant","earTip":"Sec, vif et malicieux en staccato ; chaud et boisé comme un baryton mélancolique en jeu lié.","desc":"Près de 2,60 m de tube conique en bois replié en U. Piqué sec dans le grave, il a un mordant plein d’esprit ; lié dans le médium, il chante avec une chaleur proche du baryton humain. Le contrebasson sonne une octave plus bas qu’écrit et descend jusqu’au Si♭0.","demos":[{"label":"Basson Staccato (sec)","style":"bassoon","notes":"Bb1,F2,Bb2,D3,F3,D3","dur":0.5,"step":240,"articulation":"staccato"},{"label":"Basson Legato (ténor)","style":"bassoon","notes":"F2,A2,C3,D3,C3","dur":0.95,"step":340,"articulation":"legato"}]},{"name":"Famille des Saxophones (Soprano, Alto, Ténor, Baryton)","tag":"Pont moderne des bois","tagClass":"tag-lilac","range":"Ré♭2 à Mi♭6 en son réel (selon les tailles)","tuning":"Alternance Mi♭ (Alto/Baryton) & Si♭ (Sop./Ténor)","role":"Jazz, big band, funk, soul & chorus pop","earTip":"Plus chaud et nerveux que la clarinette, plus rond que le hautbois — avec un mordant vocal inimitable.","desc":"Inventé vers 1840 par Adolphe Sax comme un hybride génial : l’anche simple souple de la clarinette associée à une large perce conique en laiton. Il octavie normalement à l’octave, projette presque comme un cuivre tout en gardant l’agilité des bois, du murmure subtone au growl râpeux.","demos":[{"label":"Saxophone Alto / Ténor (Phrase blues)","style":"sax","notes":"C4,Eb4,F4,F#4,G4,Bb4","dur":0.95,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Comparaison des timbres & vents transpositeurs","facts":[{"title":"Un même La4, quatre univers sonores","text":"Écoute ci-dessous la même note <strong>La4 (440 Hz)</strong> à la suite : la <em>flûte</em> reste pure et aérienne, le <em>hautbois</em> focalisé et nasal, la <em>clarinette</em> ronde et creuse, et le <em>saxophone</em> chaud et nerveux."},{"title":"Pourquoi certains vents lisent-ils en Si♭, Mi♭ ou Fa ?","text":"Pour qu’un saxophoniste passant de l’Alto au Baryton — ou un clarinettiste changeant d’instrument — conserve exactement les mêmes doigtés ! Jouer un <em>Do</em> écrit sur une trompette ou une clarinette en Si♭ fait sonner un <em>Si♭</em> réel (un ton plus bas)."},{"title":"L’art orchestral du mélange des timbres","text":"Contrairement aux cordes homogènes, chaque bois a un profil spectral marqué — les orchestrateurs adorent les marier : Flûte + Hautbois unit brillance et noyau ; Clarinette + Cor crée un velours soyeux."}],"demos":[{"label":"Flûte sur La4","style":"flute","notes":"A4","dur":1.35,"step":0},{"label":"Hautbois sur La4 (Diapason)","style":"oboe","notes":"A4","dur":1.35,"step":0},{"label":"Clarinette sur La4","style":"clarinet","notes":"A4","dur":1.35,"step":0},{"label":"Saxophone sur La4","style":"sax","notes":"A4","dur":1.35,"step":0}]}},"brass":{"title":"Cuivres","subtitle":"Série harmonique, pistons, coulisse & sourdines en écoute comparée","intro":{"tag":"Vibration des lèvres","tagClass":"tag-lilac","chip":"Harmoniques + Longueur de tube","heading":"Ce n’est pas le métal qui vibre — ce sont tes lèvres !","body":"À la trompette, au cor, au trombone ou au tuba, les lèvres du musicien agissent comme une membrane vivante contre l’embouchure. Sans actionner aucun piston, un cuivre ne joue que les <strong>harmoniques naturelles</strong> de son tube (comme un clairon). <strong>Pistons, palettes</strong> ou <strong>coulisse</strong> ajoutent instantanément des longueurs de tube calibrées pour obtenir les 12 notes chromatiques."},"items":[{"name":"Trompette & Bugle (Flugelhorn)","tag":"Cuivres aigus (Cylindrique vs Conique)","tagClass":"tag-peach","range":"Mi3 – Do6 (en son réel)","tuning":"Le plus souvent en Si♭ ou en Ut","role":"Éclat des fanfares, lead de big band & thèmes héroïques","earTip":"La trompette brille avec éclat et mordant ; sur les mêmes notes, le bugle sonne nettement plus doux, sombre et velouté.","desc":"Environ deux tiers du tube de la trompette restent étroitement cylindriques avant le pavillon — rendant les nuances fortes brillantes, tranchantes et électriques. Son cousin le <em>bugle</em> s’évase coniquement de bout en bout, enveloppant les mêmes notes d’un velours sombre idéal en ballade jazz.","demos":[{"label":"Fanfare de trompette (éclatante)","style":"trumpet","notes":"C4,G4,C5,E5","dur":0.95,"step":290,"articulation":"legato"},{"label":"Bugle (doux & sombre)","style":"flugelhorn","notes":"C4,G4,C5,E5","dur":1,"step":340,"articulation":"legato"}]},{"name":"Cor d’harmonie (Cor double Fa / Si♭)","tag":"Conique étroit + Main dans le pavillon","tagClass":"tag-sage","range":"Si1 – Fa5 (en son réel)","tuning":"Cor double Fa / Si♭","role":"Thèmes de cinéma épiques & liant naturel de l’orchestre","earTip":"Ample, noble et rond avec une attaque souple — rayonne comme un éclat doré entre les bois et les cuivres.","desc":"Issu des longs cors de chasse enroulés (~3,7 m de tube). Évoluer haut dans ses harmoniques lui confère une rondeur noble qui soude bois et cuivres lourds. Glisser la main droite dans le pavillon assombrit le son ou déclenche le mordant cuivré des <em>sons bouchés</em>.","demos":[{"label":"Appel de cor (Quinte & Tierce)","style":"horn","notes":"F3,C4,F4,A4","dur":1.05,"step":380,"articulation":"legato"}]},{"name":"Trombone (Ténor & Basse)","tag":"Coulisse continue (7 positions)","tagClass":"tag-lilac","range":"Mi2 – Fa5 (jusqu’à Do2 avec noix de Fa, trombone basse jusqu’à Si1)","tuning":"Non transpositeur en Ut (fondamentale Si♭)","role":"Nappes d’accords charnues, glissandi fluides & punch jazz","earTip":"Médium-grave puissant et franc — et impossible à confondre dès qu’un glissando continu glisse d’une note à l’autre.","desc":"Au lieu de pistons, une coulisse télescopique allonge le tube cylindrique sur 7 positions chromatiques. Le musicien règle chaque justesse finement à l’oreille et réalise d’incomparables <strong>glissandi</strong> continus.","demos":[{"label":"Trombone (médium-grave)","style":"trombone","notes":"Bb2,F3,Bb3,D4","dur":1,"step":330,"articulation":"legato"},{"label":"Glissando de trombone (coulisse)","style":"trombone-gliss","notes":"F3,Bb3","dur":1.2,"step":520}]},{"name":"Tuba & Euphonium","tag":"Graves coniques larges","tagClass":"tag-peach","range":"Ré1 – Fa4 (Tuba contrebasse jusqu’à Si♭0)","tuning":"En Fa, Mi♭, Ut ou Si♭","role":"Profondeur majestueuse & basses harmoniques soyeuses","earTip":"Ample, rond et profond sans grésillement dur — porte toute la famille des cuivres sur un coussin velouté.","desc":"De 3,7 m (tuba en Fa) à 5,5 m (tuba en Si♭) de laiton largement conique produisent une fondation étonnamment douce, ronde et généreuse sans dureté métallique. En orchestre d’harmonie, tuba et <em>euphonium</em> chantant forment une assise veloutée.","demos":[{"label":"Fondation de tuba (Octave + Quinte)","style":"tuba","notes":"F1,C2,F2","dur":1.05,"step":420,"articulation":"legato"}]}],"extraBox":{"heading":"Transformer les cuivres avec les sourdines en écoute comparée","facts":[{"title":"Sourdine sèche (Straight Mute)","text":"Cône en aluminium ou fibre : coupe le grave et rend la trompette ou le trombone perçant, métallique et acéré (jazz & musiques de film)."},{"title":"Sourdine Harmon (Wah-Wah)","text":"Rendue mythique par Miles Davis : obstrue le pavillon en ne laissant qu’un tube central ouvert — son intime et nasillard ; ouvrir et fermer la main devant le tube crée le célèbre cri « wah-wah ». Miles Davis lui-même enlevait ce tube."},{"title":"Sourdine Cup & Plunger","text":"La sourdine Cup adoucit l’éclat en velours feutré ; en big band, on fait littéralement « parler » les cuivres avec une ventouse en caoutchouc (<em>plunger</em>) devant le pavillon."}],"demos":[{"label":"Trompette ouverte","style":"trumpet","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Sourdine sèche (acérée)","style":"brass-mute","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Sourdine Harmon / Wah-Wah","style":"brass-wah","notes":"G4,Bb4,C5,G4","dur":1.05,"step":340,"articulation":"legato"}]}},"keyboards":{"title":"Instruments à clavier","subtitle":"Marteaux, plectres, tuyaux d’orgue, électromécanique & soufflet","intro":{"tag":"Géants polyphoniques","tagClass":"tag-peach","chip":"Même interface à 12 touches","heading":"Un seul clavier — des univers sonores radicalement différents","body":"Piano, clavecin, orgue à tuyaux, Fender Rhodes et accordéon partagent la même géométrie intuitive de 12 touches par octave (7 blanches, 5 noires), permettant à un seul musicien de jouer basse, accords complets et mélodie ensemble. Mais ce qui se passe sous le capot relève de mécanismes physiques opposés."},"items":[{"name":"Piano droit & Piano à queue de concert","tag":"Cordes frappées (Mécanique à marteaux)","tagClass":"tag-peach","range":"La0 – Do8 (88 touches • 27,5 – 4 186 Hz)","tuning":"Tempérament égal étiré (~230 cordes)","role":"Piliers universels du classique, du jazz, de la pop & de la composition","earTip":"Attaque franche et dynamique du marteau suivie d’une longue résonance naturelle — du murmure à la puissance orchestrale.","desc":"Des marteaux garnis de feutre <strong>frappent</strong> des cordes d’acier très tendues (jusqu’à 3 cordes à l’unisson par note !) et rebondissent aussitôt pour les laisser vibrer librement. La <em>pédale forte</em> lève tous les étouffoirs ensemble, faisant briller les cordes non jouées par résonance sympathique.","demos":[{"label":"Piano à queue (Arpège avec pédale)","style":"piano","notes":"C3,G3,E4,G4,B4,D5","dur":1.25,"step":210,"articulation":"arpeggio"}]},{"name":"Clavecin","tag":"Cordes pincées (Plectres / Plumes)","tagClass":"tag-sage","range":"Fa1 – Fa6","tuning":"Souvent tempéraments historiques (Werckmeister / Vallotti)","role":"Basse continue baroque & attaque claire argentée","earTip":"Pincement métallique, argenté et rapide au déclin bref, presque sans écart de volume — immédiatement baroque.","desc":"Au lieu d’un marteau, un minuscule bec (jadis en plume de corbeau, aujourd’hui en Delrin) <strong>pince</strong> la corde au moment de l’enfoncement. La force du doigt change peu le volume — les contrastes viennent des jeux de registres (4', 8', accouplement) et de la densité d’écriture. Très riche en harmoniques aiguës.","demos":[{"label":"Clavecin (éclat argenté)","style":"cembalo","notes":"D4,F4,A4,D5,C#5,D5","dur":0.72,"step":195,"articulation":"arpeggio"}]},{"name":"Orgue à tuyaux & Harmonium","tag":"Aérophone (Sommier à vent & Jeux)","tagClass":"tag-lilac","range":"Pédale jusqu’au 32' (Do0 ≈ 16,4 Hz), jeux jusqu’au 1'","tuning":"Tuyaux à bouche & à anche par hauteur de pied","role":"Polyphonie monumentale à tenue infinie","earTip":"La note ne faiblit jamais après l’attaque : elle remplit l’espace à pleine intensité jusqu’au relâchement de la touche.","desc":"Touches et pédalier ouvrent des soupapes envoyant de l’air sous pression dans des centaines ou milliers de tuyaux d’étain et de bois. Les <em>jeux de fond</em> sifflent comme d’immenses flûtes ; les <em>jeux d’anches</em> éclatent comme des trompettes. Chaque note tient à pleine intensité tant que le doigt reste posé ! L’<strong>harmonium</strong>, lui, sonne grâce à des anches libres en métal, cousines de celles de l’accordéon et de l’harmonica.","demos":[{"label":"Orgue à tuyaux (Plein-jeu)","style":"organ","notes":"C3,G3,C4,E4,G4","dur":2,"step":0}]},{"name":"Fender Rhodes & Piano de scène","tag":"Lames métalliques électromécaniques","tagClass":"tag-peach","range":"73 à 88 touches (Mi1 – Mi7)","tuning":"Tiges métalliques devant des micros magnétiques","role":"Jazz, néo-soul, ballades pop & lo-fi","earTip":"Attaque cristalline et chaude façon clochette sur une fondamentale douce, souvent baignée d’un léger trémolo.","desc":"Le légendaire <strong>Fender Rhodes</strong> frappe de véritables tiges métalliques (<em>tines</em>) avec des marteaux en feutre/caoutchouc devant des bobines magnétiques comme sur une guitare électrique. Joué doucement il est velouté ; attaqué fort il délivre son célèbre mordant chaud (« bark »). Les pianos de scène modernes recréent Rhodes, Wurlitzer et pianos à queue.","demos":[{"label":"Fender Rhodes (Voicing néo-soul)","style":"rhodes","notes":"F3,A3,C4,E4,G4","dur":1.75,"step":110,"articulation":"arpeggio"}]},{"name":"Hammond B3 & Clavinet","tag":"Roues phoniques, tirettes & icônes funk","tagClass":"tag-sage","range":"2 claviers + pédalier (Do2 – Do7)","tuning":"9 tirettes harmoniques + cabine Leslie","role":"Gospel, soul, trio jazz, funk & rock classique","earTip":"Bref clic percussif à l’attaque de la touche, harmoniques crémeuses d’orgue et tournoiement de la cabine Leslie.","desc":"L’<strong>orgue Hammond B3</strong> additionne via 9 <em>tirettes harmoniques (drawbars)</em> des ondes sinusoïdales issues de roues phoniques tournantes avant de les projeter dans une <em>cabine Leslie</em> rotative. Le <strong>Clavinet</strong>, lui aussi électromécanique, frappe de vraies cordes avec des tampons — l’arme funk culte de Stevie Wonder.","demos":[{"label":"Tirettes Hammond (Voicing jazz)","style":"hammond","notes":"G3,B3,D4,F4,A4","dur":1.65,"step":0}]},{"name":"Accordéon & Bandonéon","tag":"Anches libres + Soufflet","tagClass":"tag-lilac","range":"Fa3 – La6 (main droite ; les basses sonnent plus grave)","tuning":"Jeux d’anches libres (souvent à battement musette)","role":"Tango, chanson, musiques du monde, folk & musique contemporaine","earTip":"Timbre chaud et respirant du soufflet, animé d’un fin battement (trémolo) entre deux jeux d’anches légèrement désaccordés.","desc":"En tirant et poussant le <em>soufflet</em>, l’air fait vibrer des dizaines de fines anches métalliques. Comme sur un violon, l’interprète peut faire enfler une note tenue (crescendo en cours de son !). Le <em>bandonéon</em>, inventé en Allemagne, porte la voix nostalgique du tango.","demos":[{"label":"Accordéon (Mélodie musette)","style":"accordion","notes":"A3,C4,E4,A4,G4,E4","dur":0.9,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Une touche, quatre physiques sonores en comparaison directe","facts":[{"title":"L’enveloppe fait toute la différence","text":"Écoute le même accord de Do majeur sur les quatre instruments ci-dessous : le <em>piano</em> frappe puis décline doucement, le <em>clavecin</em> pince clair et bref, l’<em>orgue</em> tient sans fin et le <em>Rhodes</em> chante en clochette douce."},{"title":"Dynamique par les doigts ou par l’air","text":"Sur piano et Rhodes, la vitesse d’enfoncement décide du volume. Sur clavecin et orgue à tuyaux, ce sont les registres qui modulent l’ampleur ; sur l’accordéon, la pression du soufflet."}],"demos":[{"label":"Piano (Do majeur)","style":"piano","notes":"C4,E4,G4","dur":1.5,"step":0},{"label":"Clavecin (Do majeur)","style":"cembalo","notes":"C4,E4,G4","dur":1.2,"step":0},{"label":"Orgue (Do majeur)","style":"organ","notes":"C4,E4,G4","dur":1.6,"step":0},{"label":"Rhodes (Do majeur)","style":"rhodes","notes":"C4,E4,G4","dur":1.6,"step":0}]}},"plucked":{"title":"Cordes pincées & Guitares","subtitle":"Nylon, acier, micros, basse électrique, harpe & cordes du monde","intro":{"tag":"Impulsion pincée","tagClass":"tag-sage","chip":"Attaque franche & déclin naturel","heading":"L’endroit où tu pinces sculpte instantanément le timbre","body":"Pincer une corde à la pulpe, à l’ongle ou au médiator crée une attaque franche dont les harmoniques aiguës s’éteignent plus vite que la fondamentale. Pince près du <strong>chevalet</strong> (<em>sul ponticello</em>) pour un claquant métallique tranchant ; joue au-dessus de la <strong>touche</strong> (<em>sul tasto</em>) pour une chaleur ronde proche de la harpe."},"items":[{"name":"Guitare classique (Nylon) & Guitare folk (Acier)","tag":"Caisses de résonance acoustiques","tagClass":"tag-peach","range":"Mi2 – Si5 (en son réel • écrite +1 octave)","tuning":"Accordage standard : Mi2 – La2 – Ré3 – Sol3 – Si3 – Mi4","role":"Accompagnement rythmique, fingerpicking, flamenco & chanson","earTip":"Le nylon sonne doux, rond et boisé ; les cordes en acier scintillent nettement plus clair, plus longtemps et plus métalliquement.","desc":"Les <em>guitares classiques à cordes nylon</em> charment par leur douceur chaleureuse et la netteté polyphonique du jeu aux doigts. Les <em>guitares folk à cordes acier</em> sont plus tendues et percent un mix grâce à leurs accords scintillants et riches en aigus.","demos":[{"label":"Guitare classique (Nylon, chaude)","style":"nylon","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"},{"label":"Guitare folk (Acier, brillante)","style":"guitar","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"}]},{"name":"Guitare électrique & Chaîne du signal","tag":"Micros magnétiques + Ampli","tagClass":"tag-lilac","range":"Mi2 – Mi6 (en son réel • écrite +1 octave ; avec bends & harmoniques)","tuning":"Mi – La – Ré – Sol – Si – Mi (et accordages abaissés)","role":"Riffs funk, arpèges clairs cristallins, crunch & solos chantants","earTip":"En son clair, elle perle avec une netteté cristalline ; en overdrive/saturation, ses harmoniques denses portent les riffs rock.","desc":"Une guitare électrique à corps plein produit très peu de son acoustique seule : des bobinages (<em>micros</em>) captent la vibration des cordes d’acier en signal électrique. Les <strong>simples bobinages</strong> (Strat/Tele) sonnent claquants et cristallins ; les <strong>humbuckers</strong> à double bobinage suppriment le souffle et délivrent des médiums crémeux — sculptés ensuite par l’ampli, la saturation et les effets.","demos":[{"label":"Guitare électrique Clean (Voicing en quartes)","style":"eguitar-clean","notes":"A2,D3,G3,C4,E4","dur":1.35,"step":120,"articulation":"arpeggio"},{"label":"Guitare électrique Overdrive (Riff rock)","style":"eguitar-overdrive","notes":"E2,G2,A2,E2,G2,B2,A2","dur":0.55,"step":220,"articulation":"legato"}]},{"name":"Basse électrique (4, 5 cordes & Fretless)","tag":"Le lien entre grosse caisse & harmonie","tagClass":"tag-sage","range":"Mi1 (ou Si0 en 5 cordes) – Sol4 (en son réel • écrite +1 octave)","tuning":"Mi1 – La1 – Ré2 – Sol2","role":"Assise du groove avec la batterie, fondation harmonique universelle","earTip":"Attaque grave ferme et bien définie une octave sous la guitare — relie rythme et fondamentales d’accords.","desc":"Accordée une octave sous la guitare comme une contrebasse, mais frettée pour une justesse immédiate. Jouée aux doigts elle est ronde et profonde ; au médiator elle perce les mix rock ; en <strong>slap &amp; pop</strong> (pouce frappé + corde tirée) elle électrise le funk ; et sans frettes (<em>fretless</em>), elle glisse avec un vibrato vocal liquide.","demos":[{"label":"Groove de basse électrique (Octave & Quinte)","style":"ebass","notes":"E1,E1,G1,A1,B1,E2","dur":0.65,"step":260,"articulation":"legato"}]},{"name":"Harpe de concert (Harpe à double mouvement)","tag":"47 cordes & 7 pédales doubles","tagClass":"tag-peach","range":"Do♭1 – Sol♭7 (plus de 6,5 octaves)","tuning":"Diatonique (rouge = Do, bleu/noir = Fa)","role":"Glissandos lumineux, arpèges & éclat orchestral","earTip":"Ruissellement cristallin et léger à longue résonance — inimitable lors des grands glissandos de harpe.","desc":"Chacune des 47 cordes d’une harpe de concert porte son propre degré diatonique. Sept pédales à trois crans (♭, ♮, ♯) changent instantanément l’altération d’une note sur toutes les octaves, permettant un glissando chatoyant sur toutes les cordes dans un seul accord.","demos":[{"label":"Glissando de harpe (Pentatonique)","style":"harp","notes":"C3,D3,E3,G3,A3,C4,D4,E4,G4","dur":1.15,"step":115,"articulation":"arpeggio"}]},{"name":"Ukulélé, Mandoline & Banjo","tag":"Couleurs folk & acoustiques compactes","tagClass":"tag-sage","range":"Ré3 – La6 (banjo dès Ré3, mandoline dès Sol3, ukulélé dès Do4)","tuning":"Ukulélé : Sol4–Do4–Mi4–La4 • Mandoline : comme le violon","role":"Accompagnement ensoleillé, bluegrass, folk & indie pop","earTip":"Ukulélé léger, aigu et solaire ; mandoline argentée au trémolo à cordes doubles ; banjo claquant grâce à sa peau tendue.","desc":"L’<strong>ukulélé</strong> hawaïen utilise 4 douces cordes nylon en accordage rentrant (la corde supérieure est aiguë !). La <strong>mandoline</strong> aligne quatre paires de cordes acier accordées comme un violon. Sur le <strong>banjo</strong>, le chevalet transmet la vibration à une peau de tambour tendue — d’où son twang vif et percutant.","demos":[{"label":"Ukulélé (Pincement ensoleillé)","style":"ukulele","notes":"G4,C4,E4,A4,G4,C5","dur":0.85,"step":150,"articulation":"arpeggio"},{"label":"Banjo (Twang incisif)","style":"banjo","notes":"G4,D3,G3,B3,D4,B3","dur":0.55,"step":155,"articulation":"arpeggio"}]},{"name":"Cordes pincées du monde : Oud, Sitar & Koto","tag":"Traditions mondiales des cordes","tagClass":"tag-lilac","range":"Env. Ré2 – Sol5 (selon la tradition)","tuning":"Oud : sans frettes (Maqam) • Sitar : cordes sympathiques","role":"Musique arabe (Maqam), ragas indiens & classique japonais","earTip":"L’oud sonne chaud, rond et boisé sans frettes ; le sitar bourdonne d’harmoniques chatoyantes sur ses cordes sympathiques.","desc":"L’<strong>oud</strong> arabe sans frettes est l’ancêtre du luth européen : sa touche lisse ouvre l’accès aux quarts de ton et aux tierces neutres. Le <strong>sitar</strong> indien possède jusqu’à 13 cordes sympathiques tissant un halo d’harmoniques, tandis que le <strong>koto</strong> japonais pince 13 longues cordes de soie ou nylon sur des chevalets mobiles.","demos":[{"label":"Oud (Phrase Maqam chaleureuse)","style":"oud","notes":"D3,Eb3,F#3,G3,A3,G3,F#3,D3","dur":0.85,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Entendre le point de pincement : Sul tasto vs Sul ponticello","facts":[{"title":"Sul tasto (au-dessus de la touche)","text":"Pincer près du milieu de la corde favorise la fondamentale et les harmoniques graves — le son devient rond, doux et velouté."},{"title":"Sul ponticello (près du chevalet)","text":"Tout près du chevalet, ce sont les harmoniques aiguës qui ressortent — la même note devient claire, métallique, fine et incisive."}],"demos":[{"label":"Sul tasto (doux sur la touche)","style":"sul-tasto","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"},{"label":"Sul ponticello (brillant au chevalet)","style":"sul-ponticello","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"}]}},"electronic":{"title":"Électronique & Studio","subtitle":"Synthétiseurs, FM, sampleurs, effets & STAN (DAW)","intro":{"tag":"Sound Design & Production","tagClass":"tag-sage","chip":"Électrophones & Numérique","heading":"De la résonance physique à la sculpture directe des formes d’ondes","body":"Les instruments acoustiques héritent leur timbre du bois, du laiton ou d’une peau tendue. Les instruments électroniques partent d’ondes brutes électriques ou numériques — te permettant de sculpter exactement la richesse harmonique, la vitesse d’attaque et l’évolution du timbre dans le temps."},"items":[{"name":"Synthétiseurs soustractifs (Analogiques & Virtuels)","tag":"Oscillateur + Filtre + Enveloppe","tagClass":"tag-sage","range":"Tout le spectre audible (du sub-grave à 20 Hz aux aigus)","tuning":"Volt/Octave ou MIDI (dont micro-intervalles)","role":"Basses massives, leads incisifs, nappes analogiques veloutées","earTip":"Timbre dense et riche en harmoniques qui passe avec fluidité de sourd à éclatant lorsqu’on ouvre et ferme le filtre résonant.","desc":"L’architecture classique popularisée par le Minimoog : <strong>1. L’Oscillateur (VCO)</strong> produit des formes d’ondes riches comme la <em>Dent de scie</em> (toutes harmoniques — large et proche des cordes), le <em>Carré/Impulsion</em> (carré : harmoniques impaires seulement, impulsion étroite : aussi paires — de creux à nasal) ou le <em>Triangle/Sinus</em> (pur/sub). <strong>2. Le Filtre (VCF)</strong> sculpte la brillance avec <em>Cutoff</em> et <em>Résonance</em> ! <strong>3. L’Enveloppe (ADSR)</strong> modèle Attaque, Déclin, Maintien et Relâchement.","demos":[{"label":"Lead dent de scie (Legato)","style":"synth-saw","notes":"C3,E3,G3,B3,C4","dur":0.85,"step":240,"articulation":"legato"},{"label":"Balayage de filtre (Cutoff + Résonance)","style":"synth-filter","notes":"C2,G2,C3,E3","dur":2.2,"step":0},{"label":"Nappe analogique chaleureuse","style":"synth-pad","notes":"C3,G3,B3,D4,E4","dur":2.2,"step":0}]},{"name":"Synthèse FM, Tables d’ondes (Wavetable) & Granulaire","tag":"Univers sonores numériques","tagClass":"tag-lilac","range":"Des sons cristallins aux textures cinématiques mouvantes","tuning":"Précision à l’échantillon / microtonale","role":"Cloches vitreuses & pianos électriques ’80s, basses modernes & nappes","earTip":"Harmoniques cristallines, métalliques ou en cloche qui se transforment dès l’instant d’attaque.","desc":"La <strong>synthèse FM</strong> (légendaire sur le Yamaha DX7) module la fréquence d’une onde à vitesse audio par une autre — produisant sans filtre des cloches métalliques glacées, des pianos électriques ’80s et des basses claquantes. Les synthés à <strong>tables d’ondes</strong> glissent entre des formes d’ondes évolutives, tandis que la <strong>synthèse granulaire</strong> découpe des enregistrements en grains de 10–50 ms pour tisser des nuages sonores.","demos":[{"label":"Cloches FM / Caractère DX7","style":"fm-bell","notes":"C5,G4,E5,B4,C5","dur":1.25,"step":260,"articulation":"arpeggio"},{"label":"Nappe flottante riche en harmoniques","style":"synth-pad","notes":"A2,E3,G3,B3,D4","dur":2.2,"step":0}]},{"name":"Sampleurs, Mellotron & Boîtes à rythmes (808 / 909 / MPC)","tag":"Échantillonnage & Séquenceurs à pas","tagClass":"tag-peach","range":"Tessiture chromatique complète par rééchantillonnage","tuning":"Jouables chromatiquement au clavier & aux pads","role":"Hip-hop, house, techno, beats pop & maquettes d’orchestre","earTip":"La ligne sub-basse 808 se reconnaît à son poids sinusoïdal rond et profond précédé d’un bref impact de kick.","desc":"Un <strong>sampleur (échantillonneur)</strong> capture n’importe quel son du réel — chœurs, boucles vinyles, bruits du quotidien — et le déploie sur tout un clavier (préfiguré par le <em>Mellotron</em> à bandes magnétiques !). Des boîtes à rythmes cultes comme la Roland <em>TR-808</em> ont offert caisses claires synthétiques, claps et cloches — et prolonger sa grosse caisse sinusoïdale crée les célèbres lignes de sub-basse du hip-hop et de la trap !","demos":[{"label":"Écouter une ligne sub-basse 808","style":"sub-808","notes":"C2,C2,Eb2,G2,C2","dur":0.72,"step":310,"articulation":"legato"}]},{"name":"Effets & Sculpture sonore (Réverbe, Delay, Chorus, Drive)","tag":"Espace, mouvement & saturation","tagClass":"tag-lilac","range":"Derrière tout signal — acoustique ou électronique","tuning":"Dosage Dry / Wet","role":"Profondeur spatiale, échos rythmiques & caractère sonore","earTip":"La réverbe enveloppe la note d’un halo de salle ; le delay la répète nettement en écho rythmique.","desc":"Les effets sont devenus de vrais instruments : la <strong>réverbe (Reverb)</strong> recrée des lieux réels, du salon à la cathédrale. Le <strong>delay</strong> génère des échos rythmiques. <strong>Chorus &amp; phaser</strong> font flotter le son par de infimes décalages de temps et de phase, tandis que <strong>saturation / overdrive</strong> enrichissent en harmoniques chaudes.","demos":[{"label":"Sec (Dry)","style":"fx-dry","notes":"A3,C4,E4,A4","dur":1,"step":140,"articulation":"arpeggio"},{"label":"+ Réverbe (Espace)","style":"fx-reverb","notes":"A3,C4,E4,A4","dur":1.1,"step":140,"articulation":"arpeggio"},{"label":"+ Delay (Écho)","style":"fx-delay","notes":"A3,C4,E4,A4","dur":0.9,"step":160,"articulation":"arpeggio"}]},{"name":"STAN (DAW), Instruments virtuels & Mixage studio","tag":"L’atelier du studio moderne","tagClass":"tag-sage","range":"Environnement musical informatique complet","tuning":"Hauteur & automation en temps réel","role":"Composition, arrangement, mixage & mastering","earTip":"Un bon mix paraît aéré parce qu’égalisation, compression et panoramique offrent à chaque son sa place exacte.","desc":"Une <em>Station de Travail Audio Numérique (STAN / DAW)</em> réunit magnétophones, racks périphériques et orchestres virtuels sur un écran. En <strong>MIDI</strong>, tu pilotes synthés logiciels et banques d’échantillons, puis tu sculptes l’espace avec les <strong>Égaliseurs (EQ)</strong>, maîtrises la dynamique avec les <strong>Compresseurs</strong> et fais vivre le morceau par l’<strong>Automation</strong>.","demos":[{"label":"Écouter une couche synthé chaude","style":"synth-pad","notes":"F2,C3,A3,E4","dur":1.9,"step":0}]}],"extraBox":{"heading":"Les 4 blocs fondamentaux de tout synthétiseur","facts":[{"title":"1. Oscillateur (OSC)","text":"Fournit l’onde brute (sinus, triangle, dent de scie, carré) et fixe la hauteur ainsi que la richesse harmonique de départ."},{"title":"2. Filtre (VCF)","text":"Sculpte la brillance comme un ciseau : un passe-bas retire les aigus, et la <em>résonance</em> accentue la fréquence de coupure."},{"title":"3. Enveloppe (ADSR)","text":"Définit l’évolution dans le temps : <em>Attack</em> (montée), <em>Decay</em> (descente), <em>Sustain</em> (tenue) et <em>Release</em> (extinction)."},{"title":"4. LFO (Modulation)","text":"Un oscillateur lent inaudible (0,1–10 Hz) qui anime rythmiquement la hauteur (vibrato), le volume (trémolo) ou le filtre."}]}},"ensembles":{"title":"Orchestres, Groupes & Ensembles","subtitle":"Pourquoi des dizaines d’instruments sonnent clair ensemble au lieu de se brouiller","intro":{"tag":"Arrangement & Espace fréquentiel","tagClass":"tag-peach","chip":"Répartition acoustique des tâches","heading":"Le secret d’une grande orchestration : Fréquence + Rôle","body":"Quand 80 musiciens symphoniques ou 5 membres d’un groupe rock jouent simultanément, chaque instrument doit occuper sa propre <strong>bande de fréquences</strong> (graves, médiums, aigus) et un <strong>rôle rythmique ou harmonique clair</strong>. Chaque formation classique est née pour résoudre cette équation."},"items":[{"name":"L’Orchestre symphonique (~70–100 musiciens)","tag":"Les 4 grandes familles","tagClass":"tag-peach","range":"Du sub-grave de contrebasse au brillant du piccolo (~29 Hz – > 4 kHz)","tuning":"La4 de concert = 440–443 Hz","role":"Amplitude dynamique immense & palette orchestrale totale","earTip":"Large tapis continu des cordes en base, ponctué de couleurs de bois ciblées et de sommets éclatants aux cuivres.","desc":"Pourquoi plus de 50 cordes face à seulement 2 à 4 bois ou cuivres ? Parce qu’une seule trompette perce à travers dix violons ! Le grand pupitre des cordes tisse le <em>tapis</em> continu, les bois solistes dessinent les lignes agiles, les cuivres dressent les sommets héroïques et timbales &amp; percussions insufflent le souffle dramatique.","demos":[{"label":"Tapis de cordes + Fanfare de cuivres","ensembleKey":"ens-orchestra"}]},{"name":"Musique de chambre (Quatuor à cordes & Quintette à vent)","tag":"Transparence soliste","tagClass":"tag-sage","range":"4 à 5 voix égales en dialogue","tuning":"Intonation adaptative pure en ensemble","role":"Jeu d’ensemble intime comparable au quatuor vocal SATB","earTip":"Chaque voix reste limpide et facile à suivre — comme une conversation entre quatre partenaires égaux.","desc":"Le <strong>quatuor à cordes</strong> classique (2 violons, alto, violoncelle) reflète idéalement un chœur à quatre voix : timbre unifié, lisibilité chirurgicale et contrepoint souple. Le <strong>quintette à vent</strong> (flûte, hautbois, clarinette, basson + cor d’harmonie !) relève le défi inverse : cinq couleurs opposées fondues ensemble par la chaleur du cor.","demos":[{"label":"Quatuor à cordes (4 voix empilées)","ensembleKey":"ens-quartet"}]},{"name":"Big Band & Formation Jazz","tag":"Section rythmique vs Pupitres de soufflants","tagClass":"tag-lilac","range":"Écriture serrée en blocs d’accords (block voicings)","tuning":"Phrasé swing & questions-réponses","role":"Walking bass & batterie propulsives sous des cuivres superposés","earTip":"Pulsation swing continue de la cymbale ride et du walking bass sous des interventions syncopées des soufflants.","desc":"Le big band s’équilibre en deux pôles : la <strong>section rythmique</strong> (batterie, contrebasse/basse, piano, guitare) fournit sans relâche swing et harmonie, pendant que les <strong>soufflants</strong> (5 saxophones, 4 trombones, 4 trompettes) s’échangent des accords amples (tels les <em>Drop-2</em>) dans un vif jeu de questions-réponses.","demos":[{"label":"Big Band (Walking Bass + Section de cuivres)","ensembleKey":"ens-bigband"}]},{"name":"Groupe moderne Pop, Rock & Funk","tag":"Pistes fréquentielles ciblées","tagClass":"tag-peach","range":"De l’assise sub-basse à l’air de présence vocale","tuning":"Pocket verrouillé entre grosse caisse & basse","role":"Groove solide, refrains mémorables & mise en valeur de la voix","earTip":"Grosse caisse et basse soudent le socle, la caisse claire marque 2 & 4, claviers et guitares remplissent les médiums en laissant respirer la voix.","desc":"<strong>Grosse caisse + basse électrique (ou 808)</strong> verrouillent le socle grave (40–250 Hz). <strong>Caisse claire &amp; charleston</strong> découpent le cadre rythmique. <strong>Guitares, claviers ou synthés</strong> habillent le médium (300 Hz – 3 kHz) tout en s’effaçant légèrement dans les couplets pour laisser respirer le <strong>chant principal</strong> (1–4 kHz).","demos":[{"label":"Groove de groupe (Batterie + Basse + Piano)","ensembleKey":"ens-rockband"}]},{"name":"Chœur & Ensemble vocal (SATB)","tag":"Les voix comme instrument","tagClass":"tag-lilac","range":"De la basse Mi2 au soprano Do6 (SATB)","tuning":"Intonation pure flexible sans touches fixes","role":"Fusion harmonique pure, texte & chaleur humaine","earTip":"Fusion homogène de soprano, alto, ténor et basse — souvent plus pure et rayonnante a cappella que tout clavier.","desc":"Un chœur mixte se divise comme un quatuor à cordes en quatre registres (<strong>soprano, alto, ténor, basse</strong>). Parce que les voix humaines ajustent les hauteurs en continu, les tierces et quintes pures s’emboîtent sans battements — un rayonnement saisissant en chant barbershop et a cappella.","demos":[{"label":"Chœur SATB (Basse → Soprano)","ensembleKey":"ens-choir"}]}],"extraBox":{"heading":"Règles d’or pour un jeu d’ensemble transparent","facts":[{"title":"À chacun son étage fréquentiel","text":"Si basse, main gauche du piano et trombone jouent ensemble des accords serrés sous 150 Hz, le son se brouille aussitôt. Un bon arrangement répartit clairement graves, médiums et aigus."},{"title":"Question et réponse (Call & Response)","text":"Au lieu que tous jouent en permanence, les pupitres se relaient : quand la voix chante, les cuivres s’effacent et répondent dans les respirations."},{"title":"Placement scénique & stéréo","text":"En salle de concert, les cordes douces sont devant et cuivres/percussions puissants derrière ; en studio, le panoramique stéréo répartit les instruments à gauche, au centre et à droite."}]}}};
const MODES_ENCYCLOPEDIA_FR = [{"id":"lydian","name":"Lydien","family":"major","familyLabel":"Famille majeure","brightness":"1 / 7 • Rayonnant & Aérien","badgeClass":"badge-peach","rootLabel":"Do","stammton":"4e mode de la gamme majeure (comme Do majeur en partant de Fa)","formula":"1 · 2 · 3 · ♯4 · 5 · 6 · 7","steps":"T – T – T – ½T – T – T – ½T","charNote":"Quarte augmentée (♯4, ex. Fa♯ sur Do)","vamp":"I – II (Do – Ré)","desc":"Le plus lumineux des sept modes diatoniques. Hausser la 4e note en ♯4 supprime le frottement de demi-ton contre la tierce majeure — donnant au Lydien son flottement onirique, suspendu et cinématographique.","usage":"<strong>Usage musical :</strong> Très prisé pour l’émerveillement et la science-fiction au cinéma (John Williams <em>E.T.</em>, thème des <em>Simpson</em>, Danny Elfman), le rock instrumental (Joe Satriani, Steve Vai) et les accords flottants Maj7(♯11) en jazz.","notes":"C4,D4,E4,F#4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["D3","F#4","A4"]]},{"id":"ionian","name":"Ionien (Majeur)","family":"major","familyLabel":"Famille majeure","brightness":"2 / 7 • Équilibré & Limpide","badgeClass":"badge-sage","rootLabel":"Do","stammton":"1er mode — notre gamme majeure naturelle (Do majeur)","formula":"1 · 2 · 3 · 4 · 5 · 6 · 7","steps":"T – T – ½T – T – T – T – ½T","charNote":"Quarte juste (4) + Note sensible franche (7 → 1)","vamp":"I – IV – V – I","desc":"Le mode majeur classique. Le triton entre les degrés 4 et 7 se résout nettement vers la tonique et la tierce — créant une stabilité, une clarté et une résolution universelles.","usage":"<strong>Usage musical :</strong> Le pilier de l’harmonie tonale occidentale, des symphonies classiques, des refrains pop lumineux et des airs folk où règnent joie et évidence.","notes":"C4,D4,E4,F4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["F3","A4","C5"],["G3","B4","D5"],["C3","E4","G4"]]},{"id":"mixolydian","name":"Mixolydien","family":"major","familyLabel":"Famille majeure","brightness":"3 / 7 • Terrien & Entraînant","badgeClass":"badge-peach","rootLabel":"Do","stammton":"5e mode de la gamme majeure (comme Do majeur en partant de Sol)","formula":"1 · 2 · 3 · 4 · 5 · 6 · ♭7","steps":"T – T – ½T – T – T – ½T – T","charNote":"Septième mineure (♭7, ex. Si♭ sur Do)","vamp":"I – ♭VII (Do – Si♭)","desc":"Un mode majeur qui troque la sensible classique contre une ♭7 décontractée — insufflant aussitôt une couleur bluesy, rock et assurée.","usage":"<strong>Usage musical :</strong> Roi du rock classique, du funk, du folk celtique et du reggae (The Beatles <em>Norwegian Wood</em>, AC/DC, Deep Purple), et gamme réflexe en jazz sur les accords de 7e de dominante (V7).","notes":"C4,D4,E4,F4,G4,A4,Bb4,C5","vampChords":[["C3","E4","G4"],["Bb3","D4","F4"]]},{"id":"dorian","name":"Dorien","family":"minor","familyLabel":"Famille mineure","brightness":"4 / 7 • Velouté & Groovy","badgeClass":"badge-lilac","rootLabel":"Do","stammton":"2e mode de la gamme majeure (comme Do majeur en partant de Ré)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · ♭7","steps":"T – ½T – T – T – T – ½T – T","charNote":"Sixte majeure naturelle en mineur (♮6, ex. La sur Do)","vamp":"i – IV (Dom – Fa)","desc":"Pile au centre du spectre de luminosité : une tierce mineure et une 7e mineure éclairées par une 6te majeure pleine d’âme (♮6). Racé, fluide, jamais larmoyant — pur mouvement.","usage":"<strong>Usage musical :</strong> Champion incontesté du funk, de la soul, du jazz modal et du rock (Miles Davis <em>So What</em>, Santana <em>Oye Como Va</em>, Daft Punk <em>Get Lucky</em>, Pink Floyd) et des airs celtiques.","notes":"C4,D4,Eb4,F4,G4,A4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["F3","A4","C5"]]},{"id":"aeolian","name":"Éolien (Mineur naturel)","family":"minor","familyLabel":"Famille mineure","brightness":"5 / 7 • Profond & Mélancolique","badgeClass":"badge-sage","rootLabel":"Do","stammton":"6e mode de la gamme majeure (comme Do majeur en partant de La)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"T – ½T – T – T – ½T – T – T","charNote":"Sixte mineure (♭6, ex. La♭) + Septième mineure (♭7)","vamp":"i – ♭VI – ♭VII (Dom – La♭ – Si♭)","desc":"Le mineur naturel. Abaisser la 6te à un demi-ton au-dessus de la quinte (♭6) libère pathos, ampleur dramatique et nostalgie tendre.","usage":"<strong>Usage musical :</strong> Omniprésent dans les ballades rock, la pop en mineur (Adele, <em>All Along the Watchtower</em>), le R&amp;B et les bandes-annonces épiques. Contrairement à la ♮6 dorienne, la ♭6 soupire doucement vers la quinte.","notes":"C4,D4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Ab3","C4","Eb4"],["Bb3","D4","F4"]]},{"id":"phrygian","name":"Phrygien","family":"minor","familyLabel":"Famille mineure","brightness":"6 / 7 • Sombre & Envoûtant","badgeClass":"badge-lilac","rootLabel":"Do","stammton":"3e mode de la gamme majeure (comme Do majeur en partant de Mi)","formula":"1 · ♭2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"½T – T – T – T – ½T – T – T","charNote":"Seconde mineure juste au-dessus du tonique (♭2, ex. Ré♭ → Do)","vamp":"i – ♭II (Dom – Ré♭)","desc":"Placer un frottement d’un seul demi-ton au-dessus de la tonique engendre aussitôt mystère et couleur hispano-orientale. Cette ♭2 penche irrésistiblement vers la fondamentale.","usage":"<strong>Usage musical :</strong> L’âme du flamenco espagnol (souvent doté d’une tierce majeure en <em>Phrygien dominant</em>), du metal et djent (Metallica), de la trap sombre et des thrillers tendus.","notes":"C4,Db4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Db3","F4","Ab4"]]},{"id":"locrian","name":"Locrien","family":"minor","familyLabel":"Famille mineure","brightness":"7 / 7 • Diminué & Instable","badgeClass":"badge-lilac","rootLabel":"Do","stammton":"7e mode de la gamme majeure (comme Do majeur en partant de Si)","formula":"1 · ♭2 · ♭3 · 4 · ♭5 · ♭6 · ♭7","steps":"½T – T – T – ½T – T – T – T","charNote":"Quinte diminuée (♭5, ex. Sol♭) + ♭2","vamp":"iø7 – ♭II (Dom7♭5 – Ré♭)","desc":"Le seul mode diatonique privé d’une quinte juste stable sur sa fondamentale. À la place, la triade tonique elle-même est diminuée / demi-diminuée (m7♭5), chargée de fébrilité.","usage":"<strong>Usage musical :</strong> Rare comme tonalité complète (ex. Björk <em>Army of Me</em>, metal progressif), mais indispensable en jazz sur les accords demi-diminués (iiø7 des ii–V–i mineurs) et les scènes de tension.","notes":"C4,Db4,Eb4,F4,Gb4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","Gb4","Bb4"],["Db3","F4","Ab4"]]},{"id":"harmonic-minor","name":"Mineur harmonique (Variante bonus)","family":"variant","familyLabel":"Variante mineure","brightness":"Dramatique • Classique, Néoclassique & Orient","badgeClass":"badge-peach","rootLabel":"Do","stammton":"Mineur naturel avec 7e degré rehaussé en sensible (♭7 → 7)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · 7","steps":"T – ½T – T – T – ½T – 1½ – ½T","charNote":"Sensible (septième majeure, 7) + saut de seconde augmentée (♭6 → 7, 3 demi-tons !)","vamp":"i – V7 (Dom – Sol7)","desc":"Associe la ♭6 sombre de l’Éolien à une sensible majeure brillante (7). Entre les deux s’ouvre un saut expressif de 3 demi-tons qui évoque aussitôt le drame baroque, le tango ou l’ornement oriental.","usage":"<strong>Usage musical :</strong> Donne aux tonalités mineures une vraie dominante majeure V7 (Bach, Mozart, flamenco, métal néoclassique type Yngwie Malmsteen). Son 5e mode donne le <em>Phrygien dominant</em>.","notes":"C4,D4,Eb4,F4,G4,Ab4,B4,C5","vampChords":[["C3","Eb4","G4"],["G3","B4","D5","F5"]]},{"id":"melodic-minor","name":"Mineur mélodique (Mineur Jazz)","family":"variant","familyLabel":"Variante mineure","brightness":"Épuré • Film Noir, Jazz moderne & Fusion","badgeClass":"badge-sage","rootLabel":"Do","stammton":"Identique au Majeur, avec seulement la tierce bémolisée (♭3)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · 7","steps":"T – ½T – T – T – T – T – ½T","charNote":"♭3 mariée à la 6te majeure (♮6) et à la sensible (7)","vamp":"imMaj7 – IV7 (DomMaj7 – Fa7)","desc":"À l’origine employé en montant pour adoucir le grand saut du mineur harmonique (avant de redescendre en mineur naturel). Le jazz moderne conserve cette forme relevée dans les deux sens comme un univers harmonique à part entière.","usage":"<strong>Usage musical :</strong> Cette teinte mystérieuse de film noir (mMaj7) et gamme mère de couleurs jazz phares comme Lydien dominant (4e mode) ou la gamme altérée (7e mode).","notes":"C4,D4,Eb4,F4,G4,A4,B4,C5","vampChords":[["C3","Eb4","G4","B4"],["F3","A4","C5","Eb5"]]}];
const KEYS_CIRCLE_DATA_FR = [{"id":"key-0","group":"neutral","sigBadge":"0 altération","majorName":"Do majeur","minorName":"La mineur","rootMidi":60,"minorMidi":57,"accidentalList":"Aucun dièse ni bémol (uniquement les touches blanches)","chords":"I Do · ii Rém · iii Mim · IV Fa · V Sol · vi Lam · vii° Si°","instrumentTip":"Point de départ classique au piano, à la flûte à bec & en échauffement vocal"},{"id":"key-1s","group":"sharp","sigBadge":"1 ♯","majorName":"Sol majeur","minorName":"Mi mineur","rootMidi":55,"minorMidi":52,"accidentalList":"1♯ : Fa♯ (sensible vers Sol)","chords":"I Sol · ii Lam · iii Sim · IV Do · V Ré · vi Mim · vii° Fa♯°","instrumentTip":"Adorée des cordes frottées (cordes à vide Sol/Ré/La/Mi) & guitare acoustique"},{"id":"key-2s","group":"sharp","sigBadge":"2 ♯","majorName":"Ré majeur","minorName":"Si mineur","rootMidi":62,"minorMidi":59,"accidentalList":"2♯ : Fa♯, Do♯","chords":"I Ré · ii Mim · iii Fa♯m · IV Sol · V La · vi Sim · vii° Do♯°","instrumentTip":"Tonalité d’orchestre éclatante et festive (trompettes baroques, violon, violoncelle)"},{"id":"key-3s","group":"sharp","sigBadge":"3 ♯","majorName":"La majeur","minorName":"Fa♯ mineur","rootMidi":57,"minorMidi":54,"accidentalList":"3♯ : Fa♯, Do♯, Sol♯","chords":"I La · ii Sim · iii Do♯m · IV Ré · V Mi · vi Fa♯m · vii° Sol♯°","instrumentTip":"Ouverte, rayonnante et fluide à la guitare comme aux cordes"},{"id":"key-4s","group":"sharp","sigBadge":"4 ♯","majorName":"Mi majeur","minorName":"Do♯ mineur","rootMidi":64,"minorMidi":61,"accidentalList":"4♯ : Fa♯, Do♯, Sol♯, Ré♯","chords":"I Mi · ii Fa♯m · iii Sol♯m · IV La · V Si · vi Do♯m · vii° Ré♯°","instrumentTip":"Signature de la guitare électrique, du blues & du rock (corde grave de Mi à vide)"},{"id":"key-5s","group":"sharp","sigBadge":"5 ♯ / 7 ♭","majorName":"Si majeur (= Do♭ majeur)","minorName":"Sol♯ mineur (= La♭ mineur)","rootMidi":59,"minorMidi":56,"accidentalList":"5♯ : Fa♯, Do♯, Sol♯, Ré♯, La♯ (enharmonique de Do♭ majeur à 7♭)","chords":"I Si · ii Do♯m · iii Ré♯m · IV Mi · V Fa♯ · vi Sol♯m · vii° La♯°","instrumentTip":"Étonnamment confortable sous les doigts au piano car les 5 touches noires suivent la main"},{"id":"key-6","group":"sharp","sigBadge":"6 ♯ / 6 ♭","majorName":"Fa♯ majeur / Sol♭ majeur","minorName":"Ré♯ mineur / Mi♭ mineur","rootMidi":54,"minorMidi":51,"accidentalList":"6♯ (Fa♯, Do♯, Sol♯, Ré♯, La♯, Mi♯) ou 6♭ (Si♭, Mi♭, La♭, Ré♭, Sol♭, Do♭)","chords":"I Fa♯/Sol♭ · ii Sol♯m/La♭m · iii La♯m/Si♭m · IV Si/Do♭ · V Do♯/Ré♭ · vi Ré♯m/Mi♭m · vii° Mi♯°/Fa°","instrumentTip":"Pile à l’opposé de Do majeur sur le cycle (pôle triton !). Carrefour enharmonique"},{"id":"key-5f","group":"flat","sigBadge":"5 ♭ / 7 ♯","majorName":"Ré♭ majeur (= Do♯ majeur)","minorName":"Si♭ mineur (= La♯ mineur)","rootMidi":61,"minorMidi":58,"accidentalList":"5♭ : Si♭, Mi♭, La♭, Ré♭, Sol♭ (enharmonique de Do♯ majeur à 7♯)","chords":"I Ré♭ · ii Mi♭m · iii Fam · IV Sol♭ · V La♭ · vi Si♭m · vii° Do°","instrumentTip":"Très aimée au piano romantique, en soul & en ballades jazz (veloutée sous les touches noires)"},{"id":"key-4f","group":"flat","sigBadge":"4 ♭","majorName":"La♭ majeur","minorName":"Fa mineur","rootMidi":56,"minorMidi":53,"accidentalList":"4♭ : Si♭, Mi♭, La♭, Ré♭","chords":"I La♭ · ii Si♭m · iii Dom · IV Ré♭ · V Mi♭ · vi Fam · vii° Sol°","instrumentTip":"Grande favorite des standards jazz, harmonies d’vents & ballades R&B/pop"},{"id":"key-3f","group":"flat","sigBadge":"3 ♭","majorName":"Mi♭ majeur","minorName":"Do mineur","rootMidi":63,"minorMidi":60,"accidentalList":"3♭ : Si♭, Mi♭, La♭","chords":"I Mi♭ · ii Fam · iii Solm · IV La♭ · V Si♭ · vi Dom · vii° Ré°","instrumentTip":"Tonalité symphonique héroïque (Eroica de Beethoven) ; idéale pour sax alto & cuivres"},{"id":"key-2f","group":"flat","sigBadge":"2 ♭","majorName":"Si♭ majeur","minorName":"Sol mineur","rootMidi":58,"minorMidi":55,"accidentalList":"2♭ : Si♭, Mi♭","chords":"I Si♭ · ii Dom · iii Rém · IV Mi♭ · V Fa · vi Solm · vii° La°","instrumentTip":"Tonalité phare du jazz, des big bands, fanfares & trompettes/clarinettes en Si♭"},{"id":"key-1f","group":"flat","sigBadge":"1 ♭","majorName":"Fa majeur","minorName":"Ré mineur","rootMidi":53,"minorMidi":62,"accidentalList":"1♭ : Si♭ (le Si♮ est abaissé en Si♭)","chords":"I Fa · ii Solm · iii Lam · IV Si♭ · V Do · vi Rém · vii° Mi°","instrumentTip":"Résonance douce et pastorale ; registre naturel et confortable pour cors, flûtes & chœurs"}];
registerKnowledgeBundle("fr",{"data":{"intervalEncyclopedia":INTERVAL_ENCYCLOPEDIA_FR,"cadenceEncyclopedia":CADENCE_ENCYCLOPEDIA_FR,"cadencesReferenceCopy":CADENCES_REFERENCE_COPY_FR,"chordsEncyclopedia":CHORDS_ENCYCLOPEDIA_FR,"chordsReferenceCopy":CHORDS_REFERENCE_COPY_FR,"productionReferenceCopy":PRODUCTION_REFERENCE_COPY_FR,"melodyReferenceCopy":MELODY_REFERENCE_COPY_FR,"counterpointReferenceCopy":COUNTERPOINT_REFERENCE_COPY_FR,"intonationReferenceCopy":INTONATION_REFERENCE_COPY_FR,"tablatureReferenceCopy":TABLATURE_REFERENCE_COPY_FR,"solfegeSteps":SOLFEGE_STEPS_FR,"solfegeStepsMinor":SOLFEGE_STEPS_MINOR_FR,"knowledgeArticles":KNOWLEDGE_ARTICLES_FR,"physicsWaveExplanations":PHYSICS_WAVE_EXPLANATIONS_FR,"physicsOvertones":PHYSICS_OVERTONES_FR,"categoryHelpGuides":CATEGORY_HELP_GUIDES_FR,"rhythmInstruments":RHYTHM_INSTRUMENTS_DATA_FR,"instrumentModules":INSTRUMENT_MODULES_DATA_FR,"modesEncyclopedia":MODES_ENCYCLOPEDIA_FR,"keysCircleData":KEYS_CIRCLE_DATA_FR},"renderers":{"arranging":renderArrangingReferenceHTML_FR,"circleOfFifthsTheory":renderCircleOfFifthsTheoryHTML_FR,"instrumentModule":renderInstrumentModuleHTML_FR,"intervalNamingGuide":getIntervalNamingGuideHTML_FR,"keys":renderKeysReferenceHTML_FR,"modes":renderModesReferenceHTML_FR,"notation":renderNotationReferenceHTML_FR,"physics":renderPhysicsReferenceHTML_FR,"rhythmInstruments":renderRhythmInstrumentsHTML_FR,"rhythm":renderRhythmReferenceHTML_FR,"singAndPlay":renderSingAndPlayReferenceHTML_FR,"vocals":renderVocalsReferenceHTML_FR}});
