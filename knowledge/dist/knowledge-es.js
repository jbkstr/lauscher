// Lauscher • Wissen (es) – erzeugt von scripts/build-knowledge.py
// Quelle: knowledge/ – nie von Hand bearbeiten!
"use strict";
function renderArrangingReferenceHTML_ES() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. ¿Qué es el arreglo?</span>
        <span class="k-ratio-chip">Boceto → obra completa</span>
      </div>
      <h4>El arte de transformar una idea musical en un universo sonoro vivo</h4>
      <p>
        Si la <strong>composición</strong> es el plano de una canción (melodía, acordes básicos y letra), el <strong>arreglo</strong> es toda su arquitectura, su iluminación y su paleta de colores: <em>¿Quién toca qué, en qué momento, en qué octava, con qué ritmo, qué dinámica y qué timbre?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Instrumentación &amp; timbres</strong>
          Elegir qué instrumentos o voces llevan la melodía, el bajo, la alfombra armónica y el ritmo, y cómo se combinan sus timbres.
        </div>
        <div class="physics-fact-item">
          <strong>Forma &amp; dramaturgia</strong>
          Construir el arco emocional desde una intro íntima hasta el estribillo, el puente y el final.
        </div>
        <div class="physics-fact-item">
          <strong>Registros &amp; voicings</strong>
          Repartir las notas desde el grave profundo hasta los agudos cristalinos para que cada instrumento respire sin emborronar el conjunto.
        </div>
        <div class="physics-fact-item">
          <strong>Diálogo, textura &amp; silencios</strong>
          Decidir cuándo toca todo el mundo (<em>tutti</em>), cuándo un instrumento responde en los silencios del canto y cuándo el vacío crea el escalofrío.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Función &amp; usos</span>
        <span class="k-ratio-chip">¿Por qué arreglar?</span>
      </div>
      <h4>¿Para qué sirve un arreglo y cuándo se utiliza?</h4>
      <p>
        Una misma canción con los mismos cuatro acordes puede convertirse en una <strong>balada íntima de piano</strong>, un <strong>tema funk contagioso</strong>, un <strong>coro a cappella a cuatro voces</strong> o un <strong>fresco orquestal de cine</strong>:
      </p>
      <ul class="article-steps-list">
        <li><strong>1. Guiar la atención del oído:</strong> El oído humano solo sigue de forma consciente <strong>2 o 3 planos sonoros simultáneos</strong>. Un buen arreglo despeja el registro medio para la voz o la melodía principal.</li>
        <li><strong>2. Traducir la emoción y el estilo:</strong> Los colchones de cuerda aportan calidez y amplitud, los metales breves dan impacto y una guitarra acústica crea cercanía.</li>
        <li><strong>3. Evitar la fatiga auditiva:</strong> Si todos los instrumentos tocan desde el primer compás, el oído se satura enseguida. Añadir y quitar capas mantiene cada estrofa y cada estribillo cautivadores.</li>
        <li><strong>4. Adaptar la música a un conjunto real:</strong> Grupo, cuarteto de cuerda, coro SATB, big band o piano solo: el arreglo ajusta la escritura a las tesituras y a los músicos presentes.</li>
        <li><strong>5. Cuidar las transiciones:</strong> Redobles de batería, bajadas de bajo, crescendos y pausas claras (<em>breaks</em>) enlazan las partes con fluidez.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Los 4 planos sonoros</span>
        <span class="k-ratio-chip">Reparto de funciones</span>
      </div>
      <h4>Las 4 capas fundamentales de un arreglo nítido</h4>
      <ul class="k-physics-list">
        <li><strong>1. Primer plano (lead / melodía):</strong> Voz o instrumento solista que cuenta la historia principal.</li>
        <li><strong>2. Base (bajo &amp; groove):</strong> El bajo pone la fundamental armónica mientras la batería y la percusión anclan el pulso.</li>
        <li><strong>3. Alfombra armónica (pad &amp; comping):</strong> Cuerdas tenidas, coros, órgano o acordes rítmicos de guitarra/piano en el centro del espectro.</li>
        <li><strong>4. Contracanto &amp; adornos (fills):</strong> Pequeñas respuestas melódicas colocadas justo cuando la melodía principal toma aire.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Boceto desnudo (melodía &amp; bajo)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. Arreglo completo de 4 capas</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Registros &amp; voicings</span>
        <span class="k-ratio-chip">Claridad vs. barro sonoro</span>
      </div>
      <h4>Por qué algunos arreglos suenan nítidos y otros confusos</h4>
      <ul class="k-physics-list">
        <li><strong>La ley de los armónicos (amplio abajo, cerrado arriba):</strong> Por debajo de <code>Do3 (C3)</code>, las terceras cerradas enturbian el grave (<em>Low-Interval Limit</em>). Reserva el grave para fundamentales, quintas y octavas, y coloca terceras, séptimas y extensiones en el registro medio y agudo.</li>
        <li><strong>Posición cerrada vs. posición abierta (drop-2):</strong> Bajar una octava la segunda nota desde arriba de un acorde cerrado abre al instante el espacio sonoro.</li>
        <li><strong>Complementariedad rítmica:</strong> Combina valores largos (colchones) con motivos cortos y precisos para evitar el enmascaramiento.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Confuso: terceras cerradas en el grave</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Nítido: voicing abierto bien escalonado</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Dinámica &amp; diálogo</span>
        <span class="k-ratio-chip">Call &amp; response • drop</span>
      </div>
      <h4>Mantener el interés de principio a fin</h4>
      <ul class="article-steps-list">
        <li><strong>Call &amp; response (pregunta / respuesta):</strong> El acompañamiento responde en los silencios de la voz principal.</li>
        <li><strong>Movimiento contrario &amp; contracanto:</strong> Una segunda línea melódica baja cuando la melodía sube, o se mueve durante una nota tenida.</li>
        <li><strong>La fuerza de retirarse (el «drop»):</strong> Quitar de repente casi todos los instrumentos durante un compás suele crear más impacto que añadir.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Call &amp; response (pregunta / respuesta)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Contrapunto en movimiento contrario</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Rearmonización &amp; lista de control</span>
        <span class="k-ratio-chip">Mismas notas, otro color</span>
      </div>
      <h4>Cambiar toda la emoción sin modificar ni una nota de la melodía</h4>
      <p>
        La <strong>rearmonización</strong> mantiene intacta la melodía mientras sustituye los acordes de debajo (p. ej., <code>Fmaj7 – Fm6 – Am9</code> en lugar de un simple <code>Do – Sol – Do</code>).
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Melodía sobre acordes sencillos (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ La misma melodía rearmonizada al estilo cine</button>
      </div>
      <div class="k-meta-box">
        <div><strong>5 preguntas clave para tus arreglos:</strong></div>
        <div>1. <strong>¿Quién tiene la palabra?</strong> Un solo elemento principal en primer plano cada vez.</div>
        <div>2. <strong>¿Dónde están las respiraciones?</strong> Coloca las respuestas en las pausas del canto.</div>
        <div>3. <strong>¿Está despejado el grave?</strong> Nada de terceras cerradas por debajo de <code>Do3 (C3)</code>.</div>
        <div>4. <strong>¿Contrastan de verdad estrofa y estribillo?</strong> Juega con la extensión de las octavas y la densidad.</div>
        <div>5. <strong>La prueba del botón de silencio:</strong> Si silenciar una pista no le quita nada a la canción, ¡dale un papel real o elimínala!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">A Orquestas &amp; grupos →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">A Cadencias &amp; armonía →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">A Física &amp; armónicos →</button>
      </div>
    </article>
  `;
}
function renderCircleOfFifthsTheoryHTML_ES() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. La idea clave</span>
        <span class="k-ratio-chip">3:2 • 12 tonalidades</span>
      </div>
      <h4>¿Qué es el círculo de quintas y por qué un círculo?</h4>
      <p>
        Justo después de la octava (<code>2:1</code>), la <strong>quinta justa (3:2)</strong> es el vínculo acústico más potente de la música. Al subir de quinta en quinta desde <strong>Do</strong> (<code>Do → Sol → Re → La → Mi → Si → Fa♯…</code>), cada paso eleva una sola nota para formar la siguiente sensible, añadiendo <strong>un sostenido (♯)</strong> en el sentido de las agujas del reloj. Al bajar por quintas (es decir, subiendo por <strong>cuartas</strong>: <code>Do → Fa → Si♭ → Mi♭ → La♭ → Re♭ → Sol♭</code>), el color se suaviza a cada paso y se añade <strong>un bemol (♭)</strong> en sentido contrario.
      </p>
      <p>
        Tras 6 pasos en cada dirección, el lado de los sostenidos y el de los bemoles se encuentran a <strong>las 6 en punto (Fa♯ / Sol♭)</strong>, donde, en el temperamento igual, 6 sostenidos y 6 bemoles caen exactamente en las mismas teclas del piano. Tras 12 quintas vuelves a Do (<strong>enarmonía</strong>). En lugar de memorizar 12 escalas aisladas, ¡tienes una sola brújula musical!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Sentido horario (+1 ♯) • quintas ascendentes</h5>
          <p><code>Do → Sol → Re → La → Mi → Si → Fa♯</code><br>El brillo sube paso a paso. Orden de los sostenidos: <code>Fa♯ – Do♯ – Sol♯ – Re♯ – La♯ – Mi♯</code> (<em>Fa – Do – Sol – Re – La – Mi – Si</em>).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Sentido antihorario (+1 ♭) • cuartas ascendentes</h5>
          <p><code>Do → Fa → Si♭ → Mi♭ → La♭ → Re♭ → Sol♭</code><br>El color se calienta y se calma. Orden inverso de los bemoles: <code>Si♭ – Mi♭ – La♭ – Re♭ – Sol♭ – Do♭</code> (<em>Si – Mi – La – Re – Sol – Do – Fa</em>).</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. Instrucciones de uso</span>
            <span class="k-ratio-chip">Lógica del reloj</span>
          </div>
          <h4>Leer y usar la rueda en 20 segundos</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Círculo exterior = mayor, círculo interior = relativo menor:</strong> Cada porción asocia una tonalidad mayor con su <strong>relativo menor</strong> justo debajo (<code>Do / Lam</code>, <code>Sol / Mim</code>, <code>Re / Sim</code>…). Ambas comparten exactamente <em>las mismas 7 notas y la misma armadura</em>: el menor solo desplaza el centro 3 semitonos más abajo (6.º grado / <em>La</em>).</li>
          <li><strong>El truco instantáneo para los sostenidos:</strong> Mira el <em>último sostenido</em> de la armadura y sube <strong>un semitono</strong>: ¡esa es tu tónica mayor! (p. ej., 2 sostenidos <code>Fa♯, Do♯</code> → un semitono por encima de <code>Do♯</code> = <strong>Re mayor</strong>).</li>
          <li><strong>El truco instantáneo para los bemoles:</strong> ¡El <em>penúltimo bemol</em> de la armadura da directamente nombre a la tonalidad mayor! (p. ej., 3 bemoles <code>Si♭, Mi♭, La♭</code> → el penúltimo es <strong>Mi♭ mayor</strong>; solo <code>1♭ = Fa mayor</code> se recuerda tal cual).</li>
          <li><strong>Leer izquierda, centro y derecha como una brújula:</strong> Toda casilla elegida vale <code>I</code> (tónica). ¡Su vecina de la izquierda es siempre la <strong>subdominante (IV)</strong> y su vecina de la derecha es siempre la <strong>dominante (V)</strong>!</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. Un superpoder musical</span>
            <span class="k-ratio-chip">Aplicaciones concretas</span>
          </div>
          <h4>¿Qué cambia en cuanto dominas el círculo?</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. Mapa instantáneo de los acordes de una tonalidad</strong>
            Observa las 3 porciones iluminadas arriba: ¡la tónica y sus dos vecinas inmediatas reúnen los <strong>6 acordes diatónicos principales</strong> de la tonalidad (<code>IV – I – V</code> por fuera + <code>ii – vi – iii</code> por dentro)! Miles de éxitos de pop, rock y folk caben en esta sola porción de tarta.
          </div>
          <div class="physics-fact-item">
            <strong>2. Transportar sin cálculo mental</strong>
            ¿Demasiado agudo para cantar? Gira ese bloque de 3 porciones alrededor del reloj: todas las relaciones se mantienen intactas (<code>I–V–vi–IV</code> en Do pasa un paso a <code>Sol–Re–Mim–Do</code> o, a la izquierda, a <code>Fa–Do–Rem–Si♭</code>).
          </div>
          <div class="physics-fact-item">
            <strong>3. Modulaciones suaves &amp; sorpresas</strong>
            Dos casillas vecinas solo difieren en <strong>una nota</strong> (¡6 notas comunes de 7!), lo que ofrece modulaciones fluidas entre estrofa y estribillo. Cruzar el círculo hasta el lado opuesto (6 pasos / tritono) renueva casi todas las notas para un efecto dramático máximo.
          </div>
          <div class="physics-fact-item">
            <strong>4. Oído armónico &amp; lectura más rápidos</strong>
            ¡Fíjate en cómo las fundamentales de las famosas progresiones de jazz/pop (<code>iii – vi – ii – V – I</code>) avanzan <em>en sentido antihorario</em> paso a paso por la rueda (<code>Mi → La → Re → Sol → Do</code>)! Tu oído anticipa geométricamente la siguiente fundamental.
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. Ejercicios prácticos</span>
            <span class="k-ratio-chip">Tocar &amp; escuchar</span>
          </div>
          <h4>4 formas concretas de practicar con el círculo</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Salir del dúo «Do &amp; Sol»:</strong> Toma cualquier frase, escala o progresión y desplázala un paso en sentido horario cada día (<code>Do → Sol → Re → La</code>) o por las tonalidades de viento (<code>Fa → Si♭ → Mi♭ → La♭</code>). En 12 días habrás recorrido todo el mástil o todo el teclado.</li>
          <li><strong>Escuchar las progresiones por quintas (<code>vi–ii–V–I</code>):</strong> Cuenta retrocediendo hacia las 12: ¡cada acorde actúa como una minidominante atraída por la porción siguiente! Pulsa el botón de abajo para sentir esa gravedad magnética en Do mayor.</li>
          <li><strong>Tomar prestado un color vecino (dominantes secundarias):</strong> En Do mayor, ¿quieres más impulso antes de <code>Sol (V)</code>? Toma prestado el <code>Fa♯</code> de la vecina de la derecha para convertir el menor <code>ii (Rem)</code> en un luminoso <strong>Re7 (V/V)</strong> que apunta directo a Sol.</li>
          <li><strong>Contraponer llamada cálida y vuelo luminoso:</strong> Girar a la izquierda en la rueda (<code>I → IV → ♭VII</code>) da una base soul y asentada; subir a la derecha (<code>I → V → V/V</code>) insufla impulso y luminosidad.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ Escuchar la gravedad del círculo (Lam–Rem–Sol7–Do)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ Escuchar el impulso horario (Do–Re (V/V)–Sol–Do)</button>
        </div>
      </div>
    </details>
  `;
}
function renderInstrumentModuleHTML_ES(refKey) {
  const mod = INSTRUMENT_MODULES_DATA_ES[refKey];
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
        <span class="inst-meta-pill">Extensión: ${item.range}</span>
        <span class="inst-meta-pill">${item.tuning}</span>
      </div>
      <p><strong>Función:</strong> ${item.role}</p>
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
        <span class="k-card-tag tag-lilac">Técnica &amp; consejos de escucha</span>
        <span class="k-ratio-chip">Para profundizar</span>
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
function getIntervalNamingGuideHTML_ES() {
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
}
function renderKeysReferenceHTML_ES(circleFilter = "all") {
  const list = KEYS_CIRCLE_DATA_ES.filter(k => circleFilter === "all" || k.group === circleFilter);

  const theoryIntro = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Concepto básico</span>
        <span class="k-ratio-chip">Tonalidad &amp; armaduras</span>
      </div>
      <h4>Escala vs. tonalidad: ¿qué hace realmente una tonalidad?</h4>
      <p>
        Una <strong>escala</strong> no es más que una lista ordenada de alturas (p. ej., Do–Re–Mi–Fa–Sol–La–Si–Do). Una <strong>tonalidad</strong> describe todo el <em>sistema de gravedad magnética</em> alrededor de un centro: fija el punto de reposo (<strong>tónica / fundamental</strong>), el color (<strong>mayor</strong> luminoso vs. <strong>menor</strong> profundo) y las alteraciones permanentes mediante la <strong>armadura</strong> (♯ o ♭).
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>¿Por qué existen las armaduras?</strong>
          Toda escala mayor exige exactamente el mismo esquema de distancias: <code>T – T – ½T – T – T – T – ½T</code> (semitonos entre 3–4 y 7–8). Si se parte de <code>Sol</code> en lugar de Do, el 7.º grado (<code>Fa</code>) queda demasiado bajo: ¡hay que subirlo a <code>Fa♯</code> para recuperar la sensible!
        </div>
        <div class="physics-fact-item">
          <strong>Armadura vs. alteración accidental</strong>
          La <strong>armadura</strong>, colocada justo al lado de la clave, se aplica a toda la pieza. Una <strong>alteración accidental</strong> en medio de un compás solo vale hasta la siguiente barra de compás, para un matiz pasajero.
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>Explorar con la vista &amp; el oído:</strong> Abre la rueda interactiva del círculo de quintas con acordes y modulaciones en directo.</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Abrir el círculo de quintas →</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Lógica del círculo de quintas</span>
        <span class="k-ratio-chip">3:2 → 12 tonalidades</span>
      </div>
      <h4>Por qué las 12 tonalidades forman un reloj perfecto</h4>
      <p>
        Justo después de la octava (2:1), la <strong>quinta justa (3:2)</strong> es el vínculo armónico más fuerte de la música. Avanza en el sentido de las agujas del reloj por quintas ascendentes (<code>Do → Sol → Re → La → Mi → Si → Fa♯</code>): cada paso añade un nuevo <strong>sostenido (♯)</strong>. Retrocede en sentido contrario por cuartas ascendentes (<code>Do → Fa → Si♭ → Mi♭ → La♭ → Re♭ → Sol♭</code>): cada paso añade un nuevo <strong>bemol (♭)</strong>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Sentido horario: tonalidades con sostenidos (♯)</h5>
          <p><strong>Orden de las tonalidades:</strong> <em>Sol, Re, La, Mi, Si, Fa♯</em>.<br><strong>Orden de los sostenidos:</strong> <code>Fa♯ – Do♯ – Sol♯ – Re♯ – La♯ – Mi♯</code> (<em>Fa Do Sol Re La Mi Si</em>: ¡el último sostenido es siempre la sensible, un semitono por debajo de la tónica!).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Sentido antihorario: tonalidades con bemoles (♭)</h5>
          <p><strong>Orden de las tonalidades:</strong> <em>Fa, Si♭, Mi♭, La♭, Re♭, Sol♭</em>.<br><strong>Orden de los bemoles:</strong> <code>Si♭ – Mi♭ – La♭ – Re♭ – Sol♭ – Do♭</code> (<em>Si Mi La Re Sol Do Fa</em>). Truco: ¡el <strong>penúltimo bemol</strong> da nombre a la tonalidad mayor!</p>
        </div>
      </div>
      <p class="k-tip"><strong>Coma pitagórica &amp; enarmonía:</strong> Apilar 12 quintas puras 3:2 supera 7 octavas en unos 23,5 cents (la <em>coma pitagórica</em>). El <strong>temperamento igual moderno</strong> reparte esa microdiferencia entre las 12 quintas, de modo que <code>Fa♯ mayor</code> (6♯) y <code>Sol♭ mayor</code> (6♭) coinciden exactamente en las mismas teclas del piano.</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. Atlas completo de las 12 tonalidades</h2>
    </div>

    <div class="k-filter-row" aria-label="Filtrar las tonalidades por armadura">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">Las 12 tonalidades</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">Do / Lam (0 alt.)</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">Sostenidos (♯)</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">Bemoles (♭)</button>
    </div>
  `;

  const keyCards = list.map(k => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${k.group === "neutral" ? "tag-sage" : k.group === "sharp" ? "tag-peach" : "tag-lilac"}">${k.sigBadge}</span>
        <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
      </div>
      <h4>${k.majorName} &amp; relativo ${k.minorName}</h4>
      <p><strong>Armadura:</strong> ${k.accidentalList}</p>
      <p><strong>Acordes diatónicos:</strong> <code>${k.chords}</code></p>
      <p class="k-tip">${k.instrumentTip}</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ Cadencia ${k.majorName.split(" ")[0]} may.</button>
        <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName}</button>
      </div>
    </article>
  `).join("");

  const extraSections = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Las 3 caras del menor</span>
        <span class="k-ratio-chip">Por qué hay 3 escalas menores</span>
      </div>
      <h4>Menor natural, armónica &amp; melódica (en La menor)</h4>
      <p>
        Mientras el mayor mantiene una forma única, la música en menor usa tres variantes complementarias porque al menor natural le falta una sensible a un semitono de la tónica (<code>Sol → La</code> es un tono entero, menos incisivo que <code>Sol♯ → La</code>):
      </p>
      <ul class="k-physics-list">
        <li><strong>Menor natural (eólica):</strong> Toma exactamente la armadura de su relativo mayor (<code>La–Si–Do–Re–Mi–Fa–Sol–La</code>). Folk, auténtica y fluida.</li>
        <li><strong>Menor armónica:</strong> Eleva el 7.º grado (<code>Sol → Sol♯</code>) para que el grado V se convierta en una verdadera <strong>dominante mayor (Mi7)</strong>. Deja un intervalo expresivo de 3 semitonos entre <code>Fa</code> y <code>Sol♯</code>.</li>
        <li><strong>Menor melódica:</strong> Suaviza ese salto para los cantantes elevando también el 6.º grado al subir (<code>Fa → Fa♯, Sol → Sol♯</code>); la música clásica suele bajar de nuevo en menor natural, mientras que el jazz mantiene la forma elevada en ambos sentidos.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ La menor natural</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ La menor armónica</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ La menor melódica</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Relaciones entre tonalidades &amp; modulaciones</span>
        <span class="k-ratio-chip">Cambiar de tonalidad</span>
      </div>
      <h4>Cómo dialogan las tonalidades &amp; modulan con suavidad</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Relativo menor / mayor (3 semitonos de distancia)</strong>
          Comparten exactamente las mismas notas y la misma armadura: <code>Do mayor ↔ La menor</code>, <code>Sol mayor ↔ Mi menor</code>. Pasar de un centro al otro resulta natural y evidente.
        </div>
        <div class="physics-fact-item">
          <strong>Homónimo mayor / menor (misma tónica)</strong>
          Mantienen la misma tónica pero intercambian mayor y menor: <code>Do mayor ↔ Do menor</code> (¡3 bemoles de diferencia!). Ofrece giros teatrales como la famosa «tercera de picardía».
        </div>
        <div class="physics-fact-item">
          <strong>Tonalidades vecinas (vecinas en el círculo)</strong>
          Las vecinas a un paso en sentido horario o antihorario (<code>Do mayor ↔ Sol</code> o <code>Fa</code>) solo difieren en una nota. Los acordes pivote (como <code>Lam</code>) aseguran transiciones imperceptibles.
        </div>
        <div class="physics-fact-item">
          <strong>Mediantes cromáticas &amp; modulación de un tono</strong>
          Deslizarse una tercera (<code>Do → La♭</code> o <code>Mi</code>) cambia varias alteraciones de golpe para un efecto de pantalla grande inmediato, mientras que una subida directa de un semitono o un tono en el último estribillo multiplica la energía.
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ Homónimos Do ↔ Dom</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ Mediante Do → La♭ → Do</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. Instrumentos transpositores &amp; color de las tonalidades</span>
        <span class="k-ratio-chip">Práctica de conjunto</span>
      </div>
      <h4>Por qué los vientos no leen la misma armadura que el piano</h4>
      <p>
        Mientras que el piano, las cuerdas y la flauta leen en <strong>Do (sonido real)</strong>, muchos instrumentos de viento transportan para que las mismas digitaciones sirvan de un modelo a otro:
      </p>
      <ul class="k-physics-list">
        <li><strong>Instrumentos en Si♭ (trompeta, clarinete, saxofón tenor):</strong> Un <code>Do</code> escrito suena como un <code>Si♭</code> real (una segunda mayor más grave en trompeta y clarinete; en el saxo tenor, una octava más: una novena mayor). Cuando el grupo toca en <code>Si♭ mayor (2♭)</code>, ¡la trompeta lee tranquilamente en <code>Do mayor (0 alteraciones)</code>!</li>
        <li><strong>Instrumentos en Mi♭ (saxofón alto, saxo barítono):</strong> Un <code>Do</code> escrito suena como un <code>Mi♭</code> real (una sexta mayor por debajo en el saxo alto; en el barítono, una octava más). Cuando el conjunto toca en <code>Mi♭ mayor (3♭)</code>, el saxo alto lee en <code>Do mayor</code>.</li>
        <li><strong>Instrumentos en Fa (trompa, corno inglés):</strong> Un <code>Do</code> escrito suena una quinta justa más grave, como un <code>Fa</code> real.</li>
      </ul>
      <p class="k-tip"><strong>«Carácter» de las tonalidades:</strong> Antes del temperamento igual, las desigualdades de afinación daban a cada tonalidad un aroma propio (<em>Re♭</em> aterciopelado, <em>Re</em> brillante). Hoy las 12 tonalidades comparten las mismas proporciones matemáticas, pero los instrumentos reales siguen coloreando cada tonalidad con sus cuerdas al aire, su tubo acústico y la tesitura vocal.</p>
    </article>
  `;

  return theoryIntro + `<div class="knowledge-list">${keyCards}</div>` + extraSections;
}
function renderModesReferenceHTML_ES(familyFilter = "all") {
  const list = MODES_ENCYCLOPEDIA_ES.filter(m => familyFilter === "all" || m.family === familyFilter);

  const introHeader = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Principio fundamental</span>
        <span class="k-ratio-chip">Relativo vs. paralelo</span>
      </div>
      <h4>¿Qué es exactamente un modo?</h4>
      <p>
        Un <strong>modo</strong> nace cuando se usan exactamente las mismas notas pero se elige otra nota como <strong>centro de reposo (tónica)</strong>. Quédate solo en las teclas blancas del piano (notas de Do mayor) y cada punto de partida dibuja una nueva secuencia de tonos y semitonos: empieza en <code>Re</code> para el <em>dórico</em>, <code>Mi</code> para el <em>frigio</em>, <code>Fa</code> para el <em>lidio</em>, <code>Sol</code> para el <em>mixolidio</em>, <code>La</code> para el <em>eólico</em> o <code>Si</code> para el <em>locrio</em>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. Enfoque relativo (mismas teclas)</h5>
          <p>Práctico en el teclado: «Re dórico usa las mismas teclas que Do mayor». Al principio engaña más al oído, porque Do sigue atrayéndolo.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. Enfoque paralelo (¡misma fundamental!)</h5>
          <p><strong>La clave de la escucha:</strong> ¡toca los 7 modos partiendo de <code>Do</code>! Una sola nota distintiva revela entonces el color al instante (p. ej., <code>Do → Fa♯</code> = lidio, <code>Do → Si♭</code> = mixolidio).</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">El espectro de luminosidad modal</span>
        <span class="k-ratio-chip">Claro → oscuro</span>
      </div>
      <h4>Ordenados del más luminoso al más oscuro (según el círculo de quintas)</h4>
      <p>
        Ordena los 7 modos eclesiásticos del más radiante al más tenebroso en lugar de por grados 1–7: en cada paso, <strong>una sola nota baja un semitono</strong>, exactamente en el orden del círculo de quintas:
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. Lidio (♯4)</span>
        <span class="mode-spec-chip">2. Jónico</span>
        <span class="mode-spec-chip">3. Mixolidio (♭7)</span>
        <span class="mode-spec-chip">4. Dórico (♭3, ♭7)</span>
        <span class="mode-spec-chip">5. Eólico (+♭6)</span>
        <span class="mode-spec-chip">6. Frigio (+♭2)</span>
        <span class="mode-spec-chip is-dark">7. Locrio (+♭5)</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="Filtrar los modos">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">Todos (9)</button>
      <button class="k-filter-pill ${familyFilter === "major" ? "active" : ""}" aria-pressed="${familyFilter === "major"}" data-mfilter="major">Familia mayor (3)</button>
      <button class="k-filter-pill ${familyFilter === "minor" ? "active" : ""}" aria-pressed="${familyFilter === "minor"}" data-mfilter="minor">Familia menor (4)</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">Variantes menores (2)</button>
    </div>
  `;

  const cards = list.map(m => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${m.family === "major" ? "tag-peach" : m.family === "minor" ? "tag-lilac" : "tag-sage"}">${m.familyLabel} • ${m.brightness}</span>
        <span class="k-ratio-chip">${m.formula}</span>
      </div>
      <h4>${m.name} (ejemplo sobre ${m.rootLabel})</h4>
      <p class="k-char">${m.stammton}</p>
      <p><strong>Nota de color:</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>Estructura:</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
      <p>${m.desc}</p>
      <p>${m.usage}</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-mode-scale="${m.id}">▶ Escala (${m.rootLabel})</button>
        <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ Bucle: ${m.vamp}</button>
      </div>
    </article>
  `).join("");

  const tipsCard = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Composición &amp; armonía modal</span>
        <span class="k-ratio-chip">Mantener el centro modal</span>
      </div>
      <h4>Escribir modal sin recaer sin querer en mayor</h4>
      <ul class="k-physics-list">
        <li><strong>Evita el tritono de la escala madre:</strong> En las notas de Do mayor, <code>Fa</code> y <code>Si</code> forman el tritono de Sol7, que arrastra el oído directamente hacia Do. ¿Compones en Re dórico o Sol mixolidio? Evita insistir en Sol7 → Do para proteger el hogar del modo.</li>
        <li><strong>Apóyate en bucles de dos acordes:</strong> En lugar de largas cadencias funcionales, haz respirar tu pieza entre la tónica y el acorde vecino que contiene la <strong>nota característica</strong> (p. ej., <code>Dom – Fa</code> en Do dórico realza el <code>La</code> luminoso).</li>
        <li><strong>Ancla con un bordón (pedal):</strong> Mantener una quinta vacía en el bajo fija al instante el centro modal: cada intervalo característico brilla enseguida por encima.</li>
      </ul>
    </article>
  `;

  return introHeader + `<div class="knowledge-list">${cards}</div>` + tipsCard;
}
function renderNotationReferenceHTML_ES() {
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
        <span class="k-card-tag tag-peach">1. El pentagrama de 5 líneas</span>
        <span class="k-ratio-chip">Líneas &amp; espacios</span>
      </div>
      <h4>Cómo la música se vuelve legible sobre el papel</h4>
      <p>
        La partitura funciona como un sistema de coordenadas: el <strong>eje vertical</strong> representa la altura (más arriba = más agudo, más abajo = más grave) y el <strong>eje horizontal</strong> hace avanzar el tiempo de izquierda a derecha.
      </p>
      <ul class="k-physics-list">
        <li><strong>Contar siempre de abajo arriba:</strong> Un pentagrama tiene <strong>5 líneas</strong> (la 1.ª abajo hasta la 5.ª arriba) y <strong>4 espacios</strong> entre ellas.</li>
        <li><strong>Alternancia línea – espacio:</strong> Pasar de una línea al espacio vecino equivale siempre a avanzar <strong>un solo escalón diatónico</strong> (<code>C → D → E → F → G → A → B</code> / Do a Si).</li>
        <li><strong>Por qué la clave es imprescindible:</strong> Sin clave, las líneas están mudas: es la clave la que fija una <em>nota de referencia precisa</em> en una de las líneas.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Nombres de notas &amp; octavas</span>
        <span class="k-ratio-chip" dir="ltr">C3 • C4 • C5</span>
      </div>
      <h4>¿Qué do? Números de octava &amp; do central</h4>
      <p>
        Las siete notas <code>do re mi fa sol la si</code> (<code>C D E F G A B</code>) se repiten a lo largo de todo el teclado. Por eso el nombre solo indica <em>qué</em> tecla del patrón se busca, pero no <em>dónde</em> está. Con el número de octava se fija una única tecla: <code>C4</code> no es un do cualquiera, sino el do central del piano.
      </p>
      <ul class="k-physics-list">
        <li><strong>Cada octava empieza en do:</strong> cada número va de <code>do</code> a <code>si</code> y solo cambia en el siguiente do. Por eso el si justo <em>debajo</em> de <code>C4</code> es <code>B3</code>.</li>
        <li><strong>Notación científica (internacional):</strong> el do central es <code>C4</code> y el la de afinación <code>A4</code> = 440 Hz. Una octava más arriba: <code>C5</code>; una más abajo: <code>C3</code>. El piano va de <code>A0</code> a <code>C8</code>.</li>
        <li><strong>Ojo con la numeración franco-belga:</strong> en algunos países (también en muchos conservatorios de España) se numera una octava más abajo. Allí el do central se llama <em>do3</em> y el la de afinación <em>la3</em>. <code>C4</code> y <em>do3</em> son la misma tecla.</li>
        <li><strong>Notación alemana (Helmholtz):</strong> mayúsculas, minúsculas y comillas. <code>C</code> (octava grande) = C2, <code>c</code> (octava pequeña) = C3, <code>c'</code> = C4, <code>c''</code> = C5, <code>c'''</code> = C6. Más abajo: <code>C₁</code> (contraoctava, = C1) y <code>C₂</code> (= C0). Estos nombres vienen de la antigua tablatura de órgano alemana, donde se trazaba una raya sobre la letra por cada octava más aguda.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>Clave de fa: C2, C3, C4</h5>
          <p>Tres do a distancia de octava: <code>C2</code> en la 2.ª línea adicional inferior, <code>C3</code> en el 2.º espacio y <code>C4</code> en la 1.ª línea adicional superior.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C2</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ C3</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>Clave de sol: C4, C5, C6</h5>
          <p>La clave de sol continúa: <code>C4</code> en la 1.ª línea adicional inferior, <code>C5</code> en el 3.er espacio y <code>C6</code> en la 2.ª línea adicional superior.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ C5</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ C6</button>
          </div>
        </div>
      </div>
      <p><strong>Todas las octavas del piano de un vistazo:</strong></p>
      <ul class="k-physics-list">
        <li><strong>Octava 0</strong> (<code>C₂ – B₂</code>): solo las tres teclas más graves del piano, desde <code>A0</code> (27,5 Hz).</li>
        <li><strong>Octava 1</strong> (contraoctava, <code>C₁ – B₁</code>): los bajos más profundos, p. ej. el <code>E1</code> grave del contrabajo y del bajo eléctrico (41 Hz).</li>
        <li><strong>Octava 2</strong> (octava grande, <code>C – B</code>): p. ej. la cuerda do del violonchelo y el mi grave (<code>E2</code>) de la guitarra.</li>
        <li><strong>Octava 3</strong> (octava pequeña, <code>c – b</code>): el núcleo de las voces masculinas; la nota más grave del violín es <code>G3</code>.</li>
        <li><strong>Octava 4</strong> (<code>c' – b'</code>): el do central y el la de afinación <code>A4</code> = 440 Hz.</li>
        <li><strong>Octava 5</strong> (<code>c'' – b''</code>): voces femeninas agudas, flauta y violín.</li>
        <li><strong>Octava 6</strong> (<code>c''' – b'''</code>): flautín y sobreagudos de soprano: la Reina de la Noche llega hasta el <code>F6</code>.</li>
        <li><strong>Octava 7</strong> (<code>c'''' – b''''</code>), y por encima solo el <code>C8</code>, la tecla más aguda del piano.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>En esta app:</strong> los nombres bajo las notas siguen tu ajuste «Notación de alturas» en los ajustes de la app: «Internacional» muestra <code>C4</code>, <code>F♯5</code>, <code>B2</code>; «Alemana» muestra <code>c'</code>, <code>fis''</code>, <code>H</code>.</div>
        <div><strong>Cuidado con teclados &amp; DAW:</strong> algunos programas e instrumentos (p. ej. Ableton Live o los teclados Yamaha) llaman <code>C3</code> al do central en lugar de <code>C4</code>. El número MIDI es inequívoco: el do central siempre es la nota 60.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Las 3 claves principales (y claves especiales)</span>
        <span class="k-ratio-chip">Sol • Fa • Ut 3</span>
      </div>
      <h4>Tres miradas sobre el mismo teclado</h4>
      <p>
        La línea resaltada en naranja indica el <strong>punto de anclaje</strong> exacto de cada clave. Recuerda esa única referencia para deducir todas las notas vecinas en un instante.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>Clave de Sol (G)</h5>
          <p>Su rizo central rodea la <strong>2.ª línea = Sol4 (G4)</strong>. Estándar para el canto (soprano/contralto), el violín, la flauta, la trompeta, la guitarra y la mano derecha del piano.</p>
          <p><strong>Referencias (abajo → arriba):</strong> líneas <em>Mi – Sol – Si – Re – Fa</em>; espacios <em>Fa – La – Do – Mi</em>.</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Escuchar el anclaje G4</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>Clave de Fa (F)</h5>
          <p>Los dos puntos rodean la <strong>4.ª línea = Fa3 (F3)</strong>. Imprescindible para la mano izquierda del piano, el violonchelo, el contrabajo, el bajo, el trombón y las voces graves.</p>
          <p><strong>Referencias (abajo → arriba):</strong> líneas <em>Sol – Si – Re – Fa – La</em>; espacios <em>La – Do – Mi – Sol</em>.</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Escuchar el anclaje F3</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Clave de Do en 3.ª línea (contralto)</h5>
          <p>Su centro apunta directamente a la <strong>3.ª línea (central) = Do central (C4)</strong>. Clave natural de la viola (orquesta) y de muchas partituras polifónicas.</p>
          <p><strong>Truco de simetría:</strong> <code>C4</code> en el centro coloca <em>Mi</em> (4.ª) y <em>Sol</em> (5.ª) por encima, y <em>La</em> (2.ª) y luego <em>Fa</em> (1.ª) justo por debajo.</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Escuchar el anclaje C4</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>El mismo Do central (C4) une las tres claves:</strong> En <strong>clave de Sol</strong> está en la 1.ª línea adicional <em>por debajo</em>; en <strong>clave de Do en 3.ª</strong>, justo en el <em>centro (3.ª línea)</em>; en <strong>clave de Fa</strong>, en la 1.ª línea adicional <em>por encima</em>.</div>
        <div><strong>Claves especiales (vista previa):</strong> La <strong>clave de Do en 4.ª (tenor)</strong> coloca el mismo Do central en la 4.ª línea para los pasajes agudos del violonchelo, el fagot o el trombón, mientras que las claves octavadas (clave de sol con un pequeño 8 debajo o encima) evitan amontonar líneas para la guitarra o el flautín.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Hasta 3 líneas adicionales</span>
        <span class="k-ratio-chip">±3 líneas adic.</span>
      </div>
      <h4>Leer arriba y abajo sin contar línea a línea</h4>
      <p>
        Cuando la melodía sale de las 5 líneas, unos trazos cortos llamados <strong>líneas adicionales</strong> prolongan localmente el pentagrama. Aquí practicas con hasta <strong>3 líneas adicionales arriba y abajo</strong>: la tesitura real de las partituras de orquesta y de piano.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>Clave de Sol: ±3 líneas adicionales</h5>
          <p>A la izquierda: 3.ª, 2.ª y 1.ª líneas por debajo (<code>F3 – A3 – C4</code>); en el centro: <code>B4</code>; a la derecha: 1.ª, 2.ª y 3.ª líneas por encima (<code>A5 – C6 – E6</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>Clave de Fa: graves profundos &amp; agudo melódico</h5>
          <p>Hacia abajo: 3 líneas descienden hasta <code>A1</code>; hacia arriba: el Do central (<code>C4</code>) se abre hasta <code>E4</code> y <code>G4</code>.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Memoriza 2 balizas fuera del pentagrama:</strong> Fija la 1.ª y la 2.ª línea adicional (p. ej., <code>C4</code> y <code>A3</code> bajo la clave de Sol, <code>A5</code> y <code>C6</code> por encima) para identificar al instante cada grado vecino.</li>
        <li><strong>Localiza los saltos de tercera:</strong> Pasar directamente de una línea adicional a la siguiente salta siempre una <strong>tercera</strong> (principio de los acordes apilados).</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Alteraciones &amp; sistemas de nombres</span>
        <span class="k-ratio-chip">♯ • ♭ • B vs H</span>
      </div>
      <h4>Teclas negras, enarmonía &amp; la particularidad alemana</h4>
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
            <li><strong>Sostenido (<code>♯</code>):</strong> Sube la nota <strong>1 semitono</strong> (una tecla a la derecha). <code>F</code> se convierte en <code>F♯</code>.</li>
            <li><strong>Bemol (<code>♭</code>):</strong> Baja la nota <strong>1 semitono</strong> (una tecla a la izquierda). <code>G</code> se convierte en <code>G♭</code>.</li>
            <li><strong>Enarmonía:</strong> En un teclado, <code>F♯</code> y <code>G♭</code> tocan exactamente la misma tecla negra: solo su función armónica cambia la escritura.</li>
            <li><strong>Atención a la notación alemana:</strong> En la notación alemana, la nota blanca <em>Si (B)</em> se escribe <strong>H</strong>, ¡y el <em>Si♭ (B♭)</em> se escribe <strong>B</strong>! Cambia fácilmente entre ambos sistemas en los <em>Ajustes de la app</em>.</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Armaduras &amp; lectura a primera vista</span>
        <span class="k-ratio-chip">Armadura ♯/♭ + ♮</span>
      </div>
      <h4>Cuando las alteraciones se aplican a todo el pentagrama</h4>
      <p>
        En lugar de volver a escribir un <code>♯</code> o un <code>♭</code> delante de cada nota, la armadura colocada <strong>justo después de la clave</strong> modifica automáticamente esos grados en <strong>todas las octavas</strong> hasta que aparece un becuadro (<code>♮</code>).
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Tonalidades con sostenidos (orden: Fa – Do – Sol – Re – La – Mi)</h5>
          <p>En <strong>Re mayor (2♯)</strong>, cada <code>Fa</code> se convierte en <code>Fa♯</code> y cada <code>Do</code> en <code>Do♯</code>; solo el becuadro (<code>♮</code>) delante de la 3.ª nota devuelve el Fa natural.</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>Tonalidades con bemoles (orden: Si – Mi – La – Re – Sol – Do)</h5>
          <p>En <strong>Mi♭ mayor (3♭)</strong>, <code>Si♭</code>, <code>Mi♭</code> y <code>La♭</code> rigen todo el pentagrama desde el principio hasta que aparezca, si acaso, un becuadro (<code>♮</code>).</p>
        </div>
      </div>
    </article>
  `;
}
function renderPhysicsReferenceHTML_ES() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Cómo nace el sonido</span>
        <span class="k-ratio-chip">aprox. 343 m/s</span>
      </div>
      <h4>Del aire que vibra a la curva sinusoidal</h4>
      <p>
        Pulsa una cuerda de guitarra o tararea una nota: algo vibra muy deprisa hacia delante y hacia atrás. Ese temblor empuja las moléculas de aire vecinas y envía una onda de presión a unos <strong>343 metros por segundo</strong> (¡más de 1200 km/h!). Cuando llega a tu oído, el tímpano vibra al mismo ritmo y el cerebro lo traduce en música.
      </p>
      <p>
        Imagina un columpio que va y viene sin la menor sacudida: si se dibuja ese movimiento regular en el tiempo, se obtiene una <strong>sinusoide</strong> (<em>curva seno</em>). Es el ladrillo elemental del sonido: <strong>una sola frecuencia pura</strong>, sin nada alrededor. Los instrumentos reales dibujan ondas mucho más abolladas, porque mezclan varias vibraciones a la vez.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Sinusoide pura (1 frecuencia)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Curva en S bien redonda y sin picos: suena lisa y neutra, como un diapasón o un silbido suave.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Sonido real (fundamental + armónicos)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Varias sinusoides se apilan. Esos picos y valles dan a cada instrumento su personalidad.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Hercios (Hz) = velocidad</strong>
          <span><code>65 Hz</code> (<code>Do2</code> grave) vibra 65 veces por segundo: ¡una onda de <strong>5,24 metros</strong> en la habitación! <code>440 Hz</code> (<code>La4</code>) mide solo <strong>78 cm</strong>.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Octava = velocidad doblada</strong>
          <span>Tu oído razona en proporciones: saltar <code>220 → 440 Hz</code> (+220 Hz) y <code>440 → 880 Hz</code> (+440 Hz) da exactamente la misma impresión: ¡2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Amplitud = volumen</strong>
          <span>La amplitud del movimiento (en decibelios, dB) hace el sonido más fuerte o más débil, sin cambiar nunca la altura de la nota.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Forma de onda = timbre</strong>
          <span>Onda lisa = sonido suave tipo flauta. Onda dentada = sonido mordiente tipo trompeta o guitarra saturada.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>Para probar: saltos de octava &amp; formas de onda en Do4 (261,6 Hz):</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Sinusoide pura</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Triangular (más suave)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Diente de sierra (mordiente)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. El espectro de frecuencias</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>La huella dactilar del sonido: ¿qué esconde una nota?</h4>
      <p>
        Si un piano y una guitarra tocan exactamente el mismo <code>Do4</code>, los reconoces al instante, ¡aunque la nota base tenga la misma frecuencia! El secreto es el <strong>espectro de frecuencias</strong>: cada sonido real es en realidad un equipo de sinusoides que resuenan juntas.
      </p>
      <p>
        Un espectro (como un analizador de ecualizador) muestra, igual que una radiografía, qué frecuencias suenan y con qué volumen: a la izquierda del todo está la fundamental (<code>1×</code>) y a la derecha sus armónicos más rápidos (<code>2×</code> a <code>10×</code>). Elige un sonido para ver y oír su receta:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Sinusoide pura:</strong> Una sola barra en 1×, cero armónicos. Un sonido muy liso, casi neutro, sin frecuencias agudas que lo coloreen.">▶ Sinusoide (Do4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Piano (sample):</strong> Fundamental sólida y primeros armónicos redondos que se apagan con suavidad hacia arriba: de ahí esa redondez cálida.">▶ Piano (sample Do4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Guitarra (sample):</strong> La cuerda pulsada inyecta claramente más energía en la parte media y alta del espectro: eso da el mordiente y el chasquido del ataque.">▶ Guitarra (sample Do4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Cuerdas (sample):</strong> El arco mantiene incluso los armónicos agudos (6×–10×) de forma continua, ofreciendo ese grano sedoso que atraviesa fácilmente una mezcla.">▶ Cuerdas (sample Do4)</button>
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
          <strong>Sinusoide pura:</strong> Una sola barra en 1×, cero armónicos. Un sonido muy liso, casi neutro, sin frecuencias agudas que lo coloreen.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Subgraves &amp; graves (20 – 250 Hz)</strong>
          <span>Bombo, bajo, base. Ondas tan amplias que a menudo se sienten en el pecho antes de distinguirlas.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Medios &amp; cuerpo (250 Hz – 2 kHz)</strong>
          <span>Voz, cuerpo del piano, acordes de guitarra. Demasiada energía aquí vuelve el sonido «apagado» enseguida.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Presencia &amp; ataque (2 – 6 kHz)</strong>
          <span>Consonantes («T», «K»), chasquido de la púa y claridad. Zona en la que el oído es ultrasensible.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Aire &amp; brillo (6 – 20 kHz)</strong>
          <span>Destello de los platillos, soplo sutil y detalles sedosos hasta los límites de la audición humana.</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Laboratorio de ondas interactivo</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Pausar</button>
      </div>
      <h4>Observar en directo cómo se funden dos ondas</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        Las líneas de puntos marcan <strong>1 ciclo completo de la fundamental (verde)</strong>. Debajo vibra la <strong>2.ª nota (naranja)</strong>, y la pista 3, abajo del todo, muestra su verdadera <strong>onda combinada</strong> tal como llega a tu tímpano.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_ES["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Octava (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">Quinta (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">Cuarta (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">3.ª may (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">3.ª men (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">6.ª may (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Tritono (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">2.ª men (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. La escala oculta de la naturaleza</span>
        <span class="k-ratio-chip">1× a 12× la fundamental</span>
      </div>
      <h4>Ondas estacionarias &amp; serie armónica (1.º–12.º)</h4>
      <p>
        Fija una cuerda por sus dos extremos y púlsala: como los bordes no se mueven, vibra entera Y a la vez se divide en mitades (2× más rápido), en tercios (3×), en cuartos (4×)… ¡Una sola nota contiene de forma natural toda una escala de armónicos ocultos!
      </p>
      <p>
        ¡Toca las fichas! Los sonidos marcados en violeta <strong>7</strong> y <strong>11</strong> («Fa de la trompa alpina») caen <em>entre</em> dos teclas del piano: armónicos naturales puros.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_ES.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">Arm. #${ot.num}</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Por qué el mayor parece tan natural:</strong> Los armónicos <strong>4 : 5 : 6</strong> forman enseguida un acorde mayor luminoso cerca de la base. ¡El acorde menor puro se esconde mucho más arriba, hacia <strong>10 : 12 : 15</strong>!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_ES.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Serie completa (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Acorde mayor (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Acorde menor (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Batimientos acústicos</span>
        <span class="k-ratio-chip">Diferencia en Hz = puls./s</span>
      </div>
      <h4>Cuando las ondas «bombean»: afinar de oído</h4>
      <p>
        Toca dos cuerdas casi al unísono: sus crestas se suman un instante (el doble de amplitud, por eso más fuerte) y luego se oponen (un breve hueco). Ese vaivén («ua-ua-ua») se llama <strong>batimiento</strong>. El número de pulsaciones por segundo da exactamente la <strong>diferencia en hercios</strong>: cuando las cuerdas están perfectamente afinadas, ¡el temblor desaparece!
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · estable)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2 puls./s)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · centelleo)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · roce)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Afinación &amp; el compromiso del piano</span>
        <span class="k-ratio-chip">Diferencia +23,5 cents</span>
      </div>
      <h4>Por qué ningún piano del mundo está afinado «100 % puro»</h4>
      <p>
        Un extraño capricho de las matemáticas: apila 12 quintas puras (3:2) seguidas y superas ligeramente 7 octavas justas, ¡en unos <strong>23,5 cents</strong>! Si un afinador ajustara el piano perfectamente puro en Do mayor, las tonalidades lejanas como Fa♯ mayor sonarían terriblemente desafinadas.
      </p>
      <p>
        El truco de la música moderna se llama <strong>temperamento igual</strong>: la octava se divide en 12 minipasos estrictamente iguales. Cada pieza funciona en las 12 tonalidades, a cambio de una tercera mayor (Do–Mi) unos <strong>14 cents</strong> más alta en el piano. Compara la afinación justa con samples reales de piano:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Afinación justa (pura 5:4)</h5>
          <p>Cero batimientos: fusión lisa, pero inutilizable en todas las tonalidades:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ Tercera pura (5:4 · lisa)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Tríada de Do mayor pura</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Piano / temperamento igual (+14 ct)</h5>
          <p>Samples reales de piano de estudio: ligero brillo ondulante, tocable en las 12 tonalidades:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ Tercera de piano (sample Do4 + Mi4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ Do mayor de piano (sample)</button>
        </div>
      </div>
    </article>
  `;
}
function renderRhythmInstrumentsHTML_ES(filterCat = "all") {
  const ensembleCard = `
    <div class="article-highlight-box" style="margin-bottom:0.2rem;">
      <h4>Cómo se reparten las percusiones un mismo groove (reparto de frecuencias):</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-dark); line-height:1.4;">
        Cada instrumento ocupa su propia banda sonora para mantener un groove nítido: el <strong>bombo</strong> abajo del todo, la <strong>caja</strong> que restalla en los medios, el <strong>charles &amp; shaker</strong> que brillan arriba.
      </p>
      <div class="k-btn-row" style="margin-top:0.35rem;">
        <button class="btn-tool" data-play-rhythm="band-groove">▶ Groove de conjunto (kick + snare + charles + shaker)</button>
      </div>
    </div>
  `;

  const items = RHYTHM_INSTRUMENTS_DATA_ES.filter(item => filterCat === "all" || item.category === filterCat);
  return (filterCat === "all" ? ensembleCard : "") + items.map(item => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${item.tagClass}">${item.tag}</span>
        <span class="k-ratio-chip">${item.role.split("(")[0].trim()}</span>
      </div>
      <h4>${item.name}</h4>
      <p><strong>Función:</strong> ${item.role}</p>
      <p>${item.desc}</p>
      ${item.rhythmKey ? `
        <div class="k-btn-row">
          <button class="btn-tool" data-play-rhythm="${item.rhythmKey}">▶ ${item.btnLabel}</button>
        </div>
      ` : ""}
    </article>
  `).join("");
}
function renderRhythmReferenceHTML_ES() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Pulso &amp; compases</span>
        <span class="k-ratio-chip">Cifrado de compás</span>
      </div>
      <h4>Lo que estructura cada pieza en el tiempo</h4>
      <p>
        Casi toda la música respira gracias a un latido regular llamado <strong>pulso (o tiempo)</strong>. Su velocidad se mide en <strong>BPM</strong> (<em>pulsaciones por minuto</em>). El <strong>compás</strong> agrupa esos tiempos en ciclos regulares, especialmente perceptibles en el <strong>primer tiempo (tiempo fuerte)</strong>.
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Compás de 4/4 (cuatro tiempos)</strong>
          <span>Cuatro negras por compás (<strong>1</strong>–2–3–4). El pilar de casi todo el pop, el rock, el hip-hop y el funk.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Compás de 3/4 (vals)</strong>
          <span>Tres negras por compás (<strong>1</strong>–2–3). Un balanceo giratorio (<em>El Danubio azul</em>, <em>Cumpleaños feliz</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Compás de 6/8 (binario compuesto)</strong>
          <span>Seis corcheas agrupadas en dos grandes tiempos ternarios (<strong>1</strong>-2-3-<strong>4</strong>-5-6): el impulso ondulante de las baladas (<em>Nothing Else Matters</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Compás de 5/4 (compás asimétrico)</strong>
          <span>Agrupación asimétrica 3 + 2 (o 2 + 3), famosa gracias a <em>Take Five</em> de Dave Brubeck o al tema de <em>Misión: Imposible</em>.</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4 estándar</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4 vals</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8 ternario</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4 asimétrico (3+2)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Figuras &amp; subdivisiones</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>Cómo se divide cada pulsación</h4>
      <p>
        Mientras el bombo ancla el pulso principal, los músicos dividen cada tiempo en fragmentos más finos (<strong>subdivisiones</strong>). Añadir un <strong>puntillo</strong> tras una nota prolonga su duración la mitad, creando ese salto característico «larga-corta».
      </p>
      <ul class="k-physics-list">
        <li><strong>Redondas &amp; blancas:</strong> Notas largas que cubren 4 tiempos o 2 tiempos, respectivamente.</li>
        <li><strong>Negras:</strong> Un golpe exactamente en cada tiempo principal (<em>1 – 2 – 3 – 4</em>).</li>
        <li><strong>Corcheas:</strong> Dos golpes iguales por tiempo (<em>1-y – 2-y</em>).</li>
        <li><strong>Tresillos:</strong> Tres notas regulares dentro de un solo tiempo (<em>1-tre-si-llo</em> / <em>1-2-3 – 2-2-3</em>).</li>
        <li><strong>Semicorcheas:</strong> Cuatro golpes nerviosos por tiempo (<em>1-i-y-a</em>): el motor de los grooves de funk y de los charles del trap.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ Negras (1×)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ Corcheas (2×)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ Tresillos (3×)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Semicorcheas (4×)</button>
      </div>
    </article>

    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. La Rueda Rítmica</span>
        <span class="k-ratio-chip">9 figuras · 1 pulso</span>
      </div>
      <h4>Escuchar cada subdivisión sobre el mismo pulso</h4>
      <p>
        La negra del centro mantiene un pulso constante. Toca cualquier figura exterior para cambiar sin cortes en el siguiente pulso – o activa el <strong>Recorrido auto</strong> en sentido horario.
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Groove, backbeat &amp; swing</span>
        <span class="k-ratio-chip">Tiempo vs. contratiempo</span>
      </div>
      <h4>Por qué un mismo compás de 4/4 cambia totalmente de alma</h4>
      <p>
        Que un ritmo marche al paso o haga mover la cabeza sin remedio depende por completo de dónde caen los acentos:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Marcha vs. backbeat (2 &amp; 4)</h5>
          <p>Acentuar los tiempos <strong>1 &amp; 3</strong> suena a banda de música. Pasa el golpe de caja a <strong>2 &amp; 4</strong> (el <em>backbeat</em>) ¡y al instante nacen el pop, el rock y el soul!</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ Marcha (1 &amp; 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ Backbeat (2 &amp; 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Síncopa &amp; swing / shuffle</h5>
          <p>La <strong>síncopa</strong> desplaza el acento a los contratiempos débiles («y»). En el <strong>swing</strong>, las corcheas rebotan de forma desigual (aproximadamente 2:1 en tresillo en lugar de un 1:1 binario recto).</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ Groove sincopado</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ Sensación de swing</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Polirritmia &amp; referencias famosas</span>
        <span class="k-ratio-chip">3 contra 2</span>
      </div>
      <h4>Dos relojes simultáneos + canciones de referencia inolvidables</h4>
      <p>
        La <strong>polirritmia</strong> superpone a la vez dos rejillas de pulso contrastadas; la más famosa es el <strong>3 contra 2</strong> (el woodblock divide el compás en 3 mientras el bombo da 2 golpes regulares en el mismo intervalo). Recuerda Física &amp; sonido: en altura, esa misma proporción <code>3:2</code> da la quinta justa.
      </p>
      <div class="k-meta-box">
        <strong>Asociar los compases a éxitos inolvidables:</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>4/4:</strong> «We Will Rock You» (Queen) • «Billie Jean» (Michael Jackson)</li>
          <li><strong>3/4:</strong> «Piano Man» (Billy Joel) • vals vienés clásico</li>
          <li><strong>6/8:</strong> «Nothing Else Matters» (Metallica) • «We Are the Champions» (Queen)</li>
          <li><strong>5/4:</strong> «Take Five» (Dave Brubeck) • «Misión: Imposible»</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ Escuchar la polirritmia «3 contra 2»</button>
      </div>
    </article>
  `;
}
function renderSingAndPlayReferenceHTML_ES() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. Por qué la coordinación se atasca al principio</span>
        <span class="k-ratio-chip">Piloto automático &amp; foco</span>
      </div>
      <h4>Por qué cantar acompañándose parece tan difícil al principio</h4>
      <p>
        En el momento en que tocas y cantas a la vez, dos sistemas totalmente independientes comparten exactamente el mismo tempo: tus <strong>manos</strong> (memoria motora, posiciones de acordes, rasgueo) y tu <strong>voz</strong> (respiración, afinación, letra). La memoria de trabajo simplemente no puede controlar con lupa dos novedades a la vez.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Pon al menos una parte en piloto automático</strong>
          Mientras voz y manos choquen, tu cerebro sigue dirigiendo activamente ambas. Solución: repite el acompañamiento (o la línea vocal) hasta que fluya solo, como subir una escalera.
        </div>
        <div class="physics-fact-item">
          <strong>Asegura el ritmo antes que las notas</strong>
          ¡La mayoría de los bloqueos son rítmicos, no melódicos! Cuando una sílaba cae entre dos golpes, las manos se congelan, mientras ambos ritmos no se hayan alineado con claridad.
        </div>
        <div class="physics-fact-item">
          <strong>Tararea primero con «La» o «Du»</strong>
          Memorizar una letra consume una energía mental enorme. Tararear la melodía con una sola sílaba neutra libera al instante atención para la afinación y el groove.
        </div>
        <div class="physics-fact-item">
          <strong>Un solo pulso interno compartido</strong>
          Deja que un ligero golpe de pie o un metrónomo mande: tu voz no corre detrás de tus manos y tus manos no esperan a la voz; <em>ambas</em> responden al mismo tiempo.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Practicar con eficacia en 5 pasos</span>
        <span class="k-ratio-chip">Método paso a paso</span>
      </div>
      <h4>La rutina probada en 5 pasos para cualquier canción</h4>
      <p>
        En lugar de empezar siempre desde el compás 1 y tropezar en el mismo pasaje, descompón brevemente la coordinación en cinco pasos concretos:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. La prueba de la conversación (automatizar las manos):</strong> Repite en bucle tu acompañamiento 1–2 minutos hasta poder contar en voz alta hasta 20 o charlar tranquilamente por encima. Si tus manos se traban al hablar, regálate 5 minutos más de instrumento solo.
        </li>
        <li>
          <strong>2. Decir la letra a ritmo:</strong> Toca tus acordes mientras <strong>recitas la letra estrictamente a compás</strong> en una altura hablada cómoda. Quitar la melodía revela al instante qué sílabas caen en los tiempos y cuáles entre los golpes.
        </li>
        <li>
          <strong>3. Localizar los puntos de encuentro físicos:</strong> Anota referencias exactas: <em>«El pulgar toca el bajo en la palabra “noche”»</em> o <em>«“libre” cae en el rasgueo hacia arriba entre 2 y 3»</em>. ¡El cerebro se sincroniza sin esfuerzo con referencias concretas!
        </li>
        <li>
          <strong>4. Aligerar los acordes &amp; repetir 1–2 compases en bucle:</strong> Empieza literalmente con <strong>un solo acorde plaqué en el tiempo 1</strong> mientras cantas libremente por encima. Cuando sea sólido, añade el tiempo 3 y luego vuelve a introducir el ritmo completo, ¡siempre en pequeños bucles de 1–2 compases!
        </li>
        <li>
          <strong>5. Cámara lenta (60 %) &amp; «canto fantasma»:</strong> Reduce el tempo casi a la mitad. En las entradas difíciles, articula en silencio o piensa la melodía durante una vuelta de acompañamiento, tararéala en la siguiente y luego cántala con decisión.
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. Ejercicios diarios de independencia</span>
        <span class="k-ratio-chip">Para probar ahora</span>
      </div>
      <h4>6 ejercicios concretos de coordinación &amp; independencia</h4>
      <p>
        De cinco a ocho minutos con uno o dos de estos ejercicios antes de tu repertorio desbloquean la independencia mucho más rápido que repetir a la fuerza:
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>Ejercicio 1 – Prueba de hablar &amp; contar:</strong> Toca una progresión fluida de cuatro acordes (<code>I – V – vi – IV</code>) con un groove regular mientras lees en voz alta un texto breve o cuentas hacia atrás de 20 a 1. Regla: el groove no debe moverse ni un milímetro.
        </li>
        <li>
          <strong>Ejercicio 2 – Acordes redondos en el tiempo 1:</strong> Toca cada acorde una sola vez en el tiempo 1 (tenido como redonda) y canta toda la estrofa en esa resonancia abierta. Desarrolla el fraseo, la gestión de la respiración y los cambios de acorde sin prisas.
        </li>
        <li>
          <strong>Ejercicio 3 – Bordón fijo de quinta:</strong> Mantén en el instrumento un bordón sencillo de fundamental + quinta (<code>Do3 + Sol3</code>) mientras cantas melodías o intervalos por encima. Trabaja el oído sin cargar la mano izquierda.
        </li>
        <li>
          <strong>Ejercicio 4 – Anticipaciones &amp; la trampa del «4-y»:</strong> En el pop y el soul, el canto suele empezar medio tiempo <em>antes</em> (en el <code>4-y</code>) mientras la guitarra o el piano cambian limpiamente en el tiempo 1. Marca negras regulares mientras la voz entra justo en la «y».
        </li>
        <li>
          <strong>Ejercicio 5 – Bajo en movimiento vs. nota cantada tenida:</strong> Haz caminar una línea de bajo sencilla (p. ej., <code>Do – Fa – Sol – Do</code>) mientras la voz mantiene una nota estable (<code>Sol</code>, que sobre Fa suena un momento como novena), o al revés: mantén un acorde fijo mientras cantas la escala.
        </li>
        <li>
          <strong>Ejercicio 6 – El control de 20 segundos con el móvil:</strong> Graba un bucle corto con el móvil y escúchalo enseguida. Escuchar desde fuera revela al instante los tiempos perdidos o las aceleraciones.
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Ej. 1: groove para hablar por encima</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ Ej. 3: bordón + melodía</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ Ej. 4: tiempo vs. anticipación</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ Ej. 5: bajo en movimiento, nota tenida</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Trucos por instrumento &amp; errores frecuentes</span>
        <span class="k-ratio-chip">Guitarra, piano &amp; voz</span>
      </div>
      <h4>Consejos concretos para ahorrarte semanas de esfuerzo</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Guitarra: mantén el péndulo en movimiento</strong>
          Tu antebrazo derecho es un metrónomo ininterrumpido (<em>abajo – arriba – abajo – arriba</em>). Incluso durante los silencios o las síncopas vocales, no detengas nunca el brazo: pasa simplemente por encima de las cuerdas sin tocarlas.
        </div>
        <div class="physics-fact-item">
          <strong>Piano: superpón un ritmo cada vez</strong>
          Empieza solo con <em>fundamentales en la mano izquierda en el tiempo 1 + canto</em>. Después añade acordes tranquilos con la derecha en 1 y 3. Los arpegios cerrados o los contracantos llegan solo al final.
        </div>
        <div class="physics-fact-item">
          <strong>Transporta a tu tesitura cómoda</strong>
          Forzar agudos incómodos destruye al instante la coordinación de las manos. No dudes nunca en poner una <strong>cejilla</strong> o transportar ±2 semitonos para que la voz fluya con soltura.
        </div>
        <div class="physics-fact-item">
          <strong>Programa tus respiraciones como si fueran notas</strong>
          ¡Los tropiezos suelen ocurrir entre dos frases y no en medio del compás! Reserva conscientemente una respiración de un cuarto de tiempo antes del estribillo mientras el instrumento sigue tranquilamente.
        </div>
      </div>
      <p class="k-tip"><strong>Truco extra de Lauscher:</strong> En los módulos <strong>Solfeo</strong> y <strong>Melodías</strong> de Lauscher, intenta cantar en voz alta la nota buscada <em>antes</em> de pulsar la tecla: así unes oído, voz y dedos en un solo reflejo.</p>
    </article>
  `;
}
function renderVocalsReferenceHTML_ES() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">La voz humana</span>
        <span class="k-ratio-chip">El primer instrumento</span>
      </div>
      <h4>Cómo produce el sonido la voz humana</h4>
      <p>Tu voz reúne tres sistemas acústicos completos en un solo instrumento vivo. A diferencia de una guitarra o una flauta, su «caja de resonancia» se transforma en pocos milisegundos, esculpiendo a la vez altura, potencia, armónicos, vocales y consonantes.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. La fuente de energía (respiración &amp; apoyo)</strong>
          Al inspirar, el <em>diafragma</em> desciende para abrir los pulmones. Al cantar, los abdominales y los intercostales regulan una <em>presión subglótica</em> constante («apoyo de la respiración») sin apretar nunca la garganta.
        </div>
        <div class="physics-fact-item">
          <strong>2. El vibrador (laringe &amp; cuerdas vocales)</strong>
          En la laringe se extienden dos <em>pliegues vocales</em> elásticos. El flujo de aire los atrae uno contra otro y luego los separa a un ritmo constante (de 100 a 1000 veces por segundo mediante el <em>efecto Bernoulli</em>), produciendo un timbre bruto rico en armónicos.
        </div>
        <div class="physics-fact-item">
          <strong>3. El resonador (tracto vocal &amp; formantes)</strong>
          La garganta, la boca y las fosas nasales filtran ese sonido bruto. Mover la lengua, la mandíbula, los labios y el velo del paladar desplaza unos picos de resonancia llamados <em>formantes</em>, que transforman una «U» redonda en una «I» brillante.
        </div>
        <div class="physics-fact-item">
          <strong>4. El formante del cantante (~3000 Hz)</strong>
          Al ensanchar la faringe inferior, los cantantes líricos concentran la energía hacia los 2,8–3,2 kHz, justo donde el espectro de la orquesta se ahueca. ¡Así una voz sin micrófono puede sobresalir por encima de 80 instrumentos!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Escuchar un acorde coral</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Registros &amp; técnicas</span>
        <span class="k-ratio-chip">Colores vocales</span>
      </div>
      <h4>Registros vocales &amp; técnicas de canto</h4>
      <p>Según los músculos laríngeos que intervienen, y según vibren las cuerdas vocales en todo su grosor o solo en sus bordes finos, la voz cambia radicalmente de carácter:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Voz de pecho (registro modal, M1)</strong>
          Toda la masa muscular de las cuerdas vocales vibra junta. Da un timbre cálido, enraizado y carnoso: nuestro registro natural al hablar y la base de potencia en el grave y el medio.
        </div>
        <div class="physics-fact-item">
          <strong>Voz de cabeza &amp; falsete (M2)</strong>
          Las cuerdas vocales se estiran y se afinan para vibrar solo en su borde externo. Ofrece un color ligero, aflautado y aéreo (voz de cabeza lírica homogénea o <em>falsete</em> velado).
        </div>
        <div class="physics-fact-item">
          <strong>Voz mixta</strong>
          Tiende un puente fluido a través del <em>passaggio</em> (paso entre registros). Un equilibrio muscular preciso mantiene un timbre unificado del grave al agudo sin cortes repentinos.
        </div>
        <div class="physics-fact-item">
          <strong>Belting (pop, musical, gospel)</strong>
          Lleva la base de la voz de pecho hasta el agudo gracias a un apoyo firme y vocales abiertas: presencia directa y potente, normalmente hasta Re5–Fa5 (voces femeninas) o La4–Do5 (masculinas).
        </div>
        <div class="physics-fact-item">
          <strong>Vibrato</strong>
          Una oscilación natural, flexible y periódica de altura e intensidad hacia los 5–7 Hz. Aporta calidez a las notas tenidas y ayuda a una voz solista a destacar sobre el coro.
        </div>
        <div class="physics-fact-item">
          <strong>Scat &amp; canto difónico (armónico)</strong>
          El <em>scat</em> del jazz imita los solos de los instrumentos de viento con sílabas rítmicas («shoo-be-doo»). En el <em>canto difónico</em>, la forma precisa de la lengua amplifica un armónico estrecho sobre un bordón, ¡hasta hacer oír dos notas simultáneas!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Escritura coral (SATB)</span>
        <span class="k-ratio-chip">Cuerdas &amp; tesituras</span>
      </div>
      <h4>En el corazón del coro: cuerdas SATB &amp; tesituras</h4>
      <p>Los coros mixtos de todo el mundo siguen el orden <strong>SATB</strong>, nombrado del agudo al grave según las cuatro grandes cuerdas. Los grandes coros sinfónicos suelen dividir cada cuerda en divisi I y II, formando ocho voces: <em>SSAATTBB</em>.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Soprano (S) • Tesitura típica Do4–Do6 (C4–C6)</strong>
          La voz femenina o infantil más aguda. Suele llevar la melodía principal, las armonías superiores y el brillo cristalino.
        </div>
        <div class="physics-fact-item">
          <strong>Contralto (A) • Tesitura típica Fa3–Mi5 (F3–E5)</strong>
          La voz femenina grave (o contratenor). Alimenta la calidez interior de la armonía (terceras, séptimas, retardos expresivos) justo bajo la melodía.
        </div>
        <div class="physics-fact-item">
          <strong>Tenor (T) • Tesitura típica Do3–La4 (C3–A4)</strong>
          La voz masculina aguda (¡a menudo escrita en clave de sol octavada, que suena una octava más grave!). Une las mitades alta y baja con contracantos líricos o agudos radiantes.
        </div>
        <div class="physics-fact-item">
          <strong>Bajo (B) • Tesitura típica Mi2–Mi4 (E2–E4)</strong>
          La cuerda masculina más grave y la base acústica del coro. Los bajos fijan la fundamental: cuando están perfectamente afinados, todo el acorde se alinea de golpe.
        </div>
        <div class="physics-fact-item">
          <strong>Mezzosoprano, barítono &amp; contratenor</strong>
          Tres voces intermedias esenciales: <em>mezzo</em> (La3–La5, rico puente entre soprano y contralto), <em>barítono</em> (Sol2–Sol4, la tesitura masculina más frecuente) y <em>contratenor</em> (tesitura de contralto masculina con voz de cabeza trabajada).
        </div>
        <div class="physics-fact-item">
          <strong>Otras formaciones vocales</strong>
          Los <em>coros de voces iguales (SSAA)</em> y los <em>coros de hombres (TTBB / barbershop)</em> cierran los acordes para realzar los armónicos. Los grupos <em>a cappella</em> modernos añaden beatbox a modo de batería.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Registro de soprano</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Registro de contralto</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Registro de tenor</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Base del bajo</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Afinación &amp; escucha</span>
        <span class="k-ratio-chip">Afinación justa</span>
      </div>
      <h4>Por qué un coro a cappella suena a veces más puro que un piano</h4>
      <p>Los pianos están afinados en <strong>temperamento igual de 12 semitonos</strong>: sus terceras mayores quedan unos 14 cents altas para que las doce tonalidades sigan siendo tocables. Los cantantes, en cambio, no están atados a trastes ni a martillos fijos.</p>
      <p>Al cantar sin acompañamiento, los buenos coristas ajustan instintivamente sus intervalos hacia <strong>proporciones puras de afinación justa</strong> (2:1 octava, 3:2 quinta, 5:4 tercera mayor). En el instante en que la tercera mayor encaja sin ningún batimiento, los armónicos comunes se refuerzan mutuamente y todo el acorde florece de repente con un brillo sorprendente (el famoso «barbershop ring»).</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ Apilar voz a voz (bajo → sop.)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Acorde coral SATB completo</button>
        <button class="btn-tool" data-open-warmup="true">▶ Abrir el calentamiento vocal de 5 min</button>
      </div>
    </article>
  `;
}
const INTERVAL_ENCYCLOPEDIA_ES = [{"key":"P1","symbol":"P1","name":"Unísono justo","semitones":0,"ratio":"1 : 1","ratioExplain":"1 : 1 significa que las dos notas vibran exactamente a la misma velocidad. Mientras la nota 1 completa un ciclo, la nota 2 completa otro: es exactamente la misma altura.","category":"pure","mood":"Fusión total, reposo, identidad","physics":"Los dos sonidos comparten exactamente la misma frecuencia (p. ej. 261,6 Hz y 261,6 Hz). Sus ondas sonoras se superponen en un unísono perfecto.","songsAsc":"«One Note Samba» (melodía de la estrofa sobre una sola nota), comienzo de «Thank You for the Music» (ABBA, dos primeras sílabas)","songsDesc":"Cualquier nota repetida en un motivo rítmico (p. ej. la intro de «Poker Face» de Lady Gaga)"},{"key":"m2","symbol":"m2","name":"Segunda menor","semitones":1,"ratio":"16 : 15","ratioExplain":"16 : 15 significa que la nota aguda vibra apenas un poco más rápido que la grave. Sus crestas solo coinciden cada 16 ciclos (o 15 de la grave), creando claros batimientos entre ambas.","category":"tension","mood":"Furtiva, tensa, misteriosa, apremiante (¡nota sensible!)","physics":"Las ondas tardan 16 ciclos en volver a sincronizarse. Como las dos alturas están muy cerca en el oído interno, producen una fuerte aspereza acústica.","songsAsc":"Tema de «Tiburón» (Jaws), «La Pantera Rosa» (paso cromático), «Para Elisa» (Mi–Re#–Mi)","songsDesc":"«Para Elisa» (Beethoven, dos primeras notas Mi → Re#), «Joy to the World» (primer paso descendente)"},{"key":"M2","symbol":"M2","name":"Segunda mayor","semitones":2,"ratio":"9 : 8","ratioExplain":"9 : 8 significa que 8 vibraciones de la nota grave coinciden con 9 de la aguda. Lo bastante cerca para seguir unidas, pero lo bastante separadas para dibujar un paso melódico claro.","category":"major","mood":"Paso natural, narrativo, abierto, comienzo de melodía","physics":"La proporción 9:8 surge de forma natural al apilar dos quintas justas y bajar una octava. Se oye como un primer paso fuera de casa.","songsAsc":"«Martinillo» (Do → Re), «Cumpleaños feliz» («Cum-ple-A-ños fe-liz»), «Noche de paz»","songsDesc":"«Yesterday» (The Beatles, «Yes-ter-day»), «María tenía un corderito»"},{"key":"m3","symbol":"m3","name":"Tercera menor","semitones":3,"ratio":"6 : 5","ratioExplain":"6 : 5 significa que mientras la nota grave vibra 5 veces, la aguda vibra 6. Una proporción compacta y estable que suena cálida, suave y profundamente expresiva.","category":"minor","mood":"Íntima, cálida, melancólica, serena y expresiva","physics":"Con 6:5 la proporción sigue siendo muy suave (consonante), pero más estrecha que la tercera mayor: es el corazón emocional de todo acorde menor.","songsAsc":"«Seven Nation Army» (The White Stripes, primer salto del riff), «Greensleeves», «Smoke on the Water» (primer paso)","songsDesc":"«Hey Jude» (The Beatles, «Hey Jude»), el canto del cuco en el bosque, «So Long, Farewell»"},{"key":"M3","symbol":"M3","name":"Tercera mayor","semitones":4,"ratio":"5 : 4","ratioExplain":"5 : 4 significa que 5 ciclos de la nota aguda caben limpiamente en 4 ciclos de la fundamental. Como 5 y 4 son enteros pequeños, los dos sonidos se funden en un color mayor radiante.","category":"major","mood":"Luminosa, amable, franca, segura (el corazón de la tríada mayor)","physics":"La proporción 5:4 aparece de forma natural muy pronto en la serie de armónicos (5.º armónico) de cualquier voz o cuerda pulsada.","songsAsc":"«When the Saints Go Marching In», «Morning Has Broken» (Cat Stevens), «Kumbaya»","songsDesc":"«Summertime» (Gershwin), «Swing Low, Sweet Chariot», el motivo inicial de la 5.ª sinfonía de Beethoven"},{"key":"P4","symbol":"P4","name":"Cuarta justa","semitones":5,"ratio":"4 : 3","ratioExplain":"4 : 3 significa que mientras la nota grave vibra 3 veces, la aguda vibra 4. ¡Cada 3 ondas, las dos crestas vuelven a alinearse exactamente!","category":"pure","mood":"Llamada, solemne, fanfarria, gran espacio abierto","physics":"Inversión de la quinta justa dentro de la octava, la cuarta tiene una proporción nítida de 4:3. Sola es muy estable; sobre un bajo, a menudo pide bajar a la tercera.","songsAsc":"«La Marsellesa» («Al-lons en-FANTS»), «Marcha nupcial» (Wagner), tema de «Harry Potter» (Hedwig)","songsDesc":"«Pequeña serenata nocturna» (Mozart, primer intervalo), «Adeste Fideles»"},{"key":"TT","symbol":"TT","name":"Tritono (4.ª aum. / 5.ª dism.)","semitones":6,"ratio":"aprox. 45 : 32","ratioExplain":"45 : 32 significa que las dos ondas apenas encuentran un punto de acuerdo: solo se realinean tras 32 y 45 ciclos. ¡El oído percibe este cruce permanente como una tensión eléctrica!","category":"tension","mood":"Flotante, misterioso, electrizante, sin resolver","physics":"En el piano divide la octava exactamente en dos (6 semitonos). Sin un múltiplo sencillo común, genera un roce armónico inconfundible: el motor interno del acorde de dominante (V7).","songsAsc":"Cabecera de «Los Simpson» («The Simp-sons»), «Maria» (West Side Story)","songsDesc":"«Black Sabbath» (riff inicial), «YYZ» (Rush)"},{"key":"P5","symbol":"P5","name":"Quinta justa","semitones":7,"ratio":"3 : 2","ratioExplain":"3 : 2 significa que la nota aguda vibra exactamente una vez y media (1,5×) más rápido que la fundamental. Dos ondas graves contienen tres agudas sin ninguna oscilación: ¡estabilidad pura!","category":"pure","mood":"Heroica, potente, enraizada, límpida (esqueleto de los power chords)","physics":"Justo después de la octava, 3:2 es la proporción de frecuencias más sencilla de la música. Por eso incluso una guitarra eléctrica muy saturada tocando quintas mantiene un sonido nítido.","songsAsc":"Tema principal de «Star Wars», «Estrellita, ¿dónde estás?», «Así habló Zaratustra» (2001)","songsDesc":"Tema de «Los Picapiedra» (The Flintstones), cabecera de «Juego de tronos» (primer salto descendente)"},{"key":"m6","symbol":"m6","name":"Sexta menor","semitones":8,"ratio":"8 : 5","ratioExplain":"8 : 5 significa que 5 ciclos de la fundamental corresponden a 8 ciclos de la nota aguda. El gesto resulta amplio, lírico y teñido de una dulce nostalgia.","category":"minor","mood":"Nostálgica, dramática, agridulce, cinematográfica","physics":"Inversión de la tercera mayor (8:5). Combina una gran amplitud melódica con la ternura del modo menor.","songsAsc":"«The Entertainer» (Scott Joplin, tras la anacrusa), «In My Life» (The Beatles, intro de guitarra)","songsDesc":"Tema de la película «Love Story» (Where Do I Begin)"},{"key":"M6","symbol":"M6","name":"Sexta mayor","semitones":9,"ratio":"5 : 3","ratioExplain":"5 : 3 significa que mientras la fundamental vibra 3 veces, la nota aguda vibra 5. Estos números enteros pequeños dan a este gran salto una calidez cantable muy especial.","category":"major","mood":"Radiante, generosa, pastoral, acogedora","physics":"Muy ligada a la tercera menor (su inversión), la proporción 5:3 suena fluida, lírica y muy natural de cantar.","songsAsc":"«My Bonnie Lies Over the Ocean», «Navidad, Navidad» (estrofa), sintonía de la NBC","songsDesc":"«The Music of the Night» (El fantasma de la ópera), «Man in the Mirror» (Michael Jackson, «I’m gonna make a change»)"},{"key":"m7","symbol":"m7","name":"Séptima menor","semitones":10,"ratio":"16 : 9","ratioExplain":"16 : 9 (o 7 : 4 en la serie natural de armónicos) se queda justo antes de doblar la octava (2:1). Esa ligera diferencia da al blues, al soul y al funk su atractivo relajado.","category":"tension","mood":"Bluesera, relajada, soul, con una suave atracción hacia abajo","physics":"Aparece de forma natural como 7.º armónico (7:4). En lugar de sonar dura, suaviza la rigidez e impulsa los acordes de séptima de dominante.","songsAsc":"«The Winner Takes It All» (ABBA), «Somewhere» (West Side Story, «There’s a place for us»), tema original de «Star Trek»","songsDesc":"«Watermelon Man» (Herbie Hancock)"},{"key":"M7","symbol":"M7","name":"Séptima mayor","semitones":11,"ratio":"15 : 8","ratioExplain":"15 : 8 está a un solo semitono de 16 : 8 (¡la octava 2:1!). Como los dos sonidos se rozan sin fundirse en la octava, el intervalo centellea con una tensión refinada.","category":"tension","mood":"Soñadora y aterciopelada (en un acorde Maj7) o mordiente y tensa (aislada)","physics":"A un semitono por debajo de la octava (15:8). Tocada desnuda contra el bajo, roza con viveza; pero envuelta en una tríada mayor (DoMaj7) se vuelve pura dulzura jazzística.","songsAsc":"«Take On Me» (a-ha, comienzo del estribillo), «Don’t Know Why» (Norah Jones), tema de «Superman» (puente)","songsDesc":"«I Love You» (Cole Porter)"},{"key":"P8","symbol":"P8","name":"Octava justa","semitones":12,"ratio":"2 : 1","ratioExplain":"2 : 1 significa que la nota aguda vibra exactamente el doble de rápido que la grave (media longitud de onda). Cada onda larga enmarca limpiamente dos ondas cortas: ¡se funden casi en un solo sonido!","category":"pure","mood":"Espacio, claridad, plenitud: la misma nota en el piso superior","physics":"Duplicación exacta de la frecuencia (2:1). Cuando los hombres cantan la «misma» melodía con mujeres o niños, la cantan espontáneamente a la octava.","songsAsc":"«Somewhere Over the Rainbow» (El mago de Oz), «Singin’ in the Rain»","songsDesc":"«Willow Weep for Me»"},{"key":"m9","symbol":"m9","name":"Novena menor","semitones":13,"ratio":"32 : 15","ratioExplain":"32 : 15 significa que la nota aguda vibra algo más del doble de rápido que la fundamental (octava + segunda menor). Esta proporción tensa crea un mordiente armónico intenso y ardiente.","category":"tension","mood":"Exótica, dramática, de alta tensión (flamenco y jazz alterado)","physics":"Una octava más un semitono. La distancia de octava suaviza un poco la dureza cercana de la segunda menor, pero conserva su carácter incisivo.","songsAsc":"Acordes de dominante alterados en jazz (V7♭9) y pasajes de guitarra flamenca","songsDesc":"Acentos dramáticos de bandas sonoras"},{"key":"M9","symbol":"M9","name":"Novena mayor","semitones":14,"ratio":"9 : 4","ratioExplain":"9 : 4 significa que mientras la fundamental vibra 4 veces, la nota aguda completa 9 ciclos (más del doble). Esta gran distancia aporta un color aéreo, luminoso y moderno.","category":"major","mood":"Aérea, moderna, flotante y sedosa (pop y neo-soul)","physics":"Una octava más una segunda mayor (o dos quintas apiladas: Do → Sol → Re). Da una amplitud centelleante a los acordes add9 y maj9.","songsAsc":"«Every Breath You Take» (The Police: ¡el famoso arpegio de guitarra sube directamente hasta la 9.ª!)","songsDesc":"Voicings de piano pop y R&B contemporáneos"}];
const CADENCE_ENCYCLOPEDIA_ES = [{"id":"authentic","category":"classic","name":"La cadencia perfecta clásica","formula":"I – IV – V – I","tag":"Base & hogar","tagClass":"tag-sage","bars":["I","IV","V","I"],"whyItWorks":"Cuenta una historia completa en cuatro compases: **I (tónica)** sitúa la casa. **IV (subdominante)** abre la puerta y sale a explorar. **V (dominante)** crea la máxima tensión gracias a su nota sensible, y **I** lo devuelve todo al reposo.","songs":["«Twist and Shout» – The Beatles (I – IV – V)","«La Bamba» – Ritchie Valens","«Three Little Birds» – Bob Marley","Innumerables canciones populares y estándares atemporales"]},{"id":"plagal-amen","category":"classic","name":"La cadencia plagal («Amén»)","formula":"I – IV – I","tag":"Suave & solemne","tagClass":"tag-sage","bars":["I","IV","I"],"whyItWorks":"A diferencia de la dominante tensa (**V**), el acorde **IV** no contiene una nota sensible que reclame bruscamente la tónica. Así, **IV → I** no golpea: se posa con calidez y suavidad, como el célebre «Amén» de los himnos.","songs":["«Hey Jude» – The Beatles (larga coda «Na-na-na» sobre ♭VII–IV–I)","«Let It Be» – The Beatles (interludio Fa–Do)","Finales de góspel y corales tradicionales («Amén»)"]},{"id":"half-cadence","category":"classic","name":"La semicadencia (pregunta abierta)","formula":"I – IV – ii – V","tag":"Tensión suspendida","tagClass":"tag-peach","bars":["I","IV","ii","V"],"whyItWorks":"Detenerse en mitad de la frase sobre la **dominante (V)** actúa como dos puntos musicales: «¡atención, ahora viene lo siguiente!». En una estrofa o un preestribillo, esta suspensión hace que la entrada del estribillo en **I** sea aún más potente.","songs":["Temas de sonatas clásicas (Mozart, Haydn)","Casi todos los preestribillos pop justo antes de que estalle el estribillo","«Himno a la alegría» – Ludwig van Beethoven (final de la primera frase)"]},{"id":"pachelbel","category":"classic","name":"La progresión de Pachelbel","formula":"I – V – vi – iii – IV – I – IV – V","tag":"Del barroco al pop","tagClass":"tag-lilac","bars":["I","V","vi","iii","IV","I","IV","V"],"stepMs":1500,"chordDur":1.38,"whyItWorks":"Un golpe de genio en el bajo de hacia 1700: el bajo desciende y salta con toda naturalidad (**Do → Sol → La → Mi → Fa → Do → Fa → Sol**). Cada eslabón encaja sin tropiezos, creando un bucle de ocho acordes sereno y a la vez impulsor.","songs":["«Canon en Re» – Johann Pachelbel","«Basket Case» – Green Day","«Memories» – Maroon 5","«Go West» – Village People / Pet Shop Boys"]},{"id":"pop4","category":"pop","name":"Los «4 acordes mágicos» del pop","formula":"I – V – vi – IV","tag":"Clásico del pop","tagClass":"tag-peach","bars":["I","V","vi","IV"],"whyItWorks":"¡Probablemente la progresión más exitosa de los últimos 50 años! Su secreto: en pleno centro se esconde una **cadencia rota (V → vi)** que encoge el corazón al instante. Y terminar en **IV** deja el acorde abierto para repetir el estribillo hasta el infinito.","songs":["«Let It Be» – The Beatles (estrofa)","«Someone Like You» – Adele (estribillo)","«With or Without You» – U2","«No Woman, No Cry» – Bob Marley","«Don’t Stop Believin’» – Journey"]},{"id":"doowop","category":"pop","name":"La progresión de los años 50 / doo-wop","formula":"I – vi – IV – V","tag":"Soul & retro","tagClass":"tag-lilac","bars":["I","vi","IV","V"],"whyItWorks":"Desde la tónica luminosa (**I**), la armonía se desliza con ternura hacia su **relativo menor (vi)**, ¡que comparte dos notas comunes! Desde ahí, **IV** y **V** crean un impulso nostálgico irresistible hacia el primer compás.","songs":["«Stand By Me» – Ben E. King","«Every Breath You Take» – The Police","«Unchained Melody» – The Righteous Brothers","«Happiness Is a Warm Gun» – The Beatles (coda)"]},{"id":"sad-pop","category":"pop","name":"El bucle pop emotivo en menor","formula":"vi – IV – I – V","tag":"Melancolía & impulso","tagClass":"tag-lilac","bars":["vi","IV","I","V"],"whyItWorks":"El truco genial: son exactamente los mismos cuatro acordes que «I – V – vi – IV», solo que desplazados para empezar en el **relativo menor (vi)**. Ese arranque en menor convierte el ánimo soleado en una intensidad conmovedora, conservando la fuerza de **I** y **V**.","songs":["«Zombie» – The Cranberries (Mim – Do – Sol – Re)","«Save Tonight» – Eagle-Eye Cherry","«Numb» – Linkin Park","«Despacito» – Luis Fonsi"]},{"id":"minor-plagal","category":"pop","name":"La subdominante menor (agridulce)","formula":"I – IV – iv – I","tag":"Cine & nostalgia","tagClass":"tag-peach","bars":["I","IV","iv","I"],"whyItWorks":"Uno de los gestos más conmovedores de la armonía: vamos con entusiasmo hacia **IV (Fa mayor)**, antes de que ese mismo acorde se funda en **iv (Fa menor)**, un *préstamo modal* de Do menor. Por dentro, el **La** baja un semitono a **Lab** y luego se desliza a **Sol** sobre I.","songs":["«In My Life» – The Beatles","«Don’t Look Back in Anger» – Oasis (preestribillo Fa → Fam → Do)","«Wake Me Up When September Ends» – Green Day","Baladas clásicas de Disney y finales de películas de la edad de oro"]},{"id":"creep-chromatic","category":"pop","name":"La línea cromática ascendente («Creep»)","formula":"I – III7 – IV – iv","tag":"Clásico conmovedor","tagClass":"tag-lilac","bars":["I","III7","IV","iv"],"whyItWorks":"Escucha la voz interior escondida: **Do (I)** sostiene **Sol**; el inesperado mayor **Mi7 (III7)** lo eleva a **Sol#**; **Fa (IV)** sube a **La**; y **Fam (iv)** vuelve a bajar con nostalgia a **Lab**. Este hilo cromático (**Sol → Sol# → La → Lab**) une toda la progresión.","songs":["«Creep» – Radiohead","«The Air That I Breathe» – The Hollies","«Get Free» – Lana Del Rey"]},{"id":"royal-road","category":"pop","name":"La «Vía Real» (Ōdō Shinkō)","formula":"IV – V – iii – vi","tag":"Himno J-pop & anime","tagClass":"tag-sage","bars":["IV","V","iii","vi"],"whyItWorks":"Famosa en Japón como la progresión real: arranca ya lanzada en **IV**, atraviesa **V** a toda velocidad y luego esquiva **I** para deslizarse por **iii** hasta **vi**. Evitar la resolución completa crea ese impulso cinematográfico interminable.","songs":["«Kimi wa Rock o Kikanai» – Aimyon (J-pop, estribillo)","«Never Gonna Give You Up» – Rick Astley (estribillo)","Innumerables openings de anime y temas de Nintendo (Mario Kart / Zelda)"]},{"id":"sus4-resolve","category":"pop","name":"La resolución de dominante suspendida (sus4)","formula":"I – IV – Vsus4 – V – I","tag":"Suspensión elegante","tagClass":"tag-sage","bars":["I","IV","Vsus4","V","I"],"whyItWorks":"En **Vsus4**, la tercera mayor de la dominante (**Si** en el acorde de Sol) se retiene y se sustituye por la cuarta (**Do**). Esta suspensión luminosa se desliza después un semitono (**Do → Si**) hacia el **V** puro antes de aterrizar en **I**.","songs":["«Crazy Little Thing Called Love» – Queen","«Pinball Wizard» – The Who"]},{"id":"deceptive","category":"epic","name":"La cadencia rota (evitada)","formula":"I – IV – V – vi","tag":"Giro inesperado","tagClass":"tag-lilac","bars":["I","IV","V","vi"],"whyItWorks":"Tras **I – IV – V**, tu cerebro espera con certeza un **I** mayor triunfal. La sensible sí sube a Do, pero debajo el bajo cae en **La** en lugar de Do (dando **La menor**). ¡Escalofrío de sorpresa garantizado!","songs":["«Hallelujah» – Leonard Cohen (en «the minor fall, the major lift…»)","«Livin’ on a Prayer» – Bon Jovi","Grandes clímax de bandas sonoras (Hans Zimmer, John Williams)"]},{"id":"mario-cadence","category":"epic","name":"La cadencia «Mario» (fanfarria de victoria)","formula":"I – ♭VI – ♭VII – I","tag":"Fanfarria de videojuego","tagClass":"tag-peach","bars":["I","bVI","bVII","I"],"whyItWorks":"Dos acordes mayores tomados directamente del menor paralelo, **♭VI (Lab mayor)** y **♭VII (Sib mayor)**, suben dos tonos enteros (**Lab → Sib → Do**) y desatan al instante una sensación de aventura y de nivel superado.","songs":["«Super Mario Bros.» – Fanfarria de fin de nivel (Nintendo)","«With a Little Help from My Friends» – The Beatles / Joe Cocker (final)","«P.S. I Love You» – The Beatles y grandiosos finales de rock"]},{"id":"mixolydian-rock","category":"epic","name":"La cadencia de rock de estadio (mixolidia)","formula":"I – ♭VII – IV – I","tag":"Rock & aplomo","tagClass":"tag-sage","bars":["I","bVII","IV","I"],"whyItWorks":"Sin sensible académica: sustituir V por **♭VII (Sib mayor en Do)** da a la tónica un andar rockero mixolidio, terrenal y rebelde. Se baja un tono entero de **I** a **♭VII** y luego se rueda con fuerza por **IV** hasta **I**.","songs":["«Sweet Child o’ Mine» – Guns N’ Roses","«Sympathy for the Devil» – The Rolling Stones","«Hey Jude» – The Beatles (vamp del estribillo)","«Royals» – Lorde"]},{"id":"andalusian","category":"epic","name":"La cadencia andaluza","formula":"vi – V – IV – III7","tag":"Flamenco & drama","tagClass":"tag-peach","bars":["vi","V","IV","III7"],"whyItWorks":"Siglos de pasión en cuatro acordes: el bajo desciende implacable grado a grado (**La → Sol → Fa → Mi**) antes de encenderse en la dominante mayor **Mi7 (III7)**, que relanza irresistiblemente el ciclo.","songs":["«Hit the Road Jack» – Ray Charles","«Smooth Criminal» – Michael Jackson","«Sultans of Swing» – Dire Straits (estrofa)"]},{"id":"jazz251","category":"jazz","name":"El II–V–I (la cadencia reina del jazz)","formula":"ii – V7 – I – I","tag":"Jazz & soul","tagClass":"tag-sage","bars":["ii","V7","I","I"],"whyItWorks":"En el jazz y el soul, la supertónica menor (**ii**, Rem en Do) sustituye a IV. El enlace **ii → V7 → I** hace bajar el bajo una quinta justa en cada acorde (Re → Sol → Do): el movimiento armónico más natural de Occidente.","songs":["«Sunday Morning» – Maroon 5 (¡casi toda la canción se basa en ii – V7 – I!)","«Las hojas muertas» (Autumn Leaves) – estándar de jazz","«Fly Me to the Moon» – Frank Sinatra"]},{"id":"jazz1625","category":"jazz","name":"La progresión swing (I–vi–ii–V)","formula":"Imaj7 – vi – ii – V7 – Imaj7","tag":"Swing & estándares","tagClass":"tag-lilac","bars":["Imaj7","vi","ii","V7","Imaj7"],"whyItWorks":"El primo adulto y jazzístico del doo-wop: añadir la séptima mayor a **Imaj7 (DoMaj7)** envuelve el hogar en un brillo aterciopelado antes de que **vi → ii → V7** gire alrededor del círculo de quintas.","songs":["«I Got Rhythm» – George Gershwin (Rhythm Changes)","«Blue Moon» – Richard Rodgers","«Heart and Soul» – Hoagy Carmichael"]},{"id":"tritonesub","category":"jazz","name":"La sustitución tritonal","formula":"ii – ♭II7 – I – I","tag":"Arma secreta del jazz","tagClass":"tag-peach","bars":["ii","bII7","I","I"],"whyItWorks":"¿Cómo puede **Reb7 (♭II7)** sustituir a **Sol7 (V7)** en Do mayor? ¡Porque ambos comparten exactamente el mismo **tritono** director (**Fa y Si/Dob**)! Mientras tanto, el bajo se desliza cromáticamente hacia casa: **Re → Reb → Do**.","songs":["«The Girl from Ipanema» – Antônio Carlos Jobim","Cadencias características del lo-fi hip-hop, el neo-soul y el góspel"]},{"id":"blues12","category":"jazz","name":"La progresión de blues con dominantes","formula":"I7 – IV7 – I7 – V7 – IV7 – I7","tag":"Blues & rock and roll","tagClass":"tag-peach","bars":["I7","IV7","I7","V7","IV7","I7"],"whyItWorks":"La armonía clásica reserva el acorde de séptima de dominante solo al grado V. El blues tira esa regla por la ventana y viste cada grado principal (**I7, IV7, V7**) con el roce mordiente entre tercera mayor y séptima menor: blues en estado puro.","songs":["«Johnny B. Goode» – Chuck Berry","«Hound Dog» – Elvis Presley","«Sweet Home Chicago» – Robert Johnson / The Blues Brothers"]}];
const CADENCES_REFERENCE_COPY_ES = {"sec1Tag":"1. Reposo y tensión","sec1Chip":"Cuatro finales","sec1Title":"Por qué los acordes tienen una meta","sec1Lead":"En una tonalidad, los acordes cumplen tres funciones: la <strong>tónica</strong> (I) reposa, la <strong>subdominante</strong> (IV) se aleja y la <strong>dominante</strong> (V) empuja de vuelta. El efecto de una frase depende sobre todo del último paso.","sec1Aria":"Final","sec1Captions":{"authentic":"<strong>V → I: llegada.</strong> La sensible de la dominante sube a la fundamental y la tensión se resuelve por completo.","half":"<strong>… → V: abierto.</strong> La frase se detiene en la tensión, como un texto en los dos puntos. La resolución (línea discontinua) llega después.","deceptive":"<strong>V → vi: desvío.</strong> El oído espera I (línea discontinua). La sensible sí resuelve, pero el bajo va a la fundamental del relativo menor.","plagal":"<strong>IV → I: vuelta suave.</strong> IV no tiene sensible. Por eso este final suena tranquilo y solemne, el conocido «Amén»."},"sec2Tag":"2. Léxico de cadencias","sec2Chip":"{n} progresiones para escuchar","sec2Title":"Progresiones conocidas y lo que esconden","sec2Lead":"Toca una progresión: la oyes en do mayor y ves adónde va cada voz. Las bandas anchas son notas que se mantienen.","sec2GroupAria":"Estilo","sec2Aria":"Progresión de acordes","sec2Line":"Línea gruesa:","sec2Bass":"bajo","sec2Inner":"voz intermedia","sec2Top":"voz superior","sec3Tag":"3. Bucles","sec3Chip":"Mismos acordes, otro inicio","sec3Title":"El primer acorde marca el carácter","sec3Lead":"Muchas canciones pop giran sobre los mismos cuatro acordes. Cambia el inicio del bucle y compara.","sec3Aria":"Inicio del bucle","sec3Major":"Inicio en mayor","sec3Minor":"Inicio en menor","sec3MajorCaption":"<strong>Claro y abierto</strong>, como en «Let It Be» o «With or Without You». El bucle termina en IV en vez de I, nunca descansa del todo y quiere volver a empezar.","sec3MinorCaption":"<strong>Pensativo y nostálgico</strong>, como en «Zombie» o «Numb». Los acordes son los mismos, pero el relativo menor vi marca el carácter. Con I y V la energía vuelve a crecer."};
const CHORDS_ENCYCLOPEDIA_ES = [{"id":"maj","family":"triad","tagClass":"tag-peach","badge":"Tríada • Nivel 1","formula":"1 – 3 – 5","name":"Tríada mayor (Do / C)","notesC":"Do · Mi · Sol","structure":"tercera mayor (4 ST) + tercera menor (3 ST)","character":"Luminoso, estable, abierto y reposado. Es la tríada más equilibrada acústicamente porque sus notas reflejan los primeros armónicos (4:5:6) de la fundamental.","usage":"Acorde de reposo y final de casi cualquier tema en modo mayor (Tónica I), estribillos radiantes, himnos y canciones populares.","offsets":[0,4,7],"bassMidi":48},{"id":"min","family":"triad","tagClass":"tag-peach","badge":"Tríada • Nivel 1","formula":"1 – ♭3 – 5","name":"Tríada menor (Dom / Cm)","notesC":"Do · Mi♭ · Sol","structure":"tercera menor (3 ST) + tercera mayor (4 ST)","character":"Cálido, reflexivo, suavemente melancólico o serio. Bajar la tercera un solo semitono transforma por completo el color emocional.","usage":"Tónica en tonalidades menores (i) y grado relativo emotivo (vi) en innumerables baladas pop.","offsets":[0,3,7],"bassMidi":48},{"id":"dim","family":"triad","tagClass":"tag-peach","badge":"Tríada • Nivel 1","formula":"1 – ♭3 – ♭5","name":"Tríada disminuida (Do° / Cdim)","notesC":"Do · Mi♭ · Sol♭","structure":"tercera menor (3 ST) + tercera menor (3 ST)","character":"Cerrado, tenso, inquieto y misterioso. Entre la fundamental y la ♭5 aparece un tritono (6 ST) que pide resolución urgente.","usage":"Acorde de sensible en el 7.º grado mayor (vii°) y en el 2.º grado menor (ii°), además de acorde de paso dramático.","offsets":[0,3,6],"bassMidi":48},{"id":"aug","family":"triad","tagClass":"tag-peach","badge":"Tríada • Nivel 1","formula":"1 – 3 – ♯5","name":"Tríada aumentada (Do+ / Caug)","notesC":"Do · Mi · Sol♯","structure":"tercera mayor (4 ST) + tercera mayor (4 ST)","character":"Flotante, onírico, surrealista y ligeramente enigmático. Al tener dos intervalos iguales (divide la octava en 3 partes simétricas), el oído pierde brevemente el suelo.","usage":"Líneas cromáticas ascendentes (p. ej. C → C+ → C6 → C7), baladas de los Beatles («Oh! Darling»), bandas sonoras y escenas de ensueño.","offsets":[0,4,8],"bassMidi":48},{"id":"sus4","family":"sus","tagClass":"tag-sage","badge":"Suspendido • Nivel 2","formula":"1 – 4 – 5","name":"Acorde suspendido 4 (Csus4 / Csus)","notesC":"Do · Fa · Sol","structure":"cuarta justa (5 ST) + segunda mayor (2 ST)","character":"Abierto, expectante y suspendido: ni mayor ni menor, porque la tercera se sustituye por la cuarta.","usage":"Resuelve de forma clásica hacia la tercera mayor (Csus4 → C). Icónico en riffs de rock (The Who «Pinball Wizard»), folk y finales solemnes.","offsets":[0,5,7],"bassMidi":48},{"id":"sus2","family":"sus","tagClass":"tag-sage","badge":"Suspendido • Nivel 3","formula":"1 – 2 – 5","name":"Acorde suspendido 2 (Csus2)","notesC":"Do · Re · Sol","structure":"segunda mayor (2 ST) + cuarta justa (5 ST)","character":"Aireado, amplio, claro y moderno: aún más abierto y menos urgente que sus4, dejando mucho espacio para la voz.","usage":"Pop acústico, indie, ambient y arpegios de guitarra (The Police, Coldplay, Tom Petty «Free Fallin’»).","offsets":[0,2,7],"bassMidi":48},{"id":"5","family":"sus","tagClass":"tag-sage","badge":"Color práctico • Díada","formula":"1 – 5 (– 8)","name":"Power chord / Acorde de quinta (C5)","notesC":"Do · Sol (· Do)","structure":"quinta justa (7 ST), deliberadamente sin tercera","character":"Contundente, crudo, directo y neutro. Sin tercera, los armónicos encajan con nitidez incluso con mucha distorsión de guitarra.","usage":"La columna vertebral del rock, el punk y el metal: una sola postura desplazable por todo el mástil.","offsets":[0,7,12],"bassMidi":48},{"id":"6","family":"sus","tagClass":"tag-sage","badge":"Color práctico • 4 notas","formula":"1 – 3 – 5 – 6","name":"Acorde mayor de sexta (C6)","notesC":"Do · Mi · Sol · La","structure":"tríada mayor + sexta mayor (9 ST)","character":"Soleado, encantador, nostálgico y cálido, sin la fricción de una séptima. (¡Contiene las mismas notas que Am7!)","usage":"Swing, finales de los Beatles («She Loves You»), guitarra hawaiana, bolero y alternativa suave a maj7 en la tónica.","offsets":[0,4,7,9],"bassMidi":48},{"id":"m6","family":"sus","tagClass":"tag-sage","badge":"Color práctico • 4 notas","formula":"1 – ♭3 – 5 – 6","name":"Acorde menor de sexta (Cm6)","notesC":"Do · Mi♭ · Sol · La","structure":"tríada menor + sexta mayor (9 ST)","character":"Agridulce, elegante y algo misterioso: la sexta mayor aclara el sonido menor y entre la tercera menor y la sexta hay un tritono. (¡Contiene las mismas notas que Aø7!)","usage":"Como subdominante menor con sexta añadida antes de la dominante, como tónica menor en jazz y bossa nova, y en música de cine y de suspense.","offsets":[0,3,7,9],"bassMidi":48},{"id":"add9","family":"sus","tagClass":"tag-sage","badge":"Color práctico • 4 notas","formula":"1 – 3 – 5 – 9","name":"Acorde add9 (Cadd9)","notesC":"Do · Mi · Sol · Re","structure":"tríada mayor + novena mayor (14 ST), sin 7.ª","character":"Brillante, fresco, emotivo y moderno. A diferencia de sus2 mantiene la tercera mayor; a diferencia de maj9 prescinde de la séptima jazzística.","usage":"Uno de los acordes favoritos del pop y los cantautores (Oasis «Wonderwall», Green Day, baladas acústicas).","offsets":[0,4,7,14],"bassMidi":48},{"id":"7","family":"seventh","tagClass":"tag-lilac","badge":"Acorde de 7.ª • Nivel 2","formula":"1 – 3 – 5 – ♭7","name":"Séptima de dominante (C7)","notesC":"Do · Mi · Sol · Si♭","structure":"tríada mayor + séptima menor (10 ST)","character":"Enérgico, blusero y con gran empuje. Entre la tercera mayor (Mi) y la séptima menor (Si♭) se forma un tritono que atrae hacia la tónica (Fa).","usage":"Motor de la armonía occidental en el V grado (V7 → I) y color base en los tres grados del blues (I7, IV7, V7).","offsets":[0,4,7,10],"bassMidi":48},{"id":"maj7","family":"seventh","tagClass":"tag-lilac","badge":"Acorde de 7.ª • Nivel 2","formula":"1 – 3 – 5 – 7","name":"Séptima mayor (Cmaj7 / CΔ7)","notesC":"Do · Mi · Sol · Si","structure":"tríada mayor + séptima mayor (11 ST)","character":"Sedoso, soñador, elegante, cálido y flotante. El sutil roce entre la séptima mayor y la octava aporta profundidad inmediata.","usage":"Bossa nova, neo-soul, lo-fi, baladas de jazz y acordes refinados de tónica o subdominante (Imaj7, IVmaj7).","offsets":[0,4,7,11],"bassMidi":48},{"id":"m7","family":"seventh","tagClass":"tag-lilac","badge":"Acorde de 7.ª • Nivel 2","formula":"1 – ♭3 – 5 – ♭7","name":"Menor séptima (Cm7 / Cmin7)","notesC":"Do · Mi♭ · Sol · Si♭","structure":"tríada menor + séptima menor (10 ST)","character":"Aterciopelado, relajado, suave y redondo. La séptima menor suaviza el peso del menor puro y lo vuelve flexible.","usage":"Omnipresente en funk, R&amp;B, soul, lo-fi y arranque clásico de la cadencia jazz ii7 – V7 – Imaj7.","offsets":[0,3,7,10],"bassMidi":48},{"id":"m7b5","family":"seventh","tagClass":"tag-lilac","badge":"Acorde de 7.ª • Nivel 3","formula":"1 – ♭3 – ♭5 – ♭7","name":"Semidisminuido (Cm7♭5 / Cø7)","notesC":"Do · Mi♭ · Sol♭ · Si♭","structure":"tríada disminuida + séptima menor (10 ST)","character":"Agridulce, nostálgico, pensativo y oscuramente elegante. Menos punzante que el disminuido 7, lleno de tensión otoñal.","usage":"El II grado esencial de toda cadencia menor (iiø7 – V7 – i), célebre en «Autumn Leaves» y baladas cinematográficas.","offsets":[0,3,6,10],"bassMidi":48},{"id":"dim7","family":"seventh","tagClass":"tag-lilac","badge":"Acorde de 7.ª • Nivel 3","formula":"1 – ♭3 – ♭5 – ♭♭7","name":"Séptima disminuida (C°7 / Cdim7)","notesC":"Do · Mi♭ · Sol♭ · Si♭♭ (La)","structure":"3 terceras menores apiladas (3 + 3 + 3 ST)","character":"Muy dramático y teatral: contiene dos tritonos entrelazados. Totalmente simétrico: ¡cualquiera de sus 4 notas puede ser la fundamental!","usage":"Tensión en música clásica y cine mudo, acorde de paso cromático (C → C♯°7 → Dm7) y comodín para modular.","offsets":[0,3,6,9],"bassMidi":48},{"id":"mMaj7","family":"seventh","tagClass":"tag-lilac","badge":"Acorde de 7.ª • Nivel 3","formula":"1 – ♭3 – 5 – 7","name":"Menor con séptima mayor (Cm(maj7))","notesC":"Do · Mi♭ · Sol · Si","structure":"tríada menor + séptima mayor (11 ST)","character":"Misterioso, cinematográfico y tenso. En sus tres notas superiores (Mi♭–Sol–Si) se esconde una tríada aumentada.","usage":"El famoso acorde final «James Bond» y de cine negro, además de líneas cromáticas en menor («Stairway to Heaven», «My Funny Valentine»).","offsets":[0,3,7,11],"bassMidi":48},{"id":"maj9","family":"extended","tagClass":"tag-peach","badge":"Jazz y extensiones • Nivel 4","formula":"1 – 3 – 5 – 7 – 9","name":"Acorde mayor 9 (Cmaj9)","notesC":"Do · Mi · Sol · Si · Re","structure":"acorde maj7 + novena mayor (14 ST)","character":"Exuberante, brillante, etéreo y lujoso. En la parte superior resuena una tríada completa de Sol mayor (Sol–Si–Re) sobre la base de Do.","usage":"Neo-soul, fusión, smooth jazz, R&amp;B y acordes finales luminosos en arreglos modernos.","offsets":[0,4,7,11,14],"bassMidi":48},{"id":"7b9","family":"extended","tagClass":"tag-peach","badge":"Jazz y extensiones • Nivel 4","formula":"1 – 3 – 5 – ♭7 – ♭9","name":"Dominante 7♭9 (C7♭9)","notesC":"Do · Mi · Sol · Si♭ · Re♭","structure":"dominante 7 + novena menor (13 ST)","character":"Ardiente, dramático, especiado y ávido de resolución. ¡Sobre la fundamental Do se apoya un acorde disminuido 7 completo (Mi–Sol–Si♭–Re♭)!","usage":"La dominante clásica del jazz y el flamenco hacia un acorde menor (V7♭9 → i): atrae con fuerza irresistible.","offsets":[0,4,7,10,13],"bassMidi":48},{"id":"7s9","family":"extended","tagClass":"tag-peach","badge":"Jazz y extensiones • Nivel 4","formula":"1 – 3 – 5 – ♭7 – ♯9","name":"Dominante 7♯9 • «Acorde Hendrix» (C7♯9)","notesC":"Do · Mi · Sol · Si♭ · Re♯","structure":"dominante 7 + novena aumentada (15 ST)","character":"Crudo, funky, mordaz y electrizante. Suena mayor y menor a la vez porque la tercera mayor (Mi) abajo choca con la ♯9 (que suena como Mi♭) arriba.","usage":"Inmortalizado por Jimi Hendrix («Purple Haze»), funk, blues-rock, soul y dominantes modernas de jazz.","offsets":[0,4,7,10,15],"bassMidi":48}];
const CHORDS_REFERENCE_COPY_ES = {"sec1Tag":"1. Principio básico","sec1Chip":"Apilamiento de terceras","sec1Title":"¿Qué es un acorde y cómo se construye?","sec1Lead":"Un <strong>acorde</strong> reúne al menos <strong>tres notas distintas</strong> que suenan juntas o en rápida sucesión (<em>arpegio</em>). La receta clásica es apilar <strong>terceras</strong>: toma una nota de la escala, salta la siguiente y añade la que viene después.","sec1Captions":{"maj":"<strong>Tercera mayor abajo, tercera menor arriba.</strong> Las notas extremas forman una quinta justa de 7 semitonos (ST): brillante, clara y estable.","min":"<strong>Tercera menor abajo, tercera mayor arriba.</strong> Solo la nota central está un semitono más abajo que en mayor. La quinta sigue siendo justa, pero el sonido se vuelve cálido y pensativo.","dim":"<strong>Dos terceras menores.</strong> Entre las notas extremas solo quedan 6 semitonos, un tritono: estrecho, tenso e inquieto.","aug":"<strong>Dos terceras mayores.</strong> La quinta se ensancha hasta 8 semitonos. Las dos distancias son iguales, por eso el sonido flota sin un apoyo firme."},"sec1After":"Una tercera más encima convierte la tríada en un <strong>acorde de séptima</strong> (<code>7</code>).","sec1BtnBuild":"▶ Nota a nota","sec1BtnCompare":"▶ Comparar: Mayor ↔ Menor","lexTag":"2. Enciclopedia de acordes","lexChip":"19 tipos con audio","lexTitle":"Todos los tipos de acordes esenciales de un vistazo","lexIntro":"Toca un símbolo: oirás el acorde y verás qué notas necesita sobre <code>C</code>.","filterTriad":"Tríadas","filterSus":"Sus y color","filterSeventh":"Séptimas","filterExtended":"Jazz y extensiones","lblStructure":"Estructura:","lblCharacter":"Carácter:","lblUsage":"Uso y referencia auditiva:","btnBlock":"▶ Acorde completo","btnArpUp":"▶ Arpegio ↗","btnArpDown":"▶ Arpegio ↘","sec3Tag":"3. Inversiones y Slash Chords","sec3Chip":"Bajo: 1 • 3 • 5 • 7","sec3Title":"Por qué la nota más grave transforma el acorde","sec3Lead":"Un acorde conserva su nombre aunque sus notas cambien de sitio. Lo estable que resulta depende de la <strong>nota más grave</strong>.","sec3Captions":["<strong>Fundamental en el bajo.</strong> La posición más estable, ideal para empezar y para terminar.","<strong>Tercera en el bajo</strong> (bajo cifrado <code>6</code>). La fundamental ha pasado arriba. Más ligero y fluido, enlaza con suavidad los acordes vecinos.","<strong>Quinta en el bajo</strong> (bajo cifrado <code>6/4</code>). Suspendido y expectante: antes de la dominante suele preparar la cadencia final.","<strong>Séptima en el bajo</strong>, posible solo en acordes de séptima (bajo cifrado <code>2</code>). Tira un grado hacia abajo, hasta la tercera del acorde de llegada: <code>G7/F → C/E</code>."],"sec3WalkTitle":"Las inversiones convierten el bajo en una línea","sec3Slash":"<strong>Leer acordes con barra:</strong> a la izquierda de la barra está el acorde, a la derecha la nota más grave. <code>C/E</code> es una inversión. En <code>F/G</code> el bajo no pertenece al acorde, y así surge el sonido pop flotante <code>G9sus4</code>.","sec3BtnWalkdown":"▶ Bajo descendente (C – G/B – Am – C/G – F)","sec4Tag":"4. Acordes diatónicos de la escala","sec4Chip":"Escala → Acordes","sec4Title":"Qué acordes viven de forma natural en una tonalidad","sec4Lead":"Apila dos terceras sobre cada grado de una escala usando <em>solo sus propias notas</em> y aparece un patrón fijo. Es <strong>igual en todas las tonalidades mayores</strong>, y también en todas las menores naturales. Los números en mayúscula indican mayor, en minúscula menor y ° disminuido.","sec4KeyMajor":"Do mayor","sec4KeyMinor":"La menor (natural)","sec4Quality":{"major":"tríada mayor,","minor":"tríada menor,","dim":"tríada disminuida,"},"sec4Seventh":"con la séptima","sec4MajorNote":"En dos puntos la escala avanza solo un semitono: E–F (Mi–Fa) y B–C (Si–Do). Por eso la tercera de abajo es unas veces mayor y otras menor.","sec4MinorNote":"Las mismas teclas que en Do mayor, empezando por el grado vi. En menor, v se sustituye a menudo por Mi mayor o E7: su Sol♯ es la sensible y lleva de vuelta a la fundamental.","sec4MajorDegrees":[{"roman":"I","name":"C (Do)","sub":"Cmaj7 • May","cls":"is-major","seq":"48:60,64,67"},{"roman":"ii","name":"Dm (Rem)","sub":"Dm7 • Men","cls":"is-minor","seq":"50:62,65,69"},{"roman":"iii","name":"Em (Mim)","sub":"Em7 • Men","cls":"is-minor","seq":"52:64,67,71"},{"roman":"IV","name":"F (Fa)","sub":"Fmaj7 • May","cls":"is-major","seq":"53:65,69,72"},{"roman":"V","name":"G (Sol)","sub":"G7 • May","cls":"is-major","seq":"55:67,71,74"},{"roman":"vi","name":"Am (Lam)","sub":"Am7 • Men","cls":"is-minor","seq":"57:69,72,76"},{"roman":"vii°","name":"B° (Si°)","sub":"Bm7♭5 • Dism","cls":"is-dim","seq":"59:71,74,77"}],"sec4MinorDegrees":[{"roman":"i","name":"Am (Lam)","sub":"Am7 • Men","cls":"is-minor","seq":"45:57,60,64"},{"roman":"ii°","name":"B° (Si°)","sub":"Bm7♭5 • Dism","cls":"is-dim","seq":"47:59,62,65"},{"roman":"III","name":"C (Do)","sub":"Cmaj7 • May","cls":"is-major","seq":"48:60,64,67"},{"roman":"iv","name":"Dm (Rem)","sub":"Dm7 • Men","cls":"is-minor","seq":"50:62,65,69"},{"roman":"v","name":"Em (Mim)","sub":"Em7 (o E7)","cls":"is-minor","seq":"52:64,67,71"},{"roman":"VI","name":"F (Fa)","sub":"Fmaj7 • May","cls":"is-major","seq":"53:65,69,72"},{"roman":"VII","name":"G (Sol)","sub":"G7 • May","cls":"is-major","seq":"55:67,71,74"}],"sec4BtnMajScale":"▶ Oír los 7 grados en Do mayor (I → vii° → I)","sec4BtnMinScale":"▶ Oír los 7 grados en La menor (i → VII → i)","sec5Tag":"5. Extensiones, Voicings y Conducción de voces","sec5Chip":"9 • 11 • 13 y Voice Leading","sec5Title":"Del acorde básico a una armonía profesional","sec5ExtTitle":"9, 11 y 13: contar más allá de la octava","sec5ExtText":"Si sigues contando más allá de la octava (<code>8</code>), vuelves a encontrar 2, 4 y 6 como <strong>novena</strong>, <strong>oncena</strong> y <strong>trecena</strong>. Ahí arriba apenas chocan con la fundamental y aportan color.","sec5ExtLow":"abajo","sec5ExtHigh":"encima","sec5MixTitle":"¿sus2, add9, 9 o maj9?","sec5MixText":"<code>sus2</code> reemplaza la tercera, <code>add9</code> la conserva. Si hay séptima, decide su tamaño: <code>C9</code> lleva la menor y <code>Cmaj9</code> la mayor. Toca un símbolo para oírlo.","sec5Guide":"<strong>Notas guía:</strong> la tercera y la séptima definen casi todo el carácter de un acorde de séptima. En voicings llenos puede faltar la quinta justa, porque ya resuena en los armónicos de la fundamental.","sec5VoiceTitle":"Conducción de voces: pasos cortos en vez de saltos","sec5VoiceAria":"Conducción de voces","sec5VoiceJumpy":"Solo estado fundamental","sec5VoiceSmooth":"Pasos cortos","sec5JumpyCaption":"Salta toda la mano: entre las tres voces recorren {n} semitonos.","sec5SmoothCaption":"Los mismos acordes: <strong>las notas comunes se quedan quietas</strong> (líneas anchas) y las demás van a la nota más cercana. En total son solo {n} semitonos, y la progresión suena tranquila y cantable.","sec6Tag":"6. Chuleta de cifrado","sec6Chip":"Leer símbolos","sec6Title":"Cómo leer cualquier símbolo de acorde","sec6Intro":"El mismo acorde suele escribirse de varias maneras. Estas son las más habituales:","sec6Rows":[{"code":"C","meaning":"Tríada mayor (1–3–5)"},{"code":"Cm · Cmin · C-","meaning":"Tríada menor (1–♭3–5)"},{"code":"C7","meaning":"Séptima de dominante (1–3–5–♭7)"},{"code":"Cmaj7 · CΔ · CΔ7 · CM7","meaning":"Séptima mayor (1–3–5–7)"},{"code":"Cm7 · C-7","meaning":"Menor séptima (1–♭3–5–♭7)"},{"code":"C° · Cdim / C°7","meaning":"Disminuido / Séptima disminuida"},{"code":"Cø7 · Cm7♭5","meaning":"Semidisminuido (1–♭3–♭5–♭7)"},{"code":"C+ · Caug · C(♯5)","meaning":"Tríada aumentada (1–3–♯5)"},{"code":"Csus4 (Csus) · Csus2","meaning":"Suspendido: 3.ª sustituida por 4.ª o 2.ª"},{"code":"Cadd9 · C6 · C/E","meaning":"9.ª añadida (sin 7.ª) · Sexta · Bajo en Mi"}],"sec6Note":"<strong>¿M mayúscula o minúscula?</strong> <code>CM7</code> significa <em>mayor 7</em> y <code>Cm7</code> significa <em>menor 7</em>. En partituras alemanas y centroeuropeas, el <code>B</code> internacional suele escribirse <code>H</code>, y el <code>B♭</code> se escribe <code>B</code>. Elige tu notación en Ajustes.","sec7Tag":"7. Brújula auditiva","sec7Chip":"Método en 4 pasos","sec7Title":"Cómo reconocer acordes de oído con seguridad","sec7Steps":["<strong>1. Color de base:</strong> ¿el acorde suena brillante (mayor), cálido (menor), abierto (sus2/sus4) o tenso (disminuido/aumentado)?","<strong>2. Quinta:</strong> ¿es firme (justa), estrecha (♭5: disminuido, semidisminuido) o estirada (♯5: aumentado)?","<strong>3. Séptima:</strong> ¿oyes un brillo fino (<code>maj7</code>), un impulso hacia delante (<code>7</code>) o un sonido suave y redondo (<code>m7</code>)?","<strong>4. Inversión:</strong> tararea la nota más grave. ¿Se siente como un suelo firme (<code>1</code>), una tercera ligera (<code>3</code>) o una quinta flotante (<code>5</code>)?"],"sec7JumpIntervals":"Ir a Intervalos →","sec7JumpCadences":"Ir a Cadencias y Armonía →","sec7JumpCircle":"Ir al Círculo de quintas →","sec7JumpArranging":"Ir a Arreglos →"};
const PRODUCTION_REFERENCE_COPY_ES = {"sec1Tag":"1. Mapa de frecuencias","sec1Chip":"63 Hz → 12 kHz","sec1Title":"El espectro de frecuencias: dónde vive cada instrumento","sec1Lead":"El oído humano capta aproximadamente de <strong>20 Hz a 20 kHz</strong>, pero percibe alturas y frecuencias de forma <strong>logarítmica por octavas</strong>: cada duplicación (p. ej. <code>125 Hz → 250 Hz → 500 Hz → 1 kHz</code>) suena como un paso igual hacia arriba. Por eso el entrenamiento de EQ usa <strong>ruido rosa</strong>, que reparte la misma energía por octava. Pulsa cada banda para oír el EQ A/B o el tono puro:","btnEqAb":"▶ EQ A/B","btnTone":"▶ Tono","bands":[{"hz":63,"title":"63 Hz • Subgrave","range":"20 – 80 Hz","desc":"Se siente más que se oye: peso profundo del bombo, sub 808 y pegada de cine. En exceso devora el headroom y retumba en altavoces pequeños."},{"hz":125,"title":"125 Hz • Graves y Pegada","range":"80 – 180 Hz","desc":"Calidez y cuerpo del bajo, el bombo y las voces graves. Define si la base suena firme o emborronada."},{"hz":250,"title":"250 Hz • Cuerpo / Barro","range":"180 – 350 Hz","desc":"Cuerpo para guitarras, piano y voz, pero es la clásica <strong>zona de barro</strong> si se acumulan demasiadas pistas. Un recorte suave aclara al instante."},{"hz":500,"title":"500 Hz • Madera y Cartón","range":"350 – 750 Hz","desc":"Calidez de madera en instrumentos acústicos; si sobra, la mezcla suena hueca o «a caja de cartón»."},{"hz":1000,"title":"1 kHz • Núcleo y Nasal","range":"750 Hz – 1,5 kHz","desc":"Ancla central de casi toda melodía: se distingue incluso en altavoces de móvil. En exceso suena nasal."},{"hz":2000,"title":"2 kHz • Presencia y Ataque","range":"1,5 – 3 kHz","desc":"Inteligibilidad de la voz, ataque de púa y chasquido de caja. El oído humano es especialmente sensible aquí."},{"hz":4000,"title":"4 kHz • Mordida y Cercanía","range":"3 – 5,5 kHz","desc":"Consonantes, filo de guitarras y sensación directa al frente. Dosificar con cuidado para no fatigar el oído."},{"hz":8000,"title":"8 kHz • Brillo y Chispa","range":"6 – 10 kHz","desc":"Sibilancia («S» hacia 6–7 kHz), brillo de platos y frescura de estudio en guitarra acústica y voz."},{"hz":12000,"title":"12 kHz • Aire (Air)","range":"10 – 16 kHz","desc":"Brillo abierto y sedoso sobre toda la mezcla, como abrir una ventana sin añadir estridencia."}],"sec2Tag":"2. Entender el ecualizador (EQ)","sec2Chip":"Filtros • Factor Q • Cortar vs Realzar","sec2Title":"Las 4 formas de filtro y la regla «Limpiar antes de colorear»","sec2Lead":"Un <strong>ecualizador</strong> es un control de volumen selectivo por zonas de frecuencia. Conocer sus cuatro formas básicas te permite oír cada ajuste al instante:","sec2Items":["<strong>Corte de graves (Paso alto / Low-Cut):</strong> Elimina todo por debajo de una frecuencia. Es la herramienta n.º 1 para limpiar ruidos de manejo y graves sobrantes en voces, guitarras, cuerdas y platos.","<strong>Corte de agudos (Paso bajo / High-Cut):</strong> Suaviza todo por encima de una frecuencia. Doma pistas estridentes o empuja colchones al fondo.","<strong>Filtro de campana (Bell) y Factor Q:</strong> Sube o baja alrededor de una frecuencia. Un <em>Q bajo</em> (p. ej. <code>0,7</code>) moldea de forma amplia y musical; un <em>Q alto</em> (p. ej. <code>4–6</code>) actúa de forma estrecha y quirúrgica sobre resonancias molestas.","<strong>Estante (Low / High Shelf):</strong> Eleva o atenúa todo el extremo grave o agudo de manera uniforme (p. ej. +2 dB de «aire» desde 10 kHz).","<strong>Cortar antes de realzar y Enmascaramiento:</strong> Cuando dos instrumentos compiten en la misma banda (p. ej. bombo y bajo en 80–120 Hz), <em>recortar</em> suavemente el secundario suena casi siempre más limpio que subir sin fin el principal."],"sec2BtnLowcut":"▶ A/B: Low-Cut (380 Hz)","sec2BtnHighcut":"▶ A/B: High-Cut (1,15 kHz)","sec2BtnWideQ":"▶ A/B: Q ancho (0,75)","sec2BtnNarrowQ":"▶ A/B: Q estrecho (4,6)","sec2BtnCutMid":"▶ A/B: Corte medio (−11 dB en 500 Hz)","sec3Tag":"3. Imagen estéreo y Paneo","sec3Chip":"Izquierda • Centro • Derecha","sec3Title":"Ganar amplitud sin que la mezcla pierda firmeza","sec3Lead":"Con el <strong>panorama (paneo)</strong> colocamos instrumentos entre la izquierda (<code>L 100 %</code>), el centro (<code>C 0 %</code>) y la derecha (<code>R 100 %</code>). Escucha con auriculares o dos altavoces:","sec3LeftTitle":"Qué va en el centro","sec3LeftText":"<strong>Bombo, bajo, caja y voz principal</strong> forman la columna vertebral central. Las frecuencias graves tienen mucha energía: si van solo a un lado, la mezcla se inclina y pierde fuerza en mono.","sec3RightTitle":"Qué puede abrirse a los lados","sec3RightText":"<strong>Guitarras rítmicas, piano/teclados, coros, percusión y contramelodías</strong> despejan el centro para la voz. Emparejar contrapesos (p. ej. guitarra a la izquierda, piano a la derecha) mantiene el equilibrio.","sec3Note":"<strong>Comprobar compatibilidad mono:</strong> Equipos de club, altavoces Bluetooth y móviles suelen sumar L+R a <em>mono</em>. Si un efecto muy abierto suena hueco o delgado en mono, hay cancelación de fase.","sec3BtnMono":"▶ 1. Mezcla mono estrecha (todo al centro)","sec3BtnStereo":"▶ 2. Mezcla estéreo abierta (Guitarra I · Piano D)","sec3BtnPanSweep":"▶ 3. Barrido panorámico (Izq. → Centro → Der.)","sec4Tag":"4. Profundidad (Cerca y Lejos)","sec4Chip":"Reverb • Delay • Sonido directo","sec4Title":"La tercera dimensión: al frente o flotando al fondo","sec4Lead":"Una mezcla viva tiene tres ejes: <strong>altura</strong> (frecuencias), <strong>anchura</strong> (paneo) y <strong>profundidad</strong> (delante ↔ detrás). Nuestro cerebro calcula la distancia con tres pistas:","sec4Steps":["<strong>1. Seco vs Reverb (Dry/Wet):</strong> Cuanto más sonido directo llega, más cerca se siente el músico. Mucha <em>reverb</em> empuja al instante la pista hacia el fondo de la sala.","<strong>2. Brillo (atenuación de agudos):</strong> El aire absorbe agudos con la distancia. Un sonido brillante se percibe cerca; uno algo más oscuro (high-cut) se siente más lejano.","<strong>3. Pre-Delay y Delay en lugar de reverb excesiva:</strong> Un <em>pre-delay</em> breve (20–50 ms antes de la cola) mantiene la voz delante con sensación de espacio. Los <em>delays</em> rítmicos suelen dar profundidad con menos barro."],"sec4BtnDry":"▶ Cerca y directo (seco, al frente)","sec4BtnWet":"▶ Lejos y suave (más bajo, mucha reverb)","sec5Tag":"5. Dinámica, Compresor y Headroom","sec5Chip":"Threshold • Ratio • Attack • Release","sec5Title":"Domar el volumen sin aplastar la música","sec5Lead":"La <strong>dinámica</strong> es la diferencia entre los pasajes suaves y fuertes. Un <strong>compresor</strong> actúa como un fader automático rapidísimo que contiene suavemente los picos para que brillen los detalles:","sec5Facts":[{"title":"Threshold (Umbral)","text":"Nivel (p. ej. −18 dBFS) a partir del cual actúa el compresor. Lo más suave pasa intacto."},{"title":"Ratio (Relación)","text":"Intensidad de reducción sobre el umbral: <code>2:1</code> suave, <code>4:1</code> firme; a partir de <code>10:1</code> actúa como limitador."},{"title":"Attack (Ataque)","text":"Rapidez de reacción: <em>rápido</em> (1–5 ms) suaviza picos; <em>lento</em> (20–40 ms) deja pasar el golpe inicial (punch)."},{"title":"Release (Relajación)","text":"Velocidad con que vuelve al nivel normal — resulta más musical siguiendo el pulso del tema."}],"sec5Headroom":"<strong>Headroom y recorte digital (<code>0 dBFS</code>):</strong> En audio digital <code>0 dBFS</code> es el techo duro: por encima distorsiona bruscamente (clipping). Deja alrededor de <code>6 dB</code> de margen al mezclar y usa un <strong>limitador</strong> limpio al final.","sec6Tag":"6. Escucha práctica y Cuidado auditivo","sec6Chip":"Fletcher-Munson y Pausas","sec6Title":"Por qué escuchar a volumen moderado mejora tus mezclas y protege tus oídos","sec6Steps":["<strong>La trampa del volumen (curva Fletcher-Munson):</strong> A mayor volumen el oído percibe automáticamente más graves y agudos. Por eso «+1 dB más fuerte» engaña en pruebas A/B: ¡iguala siempre el volumen al comparar!","<strong>Comprobar a bajo volumen:</strong> Baja la mezcla a volumen de conversación. Si voz, caja y melodía siguen claras, el balance funciona.","<strong>Descansos y salud auditiva:</strong> Tras 30–45 minutos de escucha intensa, el oído se adapta a agudos duros o exceso de grave. Cinco minutos de silencio real recalibran tu percepción y protegen tu audición."],"sec6JumpArticle":"Artículo: Cuerpo, Filo y Aire →","sec6JumpPhysics":"Ir a Física y Sonido →","sec6JumpArranging":"Ir a Arreglos →"};
const MELODY_REFERENCE_COPY_ES = {"sec1Tag":"1. Grados conjuntos, Saltos y Contorno","sec1Chip":"Por qué se pega una melodía","sec1Title":"Qué hace inolvidable a una melodía","sec1Lead":"Las melodías cantables guardan un equilibrio sencillo: muchos <strong>pasos</strong> a la nota vecina y pocos <strong>saltos</strong> bien colocados. En la imagen, la altura muestra la altura del sonido y la longitud, la duración. Los saltos a partir de una cuarta van en trazo grueso.","sec1Aria":"Tipo de melodía","sec1Options":{"steps":"Pasos + un salto","leaps":"Solo saltos"},"sec1Captions":{"steps":"<strong>Los pasos llevan, el salto marca la cima.</strong> Por grados conjuntos, el oído sigue la línea como una frase hablada. El salto hacia arriba abre el espacio y después unos pasos en sentido contrario lo equilibran.","leaps":"<strong>Cada movimiento es un salto.</strong> La línea suena inquieta y cuesta recordarla."},"sec1ShapeTitle":"Cuatro contornos clásicos","sec1ShapeAria":"Contorno","sec1ShapeOptions":{"arch":"Arco","wave":"Ola","rise":"Ascenso","fall":"Descenso"},"sec1ShapeCaptions":{"arch":"<strong>Arco:</strong> sube hasta la cima y baja con calma. El clásico de siempre.","wave":"<strong>Ola:</strong> sube y baja con suavidad.","rise":"<strong>Ascenso:</strong> acumula energía, por ejemplo hacia un estribillo.","fall":"<strong>Descenso:</strong> suena como un suspiro y suelta tensión."},"sec2Tag":"2. Motivo, Variación y Secuencia","sec2Chip":"3 notas crean una canción","sec2Title":"Repetir con un pequeño giro: el secreto de los temas pegadizos","sec2Lead":"Un <strong>motivo</strong> es la idea musical más pequeña que se reconoce, a menudo solo de 3 a 5 notas con un ritmo pegadizo, como el <em>ta-ta-ta-taaa</em> de la Quinta de Beethoven. Una buena melodía no trae siempre ideas nuevas, sino que <strong>desarrolla una</strong>.","sec2Aria":"Qué pasa con el motivo","sec2Options":{"repeat":"Repetición","sequence":"Secuencia","rhythm":"Otro ritmo","climax":"Clímax"},"sec2Captions":{"repeat":"<strong>Repetición exacta:</strong> al oído le gusta reconocer. Ya a la segunda vez, el motivo queda en la memoria.","sequence":"<strong>Secuencia:</strong> el mismo motivo sube un grado cada vez, y hacia abajo funciona igual. Empuja hacia delante y sigue siendo familiar.","rhythm":"<strong>Variación rítmica:</strong> las mismas notas, primero con puntillo, luego sincopadas con un silencio. Suena fresco y sigue emparentado.","climax":"<strong>Clímax:</strong> a la tercera vez, la melodía sale del patrón y alcanza su nota más aguda."},"sec3Tag":"3. Fraseo y Pregunta–Respuesta","sec3Chip":"Antecedente • Consecuente • Respiro","sec3Title":"Puntuación musical: por qué los silencios importan tanto como las notas","sec3Lead":"Sin silencios, una melodía suena como un texto sin puntos ni comas. Casi siempre 2 o 4 compases forman una <strong>frase</strong>. Dos frases suelen comportarse como <strong>pregunta (antecedente)</strong> y <strong>respuesta (consecuente)</strong>.","sec3BtnQuestion":"▶ Pregunta","sec3BtnAnswer":"▶ Respuesta","sec3BtnPeriod":"▶ Pregunta y respuesta","sec3Question":"Pregunta","sec3Answer":"Respuesta","sec3Caption":"<strong>Empiezan igual, solo cambia el final.</strong> La pregunta queda en suspenso en una nota de la dominante (V), a menudo Re o Si: una semicadencia. El silencio la deja actuar, da aire a la voz y espacio para un pequeño relleno. La respuesta llega a la fundamental sobre I: una cadencia auténtica.","sec4Tag":"4. Notas del acorde vs Notas de tensión","sec4Chip":"Melodía y Armonía","sec4Title":"Cómo rozan y resuelven las notas de la melodía sobre cada acorde","sec4Lead":"Sobre cada acorde, las notas de la escala tienen papeles distintos. Las franjas de color muestran las notas de do mayor: <code>1</code>, <code>3</code> y <code>5</code>. Las notas con borde no pertenecen al acorde.","sec4Aria":"Notas de la melodía sobre do mayor","sec4Options":{"chord":"Solo notas del acorde","passing":"Nota de paso","leaning":"Apoyatura"},"sec4Captions":{"chord":"<strong>Las notas del acorde son anclas estables.</strong> Si la melodía cae en ellas, sobre todo en tiempos fuertes, suena clara y firme, pero también sencilla.","passing":"<strong>Nota de paso y bordadura:</strong> D (re) une C (do) y E (mi). F (fa) se aparta un momento y vuelve a E (mi). Las dos suelen caer en tiempos débiles.","leaning":"<strong>Apoyatura:</strong> A (la) cae justo en el tiempo fuerte fuera del acorde y solo después baja un grado a G (sol). Ese breve roce crea anhelo."},"sec5Tag":"5. Formas de canción y Arco dramático","sec5Chip":"Intro • Estrofa • Estribillo • Puente","sec5Title":"La arquitectura de las canciones completas","sec5Lead":"Una canción une partes contrastantes en un arco. Toca un bloque y mira dónde aparece. Cuanto más alto el bloque, más tensión, a grandes rasgos.","sec5Parts":[{"name":"Intro","role":"Apertura y Clima","desc":"Presenta el tempo, la tonalidad y el sonido — a menudo con el riff o la secuencia de acordes antes de la voz."},{"name":"Estrofa (Verse)","role":"Historia y Base","desc":"Cuenta la letra en un registro más sereno y grave para reservar altura y energía hacia delante."},{"name":"Pre-estribillo","role":"Rampa de tensión","desc":"Transición breve (2–4 compases) que tensa armonía y melodía para disparar la expectación."},{"name":"Estribillo (Chorus)","role":"Clímax y Gancho","desc":"El centro emocional del tema: melodía más memorable, registro más agudo y arreglo más lleno."},{"name":"Puente (Bridge)","role":"Contraste y Giro","desc":"Rompe la rutina tras el 2.º estribillo (nuevos acordes y contorno) para que el cierre vuelva a brillar."},{"name":"Outro","role":"Desenlace","desc":"Recoge la energía con calma, repite el gancho o cierra con un acorde memorable."}],"sec5FormLink":"La forma musical","sec5Note":"Las canciones actuales siguen casi siempre la <strong>forma estrofa–estribillo</strong> de arriba. Los estándares de jazz, los musicales y muchas canciones de los Beatles (como «Yesterday») usan la <strong>forma AABA</strong>: dos veces el tema principal, una parte central contrastante (puente) y vuelta.","sec5Aria":"Parte de la canción","sec5AabaTitle":"AABA: la otra gran forma","sec6Tag":"6. Brújula auditiva para el dictado melódico","sec6Chip":"Método en 4 pasos","sec6Title":"Cómo recordar y reconocer melodías con seguridad","sec6Steps":["<strong>1. Primero el contorno:</strong> ¿dónde sube, baja o salta la línea? Las notas sueltas vienen después.","<strong>2. Salida y llegada:</strong> tras la cadencia de referencia, ¿en qué grado (<code>Do, Mi, Sol …</code>) empieza la frase y dónde termina?","<strong>3. Separa ritmo y altura:</strong> primero marca o di el ritmo, luego añade las notas.","<strong>4. Canta por dentro:</strong> lo que puedes repetir en silencio ya está guardado. Ahora puedes revisar cada nota con calma."],"sec6JumpSolfege":"Ir a Solfeo y Grados →","sec6JumpIntervals":"Ir a Intervalos →","sec6JumpRhythm":"Ir a Ritmo y Compases →","sec6JumpArranging":"Ir a Arreglos →"};
const COUNTERPOINT_REFERENCE_COPY_ES = {"sec1Tag":"1. ¿Qué es el contrapunto?","sec1Chip":"Punctus contra punctum","sec1Title":"Cuando dos melodías conversan de igual a igual","sec1Lead":"<strong>Contrapunto</strong> viene del latín <em>punctus contra punctum</em>, «punto contra punto» (punto = nota). En lugar de una melodía con acompañamiento se entrelazan <strong>dos o más líneas independientes</strong>. Cada una se puede cantar sola y juntas forman una armonía coherente.","sec1Aria":"Textura","sec1Options":{"homo":"Homofonía","poly":"Contrapunto"},"sec1Captions":{"homo":"<strong>Una línea guía (pensamiento vertical).</strong> Las demás voces forman acordes por debajo. Ideal cuando la letra es lo principal.","poly":"<strong>Dos líneas iguales (pensamiento horizontal, polifonía).</strong> Cada una tiene su contorno y su ritmo. El oído puede seguir una voz o las dos a la vez."},"sec2Tag":"2. Los 4 movimientos de voces","sec2Chip":"El ABC de la conducción","sec2Title":"Cómo pueden moverse dos voces entre sí","sec2Lead":"Cuando dos voces pasan a la nota siguiente, hay <strong>cuatro tipos de movimiento</strong>. Deciden si las voces se funden o siguen independientes. Los números de abajo indican el intervalo: 3 es una tercera, 8 una octava.","sec2Aria":"Tipo de movimiento","sec2Options":{"contrary":"Contrario","oblique":"Oblicuo","parallel":"Paralelo","similar":"Directo"},"sec2Captions":{"contrary":"<strong>Una sube, la otra baja</strong> (<em>motus contrarius</em>). El corazón del contrapunto: máxima independencia y amplitud.","oblique":"<strong>Una se mantiene, la otra se mueve</strong> (<em>motus obliquus</em>). Da calma y orientación, y es la base de los retardos.","parallel":"<strong>Misma dirección, mismo intervalo</strong> (<em>motus parallelus</em>). En terceras y sextas suena cálido y lleno. En quintas y octavas las voces se funden demasiado.","similar":"<strong>Misma dirección, otro intervalo</strong> (<em>motus rectus</em>), aquí terceras y sextas alternadas. Con moderación, se mantiene el equilibrio."},"sec3Tag":"3. Consonancia y quintas paralelas","sec3Chip":"Acústica, no burocracia","sec3Title":"Por qué se evitan las quintas y octavas paralelas","sec3Lead":"Las reglas del contrapunto tienen una meta: <strong>que cada voz se oiga clara e independiente.</strong> Compara dos voces superiores sobre la misma voz inferior.","sec3Aria":"Voz superior","sec3Options":{"fifths":"Quintas paralelas","contrary":"Movimiento contrario"},"sec3Captions":{"fifths":"<strong>Siempre 5: la voz superior se vuelve una copia.</strong> El oído funde por un momento las dos líneas en una sola voz de sonido hueco. La polifonía se derrumba.","contrary":"<strong>Cada línea conserva su perfil.</strong> Una alcanza su nota más aguda cuando la otra está en la más grave. También el ritmo puede separarlas: cuando una voz descansa en una nota larga, la otra puede florecer."},"sec3OvertoneTitle":"Por qué se funden las quintas","sec3OvertoneText":"Cada nota lleva dentro una serie de armónicos. Cuanto más simple es la proporción de frecuencias de dos notas, más armónicos coinciden. Los armónicos unidos coinciden, aquí en afinación justa sobre C (do).","sec3Groups":{"perfect":"Consonancia perfecta","imperfect":"Consonancia imperfecta","dissonant":"Disonancia"},"sec3OvertoneLabel":"Armónicos de {a} y {b}: de los primeros {max} armónicos de {a}, {n} coinciden con {b}","sec3OvertoneCaptions":{"perfect":"Muchos armónicos coinciden y las notas se funden. Por eso las voces pierden independencia cuando van en paralelo.","imperfect":"Coinciden pocos. Terceras y sextas suenan cálidas y con color, y las dos voces siguen siendo distintas. Son la columna vertebral del contrapunto, también la tercera menor y la sexta menor.","dissonant":"En esta zona no coincide ninguno. El roce da vida e impulso. En el estilo estricto llega preparado, como nota de paso o retardo ligado, y resuelve por grado conjunto.","fourth":"Un caso especial: acústicamente, la cuarta es una consonancia. Aun así, sobre la voz más grave el estilo estricto la trata como disonancia."},"sec4Tag":"4. Las 5 especies de Fux","sec4Chip":"Gradus ad Parnassum (1725)","sec4Title":"Paso a paso hacia el contrapunto libre","sec4Lead":"Johann Joseph Fux creó un método con el que aprendieron Haydn, Mozart y Beethoven. Sobre una melodía tranquila, el <strong>cantus firmus</strong>, la segunda voz gana movilidad en cinco niveles (<em>especies</em>). Los números con borde son disonancias.","sec4Species":[{"name":"1.ª especie","role":"1 : 1 • Nota contra nota","desc":"Una nota consonante frente a cada nota del cantus firmus. Afina el oído para el movimiento contrario y los intervalos limpios."},{"name":"2.ª especie","role":"2 : 1 • Dos contra una","desc":"Dos blancas por nota dada. Introduce movimiento fluido y notas de paso disonantes en tiempo débil."},{"name":"3.ª especie","role":"4 : 1 • Cuatro contra una","desc":"Cuatro negras por nota dada. Crea arcos melódicos vivos con notas de paso y bordaduras."},{"name":"4.ª especie","role":"Síncopas y retardos","desc":"Una consonancia ligada cruza el compás, roza brevemente como disonancia (p. ej., 7–6 o 4–3) y resuelve bajando un paso."},{"name":"5.ª especie","role":"Contrapunto florido","desc":"Combina libremente las cuatro especies anteriores en una contramelodía expresiva y fluida — ¡música viva!"}],"sec4Aria":"Especie","sec4Hint":"Fíjate en el breve roce en cada nueva nota del bajo: 7, luego 6. Este efecto de <strong>retardo</strong> pone la piel de gallina desde Palestrina y Bach hasta la música de cine.","sec5Tag":"5. Imitación, Canon y Fuga","sec5Chip":"Una idea, muchas voces","sec5Title":"Cuando las voces se imitan y se reflejan","sec5Lead":"El contrapunto se vuelve muy denso cuando las voces se pasan <strong>el mismo tema</strong>. Si la voz 2 retoma el motivo poco después de la voz 1, se llama <strong>imitación</strong>, a menudo a la misma altura, una octava más abajo o una quinta más arriba.","sec5Aria":"Forma de imitación","sec5Options":{"canon":"Canon","fugue":"Fuga"},"sec5Theme":"Tema","sec5Countersubject":"Contrasujeto","sec5Captions":{"canon":"<strong>Canon: la misma melodía, solo que más tarde.</strong> La forma más estricta de imitación, mantenida durante toda la pieza, como en «Fray Santiago». En el Canon de Pachelbel, tres violines forman el canon sobre un bajo repetido.","fugue":"<strong>Fuga: respuesta a la quinta.</strong> Una voz presenta sola el tema (<em>dux</em>). La siguiente responde una quinta más arriba (<em>comes</em>) mientras la primera sigue con su propia contramelodía (<em>contrasujeto</em>). Johann Sebastian Bach la llevó a la perfección."},"sec5TransformTitle":"Transformar un tema","sec5TransformAria":"Transformación","sec5TransformOptions":{"inversion":"Inversión","retrograde":"Retrógrado","augmentation":"Aumentación"},"sec5TransformCaptions":{"inversion":"<strong>Cabeza abajo:</strong> cada subida se convierte en una bajada igual, reflejada en la línea discontinua.","retrograde":"<strong>Al revés:</strong> la última nota va primero.","augmentation":"<strong>A cámara lenta:</strong> cada nota dura el doble."},"sec6Tag":"6. Contrapunto hoy y brújula auditiva","sec6Chip":"De Bach al pop y al cine","sec6Title":"Dónde escuchas contrapunto cada día — y cómo seguirlo","sec6Lead":"Un <strong>walking bass</strong> en el jazz, las líneas de bajo de Paul McCartney con los Beatles, dos guitarras que se responden en el rock, contramelodías en un estribillo pop o en la música de cine: en todas partes valen los mismos principios.","sec6Steps":["<strong>1. Sigue las voces una a una:</strong> en la primera escucha canta por dentro la línea más aguda, en la segunda solo el bajo.","<strong>2. Abrir y cerrar:</strong> si la línea superior sube y el bajo baja, oyes florecer el movimiento contrario.","<strong>3. Siente los retardos:</strong> tensión breve en tiempos fuertes que se relaja un grado más abajo.","<strong>4. Úsalo tú:</strong> mantén una voz tranquila cuando la melodía está muy activa y deja que responda en las respiraciones."],"sec6JumpMelody":"Ir a Melodía y Forma →","sec6JumpIntervals":"Ir a Intervalos →","sec6JumpChords":"Ir a Acordes →","sec6JumpArranging":"Ir a Arreglos →"};
const INTONATION_REFERENCE_COPY_ES = {"sec1Tag":"1. ¿Qué es la entonación?","sec1Chip":"Cents y ajuste fino","sec1Title":"Más que «bien o mal»: el arte de clavar la altura exacta","sec1Lead":"La <strong>entonación</strong> consiste en afinar una nota con precisión dentro de su contexto musical — respecto a una tónica, un acorde o un conjunto, no de forma aislada. Estas microdesviaciones se miden en <strong>cents</strong>: 100 cents equivalen a un semitono y 1.200 cents a una octava.","sec1LeftTitle":"Baja (bemol, − cents)","sec1LeftText":"Suena apagada, pesada o «caída». En coros, cuerdas y vientos suele aparecer al perder apoyo o en frases descendentes.","sec1RightTitle":"Alta (sostenida, + cents)","sec1RightText":"Suena tensa, apretada o chillona. Suele deberse a exceso de presión, aire o tensión — sobre todo en el registro agudo y pasajes fuertes.","sec1BtnFlat":"▶ Baja (−25 ct)","sec1BtnClean":"▶ Afinada (0 ct)","sec1BtnSharp":"▶ Alta (+25 ct)","sec2Tag":"2. Escuchar los batimientos","sec2Chip":"Brújula acústica","sec2Title":"Por qué el oído percibe la desafinación como un «vaivén»","sec2Lead":"Cuando dos notas están ligeramente desafinadas, sus ondas se refuerzan y se cancelan de forma alterna, produciendo un pulso rítmico llamado <strong>batimiento</strong>. Cuanto mayor es el desvío, más rápido es el temblor. Al acercarse al punto exacto, el pulso se frena hasta desaparecer en una calma luminosa. La velocidad depende también de la altura: en La4 (440 Hz), 30 cents dan unos 8 batimientos por segundo y 10 cents unos 2,5; una octava más abajo, la mitad.","sec2Facts":[{"name":"±30–35 ct (claro)","desc":"Temblor rápido e inquieto — fácil de detectar e ideal para empezar."},{"name":"±15–20 ct (medio)","desc":"Pulsación claramente audible, como un trémolo suave sobre el sonido."},{"name":"±5–10 ct (fino)","desc":"Vaivén lento y sutil — la zona de precisión para coro, orquesta y estudio."},{"name":"0 ct (encajado)","desc":"Brillo tranquilo y resonancia abierta — la nota «encaja» en su sitio."}],"sec2BtnFast":"▶ Batimiento rápido (+30 ct)","sec2BtnSlow":"▶ Vaivén lento (+10 ct)","sec2BtnLocked":"▶ Encajado (0 ct)","sec3Tag":"3. Afinación justa vs. temperamento igual","sec3Chip":"Por qué 5 : 4 encaja","sec3Title":"En un acorde, «afinado» suena distinto que en un piano","sec3Lead":"El piano usa el <strong>temperamento igual</strong> (cada semitono mide exactamente 100 cents) para que las 24 tonalidades funcionen igual. Voces, cuerdas y vientos ajustan cada nota en directo y afinan acordes en <strong>entonación justa</strong> para que los armónicos coincidan sin batimientos:","sec3Ratios":[{"name":"Octava (2 : 1)","offset":"0 ct","desc":"Idéntica en ambos sistemas — completamente quieta, abierta y sin roce."},{"name":"Quinta pura (3 : 2)","offset":"+2 ct","desc":"Solo 2 cents más amplia que en el piano — la columna vertebral del conjunto."},{"name":"Tercera mayor (5 : 4)","offset":"−14 ct","desc":"¡Notablemente más baja que en el piano! En el acorde mayor crea esa calidez luminosa al encajar."},{"name":"Tercera menor (6 : 5)","offset":"+16 ct","desc":"Notablemente más alta que en el piano — da a los acordes menores claridad serena en lugar de pesadez."}],"sec3Note":"<strong>Clave para el entrenamiento:</strong> En el Entrenador de entonación se considera «afinado» el ajuste en <em>entonación justa</em> respecto al bordón o acorde, tal como afinan coros, cuerdas y vientos.","sec3BtnThirdEt":"▶ 3.ª mayor temperada (+14 ct)","sec3BtnThirdJust":"▶ 3.ª mayor justa (5 : 4)","sec3BtnChordCompare":"▶ Acorde mayor: temperado → justo","sec4Tag":"4. Entonación en contexto","sec4Chip":"Armonía y melodía","sec4Title":"La misma nota cambia de microajuste según su función","sec4Lead":"La buena entonación nunca es rígida: quien toca o canta equilibra constantemente la escucha <strong>vertical</strong> (acorde) y la <strong>horizontal</strong> (melodía):","sec4Items":["<strong>Terceras de acorde (vertical):</strong> Relaja un poco la tercera mayor (−14 ct) en acordes mayores sostenidos y eleva suavemente la tercera menor (+16 ct) en menores hasta que el batimiento desaparezca.","<strong>Sensibles (horizontal):</strong> En una melodía, la sensible (p. ej. Si hacia Do) suele inclinarse ligeramente hacia arriba para aumentar la atracción hacia la tónica.","<strong>Tónica y quinta como anclas:</strong> El bajo y la quinta sostienen la base. Si están firmes, terceras y sextas encajan casi solas.","<strong>Volumen y registro:</strong> Al crecer en intensidad o subir al agudo es fácil quedarse alto — mantén el cuerpo suelto y escucha hacia el bajo."],"sec4BtnChordSharp":"▶ Acorde mayor: 3.ª alta (+18 ct sobre la justa)","sec4BtnChordJust":"▶ Acorde mayor: afinación justa","sec4BtnMinorJust":"▶ Acorde menor: afinación justa","sec5Tag":"5. Trampas habituales en la práctica","sec5Chip":"Voz, cuerdas, vientos","sec5Title":"En qué se fija especialmente cada familia de instrumentos","sec5Lead":"Cada instrumento tiene sus tendencias propias: conocerlas permite corregir al instante de oído:","sec5Tips":[{"name":"Voz y coro","desc":"Las líneas descendentes y notas largas tienden a bajarse; en cambio, conviene relajar la tercera mayor en el acorde final sin empujarla hacia arriba."},{"name":"Cuerdas (violín, chelo …)","desc":"Usa las cuerdas al aire como referencia de quintas puras y escucha internamente la nota destino antes de cambiar de posición."},{"name":"Vientos (madera y metal)","desc":"Embocadura, columna de aire y temperatura desplazan notas concretas — practicar con bordón entrena la corrección automática."},{"name":"Guitarra y trastes","desc":"Apretar demasiado o tirar lateralmente sube la nota; pisa justo detrás de la varilla del traste con presión ligera."}],"sec6Tag":"6. Brújula de práctica","sec6Chip":"Estrategia diaria","sec6Title":"4 pasos hacia una entonación segura","sec6Lead":"La entonación fina no es un don innato, sino hábito auditivo: unos pocos minutos al día sobre una referencia estable transforman tu oído:","sec6Steps":["<strong>1. Deja asentarse la base primero:</strong> Escucha el bordón o acorde un instante antes de juzgar — busca el «encaje» sereno y no una nota aislada.","<strong>2. Tararea en voz baja:</strong> Si dudas, tararea primero la referencia y luego la nota objetivo: el cuerpo suele notar al instante si pide subir o bajar.","<strong>3. Auriculares y volumen medio:</strong> Sobre todo entre ±5 y 15 cents, los batimientos finos se distinguen mucho mejor con auriculares que con el altavoz del móvil.","<strong>4. Combina Bordón y Entrenador:</strong> Toca o canta escalas lentas con la herramienta <em>Bordón y nota de referencia</em> y afina tu criterio del nivel 1 al 5 en el <em>Entrenador de entonación</em>."],"sec6JumpIntervals":"Ir a Intervalos →","sec6JumpVocals":"Ir a Voz y canto →","sec6JumpPhysics":"Ir a Física y sonido →","sec6JumpTemperament":"Artículo: Afinación y coma →"};
const TABLATURE_REFERENCE_COPY_ES = {"sec1Tag":"1. Seis líneas, seis cuerdas","sec1Chip":"La cuerda aguda, arriba","sec1Title":"Una imagen del mástil","sec1Lead":"Una <strong>tablatura</strong>, o <strong>tab</strong> para abreviar, te muestra dónde poner los dedos en la guitarra. Cada línea representa una cuerda: arriba del todo la <strong>cuerda e</strong>, fina y aguda; abajo del todo la <strong>cuerda E</strong>, gruesa y grave.","sec1Memory":"<strong>Para recordarlo:</strong> Pon la guitarra tumbada sobre las piernas, con las cuerdas hacia el techo. Desde donde estás, la cuerda e aguda queda ahora más lejos, es decir, arriba, igual que en la tablatura.","sec1FigTitle":"Acorde de Do mayor: primero nota a nota, luego junto","sec1FigText":"Desde la izquierda: cuerda A en el traste 3, cuerda D en el traste 2, cuerda G al aire, cuerda {h} en el traste 1, cuerda e aguda al aire. A la derecha del todo suenan las cinco a la vez.","sec1BtnSeq":"Una a una","sec1BtnAll":"Juntas","sec1Points":["Las letras de la izquierda son los nombres de las cuerdas: E es Mi, A es La, D es Re, G es Sol, B es Si. Muchas tablaturas las omiten.","«TAB» al principio solo indica que esto es una tablatura y no un pentagrama."],"sec2Tag":"2. Leer los números","sec2Chip":"El traste, no el dedo","sec2Title":"Cada número es un traste","sec2Lead":"El número te dice en qué <strong>traste</strong> pisar la cuerda. Aquí los trastes son los espacios entre las barras de metal del mástil. Se cuentan desde la cabeza de la guitarra.","sec2Points":["<strong>3</strong> significa: pisar en el traste 3. No dice qué dedo usar.","<strong>0</strong> significa cuerda al aire: pulsar sin pisar.","<strong>x</strong> significa apagada: solo rozas la cuerda y suena un clic.","<strong>Uno al lado del otro</strong> significa uno tras otro, de izquierda a derecha. <strong>Uno encima del otro</strong> significa a la vez.","Si en una línea no hay número, no tocas esa cuerda."],"sec2FigTitle":"Un riff corto para seguir","sec2FigText":"Empieza así: cuerda A dos veces al aire, cuerda A en el traste 3, cuerda D al aire. Al final suenan dos cuerdas a la vez. La marca te muestra por dónde vas.","sec2Btn":"Escuchar el riff","sec3Tag":"3. ¿Tablatura, diagrama o notas?","sec3Chip":"Tres formas de escribir","sec3Title":"Tres veces el mismo acorde de La menor","sec3Lead":"Aquí la tablatura y las notas muestran el acorde nota a nota. El diagrama lo muestra de una vez.","sec3Btn":"Escuchar","sec3TabTitle":"Tablatura","sec3TabText":"<strong>Muestra</strong> cuerda, traste y orden. <strong>Faltan</strong> los nombres de las notas y a menudo el ritmo.","sec3GripTitle":"Diagrama de acorde","sec3GripLabel":"Diagrama de La menor, desde la cuerda E grave: no tocar, al aire, traste 2, traste 2, traste 1, al aire","sec3GripText":"<strong>Muestra</strong> la posición completa. Las cuerdas van en vertical, la cuerda E grave a la izquierda, y x significa no tocar. <strong>Faltan</strong> el orden y el ritmo.","sec3NotesTitle":"Notas","sec3NotesText":"<strong>Muestran</strong> altura y duración, para cualquier instrumento. <strong>Falta</strong> en qué cuerda tocar la nota.","sec3Tool":"El mástil también puede mostrarte cada acorde en tablatura. Solo toca allí «En tablatura».","sec4Tag":"4. El ritmo en la tablatura","sec4Chip":"A veces está, a veces no","sec4Title":"Mismos números, otro ritmo","sec4Lead":"Los números te dicen qué tocar, pero no cuánto dura. Encontrarás tres soluciones:","sec4Points":["<strong>Sin ritmo:</strong> Así son muchas tablaturas de internet. La distancia entre los números es, como mucho, una pista.","<strong>Plicas en la tablatura:</strong> Hay trazos y barras junto a los números o debajo de las líneas.","<strong>Notas encima:</strong> El pentagrama muestra el ritmo, la tablatura la posición."],"sec4LegendTitle":"Así lo escribe Lauscher","sec4LegendText":"Desde la izquierda: <strong>negra</strong> con plica, dos <strong>corcheas</strong> con barra, <strong>blanca</strong> con círculo y plica, <strong>redonda</strong> con círculo y sin plica. No hay una regla fija; otros libros lo escriben de otra manera.","sec4ATitle":"Ritmo A","sec4AText":"Dos negras, dos corcheas, una negra.","sec4ABtn":"Escuchar el ritmo A","sec4BTitle":"Ritmo B","sec4BText":"Cuatro corcheas y luego una blanca.","sec4BBtn":"Escuchar el ritmo B","sec4Tip":"<strong>Consejo:</strong> Primero escucha, luego toca. Cuando tengas el sonido en el oído, la tablatura solo tiene que mostrarte dónde encontrarlo.","sec4Article":"Artículo: ¿Es correcta esta tablatura? →","sec5Tag":"5. Signos de ejecución","sec5Chip":"Impresos y en internet","sec5Title":"Cómo se toca una nota","sec5Lead":"Los signos junto a los números indican la técnica. En la imagen ves el signo impreso y, junto al nombre, cómo se escribe en las tablaturas de internet.","sec5Hammer":"Pulsa solo la primera nota. Para la segunda, golpea la cuerda con un dedo de la mano del mástil.","sec5Pull":"Pulsa solo la primera nota. Luego retira el dedo y suena la nota más grave.","sec5Slide":"El dedo se desliza por la cuerda hasta el número siguiente, hacia arriba o hacia abajo.","sec5Bend":"Empuja la cuerda hacia un lado hasta que la nota suba. ½ significa: un semitono más arriba.","sec5Vibrato":"El dedo que pisa mueve ligeramente la cuerda y la nota ondula.","sec5Palm":"El canto de la mano descansa suavemente sobre las cuerdas, junto al puente. Suena corto y apagado.","sec5MuteName":"Nota apagada","sec5Mute":"La mano del mástil solo roza la cuerda. Se oye un clic, sin nota clara.","sec5Note":"Las tablaturas de internet no son uniformes. A menudo hay una leyenda al principio o al final.","sec6Tag":"6. Afinación y cejilla","sec6Chip":"Suele estar al principio","sec6Title":"Primero afinar, luego tocar","sec6Lead":"Si no se indica nada, vale la <strong>afinación estándar</strong>, de grave a agudo: E A D G {h} e. Otra afinación o una cejilla suele indicarse al principio de la tablatura.","sec6FigTitle":"Drop D","sec6FigText":"La cuerda E grave se afina un tono más abajo, en D (Re). Así tocas acordes potentes en las tres cuerdas graves con un solo dedo.","sec6Points":["<strong>Con cejilla,</strong> los números se cuentan desde ella: 0 es la cuerda que empieza en la cejilla, 2 es el segundo traste después de la cejilla.","Con la cejilla en el traste 2, todo suena dos semitonos más agudo. Los números no cambian."],"sec7Tag":"7. Bajo y otros instrumentos","sec7Chip":"Líneas = cuerdas","sec7Title":"Cuatro cuerdas, cuatro líneas","sec7Lead":"Hay tablaturas para muchos instrumentos de cuerda pulsada, casi siempre con una línea por cuerda. En el <strong>bajo</strong> son cuatro: arriba la cuerda G aguda, abajo la cuerda E grave.","sec7FigTitle":"Línea de bajo en Do mayor","sec7FigText":"En el móvil, las notas graves se oyen mejor con auriculares.","sec7Btn":"Escuchar la línea de bajo","sec7Points":["<strong>Ukelele:</strong> también cuatro líneas, desde abajo G C E A. Lo habitual es un G agudo; entonces la línea de abajo no es la cuerda más grave.","<strong>Una octava más grave:</strong> La guitarra y el bajo suenan una octava más grave de lo que se escriben sus notas. En la tablatura no importa, porque muestra la posición."],"linkTitle":"Tablaturas para guitarra y bajo","linkText":"Además de las notas está la tablatura: las líneas son las cuerdas y los números, los trastes.","linkBtn":"Saber: tablatura →"};
const SOLFEGE_STEPS_ES = [{"syllable":"Do","degree":"1.er grado (tónica)","semitones":0,"resolvePath":[0],"resolveDesc":"Ya en reposo en casa, sobre la tónica (repetir Do confirma la estabilidad)","color":"sage","character":"Inquebrantable, apacible, llegada a casa","desc":"Cada uno de los demás grados obtiene su tensión únicamente de su relación con Do. Cuando una melodía se posa en Do, tu oído por fin respira."},{"syllable":"Re","degree":"2.º grado (supertónica)","semitones":2,"resolvePath":[2,0],"resolveDesc":"Se resuelve hacia abajo, sobre la tónica: Re → Do","color":"peach","character":"Flotante, curioso, en movimiento","desc":"Re se acomoda entre Do y Mi. Terminar una frase en Re suena abierto e interrogativo: tiende de forma natural hacia Do."},{"syllable":"Mi","degree":"3.er grado (tercera mayor)","semitones":4,"resolvePath":[4,2,0],"resolveDesc":"Baja tranquilamente por la escala: Mi → Re → Do","color":"sage","character":"Cálido, luminoso, tranquilizador, estable","desc":"Mi define el carácter mayor de la tonalidad. Para volver a casa, se desliza apaciblemente por Re hasta la tónica Do."},{"syllable":"Fa","degree":"4.º grado (subdominante)","semitones":5,"resolvePath":[5,4,2,0],"resolveDesc":"Se resuelve hacia abajo, sobre la tónica: Fa → Mi → Re → Do","color":"peach","character":"Grave, apoyado, atraído hacia abajo","desc":"¡Fa está a un solo semitono por encima de Mi! Ese paso estrecho crea una fuerte gravedad descendente: Fa cae primero en Mi y luego baja por Re hasta Do."},{"syllable":"Sol","degree":"5.º grado (dominante)","semitones":7,"resolvePath":[7,9,11,12],"resolveDesc":"Sube hacia la tónica superior: Sol → La → Ti → Do","color":"sage","character":"Radiante, abierto, sólido, segundo pilar","desc":"A partir de Sol, la mitad superior de la octava se lanza hacia el Do agudo (Sol → La → Ti → Do)."},{"syllable":"La","degree":"6.º grado (relativo menor)","semitones":9,"resolvePath":[9,11,12],"resolveDesc":"Sube hacia la tónica superior: La → Ti → Do","color":"lilac","character":"Lírico, tierno, ligeramente agridulce","desc":"La es también la fundamental de la escala relativa menor. En la escucha tonal mayor, La pasa por la sensible Ti para llegar al Do agudo."},{"syllable":"Ti","degree":"7.º grado (nota sensible)","semitones":11,"resolvePath":[11,12],"resolveDesc":"Resolución magnética directa de la sensible: Ti → Do","color":"peach","character":"Magnético, urgente, tenso hacia arriba","desc":"Ti se inclina a un minúsculo semitono por debajo del Do agudo. ¡Ninguna otra nota de la escala reclama su resolución con tanto ardor como Ti → Do!"}];
const SOLFEGE_STEPS_MINOR_ES = [{"syllable":"Do","degree":"1.er grado (Tónica)","semitones":0,"resolvePath":[0],"resolveDesc":"Ya descansa en la tónica menor (Do se repite para confirmar la estabilidad)","color":"sage","character":"Hogar serio, punto de reposo oscuro","desc":"También en menor, Do sigue siendo la tónica a la que todo vuelve. El acorde menor Do – Me – Sol tiñe este hogar de un color más oscuro y serio que en mayor."},{"syllable":"Re","degree":"2.º grado (Supertónica)","semitones":2,"resolvePath":[2,0],"resolveDesc":"Resuelve hacia abajo a la tónica: Re → Do","color":"peach","character":"Inquieto, buscando, como un suspiro","desc":"Re está un tono por encima de Do. Como justo encima viene el Me más grave, en menor Re suena más estrecho e inquieto – vuelve a caer en Do."},{"syllable":"Me","degree":"3.er grado ♭ (tercera menor)","semitones":3,"resolvePath":[3,2,0],"resolveDesc":"Baja por la escala: Me → Re → Do","color":"lilac","character":"Melancólico, cálido y oscuro, reflexivo","desc":"Me es la tercera menor que hace menor la tonalidad – justo un semitono por debajo del Mi de mayor. Esta sola nota tiñe todo el sonido de tristeza o reflexión."},{"syllable":"Fa","degree":"4.º grado (Subdominante)","semitones":5,"resolvePath":[5,3,2,0],"resolveDesc":"Resuelve hacia abajo a la tónica: Fa → Me → Re → Do","color":"peach","character":"Pesado, lastimero, con tirón hacia abajo","desc":"En menor, Fa está un tono por encima de Me. Sostiene la subdominante menor (iv) y baja por Me y Re de vuelta a Do."},{"syllable":"Sol","degree":"5.º grado (Dominante)","semitones":7,"resolvePath":[7,8,10,12],"resolveDesc":"Sube hacia la tónica superior: Sol → Le → Te → Do","color":"sage","character":"Estable, abierto, segundo ancla","desc":"La quinta es igual en mayor y en menor. Desde Sol, la línea sube por la mitad superior de la escala menor hasta el Do agudo."},{"syllable":"Le","degree":"6.º grado ♭ (sexta menor)","semitones":8,"resolvePath":[8,10,12],"resolveDesc":"Sube hacia la tónica superior: Le → Te → Do","color":"lilac","character":"Anhelante, doloroso, dramático","desc":"Le está solo un semitono por encima de Sol, por eso tira con fuerza hacia abajo (Le → Sol) – típico de las melodías menores lastimeras. Aquí oyes el camino hacia arriba por Te hasta el Do agudo."},{"syllable":"Te","degree":"7.º grado ♭ (séptima menor)","semitones":10,"resolvePath":[10,12],"resolveDesc":"Resuelve hacia arriba a la tónica superior: Te → Do","color":"peach","character":"Suave, modal, sin presión de sensible","desc":"Te está un tono por debajo del Do agudo y empuja mucho menos que Ti en mayor. Para un final fuerte, la menor armónica lo eleva de nuevo a Ti – lo oyes en el acorde mayor V de la cadencia."}];
const KNOWLEDGE_ARTICLES_ES = [{"id":"art-why-ear-training","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 8.5a6 6 0 1 1 11.4 2.5c-.6 1.3-1.4 1.9-1.9 3.1-.4 1-.5 2.4-1.7 3.2A2.5 2.5 0 0 1 10 15\"/><path d=\"M10.5 8.5a2.2 2.2 0 0 1 4 1.2c0 .9-.6 1.4-1 2.2\"/><path d=\"M19.5 6.5a8 8 0 0 1 0 7\"/></svg>","badgeClass":"badge-sage","title":"¿Por qué educar el oído?","subtitle":"Lo que desbloquea un oído entrenado, a quién le sirve y cómo empezar","tag":"Bases & motivación","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">¿Por qué trabajar el oído?</span>
        <h2>El puente entre tu imaginación y tu instrumento</h2>
        <p class="article-lead">
          Seguro que te ha pasado: oyes una melodía pegadiza en la cabeza o escuchas una canción favorita, pero ante tu instrumento vas a tientas buscando las notas correctas. La <strong>formación auditiva</strong> une esos dos mundos para que motivos, tensiones armónicas y groove se vuelvan claros al instante al escucharlos.
        </p>

        <h3>¿Qué habilidades concretas te aporta?</h3>
        <ul class="article-steps-list">
          <li><strong>Sacar melodías y canciones más rápido:</strong> En lugar de buscar cada nota al azar, reconoces enseguida los saltos (<em>«¡Es una quinta justa ascendente!»</em>) y las progresiones conocidas (<em>«¡Es un I–V–vi–IV!»</em>).</li>
          <li><strong>Tocar con más libertad, improvisar y componer:</strong> En cuanto sientes el efecto de una subdominante, una sensible o una síncopa, tocar en grupo, componer y arreglar en el DAW fluye solo.</li>
          <li><strong>Mejor afinación y empaste en conjunto:</strong> Notas antes si tu voz o tu cuerda está afinada, cómo se funden dos timbres y dónde está el «pocket» del grupo.</li>
          <li><strong>Oír por dentro partituras y progresiones:</strong> Una progresión de acordes deja de ser tinta sobre papel: la oyes antes incluso de poner los dedos.</li>
        </ul>

        <h3>¿A quién le sirve este entrenamiento?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Principiantes &amp; curiosos (desde 8 años)</h5>
            <p>No hace falta solfeo académico ni largos estudios. Aprende escuchando con curiosidad y comparando directamente, desarrollando una verdadera intuición musical desde el primer día.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Instrumentistas &amp; cantantes</h5>
            <p>Ideal para ganar autonomía sin partitura en la guitarra, el piano o los vientos, y para afinar tu escucha armónica en el coro o en el grupo.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Compositores, beatmakers &amp; productores</h5>
            <p>Acelera tu trabajo en el estudio para localizar bucles de acordes, líneas de bajo, grooves de batería y equilibrios de frecuencias en la mezcla.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Músicos avanzados &amp; exámenes</h5>
            <p>Progresa hasta las sustituciones tritonales, los 15 intervalos cromáticos, los compases asimétricos, la ecualización quirúrgica y las modulaciones en solfeo.</p>
          </div>
        </div>

        <h3>El gran mito: ¿hace falta «oído absoluto»?</h3>
        <p>
          <strong>¡Para nada!</strong> El oído absoluto (nombrar una nota aislada sin ninguna referencia) es raro y apenas imprescindible en el día a día. Casi toda la música viva se basa en el <strong>oído relativo (funcional)</strong>: la manera en que alturas y acordes dialogan <em>unos con otros</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Prueba inmediata: tu oído ya percibe el contexto</h4>
          <p>Tanto en Do mayor como en Fa mayor, en cuanto se establece una tonalidad, sientes de forma natural la llamada de la dominante (<strong>V</strong>) y el alivio de volver a la tónica (<strong>I</strong>):</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Escuchar la cadencia perfecta (I – IV – V7 – I)</button>
        </div>

        <h3>Progresar con regularidad (la rutina de 10 minutos)</h3>
        <ul class="article-steps-list">
          <li><strong>Breve y frecuente siempre gana:</strong> De 5 a 10 minutos atentos cuatro veces por semana valen mucho más que un maratón de dos horas el domingo.</li>
          <li><strong>Implica a tu cuerpo:</strong> Tararea suavemente la nota objetivo, marca el pulso con el pie y compara <strong>Tu elección</strong> con <strong>Buscado</strong> tras un error.</li>
          <li><strong>Curiosidad antes que presión:</strong> Cada error enseña tanto como un acierto: justamente la comparación lado a lado es la que esculpe el oído.</li>
        </ul>
      </div>
    `},{"id":"art-talking-about-music","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z\"/><path d=\"M9.5 10v3\"/><path d=\"M12.5 8.5v6\"/><path d=\"M15.5 10.5v2\"/></svg>","badgeClass":"badge-peach","title":"¿Cómo hablar de música?","subtitle":"Compartir emociones, imágenes e impresiones con sencillez, sin jerga teórica","tag":"Escucha & diálogo","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Percepción &amp; expresión</span>
        <h2>Hablar de música sin notas, sin acordes y sin jerga</h2>
        <p class="article-lead">
          Una pieza te emociona, te pone en alerta o dibuja todo un paisaje interior, pero en cuanto te preguntan <em>«Bueno, ¿y qué te parece?»</em>, solo sale un vago <em>«No está mal»</em> o <em>«No es lo mío»</em>. ¿Por qué cuesta tanto poner palabras a la escucha, y cómo lograrlo con naturalidad?
        </p>

        <p>
          Mucha gente se contiene por miedo a que le falte vocabulario técnico o solfeo. Sin embargo, ya sea entre amigos, en clase o en el ensayo, una buena conversación casi nunca necesita el <strong>porqué</strong> técnico. Lo que cuenta es el <strong>qué</strong>: ¿qué llega a tus oídos? ¿Qué se mueve dentro de ti? ¿Cómo evoluciona el sonido del principio al final?
        </p>

        <div class="k-song-ref">
          <strong>Bueno saberlo:</strong> Incluso grandes directores de orquesta, compositores de cine, técnicos de sonido y directores de coro usan a diario <em>imágenes sensoriales</em>. Decir <em>«El comienzo parece una niebla espesa y, de repente, en el medio se abre una ventana»</em> comunica a menudo mucho más que unos términos técnicos secos.
        </div>

        <h3>1. El clic de oro: pasar del juicio a la percepción</h3>
        <p>
          Veredictos secos como <em>«aburrido»</em>, <em>«raro»</em> o <em>«genial»</em> cortan la conversación porque no explican nada de lo que has percibido. Compartir una <strong>percepción</strong>, en cambio, abre la charla con 3 referencias sencillas:
        </p>
        <ul class="article-steps-list">
          <li><strong>¿Dónde, en la pieza?</strong> Sitúa el momento: <em>«Justo al principio»</em>, <em>«Cuando sube en el medio»</em>, <em>«Justo antes del final»</em> o <em>«En ese corte repentino.»</em></li>
          <li><strong>¿Qué siento ahí?</strong> Habla desde tu vivencia: <em>«Para mí es…»</em>, <em>«Tengo la impresión de que…»</em>, <em>«Ahí siento como una llamada…»</em></li>
          <li><strong>¿Qué imagen cotidiana encaja?</strong> Toma prestadas palabras del espacio, la luz, el tacto o el movimiento: <em>«apretado»</em>, <em>«cálido»</em>, <em>«atropellado»</em>, <em>«como soltar por fin el aire.»</em></li>
        </ul>

        <h3>2. Seis dimensiones cotidianas para describir la escucha</h3>
        <p>
          No hace falta un diccionario erudito: casi todo lo que se siente al escuchar cabe en estos seis campos sensoriales que todo el mundo entiende:
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>A. Clima &amp; matices emocionales</h5>
            <p>Ve un paso más allá de «alegre / triste»: ¿es <em>sosegado, nostálgico, orgulloso, juguetón, agitado, frágil, solemne, irónico, enraizado</em> o <em>agridulce</em>? Los contrastes funcionan de maravilla: <em>«Luminoso por fuera, pero cansado por dentro.»</em></p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>B. Espacio, cercanía &amp; densidad</h5>
            <p>¿El momento parece estrecho o amplio? Oposiciones útiles: <em>apretado, pesado, cargado, denso</em> frente a <em>amplio, aéreo, transparente, despejado</em>, o también <em>susurrado muy cerca del oído</em> frente a <em>lejano, resonando en una inmensa catedral</em>.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>C. Color, temperatura &amp; textura</h5>
            <p>Imagina tocar o ver el sonido: ¿es <em>cálido, dorado, aterciopelado, mate, terroso, ahumado, suave</em>, o <em>fresco, cristalino, plateado, deslumbrante, cortante, granuloso, quebradizo, metálico</em>? Piensa también en el peso: <em>pesado como una piedra</em> frente a <em>ligero como una pluma</em>.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>D. Movimiento, impulso &amp; apoyo</h5>
            <p>Observa cómo reacciona tu cuerpo: <em>impulsado, saltarín, arrastrado, vacilante, mecido, circular, sin aliento, asentado</em>. Pregúntate: <em>¿Empuja hacia delante, mece con suavidad o congela el tiempo?</em></p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>E. Curva, tensión &amp; respiración</h5>
            <p>La música cuenta una microhistoria: <em>toma de impulso, espera, punto de inflexión, liberación repentina, repliegue, eco que se apaga, pregunta que queda en el aire, vuelta a la calma</em>. Decir <em>«Aquí contengo la respiración»</em> lo entiende todo el mundo.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>F. Juego entre las voces</h5>
            <p>Aunque no nombres los instrumentos, describe sus papeles: <em>«Una voz se adelanta para hablar mientras el resto teje una alfombra suave»</em>, <em>«como una pelota que se lanzan»</em>, <em>«un bloque compacto»</em> o <em>«cada uno habla por su lado.»</em></p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Prueba sonora: escucha contrastes sin teoría</h4>
          <p>Olvida la teoría diez segundos y anota qué <strong>sensación concreta</strong> surge en cada pareja:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-dense">▶ Apretado &amp; compacto</button>
            <button class="btn-tool" data-play-custom="talk-open">▶ Amplio &amp; aéreo</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-warm">▶ Cálido &amp; aterciopelado</button>
            <button class="btn-tool" data-play-custom="talk-sharp">▶ Claro &amp; cortante</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-drive">▶ Que empuja hacia delante</button>
            <button class="btn-tool" data-play-custom="talk-float">▶ Flotante &amp; suspendido</button>
          </div>
        </div>

        <h3>3. Lo que facilita el diálogo y lo que lo bloquea</h3>
        <p>
          Algunos hábitos cortan sin querer el diálogo musical o crean malentendidos, sobre todo entre oyentes con referencias distintas.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Bloqueante &amp; vago</h5>
            <p><strong>Etiquetas vacías:</strong> «Bien / malo / de baja calidad / profesional / antimusical.» Son sentencias que obligan al otro a adivinar lo que de verdad has oído.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Claro &amp; abierto</h5>
            <p><strong>Describir la evolución:</strong> «El comienzo suave me atrapó enseguida, pero en el medio sentí que se apresuraba un poco y se volvía agresivo para mis oídos.»</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Falsos amigos técnicos</h5>
            <p>Soltar palabras como «desafinado», «atonal», «satura» o «demasiada dinámica» cuando se quiere decir «roza mucho» o «le falta suavidad»: los profesionales dan a esas palabras un sentido estricto.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Imágenes cotidianas sinceras</h5>
            <p>Hazlo sencillo: «No tengo la palabra técnica, pero en este punto tengo la impresión de que dos bordes rozan antes de suavizarse.»</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Juicios sobre personas o estilos</h5>
            <p>«Cero emoción» o «pura música de ascensor / comercial». Etiquetar a personas o a un género apaga la curiosidad al instante.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Nombrar textura &amp; contraste</h5>
            <p>«Para mí, el pasaje fluye de forma tan lisa y uniforme que acabo deseando una pequeña sorpresa o un relieve que enganche.»</p>
          </div>
        </div>

        <h3>4. Traductor de ideas: de lo difuso a la claridad viva</h3>
        <p>
          A menudo basta una sola imagen concreta para transformar una sensación difusa en algo clarísimo para todos:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>En lugar de: «Suena un poco raro.»</strong>
              <span>Di: «Aquí algo roza de forma inestable para mí, casi como una pérdida de equilibrio pasajera.»</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>En lugar de: «Es superaburrido.»</strong>
              <span>Di: «Se queda mucho tiempo exactamente en la misma habitación emocional; espero una chispa o un giro.»</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>En lugar de: «¡Genial!»</strong>
              <span>Di: «Esta transición se abre tan de golpe que parece que por fin sales al aire libre.»</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>En lugar de: «Es demasiado rápido.»</strong>
              <span>Di: «Para mí, aquí los elementos se amontonan unos sobre otros: parece apresurado aunque el tempo no cambie.»</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>En lugar de: «¡Demasiado fuerte / molesto!»</strong>
              <span>Di: «En el pasaje potente todo se atropella y se vuelve muy penetrante para mis oídos.»</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>En lugar de: «Simplemente triste.»</strong>
              <span>Di: «No es trágico: más bien tranquilo, recogido y suavemente consolador, como el atardecer.»</span>
            </div>
          </div>
        </div>

        <h3>5. Consejos prácticos según la situación</h3>
        <ul class="article-steps-list">
          <li><strong>Después de un concierto o escuchando entre amigos:</strong> Cambia <em>«¿Te ha gustado?»</em> por preguntas cálidas: <em>«¿Qué momento se te ha quedado?»</em>, <em>«¿Qué tiempo atmosférico o escena de película iría con esta pieza?»</em> o <em>«¿Adónde te ha llevado, y dónde te has desconectado?»</em></li>
          <li><strong>En el coro, en el grupo o en clase:</strong> Destaca primero lo que ya funciona (<em>«El comienzo tiene una intimidad preciosa; en la repetición me gustaría aún más impulso luminoso»</em>). Y como alumno, atrévete a decir <em>«Aquí me parece pesado / tenso / precipitado»</em>: un buen profesor traducirá enseguida esa pista sensorial en una herramienta concreta.</li>
          <li><strong>Cuando dos personas oyen justo lo contrario:</strong> Donde tú sientes <em>paz</em>, otra persona quizá oiga <em>soledad</em>. Nuestros recuerdos y nuestro ánimo siempre escuchan con nosotros: contrastar esas sensaciones sinceras es lo que hace apasionantes las conversaciones musicales.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Chuleta de bolsillo (4 preguntas sencillas para cualquier lugar)</h4>
          <p>Cuando falten las palabras, elige simplemente <strong>una</strong> de estas cuatro pistas:</p>
          <ul class="article-steps-list">
            <li><strong>Color &amp; clima:</strong> ¿Cálido, suave y oscuro, o claro, fresco y cortante?</li>
            <li><strong>Espacio:</strong> ¿Estrecho y muy cerca, o amplio, abierto y aéreo?</li>
            <li><strong>Movimiento:</strong> ¿Avanza, se balancea, tropieza, o flota inmóvil?</li>
            <li><strong>Momento clave:</strong> ¿Qué instante preciso hace cambiar la atmósfera?</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-musical-form","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-melody",{size:24}):"","badgeClass":"badge-sage","title":"La forma musical","subtitle":"Reconoce las formas binaria y ternaria, el rondó y las variaciones","tag":"Escucha y análisis","extraCopy":{"sentence":["La sentencia toma impulso","Las mismas tres notas también pueden abrir una sentencia. En música, es una manera de construir una melodía. La idea se repite enseguida, a menudo a otra altura. Después los elementos se acortan y empujan hacia la cadencia. El período pregunta y responde, la sentencia avanza hacia una meta.","▶ Escuchar la sentencia"],"strophic":["Canción estrófica","Cada estrofa trae una letra nueva, pero la música es la misma. Después de la primera ya puedes cantar tú también. Muchas canciones populares funcionan así, y también «Heidenröslein» de Schubert."],"through":["Composición continua","Aquí cada sección recibe su propia música. Así la canción puede seguir su historia paso a paso, como en «Erlkönig» de Schubert. Allí el piano, con sus notas repetidas, lo mantiene todo unido. Fíjate en cada cambio de sección: ¿vuelve algo conocido?"],"bar":["Forma bar AAB","Dos secciones iguales, los «Stollen», conducen a una tercera nueva, el «Abgesang». Los Minnesänger alemanes ya construían así sus estrofas, y más tarde también muchos corales, por ejemplo «Wachet auf, ruft uns die Stimme». A diferencia de AABA, aquí la música termina en B."],"blues":["Blues de doce compases","Muchas estrofas de blues también siguen el plan AAB, aquí con tres frases de cuatro compases. La primera se repite, la tercera responde. Debajo, los acordes se mueven entre los grados primero, cuarto y quinto: I, IV y V. Escucha el comienzo de cada frase. La segunda empieza en IV, la tercera en V."],"aaba":["Forma de canción AABA","Muchos estándares de jazz siguen este plan, y también «Yesterday» de los Beatles. El tema A suena dos veces, hasta que se te queda en el oído. Después B, el puente, trae algo nuevo y deja el final abierto. Tararea cómo seguiría antes de que vuelva A. Cada sección suele durar ocho compases. Aquí son solo dos."],"verseChorus":"Las canciones de pop y rock suelen alternar estrofa y estribillo. Cada estrofa trae una letra nueva, mientras que el estribillo vuelve con las mismas palabras. Aquí puedes leer cómo se suman la intro, el pre-estribillo y el puente:","sonataKey":"Aquí tienes un movimiento entero en miniatura. 1 es el tema principal, 2 el segundo tema y la flecha, la transición. 1′ es el tema principal transformado.","sonataCompare":"La nota larga del tema principal es do, la tónica. Escucha la exposición y la reexposición seguidas y tararea esa nota al final de cada una. En la exposición, el segundo tema termina en otra nota, sol. En la reexposición vuelves a encontrar tu do una octava más abajo."},"render":() => renderMusicalFormArticle({
      heading: "¿Cuándo vuelve el comienzo?",
      lead: "La forma de una pieza es la manera en que se organizan sus partes. Tararea el comienzo y escucha las repeticiones, las variaciones y los contrastes. ¿Qué vuelve sin cambios? ¿Qué se transforma? ¿Qué suena nuevo?",
      periodTitle: "Del motivo al período",
      period: "Un motivo es una idea breve y fácil de reconocer. Varios motivos pueden formar una frase que se canta de un solo aliento. Escucha las tres notas que abren las dos mitades de este período. El antecedente deja una pregunta en el aire. El consecuente responde con una cadencia más conclusiva.",
      periodPlay: "▶ Escuchar la pregunta y la respuesta",
      letters: "Usamos letras para las secciones grandes. La primera es A. Si vuelve sin cambios, escribimos otra vez A. Una variante se llama A′ y una sección nueva, B. En estas miniaturas cada sección dura dos compases.",
      binary: ["Forma binaria", "A sube con dos saltos y vuelve a la nota inicial. B empieza en el registro agudo y desciende en tres notas más largas. Aquí la pieza termina en B."],
      ternary: ["Forma ternaria", "El comienzo es el mismo. Al final de B, tararea las primeras notas de A. Esta vez vuelve la primera sección completa y enmarca la parte central."],
      rondo: ["Rondó", "A vuelve una y otra vez como estribillo. Entre sus apariciones se intercalan episodios distintos. ¿Reconoces C por las tres repeticiones rápidas de una nota grave?"],
      variations: ["Tema y variaciones", "El tema A se reconoce en cada variación. En A′ solo cambia el ritmo. En A″ aparecen notas de paso que rellenan los saltos de la melodía. Fíjate en la primera y la última nota."],
      sonataTitle: "Forma sonata",
      sonata: "Una sonata puede tener varios movimientos. La forma sonata describe la estructura de un movimiento. Escucha en qué tonalidad reaparece un tema conocido.",
      stages: [
        ["Exposición", "El tema principal empieza, por ejemplo, en do mayor. Una transición conduce al segundo tema, aquí en sol mayor."],
        ["Desarrollo", "Un motivo breve pasa por varias tonalidades. Quizá solo lo reconozcas por el ritmo."],
        ["Reexposición", "Vuelve el tema principal. Ahora el segundo tema también suena en la tonalidad principal de do mayor. Una coda puede cerrar el movimiento."]
      ],
      tipTitle: "Traza un mapa de lo que oyes",
      tip: "Elige una canción que te guste. En la primera escucha, marca las pausas y las cadencias claras. En la segunda, comprueba si tras cada marca empieza algo nuevo y anota las letras en orden. Si en la siguiente estrofa solo cambia la letra de la canción, conserva el símbolo de la sección.",
      more: "Melodía y forma de la canción"
    })},{"id":"art-music-history","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("nav-knowledge",{size:24}):"","badgeClass":"badge-lilac","title":"Historia de la música y sus épocas","subtitle":"Siete etapas desde la Edad Media hasta hoy, con ejemplos y obras para escuchar","tag":"Escucha y aprendizaje","render":() => renderMusicHistoryArticle({
      heading: "¿Cuántas voces oyes?",
      lead: "Escucha los dos primeros ejemplos seguidos. La melodía es la misma. ¿Qué cambia cuando entra una segunda voz?",
      examples: "Las fechas sirven de orientación para la música académica occidental. Los estilos se solapan. Los botones reproducen ejemplos breves compuestos para este artículo. Las obras que aparecen debajo son sugerencias para seguir escuchando.",
      since: "Desde 1945",
      listen: "Para escuchar",
      medieval: ["Edad Media", "Hildegarda de Bingen componía cantos para los oficios de su monasterio. Aunque muchas personas canten juntas la misma melodía, oyes una sola línea. Es la monodia. En la Edad Media también se desarrolló la polifonía.", "Una melodía"],
      renaissance: ["Renacimiento", "La imprenta musical facilitó la difusión de las obras. En los motetes de Josquin des Prez, unas voces retoman las ideas de otras. Fíjate en cómo la voz grave recoge el comienzo de la aguda. Es la imitación.", "Dos voces"],
      baroque: ["Barroco", "En Venecia abrieron los primeros teatros públicos de ópera. De Vivaldi a Bach, el bajo continuo sostenía muchas obras. El clave o el laúd tocaba acordes sobre una línea de bajo. Aquí una figura desciende por grados sobre el bajo. Es una secuencia.", "Secuencia"],
      classical: ["Clasicismo vienés", "Haydn, Mozart y Beethoven marcaron la vida musical de Viena. Escucha los acordes quebrados del acompañamiento. Encima, la melodía empieza dos veces igual. ¿Qué final suena a pregunta y cuál a respuesta?", "Pregunta y respuesta"],
      romantic: ["Romanticismo", "En salones y salas de conciertos se hacía cantar al piano. Clara Schumann y Frédéric Chopin actuaban como pianistas. Sigue la voz superior. Desciende por semitonos y vuelve a subir al final.", "Línea cromática"],
      modern: ["Primer modernismo", "En París se experimentaba con el timbre y el ritmo. Los acentos del ballet La consagración de la primavera de Stravinski sorprenden al oyente. Cuenta aquí ocho pulsos regulares. Los acentos forman dos grupos de tres y uno de dos.", "Acentos 3 + 3 + 2"],
      contemporary: ["De la posguerra a hoy", "La música electrónica, el minimalismo y muchos otros estilos conviven. Steve Reich trabaja con patrones repetidos. En Partita for 8 Voices, Caroline Shaw mezcla canto, habla y susurros. Aquí el patrón gana una nota en cada repetición.", "Patrón creciente"],
      tipTitle: "Una pista rara vez basta",
      tip: "Compara los ejemplos barroco y minimalista. En ambos hay repetición. ¿La figura cambia de altura o se alarga? Describe lo que oyes antes de situar la música en una época.",
      world: "Sistemas musicales del mundo"
    })},{"id":"art-musical-genres","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-ensembles",{size:24}):"","badgeClass":"badge-peach","title":"Géneros musicales","subtitle":"De la sonata al réquiem. ¿Quién toca y para qué ocasión?","tag":"Escucha y aprendizaje","render":() => renderMusicalGenresArticle({
      heading: "¿Qué revelan los instrumentos?",
      lead: "Un violín y un piano tocan juntos. ¿Es una sonata? La plantilla da una primera pista. La ocasión, el texto y la estructura también ayudan a identificar el género de una obra.",
      exampleTitle: "Una obra, tres preguntas",
      example: "¿Qué es la Quinta de Beethoven? Una sinfonía, su género. ¿Cómo se organiza el primer movimiento? Sigue la forma sonata. ¿A qué época pertenece? Al clasicismo vienés.",
      demos: "Los botones reproducen ejemplos breves escritos para este artículo. Las obras indicadas son sugerencias para seguir escuchando.",
      listen: "Para escuchar",
      instruments: "¿Quién lleva la melodía?",
      sonata: ["Sonata", "Una sonata suele tener varios movimientos. Puede escribirse para un instrumento solo o para dos. Aquí el piano responde al violín. Los dos terminan juntos.", "Violín y piano"],
      quartet: ["Cuarteto de cuerda", "El nombre designa tanto al grupo como a la obra escrita para él. Dos violines, una viola y un violonchelo tocan una parte cada uno. Cuenta las entradas de grave a agudo.", "Cuatro entradas"],
      symphony: ["Sinfonía", "Una sinfonía es una obra para orquesta, normalmente en varios movimientos. Un instrumento puede destacar un momento. Escucha cómo los metales toman el relevo de las cuerdas.", "Orquesta"],
      concerto: ["Concierto para solista", "Un instrumento solista dialoga con la orquesta. El inicio es idéntico al de la sinfonía. Esta vez responde el piano con un pasaje rápido y luego vuelve toda la orquesta. Cuando tocan todos juntos se llama tutti.", "Solo y tutti"],
      movement: "¿Cómo se mueve la música?",
      march: ["Marcha", "La marcha tiene un paso regular, a menudo en 2/4 o 4/4. Cuenta uno, dos durante el ejemplo. La nota grave cae en el primer tiempo.", "Compás binario"],
      waltz: ["Vals", "El vals es una danza de tres tiempos. Aquí la melodía tiene las mismas notas que la marcha. ¿Cuántos acordes ligeros siguen ahora a cada nota del bajo?", "Compás ternario"],
      suite: ["Suite", "Una suite reúne varias piezas independientes. En la suite barroca suelen sucederse danzas como la allemande, la courante, la zarabanda y la giga. También se puede formar una suite con música de un ballet."],
      voices: "¿Qué cuenta la voz?",
      lied: ["Canción de concierto o lied", "Es frecuente poner música a un poema para voz y piano. El piano puede evocar la acción o comentar las palabras. Aquí retoma la melodía de la voz sin texto.", "Voz y piano"],
      opera: ["Ópera", "Los cantantes encarnan personajes en escena. El recitativo suele seguir el ritmo del habla. En un aria, un personaje puede detenerse a expresar una emoción."],
      oratorio: ["Oratorio", "Solistas, coro y orquesta suelen contar una historia bíblica, por lo general sin escenificación. También hay arias y recitativos. Un aria aislada rara vez permite distinguir una ópera de un oratorio."],
      texts: "¿Qué texto se pone en música?",
      cantata: ["Cantata", "Una cantata suele reunir varias secciones para voces e instrumentos. Puede ser sacra o profana. Bach escribió muchas cantatas religiosas para domingos y festividades concretos."],
      mass: ["Misa", "Una misa pone música a textos litúrgicos como el Kyrie, el Gloria, el Credo, el Sanctus y el Agnus Dei. Escucha cómo las cuatro voces del coro pasan de un acorde a otro con el mismo ritmo.", "Coro a cuatro voces"],
      requiem: ["Réquiem", "El réquiem era originalmente una misa de difuntos. Su nombre procede de las primeras palabras, «Requiem aeternam», descanso eterno. Más tarde también se escribieron obras con textos de libre elección en memoria de los fallecidos."],
      tipTitle: "Vuelve a escuchar",
      tip: "Compara la sinfonía con el concierto. ¿Quién responde al mismo comienzo? En una obra completa, fíjate en si ese instrumento vuelve a tomar el protagonismo. Un solo breve por sí mismo no basta para identificar un concierto.",
      more: "Orquestas y conjuntos"
    })},{"id":"art-4chords","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>","badgeClass":"badge-peach","title":"El fenómeno de los 4 acordes","subtitle":"Por qué cientos de éxitos mundiales se basan en la misma progresión","tag":"Cadencias & pop","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Armonía en el pop</span>
        <h2>¿Por qué 4 acordes sostienen 1000 éxitos mundiales?</h2>
        <p class="article-lead">
          De los Beatles (<em>Let It Be</em>) a Adele (<em>Someone Like You</em>), Green Day o Taylor Swift, una fórmula aparece por todas partes: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Escucha la fórmula ahora mismo (en Do mayor: Do – Sol – Lam – Fa):</h4>
          <p>Observa cómo cambia el color emocional de compás en compás:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Escuchar los 4 acordes del pop (I – V – vi – IV)</button>
        </div>

        <h3>La psicología escondida en estos cuatro compases</h3>
        <ul class="article-steps-list">
          <li>
            <strong>Compás 1 – Tónica (I):</strong> Todo empieza nítido, enraizado y evidente. Sabemos de inmediato dónde está el hogar.
          </li>
          <li>
            <strong>Compás 2 – Dominante (V):</strong> Abre el horizonte y lanza un bonito impulso hacia delante.
          </li>
          <li>
            <strong>Compás 3 – Relativo menor (vi):</strong> ¡Aquí está el giro emocional! En lugar de volver obedientemente a casa, la armonía se desvía con una <em>cadencia rota</em> e inyecta un toque agridulce en pleno estribillo.
          </li>
          <li>
            <strong>Compás 4 – Subdominante (IV):</strong> En lugar de cerrar la puerta, el compás 4 queda abierto como una gran inspiración, ¡listo para relanzar el compás 1 hasta el infinito!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>Desplazar el punto de partida</h4>
          <p>
            Muchos productores mantienen exactamente estos cuatro acordes pero empiezan el bucle en el 3.er acorde (el relativo menor: <strong>vi – IV – I – V</strong>), como Toto en el estribillo de <em>Africa</em>. Al instante el bucle se vuelve más oscuro, melancólico e intenso (como <em>Numb</em> de Linkin Park o <em>Save Tonight</em>):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Comparar el comienzo en menor (vi – IV – I – V)</button>
        </div>
      </div>
    `},{"id":"art-gravity","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 4v7a6 6 0 0 0 12 0V4\"/><line x1=\"4\" y1=\"4\" x2=\"8\" y2=\"4\"/><line x1=\"16\" y1=\"4\" x2=\"20\" y2=\"4\"/><line x1=\"6\" y1=\"8\" x2=\"8\" y2=\"8\"/><line x1=\"16\" y1=\"8\" x2=\"18\" y2=\"8\"/></svg>","badgeClass":"badge-sage","title":"Magnetismo musical: nota sensible y tritono","subtitle":"Cómo dos semitonos hacen que tu cerebro quiera resolver","tag":"Tensión & distensión","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Gravedad armónica</span>
        <h2>¿Por qué la música nos atrae hacia la tónica como un imán?</h2>
        <p class="article-lead">
          Al escuchar música tonal no oímos puntos aislados: sentimos auténticas fuerzas de atracción. Dos minúsculos mecanismos de un semitono lo explican casi todo.
        </p>

        <h3>1. La nota sensible (7 → 1)</h3>
        <p>
          En una escala mayor, un solo semitono separa el 7.º grado (<strong>Si</strong> en Do mayor) de la tónica aguda (<strong>Do</strong>). Toca la escala de Do hasta el Si y detente ahí: tu oído reclama literalmente la nota final:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Escala detenida en Si (¡sin resolver!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Escuchar la resolución Si → Do</button>
        </div>

        <h3>2. El pellizco del tritono (V7 → I)</h3>
        <p>
          Añade la séptima menor (<strong>Fa</strong>) al acorde de dominante (Sol mayor) para obtener <strong>Sol7</strong>: de repente dos notas se enfrentan a distancia de <strong>tritono</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>Si</strong> (7.º grado) quiere subir un semitono hacia <strong>Do</strong>.</li>
          <li><strong>Fa</strong> (4.º grado) quiere bajar un semitono hacia <strong>Mi</strong>.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Escuchar cómo las dos notas guía convergen hacia dentro:</h4>
          <p>Primero Fa y Si vibran juntas en una tensión viva, y luego se cierran sobre Mi y Do (relajación pura):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Resolución del tritono (Fa+Si → Mi+Do)</button>
        </div>
      </div>
    `},{"id":"art-minor-plagal","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z\"/></svg>","badgeClass":"badge-lilac","title":"El efecto escalofrío: subdominante menor iv → I","subtitle":"De los Beatles a Radiohead y Disney: cuando el mayor se vuelve agridulce","tag":"Secreto de composición","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Color armónico</span>
        <h2>¿El cambio de acorde más conmovedor del pop?</h2>
        <p class="article-lead">
          Imagina una tarde soleada de verano (tónica mayor <strong>I</strong>), una nube clara que pasa (subdominante <strong>IV</strong>) y, un instante después, una luz dorada y nostálgica justo antes de que vuelva el sol.
        </p>

        <h3>¿Qué ocurre en IV → iv → I?</h3>
        <p>
          En Do mayor, la subdominante es un <strong>Fa mayor (Fa – La – Do)</strong>. Baja su tercera <strong>La</strong> un semitono hasta <strong>Lab</strong> y el acorde se convierte en <strong>Fa menor (iv)</strong>. Ese <strong>Lab</strong>, tomado del modo de Do menor, se desliza luego con toda naturalidad hacia <strong>Sol</strong> sobre la tónica (dibujando una sedosa línea cromática: <strong>La → Lab → Sol</strong>).
        </p>

        <div class="article-highlight-box">
          <h4>Escucha la comparación directa:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Clásico: Do – Fa – Do</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ Toque menor: Do – Fa – Fam – Do</button>
          </div>
        </div>

        <h3>Canciones de culto construidas sobre este giro armónico</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles – «In My Life»</strong></li>
          <li><strong>Radiohead – «Creep»</strong> (todo el bucle de la canción: Sol – Si – Do – Dom)</li>
          <li><strong>Oasis – «Don’t Look Back in Anger»</strong> (en el preestribillo)</li>
          <li><strong>Green Day – «Wake Me Up When September Ends»</strong></li>
          <li>Innumerables finales de la edad de oro de <strong>Disney &amp; Pixar</strong></li>
        </ul>
      </div>
    `},{"id":"art-physics-waves","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 12c2.5-6 5.5-6 8 0s5.5 6 8 0 3.5-3 4-2\"/></svg>","badgeClass":"badge-sage","title":"Consonancia y disonancia: la danza de las ondas","subtitle":"De las proporciones numéricas sencillas a las bandas críticas del oído interno","tag":"Física & acústica","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Física &amp; psicoacústica</span>
        <h2>La disonancia no es «incorrecta»: ¡es el movimiento hacia delante!</h2>
        <p class="article-lead">
          Muchos principiantes creen que <strong>consonancia</strong> significa «bonito» y <strong>disonancia</strong>, «roto». En realidad son el yin y el yang del relato musical: la consonancia encarna el <em>reposo y la llegada</em>; la disonancia es <em>el impulso, la especia y el deseo</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Prueba exprés: la tensión necesita una resolución</h4>
          <p>Escucha primero una consonancia estática y luego una fricción suspendida que se libera hacia el hogar:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Solo consonancia pura (estática)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ Fricción → resolución</button>
          </div>
        </div>

        <h3>1. No todo es blanco o negro: el espectro de 4 grados</h3>
        <p>
          Pitágoras ya lo midió en una cuerda tensada: cuanto más pequeños son los enteros de una proporción de frecuencias, con más suavidad se funden los dos sonidos. La teoría clasifica los intervalos según cuatro matices:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Consonancia perfecta (fusión total)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Octava (2:1), quinta justa (3:2) &amp; cuarta justa (4:3): tan puras y encajadas que parece oírse un solo sonido; hechas a medida para power chords, bordones y cadencias finales.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Octava (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ Quinta (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ Cuarta (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Consonancia imperfecta (cálida &amp; colorida)</span>
              <span>5:4 · 6:5 · 5:3 · 8:5</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Terceras y sextas mayores o menores: lo bastante distintas para irradiar una emoción mayor o menor. Anécdota: en la Edad Media las terceras aún se clasificaban como disonancias, ¡hasta que el Renacimiento las convirtió en el corazón de la armonía!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ 3.ª may (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ 3.ª men (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ 6.ª may (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. Disonancia suave (flexibilidad &amp; soul)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">La segunda mayor y la séptima menor aportan un roce flexible y móvil: imprescindible en el blues, el R&amp;B soul y los acordes de séptima del jazz.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ 2.ª may (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ 7.ª men (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Disonancia marcada (alta tensión &amp; aspereza)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">La segunda menor, la séptima mayor y el tritono chocan en batimientos rápidos: como el tiburón de «Tiburón» o una sensible tensa hacia la tónica.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Tritono (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ 7.ª may (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ 2.ª men (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. Lo que ocurre biológicamente en tu oído</h3>
        <ul class="article-steps-list">
          <li><strong>Banda crítica (cóclea):</strong> En la membrana basilar del oído interno, los sensores de frecuencia están alineados. Cuando dos sonidos se acercan a menos de un 15–20 % de diferencia en Hz, excitan a la vez las mismas células ciliadas y producen una sensación de «aspereza».</li>
          <li><strong>La trampa del grave (Lower Interval Limit):</strong> ¡En las frecuencias bajas los valores en hercios están muy juntos! Entre <code>Do2</code> (65 Hz) y <code>Mi2</code> (82 Hz) solo hay 17 Hz: una tercera mayor normalmente «suave» enturbia la misma banda crítica y suena embarrada. Súbela al registro medio (<code>Do4 + Mi4</code>, 68 Hz de diferencia) ¡y florece al instante!</li>
          <li><strong>Armónicos que rozan:</strong> Cada nota natural lleva armónicos más agudos. En <code>Do4 + Si4</code> (7.ª mayor), el 2.º armónico de Do4 es <code>Do5</code>: ¡solo un semitono por encima de <code>Si4</code>!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Apretado &amp; turbio (registro grave)</h5>
            <p>Dos alturas se comprimen en la misma banda crítica del oído:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ 3.ª mayor grave (Do2+Mi2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ 2.ª menor grave (Do2+Reb2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Abierto &amp; nítido (registro medio / separado)</h5>
            <p>El mismo intervalo se vuelve cristalino en cuanto se sube o se abre:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ 3.ª mayor media (Do4+Mi4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Compuesto y separado (Do3+Reb5)</button>
          </div>
        </div>

        <h3>3. La magia del contexto: convertir la fricción en brillo</h3>
        <p>
          Que una altura parezca ácida o suntuosa depende tanto de su entorno armónico como de la física pura. Escucha dos notas desnudas y luego exactamente el mismo intervalo vestido con un acorde:
        </p>

        <div class="article-highlight-box">
          <h4>Experimento: la séptima mayor Do + Si (15 : 8)</h4>
          <p>Desnudo, <strong>Do4 + Si4</strong> roza con fuerza. Desliza Mi4 y Sol4 en medio (formando <strong>DoMaj7</strong>) y tu oído oye un apoyo de armónicos que convierte el roce en una dorada suavidad jazzística.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ Aislado: Do4 + Si4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ En contexto: DoMaj7 (Do–Mi–Sol–Si)</button>
          </div>
        </div>
      </div>
    `},{"id":"art-song-tricks","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"Las mejores canciones de referencia para los intervalos","subtitle":"De «Tiburón» a Star Wars, «Martinillo» y Los Simpson","tag":"Método práctico","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Anclajes melódicos</span>
        <h2>Reconocer intervalos gracias a comienzos famosos</h2>
        <p class="article-lead">
          El truco mental más rápido para identificar un salto es asociarlo al comienzo de un tema inolvidable. En «Cumpleaños feliz», «Seven Nation Army», «La Marsellesa» y «Estrellita, ¿dónde estás?», la primera nota se repite antes del salto. Aquí tienes tu chuleta ascendente:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Segunda menor (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong>
              <span>Tiburón (Jaws) / La Pantera Rosa</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Escuchar</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Segunda mayor (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong>
              <span>Martinillo / Cumpleaños feliz</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Escuchar</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tercera menor (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Escuchar</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tercera mayor (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong>
              <span>When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Escuchar</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Cuarta justa (P4)</strong>
              <span>La Marsellesa / Harry Potter / Marcha nupcial (Wagner)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Escuchar</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tritono (TT)</strong>
              <span>Los Simpson («The Simp-sons») / Maria</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Escuchar</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Quinta justa (P5)</strong>
              <span>Star Wars / Estrellita, ¿dónde estás?</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Escuchar</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Sexta mayor (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Escuchar</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Octava justa (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Escuchar</button>
          </div>
        </div>
      </div>
    `},{"id":"art-functional","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><polygon points=\"15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5\"/></svg>","badgeClass":"badge-lilac","title":"Oído relativo vs. oído absoluto","subtitle":"Por qué oír las funciones armónicas supera a nombrar simplemente las notas","tag":"Método","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Filosofía de escucha</span>
        <h2>Por qué las relaciones cuentan más que las frecuencias en bruto</h2>
        <p class="article-lead">
          A menudo se cree que tener «oído musical» consiste en oír una taza tintinear y gritar «¡Fa#!» (<em>el oído absoluto</em>). En la música viva, en cambio, la emoción nace de la función armónica.
        </p>

        <h3>Una nota sola no tiene emoción</h3>
        <p>
          La misma nota <strong>Mi</strong> suena luminosa, cálida y tranquila en <strong>Do mayor</strong> (porque allí hace de tercera mayor relajada, <em>Mi</em>). Toca exactamente ese mismo <strong>Mi</strong> en la tonalidad de <strong>Fa mayor</strong>: de repente arde con una tensión ascendente (¡porque se ha convertido en la sensible, <em>Ti</em>!).
        </p>

        <div class="article-highlight-box">
          <h4>Experimento clave: el mismo Mi4 en dos papeles</h4>
          <p>Escucha exactamente la misma nota objetivo <strong>Mi4</strong> dos veces: primero tras un acorde de Do mayor (reposo tranquilo) y luego tras un acorde de Fa mayor (atracción urgente):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ Mi4 en Do mayor (Mi relajado)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ Mi4 en Fa mayor (sensible Ti)</button>
          </div>
        </div>

        <p>
          Por eso Lauscher desarrolla <strong>la escucha funcional (relativa)</strong>: en cuanto tu oído identifica el <em>papel</em> de una nota o de un acorde dentro de una tonalidad, ¡puedes trasladar esa soltura a las 12 tonalidades al instante!
        </p>
      </div>
    `},{"id":"art-world-music-cultures","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"2\" y1=\"12\" x2=\"22\" y2=\"12\"/><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"/></svg>","badgeClass":"badge-lilac","title":"Sistemas musicales del mundo: 12 notas, microtonalidad y cultura","subtitle":"Por qué el piano occidental es solo un universo sonoro entre muchos","tag":"Músicas del mundo & acústica","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Culturas, afinación &amp; microtonalidad</span>
        <h2>La cuadrícula de 12 semitonos es un invento, no una ley natural</h2>
        <p class="article-lead">
          Si creces con un piano, una guitarra o el pop occidental, nuestros 12 semitonos fijos por octava parecen algo obvio. Sin embargo, una vuelta al mundo sonora revela algo muy distinto: algunas culturas dividen la octava en 22 o 53 matices, doblan la altura entre las teclas del piano, afinan orquestas enteras con un batimiento deliberado o despliegan dramas completos sin la menor progresión de acordes occidental.
        </p>

        <h3>1. El compromiso occidental: por qué el piano está «ligeramente desafinado»</h3>
        <p>
          En acústica, los intervalos más puros vibran según proporciones de números enteros sencillos (<em>afinación justa</em>): una quinta pura vale <code>3:2</code> (~701,96 cents) y una tercera mayor pura <code>5:4</code> (386,31 cents). Pero si se apilan doce quintas puras no se llega exactamente siete octavas más arriba: sobra un ligero excedente de unos <strong>23,5 cents</strong> (la <em>coma pitagórica</em>). En un teclado fijo, afinar perfectamente una tonalidad hace que las tonalidades lejanas suenen dolorosamente desafinadas.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>La solución occidental (s. XIX → hoy)</h5>
            <p>Tras los <em>temperamentos buenos</em> (como en Bach, donde cada tonalidad conservaba su propio color), Occidente generalizó el <strong>temperamento igual de 12 notas (12-TET)</strong>: cada semitono mide exactamente <code>100 cents</code>. El oído paga un peaje discreto (cada tercera mayor queda unos <strong>+14 cents</strong> alta y cada quinta un poco estrechada, <strong>−2 cents</strong>), pero a cambio se puede modular libremente por las 12 tonalidades y superponer una polifonía orquestal compleja (arquitectura <em>vertical</em>).</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>El camino de muchas culturas</h5>
            <p>Las tradiciones centradas en una línea melódica magistral (arquitectura <em>horizontal</em>) sostenida por una nota fija (<em>bordón / drone</em>) no necesitan cambiar de acordes por todo el círculo de quintas. Por eso conservan armónicos puros y cristalinos, despliegan matices sutiles entre nuestras teclas de piano y construyen inmensos universos modales (<em>Maqâmât</em>, <em>Râgas</em>, <em>Dastgâh</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Comparación sonora: acorde perfecto puro vs. temperamento igual (12-TET)</h4>
          <p>Escucha primero el acorde mayor acústicamente puro (<code>4:5:6</code>: quinta <code>3:2</code>, tercera <code>5:4</code>) e inmediatamente después el mismo acorde de Do mayor en temperamento igual (12-TET). ¡Percibe el ligero temblor de la tercera temperada!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Acorde puro (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Temperamento igual 12-TET</button>
          </div>
        </div>

        <h3>2. ¿Qué significa de verdad «microtonalidad»? (cents &amp; comas)</h3>
        <p>
          Para medir alturas más allá del teclado occidental, la acústica divide cada octava en exactamente <strong>1200 cents</strong>. Cada semitono del piano equivale a <code>100 cents</code>, pero el espacio intermedio rebosa de sutileza:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>Lo que el oído aún distingue</strong>
            En el registro medio, un oído entrenado detecta diferencias de solo <strong>3 a 6 cents</strong>, sobre todo en notas tenidas, gracias a los batimientos o a los cambios de color.
          </div>
          <div class="physics-fact-item">
            <strong>Cuarto de tono &amp; tres cuartos de tono</strong>
            Un verdadero <strong>cuarto de tono</strong> vale <code>50 cents</code>, mientras que un intervalo neutro de <strong>tres cuartos de tono</strong> mide <code>150 cents</code>: justo entre el semitono y el tono, suspendido en su propia luz.
          </div>
          <div class="physics-fact-item">
            <strong>La coma (~22–24 cents)</strong>
            La teoría turca del makam divide el tono entero en <strong>9 comas de Holder</strong> (~22,6 cents cada una), ¡formando una escala ultrafina de <strong>53 grados por octava</strong>!
          </div>
          <div class="physics-fact-item">
            <strong>La nota como movimiento, no como punto</strong>
            En muchas culturas, un sonido no es un golpe fijo sobre una tecla, sino una curva viva hecha de apoyaturas, glisandos y oscilaciones alrededor de un polo tonal.
          </div>
        </div>

        <h3>3. Mundos árabe, persa y turco: maqâm, makam &amp; dastgâh</h3>
        <p>
          Del Magreb a El Cairo, de Bagdad y Teherán hasta Estambul, la música culta no avanza por encadenamientos de acordes, sino por recorridos melódicos refinados: los <strong>Maqâmât</strong> (árabes), <strong>Makamlar</strong> (turcos) o <strong>Dastgâh-hâ</strong> (persas, con sus alteraciones <em>Koron</em> y <em>Sori</em>). En lugar de una simple escala de 7 notas fijas, el músico ensambla pequeñas células de 3 a 5 notas llamadas <strong>Jins</strong> (pl. <em>Ajnâs</em>). Cada maqâm dicta a la vez la afinación fina, el itinerario melódico (<em>Sayr</em>: de dónde parte la frase, dónde respira, dónde se resuelve) y un clima interior.
        </p>
        <p>
          Su emblema sonoro más famoso es el <strong>intervalo neutro</strong>, sobre todo la <em>tercera neutra</em> hacia los <strong>350 cents</strong> (¡justo a medio camino entre nuestra tercera menor de 300 cents y nuestra tercera mayor de 400 cents!). Ausente del piano occidental, este color cálido y luminoso es el corazón de todo el repertorio del <em>oud</em> y de la flauta <em>ney</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Taller microtonal: tres terceras comparadas (maqâm Rast &amp; Bayâtî)</h4>
          <p>Compara sobre la misma fundamental una tercera mayor occidental (<code>400 ct</code>), una tercera neutra árabe (<code>350 ct</code>) y una tercera menor (<code>300 ct</code>); luego escucha un giro en <strong>maqâm Rast</strong> y la inflexión típica del <strong>maqâm Bayâtî</strong>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ Mayor vs. neutra vs. menor</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Maqâm Rast (350 &amp; 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Maqâm Bayâtî (grado a 150 ct)</button>
          </div>
        </div>

        <h3>4. Asia del Sur (Pakistán &amp; India): râga, 22 shrutis, tanpura &amp; tâla</h3>
        <p>
          En la música clásica indostaní, compartida entre el norte de la India y Pakistán (del canto <em>khyal</em> y el <em>qawwali</em> místico al sitar, el sarangi y la bansuri), todo el edificio descansa sobre una alfombra sonora continua y rica en armónicos: el bordón de la <strong>tanpura</strong> (a menudo tónica <code>Sa</code> y quinta <code>Pa</code>). Como la armonía nunca cambia de centro, no hace falta ningún temperamento de compromiso.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 shrutis (referencias microtonales):</strong> Aunque un <em>râga</em> retiene 5, 6 o 7 grados principales (<em>svara</em>), su afinación se elige entre <strong>22 posiciones microtonales (shrutis)</strong>. El bajísimo <code>Ati-Komal Re</code> del râga Bhairav queda a unos 90 cents de la tónica, algo más cerca que una segunda menor temperada (100 cents), creando esa gravedad solemne del amanecer.</li>
          <li><strong>El arte entre las notas (meend, andolan &amp; gamak):</strong> En el sitar como en el canto, una nota recta y sin adorno parece desnuda. La belleza nace del <em>meend</em> (glisando flexible que une dos alturas), del <em>andolan</em> (ondulación lenta alrededor de un microtono) y del <em>gamak</em> (impulsos ornamentales vigorosos). El arco entre las notas cuenta tanto como las notas mismas.</li>
          <li><strong>Râga y hora del día:</strong> Un râga tiene una personalidad completa: perfil ascendente (<em>aroha</em>) y descendente (<em>avaroha</em>), nota pivote (<em>vadi</em>) y momento preferido (el amanecer para <em>Bhairav</em> frente a la noche profunda para <em>Darbari Kanada</em>).</li>
          <li><strong>Tâla (tiempo cíclico):</strong> En lugar de compases lineales, las <em>tablas</em> giran en ciclos cerrados de 16 tiempos (<em>teental</em>), 10 tiempos (<em>jhaptal</em>) o 7 tiempos (<em>rupak</em>), que convergen una y otra vez hacia el primer tiempo imantado, el <strong>sam</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Ejemplo de escucha: râga Bhairav sobre bordón de tanpura (Sa–Pa)</h4>
          <p>Presta atención a la segunda muy baja (<code>Ati-Komal Re</code>) y a la distensión progresiva hacia el reposo final en <code>Sa</code>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ Râga Bhairav (tanpura + afinación de 22 shrutis)</button>
          </div>
        </div>

        <h3>5. Indonesia (Java &amp; Bali): gamelán, sléndro, pélog &amp; el oleaje ombak</h3>
        <p>
          Pocas tradiciones sacuden tanto nuestras referencias occidentales como las grandes orquestas de bronce del <strong>gamelán</strong> javanés y balinés. Aquí no existe un diapasón universal <code>La = 440 Hz</code>: <strong>cada conjunto de gamelán tiene su propia afinación única</strong>, celosamente conservada, por lo que dos conjuntos distintos normalmente no pueden tocar juntos.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Sléndro: 5 pasos casi equidistantes</h5>
            <p>Divide la octava no en 12 semitonos, sino en <strong>5 intervalos anchos parecidos</strong> de unos <code>240 cents</code>. En un sléndro puro no existe ni tercera mayor occidental ni quinta o cuarta exacta, lo que obliga al oído a soltar sus automatismos de tríadas.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pélog &amp; ombak (la «ola marina»)</h5>
            <p>El <strong>pélog</strong> ofrece 7 grados asimétricos de los que se extraen modos pentatónicos contrastados. En Bali, los metalófonos van por parejas: uno algo más grave (<em>pengumbang</em>) y su gemelo unos <strong>5 a 8 Hz más agudo</strong> (<em>pengisep</em>). Golpeados juntos, generan el <strong>ombak</strong> («ola»): un batimiento tornasolado y que respira, buscado como alma acústica de la orquesta.</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ Escala sléndro (~240 ct equidistantes)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ Brillo ombak balinés (~7 Hz)</button>
        </div>

        <h3>6. África subsahariana &amp; Asia oriental: polirritmia, blue notes y silencio</h3>
        <ul class="article-steps-list">
          <li><strong>África subsahariana: ciclos entrelazados &amp; asimetría:</strong> Mientras Europa explora la armonía vertical, África occidental y central despliega arquitecturas rítmicas vertiginosas. Varias voces superponen pulsaciones contrarias (<strong>3 contra 4</strong> o <strong>3 contra 2</strong>: verdadera <em>polirritmia</em>), unificadas por una campana guía asimétrica llamada <strong>bell timeline</strong> (como el patrón estándar de 12/8 <code>x . x . x x . x . x . x</code>). Nadie brilla por separado: todo nace del entrelazado colectivo y del diálogo de <em>llamada y respuesta</em>.</li>
          <li><strong>De África occidental al blues, el jazz &amp; el soul (¡blue notes!):</strong> Cuando los músicos africanos deportados a Norteamérica se cruzaron con guitarras, pianos y metales occidentales, sus terceras, quintas y séptimas vocales inclinadas hacia abajo no cabían en las casillas fijas del 12-TET. Ese choque creativo dio lugar a las célebres <strong>blue notes</strong> microtonales: el corazón expresivo del blues, el gospel, el jazz y el rock modernos.</li>
          <li><strong>Asia oriental: timbre, presión del dedo &amp; el arte del «Ma»:</strong> Las músicas cultas china (la cítara <em>guqin</em>, con sus cien técnicas de ataque y glisando) o japonesa (la flauta <em>shakuhachi</em>) se apoyan a menudo en esqueletos pentatónicos, mientras invierten lo infinito en las inflexiones microtonales, el grano del soplo y el concepto temporal de <strong>Ma (間)</strong>: el silencio vibrante entre dos sonidos, tan elocuente como la propia nota.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ Timeline de campana 12/8 + polirritmia 4 contra 3</button>
        </div>

        <h3>7. Cuatro ejes de comparación mundial, y lo que gana tu oído</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. Escala &amp; afinación</strong>
              <span>Occidente: 12 pasos fijos de 100 cents (12-TET). Mundo: sléndro de 5 notas (~240 ct), 22 shrutis, makam de 53 comas o polos cantados fluidos.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. Vertical vs. horizontal</strong>
              <span>Occidente narra mediante progresiones de acordes. El maqâm y el râga esculpen líneas microtonales sutiles sobre un centro estable.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. Ideal sonoro</strong>
              <span>Fusión lisa frente a batimientos oceánicos (<em>ombak</em>), riqueza zumbante del puente del sitar (<em>jawari</em>) o timbre soplado del bambú.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. Percepción del tiempo</strong>
              <span>Compases lineales de 3/4 o 4/4 frente a ciclos cerrados (<em>tâla</em>), timelines asimétricos en 12/8 o la respiración del silencio (<em>Ma</em>).</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>Lo que gana tu escucha:</strong> Cada cultura cultiva un superpoder auditivo distinto. La armonía occidental afina la escucha de las funciones de los acordes; el maqâm y el râga afinan tu <strong>radar microtonal</strong> y tu afinación al cantar o en instrumentos sin trastes; el gamelán y la polirritmia africana liberan del conteo rígido y anclan el ritmo en todo el cuerpo. En Lauscher, entrenar intervalos significa escuchar <em>relaciones vivas en lugar de simples etiquetas</em>: la clave universal de todas las músicas del mundo.
        </div>
      </div>
    `},{"id":"art-mnemonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/><path d=\"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1.1 2h5.8c.1-.8.5-1.5 1.1-2A7 7 0 0 0 12 2z\"/></svg>","badgeClass":"badge-peach","title":"Reglas mnemotécnicas en música","subtitle":"Las fórmulas clásicas del solfeo para la armadura, las claves, las cuerdas, los intervalos y el ritmo","tag":"Trucos & memoria","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Trucos &amp; memoria</span>
        <h2>Reglas mnemotécnicas: recordar el solfeo sin esfuerzo</h2>
        <p class="article-lead">
          ¿Por qué recordamos una canción infantil o una imagen divertida en diez segundos, mientras que una lista abstracta se borra en cinco minutos? A nuestra memoria le encantan <strong>el ritmo de las palabras, las historias y las referencias visuales</strong>. Aquí tienes las fórmulas mnemotécnicas imprescindibles del solfeo en español.
        </p>

        <h3>1. Orden de sostenidos y bemoles, y lectura instantánea de la armadura</h3>
        <p>
          En el solfeo en español, el orden de los siete sostenidos y el de los siete bemoles se aprenden como dos versos rítmicos exactamente inversos el uno del otro:
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Orden de los 7 sostenidos (♯): Fa – Do – Sol – Re – La – Mi – Si</h5>
            <p>
              Se recita en dos grupos rítmicos:<br>
              <strong>«Fa – Do – Sol / Re – La – Mi – Si»</strong><br>
              Tonalidades mayores en el sentido de las agujas del reloj a partir de Do (0): <strong>Sol</strong> (1♯), <strong>Re</strong> (2♯), <strong>La</strong> (3♯), <strong>Mi</strong> (4♯), <strong>Si</strong> (5♯), <strong>Fa♯</strong> (6♯).
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Orden de los 7 bemoles (♭): Si – Mi – La – Re – Sol – Do – Fa</h5>
            <p>
              Es el orden de los sostenidos leído <strong>al revés</strong>:<br>
              <strong>«Si – Mi – La – Re / Sol – Do – Fa»</strong><br>
              (Truco: piensa en <em>«<strong>Fa</strong>, <strong>Do</strong>, <strong>Sol</strong>, <strong>Re</strong>…»</em> y simplemente dale la vuelta a la cinta).<br>
              Tonalidades mayores: <strong>Fa</strong> (1♭), <strong>Si♭</strong> (2♭), <strong>Mi♭</strong> (3♭), <strong>La♭</strong> (4♭), <strong>Re♭</strong> (5♭), <strong>Sol♭</strong> (6♭).
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Dos trucos infalibles para encontrar la tonalidad mayor de la armadura</h4>
          <ul class="article-steps-list">
            <li><strong>Con sostenidos (♯):</strong> El <em>último sostenido</em> es siempre la <strong>sensible (7.º grado)</strong>. ¡Sube simplemente <strong>un semitono</strong> y tendrás la tonalidad mayor! (Ejemplo: último sostenido = <em>Do♯</em> → un semitono más arriba = <strong>Re mayor</strong>).</li>
            <li><strong>Con bemoles (♭):</strong> ¡El <em>penúltimo bemol</em> lleva directamente el nombre de la tonalidad mayor! (Ejemplo: 3 bemoles = Si♭, <strong>Mi♭</strong>, La♭ → <strong>Mi♭ mayor</strong>. Solo 1♭ = <strong>Fa mayor</strong> hay que recordarlo aparte).</li>
            <li><strong>Encontrar el relativo menor:</strong> Baja <strong>una tercera menor (3 semitonos)</strong> desde la tónica mayor (Do mayor → La menor, Sol mayor → Mi menor).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Abrir el círculo de quintas interactivo</button>
        </div>

        <h3>2. Referencias en el pentagrama: clave de Sol, clave de Fa y clave de Do</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Clave de Sol (2.ª línea) • Espacios y líneas</strong>
              <span>• El rizo central rodea la 2.ª línea: <strong>Sol4</strong>.<br>• Los 4 espacios de abajo arriba: <strong>Fa – La – Do – Mi</strong> (la palabra <strong>«FACE»</strong> en notación internacional F–A–C–E).<br>• Las 5 líneas en terceras ascendentes: <strong>Mi – Sol – Si – Re – Fa</strong>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Clave de Fa (4.ª línea) • El truco del desplazamiento de una tercera</strong>
              <span>• Los dos puntos rodean la 4.ª línea: <strong>Fa3</strong>.<br>• <strong>Atajo de lectura:</strong> Toda nota escrita en clave de Fa se lee <strong>dos nombres de nota (una tercera) más arriba</strong> que si estuviera en clave de Sol (p. ej., la posición de un <em>Do</em> en clave de Sol se convierte en un <em>Mi</em> en clave de Fa).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Clave de Do en 3.ª (clave de contralto) • El Do central en el medio</strong>
              <span>La punta central de la clave señala exactamente la 3.ª línea (la del medio) = el <strong>Do4 (Do central)</strong>.</span>
            </div>
          </div>
        </div>

        <h3>3. Cuerdas al aire: guitarra, bajo, violín, viola, violonchelo &amp; ukelele</h3>
        <p>
          De la cuerda más grave (la más gruesa) a la más aguda (la más fina):
        </p>
        <ul class="article-steps-list">
          <li><strong>Guitarra (6 cuerdas: Mi – La – Re – Sol – Si – Mi / E – A – D – G – B – E):</strong> <em>«<strong>M</strong>ientras <strong>L</strong>as <strong>R</strong>anas <strong>S</strong>altan <strong>S</strong>in <strong>M</strong>iedo»</em> (o con letras internacionales: <em>«<strong>E</strong>ddie <strong>A</strong>te <strong>D</strong>ynamite, <strong>G</strong>ood <strong>B</strong>ye <strong>E</strong>ddie»</em>).</li>
          <li><strong>Bajo &amp; contrabajo (4 cuerdas: Mi – La – Re – Sol):</strong> Las cuatro cuerdas graves de la guitarra una octava más abajo, afinadas en cuartas justas.</li>
          <li><strong>Violín (4 cuerdas: Sol – Re – La – Mi):</strong> Cuatro quintas justas ascendentes (¡como el comienzo del orden de los sostenidos tras Fa y Do!).</li>
          <li><strong>Viola &amp; violonchelo (4 cuerdas: Do – Sol – Re – La):</strong> Cuatro quintas justas ascendentes a partir de Do.</li>
          <li><strong>Ukelele (Sol – Do – Mi – La / G – C – E – A):</strong> Afinación estándar en Do con la 4.ª cuerda (Sol) aguda.</li>
        </ul>

        <h3>4. Canciones de referencia para reconocer intervalos de oído</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Segunda menor (1 st) &amp; segunda mayor (2 st)</strong>
              <span>• <strong>2.ª menor:</strong> <em>Tiburón (Jaws)</em> ascendente / <em>Para Elisa</em> descendente.<br>• <strong>2.ª mayor:</strong> <em>Martinillo</em> (las dos primeras notas: Do–Re) o <em>Cumpleaños feliz</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ 2.ª men.</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tercera menor (3 st) &amp; tercera mayor (4 st)</strong>
              <span>• <strong>3.ª menor:</strong> <em>Greensleeves</em> o la <em>Canción de cuna de Brahms</em> ascendente / <em>El cucú</em> o <em>Hey Jude</em> descendente.<br>• <strong>3.ª mayor:</strong> <em>Oh When the Saints</em> ascendente / <em>Summertime</em> descendente.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ 3.ª may.</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Cuarta justa (5 st) &amp; tritono (6 st)</strong>
              <span>• <strong>Cuarta justa:</strong> <em>La Marsellesa («Allons en-fants»)</em> o la <em>Marcha nupcial</em> (Wagner).<br>• <strong>Tritono (4.ª aum. / 5.ª dism.):</strong> <em>Los Simpson</em> o <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Tritono</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Quinta justa (7 st), sexta mayor (9 st) &amp; octava (12 st)</strong>
              <span>• <strong>Quinta justa:</strong> <em>Star Wars</em> o <em>Estrellita, ¿dónde estás? (Do → Sol)</em>.<br>• <strong>Sexta mayor:</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Octava:</strong> <em>Somewhere Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ Quinta</button>
          </div>
        </div>

        <h3>5. Modos, tríadas &amp; sílabas rítmicas</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>Los 7 modos y su nota característica</h5>
            <p>
              Sobre las teclas blancas de <strong>Do a Si</strong>:<br>
              <strong>Jónico (Do) – Dórico (Re) – Frigio (Mi) – Lidio (Fa) – Mixolidio (Sol) – Eólico (La) – Locrio (Si)</strong>.<br>
              <strong>Referencias auditivas inmediatas:</strong><br>
              • Mayor + <strong>♯4</strong> luminosa = <strong>Lidio</strong><br>
              • Mayor + <strong>♭7</strong> blues/rock = <strong>Mixolidio</strong><br>
              • Menor + <strong>♮6</strong> clara = <strong>Dórico</strong><br>
              • Menor + <strong>♭2</strong> flamenca = <strong>Frigio</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Palabras rítmicas &amp; fórmulas de los acordes</h5>
            <p>
              <strong>Decir el ritmo antes de contarlo:</strong><br>
              • Negra (♩): <em>«Pan»</em> / <em>«Ta»</em><br>
              • Dos corcheas (♪♪): <em>«Ca-sa»</em> / <em>«Ti-ti»</em><br>
              • Tresillo (3 por tiempo): <em>«Plá-ta-no»</em> / <em>«Tre-si-llo»</em><br>
              • Cuatro semicorcheas (4 por tiempo): <em>«Cho-co-la-te»</em><br>
              <strong>Receta de las tríadas (semitonos):</strong><br>
              • <strong>Mayor = 4 + 3</strong> • <strong>Menor = 3 + 4</strong><br>
              • <strong>Disminuida = 3 + 3</strong> • <strong>Aumentada = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `},{"id":"art-nashville-number-system","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3.5\" width=\"18\" height=\"17\" rx=\"2.5\"/><line x1=\"3\" y1=\"12\" x2=\"21\" y2=\"12\" opacity=\"0.55\"/><line x1=\"12\" y1=\"3.5\" x2=\"12\" y2=\"20.5\" opacity=\"0.55\"/><text x=\"7.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">1</text><text x=\"16.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"7.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">5</text><text x=\"16.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"5.8\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">6-</text></svg>","badgeClass":"badge-peach","title":"El sistema numérico de Nashville","subtitle":"Cómo los números en lugar de nombres de acordes permiten transponer en segundos","tag":"Estudio y práctica","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Práctica de estudio y armonía</span>
        <h2>El sistema numérico de Nashville (NNS)</h2>
        <p class="article-lead">
          Imagina una sesión de grabación: cinco músicos escuchan una canción por primera vez, apuntan en tres minutos una hoja con números como <strong>1 – 5 – 6- – 4</strong> y, cuando el cantante dice <em>«¡Bajémosla un tono!»</em>, nadie cambia ni un solo número. Para eso nació el <strong>Nashville Number System</strong>.
        </p>

        <h3>1. ¿Cómo surgió este sistema?</h3>
        <p>
          Sus raíces están en el <strong>Nashville de finales de los años 50</strong>, en la legendaria <em>Music Row</em>:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Neal Matthews Jr. y The Jordanaires (finales de los 50):</strong> Como coristas de Elvis Presley y grandes figuras del country, adaptaban arreglos vocales cada día a cantantes y tonalidades cambiantes. Neal Matthews empezó a anotar los acordes con números de la escala en lugar de letras fijas.
          </li>
          <li>
            <strong>Charlie McCoy y los estudios (años 60):</strong> El multiinstrumentista <strong>Charlie McCoy</strong> adoptó la idea y la perfeccionó para toda la sección rítmica (guitarra, bajo, piano, batería). En sesiones de 3 horas con el mítico <em>Nashville A-Team</em> se grababan tres o cuatro temas seguidos sin partituras previas.
          </li>
          <li>
            <strong>De código de estudio a estándar mundial:</strong> Al funcionar al instante en las 12 tonalidades, hoy se usa en pop, rock, gospel y bandas de directo en todo el mundo.
          </li>
        </ul>

        <h3>2. ¿Cómo funciona?</h3>
        <p>
          En lugar de nombres fijos de acordes, numeras los <strong>7 grados de la escala mayor</strong> del <strong>1 al 7</strong> y anotas la tonalidad una sola vez arriba (por ejemplo, <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 — Los tres acordes mayores (Tónica, Subdominante, Dominante)</strong>
              <span>Sin símbolo adicional: en Do mayor son <strong>C (1)</strong>, <strong>F (4)</strong> y <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- — Los tres acordes menores</strong>
              <span>Un guion (<strong>-</strong>) o <strong>m</strong> indica menor: en Do mayor son <strong>Dm (2-)</strong>, <strong>Em (3-)</strong> y <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° — El grado disminuido (o 5/7)</strong>
              <span>El 7.º grado es disminuido (en Do: <strong>B°</strong>), aunque en pop y country suele sustituirse por la inversión <strong>5/7</strong> (G/B).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Diferencia con los números romanos (I – V – vi – IV)</h4>
          <p>
            Armónicamente significan exactamente lo mismo. Los números arábigos son simplemente más rápidos de escribir a mano y se leen sin errores desde un atril con poca luz (nadie confunde <code>4</code> con <code>6-</code>, mientras que <code>iv</code> y <code>vi</code> se parecen mucho).
          </p>
        </div>

        <h3>3. Símbolos clave de un chart (taquigrafía de estudio)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">Guion (o m) = acorde menor</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">Barra = acorde sobre otro bajo</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">Subrayado = 2 acordes en un compás (Split Bar)</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">Diamante = tocar una vez y dejar sonar</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">Círculo = tríada disminuida</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">Push = entrada anticipada (síncopa)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li><strong>1 número = 1 compás completo:</strong> Cada cifra suele ocupar 4 pulsos.</li>
          <li><strong>Temas menores:</strong> Muchos músicos de estudio los anotan en relativo mayor (empezando en <strong>6-</strong>) para conservar los mismos patrones.</li>
        </ul>

        <h3>4. Colores de estudio y acordes con barra (Slash)</h3>
        <p>
          Además de los 7 grados diatónicos, estos seis recursos aparecen a diario en estudio (ejemplos en <strong>Do mayor</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row"><div><strong>1/3 (C/E) — Primera inversión</strong><span>Enlaza suavemente <strong>1 → 1/3 → 4</strong> (C → C/E → F) con una línea de bajo ascendente.</span></div></div>
          <div class="song-cheat-row"><div><strong>4/5 (F/G) — Suspensión góspel / pop</strong><span>Tensión cálida y flotante antes de resolver en <strong>1</strong>.</span></div></div>
          <div class="song-cheat-row"><div><strong>5/7 (G/B) — Bajo sensible hacia 1</strong><span>Suele sustituir al 7° en descensos clásicos como <strong>1 → 5/7 → 6-</strong>.</span></div></div>
          <div class="song-cheat-row"><div><strong>♭7 (B♭) — Color rock y country</strong><span>Préstamo mixolidio clásico (<strong>1 – ♭7 – 4 – 1</strong>).</span></div></div>
          <div class="song-cheat-row"><div><strong>4- (Fm) — Subdominante menor</strong><span>El paso <strong>4 → 4- → 1</strong> añade un matiz melancólico inmediato.</span></div></div>
          <div class="song-cheat-row"><div><strong>2 (D mayor) — Dominante secundaria → 5</strong><span>Sin guion, el 2 mayor empuja directamente hacia el <strong>5</strong> (D → G → C).</span></div></div>
        </div>

        <div class="article-highlight-box">
          <h4>Pruébalo en directo en el diagrama interactivo</h4>
          <p>
            Abre la <strong>herramienta Nashville Number System</strong> para explorar las 12 tonalidades y escuchar cada grado, o abre el <strong>Traductor de cejilla</strong> independiente para convertir tonalidad real, traste y posiciones:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Abrir herramienta Nashville</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Abrir traductor de cejilla</button>
        </div>
      </div>
    `},{"id":"art-review-mistakes","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 12a8.5 8.5 0 0 1 14.6-5.9L20.5 8.5\"/><path d=\"M20.5 3.5v5h-5\"/><path d=\"M20.5 12a8.5 8.5 0 0 1-14.6 5.9L3.5 15.5\"/><path d=\"M3.5 20.5v-5h5\"/><path d=\"M10 12.2l1.6 1.6 3-3.3\"/></svg>","badgeClass":"badge-sage","title":"¿Por qué vuelven mis errores?","subtitle":"Cómo Lauscher repite lo que confundes – y por qué la práctica espaciada funciona tan bien","tag":"Aprendizaje y método","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Aprender con sistema</span>
        <h2>Tus errores son tu plan de práctica personal</h2>
        <p class="article-lead">
          Quizá ya lo hayas notado: acabas de confundir una sexta menor con una mayor, y unas preguntas después esa misma sexta menor vuelve a aparecer. No es casualidad. Lauscher recuerda lo que confundes y lo trae de vuelta hasta que lo dominas – sin puntos, sin contadores, discretamente en segundo plano.
        </p>

        <h3>Qué ocurre entre bastidores</h3>
        <ul class="article-steps-list">
          <li><strong>Primero una pausa corta:</strong> Un elemento confundido nunca vuelve de inmediato, sino como pronto 2–3 preguntas después. Así tienes que reconocerlo de verdad, en lugar de recordar solo tu última respuesta.</li>
          <li><strong>Luego con distancias crecientes:</strong> Tras el primer acierto espera 5–8 preguntas, después 8–11. Cada distancia es un poco mayor – justo así pasa el conocimiento a la memoria a largo plazo.</li>
          <li><strong>Hasta que de verdad se asiente:</strong> Solo cuenta como aprendido tras 2 aciertos a la primera. Si lo confundiste varias veces, hacen falta 3.</li>
          <li><strong>También la otra cara:</strong> La respuesta que elegiste por error también aparece una vez. Toda confusión tiene dos caras – practicas ambas.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>Así puede verse en una sesión:</strong></div>
          <div>Pregunta 4: oyes la sexta menor como sexta mayor. ✗</div>
          <div>Pregunta 7: vuelve la sexta menor – esta vez bien. ✓</div>
          <div>Pregunta 8: para comparar, suena una vez la sexta mayor.</div>
          <div>Pregunta 14: otra vez la sexta menor – de nuevo bien. ✓ ¡Aprendida!</div>
        </div>

        <h3>A lo largo de los días: tus pesos de puntos débiles</h3>
        <p>
          La memoria de la sesión actual solo dura mientras la app está abierta. Para que lo difícil no desaparezca sin más tras un reinicio, Lauscher guarda además pequeños <strong>pesos de puntos débiles</strong>: cada error aumenta el peso de un elemento, cada acierto a la primera lo reduce. En la selección aleatoria normal, los candidatos difíciles se eligen así hasta cuatro veces más a menudo.
        </p>
        <p>
          Y como el progreso es real, los pesos se desvanecen solos: a los cuatro días, un error antiguo solo cuenta la mitad. Lo que ya dominas vuelve automáticamente a la mezcla normal.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Dónde actúa</h5>
            <p>En todos los ejercicios con respuestas fijas: intervalos, acordes, grados de cadencia, modos, solfeo, lectura de notas, compases y bandas de frecuencia.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Dónde no, a propósito</h5>
            <p>Los exámenes siguen siendo justamente aleatorios, y el modo Solo escuchar no se evalúa. Los pesos se guardan solo en tu dispositivo y viajan con la copia de seguridad de tu perfil.</p>
          </div>
        </div>

        <h3>Por qué funciona tan bien</h3>
        <ul class="article-steps-list">
          <li><strong>Repetición espaciada:</strong> Hermann Ebbinghaus ya describió la curva del olvido en el siglo XIX. Desde entonces, la investigación sobre la memoria lo confirma una y otra vez: lo que repetimos con pausas crecientes lo retenemos mucho más tiempo que lo que estudiamos de un tirón.</li>
          <li><strong>Recordar en vez de volver a escuchar:</strong> Cada repetición es una pequeña prueba. Recordar activamente refuerza la huella en la memoria más que volver a oír algo.</li>
          <li><strong>Después, seguir escuchando de fondo:</strong> Lo que mejor funciona es probablemente combinar ambas cosas. Después de practicar, activa «Solo escuchar» y deja sonar los mismos sonidos unos minutos más mientras haces otra cosa.</li>
          <li><strong>El contraste afina el oído:</strong> Escuchar sonidos parecidos uno junto al otro enseña a tu oído justo la diferencia que importa.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Prueba auditiva: una confusión típica</h4>
          <p>La sexta menor y la mayor solo están a un semitono de distancia. Escucha ambas seguidas y fíjate en el color: ¿suave y nostálgico – o abierto y luminoso?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Sexta menor</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Sexta mayor</button>
          </div>
        </div>

        <h3>Cómo sacarle el máximo partido</h3>
        <ul class="article-steps-list">
          <li><strong>No pases de largo tus errores:</strong> Tras una respuesta incorrecta, usa los botones de comparación A/B y escucha ambos sonidos con atención.</li>
          <li><strong>Poco y a menudo:</strong> Varias sesiones cortas repartidas por la semana encajan perfectamente con las distancias crecientes.</li>
          <li><strong>Escuchar en vez de adivinar:</strong> Un error honesto ayuda más que un acierto de suerte – muestra exactamente dónde tu oído aún necesita alimento.</li>
        </ul>
      </div>
    `},{"id":"art-modes-colors","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 20h4v-3.5h4V13h4V9.5h4V6\"/><circle cx=\"19\" cy=\"4.5\" r=\"1.6\"/><path d=\"M3 20h18\"/></svg>","badgeClass":"badge-lilac","title":"¿Por qué el dórico suena a Santana?","subtitle":"Una sola nota marca la diferencia: así reconoces los modos por su nota característica","tag":"Modos y color","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Escuchar los modos</span>
        <h2>Siete colores con las mismas siete notas</h2>
        <p class="article-lead">
          Toca solo las teclas blancas del piano – una vez de Do a Do, otra de Re a Re. Son exactamente las mismas notas y, sin embargo, una suena a canción infantil y la otra a <em>«Oye Como Va»</em> de Santana. La razón: al moverse la tónica, el «hogar» se mueve con ella y los semitonos caen en otros lugares. Eso es lo que da a cada modo su color.
        </p>

        <h3>El truco: compara siempre con mayor o menor</h3>
        <p>
          Nadie se aprende siete escalas de memoria de oído. Los oídos entrenados se hacen dos preguntas: <strong>¿el acorde base suena mayor o menor?</strong> Y luego: <strong>¿qué nota se aparta del mayor o menor normal?</strong> Esa nota se llama <strong>nota característica</strong> – es toda la personalidad del modo.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Lidio = mayor con ♯4</h5>
            <p>La cuarta aumentada despega al mayor del suelo: flotante, asombrado, cinematográfico. Típico de la música de cine de John Williams, la sintonía de <em>Los Simpson</em> y Joe Satriani.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ Giro característico</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ Vaivén I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Mixolidio = mayor con ♭7</h5>
            <p>La séptima rebajada hace al mayor terrenal, relajado y rockero – sin la sensible que empuja. Se oye en <em>«Sweet Home Alabama»</em>, <em>«Norwegian Wood»</em> e innumerables riffs de rock y folk.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ Giro característico</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ Vaivén I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Dórico = menor con ♮6</h5>
            <p>La sexta mayor ilumina el menor: cool, con groove, algo esperanzado. <em>«Oye Como Va»</em>, <em>«So What»</em> de Miles Davis y <em>«Scarborough Fair»</em> viven de ella.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ Giro característico</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ Vaivén i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Frigio = menor con ♭2</h5>
            <p>La segunda rebajada justo encima de la tónica suena oscura, española y amenazante – el flamenco y los riffs de metal la adoran.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ Giro característico</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ Vaivén i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>Vecinos con una sola diferencia</h3>
        <p>La mayoría de las confusiones ocurren entre dos modos que solo se diferencian en una nota. Escucha los pares seguidos, siempre desde Do:</p>
        <p><strong>Jónico ↔ lidio:</strong> solo la cuarta (Fa o Fa♯)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ Do jónico</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ Do lidio</button>
        </div>
        <p><strong>Jónico ↔ mixolidio:</strong> solo la séptima (Si o Si♭)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ Do jónico</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ Do mixolidio</button>
        </div>
        <p><strong>Eólico ↔ dórico:</strong> solo la sexta (La♭ o La)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ Do eólico</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ Do dórico</button>
        </div>
        <p><strong>Eólico ↔ frigio:</strong> solo la segunda (Re o Re♭)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ Do eólico</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ Do frigio</button>
        </div>

        <h3>De claro a oscuro</h3>
        <p>
          Si ordenas los siete modos según cuántas notas están rebajadas respecto al lidio, obtienes una escalera del sonido más claro al más oscuro: <strong>lidio → jónico → mixolidio → dórico → eólico → frigio → locrio</strong>. Cada paso a la derecha rebaja exactamente una nota. El locrio está abajo del todo: con su quinta disminuida no tiene un acorde base estable y aparece casi solo en el metal y el jazz.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">Ir a la referencia de modos →</button>
        </div>

        <div class="article-highlight-box">
          <h4>Consejos para el entrenamiento de modos</h4>
          <ul class="article-steps-list">
            <li><strong>Decide primero mayor o menor:</strong> La tercera sobre la tónica reduce las opciones a la mitad al instante.</li>
            <li><strong>Activa el colchón de tónica:</strong> Sobre una tónica sostenida oyes mucho mejor cada roce de la nota característica.</li>
            <li><strong>Tararea la tónica:</strong> Fíjate en qué nota se siente «extraña, pero bonita». Casi siempre es la nota característica.</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-frequency-words","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 21v-6\"/><path d=\"M5 11V3\"/><path d=\"M12 21v-9\"/><path d=\"M12 8V3\"/><path d=\"M19 21v-4\"/><path d=\"M19 13V3\"/><path d=\"M2.5 15h5\"/><path d=\"M9.5 8h5\"/><path d=\"M16.5 17h5\"/></svg>","badgeClass":"badge-peach","title":"Medios, mordiente y aire","subtitle":"Cómo hablan los técnicos de sonido de las frecuencias – y qué significan las bandas de los ejercicios de producción","tag":"Producción y mezcla","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Escuchar frecuencias</span>
        <h2>Un mapa de 20 Hz a 20 kHz</h2>
        <p class="article-lead">
          En el estudio casi nadie dice: «Sube 3 dB en 2,5 kHz, por favor». Lo que se oye es: «A la guitarra le falta mordiente», «La mezcla está embarrada» o «Dale algo de aire a la voz». Detrás de estas imágenes hay rangos de frecuencia bastante precisos. Si los conoces, entiendes al instante los consejos de mezcla – y ubicas más rápido las bandas en los ejercicios de producción.
        </p>

        <p>
          Nuestro oído percibe aproximadamente de 20 Hz a 20 kHz, y el límite superior baja con la edad. Como percibimos la altura por proporciones y no de forma lineal, cada duplicación de la frecuencia es una octava: 63 → 125 → 250 → 500 Hz son pasos iguales para tu oído, aunque los números salten cada vez más.
        </p>

        <div class="article-highlight-box">
          <h4>Prueba auditiva: un recorrido por el espectro</h4>
          <p>Un tono sinusoidal sube a grandes pasos de 63 Hz a 12 kHz. Para los extremos graves y agudos necesitas buenos auriculares – los altavoces del móvil apenas los reproducen. ¡Empieza con volumen bajo!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Barrido sinusoidal 63 Hz → 12 kHz</button>
        </div>

        <h3>Las bandas y sus apodos</h3>
        <p>Cada botón reproduce ruido rosa, primero neutro y luego con un fuerte realce en esa banda – igual que en el ejercicio de ecualización. Fíjate en qué cambia y busca tu propia palabra para describirlo.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Graves: base y pegada</h5>
            <p>Aquí viven el bombo, el bajo y las fundamentales de los instrumentos graves. Los subgraves se sienten más en el cuerpo de lo que se oyen. Demasiado: retumbante. Demasiado poco: delgado y sin fuerza.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Medios-graves: calidez o barro</h5>
            <p>Casi todos los instrumentos tienen energía aquí, así que esta zona se acumula rápido. Un poco suena cálido y lleno; demasiado suena embarrado o «de cartón». Es donde más se recorta al mezclar.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Medios: cuerpo y núcleo</h5>
            <p>El centro de la guitarra, el piano y la voz. Demasiado suena nasal, metálico o a teléfono; demasiado poco, hueco. Aquí se decide si un instrumento sigue siendo reconocible.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Presencia: mordiente y claridad</h5>
            <p>Aquí nuestro oído es más sensible. Un pequeño realce adelanta la voz y la guitarra y hace claras las consonantes. Demasiado se vuelve enseguida duro, agresivo y cansado.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Agudos: brillo y aire</h5>
            <p>Hacia 6–8 kHz están las eses y los platillos (demasiado: afilado y siseante); por encima, el brillo y el «aire» que hace sonar una mezcla abierta y de calidad.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>¿Por qué palabras en vez de números?</h3>
        <p>
          Los números son precisos; las palabras describen lo que oyes. Además, cada valor de frecuencia es en realidad una zona: un ecualizador ancho (como en el nivel 1 del ejercicio de ecualización) actúa sobre casi una octava, uno quirúrgico (nivel 3) solo sobre una franja estrecha. Una palabra como «mordiente» designa, por tanto, un barrio, no un punto exacto.
        </p>
        <div class="k-song-ref">
          <strong>Truco profesional «boost &amp; sweep»:</strong> Los técnicos realzan con fuerza una banda estrecha y la desplazan despacio por el espectro hasta que el problema salta al oído. Justo ahí recortan. El ejercicio de ecualización entrena esta escucha.
        </div>

        <h3>Protege tus oídos</h3>
        <p>
          El entrenamiento de frecuencias funciona mejor a bajo volumen. Con volumen alto, graves y agudos resaltan más, y el oído se cansa rápido. Ajusta el volumen para poder mantener una conversación normal al lado y haz una pausa tras 20–30 minutos.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Ir a la referencia de producción →</button>
        </div>
      </div>
    `},{"id":"art-temperament","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.5 2.5v8a3.5 3.5 0 0 0 7 0v-8\"/><path d=\"M12 14v7.5\"/><path d=\"M9.5 21.5h5\"/><path d=\"M18.5 5.5c1 1.2 1 3 0 4.2\"/><path d=\"M20.8 3.8c2 2.2 2 5.4 0 7.6\"/></svg>","badgeClass":"badge-sage","title":"¿Por qué el piano está desafinado a propósito?","subtitle":"Afinación justa y temperamento igual, la coma pitagórica y qué significa «Sweetened» en el afinador","tag":"Afinación y acústica","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Afinación y acústica</span>
        <h2>Un compromiso que oyes todos los días</h2>
        <p class="article-lead">
          En sentido estricto, un piano recién afinado está ligeramente desafinado en casi todos los intervalos – y es totalmente intencionado. Es la única forma de tocar en las 24 tonalidades mayores y menores en el mismo teclado. Detrás hay un problema matemático que ocupa a los músicos desde hace más de 2.000 años.
        </p>

        <h3>Intervalos puros: proporciones sencillas</h3>
        <p>
          Cuando dos notas suenan especialmente tranquilas juntas, sus frecuencias forman una proporción sencilla: octava <strong>2 : 1</strong>, quinta <strong>3 : 2</strong>, tercera mayor <strong>5 : 4</strong>. Sus armónicos coinciden entonces exactamente y nada bate.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">Ir a «Consonancia y disonancia» →</button>
        </div>

        <h3>El problema: doce quintas no cuadran</h3>
        <p>
          Apila doce quintas puras (Do – Sol – Re – La – Mi – …) y llegarás de nuevo a Do, siete octavas más arriba. En teoría. En realidad, la torre de quintas es un poquito demasiado alta: (3/2)¹² da unos 129,75, pero siete octavas son exactamente 2⁷ = 128. Esta diferencia de unos 23,5 cents – casi un cuarto de semitono – se llama <strong>coma pitagórica</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Prueba auditiva: la coma</h4>
          <p>Primero el Do normal, luego ambos a la vez: el Do al final de doce quintas puras (devuelto a la octava inicial) junto con el original. Esa ondulación es la diferencia que tiene que desaparecer en algún lugar del sistema.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Do original</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ Do de quintas + Do original</button>
          </div>
        </div>

        <h3>La solución: todos los semitonos iguales</h3>
        <p>El <strong>temperamento igual</strong> reparte la coma de forma justa entre las doce quintas. Cada semitono tiene exactamente el mismo tamaño (100 cents). Las consecuencias:</p>
        <ul class="article-steps-list">
          <li><strong>Quintas:</strong> apenas 2 cents demasiado pequeñas – prácticamente puras. Como mucho oyes un batido lento.</li>
          <li><strong>Terceras mayores:</strong> unos 14 cents demasiado grandes. Si escuchas con atención, notas un temblor rápido en el sonido.</li>
          <li><strong>A cambio:</strong> todas las tonalidades suenan igual de bien, y modular o transponer no tiene límites.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Prueba auditiva: justa frente a temperada</h4>
          <p>Fíjate en el aleteo rápido de la tercera temperada – en la tercera pura el sonido se queda quieto. En las quintas la diferencia es mucho menor.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Tercera mayor pura (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Tercera mayor temperada</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Quinta pura (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Quinta temperada</button>
          </div>
        </div>

        <h3>Una mirada a la historia</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Pitagórica (Edad Media)</h5>
            <p>Quintas puras, pero terceras muy tensas – adecuado para una música basada sobre todo en quintas y octavas.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Mesotónica (Renacimiento y Barroco temprano)</h5>
            <p>Terceras mayores puras, pero una «quinta del lobo» inutilizable. Las tonalidades lejanas sonaban mal y se evitaban.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Bien temperada e igual</h5>
            <p><em>El clave bien temperado</em> de Bach (1722) demostró que se puede tocar en las 24 tonalidades – aún con ligeras diferencias de color. El temperamento totalmente igual se impuso en el siglo XIX y hoy es el estándar.</p>
          </div>
        </div>

        <h3>Qué tiene que ver con el afinador</h3>
        <ul class="article-steps-list">
          <li><strong>Igual:</strong> el ajuste predeterminado. Cada cuerda se afina a su altura en temperamento igual.</li>
          <li><strong>Sweetened (guitarra, en «Entonación»):</strong> Los trastes están colocados para el temperamento igual, pero al pisar, la tensión de la cuerda y la presión del dedo suben ligeramente muchas notas. Por eso la afinación Sweetened baja la mayoría de las cuerdas entre 0,5 y algo más de 2 cents, con la cuerda Si como referencia. Los acordes abiertos en primera posición suenan así más redondos.</li>
          <li><strong>Railsback (piano, en «Estiramiento»):</strong> Las cuerdas del piano son rígidas y sus armónicos quedan algo altos. Por eso los afinadores estiran las octavas: los graves más bajos, los agudos más altos – hasta 30 cents en los extremos. La curva lleva el nombre del físico O. L. Railsback.</li>
          <li><strong>Diapasón:</strong> 440 Hz para el La es el estándar internacional. Muchas orquestas afinan algo más alto, a 442 o 443 Hz, y los conjuntos barrocos a menudo más bajo, a 415 Hz. En el afinador ajustas el valor con el control del La.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Abrir el afinador →</button>
        </div>
      </div>
    `},{"id":"art-jazz-voicings","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 19h18M3 12h18M3 5h18\"/><circle cx=\"7\" cy=\"19\" r=\"2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"currentColor\"/><circle cx=\"17\" cy=\"5\" r=\"2\" fill=\"currentColor\"/></svg>","badgeClass":"badge-peach","title":"Escuchar voicings de jazz","subtitle":"Cómo la tercera y la séptima moldean el sonido y cuándo importa la quinta","tag":"Armonía de jazz","render":() => `
      <div class="article-body">
        <h2>Un acorde, dos voicings</h2>
        <p class="article-lead">Un voicing es la forma en que se reparten las notas de un acorde entre las voces. Escucha C7 dos veces. La fundamental Do permanece en el bajo. ¿Qué nota sube?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 cerrado</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 abierto</button>
          <p>La tercera, Mi, salta una octava hacia arriba. Ahora la séptima menor queda debajo de la tercera. Esta nota (Si♭) se llama B♭ en notación internacional y B en notación alemana.</p>
        </div>
        <h3>Lo que puedes omitir</h3>
        <p>Ambos ejemplos prescinden de la quinta, Sol. Sobre Do, la tercera mayor y la séptima menor ya identifican a C7. Sube la séptima un semitono para obtener Cmaj7. Añade Re, la novena mayor, para formar Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 sin quinta</button>
        <h3>Cuando un semitono decide</h3>
        <p>Los dos acordes siguientes comparten la misma fundamental, tercera menor y séptima menor. Sigue la pista a la quinta, Sol, entre las demás notas. En el segundo ejemplo baja un semitono.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>Esa quinta disminuida es la que hace audible el acorde semidisminuido.</p>
        </div>
        <p>Para practicar más con maj9, 7♭9 y 7♯9, prueba el nivel 4 de «Acordes (simultáneos)».</p>
      </div>`},{"id":"art-jazz-progressions","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 8h4m3 4h4m3 4h4M3 14h4m3 4h4m3 4h4M3 2h4m3 4h4m3 4h4\"/></svg>","badgeClass":"badge-sage","title":"Escuchar progresiones de jazz","subtitle":"Del ii–V–I a los turnarounds y la sustitución de tritono","tag":"Armonía de jazz","render":() => `
      <div class="article-body">
        <h2>Dos caminos hacia Do mayor</h2>
        <p class="article-lead">Sigue el bajo. ¿Empieza en D o en F? Ambas progresiones pasan por G7 y vuelven a la tónica Cmaj7. Estos ejemplos suenan directamente. En el ejercicio oyes primero la tónica para orientarte.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 se construye sobre el segundo grado. Llamamos ii7–V7–Imaj7 simplemente ii–V–I. El F de Dm7 se mantiene en G7 y luego baja un semitono hasta E. En el segundo ejemplo, el bajo empieza en el cuarto grado.</p>
        </div>
        <h3>En menor</h3>
        <p>Sobre D ahora oyes F, A♭ y C. La quinta disminuida A♭ convierte Dm7 en un acorde semidisminuido (iiø7). Compáralo con Fm7 (iv7). Aquí G7 resuelve en una tríada simple de Do menor.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>Un turnaround te lleva de vuelta al principio</h3>
        <p>Escucha la progresión dos veces seguidas. El final abierto en G7 vuelve a tirar hacia Cmaj7. En el segundo ejemplo, la tercera de Am7 sube de C a C♯. Así vi7 se convierte en la dominante secundaria A7 (VI7), que empuja hacia Dm7.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Sustitución de tritono</h3>
        <p>Sustituye G7 por D♭7 (♭II7). Sus fundamentales G y D♭ están separadas por un tritono. Las dos notas guía de G7, B y F, siguen sonando. En D♭7 escribimos B como C♭. La tercera y la séptima intercambian sus papeles. El bajo desciende dos semitonos desde D pasando por D♭ hasta C.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – D♭7 – Cmaj7</button>
      </div>`},{"id":"art-jazz-phrasing","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V6l10-2v12\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"16\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"Fraseo de jazz y swing","subtitle":"Notas del acorde, aproximaciones cromáticas, síncopas y corcheas rectas frente a swing","tag":"Jazz y melodía","render":() => `
      <div class="article-body">
        <h2>Notas del acorde y notas objetivo</h2>
        <p class="article-lead">Una línea de jazz rara vez vaga al azar por la escala. Apunta a puntos de apoyo claros de la armonía, sobre todo la tercera y la séptima. Cuando un motivo sobre Cmaj7 aterriza en la séptima mayor B, oyes al instante ese color inconfundible del jazz.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Motivo sobre Cmaj7 (nota objetivo B)</button>
          <p>Fíjate primero en la nota inicial y luego escucha en qué nota del acorde reposa la frase.</p>
        </div>
        <h3>Aproximaciones cromáticas y síncopas</h3>
        <p>Para conducir con más empuje hacia una nota objetivo, suele colocarse justo antes un semitono ajeno a la escala, como F♯ hacia G o E♭ hacia E. Al mismo tiempo, las frases de jazz acentúan las partes débiles («y») y las ligan sobre el pulso siguiente. Estas síncopas dan impulso a la melodía.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Síncopa y aproximación cromática</button>
        <h3>Fraseo sobre ii–V–I</h3>
        <p>Sobre Dm7 – G7 – Cmaj7, las notas guía se enlazan por semitono: el F (séptima de G7) resuelve suavemente hacia el E (tercera de Cmaj7). Seguir los cambios armónicos durante el dictado hace mucho más fácil oír estas notas objetivo.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Frase recta sobre ii–V–I</button>
        <h3>Corcheas rectas frente a swing: misma notación, distinta interpretación</h3>
        <p>En la notación de jazz, las corcheas con swing casi siempre se escriben como corcheas rectas normales. La sensación largo–corto surge al tocar dentro de cada pulso, mientras que silencios, ligaduras, barras de compás y acompañamiento se mantienen métricamente estables.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Misma frase: recta</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Misma frase: swing</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Solo melodía swing</button>
          <p><strong>Nota práctica:</strong> la proporción 2:1 usada aquí (como un tresillo de negra y corchea) es un modelo simplificado de entrenamiento auditivo. En el jazz real el swing nunca es una rejilla rígida: según el tempo, el estilo y el fraseo puede sonar más ligero, más marcado o más recto. En el dictado escribes siempre las mismas corcheas.</p>
        </div>
      </div>`},{"id":"art-enharmonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.5 5v14M9.5 4v14M3 10l9-2M3 15.5l9-2\"/><path d=\"M16 3.5V19c3-1.6 5-3.6 5-5.7 0-2.6-3.2-2.9-5-.6\"/></svg>","badgeClass":"badge-lilac","title":"Enarmonía: ¿es Fa♯ lo mismo que Sol♭?","subtitle":"Una tecla, dos nombres: por qué la escritura revela adónde quiere ir una nota","tag":"Armonía y notación","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Armonía y notación</span>
        <h2>Una tecla, dos nombres</h2>
        <p class="article-lead">
          Entre Fa y Sol, el piano tiene una sola tecla negra. Unas veces se llama Fa♯ y otras Sol♭. Las notas que suenan igual pero se escriben de forma distinta se llaman <strong>enarmónicas</strong>. Sustituir un nombre por el otro se llama <strong>cambio enarmónico</strong>.
        </p>

        <h3>Estas notas comparten tecla</h3>
        <ul class="article-steps-list">
          <li><strong>Teclas negras:</strong> Do♯ = Re♭, Re♯ = Mi♭, Fa♯ = Sol♭, Sol♯ = La♭, La♯ = Si♭. En alemán, Si♭ se llama simplemente B.</li>
          <li><strong>Teclas blancas:</strong> Mi♯ = Fa, Fa♭ = Mi, Si♯ = Do, Do♭ = Si. Así que las teclas blancas también pueden llevar una alteración.</li>
          <li><strong>Alteraciones dobles:</strong> Fa doble sostenido = Sol, Si doble bemol = La.</li>
        </ul>

        <h3>Por qué no basta con un nombre</h3>
        <p>
          Las escalas mayores y menores usan cada nombre de nota exactamente una vez. Por eso Re mayor se escribe Re – Mi – <strong>Fa♯</strong> – Sol – La – Si – Do♯. Con Sol♭, la escala tendría dos Sol distintos y ningún Fa. En Re♭ mayor ocurre lo contrario: Re♭ – Mi♭ – Fa – <strong>Sol♭</strong> – La♭ – Si♭ – Do. Aquí sería Fa♯ el que rompería el orden.
        </p>
        <p>
          Lo mismo vale para los acordes. Las tríadas se construyen por terceras, es decir, con un nombre de nota sí y otro no. Do menor se escribe Do – Mi♭ – Sol. Do – Re♯ – Sol suena igual en el piano, pero ya no parece una tríada.
        </p>

        <h3>La escritura muestra la dirección</h3>
        <p>
          Un sostenido suele apuntar hacia arriba y un bemol, hacia abajo: Sol♯ tiende a La, La♭ a Sol. Escucha primero la tecla sola y luego en dos contextos.
        </p>
        <div class="article-highlight-box">
          <h4>Prueba auditiva: ¿Sol♯ o La♭?</h4>
          <p>El acorde central contiene las dos veces la misma tecla. En La menor es la tercera de Mi7 y sube a La como nota sensible. En Do mayor es la tercera de Fa menor y baja a Sol.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ Solo la nota</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ Como Sol♯: Lam – Mi7 – Lam</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ Como La♭: Do – Fam – Do</button>
          </div>
        </div>
        <p>
          Los intervalos cambian de nombre del mismo modo. Fa – La♭ es una <strong>tercera menor</strong>, Fa – Sol♯ una <strong>segunda aumentada</strong>. Ambas abarcan tres semitonos. El oído decide según el contexto y la partitura deja constancia de esa decisión.
        </p>

        <h3>Un tritono, dos destinos</h3>
        <p>
          Con el tritono la cosa se pone especialmente interesante. Las teclas Si y Fa forman parte de Sol7 y, escritas como Do♭ y Fa, también de Re♭7. Los dos acordes comparten su núcleo más tenso y, aun así, resuelven en tonalidades muy distintas.
        </p>
        <div class="article-highlight-box">
          <h4>Prueba auditiva: la misma tensión, dos resoluciones</h4>
          <p>Si – Fa es una quinta disminuida y se cierra hacia Do – Mi. Do♭ – Fa es una cuarta aumentada y se abre hacia Si♭ – Sol♭.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ Solo el tritono</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ Sol7 → Do</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ Re♭7 → Sol♭</button>
          </div>
        </div>
        <p>
          En composición se aprovecha esta ambigüedad para pasar por sorpresa a tonalidades lejanas. Esto se llama <strong>modulación enarmónica</strong>. En el jazz es habitual cambiar Sol7 directamente por Re♭7, lo que se conoce como <strong>sustitución tritonal</strong>.
        </p>

        <h3>Las tonalidades también tienen dobles</h3>
        <p>
          Fa♯ mayor (6 ♯) y Sol♭ mayor (6 ♭) usan las mismas teclas y se encuentran en la parte inferior del círculo de quintas. En otras parejas suele ganar la escritura con menos alteraciones: Re♭ mayor (5 ♭) en vez de Do♯ mayor (7 ♯), Si mayor (5 ♯) en vez de Do♭ mayor (7 ♭).
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Ir al círculo de quintas →</button>
        </div>

        <h3>¿De verdad suenan siempre igual?</h3>
        <p>
          En el piano y el teclado sí, porque el temperamento igual da el mismo tamaño a todos los semitonos. En la afinación justa, no: sube dos terceras mayores puras desde Do y llegarás a un Sol♯. La♭ está una tercera mayor pura por debajo del Do superior y suena unos 41 cents más alto, casi medio semitono.
        </p>
        <div class="article-highlight-box">
          <h4>Prueba auditiva: Sol♯ puro frente a La♭ puro</h4>
          <p>Compara primero las notas por separado. Juntas chocan con claridad.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ Sol♯ puro</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ La♭ puro</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ Las dos juntas</button>
          </div>
        </div>
        <p>
          Por eso algunos órganos y clavecines del Renacimiento y del Barroco tenían teclas negras partidas. Quienes cantan o tocan un instrumento de cuerda frotada siguen adaptando hoy la afinación al contexto. En las melodías, una sensible como Sol♯ a menudo se acerca aún más a su meta y acaba más alta que La♭.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">Ir al artículo sobre la afinación →</button>
        </div>

        <h3>Cómo encontrar la escritura correcta</h3>
        <ul class="article-steps-list">
          <li><strong>Comprueba la tonalidad:</strong> Si la nota pertenece a la escala, usa la alteración de la escala.</li>
          <li><strong>Comprueba el acorde:</strong> Escribe las tríadas y los acordes de séptima de modo que se apilen por terceras.</li>
          <li><strong>Comprueba la dirección:</strong> Las notas de paso cromáticas suelen escribirse con ♯ al subir (Fa – Fa♯ – Sol) y con ♭ al bajar (Sol – Sol♭ – Fa).</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">Ver las alteraciones en el pentagrama →</button>
        </div>
      </div>
    `},{"id":"art-check-tabs","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 5h18M3 10h18M3 15h6M3 20h6\"/><path d=\"m12.5 17.5 3 3 5.5-6\"/></svg>","badgeClass":"badge-peach","title":"¿Es correcta esta tablatura?","subtitle":"Cinco pasos para comprobar de oído si los números son correctos","tag":"Práctica","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Práctica</span>
        <h2>¿Es correcta esta tablatura?</h2>
        <p class="article-lead">Las tablaturas de internet suelen escribirlas aficionados de oído. Algunas son muy precisas, otras tienen números equivocados. Con cinco pasos sabrás si puedes fiarte de una tablatura.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Nuestro ejemplo</h4>
          <p>Así aparece el riff en la tablatura. Al tocarlo, suena distinto en un punto. ¿Lo encuentras antes de seguir leyendo?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Escrito</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Tocado</span></button>
          </div>
        </div>

        <h3>1. Aclarar la afinación y la cejilla</h3>
        <p>Mira primero el principio de la tablatura. Allí suelen indicarse la afinación y el traste de la cejilla. Si <strong>todo suena igual de alto o igual de bajo de más</strong>, los números seguramente son correctos y solo falta la cejilla o la afinación.</p>
        <div class="article-highlight-box tab-example">
          <h4>Las mismas posiciones, con y sin cejilla</h4>
          <p>Con la cejilla en el traste 2, todo el riff suena un tono más agudo.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Sin cejilla</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Cejilla en el traste 2</span></button>
          </div>
        </div>

        <h3>2. Comparar la primera nota</h3>
        <p>Toca solo la primera nota y cántala. Luego escucha el principio de la grabación. ¿Es la misma nota? Solo vale la pena revisar el resto si el comienzo es correcto.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">Primera nota</span></button>
        </div>

        <h3>3. Seguir la melodía</h3>
        <p>Tararea la melodía y recorre la tablatura con el dedo. Si tu dedo pasa a una cuerda más aguda o a un traste más alto, la melodía suele subir. Cuidado al cambiar de cuerda: el traste 5 de la cuerda A suena igual que la cuerda D al aire.</p>

        <h3>4. Marcar el ritmo</h3>
        <p>En muchas tablaturas de internet falta el ritmo. Márcalo con golpecitos junto a la grabación y di los números en voz alta. Así notas qué notas son cortas.</p>
        <div class="article-highlight-box tab-example">
          <h4>Los mismos números, otro ritmo</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Nuestro riff</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Otro ritmo</span></button>
          </div>
        </div>

        <h3>5. Revisar uno a uno los puntos dudosos</h3>
        <p>Si algo suena mal, toca solo esa nota y la anterior. Después prueba un traste más arriba y uno más abajo. A menudo es solo un traste o la cuerda de al lado.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>La solución</h4>
          <p>La tercera nota era incorrecta: la tablatura indicaba el traste 2 de la cuerda A, pero se toca el traste 3.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Escrito</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Tocado</span></button>
          </div>
        </div>

        <h3>Tu posición también puede ser distinta</h3>
        <p>La misma nota suele estar en varios lugares. Si alguien en un vídeo toca en otro sitio que la tablatura, ambos pueden tener razón. Lo que cuenta es lo que oyes.</p>

        <div class="article-highlight-box">
          <h4>Las tablaturas son más antiguas de lo que crees</h4>
          <p>Hace más de 500 años, los laudistas ya escribían en tablatura. En 1507 se publicaron en Venecia los primeros libros de laúd impresos, de Francesco Spinacino. En Italia, la cuerda más aguda solía estar entonces <strong>abajo</strong>. En Francia se usaban <strong>letras</strong> en lugar de números: a para la cuerda al aire, b para el traste 1. En 1536, el español Luis de Milán escribió números y puso la cuerda más aguda arriba, como hoy.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Teoría: Tablatura →</button>
        </div>
      </div>
    `},{"id":"art-piano-comping","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M9 13v7M15 13v7\"/><path d=\"M7.5 4v9h3V4M13.5 4v9h3V4\"/></svg>","badgeClass":"badge-sage","title":"Piano: de la hoja de acordes a la canción","subtitle":"Por qué el bajo a la izquierda y la tríada a la derecha aún no suenan como la canción","tag":"Práctica de piano","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Práctica</span>
        <h2>De la hoja de acordes a la canción</h2>
        <p class="article-lead">Ya te sabes los acordes. Tocas el bajo con la izquierda y la tríada con la derecha, y aun así no suena como la canción. El problema no son tus posiciones. La hoja de acordes se deja casi todo lo que oyes en la grabación.</p>
        <p>Faltan el camino del bajo, la disposición de las notas, el ritmo, los rellenos y el desarrollo. Aquí se añaden uno tras otro, capa a capa, siempre con los mismos cuatro acordes.</p>
        <div class="article-highlight-box comping-example">
          <h4>Las dos veces la hoja dice C, G, Am, F</h4>
          <p>Escucha primero las dos versiones. En el esquema, cada fila es una tecla, de aguda a grave, y las casillas muestran cuándo suena. Toca un acorde para oír solo ese compás.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Como en la hoja</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Como en la canción</span></button>
          </div>
        </div>
        <h3>1. Primero escucha: ¿quién toca qué?</h3>
        <p>En la grabación suele tocar una banda entera y tú tienes dos manos. No intentes copiarlo todo: traduce lo más importante.</p>
        <ul class="article-steps-list">
          <li><strong>El bajo y el bombo</strong> pasan a la mano izquierda.</li>
          <li><strong>La caja o las palmas</strong> se convierten en acentos de la derecha, casi siempre en 2 y 4.</li>
          <li><strong>El charles o la guitarra</strong> se convierten en notas suaves entre los tiempos, a menudo con el pulgar.</li>
          <li><strong>Las cuerdas y los colchones</strong> se convierten en notas largas y pedal.</li>
          <li><strong>El riff que todo el mundo reconoce</strong> va arriba, en la mano derecha.</li>
          <li><strong>La voz</strong> no la tocas. Le dejas espacio.</li>
        </ul>
        <p>Escucha el estribillo tres veces: una solo el bajo, otra solo la batería y otra lo que tararearías. De ahí elige <strong>una línea de bajo, un ritmo y un rasgo distintivo</strong>. Rara vez hace falta más.</p>
        <h3>2. Izquierda: el bajo va hacia algún sitio</h3>
        <p>Si solo pones la fundamental en el 1, quedan cuatro acordes sueltos. En una canción, el bajo toca una línea que los une. Hay tres recursos para lograrlo:</p>
        <ul class="article-steps-list">
          <li><strong>Tomar el ritmo del bombo.</strong> Uno muy común es 1, «2 y», 3.</li>
          <li><strong>Caminar en vez de saltar.</strong> Pon un Si (B) en el bajo del acorde de G y la línea baja Do, Si, La. En la hoja se escribe G/B.</li>
          <li><strong>Tocar una nota de enlace justo antes del cambio.</strong> Aquí un Sol (G) lleva de La a Fa y, más tarde, de Fa de vuelta a Do.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>De la fundamental a la línea</h4>
          <p>La derecha sigue igual. Solo cambia la mano izquierda.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Solo fundamentales</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Línea de bajo</span></button>
          </div>
        </div>
        <h3>3. Derecha: sonoridad en vez de tríadas</h3>
        <p>En las canciones pop, la tríada pura se oye menos de lo que sugiere la hoja. Tres cosas marcan la diferencia:</p>
        <ul class="article-steps-list">
          <li><strong>Una nota se queda quieta.</strong> Aquí el Sol (G) encaja en los cuatro acordes. Convierte Am en Am7 y, sin su tercera, La, el acorde de F suena abierto y amplio (Fsus2).</li>
          <li><strong>Las notas repetidas se quitan.</strong> Si el Si ya está en el bajo, no hace falta repetirlo en la derecha.</li>
          <li><strong>La nota más alta es la que más cuenta.</strong> Se oye como una pequeña melodía, aquí Do, Re, Do, Do. Si choca con la voz, busca otra posición.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>¿Tríada o sonido abierto?</h4>
          <p>La línea de bajo es la misma. En la derecha solo se mueve lo que tiene que moverse.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Tríadas</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Sonido abierto</span></button>
          </div>
        </div>
        <h3>4. Las dos manos tocan un mismo groove</h3>
        <p>Aquí es donde más se suele atascar la gente. Muchos practican la derecha y la izquierda por separado y luego las juntan. Pero el groove solo surge <strong>entre</strong> las manos. Por eso, divide la derecha: las notas de arriba van en los tiempos y el pulgar toca suave entre medias. Junto con el bajo salen corcheas continuas, como en un charles.</p>
        <p>Primero golpéalo en la mesa y di: «juntas, pulgar, arriba, juntas, juntas, pulgar, arriba, pulgar». Añade las teclas solo cuando salga fluido.</p>
        <div class="article-highlight-box comping-example">
          <h4>¿Mantenido o con groove?</h4>
          <p>Las mismas notas, solo que repartidas de otra forma en el compás.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Acordes mantenidos</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Con groove</span></button>
          </div>
        </div>
        <h3>5. El acorde llega antes de lo que crees</h3>
        <p>En muchas canciones pop, el acorde no cambia en el 1, sino ya en «4 y». El bajo, en cambio, sigue cayendo en el 1. Ese pequeño desplazamiento da empuje, y sin él una canción puede sonar rígida. En el esquema, el contorno discontinuo marca una nota que aún se mantiene del compás anterior.</p>
        <div class="article-highlight-box comping-example">
          <h4>¿En el 1 o adelantado?</h4>
          <p>Fíjate en el paso de un compás a otro. Practica el adelanto primero en un solo sitio, por ejemplo antes del F.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Cambio en el 1</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Adelantado</span></button>
          </div>
        </div>
        <h3>6. Tocar en los huecos</h3>
        <p>Cuando nadie canta, el piano puede responder. Bastan de tres a cinco notas, y la última lleva al siguiente acorde. En Do mayor, <strong>Do, Re, Mi, Sol y La</strong> encajan sobre los cuatro acordes. Si la canción tiene un riff conocido, úsalo en lugar de un relleno propio. Dice qué canción suena más rápido que cualquier acorde bonito.</p>
        <div class="article-highlight-box comping-example">
          <h4>El cuarto compás responde</h4>
          <p>El esquema muestra el compás con el relleno.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Sin relleno</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Con relleno</span></button>
          </div>
        </div>
        <h3>7. Estrofa y estribillo no son iguales</h3>
        <p>Muchas veces los mismos acordes se repiten durante toda la canción. Si aun así avanza, es por cuatro controles: cuántas notas, a qué altura, a qué volumen y cuánto se mueve el bajo.</p>
        <ul class="article-steps-list">
          <li><strong>Intro:</strong> el riff o solo las notas de arriba.</li>
          <li><strong>Estrofa:</strong> bajo largo, pocas notas, mucho espacio para la letra.</li>
          <li><strong>Antes del estribillo:</strong> entra el groove y sube el volumen. O dejas un tiempo de silencio.</li>
          <li><strong>Estribillo:</strong> octavas en la izquierda (notas sueltas si tu mano es pequeña), acordes llenos en la derecha, acentos en 2 y 4.</li>
          <li><strong>Última estrofa o puente:</strong> otra vez casi nada. Así el último estribillo luce de verdad.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Cuatro compases de estrofa, cuatro de estribillo</h4>
          <p>Las dos partes tienen los mismos acordes y el mismo tempo.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Estrofa y luego estribillo</span></button>
          </div>
        </div>
        <h3>8. ¿De qué tipo es tu canción?</h3>
        <p>No todas las canciones se mecen en corcheas. Conserva la línea de bajo y la posición y cambia solo el ritmo. Las canciones citadas representan una forma de tocar. Los ejemplos son pequeños patrones propios.</p>
        <div class="article-highlight-box comping-example">
          <h4>Semicorcheas arpegiadas</h4>
          <p>Oyes un fluir uniforme, como en «Someone Like You» de Adele. La derecha alterna abajo, arriba, medio, arriba sobre un bajo largo. Solo se acentúa la primera nota de cada grupo de cuatro.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Semicorcheas arpegiadas</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Tres, tres, dos</h4>
          <p>Oyes un patrón que gira y tira contra el pulso, como en «Clocks» de Coldplay. Divide ocho corcheas en 3 + 3 + 2 y acentúa cada vez la nota más alta. El pie sigue marcando negras regulares.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Tres, tres, dos</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Balada en seis por ocho</h4>
          <p>Puedes contar «1 2 3 4 5 6» y te meces en 1 y 4, como en «Hallelujah» de Leonard Cohen. El bajo cae en 1 y 4, y la derecha sube por el acorde y vuelve a bajar.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Balada en seis por ocho</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Canción de guitarra</h4>
          <p>En el original suena sobre todo una guitarra. Traslada su rasgueo en vez de mantener tríadas. Uno muy extendido es «abajo, abajo arriba, arriba abajo arriba»: derecha en 1, 2, «2 y», «3 y», 4, «4 y». En el 3 no hay golpe, así que lo pone la mano izquierda.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Canción de guitarra</span></button>
          </div>
        </div>
        <h3>Cómo abordar una canción nueva</h3>
        <ol class="article-steps-list">
          <li><strong>Escuchar:</strong> el estribillo tres veces, como antes. Apunta en la hoja dónde toca el bajo y si el acorde cambia en el 1 o antes.</li>
          <li><strong>Bajo:</strong> toca solo la línea de bajo y tararea la melodía.</li>
          <li><strong>Posición:</strong> busca la nota que puede quedarse quieta y apunta las notas más altas.</li>
          <li><strong>Groove:</strong> repítelo en bucle con solo dos acordes, despacio, hasta que puedas hablar mientras tocas.</li>
          <li><strong>Canción:</strong> tócala entera de un tirón. Después aligera la estrofa y añade al final el riff y los rellenos.</li>
        </ol>
        <h3>Cuando te atascas</h3>
        <ul class="article-steps-list">
          <li><strong>Es demasiado a la vez:</strong> quita capas en este orden: rellenos, adelantos, pulgar. El bajo se queda.</li>
          <li><strong>El groove tropieza en el cambio:</strong> practica solo la unión, el último tiempo de un compás y el primero del siguiente.</li>
          <li><strong>Suena rígido:</strong> revisa los volúmenes. El bajo y las notas de arriba llevan el sonido, el pulgar apenas se intuye.</li>
          <li><strong>Suena turbio:</strong> levanta el pedal con cada nueva nota del bajo y vuelve a pisarlo justo después. Y en la zona grave toca con la izquierda notas sueltas, quintas u octavas en lugar de tríadas cerradas.</li>
          <li><strong>Al cantar se viene todo abajo:</strong> retrocede una capa hasta que las dos cosas funcionen juntas.</li>
          <li><strong>Nadie canta:</strong> toca la melodía arriba con la derecha y, debajo, una o dos notas del acorde en los tiempos. La izquierda se encarga de las notas intermedias.</li>
          <li><strong>Aun así suena mal:</strong> fíate más de tu oído que de la hoja. Las hojas de acordes de internet suelen omitir notas del bajo y cambios rápidos.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Herramienta: Teclado →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Teoría: Cantar y tocar →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Artículo: El fenómeno de los 4 acordes →</button>
        </div>
      </div>
    `},{"id":"art-earworms","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12a9 9 0 1 1-2.6-6.4\"/><polyline points=\"18.4 2.6 18.4 5.6 15.4 5.6\"/><circle cx=\"10.2\" cy=\"14.8\" r=\"2\"/><path d=\"M12.2 14.8V8.4l3.6 1.2\"/></svg>","badgeClass":"badge-lilac","title":"¿Por qué se nos queda pegada una canción?","subtitle":"Cómo la repetición, la expectativa y la memoria musical mantienen una melodía en bucle","tag":"Escucha y memoria","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Escucha y memoria</span>
        <h2>Un bucle infinito que tu cerebro construye solo</h2>
        <p class="article-lead">
          Escuchas de paso unos pocos compases de una canción y, horas después, esa misma frase sigue girando en tu cabeza. En psicología de la música se llama <strong>imaginería musical involuntaria</strong> y en el día a día hablamos de una <strong>canción pegadiza</strong>. Que una melodía insista así no es un fallo: es el trabajo conjunto de la <strong>repetición</strong>, la <strong>expectativa</strong> y la <strong>memoria musical</strong>.
        </p>

        <h3>1. Repetición: por qué a tu cerebro le encantan los patrones</h3>
        <p>
          Casi nunca se te queda pegada una canción entera, sino un fragmento breve: un estribillo o un motivo de dos a cuatro compases. Bloques así caben cómodamente en la memoria de trabajo y se reproducen sin esfuerzo:
        </p>
        <ul class="article-steps-list">
          <li><strong>Contorno corto y fácil de cantar:</strong> las melodías pegadizas se mueven sobre todo por intervalos pequeños y fáciles de cantar (segundas y terceras). Tu oído sigue la línea con la naturalidad de una frase hablada.</li>
          <li><strong>Un único gancho llamativo:</strong> lo demasiado plano aburre pronto; lo demasiado anguloso cuesta recordarlo. Una melodía se graba mejor cuando combina una línea tranquila por pasos con <em>un</em> salto claro o un pequeño giro rítmico.</li>
          <li><strong>Repetición con un ligero cambio:</strong> cuando el mismo motivo vuelve enseguida – un poco desplazado o terminando en otra nota –, resulta familiar al instante sin perder frescura.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Escucha y compara: ¿cuál se queda antes?</h4>
          <p>Los dos ejemplos tienen la misma tonalidad y el mismo tempo. El primero se apoya en un motivo repetido con un salto ascendente claro; el segundo vaga por saltos amplios sin repetición:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Bucle pegadizo (motivo + gancho)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Contraste: sin repetición</button>
          </div>
        </div>

        <h3>2. Expectativa: la fuerza de un bucle abierto</h3>
        <p>
          Tu cerebro nunca escucha música de forma pasiva: siempre intenta adivinar el siguiente paso. Espera el próximo pulso, el siguiente grado de la escala y, sobre todo, la resolución armónica hacia la nota de reposo (la <strong>tónica</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>Lo inacabado sigue activo:</strong> si una frase conocida se detiene en un grado tenso – como la dominante o la sensible –, el oído nota que falta el punto de llegada. De forma parecida al <strong>efecto Zeigarnik</strong> en tareas pendientes, el cerebro mantiene más presentes las ideas musicales abiertas que las cerradas.</li>
          <li><strong>Pensado para volver al principio:</strong> muchos estribillos pop y bucles de 4 acordes nunca reposan del todo en una tónica final. En lugar de cerrar, el último compás empuja directamente hacia el primero y crea un bucle continuo.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Siente el tirón: ¿abierto o resuelto?</h4>
          <p>Escucha primero la versión abierta: se detiene en la sensible <strong>Si</strong> sobre la dominante, de modo que tu cabeza casi añade sola el <strong>Do</strong> que falta. Luego escucha la misma frase llegar con calma:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Final abierto (pide continuar)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Final cerrado (llega al reposo)</button>
          </div>
        </div>

        <h3>3. Memoria musical: el bucle de escucha interior</h3>
        <p>
          Que puedas oír una melodía en tu cabeza sin altavoces se debe al <strong>bucle fonológico</strong> de la memoria de trabajo. Es el mismo cuaderno mental con el que retienes un número de teléfono repitiéndolo en silencio, solo que aquí guarda alturas, timbres y ritmos.
        </p>
        <p>
          Escucha y movimiento van de la mano: incluso cantar en silencio activa zonas motoras de la voz, la respiración y el pulso. Cuando una melodía está bien grabada en la memoria a largo plazo, reaparece justo cuando tu atención queda libre: al lavarte los dientes, pasear, ducharte o antes de dormir.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Detonantes habituales del día a día</h5>
            <p>Una palabra suelta de la letra, un ritmo parecido como unos pasos o un intermitente, un lugar conocido o simplemente una rutina tranquila con la mente en reposo.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Tu ventaja en el entrenamiento auditivo</h5>
            <p>Ese mismo bucle interior hace posible la <strong>audiación</strong>: oír por dentro intervalos, grados y melodías. Que una canción se te quede pegada demuestra que tu memoria musical ya está muy despierta.</p>
          </div>
        </div>

        <h3>4. Aprovechar una melodía pegadiza – y dejarla marchar</h3>
        <p>
          En vez de pelearte con una melodía insistente, úsala como un breve ejercicio de escucha: ¿qué salto forma el gancho? ¿La frase queda en el aire o descansa en la tónica? A menudo basta ese cambio hacia una escucha curiosa para deshacer el bucle.
        </p>
        <p>
          Si aun así la canción no se va, suelen funcionar cuatro recursos sencillos:
        </p>
        <ul class="article-steps-list">
          <li><strong>Escucharla hasta un final real:</strong> dale a tu cerebro la resolución que busca. Oír el cierre completo de la canción suele apagar la expectativa abierta.</li>
          <li><strong>Dar otra tarea a la memoria de trabajo:</strong> un pequeño pasatiempo de palabras, leer en voz alta o hacer algo de cálculo mental ocupan el mismo bucle interior y desplazan la melodía.</li>
          <li><strong>Poner otra melodía breve y resuelta:</strong> un motivo sencillo con una cadencia final clara puede sustituir el fragmento atascado.</li>
          <li><strong>No intentar expulsarla a la fuerza:</strong> obligarte a <em>no</em> pensar en una canción te hace comprobar una y otra vez si sigue ahí, y así vuelves a encenderla.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">A la referencia de melodía →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Artículo: Magnetismo musical →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Artículo: ¿Por qué vuelven mis errores? →</button>
        </div>
      </div>
    `},{"id":"art-major-mood","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-chords",{size:24}):"","badgeClass":"badge-lilac","title":"¿Por qué a veces suena triste el modo mayor?","subtitle":"Cuatro acordes, tres versiones. ¿Cómo influyen el tempo y la melodía en lo que sientes?","tag":"Modo mayor y emociones","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Experimento de escucha</span>
        <h2>¿Reencuentro o despedida?</h2>
        <p class="article-lead">Dos personas se saludan con la mano en el andén. ¿Llega el tren o se va? Escucha las dos versiones. ¿Cuál elegirías para cada escena?</p>

        <div class="article-highlight-box">
          <h3>¿Qué cambia la segunda vez?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Ágil</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Lento</button>
          </div>
        </div>

        <p>En ambas versiones oyes <strong>Do mayor, Fa mayor, Sol mayor y de nuevo Do mayor</strong>. Hasta las notas más agudas suben igual. Pero en B el tiempo entre acordes se multiplica por dos y medio. Canta la nota más aguda de cada acorde. Al llegar al tercero, ¿sientes cuánto tarda en llegar la última nota?</p>

        <h3>¿Qué te dice la palabra «mayor»?</h3>
        <p>Toca Do, Mi y Sol a la vez. Oirás la tríada de Do mayor. De Do a Mi hay una tercera mayor. Así reconoces que esta tríada es mayor. Que la música te parezca alegre, tranquila o melancólica también depende de <strong>cómo se mueven las notas</strong>.</p>

        <div class="article-highlight-box">
          <h3>Sigue la nota más aguda</h3>
          <p>Compara B y C. Las dos versiones son igual de lentas. Tararea primero una línea y luego la otra.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Ascendente</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · Descendente</button>
          </div>
        </div>

        <p>En B la voz superior sube paso a paso hasta la tónica <strong>(Sol – La – Si – Do)</strong>. En C baja <strong>(Do – La – Sol – Mi)</strong>. Las demás voces siguen igual. La bajada puede sonar como un suspiro. Quizá hasta notes cierto alivio.</p>
        <p>Pruébalo con tu voz. Di «Hasta pronto» dos veces, primero deprisa y subiendo la voz de tono, luego despacio y bajando el tono. Tal vez la segunda vez ya sientas la tristeza de la despedida. En una melodía también podemos reconocer esas inflexiones del habla.</p>
        <h3>De vuelta en el andén</h3>
        <p>Vuelve a escuchar C e imagina que por fin baja del tren la persona que esperas. Luego escucha la misma versión mientras imaginas que el tren se aleja. ¿Cambia tu impresión? La historia que imaginas también influye en lo que sientes.</p>
        <p><strong>La próxima vez que escuches una canción,</strong> describe primero qué te transmite. Después fíjate en el tempo y canta la melodía. Solo entonces comprueba si el acorde final es mayor o menor. Así podrás distinguir ambas cosas, incluso cuando la despedida suene en modo mayor.</p>
      </div>
    `},{"id":"art-missing-fundamental","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"La nota que no está","subtitle":"¿Qué oyes cuando Lauschebär quita el tono más grave?","tag":"Psicoacústica","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Experimento de escucha</span>
        <h2>¿Puedes seguir tarareando la misma nota?</h2>
        <p class="article-lead">Lauschebär ha mezclado cinco tonos puros en un solo sonido. La segunda vez quita el más grave. Escucha a un volumen moderado. Si quieres, usa auriculares.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Primero escucha, luego tararea</h3>
          <p>Escucha el sonido 1 y tararea la nota que se te queda en el oído. Ahora escucha el sonido 2. ¿Tienes que subir de tono?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ Sonido 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Sonido 2</button>
          </div>
        </div>

        <p>Quizá el segundo sonido te parezca más fino o brillante y aun así puedas seguir tarareando a la misma altura. En ese caso, lo que más cambia para ti es el <strong>timbre</strong>. Si distingues varias notas agudas, escucha la nota grave sola y vuelve a comparar.</p>

        <h3>¿Qué nota falta?</h3>
        <p>En el sonido 1, el tono más grave vibra 220 veces por segundo. Es la <strong>fundamental</strong>, un La de 220 Hz. Por encima hay cuatro <strong>armónicos</strong> de 440, 660, 880 y 1100 Hz. En el sonido 2, Lauschebär solo toca esos cuatro.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Descompón el sonido 2</h3>
          <p>Escucha primero la nota que falta. Fíjate en lo agudos que suenan los cuatro armónicos por separado. ¿Vuelves a oír el La grave cuando suenan juntos?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ 220 Hz a solas</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Armónicos uno a uno</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Armónicos juntos</button>
          </div>
        </div>

        <h3>¿De dónde sale el La grave?</h3>
        <p>Imagina cuatro ruedas con un punto rojo en el borde de cada una. Al principio todos los puntos están arriba. Mientras la primera rueda da dos vueltas, las otras dan exactamente tres, cuatro y cinco. Todos los puntos vuelven a estar arriba.</p>
        <p>Los cuatro armónicos vibran al doble, al triple, al cuádruple y al quíntuple de la frecuencia de la fundamental ausente. El patrón que forman se repite <strong>220 veces por segundo</strong>. Tu oído puede percibir una altura de 220 Hz aunque la aplicación no genere ninguna onda sinusoidal a esa frecuencia. Es el fenómeno de la <strong>fundamental ausente</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>¿Sigue sonando tan grave el La?</h3>
          <p>Compara los sonidos 2 y 3. La frecuencia más baja que se reproduce sigue siendo de 440 Hz. Los números bajo las barras indican frecuencias en hercios. Las líneas discontinuas marcan los tonos ausentes.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Sonido 2 · Cuatro armónicos
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ Sonido 3 · Solo 440 y 880 Hz
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>Quita los tonos de 660 y 1100 Hz y te quedan dos ruedas. Cuando una da una vuelta, la otra da dos. Los puntos vuelven arriba en la mitad de tiempo. El patrón se repite ahora 440 veces por segundo. Si antes oías el La grave, puede que oigas un salto de <strong>una octava hacia arriba</strong>.</p>
        <h3>El bajo en el altavoz del móvil</h3>
        <p>Quizá lo hayas notado con un altavoz pequeño. Apenas reproduce las notas más graves de una línea de bajo y aun así puedes tararearla. A menudo basta con los armónicos para seguir el movimiento del bajo.</p>
      </div>
    `},{"id":"art-song-intervals","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"¿Por qué no reconozco los intervalos en las canciones?","subtitle":"Encuentra una tercera mayor en una melodía y canta la nota que falta.","tag":"Intervalos en canciones","render":() => `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Experimento de escucha</span>
        <h2>¿Dónde está el salto?</h2>
        <p class="article-lead">Dos notas, un momento para pensar y ya sabes la respuesta. En una canción, mientras te lo piensas, la melodía ya va tres notas por delante. Prueba estas ideas para volver a encontrar ese pasaje.</p>

        <div class="article-highlight-box">
          <h3>Primero a solas, luego en la melodía</h3>
          <p>Escucha las dos notas de la flauta y tararéalas. De Do a Mi hay cuatro semitonos de subida, una <strong>tercera mayor</strong>. Ahora escucha la melodía con piano. Levanta un dedo cuando oigas ese mismo salto en la flauta.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ Solo Do y Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Flauta con piano</button>
          </div>
        </div>

        <h3>¿Por qué cuesta más?</h3>
        <p>En el ejercicio ya sabes qué dos notas comparar. En una canción primero tienes que <strong>seguir una voz</strong> y <strong>elegir dos notas consecutivas</strong> de esa voz. Si pasas de una nota grave del piano a la flauta, oirás un intervalo muy distinto.</p>
        <p>El ritmo también influye. Antes tenías tiempo de tararear el Do. En la melodía, el Mi llega apenas un cuarto de segundo después del Do. Ese Mi largo destaca mucho más. Úsalo como referencia.</p>

        <div class="article-highlight-box">
          <h3>Desde la nota larga, retrocede una nota</h3>
          <p>Escucha la flauta sin piano. Canta con ella el Mi largo del medio. Vuelve a escuchar y añade la nota corta que va justo antes.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Flauta sola</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">Mi</span><span data-pitch="D">Re</span><span class="target" data-pitch="C">Do</span><span class="target" data-pitch="E">Mi</span><span data-pitch="F">Fa</span><span data-pitch="D">Re</span><span data-pitch="C">Do</span>
          </div>
          <p>La flauta toca Mi – Re – <strong>Do – Mi</strong> – Fa – Re – Do. La tercera y la cuarta nota forman la tercera mayor que buscas.</p>
        </div>

        <h3>¿Ya oyes la nota siguiente?</h3>
        <p>Esta vez la flauta se detiene después del Do. Imagina la nota siguiente y cántala con la sílaba «la». Luego escucha la frase entera y canta con la flauta sobre el acompañamiento del piano.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ Hasta el Do</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Comprobar con piano</button>
        </div>

        <h3>¿Cómo te ayuda una canción conocida?</h3>
        <p>El inicio de una canción puede ayudarte a identificar una tercera. Pero quizá solo reconozcas el salto si el ritmo y las notas siguientes también coinciden con la canción. Canta solo las dos notas del salto. Para después de la segunda. Canta el par deprisa, luego despacio y por último desde otra nota inicial.</p>

        <div class="article-highlight-box">
          <h3>Prueba con otra nota inicial</h3>
          <p>Las dos melodías empiezan con Sol y Fa. Escucha el salto de la <strong>segunda nota a la tercera</strong>. ¿En qué melodía sube la flauta una tercera mayor desde Fa?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ Melodía A</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ Melodía B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Respuesta de la prueba</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>Melodía B.</strong> De Fa a La hay cuatro semitonos, igual que de Do a Mi. En la melodía A la flauta pasa de Fa a La♭, solo tres semitonos de subida. Es una tercera menor. Canta el Fa en ambos ejemplos y fíjate en cuánto tienes que subir después.</p>
            </div>
          </details>
        </div>

        <h3>La próxima canción que escuches</h3>
        <p>Busca una nota larga en el estribillo. Retrocede unos segundos. Canta solo la nota anterior y luego la nota larga. Repite las dos con la sílaba «la», sin la letra. Acabas de crear tu propio ejercicio de intervalos.</p>
      </div>
    `},{"id":"art-downbeat","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-rhythm",{size:24}):"","badgeClass":"badge-sage","title":"¿Dónde está el uno?","subtitle":"Entra en mitad del groove y encuentra el inicio del compás.","tag":"Pulso y compás","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Experimento de escucha</span>
        <h2>Ya sigues el pulso con el pie. ¿Cuándo dices «uno»?</h2>
        <p class="article-lead">Enciendes la radio. La banda ya está tocando y en unos segundos sigues el ritmo con el pie. Intenta decir «uno» en el momento justo. ¿Qué te indica que empieza otro compás?</p>
        <div class="article-highlight-box">
          <h3>Entra en mitad del compás</h3>
          <p>Marca con el pie los golpes agudos y regulares del charles. Sigue con el pie y da un toque con la mano solo donde creas que cae el uno. Por cada cuatro golpes del pie, da uno con la mano.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Groove A</span><span class="demo-action">Reproducir</span></button>
          <p>¿Empieza el fragmento en el primer, segundo, tercer o cuarto tiempo? Puedes volver a escucharlo antes de comprobarlo.</p>
        </div>

        <h3>Las pistas de cada instrumento</h3>
        <p>Aquí el <strong>charles</strong> marca el pulso. Sus golpes están espaciados de manera regular. En un <strong>compás de 4/4</strong> agrupas los tiempos de cuatro en cuatro. El primero de cada grupo es el uno.</p>
        <p>La <strong>caja</strong> suena como una palmada seca. En este groove cae en los tiempos dos y cuatro. Di «dos» y «cuatro» alternativamente con cada golpe. Si los intercambias, siguen coincidiendo con la caja.</p>
        <p>Ahora escucha el sonido grave del <strong>bombo</strong>. Alterna un golpe suelto con dos golpes muy seguidos. ¿Cuál coincide con el piano?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Comprueba el groove A y cuenta</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Entras en el <strong>segundo tiempo</strong>. Cuenta «dos – tres y – cuatro – <strong>uno</strong>». El segundo golpe grave cae en la «y». Mantén el pie a ritmo constante. En el cuarto golpe del pie oirás el piano junto al golpe suelto de bombo.</p>
            <p>Un golpe agudo de madera marca ahora cada uno. Los números indican en qué tiempo del compás estás.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Contar el groove A</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Reproducir</span></button>
          </div>
        </details>

        <h3>¿Tiene que ser el uno el golpe más fuerte?</h3>
        <p>No. El uno es una posición en el compás. La banda puede tocar suave en ese punto o incluso dejar un silencio. Cuenta «uno, dos, tres, cuatro» en voz alta. En la siguiente vuelta piensa el «uno» en silencio y vuelve a hablar en el «dos». El pie guarda el lugar del uno.</p>

        <div class="article-highlight-box">
          <h3>Prueba sin bombo en el uno</h3>
          <p>El segundo fragmento empieza en otro punto. El bombo solo toca el golpe doble. Vuelve a marcar el uno con la mano. ¿En qué tiempo empieza el fragmento?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Groove B</span><span class="demo-action">Reproducir</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Comprueba el groove B y cuenta</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>El golpe doble delata el <strong>tercer tiempo</strong>. Cuenta «tres y – cuatro – <strong>uno</strong>». El piano entra en el tercer golpe del pie. Ahí empieza el nuevo compás aunque el bombo calle.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Contar el groove B</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Reproducir</span></button>
          </div>
        </details>

        <h3>¿Y en la próxima canción?</h3>
        <p>Empieza marcando el pulso sin contar. Escucha cuándo se repite un patrón del bajo o cambia un acorde. Prueba a colocar ahí el uno y sigue contando unos compases. ¿Encaja en la siguiente vuelta? Si solo oyes un pulso regular, puede haber varias formas de contar que encajen. Espera a que entre otra voz.</p>
      </div>
    `},{"id":"art-finding-key","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-sage","title":"¿Cómo se reconoce la tonalidad de oído?","subtitle":"Tararea la tónica y distingue entre mayor y menor","tag":"Reconocer la tonalidad","render":() => `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Prueba de oído</span>
        <h2>¿Cómo terminarías la melodía?</h2>
        <p class="article-lead">La flauta y el piano se detienen justo antes del final. En ese silencio, tararea la nota con la que cerrarías la melodía. Enseguida podrás ponerle nombre.</p>

        <div class="article-highlight-box">
          <h3>Compara tu nota</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Melodía sin el final</button>
          </div>
          <p>Sigue tarareando y toca estas notas una a una. ¿Cuál coincide con la tuya? También vale si cantas una octava más arriba o más abajo.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Do</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ Re</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ Mi</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>¿En qué nota descansa la melodía?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>La flauta se queda en Mi. ¿Has seguido tarareando ese Mi? Prueba a bajar un tono entero hasta <strong>Re</strong>. Escucha cómo se disipa la tensión en el piano. Re es la <strong>tónica</strong>, el centro de esta tonalidad.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Comprobar con el final</button>
            </div>
          </details>
        </div>

        <h3>¿Mayor o menor?</h3>
        <p>Tararea la misma tónica en los dos finales. La flauta acaba en Re en ambos. Fíjate en la nota más aguda del piano en el último acorde.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Re mayor</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ Re menor</button>
        </div>
        <p>Ya al principio suena un Fa♯. El final en <strong>Re mayor</strong> lo recupera. En el segundo final solo cambia ese Fa♯, que baja un semitono hasta Fa. La tercera mayor sobre Re se convierte en menor. El acorde final cambia de color mientras tú sigues tarareando la misma nota.</p>

        <div class="article-highlight-box">
          <h3>Ahora sin pistas</h3>
          <p>La flauta empieza en Mi. ¿A qué nota te pide el oído llegar? Tararéala y búscala en un instrumento. Vuelve a escuchar el primer acorde del piano. ¿Te suena a mayor o a menor?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Segunda melodía</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Ver la tonalidad</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Desde el último Sol♯ de la flauta, sube un semitono hasta <strong>La</strong>. El piano vuelve al primer acorde. La, Do y Mi forman un acorde de <strong>La menor</strong>. Para obtener La mayor tendrías que subir el Do a Do♯.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Tararear el La</button>
            </div>
          </details>
        </div>

        <h3>Pruébalo con una canción</h3>
        <p>Haz una pausa justo antes de que termine una frase del estribillo. Tararea la nota con la que la cerrarías. Búscala en el piano tecla por tecla. No hace falta tener oído absoluto. Toca una tríada mayor y otra menor sobre esa nota y compáralas con el momento en que el estribillo llega a un punto de reposo.</p>
        <p>Prueba en otro pasaje. Una melodía también puede terminar en la tercera o en la quinta. Incluso con todas las notas puedes tener dudas. Do mayor y La menor natural comparten las mismas siete notas. ¿A cuál te apetece volver una y otra vez, a Do o a La?</p>
        <p>¿Te encajan las dos? Algunas secuencias de acordes en bucle dejan la cuestión abierta. Y si en la estrofa sientes el reposo en otra nota que en el estribillo, puede que haya cambiado la tonalidad.</p>
      </div>`},{"id":"art-hearing-the-band","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"¿Por qué siempre oigo solo la melodía?","subtitle":"Distingue el bajo, la batería y el piano cuando toca toda la banda.","tag":"Escucha selectiva","render":() => `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Experimento de escucha</span>
        <h2>¿Qué vas a tararear?</h2>
        <p class="article-lead">Escucha a la banda una vez. Cuando se haga el silencio, tararea o marca con golpes lo primero que se te haya quedado en la cabeza.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Toda la banda</span><span class="demo-action">Reproducir</span></button>
        <p>¿Eran cuatro notas agudas cada vez más graves? Has seguido a las cuerdas. Quizá te llamaron más la atención las notas rápidas del piano o el retumbar del bombo.</p>

        <h3>Una voz entre muchas</h3>
        <p>Imagina que estás en una mesa larga con tus amigos. Todos hablan a la vez. De pronto oyes tu nombre y consigues seguir la conversación del otro extremo de la mesa.</p>
        <p>También puedes dirigir tu atención al escuchar música. Es fácil percibir como una sola línea los sonidos de timbre parecido que mantienen la altura o se mueven en pequeños pasos. Cuando empiezas a cantar esa línea por dentro, sueles seguirla.</p>
        <p>¿Cómo encuentras el bajo? Dale a tu oído algo que pueda reconocer. Lauschebär les pide a los demás que descansen un momento.</p>

        <div class="article-highlight-box">
          <h3>Primero a solas, luego en grupo</h3>
          <p>Elige un instrumento. Tras dos compases vuelve a empezar y se suman los demás. Sigue escuchando tu instrumento. El bajo suele oírse mejor con auriculares que por el altavoz del móvil.</p>
          <p><strong>Bajo</strong> · Tararea las cuatro notas graves. ¿Hacia dónde salta la última?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Bajo y luego banda</span><span class="demo-action">Reproducir</span></button>
          <p><strong>Batería</strong> · Golpea tu rodilla con el sonido grave y da una palmada con el más claro. ¿Puedes mantener la alternancia cuando entra la banda?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Batería y luego banda</span><span class="demo-action">Reproducir</span></button>
          <p><strong>Piano</strong> · Haz caminar los dedos por la mesa al ritmo de las cuatro primeras notas. ¿Oyes que el siguiente grupo empieza más abajo?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Piano y luego banda</span><span class="demo-action">Reproducir</span></button>
        </div>

        <h3>Ahora sin escuchar el solo</h3>
        <p>Vuelve a sonar la misma mezcla del principio. Sigue el bajo hasta el final. ¿Se mueven el bajo y las cuerdas en la misma dirección al llegar a la última nota?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Otra vez la banda</span><span class="demo-action">Reproducir</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Comparar las dos últimas notas</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>El bajo salta <strong>hacia arriba</strong>. Justo después, las cuerdas dan otro paso <strong>hacia abajo</strong>. Escucha el fragmento dos veces y dibuja en el aire con la mano primero un movimiento y luego el otro.</p>
          </div>
        </details>

        <h3>Prueba con tu canción favorita</h3>
        <p>Elige un estribillo que sepas cantar. Escúchalo una vez y marca solo el ritmo del bajo. La segunda vez, canta. ¿Qué hace el bajo mientras sostienes una nota larga?</p>
        <p>La dirección del sonido también te ayuda a localizar un instrumento. En <strong>Imagen estéreo y Panorama</strong>, usa auriculares para distinguir dónde suena entre la izquierda y la derecha.</p>
      </div>`},{"id":"art-shepard","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"La escala que nunca termina","subtitle":"Escucha la escala de Shepard y descubre cómo tres voces forman una escalera sin fin.","tag":"Ilusión auditiva","render":() => `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Experimento de escucha</span>
        <h2>¿Hasta dónde sube la escala?</h2>
        <p class="article-lead">Lauschebär ha construido una escalera de sonidos. Cierra los ojos y mueve un poco la mano con cada peldaño. ¿Dónde está tu mano cuando se apaga la última nota?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>La escalera sonora</span><span class="demo-action">Reproducir</span></button>
        <p>¿Cuánto más aguda te parece la última nota que la primera? Intenta calcular la distancia. ¿Un intervalo pequeño, una octava o incluso varias?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Solo el principio y el final</span><span class="demo-action">Reproducir</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>¿Hasta dónde has llegado?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Has vuelto al punto de partida. Tras doce semitonos oyes exactamente el mismo sonido que al principio. En este ejemplo has dado tres vueltas. Si tienes la mano en alto, la ilusión ha funcionado.</p>
          </div>
        </details>

        <h3>¿Quién toma el relevo?</h3>
        <p>Imagina a tres personas cantando la misma melodía. Una canta en el registro grave, la segunda una octava más arriba y la tercera otra octava por encima. Las tres suben juntas, semitono a semitono.</p>
        <p>La voz más aguda pierde volumen poco a poco. Al mismo tiempo, una voz suave empieza a oírse cada vez más en los graves. Puedes seguir el ascenso aunque el conjunto se mantenga en el mismo registro. Esta ilusión se llama <strong>escala de Shepard</strong>.</p>

        <div class="article-highlight-box">
          <h3>Escucha las tres capas</h3>
          <p>Lauschebär usa tonos sinusoidales puros. Cada barra representa un sonido del ciclo. Su altura indica el volumen de esa capa en la mezcla. Empieza por la voz aguda.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Aguda</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Reproducir</span></button>
          <p>Las notas suben y se desvanecen casi sin que te des cuenta. ¿Cuándo dejas de oírlas?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Grave</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Reproducir</span></button>
          <p>Aquí todo empieza en silencio. ¿Oyes cómo las notas graves pasan poco a poco a primer plano?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Media</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Reproducir</span></button>
          <p>Esta voz alcanza su máximo volumen a mitad de camino. Une las otras dos.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Una vuelta con las tres voces</span><span class="demo-action">Reproducir</span></button>
          <p>Al final, la voz grave tiene la misma altura y el mismo volumen que la voz media al principio. La voz media ha ocupado el lugar de la aguda. Ya puede empezar la siguiente vuelta.</p>
        </div>

        <h3>¿Y si bajamos?</h3>
        <p>Recorre la escalera al revés. ¿En qué extremo debe perder volumen una voz para que el descenso pueda continuar?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>Escalera abajo</span><span class="demo-action">Reproducir</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Comprueba la dirección</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Esta vez desaparece la voz más grave. Por arriba entra una nueva. Si notas el relevo, la próxima vez fíjate solo en la distancia entre dos sonidos consecutivos.</p>
          </div>
        </details>

        <h3>La próxima vez que escuches música</h3>
        <p>Cuando oigas una subida larga antes de un estribillo, presta atención al bajo. ¿Sube con la melodía, mantiene una nota o vuelve a empezar más abajo en algún momento? Escucha el pasaje dos veces y sigue una voz distinta cada vez.</p>
        <p>En el entrenamiento de frecuencias puedes practicar con tonos sinusoidales aislados para distinguir los registros grave, medio y agudo.</p>
      </div>`},{"id":"art-matching-pitch","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("type-mic",{size:24}):"","badgeClass":"badge-sage","title":"¿Por qué oigo la nota pero no acierto al cantarla?","subtitle":"Retén una nota en la cabeza y tararéala sin micrófono","tag":"Afinar al cantar","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Experimento de escucha</span>
        <h2>¿Sigues oyendo la nota cuando se hace el silencio?</h2>
        <p class="article-lead">Elige una nota que puedas tararear con facilidad. Deja que se apague. Vuelve a escucharla en tu cabeza y solo entonces tararéala con un «mmm». Para este experimento no necesitas micrófono.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Nota grave</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Nota media</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Nota aguda</button>
        </div>
        <p>Sigue tarareando y vuelve a pulsar el mismo botón. ¿Tu voz suena por encima de la nota, por debajo o justo a la misma altura? Si dudas, desliza la voz un poco hacia arriba. Si la distancia aumenta, prueba a bajar.</p>

        <div class="article-highlight-box">
          <h3>¿La segunda nota es más aguda o más grave?</h3>
          <p>Escucha los dos pares de notas y decide si en cada uno se sube o se baja. De momento, solo escucha. Luego vuelve a reproducir cada par y tararea solo la segunda nota.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Par A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Par B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>¿En qué nota termina cada par?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>En el par <strong>A</strong> se sube y en el <strong>B</strong> se baja. Los dos terminan en la misma nota. Sigue tarareando la segunda nota de A mientras escuchas B. La primera nota de B suena por encima de tu voz. Si has mantenido la altura, la segunda coincide con tu voz.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Comparar con la nota de referencia</button>
            </div>
          </details>
        </div>

        <h3>¿Por qué te resulta más fácil oír la nota que cantarla?</h3>
        <p>Para decir «más aguda» basta con <strong>comparar</strong> dos notas. Para cantar una de ellas también tienes que <strong>imaginar</strong> su altura en el silencio. Y tu voz tiene que <strong>entrar</strong> justo a esa altura desde el primer «mmm». Puedes oír enseguida que has empezado demasiado grave y aun así tardar un momento en encontrar la nota.</p>
        <p>Inténtalo otra vez. Ahora empieza a tararear mientras suena la nota. Para un momento y vuelve a entrar en el silencio. Cuando te resulte fácil, deja pasar una respiración más antes de entrar.</p>

        <h3>¿Un poco más aguda o una octava por encima?</h3>
        <p>Ambos ejemplos empiezan con la nota grave de antes. ¿Cuánto tendrías que subir la voz en cada caso?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Distancia pequeña</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Una octava</button>
        </div>
        <p>En el primer ejemplo, la segunda nota está menos de un semitono por encima de la primera. Basta con un pequeño ajuste. En el segundo oyes dos veces la nota <strong>Re</strong>. El Re agudo vibra el doble de rápido. Las dos notas se funden tan bien que puedes cantar una octava por encima sin darte cuenta al principio.</p>
        <p>Si el Re grave te queda demasiado bajo, toma el Re agudo como referencia. Así, en una zona cómoda para tu voz, podrás oír si necesitas subir o bajar un poco.</p>

        <h3>Tu entrada en el estribillo</h3>
        <p>Pon el principio de un estribillo que conozcas bien y haz una pausa justo después de la primera nota. Retrocede unos segundos. Tararea la nota suavemente antes de que entre la voz. ¿En qué nota caes si vuelves a intentarlo cantando directamente la primera palabra?</p>
        <p>Si quieres saber cómo has afinado con ayuda del micrófono, prueba «<strong>Cantar grados</strong>».</p>
      </div>`},{"id":"art-kodaly-method","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-lilac","title":"El método Kodály","subtitle":"Construir la audición interior con canto, sílabas y signos manuales","tag":"Método","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Pedagogía musical y educación auditiva</span>
        <h2>La música pertenece a todos — empezando por tu propia voz</h2>
        <p class="article-lead">
          <em>“La música pertenece a todos”</em> — esa convicción guió al compositor y pedagogo húngaro <strong>Zoltán Kodály</strong> (1882–1967). En lugar de empezar por un instrumento o por reglas teóricas áridas, su enfoque parte del instrumento que todo el mundo lleva ya consigo: <strong>la propia voz</strong>. Primero cantar y escuchar, después nombrar y leer: así crece la <strong>audición interior</strong>.
        </p>

        <div class="article-highlight-box">
          <h3>Experimento de escucha: de la llamada So–Mi a la escala completa</h3>
          <p>
            Kodály no empieza con los doce semitonos. El punto de partida es el intervalo más natural en las canciones infantiles de todo el mundo: la tercera menor descendente <strong>So–Mi</strong> (llamada <strong>Sol–Mi</strong> en los ejercicios de Lauscher), como el juego del <em>“¡cucú!”</em>. Después llega <strong>La</strong>, y luego <strong>Do</strong> y <strong>Re</strong>, formando la <strong>escala pentatónica</strong> sin semitonos. Solo cuando esos cinco sonidos resultan naturales entran <strong>Fa</strong> y <strong>Ti</strong> (el 7.º grado relativo, distinto del Si fijo) con la atracción de su semitono.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ So–Mi (tercera menor)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ So–La–So–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Pentatónica (Do–Re–Mi–So–La)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ Con Fa y Ti (escala mayor)</button>
          </div>
          <p>
            Tararea primero <strong>So–Mi</strong> en voz baja. Escucha luego lo abierta y estable que suena la escala pentatónica, y cómo <strong>Fa</strong> y <strong>Ti</strong> introducen de pronto en el cuarto ejemplo una tensión que tira hacia Mi y Do.
          </p>
        </div>

        <h3>Cuatro herramientas que se refuerzan entre sí</h3>
        <p>
          Kodály no inventó desde cero cada pieza de su método. Junto con docentes y colegas húngaros, reunió ideas probadas de toda Europa y las integró en un camino coherente, desde las primeras canciones hasta la lectura cantada fluida.
        </p>

        <h3>1. Solfeo relativo o do móvil (Do–Re–Mi–Fa–So–La–Ti)</h3>
        <p>
          Con raíces en <em>Guido de Arezzo</em> y en la <em>Tonic Sol-fa</em> inglesa (Sarah Glover y John Curwen), el do móvil sitúa siempre <strong>Do</strong> en la tónica de una tonalidad mayor, ya esté la pieza en Do mayor, Fa mayor o Mi♭ mayor. Tu oído aprende la <strong>función</strong> de cada sonido en la tonalidad en lugar de nombres fijos aislados.
        </p>
        <div class="article-highlight-box">
          <h4>Comparación auditiva: distinta tonalidad, mismas sílabas</h4>
          <p>
            Ambos ejemplos reproducen exactamente el mismo motivo <strong>Do–Mi–So–La–So–Mi–Do</strong>: primero con Do como Do y después con Fa como Do. Presta atención a la sensación de los grados y no a los nombres fijos de las notas:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Motivo en Do mayor (Do = Do)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Motivo en Fa mayor (Do = Fa)</button>
          </div>
        </div>
        <p>
          <strong>¿Y qué ocurre en modo menor?</strong> En la enseñanza Kodály húngara, el relativo menor empieza en <strong>La</strong> (<em>La–Ti–Do–Re–Mi–Fa–So</em>), manteniendo las mismas sílabas entre el modo mayor y su relativo menor. En Lauscher, Solfeo en inglés y alemán emplea por defecto el <strong>menor basado en Do</strong> (<em>Do–Re–Me–Fa–Sol–Le–Te</em> con ♭3, ♭6, ♭7), mientras que el húngaro, el japonés y el coreano usan el <strong>menor basado en La</strong>. Ambos caminos entrenan el mismo oído funcional.
        </p>

        <h3>2. Los signos manuales de Curwen</h3>
        <p>
          Desarrollados por John Curwen en el siglo XIX y difundidos en todo el mundo gracias a la pedagogía Kodály, los signos manuales asocian cada sílaba con una forma de mano a la altura correspondiente frente al cuerpo. Así ves y sientes la tensión melódica: en <strong>Fa</strong> el pulgar apunta hacia abajo hacia Mi, mientras que en <strong>Ti</strong> el índice señala hacia arriba rumbo al Do agudo.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">Puño cerrado a la altura de la cintura — ancla tranquila</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">Mano plana inclinada hacia arriba — impulso suave</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Mano plana horizontal — cálida y estable</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">Pulgar hacia abajo — clara atracción hacia Mi</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">Palma hacia el cuerpo — abierta y luminosa</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">Mano suavemente arqueada — dulce y flotante</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Índice hacia arriba — conduce al Do agudo</span>
          </div>
        </div>

        <h3>3. Sílabas rítmicas (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          Adaptadas del sistema francés de Aimé Paris y Émile Chevé, las sílabas rítmicas te permiten pronunciar los ritmos antes de hacer cuentas con fracciones. Cada duración tiene su propio gesto oral: en las aulas húngaras, la negra se dice <em>tá</em>, la blanca se prolonga (<em>ta-a</em>) y el silencio se siente con un suave <em>sh</em> o abriendo las manos.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — Negra (1 tiempo)</strong>
              <span>Un paso firme y regular justo sobre el pulso.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (negra)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — Dos corcheas (2 por tiempo)</strong>
              <span>Dos sílabas ágiles e iguales dentro de un solo pulso.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (corcheas)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Cuatro semicorcheas (4 por tiempo)</strong>
              <span>Cuatro sílabas rápidas e iguales dentro de un mismo pulso.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (semicorcheas)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Patrón combinado: Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>Pronuncia las sílabas en voz alta dos veces sobre el pulso constante.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Reproducir patrón</button>
          </div>
        </div>

        <h3>4. Primero experimentar, después leer</h3>
        <p>
          En el centro de la pedagogía Kodály hay una secuencia de tres pasos:
        </p>
        <ul class="article-steps-list">
          <li><strong>Preparar:</strong> Cantas, palmeas y escuchas un nuevo elemento musical dentro de canciones sencillas mucho antes de ponerle nombre.</li>
          <li><strong>Presentar:</strong> Cuando tu oído ya reconoce ese sonido, recibe su nombre, su signo manual y su símbolo escrito.</li>
          <li><strong>Practicar:</strong> Reconoces, lees y cantas el patrón en melodías nuevas — a menudo empezando con <strong>notación simplificada de plicas</strong> (las plicas del ritmo con solo las iniciales de las sílabas <code>d r m s l</code> debajo) como puente hacia el pentagrama completo.</li>
        </ul>

        <h3>Canciones populares y la meta: la audición interior</h3>
        <p>
          Junto con <strong>Béla Bartók</strong>, Kodály recopiló miles de canciones populares. Su convicción era que las melodías sencillas moldeadas durante generaciones forman una “lengua materna” musical: la base más natural para el canto coral, la música culta y la armonía. Sus ejercicios de canto a dos voces sin acompañamiento entrenan además una afinación limpia y atenta sin depender del piano.
        </p>
        <p>
          Cada paso persigue un mismo objetivo: la <strong>audición interior</strong> (audiación). Miras una frase escrita y la escuchas en tu mente; y cuando suena música, sus grados y ritmos cobran forma al instante.
        </p>

        <h3>Cómo usar el enfoque Kodály en Lauscher</h3>
        <ul class="article-steps-list">
          <li><strong>Solfeo y Cantar grados:</strong> Tararea primero la nota en voz baja con su sílaba antes de pulsar tu respuesta.</li>
          <li><strong>Rueda rítmica con sílabas Kodály:</strong> Abre <strong>Ritmo y compases</strong>, cambia la <strong>rueda rítmica</strong> a <strong>Kodály</strong> y di <em>Ta</em>, <em>Ti-ti</em> y las nueve figuras siguiendo el pulso constante.</li>
          <li><strong>Cantar frases cortas completas:</strong> En los ejercicios de melodía y ritmo, abarca primero el pequeño giro como un todo: cántalo o palméalo mentalmente antes de introducir las notas.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">Ir a la referencia de Solfeo →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">Ir a la rueda rítmica (sílabas Kodály) →</button>
        </div>
      </div>
    `}];
const PHYSICS_WAVE_EXPLANATIONS_ES = {"2,1":"<strong>Octava (2 : 1):</strong> En 2 ondas verdes largas caben exactamente <strong>4 ondas naranjas el doble de cortas</strong>. En la pista 3, el dibujo global se repite idéntico en cada línea de puntos: por eso la octava casi se funde en un solo sonido.","3,2":"<strong>Quinta justa (3 : 2):</strong> Mientras la fundamental traza 2 ondas verdes largas, la aguda dibuja exactamente <strong>3 ondas naranjas</strong>. Vuelven a coincidir limpiamente cada 2 ondas: estable, abierta y potente.","4,3":"<strong>Cuarta justa (4 : 3):</strong> 3 ondas verdes se encuentran justo con 4 ondas naranjas, y luego todo el patrón vuelve a empezar sincronizado desde cero.","5,4":"<strong>Tercera mayor (5 : 4):</strong> 4 ciclos verdes se cruzan con 5 ciclos naranjas. En la pista 3 se forma una curva suave y redonda: la calidez de los acordes mayores.","6,5":"<strong>Tercera menor (6 : 5):</strong> 5 ondas verdes contra 6 naranjas: un poco más apretado que la tercera mayor; ese ligero movimiento de onda da al menor su color emotivo.","5,3":"<strong>Sexta mayor (5 : 3):</strong> Proporción 1,67 : 1, la inversión de la tercera menor. Amplia, cantable y agradablemente asentada.","45,32":"<strong>Tritono (45 : 32):</strong> Las crestas naranjas se niegan a alinearse con la cuadrícula verde. Observa la pista 3: ¡una curva en dientes de sierra llena de tensión!","16,15":"<strong>Segunda menor (16 : 15):</strong> Las dos ondas tienen casi la misma velocidad, pero se van desfasando poco a poco, creando esos «vientres» gruesos y luego finos en la pista 3 (batimiento)."};
const PHYSICS_OVERTONES_ES = [{"num":1,"note":"Do2","ratio":"1× · Fundam.","freq":65.41,"special":false},{"num":2,"note":"Do3","ratio":"2× · Octava","freq":130.82,"special":false},{"num":3,"note":"Sol3","ratio":"3× · Quinta j.","freq":196.23,"special":false},{"num":4,"note":"Do4","ratio":"4× · 2.ª octava","freq":261.64,"special":false},{"num":5,"note":"Mi4","ratio":"5× · 3.ª may.","freq":327.05,"special":false},{"num":6,"note":"Sol4","ratio":"6× · Quinta j.","freq":392.46,"special":false},{"num":7,"note":"~Sib4*","ratio":"7× · 7.ª nat.","freq":457.87,"special":true},{"num":8,"note":"Do5","ratio":"8× · 3.ª octava","freq":523.28,"special":false},{"num":9,"note":"Re5","ratio":"9× · 2.ª may.","freq":588.69,"special":false},{"num":10,"note":"Mi5","ratio":"10× · 3.ª may.","freq":654.1,"special":false},{"num":11,"note":"~Fa5/Fa#*","ratio":"11× · Fa alpino","freq":719.51,"special":true},{"num":12,"note":"Sol5","ratio":"12× · Quinta j.","freq":784.92,"special":false}];
const CATEGORY_HELP_GUIDES_ES = {"cadence":{"tagClass":"tag-sage","tag":"Instrucciones • Cadencias","title":"Cómo funciona el entrenamiento de cadencias","lead":"En lugar de adivinar acordes fuera de contexto, escuchas una progresión completa de cuatro compases, en <strong>mayor</strong> y en <strong>menor</strong>, e identificas la función que falta en el signo de interrogación. También practicas tipos de cadencia, modulaciones, progresiones de jazz y dictados.","sections":"\n      <h3>Encontrar el acorde que falta (mayor &amp; menor)</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Mayor • Objetivo: compás 4</h5>\n          <p>Los compases 1 a 3 establecen la tonalidad mayor. Escucha los cuatro acordes y elige la armonía que falta en el <strong>compás 4</strong>.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Mayor • Compás aleatorio (1–4)</h5>\n          <p>El signo de interrogación se desplaza por los compases 1 a 4. Aunque el compás 1 esté oculto, sigue visible una referencia de tónica (<strong>I</strong>).</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Menor • Objetivo: compás 4</h5>\n          <p>Los mismos ejercicios en tonalidades menores reales (p. ej., <code>i–iv–V</code>): escucha tres compases de contexto e identifica la 4.ª función.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Menor • Compás aleatorio (1–4)</h5>\n          <p>El compás oculto varía del 1 al 4; al menos una tónica menor (<strong>i</strong>) sigue visible en pantalla para orientar al oído.</p>\n        </div>\n      </div>\n\n      <h3>Niveles de dificultad (mayor &amp; menor)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nivel 1 – Bases (I–V / i–V):</strong> Los cuatro pilares esenciales: <code>I, IV, V, vi</code> en mayor o <code>i, iv, V, VI</code> en menor.</li>\n        <li><strong>Nivel 2 – Diatónico (ii–vi / ii°–VII):</strong> Más acordes de la tonalidad (mayor con <code>ii</code> &amp; <code>iii</code>; menor con <code>ii°, III, v, V, VII</code>).</li>\n        <li><strong>Nivel 3 – Ampliado (V/V / N6):</strong> Introduce <code>V7</code>, la dominante secundaria <code>V/V</code> y el acorde napolitano <code>N6</code> en menor.</li>\n        <li><strong>Nivel 4 – Jazz &amp; tritono (♭II7 / iiø7):</strong> Vocabulario completo hasta la sustitución tritonal <code>♭II7</code> y el <code>ii–V</code> menor (<code>iiø7</code>).</li>\n        <li><strong>Nivel 5 – Inversiones (I⁶, I⁶₄–V, V⁶₅ …):</strong> nombra el acorde <em>y</em> su posición: acordes de sexta (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), de quinta y sexta (<code>ii⁶₅</code>, <code>V⁶₅</code>) y el seis-cuatro cadencial <code>I⁶₄</code> antes de la dominante, a cuatro voces con línea de bajo conducida (menor: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>\n      </ul>\n\n      <h3>Reconocer las cadencias</h3>\n      <p>Aquí los compases 3 y 4 están ocultos. Tú decides <strong>cómo termina la frase</strong>. <strong>Cadencia auténtica</strong> (<code>V → I</code>, llegada), <strong>semicadencia</strong> (<code>… → V</code>, abierta), <strong>cadencia rota</strong> (<code>V → vi</code> o <code>V → VI</code>, sorpresa) y <strong>cadencia plagal</strong> (<code>IV → I</code> o <code>iv → i</code>, como un «Amén»). El nivel 1 empieza con auténtica y semicadencia; el nivel 4 mezcla las cuatro con inversiones y seis-cuatro cadencial. En menor siempre suena la dominante mayor con su sensible.</p>\n\n      <h3>Reconocer la modulación</h3>\n      <p>Cuatro acordes establecen la tonalidad inicial y otros cuatro conducen a la nueva. Desde do mayor, la dominante lleva a sol mayor, la subdominante a fa mayor y la relativa a la menor. Desde la menor se llega a mi menor, re menor y do mayor. Los dos últimos acordes confirman la nueva tónica.</p>\n\n      <h3>Más ejercicios</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Cadencias y acordes:</strong> Oyes la tónica y después la cadencia. Elige primero el tipo de cadencia y luego los acordes.</li>\n        <li><strong>¿Qué acorde encaja?</strong> Escucha una melodía corta y elige un acorde para cada compás. «Escuchar» incluye tus acordes. A menudo encajan varios, y después de comprobar puedes escuchar otro acompañamiento.</li>\n        <li><strong>Progresiones de jazz:</strong> Escucha la tónica y después la progresión. Completa los acordes que faltan, desde <code>ii–V–I</code> hasta la sustitución tritonal.</li>\n        <li><strong>Dictado de progresiones:</strong> Escribe progresiones a cuatro voces. Al principio bastan los símbolos, después se añaden la inversión, el bajo y la voz superior.</li>\n      </ul>\n\n      <h3>¿Grados o funciones?</h3>\n      <p>Encima de la lista de niveles (o en Ajustes, en «Notación de acordes») cambias entre números romanos (<code>I – IV – V</code>) y símbolos funcionales alemanes (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, en menor <code>t – s – D</code>). Un número en subíndice indica el bajo (<code>T₃</code> = tercera en el bajo). Tu progreso no cambia.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Controles, solo escucha &amp; examen</h4>\n        <p>En la parte superior de la escena, ajusta <strong>Tonalidad</strong> y <strong>Tempo (BPM)</strong>. Debajo, <strong>Tónica (I)</strong> / <strong>Tónica (i)</strong> y <strong>Volver a escuchar el acorde</strong> anclan tu oído; el botón <strong>Bucle</strong> repite de forma continua y <strong>Solo escucha</strong> pasa los ejercicios con revelación automática. Tras un error, <strong>Tu elección</strong> y <strong>Buscado</strong> reproducen los dos acordes, y <strong>Escuchar el bajo</strong> toca solo el bajo. En el <strong>Examen de categoría</strong> tienes un intento por pregunta.</p>\n      </div>\n    "},"interval":{"tagClass":"tag-peach","tag":"Instrucciones • Intervalos","title":"Cómo funciona el entrenamiento de intervalos","lead":"Afina tu oído con distancias puras de dos notas: melódicas ascendentes, melódicas descendentes, armónicas simultáneas y sobre un colchón de cuerdas. Los intervalos melódicos empiezan al principio siempre en Do; con un poco de práctica, la nota de partida va cambiando. Sobre el colchón cambia en cada pregunta, siempre dentro de un registro medio claro. (Para acordes &amp; inversiones, ¡ve al módulo <strong>Acordes</strong>!)","sections":"\n      <h3>Escuchar intervalos</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-peach\">\n          <h5>Intervalos melódicos (ascendentes)</h5>\n          <p>Dos alturas se suceden hacia el agudo: el compás 1 da la nota de partida (<code>Fa3–Mi4</code>) y el compás 2 te invita a nombrar el salto ascendente.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Intervalos melódicos (descendentes)</h5>\n          <p>Dos alturas bajan una tras otra: el compás 1 parte de una nota aguda (<code>Fa♯4–Fa5</code>) y el compás 2 pide la caída descendente: ¡un gran clásico de la formación auditiva! Se mide desde la nota superior. Mayor y menor indican aquí el tamaño de los intervalos, no la tonalidad: una tercera mayor por debajo de Do está La♭.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Intervalos armónicos</h5>\n          <p>Las dos notas suenan juntas. Escucha la fusión o los batimientos; una vez resueltas, las tarjetas muestran las dos alturas (p. ej., <code>Do4 + Sol4</code> / <code>C4 + G4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Intervalos sobre colchón de fundamental (cuerdas ➔ piano)</h5>\n          <p>Un cálido <strong>colchón de cuerdas</strong> mantiene la fundamental de forma continua. Tras una breve pausa, el <strong>piano</strong> toca la nota objetivo por encima, con controles propios para <strong>Pedal de tónica</strong> (50 % por defecto) e <strong>Intervalo</strong>.</p>\n        </div>\n      </div>\n\n      <h3>Más ejercicios</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Afinación:</strong> Sobre una nota mantenida suena una segunda. ¿Está baja, afinada o alta?</li>\n        <li><strong>Leer intervalos:</strong> Aparecen dos notas en el pentagrama. Elige el intervalo correspondiente.</li>\n        <li><strong>Cantar intervalos:</strong> Suena la nota de partida y cantas el intervalo indicado. Lauscher escucha por el micrófono.</li>\n        <li><strong>Tocar intervalos:</strong> Toca el intervalo indicado en tu teclado o en el teclado en pantalla.</li>\n      </ul>\n\n      <h3>Niveles: Mayor, Menor, Rango, Cromático &amp; Modo libre</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Principiante (Nivel 1 en mayor / Menor 1):</strong> Cuatro referencias de tríada: unísono (<code>P1</code>), tercera mayor (<code>M3</code>) o tercera menor (<code>m3</code>), quinta justa (<code>P5</code>) y octava (<code>P8</code>).</li>\n        <li><strong>Mitad inferior 1–4 (Nivel 2 en mayor / Menor 2):</strong> El tetracordo inferior (4 intervalos): unísono (<code>P1</code>), segunda mayor (<code>M2</code>), tercera mayor o menor (<code>M3</code> / <code>m3</code>) y cuarta justa (<code>P4</code>).</li>\n        <li><strong>Mitad superior 5–8 (Nivel 3 en mayor / Menor 3):</strong> El tetracordo superior (4 intervalos): quinta justa (<code>P5</code>), sexta mayor o menor (<code>M6</code> / <code>m6</code>), séptima mayor o menor (<code>M7</code> / <code>m7</code>) y octava (<code>P8</code>).</li>\n        <li><strong>Todos los intervalos 1–8 (Nivel 4 en mayor / Menor 4):</strong> Los 8 intervalos diatónicos del unísono a la octava en mayor o menor natural.</li>\n        <li><strong>Por rango:</strong> Selecciones fijas sin unísono, como en muchos exámenes: primero hasta la quinta, luego hasta la octava y al final con el tritono.</li>\n        <li><strong>Nivel 5 – Cromático:</strong> Los 15 intervalos del unísono a la novena mayor (<code>M9</code>), incluidos todos los intervalos menores y el tritono (<code>TT</code>).</li>\n        <li><strong>Tonalidad &amp; modos libres (Entrenamiento a medida):</strong> Elige una <strong>Tónica fija</strong> (<code>Do</code> a <code>Si</code>) o <strong>Aleatoria</strong>, una <strong>Escala o modo</strong> (<em>Mayor/Jónico</em>, <em>Menor natural/armónica/melódica</em>, <em>Dórico</em>, <em>Frigio</em>, <em>Lidio</em>, <em>Mixolidio</em>, <em>Locrio</em>, <em>Cromática</em>), el <strong>Rango</strong> (<em>Principiante</em>, <em>1–4</em>, <em>5–8</em>, <em>1–8</em>) o activa cada intervalo individualmente, tanto en la página de categoría como en directo desde la insignia superior derecha.</li>\n      </ul>\n\n      <h3>Entender la notación abreviada de los intervalos</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Letra = especie (justa, mayor, menor), número = grado (<code>1</code>–<code>9</code>):</strong> El número cuenta los nombres de nota desde el punto de partida (<code>1</code> = unísono, <code>2</code> = segunda, <code>3</code> = tercera … hasta <code>9</code> = novena), mientras que la letra precisa el número exacto de semitonos.</li>\n        <li><strong><code>P</code> = justo (<em>Perfect</em>):</strong> Se aplica al unísono (<code>P1</code>), la cuarta (<code>P4</code>), la quinta (<code>P5</code>) y la octava (<code>P8</code>). Estos intervalos no tienen variante mayor/menor: solo su forma «justa».</li>\n        <li><strong><code>M</code> &amp; <code>m</code> (internacional) o <code>G</code> &amp; <code>k</code> (alemán):</strong> Se usan para las 2.as (<code>2</code>), 3.as (<code>3</code>), 6.as (<code>6</code>), 7.as (<code>7</code>) y 9.as (<code>9</code>):<br>\n          – <strong><code>M</code> mayúscula</strong> (<em>Major</em>, en alemán <strong><code>G</code></strong> = <em>Groß</em>) designa el intervalo mayor, más amplio y luminoso (p. ej., <code>M3</code> / <code>G3</code> = tercera mayor, 4 semitonos).<br>\n          – <strong><code>m</code> minúscula</strong> (<em>minor</em>, en alemán <strong><code>k</code></strong> = <em>klein</em>) es siempre <strong>un semitono más estrecho</strong>, más íntimo o tenso (p. ej., <code>m3</code> / <code>k3</code> = tercera menor, 3 semitonos). ¡Fíjate bien en la mayúscula o minúscula entre <code>m</code> y <code>M</code>: suenan muy distinto!</li>\n        <li><strong><code>TT</code> = tritono:</strong> El punto medio eléctrico de 6 semitonos, justo entre <code>P4</code> y <code>P5</code>.</li>\n      </ul>\n      <p><em>Cambiar las abreviaturas:</em> Puedes alternar en cualquier momento entre <strong>Internacional (P / M / m)</strong> y <strong>Alemán (P / G / k)</strong> en <strong>Ajustes → Notación musical → Nombres de los intervalos</strong>.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Cantar, comparar &amp; examen</h4>\n        <p>Arriba, el botón <strong>Cantar</strong> (con <em>pausa para tararear</em> opcional) ayuda a tu voz a sentir la distancia. Abajo, <strong>Nota de partida</strong> repite la nota inicial; tras un error, <strong>Tu elección</strong> y <strong>Buscado</strong> repiten los dos intervalos desde esa misma nota y en la misma dirección. Usa <strong>Bucle</strong> para repetir sin fin (o activa <strong>Siguiente automático</strong> en los Ajustes), <strong>Solo escucha</strong> para repasar de forma pasiva, y haz el <strong>Examen de categoría</strong> en mayor, en menor, con ambos combinados, en cromático, por rango o en tu tonalidad libre.</p>\n      </div>\n    "},"chords":{"tagClass":"tag-sage","tag":"Instrucciones • Acordes","title":"Cómo funciona el entrenamiento de acordes","lead":"Desarrolla un reconocimiento instantáneo de los colores de los acordes, desgranados nota a nota (arpegios ascendentes o descendentes) o tocados en bloque, y localiza qué nota del acorde está en el bajo en las inversiones.","sections":"\n      <h3>Los ejercicios</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Arpegio de acorde (ascendente ↗)</h5>\n          <p>Las notas del acorde suenan del grave al agudo para seguir con claridad cada tercera, quinta y séptima; una vez acertado, la app reúne las notas en un acorde plaqué completo.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Arpegio de acorde (descendente ↘)</h5>\n          <p>El acorde se despliega de la nota más aguda hacia el bajo. Ideal para no depender del sentido de escucha habitual; tras tu respuesta, el acorde simultáneo revela la armonía completa.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Acordes (simultáneos)</h5>\n          <p>De tres a cinco notas suenan de golpe. Escucha la claridad o la tensión global; una tarjeta resuelta se despliega en arpegio ascendente mostrando todas sus notas (p. ej., <code>Do4 · Mi4 · Sol4 · Si4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Inversiones de acordes</h5>\n          <p>Identifica qué nota lleva la voz del bajo abajo del todo: <code>Bajo: 1</code> (estado fundamental), <code>Bajo: 3</code> (1.ª inversión), <code>Bajo: 5</code> (2.ª inversión) o <code>Bajo: 7</code> (3.ª inversión). El bajo se mantiene centrado en un registro medio estable para que juzgues el color de la superposición y no la altura absoluta.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Tipo de acorde + inversión</h5>\n          <p>Identifica ambas cosas a la vez: toca el tipo de acorde y la inversión en el orden que quieras; se evalúa en cuanto ambos están elegidos. Las parejas imposibles, como una tríada en 3.ª inversión, están bloqueadas; tras un error, la parte correcta sigue seleccionada.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Voicings de jazz</h5>\n          <p>Escucha la tercera, la séptima y las tensiones en distintas disposiciones y reconoce el tipo de acorde.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Tocar acordes</h5>\n          <p>Toca el acorde indicado en tu teclado o en el teclado en pantalla, más adelante también con inversiones y acordes de séptima.</p>\n        </div>\n      </div>\n\n      <h3>Dificultad – tipos de acorde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nivel inicial – Mayor o menor:</strong> Solo estos dos colores, brillante o suave. Ideal antes de que se sumen el disminuido y el aumentado.</li>\n        <li><strong>Nivel 1 – Tríadas básicas:</strong> Las cuatro tríadas esenciales: mayor (<code>maj</code>), menor (<code>m</code>), disminuida (<code>dim</code>) y aumentada (<code>aug</code>).</li>\n        <li><strong>Nivel 2 – 7.as &amp; sus:</strong> Añade cuarta suspendida (<code>sus4</code>), séptima de dominante (<code>7</code>), séptima mayor (<code>maj7</code>) y menor 7 (<code>m7</code>).</li>\n        <li><strong>Nivel 3 – 7.as ampliadas:</strong> Añade <code>sus2</code>, semidisminuido (<code>m7♭5</code>), disminuido 7 (<code>°7</code>) y menor-mayor 7 (<code>m(maj7)</code>).</li>\n        <li><strong>Nivel 4 – Jazz &amp; tensiones:</strong> Los 15 colores de acorde, incluidas extensiones de jazz como <code>maj9</code>, <code>7♭9</code> y <code>7♯9</code>.</li>\n        <li><strong>Nivel 5 – Tipo examen a cuatro voces:</strong> mayor, menor, aumentado, <code>7</code>, <code>maj7</code>, <code>m7</code>, <code>°7</code> y además mayor y menor con sexta añadida (<code>6</code>, <code>m6</code>), en estado fundamental, a cuatro voces en posición cerrada entre sol2 y do5.</li>\n      </ul>\n\n      <h3>Dificultad – inversiones</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nivel 1 – Tríada mayor (3):</strong> Estado fundamental (<code>Bajo: 1</code>), 1.ª inversión (<code>Bajo: 3</code>) y 2.ª inversión (<code>Bajo: 5</code>).</li>\n        <li><strong>Nivel 2 – Mayor &amp; menor (3):</strong> Las tres posiciones de tríada mezcladas entre acordes mayores luminosos y menores profundos.</li>\n        <li><strong>Nivel 3 – Acordes de 7.ª (4):</strong> Acordes de cuatro notas (<code>7</code>, <code>maj7</code>, <code>m7</code>) que introducen la 3.ª inversión con la séptima en el bajo (<code>Bajo: 7</code>).</li>\n        <li><strong>Nivel 4 – Mayor, menor &amp; disminuido (3):</strong> ahora también la tríada disminuida. El aumentado se omite a propósito: sus inversiones suenan como otros acordes aumentados en estado fundamental.</li>\n        <li><strong>Nivel 5 – A cuatro voces, posición cerrada:</strong> bajo y tres voces superiores dentro de una octava; se duplica la nota del bajo.</li>\n        <li><strong>Nivel 6 – A cuatro voces, posición abierta:</strong> las voces superiores se reparten en más de una octava, como en la escritura coral.</li>\n      </ul>\n\n      <h3>Dificultad – tipo de acorde + inversión</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nivel 1 – Tríadas:</strong> mayor, menor y disminuido en estado fundamental, 1.ª o 2.ª inversión.</li>\n        <li><strong>Nivel 2 – Tríadas a cuatro voces:</strong> los mismos acordes en posición cerrada y abierta.</li>\n        <li><strong>Nivel 3 – Acordes de séptima:</strong> <code>7</code>, <code>maj7</code>, <code>m7</code> y <code>ø7</code>, incluida la 3.ª inversión.</li>\n        <li><strong>Nivel 4 – Tríadas &amp; acordes de 7.ª:</strong> los siete tipos de acorde mezclados, en posición cerrada y abierta.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Consejos de entrenamiento</h4>\n        <p><strong>Fundamental</strong> repite la fundamental del acorde en cualquier momento; tras un error, <strong>Tu elección</strong> y <strong>Buscado</strong> repiten los dos acordes sobre la misma fundamental, y en las inversiones <strong>Escuchar el bajo</strong> aísla la nota más grave. Activa también <strong>Bucle</strong>, <strong>Solo escucha</strong> y el <strong>Examen</strong>.</p>\n      </div>\n    "},"melody":{"tagClass":"tag-lilac","tag":"Instrucciones • Melodías","title":"Cómo funciona el entrenamiento melódico","lead":"Une tu oído de solfeo al sentido del ritmo directamente en el pentagrama: tras una cadencia breve y un compás de cuenta previa oyes una frase y la resuelves nota a nota. Otros ejercicios sirven para comparar, seguir una voz y cantar.","sections":"\n      <h3>Resolver melodías de oído</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Cadencia, cuenta previa &amp; pentagrama real:</strong> Una progresión de anclaje (<code>I – vi – IV – V</code> en mayor, <code>i – VI – iv – V</code> en menor) fija la tonalidad, seguida de un compás de cuenta previa y de una frase corta que se muestra directamente en el pentagrama.</li>\n        <li><strong>2. Estilos a elegir:</strong> En la página de selección, elige <strong>Melodía rítmica</strong> (las duraciones ya se muestran en el pentagrama para concentrarte en la altura), <strong>Dictado combinado</strong> (encuentra la altura en el teclado <em>y</em> la figura rítmica <code>1/8</code>, <code>1/4</code>, <code>1/4.</code>, <code>1/2</code> debajo, en cualquier orden) o <strong>Regular (bases)</strong> (blancas regulares para empezar).</li>\n        <li><strong>3. Resolución paso a paso en el pentagrama:</strong> En cuanto se valida una nota, su nombre (<code>Do–Ti</code> o número de grado <code>1–7</code>) aparece bajo el pentagrama y el cursor pasa al siguiente signo de interrogación.</li>\n        <li><strong>4. Volver a escuchar &amp; tocar las notas directamente:</strong> Toca <strong>▶ Escuchar</strong> para oír de nuevo toda la frase sin perder tu progreso. <strong>Repetir</strong> (o tocar directamente una nota ya resuelta o activa en el pentagrama) aísla esa nota con una breve referencia rítmica.</li>\n      </ul>\n\n      <h3>Niveles, tonalidades &amp; controles</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nivel 1 – Do–Fa:</strong> Frases cortas del tetracordo inferior (<code>Do, Re, Mi, Fa</code>).</li>\n        <li><strong>Nivel 2 – Sol–Do:</strong> Frases cortas sobre la mitad superior (<code>Sol, La, Ti, Do</code>).</li>\n        <li><strong>Nivel 3 – Tonalidad completa:</strong> Los siete grados (<code>Do</code> a <code>Do</code>).</li>\n        <li><strong>Nivel 4 – Menor armónica:</strong> La escala menor con el 7.º grado elevado como sensible (<code>Ti</code>).</li>\n        <li><strong>Niveles 5 &amp; 6 – Frases largas:</strong> Más notas y saltos de tríada, primero en mayor y luego en menor armónica.</li>\n        <li><strong>Tonalidad y rango:</strong> Encima de la lista de niveles eliges <strong>Do mayor / Do menor</strong> o <strong>Tonalidades aleatorias</strong>, y <strong>1 octava</strong> o <strong>Varias octavas</strong>. El progreso cuenta por separado para cada combinación. «También practicado» indica en cada nivel las otras combinaciones que ya conoces.</li>\n        <li><strong>Ayudas:</strong> Arriba, ajusta <strong>Tonalidad</strong>, <strong>Pulso: sí/no</strong> y <strong>Tempo (BPM)</strong>; abajo están <strong>Tónica (Do)</strong>, <strong>Siguiente automático</strong> (a la izquierda), <strong>Solo escucha</strong> y el <strong>Examen de categoría</strong>.</li>\n      </ul>\n\n      <h3>Comparación y rasgos musicales</h3>\n      <p><strong>Detectar el cambio:</strong> Compara A con B. En el nivel 3 cada compás tiene dos pulsos. En el nivel 5 escuchas una sola versión. Cuenta desde la izquierda para localizar la nota incorrecta en la partitura.</p>\n      <p><strong>Rasgos musicales:</strong> ¿Sube o baja el volumen? Escucha las pausas para reconocer la articulación y el tiempo entre ataques para el tempo. La tercera sobre la nota final ayuda a distinguir mayor y menor.</p>\n\n      <h3>Varias voces, jazz y canto</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Escuchar voces:</strong> Suenan varias voces a la vez. Elige la partitura de la voz que se pide.</li>\n        <li><strong>Dos preguntas de escucha:</strong> Escucha una frase y responde a las dos preguntas antes de comprobar.</li>\n        <li><strong>Frases de jazz:</strong> Motivos breves de jazz: reconocerlos, completarlos y al final escribirlos en un dictado swing.</li>\n        <li><strong>Repetir una voz cantando:</strong> Escucha varias voces y luego canta sin acompañamiento la que se pide. Solo cuenta la sucesión de notas.</li>\n        <li><strong>Cantar melodías:</strong> Lauscher toca una melodía corta y tú la repites cantando. El micrófono te da una respuesta para cada nota.</li>\n      </ul>\n    "},"solfege":{"tagClass":"tag-sage","tag":"Instrucciones • Solfeo","title":"Cómo funciona el solfeo relativo (Do móvil)","lead":"El solfeo relativo (Do móvil) forja el oído relativo en mayor y en menor: aprendes a reconocer cada grado (Do–Ti, Do–Re–Me–Fa–Sol–Le–Te o números) por su tensión característica dentro de la tonalidad.","sections":"\n      <h3>Cómo funciona cada ronda</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Cadencia de contexto:</strong> Una breve progresión afina tu oído sobre el centro tonal: <code>I – vi – IV – V</code> en mayor o <code>i – VI – iv – V</code> en menor.</li>\n        <li><strong>2. Nota objetivo:</strong> Tras un instante, oyes un único grado aislado del rango activo.</li>\n        <li><strong>3. Responder en el teclado:</strong> Solo las teclas activas muestran su referencia (mayor: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, menor: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em> o <em>números</em> en opción), rodeadas de una tecla de margen; el resto queda atenuado.</li>\n        <li><strong>4. Errores silenciosos &amp; resolución natural:</strong> Una tecla equivocada parpadea sin sonido para preservar tu memoria tonal. La tecla correcta se ilumina y toca su resolución hacia la tónica (<code>Do–Fa</code> hacia abajo, <code>Sol–Ti/Te</code> hacia arriba).</li>\n      </ul>\n\n      <h3>Cantar grados</h3>\n      <p>Aquí cantas tú: después de la cadencia aparece un grado y lo cantas. Lauscher escucha por el micrófono.</p>\n\n      <h3>Mayor, Menor &amp; Tonalidad libre (progresión)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Niveles 1 &amp; 2 – Mitades de escala (4 notas):</strong> Entrada gradual con solo 4 teclas activas: primero la mitad inferior <code>Do–Fa</code> y luego la superior <code>Sol–Do</code> en <code>Do mayor</code> o <code>Do menor</code> fijo.</li>\n        <li><strong>Niveles 3 &amp; 4 – Escala completa (1 octava):</strong> Los 7 grados en <code>Do mayor</code> / <code>Do menor</code> (nivel 3) o en una tonalidad aleatoria fija para toda la sesión (nivel 4).</li>\n        <li><strong>Niveles 5 &amp; 6 – Varias octavas:</strong> Los grados saltan a octavas graves o agudas en <code>Do mayor</code> / <code>Do menor</code> fijo (nivel 5) o en una tonalidad aleatoria fija (nivel 6).</li>\n        <li><strong>Niveles 7 &amp; 8 – Modulaciones:</strong> Cada respuesta correcta cambia de tonalidad: primero en 1 octava (nivel 7) y luego en varias octavas (nivel 8).</li>\n        <li><strong>Mayor y Menor completos:</strong> Todos los niveles existen de forma simétrica para mayor y menor natural.</li>\n        <li><strong>Tonalidad libre (Mayor y Menor):</strong> Elige modo (mayor/menor), cualquiera de las 12 tonalidades (o aleatorio), rango (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>Escala completa</code>) y octava antes de empezar o en cualquier momento desde la insignia superior derecha del ejercicio.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Ayudas, cantar, etiquetas &amp; examen</h4>\n        <p>Arriba, <strong>Cantar</strong> (con <em>pausa para tararear</em> opcional) te invita a cantar hasta el Do / 1, junto al ajuste de <strong>Tempo (BPM)</strong>. Encima del teclado están la <strong>insignia de tonalidad</strong> (toca el acorde de tónica mayor o menor), <strong>Tónica (Do)</strong> y <strong>Repetir</strong>. Abajo, el botón <strong>Bucle</strong> repite la nota cada 3 segundos y <strong>Solo escucha</strong> resuelve automáticamente. Alterna entre <strong>Sílabas</strong> y <strong>Números</strong> (<code>1–7</code> / <code>♭3, ♭6, ♭7</code>) o <strong>Siguiente automático</strong> en los <strong>Ajustes</strong>, y realiza el <strong>Examen de categoría</strong> (Mayor, Menor, Mitades, Mayor y Menor alternados o Tonalidad libre).</p>\n      </div>\n    "},"rhythm":{"tagClass":"tag-sage","tag":"Instrucciones • Ritmo","title":"Cómo funciona el entrenamiento rítmico","lead":"Practica el pulso y el compás, el dictado rítmico, los ritmos de oído &amp; a primera vista y el timing del groove, en un pentagrama de una línea y con el tempo (BPM) que elijas.","sections":"\n      <h3>Los ejercicios de un vistazo</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Cifrado &amp; compás:</strong> Escucha dos compases de percusión (tiempo <code>1</code> acentuado) y distingue <code>4/4</code> &amp; <code>3/4</code> (nivel 1), <code>2/4</code> &amp; <code>6/8</code> (nivel 2) y los compases irregulares <code>5/4</code> &amp; <code>7/8</code> (nivel 3). <strong>Pulso de negra</strong> da la referencia neutra en cualquier momento.</li>\n        <li><strong>Dictado rítmico:</strong> Tras un compás de cuenta previa suena un ritmo en las claves. Hasta el nivel 4 resuelves un patrón tiempo a tiempo: de negras, corcheas y silencios, pasando por contratiempos y tresillos, hasta semicorcheas y síncopas. A partir del nivel 5 oyes varios compases y eliges la notación correcta de cada uno. Te ayudan <strong>Metrónomo (1–4)</strong>, <strong>Repetir el tiempo</strong> o <strong>Repetir compás</strong> y <strong>Siguiente automático</strong>.</li>\n        <li><strong>Pulso y eco:</strong> Toca al pulso hasta llenar todas las casillas. Más adelante también reconoces el compás o repites dos compases.</li>\n        <li><strong>Reproducir un ritmo:</strong> Lauscher toca la cuenta previa y el modelo, y tú repites el ritmo en el <strong>pad</strong> (o con <code>Espacio</code>). El <strong>clic</strong> y <strong>Oír el ritmo</strong> te ayudan; en el nivel 4 (<em>Modo a ciegas</em>) el clic se calla durante tu turno.</li>\n        <li><strong>Tocar ritmos a primera vista:</strong> Aquí no suena nada antes. Lee el ritmo directamente en el pentagrama y tócalo con el metrónomo tras un compás de cuenta previa (nivel 4: <em>sin metrónomo</em>).</li>\n        <li><strong>Línea de tiempo:</strong> Después de tocar ves si cada golpe fue <code>exacto</code>, <code>justo</code>, <code>fallado</code> o <code>de más</code>.</li>\n        <li><strong>Groove, acentos &amp; micro-timing:</strong> Nivel 1: <em>estilos de groove</em> (marcha, backbeat, síncopa, swing, 3 contra 2); nivel 2: <em>acento de cencerro</em> a contratiempo (<code>1</code>–<code>4+</code>); nivel 3: <em>microtiming (±55 ms)</em> y nivel 4: <em>microtiming pro (±28 ms)</em> (por delante, in the pocket o laid-back).</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Consejos &amp; examen de categoría</h4>\n        <p>Empieza <strong>Reproducir un ritmo</strong> con el <strong>clic activado</strong> hacia 80–95 BPM y activa <strong>Siguiente automático</strong> abajo a la izquierda si quieres. Cuando tu pulso sea sólido, acepta el reto del <strong>modo a ciegas</strong>, de la <strong>lectura rítmica sin metrónomo</strong>, de <strong>Solo escucha</strong> o del <strong>Examen</strong>.</p>\n      </div>\n    "},"production":{"tagClass":"tag-lilac","tag":"Instrucciones • Producción & mezcla","title":"Cómo funciona el entrenamiento de producción & mezcla","lead":"Entrena tu oído de estudio desde los fundamentos hasta la mezcla de banda: ondas senoidales aisladas y EQ en ruido rosa, además de panorama estéreo, boost/cut de EQ, balance de volumen, profundidad de reverb y compresión sobre grooves multipista reales.","sections":"\n      <h3>Los ejercicios</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Reconocer frecuencias (onda senoidal):</strong> Escucha una onda senoidal nivelada desde el subgrave (<code>63 Hz</code>) hasta el aire de los agudos (<code>12 kHz</code>) en <strong>5 bandas principales</strong>, <strong>8 bandas de octava</strong> o <strong>12 bandas</strong> e identifícala. Con <strong>“Ref.: 1 kHz”</strong> recalibras tu oído en cualquier momento.</li>\n        <li><strong>Realce de EQ en ruido rosa:</strong> En la <strong>práctica libre</strong>, el ruido rosa continuo arranca de inmediato con el realce de EQ objetivo activo (Nivel 1: EQ ancho <code>+10 dB / Q 1,6</code>, Nivel 2: EQ de octava <code>+8,5 dB / Q 2,6</code>, Nivel 3: Quirúrgico <code>+7 dB / Q 4,2</code>). Cambia con suavidad a la señal sin procesar cuando quieras desde la tarjeta superior <strong>Neutro</strong> o el botón <strong>“Oír neutro”</strong>. En el modo <strong>Solo escuchar</strong>, la app reproduce primero un breve <em>ruido neutro</em>, luego más largo el <em>realce de EQ</em> y muestra la banda automáticamente tras una breve pausa.</li>\n        <li><strong>Imagen estéreo y Panorama:</strong> Escucha arreglos multipista cortos (<em>Soul-Funk, Pop acústico, Jazz-Bossa, Chamber-Pop</em>) y ubica el instrumento pedido entre izquierda y derecha: el <strong>Nivel 1</strong> usa <strong>5 zonas</strong> (<code>L 100 %</code> a <code>R 100 %</code>), el <strong>Nivel 2</strong> afina a <strong>7 matices</strong>, el <strong>Nivel 3</strong> ofrece un <strong>control continuo</strong> (tolerancia de <code>±15 %</code>) y el <strong>Nivel 4</strong> te pide colocar <strong>3 instrumentos a la vez</strong> en el escenario. El <strong>bucle continuo (Loop)</strong> se activa automáticamente; con <strong>“Prueba I / D”</strong> compruebas tus auriculares y, tras resolver, el <strong>escenario semicircular</strong> junto con <strong>“Mezcla completa” / “Solo”</strong> te dejan explorar toda la mezcla.</li>\n        <li><strong>EQ en mezcla de banda (Boost y Cut):</strong> Detecta ajustes paramétricos directamente sobre el bus general de la banda o en una pista individual — desde <strong>5 bandas principales (+Boost)</strong> hasta <strong>Boost y Cut</strong>, <strong>7 bandas</strong> y <strong>Pista individual en mezcla</strong> (con conmutación A/B en vivo frente a <strong>Neutro</strong> y comparación Solo tras resolver).</li>\n        <li><strong>Balance de volumen:</strong> Calcula desviaciones de nivel de un instrumento en <strong>5 o 7 zonas en dB</strong> o, en los <strong>Niveles 3 y 4</strong>, mueve <strong>uno o dos faders en vivo</strong> hasta igualar exactamente la mezcla de referencia (tolerancia de <code>±1,5 dB</code>).</li>\n        <li><strong>Profundidad y Espacio:</strong> Percibe la tercera dimensión de la mezcla — qué tan cerca o atrás se sitúa un instrumento en la sala (<strong>3 o 4 planos de profundidad</strong>), distingue <strong>tamaños de sala</strong> (<em>Seco · Sala pequeña · Plate · Gran sala</em>) y, en el <strong>Nivel 4</strong>, coloca <strong>3 instrumentos</strong> de delante hacia atrás.</li>\n        <li><strong>Compresión y Dinámica:</strong> Entrena el oído dinámico sin trucos de volumen (con compensación automática de ganancia): elige la mezcla comprimida en la <strong>comparación A/B</strong>, distingue el <strong>nivel de compresión</strong>, el <strong>tiempo de ataque</strong> (<em>Rápido / suave</em> frente a <em>Lento / con pegada</em>) y el <strong>carácter dinámico</strong> (<em>Punchy · Suave · Bombeo</em>) — con curva de transferencia y medidor de reducción de ganancia en vivo al resolver.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Auriculares, cuidado auditivo y examen</h4>\n        <p>Para <strong>Imagen estéreo y Panorama</strong> se recomiendan <strong>auriculares</strong> cerrados o abiertos (o monitores de estudio bien alineados); además, los ejercicios de mezcla de banda están calibrados para seguir siendo claros incluso en dispositivos móviles. Un limitador de seguridad a -14 dBFS, compensación de sonoridad en 2–4 kHz y fundidos suaves evitan la fatiga. Tras un fallo, te ayudan <strong>¿Por qué? (con solución)</strong>, la comparación directa con <strong>Neutro</strong> y un ligero <strong>realce de enfoque</strong> del instrumento buscado en imagen estéreo. Cuando te sientas seguro, ponte a prueba en el <strong>examen de la categoría</strong> — hasta los exámenes de mezcla de estudio <strong>Nivel 5 (EQ y Balance)</strong> y <strong>Nivel 6 (Espacio y Dinámica)</strong>.</p>\n      </div>\n    "},"modes":{"tagClass":"tag-peach","tag":"Instrucciones • Escalas & modos","title":"Cómo funciona el entrenamiento de escalas & modos","lead":"Olvida la memorización abstracta: escucha cada modo con todo su color musical, sobre una misma fundamental o transpuesto a otras tonalidades, con un colchón de cuerdas en la fundamental que puedes activar.","sections":"\n      <h3>Los ejercicios de un vistazo</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Reconocer un modo / una escala:</strong> Primero suena una <strong>quinta de anclaje</strong> neutra (sin tercera), seguida de la escala ascendente de 8 notas: 4 modos básicos en el nivel 1 (<code>jónico, eólico, dórico, mixolidio</code>), los 7 en <code>Do</code> en el nivel 2 y los 7 transpuestos en el nivel 3.</li>\n        <li><strong>Nota característica &amp; color:</strong> Tras la quinta de anclaje, un breve giro aísla el grado distintivo (<code>♯4</code> lidio, <code>♭7</code> mixolidio, <code>♮6</code> dórico, <code>♭2</code> frigio o la sensible <code>♮7</code> de la <strong>menor armónica</strong>), separado en modos mayores (nivel 1), menores (nivel 2) y todos + menor armónica sobre fundamentales variadas (nivel 3).</li>\n        <li><strong>Cadencias modales &amp; bucles de acordes:</strong> Encadenamientos característicos de dos o tres acordes (<code>i – IV</code> dórico, <code>I – ♭VII</code> mixolidio, <code>I – II</code> lidio, <code>i – ♭II</code> frigio): 4 bucles estándar en <code>Do</code> (nivel 1) y luego los 6 bucles modales transpuestos (nivel 2). Aquí, un bucle de acordes es una breve sucesión de acordes que hace audible el color del modo.</li>\n        <li><strong>Tocar escalas y modos:</strong> Toca la escala indicada paso a paso hacia arriba, en tu teclado o en el teclado en pantalla. Después de mayor y menor llegan los modos, y luego las menores armónica y melódica y las pentatónicas.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Colchón de fundamental, quinta de anclaje &amp; comparación</h4>\n        <p>Piensa en paralelo y no en relativo: compara cada modo sobre la <strong>misma fundamental</strong>. El botón <strong>«Colchón de fundamental: sí/no»</strong> añade un colchón de cuerdas continuo bajo el modo; toca <strong>«Quinta de anclaje»</strong> (o la tarjeta de la izquierda) en cualquier momento y compara los dos colores tras un error con <strong>Tu elección</strong> y <strong>Buscado</strong>. <strong>Bucle</strong>, <strong>Solo escucha</strong> y el <strong>Examen</strong> están incluidos.</p>\n      </div>\n    "},"warmup":{"tagClass":"tag-sage","tag":"Instrucciones • Calentamiento vocal","title":"Cómo funciona el calentamiento vocal guiado","lead":"Pensado para ensayos de coro, clases de canto y rutinas diarias: elige entre 5 tesituras (SATB) y lanza uno de los 5 programas guiados, con esfera de respiración, teclado interactivo y transposición instantánea.","sections":"\n      <h3>5 programas a elegir &amp; 4 fases</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>5 programas adaptados:</strong> Según tu tiempo, lanza el <strong>Calentamiento completo (5 min)</strong> (4 fases, 11 ejercicios con escalas mayor y menor), el <strong>Calentamiento exprés (~3 min)</strong>, <strong>Escalas (Mayor y Menor)</strong>, <strong>Arpegios &amp; paso de registros</strong> o <strong>Respiración coral &amp; afinación</strong>.</li>\n        <li><strong>Fase 1 – Respiración &amp; cuerpo:</strong> Una esfera de respiración sobre <code>ffff / ssss</code> y suaves impulsos (<code>P – T – K</code>) despiertan el apoyo abdominal sin tensión en la laringe.</li>\n        <li><strong>Fase 2 – Resonancia &amp; colocación:</strong> Boca cerrada / vibración de labios (<code>Mmm / Brrr</code>) y suspiros descendentes de quinta (<code>5–4–3–2–1</code>) unen suavemente los registros.</li>\n        <li><strong>Fases 3 &amp; 4 – Escalas, arpegios &amp; coro:</strong> Escalas completas de octava en <strong>mayor y menor natural, armónica y melódica</strong> junto con arpegios que modulan por semitonos adaptados a <strong>coro medio, soprano, contralto, tenor o bajo</strong>, seguidos del deslizamiento vocálico (<code>U → O → A → E → I</code>) y de un acorde SATB apilado.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Controles en directo &amp; teclado</h4>\n        <p>Arriba, cambia en cualquier momento <strong>Tesitura (SATB)</strong>, <strong>Sonido de acompañamiento</strong> (piano, piano + voz o voz) y <strong>Tempo</strong>, o navega entre pasos con las <strong>pastillas de fase</strong>. Abajo, ajusta con <strong>«−1 / +1 semitono»</strong> y <strong>«Repetir»</strong>, o toca directamente notas de referencia en el <strong>teclado interactivo</strong>.</p>\n      </div>\n    "},"notation":{"tagClass":"tag-sage","tag":"Instrucciones • Notación & lectura de notas","title":"Cómo funciona el entrenamiento de lectura de notas","lead":"Lee notas, intervalos y acordes en distintas claves, escríbelos tú y anota lo que oyes.","sections":"\n      <h3>Leer notas</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Notas sueltas:</strong> En clave de <strong>Sol</strong>, <strong>Fa</strong>, <strong>Do en 3.ª</strong>, <strong>Do en 4.ª</strong>, en <strong>mezcla de claves</strong> (alterna cada 3 notas con aviso) o en el <strong>gran pentagrama</strong> (Sol + Fa unidos por una llave), la franja de color de la izquierda indica la nota que hay que tocar en el teclado para que avance la fila.</li>\n        <li><strong>Leer acordes:</strong> Se muestran en el pentagrama tríadas y acordes de séptima apilados. Elige la <strong>ficha de símbolo</strong> correcta (p. ej., <code>E, Em, E7, Esus4</code>): nivel 1 (tríadas en Sol), nivel 2 (tríadas en Fa), nivel 3 (inversiones en ambas claves) y nivel 4 (todos los tipos &amp; séptimas).</li>\n        <li><strong>Leer intervalos:</strong> Las notas se suceden en un intervalo melódico y se superponen en uno armónico. Cuenta ambas. Desde el nivel 3, indica también la calidad. La tonalidad aleatoria cambia cada ocho pares.</li>\n        <li><strong>Lectura con armaduras:</strong> Lee frases enteras con la armadura al principio del pentagrama.</li>\n        <li><strong>Canto a primera vista:</strong> Oyes la primera nota y cantas a tu propio ritmo. El micrófono comprueba las alturas.</li>\n        <li><strong>Errores &amp; Saltar:</strong> Una tecla o ficha equivocada se marca como error y pausa la fila para comprobar con calma la posición, la clave o la inversión. Toca <strong>Saltar</strong> para ver la respuesta y continuar.</li>\n      </ul>\n\n      <h3>Escribir notas</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Escribir intervalos:</strong> Coloca la segunda nota en el pentagrama, elige su alteración y compruébala.</li>\n        <li><strong>Escribir acordes:</strong> Añade las notas que faltan sobre el bajo en posición cerrada. Para cambiar una nota, selecciónala abajo.</li>\n        <li><strong>Escribir escalas:</strong> Las ocho notas ya están puestas. Añade los sostenidos y bemoles que faltan y escucha tu escala antes de comprobarla.</li>\n      </ul>\n\n      <h3>Dictados</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Huecos melódicos:</strong> Escucha toda la melodía, elige un hueco y coloca la altura en el pentagrama. El ritmo ya está dado.</li>\n        <li><strong>Notación rítmica:</strong> Escribe cada compás libremente en la línea rítmica, con figuras, silencios, puntillos, ligaduras y tresillos.</li>\n        <li><strong>Dictado melódico (libre):</strong> Elige la figura y coloca la altura en el pentagrama. Aquí escribes tú el ritmo y las notas.</li>\n        <li><strong>Dictado a dos voces:</strong> Suenan dos voces a la vez. Al principio escribes una, después las dos.</li>\n      </ul>\n\n      <h3>Teoría musical y tablatura</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Identificar la tonalidad:</strong> Reconoce la tonalidad por la armadura. La misma armadura puede ser mayor o menor.</li>\n        <li><strong>Identificar la escala:</strong> Los semitonos revelan el tipo.</li>\n        <li><strong>Leer el compás:</strong> Cada corchete marca un pulso. El 2/2 (alla breve) tiene dos pulsos de blanca y el 4/4, cuatro de negra.</li>\n        <li><strong>Símbolos e indicaciones:</strong> Dinámica, tempo, articulación, adornos y signos de recorrido como <strong>Segno</strong> y <strong>Coda</strong>. Para consultarlos, abre <strong>Símbolos e indicaciones</strong> en la sección Saber, con ejemplos sonoros.</li>\n        <li><strong>Tablatura:</strong> Lee números y acordes para guitarra y bajo, coloca digitaciones y escribe frases de oído. La tablatura tiene sus propias instrucciones.</li>\n      </ul>\n\n      <h3>Niveles &amp; armaduras</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Notas sueltas:</strong> Nivel 1 (5 líneas &amp; 4 espacios), nivel 2 (<code>±2 líneas adicionales</code>), nivel 3 (<code>±3 líneas adicionales</code>) y nivel 4 con sostenidos/bemoles (<code>♯</code>/<code>♭</code>) o <strong>becuadros (<code>♮</code>)</strong> cuando hay una armadura activa, en notación internacional o alemana.</li>\n        <li><strong>Armaduras (1–6 ♯/♭):</strong> Selecciona una tonalidad concreta o un grupo rotativo (fácil, intermedio, todas) en la página de notación o mediante <strong>Tonalidad</strong> durante el ejercicio.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Controles de audio, solo escucha &amp; examen</h4>\n        <p>Encima de las respuestas, <strong>Sonido de nota: sí/no</strong> silencia por completo el audio para leer a primera vista en silencio. Abajo, <strong>▶ Escuchar la nota</strong> / <strong>▶ Escuchar el acorde</strong> da una referencia opcional en la práctica libre, mientras que en el <strong>Examen de categoría</strong> el botón pasa a ser <strong>▶ Referencia</strong> (<code>Sol4</code> / <code>Fa3</code> / <code>Do4</code>) para no revelar la solución. A la derecha, <strong>Solo escucha</strong> avanza con lectura automática según el <strong>Tempo</strong> elegido (de <em>muy lento</em> a <em>muy rápido</em>).</p>\n      </div>\n    "},"tablature":{"tagClass":"tag-sage","tag":"Instrucciones • Tablatura","title":"Cómo funciona «Leer tablaturas»","lead":"Una tablatura te muestra dónde poner los dedos. Aquí aprendes a nombrar la cuerda y la nota.","sections":"\n      <h3>Cómo es una ronda</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Mira el primer número:</strong> Siempre se pregunta por el primer número, el que más resalta. Los números claros vienen después.</li>\n        <li><strong>2. Responde:</strong> En el nivel 1 tocas la cuerda; desde el nivel 2, la nota en el teclado. La octava no importa.</li>\n        <li><strong>3. Escucha:</strong> Tras la respuesta correcta suena la nota y la fila avanza. Con <strong>Escuchar la nota</strong> la oyes antes de responder.</li>\n        <li><strong>4. Errores:</strong> El escenario te muestra cómo contar hasta la respuesta. El mismo punto vuelve más tarde.</li>\n      </ul>\n\n      <h3>Los cuatro niveles</h3>\n      <ul class=\"article-steps-list\">\n        <li data-tab-instrument=\"guitar\"><strong>Nivel 1, líneas y cuerdas:</strong> La cuerda e aguda está arriba y la cuerda E grave, abajo. La cuerda 1 es la más aguda.</li>\n        <li data-tab-instrument=\"bass\"><strong>Nivel 1, líneas y cuerdas:</strong> La cuerda G aguda está arriba y la cuerda E grave, abajo. La cuerda 1 es la más aguda.</li>\n        <li><strong>Nivel 2, notas hasta el traste 3:</strong> Cuenta hacia arriba desde la cuerda al aire; cada traste es un semitono.</li>\n        <li><strong>Nivel 3, primera posición con ♯ y ♭:</strong> Ahora se suman todas las notas hasta el traste 4.</li>\n        <li data-tab-instrument=\"guitar\"><strong>Nivel 4, trastes 5 a 12:</strong> El traste 5 suena como la siguiente cuerda más aguda al aire. En la cuerda G es ya el traste 4. En el traste 12 vuelve a aparecer el nombre de la cuerda.</li>\n        <li data-tab-instrument=\"bass\"><strong>Nivel 4, trastes 5 a 12:</strong> El traste 5 suena como la siguiente cuerda más aguda al aire. En el traste 12 vuelve a aparecer el nombre de la cuerda.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Practicar sin sonido</h4>\n        <p>Con <strong>Sonido de nota: sí/no</strong>, encima de las respuestas, desactivas la nota que suena tras responder. <strong>Solo escuchar</strong> toca los números uno tras otro y te dice la respuesta.</p>\n      </div>\n    "},"tablature-ear":{"tagClass":"tag-sage","tag":"Instrucciones • Tablatura","title":"Cómo funciona «Tablatura de oído»","lead":"Oyes una frase corta y compruebas qué tablatura coincide con ella. Así también notas si un número está mal en una tablatura de internet.","sections":"\n      <h3>Cómo es una ronda</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Escucha:</strong> Toca <strong>Escuchar</strong>. Las tres tablaturas empiezan en el mismo lugar. <strong>Nota inicial</strong> toca solo la primera nota; <strong>Frase</strong>, todo otra vez.</li>\n        <li><strong>2. Compara:</strong> Busca los puntos en que difieren las tablaturas y escucha con atención justo ahí.</li>\n        <li><strong>3. Responde:</strong> Toca la tablatura correcta. Después la frase suena otra vez y la marca avanza con ella. Con un toque sigues enseguida.</li>\n        <li><strong>4. Errores:</strong> El número distinto aparece enmarcado. Con <strong>Tu elección</strong> y <strong>Buscada</strong> oyes las dos versiones y las comparas. La misma frase vuelve más tarde.</li>\n      </ul>\n\n      <h3>Los cuatro niveles</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nivel 1, subir o bajar:</strong> Tres o cuatro notas. Lo decisivo es dónde sube la melodía y dónde baja.</li>\n        <li><strong>Nivel 2, el traste exacto:</strong> Cinco notas. Un número se desvía uno o dos trastes, o dos notas están intercambiadas.</li>\n        <li><strong>Nivel 3, riffs con ritmo:</strong> Un compás tras cuatro clics suaves. Las plicas y las barras muestran qué notas son cortas.</li>\n        <li><strong>Nivel 4, encontrar el error:</strong> Ahora hay una sola tablatura y uno de sus números está mal. Encuentra la nota que suena distinta. La primera siempre es correcta. Tras un error comparas <strong>Escrito</strong> con <strong>Tocado</strong>.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>¿Demasiado rápido?</h4>\n        <p>Baja el tempo. Tararear ayuda: si cantas una nota, es más fácil notar si la siguiente es más aguda o más grave.</p>\n      </div>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>Oír bien las notas graves</h4>\n        <p>Usa preferiblemente auriculares. El altavoz del móvil apenas reproduce las notas graves del bajo.</p>\n      </div>\n    "},"tablature-symbols":{"tagClass":"tag-lilac","tag":"Instrucciones • Tablatura","title":"Cómo funcionan los «Signos de ejecución»","lead":"Los números dicen dónde pisar. Los signos dicen cómo se toca la nota. Aquí aprendes las dos formas: impresa y tal como aparece en las tablaturas de internet.","sections":"\n      <h3>Cómo es una ronda</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Lee:</strong> Unas veces ves un signo y buscas su significado; otras, al revés. <strong>Pista</strong> te da una ayuda.</li>\n        <li><strong>2. Responde:</strong> Después aparece el nombre del signo en el escenario y oyes cómo suena. Antes, ambas cosas delatarían la solución.</li>\n        <li><strong>3. Errores:</strong> Descubres a qué signo corresponde tu elección y puedes intentarlo otra vez. Los dos vuelven más tarde.</li>\n      </ul>\n\n      <h3>Nivel 1: signos básicos</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Cuerda al aire</strong> <code>0</code>: Tocas la cuerda sin pisarla.</li>\n        <li><strong>Nota apagada</strong> <code>x</code>: La mano del mástil solo roza la cuerda. Se oye un clic, sin nota clara.</li>\n        <li><strong>Números superpuestos:</strong> Todas las notas se tocan a la vez.</li>\n        <li><strong>Hammer-on</strong> <code>5h7</code>: Solo pulsas la primera nota. Para la segunda, un dedo de la mano del mástil golpea la cuerda.</li>\n        <li><strong>Pull-off</strong> <code>7p5</code>: Retiras el dedo y suena la nota más grave.</li>\n        <li><strong>Slide</strong> <code>5/7</code> y <code>7&#92;5</code>: El dedo se desliza por la cuerda hasta el número siguiente, hacia arriba o hacia abajo.</li>\n        <li><strong>Bend</strong> <code>7b8</code>: Empujas la cuerda hacia un lado hasta que la nota sube.</li>\n        <li><strong>Vibrato</strong> <code>7~</code>: El dedo que pisa mueve ligeramente la cuerda y la nota ondula.</li>\n      </ul>\n\n      <h3>Nivel 2: más signos</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Bend de medio tono</strong> <code>7b8</code>: La flecha lleva ½. Subes un semitono, lo mismo que un traste.</li>\n        <li><strong>Bend de un tono</strong> <code>7b9</code>: La flecha lleva «full». Subes un tono entero, lo mismo que dos trastes.</li>\n        <li><strong>Bend y release</strong> <code>7b9r7</code>: Subes la cuerda y la dejas volver.</li>\n        <li><strong>Palm mute</strong> <code>PM---</code>: El canto de la mano descansa suavemente sobre las cuerdas, junto al puente. Suena corto y apagado. La línea discontinua muestra cuánto dura.</li>\n        <li><strong>Let ring</strong> <code>let ring---</code>: Las notas siguen sonando y se superponen.</li>\n        <li><strong>Armónico natural</strong> <code>&lt;12&gt;</code>: Rozas la cuerda justo encima de la barra del traste, sin presionarla. La nota suena clara como una campana.</li>\n        <li><strong>Tapping</strong> <code>12t</code>: Un dedo de la mano que pulsa golpea el traste.</li>\n        <li><strong>Trino</strong> <code>5tr7</code>: Alternas rápido entre dos notas.</li>\n        <li><strong>Púa hacia abajo</strong> <code>d</code>: Atacas la cuerda hacia abajo, hacia el suelo. Impreso, el signo es cuadrado y está abierto por abajo.</li>\n        <li><strong>Púa hacia arriba</strong> <code>u</code>: Atacas la cuerda hacia arriba. Impreso, el signo parece una V.</li>\n        <li><strong>Número entre paréntesis</strong> <code>(5)</code>: La nota solo sigue sonando, o la tocas suave. La leyenda te dice cuál de las dos vale.</li>\n      </ul>\n\n      <h3>Nivel 3: de oído</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Escucha:</strong> Todas las opciones empiezan en el mismo traste. Escucha con atención y elige el signo que encaja.</li>\n        <li><strong>Al subir:</strong> En el hammer-on, la segunda nota sube de golpe sin otra pulsación. En el slide se desliza traste a traste. En el bend sube sin escalones.</li>\n        <li><strong>Al bajar:</strong> ¿Oyes una segunda pulsación? Entonces se pulsan las dos notas. En el pull-off, la nota baja de golpe. En el slide oyes un instante la nota del traste intermedio.</li>\n        <li><strong>Una nota:</strong> ¿Se mantiene, ondula o sube uno o dos trastes?</li>\n        <li><strong>Compara:</strong> Después de un error, <strong>Tu elección</strong> y <strong>Buscada</strong> reproducen los dos sonidos.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Sin norma fija</h4>\n        <p>Las tablaturas no son uniformes. El mismo signo puede verse distinto o significar otra cosa. A menudo hay una leyenda al principio o al final, y es la que vale.</p>\n      </div>\n    "},"tablature-chords":{"tagClass":"tag-lilac","tag":"Instrucciones • Tablatura","title":"Cómo funciona «Acordes en tablatura»","lead":"En una tablatura, un acorde forma un dibujo de números. Aquí aprendes a reconocerlo de un vistazo, sin leer cada número por separado.","sections":"\n      <h3>Cómo es una ronda</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Mira:</strong> Los números uno sobre otro se tocan juntos; los que están uno al lado del otro, uno tras otro. En una línea sin número, la cuerda no suena.</li>\n        <li><strong>2. Escucha si quieres:</strong> <strong>Escuchar el acorde</strong> toca el acorde. Así también oyes si suena mayor o menor.</li>\n        <li><strong>3. Responde:</strong> Toca el nombre correcto. Después, el escenario muestra las notas del acorde.</li>\n        <li><strong>4. Errores:</strong> El escenario te dice cómo reconocerías el acorde que elegiste. Con <strong>Tu elección</strong> y <strong>Buscada</strong> comparas cómo suenan los dos.</li>\n      </ul>\n\n      <h3>Los cuatro niveles</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nivel 1, acordes abiertos:</strong> Ocho acordes con cuerdas al aire, primero juntos y luego nota a nota.</li>\n        <li><strong>Nivel 2, acordes de séptima:</strong> Ocho acordes abiertos con séptima, que da tensión al sonido.</li>\n        <li><strong>Nivel 3, arpegiados:</strong> Acordes de los niveles 1 y 2 en arpegio. Vuelve a juntar los números en un solo acorde mentalmente.</li>\n        <li><strong>Nivel 4, cejilla y power chords:</strong> Estas formas se pueden mover y el nombre cambia con ellas. Un power chord solo tiene fundamental y quinta, por eso no es mayor ni menor.</li>\n      </ul>\n\n      <h3>En qué fijarte</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>El número de abajo:</strong> En todos los acordes de este ejercicio, la nota más grave es la fundamental.</li>\n        <li><strong>Mismos números, otras cuerdas:</strong> E y Am tienen casi el mismo dibujo. En Am está una línea más arriba.</li>\n        <li><strong>Mayor o menor:</strong> La diferencia es un solo número, a un traste de distancia.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Un acorde, muchas posiciones</h4>\n        <p>Cada acorde se puede tocar en varios sitios. En los niveles 1 a 3 ves siempre la misma posición; en el nivel 4, algunos acordes aparecen en dos sitios. Encontrarás más en el mástil, en «Herramientas».</p>\n      </div>\n    "},"tablature-place":{"tagClass":"tag-lilac","tag":"Instrucciones • Tablatura","title":"Cómo funciona «Colocar los dedos»","lead":"Aquí colocas tú: lees una nota o un acorde y tocas la cuerda y el traste en el mástil.","sections":"\n      <h3>Cómo es una ronda</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Lee:</strong> El escenario nombra una nota o un acorde. El mástil está orientado como la tablatura, con la cuerda aguda arriba.</li>\n        <li><strong>2. Coloca:</strong> Toca una cuerda y un traste. Cada nota suena. En los acordes, un segundo toque convierte la nota en una <strong>X</strong>: esa cuerda no se toca. El tercer toque vuelve a vaciar el sitio. Otro traste de la misma cuerda mueve el dedo.</li>\n        <li><strong>3. Comprueba:</strong> Las notas cuentan al momento. En los acordes, toca <strong>Comprobar</strong> cuando tu posición esté lista.</li>\n        <li><strong>4. Errores:</strong> Solo se marca lo que no encaja. Con <strong>Buscado</strong> oyes entonces cómo debe sonar el acorde. Con <strong>Siguiente</strong> ves la solución.</li>\n      </ul>\n\n      <h3>Los cinco niveles</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nivel 1, una nota:</strong> Notas naturales hasta el traste 4. Basta con un sitio correcto; después, los círculos muestran los demás.</li>\n        <li><strong>Nivel 2, todos los sitios:</strong> Las doce notas, por zonas hasta el traste 12. Aquí buscas cada sitio donde está la nota.</li>\n        <li><strong>Nivel 3, acordes abiertos:</strong> Ocho acordes con cuerdas al aire.</li>\n        <li><strong>Nivel 4, acordes de séptima:</strong> Ocho acordes abiertos con séptima.</li>\n        <li><strong>Nivel 5, cejilla y power chords:</strong> Formas móviles hasta el traste 9, sin cuerdas al aire.</li>\n      </ul>\n      <p>Los niveles 1 y 2 también existen para bajo; los de acordes, solo para guitarra.</p>\n\n      <h3>Cuándo vale una posición</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Solo notas del acorde:</strong> No sobra ninguna nota y no falta ninguna. En los acordes de séptima puede faltar la quinta, como en el C7 habitual.</li>\n        <li><strong>Fundamental abajo:</strong> La nota más grave es la fundamental.</li>\n        <li><strong>Se puede tocar:</strong> Bastan cuatro dedos. No tiene que ser la posición más conocida, y a menudo bastan tres cuerdas.</li>\n        <li><strong>Cuerdas mudas:</strong> Una cuerda con X y una cuerda sin marcar cuentan igual, ninguna suena. La X te ayuda a pensar, pero no es obligatoria. Una cuerda al aire que suena lleva el 0.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Con el teclado</h4>\n        <p>Las flechas te mueven por el mástil, Intro o la barra espaciadora toca el sitio elegido y Supr vacía la cuerda. Si los atajos de teclado están activados, un número coloca directamente ese traste en la cuerda actual.</p>\n      </div>\n    "},"tablature-dictation":{"tagClass":"tag-lilac","tag":"Instrucciones • Tablatura","title":"Cómo funciona «Dictado de tablatura»","lead":"Oyes una frase corta y la escribes en tablatura nota a nota. Así practicas justo lo que necesitas para sacar canciones de oído.","sections":"\n      <h3>Cómo es una ronda</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Escucha:</strong> La frase suena enseguida. Con <strong>Escuchar la frase</strong> la oyes las veces que quieras. Una marca avanza por la tablatura y muestra qué nota está sonando.</li>\n        <li><strong>2. Escribe:</strong> Toca una cuerda y un traste en el mástil. La nota suena, su número aparece en el lugar marcado de la tablatura y le toca al siguiente.</li>\n        <li><strong>3. Compara:</strong> <strong>Mi tablatura</strong> toca lo que has escrito hasta ahora. Toca un lugar de la tablatura para oírlo y cambiarlo. La tecla de borrar quita una nota.</li>\n        <li><strong>4. Comprueba:</strong> Nada cuenta hasta que tocas <strong>Comprobar</strong>. Las notas correctas reciben una marca y se quedan. De la primera nota equivocada sabrás si es demasiado aguda o demasiado grave.</li>\n      </ul>\n      <p><strong>Siguiente</strong> resuelve el ejercicio y te muestra la tablatura completa.</p>\n\n      <h3>Los cuatro niveles</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nivel 1, frase corta:</strong> Tres o cuatro notas. La primera ya está.</li>\n        <li><strong>Nivel 2, cinco notas:</strong> Melodías cortas. La primera nota ya está.</li>\n        <li><strong>Nivel 3, riffs:</strong> Un compás. El ritmo está escrito debajo de las líneas y tú buscas las notas. Cuatro tiempos suaves marcan la entrada.</li>\n        <li><strong>Nivel 4, sin nota inicial:</strong> Melodías y riffs en los que también encuentras tú la primera nota.</li>\n      </ul>\n\n      <h3>Cuándo cuenta una nota</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Decide el sonido:</strong> Muchas notas están en varias cuerdas. Cada lugar que suena exactamente a la misma altura es correcto.</li>\n        <li><strong>La sección ayuda:</strong> Todas las notas de la frase están en los cinco trastes que ves.</li>\n        <li><strong>Cuenta el primer intento:</strong> Después puedes corregir con calma.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>Para el bajo</h4>\n        <p>Usa preferiblemente auriculares. El altavoz del móvil apenas reproduce las notas graves del bajo.</p>\n      </div>\n\n      <div class=\"article-highlight-box\">\n        <h4>Con el teclado</h4>\n        <p>Las flechas te mueven por el mástil, Intro o la barra espaciadora escribe la nota y Supr la borra. Si los atajos de teclado están activados, un número escribe directamente ese traste en la cuerda actual.</p>\n      </div>\n    "}};
const RHYTHM_INSTRUMENTS_DATA_ES = [{"category":"drumset","tag":"Batería • Base grave","tagClass":"tag-peach","name":"Bombo / kick","role":"Peso e impacto en el grave (~50–120 Hz)","earTip":"Golpe grave y seco en el pecho sobre los tiempos fuertes: forma la base junto con el bajo.","desc":"El tambor más grande de la batería, accionado con el pie mediante un pedal. Ancla los tiempos pesados (a menudo 1 y 3, o las cuatro negras regulares en la música electrónica) y se engancha con el bajo.","rhythmKey":"inst-kick","btnLabel":"Escuchar el bombo"},{"category":"drumset","tag":"Batería • Chasquido del backbeat","tagClass":"tag-peach","name":"Caja (snare)","role":"Acento seco en los tiempos 2 y 4","earTip":"Chasquido breve y restallante de la bordonera en el centro del espectro: da firmeza a casi cualquier ritmo de pop o rock.","desc":"Una bordonera metálica tensada bajo el parche resonante vibra con cada golpe, produciendo el chasquido incisivo del pop/rock, las sutiles ghost notes y los redobles cerrados.","rhythmKey":"inst-snare","btnLabel":"Escuchar caja y redoble"},{"category":"drumset","tag":"Batería • Subdivisiones","tagClass":"tag-peach","name":"Charles (hi-hat) & platos (ride / crash)","role":"Precisión del flujo y puntuación de la estructura","earTip":"Siseo plateado y brillante en lo más alto del espectro: corto y preciso cerrado, amplio y chispeante abierto.","desc":"Dos platos accionados con el pie (charles) dividen corcheas o semicorcheas con soltura. El gran plato ride lleva el swing del jazz, mientras que los platos crash marcan la entrada del estribillo.","rhythmKey":"inst-hat","btnLabel":"Escuchar la subdivisión del charles"},{"category":"drumset","tag":"Batería • Breaks melódicos","tagClass":"tag-peach","name":"Toms (toms agudos & tom de base)","role":"Transiciones, breaks y bajadas en cascada","earTip":"Golpes redondos y huecos sin zumbido de bordonera que descienden por escalones del agudo al grave.","desc":"Tambores afinados sin bordonera inferior. Ordenados del agudo al grave, recorren la batería para anunciar la llegada del estribillo.","rhythmKey":"inst-toms","btnLabel":"Escuchar un break de toms"},{"category":"world","tag":"Percusión de mano • Versátil","tagClass":"tag-lilac","name":"Cajón (cajón peruano)","role":"Minibatería acústica portátil","earTip":"Alternancia entre un grave cálido de madera en el centro y un chasquido seco tipo caja en el borde superior.","desc":"Originaria del Perú, esta caja de madera sobre la que uno se sienta produce un bajo profundo en el centro y un chasquido de caja gracias a las cuerdas internas situadas bajo el borde superior.","rhythmKey":"inst-cajon","btnLabel":"Escuchar un groove de cajón"},{"category":"world","tag":"Percusión de mano • Latina & pop","tagClass":"tag-lilac","name":"Congas & bongós","role":"Grooves cantables y adornos chispeantes","earTip":"Pares de alturas cálidas y bien reconocibles tocadas con la palma: rodantes y orgánicas en lugar de metálicas.","desc":"Grandes tambores afrocubanos que se tocan por parejas. Las congas despliegan tumbaos cálidos y cantables mientras los pequeños bongós brillan por encima con sus ataques restallantes.","rhythmKey":"inst-conga","btnLabel":"Escuchar un tumbao de congas"},{"category":"world","tag":"Manos & orquesta sinfónica","tagClass":"tag-lilac","name":"Djembé, darbuka & timbales de orquesta","role":"Dinámica del susurro al trueno","earTip":"Palmadas agudas restallantes junto a un grave rotundo; en los timbales incluso se oye una nota musical definida.","desc":"Los tambores de copa como el djembé de África occidental unen bajos redondos y palmadas cortantes. En la orquesta sinfónica, los timbales afinados con pedal aportan una altura precisa a los golpes de trueno.","rhythmKey":"inst-djembe-timpani","btnLabel":"Escuchar djembé y timbales"},{"category":"world","tag":"Láminas • Percusión melódica","tagClass":"tag-lilac","name":"Marimba, xilófono, vibráfono & glockenspiel","role":"Ritmo con melodía completa y acordes","earTip":"La marimba suena cálida, amaderada y corta; el vibráfono brilla con suavidad metálica y un trémolo motorizado flotante.","desc":"Láminas de madera o metal dispuestas como un teclado de piano, casi siempre sobre tubos resonadores (el glockenspiel no los lleva). La <strong>marimba</strong> (grave, cálida) y el <strong>xilófono</strong> (brillante, seco) son de madera dura; el <strong>vibráfono</strong> (con pedal de resonancia &amp; trémolo motorizado, muy querido en el jazz) y el <strong>glockenspiel</strong> son de metal.","demos":[{"label":"Marimba (arpegio de madera)","style":"marimba","notes":"C4,E4,G4,B4,C5,G4,E4,C4","dur":0.55,"step":155,"articulation":"arpeggio"},{"label":"Vibráfono (destello de jazz)","style":"vibraphone","notes":"F4,A4,C5,E5,G5","dur":1.55,"step":170,"articulation":"arpeggio"}]},{"category":"small","tag":"Referencia temporal • Madera","tagClass":"tag-sage","name":"Claves & woodblock","role":"Brújula rítmica de precisión quirúrgica","earTip":"Clic agudo de madera extremadamente seco y sin cola que atraviesa incluso las secciones de viento más potentes.","desc":"Dos palitos de madera dura que se golpean entre sí. Aunque caben en una mano, su ataque seco atraviesa toda una big band, formando el armazón de la clave de son 3–2 en la salsa y las músicas latinas.","rhythmKey":"inst-clave","btnLabel":"Escuchar la clave de son 3–2"},{"category":"small","tag":"Pequeña percusión • Movimiento","tagClass":"tag-sage","name":"Shaker, maracas & pandereta","role":"Impulso hacia delante y textura aérea","earTip":"Susurro regular de grano fino en las frecuencias agudas que mantiene el pulso en movimiento sin esfuerzo.","desc":"Los shakers llenos de bolitas tejen un flujo continuo de semicorcheas que une bombo y caja, inyectando un impulso inmediato incluso en tempos lentos.","rhythmKey":"inst-shaker","btnLabel":"Escuchar la alfombra de shaker"},{"category":"small","tag":"Pequeña percusión • Metal","tagClass":"tag-sage","name":"Cencerro (cowbell), agogó & triángulo","role":"Contratiempos penetrantes y acentos brillantes","earTip":"Golpe metálico brillante y ligeramente apagado con timbre propio inconfundible que destaca al instante.","desc":"Voces metálicas incisivas, adoradas en el funk, la música disco y las músicas afrolatinas, como el diálogo a dos alturas de las campanas agogó.","rhythmKey":"inst-cowbell","btnLabel":"Escuchar el riff de cencerro"},{"category":"small","tag":"¡Nunca hay que subestimarlo!","tagClass":"tag-sage","name":"Bajo eléctrico, contrabajo & guitarra rítmica","role":"El puente entre ritmo y armonía","earTip":"Las notas graves del bajo encajan exactas con el bombo, mientras los acordes cortos de guitarra en 2 y 4 actúan como una segunda caja.","desc":"¡El groove no depende solo del batería! Bombo y bajo forman el motor de la sección rítmica, mientras que los rasgueos apagados de guitarra o de clavinet funcionan como una verdadera percusión melódica.","ensembleKey":"ens-rhythm-section","btnLabel":"Escuchar la sección rítmica en conjunto"}];
const INSTRUMENT_MODULES_DATA_ES = {"strings":{"title":"Cuerda frotada","subtitle":"Física del arco, familia orquestal, registros y articulaciones","intro":{"tag":"Física & lutería","tagClass":"tag-peach","chip":"Movimiento «stick-slip» de Helmholtz","heading":"Cómo hace cantar el arco a las cuerdas","body":"La crin de caballo frotada con <em>colofonia</em> pegajosa engancha y suelta la cuerda cientos de veces por segundo en un ciclo nítido de adherencia y deslizamiento. Un <em>puente</em> de arce tallado transmite esas vibraciones a la tapa armónica hueca de abeto, sostenida por dentro por el alma y la barra armónica. Sin trastes, las cuerdas ajustan cada nota libremente en afinación pura."},"items":[{"name":"Violín","tag":"Soprano de la cuerda","tagClass":"tag-peach","range":"Sol3 – La7 (G3 – A7)","tuning":"Afinado por quintas: Sol3 – Re4 – La4 – Mi5","role":"Melodía principal, brillo y virtuosismo ágil","earTip":"Radiante, cantable y ágil en el registro más agudo de las cuerdas; los pasajes rápidos responden con total ligereza.","desc":"El miembro más agudo y ágil de la familia. En la orquesta, los violines se dividen en violines I (a menudo planeando en el agudo) y violines II (voces interiores y armonía). Sus cuerdas cortas y ligeras responden al instante a los pasajes más rápidos.","demos":[{"label":"Violín con arco (legato)","style":"violin","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":310,"articulation":"legato"},{"label":"Violín pulsado (pizzicato)","style":"pizzicato","notes":"G4,B4,D5,G5,D5,B4","dur":0.45,"step":210}]},{"name":"Viola","tag":"Contralto de la cuerda","tagClass":"tag-sage","range":"Do3 – Mi6 (C3 – E6)","tuning":"Afinada por quintas: Do3 – Sol3 – Re4 – La4","role":"Calidez armónica interior y contracantos velados","earTip":"Más suave, aterciopelada y ligeramente velada y melancólica que el violín: el nexo cálido del centro.","desc":"Afinada una quinta por debajo del violín y escrita tradicionalmente en <em>clave de do en 3.ª</em>. Su caja es algo más pequeña de lo que exigiría la física para su registro grave, lo que da a la viola su timbre oscuro, aterciopelado y profundamente expresivo.","demos":[{"label":"Viola (legato aterciopelado)","style":"viola","notes":"C3,E3,G3,A3,G3,D4","dur":1,"step":350,"articulation":"legato"}]},{"name":"Violonchelo","tag":"Tenor & barítono","tagClass":"tag-lilac","range":"Do2 – La5 (C2 – A5)","tuning":"Afinado por quintas: Do2 – Sol2 – Re3 – La3","role":"Base profunda y grandes melodías líricas","earTip":"Asombrosamente cercano a la voz humana: grave sonoro y robusto abajo, cálido y apasionado en lo agudo.","desc":"Una octava entera por debajo de la viola y notablemente cercano a la voz humana. Sus cuerdas graves ofrecen una base cálida, mientras que su cuerda La canta emotivos solos de barítono a tenor.","demos":[{"label":"Cantilena de violonchelo (legato)","style":"cello","notes":"C2,G2,E3,D3,C3,G3","dur":1.05,"step":370,"articulation":"legato"}]},{"name":"Contrabajo","tag":"Base subgrave","tagClass":"tag-peach","range":"Mi1 (o Do1 con extensión) – Sol4","tuning":"Afinado por cuartas: Mi1 – La1 – Re2 – Sol2","role":"Bajo de orquesta y walking bass de jazz","earTip":"Rugido profundo y terroso con arco, o pulso redondo y amaderado en un walking bass de jazz pulsado.","desc":"Afinado <em>en cuartas</em> en lugar de en quintas para mantener distancias tocables con la mano izquierda, suena <strong>una octava más grave</strong> de lo escrito. Con arco ofrece una profundidad majestuosa; en pizzicato impulsa el jazz y el swing.","demos":[{"label":"Contrabajo con arco (orquestal)","style":"contrabass","notes":"E1,A1,D2,G2","dur":1.05,"step":420,"articulation":"legato"},{"label":"Walking bass de jazz (pizzicato)","style":"pizzicato","notes":"C2,E2,G2,A2,Bb2,A2,G2,E2","dur":0.42,"step":270}]},{"name":"Viola da gamba, violín Hardanger & violín eléctrico","tag":"Histórico, folk & eléctrico","tagClass":"tag-sage","range":"La1 – La7 (según el modelo)","tuning":"Gamba: 6–7 cuerdas con trastes • violín eléctrico: como el violín","role":"Música antigua, tradición folk nórdica y escena rock/pop","earTip":"La gamba suena plateada e íntima; las cuerdas simpáticas del Hardanger crean un halo centelleante; el violín eléctrico admite efectos como una guitarra.","desc":"Antes de la familia moderna del violín, las <em>violas da gamba</em> de 6–7 cuerdas de tripa con trastes dominaban el Renacimiento y el Barroco. En Noruega, el <em>violín Hardanger</em> enriquece su timbre con cuerdas simpáticas resonantes. Los <em>violines</em> y <em>violonchelos eléctricos</em> modernos prescinden de la caja hueca y usan pastillas con reverb, delay o saturación.","demos":[{"label":"Escuchar armónicos etéreos","style":"strings-harmonics","notes":"E5,B5,E6","dur":1.25,"step":440,"articulation":"legato"}]}],"extraBox":{"heading":"Principales articulaciones de cuerda en comparación directa","facts":[{"title":"Arco vs. pizzicato","text":"<em>Arco</em> significa tocado con el arco, para líneas tenidas y cantables; <em>pizzicato</em> significa pulsado con el dedo, para notas cortas, cálidas y percusivas."},{"title":"Spiccato & martelé","text":"El <em>spiccato</em> hace rebotar ligeramente el arco sobre la cuerda para una agilidad chispeante; el <em>martelé</em> ataca con un mordiente seco y preciso."},{"title":"Trémolo & sul ponticello","text":"Rápidos movimientos de ida y vuelta del arco crean un temblor de suspense (un clásico del cine). Tocar muy cerca del puente (<em>sul ponticello</em>) vuelve el timbre vidrioso y fantasmal."},{"title":"Armónicos & con sordino","text":"Rozar la cuerda en sus nodos de vibración aísla sonidos aflautados y cristalinos. Poner una sordina (<em>con sordino</em>) sobre el puente vela el timbre con un reflejo sedoso."}],"demos":[{"label":"Arco (frotado)","style":"violin","notes":"D4,F#4,A4,D5","dur":0.9,"step":300,"articulation":"legato"},{"label":"Spiccato (saltado)","style":"violin","notes":"D4,F#4,A4,D5,A4,F#4","dur":0.4,"step":190,"articulation":"staccato"},{"label":"Trémolo (suspense)","style":"strings","notes":"D4,F4,A4","dur":1.6,"step":0,"articulation":"tremolo"},{"label":"Con sordino (apagado)","style":"strings-sordino","notes":"D4,F#4,A4,D5","dur":0.95,"step":320,"articulation":"legato"}]}},"woodwinds":{"title":"Viento madera","subtitle":"Bisel, lengüeta simple, lengüeta doble, timbres y saxofón","intro":{"tag":"Tubos & lengüetas","tagClass":"tag-sage","chip":"3 modos de excitación","heading":"Del soplo puro a las lengüetas vibrantes","body":"A diferencia de las cuerdas, homogéneas, la madera reúne tres mecanismos sonoros muy contrastados: la flauta corta un chorro de aire contra un bisel afilado, el clarinete y el saxofón hacen batir una lámina de caña (<em>lengüeta simple</em>) sobre una boquilla, y el oboe y el fagot aprietan dos finas láminas una contra otra (<em>lengüeta doble</em>), lo que da a cada instrumento su color insustituible."},"items":[{"name":"Flauta travesera & flautín","tag":"Chorro de aire sobre bisel (sin lengüeta)","tagClass":"tag-peach","range":"Do4 – Re7 (flautín Re5 – Do8)","tuning":"En Do (flautín +1 octava)","role":"Líneas aéreas plateadas, trinos y cantos de pájaro","earTip":"Sonido aireado, puro y plateado con un suave aliento y casi sin asperezas: más limpio que cualquier lengüeta.","desc":"El soplo se rompe contra el borde de la embocadura y oscila rápidamente hacia dentro y hacia fuera. El grave es suave y oscuro, mientras que la tercera octava atraviesa toda la orquesta con un brillo plateado. El diminuto flautín corona a menudo los tuttis.","demos":[{"label":"Flauta travesera (legato lírico)","style":"flute","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":290,"articulation":"legato"}]},{"name":"Flauta dulce & flauta de Pan","tag":"Flautas de pico & de tubos","tagClass":"tag-sage","range":"Fa3 – Re7 en sonido real (de flauta baja a soprano)","tuning":"Casi siempre en Do (soprano/tenor) o Fa (contralto/baja)","role":"Música de cámara barroca, folk e iniciación musical","earTip":"Directa, pura de madera y recta sin vibrato: más clara que la travesera, con un suave golpe de aire al atacar.","desc":"En la <em>flauta dulce</em>, un bloque de madera fijo dirige el aire directamente hacia el bisel (labium). La familia completa abarca desde el diminuto sopranino hasta la gigantesca subbaja. En la <em>flauta de Pan</em>, cada nota tiene su propio tubo de distinta longitud.","demos":[{"label":"Flauta dulce (timbre claro de madera)","style":"recorder","notes":"C5,D5,E5,G5,E5,C5","dur":0.85,"step":260,"articulation":"legato"}]},{"name":"Oboe & corno inglés","tag":"Lengüeta doble (tubo cónico estrecho)","tagClass":"tag-lilac","range":"Si♭3 – La6 (corno inglés en Fa: Mi3 – Do6 en sonido real)","tuning":"Oboe en Do • da el La4 de afinación","role":"Referencia de afinación de la orquesta y solos conmovedores","earTip":"Inconfundible por su núcleo enfocado, ligeramente nasal y emotivo que atraviesa con nitidez toda la orquesta.","desc":"Dos finísimas láminas de caña unidas vibran una contra otra en un tubo cónico estrecho, produciendo un canto penetrante, rico en armónicos y lleno de nostalgia. Como su afinación es muy estable, toda la orquesta afina con el <strong>La4 del oboe</strong>. Su hermano mayor, el corno inglés, tiene una campana en forma de pera hecha para los solos melancólicos.","demos":[{"label":"Oboe (legato de lengüeta doble)","style":"oboe","notes":"A4,C5,E5,D5,C5,A4","dur":0.95,"step":330,"articulation":"legato"}]},{"name":"Clarinete & clarinete bajo","tag":"Lengüeta simple (tubo cilíndrico)","tagClass":"tag-sage","range":"Re3 – Si♭6 en sonido real (clarinete bajo hasta Si♭1)","tuning":"Normalmente en Si♭ o en La (transpositor)","role":"Calidez aterciopelada, del grave a los vuelos de jazz y klezmer","earTip":"Aterciopelado, hueco y amaderado en el grave (armónicos impares), claro, redondo y ágil en el agudo.","desc":"Una lengüeta de caña bate contra una boquilla rígida sobre un tubo cilíndrico. Particularidad acústica: ¡reacciona como un tubo cerrado por un extremo! Su registro grave, el <em>chalumeau</em>, favorece los armónicos impares, y al cambiar de registro no salta a la octava sino a la <strong>duodécima (octava + quinta)</strong>.","demos":[{"label":"Clarinete (chalumeau → brillante)","style":"clarinet","notes":"D3,F3,A3,C4,E4,A4","dur":0.95,"step":300,"articulation":"legato"}]},{"name":"Fagot & contrafagot","tag":"Lengüeta doble (bajo)","tagClass":"tag-peach","range":"Si♭1 – Mi5 (contrafagot hasta Si♭0)","tuning":"En Do (tubo de madera doblado en U)","role":"Bajos staccato incisivos y tenor cantable","earTip":"Seco, crujiente y pícaro en staccato; cálido y amaderado como un barítono melancólico en legato.","desc":"Casi 2,60 m de tubo cónico de madera doblado en U. En staccato seco en el grave tiene un mordiente lleno de ingenio; ligado en el registro medio canta con una calidez cercana al barítono humano. El contrafagot suena una octava más grave de lo escrito y desciende hasta el Si♭0.","demos":[{"label":"Fagot staccato (seco)","style":"bassoon","notes":"Bb1,F2,Bb2,D3,F3,D3","dur":0.5,"step":240,"articulation":"staccato"},{"label":"Fagot legato (tenor)","style":"bassoon","notes":"F2,A2,C3,D3,C3","dur":0.95,"step":340,"articulation":"legato"}]},{"name":"Familia de los saxofones (soprano, alto, tenor, barítono)","tag":"Puente moderno de la madera","tagClass":"tag-lilac","range":"Re♭2 a Mi♭6 en sonido real (según el tamaño)","tuning":"Alternancia Mi♭ (alto/barítono) & Si♭ (soprano/tenor)","role":"Jazz, big band, funk, soul y solos de pop","earTip":"Más cálido y con más nervio que el clarinete, más redondo que el oboe, con un mordiente vocal inconfundible.","desc":"Inventado hacia 1840 por Adolphe Sax como un híbrido genial: la lengüeta simple y flexible del clarinete unida a un amplio tubo cónico de latón. Salta a la octava con normalidad y proyecta casi como un metal, conservando la agilidad de la madera, del susurro subtone al growl rasposo.","demos":[{"label":"Saxo alto / tenor (frase de blues)","style":"sax","notes":"C4,Eb4,F4,F#4,G4,Bb4","dur":0.95,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Comparación de timbres y vientos transpositores","facts":[{"title":"La misma nota La4, cuatro mundos distintos","text":"Escucha abajo la misma nota <strong>La4 (440 Hz)</strong> seguida: la <em>flauta</em> es aireada y pura, el <em>oboe</em> enfocado y nasal, el <em>clarinete</em> redondo y hueco, y el <em>saxofón</em> cálido y con cuerpo."},{"title":"¿Por qué algunos vientos leen en Si♭, Mi♭ o Fa?","text":"¡Para que un saxofonista que pasa del alto al barítono, o un clarinetista que cambia de instrumento, conserve exactamente las mismas digitaciones! Tocar un <em>Do</em> escrito en una trompeta o un clarinete en Si♭ hace sonar un <em>Si♭</em> real (un tono más grave)."},{"title":"El arte orquestal de mezclar timbres","text":"A diferencia de las cuerdas, homogéneas, cada instrumento de madera tiene un perfil espectral marcado, y a los orquestadores les encanta combinarlos: flauta + oboe une brillo y núcleo; clarinete + trompa crea un terciopelo sedoso."}],"demos":[{"label":"Flauta en La4","style":"flute","notes":"A4","dur":1.35,"step":0},{"label":"Oboe en La4 (afinación)","style":"oboe","notes":"A4","dur":1.35,"step":0},{"label":"Clarinete en La4","style":"clarinet","notes":"A4","dur":1.35,"step":0},{"label":"Saxofón en La4","style":"sax","notes":"A4","dur":1.35,"step":0}]}},"brass":{"title":"Viento metal","subtitle":"Serie armónica, pistones, vara y sordinas en comparación auditiva","intro":{"tag":"Vibración de los labios","tagClass":"tag-lilac","chip":"Armónicos + longitud de tubo","heading":"No vibra el metal: ¡vibran tus labios!","body":"En la trompeta, la trompa, el trombón o la tuba, los labios del músico actúan como una membrana viva contra la boquilla. Sin accionar ningún pistón, un metal solo toca los <strong>armónicos naturales</strong> de su tubo (como una corneta). Los <strong>pistones, cilindros</strong> o la <strong>vara</strong> añaden al instante longitudes de tubo calibradas para obtener las 12 notas cromáticas."},"items":[{"name":"Trompeta & fliscorno (flugelhorn)","tag":"Metales agudos (cilíndrico vs. cónico)","tagClass":"tag-peach","range":"Mi3 – Do6 (en sonido real)","tuning":"Casi siempre en Si♭ o en Do","role":"Brillo de fanfarria, lead de big band y temas heroicos","earTip":"La trompeta brilla luminosa y cortante; en las mismas notas, el fliscorno suena claramente más suave, oscuro y aterciopelado.","desc":"Unos dos tercios del tubo de la trompeta son estrechamente cilíndricos antes de la campana, lo que hace los fuertes brillantes, cortantes y eléctricos. Su primo el <em>fliscorno</em> se ensancha cónicamente de punta a punta y envuelve las mismas notas en un terciopelo oscuro, ideal para baladas de jazz.","demos":[{"label":"Fanfarria de trompeta (brillante)","style":"trumpet","notes":"C4,G4,C5,E5","dur":0.95,"step":290,"articulation":"legato"},{"label":"Fliscorno (suave & oscuro)","style":"flugelhorn","notes":"C4,G4,C5,E5","dur":1,"step":340,"articulation":"legato"}]},{"name":"Trompa (trompa doble Fa / Si♭)","tag":"Cónico estrecho + mano en la campana","tagClass":"tag-sage","range":"Si1 – Fa5 (en sonido real)","tuning":"Trompa doble Fa / Si♭","role":"Temas épicos de cine y nexo natural de la orquesta","earTip":"Amplia, noble y redonda con ataque suave: brilla como un halo dorado entre la madera y el metal.","desc":"Procede de las largas trompas de caza enrolladas (~3,7 m de tubo). Moverse en lo alto de sus armónicos le da una redondez noble que une la madera y los metales pesados. Meter la mano derecha en la campana oscurece el sonido o provoca el mordiente metálico de los <em>sonidos tapados</em>.","demos":[{"label":"Llamada de trompa (quinta & tercera)","style":"horn","notes":"F3,C4,F4,A4","dur":1.05,"step":380,"articulation":"legato"}]},{"name":"Trombón (tenor & bajo)","tag":"Vara continua (7 posiciones)","tagClass":"tag-lilac","range":"Mi2 – Fa5 (hasta Do2 con transpositor en Fa, trombón bajo hasta Si1)","tuning":"No transpositor, en Do (fundamental Si♭)","role":"Colchones de acordes carnosos, glisandos fluidos y pegada de jazz","earTip":"Medios graves potentes y claros, e inconfundible en cuanto un glisando continuo de vara desliza de nota en nota.","desc":"En lugar de pistones, una vara telescópica alarga el tubo cilíndrico en 7 posiciones cromáticas. El músico ajusta cada afinación con precisión de oído y realiza incomparables <strong>glisandos</strong> continuos.","demos":[{"label":"Trombón (medios graves)","style":"trombone","notes":"Bb2,F3,Bb3,D4","dur":1,"step":330,"articulation":"legato"},{"label":"Glisando de trombón (vara)","style":"trombone-gliss","notes":"F3,Bb3","dur":1.2,"step":520}]},{"name":"Tuba & bombardino","tag":"Graves cónicos anchos","tagClass":"tag-peach","range":"Re1 – Fa4 (tuba contrabajo hasta Si♭0)","tuning":"En Fa, Mi♭, Do o Si♭","role":"Profundidad majestuosa y bajos armónicos sedosos","earTip":"Llena, redonda y profundamente aterciopelada sin estridencia metálica: sostiene todo el viento metal como una base mullida.","desc":"Entre 3,7 m (tuba en Fa) y 5,5 m (tuba en Si♭) de latón ampliamente cónico producen una base sorprendentemente suave, redonda y generosa, sin dureza metálica. En la banda de música, la tuba y el cantable <em>bombardino</em> forman una base aterciopelada.","demos":[{"label":"Base de tuba (octava + quinta)","style":"tuba","notes":"F1,C2,F2","dur":1.05,"step":420,"articulation":"legato"}]}],"extraBox":{"heading":"Transformar los metales con sordinas en comparación auditiva","facts":[{"title":"Sordina seca (straight mute)","text":"Cono de aluminio o fibra: recorta el grave y vuelve la trompeta o el trombón penetrante, metálico y afilado (jazz y música de cine)."},{"title":"Sordina Harmon (wah-wah)","text":"Mítica gracias a Miles Davis: tapa la campana dejando abierto solo un tubo central, con un sonido íntimo y nasal; abrir y cerrar la mano delante del tubo crea el famoso grito «wah-wah». El propio Miles Davis quitaba ese tubo."},{"title":"Sordina cup & plunger","text":"La sordina cup suaviza el brillo en un terciopelo amortiguado; en la big band se hace literalmente «hablar» a los metales con una ventosa de goma (<em>plunger</em>) delante de la campana."}],"demos":[{"label":"Trompeta abierta","style":"trumpet","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Sordina seca (afilada)","style":"brass-mute","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Sordina Harmon / wah-wah","style":"brass-wah","notes":"G4,Bb4,C5,G4","dur":1.05,"step":340,"articulation":"legato"}]}},"keyboards":{"title":"Instrumentos de teclado","subtitle":"Martillos, púas, tubos de órgano, electromecánica y fuelle","intro":{"tag":"Gigantes polifónicos","tagClass":"tag-peach","chip":"La misma interfaz de 12 teclas","heading":"Un solo teclado, universos sonoros completamente distintos","body":"El piano, el clave, el órgano de tubos, el Fender Rhodes y el acordeón comparten la misma geometría intuitiva de 12 teclas por octava (7 blancas, 5 negras), que permite a una sola persona tocar a la vez bajo, acordes completos y melodía. Pero lo que ocurre detrás de la tecla responde a principios físicos opuestos."},"items":[{"name":"Piano vertical & piano de cola de concierto","tag":"Cuerdas percutidas (mecánica de martillos)","tagClass":"tag-peach","range":"La0 – Do8 (88 teclas • 27,5 – 4186 Hz)","tuning":"Temperamento igual estirado (~230 cuerdas)","role":"Pilar universal de la música clásica, el jazz, el pop y la composición","earTip":"Ataque claro y dinámico del martillo seguido de un largo decaimiento natural: desde el susurro hasta la máxima potencia.","desc":"Unos martillos forrados de fieltro <strong>golpean</strong> cuerdas de acero muy tensas (¡hasta 3 cuerdas al unísono por nota!) y rebotan enseguida para dejarlas vibrar libremente. El <em>pedal de resonancia</em> levanta todos los apagadores a la vez y hace brillar por simpatía las cuerdas que no se tocan.","demos":[{"label":"Piano de cola (arpegio con pedal)","style":"piano","notes":"C3,G3,E4,G4,B4,D5","dur":1.25,"step":210,"articulation":"arpeggio"}]},{"name":"Clave (clavecín)","tag":"Cuerdas pulsadas (púas / plumas)","tagClass":"tag-sage","range":"Fa1 – Fa6","tuning":"A menudo temperamentos históricos (Werckmeister / Vallotti)","role":"Bajo continuo barroco y ataque claro y plateado","earTip":"Pulsación metálica, plateada y ágil con cola corta y apenas variación de volumen: al instante suena barroco.","desc":"En lugar de un martillo, una diminuta púa (antes de pluma de cuervo, hoy de Delrin) <strong>pulsa</strong> la cuerda al bajar la tecla. La fuerza del dedo apenas cambia el volumen: los contrastes vienen de los registros (4', 8', acoplamiento) y de la densidad de la escritura. Muy rico en armónicos agudos.","demos":[{"label":"Clave (brillo plateado)","style":"cembalo","notes":"D4,F4,A4,D5,C#5,D5","dur":0.72,"step":195,"articulation":"arpeggio"}]},{"name":"Órgano de tubos & armonio","tag":"Aerófono (secreto de viento & registros)","tagClass":"tag-lilac","range":"Pedal hasta 32' (Do0 ≈ 16,4 Hz), registros hasta 1'","tuning":"Tubos labiales y de lengüeta por altura en pies","role":"Polifonía monumental de duración infinita","earTip":"La nota no decae tras el ataque: se sostiene uniforme y llena en el espacio hasta que se suelta la tecla.","desc":"Teclas y pedalero abren válvulas que envían aire a presión a cientos o miles de tubos de estaño y madera. Los <em>registros labiales</em> silban como inmensas flautas; los <em>registros de lengüeta</em> estallan como trompetas. ¡Cada nota se mantiene a plena intensidad mientras el dedo siga apoyado! El <strong>armonio</strong>, en cambio, suena con lengüetas libres de metal, parientes del acordeón y la armónica.","demos":[{"label":"Órgano de tubos (lleno)","style":"organ","notes":"C3,G3,C4,E4,G4","dur":2,"step":0}]},{"name":"Fender Rhodes & piano de escenario","tag":"Varillas metálicas electromecánicas","tagClass":"tag-peach","range":"73 a 88 teclas (Mi1 – Mi7)","tuning":"Varillas metálicas (tines) sobre pastillas magnéticas","role":"Jazz, neo-soul, baladas pop y lo-fi","earTip":"Ataque cálido y acampanado sobre una fundamental suave, a menudo envuelto en un trémolo flotante.","desc":"El legendario <strong>Fender Rhodes</strong> golpea auténticas varillas metálicas (<em>tines</em>) con martillos de fieltro o goma frente a pastillas electromagnéticas como las de una guitarra eléctrica. Tocado suave suena cristalino y aterciopelado; golpeado fuerte saca su característico mordiente cálido («bark»). Los pianos de escenario modernos recrean Rhodes, Wurlitzer y pianos de cola.","demos":[{"label":"Fender Rhodes (voicing neo-soul)","style":"rhodes","notes":"F3,A3,C4,E4,G4","dur":1.75,"step":110,"articulation":"arpeggio"}]},{"name":"Hammond B3 & clavinet","tag":"Ruedas fónicas, barras & iconos del funk","tagClass":"tag-sage","range":"2 teclados + pedalero (Do2 – Do7)","tuning":"9 barras de armónicos (drawbars) + altavoz Leslie","role":"Gospel, soul, trío de jazz, funk y rock clásico","earTip":"Breve clic percusivo al pulsar la tecla, armónicos cremosos de órgano y destello giratorio del altavoz Leslie.","desc":"El <strong>Hammond B3</strong> mezcla mediante 9 <em>barras de armónicos (drawbars)</em> ondas sinusoidales generadas por ruedas fónicas giratorias y las envía a través de un <em>altavoz Leslie</em> rotatorio. El <strong>clavinet</strong>, también electromecánico, golpea cuerdas reales con tacos de goma: el sonido funk clásico de Stevie Wonder.","demos":[{"label":"Barras Hammond (voicing de jazz)","style":"hammond","notes":"G3,B3,D4,F4,A4","dur":1.65,"step":0}]},{"name":"Acordeón & bandoneón","tag":"Lengüetas libres + fuelle","tagClass":"tag-lilac","range":"Fa3 – La6 (teclado agudo; los bajos suenan más graves)","tuning":"Coros de lengüetas (a menudo con batimiento musette)","role":"Tango, canción francesa, músicas del mundo, folk y música contemporánea","earTip":"Timbre cálido y respirante del fuelle con un fino batimiento (trémolo) entre lengüetas ligeramente desafinadas.","desc":"Al abrir y cerrar el <em>fuelle</em>, el aire hace vibrar decenas de finas lengüetas metálicas. Igual que con las cuerdas frotadas, el intérprete puede hacer crecer una nota mantenida (¡crescendo sobre un sonido sostenido!). El <em>bandoneón</em>, inventado en Alemania, encarna la voz nostálgica del tango.","demos":[{"label":"Acordeón (melodía musette)","style":"accordion","notes":"A3,C4,E4,A4,G4,E4","dur":0.9,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Una tecla, cuatro físicas sonoras en comparación directa","facts":[{"title":"La envolvente marca la diferencia","text":"Escucha el mismo acorde de Do mayor en los cuatro instrumentos de abajo: el <em>piano</em> golpea y decae despacio, el <em>clave</em> pulsa brillante y corto, el <em>órgano</em> sostiene sin fin y el <em>Rhodes</em> canta suave como una campana."},{"title":"Dinámica con los dedos vs. con el aire","text":"En el piano y el Rhodes la velocidad al pulsar decide el volumen. En el clave y el órgano de tubos cambian la plenitud los registros, y en el acordeón la presión del fuelle."}],"demos":[{"label":"Piano (Do mayor)","style":"piano","notes":"C4,E4,G4","dur":1.5,"step":0},{"label":"Clave (Do mayor)","style":"cembalo","notes":"C4,E4,G4","dur":1.2,"step":0},{"label":"Órgano (Do mayor)","style":"organ","notes":"C4,E4,G4","dur":1.6,"step":0},{"label":"Rhodes (Do mayor)","style":"rhodes","notes":"C4,E4,G4","dur":1.6,"step":0}]}},"plucked":{"title":"Cuerda pulsada & guitarras","subtitle":"Nailon, acero, pastillas, bajo eléctrico, arpa y cuerdas del mundo","intro":{"tag":"Impulso pulsado","tagClass":"tag-sage","chip":"Ataque franco y decaimiento natural","heading":"El punto donde pulsas esculpe el timbre al instante","body":"Pulsar una cuerda con la yema, la uña o la púa crea un ataque franco cuyos armónicos agudos se apagan antes que la fundamental. Pulsa cerca del <strong>puente</strong> (<em>sul ponticello</em>) para un chasquido metálico y cortante; toca sobre el <strong>diapasón</strong> (<em>sul tasto</em>) para una calidez redonda cercana al arpa."},"items":[{"name":"Guitarra clásica (nailon) & guitarra acústica (acero)","tag":"Cajas de resonancia acústicas","tagClass":"tag-peach","range":"Mi2 – Si5 (en sonido real • escrita +1 octava)","tuning":"Afinación estándar: Mi2 – La2 – Re3 – Sol3 – Si3 – Mi4","role":"Acompañamiento rítmico, fingerpicking, flamenco y canción","earTip":"El nailon suena suave, redondo y amaderado; las cuerdas de acero destellan mucho más brillantes, largas y metálicas.","desc":"Las <em>guitarras clásicas con cuerdas de nailon</em> seducen por su suavidad cálida y la nitidez polifónica del toque con los dedos. Las <em>guitarras acústicas con cuerdas de acero</em> están más tensas y atraviesan una mezcla gracias a sus acordes brillantes y ricos en agudos.","demos":[{"label":"Guitarra clásica (nailon, cálida)","style":"nylon","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"},{"label":"Guitarra acústica (acero, brillante)","style":"guitar","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"}]},{"name":"Guitarra eléctrica & cadena de señal","tag":"Pastillas magnéticas + amplificador","tagClass":"tag-lilac","range":"Mi2 – Mi6 (en sonido real • escrita +1 octava; con bends y armónicos)","tuning":"Mi – La – Re – Sol – Si – Mi (y afinaciones bajadas)","role":"Riffs de funk, arpegios limpios y cristalinos, crunch y solos cantables","earTip":"En limpio suena cristalina y directa; con overdrive o distorsión, los armónicos condensan el tono en potentes riffs de rock.","desc":"Una guitarra eléctrica de cuerpo macizo produce muy poco sonido acústico por sí sola: unas bobinas (<em>pastillas</em>) captan la vibración de las cuerdas de acero como señal eléctrica. Las <strong>pastillas de bobina simple</strong> (Strat/Tele) suenan restallantes y cristalinas; los <strong>humbuckers</strong> de doble bobina eliminan el zumbido y entregan medios cremosos, completados por el amplificador, el overdrive y los efectos.","demos":[{"label":"Guitarra eléctrica limpia (voicing por cuartas)","style":"eguitar-clean","notes":"A2,D3,G3,C4,E4","dur":1.35,"step":120,"articulation":"arpeggio"},{"label":"Guitarra eléctrica overdrive (riff de rock)","style":"eguitar-overdrive","notes":"E2,G2,A2,E2,G2,B2,A2","dur":0.55,"step":220,"articulation":"legato"}]},{"name":"Bajo eléctrico (4, 5 cuerdas & fretless)","tag":"El vínculo entre bombo & armonía","tagClass":"tag-sage","range":"Mi1 (o Si0 con 5 cuerdas) – Sol4 (en sonido real • escrito +1 octava)","tuning":"Mi1 – La1 – Re2 – Sol2","role":"Base del groove junto a la batería, fundamento armónico universal","earTip":"Ataque grave firme y definido una octava por debajo de la guitarra: enlaza el ritmo con las fundamentales de los acordes.","desc":"Afinado una octava por debajo de la guitarra, como un contrabajo, pero con trastes para una afinación inmediata. Tocado con los dedos es redondo y profundo; con púa atraviesa las mezclas de rock; en <strong>slap &amp; pop</strong> (pulgar que golpea + cuerda que se tira) electriza el funk; y sin trastes (<em>fretless</em>) se desliza con un vibrato vocal líquido.","demos":[{"label":"Groove de bajo eléctrico (octava & quinta)","style":"ebass","notes":"E1,E1,G1,A1,B1,E2","dur":0.65,"step":260,"articulation":"legato"}]},{"name":"Arpa de concierto (arpa de doble pedal)","tag":"47 cuerdas & 7 pedales dobles","tagClass":"tag-peach","range":"Do♭1 – Sol♭7 (más de 6,5 octavas)","tuning":"Diatónica (rojo = Do, azul/negro = Fa)","role":"Glisandos luminosos, arpegios y brillo orquestal","earTip":"Cascada etérea y acampanada con larga resonancia, inconfundible en los rápidos glisandos de arpa.","desc":"Cada una de las 47 cuerdas del arpa de concierto corresponde a un grado diatónico. Siete pedales con tres posiciones (♭, ♮, ♯) cambian al instante todas las octavas de una nota, permitiendo un glisando centelleante por todas las cuerdas dentro de un único acorde.","demos":[{"label":"Glisando de arpa (pentatónica)","style":"harp","notes":"C3,D3,E3,G3,A3,C4,D4,E4,G4","dur":1.15,"step":115,"articulation":"arpeggio"}]},{"name":"Ukelele, mandolina & banjo","tag":"Colores folk & acústicos compactos","tagClass":"tag-sage","range":"Re3 – La6 (banjo desde Re3, mandolina desde Sol3, ukelele desde Do4)","tuning":"Ukelele: Sol4–Do4–Mi4–La4 • mandolina: como el violín","role":"Acompañamiento soleado, bluegrass, folk e indie pop","earTip":"Ukelele ligero, agudo y soleado; mandolina plateada con trémolo de cuerdas dobles; banjo agudo y percusivo gracias al parche.","desc":"El <strong>ukelele</strong> hawaiano usa 4 suaves cuerdas de nailon en afinación reentrante (¡la cuerda superior está afinada aguda!). La <strong>mandolina</strong> lleva cuatro pares dobles de acero afinados como un violín. En el <strong>banjo</strong>, el puente transmite la vibración a un parche tenso: de ahí su twang tan directo y brillante.","demos":[{"label":"Ukelele (pulsación soleada)","style":"ukulele","notes":"G4,C4,E4,A4,G4,C5","dur":0.85,"step":150,"articulation":"arpeggio"},{"label":"Banjo (twang incisivo)","style":"banjo","notes":"G4,D3,G3,B3,D4,B3","dur":0.55,"step":155,"articulation":"arpeggio"}]},{"name":"Cuerdas pulsadas del mundo: oud, sitar & koto","tag":"Tradiciones globales de cuerda","tagClass":"tag-lilac","range":"Aprox. Re2 – Sol5 (según la tradición)","tuning":"Oud: sin trastes (maqam) • sitar: cuerdas simpáticas","role":"Música árabe (maqam), ragas indios y clásica japonesa","earTip":"El oud suena cálido, redondo y amaderado sin trastes; el sitar zumba rico en armónicos sobre sus cuerdas simpáticas.","desc":"El <strong>oud</strong> árabe sin trastes es el antepasado del laúd europeo: su diapasón liso permite cuartos de tono y terceras neutras. El <strong>sitar</strong> indio añade hasta 13 cuerdas simpáticas que crean un halo vibrante de armónicos, mientras el <strong>koto</strong> japonés pulsa 13 largas cuerdas de seda o nailon sobre puentes móviles.","demos":[{"label":"Oud (frase maqam cálida)","style":"oud","notes":"D3,Eb3,F#3,G3,A3,G3,F#3,D3","dur":0.85,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Escuchar el punto de pulsación: sul tasto vs. sul ponticello","facts":[{"title":"Sul tasto (sobre el diapasón)","text":"Al pulsar cerca del centro de la cuerda dominan la fundamental y los armónicos graves cálidos: el sonido se vuelve redondo, acampanado y suave."},{"title":"Sul ponticello (junto al puente)","text":"Pegado al puente se excitan sobre todo los armónicos agudos: la misma nota suena de pronto brillante, metálica, estilizada y penetrante."}],"demos":[{"label":"Sul tasto (suave sobre el diapasón)","style":"sul-tasto","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"},{"label":"Sul ponticello (brillante en el puente)","style":"sul-ponticello","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"}]}},"electronic":{"title":"Electrónica & estudio","subtitle":"Sintetizadores, FM, samplers, efectos y DAW","intro":{"tag":"Diseño de sonido & producción","tagClass":"tag-sage","chip":"Electrófonos & digital","heading":"De la resonancia física a esculpir directamente las formas de onda","body":"Los instrumentos acústicos heredan su timbre de la madera, el latón o un parche tenso. Los instrumentos electrónicos parten de ondas brutas eléctricas o digitales, lo que te permite esculpir exactamente la riqueza armónica, la velocidad de ataque y la evolución del timbre en el tiempo."},"items":[{"name":"Sintetizadores sustractivos (analógicos & virtuales)","tag":"Oscilador + filtro + envolvente","tagClass":"tag-sage","range":"Todo el espectro audible (del subgrave a 20 Hz a los agudos)","tuning":"Voltio/octava o MIDI (incluidos microintervalos)","role":"Bajos masivos, leads incisivos, colchones analógicos aterciopelados","earTip":"Timbre denso y rico en armónicos que pasa con fluidez de apagado a brillante al abrir y cerrar el filtro resonante.","desc":"La arquitectura clásica popularizada por el Minimoog: <strong>1. El oscilador (VCO)</strong> produce formas de onda ricas como el <em>diente de sierra</em> (todos los armónicos: amplio y cercano a las cuerdas), el <em>cuadrado/pulso</em> (armónicos impares: amaderado y hueco) o el <em>triángulo/seno</em> (puro/sub). ¡<strong>2. El filtro (VCF)</strong> esculpe el brillo con <em>cutoff</em> y <em>resonancia</em>! <strong>3. La envolvente (ADSR)</strong> modela ataque, decaimiento, sostenimiento y relajación.","demos":[{"label":"Lead diente de sierra (legato)","style":"synth-saw","notes":"C3,E3,G3,B3,C4","dur":0.85,"step":240,"articulation":"legato"},{"label":"Barrido de filtro (cutoff + resonancia)","style":"synth-filter","notes":"C2,G2,C3,E3","dur":2.2,"step":0},{"label":"Colchón analógico cálido","style":"synth-pad","notes":"C3,G3,B3,D4,E4","dur":2.2,"step":0}]},{"name":"Síntesis FM, tablas de ondas (wavetable) & granular","tag":"Universos sonoros digitales","tagClass":"tag-lilac","range":"De sonidos cristalinos a texturas cinematográficas en movimiento","tuning":"Precisión de muestra / microtonal","role":"Campanas vidriosas y pianos eléctricos de los ’80, bajos modernos y colchones","earTip":"Armónicos cristalinos, metálicos o acampanados que se transforman rapidísimo en el instante del ataque.","desc":"La <strong>síntesis FM</strong> (legendaria en el Yamaha DX7) modula la frecuencia de una onda a velocidad de audio con otra, produciendo sin filtro campanas metálicas heladas, pianos eléctricos de los ’80 y bajos restallantes. Los sintes de <strong>tablas de ondas</strong> se deslizan entre formas de onda cambiantes, mientras que la <strong>síntesis granular</strong> trocea grabaciones en granos de 10–50 ms para tejer nubes sonoras.","demos":[{"label":"Campanas FM / carácter DX7","style":"fm-bell","notes":"C5,G4,E5,B4,C5","dur":1.25,"step":260,"articulation":"arpeggio"},{"label":"Colchón flotante rico en armónicos","style":"synth-pad","notes":"A2,E3,G3,B3,D4","dur":2.2,"step":0}]},{"name":"Samplers, mellotron & cajas de ritmos (808 / 909 / MPC)","tag":"Muestreo & secuenciadores por pasos","tagClass":"tag-peach","range":"Tesitura cromática completa por remuestreo","tuning":"Tocables cromáticamente en teclado y pads","role":"Hip-hop, house, techno, beats de pop y maquetas orquestales","earTip":"La línea de subbajo 808 se reconoce por su peso sinusoidal redondo y profundo con un breve golpe de bombo al inicio.","desc":"Un <strong>sampler (muestreador)</strong> captura cualquier sonido real (coros, bucles de vinilo, ruidos cotidianos) y lo despliega por todo un teclado (¡anticipado por el <em>mellotron</em> de cintas magnéticas!). Cajas de ritmos de culto como la Roland <em>TR-808</em> aportaron cajas sintéticas, palmas y cencerros, y alargar su bombo sinusoidal crea las famosas líneas de subbajo del hip-hop y el trap.","demos":[{"label":"Escuchar una línea de subbajo 808","style":"sub-808","notes":"C2,C2,Eb2,G2,C2","dur":0.72,"step":310,"articulation":"legato"}]},{"name":"Efectos & modelado sonoro (reverb, delay, chorus, drive)","tag":"Espacio, movimiento & saturación","tagClass":"tag-lilac","range":"Detrás de cualquier señal, acústica o electrónica","tuning":"Proporción de mezcla dry / wet","role":"Profundidad espacial, ecos rítmicos y carácter tonal","earTip":"La reverb envuelve la nota en una suave cola de sala; el delay la repite con nitidez como un eco rítmico.","desc":"Los efectos son ya instrumentos propios: la <strong>reverb (reverberación)</strong> simula espacios reales, de una habitación a una catedral. El <strong>delay (eco)</strong> crea repeticiones rítmicas. <strong>Chorus &amp; phaser</strong> flotan mediante mínimos desfases de tiempo y fase, mientras que la <strong>saturación / overdrive</strong> suma armónicos cálidos.","demos":[{"label":"Seco (dry)","style":"fx-dry","notes":"A3,C4,E4,A4","dur":1,"step":140,"articulation":"arpeggio"},{"label":"+ Reverb (espacio)","style":"fx-reverb","notes":"A3,C4,E4,A4","dur":1.1,"step":140,"articulation":"arpeggio"},{"label":"+ Delay (eco)","style":"fx-delay","notes":"A3,C4,E4,A4","dur":0.9,"step":160,"articulation":"arpeggio"}]},{"name":"DAW, instrumentos virtuales & mezcla de estudio","tag":"El taller del estudio moderno","tagClass":"tag-sage","range":"Entorno musical informático completo","tuning":"Altura y automatización en tiempo real","role":"Composición, arreglo, mezcla y masterización","earTip":"Una buena mezcla suena ordenada porque el EQ, la compresión y el panorama dan a cada sonido su sitio claro.","desc":"Una <em>estación de trabajo de audio digital (DAW)</em> reúne grabadoras, racks de periféricos y orquestas virtuales en una pantalla. Con <strong>MIDI</strong> controlas sintes de software y bancos de muestras; luego esculpes las frecuencias con <strong>ecualizadores (EQ)</strong>, controlas la dinámica con <strong>compresores</strong> y mantienes viva la canción con <strong>automatización</strong>.","demos":[{"label":"Escuchar capa cálida de sinte","style":"synth-pad","notes":"F2,C3,A3,E4","dur":1.9,"step":0}]}],"extraBox":{"heading":"Los 4 bloques básicos de todo sintetizador","facts":[{"title":"1. Oscilador (OSC)","text":"Genera la onda bruta (seno, triángulo, diente de sierra, cuadrada) y determina la afinación y la riqueza armónica inicial."},{"title":"2. Filtro (VCF)","text":"Moldea el brillo como un escultor: un paso bajo recorta agudos y la <em>resonancia</em> realza la frecuencia de corte."},{"title":"3. Envolvente (ADSR)","text":"Define la evolución temporal: <em>Attack</em> (subida), <em>Decay</em> (caída), <em>Sustain</em> (mantenimiento) y <em>Release</em> (apagado)."},{"title":"4. LFO (modulación)","text":"Un oscilador lento inaudible (0,1–10 Hz) que mueve rítmicamente la afinación (vibrato), el volumen (trémolo) o el filtro."}]}},"ensembles":{"title":"Orquestas, grupos & conjuntos","subtitle":"Por qué decenas de instrumentos suenan claros juntos en lugar de emborronarse","intro":{"tag":"Arreglo & espacio de frecuencias","tagClass":"tag-peach","chip":"Reparto acústico de tareas","heading":"El secreto de una gran orquestación: frecuencia + función","body":"Cuando 80 músicos sinfónicos o 5 miembros de un grupo de rock tocan a la vez, cada instrumento debe ocupar su propia <strong>banda de frecuencias</strong> (graves, medios, agudos) y una <strong>función rítmica o armónica clara</strong>. Cada formación clásica nació para resolver esta ecuación."},"items":[{"name":"La orquesta sinfónica (~70–100 músicos)","tag":"Las 4 grandes familias","tagClass":"tag-peach","range":"Del subgrave del contrabajo al brillo del flautín (~29 Hz – > 4 kHz)","tuning":"La4 de concierto = 440–443 Hz","role":"Inmenso rango dinámico y paleta orquestal completa","earTip":"Amplio colchón de cuerdas como base, coronado por colores puntuales de madera y clímax resplandecientes del metal.","desc":"¿Por qué más de 50 cuerdas frente a solo 2 a 4 maderas o metales? ¡Porque una sola trompeta atraviesa diez violines! La gran sección de cuerda teje la <em>alfombra</em> continua, las maderas solistas dibujan las líneas ágiles, los metales levantan las cumbres heroicas y los timbales &amp; la percusión insuflan el aliento dramático.","demos":[{"label":"Colchón de cuerdas + fanfarria de metales","ensembleKey":"ens-orchestra"}]},{"name":"Música de cámara (cuarteto de cuerda & quinteto de viento)","tag":"Transparencia solista","tagClass":"tag-sage","range":"4 a 5 voces iguales en diálogo","tuning":"Afinación pura adaptativa en conjunto","role":"Juego de conjunto íntimo, comparable al cuarteto vocal SATB","earTip":"Cada voz se sigue con claridad cristalina, como una conversación entre cuatro personas en igualdad.","desc":"El <strong>cuarteto de cuerda</strong> clásico (2 violines, viola, violonchelo) refleja idealmente un coro a cuatro voces: timbre unificado, legibilidad quirúrgica y contrapunto flexible. El <strong>quinteto de viento</strong> (flauta, oboe, clarinete, fagot + ¡trompa!) afronta el reto inverso: cinco colores opuestos fundidos gracias a la calidez de la trompa.","demos":[{"label":"Cuarteto de cuerda (4 voces en construcción)","ensembleKey":"ens-quartet"}]},{"name":"Big band & formación de jazz","tag":"Sección rítmica vs. secciones de viento","tagClass":"tag-lilac","range":"Escritura cerrada en bloques de acordes (block voicings)","tuning":"Fraseo swing y pregunta-respuesta","role":"Walking bass y batería propulsoras bajo metales superpuestos","earTip":"Pulso swing continuo de platos y walking bass bajo intervenciones sincopadas y precisas de los vientos.","desc":"La big band se equilibra en dos polos: la <strong>sección rítmica</strong> (batería, contrabajo/bajo, piano, guitarra) aporta sin descanso swing y armonía, mientras los <strong>vientos</strong> (5 saxofones, 4 trombones, 4 trompetas) se intercambian acordes amplios (como los <em>drop-2</em>) en un vivo juego de pregunta y respuesta.","demos":[{"label":"Big band (walking bass + sección de vientos)","ensembleKey":"ens-bigband"}]},{"name":"Grupo moderno de pop, rock & funk","tag":"Pistas de frecuencia definidas","tagClass":"tag-peach","range":"De la base de subbajo al aire de la presencia vocal","tuning":"Pocket bloqueado entre bombo y bajo","role":"Groove sólido, estribillos memorables y realce de la voz","earTip":"Bombo y bajo sueldan el suelo, la caja marca 2 y 4, y teclados o guitarras llenan los medios dejando sitio a la voz.","desc":"<strong>Bombo + bajo eléctrico (o 808)</strong> cierran la base grave (40–250 Hz). <strong>Caja &amp; charles</strong> recortan el marco rítmico. <strong>Guitarras, teclados o sintes</strong> visten los medios (300 Hz – 3 kHz) mientras se retiran un poco en las estrofas para dejar respirar a la <strong>voz principal</strong> (1–4 kHz).","demos":[{"label":"Groove de banda (batería + bajo + piano)","ensembleKey":"ens-rockband"}]},{"name":"Coro & conjunto vocal (SATB)","tag":"Las voces como instrumento","tagClass":"tag-lilac","range":"Del bajo Mi2 a la soprano Do6 (SATB)","tuning":"Afinación pura flexible sin teclas fijas","role":"Fusión armónica pura, texto y calidez humana","earTip":"Fusión perfecta de soprano, contralto, tenor y bajo: a capela suele sonar más puro y radiante que cualquier teclado.","desc":"Un coro mixto se divide como un cuarteto de cuerda en cuatro tesituras (<strong>soprano, contralto, tenor, bajo</strong>). Como las voces humanas ajustan la altura sin escalones, las terceras y quintas puras encajan sin batimientos, un efecto muy nítido en el canto barbershop y a capela.","demos":[{"label":"Coro SATB (bajo → soprano)","ensembleKey":"ens-choir"}]}],"extraBox":{"heading":"Reglas de oro para tocar en conjunto con transparencia","facts":[{"title":"Cada uno en su planta de frecuencias","text":"Si el bajo, la mano izquierda del piano y el trombón tocan a la vez acordes graves por debajo de 150 Hz, el sonido se embarra al instante. Los buenos arreglos reparten con limpieza graves, medios y agudos."},{"title":"Pregunta y respuesta (call & response)","text":"En lugar de tocar todos a la vez, los grupos se turnan: cuando canta la melodía descansan los vientos, y responden en las pausas vocales."},{"title":"Escenario & panorama estéreo","text":"En la sala de conciertos las cuerdas suaves se sientan delante y el metal y la percusión detrás; en estudio el panorama estéreo reparte los instrumentos entre izquierda, centro y derecha."}]}}};
const MODES_ENCYCLOPEDIA_ES = [{"id":"lydian","name":"Lidio","family":"major","familyLabel":"Familia mayor","brightness":"1 / 7 • Radiante & aéreo","badgeClass":"badge-peach","rootLabel":"Do","stammton":"4.º modo de la escala mayor (como Do mayor empezando en Fa)","formula":"1 · 2 · 3 · ♯4 · 5 · 6 · 7","steps":"T – T – T – ½T – T – T – ½T","charNote":"Cuarta aumentada (♯4, p. ej., Fa♯ sobre Do)","vamp":"I – II (Do – Re)","desc":"El más luminoso de los siete modos diatónicos. Subir la 4.ª nota a ♯4 elimina el roce de semitono contra la tercera mayor, lo que da al lidio su flotación onírica, suspendida y cinematográfica.","usage":"<strong>Uso musical:</strong> Muy apreciado en el cine para el asombro y la ciencia ficción (John Williams <em>E.T.</em>, tema de <em>Los Simpson</em>, Danny Elfman), en el rock instrumental (Joe Satriani, Steve Vai) y en los acordes flotantes Maj7(♯11) del jazz.","notes":"C4,D4,E4,F#4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["D3","F#4","A4"]]},{"id":"ionian","name":"Jónico (mayor)","family":"major","familyLabel":"Familia mayor","brightness":"2 / 7 • Equilibrado & nítido","badgeClass":"badge-sage","rootLabel":"Do","stammton":"1.er modo: nuestra escala mayor natural (Do mayor)","formula":"1 · 2 · 3 · 4 · 5 · 6 · 7","steps":"T – T – ½T – T – T – T – ½T","charNote":"Cuarta justa (4) + sensible franca (7 → 1)","vamp":"I – IV – V – I","desc":"El modo mayor clásico. El tritono entre los grados 4 y 7 se resuelve con claridad hacia la tónica y la tercera, creando una estabilidad, una claridad y una resolución universales.","usage":"<strong>Uso musical:</strong> El pilar de la armonía tonal occidental, de las sinfonías clásicas, de los estribillos pop luminosos y de las canciones folk donde reinan la alegría y la evidencia.","notes":"C4,D4,E4,F4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["F3","A4","C5"],["G3","B4","D5"],["C3","E4","G4"]]},{"id":"mixolydian","name":"Mixolidio","family":"major","familyLabel":"Familia mayor","brightness":"3 / 7 • Terrenal & animado","badgeClass":"badge-peach","rootLabel":"Do","stammton":"5.º modo de la escala mayor (como Do mayor empezando en Sol)","formula":"1 · 2 · 3 · 4 · 5 · 6 · ♭7","steps":"T – T – ½T – T – T – ½T – T","charNote":"Séptima menor (♭7, p. ej., Si♭ sobre Do)","vamp":"I – ♭VII (Do – Si♭)","desc":"Un modo mayor que cambia la sensible clásica por una ♭7 relajada, lo que le da al instante un color bluesero, rockero y seguro de sí.","usage":"<strong>Uso musical:</strong> Rey del rock clásico, el funk, el folk celta y el reggae (The Beatles <em>Norwegian Wood</em>, AC/DC, Deep Purple), y escala refleja en el jazz sobre los acordes de séptima de dominante (V7).","notes":"C4,D4,E4,F4,G4,A4,Bb4,C5","vampChords":[["C3","E4","G4"],["Bb3","D4","F4"]]},{"id":"dorian","name":"Dórico","family":"minor","familyLabel":"Familia menor","brightness":"4 / 7 • Aterciopelado & groovy","badgeClass":"badge-lilac","rootLabel":"Do","stammton":"2.º modo de la escala mayor (como Do mayor empezando en Re)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · ♭7","steps":"T – ½T – T – T – T – ½T – T","charNote":"Sexta mayor natural en menor (♮6, p. ej., La sobre Do)","vamp":"i – IV (Dom – Fa)","desc":"Justo en el centro del espectro de luminosidad: una tercera menor y una 7.ª menor iluminadas por una 6.ª mayor llena de alma (♮6). Con clase, fluido, nunca lacrimógeno: puro movimiento.","usage":"<strong>Uso musical:</strong> Campeón indiscutible del funk, el soul, el jazz modal y el rock (Miles Davis <em>So What</em>, Santana <em>Oye cómo va</em>, Daft Punk <em>Get Lucky</em>, Pink Floyd) y de las melodías celtas.","notes":"C4,D4,Eb4,F4,G4,A4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["F3","A4","C5"]]},{"id":"aeolian","name":"Eólico (menor natural)","family":"minor","familyLabel":"Familia menor","brightness":"5 / 7 • Profundo & melancólico","badgeClass":"badge-sage","rootLabel":"Do","stammton":"6.º modo de la escala mayor (como Do mayor empezando en La)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"T – ½T – T – T – ½T – T – T","charNote":"Sexta menor (♭6, p. ej., La♭) + séptima menor (♭7)","vamp":"i – ♭VI – ♭VII (Dom – La♭ – Si♭)","desc":"El menor natural. Bajar la 6.ª a un semitono por encima de la quinta (♭6) libera patetismo, amplitud dramática y nostalgia tierna.","usage":"<strong>Uso musical:</strong> Omnipresente en las baladas de rock, el pop en menor (Adele, <em>All Along the Watchtower</em>), el R&amp;B y los tráileres épicos. A diferencia de la ♮6 dórica, la ♭6 suspira suavemente hacia la quinta.","notes":"C4,D4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Ab3","C4","Eb4"],["Bb3","D4","F4"]]},{"id":"phrygian","name":"Frigio","family":"minor","familyLabel":"Familia menor","brightness":"6 / 7 • Oscuro & hechizante","badgeClass":"badge-lilac","rootLabel":"Do","stammton":"3.er modo de la escala mayor (como Do mayor empezando en Mi)","formula":"1 · ♭2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"½T – T – T – T – ½T – T – T","charNote":"Segunda menor justo por encima de la tónica (♭2, p. ej., Re♭ → Do)","vamp":"i – ♭II (Dom – Re♭)","desc":"Colocar un roce de un solo semitono por encima de la tónica genera al instante misterio y un color hispano-oriental. Esa ♭2 se inclina de forma irresistible hacia la fundamental.","usage":"<strong>Uso musical:</strong> El alma del flamenco (a menudo con tercera mayor en el <em>frigio dominante</em>), del metal y el djent (Metallica), del trap oscuro y de los thrillers tensos.","notes":"C4,Db4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Db3","F4","Ab4"]]},{"id":"locrian","name":"Locrio","family":"minor","familyLabel":"Familia menor","brightness":"7 / 7 • Disminuido & inestable","badgeClass":"badge-lilac","rootLabel":"Do","stammton":"7.º modo de la escala mayor (como Do mayor empezando en Si)","formula":"1 · ♭2 · ♭3 · 4 · ♭5 · ♭6 · ♭7","steps":"½T – T – T – ½T – T – T – T","charNote":"Quinta disminuida (♭5, p. ej., Sol♭) + ♭2","vamp":"iø7 – ♭II (Dom7♭5 – Re♭)","desc":"El único modo diatónico sin una quinta justa estable sobre su fundamental. En su lugar, la propia tríada de tónica es disminuida / semidisminuida (m7♭5), cargada de inquietud.","usage":"<strong>Uso musical:</strong> Raro como tonalidad completa (p. ej., Björk <em>Army of Me</em>, metal progresivo), pero indispensable en el jazz sobre los acordes semidisminuidos (iiø7 de los ii–V–i menores) y en las escenas de tensión.","notes":"C4,Db4,Eb4,F4,Gb4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","Gb4","Bb4"],["Db3","F4","Ab4"]]},{"id":"harmonic-minor","name":"Menor armónica (variante extra)","family":"variant","familyLabel":"Variante menor","brightness":"Dramática • clásica, neoclásica & oriental","badgeClass":"badge-peach","rootLabel":"Do","stammton":"Menor natural con el 7.º grado elevado a sensible (♭7 → 7)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · 7","steps":"T – ½T – T – T – ½T – 1½ – ½T","charNote":"Sensible (séptima mayor, 7) + salto de segunda aumentada (♭6 → 7, ¡3 semitonos!)","vamp":"i – V7 (Dom – Sol7)","desc":"Une la oscura ♭6 del eólico a una brillante sensible mayor (7). Entre ambas se abre un salto expresivo de 3 semitonos que evoca al instante el drama barroco, el tango o el adorno oriental.","usage":"<strong>Uso musical:</strong> Da a las tonalidades menores una verdadera dominante mayor V7 (Bach, Mozart, flamenco, metal neoclásico al estilo de Yngwie Malmsteen). Su 5.º modo da el <em>frigio dominante</em>.","notes":"C4,D4,Eb4,F4,G4,Ab4,B4,C5","vampChords":[["C3","Eb4","G4"],["G3","B4","D5","F5"]]},{"id":"melodic-minor","name":"Menor melódica (menor de jazz)","family":"variant","familyLabel":"Variante menor","brightness":"Depurada • cine negro, jazz moderno & fusión","badgeClass":"badge-sage","rootLabel":"Do","stammton":"Idéntica a la mayor, con solo la tercera bemolizada (♭3)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · 7","steps":"T – ½T – T – T – T – T – ½T","charNote":"♭3 unida a la 6.ª mayor (♮6) y a la sensible (7)","vamp":"imMaj7 – IV7 (DomMaj7 – Fa7)","desc":"En su origen se usaba al subir para suavizar el gran salto de la menor armónica (antes de bajar de nuevo en menor natural). El jazz moderno conserva esta forma elevada en ambos sentidos como un universo armónico propio.","usage":"<strong>Uso musical:</strong> Ese tinte misterioso de cine negro (mMaj7) y escala madre de colores clave del jazz como el lidio dominante (4.º modo) o la escala alterada (7.º modo).","notes":"C4,D4,Eb4,F4,G4,A4,B4,C5","vampChords":[["C3","Eb4","G4","B4"],["F3","A4","C5","Eb5"]]}];
const KEYS_CIRCLE_DATA_ES = [{"id":"key-0","group":"neutral","sigBadge":"0 alteraciones","majorName":"Do mayor","minorName":"La menor","rootMidi":60,"minorMidi":57,"accidentalList":"Sin sostenidos ni bemoles (solo teclas blancas)","chords":"I Do · ii Rem · iii Mim · IV Fa · V Sol · vi Lam · vii° Si°","instrumentTip":"Punto de partida clásico en el piano, la flauta dulce y el calentamiento vocal"},{"id":"key-1s","group":"sharp","sigBadge":"1 ♯","majorName":"Sol mayor","minorName":"Mi menor","rootMidi":55,"minorMidi":52,"accidentalList":"1♯: Fa♯ (sensible hacia Sol)","chords":"I Sol · ii Lam · iii Sim · IV Do · V Re · vi Mim · vii° Fa♯°","instrumentTip":"Adorada por la cuerda frotada (cuerdas al aire Sol/Re/La/Mi) y la guitarra acústica"},{"id":"key-2s","group":"sharp","sigBadge":"2 ♯","majorName":"Re mayor","minorName":"Si menor","rootMidi":62,"minorMidi":59,"accidentalList":"2♯: Fa♯, Do♯","chords":"I Re · ii Mim · iii Fa♯m · IV Sol · V La · vi Sim · vii° Do♯°","instrumentTip":"Tonalidad orquestal brillante y festiva (trompetas barrocas, violín, violonchelo)"},{"id":"key-3s","group":"sharp","sigBadge":"3 ♯","majorName":"La mayor","minorName":"Fa♯ menor","rootMidi":57,"minorMidi":54,"accidentalList":"3♯: Fa♯, Do♯, Sol♯","chords":"I La · ii Sim · iii Do♯m · IV Re · V Mi · vi Fa♯m · vii° Sol♯°","instrumentTip":"Abierta, radiante y fluida tanto en la guitarra como en las cuerdas"},{"id":"key-4s","group":"sharp","sigBadge":"4 ♯","majorName":"Mi mayor","minorName":"Do♯ menor","rootMidi":64,"minorMidi":61,"accidentalList":"4♯: Fa♯, Do♯, Sol♯, Re♯","chords":"I Mi · ii Fa♯m · iii Sol♯m · IV La · V Si · vi Do♯m · vii° Re♯°","instrumentTip":"Firma de la guitarra eléctrica, el blues y el rock (cuerda grave de Mi al aire)"},{"id":"key-5s","group":"sharp","sigBadge":"5 ♯ / 7 ♭","majorName":"Si mayor (= Do♭ mayor)","minorName":"Sol♯ menor (= La♭ menor)","rootMidi":59,"minorMidi":56,"accidentalList":"5♯: Fa♯, Do♯, Sol♯, Re♯, La♯ (enarmónica de Do♭ mayor con 7♭)","chords":"I Si · ii Do♯m · iii Re♯m · IV Mi · V Fa♯ · vi Sol♯m · vii° La♯°","instrumentTip":"Sorprendentemente cómoda en el piano, porque las 5 teclas negras siguen la mano"},{"id":"key-6","group":"sharp","sigBadge":"6 ♯ / 6 ♭","majorName":"Fa♯ mayor / Sol♭ mayor","minorName":"Re♯ menor / Mi♭ menor","rootMidi":54,"minorMidi":51,"accidentalList":"6♯ (Fa♯, Do♯, Sol♯, Re♯, La♯, Mi♯) o 6♭ (Si♭, Mi♭, La♭, Re♭, Sol♭, Do♭)","chords":"I Fa♯/Sol♭ · ii Sol♯m/La♭m · iii La♯m/Si♭m · IV Si/Do♭ · V Do♯/Re♭ · vi Re♯m/Mi♭m · vii° Mi♯°/Fa°","instrumentTip":"Justo en el lado opuesto de Do mayor en el círculo (¡polo del tritono!). Encrucijada enarmónica"},{"id":"key-5f","group":"flat","sigBadge":"5 ♭ / 7 ♯","majorName":"Re♭ mayor (= Do♯ mayor)","minorName":"Si♭ menor (= La♯ menor)","rootMidi":61,"minorMidi":58,"accidentalList":"5♭: Si♭, Mi♭, La♭, Re♭, Sol♭ (enarmónica de Do♯ mayor con 7♯)","chords":"I Re♭ · ii Mi♭m · iii Fam · IV Sol♭ · V La♭ · vi Si♭m · vii° Do°","instrumentTip":"Muy querida en el piano romántico, el soul y las baladas de jazz (aterciopelada bajo las teclas negras)"},{"id":"key-4f","group":"flat","sigBadge":"4 ♭","majorName":"La♭ mayor","minorName":"Fa menor","rootMidi":56,"minorMidi":53,"accidentalList":"4♭: Si♭, Mi♭, La♭, Re♭","chords":"I La♭ · ii Si♭m · iii Dom · IV Re♭ · V Mi♭ · vi Fam · vii° Sol°","instrumentTip":"Gran favorita de los estándares de jazz, las armonías de viento y las baladas de R&B/pop"},{"id":"key-3f","group":"flat","sigBadge":"3 ♭","majorName":"Mi♭ mayor","minorName":"Do menor","rootMidi":63,"minorMidi":60,"accidentalList":"3♭: Si♭, Mi♭, La♭","chords":"I Mi♭ · ii Fam · iii Solm · IV La♭ · V Si♭ · vi Dom · vii° Re°","instrumentTip":"Tonalidad sinfónica heroica (la Heroica de Beethoven); ideal para saxo alto y metales"},{"id":"key-2f","group":"flat","sigBadge":"2 ♭","majorName":"Si♭ mayor","minorName":"Sol menor","rootMidi":58,"minorMidi":55,"accidentalList":"2♭: Si♭, Mi♭","chords":"I Si♭ · ii Dom · iii Rem · IV Mi♭ · V Fa · vi Solm · vii° La°","instrumentTip":"Tonalidad estrella del jazz, las big bands, las bandas de música y las trompetas/clarinetes en Si♭"},{"id":"key-1f","group":"flat","sigBadge":"1 ♭","majorName":"Fa mayor","minorName":"Re menor","rootMidi":53,"minorMidi":62,"accidentalList":"1♭: Si♭ (el Si♮ baja a Si♭)","chords":"I Fa · ii Solm · iii Lam · IV Si♭ · V Do · vi Rem · vii° Mi°","instrumentTip":"Resonancia suave y pastoral; registro natural y cómodo para trompas, flautas y coros"}];
const CIRCLE_OF_FIFTHS_ES_DATA = {"C":{"sig":"0 alteraciones","major":"Do mayor","minor":"La menor","enharmonic":"","acc":"Ningún sostenido ni bemol (solo las teclas blancas del piano)","trick":"Punto cero a las 12 del círculo: todas las notas naturales sirven de referencia.","vibe":"Abierta y neutra: ideal para empezar, para el coro y para la lectura."},"G":{"sig":"1 sostenido (♯)","major":"Sol mayor","minor":"Mi menor","enharmonic":"","acc":"1♯: Fa♯ (sensible hacia Sol)","trick":"Último sostenido (Fa♯) + 1 semitono por encima = Sol mayor.","vibe":"Abierta y resonante en la guitarra acústica, las cuerdas y el folk/pop."},"D":{"sig":"2 sostenidos (♯)","major":"Re mayor","minor":"Si menor","enharmonic":"","acc":"2♯: Fa♯, Do♯","trick":"Último sostenido = Do♯ → un semitono por encima = Re mayor.","vibe":"Tonalidad brillante para las cuerdas, el rock y la orquesta."},"A":{"sig":"3 sostenidos (♯)","major":"La mayor","minor":"Fa♯ menor","enharmonic":"","acc":"3♯: Fa♯, Do♯, Sol♯","trick":"Último sostenido = Sol♯ → un semitono por encima = La mayor.","vibe":"Cálida y brillante en la guitarra, el violín y el canto."},"E":{"sig":"4 sostenidos (♯)","major":"Mi mayor","minor":"Do♯ menor","enharmonic":"","acc":"4♯: Fa♯, Do♯, Sol♯, Re♯","trick":"Último sostenido = Re♯ → un semitono por encima = Mi mayor.","vibe":"El reino de la guitarra eléctrica, el blues y el rock clásico."},"B":{"sig":"5 sostenidos (♯) / 7♭","major":"Si mayor","minor":"Sol♯ menor","enharmonic":"Enarmónica: Do♭ mayor (7♭) / La♭ menor","acc":"5♯: Fa♯, Do♯, Sol♯, Re♯, La♯","trick":"Último sostenido = La♯ → un semitono por encima = Si mayor.","vibe":"Cae con mucha naturalidad bajo los dedos en el piano (usa las 5 teclas negras)."},"F#":{"sig":"6 sostenidos / 6 bemoles","major":"Fa♯ mayor","minor":"Re♯ / Mi♭ menor","enharmonic":"Puente enarmónico de las 6: Fa♯ mayor (6♯) suena exactamente como Sol♭ mayor (6♭: Sol♭–La♭–Si♭–Do♭–Re♭–Mi♭–Fa).","acc":"6♯: Fa♯, Do♯, Sol♯, Re♯, La♯, Mi♯  (o 6♭: Si♭, Mi♭, La♭, Re♭, Sol♭, Do♭)","trick":"Justo enfrente de Do mayor (¡polo del tritono!): a partir de aquí, los bemoles suelen leerse más fácilmente.","vibe":"Color rico y tornasolado, muy apreciado en el gospel, el R&B y el impresionismo."},"Db":{"sig":"5 bemoles (♭) / 7♯","major":"Re♭ mayor","minor":"Si♭ menor","enharmonic":"Enarmónica: Do♯ mayor (7♯) / La♯ menor","acc":"5♭: Si♭, Mi♭, La♭, Re♭, Sol♭","trick":"El penúltimo bemol es Re♭ → ¡Re♭ mayor!","vibe":"Timbre aterciopelado y romántico, adorado por los pianistas de jazz y en las baladas."},"Ab":{"sig":"4 bemoles (♭)","major":"La♭ mayor","minor":"Fa menor","enharmonic":"","acc":"4♭: Si♭, Mi♭, La♭, Re♭","trick":"Penúltimo bemol = La♭ → La♭ mayor.","vibe":"Suave y amplia: un gran clásico de los estándares de jazz, el soul y las armonías de viento."},"Eb":{"sig":"3 bemoles (♭)","major":"Mi♭ mayor","minor":"Do menor","enharmonic":"","acc":"3♭: Si♭, Mi♭, La♭","trick":"Penúltimo bemol = Mi♭ → Mi♭ mayor.","vibe":"Tonalidad noble y heroica para los metales, el saxofón alto y la sinfonía."},"Bb":{"sig":"2 bemoles (♭)","major":"Si♭ mayor","minor":"Sol menor","enharmonic":"","acc":"2♭: Si♭, Mi♭","trick":"Penúltimo bemol = Si♭ → Si♭ mayor.","vibe":"La tonalidad reina de la big band, la trompeta, el clarinete y el jazz moderno."},"F":{"sig":"1 bemol (♭)","major":"Fa mayor","minor":"Re menor","enharmonic":"","acc":"1♭: Si♭ (el Si natural baja a Si♭)","trick":"La única que se recuerda directamente: un solo bemol en la armadura es siempre Fa mayor.","vibe":"Tonalidad cálida y pastoral, querida por los coros, las trompas y las baladas folk."}};
const CIRCLE_ROLES_ES = {"major":{"I":"Tónica","ii":"Supertónica","iii":"Mediante","IV":"Subdom.","V":"Dominante","V7":"Dom. 7.ª","vi":"Relativo men.","vii°":"Sensible dism."},"minor":{"i":"Tónica men.","ii°":"Disminuido","III":"Relativo may.","iv":"Subdom. men.","v":"Dom. natural","V7":"Dom. arm. 7","VI":"Submediante","VII":"Subtónica"}};
registerKnowledgeBundle("es",{"data":{"intervalEncyclopedia":INTERVAL_ENCYCLOPEDIA_ES,"cadenceEncyclopedia":CADENCE_ENCYCLOPEDIA_ES,"cadencesReferenceCopy":CADENCES_REFERENCE_COPY_ES,"chordsEncyclopedia":CHORDS_ENCYCLOPEDIA_ES,"chordsReferenceCopy":CHORDS_REFERENCE_COPY_ES,"productionReferenceCopy":PRODUCTION_REFERENCE_COPY_ES,"melodyReferenceCopy":MELODY_REFERENCE_COPY_ES,"counterpointReferenceCopy":COUNTERPOINT_REFERENCE_COPY_ES,"intonationReferenceCopy":INTONATION_REFERENCE_COPY_ES,"tablatureReferenceCopy":TABLATURE_REFERENCE_COPY_ES,"solfegeSteps":SOLFEGE_STEPS_ES,"solfegeStepsMinor":SOLFEGE_STEPS_MINOR_ES,"knowledgeArticles":KNOWLEDGE_ARTICLES_ES,"physicsWaveExplanations":PHYSICS_WAVE_EXPLANATIONS_ES,"physicsOvertones":PHYSICS_OVERTONES_ES,"categoryHelpGuides":CATEGORY_HELP_GUIDES_ES,"rhythmInstruments":RHYTHM_INSTRUMENTS_DATA_ES,"instrumentModules":INSTRUMENT_MODULES_DATA_ES,"modesEncyclopedia":MODES_ENCYCLOPEDIA_ES,"keysCircleData":KEYS_CIRCLE_DATA_ES},"renderers":{"arranging":renderArrangingReferenceHTML_ES,"circleOfFifthsTheory":renderCircleOfFifthsTheoryHTML_ES,"instrumentModule":renderInstrumentModuleHTML_ES,"intervalNamingGuide":getIntervalNamingGuideHTML_ES,"keys":renderKeysReferenceHTML_ES,"modes":renderModesReferenceHTML_ES,"notation":renderNotationReferenceHTML_ES,"physics":renderPhysicsReferenceHTML_ES,"rhythmInstruments":renderRhythmInstrumentsHTML_ES,"rhythm":renderRhythmReferenceHTML_ES,"singAndPlay":renderSingAndPlayReferenceHTML_ES,"vocals":renderVocalsReferenceHTML_ES},"circleData":CIRCLE_OF_FIFTHS_ES_DATA,"circleRoles":CIRCLE_ROLES_ES});
