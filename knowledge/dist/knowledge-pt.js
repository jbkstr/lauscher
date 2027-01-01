// Lauscher • Wissen (pt) – erzeugt von scripts/build-knowledge.py
// Quelle: knowledge/ – nie von Hand bearbeiten!
"use strict";
function renderArrangingReferenceHTML_PT() {
  return `
    <!-- 1. What Is Arranging? -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. O que é arranjo?</span>
        <span class="k-ratio-chip">Esboço → partitura completa</span>
      </div>
      <h4>A arte de transformar uma ideia musical em uma paisagem sonora viva</h4>
      <p>
        Se a <strong>composição</strong> é a planta de uma música (melodia, acordes básicos e letra), o <strong>arranjo</strong> é toda a arquitetura, a luz, a paleta de cores e a encenação: <em>quem toca o quê, quando, em qual oitava, com que ritmo, dinâmica e timbre?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Instrumentação &amp; timbre</strong> Escolher quais instrumentos ou vozes levam a melodia principal, a linha de baixo, o tapete harmônico e o pulso rítmico, e como seus timbres se misturam.
        </div>
        <div class="physics-fact-item">
          <strong>Forma &amp; arco dramático</strong> Moldar a viagem emocional, de uma introdução íntima, passando por estrofes e pré-refrões, até o clímax, a ponte e o final.
        </div>
        <div class="physics-fact-item">
          <strong>Registro &amp; voicing</strong> Distribuir as notas entre graves profundos, médios quentes e agudos cintilantes, para que cada instrumento respire sem embolar.
        </div>
        <div class="physics-fact-item">
          <strong>Textura, diálogo &amp; espaço</strong> Decidir quando todos tocam juntos (<em>tutti</em>), quando um único instrumento responde nas pausas da voz e quando o silêncio arrepia.
        </div>
      </div>
    </article>

    <!-- 2. Purpose & Applications -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Para que serve na prática</span>
        <span class="k-ratio-chip">Por que arranjar</span>
      </div>
      <h4>Para que serve um arranjo, e por que ele é tão importante?</h4>
      <p>
        A mesma música, com os mesmos quatro acordes, pode soar como <strong>balada íntima de piano</strong>, <strong>groove de funk envolvente</strong>, <strong>coro a cappella a quatro vozes</strong> ou <strong>trilha orquestral épica</strong>. O arranjo define o gênero, o peso emocional e a clareza:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Guiar o foco de quem ouve:</strong> o ouvido humano acompanha conscientemente no máximo <strong>2 a 3 elementos musicais ao mesmo tempo</strong>. Um bom arranjo abre espaço nos médios para a voz principal ou o solo, em vez de enterrá-los sob pistas concorrentes.
        </li>
        <li>
          <strong>2. Traduzir emoção &amp; estilo:</strong> cordas sustentadas criam calor e amplitude, ataques precisos de metais injetam energia, e um violão dedilhado sozinho cria proximidade e fragilidade.
        </li>
        <li>
          <strong>3. Evitar o cansaço do ouvido (o princípio das camadas):</strong> se todos os instrumentos tocam sem parar desde o compasso 1, quem ouve se desliga depois de 30 segundos. Ao acrescentar e retirar camadas de seção em seção, cada refrão e cada estrofe soam frescos.
        </li>
        <li>
          <strong>4. Adaptar a música a grupos reais:</strong> para banda escolar, quarteto de cordas, coro SATB, big band de jazz ou piano solo, o arranjo ajusta a obra exatamente aos instrumentos, às extensões e às pessoas disponíveis.
        </li>
        <li>
          <strong>5. Construir transições &amp; “cola” musical:</strong> anacruses, viradas de bateria, baixos que caminham, crescendos e paradas repentinas (<em>breaks</em>) ligam as seções de modo que cada passagem pareça inevitável.
        </li>
      </ul>
    </article>

    <!-- 3. The 4 Musical Layers -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. O modelo de 4 camadas</span>
        <span class="k-ratio-chip">Papéis musicais</span>
      </div>
      <h4>Os 4 papéis essenciais em quase todo arranjo</h4>
      <p>
        Na produção pop, no jazz ou na orquestra, arranjos claros dividem os instrumentos em <strong>quatro papéis funcionais distintos</strong>:
      </p>
      <ul class="k-physics-list">
        <li><strong>1. Principal / foco (primeiro plano):</strong> a voz ou o instrumento solista que leva a melodia e a história. Todo o resto apoia essa linha.</li>
        <li><strong>2. Fundação (baixo &amp; groove):</strong> o baixo (elétrico, contrabaixo, tuba, mão esquerda do piano) e a bateria/percussão se encaixam para ancorar a fundamental harmônica e o pocket rítmico.</li>
        <li><strong>3. Tapete harmônico &amp; acompanhamento (plano médio):</strong> cordas, coro, camas de órgão ou sintetizador ou acordes rítmicos de guitarra e piano dão cor harmônica e calor.</li>
        <li><strong>4. Contracanto, viradas &amp; “ear candy”:</strong> respostas melódicas curtas, contralinhas ou brilhos agudos, colocados bem nos espaços em que a melodia principal respira.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Esboço cru (só melodia &amp; fundamental)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. Arranjo completo em 4 camadas (groove + tapete + virada)</button>
      </div>
    </article>

    <!-- 4. Register, Voicings & Frequency Separation -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Registro &amp; voicings</span>
        <span class="k-ratio-chip">Clareza ou embolado</span>
      </div>
      <h4>Por que alguns arranjos soam cristalinos e outros embolados</h4>
      <p>
        O erro mais comum em arranjos: piano, guitarra e cordas tocam acordes densos exatamente na mesma oitava média (<code>C3–C4</code>), escondem uns aos outros e apertam a voz principal.
      </p>
      <ul class="k-physics-list">
        <li><strong>A regra dos harmônicos (amplo no grave, fechado no agudo):</strong> abaixo de <code>C3</code>, notas próximas caem na mesma banda crítica da audição. Terças ou segundas fechadas no baixo soam emboladas e roncam (<em>low-interval limit</em>). Mantenha o grave ancorado em <strong>fundamentais, oitavas e quintas</strong> e coloque terças, sétimas e tensões (<code>9, 11, 13</code>) nos registros médio e agudo!</li>
        <li><strong>Posição fechada e aberta / drop 2:</strong> descer uma oitava a segunda nota mais aguda de um acorde fechado de quatro notas (<em>drop 2</em>) abre na hora um som cheio, amplo e cinematográfico para cordas, sopros ou coro.</li>
        <li><strong>Ritmos complementares:</strong> se dois instrumentos usam um registro parecido, dê a eles ritmos contrastantes, por exemplo, semibreves sustentadas nas cordas com uma batida nítida de violão em semicolcheias.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Embolado: terças fechadas no grave</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Claro: voicing aberto de estúdio (amplo no grave, colorido no agudo)</button>
      </div>
    </article>

    <!-- 5. Tension Over Time: Call & Response, Counterpoint & Drops -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Dinâmica &amp; diálogo</span>
        <span class="k-ratio-chip">Pergunta e resposta • o drop</span>
      </div>
      <h4>Como manter uma música de 4 minutos interessante do começo ao fim</h4>
      <ul class="article-steps-list">
        <li>
          <strong>Pergunta e resposta (call &amp; response):</strong> quando a voz termina uma frase e descansa por dois tempos, um lick de metais, um motivo de guitarra ou uma virada de piano responde bem nesse espaço livre, e o acompanhamento vira conversa.
        </li>
        <li>
          <strong>Movimento contrário &amp; contracanto:</strong> um bom contracanto anda na <em>direção oposta</em> à melodia principal (sobe quando ela desce) ou se move quando ela sustenta uma nota longa.
        </li>
        <li>
          <strong>Força pela subtração (“o drop”):</strong> muitas vezes, o maior impacto emocional não vem de mais cinco pistas, mas de <strong>tirar de repente</strong> quase tudo (deixar só voz e baixo ou bumbo por um compasso) antes de trazer o conjunto inteiro de volta.
        </li>
        <li>
          <strong>Expansão de oitavas no refrão:</strong> dobrar a melodia uma oitava acima enquanto o baixo desce uma oitava abre a cortina das frequências para cima e para baixo.
        </li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Pergunta e resposta (melodia chama, acompanhamento responde)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Contraponto em movimento contrário (vozes se abrem)</button>
      </div>
    </article>

    <!-- 6. Reharmonization & 5-Point Checklist -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Rearmonização &amp; checklist</span>
        <span class="k-ratio-chip">Nova luz sobre as mesmas notas</span>
      </div>
      <h4>Mudar o sentido emocional sem mudar uma só nota da melodia</h4>
      <p>
        Uma das ferramentas mais expressivas do arranjo é a <strong>rearmonização</strong>: a melodia fica 100% idêntica, e os acordes por baixo mudam. Por exemplo, um simples <code>C (I)</code> dá lugar a um <code>Fmaj7 (IVmaj7)</code> quente, a um <code>Fm6 (iv6)</code> agridoce ou a um <code>Am9 (vi9)</code> cheio.
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Melodia (Mi–Ré–Dó) sobre tríades simples (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ Exatamente a mesma melodia, rearmonizada como no cinema</button>
      </div>
      <div class="k-meta-box">
        <div><strong>A checklist de 5 perguntas para os seus arranjos:</strong></div>
        <div>1. <strong>Quem está sob o holofote agora?</strong> A cada momento, só um elemento deve pedir o foco principal.</div>
        <div>2. <strong>Onde estão os espaços para respirar?</strong> Coloque viradas e contracantos nas pausas da melodia principal.</div>
        <div>3. <strong>O grave está limpo?</strong> Evite terças fechadas abaixo de <code>C3</code> e ancore o baixo com fundamentais, quintas e oitavas.</div>
        <div>4. <strong>Dá para ouvir na hora a diferença entre estrofe e refrão?</strong> Contraste a amplitude do registro, a densidade rítmica e o número de instrumentos.</div>
        <div>5. <strong>O teste do mudo:</strong> silencie uma pista por um momento. Se a música não sentir falta dela, dê a essa parte um papel claro ou deixe-a de fora com coragem!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">Para Conjuntos &amp; orquestras →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">Para Cadências &amp; harmonia →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">Para Física &amp; harmônicos →</button>
      </div>
    </article>
  `;
}
function renderCircleOfFifthsTheoryHTML_PT() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. A grande ideia</span>
        <span class="k-ratio-chip">3:2 • 12 tonalidades</span>
      </div>
      <h4>O que é o círculo das quintas, e por que um círculo?</h4>
      <p>
        Logo depois da oitava (<code>2:1</code>), a <strong>quinta justa (3:2)</strong> é o laço acústico mais forte da música. Se você sobe sempre por quintas a partir de <strong>Dó</strong> (<code>Dó → Sol → Ré → Lá → Mi → Si → Fá♯…</code>), cada passo eleva só uma nota da escala, que vira a nova sensível, e acrescenta <strong>um sustenido (♯)</strong> no sentido horário. No sentido anti-horário, por quintas descendentes (o mesmo que subir por <strong>quartas</strong>: <code>Dó → Fá → Si♭ → Mi♭ → Lá♭ → Ré♭ → Sol♭</code>), a tensão cede passo a passo, e cada movimento acrescenta <strong>um bemol (♭)</strong>.
      </p>
      <p>
        Depois de 6 passos em cada direção, os lados dos sustenidos e dos bemóis se encontram na posição de <strong>6 horas (Fá♯ / Sol♭)</strong>, onde, no temperamento igual, 6 sustenidos e 6 bemóis soam exatamente nas mesmas teclas do piano. Depois de 12 quintas, você está de volta ao Dó (<strong>enarmonia</strong>). Em vez de decorar 12 escalas isoladas, você ganha uma única bússola musical!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Sentido horário (+1 ♯) • quintas ascendentes</h5>
          <p><code>Dó → Sol → Ré → Lá → Mi → Si → Fá♯</code><br>A energia clareia passo a passo. Ordem dos sustenidos: <code>Fá♯ – Dó♯ – Sol♯ – Ré♯ – Lá♯ – Mi♯</code> (frase: <em>Fada doce sorri, recebe laranja, milho…</em>).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Sentido anti-horário (+1 ♭) • quartas ascendentes</h5>
          <p><code>Dó → Fá → Si♭ → Mi♭ → Lá♭ → Ré♭ → Sol♭</code><br>A cor fica mais quente e relaxada. A ordem dos bemóis é a inversa: <code>Si♭ – Mi♭ – Lá♭ – Ré♭ – Sol♭ – Dó♭</code> (<em>Siri mistura laranja, recheio, sorvete, doce…</em>).</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. Como ler</span>
            <span class="k-ratio-chip">Lógica do relógio</span>
          </div>
          <h4>Como ler &amp; usar o círculo em 20 segundos</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Anel externo = tonalidades maiores, anel interno = relativas menores:</strong> cada fatia junta uma tonalidade maior com a sua <strong>relativa menor</strong>, logo abaixo (<code>C / Am</code>, <code>G / Em</code>, <code>D / Bm</code>…). As duas têm <em>exatamente as mesmas 7 notas e a mesma armadura</em>; a tônica menor só fica 3 semitons abaixo (6º grau / <em>La</em>).</li>
          <li><strong>O truque de 1 segundo para sustenidos:</strong> olhe o <em>último sustenido</em> da armadura e suba <strong>um semitom</strong>: essa é a tônica maior! (Por exemplo, 2 sustenidos <code>Fá♯, Dó♯</code> → um semitom acima de <code>Dó♯</code> = <strong>Ré maior</strong>).</li>
          <li><strong>O truque de 1 segundo para bemóis:</strong> o <em>penúltimo bemol</em> da armadura já é o nome da tonalidade maior! (Por exemplo, 3 bemóis <code>Si♭, Mi♭, Lá♭</code> → o penúltimo é <strong>Mi♭ maior</strong>; só <code>1♭ = Fá maior</code> se decora à parte).</li>
          <li><strong>Leia esquerda, centro &amp; direita como um mapa:</strong> a fatia escolhida é sempre <code>I</code> (casa). A vizinha da esquerda é sempre a <strong>subdominante (IV)</strong>, e a da direita, sempre a <strong>dominante (V)</strong>!</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. Por que é um superpoder</span>
            <span class="k-ratio-chip">Ganho musical de verdade</span>
          </div>
          <h4>O que melhora quando você entende o círculo?</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. Mapa instantâneo de acordes para compor &amp; tocar</strong> Veja as 3 fatias destacadas no círculo acima: a tônica com as vizinhas da esquerda e da direita dá <strong>os 6 acordes diatônicos principais</strong> da tonalidade (<code>IV – I – V</code> por fora + <code>ii – vi – iii</code> por dentro)! Milhares de sucessos de pop, rock, folk e louvor usam só essa fatia compacta.
          </div>
          <div class="physics-fact-item">
            <strong>2. Transpor &amp; calcular o capotraste sem esforço</strong> Agudo demais para cantar? Deslize o bloco de 3 fatias pelo círculo, em qualquer sentido. As relações continuam iguais (<code>I–V–vi–IV</code> em Dó vira direto <code>G–D–Em–C</code> ou <code>F–C–Dm–B♭</code>).
          </div>
          <div class="physics-fact-item">
            <strong>3. Mudanças de tonalidade naturais (modulações)</strong> Fatias vizinhas diferem em <strong>uma única nota</strong> (6 das 7 são iguais!), e por isso modulações da estrofe à ponte soam sem emendas. Saltar direto para o lado oposto do círculo (6 passos / polo do trítono) muda quase todas as notas, com o máximo choque de cinema.
          </div>
          <div class="physics-fact-item">
            <strong>4. Treino auditivo &amp; leitura mais rápidos</strong> Repare como as fundamentais das famosas progressões de quintas do jazz e do pop (<code>iii – vi – ii – V – I</code>) andam <em>no sentido anti-horário</em>, fatia por fatia (<code>Mi → Lá → Ré → Sol → Dó</code>)! O ouvido passa a prever as fundamentais geometricamente, em vez de chutar.
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. Dicas de prática</span>
            <span class="k-ratio-chip">Tocar &amp; ouvir</span>
          </div>
          <h4>4 jeitos eficazes de praticar com o círculo</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Saia do hábito “só Dó &amp; Sol”:</strong> leve cada lick, escala ou progressão nova um passo por dia no sentido horário (<code>Dó → Sol → Ré → Lá</code>) ou anti-horário, pelas tonalidades com bemóis, boas para sopros (<code>Fá → Si♭ → Mi♭ → Lá♭</code>). Em 12 dias, você passou pelo teclado ou braço inteiro.</li>
          <li><strong>Ouça sequências de quintas (<code>vi–ii–V–I</code>):</strong> conte para trás até as 12 horas: cada acorde age como uma pequena dominante que puxa para a próxima fatia! Toque abaixo para ouvir essa gravidade magnética em Dó maior.</li>
          <li><strong>Pegue emprestada uma cor vizinha (dominantes secundárias):</strong> você toca em Dó maior e quer mais impulso antes do <code>G (V)</code>? Dê um passo no sentido horário e pegue o <code>Fá♯</code>: o <code>ii (Dm)</code> menor vira um <strong>D7 (V/V)</strong> luminoso, que aponta direto para o G!</li>
          <li><strong>Compare atrações quentes &amp; claras nas músicas:</strong> andar para a esquerda no círculo (<code>I → IV → ♭VII</code>) soa firme, cheio de soul e relaxado; subir para a direita (<code>I → V → V/V</code>) traz empolgação e brilho.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ Ouvir a gravidade do círculo (Am–Dm–G7–C)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ Ouvir o impulso horário (C–D (V/V)–G–C)</button>
        </div>
      </div>
    </details>
  `;
}
function renderInstrumentModuleHTML_PT(refKey) {
  const mod = INSTRUMENT_MODULES_DATA_PT[refKey];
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
        <span class="inst-meta-pill">Extensão: ${item.range}</span>
        <span class="inst-meta-pill">${item.tuning}</span>
      </div>
      <p><strong>Papel:</strong> ${item.role}</p>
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
        <span class="k-card-tag tag-lilac">Técnica &amp; dicas de escuta</span>
        <span class="k-ratio-chip">Para se aprofundar</span>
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
function getIntervalNamingGuideHTML_PT() {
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
}
function renderKeysReferenceHTML_PT(circleFilter = "all") {
  const keys = circleFilter === "all"
    ? KEYS_CIRCLE_DATA_PT
    : circleFilter === "sharps-flats"
      ? KEYS_CIRCLE_DATA_PT.filter(k => k.group === "sharp" || k.group === "flat")
      : KEYS_CIRCLE_DATA_PT.filter(k => k.group === circleFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Conceito central</span>
        <span class="k-ratio-chip">Tonalidade &amp; armadura de clave</span>
      </div>
      <h4>Escala e tonalidade: o que faz uma tonalidade?</h4>
      <p>
        Uma <strong>escala</strong> são só notas em ordem de altura (por exemplo, Dó–Ré–Mi–Fá–Sol–Lá–Si–Dó). Uma <strong>tonalidade</strong> descreve todo o <em>sistema de gravidade</em> em torno de uma nota de casa: ela define seu ponto de repouso (<strong>tônica</strong>), seu caráter (<strong>maior</strong>, claro, ou <strong>menor</strong>, profundo) e quais notas ficam elevadas (♯) ou abaixadas (♭) pela <strong>armadura de clave</strong>.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Por que existem armaduras de clave?</strong> Toda escala maior segue exatamente a mesma fórmula: <code>T – T – st – T – T – T – st</code> (semitons entre 3–4 e 7–8). Se você passa de Dó para <code>Sol</code>, o 7º grau (<code>Fá</code>) fica baixo demais. Elevado a <code>Fá♯</code>, ele volta a ser a verdadeira sensível.
        </div>
        <div class="physics-fact-item">
          <strong>Armadura e acidentes ocorrentes</strong> A <strong>armadura</strong> fica logo depois da clave e vale para a peça inteira. Um <strong>acidente ocorrente</strong>, dentro do compasso, vale só até a barra, para uma cor harmônica passageira.
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>Explore com os olhos &amp; os ouvidos:</strong> abra o círculo das quintas interativo, com acordes &amp; modulações ao vivo.</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Abrir o círculo das quintas →</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. A lógica do círculo das quintas</span>
        <span class="k-ratio-chip">3:2 → 12 centros tonais</span>
      </div>
      <h4>Por que as 12 tonalidades cabem direitinho em um relógio</h4>
      <p>
        Logo depois da oitava (2:1), a <strong>quinta justa (3:2)</strong> é o laço harmônico mais estreito da música. No sentido horário, por quintas ascendentes (<code>Dó → Sol → Ré → Lá → Mi → Si → Fá♯</code>), cada tonalidade ganha um novo <strong>sustenido (♯)</strong>. No anti-horário, por quartas (<code>Dó → Fá → Si♭ → Mi♭ → Lá♭ → Ré♭ → Sol♭</code>), cada passo acrescenta um novo <strong>bemol (♭)</strong>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Sentido horário: tonalidades com ♯</h5>
          <p><strong>Ordem das tonalidades:</strong> <em>Sol, Ré, Lá, Mi, Si, Fá♯</em>.<br><strong>Ordem dos sustenidos:</strong> <code>Fá♯ – Dó♯ – Sol♯ – Ré♯ – Lá♯ – Mi♯</code> (“<em>Fada doce sorri, recebe laranja, milho…</em>”: o sustenido mais novo é sempre o 7º grau, a sensível!).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Sentido anti-horário: tonalidades com ♭</h5>
          <p><strong>Ordem das tonalidades:</strong> <em>Fá, Si♭, Mi♭, Lá♭, Ré♭, Sol♭</em>.<br><strong>Ordem dos bemóis:</strong> <code>Si♭ – Mi♭ – Lá♭ – Ré♭ – Sol♭ – Dó♭</code> (“<em>Siri mistura laranja, recheio, sorvete, doce…</em>”). Atalho: o <strong>penúltimo bemol</strong> é o nome da tônica maior!</p>
        </div>
      </div>
      <p class="k-tip"><strong>Coma pitagórica &amp; enarmonia:</strong> empilhar 12 quintas puras de 3:2 passa de 7 oitavas em ~23,5 cents (a <em>coma pitagórica</em>). O <strong>temperamento igual de 12 notas</strong> distribui essa sobra por igual entre as 12 quintas, para que <code>Fá♯ maior</code> (6♯) e <code>Sol♭ maior</code> (6♭) se encontrem exatamente nas mesmas teclas do piano.</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. Atlas completo das 12 tonalidades</h2>
    </div>

    <div class="k-filter-row" aria-label="Filtrar por armadura">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">Todas as 12</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">C / Am (sem acidentes)</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">Sustenidos (♯)</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">Bemóis (♭)</button>
    </div>

    <div class="knowledge-list">
      ${keys.map(k => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${k.group === "sharp" ? "tag-peach" : k.group === "flat" ? "tag-lilac" : "tag-sage"}">${k.sigBadge}</span>
            <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
          </div>
          <h4>${k.majorName} &amp; relativa ${k.minorName}</h4>
          <p><strong>Armadura:</strong> ${k.accidentalList}</p>
          <p><strong>Tríades diatônicas:</strong> <code>${k.chords}</code></p>
          <p class="k-tip">${k.instrumentTip}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ Cadência em ${k.majorName}</button>
            <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. As 3 formas do menor</span>
        <span class="k-ratio-chip">Por que o menor tem 3 escalas</span>
      </div>
      <h4>Menor natural, harmônica &amp; melódica (exemplo em Lá menor)</h4>
      <p>
        O maior tem uma única forma clara, mas a música em menor usa três formas complementares, porque a menor natural não tem uma sensível a um semitom da tônica (<code>Sol → Lá</code> é um tom inteiro e puxa com suavidade, sem o encaixe de <code>Sol♯ → Lá</code>):
      </p>
      <ul class="k-physics-list">
        <li><strong>Menor natural (eólio):</strong> usa exatamente a armadura da relativa maior (<code>Lá–Si–Dó–Ré–Mi–Fá–Sol–Lá</code>). Folk, natural, terrosa.</li>
        <li><strong>Menor harmônica:</strong> eleva o 7º grau (<code>Sol → Sol♯</code>), e o acorde V vira uma <strong>dominante maior (E7)</strong> cheia de impulso. Deixa um salto exótico de 3 semitons entre <code>Fá</code> e <code>Sol♯</code>.</li>
        <li><strong>Menor melódica:</strong> suaviza esse salto para linhas fluidas de voz e baixo, elevando também o 6º grau na subida (<code>Fá → Fá♯, Sol → Sol♯</code>). Na descida, a música clássica costuma voltar à menor natural; o jazz toca a escala elevada nos dois sentidos.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ Lá menor natural</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ Lá menor harmônica</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ Lá menor melódica</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Relações entre tonalidades &amp; modulação</span>
        <span class="k-ratio-chip">Mudar de tonalidade</span>
      </div>
      <h4>Como as tonalidades se relacionam &amp; passam suavemente de uma a outra</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Relativas menor / maior (a 3 semitons de distância)</strong> Têm exatamente as mesmas notas e a mesma armadura: <code>Dó maior ↔ Lá menor</code>, <code>Sol maior ↔ Mi menor</code>. Mudar o centro soa natural e sem esforço.
        </div>
        <div class="physics-fact-item">
          <strong>Homônimas maior / menor (mesma tônica)</strong> Mantêm a mesma tônica e trocam a cor entre maior e menor: <code>Dó maior ↔ Dó menor</code> (3 bemóis de diferença!). Trazem mudanças de clima dramáticas, como a clara “terça de Picardia”.
        </div>
        <div class="physics-fact-item">
          <strong>Tonalidades vizinhas (no círculo)</strong> Vizinhas a um passo no sentido horário ou anti-horário (<code>Dó maior ↔ Sol</code> ou <code>Fá</code>) diferem em uma única nota. Acordes comuns, ou acordes pivô (como <code>Am</code>), fazem a ligação sem que se perceba.
        </div>
        <div class="physics-fact-item">
          <strong>Mediantes cromáticas &amp; modulação direta</strong> Um passo de terça (<code>Dó → Lá♭</code> ou <code>Mi</code>) troca muitos acidentes de uma vez e cria na hora uma magia de cinema. Já subir direto um semitom ou um tom no fim de um refrão dá um impulso de energia.
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ Homônimas C ↔ Cm</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ Mediantes C → A♭ → C</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. Instrumentos transpositores &amp; cor das tonalidades</span>
        <span class="k-ratio-chip">Prática de conjunto</span>
      </div>
      <h4>Por que os sopros leem outra armadura que o piano</h4>
      <p>
        Piano, cordas e flauta leem o <strong>som real (em Dó)</strong>. Muitos sopros transpõem, para que a mesma nota escrita tenha o mesmo dedilhado nos tamanhos grandes e pequenos do instrumento:
      </p>
      <ul class="k-physics-list">
        <li><strong>Instrumentos em Si♭ (trompete, clarinete, sax tenor):</strong> um <code>Dó</code> escrito soa como <code>Si♭</code> real (uma 2ª maior abaixo no trompete e no clarinete; o sax tenor soa mais uma oitava abaixo, uma 9ª maior). Quando a banda toca em <code>Si♭ maior (2♭)</code>, o trompete lê tranquilo em <code>Dó maior (sem acidentes)</code>!</li>
        <li><strong>Instrumentos em Mi♭ (sax alto, sax barítono):</strong> um <code>Dó</code> escrito soa como <code>Mi♭</code> real (uma 6ª maior abaixo no sax alto; o barítono soa mais uma oitava abaixo). Quando o conjunto toca em <code>Mi♭ maior (3♭)</code>, o sax alto passeia em <code>Dó maior</code>.</li>
        <li><strong>Instrumentos em Fá (trompa, corne inglês):</strong> um <code>Dó</code> escrito soa uma 5ª justa abaixo, como <code>Fá</code> real.</li>
      </ul>
      <p class="k-tip"><strong>“Personalidade” das tonalidades:</strong> antes do temperamento igual moderno, a afinação desigual dava a cada tonalidade um sabor próprio (<em>Ré♭</em> quente, <em>Ré</em> brilhante). Hoje, as 12 seguem a mesma matemática. Mesmo assim, instrumentos de verdade ainda colorem cada uma de um jeito, por causa das cordas soltas, da acústica dos sopros e das regiões confortáveis da voz.</p>
    </article>
  `;
}
function renderModesReferenceHTML_PT(familyFilter = "all") {
  const list = familyFilter === "all"
    ? MODES_ENCYCLOPEDIA_PT
    : MODES_ENCYCLOPEDIA_PT.filter(m => m.family === familyFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Princípio central</span>
        <span class="k-ratio-chip">Mesmas notas ou mesma tônica</span>
      </div>
      <h4>O que são exatamente os modos?</h4>
      <p>
        Um <strong>modo</strong> surge quando você usa exatamente a mesma coleção de notas, mas elege outra nota como <strong>centro de repouso (tônica)</strong>. Fique só nas teclas brancas do piano (notas de Dó maior), e cada nota inicial cria um padrão próprio de tons e semitons: comece no <code>Ré</code> para o <em>dórico</em>, no <code>Mi</code> para o <em>frígio</em>, no <code>Fá</code> para o <em>lídio</em>, no <code>Sol</code> para o <em>mixolídio</em>, no <code>Lá</code> para o <em>eólio</em> ou no <code>Si</code> para o <em>lócrio</em>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. Mesmas teclas (modos relativos)</h5>
          <p>Prático para a geografia do teclado: “Ré dórico usa exatamente as mesmas teclas que Dó maior.” Para o ouvido, porém, é difícil no começo, porque o Dó continua querendo soar como casa.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. Mesma tônica (modos paralelos)!</h5>
          <p><strong>A chave do treino auditivo:</strong> toque os 7 modos começando no <code>Dó</code>! Agora, uma única nota característica revela logo o clima (por exemplo, <code>Dó → Fá♯</code> = lídio, <code>Dó → Si♭</code> = mixolídio).</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">O espectro de brilho dos modos</span>
        <span class="k-ratio-chip">Claro → escuro</span>
      </div>
      <h4>Em ordem de brilho (como no círculo das quintas)</h4>
      <p>
        Ordene os 7 modos gregos do mais claro ao mais escuro, em vez de grau 1–7, e cada passo baixa literalmente <strong>uma única nota em um semitom</strong>, como no círculo das quintas:
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. Lídio (♯4)</span>
        <span class="mode-spec-chip">2. Jônio</span>
        <span class="mode-spec-chip">3. Mixolídio (♭7)</span>
        <span class="mode-spec-chip">4. Dórico (♭3, ♭7)</span>
        <span class="mode-spec-chip">5. Eólio (+♭6)</span>
        <span class="mode-spec-chip">6. Frígio (+♭2)</span>
        <span class="mode-spec-chip is-dark">7. Lócrio (+♭5)</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="Filtrar modos">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">Todos (${MODES_ENCYCLOPEDIA_PT.length})</button>
      <button class="k-filter-pill ${familyFilter === "maior" ? "active" : ""}" aria-pressed="${familyFilter === "maior"}" data-mfilter="major">Família maior (3)</button>
      <button class="k-filter-pill ${familyFilter === "menor" ? "active" : ""}" aria-pressed="${familyFilter === "menor"}" data-mfilter="minor">Família menor (4)</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">Variantes do menor (2)</button>
    </div>

    <div class="knowledge-list">
      ${list.map(m => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${m.family === "maior" ? "tag-peach" : m.family === "menor" ? "tag-lilac" : "tag-sage"}">${m.familyLabel} • ${m.brightness}</span>
            <span class="k-ratio-chip">${m.formula}</span>
          </div>
          <h4>${m.name} (exemplo em ${m.rootLabel})</h4>
          <p class="k-char">${m.stammton}</p>
          <p><strong>Nota característica:</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>Fórmula de tons e semitons:</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
          <p>${m.desc}</p>
          <p>${m.usage}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-mode-scale="${m.id}">▶ Escala (${m.rootLabel})</button>
            <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ Loop de acordes: ${m.vamp}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Composição &amp; harmonia modal</span>
        <span class="k-ratio-chip">Segurar o centro modal</span>
      </div>
      <h4>Como compor no modo sem escorregar de volta para o maior</h4>
      <ul class="k-physics-list">
        <li><strong>Contorne o trítono da tonalidade de origem:</strong> dentro das notas de Dó maior, <code>Fá</code> e <code>Si</code> formam o trítono do G7, que puxa o ouvido direto para o Dó. Compondo em Ré dórico ou Sol mixolídio? Não insista em G7 → C, e o seu modo continua no centro do palco.</li>
        <li><strong>Aposte em loops modais de dois acordes:</strong> em vez de longas sequências de quatro acordes, grooves modais balançam de leve entre o acorde da tônica e o vizinho que mostra a <strong>nota característica</strong> (por exemplo, <code>Cm – F</code> em Dó dórico destaca o <code>Lá</code> luminoso).</li>
        <li><strong>Ancore com um bordão:</strong> tônica + 5ª vazia sustentadas no baixo fixam na hora a casa modal, e cada cor melódica brilha com clareza por cima.</li>
      </ul>
    </article>
  `;
}
function renderNotationReferenceHTML_PT() {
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
  ], { width: 300, keySignatureId: "Ré", showLabels: true }) : "";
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
        <span class="k-card-tag tag-peach">1. O pentagrama</span>
        <span class="k-ratio-chip">Linhas &amp; espaços</span>
      </div>
      <h4>Como altura &amp; tempo são desenhados no papel</h4>
      <p>
        A notação tradicional funciona como um gráfico musical: o <strong>eixo vertical</strong> mostra a altura (mais alto na página = frequência maior, mais baixo = som mais grave), e o <strong>eixo horizontal</strong> avança no tempo, da esquerda para a direita.
      </p>
      <ul class="k-physics-list">
        <li><strong>Conte sempre de baixo para cima:</strong> cada pentagrama tem <strong>5 linhas</strong> (a 1ª embaixo, a 5ª em cima) e, entre elas, <strong>4 espaços</strong>.</li>
        <li><strong>Linha, espaço, linha, sempre alternando:</strong> de uma linha qualquer ao espaço seguinte, você anda exatamente <strong>um nome de nota</strong> para cima ou para baixo (<code>Dó → Ré → Mi → Fá → Sol → Lá → Si</code>).</li>
        <li><strong>Por que existem as claves?</strong> Sozinhas, as cinco linhas não dizem o nome de nenhuma nota. A <strong>clave</strong> prende uma nota de referência inconfundível a uma linha, e todas as vizinhas se encaixam.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Nomes das notas &amp; oitavas</span>
        <span class="k-ratio-chip" dir="ltr">C2 • C3 • C4 • C5</span>
      </div>
      <h4>Qual Dó? Números de oitava, Dó central &amp; c'</h4>
      <p>
        Os sete nomes <code>Dó Ré Mi Fá Sol Lá Si</code> (em letras: <code>C D E F G A B</code>) se repetem pelo teclado inteiro. O nome sozinho só diz <em>qual</em> tecla do desenho é, mas não <em>onde</em> ela está. Com a oitava, sobra exatamente uma tecla: <code>C4</code> não é um Dó qualquer, é o Dó central.
      </p>
      <ul class="k-physics-list">
        <li><strong>Cada oitava começa no Dó:</strong> cada número vale de <code>C</code> (Dó) até <code>B</code> (Si) e só muda no Dó seguinte. Por isso, <code>B3</code> fica logo <em>abaixo</em> de <code>C4</code>, e não acima.</li>
        <li><strong>Notação científica:</strong> o Dó central é <code>C4</code>, e o Lá do diapasão é <code>A4</code> = 440 Hz. Uma oitava acima vem o <code>C5</code>; uma oitava abaixo, o <code>C3</code>. O piano vai de <code>A0</code> a <code>C8</code>.</li>
        <li><strong>Notação de Helmholtz (textos alemães e ingleses antigos):</strong> letras maiúsculas ou minúsculas com traços. <code>C</code> (grande oitava) = C2, <code>c</code> (pequena oitava) = C3, <code>c'</code> (um traço) = C4, <code>c''</code> (dois traços) = C5, <code>c'''</code> (três traços) = C6. Abaixo da grande oitava vêm <code>C₁</code> (contraoitava, = C1) e <code>C₂</code> (subcontraoitava, = C0).</li>
        <li><strong>Por que maiúsculas e minúsculas?</strong> Os nomes vêm da antiga tablatura alemã para órgão: notas graves eram escritas com maiúsculas, as mais agudas com minúsculas, e cada oitava seguinte ganhava um traço sobre a letra. Regra prática para as minúsculas: número de traços + 3 = número da oitava.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>Clave de fá: C2, C3, C4</h5>
          <p>Três Dós a uma oitava de distância: <code>C2</code> na 2ª linha suplementar inferior, <code>C3</code> no 2º espaço e <code>C4</code> na 1ª linha suplementar superior.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C2</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ C3</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>Clave de sol: C4, C5, C6</h5>
          <p>A clave de sol continua: <code>C4</code> na 1ª linha suplementar inferior, <code>C5</code> no 3º espaço e <code>C6</code> na 2ª linha suplementar superior.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ C5</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ C6</button>
          </div>
        </div>
      </div>
      <p><strong>Todas as oitavas do piano em resumo:</strong></p>
      <ul class="k-physics-list">
        <li><strong>Oitava 0</strong> (subcontra, <code>C₂ – B₂</code>): só as três teclas mais graves do piano, a partir de <code>A0</code> (27,5 Hz).</li>
        <li><strong>Oitava 1</strong> (contra, <code>C₁ – B₁</code>): as notas mais graves do baixo, como o <code>E1</code> do contrabaixo e do baixo elétrico (41 Hz).</li>
        <li><strong>Oitava 2</strong> (grande, <code>C – B</code>): por exemplo, a corda Dó do violoncelo e o <code>E2</code> grave do violão.</li>
        <li><strong>Oitava 3</strong> (pequena, <code>c – b</code>): o coração das vozes masculinas; a nota mais grave do violino é <code>G3</code>.</li>
        <li><strong>Oitava 4</strong> (um traço, <code>c' – b'</code>): Dó central e o Lá do diapasão, <code>A4</code> = 440 Hz.</li>
        <li><strong>Oitava 5</strong> (dois traços, <code>c'' – b''</code>): vozes femininas agudas, flauta e violino.</li>
        <li><strong>Oitava 6</strong> (três traços, <code>c''' – b'''</code>): flautim e notas mais agudas do soprano. A Rainha da Noite canta até o <code>F6</code>.</li>
        <li><strong>Oitava 7</strong> (quatro traços, <code>c'''' – b''''</code>); depois dela vem só o <code>C8</code>, a tecla mais aguda do piano.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>Neste app:</strong> os rótulos abaixo das notas seguem a opção “Nomes das notas”, em Ajustes: “Internacional” mostra <code>C4</code>, <code>F♯5</code>, <code>B2</code>; “Alemã” mostra <code>c'</code>, <code>fis''</code>, <code>H</code>.</div>
        <div><strong>Cuidado com livros, teclados &amp; DAWs:</strong> em muitos livros brasileiros, o Dó central se chama <code>Dó3</code>, e o Lá de 440 Hz, <code>Lá3</code>. Alguns programas e instrumentos (como Ableton Live ou teclados Yamaha) também o chamam de <code>C3</code> em vez de <code>C4</code>. O número MIDI não deixa dúvida: o Dó central é sempre a nota 60.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. As 3 claves principais (mais claves especiais)</span>
        <span class="k-ratio-chip">Sol • Fá • Dó</span>
      </div>
      <h4>Três janelas para o mesmo teclado</h4>
      <p>
        A linha laranja destaca a <strong>nota de referência</strong> de cada clave. Memorize esse único ponto, e você lê rápido qualquer outra linha ou espaço.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>Clave de sol</h5>
          <p>A espiral central envolve exatamente a <strong>2ª linha de baixo para cima = G4 (Sol)</strong>. É a clave de vozes (soprano e contralto), violino, flauta, trompete, violão e mão direita do piano.</p>
          <p><strong>Para lembrar (de baixo para cima):</strong> linhas <em>Mi – Sol – Si – Ré – Fá</em> (“Minha sobrinha Silvia recebe famosos”); espaços <em>Fá – Lá – Dó – Mi</em> (“Fa-la, doce Mila!”).</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Ouvir a referência G4 (Sol)</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>Clave de fá</h5>
          <p>Os dois pontos cercam a <strong>4ª linha de baixo para cima = F3 (Fá)</strong>. Essencial para mão esquerda do piano, violoncelo, contrabaixo, baixo elétrico, trombone, fagote e vozes graves.</p>
          <p><strong>Para lembrar (de baixo para cima):</strong> linhas <em>Sol – Si – Ré – Fá – Lá</em> (“Sobrou siri recheado: fale com Laura”); espaços <em>Lá – Dó – Mi – Sol</em> (“Laura dorme mil sonecas”).</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Ouvir a referência F3 (Fá)</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Clave de dó (na 3ª linha)</h5>
          <p>O meio da clave aponta direto para a <strong>3ª linha (bem no centro) = Dó central (C4)</strong>. É a clave do dia a dia da viola e de partituras vocais e de conjunto antigas.</p>
          <p><strong>Atalho da simetria:</strong> com o <code>C4</code> bem no meio, para cima vêm <em>E4 (Mi)</em> na 4ª linha &amp; <em>G4 (Sol)</em> na 5ª; para baixo, <em>A3 (Lá)</em> na 2ª linha &amp; <em>F3 (Fá)</em> na 1ª.</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Ouvir a referência C4 (Dó)</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>O mesmo Dó central (C4) liga as três claves:</strong> na <strong>clave de sol</strong>, ele fica na 1ª linha suplementar <em>inferior</em>; na <strong>clave de dó</strong>, bem no <em>centro (3ª linha)</em>; e na <strong>clave de fá</strong>, na 1ª linha suplementar <em>superior</em>!</div>
        <div><strong>Claves especiais (para conhecer):</strong> a <strong>clave de dó na 4ª linha (clave de tenor)</strong> sobe a mesma clave uma linha, para trechos agudos de violoncelo, fagote e trombone. Claves de oitava (clave de sol com um pequeno 8 embaixo ou em cima) transpõem o violão ou o flautim uma oitava, sem excesso de linhas suplementares.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Ler até 3 linhas suplementares</span>
        <span class="k-ratio-chip">±3 linhas suplementares</span>
      </div>
      <h4>Subir &amp; descer além da pauta sem contar devagar</h4>
      <p>
        Quando as notas passam acima da 5ª linha ou abaixo da 1ª, traços curtos chamados <strong>linhas suplementares</strong> ampliam o pentagrama só junto dessas notas. Este treino cobre até <strong>3 linhas suplementares nas duas direções</strong>, a faixa essencial para partituras reais de orquestra, banda e piano.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>Clave de sol: ±3 linhas suplementares</h5>
          <p>Esquerda: 3ª, 2ª &amp; 1ª linhas suplementares inferiores (<code>F3 – A3 – C4</code>); centro: 3ª linha, <code>B4</code>; direita: 1ª, 2ª &amp; 3ª linhas suplementares superiores (<code>A5 – C6 – E6</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>Clave de fá: extensão grave &amp; trechos agudos</h5>
          <p>Abaixo da pauta, 3 linhas suplementares descem por <code>E2 – C2</code> até o grave <code>A1</code>; acima da pauta, sobem do Dó central (<code>C4</code>) a <code>E4</code> e <code>G4</code>.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Aprenda 2 “boias” de referência fora da pauta:</strong> em vez de contar cada traço do zero, fixe a 1ª &amp; a 2ª linha suplementar (por exemplo, <code>C4</code> &amp; <code>A3</code> abaixo da clave de sol; <code>A5</code> &amp; <code>C6</code> acima dela) e leia as notas vizinhas a partir delas.</li>
        <li><strong>Repare nos saltos de linha a linha &amp; de espaço a espaço:</strong> ir direto de uma linha suplementar à próxima é sempre uma <strong>3ª</strong> (como ao empilhar tríades!).</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Acidentes &amp; sistemas de notação</span>
        <span class="k-ratio-chip">♯ • ♭ • B ou H</span>
      </div>
      <h4>Teclas pretas, enarmonia &amp; escrita internacional ou alemã</h4>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${accSvg}
          <div class="k-btn-row" style="margin-top:0.25rem;">
            <button type="button" class="btn-tool" data-play-solo-note="F4">▶ F4 (Fá)</button>
            <button type="button" class="btn-tool" data-play-solo-note="F#4">▶ F♯4 / G♭4</button>
            <button type="button" class="btn-tool" data-play-solo-note="Bb4">▶ B♭4 (Si♭)</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          <ul class="k-physics-list">
            <li><strong>Sustenido (<code>♯</code>):</strong> eleva a nota em <strong>1 semitom</strong> (uma tecla para a direita). <code>Fá</code> vira <code>Fá♯</code>.</li>
            <li><strong>Bemol (<code>♭</code>):</strong> abaixa a nota em <strong>1 semitom</strong> (uma tecla para a esquerda). <code>Sol</code> vira <code>Sol♭</code>.</li>
            <li><strong>Notas enarmônicas:</strong> no piano, <code>Fá♯</code> e <code>Sol♭</code> são exatamente a mesma tecla. A escrita no papel mostra para que lado a harmonia resolve.</li>
            <li><strong>Alemã ou internacional:</strong> em partituras alemãs, o Si natural se chama <strong>H</strong>, e o Si♭ se chama <strong>B</strong>! Você pode alternar entre as duas formas quando quiser, em <em>Ajustes</em>.</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Armaduras &amp; leitura à primeira vista</span>
        <span class="k-ratio-chip">♯/♭ gerais + ♮</span>
      </div>
      <h4>Quando os acidentes valem para a pauta inteira</h4>
      <p>
        Em vez de escrever um <code>♯</code> ou <code>♭</code> diante de cada nota, a armadura fica logo <strong>depois da clave</strong> e altera automaticamente essas notas em <strong>todas as oitavas</strong>, até que um bequadro (<code>♮</code>) a anule.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Tonalidades com ♯ (ordem: Fá♯ – Dó♯ – Sol♯ – Ré♯ – Lá♯ – Mi♯)</h5>
          <p>Em <strong>Ré maior (2♯)</strong>, todo <code>Fá</code> escrito é tocado como <code>Fá♯</code>, e todo <code>Dó</code>, como <code>Dó♯</code>. Só o <code>♮</code> antes da terceira nota traz de volta o <code>Fá</code> da tecla branca.</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>Tonalidades com ♭ (ordem: Si♭ – Mi♭ – Lá♭ – Ré♭ – Sol♭ – Dó♭)</h5>
          <p>Em <strong>Mi♭ maior (3♭)</strong>, <code>Si♭</code>, <code>Mi♭</code> e <code>Lá♭</code> valem para a pauta desde o começo, em todas as linhas e espaços correspondentes, até que um bequadro (<code>♮</code>) os anule.</p>
        </div>
      </div>
    </article>
  `;
}
function renderPhysicsReferenceHTML_PT() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Como nascem o som &amp; as notas</span>
        <span class="k-ratio-chip">cerca de 343 m/s</span>
      </div>
      <h4>Do ar que vibra à curva senoidal</h4>
      <p>
        Puxe uma corda de violão ou murmure uma nota, e algo começa a ir e voltar bem rápido. Essas pequenas vibrações empurram as moléculas de ar ao lado, e uma onda de pressão atravessa a sala a cerca de <strong>343 metros por segundo</strong>. Quando ela chega ao ouvido, seu tímpano vibra exatamente no mesmo ritmo, e o cérebro transforma isso em música.
      </p>
      <p>
        Imagine um balanço indo e voltando suavemente, sem nenhum tranco: se você desenhar esse movimento ao longo do tempo, surge uma <strong>onda senoidal</strong> (<em>senoide</em>). É o tijolo mais puro da natureza: <strong>uma única frequência</strong>, sem nada a mais. Instrumentos de verdade vibram em formas mais irregulares, porque misturam muitas ondas ao mesmo tempo.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Senoide pura (1 frequência)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Curva suave, sem cantos. Soa limpa e neutra, como um diapasão ou um assobio suave.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Som real (fundamental + harmônicos)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Várias senoides se somam. Os picos e vales dão a cada instrumento a sua voz inconfundível.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Hertz (Hz) = velocidade</strong>
          <span><code>65 Hz</code> (o <code>C2</code> grave) vibra 65 vezes por segundo: uma onda de <strong>5,24 metros</strong> no ar! <code>440 Hz</code> (<code>A4</code>) mede só <strong>78 cm</strong>.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Oitava = o dobro da velocidade</strong>
          <span>O ouvido percebe proporções, não hertz: de <code>220 → 440 Hz</code> (+220 Hz) e de <code>440 → 880 Hz</code> (+440 Hz) soa exatamente como o mesmo passo, 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Amplitude = volume</strong>
          <span>A força com que a onda vai e volta (decibéis, dB) define o volume, sem mudar a altura.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Forma da onda = timbre</strong>
          <span>Onda redonda = suave, como uma flauta. Onda pontuda = áspera e brilhante, como um trompete ou uma guitarra distorcida.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>Ouça: saltos de oitava &amp; formas de onda em C4 (261,6 Hz):</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Senoide pura</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Triangular (mais suave)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Dente de serra (áspera)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. O espectro de frequências</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>Impressão digital do som: o que há dentro de uma nota?</h4>
      <p>
        Se um piano e um violão tocam exatamente o mesmo <code>C4</code>, você os distingue em uma fração de segundo, embora a altura seja idêntica! O segredo é o <strong>espectro de frequências</strong>: cada som real é uma equipe inteira de senoides soando ao mesmo tempo.
      </p>
      <p>
        Pense no espectro (como o visualizador de EQ do seu app de música) como um raio X do som: bem à esquerda está a frequência fundamental (<code>1×</code>), e para a direita vêm os harmônicos mais rápidos (<code>2×</code> a <code>10×</code>). Escolha um som abaixo para ver e ouvir a receita:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Som senoidal puro:</strong> só uma barra solitária em 1×, sem nenhum outro harmônico. Soa limpíssimo, quase estéril, sem frequências mais altas para colorir o som.">▶ Senoide (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Piano (sample):</strong> fundamental forte, com harmônicos graves e redondos que diminuem suavemente para o agudo. Daí vem o corpo cheio e quente do piano.">▶ Sample de piano (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Violão (sample):</strong> cordas dedilhadas têm bem mais energia nas barras do meio e do agudo. É ali que moram o estalo claro e o ataque.">▶ Sample de violão (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Cordas (sample):</strong> o arco alimenta sem parar até os harmônicos agudos (6×–10×). O brilho sedoso atravessa a mix sem esforço.">▶ Sample de cordas (C4)</button>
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
          <strong>Som senoidal puro:</strong> só uma barra solitária em 1×, sem nenhum outro harmônico. Soa limpíssimo, quase estéril, sem frequências mais altas para colorir o som.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Subgrave &amp; grave (20 – 250 Hz)</strong>
          <span>Bumbo, linhas de baixo, fundação grave. Ondas longas que você muitas vezes sente no peito antes de analisar.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Médios &amp; calor (250 Hz – 2 kHz)</strong>
          <span>Vozes, corpo do piano, acordes de violão. Esta zona dá plenitude; em excesso, o som fica “de caixa”.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Presença &amp; mordida (2 – 6 kHz)</strong>
          <span>Consoantes (“T”, “K”), cliques de palheta, estalo da caixa. O ouvido humano é especialmente sensível bem aqui.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Ar &amp; brilho (6 – 20 kHz)</strong>
          <span>Chiado dos pratos, respiração na voz, brilho fino até o limite da audição humana.</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Laboratório de ondas interativo</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Pausar a onda</button>
      </div>
      <h4>Veja ao vivo duas ondas se somarem</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        As linhas tracejadas marcam <strong>1 ciclo completo da nota de base (verde)</strong>. Abaixo está a <strong>2ª nota (laranja)</strong>, e a pista 3, embaixo, desenha em tempo real a <strong>soma das ondas</strong>, como ela chega ao seu tímpano.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_PT["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Oitava (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">5ª (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">4ª (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">3ª maior (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">3ª menor (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">6ª maior (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Trítono (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">2ª menor (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. A escala embutida na natureza</span>
        <span class="k-ratio-chip">1× a 12× a fundamental</span>
      </div>
      <h4>Ondas estacionárias &amp; a série harmônica (1º–12º)</h4>
      <p>
        Prenda uma corda de violão nas duas pontas e toque: as pontas ficam paradas, então a corda vibra naturalmente inteira E também em metades (2× mais rápido), terços (3×), quartos (4×)… Ou seja, uma única nota esconde uma escada inteira de harmônicos!
      </p>
      <p>
        Toque nos quadros abaixo! Repare nas notas <strong>7</strong> e <strong>11</strong>, em roxo (a 11ª é o famoso “Fá alpino”): elas caem bem <em>entre as teclas</em> do piano, como harmônicos naturais crus.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_PT.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">Harmônico nº ${ot.num}</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Por que o maior soa tão firme:</strong> os harmônicos <strong>4 : 5 : 6</strong> formam sozinhos um acorde maior claro, logo no começo da série. Um acorde menor puro só aparece muito mais acima, em <strong>10 : 12 : 15</strong>!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_PT.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Série completa (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Núcleo maior (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Núcleo menor (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Batimentos acústicos</span>
        <span class="k-ratio-chip">Diferença em Hz = pulsos/s</span>
      </div>
      <h4>Ondas que ondulam: afinar cordas de ouvido</h4>
      <p>
        Toque duas cordas quase na mesma afinação: os picos das ondas ora coincidem (som mais forte), ora se cancelam (por um instante, mais fraco). Esse lento “uá-uá-uá” se chama <strong>batimento</strong>. O número de pulsos por segundo é exatamente a <strong>diferença em Hz</strong> entre as notas. Quando elas se encontram afinadas, a ondulação some!
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · bem firme)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2 pulsos/s)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · tremor rápido)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · atrito áspero)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Afinação &amp; o compromisso do piano</span>
        <span class="k-ratio-chip">sobra de +23,5 cents</span>
      </div>
      <h4>Por que nenhum piano do mundo é “totalmente puro”</h4>
      <p>
        Uma curiosidade da matemática: empilhe 12 quintas puras (3:2), e você passa de 7 oitavas puras em cerca de <strong>23,5 cents</strong>! Afine um piano estritamente puro para Dó maior, e tonalidades distantes, como Fá♯ maior, soam dolorosamente desafinadas.
      </p>
      <p>
        A solução engenhosa da música moderna é o <strong>temperamento igual</strong>: a oitava é dividida em 12 passos exatamente iguais. Agora toda música funciona em qualquer tonalidade, mas a 3ª maior do piano (Dó–Mi) fica <strong>14 cents mais alta</strong> que a pura. Compare a afinação pura teórica com samples reais de piano de estúdio:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Afinação pura (5:4)</h5>
          <p>Sem batimentos: as notas se fundem suavemente, mas isso não funciona limpo em todas as tonalidades:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ 3ª pura (5:4 · firme)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Tríade pura de Dó maior</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Piano / temperamento igual (+14 ct)</h5>
          <p>Samples reais de piano de estúdio: ondulação suave, mas tocável nas 12 tonalidades:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ 3ª do piano (sample C4 + E4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ Dó maior no piano (sample)</button>
        </div>
      </div>
    </article>
  `;
}
function renderRhythmInstrumentsHTML_PT(filterCat = "all") {
  const list = filterCat === "all"
    ? RHYTHM_INSTRUMENTS_DATA_PT
    : RHYTHM_INSTRUMENTS_DATA_PT.filter(i => i.category === filterCat);

  const ensembleCard = filterCat === "all" ? `
    <div class="article-highlight-box" style="margin-bottom:0.2rem;">
      <h4>Como a percussão divide um só groove (divisão de frequências):</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-dark); line-height:1.4;">
        Cada instrumento ocupa a sua própria faixa sonora, para que o groove fique nítido: <strong>bumbo</strong> embaixo, <strong>caixa</strong> cortando nos médios, <strong>chimbal &amp; shaker</strong> brilhando em cima.
      </p>
      <div class="k-btn-row" style="margin-top:0.35rem;">
        <button class="btn-tool" data-play-rhythm="band-groove">▶ Groove da banda (bumbo + caixa + chimbal + shaker)</button>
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
      <p><strong>Papel:</strong> ${item.role}</p>
      <p>${item.desc}</p>
      ${item.rhythmKey ? `
        <div class="k-btn-row">
          <button class="btn-tool" data-play-rhythm="${item.rhythmKey}">▶ ${item.btnLabel}</button>
        </div>
      ` : ""}
    </article>
  `).join("");
}
function renderRhythmReferenceHTML_PT() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Pulso &amp; fórmula de compasso</span>
        <span class="k-ratio-chip">Métrica</span>
      </div>
      <h4>O que mantém qualquer peça unida no tempo</h4>
      <p>
        Quase toda música respira com uma batida regular chamada <strong>pulso</strong>. A velocidade do pulso (o andamento) é medida em <strong>BPM</strong> (<em>batidas por minuto</em>). A <strong>fórmula de compasso</strong> reúne esses tempos em compassos que se repetem, e você sente isso melhor no <strong>tempo forte (tempo 1)</strong>, o mais acentuado.
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Compasso 4/4 (quaternário simples)</strong>
          <span>Quatro tempos de semínima por compasso (<strong>1</strong>–2–3–4). A base de quase todo pop, rock, hip-hop e funk.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Compasso 3/4 (ternário, valsa)</strong>
          <span>Três tempos de semínima por compasso (<strong>1</strong>–2–3). Rodopia em círculos (<em>Danúbio Azul</em>, <em>Piano Man</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Compasso 6/8 (binário composto)</strong>
          <span>Seis colcheias em dois grupos de três que rolam (<strong>1</strong>-2-3-<strong>4</strong>-5-6): a sensação típica de baladas amplas (<em>Nothing Else Matters</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Compasso 5/4 (assimétrico)</strong>
          <span>Agrupamento desigual de 3 + 2 (ou 2 + 3), famoso pelo clássico de jazz <em>Take Five</em>, de Dave Brubeck, e pelo tema de <em>Missão: Impossível</em>.</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4 quaternário</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4 valsa</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8 rolando</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4 assimétrico (3+2)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Figuras &amp; subdivisões</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>Como um único tempo se divide</h4>
      <p>
        Enquanto o bumbo ancora o pulso constante, os músicos dividem cada tempo em ondas menores (<strong>subdivisão</strong>). Um <strong>ponto</strong> logo depois da nota aumenta sua duração em metade e cria os saltos típicos de “longa-curta”.
      </p>
      <ul class="k-physics-list">
        <li><strong>Semibreves &amp; mínimas:</strong> sons longos de 4 ou 2 tempos.</li>
        <li><strong>Semínimas:</strong> exatamente em cada pulso (<em>1 – 2 – 3 – 4</em>).</li>
        <li><strong>Colcheias:</strong> duas notas iguais por tempo (<em>1 e – 2 e</em>).</li>
        <li><strong>Tercinas:</strong> três notas iguais encaixadas em um tempo (<em>ter-ci-na – ter-ci-na</em>).</li>
        <li><strong>Semicolcheias:</strong> quatro notas nítidas por tempo (<em>1-e-e-a</em>), o motor dos grooves de funk e dos chimbais de trap.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ Semínimas (1×)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ Colcheias (2×)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ Tercinas (3×)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Semicolcheias (4×)</button>
      </div>
    </article>

    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. A roda do ritmo</span>
        <span class="k-ratio-chip">9 padrões · 1 tempo</span>
      </div>
      <h4>Ouça cada subdivisão sobre o mesmo pulso constante</h4>
      <p>
        No centro está o pulso constante de semínimas. Toque em um padrão externo, e a troca acontece sem emendas no próximo tempo. Ou ligue o <strong>Tour automático</strong>, no sentido horário.
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Groove, backbeat &amp; swing</span>
        <span class="k-ratio-chip">Tempo ou contratempo</span>
      </div>
      <h4>Por que o mesmo 4/4 pode soar tão diferente</h4>
      <p>
        Se um ritmo marcha duro ou faz a cabeça balançar na hora, depende de onde caem os acentos:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Marcha ou backbeat (2 &amp; 4)</h5>
          <p>Acentos nos tempos <strong>1 &amp; 3</strong> soam como marcha de banda. Passe o estalo da caixa para <strong>2 &amp; 4</strong> (o <em>backbeat</em>), e nascem o pop, o rock e o soul modernos!</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ Marcha (1 &amp; 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ Backbeat (2 &amp; 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Síncope &amp; swing / shuffle</h5>
          <p>A <strong>síncope</strong> desloca o acento para partes fracas (o “e”). No <strong>swing</strong>, as colcheias rolam desiguais (cerca de 2:1, com sensação de tercina, em vez do 1:1 reto).</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ Groove sincopado</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ Sensação de swing</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Polirritmia &amp; músicas-âncora</span>
        <span class="k-ratio-chip">3 contra 2</span>
      </div>
      <h4>Dois relógios ao mesmo tempo + músicas famosas para lembrar</h4>
      <p>
        A <strong>polirritmia</strong> sobrepõe duas grades de pulso diferentes ao mesmo tempo. A mais famosa é <strong>3 contra 2</strong>: o bloco de madeira divide o compasso em 3, enquanto o bumbo marca 2 golpes iguais no mesmo espaço. Lembra de Física &amp; som? Essa mesma proporção <code>3:2</code>, em alturas, é uma 5ª justa!
      </p>
      <div class="k-meta-box">
        <strong>Ligue compassos a músicas inesquecíveis:</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>Compasso 4/4:</strong> “We Will Rock You” (Queen) • “Billie Jean” (Michael Jackson)</li>
          <li><strong>Compasso 3/4:</strong> “Piano Man” (Billy Joel) • valsa vienense clássica</li>
          <li><strong>Compasso 6/8:</strong> “Nothing Else Matters” (Metallica) • “We Are the Champions” (Queen)</li>
          <li><strong>Compasso 5/4:</strong> “Take Five” (Dave Brubeck) • “Missão: Impossível”</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ Ouvir a polirritmia “3 contra 2”</button>
      </div>
    </article>
  `;
}
function renderSingAndPlayReferenceHTML_PT() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. Por que a coordenação atrapalha</span>
        <span class="k-ratio-chip">Piloto automático &amp; foco</span>
      </div>
      <h4>Por que cantar e tocar ao mesmo tempo parece tão difícil no começo</h4>
      <p>
        Assim que você toca e canta ao mesmo tempo, dois sistemas bem diferentes dividem o mesmo pulso: as <strong>mãos</strong> (memória motora, formas de acordes, batida) e a <strong>voz</strong> (respiração, altura, letra). A memória de trabalho simplesmente não consegue comandar dois padrões <em>totalmente novos</em> de uma vez.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Ponha pelo menos uma mão no piloto automático</strong> Se a voz e as mãos se atrapalham, o cérebro ainda está dirigindo as duas. A solução: treine o acompanhamento (ou a linha vocal) até ele andar sozinho, como quem sobe uma escada.
        </div>
        <div class="physics-fact-item">
          <strong>Primeiro o ritmo, depois a altura</strong> A maioria dos tropeços é rítmica, e não nota errada! Quando uma sílaba cai entre duas batidas ou teclas, as mãos travam, a não ser que os dois ritmos já estejam bem claros.
        </div>
        <div class="physics-fact-item">
          <strong>Primeiro cante em “lá” ou “du”</strong> Lembrar a letra consome muita atenção. Cantarolar a melodia em uma única sílaba neutra deixa a cabeça livre para a altura certa e o groove.
        </div>
        <div class="physics-fact-item">
          <strong>Um só pulso interno</strong> Deixe o pé ou o metrônomo mandar. A voz não corre atrás da mão, e a mão não espera a voz: <em>as duas</em> seguem o pulso.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Praticar bem em 5 passos</span>
        <span class="k-ratio-chip">Método passo a passo</span>
      </div>
      <h4>A rotina de 5 passos que funciona em qualquer música</h4>
      <p>
        Em vez de recomeçar do compasso 1 e tropeçar toda vez na mesma ponte, divida a coordenação por alguns minutos em cinco passos focados:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. O teste da conversa (automatizar as mãos):</strong> repita só o groove ou o padrão de acordes por 1 a 2 minutos, até conseguir contar em voz alta até 20 ou conversar por cima sem problema. Se as mãos vacilam enquanto você fala, dê ao instrumento mais 5 minutos sozinho.
        </li>
        <li>
          <strong>2. Fale a letra no ritmo:</strong> toque os acordes e <strong>fale a letra rigorosamente no tempo</strong>, em um tom confortável. Sem a melodia, você percebe na hora quais sílabas caem no tempo e quais caem entre as batidas.
        </li>
        <li>
          <strong>3. Marque pontos de encontro:</strong> anote exatamente onde mão e voz se encontram: <em>“O polegar no baixo cai na palavra ‘noite’”</em> ou <em>“‘sol’ cai na batida para cima, bem entre 2 e 3”</em>. O cérebro coordena com facilidade em torno de âncoras concretas!
        </li>
        <li>
          <strong>4. Simplifique os acordes &amp; repita 1–2 compassos:</strong> comece com literalmente <strong>um acorde no tempo 1</strong> e cante livremente por cima. Quando estiver firme, acrescente o tempo 3 e depois volte à batida ou ao dedilhado completo, sempre em trechos curtos de 1 a 2 compassos!
        </li>
        <li>
          <strong>5. Câmera lenta (60%) &amp; “canto fantasma”:</strong> reduza o andamento quase à metade. Em entradas difíceis, primeiro só mexa os lábios ou pense a melodia enquanto toca; depois murmure baixinho; e então cante com voz plena.
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. Exercícios diários de independência</span>
        <span class="k-ratio-chip">Experimente agora</span>
      </div>
      <h4>6 exercícios certeiros de coordenação &amp; independência</h4>
      <p>
        Bastam 5 a 8 minutos com um ou dois destes exercícios antes do repertório para ganhar independência muito mais rápido do que com repetição à força:
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>Exercício 1 – Falar &amp; contar:</strong> toque uma progressão tranquila de quatro acordes (<code>I – V – vi – IV</code>) com batida ou groove de piano constante, enquanto lê um parágrafo em voz alta ou conta de 20 até 1. Regra: o groove não pode balançar nem um milímetro.
        </li>
        <li>
          <strong>Exercício 2 – Âncora no tempo 1:</strong> toque cada acorde uma única vez no tempo 1 (semibreve sustentada) e cante a estrofe inteira enquanto ele soa. Treina o fraseado, o controle da respiração e trocas de acorde suaves, sem pressa.
        </li>
        <li>
          <strong>Exercício 3 – Afinar com o bordão:</strong> sustente uma quinta vazia (<code>C3 + G3</code>) no instrumento e cante melodias ou intervalos por cima. Treina a independência da afinação, sem distrair a mão esquerda.
        </li>
        <li>
          <strong>Exercício 4 – Antecipações &amp; a armadilha do “4 e”:</strong> no pop e no soul, a voz entra muitas vezes meio tempo <em>antes</em> (no <code>4 e</code>), enquanto o violão ou o piano troca o acorde só no tempo 1. Marque semínimas constantes e cante frases que começam bem no “e”.
        </li>
        <li>
          <strong>Exercício 5 – Baixo em movimento, voz parada:</strong> toque uma linha de baixo simples (por exemplo, <code>Dó – Fá – Sol – Dó</code>) enquanto a voz sustenta uma única nota (<code>Sol</code>, que sobre Fá vira por um momento a 9ª). Ou inverta: segure um acorde e cante escalas para cima e para baixo.
        </li>
        <li>
          <strong>Exercício 6 – O teste de 20 segundos no celular:</strong> grave um trecho curto e ouça logo em seguida. De fora, você percebe na hora tempos perdidos ou pressa que não notou ao tocar.
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Exercício 1: Groove para falar por cima</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ Exercício 3: Bordão + melodia</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ Exercício 4: Pulso e antecipação</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ Exercício 5: Baixo em movimento, nota sustentada</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Dicas por instrumento &amp; armadilhas comuns</span>
        <span class="k-ratio-chip">Violão, piano &amp; voz</span>
      </div>
      <h4>Conselhos que poupam semanas de frustração</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Violão: mantenha o pêndulo em movimento</strong> O antebraço que bate as cordas é um pêndulo de metrônomo que nunca para (<em>baixo – cima – baixo – cima</em>). Mesmo nas pausas ou em entradas sincopadas da voz, não pare o braço: só passe no ar, sem tocar as cordas.
        </div>
        <div class="physics-fact-item">
          <strong>Piano: um ritmo de cada vez</strong> Comece só com <em>fundamentais da mão esquerda no tempo 1 + canto</em>. Depois acrescente tríades calmas na mão direita, no 1 e no 3. Acompanhamento em colcheias ou contracantos entram só no final.
        </div>
        <div class="physics-fact-item">
          <strong>Transponha para uma região confortável</strong> Forçar notas agudas desconfortáveis destrói na hora a coordenação das mãos. Não hesite em usar um <strong>capotraste</strong> ou transpor ±2 semitons, para a voz soar sem esforço.
        </div>
        <div class="physics-fact-item">
          <strong>Planeje a respiração como se fosse nota</strong> Muitos tropeços acontecem entre duas frases, e não no meio do compasso! Reserve de propósito um tempo de semínima para respirar antes do refrão, enquanto o instrumento segue firme por baixo.
        </div>
      </div>
      <p class="k-tip"><strong>Dica extra do Lauscher:</strong> nos exercícios <strong>Solfejo</strong> e <strong>Melodias</strong>, tente cantar a nota em voz alta <em>antes</em> de tocar na tecla. Assim ouvido, voz e mãos viram um único reflexo.</p>
    </article>
  `;
}
function renderVocalsReferenceHTML_PT() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">A voz humana</span>
        <span class="k-ratio-chip">O primeiro instrumento</span>
      </div>
      <h4>Como a voz humana produz som</h4>
      <p>A voz reúne três sistemas mecânicos e acústicos em um só instrumento vivo. Ao contrário do violão ou da flauta, o seu “corpo” muda de forma em milissegundos e molda ao mesmo tempo altura, volume, harmônicos, vogais e consoantes.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. A fonte de energia (respiração &amp; apoio)</strong> Na inspiração, o <em>diafragma</em> desce e abre espaço para os pulmões. No canto, os músculos do abdômen e entre as costelas regulam uma <em>pressão de ar</em> constante abaixo das pregas vocais (“apoio”), em vez de apertar a garganta.
        </div>
        <div class="physics-fact-item">
          <strong>2. O vibrador (laringe &amp; pregas vocais)</strong> Na laringe há duas <em>pregas vocais</em> elásticas. O ar que passa as aproxima suavemente e as abre em pulsos (100 a 1.000 vezes por segundo, com ajuda do <em>efeito Bernoulli</em>), e surge um zumbido cru, rico em harmônicos.
        </div>
        <div class="physics-fact-item">
          <strong>3. O ressonador (trato vocal &amp; formantes)</strong> A garganta, a boca e a cavidade nasal filtram esse zumbido. A posição da língua, da mandíbula, dos lábios e do palato mole desloca picos de ressonância chamados <em>formantes</em> e transforma um “U” quente em um “I” brilhante.
        </div>
        <div class="physics-fact-item">
          <strong>4. O formante do cantor (~3.000 Hz)</strong> Ao alargar a parte baixa da faringe, vozes líricas treinadas concentram energia em torno de 2,8–3,2 kHz, bem onde o espectro da orquestra enfraquece. Assim, uma única voz de ópera, sem microfone, atravessa com clareza 80 instrumentos!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Ouvir um acorde de coro em vogal</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Registros &amp; técnicas</span>
        <span class="k-ratio-chip">Cores da voz</span>
      </div>
      <h4>Registros vocais &amp; técnicas de canto</h4>
      <p>A voz muda por completo conforme os músculos da laringe que trabalham e conforme vibra a massa inteira das pregas vocais ou só a borda fina:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Voz de peito (registro modal, M1)</strong> A massa inteira das pregas vocais vibra. O som é quente, firme e rico em harmônicos: é o registro natural da fala e a base de força do grave e do médio.
        </div>
        <div class="physics-fact-item">
          <strong>Voz de cabeça &amp; falsete (M2)</strong> As pregas vocais se alongam e afinam, e vibram sobretudo as bordas delicadas. O som é mais leve e flutuante, como uma flauta (voz de cabeça lírica e ligada, ou <em>falsete</em>, mais soproso).
        </div>
        <div class="physics-fact-item">
          <strong>Voz mista (mix / voix mixte)</strong> Faz a ponte sobre a <em>passagem</em> (a quebra de registro). O trabalho equilibrado dos músculos mantém o timbre ligado do grave ao agudo, sem salto repentino.
        </div>
        <div class="physics-fact-item">
          <strong>Belting (pop, teatro musical, gospel)</strong> Leva para o agudo o som cheio da voz de peito, com apoio forte e vogais claras: presença ousada e direta, em geral até cerca de D5–F5 (mulheres) ou A4–C5 (homens).
        </div>
        <div class="physics-fact-item">
          <strong>Vibrato</strong> Uma oscilação natural e relaxada da altura e da intensidade, em torno de 5–7 Hz. Aquece notas longas e ajuda a voz solista a se destacar no conjunto.
        </div>
        <div class="physics-fact-item">
          <strong>Scat &amp; canto harmônico</strong> No jazz, o <em>scat</em> imita solos de sopro com sílabas rítmicas (“shoo-be-doo”). No <em>canto harmônico (difônico)</em>, a língua amplifica com precisão um harmônico sobre um bordão, até soarem duas notas ao mesmo tempo!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Escrita coral (SATB)</span>
        <span class="k-ratio-chip">Vozes &amp; extensões</span>
      </div>
      <h4>Dentro do coro: naipes SATB &amp; extensões vocais</h4>
      <p>Coros mistos do mundo inteiro seguem a formação <strong>SATB</strong>, com o nome dos quatro naipes de cima para baixo. No Brasil, também se escreve SCTB. Grandes coros sinfônicos costumam dividir cada naipe em primeiros (mais agudos) e segundos (mais graves), o que dá oito vozes: <em>SSAATTBB</em>.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Soprano (S) • extensão típica C4–C6</strong> A voz mais aguda, de mulheres ou crianças. Em geral leva a melodia, as notas de cima e o brilho cristalino dos acordes.
        </div>
        <div class="physics-fact-item">
          <strong>Contralto (A) • extensão típica F3–E5</strong> A voz feminina grave (ou a de um contratenor). Dá calor ao interior do acorde (3ªs, 7ªs, retardos ricos), bem perto da melodia.
        </div>
        <div class="physics-fact-item">
          <strong>Tenor (T) • extensão típica C3–A4</strong> A voz masculina aguda (muitas vezes escrita em clave de sol, soando uma oitava abaixo!). Liga as metades de cima e de baixo com contracantos líricos ou agudos brilhantes.
        </div>
        <div class="physics-fact-item">
          <strong>Baixo (B) • extensão típica E2–E4</strong> O naipe masculino mais grave e a âncora acústica do coro. Muitas vezes canta a fundamental do acorde. Quando os baixos afinam bem, o resto do acorde se encaixa.
        </div>
        <div class="physics-fact-item">
          <strong>Mezzosoprano, barítono &amp; contratenor</strong> Três vozes intermediárias importantes: <em>mezzo</em> (A3–A5, ponte rica entre soprano e contralto), <em>barítono</em> (G2–G4, a voz masculina mais comum) e <em>contratenor</em> (homem na região do contralto, com falsete ou voz de cabeça bem trabalhados).
        </div>
        <div class="physics-fact-item">
          <strong>Outras formações</strong> <em>Coros femininos ou infantis (SSAA)</em> e <em>coros masculinos (TTBB / barbershop)</em> cantam em harmonias fechadas e cheias de brilho. Grupos modernos <em>a cappella</em> somam percussão vocal (beatbox) no lugar da bateria.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Extensão do soprano</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Extensão do contralto</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Extensão do tenor</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Fundação do baixo</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Afinação &amp; escuta</span>
        <span class="k-ratio-chip">Afinação pura</span>
      </div>
      <h4>Por que um coro a cappella pode soar mais puro que um piano</h4>
      <p>O piano é afinado no <strong>temperamento igual de 12 notas</strong>: suas terças maiores ficam cerca de 14 cents altas (quase um sétimo de semitom), para que as doze tonalidades funcionem. Quem canta não está preso a trastes ou martelos fixos.</p>
      <p>Sem acompanhamento, bons coros se ajustam por instinto às <strong>proporções da afinação pura</strong> (oitava 2:1, quinta 3:2, terça maior 5:4). Assim que a terça maior se encaixa sem batimentos, os harmônicos em comum se reforçam, e o acorde inteiro de repente soa mais cheio e brilhante (o “ring” do barbershop).</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ Montar voz por voz (baixo → soprano)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Acorde completo de coro SATB</button>
        <button class="btn-tool" data-open-warmup="true">▶ Abrir o aquecimento vocal de 5 minutos</button>
      </div>
    </article>
  `;
}
const INTERVAL_ENCYCLOPEDIA_PT = [{"key":"P1","symbol":"P1","name":"Uníssono justo","semitones":0,"ratio":"1 : 1","ratioExplain":"1 : 1 significa que as duas notas vibram exatamente na mesma velocidade. Enquanto a nota 1 completa um ciclo, a nota 2 também completa um. Elas têm a mesma altura.","category":"pure","mood":"Fusão total, repouso, identidade","physics":"As duas notas têm exatamente a mesma frequência (por exemplo, 261,6 Hz e 261,6 Hz). As ondas se sobrepõem em alinhamento completo.","songsAsc":"“Samba de uma nota só” (Tom Jobim, melodia da estrofe em uma única nota), começo de “Thank You for the Music” (ABBA, duas primeiras sílabas)","songsDesc":"Qualquer nota repetida em ganchos rítmicos (por exemplo, a introdução de “Poker Face”, de Lady Gaga)"},{"key":"m2","symbol":"m2","name":"2ª menor","semitones":1,"ratio":"16 : 15","ratioExplain":"16 : 15 significa que a nota de cima vibra só um pouquinho mais rápido que a de baixo. Os picos só coincidem a cada 16 ciclos (ou 15 da nota grave), e nesse meio-tempo surge um batimento forte.","category":"tension","mood":"Tensa, espreitando, misteriosa, urgente (sensível!)","physics":"As ondas levam 16 ciclos para se reencontrar. Como as duas notas ficam muito próximas na membrana basilar do ouvido interno, a aspereza é bem audível.","songsAsc":"Tema de “Tubarão” (tum-dum…), “A Pantera Cor-de-Rosa” (passo cromático inicial), “Für Elise” (motivo Mi–Ré♯–Mi)","songsDesc":"“Für Elise” (Beethoven, duas primeiras notas Mi → Ré♯), “Joy to the World” (primeiro passo para baixo)"},{"key":"M2","symbol":"M2","name":"2ª maior","semitones":2,"ratio":"9 : 8","ratioExplain":"9 : 8 significa que 8 vibrações da nota grave coincidem com 9 da nota aguda. Perto o bastante para parecerem ligadas e abertas o bastante para soar como um passo melódico claro.","category":"major","mood":"Passo natural, narrativa, aberta, começo de melodia","physics":"A proporção 9:8 surge ao empilhar duas quintas puras e descer uma oitava. Soa como um passo suave para longe de casa.","songsAsc":"“Parabéns pra você” (da 2ª para a 3ª nota: “Pa-ra-béns”), “Noite feliz”, “Frère Jacques” (duas primeiras notas Dó → Ré)","songsDesc":"“Yesterday” (The Beatles, “Yes-ter-day”), “Atirei o pau no gato” (“A-ti-rei”)"},{"key":"m3","symbol":"m3","name":"Terça menor","semitones":3,"ratio":"6 : 5","ratioExplain":"6 : 5 significa que, enquanto a nota grave vibra 5 vezes, a aguda vibra 6. Uma proporção compacta e estável, que soa quente, macia e muito expressiva.","category":"minor","mood":"Pensativa, quente, melancólica, terrena e íntima","physics":"Com 6:5, a proporção ainda é bem suave (consonante), mas fica abaixo da 3ª maior. É o coração emocional de todo acorde menor.","songsAsc":"“Seven Nation Army” (The White Stripes, primeiro salto do riff), “Greensleeves”, “Smoke on the Water” (primeiro passo)","songsDesc":"“Hey Jude” (The Beatles, “Hey Jude”), “Garota de Ipanema” (“O-lha”), o canto do cuco"},{"key":"M3","symbol":"M3","name":"Terça maior","semitones":4,"ratio":"5 : 4","ratioExplain":"5 : 4 significa que 5 ciclos da nota de cima cabem direitinho em 4 ciclos da nota de baixo. Como 5 e 4 são números inteiros pequenos, as duas se fundem em um som maior claro e radiante.","category":"major","mood":"Clara, amigável, quente, confiante (o coração de toda tríade maior)","physics":"A proporção 5:4 aparece bem no começo da série harmônica (5º parcial) de toda nota cantada ou tocada em uma corda.","songsAsc":"“When the Saints Go Marching In”, “Morning Has Broken” (Cat Stevens), “Kumbaya”","songsDesc":"“Summertime” (Gershwin), “Swing Low, Sweet Chariot”, começo da 5ª Sinfonia de Beethoven"},{"key":"P4","symbol":"P4","name":"4ª justa","semitones":5,"ratio":"4 : 3","ratioExplain":"4 : 3 significa que, enquanto a nota grave vibra 3 vezes, a aguda vibra 4. A cada 3º pico da onda grave, as duas voltam a coincidir!","category":"pure","mood":"Chamado, solene, como fanfarra, bem aberta","physics":"Como inversão da 5ª justa dentro da oitava, a 4ª tem a proporção limpa de 4:3. Sozinha, soa firme como rocha; acima de um baixo, muitas vezes quer descer um grau até a 3ª.","songsAsc":"“Hino Nacional Brasileiro” (“Ou-vi-ram”), “Marcha nupcial” (Wagner), “Harry Potter” (Tema de Edwiges, primeiro salto), “Amazing Grace”","songsDesc":"“Eine kleine Nachtmusik” (Mozart, primeiro intervalo), “Adeste fideles” (“Ó, vinde, fiéis”)"},{"key":"TT","symbol":"TT","name":"Trítono (4ª aum. / 5ª dim.)","semitones":6,"ratio":"aprox. 45 : 32","ratioExplain":"45 : 32 significa que as duas ondas têm dificuldade para se encontrar: só voltam a coincidir depois de 32 e 45 ciclos. O ouvido percebe essa contracorrente constante como tensão que estala!","category":"tension","mood":"Flutuante, misterioso, eletrizante, sem resolução","physics":"No piano, divide a oitava exatamente ao meio (6 semitons). Como as ondas não têm um múltiplo comum simples, surge um atrito harmônico inconfundível: o motor dentro dos acordes de sétima da dominante (V7).","songsAsc":"Tema de “Os Simpsons” (“The Simp-sons”), “Maria” (West Side Story)","songsDesc":"“Black Sabbath” (riff inicial), “YYZ” (Rush)"},{"key":"P5","symbol":"P5","name":"Quinta justa","semitones":7,"ratio":"3 : 2","ratioExplain":"3 : 2 significa que a nota de cima vibra exatamente uma vez e meia (1,5×) mais rápido que a de baixo. Duas ondas longas abrigam três curtas sem nenhuma oscilação: pura estabilidade!","category":"pure","mood":"Heroica, poderosa, firme, cristalina (a espinha dorsal dos power chords)","physics":"Depois da oitava, 3:2 é a proporção de frequência mais simples da música. Essa clareza extrema explica por que até guitarras muito distorcidas tocando quintas (power chords) continuam soando firmes.","songsAsc":"“Star Wars” (tema principal), “Brilha, brilha, estrelinha” (“Twinkle, Twinkle”), “Also sprach Zarathustra” (2001)","songsDesc":"Tema de “Os Flintstones”, “Game of Thrones” (tema principal, primeiro salto para baixo)"},{"key":"m6","symbol":"m6","name":"6ª menor","semitones":8,"ratio":"8 : 5","ratioExplain":"8 : 5 significa que 5 ciclos da nota de baixo correspondem a 8 da nota de cima. A forma soa ampla, envolvente e tingida de uma saudade suave.","category":"minor","mood":"Saudosa, dramática, agridoce, romântica como no cinema","physics":"A inversão da 3ª maior (8:5). Une amplitude melódica a uma cor menor suave.","songsAsc":"“Manhã de Carnaval” (Luiz Bonfá, “Ma-nhã”), “The Entertainer” (Scott Joplin, depois da anacruse), “In My Life” (The Beatles, introdução de guitarra)","songsDesc":"Tema de “Love Story” (Where Do I Begin)"},{"key":"M6","symbol":"M6","name":"6ª maior","semitones":9,"ratio":"5 : 3","ratioExplain":"5 : 3 significa que, enquanto a nota de baixo vibra 3 vezes, a de cima vibra 5. Os números inteiros pequenos dão a esse salto amplo um brilho especialmente quente e vocal.","category":"major","mood":"Animada, calorosa, pastoral, convidativa","physics":"Parente próxima da 3ª menor (sua inversão), a proporção 5:3 soa suave, lírica e natural de cantar.","songsAsc":"“My Bonnie Lies Over the Ocean”, “Dashing Through the Snow” (estrofe de Jingle Bells), vinheta da NBC","songsDesc":"“The Music of the Night” (O Fantasma da Ópera), “Man in the Mirror” (Michael Jackson, “I’m gonna make a change”)"},{"key":"m7","symbol":"m7","name":"7ª menor","semitones":10,"ratio":"16 : 9","ratioExplain":"16 : 9 (ou 7 : 4 na série harmônica natural) para pouco antes da velocidade 2:1 da oitava. Essa pequena falta dá ao blues, ao soul e ao funk sua atração descontraída.","category":"tension","mood":"Blueseira, relaxada, cheia de soul, com uma leve atração para baixo","physics":"Aparece na natureza como o 7º harmônico (7:4). Em vez de soar dura, suaviza a rigidez harmônica e alimenta os grooves com sétima da dominante.","songsAsc":"“The Winner Takes It All” (ABBA), “Somewhere” (West Side Story, “There’s a place for us”), tema original de “Star Trek”","songsDesc":"“Watermelon Man” (Herbie Hancock)"},{"key":"M7","symbol":"M7","name":"7ª maior","semitones":11,"ratio":"15 : 8","ratioExplain":"15 : 8 fica só um pequeno semitom antes de 16 : 8 (a oitava 2:1!). Como as notas quase se encaixam em oitava, mas não chegam lá, cintilam com uma tensão nítida.","category":"tension","mood":"Sonhadora e farta (dentro de um acorde maj7) ou cortante e tensa (isolada)","physics":"Só um semitom abaixo da oitava (15:8). Sozinha, fricciona com força contra a nota de baixo; envolvida por uma tríade maior (Cmaj7), vira calor de jazz sem esforço.","songsAsc":"“Take On Me” (a-ha, começo do refrão), “Don’t Know Why” (Norah Jones), “Superman” (ponte)","songsDesc":"“I Love You” (Cole Porter)"},{"key":"P8","symbol":"P8","name":"8ª justa","semitones":12,"ratio":"2 : 1","ratioExplain":"2 : 1 significa que a nota de cima vibra exatamente duas vezes mais rápido que a de baixo (metade do comprimento de onda). Cada onda longa abriga duas curtas com perfeição. As duas quase se fundem em uma só nota!","category":"pure","mood":"Amplitude, clareza, completude: a mesma nota em outro andar","physics":"Duplicação exata da frequência (2:1). Quando homens cantam “a mesma” melodia com mulheres ou crianças, cantam naturalmente a uma oitava de distância.","songsAsc":"“Over the Rainbow” (O Mágico de Oz), “Singin’ in the Rain”","songsDesc":"“Willow Weep for Me”"},{"key":"m9","symbol":"m9","name":"9ª menor","semitones":13,"ratio":"32 : 15","ratioExplain":"32 : 15 significa que a nota de cima vibra um pouco mais que o dobro da de baixo (oitava + 2ª menor). A proporção incômoda gera uma mordida harmônica intensa e ardente.","category":"tension","mood":"Exótica, dramática, muito tensa (flamenco e voicings alterados do jazz)","physics":"Uma oitava mais um semitom. A distância maior suaviza um pouco o atrito em relação à 2ª menor, mas conserva o lado sombrio.","songsAsc":"Voicings alterados de dominante no jazz (V7♭9) e escalas de violão flamenco","songsDesc":"Acentos dramáticos de trilha de cinema"},{"key":"M9","symbol":"M9","name":"9ª maior","semitones":14,"ratio":"9 : 4","ratioExplain":"9 : 4 significa que, enquanto a nota grave vibra 4 vezes, a de cima completa 9 ciclos (mais que o dobro da velocidade). A distância ampla cria uma cor arejada, luminosa e moderna.","category":"major","mood":"Arejada, moderna, flutuante e farta (cor de pop e neo soul)","physics":"Uma oitava mais uma 2ª maior (ou duas quintas empilhadas: Dó → Sol → Ré). Dá amplitude cintilante aos acordes add9 e maj9.","songsAsc":"“Every Breath You Take” (The Police: o famoso arpejo de guitarra se estica até a 9ª!)","songsDesc":"Voicings de piano do pop e do R&B modernos"}];
const CADENCE_ENCYCLOPEDIA_PT = [{"id":"authentic","category":"classic","name":"A cadência completa clássica","formula":"I – IV – V – I","tag":"Base e âncora","tagClass":"tag-sage","bars":["I","IV","V","I"],"whyItWorks":"Conta uma história completa em quatro compassos: **I (tônica)** apresenta a casa. **IV (subdominante)** abre a porta e sai. **V (dominante)**, com a sensível, cria a maior tensão, e **I** leva tudo de volta ao repouso.","songs":["“Twist and Shout”, The Beatles (I – IV – V)","“La Bamba”, Ritchie Valens","“Three Little Birds”, Bob Marley","Inúmeras canções populares e clássicos de todos os tempos"]},{"id":"plagal-amen","category":"classic","name":"A cadência plagal (final de “amém”)","formula":"I – IV – I","tag":"Quente e solene","tagClass":"tag-sage","bars":["I","IV","I"],"whyItWorks":"Diferente da dominante (**V**), cheia de tensão, o acorde de **IV** não tem a sensível que puxa para a tônica. Por isso, o passo **IV → I** não volta para casa com drama, mas de forma quente e suave. É conhecido como o “amém” no fim de hinos.","songs":["“Hey Jude”, The Beatles (o longo “Na-na-na” final com ♭VII–IV–I)","“Let It Be”, The Beatles (interlúdio F–C)","Finais tradicionais de gospel e de hinos (“amém”)"]},{"id":"half-cadence","category":"classic","name":"A semicadência (pergunta em aberto)","formula":"I – IV – ii – V","tag":"Tensão suspensa","tagClass":"tag-peach","bars":["I","IV","ii","V"],"whyItWorks":"Parar no meio da frase, bem na **dominante (V)**, funciona como dois-pontos musicais: “…⁠atenção, já vem!” Na estrofe ou no pré-refrão, a semicadência faz a entrada do refrão no **I** soar eletrizante.","songs":["Temas de sonatas clássicas (Mozart, Haydn)","Quase todo pré-refrão do pop, logo antes do refrão","“Ode à Alegria”, Ludwig van Beethoven (fim da primeira frase)"]},{"id":"pachelbel","category":"classic","name":"A sequência de Pachelbel","formula":"I – V – vi – iii – IV – I – IV – V","tag":"Do barroco ao pop","tagClass":"tag-lilac","bars":["I","V","vi","iii","IV","I","IV","V"],"stepMs":1500,"chordDur":1.38,"whyItWorks":"Um golpe de gênio da linha do baixo, de cerca de 1700: o baixo caminha e salta com clareza (**Dó → Sol → Lá → Mi → Fá → Dó → Fá → Sol**). Cada elo se encaixa no outro e forma um ciclo de oito acordes que soa sereno e, ao mesmo tempo, sempre em movimento.","songs":["“Cânone em Ré”, Johann Pachelbel","“Basket Case”, Green Day","“Memories”, Maroon 5","“Go West”, Village People / Pet Shop Boys"]},{"id":"pop4","category":"pop","name":"O hino pop dos “4 acordes”","formula":"I – V – vi – IV","tag":"Clássico do pop","tagClass":"tag-peach","bars":["I","V","vi","IV"],"whyItWorks":"Talvez a progressão de maior sucesso dos últimos 50 anos! O segredo: bem no meio há uma **cadência de engano (V → vi)** que emociona na hora. E o final aberto no **IV** pede sempre uma nova volta, até o infinito.","songs":["“Let It Be”, The Beatles (estrofe)","“Someone Like You”, Adele (refrão)","“With or Without You”, U2","“No Woman, No Cry”, Bob Marley","“Don’t Stop Believin’”, Journey"]},{"id":"doowop","category":"pop","name":"A progressão dos anos 50 / doo-wop","formula":"I – vi – IV – V","tag":"Soul e retrô","tagClass":"tag-lilac","bars":["I","vi","IV","V"],"whyItWorks":"Da tônica clara (**I**), a harmonia desliza com delicadeza para a **relativa menor (vi)**. As duas têm duas notas em comum! Depois, **IV** e **V** criam uma atração irresistível e nostálgica de volta ao começo.","songs":["“Stand By Me”, Ben E. King","“Every Breath You Take”, The Police","“Unchained Melody”, The Righteous Brothers","“Happiness Is a Warm Gun”, The Beatles (final)"]},{"id":"sad-pop","category":"pop","name":"A sequência emotiva que começa em menor","formula":"vi – IV – I – V","tag":"Melancolia e força","tagClass":"tag-lilac","bars":["vi","IV","I","V"],"whyItWorks":"O segredo: são exatamente os mesmos quatro acordes de “I – V – vi – IV”, só que começando na **relativa menor (vi)**! O começo em menor muda todo o clima, do otimismo ensolarado para uma intensidade pensativa, e mesmo assim a sequência avança com força por **I** e **V**.","songs":["“Zombie”, The Cranberries (Em – C – G – D)","“Save Tonight”, Eagle-Eye Cherry","“Numb”, Linkin Park","“Despacito”, Luis Fonsi"]},{"id":"minor-plagal","category":"pop","name":"A subdominante menor agridoce","formula":"I – IV – iv – I","tag":"Cinema e nostalgia","tagClass":"tag-peach","bars":["I","IV","iv","I"],"whyItWorks":"Um dos movimentos mais comoventes da harmonia: primeiro vamos, otimistas, para o **IV (Fá maior)**, e então esse mesmo acorde se transforma em **iv (Fá menor)**. É um *empréstimo modal* (de Dó menor). Dentro do acorde, o **Lá** desce um semitom para o **Lá♭** e se resolve no **Sol** da tônica.","songs":["“In My Life”, The Beatles","“Don’t Look Back in Anger”, Oasis (pré-refrão F → Fm → C)","“Wake Me Up When September Ends”, Green Day","Baladas clássicas da Disney e finais de filmes da era de ouro"]},{"id":"creep-chromatic","category":"pop","name":"A subida cromática (“Creep”)","formula":"I – III7 – IV – iv","tag":"Clássico da dor de amor","tagClass":"tag-lilac","bars":["I","III7","IV","iv"],"whyItWorks":"Ouça a voz interna escondida: **C (I)** mantém o **Sol**; o inesperado **E7 (III7)** maior o eleva a **Sol♯**; **F (IV)** sobe para o **Lá**; e **Fm (iv)** cai com emoção para o **Lá♭**. Esse fio cromático sutil (**Sol → Sol♯ → Lá → Lá♭**) une a progressão inteira.","songs":["“Creep”, Radiohead","“The Air That I Breathe”, The Hollies","“Get Free”, Lana Del Rey"]},{"id":"royal-road","category":"pop","name":"A “estrada real” (Ōdō Shinkō)","formula":"IV – V – iii – vi","tag":"Hino do J-pop e dos animes","tagClass":"tag-sage","bars":["IV","V","iii","vi"],"whyItWorks":"No pop japonês, ela é considerada a estrada real das progressões: já começa em movimento no **IV**, passa pelo **V** e desvia por completo do **I**, deslizando por **iii** e **vi**. Como a resolução nunca chega de vez, surge aquele impulso de trilha sonora que tira o fôlego.","songs":["“Kimi wa Rock o Kikanai”, Aimyon (J-pop, refrão)","“Never Gonna Give You Up”, Rick Astley (refrão)","Inúmeras aberturas de anime e temas da Nintendo (por exemplo, Mario Kart / Zelda)"]},{"id":"sus4-resolve","category":"pop","name":"A resolução da dominante suspensa (sus4)","formula":"I – IV – Vsus4 – V – I","tag":"Suspensão elegante","tagClass":"tag-sage","bars":["I","IV","Vsus4","V","I"],"whyItWorks":"No **Vsus4**, a terça maior da dominante (**Si** no acorde de G) fica retida e dá lugar à quarta (**Dó**). Essa tensão cintilante desce um semitom (**Dó → Si**) até o **V** puro, que então resolve no **I**.","songs":["“Crazy Little Thing Called Love”, Queen","“Pinball Wizard”, The Who"]},{"id":"deceptive","category":"epic","name":"A cadência de engano","formula":"I – IV – V – vi","tag":"Virada emocional","tagClass":"tag-lilac","bars":["I","IV","V","vi"],"whyItWorks":"Depois de **I – IV – V**, seu cérebro espera com toda a certeza a chegada triunfal do **I** maior. A sensível até resolve no Dó, mas o baixo toca um **Lá** em vez de Dó (o acorde é **Lá menor**). Uma surpresa que arrepia na hora!","songs":["“Hallelujah”, Leonard Cohen (bem em “the minor fall, the major lift…”)","“Livin’ on a Prayer”, Bon Jovi","Grandes clímax de trilhas de filmes (Hans Zimmer, John Williams)"]},{"id":"mario-cadence","category":"epic","name":"A “cadência do Mario” (fanfarra da vitória)","formula":"I – ♭VI – ♭VII – I","tag":"Fanfarra de videogame","tagClass":"tag-peach","bars":["I","bVI","bVII","I"],"whyItWorks":"Dois acordes maiores ousados, emprestados da tonalidade homônima menor, **♭VI (Lá♭ maior)** e **♭VII (Si♭ maior)**, sobem por tons inteiros (**A♭ → B♭ → C**) e trazem na hora uma sensação de vitória, aventura e fase concluída!","songs":["“Super Mario Bros.”, fanfarra de fase concluída (Nintendo)","“With a Little Help from My Friends”, The Beatles / Joe Cocker (final)","“P.S. I Love You”, The Beatles, e finais clássicos de rock de arena"]},{"id":"mixolydian-rock","category":"epic","name":"A cadência do rock de estádio (mixolídia)","formula":"I – ♭VII – IV – I","tag":"Rock e atitude","tagClass":"tag-sage","bars":["I","bVII","IV","I"],"whyItWorks":"Sem sensível clássica e sem rigidez de manual: trocar o V por **♭VII (Si♭ maior em Dó)** dá à tônica um andar mixolídio, terroso e rebelde. Você desce um tom de **I** para **♭VII** e volta para casa com força pelo **IV**.","songs":["“Sweet Child o’ Mine”, Guns N’ Roses","“Sympathy for the Devil”, The Rolling Stones","“Hey Jude”, The Beatles (coro final)","“Royals”, Lorde"]},{"id":"andalusian","category":"epic","name":"A cadência andaluza","formula":"vi – V – IV – III7","tag":"Flamenco e drama","tagClass":"tag-peach","bars":["vi","V","IV","III7"],"whyItWorks":"Séculos de paixão em quatro acordes: o baixo desce sem parar, grau por grau (**Lá → Sol → Fá → Mi**), até acender a ardente dominante maior **E7 (III7)**, que chama de volta para mais uma volta do ciclo.","songs":["“Hit the Road Jack”, Ray Charles","“Smooth Criminal”, Michael Jackson","“Sultans of Swing”, Dire Straits (estrofe)"]},{"id":"jazz251","category":"jazz","name":"O ii–V–I do jazz","formula":"ii – V7 – I – I","tag":"Jazz e soul","tagClass":"tag-sage","bars":["ii","V7","I","I"],"whyItWorks":"No jazz e no soul, o caloroso acorde menor do segundo grau (**ii**, Dm em Dó) entra no lugar do IV. Em **ii → V7 → I**, o baixo desce uma quinta justa a cada troca de acorde (Ré → Sol → Dó): o movimento de fundamentais mais forte da harmonia ocidental.","songs":["“Sunday Morning”, Maroon 5 (quase a música inteira é ii – V7 – I!)","“Autumn Leaves”, standard de jazz","“Fly Me to the Moon”, Frank Sinatra"]},{"id":"jazz1625","category":"jazz","name":"O standard de swing (I–vi–ii–V)","formula":"Imaj7 – vi – ii – V7 – Imaj7","tag":"Swing e standards","tagClass":"tag-lilac","bars":["Imaj7","vi","ii","V7","Imaj7"],"whyItWorks":"O primo jazzístico e elegante do doo-wop dos anos 50: com a sétima maior, o **Imaj7 (Cmaj7)** dá à casa um brilho aveludado, e **vi → ii → V7** desliza com suavidade pelo círculo das quintas.","songs":["“I Got Rhythm”, George Gershwin (Rhythm Changes)","“Blue Moon”, Richard Rodgers","“Heart and Soul”, Hoagy Carmichael"]},{"id":"tritonesub","category":"jazz","name":"A substituição tritonal","formula":"ii – ♭II7 – I – I","tag":"Arma secreta do jazz","tagClass":"tag-peach","bars":["ii","bII7","I","I"],"whyItWorks":"Como o **D♭7 (♭II7)** pode substituir o **G7 (V7)** em Dó maior? Porque os dois acordes têm o mesmo **trítono** nas notas-guia (**Fá e Si/Dó♭**)! Enquanto isso, o baixo desliza cromaticamente direto para casa: **Ré → Ré♭ → Dó**.","songs":["“Garota de Ipanema”, Antônio Carlos Jobim","Finais típicos de lo-fi hip-hop, neo soul e gospel"]},{"id":"blues12","category":"jazz","name":"A cadência do blues (acordes de dominante)","formula":"I7 – IV7 – I7 – V7 – IV7 – I7","tag":"Blues e rock’n’roll","tagClass":"tag-peach","bars":["I7","IV7","I7","V7","IV7","I7"],"whyItWorks":"A harmonia clássica reserva a sétima da dominante para o V. O blues joga essa regra pela janela e tempera todos os acordes principais (**I7, IV7, V7**) com o atrito entre a terça maior e a sétima menor. Pura atitude de blues.","songs":["“Johnny B. Goode”, Chuck Berry","“Hound Dog”, Elvis Presley","“Sweet Home Chicago”, Robert Johnson / The Blues Brothers"]}];
const CADENCES_REFERENCE_COPY_PT = {"sec1Tag":"1. Repouso e tensão","sec1Chip":"Quatro finais","sec1Title":"Por que os acordes têm um destino","sec1Lead":"Em uma tonalidade, os acordes têm três papéis: a <strong>tônica</strong> (I) repousa, a <strong>subdominante</strong> (IV) se afasta e a <strong>dominante</strong> (V) puxa de volta. O efeito de uma frase depende sobretudo do último passo.","sec1Aria":"Final","sec1Captions":{"authentic":"<strong>V → I: chegada.</strong> A sensível da dominante sobe para a fundamental e a tensão se resolve por completo.","half":"<strong>… → V: aberto.</strong> A frase para na tensão, como um texto nos dois-pontos. A resolução (tracejada) só vem depois.","deceptive":"<strong>V → vi: desvio.</strong> O ouvido espera I (tracejado). A sensível resolve, mas o baixo vai para a fundamental da relativa menor.","plagal":"<strong>IV → I: volta suave.</strong> IV não tem sensível. Por isso este final soa calmo e solene, conhecido como “Amém”."},"sec2Tag":"2. Léxico de cadências","sec2Chip":"{n} progressões para ouvir","sec2Title":"Progressões conhecidas e o que há nelas","sec2Lead":"Toque em uma progressão: você a ouve em Dó maior e vê para onde vai cada voz. As faixas largas são notas que ficam paradas.","sec2GroupAria":"Estilo","sec2Aria":"Progressão de acordes","sec2Line":"Linha grossa:","sec2Bass":"baixo","sec2Inner":"voz interna","sec2Top":"voz superior","sec3Tag":"3. Loops","sec3Chip":"Mesmos acordes, outro começo","sec3Title":"O primeiro acorde define o clima","sec3Lead":"Muitas músicas pop giram em torno dos mesmos quatro acordes. Mude o começo do loop e compare.","sec3Aria":"Começo do loop","sec3Major":"Começo em maior","sec3Minor":"Começo em menor","sec3MajorCaption":"<strong>Claro e aberto</strong>, como em “Let It Be” ou “With or Without You”. O loop termina em IV em vez de I, nunca descansa de todo e quer recomeçar.","sec3MinorCaption":"<strong>Pensativo e saudoso</strong>, como em “Zombie” ou “Numb”. Os acordes são os mesmos, mas a relativa menor vi define o clima. Com I e V a energia cresce de novo."};
const CHORDS_ENCYCLOPEDIA_PT = [{"id":"maj","family":"triad","tagClass":"tag-peach","badge":"Tríade • Nível 1","formula":"1 – 3 – 5","name":"Tríade maior (C)","notesC":"C · E · G","structure":"terça maior (4 st) + terça menor (3 st)","character":"Clara, estável, aberta e firme. Acusticamente, é a tríade mais repousada, porque suas notas correspondem aos harmônicos mais graves (4:5:6) de um som fundamental.","usage":"Acorde de casa e resolução de quase toda música em maior (tônica I), refrões luminosos, hinos e canções populares.","offsets":[0,4,7],"bassMidi":48},{"id":"min","family":"triad","tagClass":"tag-peach","badge":"Tríade • Nível 1","formula":"1 – ♭3 – 5","name":"Tríade menor (Cm)","notesC":"C · E♭ · G","structure":"terça menor (3 st) + terça maior (4 st)","character":"Quente, pensativa, levemente melancólica ou séria. Baixar a nota do meio só um semitom muda toda a cor emocional.","usage":"Acorde de casa das tonalidades menores (i) e a emotiva relativa menor (vi) em inúmeras baladas pop.","offsets":[0,3,7],"bassMidi":48},{"id":"dim","family":"triad","tagClass":"tag-peach","badge":"Tríade • Nível 1","formula":"1 – ♭3 – ♭5","name":"Tríade diminuta (C° / Cdim)","notesC":"C · E♭ · G♭","structure":"terça menor (3 st) + terça menor (3 st)","character":"Estreita, tensa, inquieta e misteriosa. A fundamental e a ♭5 formam um trítono tenso (6 st) que pede resolução com urgência.","usage":"Acorde da sensível no 7º grau em maior (vii°) e no 2º grau em menor (ii°), além de acorde de passagem dramático.","offsets":[0,3,6],"bassMidi":48},{"id":"aug","family":"triad","tagClass":"tag-peach","badge":"Tríade • Nível 1","formula":"1 – 3 – ♯5","name":"Tríade aumentada (C+ / Caug)","notesC":"C · E · G♯","structure":"terça maior (4 st) + terça maior (4 st)","character":"Flutuante, sonhadora, surreal e um pouco estranha. Como os dois intervalos são iguais (a oitava dividida em três partes iguais), o ouvido perde por um instante o chão.","usage":"Linhas cromáticas ascendentes (por exemplo, C → C+ → C6 → C7), baladas dos Beatles (“Oh! Darling”), trilhas de filmes e cenas de sonho.","offsets":[0,4,8],"bassMidi":48},{"id":"sus4","family":"sus","tagClass":"tag-sage","badge":"Suspenso • Nível 2","formula":"1 – 4 – 5","name":"Quarta suspensa (Csus4 / Csus)","notesC":"C · F · G","structure":"quarta justa (5 st) + segunda maior (2 st)","character":"Aberto, cheio de expectativa e suspenso. Nem maior nem menor, porque a quarta entra no lugar da terça.","usage":"Na harmonia clássica, resolve descendo para a terça maior (Csus4 → C). Marca registrada de riffs de rock (“Pinball Wizard”, The Who), louvor, folk e finais grandiosos.","offsets":[0,5,7],"bassMidi":48},{"id":"sus2","family":"sus","tagClass":"tag-sage","badge":"Suspenso • Nível 3","formula":"1 – 2 – 5","name":"Segunda suspensa (Csus2)","notesC":"C · D · G","structure":"segunda maior (2 st) + quarta justa (5 st)","character":"Arejado, amplo, claro e moderno. Ainda mais aberto e menos urgente que o sus4, deixa muito espaço para voz e melodia.","usage":"Pop acústico, indie, ambient, arpejos cintilantes de guitarra (The Police, Coldplay, “Free Fallin’”, de Tom Petty).","offsets":[0,2,7],"bassMidi":48},{"id":"5","family":"sus","tagClass":"tag-sage","badge":"Cor prática • 2 notas","formula":"1 – 5 (– 8)","name":"Power chord (C5)","notesC":"C · G (· C)","structure":"quinta justa (7 st), sem terça de propósito","character":"Forte, cru, direto e neutro. Sem a terça, os harmônicos se encaixam até com muita distorção na guitarra, sem embolar.","usage":"A espinha dorsal do rock, do punk e do metal: uma única forma móvel que desliza sem esforço por todo o braço.","offsets":[0,7,12],"bassMidi":48},{"id":"6","family":"sus","tagClass":"tag-sage","badge":"Cor prática • 4 notas","formula":"1 – 3 – 5 – 6","name":"Maior com sexta (C6)","notesC":"C · E · G · A","structure":"tríade maior + sexta maior (9 st)","character":"Ensolarado, charmoso, nostálgico e aconchegante, como um sorriso antigo e caloroso, sem o atrito de uma sétima. (Tem exatamente as mesmas notas do Am7!)","usage":"Swing, finais clássicos dos Beatles (“She Loves You”), guitarra havaiana, chanson e alternativa suave ao maj7 na tônica.","offsets":[0,4,7,9],"bassMidi":48},{"id":"m6","family":"sus","tagClass":"tag-sage","badge":"Cor prática • 4 notas","formula":"1 – ♭3 – 5 – 6","name":"Menor com sexta (Cm6)","notesC":"C · E♭ · G · A","structure":"tríade menor + sexta maior (9 st)","character":"Agridoce, elegante e um pouco misterioso: a sexta maior ilumina o som menor, e entre a terça menor e a sexta há um trítono. (Tem exatamente as mesmas notas do Aø7!)","usage":"Como subdominante menor com sexta acrescentada antes da dominante, como tônica menor no jazz e na bossa nova e em trilhas de suspense.","offsets":[0,3,7,9],"bassMidi":48},{"id":"add9","family":"sus","tagClass":"tag-sage","badge":"Cor prática • 4 notas","formula":"1 – 3 – 5 – 9","name":"Acorde com nona acrescentada (Cadd9)","notesC":"C · E · G · D","structure":"tríade maior + nona maior (14 st), sem sétima","character":"Brilhante, fresco, emotivo e moderno. Diferente do sus2, mantém a terça maior calorosa; diferente do maj9, dispensa a sétima jazzística.","usage":"Um dos acordes mais queridos do pop e do violão e voz (“Wonderwall”, do Oasis, Green Day, baladas acústicas).","offsets":[0,4,7,14],"bassMidi":48},{"id":"7","family":"seventh","tagClass":"tag-lilac","badge":"Acorde de sétima • Nível 2","formula":"1 – 3 – 5 – ♭7","name":"Acorde de sétima da dominante (C7)","notesC":"C · E · G · B♭","structure":"tríade maior + sétima menor (10 st)","character":"Enérgico, blueseiro e impulsivo. Entre a terça maior (Mi) e a sétima menor (Si♭) há um trítono que puxa como um ímã para a tônica (Fá).","usage":"O motor da harmonia ocidental no V grau (V7 → I) e, no blues, a cor de casa áspera dos três acordes (I7, IV7, V7).","offsets":[0,4,7,10],"bassMidi":48},{"id":"maj7","family":"seventh","tagClass":"tag-lilac","badge":"Acorde de sétima • Nível 2","formula":"1 – 3 – 5 – 7","name":"Acorde com sétima maior (Cmaj7 / C7M)","notesC":"C · E · G · B","structure":"tríade maior + sétima maior (11 st)","character":"Sedoso, sonhador, farto, quente e flutuante. O leve atrito entre a sétima maior e a oitava dá logo profundidade e elegância ao maior.","usage":"Bossa nova, neo soul, lo-fi, baladas de jazz e como tônica ou subdominante refinada (Imaj7, IVmaj7).","offsets":[0,4,7,11],"bassMidi":48},{"id":"m7","family":"seventh","tagClass":"tag-lilac","badge":"Acorde de sétima • Nível 2","formula":"1 – ♭3 – 5 – ♭7","name":"Acorde menor com sétima (Cm7)","notesC":"C · E♭ · G · B♭","structure":"tríade menor + sétima menor (10 st)","character":"Aveludado, relaxado, cool e macio. A sétima menor tira a dureza da tríade menor simples e a deixa redonda e suave.","usage":"Presente em todo o funk, R&amp;B, soul e lo-fi, e como o típico acorde de abertura da cadência de jazz ii7 – V7 – Imaj7.","offsets":[0,3,7,10],"bassMidi":48},{"id":"m7b5","family":"seventh","tagClass":"tag-lilac","badge":"Acorde de sétima • Nível 3","formula":"1 – ♭3 – ♭5 – ♭7","name":"Meio-diminuto (Cm7♭5 / Cø7)","notesC":"C · E♭ · G♭ · B♭","structure":"tríade diminuta + sétima menor (10 st)","character":"Agridoce, saudoso, pensativo e de uma elegância sombria. Menos cortante que o diminuto, cheio de uma tensão quente e outonal.","usage":"O típico acorde ii de toda cadência menor (iiø7 – V7 – i), conhecido de “Autumn Leaves”, da chanson e de baladas de cinema.","offsets":[0,3,6,10],"bassMidi":48},{"id":"dim7","family":"seventh","tagClass":"tag-lilac","badge":"Acorde de sétima • Nível 3","formula":"1 – ♭3 – ♭5 – ♭♭7","name":"Diminuto com sétima (C°7 / Cdim7)","notesC":"C · E♭ · G♭ · B♭♭ (A)","structure":"3 terças menores empilhadas (3 + 3 + 3 st)","character":"Muito dramático, cortante e teatral: contém dois trítonos entrelaçados. É totalmente simétrico: qualquer uma das 4 notas pode ser a fundamental!","usage":"Cria tensão na música clássica e no cinema mudo, serve de acorde de passagem cromático (por exemplo, C → C♯°7 → Dm7) e de curinga para modular.","offsets":[0,3,6,9],"bassMidi":48},{"id":"mMaj7","family":"seventh","tagClass":"tag-lilac","badge":"Acorde de sétima • Nível 3","formula":"1 – ♭3 – 5 – 7","name":"Menor com sétima maior (Cm(maj7))","notesC":"C · E♭ · G · B","structure":"tríade menor + sétima maior (11 st)","character":"Misterioso, cinematográfico, tenso e noir. Nas três notas de cima (Mi♭–Sol–Si) se esconde uma tríade aumentada!","usage":"O famoso acorde final de “James Bond” e do film noir, além de linhas cromáticas descendentes em menor (“Stairway to Heaven”, “My Funny Valentine”).","offsets":[0,3,7,11],"bassMidi":48},{"id":"maj9","family":"extended","tagClass":"tag-peach","badge":"Jazz &amp; tensões • Nível 4","formula":"1 – 3 – 5 – 7 – 9","name":"Acorde com sétima maior e nona (Cmaj9)","notesC":"C · E · G · B · D","structure":"acorde com sétima maior + nona maior (14 st)","character":"Farto, cintilante, sem peso e luxuoso. Em cima, uma tríade completa de Sol maior (Sol–Si–Ré) flutua sobre a base quente do Dó.","usage":"Neo soul, fusion, smooth jazz, R&amp;B e acordes finais luminosos em arranjos modernos.","offsets":[0,4,7,11,14],"bassMidi":48},{"id":"7b9","family":"extended","tagClass":"tag-peach","badge":"Jazz &amp; tensões • Nível 4","formula":"1 – 3 – 5 – ♭7 – ♭9","name":"Dominante com nona menor (C7♭9)","notesC":"C · E · G · B♭ · D♭","structure":"acorde de sétima da dominante + nona menor (13 st)","character":"Ardente, dramático, picante e louco para resolver. Acima da fundamental Dó há um acorde diminuto com sétima completo (Mi–Sol–Si♭–Ré♭)!","usage":"A dominante clássica do jazz e do flamenco que leva a um acorde menor (V7♭9 → i). Puxa para casa sem escapatória.","offsets":[0,4,7,10,13],"bassMidi":48},{"id":"7s9","family":"extended","tagClass":"tag-peach","badge":"Jazz &amp; tensões • Nível 4","formula":"1 – 3 – 5 – ♭7 – ♯9","name":"Dominante com ♯9 • “acorde de Hendrix” (C7♯9)","notesC":"C · E · G · B♭ · D♯","structure":"acorde de sétima da dominante + nona aumentada (15 st)","character":"Áspero, funky, mordaz e eletrizante! Soa maior e menor ao mesmo tempo, porque a terça maior (Mi) embaixo fricciona contra a ♯9 (que soa como a terça menor Mi♭) em cima.","usage":"Imortalizado por Jimi Hendrix (“Purple Haze”), pelo funk, blues rock, soul e por dominantes picantes do jazz moderno.","offsets":[0,4,7,10,15],"bassMidi":48}];
const CHORDS_REFERENCE_COPY_PT = {"sec1Tag":"1. Princípio básico","sec1Chip":"Terças empilhadas","sec1Title":"O que é um acorde e como ele é construído?","sec1Lead":"Um <strong>acorde</strong> reúne pelo menos <strong>três notas diferentes</strong>, que soam juntas ou em rápida sucessão (<em>arpejo</em>). A receita clássica é empilhar <strong>terças</strong>: pegue uma nota da escala, pule a próxima e acrescente a seguinte.","sec1Captions":{"maj":"<strong>Terça maior embaixo, terça menor em cima.</strong> As notas das pontas formam uma quinta justa de 7 semitons (st): som claro, limpo e estável.","min":"<strong>Terça menor embaixo, terça maior em cima.</strong> Só a nota do meio fica um semitom abaixo em relação ao acorde maior. A quinta continua justa, mas o som fica quente e pensativo.","dim":"<strong>Duas terças menores.</strong> Entre as notas das pontas restam só 6 semitons, um trítono: som apertado, tenso e inquieto.","aug":"<strong>Duas terças maiores.</strong> A quinta cresce para 8 semitons. As duas distâncias são iguais, por isso o som flutua sem um apoio firme."},"sec1After":"Mais uma terça no topo transforma a tríade em um <strong>acorde de sétima</strong> (<code>7</code>).","sec1BtnBuild":"▶ Nota por nota","sec1BtnCompare":"▶ Comparar: maior ↔ menor","lexTag":"2. Enciclopédia de acordes","lexChip":"19 tipos para ouvir","lexTitle":"Todos os tipos de acorde importantes em um só lugar","lexIntro":"Toque em um símbolo para ouvir o acorde e ver de quais notas ele precisa acima de <code>C</code>.","filterTriad":"Tríades","filterSus":"Sus e cor","filterSeventh":"Acordes de sétima","filterExtended":"Jazz e tensões","lblStructure":"Estrutura:","lblCharacter":"Caráter:","lblUsage":"Uso e dica de escuta:","btnBlock":"▶ Em bloco","btnArpUp":"▶ Arpejo ↗","btnArpDown":"▶ Arpejo ↘","sec3Tag":"3. Inversões e acordes com baixo","sec3Chip":"Baixo: 1 • 3 • 5 • 7","sec3Title":"Por que a nota mais grave muda a sensação do acorde","sec3Lead":"Um acorde mantém o nome mesmo quando suas notas trocam de lugar. O quanto ele soa estável depende da <strong>nota mais grave</strong>.","sec3Captions":["<strong>Fundamental no baixo.</strong> A posição mais estável, ideal para começar e para terminar.","<strong>Terça no baixo</strong> (baixo cifrado <code>6</code>). A fundamental foi para cima. Mais leve e fluido, liga os acordes vizinhos com suavidade.","<strong>Quinta no baixo</strong> (baixo cifrado <code>6/4</code>). Suspenso e cheio de expectativa: antes da dominante, costuma preparar a cadência final.","<strong>Sétima no baixo</strong>, possível só em acordes de sétima (baixo cifrado <code>2</code>). Ela puxa um grau para baixo, até a terça do acorde de chegada: <code>G7/F → C/E</code>."],"sec3WalkTitle":"As inversões transformam o baixo em uma linha","sec3Slash":"<strong>Ler acordes com barra:</strong> à esquerda da barra está o acorde, à direita a nota mais grave. <code>C/E</code> é uma inversão. Em <code>F/G</code>, o baixo não pertence ao acorde, e daí surge o som flutuante do pop, <code>G9sus4</code>.","sec3BtnWalkdown":"▶ Baixo descendente (C – G/B – Am – C/G – F)","sec4Tag":"4. Acordes do campo harmônico","sec4Chip":"Escala → acordes","sec4Title":"Quais acordes pertencem naturalmente a uma tonalidade","sec4Lead":"Empilhe duas terças sobre cada grau de uma escala usando <em>só as notas dela</em> e surge um padrão fixo, o campo harmônico. Ele é <strong>igual em todas as tonalidades maiores</strong>, e também em todas as menores naturais. Numerais maiúsculos indicam maior, minúsculos menor, ° diminuto.","sec4KeyMajor":"Dó maior","sec4KeyMinor":"Lá menor (natural)","sec4Quality":{"major":"tríade maior,","minor":"tríade menor,","dim":"tríade diminuta,"},"sec4Seventh":"com a sétima","sec4MajorNote":"Em dois pontos a escala avança só um semitom: E–F (Mi–Fá) e B–C (Si–Dó). Por isso a terça de baixo ora é maior, ora é menor.","sec4MinorNote":"As mesmas teclas de Dó maior, a partir do grau vi. Em menor, v costuma dar lugar a Mi maior ou E7: o Sol♯ desse acorde é a sensível e leva de volta à tônica.","sec4MajorDegrees":[{"roman":"I","name":"C","sub":"Cmaj7 • Maior","cls":"is-major","seq":"48:60,64,67"},{"roman":"ii","name":"Dm","sub":"Dm7 • Menor","cls":"is-minor","seq":"50:62,65,69"},{"roman":"iii","name":"Em","sub":"Em7 • Menor","cls":"is-minor","seq":"52:64,67,71"},{"roman":"IV","name":"F","sub":"Fmaj7 • Maior","cls":"is-major","seq":"53:65,69,72"},{"roman":"V","name":"G","sub":"G7 • Maior","cls":"is-major","seq":"55:67,71,74"},{"roman":"vi","name":"Am","sub":"Am7 • Menor","cls":"is-minor","seq":"57:69,72,76"},{"roman":"vii°","name":"B°","sub":"Bm7♭5 • Dim.","cls":"is-dim","seq":"59:71,74,77"}],"sec4MinorDegrees":[{"roman":"i","name":"Am","sub":"Am7 • Menor","cls":"is-minor","seq":"45:57,60,64"},{"roman":"ii°","name":"B°","sub":"Bm7♭5 • Dim.","cls":"is-dim","seq":"47:59,62,65"},{"roman":"III","name":"C","sub":"Cmaj7 • Maior","cls":"is-major","seq":"48:60,64,67"},{"roman":"iv","name":"Dm","sub":"Dm7 • Menor","cls":"is-minor","seq":"50:62,65,69"},{"roman":"v","name":"Em","sub":"Em7 (ou E7)","cls":"is-minor","seq":"52:64,67,71"},{"roman":"VI","name":"F","sub":"Fmaj7 • Maior","cls":"is-major","seq":"53:65,69,72"},{"roman":"VII","name":"G","sub":"G7 • Maior","cls":"is-major","seq":"55:67,71,74"}],"sec4BtnMajScale":"▶ Ouvir os 7 graus em Dó maior (I → vii° → I)","sec4BtnMinScale":"▶ Ouvir os 7 graus em Lá menor (i → VII → i)","sec5Tag":"5. Tensões, voicings e condução de vozes","sec5Chip":"9 • 11 • 13 e condução de vozes","sec5Title":"Das formas básicas à harmonia de som profissional","sec5ExtTitle":"9, 11 e 13: contando além da oitava","sec5ExtText":"Se você continua contando além da oitava (<code>8</code>), reencontra 2, 4 e 6 como <strong>nona</strong>, <strong>décima primeira</strong> e <strong>décima terceira</strong>. Lá em cima elas quase não se chocam com a fundamental e dão cor ao som.","sec5ExtLow":"embaixo","sec5ExtHigh":"acima","sec5MixTitle":"sus2, add9, 9 ou maj9?","sec5MixText":"<code>sus2</code> troca a terça, <code>add9</code> a mantém. Quando há sétima, o tamanho dela decide: <code>C9</code> tem a menor, <code>Cmaj9</code> a maior. Toque em um símbolo para ouvir.","sec5Guide":"<strong>Notas-guia:</strong> a terça e a sétima definem quase todo o caráter de um acorde de sétima. Em voicings cheios, a quinta justa pode faltar, porque já soa nos harmônicos da fundamental.","sec5VoiceTitle":"Condução de vozes: passos curtos em vez de saltos","sec5VoiceAria":"Condução de vozes","sec5VoiceJumpy":"Só estado fundamental","sec5VoiceSmooth":"Passos curtos","sec5JumpyCaption":"A mão inteira salta: juntas, as três vozes percorrem {n} semitons.","sec5SmoothCaption":"Os mesmos acordes: <strong>as notas em comum ficam paradas</strong> (linhas largas) e as outras vão para a nota mais próxima. Ao todo são só {n} semitons, e a progressão soa calma e cantável.","sec6Tag":"6. Guia rápido de cifras","sec6Chip":"Ler símbolos","sec6Title":"Como ler cifras em qualquer lugar","sec6Intro":"O mesmo acorde costuma ser escrito de várias formas. Aqui estão as mais comuns:","sec6Rows":[{"code":"C","meaning":"Tríade maior (1–3–5)"},{"code":"Cm · Cmin · C-","meaning":"Tríade menor (1–♭3–5)"},{"code":"C7","meaning":"Sétima da dominante (maior + sétima menor: 1–3–5–♭7)"},{"code":"Cmaj7 · CΔ · CΔ7 · CM7","meaning":"Sétima maior (maior + sétima maior: 1–3–5–7). No Brasil, também C7M ou, mais antigo, C7+"},{"code":"Cm7 · C-7","meaning":"Menor com sétima (menor + sétima menor: 1–♭3–5–♭7)"},{"code":"C° · Cdim / C°7","meaning":"Tríade diminuta / diminuto com sétima"},{"code":"Cø7 · Cm7♭5","meaning":"Meio-diminuto (1–♭3–♭5–♭7)"},{"code":"C+ · Caug · C(♯5)","meaning":"Tríade aumentada (1–3–♯5)"},{"code":"Csus4 (Csus) · Csus2","meaning":"Suspenso: quarta ou segunda no lugar da terça"},{"code":"Cadd9 · C6 · C/E","meaning":"Nona acrescentada (sem sétima) · Maior com sexta · Baixo em Mi"}],"sec6Note":"<strong>M maiúsculo ou minúsculo?</strong> <code>CM7</code> significa <em>sétima maior</em> (no Brasil, quase sempre C7M), e <code>Cm7</code> significa <em>menor com sétima</em>. Em partituras alemãs e da Europa Central, o <code>B</code> internacional geralmente se escreve <code>H</code>, e o <code>B♭</code> se escreve <code>B</code>. Escolha a notação nos Ajustes.","sec7Tag":"7. Bússola para o ouvido","sec7Chip":"Método de 4 passos","sec7Title":"Como reconhecer acordes de ouvido com segurança","sec7Steps":["<strong>1. Cor básica:</strong> o acorde soa claro (maior), quente (menor), aberto (sus2/sus4) ou tenso (diminuto/aumentado)?","<strong>2. Quinta:</strong> ela é firme (justa), estreita (♭5: diminuto, meio-diminuto) ou esticada (♯5: aumentado)?","<strong>3. Sétima:</strong> você ouve um brilho fino (<code>maj7</code>), um impulso para a frente (<code>7</code>) ou um som macio e redondo (<code>m7</code>)?","<strong>4. Inversão:</strong> cantarole a nota mais grave. Ela parece um chão firme (<code>1</code>), uma terça leve (<code>3</code>) ou uma quinta flutuante (<code>5</code>)?"],"sec7JumpIntervals":"Para Intervalos →","sec7JumpCadences":"Para Cadências e harmonias →","sec7JumpCircle":"Para Círculo das quintas →","sec7JumpArranging":"Para Arranjo →"};
const PRODUCTION_REFERENCE_COPY_PT = {"sec1Tag":"1. Mapa de frequências","sec1Chip":"63 Hz → 12 kHz","sec1Title":"O espectro de frequências: onde cada instrumento mora","sec1Lead":"O ouvido humano alcança cerca de <strong>20 Hz a 20 kHz</strong>, e percebemos altura e frequências <strong>de forma logarítmica, em oitavas</strong>: cada duplicação (por exemplo, <code>125 Hz → 250 Hz → 500 Hz → 1 kHz</code>) soa como um passo igual para cima. Por isso, treinos de EQ usam <strong>ruído rosa</strong>: ele tem a mesma energia em cada oitava. Toque em uma faixa para ouvir o reforço de EQ no ruído rosa ou o tom puro de referência:","btnEqAb":"▶ EQ A/B","btnTone":"▶ Tom","bands":[{"hz":63,"title":"63 Hz • Subgrave","range":"20 – 80 Hz","desc":"Mais sentido que ouvido: peso profundo do bumbo, sub de 808 e tremor de cinema. Em excesso, consome rápido o headroom e embola em caixas pequenas."},{"hz":125,"title":"125 Hz • Grave e punch","range":"80 – 180 Hz","desc":"Calor e impacto físico do baixo, corpo do bumbo e vozes masculinas graves. Decide se o grave soa firme ou inchado."},{"hz":250,"title":"250 Hz • Corpo / embolado","range":"180 – 350 Hz","desc":"Corpo de guitarras, piano e vozes, mas também a clássica <strong>zona do embolado</strong> quando pistas demais se acumulam. Cortes suaves limpam a mix na hora."},{"hz":500,"title":"500 Hz • Madeira e caixote","range":"350 – 750 Hz","desc":"Calor amadeirado em instrumentos acústicos. Em excesso, a mix logo soa oca, encaixotada, com cara de papelão."},{"hz":1000,"title":"1 kHz • Núcleo e nasal","range":"750 Hz – 1,5 kHz","desc":"Âncora central de quase toda melodia: aparece até no alto-falante minúsculo do celular. Em excesso, soa nasal, como uma buzina."},{"hz":2000,"title":"2 kHz • Presença e ataque","range":"1,5 – 3 kHz","desc":"Clareza da voz, ataque da palheta, estalo da caixa e foco. O ouvido humano é especialmente sensível nessa zona."},{"hz":4000,"title":"4 kHz • Mordida e definição","range":"3 – 5,5 kHz","desc":"Consoantes, corte da guitarra e proximidade direta. Use com cuidado: em excesso, cansa o ouvido rapidamente."},{"hz":8000,"title":"8 kHz • Brilho","range":"6 – 10 kHz","desc":"Sons de S nítidos (sibilância em torno de 6–7 kHz), cintilar dos pratos e brilho fresco de estúdio no violão e na voz."},{"hz":12000,"title":"12 kHz • Ar","range":"10 – 16 kHz","desc":"“Ar” aberto e sedoso acima de toda a mix, como abrir uma fresta da janela sem deixar o som áspero."}],"sec2Tag":"2. Entender o EQ","sec2Chip":"Filtros • fator Q • corte ou reforço","sec2Title":"Os 4 tipos de filtro e “limpar antes de colorir”","sec2Lead":"Um <strong>equalizador</strong> é, no fundo, um controle de volume preciso para certas faixas de frequência. Quem conhece as quatro formas básicas ouve cada ajuste na hora:","sec2Items":["<strong>Low-cut (filtro passa-altas):</strong> remove tudo abaixo de uma frequência de corte. É a ferramenta de limpeza número 1 da mixagem: tira ruídos de manuseio e acúmulo de graves de vozes, guitarras, cordas e pratos.","<strong>High-cut (filtro passa-baixas):</strong> suaviza tudo acima de uma frequência de corte. Doma pistas ásperas ou coloca pads de fundo mais para trás.","<strong>Filtro bell &amp; fator Q:</strong> reforça ou corta em torno de uma frequência escolhida. O <strong>fator Q</strong> define a largura: um <em>Q baixo</em> (por exemplo, <code>0,7</code>) atua de forma larga e musical; um <em>Q alto</em> (por exemplo, <code>4–6</code>) atua de forma estreita e cirúrgica em ressonâncias específicas.","<strong>Low shelf &amp; high shelf:</strong> sobe ou desce toda a região grave ou aguda como um platô (por exemplo, um shelf de “ar” de +2 dB acima de 10 kHz).","<strong>Cortar antes de reforçar &amp; mascaramento:</strong> quando dois instrumentos disputam a mesma faixa (por exemplo, bumbo e baixo em torno de 80–120 Hz), <em>cortar</em> de leve o acompanhamento quase sempre soa mais limpo do que reforçar sem parar o instrumento principal."],"sec2BtnLowcut":"▶ A/B: low-cut (380 Hz)","sec2BtnHighcut":"▶ A/B: high-cut (1,15 kHz)","sec2BtnWideQ":"▶ A/B: Q largo (0,75)","sec2BtnNarrowQ":"▶ A/B: Q estreito (4,6)","sec2BtnCutMid":"▶ A/B: corte de médios (−11 dB em 500 Hz)","sec3Tag":"3. Imagem estéreo e panorama","sec3Chip":"Esquerda • centro • direita","sec3Title":"Criar largura sem perder estabilidade","sec3Lead":"Com o <strong>panorama (pan)</strong>, colocamos instrumentos em qualquer ponto entre todo à esquerda (<code>L 100%</code>), o centro (<code>C 0%</code>) e todo à direita (<code>R 100%</code>). Ouça com fones ou caixas estéreo para perceber a largura:","sec3LeftTitle":"O que fica no centro","sec3LeftText":"<strong>Bumbo, baixo, caixa e voz principal</strong> formam a espinha dorsal estável no meio. Graves carregam muita energia: jogados todo para um lado, soam desequilibrados e perdem punch em sistemas mono.","sec3RightTitle":"O que pode ir para os lados","sec3RightText":"<strong>Guitarras base, piano/teclados, vozes de apoio, percussão e contracantos</strong> abrem espaço em torno da voz principal. Pares espelhados (por exemplo, guitarra à esquerda, piano à direita) mantêm o equilíbrio estéreo.","sec3Note":"<strong>Teste a compatibilidade mono:</strong> sistemas de casas de show, caixas Bluetooth e celulares muitas vezes somam esquerda e direita em <em>mono</em>. Se um efeito superlargo de repente soa oco ou fino em mono, suas componentes de fase estão se cancelando.","sec3BtnMono":"▶ 1. Mix mono estreita (tudo no centro)","sec3BtnStereo":"▶ 2. Mix estéreo larga (guitarra L · piano R)","sec3BtnPanSweep":"▶ 3. Varredura de pan (esquerda → centro → direita)","sec4Tag":"4. Profundidade: perto e longe","sec4Chip":"Reverb • delay • som direto","sec4Title":"A terceira dimensão: bem na frente ou flutuando ao fundo","sec4Lead":"Uma mix viva tem três eixos: <strong>altura</strong> (frequências), <strong>largura</strong> (panorama) e <strong>profundidade</strong> (frente ↔ fundo). Nosso cérebro avalia a distância por três pistas simples:","sec4Steps":["<strong>1. Som seco ou com reverb (dry/wet):</strong> quanto mais som direto e seco chega, mais perto parece quem toca. Um <em>reverb</em> forte empurra o som na hora para o fundo da sala.","<strong>2. Brilho (queda dos agudos):</strong> com a distância, o ar absorve as frequências agudas. Um som brilhante parece perto; um som levemente escurecido (high-cut) parece mais longe.","<strong>3. Pre-delay &amp; delay em vez de reverb sem fim:</strong> um <em>pre-delay</em> curto (20–50 ms antes da cauda do reverb) mantém a voz na frente e ainda assim cria espaço. <em>Delays</em> rítmicos costumam dar uma profundidade mais limpa que reverbs enormes."],"sec4BtnDry":"▶ Perto e direto (seco, na frente)","sec4BtnWet":"▶ Longe e suave (mais baixo, reverb generoso)","sec5Tag":"5. Dinâmica, compressão e headroom","sec5Chip":"Threshold • Ratio • Attack • Release","sec5Title":"Controlar o volume sem esmagar a música","sec5Lead":"<strong>Dinâmica</strong> é a distância entre os momentos fracos e fortes. Um <strong>compressor</strong> funciona como um fader automático ultrarrápido: doma com suavidade os picos fortes para que os detalhes discretos continuem audíveis:","sec5Facts":[{"title":"Threshold (limiar)","text":"O nível (por exemplo, −18 dBFS) a partir do qual o compressor age. O que estiver abaixo passa sem mudança."},{"title":"Ratio (razão)","text":"A intensidade da redução dos picos acima do threshold: <code>2:1</code> é suave, <code>4:1</code> é firme e <code>10:1+</code> age como um limiter."},{"title":"Attack (ataque)","text":"A rapidez com que ele age: <em>rápido</em> (1–5 ms) alisa transientes afiados; <em>lento</em> (20–40 ms) deixa passar o punch inicial."},{"title":"Release (liberação)","text":"A rapidez com que o volume volta ao normal. Soa mais musical quando respira no groove da música."}],"sec5Headroom":"<strong>Headroom &amp; clipping digital (<code>0 dBFS</code>):</strong> no áudio digital, <code>0 dBFS</code> é um teto absoluto: tudo acima distorce com aspereza (clipping). Deixe cerca de <code>6 dB</code> de headroom durante a mixagem; só um <strong>limiter</strong> limpo no final aumenta o volume com segurança.","sec6Tag":"6. Monitoração e cuidado com os ouvidos","sec6Chip":"Fletcher-Munson e pausas","sec6Title":"Por que ouvir baixinho protege seus ouvidos e suas mixes","sec6Steps":["<strong>A armadilha do volume (curva de Fletcher-Munson):</strong> em volume mais alto, o ouvido percebe automaticamente mais graves e agudos. Por isso, “1 dB mais alto” quase sempre nos engana e parece melhor. Compare A/B sempre com o mesmo volume!","<strong>Teste em volume baixo:</strong> abaixe a mix até o nível de uma conversa tranquila. Se voz, caixa e melodia principal continuarem claras, seu equilíbrio funciona.","<strong>Cuidado &amp; ouvidos descansados:</strong> depois de 30–45 minutos de escuta concentrada, o ouvido se acostuma com agudos ásperos ou graves pesados. Só 5 minutos de silêncio de verdade renovam a percepção e protegem sua audição por toda a vida."],"sec6JumpArticle":"Artigo: Corpo, mordida e ar →","sec6JumpPhysics":"Para Física e som →","sec6JumpArranging":"Para Arranjo →"};
const MELODY_REFERENCE_COPY_PT = {"sec1Tag":"1. Graus conjuntos, saltos e contorno","sec1Chip":"Por que melodias grudam no ouvido","sec1Title":"O que torna uma melodia inesquecível","sec1Lead":"Melodias cantáveis mantêm um equilíbrio simples: muitos <strong>passos</strong> para a nota vizinha e poucos <strong>saltos</strong> bem colocados. Na imagem, a altura mostra a altura do som e o comprimento mostra a duração. Saltos a partir de uma quarta têm traço grosso.","sec1Aria":"Tipo de melodia","sec1Options":{"steps":"Passos + um salto","leaps":"Só saltos"},"sec1Captions":{"steps":"<strong>Os passos conduzem, o salto marca o ápice.</strong> Por graus conjuntos, o ouvido segue a linha como uma frase falada. O salto para cima abre o espaço, e depois passos na direção contrária o equilibram.","leaps":"<strong>Cada movimento é um salto.</strong> A linha soa inquieta e é difícil de lembrar."},"sec1ShapeTitle":"Quatro contornos clássicos","sec1ShapeAria":"Contorno","sec1ShapeOptions":{"arch":"Arco","wave":"Onda","rise":"Subida","fall":"Descida"},"sec1ShapeCaptions":{"arch":"<strong>Arco:</strong> sobe até o ápice e desce com calma. O clássico de sempre.","wave":"<strong>Onda:</strong> oscila com suavidade.","rise":"<strong>Subida:</strong> acumula energia, por exemplo rumo a um refrão.","fall":"<strong>Descida:</strong> soa como um suspiro e solta a tensão."},"sec2Tag":"2. Motivo, variação e sequência","sec2Chip":"De 3 notas nasce uma música","sec2Title":"Repetir com um toque novo: o segredo das melodias que grudam","sec2Lead":"Um <strong>motivo</strong> é a menor ideia musical reconhecível, muitas vezes só 3 a 5 notas com um ritmo marcante, como o <em>tá-tá-tá-táaa</em> da Quinta de Beethoven. Boas melodias não trazem ideias novas o tempo todo, elas <strong>desenvolvem uma</strong>.","sec2Aria":"O que acontece com o motivo","sec2Options":{"repeat":"Repetição","sequence":"Sequência","rhythm":"Outro ritmo","climax":"Clímax"},"sec2Captions":{"repeat":"<strong>Repetição exata:</strong> o ouvido adora reconhecer. Já na segunda vez o motivo fica na memória.","sequence":"<strong>Sequência:</strong> o mesmo motivo sobe um grau a cada vez, e para baixo também funciona. Isso empurra para a frente e continua familiar.","rhythm":"<strong>Variação rítmica:</strong> as mesmas notas, primeiro pontuadas, depois sincopadas com uma pausa. Soa novo e continua aparentado.","climax":"<strong>Clímax:</strong> na terceira vez, a melodia sai do padrão e chega à nota mais aguda."},"sec3Tag":"3. Fraseado e pergunta e resposta","sec3Chip":"Antecedente • consequente • respiração","sec3Title":"A pontuação da música: por que as pausas contam tanto quanto as notas","sec3Lead":"Sem pausas, uma melodia soa como um texto sem pontos nem vírgulas. Em geral, 2 ou 4 compassos formam uma <strong>frase</strong>. Duas frases costumam agir como <strong>pergunta (antecedente)</strong> e <strong>resposta (consequente)</strong>.","sec3BtnQuestion":"▶ Pergunta","sec3BtnAnswer":"▶ Resposta","sec3BtnPeriod":"▶ Pergunta e resposta","sec3Question":"Pergunta","sec3Answer":"Resposta","sec3Caption":"<strong>As duas começam iguais, só o final muda.</strong> A pergunta fica suspensa em uma nota da dominante (V), muitas vezes Re ou Ti: uma semicadência. A pausa a deixa agir, dá ar à voz e espaço para uma pequena virada. A resposta chega à tônica sobre I: uma cadência autêntica.","sec4Tag":"4. Notas do acorde e notas de tensão","sec4Chip":"A melodia encontra a harmonia","sec4Title":"Como as notas da melodia friccionam com os acordes e se resolvem","sec4Lead":"Sobre cada acorde, as notas da escala têm papéis diferentes. As faixas coloridas mostram as notas de Dó maior: <code>1</code>, <code>3</code> e <code>5</code>. Notas com contorno não pertencem ao acorde.","sec4Aria":"Notas da melodia sobre Dó maior","sec4Options":{"chord":"Só notas do acorde","passing":"Nota de passagem","leaning":"Apojatura"},"sec4Captions":{"chord":"<strong>As notas do acorde são âncoras estáveis.</strong> Quando a melodia pousa nelas, sobretudo em tempos fortes, soa clara e firme, mas também simples.","passing":"<strong>Nota de passagem e bordadura:</strong> D (ré) liga C (dó) e E (mi). F (fá) se afasta só um instante e volta para E (mi). As duas costumam cair em tempos fracos.","leaning":"<strong>Apojatura:</strong> A (lá) cai bem no tempo forte, fora do acorde, e só depois desce um grau para G (sol). Esse breve atrito cria saudade."},"sec5Tag":"5. Formas da canção e arco dramático","sec5Chip":"Introdução • estrofe • refrão • ponte","sec5Title":"A arquitetura de músicas completas","sec5Lead":"Uma música une partes contrastantes em um arco. Toque em um bloco e veja onde ele aparece. Quanto mais alto o bloco, maior a tensão, em linhas gerais.","sec5Parts":[{"name":"Introdução","role":"Abertura e clima","desc":"Define andamento, tonalidade e mundo sonoro. Muitas vezes apresenta o riff principal ou o loop de acordes antes da voz."},{"name":"Estrofe (verse)","role":"História e preparação","desc":"Conta a história e costuma ficar em um registro mais calmo e grave, para sobrar espaço para crescer depois."},{"name":"Pré-refrão","role":"Rampa de tensão","desc":"Uma subida curta de 2 a 4 compassos que aperta harmonia e melodia e aumenta ao máximo a expectativa pelo refrão."},{"name":"Refrão (chorus)","role":"Clímax e gancho","desc":"O coração emocional da música: a melodia mais marcante, muitas vezes mais aguda, com ritmo claro e arranjo mais cheio."},{"name":"Ponte (parte C)","role":"Contraste e virada","desc":"Foge de propósito do padrão depois do 2º refrão (acordes novos, contorno novo), para o último refrão bater com força outra vez."},{"name":"Final (outro)","role":"Conclusão e encerramento","desc":"Reduz a energia aos poucos, repete o gancho ou chega a um acorde final marcante."}],"sec5FormLink":"Forma musical","sec5Note":"As músicas de hoje seguem em geral a <strong>forma estrofe–refrão</strong> acima. Standards de jazz, musicais e muitas músicas dos Beatles (como “Yesterday”) usam a <strong>forma AABA</strong>: duas vezes o tema principal, uma parte central contrastante (ponte) e a volta.","sec5Aria":"Parte da música","sec5AabaTitle":"AABA: a outra grande forma","sec6Tag":"6. Bússola de treino auditivo para melodias","sec6Chip":"Método de 4 passos","sec6Title":"Como guardar e transcrever melodias com segurança","sec6Steps":["<strong>1. Primeiro o contorno:</strong> onde a linha sobe, desce ou salta? As notas isoladas vêm depois.","<strong>2. Partida e chegada:</strong> depois da cadência de referência, em qual grau (<code>Do, Mi, Sol …</code>) a frase começa e onde ela pousa?","<strong>3. Separe ritmo e altura:</strong> primeiro bata ou fale o ritmo, depois coloque as notas.","<strong>4. Cante por dentro:</strong> o que você consegue repetir em silêncio já está guardado. Agora pode conferir cada nota com calma."],"sec6JumpSolfege":"Para Solfejo e graus →","sec6JumpIntervals":"Para Intervalos →","sec6JumpRhythm":"Para Ritmo e compassos →","sec6JumpArranging":"Para Arranjo →"};
const COUNTERPOINT_REFERENCE_COPY_PT = {"sec1Tag":"1. O que é contraponto?","sec1Chip":"Punctus contra punctum","sec1Title":"Quando duas melodias conversam de igual para igual","sec1Lead":"<strong>Contraponto</strong> vem do latim <em>punctus contra punctum</em>, “ponto contra ponto” (ponto = nota). Em vez de uma melodia com acompanhamento, <strong>duas ou mais linhas independentes</strong> se entrelaçam. Cada uma pode ser cantada sozinha, e juntas formam uma harmonia coerente.","sec1Aria":"Textura","sec1Options":{"homo":"Homofonia","poly":"Contraponto"},"sec1Captions":{"homo":"<strong>Uma linha conduz (pensamento vertical).</strong> As outras vozes ficam embaixo como acordes. Ideal quando a letra está em primeiro plano.","poly":"<strong>Duas linhas iguais (pensamento horizontal, polifonia).</strong> Cada uma tem seu contorno e seu ritmo. O ouvido pode seguir uma voz ou as duas juntas."},"sec2Tag":"2. Os 4 tipos de movimento","sec2Chip":"O ABC da condução de vozes","sec2Title":"Como duas vozes podem se mover uma em relação à outra","sec2Lead":"Quando duas vozes passam para a próxima nota, há <strong>quatro tipos de movimento</strong>. Eles decidem se as vozes se fundem ou continuam independentes. Os números embaixo indicam o intervalo: 3 é uma terça, 8 uma oitava.","sec2Aria":"Tipo de movimento","sec2Options":{"contrary":"Contrário","oblique":"Oblíquo","parallel":"Paralelo","similar":"Direto"},"sec2Captions":{"contrary":"<strong>Uma sobe, a outra desce</strong> (<em>motus contrarius</em>). O coração do contraponto: o máximo de independência e amplitude.","oblique":"<strong>Uma fica parada, a outra se move</strong> (<em>motus obliquus</em>). Traz calma e orientação e é a base dos retardos.","parallel":"<strong>Mesma direção, mesmo intervalo</strong> (<em>motus parallelus</em>). Em terças e sextas soa quente e cheio. Em quintas e oitavas, as vozes se fundem demais.","similar":"<strong>Mesma direção, outro intervalo</strong> (<em>motus rectus</em>), aqui terças e sextas alternadas. Com moderação, o equilíbrio se mantém."},"sec3Tag":"3. Consonância e quintas paralelas","sec3Chip":"Acústica, não burocracia","sec3Title":"Por que o contraponto evita quintas e oitavas paralelas","sec3Lead":"As regras do contraponto têm um objetivo: <strong>cada voz deve continuar clara e independente.</strong> Compare duas vozes superiores sobre a mesma voz inferior.","sec3Aria":"Voz superior","sec3Options":{"fifths":"Quintas paralelas","contrary":"Movimento contrário"},"sec3Captions":{"fifths":"<strong>Sempre 5: a voz superior vira uma cópia.</strong> O ouvido funde por um instante as duas linhas em uma só voz de som oco. A polifonia desaba.","contrary":"<strong>Cada linha mantém seu perfil.</strong> Uma chega à nota mais aguda quando a outra está na mais grave. O ritmo também pode separá-las: quando uma voz repousa em uma nota longa, a outra pode florescer."},"sec3OvertoneTitle":"Por que as quintas se fundem","sec3OvertoneText":"Cada nota traz dentro de si uma série de harmônicos. Quanto mais simples a proporção de frequências entre duas notas, mais harmônicos coincidem. Os harmônicos ligados coincidem, aqui em afinação justa sobre C (dó).","sec3Groups":{"perfect":"Consonância perfeita","imperfect":"Consonância imperfeita","dissonant":"Dissonância"},"sec3OvertoneLabel":"Harmônicos de {a} e {b}: dos primeiros {max} harmônicos de {a}, {n} coincidem com {b}","sec3OvertoneCaptions":{"perfect":"Muitos harmônicos coincidem e as notas se fundem. Por isso as vozes perdem a independência quando andam em paralelo.","imperfect":"Poucos coincidem. Terças e sextas soam quentes e coloridas, e as duas vozes continuam distintas. Elas são a espinha dorsal do contraponto, também como terça menor e sexta menor.","dissonant":"Nesta região nada coincide. O atrito traz vida e impulso. No estilo estrito ele vem preparado, como nota de passagem ou retardo ligado, e se resolve por grau conjunto.","fourth":"Um caso especial: acusticamente, a quarta é uma consonância. Acima da voz mais grave, porém, o estilo estrito a trata como dissonância."},"sec4Tag":"4. As 5 espécies de Fux","sec4Chip":"Gradus ad Parnassum (1725)","sec4Title":"Passo a passo até o contraponto livre","sec4Lead":"Johann Joseph Fux criou um método com que Haydn, Mozart e Beethoven aprenderam. Sobre uma melodia calma, o <strong>cantus firmus</strong>, a segunda voz fica mais ágil em cinco níveis (<em>espécies</em>). Os números com contorno são dissonâncias.","sec4Species":[{"name":"1ª espécie","role":"1 : 1 • Nota contra nota","desc":"Uma nota consonante para cada nota do cantus firmus. Afia o senso de movimento contrário e a escolha limpa de intervalos."},{"name":"2ª espécie","role":"2 : 1 • Duas contra uma","desc":"Duas mínimas por nota do cantus. Introduz ritmo fluente e dissonâncias de passagem suaves no tempo fraco."},{"name":"3ª espécie","role":"4 : 1 • Quatro contra uma","desc":"Quatro semínimas por nota do cantus. Cria arcos melódicos vivos com notas de passagem e bordaduras."},{"name":"4ª espécie","role":"Síncopes e retardos","desc":"Uma nota consonante é ligada por cima da barra de compasso, vira dissonância por um instante (por exemplo, 7–6 ou 4–3) e se resolve com suavidade um grau abaixo."},{"name":"5ª espécie","role":"Contraponto florido","desc":"Mistura livremente as quatro espécies em um contracanto expressivo e flexível: música viva de verdade!"}],"sec4Aria":"Espécie","sec4Hint":"Preste atenção no breve atrito em cada nova nota do baixo: 7, depois 6. Esse efeito de <strong>retardo</strong> arrepia de Palestrina e Bach até as trilhas de cinema.","sec5Tag":"5. Imitação, cânone e fuga","sec5Chip":"Uma ideia, muitas vozes","sec5Title":"Quando as vozes ecoam e se espelham","sec5Lead":"O contraponto fica especialmente denso quando as vozes passam adiante <strong>o mesmo tema</strong>. Se a voz 2 retoma o motivo logo depois da voz 1, isso se chama <strong>imitação</strong>, muitas vezes na mesma altura, uma oitava abaixo ou uma quinta acima.","sec5Aria":"Forma de imitação","sec5Options":{"canon":"Cânone","fugue":"Fuga"},"sec5Theme":"Tema","sec5Countersubject":"Contrassujeito","sec5Captions":{"canon":"<strong>Cânone: a mesma melodia, só que depois.</strong> A forma mais rigorosa de imitação, mantida na peça inteira, como em “Frère Jacques”. No Cânone de Pachelbel, três violinos formam o cânone sobre um baixo que se repete.","fugue":"<strong>Fuga: resposta na quinta.</strong> Uma voz apresenta o tema (<em>dux</em>) sozinha. A seguinte responde uma quinta acima (<em>comes</em>), enquanto a primeira segue com sua própria contramelodia (<em>contrassujeito</em>). Johann Sebastian Bach a levou à perfeição."},"sec5TransformTitle":"Transformar um tema","sec5TransformAria":"Transformação","sec5TransformOptions":{"inversion":"Inversão","retrograde":"Retrógrado","augmentation":"Aumentação"},"sec5TransformCaptions":{"inversion":"<strong>De cabeça para baixo:</strong> cada subida vira uma descida igual, espelhada na linha tracejada.","retrograde":"<strong>De trás para a frente:</strong> a última nota vem primeiro.","augmentation":"<strong>Em câmera lenta:</strong> cada nota dura o dobro."},"sec6Tag":"6. Contraponto hoje e bússola de escuta","sec6Chip":"De Bach ao pop e ao cinema","sec6Title":"Onde você ouve contraponto todo dia e como seguir as vozes","sec6Lead":"Um <strong>walking bass</strong> no jazz, as linhas de baixo de Paul McCartney nos Beatles, duas guitarras que se respondem no rock, contramelodias no refrão pop ou na música de cinema: em toda parte valem os mesmos princípios.","sec6Steps":["<strong>1. Siga uma voz de cada vez:</strong> na primeira escuta, cante por dentro a linha mais aguda, na segunda só o baixo.","<strong>2. Abrir e fechar:</strong> se a linha de cima sobe e o baixo desce, você ouve o movimento contrário florescer.","<strong>3. Sinta os retardos:</strong> tensão breve em tempos fortes, que relaxa um grau abaixo.","<strong>4. Use você também:</strong> deixe uma voz calma quando a melodia está cheia e faça com que ela responda nas respirações."],"sec6JumpMelody":"Para Melodia e forma da canção →","sec6JumpIntervals":"Para Intervalos →","sec6JumpChords":"Para Acordes →","sec6JumpArranging":"Para Arranjo →"};
const INTONATION_REFERENCE_COPY_PT = {"sec1Tag":"1. O que é afinação?","sec1Chip":"Cents e ajuste fino","sec1Title":"Mais que “certo ou errado”: a arte de acertar a altura com precisão","sec1Lead":"<strong>Afinar</strong> é acertar bem a altura no contexto musical: em relação a uma tônica, a um acorde ou ao conjunto, e não só isoladamente. Pequenos desvios são medidos em <strong>cents</strong>: 100 cents são um semitom, e 1.200 cents, uma oitava.","sec1LeftTitle":"Baixo demais (flat, − cents)","sec1LeftText":"Soa opaco, pesado ou “caído”. No canto coral, nas cordas e nos sopros, acontece mais quando o apoio respiratório cede ou em linhas descendentes.","sec1RightTitle":"Alto demais (sharp, + cents)","sec1RightText":"Soa apertado, forçado ou estridente. Costuma vir de excesso de tensão, pressão de ar ou força nos dedos, sobretudo no agudo e em trechos fortes.","sec1BtnFlat":"▶ Baixo demais (−25 ct)","sec1BtnClean":"▶ Afinado (0 ct)","sec1BtnSharp":"▶ Alto demais (+25 ct)","sec2Tag":"2. Ouvir batimentos","sec2Chip":"Bússola acústica","sec2Title":"Por que o ouvido sente notas desafinadas como uma “ondulação”","sec2Lead":"Quando duas notas estão levemente desafinadas entre si, suas ondas sonoras ora se reforçam, ora se cancelam, criando uma pulsação rítmica chamada <strong>batimento</strong>. Quanto maior a distância, mais rápida a ondulação. Conforme a nota entra na afinação, as ondas ficam mais lentas e somem em um brilho estável. A velocidade também depende da altura: em A4 (440 Hz), 30 cents dão cerca de 8 batimentos por segundo e 10 cents, cerca de 2,5. Uma oitava abaixo, só a metade.","sec2Facts":[{"name":"±30–35 ct (claro)","desc":"Ondulação rápida e inquieta: fácil de notar e ideal para começar."},{"name":"±15–20 ct (médio)","desc":"Pulsação nítida, como um tremolo suave por cima do som."},{"name":"±5–10 ct (fino)","desc":"Ondas lentas e preguiçosas: a zona de precisão de coros, orquestras e estúdios."},{"name":"0 ct (encaixado)","desc":"Brilho calmo e ressonância aberta: a nota “encaixa” no lugar."}],"sec2BtnFast":"▶ Ondulação rápida (+30 ct)","sec2BtnSlow":"▶ Ondas lentas (+10 ct)","sec2BtnLocked":"▶ Encaixado (0 ct)","sec3Tag":"3. Afinação pura e temperamento igual","sec3Chip":"Por que 5 : 4 se encaixa","sec3Title":"No acorde, “afinado” soa diferente do piano","sec3Lead":"O piano usa o <strong>temperamento igual</strong> (cada semitom tem exatamente 100 cents), para que as 24 tonalidades funcionem igualmente bem. Vozes, cordas e sopros podem ajustar cada nota ao vivo e afinar acordes em <strong>afinação pura</strong>, de modo que os harmônicos se alinhem sem batimentos:","sec3Ratios":[{"name":"Oitava (2 : 1)","offset":"0 ct","desc":"Idêntica nos dois sistemas: totalmente calma, aberta e sem atrito."},{"name":"Quinta justa pura (3 : 2)","offset":"+2 ct","desc":"Só 2 cents minúsculos maior que no piano: a espinha dorsal estável de qualquer conjunto."},{"name":"Terça maior (5 : 4)","offset":"−14 ct","desc":"Bem mais baixa que no piano! No acorde maior, esse leve relaxamento cria o encaixe quente e luminoso."},{"name":"Terça menor (6 : 5)","offset":"+16 ct","desc":"Bem mais alta que no piano: dá aos acordes menores uma calma clara em vez de uma tensão turva."}],"sec3Note":"<strong>Importante para o treino:</strong> no Treino de afinação, a <em>afinação pura</em> em relação ao bordão ou ao acorde conta como “afinado”, do jeito que coros, quartetos de cordas e naipes de sopro afinam na vida real.","sec3BtnThirdEt":"▶ 3ª maior no temperamento igual (+14 ct)","sec3BtnThirdJust":"▶ 3ª maior pura (5 : 4)","sec3BtnChordCompare":"▶ Acorde maior: temperado → puro","sec4Tag":"4. Afinação conforme o contexto","sec4Chip":"Harmonia e melodia","sec4Title":"A mesma nota pede ajustes finos diferentes conforme o seu papel","sec4Lead":"Afinar bem nunca é algo rígido. Quem toca ou canta equilibra o tempo todo a escuta <strong>vertical</strong> (do acorde) e a <strong>horizontal</strong> (da melodia):","sec4Items":["<strong>Terças do acorde (vertical):</strong> em acordes sustentados, relaxe um pouco as terças maiores (−14 ct) e eleve de leve as terças menores (+16 ct), até a ondulação sumir.","<strong>Sensíveis (horizontal):</strong> em linhas melódicas, a sensível (por exemplo, Si indo para Dó) costuma ficar um pouquinho mais alta, inclinada para a nota de chegada, para aumentar a atração.","<strong>Fundamental &amp; quinta como âncoras:</strong> o baixo e a quinta formam o chão harmônico. Quando estão firmes, as terças e sextas se encaixam quase sozinhas.","<strong>Volume &amp; registro:</strong> crescendos e notas agudas facilmente puxam vozes e instrumentos para cima. Mantenha o corpo solto e ouça para baixo, na direção do baixo."],"sec4BtnChordSharp":"▶ Acorde maior: 3ª alta demais (+18 ct acima da pura)","sec4BtnChordJust":"▶ Acorde maior: afinação pura","sec4BtnMinorJust":"▶ Acorde menor: afinação pura","sec5Tag":"5. Armadilhas típicas na prática","sec5Chip":"Voz, cordas, sopros","sec5Title":"O que cada instrumento precisa observar","sec5Lead":"Cada instrumento tem suas manias de afinação. Quem as conhece corrige de ouvido em uma fração de segundo:","sec5Tips":[{"name":"Canto &amp; coro","desc":"Frases descendentes e notas longas sustentadas tendem a cair. Já nas terças maiores finais, mantenha a nota relaxada em vez de empurrá-la para cima."},{"name":"Cordas (violino, violoncelo …)","desc":"Use as cordas soltas como referência de quintas puras e ouça por dentro a nota de chegada antes de mudar de posição."},{"name":"Sopros (madeiras &amp; metais)","desc":"Embocadura, coluna de ar e temperatura da sala deslocam certas notas. Praticar escalas sobre um bordão cria um reflexo automático de correção."},{"name":"Violão, guitarra &amp; trastes","desc":"Apertar demais ou puxar a corda para o lado deixa a nota alta. Pressione logo atrás do traste, com o mínimo de força."}],"sec6Tag":"6. Bússola de prática para ouvidos finos","sec6Chip":"Estratégia de treino","sec6Title":"4 passos para afinar com segurança","sec6Lead":"Ouvir afinação fina não é um dom de nascença: é familiaridade treinada. Poucos minutos por dia com uma referência estável já afiam bastante o ouvido:","sec6Steps":["<strong>1. Deixe a base assentar primeiro:</strong> absorva o bordão ou o acorde por um momento antes de julgar. Procure a calma do “encaixe”, não uma altura isolada.","<strong>2. Murmure baixinho junto:</strong> na dúvida, murmure a referência e depois a nota-alvo. Muitas vezes a voz sente na hora se quer subir ou descer.","<strong>3. Use fones em volume moderado:</strong> sobretudo com ±5–15 cents, os batimentos sutis são muito mais claros nos fones do que no alto-falante minúsculo do celular.","<strong>4. Combine o bordão com o treino:</strong> toque ou cante escalas lentas sobre a ferramenta <em>Bordão e nota de referência</em>; depois afie seu julgamento do nível 1 ao 5 no <em>Treino de afinação</em>."],"sec6JumpIntervals":"Para Intervalos →","sec6JumpVocals":"Para Canto &amp; voz →","sec6JumpPhysics":"Para Física &amp; som →","sec6JumpTemperament":"Artigo: Temperamento &amp; coma →"};
const TABLATURE_REFERENCE_COPY_PT = {"sec1Tag":"1. Seis linhas, seis cordas","sec1Chip":"Corda aguda em cima","sec1Title":"Um retrato do braço do violão","sec1Lead":"A <strong>tablatura</strong>, ou <strong>tab</strong>, mostra onde colocar os dedos no violão ou na guitarra. Cada linha representa uma corda: em cima, a <strong>corda Mi aguda (e)</strong>, fina; embaixo, a <strong>corda Mi grave (E)</strong>, grossa.","sec1Memory":"<strong>Imagine assim:</strong> deite o violão no colo, com as cordas viradas para o teto. Do seu ponto de vista, a corda Mi aguda fica agora mais longe, ou seja, em cima, igual à tablatura.","sec1FigTitle":"Acorde de Dó maior: nota por nota e depois junto","sec1FigText":"Da esquerda para a direita: corda Lá (A) na casa 3, corda Ré (D) na casa 2, corda Sol (G) solta, corda Si ({h}) na casa 1, corda Mi aguda (e) solta. No fim, à direita, as cinco soam ao mesmo tempo.","sec1BtnSeq":"Uma por uma","sec1BtnAll":"Juntas","sec1Points":["As letras à esquerda são os nomes das cordas. Muitas tablaturas não as mostram.","“TAB” no começo só avisa que se trata de uma tablatura, e não de uma pauta com notas."],"sec2Tag":"2. Ler os números","sec2Chip":"Casa, não dedo","sec2Title":"Cada número é uma casa","sec2Lead":"O número mostra em qual <strong>casa</strong> pressionar a corda. As casas são os espaços entre as barrinhas de metal (trastes) do braço. Conte a partir da mão do violão, onde ficam as tarraxas.","sec2Points":["<strong>3</strong> significa: pressione na casa 3. Não diz qual dedo usar.","<strong>0</strong> significa corda solta: toque sem pressionar.","<strong>x</strong> significa abafada: você só encosta na corda, e ela faz um clique.","<strong>Lado a lado</strong> significa uma nota depois da outra, da esquerda para a direita. <strong>Um sobre o outro</strong> significa ao mesmo tempo.","Se uma linha não tem número, essa corda não é tocada."],"sec2FigTitle":"Um riff curto para acompanhar","sec2FigText":"Ele começa assim: corda Lá (A) solta duas vezes, corda Lá na casa 3, corda Ré (D) solta. No final, duas cordas soam ao mesmo tempo. O marcador mostra onde você está.","sec2Btn":"Ouvir o riff","sec3Tag":"3. Tablatura, diagrama de acorde ou partitura?","sec3Chip":"Três formas de escrever","sec3Title":"O mesmo acorde de Lá menor, três vezes","sec3Lead":"Aqui, a tablatura e a partitura mostram o acorde nota por nota. O diagrama mostra tudo de uma vez.","sec3Btn":"Ouvir","sec3TabTitle":"Tablatura","sec3TabText":"<strong>Mostra</strong> corda, casa e ordem. <strong>Falta:</strong> o nome das notas e, muitas vezes, o ritmo.","sec3GripTitle":"Diagrama de acorde","sec3GripLabel":"Diagrama de Lá menor, a partir da corda Mi grave: não tocar, solta, casa 2, casa 2, casa 1, solta","sec3GripText":"<strong>Mostra</strong> a posição completa. As cordas ficam na vertical, com a corda Mi grave à esquerda, e x significa não tocar. <strong>Falta:</strong> ordem e ritmo.","sec3NotesTitle":"Notas","sec3NotesText":"<strong>Mostra</strong> altura e duração, para qualquer instrumento. <strong>Falta:</strong> em qual corda tocar a nota.","sec3Tool":"O braço do app também mostra qualquer acorde em tablatura. É só tocar em “Em tablatura”.","sec4Tag":"4. Ritmo na tablatura","sec4Chip":"Às vezes tem, às vezes não","sec4Title":"Mesmos números, ritmo diferente","sec4Lead":"Os números dizem o que tocar, mas não quanto tempo dura. Você vai encontrar três soluções:","sec4Points":["<strong>Sem ritmo:</strong> muitas tablaturas da internet são assim. O espaço entre os números é, no máximo, uma pista.","<strong>Hastes na tablatura:</strong> traços e barras de ligação ficam junto aos números ou abaixo das linhas.","<strong>Partitura em cima:</strong> a pauta mostra o ritmo, e a tablatura mostra onde tocar."],"sec4LegendTitle":"Como o Lauscher escreve","sec4LegendText":"Da esquerda para a direita: <strong>semínima</strong> com haste, duas <strong>colcheias</strong> com barra de ligação, <strong>mínima</strong> com círculo e haste, <strong>semibreve</strong> com círculo e sem haste. Não existe regra fixa, e outros livros escrevem de outro jeito.","sec4ATitle":"Ritmo A","sec4AText":"Duas semínimas, duas colcheias, uma semínima.","sec4ABtn":"Ouvir o ritmo A","sec4BTitle":"Ritmo B","sec4BText":"Quatro colcheias e depois uma mínima.","sec4BBtn":"Ouvir o ritmo B","sec4Tip":"<strong>Dica:</strong> ouça primeiro, toque depois. Quando o som já está no ouvido, a tablatura só precisa mostrar onde ele fica.","sec4Article":"Artigo: Esta tablatura está certa? →","sec5Tag":"5. Sinais da tablatura","sec5Chip":"No papel e na internet","sec5Title":"Como uma nota é tocada","sec5Lead":"Sinais junto aos números indicam a técnica. A imagem mostra o sinal impresso, e ao lado do nome você vê como as tablaturas da internet o escrevem.","sec5Hammer":"Toque só a primeira nota. Para a segunda, martele um dedo na corda.","sec5Pull":"Toque só a primeira nota. Depois puxe o dedo da corda, e a nota mais grave soa.","sec5Slide":"O dedo desliza pela corda até o próximo número, para cima ou para baixo.","sec5Bend":"Empurre a corda para o lado até a nota subir. ½ significa um semitom mais agudo.","sec5Vibrato":"O dedo que pressiona balança um pouco a corda, e a nota ondula.","sec5Palm":"O lado da mão que toca descansa de leve sobre as cordas, junto ao cavalete. O som fica curto e abafado.","sec5MuteName":"Nota abafada","sec5Mute":"A mão do braço só encosta na corda. Você ouve um clique, não uma nota clara.","sec5Note":"As tablaturas da internet não seguem um padrão único. Muitas vezes há uma legenda dos sinais no começo ou no fim.","sec6Tag":"6. Afinação e capotraste","sec6Chip":"Costuma estar no começo","sec6Title":"Primeiro afinar, depois tocar","sec6Lead":"Se não houver nenhuma indicação, vale a <strong>afinação padrão</strong>, do grave para o agudo: E A D G {h} e (Mi, Lá, Ré, Sol, Si, Mi). Outra afinação ou um capotraste costumam ser indicados no começo da tablatura.","sec6FigTitle":"Drop D","sec6FigText":"A corda Mi grave é afinada um tom abaixo, em Ré. Assim, dá para tocar acordes cheios de força nas três cordas mais graves com um dedo só.","sec6Points":["<strong>Com capotraste,</strong> os números contam a partir dele: 0 é a corda a partir do capotraste, 2 é a segunda casa depois dele.","Com o capotraste na casa 2, tudo soa dois semitons mais agudo. Os números continuam os mesmos."],"sec7Tag":"7. Baixo e outros instrumentos","sec7Chip":"Linhas = cordas","sec7Title":"Quatro cordas, quatro linhas","sec7Lead":"Muitos instrumentos de cordas dedilhadas usam tablatura, geralmente com uma linha por corda. A do <strong>baixo</strong> tem quatro: em cima a corda Sol (G), a mais aguda; embaixo a corda Mi (E), a mais grave.","sec7FigTitle":"Linha de baixo em Dó maior","sec7FigText":"No celular, com fones, as notas graves ficam mais fáceis de ouvir.","sec7Btn":"Ouvir a linha de baixo","sec7Points":["<strong>Ukulele:</strong> também quatro linhas, de baixo para cima G C E A (Sol, Dó, Mi, Lá). O Sol costuma ser afinado no agudo, então a linha de baixo não é a corda mais grave.","<strong>Uma oitava abaixo:</strong> violão, guitarra e baixo soam uma oitava abaixo do que está escrito na partitura. Para a tablatura isso não importa, porque ela mostra onde tocar."],"linkTitle":"Tablaturas para violão, guitarra e baixo","linkText":"Além da partitura, existe a tablatura: as linhas representam as cordas, e os números, as casas.","linkBtn":"Teoria: Tablatura →"};
const SOLFEGE_STEPS_PT = [{"syllable":"Do","degree":"1º grau (tônica)","semitones":0,"resolvePath":[0],"resolveDesc":"Já repousa em casa, na tônica (Do se repete para confirmar a estabilidade)","color":"sage","character":"Firme como rocha, em paz, chegada em casa","desc":"Todos os outros graus tiram sua tensão apenas da relação com Do. Quando a melodia pousa em Do, o ouvido solta o ar."},{"syllable":"Re","degree":"2º grau (supertônica)","semitones":2,"resolvePath":[2,0],"resolveDesc":"Resolve descendo até a tônica: Re → Do","color":"peach","character":"Flutuante, curioso, em movimento","desc":"Re fica confortável entre Do e Mi. Uma frase que para em Re soa aberta, como uma pergunta, e se inclina naturalmente um grau abaixo, para Do."},{"syllable":"Mi","degree":"3º grau (terça maior)","semitones":4,"resolvePath":[4,2,0],"resolveDesc":"Desce suavemente pela escala: Mi → Re → Do","color":"sage","character":"Quente, luminoso, consolador, estável","desc":"Mi define o caráter maior da tonalidade. No caminho de casa, desliza em paz por Re até a tônica Do."},{"syllable":"Fa","degree":"4º grau (subdominante)","semitones":5,"resolvePath":[5,4,2,0],"resolveDesc":"Resolve descendo até a tônica: Fa → Mi → Re → Do","color":"peach","character":"Pesado, sério, puxado para baixo","desc":"Fa fica só um semitom acima de Mi! Esse passo estreito cria uma forte gravidade para baixo: Fa cai primeiro em Mi e volta para casa por Re até Do."},{"syllable":"Sol","degree":"5º grau (dominante)","semitones":7,"resolvePath":[7,9,11,12],"resolveDesc":"Sobe até a tônica aguda: Sol → La → Ti → Do","color":"sage","character":"Radiante, aberto, forte, segunda âncora","desc":"A partir de Sol, a metade superior da oitava sobe até o Do agudo (Sol → La → Ti → Do)."},{"syllable":"La","degree":"6º grau (tônica da relativa menor)","semitones":9,"resolvePath":[9,11,12],"resolveDesc":"Sobe até a tônica aguda: La → Ti → Do","color":"lilac","character":"Lírico, terno, levemente agridoce","desc":"La é também a tônica da relativa menor. Na escuta funcional em maior, La sobe pela sensível Ti até o luminoso Do agudo."},{"syllable":"Ti","degree":"7º grau (sensível)","semitones":11,"resolvePath":[11,12],"resolveDesc":"Resolução direta da sensível para cima: Ti → Do","color":"peach","character":"Magnético, urgente, ansiando por subir","desc":"Ti se inclina só um semitom abaixo do Do agudo. Nenhuma outra nota da escala pede resolução com tanta intensidade quanto Ti → Do!"}];
const SOLFEGE_STEPS_MINOR_PT = [{"syllable":"Do","degree":"1º grau (tônica)","semitones":0,"resolvePath":[0],"resolveDesc":"Já repousa na tônica menor (Do se repete para confirmar a estabilidade)","color":"sage","character":"Casa séria, ponto de repouso escuro","desc":"Também em menor, Do é a tônica à qual tudo volta. A tríade menor Do – Me – Sol pinta essa casa com cores mais escuras e sérias que em maior."},{"syllable":"Re","degree":"2º grau (supertônica)","semitones":2,"resolvePath":[2,0],"resolveDesc":"Resolve descendo até a tônica: Re → Do","color":"peach","character":"Inquieto, à procura, como um suspiro","desc":"Re fica um tom acima de Do. Como o Me, mais baixo que o Mi, está logo acima, Re soa mais apertado e inquieto em menor e desce de volta para Do."},{"syllable":"Me","degree":"♭3º grau (terça menor)","semitones":3,"resolvePath":[3,2,0],"resolveDesc":"Desce pela escala: Me → Re → Do","color":"lilac","character":"Melancólico, escuro e quente, pensativo","desc":"Me é a terça menor, que faz a tonalidade ser menor: exatamente um semitom abaixo do Mi em maior. Essa única nota dá a todo o som uma cor triste ou pensativa."},{"syllable":"Fa","degree":"4º grau (subdominante)","semitones":5,"resolvePath":[5,3,2,0],"resolveDesc":"Resolve descendo até a tônica: Fa → Me → Re → Do","color":"peach","character":"Pesado, lamentoso, puxado para baixo","desc":"Em menor, Fa fica um tom acima de Me. Ele sustenta a subdominante menor (iv) e desce por Me e Re de volta a Do."},{"syllable":"Sol","degree":"5º grau (dominante)","semitones":7,"resolvePath":[7,8,10,12],"resolveDesc":"Sobe até a tônica aguda: Sol → Le → Te → Do","color":"sage","character":"Estável, aberto, segunda âncora","desc":"A quinta é igual em maior e menor. De Sol, a linha sobe pela metade superior da escala menor até o Do agudo."},{"syllable":"Le","degree":"♭6º grau (sexta menor)","semitones":8,"resolvePath":[8,10,12],"resolveDesc":"Sobe até a tônica aguda: Le → Te → Do","color":"lilac","character":"Saudoso, dolorido, dramático","desc":"Le fica só um semitom acima de Sol e por isso puxa com força de volta para baixo (Le → Sol), típico de melodias menores lamentosas. Aqui você ouve o caminho para cima, por Te, até o Do agudo."},{"syllable":"Te","degree":"♭7º grau (sétima menor)","semitones":10,"resolvePath":[10,12],"resolveDesc":"Resolve subindo para a tônica aguda: Te → Do","color":"peach","character":"Suave, modal, sem a pressão da sensível","desc":"Te fica um tom abaixo do Do agudo e por isso empurra bem menos que o Ti em maior. Para um final forte, a menor harmônica eleva esse grau de novo a Ti: você o ouve no acorde V maior da cadência."}];
const KNOWLEDGE_ARTICLES_PT = [{"id":"art-why-ear-training","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 8.5a6 6 0 1 1 11.4 2.5c-.6 1.3-1.4 1.9-1.9 3.1-.4 1-.5 2.4-1.7 3.2A2.5 2.5 0 0 1 10 15\"/><path d=\"M10.5 8.5a2.2 2.2 0 0 1 4 1.2c0 .9-.6 1.4-1 2.2\"/><path d=\"M19.5 6.5a8 8 0 0 1 0 7\"/></svg>","badgeClass":"badge-sage","title":"Por que treinar a percepção musical?","subtitle":"O que o ouvido treinado proporciona, para quem é e como começar","tag":"Fundamentos e motivação","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Por que treinar o ouvido?</span>
        <h2>A ponte entre a sua imaginação e a sua música</h2>
        <p class="article-lead">
          Você talvez conheça a sensação: tem uma melodia marcante na cabeça ou ouve sua música favorita, mas no instrumento procura as notas certas às cegas. O <strong>treino auditivo</strong> liga esses dois mundos, para que padrões, tensão harmônica e groove façam sentido na hora, só pelo som.
        </p>

        <h3>Que habilidades concretas o treino auditivo dá?</h3>
        <ul class="article-steps-list">
          <li><strong>Tirar melodias &amp; músicas de ouvido mais rápido:</strong> em vez de adivinhar nota por nota, você reconhece saltos (<em>“É uma quinta justa para cima!”</em>) e progressões conhecidas (<em>“É I–V–vi–IV!”</em>).</li>
          <li><strong>Tocar com mais liberdade, improvisar &amp; compor:</strong> quando você reconhece como soa uma subdominante, uma sensível ou uma síncope, tocar em grupo, compor e arranjar na DAW flui direto das suas ideias.</li>
          <li><strong>Mais afinação &amp; mais entrosamento:</strong> você percebe mais cedo se está mesmo afinado, como duas vozes se misturam e onde está o pocket da banda.</li>
          <li><strong>Ouvir partituras &amp; cifras por dentro:</strong> cifras deixam de ser só tinta no papel, e você ouve o que vem antes de tocar uma única tecla.</li>
        </ul>

        <h3>Para quem é este treino?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Iniciantes &amp; curiosos (a partir de 8 anos)</h5>
            <p>Não é preciso ter anos de aula nem ler partitura com fluência. Você aprende ouvindo com curiosidade e comparando direto, e desenvolve intuição musical de verdade desde o primeiro dia.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Quem toca &amp; quem canta</h5>
            <p>Ideal para quem toca violão, piano ou sopro, ou canta, e quer depender menos da partitura e se integrar melhor à harmonia da banda ou do coro.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Compositores, beatmakers &amp; produtores</h5>
            <p>Afia o ouvido na DAW para loops de acordes, movimento do baixo, grooves de bateria e equilíbrio de frequências entre bumbo, caixa e percussão.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Nível avançado &amp; preparação para provas</h5>
            <p>Avance até substituições tritonais, todos os intervalos cromáticos, compassos irregulares, faixas de EQ precisas em ruído rosa e mudanças de tonalidade no solfejo.</p>
          </div>
        </div>

        <h3>O maior mito: é preciso ter “ouvido absoluto”?</h3>
        <p>
          <strong>De jeito nenhum!</strong> O ouvido absoluto (dar nome a uma nota isolada, sem contexto) é raro e quase não faz falta no dia a dia musical. Quase toda música de verdade vive do <strong>ouvido relativo</strong>: como notas e acordes se comportam <em>uns em relação aos outros</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Prova imediata: seu ouvido já entende o contexto</h4>
          <p>Em Dó maior ou em Fá maior, assim que a tonalidade está clara, o ouvido sente naturalmente o impulso da dominante (<strong>V</strong>) e o alívio de voltar para casa, na tônica (<strong>I</strong>):</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Ouvir a cadência autêntica (I – IV – V7 – I)</button>
        </div>

        <h3>Como melhorar sempre (o hábito de 10 minutos)</h3>
        <ul class="article-steps-list">
          <li><strong>Pouco e com frequência:</strong> 5 a 10 minutos concentrados quatro vezes por semana valem mais que uma maratona de duas horas no domingo.</li>
          <li><strong>Use o corpo:</strong> murmure baixinho a nota procurada, marque o pulso com o pé e, depois de um erro, compare <strong>Sua resposta</strong> com <strong>Solução</strong>.</li>
          <li><strong>Curiosidade em vez de pressão:</strong> cada resposta errada ensina tanto quanto um acerto. É a comparação direta que treina o ouvido.</li>
        </ul>
      </div>
    `},{"id":"art-talking-about-music","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z\"/><path d=\"M9.5 10v3\"/><path d=\"M12.5 8.5v6\"/><path d=\"M15.5 10.5v2\"/></svg>","badgeClass":"badge-peach","title":"Como se fala sobre música?","subtitle":"Compartilhar sensações, imagens e impressões com palavras simples, sem saber teoria","tag":"Escuta e conversa","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Percepção &amp; expressão</span>
        <h2>Falar de música sem notas, acordes ou jargão</h2>
        <p class="article-lead">
          Uma música mexe com você, deixa você em alerta ou pinta uma cena na sua cabeça. Mas, quando alguém pergunta <em>“E aí, o que achou?”</em>, só sai um <em>“legalzinha”</em> ou <em>“não é muito a minha praia”</em>. Por que é tão difícil pôr a experiência musical em palavras? E como fazer isso com leveza?
        </p>

        <p>
          Muita gente se cala porque acha que precisa saber nomes de notas, termos de teoria ou detalhes de instrumentos para participar da conversa. Não precisa. Entre amigos, na aula ou no ensaio, uma boa conversa raramente depende do <strong>porquê</strong> técnico. O que conta é o <strong>quê</strong>: o que chega ao seu ouvido? O que muda no seu corpo? Como o som evolui do começo ao fim?
        </p>

        <div class="k-song-ref">
          <strong>Bom lembrar:</strong> até regentes de orquestra e de coro, compositores de trilhas e engenheiros de som experientes trabalham todo dia com <em>imagens sensoriais e metáforas do corpo</em>. Dizer <em>“O começo parece uma neblina densa, e no meio, de repente, uma janela se abre”</em> comunica muito mais que termos técnicos secos.
        </div>

        <h3>1. A virada de ouro: do julgamento à percepção</h3>
        <p>
          Veredictos como <em>“chata”</em>, <em>“estranha”</em> ou <em>“incrível”</em> encerram a conversa, porque não contam à outra pessoa o que de fato chegou até você. Já compartilhar uma <strong>percepção</strong> abre a porta. Esta ponte simples de 3 passos funciona em qualquer lugar:
        </p>
        <ul class="article-steps-list">
          <li><strong>Onde na música?</strong> Marque o momento: <em>“Logo no começo”</em>, <em>“Quando cresce no meio”</em>, <em>“Pouco antes do fim”</em> ou <em>“Naquela queda repentina.”</em></li>
          <li><strong>O que me toca ali?</strong> Fale com calma, a partir da sua experiência: <em>“Para mim, parece…”</em>, <em>“Meu ouvido percebe…”</em>, <em>“Bem ali, sinto uma atração…”</em></li>
          <li><strong>Que imagem do dia a dia combina?</strong> Pegue emprestadas palavras de espaço, luz, toque ou movimento: <em>“apertado”</em>, <em>“quente”</em>, <em>“apressado”</em>, <em>“como enfim soltar o ar.”</em></li>
        </ul>

        <h3>2. Seis dimensões da escuta no dia a dia</h3>
        <p>
          Você não precisa de um glossário grosso. Quase tudo o que se sente ao ouvir cabe em seis áreas sensoriais que todo mundo entende por instinto:
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>A. Clima &amp; tom emocional</h5>
            <p>Vá um pouco além de “alegre ou triste”: a música soa <em>consoladora, nostálgica, saudosa, orgulhosa, brincalhona, inquieta, frágil, solene, irônica, serena, reconciliada</em> ou <em>agridoce</em>? Dar nome a sentimentos misturados faz maravilhas: <em>“Clara por fora, mas cansada por baixo.”</em></p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>B. Espaço, proximidade &amp; densidade</h5>
            <p>O momento parece lotado ou íntimo? Contrastes úteis: <em>estreito, cheio, pesado, apertado, denso</em> ou <em>amplo, arejado, transparente, vazio, delicado</em>; ou ainda <em>um sussurro junto ao ouvido</em> ou <em>distante, ecoando em uma sala enorme</em>.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>C. Cor, temperatura &amp; textura</h5>
            <p>Imagine tocar ou ver o som: ele é <em>quente, dourado, aveludado, fosco, terroso, esfumaçado, macio</em> ou <em>frio, vítreo, prateado, claro, ofuscante, afiado, granulado, quebradiço, metálico</em>? O peso também ajuda: <em>firme como pedra</em> ou <em>leve como pena</em>.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>D. Movimento, energia &amp; impulso</h5>
            <p>Perceba como o seu corpo quer reagir: <em>avançando, saltitando, arrastando, tropeçando, balançando, girando, sem fôlego, relaxado, hesitante</em>. Pergunte: <em>a música me empurra para a frente, me embala ou para o tempo?</em></p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>E. Arco, tensão &amp; respiração</h5>
            <p>A música conta uma pequena história: <em>ganhar impulso, esperar, o ponto de virada, o alívio repentino, o recuo, o eco que fica, uma pergunta sem resposta, a volta para casa</em>. Frases como <em>“Ali eu prendo a respiração”</em> ou <em>“o peso vai embora”</em> sempre são entendidas.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>F. Como as vozes interagem</h5>
            <p>Mesmo sem dar nome aos instrumentos, dá para descrever papéis: <em>“Uma linha dá um passo à frente e fala, enquanto o resto forma uma almofada macia”</em>, <em>“como jogar uma bola de um para o outro”</em>, <em>“andando como um só bloco”</em> ou <em>“cada um falando para um lado.”</em></p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Teste sonoro: ouça palavras contrastantes</h4>
          <p>Esqueça a teoria por dez segundos e só observe qual <strong>sensação do dia a dia</strong> aparece em cada par:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-dense">▶ Apertado &amp; cheio</button>
            <button class="btn-tool" data-play-custom="talk-open">▶ Amplo &amp; arejado</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-warm">▶ Quente &amp; macio</button>
            <button class="btn-tool" data-play-custom="talk-sharp">▶ Claro &amp; pontudo</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-drive">▶ Empurrando para a frente</button>
            <button class="btn-tool" data-play-custom="talk-float">▶ Flutuando &amp; parado</button>
          </div>
        </div>

        <h3>3. O que faz a conversa fluir e o que a trava</h3>
        <p>
          Certos hábitos travam a conversa sobre música ou geram mal-entendidos, sobretudo entre pessoas com experiências diferentes.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Trava a conversa</h5>
            <p><strong>Rótulos vazios:</strong> “Boa / ruim / barata / profissional / sem musicalidade.” Eles julgam e deixam os outros sem saber o que você realmente ouviu.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Claro &amp; convidativo</h5>
            <p><strong>Descreva a mudança:</strong> “O começo suave me puxou logo para dentro, mas no meio passou a soar um pouco apressado e estridente para mim.”</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Termos técnicos no chute</h5>
            <p>Usar palavras como “errado”, “atonal”, “clipando” ou “dinâmico demais” quando você quer dizer “tem um atrito forte”, “soa áspero demais” ou “falta calor”. Para profissionais, esses termos costumam ter um sentido técnico exato.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Imagens sinceras do dia a dia</h5>
            <p>Seja natural: “Não sei o termo técnico, mas ali parece que duas arestas se esfregam e depois amolecem de novo.”</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Ataques pessoais &amp; clichês</h5>
            <p>“Zero sentimento” ou “Parece música de elevador / pura coisa comercial.” Rotular pessoas ou gêneros acaba com a curiosidade na hora.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Dê nome à textura &amp; ao contraste</h5>
            <p>“Para mim, o trecho flui tão liso e uniforme que sinto falta de uma pequena surpresa ou aspereza em que me segurar.”</p>
          </div>
        </div>

        <h3>4. Tradutor de frases: do “meio que…” à clareza viva</h3>
        <p>
          Muitas vezes falta só uma imagem concreta para transformar uma impressão vaga em algo que todo mundo entende:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Em vez de: “Soa meio estranho / torto.”</strong>
              <span>Tente: “Ali algo me incomoda, como um atrito: inquieto, quase como perder o equilíbrio por um instante.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Em vez de: “Que coisa chata.”</strong>
              <span>Tente: “Fica muito tempo no mesmo espaço emocional; eu espero uma faísca ou uma mudança.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Em vez de: “Demais!”</strong>
              <span>Tente: “Essa passagem se abre tanto que parece que enfim saí ao ar livre.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Em vez de: “Está meio rápido demais.”</strong>
              <span>Tente: “Para mim, as coisas se amontoam ali. Parece apressado, mesmo com o pulso constante.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Em vez de: “Alto demais / irritante!”</strong>
              <span>Tente: “No trecho forte, tudo se aperta e soa claro e cortante no meu ouvido.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Em vez de: “É só música triste.”</strong>
              <span>Tente: “Não é trágica: é mais quieta, pensativa e suavemente consoladora, como o cair da tarde.”</span>
            </div>
          </div>
        </div>

        <h3>5. Dicas para cada situação</h3>
        <ul class="article-steps-list">
          <li><strong>Depois de um show ou ouvindo com amigos:</strong> troque <em>“Você gostou?”</em> por convites mais calorosos, como <em>“Que momento ficou com você?”</em>, <em>“Que clima ou cena de filme combina com essa música?”</em> ou <em>“Onde ela pegou você, e onde você se distraiu?”</em></li>
          <li><strong>No coro, na banda ou na aula:</strong> diga primeiro o que já funciona e só depois peça mudanças (<em>“O começo soa lindo, quieto e íntimo. Na volta, eu queria ainda mais brilho e leveza”</em>). E, como aluno ou aluna, não tenha medo de dizer <em>“Ali me parece apertado / pesado / apressado”</em>. Bons professores traduzem essa pista sensorial direto em uma ajuda prática.</li>
          <li><strong>Quando duas pessoas ouvem coisas totalmente diferentes:</strong> onde você sente <em>paz</em>, outra pessoa pode ouvir <em>solidão</em>. Lembranças, humor e história pessoal sempre ouvem junto com o ouvido. Comparar essas impressões sinceras é o que torna rica a conversa sobre música.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Cola de bolso (4 perguntas simples para qualquer lugar)</h4>
          <p>Quando faltarem palavras, escolha só <strong>uma</strong> destas quatro lentes:</p>
          <ul class="article-steps-list">
            <li><strong>Cor &amp; clima:</strong> quente, macio e escuro, ou claro, frio e nítido?</li>
            <li><strong>Espaço:</strong> apertado e bem perto, ou amplo, aberto e arejado?</li>
            <li><strong>Movimento:</strong> empurrando, balançando, tropeçando, ou flutuando parado?</li>
            <li><strong>Ponto de virada:</strong> qual momento muda o sentimento da música?</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-musical-form","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-melody",{size:24}):"","badgeClass":"badge-sage","title":"Forma musical","subtitle":"Ouça como as partes se encaixam na forma binária, ternária, no rondó e nas variações","tag":"Ouvir a forma","extraCopy":{"sentence":["A sentença toma impulso","Uma sentença pode começar com as mesmas três notas. Na música, ela é um jeito de construir uma melodia. A ideia é repetida logo em seguida, muitas vezes em outra altura. Depois, os blocos ficam mais curtos e avançam para a cadência. O período pergunta e responde, a sentença corre para um objetivo.","▶ Ouvir a sentença"],"strophic":["Canção estrófica","Cada estrofe traz uma letra nova, mas a música continua a mesma. Depois de uma estrofe, você já consegue cantar junto. Muitas canções populares são assim, e também “Heidenröslein”, de Schubert."],"through":["Composição contínua","Aqui, cada parte ganha sua própria música. Assim, uma canção pode seguir a história passo a passo, como em “Erlkönig”, de Schubert. Ali, o piano pulsante mantém tudo unido. Em cada divisão, pergunte: volta algo conhecido?"],"bar":["Forma bar (AAB)","Duas partes iguais, chamadas Stollen, levam a uma terceira nova, o Abgesang. Os Minnesänger alemães construíam assim suas estrofes, e mais tarde muitos corais, como “Wachet auf, ruft uns die Stimme”. Diferente de AABA, aqui a música termina com B."],"blues":["Blues de doze compassos","Muitas estrofes de blues também seguem AAB, aqui como três linhas de quatro compassos. A primeira linha é repetida, a terceira responde. Por baixo, os acordes circulam entre o primeiro, o quarto e o quinto graus: I, IV e V. Ouça o começo de cada linha. A segunda começa no IV, a terceira no V."],"aaba":["Forma canção AABA","Muitos standards de jazz seguem esse plano, e também “Yesterday”, dos Beatles. O tema A vem duas vezes, até ficar no ouvido. Depois, a ponte B traz algo novo e deixa o final em aberto. Murmure o que deveria vir antes de o A voltar. Muitas vezes, cada parte dura oito compassos. Aqui são só dois."],"verseChorus":"Músicas de pop e rock costumam alternar estrofe e refrão. Cada estrofe tem letra nova, enquanto o refrão volta com as mesmas palavras. Veja aqui como introdução, pré-refrão e ponte se encaixam:","sonataKey":"Aqui está um movimento inteiro em miniatura. 1 é o tema principal, 2 é o tema secundário e a seta é a transição. 1′ é o tema principal transformado.","sonataCompare":"A nota longa no tema principal é Dó, a nota de casa. Ouça a exposição e a recapitulação uma após a outra e murmure essa nota no fim de cada uma. Na exposição, o tema secundário termina em outra nota, Sol. Na recapitulação, você reencontra o seu Dó, uma oitava abaixo."},"render":() => renderMusicalFormArticle({
      heading: "Quando o começo volta?",
      lead: "A forma musical é o jeito como as partes de uma obra se encaixam. Murmure o começo e depois procure repetição, variação e contraste. O que volta exatamente como você lembra? O que muda? O que soa totalmente novo?",
      periodTitle: "Do motivo ao período",
      period: "Um motivo é uma ideia curta e marcante. Vários motivos podem formar uma frase, que dá para cantar em uma só respiração. Ouça as mesmas três notas no começo de cada metade deste período. O antecedente deixa uma pergunta no ar. O consequente responde com uma cadência mais forte.",
      periodPlay: "▶ Ouvir pergunta e resposta",
      letters: "Para partes maiores, usamos letras. A primeira é A. Se ela volta sem mudança, escreva A de novo. Uma volta modificada é A′, e uma parte nova é B. Nestas miniaturas, cada parte dura dois compassos.",
      binary: ["Forma binária", "A sobe em dois saltos e volta à nota inicial. B começa no agudo e desce em três notas mais longas. Aqui a música termina com B."],
      ternary: ["Forma ternária", "O começo é o mesmo. Quando B terminar, murmure as primeiras notas de A. Desta vez, a parte inicial volta inteira e emoldura o meio."],
      rondo: ["Rondó", "A volta sempre, como refrão. Episódios diferentes se alternam com ele. Você reconhece o C pelas três repetições rápidas de uma nota grave?"],
      variations: ["Tema e variações", "O tema A continua audível em cada variação. Em A′, só o ritmo muda. Em A″, notas extras preenchem os saltos. Preste atenção na primeira e na última nota."],
      sonataTitle: "Forma sonata",
      sonata: "Uma sonata pode ter vários movimentos. A forma sonata descreve a construção de um único movimento. Observe em qual tonalidade um tema conhecido retorna.",
      stages: [
        ["Exposição", "O tema principal pode começar em Dó maior. Uma transição leva ao tema secundário, aqui em Sol maior."],
        ["Desenvolvimento", "Um motivo curto passeia por várias tonalidades. Talvez você o reconheça só pelo ritmo."],
        ["Recapitulação", "O tema principal retorna. Agora o tema secundário também está na tonalidade principal, Dó maior. Uma coda pode encerrar o movimento."]
      ],
      tipTitle: "Mapeie uma música de ouvido",
      tip: "Escreva uma sequência de letras para uma música de que você gosta. Na primeira escuta, marque os limites nas pausas ou cadências fortes. Ouça de novo e verifique se cada limite traz música nova. Se na estrofe seguinte a letra muda, mas a melodia continua igual, mantenha a mesma letra no seu esquema.",
      more: "Melodia e forma da canção"
    })},{"id":"art-music-history","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("nav-knowledge",{size:24}):"","badgeClass":"badge-lilac","title":"História da música e períodos","subtitle":"Sete paradas da Idade Média até hoje, com exemplos para ouvir e obras para descobrir","tag":"Ouvir e aprender","render":() => renderMusicHistoryArticle({
      heading: "Quantas vozes você ouve?",
      lead: "Toque os dois primeiros exemplos em seguida. A melodia é a mesma. O que muda quando entra uma segunda voz?",
      examples: "As datas são uma orientação aproximada para a música de concerto ocidental. Os estilos se sobrepõem. Os botões tocam exemplos curtos escritos para este artigo. As obras listadas são sugestões para continuar ouvindo.",
      since: "Desde 1945",
      listen: "Para ouvir",
      medieval: ["Idade Média", "Hildegard de Bingen escreveu cantos para o culto em seu mosteiro. Mesmo quando muitas pessoas cantam juntas, ouve-se uma única linha melódica. Isso é monofonia. Na Idade Média também surgiu música com várias vozes independentes.", "Uma melodia"],
      renaissance: ["Renascimento", "A impressão de partituras fez as obras viajarem longe. Nos motetos de Josquin des Prez, as vozes retomam ideias umas das outras. Ouça como a voz grave ecoa o começo da aguda. Isso é imitação.", "Duas vozes"],
      baroque: ["Barroco", "Em Veneza abriram as primeiras casas de ópera públicas. De Vivaldi a Bach, era comum compor com baixo contínuo: instrumentos como o cravo ou o alaúde tocavam acordes sobre uma linha de baixo. Aqui, uma figura curta desce grau por grau sobre o baixo. Isso é uma sequência.", "Sequência"],
      classical: ["Classicismo vienense", "Haydn, Mozart e Beethoven marcaram a vida musical de Viena. Ouça os acordes quebrados no acompanhamento. Acima deles, a melodia começa duas vezes do mesmo jeito. Qual final soa como pergunta e qual como resposta?", "Pergunta e resposta"],
      romantic: ["Romantismo", "Em salões e salas de concerto, pianistas faziam a melodia cantar. Clara Schumann e Frédéric Chopin se apresentavam ao piano. Siga a voz superior: ela desce por semitons e volta a subir no fim.", "Linha cromática"],
      modern: ["Início do modernismo", "Em Paris, a composição experimentava com timbre e ritmo. O balé A sagração da primavera, de Stravinsky, é cheio de acentos inesperados. Conte aqui oito colcheias iguais. Os acentos as agrupam em dois grupos de três e um de dois.", "Acentos 3 + 3 + 2"],
      contemporary: ["Do pós-guerra até hoje", "Música eletrônica, minimalismo e muitos outros estilos convivem. Steve Reich trabalha com padrões repetidos. Caroline Shaw mistura canto, fala e sussurros em Partita for 8 Voices. Neste exemplo, o padrão ganha uma nota a cada repetição.", "Padrão que cresce"],
      tipTitle: "Uma pista raramente basta",
      tip: "Compare o exemplo barroco com o minimalista. Os dois usam repetição. A figura passa para outra altura ou fica mais longa? Descreva o que você ouve antes de tentar situar a música em um período.",
      world: "Sistemas musicais do mundo"
    })},{"id":"art-musical-genres","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-ensembles",{size:24}):"","badgeClass":"badge-peach","title":"Gêneros musicais","subtitle":"Da sonata ao réquiem. Quem faz a música e em que ocasião?","tag":"Ouvir e aprender","render":() => renderMusicalGenresArticle({
      heading: "O que os instrumentos revelam?",
      lead: "Um violino e um piano tocam juntos. Isso faz da obra uma sonata? A formação dá a primeira pista. A ocasião, o texto e a construção também ajudam a identificar o gênero, ou seja, o tipo de obra.",
      exampleTitle: "Uma obra, três perguntas",
      example: "O que é a Quinta de Beethoven? Uma sinfonia: esse é o gênero. Como é construído o primeiro movimento? Em forma sonata. A que período pertence? Ao Classicismo vienense.",
      demos: "Os botões tocam exemplos curtos escritos para este artigo. As recomendações são obras completas para você explorar à parte.",
      listen: "Para ouvir",
      instruments: "Quem fica com a melodia?",
      sonata: ["Sonata", "Uma sonata costuma ter vários movimentos. Pode ser escrita para um instrumento sozinho ou para dois. Aqui o piano responde ao violino. Eles terminam juntos.", "Violino e piano"],
      quartet: ["Quarteto de cordas", "O nome vale para o grupo e para uma obra escrita para ele. Dois violinos, uma viola e um violoncelo tocam cada um a sua parte. Conte as entradas, do instrumento mais grave ao mais agudo.", "Quatro entradas"],
      symphony: ["Sinfonia", "Uma sinfonia é uma obra para orquestra, geralmente em vários movimentos. Instrumentos isolados podem se destacar por um momento. Ouça como os metais assumem a melodia das cordas.", "Orquestra"],
      concerto: ["Concerto para solista", "Um instrumento solista dialoga com a orquestra. O começo é igual ao do exemplo da sinfonia. Desta vez, um piano responde com uma passagem rápida, e depois a orquestra inteira volta. Tutti significa todos juntos.", "Solo e tutti"],
      movement: "Como a música se move?",
      march: ["Marcha", "Um passo constante move a marcha, muitas vezes em 2/4 ou 4/4. Conte um, dois durante o exemplo. A nota grave do baixo cai no um.", "Compasso binário"],
      waltz: ["Valsa", "A valsa é uma dança em compasso ternário. Aqui a melodia usa as mesmas alturas da marcha. Quantos acordes leves vêm agora depois de cada nota do baixo?", "Compasso ternário"],
      suite: ["Suíte", "Uma suíte reúne várias peças independentes. A suíte barroca costuma incluir danças como allemande, courante, sarabanda e giga. Uma suíte também pode usar música de um balé."],
      voices: "Que história a voz conta?",
      lied: ["Canção de câmara", "A canção de câmara, ou Lied em alemão, costuma pôr em música um poema para voz e piano. O piano pode pintar a cena ou comentar o texto. Aqui ele ecoa a linha vocal, cantada sem palavras.", "Voz e piano"],
      opera: ["Ópera", "Cantores interpretam personagens de um drama no palco. O recitativo costuma seguir o ritmo da fala. Na ária, um personagem pode se demorar em um sentimento."],
      oratorio: ["Oratório", "Solistas, coro e orquestra muitas vezes contam uma história bíblica, em geral sem encenação. Oratórios também têm árias e recitativos. Uma única ária raramente revela se você está ouvindo uma ópera ou um oratório."],
      texts: "Que palavras são cantadas?",
      cantata: ["Cantata", "Uma cantata costuma reunir várias partes para vozes e instrumentos. Pode ser sacra ou profana. Bach escreveu muitas cantatas de igreja para domingos e dias festivos específicos."],
      mass: ["Missa", "Uma missa põe em música textos litúrgicos como Kyrie, Gloria, Credo, Sanctus e Agnus Dei. Ouça como quatro vozes do coro passam de acorde em acorde no mesmo ritmo.", "Quatro vozes do coro"],
      requiem: ["Réquiem", "O réquiem era originalmente uma missa pelos mortos. O nome vem das palavras iniciais “Requiem aeternam”, que significam descanso eterno. Mais tarde, também se escreveram obras em memória com textos de escolha livre."],
      tipTitle: "Ouça de novo",
      tip: "Compare a sinfonia com o concerto para solista. Quem responde ao mesmo começo? Em uma obra completa, observe se esse instrumento assume o papel principal várias vezes. Um solo breve sozinho não basta para identificar um concerto.",
      more: "Orquestras e conjuntos"
    })},{"id":"art-4chords","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>","badgeClass":"badge-peach","title":"O fenômeno dos 4 acordes","subtitle":"Por que centenas de sucessos se apoiam exatamente nos mesmos quatro acordes","tag":"Cadências e pop","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Harmonia na música pop</span>
        <h2>Por que 4 acordes movem mil sucessos mundiais?</h2>
        <p class="article-lead">
          Dos Beatles (<em>Let It Be</em>) a Adele (<em>Someone Like You</em>), Green Day e Taylor Swift, uma fórmula aparece por toda parte: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Ouça a fórmula agora (em Dó maior: C – G – Am – F):</h4>
          <p>Ouça como a cor emocional muda de compasso em compasso:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Tocar a progressão pop (I – V – vi – IV)</button>
        </div>

        <h3>A psicologia desses quatro compassos</h3>
        <ul class="article-steps-list">
          <li>
            <strong>Compasso 1 – tônica (I):</strong> tudo começa claro, firme e inconfundível. Sabemos na hora onde é a casa.
          </li>
          <li>
            <strong>Compasso 2 – dominante (V):</strong> abre o horizonte e dá um impulso nítido para a frente.
          </li>
          <li>
            <strong>Compasso 3 – relativa menor (vi):</strong> aqui está a virada emocional! Em vez de voltar direto para casa, a harmonia desvia por uma <em>cadência de engano</em> e mistura uma nostalgia quente ao refrão.
          </li>
          <li>
            <strong>Compasso 4 – subdominante (IV):</strong> em vez de fechar a porta, o compasso 4 fica aberto como uma respiração funda e emenda direto no compasso 1!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>Mudar o ponto de partida</h4>
          <p>
            Muita gente que produz mantém exatamente esses quatro acordes, mas começa o loop no 3º acorde (a relativa menor: <strong>vi – IV – I – V</strong>), como o Toto no refrão de <em>Africa</em>. Na hora, o loop fica mais escuro, pensativo e dramático (como em <em>Numb</em>, do Linkin Park, ou <em>Save Tonight</em>, de Eagle-Eye Cherry):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Comparar loop com começo menor (vi – IV – I – V)</button>
        </div>
      </div>
    `},{"id":"art-gravity","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 4v7a6 6 0 0 0 12 0V4\"/><line x1=\"4\" y1=\"4\" x2=\"8\" y2=\"4\"/><line x1=\"16\" y1=\"4\" x2=\"20\" y2=\"4\"/><line x1=\"6\" y1=\"8\" x2=\"8\" y2=\"8\"/><line x1=\"16\" y1=\"8\" x2=\"18\" y2=\"8\"/></svg>","badgeClass":"badge-sage","title":"Magnetismo musical: sensível e trítono","subtitle":"Como dois semitons fazem seu cérebro pedir resolução","tag":"Tensão e resolução","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Gravidade harmônica</span>
        <h2>Por que a música nos puxa para casa como a gravidade?</h2>
        <p class="article-lead">
          Na música tonal, não ouvimos notas como pontos isolados: sentimos forças magnéticas entre elas. Dois pequenos mecanismos de semitom fazem quase todo o trabalho.
        </p>

        <h3>1. A sensível (7 → 1)</h3>
        <p>
          Na escala maior, só um semitom separa o 7º grau (<strong>Si</strong> em Dó maior) da tônica aguda (<strong>Dó</strong>). Toque a escala de Dó até Si, pare bem ali, e o ouvido praticamente exige a última nota:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Escala que para no Si (sem resolução!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Ouvir a resolução Si → Dó</button>
        </div>

        <h3>2. A resolução do trítono (V7 → I)</h3>
        <p>
          Acrescente a 7ª menor (<strong>Fá</strong>) ao acorde de dominante (Sol maior), formando <strong>G7</strong>, e de repente duas notas se chocam em um <strong>trítono</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>Si</strong> (7º grau) quer subir um semitom até <strong>Dó</strong>.</li>
          <li><strong>Fá</strong> (4º grau) quer descer um semitom até <strong>Mi</strong>.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Ouça as duas notas-guia fecharem para dentro:</h4>
          <p>Primeiro, Fá e Si soam juntas em forte tensão; depois, fecham-se sobre Mi e Dó (puro alívio):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Ouvir a resolução do trítono (Fá+Si → Mi+Dó)</button>
        </div>
      </div>
    `},{"id":"art-minor-plagal","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z\"/></svg>","badgeClass":"badge-lilac","title":"O acorde do arrepio: iv menor → I","subtitle":"Dos Beatles a Radiohead e Disney: a harmonia maior fica agridoce","tag":"Segredo de compositor","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Cor harmônica</span>
        <h2>A troca de acordes mais comovente do pop?</h2>
        <p class="article-lead">
          Imagine uma tarde ensolarada de verão (tônica maior <strong>I</strong>), uma nuvem clara que passa (subdominante <strong>IV</strong>) e, por um instante comovente, a luz fica dourada e nostálgica antes de o sol voltar.
        </p>

        <h3>O que acontece em IV → iv → I?</h3>
        <p>
          Em Dó maior, a subdominante é a <strong>tríade de Fá maior (F – A – C)</strong>. Baixe a nota do meio, <strong>Lá</strong>, um semitom, até <strong>Lá♭</strong>, e ela vira <strong>Fá menor (iv)</strong>. Esse <strong>Lá♭</strong> emprestado vem de Dó menor, a tonalidade homônima, e desliza sem emendas até o <strong>Sol</strong> em Dó maior (criando uma linha cromática aveludada: <strong>Lá → Lá♭ → Sol</strong>).
        </p>

        <div class="article-highlight-box">
          <h4>Ouça a comparação direta:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Normal: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ Truque menor: C – F – Fm – C</button>
          </div>
        </div>

        <h3>Músicas famosas com esse movimento</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles, “In My Life”</strong></li>
          <li><strong>Radiohead, “Creep”</strong> (o loop da estrofe e do refrão: G – B – C – Cm)</li>
          <li><strong>Oasis, “Don’t Look Back in Anger”</strong> (no pré-refrão)</li>
          <li><strong>Green Day, “Wake Me Up When September Ends”</strong></li>
          <li>Inúmeros <strong>finais da Disney &amp; Pixar</strong></li>
        </ul>
      </div>
    `},{"id":"art-physics-waves","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 12c2.5-6 5.5-6 8 0s5.5 6 8 0 3.5-3 4-2\"/></svg>","badgeClass":"badge-sage","title":"Consonância e dissonância: ondas sonoras que dançam","subtitle":"Das proporções simples à banda crítica e ao contexto musical","tag":"Física e acústica","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Física &amp; psicoacústica</span>
        <h2>Dissonância não é “errada”: é movimento para a frente!</h2>
        <p class="article-lead">
          No começo, muita gente acha que <strong>consonância</strong> é “bonita” e <strong>dissonância</strong> é “defeituosa”. Na verdade, elas são o yin e o yang da narrativa sonora: consonância é <em>repouso e chegada</em>, e dissonância é <em>impulso, tempero e desejo</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Teste rápido de escuta: a tensão pede alívio</h4>
          <p>Ouça primeiro a pura consonância parada e depois um atrito suspenso que se resolve com clareza em casa:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Só consonância (parada)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ Atrito → resolução</button>
          </div>
        </div>

        <h3>1. Nada de preto &amp; branco: um espectro de 4 níveis</h3>
        <p>
          Pitágoras descobriu em uma corda dividida: quanto menores os números inteiros na proporção de frequências, mais perfeitamente duas notas se fundem. A teoria divide os intervalos em quatro cores vivas:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Consonância perfeita (fusão completa)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Oitava (2:1), quinta justa (3:2) &amp; quarta justa (4:3): tão puras e encaixadas que quase se ouve um único som. Feitas para power chords, bordões e finais ressonantes.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Oitava (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ 5ª (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ 4ª (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Consonância imperfeita (quente &amp; colorida)</span>
              <span>5:4 · 6:5 · 5:3 · 8:5</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Terças e sextas maiores &amp; menores: independência suficiente para brilhar com calor maior ou menor. Curiosidade: teóricos do início da Idade Média tratavam as terças como dissonâncias, antes de o Renascimento fazer delas o coração da harmonia!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ 3ª maior (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ 3ª menor (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ 6ª maior (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. Dissonância suave (movimento &amp; soul)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">A 2ª maior e a 7ª menor acrescentam um atrito leve e móvel, essencial no blues, no R&amp;B e nos ricos acordes de sétima do jazz.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ 2ª maior (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ 7ª menor (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Dissonância forte (muita energia &amp; aspereza)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">2ª menor, 7ª maior e trítono se chocam com batimentos rápidos, como o tubarão do filme à espreita ou uma sensível que se inclina com urgência para casa.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Trítono (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ 7ª maior (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ 2ª menor (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. O que acontece biologicamente no seu ouvido?</h3>
        <ul class="article-steps-list">
          <li><strong>Banda crítica (cóclea):</strong> ao longo da membrana basilar do ouvido interno, os sensores de frequência ficam lado a lado. Quando duas notas estão a menos de cerca de 15–20% uma da outra em Hz, excitam ao mesmo tempo as mesmas células ciliadas, e surge a sensação de “aspereza”.</li>
          <li><strong>A armadilha do grave embolado (limite inferior dos intervalos):</strong> no grave profundo, as frequências ficam muito mais próximas em Hertz! Entre <code>C2</code> (65 Hz) e <code>E2</code> (82 Hz) há só 17 Hz. Por isso, uma 3ª maior normalmente “doce” cai na mesma banda crítica e soa embolada. No registro médio (<code>C4 + E4</code>, 68 Hz de distância), ela floresce com clareza.</li>
          <li><strong>Choque de harmônicos:</strong> toda nota natural traz harmônicos mais fracos. Em <code>C4 + B4</code> (7ª maior), o segundo harmônico de C4 é <code>C5</code>, que fricciona a apenas um semitom acima de <code>B4</code>!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Apertado &amp; áspero (registro grave)</h5>
            <p>Duas notas se espremem na mesma banda crítica do ouvido interno:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ 3ª maior no grave (C2+E2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ 2ª menor no grave (C2+D♭2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Aberto &amp; claro (médio / voicing amplo)</h5>
            <p>O mesmo intervalo se separa com nitidez quando sobe ou se abre:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ 3ª maior no médio (C4+E4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Intervalo composto amplo (C3+D♭5)</button>
          </div>
        </div>

        <h3>3. A mágica do contexto: do atrito ao brilho</h3>
        <p>
          Uma nota soar cortante ou linda depende tanto do contexto harmônico quanto da física pura. Toque duas notas sozinhas e depois ouça o mesmo intervalo dentro de um acorde completo:
        </p>

        <div class="article-highlight-box">
          <h4>Experimento: a 7ª maior Dó + Si (15 : 8)</h4>
          <p>Sozinhas, <strong>C4 + B4</strong> cortam com força. Coloque E4 e G4 entre elas (formando <strong>Cmaj7</strong>), e o ouvido percebe um apoio rico de harmônicos, que transforma a aresta em calor dourado de jazz!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ Isoladas: C4 + B4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ No contexto: Cmaj7 (C–E–G–B)</button>
          </div>
        </div>
      </div>
    `},{"id":"art-song-tricks","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"As melhores músicas para reconhecer intervalos","subtitle":"Do motivo de Tubarão a Star Wars e Os Simpsons","tag":"Guia prático","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Âncoras de memória</span>
        <h2>Reconheça intervalos na hora com começos famosos</h2>
        <p class="article-lead">
          O atalho mental mais rápido para reconhecer um salto é ligá-lo ao começo de uma melodia inesquecível. Em “Parabéns pra você”, “Seven Nation Army” e “Brilha, brilha, estrelinha”, a primeira nota se repete antes do salto. Aqui está a sua cola para intervalos ascendentes:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>2ª menor (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong>
              <span>Tema de Tubarão / A Pantera Cor-de-Rosa</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Ouvir</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2ª maior (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong>
              <span>Parabéns pra você (2ª → 3ª nota) / Noite feliz</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Ouvir</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3ª menor (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Ouvir</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3ª maior (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong>
              <span>When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Ouvir</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4ª justa (4J)</strong>
              <span>Hino Nacional Brasileiro / Harry Potter</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Ouvir</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Trítono (TT)</strong>
              <span>Os Simpsons (“The Simp-sons”) / Maria</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Ouvir</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>5ª justa (5J)</strong>
              <span>Star Wars / Brilha, brilha, estrelinha</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Ouvir</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>6ª maior (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Ouvir</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>8ª justa (8J)</strong>
              <span>Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Ouvir</button>
          </div>
        </div>
      </div>
    `},{"id":"art-functional","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><polygon points=\"15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5\"/></svg>","badgeClass":"badge-lilac","title":"Ouvido relativo e ouvido absoluto","subtitle":"Por que ouvir as funções ajuda mais no dia a dia do que dar nome às notas","tag":"Método","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Filosofia da escuta</span>
        <h2>Por que as relações importam mais que frequências isoladas</h2>
        <p class="article-lead">
          Muita gente acha que ter “bom ouvido” é ouvir uma xícara tilintar e gritar “Fá♯!” (o chamado <em>ouvido absoluto</em>). Na vida musical de verdade, a emoção vem da função harmônica.
        </p>

        <h3>Uma nota sozinha não tem emoção</h3>
        <p>
          A mesma nota <strong>Mi</strong> soa quente, clara e serena em <strong>Dó maior</strong> (porque ali é a terça maior relaxada, <em>Mi</em>). Toque exatamente o mesmo <strong>Mi</strong> em <strong>Fá maior</strong>, e de repente ele anseia por subir (porque agora é a sensível, <em>Ti</em>!).
        </p>

        <div class="article-highlight-box">
          <h4>Experimento: exatamente o mesmo E4 em dois papéis</h4>
          <p>Ouça a mesma nota <strong>E4</strong> duas vezes: primeiro depois de um acorde de Dó maior (chegada calma) e depois de um acorde de Fá maior (inclinação inquieta):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ E4 em Dó maior (Mi relaxado)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ E4 em Fá maior (Ti urgente)</button>
          </div>
        </div>

        <p>
          Por isso o Lauscher desenvolve a <strong>escuta funcional (relativa)</strong>: quando o ouvido reconhece o <em>papel</em> de uma nota ou de um acorde na tonalidade, você leva essa habilidade na hora para as 12 tonalidades!
        </p>
      </div>
    `},{"id":"art-world-music-cultures","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"2\" y1=\"12\" x2=\"22\" y2=\"12\"/><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"/></svg>","badgeClass":"badge-lilac","title":"Sistemas musicais do mundo: 12 notas, microtons e cultura","subtitle":"Por que o piano ocidental é só um dos universos sonoros da humanidade","tag":"Música do mundo e acústica","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Culturas, afinação &amp; microtonalidade</span>
        <h2>A grade de 12 notas é uma invenção, não uma lei da natureza</h2>
        <p class="article-lead">
          Para quem cresce com piano, violão e pop ocidental, 12 semitons fixos por oitava parecem a arquitetura natural de toda música. Mas, olhando para o mundo, o quadro é muito mais rico: há tradições que dividem a oitava em 22 ou 53 passos sutis, curvam notas pelas frestas entre as teclas do piano, afinam instrumentos em pares com batimentos propositais ou desenvolvem dramas de uma hora sem nenhuma progressão de acordes ocidental.
        </p>

        <h3>1. O acordo ocidental: por que “desafinamos” um pouco o piano</h3>
        <p>
          Na física pura, os intervalos mais puros vibram em proporções simples de números inteiros (<em>afinação pura</em>): a quinta pura em <code>3:2</code> (~701,96 cents) e a terça maior pura em <code>5:4</code> (386,31 cents). Mas, empilhando doze quintas puras, não se chega exatamente sete oitavas acima: passa-se do ponto em cerca de <strong>23,5 cents</strong> (a <em>coma pitagórica</em>). Em um instrumento de teclas fixas, afinar uma tonalidade em proporções puras faz tonalidades distantes soarem dolorosamente desafinadas.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>A escolha do Ocidente (séc. XIX → hoje)</h5>
            <p>Depois de séculos de afinações desiguais <em>bem temperadas</em> (como em Bach, onde cada tonalidade tinha personalidade própria), o Ocidente padronizou o <strong>temperamento igual de 12 notas (12-TET)</strong>: cada semitom tem matematicamente <code>100 cents</code>. O ouvido paga um preço acústico sutil (toda terça maior fica cerca de <strong>+14 cents</strong> alta, e toda quinta, <strong>−2 cents</strong> estreita) em troca de modulação ilimitada pelas 12 tonalidades e de uma harmonia a várias vozes grandiosa (arquitetura <em>vertical</em>).</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>O caminho de muitas tradições do mundo</h5>
            <p>Músicas centradas na arte de contar histórias com a melodia (arquitetura <em>horizontal</em>), sobre uma nota de referência contínua (<em>bordão</em>), não precisam modular acordes pelas 12 tonalidades. Sem semitons todos iguais, elas mantêm harmônicos puros e ressonantes, exploram nuances expressivas entre as notas ocidentais e constroem mundos sonoros imensos (<em>maqamat</em>, <em>ragas</em>, <em>dastgāh</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Laboratório de escuta: tríade pura natural e afinação 12-TET</h4>
          <p>Ouça primeiro a tríade maior acusticamente pura (<code>4:5:6</code>: quinta <code>3:2</code>, terça maior <code>5:4</code>) e logo depois o mesmo acorde de Dó maior no temperamento igual (12-TET). Repare no leve cintilar da terça maior no 12-TET!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Tríade pura (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Temperamento igual (12-TET)</button>
          </div>
        </div>

        <h3>2. O que “microtonalidade” significa de verdade? (cents &amp; comas)</h3>
        <p>
          Para medir alturas fora da grade do teclado ocidental, a acústica divide cada oitava em exatamente <strong>1.200 cents</strong>. Cada semitom do piano tem <code>100 cents</code>, mas entre essas marcas existe um universo expressivo enorme:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>O que o ouvido humano percebe</strong> No registro médio, ouvintes treinados percebem com segurança diferenças de apenas <strong>3 a 6 cents</strong>, sobretudo sobre um bordão contínuo, por batimentos sutis ou mudanças de cor.
          </div>
          <div class="physics-fact-item">
            <strong>Quartos de tom &amp; passos neutros</strong> Um verdadeiro <strong>quarto de tom</strong> tem <code>50 cents</code>, e um passo neutro de <strong>três quartos de tom</strong> tem <code>150 cents</code>. Ele fica exatamente entre o semitom e o tom e dá às melodias um colorido todo próprio.
          </div>
          <div class="physics-fact-item">
            <strong>A coma (~22–24 cents)</strong> A teoria turca do makam divide um tom inteiro em <strong>9 comas de Holder</strong> (~22,6 cents cada), formando uma grade finíssima de <strong>53 notas por oitava</strong>!
          </div>
          <div class="physics-fact-item">
            <strong>A nota como movimento, não como ponto</strong> Em grande parte do mundo, uma nota não é uma tecla estática, mas um gesto vivo de glissandos, vibratos e atrações em torno de um centro.
          </div>
        </div>

        <h3>3. Tradições árabes, persas &amp; turcas: maqam, makam &amp; dastgāh</h3>
        <p>
          Do Marrocos a Istambul, passando por Cairo, Bagdá e Teerã, a música clássica não vive de progressões de acordes, mas de caminhos melódicos muito expressivos: <strong>maqamat</strong> (árabe), <strong>makamlar</strong> (turco) e <strong>dastgāh-hā</strong> (persa, com sinais microtonais como <em>koron</em> e <em>sori</em>). Em vez de tratar uma escala de sete notas como matéria-prima estática, os músicos trabalham com pequenos blocos de 3 a 5 notas chamados <strong>jins</strong> (plural <em>ajnas</em>). Um maqam define ao mesmo tempo as nuances de afinação, o percurso melódico preferido (<em>sayr</em>: onde a frase começa, vira e se resolve) e o caráter emocional.
        </p>
        <p>
          Sua marca sonora mais típica é o <strong>intervalo neutro</strong>, sobretudo a <em>terça neutra</em>, em torno de <strong>350 cents</strong> (bem no meio entre a terça menor de 300 cents e a maior de 400!). No piano ocidental, essa nota simplesmente não existe; em instrumentos sem trastes, como o <em>oud</em>, ou na flauta <em>ney</em>, ela irradia um calor luminoso e agridoce que está no coração de séculos de repertório.
        </p>

        <div class="article-highlight-box">
          <h4>Laboratório microtonal: três terças lado a lado (maqam rast &amp; bayati)</h4>
          <p>Compare, sobre a mesma tônica, a terça maior ocidental (<code>400 ct</code>), a terça neutra árabe (<code>350 ct</code>) e a terça menor ocidental (<code>300 ct</code>). Depois explore o <strong>maqam rast</strong> (com 3º e 7º graus neutros) e a inflexão típica de três quartos de tom do <strong>maqam bayati</strong>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ 3ª maior, neutra e menor</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Maqam rast (350 &amp; 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Maqam bayati (passo de 150 ct)</button>
          </div>
        </div>

        <h3>4. Sul da Ásia (Paquistão &amp; Índia): raga, 22 shrutis, tanpura &amp; tala</h3>
        <p>
          Nas tradições clássicas do norte da Índia e do Paquistão (a arte vocal do <em>khyal</em>, o <em>qawwali</em> devocional, sitar, sarangi e bansuri), toda a música repousa sobre uma referência contínua e cheia de harmônicos: o bordão cintilante da <strong>tanpura</strong> (geralmente tônica <code>Sa</code> e quinta <code>Pa</code>). Como a harmonia não salta de fundamental em fundamental, ninguém precisa de concessões do temperamento.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 shrutis (âncoras microtonais):</strong> um <em>raga</em> usa 5, 6 ou 7 graus principais (<em>svara</em>), mas a afinação se serve de <strong>22 posições microtonais delicadas (shrutis)</strong> na oitava. Por exemplo, o <code>ati-komal Re</code>, bem abaixado, do raga bhairav fica cerca de 90 cents acima da tônica <code>Sa</code>, um pouco mais perto dela que a segunda menor do piano (100 cents), e cria sua gravidade solene de amanhecer.</li>
          <li><strong>O espaço vivo entre as notas (meend, andolan &amp; gamak):</strong> no sitar ou na voz, uma nota rígida, sem ornamento, muitas vezes parece vazia. A verdadeira arte está no <em>meend</em> (curvas deslizantes sem emenda entre as notas), no <em>andolan</em> (oscilação lenta e meditativa em torno de um microtom) e no <em>gamak</em> (arcos ornamentais vigorosos). A música vive tanto nas pontes curvas entre as notas quanto nos destinos.</li>
          <li><strong>Raga &amp; hora do dia:</strong> um raga é uma personalidade melódica completa, com regras para subir (<em>aroha</em>) e descer (<em>avaroha</em>), uma nota principal (<em>vadi</em>) e até uma hora ideal (ragas da manhã, como <em>bhairav</em>, e da meia-noite, como <em>darbari kanada</em>).</li>
          <li><strong>Tala (tempo cíclico):</strong> em vez de marchar de compasso em compasso, o ritmo da <em>tabla</em> gira em ciclos fechados, como 16 tempos (<em>teental</em>), 10 tempos (<em>jhaptal</em>) ou 7 tempos (<em>rupak</em>), e sempre volta ao primeiro tempo, o magnético <strong>sam</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Laboratório de escuta: raga bhairav sobre bordão de tanpura (Sa–Pa)</h4>
          <p>Preste muita atenção no segundo grau, especialmente baixo (<code>ati-komal Re</code>), e no sexto grau abaixado (<code>komal Dha</code>), enquanto a linha volta a pousar em <code>Sa</code>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ Raga bhairav (tanpura + afinação de 22 shrutis)</button>
          </div>
        </div>

        <h3>5. Indonésia (Java &amp; Bali): gamelão, sléndro, pélog &amp; ondas do mar</h3>
        <p>
          Poucas tradições desafiam tanto as certezas ocidentais quanto os conjuntos de bronze de Java e Bali, os <strong>gamelões</strong>. Não existe um diapasão universal como <code>A = 440 Hz</code>: <strong>cada gamelão importante tem sua própria afinação exclusiva, bem guardada!</strong> Em geral, dois conjuntos diferentes nem podem tocar juntos, como se cada um tivesse uma voz própria e viva.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Sléndro: cinco passos quase iguais</h5>
            <p>Divide a oitava não em 12 partes, mas em cerca de <strong>5 passos largos</strong>, com média de <code>240 cents</code> cada. Um sléndro ideal não contém nem a terça maior ocidental padrão nem quinta ou quarta pura. O ouvido aprende a se soltar dos hábitos da tríade ocidental.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pélog &amp; ombak (a “onda” cintilante)</h5>
            <p>O <strong>pélog</strong> tem 7 notas assimétricas (passos estreitos misturados a saltos largos), das quais se formam modos de 5 notas. No gamelão balinês, os metalofones de bronze são afinados em pares: um <em>pengumbang</em> (um pouco mais grave) e seu gêmeo <em>pengisep</em> ( <strong>5–8 Hz mais agudo</strong>). Tocados juntos, produzem o <strong>ombak</strong> (“onda do mar”), uma pulsação acústica proposital, em que a leve diferença de afinação é apreciada como a alma do som do conjunto.</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ Escala sléndro (passos iguais de ~240 ct)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ Batimento ombak balinês (~7 Hz)</button>
        </div>

        <h3>6. África Subsaariana &amp; Leste Asiático: polirritmia, blue notes &amp; a arte do silêncio</h3>
        <ul class="article-steps-list">
          <li><strong>África Subsaariana: ciclos entrelaçados &amp; linhas-guia:</strong> onde sinfonias europeias tecem harmonias verticais, conjuntos tradicionais da África Ocidental e Central constroem teias rítmicas impressionantes. Pulsos contrastantes se encaixam ao mesmo tempo (<strong>3 contra 4</strong> ou <strong>3 contra 2</strong>: <em>polirritmia</em> de verdade), ancorados por um padrão assimétrico de sino de ferro, a <strong>linha-guia</strong> ou <em>time line</em> (como o padrão clássico em 12/8 <code>x . x . x x . x . x . x</code>, ouvido também no agogô do candomblé). Nenhuma voz domina sozinha; o encaixe coletivo e a <em>pergunta e resposta</em> criam o groove vivo.</li>
          <li><strong>Como a África Ocidental transformou o blues, o jazz &amp; o pop (blue notes!):</strong> quando músicos africanos escravizados encontraram violões, pianos e metais ocidentais na América do Norte, suas 3as, 5as e 7as vocais, fluidas e abaixadas, não cabiam nos trastes e teclas rígidos do temperamento igual. Desse choque cultural nasceram as <strong>blue notes</strong> microtonais, o coração expressivo do blues, do gospel, do jazz, do soul e do rock até hoje.</li>
          <li><strong>Leste Asiático: timbre, inflexão &amp; “ma”:</strong> a música clássica chinesa (cítara <em>guqin</em>, com mais de 100 técnicas de toque e deslize) e a japonesa (flauta de bambu <em>shakuhachi</em>) costumam se apoiar em âncoras pentatônicas e colocam imensa nuance em inflexões de altura, texturas de sopro e na estética do <strong>ma (間)</strong>: o silêncio carregado <em>entre</em> as notas pesa tanto na expressão quanto o próprio som.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ Linha-guia em 12/8 + polirritmia 4 contra 3</button>
        </div>

        <h3>7. Quatro eixos entre culturas &amp; o que seu ouvido ganha com isso</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. Material sonoro &amp; afinação</strong>
              <span>Ocidente: 12 passos fixos de 100 cents (12-TET). No mundo: sléndro de 5 notas (~240 ct), 22 shrutis, makam de 53 comas ou centros vocais fluidos.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. Arquitetura vertical e horizontal</strong>
              <span>A harmonia ocidental anda por acordes empilhados. Maqam e raga tecem linhas microtonais refinadas sobre uma âncora tonal contínua.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. Ideal sonoro</strong>
              <span>Fusão harmônica limpa, batimentos cintilantes do <em>ombak</em> balinês, harmônicos zumbidos da ponte do sitar (<em>jawari</em>) ou a ressonância soprada do bambu.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. Sensação de tempo musical</strong>
              <span>Compassos lineares em 3/4 e 4/4, ciclos circulares de <em>tala</em>, linhas-guia assimétricas em 12/8 ou o silêncio amplo e contemplativo (<em>ma</em>).</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>O que seu ouvido ganha com isso?</strong> Cada tradição treina um superpoder musical diferente: a harmonia ocidental afia a escuta de funções &amp; modulações; maqam e raga ajustam seu <strong>radar microtonal</strong> e a afinação na voz e nas cordas; gamelão e polirritmia africana rompem a contagem rígida de compassos e ancoram o groove no corpo inteiro. Ao treinar intervalos no Lauscher, você procura <em>relações, não rótulos rígidos</em>. Essa curiosidade abre as portas de todas as culturas musicais do planeta.
        </div>
      </div>
    `},{"id":"art-mnemonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/><path d=\"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1.1 2h5.8c.1-.8.5-1.5 1.1-2A7 7 0 0 0 12 2z\"/></svg>","badgeClass":"badge-peach","title":"Truques de memória para a música","subtitle":"Frases para lembrar o círculo das quintas, o pentagrama, as cordas soltas, os intervalos e o ritmo","tag":"Memória e prática","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Truques de memória &amp; prática</span>
        <h2>Frases e truques de memória musicais que ficam para sempre</h2>
        <p class="article-lead">
          Por que guardamos em dez segundos uma frase maluca sobre uma fada, um siri e farofa, mas esquecemos em cinco minutos uma lista seca de notas? O cérebro humano adora <strong>imagens vivas, histórias, rimas e ritmo</strong>. Aqui estão frases feitas para os nomes das notas em português: a primeira sílaba de cada palavra é a nota (<strong>so</strong> vale Sol).
        </p>

        <h3>1. Círculo das quintas &amp; ordem dos sustenidos e bemóis</h3>
        <p>
          Sustenidos (<strong>♯</strong>) e bemóis (<strong>♭</strong>) aparecem sempre exatamente na mesma ordem na pauta, e uma ordem é o espelho da outra:
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Ordem dos sustenidos (♯): Fá – Dó – Sol – Ré – Lá – Mi – Si</h5>
            <p>
              <strong>“<u>Fa</u>da <u>do</u>ce <u>so</u>rri, <u>re</u>cebe <u>la</u>ranja, <u>mi</u>lho e <u>si</u>ri”</strong><br> <em>Dica:</em> fale a frase batendo o pulso, uma nota por tempo.<br> Tonalidades maiores no sentido horário a partir de Dó (0): <strong>Sol</strong> (1♯), <strong>Ré</strong> (2♯), <strong>Lá</strong> (3♯), <strong>Mi</strong> (4♯), <strong>Si</strong> (5♯), <strong>Fá♯</strong> (6♯).
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Ordem dos bemóis (♭): Si – Mi – Lá – Ré – Sol – Dó – Fá</h5>
            <p>
              <strong>“<u>Si</u>ri <u>mi</u>stura <u>la</u>ranja, <u>re</u>cheio, <u>so</u>rvete, <u>do</u>ce e <u>fa</u>rofa”</strong><br> <em>Atalho:</em> é a ordem dos sustenidos de trás para a frente!<br> Tonalidades maiores no sentido anti-horário: <strong>Fá</strong> (1♭), <strong>Si♭</strong> (2♭), <strong>Mi♭</strong> (3♭), <strong>Lá♭</strong> (4♭), <strong>Ré♭</strong> (5♭), <strong>Sol♭</strong> (6♭).
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Dois atalhos para ler armaduras de clave na hora</h4>
          <ul class="article-steps-list">
            <li><strong>Com sustenidos (♯):</strong> o <em>último sustenido à direita</em> é sempre a <strong>sensível (Ti / 7º grau)</strong>. Suba <strong>um semitom</strong> e você tem a tonalidade maior! (Exemplo: o último sustenido é <em>Dó♯</em> → um semitom acima = <strong>Ré maior</strong>).</li>
            <li><strong>Com bemóis (♭):</strong> o <em>penúltimo bemol</em> já é o nome da tonalidade maior! (Exemplo: 3 bemóis = Si♭, <strong>Mi♭</strong>, Lá♭ → <strong>Mi♭ maior</strong>. Só o caso de 1♭ = <strong>Fá maior</strong> precisa ser decorado).</li>
            <li><strong>Relativa menor:</strong> desça <strong>3 semitons (uma 3ª menor)</strong> a partir da tônica maior (Dó maior → Lá menor, Sol maior → Mi menor).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Abrir o círculo das quintas interativo</button>
        </div>

        <h3>2. Linhas &amp; espaços da pauta (claves de sol, fá &amp; dó)</h3>
        <p>
          Leia as frases sempre <strong>da linha ou do espaço de baixo para cima</strong>:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Clave de sol • 4 espaços: Fá – Lá – Dó – Mi</strong>
              <span><em>“<strong>Fa</strong>-<strong>la</strong>, <strong>do</strong>ce <strong>Mi</strong>la!”</em></span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Clave de sol • 5 linhas: Mi – Sol – Si – Ré – Fá</strong>
              <span><em>“<strong>Mi</strong>nha <strong>so</strong>brinha <strong>Si</strong>lvia <strong>re</strong>cebe <strong>fa</strong>mosos”</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Clave de fá • 5 linhas: Sol – Si – Ré – Fá – Lá</strong>
              <span><em>“<strong>So</strong>brou <strong>si</strong>ri <strong>re</strong>cheado: <strong>fa</strong>le com <strong>La</strong>ura”</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Clave de fá • 4 espaços: Lá – Dó – Mi – Sol</strong>
              <span><em>“<strong>La</strong>ura <strong>do</strong>rme <strong>mi</strong>l <strong>so</strong>necas”</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>As 3 referências das claves (sol, fá &amp; dó)</strong>
              <span>• <strong>Clave de sol:</strong> a espiral interna envolve a 2ª linha (<strong>G4 = Sol</strong>).<br>• <strong>Clave de fá:</strong> os dois pontos cercam a 4ª linha (<strong>F3 = Fá</strong>).<br>• <strong>Clave de dó (viola):</strong> o centro da clave aponta direto para a 3ª linha = <strong>Dó central (C4)</strong>!</span>
            </div>
          </div>
        </div>

        <h3>3. Cordas soltas de violão, baixo, cordas com arco &amp; ukulele</h3>
        <p>
          Leia as frases <strong>da corda mais grave (grossa) para a mais aguda (fina)</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>Violão e guitarra (6 cordas: Mi – Lá – Ré – Sol – Si – Mi):</strong> <em>“<strong>Mi</strong>nha <strong>la</strong>sanha <strong>re</strong>cheada <strong>so</strong>brou, <strong>si</strong>m, <strong>Mi</strong>la!”</em></li>
          <li><strong>Baixo &amp; contrabaixo (4 cordas: Mi – Lá – Ré – Sol):</strong> <em>“<strong>Mi</strong>nha <strong>la</strong>sanha <strong>re</strong>cheada <strong>so</strong>brou”</em>. São as quatro cordas mais graves do violão uma oitava abaixo, afinadas em quartas justas.</li>
          <li><strong>Violino (4 cordas: Sol – Ré – Lá – Mi):</strong> <em>“<strong>So</strong>fia <strong>re</strong>ga <strong>la</strong>ranjas e <strong>mi</strong>lho”</em>. Afinação em quintas justas ascendentes!</li>
          <li><strong>Viola &amp; violoncelo (4 cordas: Dó – Sol – Ré – Lá):</strong> <em>“<strong>Do</strong>is <strong>so</strong>brinhos <strong>re</strong>partem <strong>la</strong>ranjas”</em>. Quintas justas ascendentes a partir de Dó.</li>
          <li><strong>Ukulele (Sol – Dó – Mi – Lá):</strong> <em>“<strong>So</strong>rvete <strong>do</strong>ce <strong>mi</strong>stura <strong>la</strong>ranja”</em>. Nos Estados Unidos, confere-se a afinação de ouvido com a melodia <em>“My Dog Has Fleas”</em>! A exceção à regra: a corda Sol é afinada aguda, e a mais grave é a Dó.</li>
        </ul>

        <h3>4. Músicas-âncora para intervalos (com áudio)</h3>
        <p>
          Ligue cada intervalo ao começo de uma música que você já sabe de cor:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>2ª menor (1 st) &amp; 2ª maior (2 st)</strong>
              <span>• <strong>2ª menor:</strong> <em>Tubarão (tema)</em> subindo / <em>Für Elise</em> descendo.<br>• <strong>2ª maior:</strong> <em>Parabéns pra você</em> (notas 2→3) ou <em>Frère Jacques</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ 2m</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3ª menor (3 st) &amp; 3ª maior (4 st)</strong>
              <span>• <strong>3ª menor:</strong> <em>Greensleeves</em> subindo / <em>Garota de Ipanema</em> descendo.<br>• <strong>3ª maior:</strong> <em>Oh When the Saints</em> subindo / <em>Summertime</em> descendo.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ 3M</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4ª justa (5 st) &amp; trítono (6 st)</strong>
              <span>• <strong>4ª justa:</strong> <em>Hino Nacional Brasileiro (“Ou-vi-ram”)</em> ou <em>Amazing Grace</em>.<br>• <strong>Trítono (4ª aum. / 5ª dim.):</strong> <em>Os Simpsons (“The Simp-sons”)</em> ou <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Trítono</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>5ª justa (7 st), 6ª maior (9 st) &amp; oitava (12 st)</strong>
              <span>• <strong>5ª justa:</strong> <em>Star Wars (tema principal)</em> ou <em>Brilha, brilha, estrelinha</em> (do primeiro “brilha” ao segundo).<br>• <strong>6ª maior:</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Oitava:</strong> <em>Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ 5J</button>
          </div>
        </div>

        <h3>5. Modos, tríades &amp; palavras rítmicas</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>Os 7 modos em ordem (teclas brancas de Dó a Si)</h5>
            <p>
              <strong><u>Jô</u>nio – <u>Dó</u>rico – <u>Frí</u>gio – <u>Lí</u>dio – <u>Mi</u>xolídio – <u>E</u>ólio – <u>Ló</u>crio</strong><br> Frase: <em>“<strong>Jo</strong>ão <strong>do</strong>rme, <strong>Fri</strong>da <strong>li</strong>mpa, <strong>Mi</strong>la <strong>e</strong>scuta <strong>Lo</strong>la”</em>.<br> <strong>Atalhos de escuta pela nota característica:</strong><br> • Maior + <strong>♯4</strong> clara = <strong>lídio</strong><br> • Maior + <strong>♭7</strong> blueseira = <strong>mixolídio</strong><br> • Menor + <strong>♮6</strong> clara = <strong>dórico</strong><br> • Menor + <strong>♭2</strong> exótica = <strong>frígio</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Palavras rítmicas &amp; fórmulas das tríades</h5>
            <p>
              <strong>Fale as subdivisões em voz alta:</strong><br> • Semínima (♩): <em>“Pão”</em> / <em>“Sol”</em><br> • Duas colcheias (♪♪): <em>“Bo-lo”</em> / <em>“U-va”</em><br> • Tercina de colcheias (3 por tempo): <em>“Pês-se-go”</em> / <em>“Mú-si-ca”</em><br> • Quatro semicolcheias (4 por tempo): <em>“Cho-co-la-te”</em> / <em>“A-ba-ca-xi”</em><br> <strong>Receita das tríades em semitons:</strong><br> • <strong>Maior = 4 + 3</strong> • <strong>Menor = 3 + 4</strong><br> • <strong>Diminuta = 3 + 3</strong> • <strong>Aumentada = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `},{"id":"art-nashville-number-system","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3.5\" width=\"18\" height=\"17\" rx=\"2.5\"/><line x1=\"3\" y1=\"12\" x2=\"21\" y2=\"12\" opacity=\"0.55\"/><line x1=\"12\" y1=\"3.5\" x2=\"12\" y2=\"20.5\" opacity=\"0.55\"/><text x=\"7.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">1</text><text x=\"16.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"7.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">5</text><text x=\"16.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"5.8\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">6-</text></svg>","badgeClass":"badge-peach","title":"O sistema numérico de Nashville","subtitle":"Como números para os graus permitem que uma banda de estúdio inteira transponha em segundos","tag":"Estúdio e prática","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Prática de estúdio &amp; harmonia</span>
        <h2>O sistema numérico de Nashville (NNS)</h2>
        <p class="article-lead">
          Imagine uma sessão de gravação: cinco músicos ouvem uma canção pela primeira vez, anotam em três minutos uma única página de números como <strong>1 – 5 – 6- – 4</strong>, e quando a cantora diz <em>“Vamos baixar um tom!”</em>, ninguém muda um só número. Essa é a mágica do <strong>sistema numérico de Nashville</strong>.
        </p>

        <h3>1. Como surgiu?</h3>
        <p>
          O sistema nasceu na <strong>Nashville do fim dos anos 1950</strong>, na famosa <em>Music Row</em>:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Neal Matthews Jr. &amp; The Jordanaires (fim dos anos 1950):</strong> acompanhar Elvis Presley e inúmeras estrelas do country exigia adaptar harmonias vocais todos os dias a vozes diferentes e mudanças de tonalidade de última hora. Neal Matthews começou a escrever os graus dos acordes como simples números da escala, em vez de cifras fixas.
          </li>
          <li>
            <strong>Charlie McCoy &amp; a seção rítmica de estúdio (anos 1960):</strong> <strong>Charlie McCoy</strong>, virtuose da gaita e multi-instrumentista, retomou a ideia e a transformou em uma linguagem completa de cifras para seções rítmicas (guitarra, baixo, piano, pedal steel, bateria). Em sessões apertadas de 3 horas, os lendários músicos de estúdio de Nashville (a <em>Nashville A-Team</em>) muitas vezes gravavam três ou quatro músicas sem nenhuma partitura impressa.
          </li>
          <li>
            <strong>Do atalho de estúdio ao padrão mundial:</strong> como uma única folha serve na hora para as 12 tonalidades, o sistema se espalhou muito além do country: pop, rock, gospel, louvor e bandas em turnê no mundo inteiro.
          </li>
        </ul>

        <h3>2. Como funciona?</h3>
        <p>
          Em vez de escrever cifras fixas (como <em>G, C, D, Em</em>), você numera os <strong>7 graus da escala maior</strong> de <strong>1 a 7</strong>. A tonalidade aparece uma única vez no alto da página (por exemplo, <strong>Key: G</strong>, tom de Sol):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5: os três acordes maiores (tônica, subdominante, dominante)</strong>
              <span>Escritos como números simples: em Dó maior, são <strong>C (1)</strong>, <strong>F (4)</strong> e <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6-: os três acordes menores</strong>
              <span>Um sinal de menos (<strong>-</strong>) ou <strong>m</strong> indica menor: em Dó maior, <strong>Dm (2-)</strong>, <strong>Em (3-)</strong> e <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7°: o grau diminuto (ou 5/7)</strong>
              <span>O 7º grau é naturalmente diminuto (em Dó maior: <strong>B°</strong>). No pop e no country, os estúdios costumam usar no lugar dele o acorde com baixo <strong>5/7</strong> (G/B), em 1ª inversão.</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Números e algarismos romanos (I – V – vi – IV)</h4>
          <p>
            O sentido harmônico é o mesmo: <strong>I – V – vi – IV</strong> e <strong>1 – 5 – 6- – 4</strong> descrevem exatamente os mesmos acordes. No ritmo rápido do estúdio, os números arábicos levam vantagem: são mais rápidos de escrever à mão e inconfundíveis até em uma estante mal iluminada (ninguém confunde <code>4</code> com <code>6-</code>, mas <code>iv</code> e <code>vi</code> escritos à mão ficam perigosamente parecidos).
          </p>
        </div>

        <h3>3. Os sinais mais importantes (atalhos de estúdio)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">Menos (ou m) = acorde menor</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">Barra = acorde com outra nota no baixo</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">Sublinhado = 2 acordes no mesmo compasso</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">Losango = tocar uma vez &amp; deixar soar</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">Círculo = tríade diminuta</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">Push = tempo antecipado (síncope)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li>
            <strong>Um número = um compasso inteiro:</strong> <code>1 4 5 1</code> dá a cada acorde um compasso completo (geralmente 4 tempos).
          </li>
          <li>
            <strong>Sublinhado = compasso dividido:</strong> dois números sublinhados juntos (<u>4 &nbsp; 5</u>) dividem o mesmo compasso (2 tempos cada).
          </li>
          <li>
            <strong>Músicas em menor no NNS:</strong> muitos músicos de Nashville anotam músicas em menor em relação à <em>relativa maior</em>. Uma música em Lá menor costuma aparecer sob “Key: C” como <strong>6- – 4 – 1 – 5</strong>, para que os desenhos conhecidos continuem iguais.
          </li>
        </ul>

        <h3>4. Cores comuns de estúdio &amp; acordes com baixo</h3>
        <p>
          Além dos 7 acordes diatônicos, estes seis clássicos de estúdio aparecem todo dia em cifras modernas de country, pop e gospel (aqui em <strong>Dó maior</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1/3 (C/E): 1ª inversão com baixo que caminha</strong>
              <span>Liga com suavidade <strong>1 → 1/3 → 4</strong> (C → C/E → F) com uma subida melódica do baixo (Dó → Mi → Fá).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4/5 (F/G): suspensão de gospel &amp; pop (9sus4)</strong>
              <span>Tensão quente e flutuante logo antes de voltar para casa, marca registrada de baladas clássicas de pop e soul.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>5/7 (G/B): sensível no baixo a caminho do 1</strong>
              <span>Nas bandas, costuma substituir o 7° diminuto e conduz descidas clássicas como <strong>1 → 5/7 → 6-</strong>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>♭7 (B♭): acorde emprestado do rock &amp; do country sulista</strong>
              <span>Emprestado do mixolídio (<strong>1 – ♭7 – 4 – 1</strong>), traz na hora atitude e leveza.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4- (Fm): subdominante menor</strong>
              <span>O movimento <strong>4 → 4- → 1</strong> (F → Fm → C) dá um calor agridoce de cinema.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2 (D maior em vez de Dm): dominante secundária → 5</strong>
              <span>Escrito sem o sinal de menos, o <strong>2</strong> maior se inclina com vontade para o acorde <strong>5</strong> (D → G → C).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Experimente ao vivo no diagrama interativo</h4>
          <p>
            Na <strong>ferramenta do sistema numérico de Nashville</strong>, toque em qualquer uma das 12 tonalidades e ouça cada grau. E use o <strong>Conversor de capotraste</strong> para converter direto tonalidade real, casa do capo e formas de acordes:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Abrir o diagrama de Nashville</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Abrir o Conversor de capotraste</button>
        </div>
      </div>
    `},{"id":"art-review-mistakes","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 12a8.5 8.5 0 0 1 14.6-5.9L20.5 8.5\"/><path d=\"M20.5 3.5v5h-5\"/><path d=\"M20.5 12a8.5 8.5 0 0 1-14.6 5.9L3.5 15.5\"/><path d=\"M3.5 20.5v-5h5\"/><path d=\"M10 12.2l1.6 1.6 3-3.3\"/></svg>","badgeClass":"badge-sage","title":"Por que meus erros voltam?","subtitle":"Como o Lauscher traz de volta o que você confunde, e por que praticar com intervalos de tempo funciona tão bem","tag":"Aprendizagem e método","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Aprender com sistema</span>
        <h2>Seus erros são seu plano de estudo pessoal</h2>
        <p class="article-lead">
          Talvez você já tenha notado: acabou de confundir uma sexta menor com uma sexta maior e, algumas perguntas depois, a mesma sexta menor aparece de novo. Não é coincidência. O Lauscher lembra o que você confunde e traz de volta até fixar, sem pontos, sem contadores, discretamente em segundo plano.
        </p>

        <h3>O que acontece nos bastidores</h3>
        <ul class="article-steps-list">
          <li><strong>Primeiro, uma pausa curta:</strong> um item confundido nunca volta logo em seguida, só 2–3 perguntas depois, no mínimo. Assim você precisa reconhecê-lo de verdade, e não só lembrar a última resposta.</li>
          <li><strong>Depois, intervalos cada vez maiores:</strong> após o primeiro acerto, ele espera 5–8 perguntas; depois, 8–11. Cada espera é um pouco mais longa, exatamente como o conhecimento passa para a memória de longo prazo.</li>
          <li><strong>Até fixar de verdade:</strong> só conta como aprendido depois de 2 acertos de primeira. Se você confundiu várias vezes, são necessários 3.</li>
          <li><strong>O outro lado também:</strong> a resposta que você escolheu por engano também aparece uma vez. Toda confusão tem dois lados, e você treina os dois.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>Como isso pode ser em uma sessão:</strong></div>
          <div>Pergunta 4: você ouve a sexta menor como sexta maior. ✗</div>
          <div>Pergunta 7: a sexta menor volta, e desta vez você acerta. ✓</div>
          <div>Pergunta 8: para contrastar, a sexta maior toca uma vez.</div>
          <div>Pergunta 14: a sexta menor mais uma vez, e você acerta de novo. ✓ Aprendida!</div>
        </div>

        <h3>De um dia para o outro: os pesos dos seus pontos fracos</h3>
        <p>
          A memória da sessão atual só dura enquanto o app está aberto. Para que itens difíceis não sumam ao reiniciar, o Lauscher também guarda pequenos <strong>pesos de pontos fracos</strong>: cada erro aumenta o peso de um item, e cada acerto de primeira o diminui. No sorteio normal, os candidatos difíceis aparecem então até quatro vezes mais.
        </p>
        <p>
          E, como o progresso é real, os pesos diminuem sozinhos: depois de quatro dias, um erro antigo só conta metade. O que você já domina volta automaticamente à mistura normal.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Onde isso funciona</h5>
            <p>Em todos os exercícios com respostas fixas: intervalos, acordes, graus de cadência, modos, solfejo, leitura de notas, fórmulas de compasso e faixas de frequência.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Onde não funciona, de propósito</h5>
            <p>As provas continuam com sorteio justo, e o modo Só ouvir não é avaliado. Os pesos ficam só no seu aparelho e acompanham o backup do perfil.</p>
          </div>
        </div>

        <h3>Por que isso funciona tão bem</h3>
        <ul class="article-steps-list">
          <li><strong>Repetição espaçada:</strong> Hermann Ebbinghaus descreveu a curva do esquecimento já no século XIX. Desde então, a pesquisa sobre memória a confirmou muitas vezes: o que repetimos com pausas crescentes fica por muito mais tempo do que o que decoramos de uma vez.</li>
          <li><strong>Lembrar vale mais que ouvir de novo:</strong> cada repetição é um pequeno teste. Lembrar ativamente fortalece a memória mais que simplesmente ouvir outra vez.</li>
          <li><strong>Depois, continuar ouvindo ao fundo:</strong> os dois juntos provavelmente funcionam melhor. Depois de praticar, ative “Só ouvir” e deixe os mesmos sons tocando por mais alguns minutos enquanto você faz outra coisa.</li>
          <li><strong>O contraste afia o ouvido:</strong> ouvir sons parecidos lado a lado ensina ao ouvido exatamente a diferença que importa.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Teste de escuta: uma confusão típica</h4>
          <p>A sexta menor e a maior estão a só um semitom uma da outra. Ouça as duas em seguida e preste atenção na cor: suave e saudosa ou aberta e clara?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Sexta menor</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Sexta maior</button>
          </div>
        </div>

        <h3>Como aproveitar ao máximo</h3>
        <ul class="article-steps-list">
          <li><strong>Não passe correndo pelos erros:</strong> depois de uma resposta errada, use os botões de comparação A/B e ouça os dois sons com atenção.</li>
          <li><strong>Pouco e muitas vezes:</strong> várias sessões curtas ao longo da semana combinam perfeitamente com os intervalos crescentes.</li>
          <li><strong>Ouvir, não chutar:</strong> um erro sincero ajuda mais que um acerto na sorte: ele mostra exatamente do que seu ouvido ainda precisa.</li>
        </ul>
      </div>
    `},{"id":"art-modes-colors","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 20h4v-3.5h4V13h4V9.5h4V6\"/><circle cx=\"19\" cy=\"4.5\" r=\"1.6\"/><path d=\"M3 20h18\"/></svg>","badgeClass":"badge-lilac","title":"Por que o dórico lembra Santana?","subtitle":"Uma única nota faz a diferença: como reconhecer os modos pela nota característica","tag":"Modos e cor sonora","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Ouvir modos</span>
        <h2>Sete cores com as mesmas sete notas</h2>
        <p class="article-lead">
          Toque só as teclas brancas do piano: uma vez de Dó a Dó, outra de Ré a Ré. São exatamente as mesmas notas, mas uma soa como cantiga infantil e a outra como <em>“Oye Como Va”</em>, de Santana. O motivo: quando a tônica muda de lugar, a casa muda junto, e os semitons caem em outros pontos. É isso que dá a cada modo a sua cor.
        </p>

        <h3>O truque: compare sempre com maior ou menor</h3>
        <p>
          Ninguém decora sete escalas de ouvido. Ouvidos treinados fazem duas perguntas: <strong>o acorde de casa soa maior ou menor?</strong> E depois: <strong>qual única nota difere do maior ou menor comum?</strong> Essa nota se chama <strong>nota característica</strong>. Ela é toda a personalidade do modo.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Lídio = maior com ♯4</h5>
            <p>A quarta elevada tira o maior do chão: flutuante, cheio de encanto, cinematográfico. Típico das trilhas de John Williams, do tema de <em>Os Simpsons</em> e de Joe Satriani.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ Frase característica</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ Loop I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Mixolídio = maior com ♭7</h5>
            <p>A sétima abaixada deixa o maior terroso, relaxado e roqueiro, sem a pressão da sensível. Ouça em <em>“Sweet Home Alabama”</em>, em <em>“Norwegian Wood”</em>, no baião e em inúmeros riffs de rock e folk.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ Frase característica</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ Loop I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Dórico = menor com ♮6</h5>
            <p>A sexta maior ilumina o menor: cool, com groove, um pouco esperançoso. <em>“Oye Como Va”</em>, <em>“So What”</em>, de Miles Davis, e <em>“Scarborough Fair”</em> vivem disso.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ Frase característica</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ Loop i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Frígio = menor com ♭2</h5>
            <p>A segunda abaixada, logo acima da tônica, soa escura, espanhola e ameaçadora. O flamenco e os riffs de metal adoram.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ Frase característica</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ Loop i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>Vizinhos com só uma diferença</h3>
        <p>A maioria das confusões acontece entre dois modos que diferem em uma única nota. Ouça os pares em seguida, sempre a partir de Dó:</p>
        <p><strong>Jônio ↔ lídio:</strong> só a quarta muda (Fá ou Fá♯)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ Dó jônio</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ Dó lídio</button>
        </div>
        <p><strong>Jônio ↔ mixolídio:</strong> só a sétima muda (Si ou Si♭)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ Dó jônio</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ Dó mixolídio</button>
        </div>
        <p><strong>Eólio ↔ dórico:</strong> só a sexta muda (Lá♭ ou Lá)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ Dó eólio</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ Dó dórico</button>
        </div>
        <p><strong>Eólio ↔ frígio:</strong> só a segunda muda (Ré ou Ré♭)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ Dó eólio</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ Dó frígio</button>
        </div>

        <h3>Do claro ao escuro</h3>
        <p>
          Ordene os sete modos pelo número de notas abaixadas em relação ao lídio, e você tem uma escada do som mais claro ao mais escuro: <strong>lídio → jônio → mixolídio → dórico → eólio → frígio → lócrio</strong>. Cada passo para a direita abaixa exatamente uma nota. O lócrio fica bem embaixo: com a quinta diminuta, não tem um acorde de casa estável e aparece quase só no metal e no jazz.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">Ir para a referência de modos →</button>
        </div>

        <div class="article-highlight-box">
          <h4>Dicas para os exercícios de modos</h4>
          <ul class="article-steps-list">
            <li><strong>Decida primeiro entre maior e menor:</strong> a terça acima da tônica já corta as opções pela metade.</li>
            <li><strong>Ligue a base da tônica:</strong> sobre uma tônica contínua, cada atrito da nota característica fica muito mais claro.</li>
            <li><strong>Murmure a tônica junto:</strong> observe qual nota parece “estranha, mas bonita”. Quase sempre é a nota característica.</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-frequency-words","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 21v-6\"/><path d=\"M5 11V3\"/><path d=\"M12 21v-9\"/><path d=\"M12 8V3\"/><path d=\"M19 21v-4\"/><path d=\"M19 13V3\"/><path d=\"M2.5 15h5\"/><path d=\"M9.5 8h5\"/><path d=\"M16.5 17h5\"/></svg>","badgeClass":"badge-peach","title":"Corpo, mordida e ar","subtitle":"Como engenheiros de som falam sobre frequências, e o que significam as faixas dos exercícios de produção","tag":"Produção e mixagem","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Ouvir frequências</span>
        <h2>Um mapa de 20 Hz a 20 kHz</h2>
        <p class="article-lead">
          No estúdio, quase ninguém diz: “Mais 3 dB em 2,5 kHz, por favor.” O que se ouve é: “A guitarra precisa de mais mordida”, “A mix está embolada” ou “Dá um pouco de ar para a voz”. Por trás dessas imagens há faixas de frequência bem definidas. Quem as conhece entende dicas de mixagem na hora e localiza as faixas mais rápido nos exercícios de produção.
        </p>

        <p>
          Ouvimos mais ou menos de 20 Hz a 20 kHz, e o limite superior cai com a idade. Como percebemos a altura em proporções, e não de forma linear, cada duplicação da frequência é uma oitava: 63 → 125 → 250 → 500 Hz são passos iguais para o ouvido, embora os números saltem cada vez mais.
        </p>

        <div class="article-highlight-box">
          <h4>Teste de escuta: uma volta pelo espectro</h4>
          <p>Um tom senoidal sobe em grandes passos de 63 Hz a 12 kHz. Para o extremo grave e o extremo agudo, você precisa de bons fones; o alto-falante do celular quase não reproduz essas pontas. Comece em volume baixo!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Subida senoidal 63 Hz → 12 kHz</button>
        </div>

        <h3>As faixas e seus apelidos</h3>
        <p>Cada botão toca ruído rosa, primeiro neutro e depois com um forte reforço naquela faixa, exatamente como no exercício de EQ. Observe o que muda e encontre sua própria palavra para isso.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Graves: base &amp; punch</h5>
            <p>Aqui moram o bumbo, o baixo e as fundamentais dos instrumentos graves. O subgrave se sente mais no corpo do que se ouve. Demais: retumbante, com ronco. De menos: fino e fraco.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Médios-graves: calor ou embolado</h5>
            <p>Quase todo instrumento tem energia aqui, e por isso a faixa enche rápido. Um pouco soa quente e cheio; demais soa embolado ou encaixotado. É aqui que as mixes mais recebem cortes.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Médios: corpo &amp; núcleo</h5>
            <p>O centro de guitarra, piano e voz. Demais soa nasal, como lata ou telefone; de menos, soa oco. Esta faixa decide se um instrumento continua reconhecível.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Presença: mordida &amp; clareza</h5>
            <p>Aqui o ouvido é mais sensível. Um pequeno reforço traz voz e guitarra para a frente e deixa as consoantes claras. Demais logo fica áspero, agressivo e cansativo.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Agudos: brilho &amp; ar</h5>
            <p>Em torno de 6–8 kHz moram os sons de S e os pratos (demais: cortante e chiado); acima disso, o brilho e o “ar” que fazem uma mix soar aberta e refinada.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Por que palavras em vez de números?</h3>
        <p>
          Números são precisos, palavras descrevem o que se ouve. E toda indicação de frequência é, na verdade, uma faixa: um EQ largo (como no nível 1 do exercício de EQ) age em quase uma oitava; um EQ cirúrgico (nível 3), só em uma tira estreita. Uma palavra como “mordida” indica, portanto, uma vizinhança, e não um ponto exato.
        </p>
        <div class="k-song-ref">
          <strong>Truque profissional “reforçar &amp; varrer”:</strong> engenheiros de som reforçam bastante uma faixa estreita e a passeiam devagar pelo espectro, até o problema saltar aos ouvidos. É exatamente ali que cortam. O exercício de EQ treina esse tipo de escuta.
        </div>

        <h3>Proteja seus ouvidos</h3>
        <p>
          O treino de frequências funciona melhor em volume baixo. Com o som alto, graves e agudos se destacam mais, e o ouvido cansa rápido. Ajuste o volume para ainda conseguir conversar normalmente e faça uma pausa depois de 20–30 minutos.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Ir para a referência de Produção →</button>
        </div>
      </div>
    `},{"id":"art-temperament","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.5 2.5v8a3.5 3.5 0 0 0 7 0v-8\"/><path d=\"M12 14v7.5\"/><path d=\"M9.5 21.5h5\"/><path d=\"M18.5 5.5c1 1.2 1 3 0 4.2\"/><path d=\"M20.8 3.8c2 2.2 2 5.4 0 7.6\"/></svg>","badgeClass":"badge-sage","title":"Por que o piano é desafinado de propósito?","subtitle":"Afinação pura e temperamento igual, a coma pitagórica e o que “Sweetened” significa no afinador","tag":"Afinação e acústica","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Afinação &amp; acústica</span>
        <h2>Um acordo que você ouve todos os dias</h2>
        <p class="article-lead">
          A rigor, um piano recém-afinado está levemente desafinado em quase todos os intervalos, e isso é totalmente de propósito. Só assim dá para tocar nas 24 tonalidades maiores e menores no mesmo teclado. Por trás disso há um problema matemático que ocupa os músicos há mais de 2.000 anos.
        </p>

        <h3>Intervalos puros: proporções simples</h3>
        <p>
          Quando duas notas soam especialmente calmas juntas, suas frequências formam uma proporção simples: oitava <strong>2 : 1</strong>, quinta <strong>3 : 2</strong>, terça maior <strong>5 : 4</strong>. Os harmônicos então coincidem exatamente, e não há batimentos.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">Ir para “Consonância e dissonância” →</button>
        </div>

        <h3>O problema: doze quintas não fecham a conta</h3>
        <p>
          Empilhe doze quintas puras (Dó – Sol – Ré – Lá – Mi – …) e você volta ao Dó, sete oitavas acima. Em teoria. Na realidade, a torre de quintas fica um pouquinho alta demais: (3/2)¹² dá cerca de 129,75, mas sete oitavas são exatamente 2⁷ = 128. Essa diferença de cerca de 23,5 cents, quase um quarto de semitom, chama-se <strong>coma pitagórica</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Teste de escuta: a coma</h4>
          <p>Primeiro, o Dó normal; depois, os dois ao mesmo tempo: o Dó do fim das doze quintas puras (trazido de volta à oitava inicial) junto com o original. A ondulação é a diferença que precisa sumir em algum lugar do sistema.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Dó original</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ Dó das quintas + Dó original</button>
          </div>
        </div>

        <h3>A solução: todos os semitons do mesmo tamanho</h3>
        <p>O <strong>temperamento igual</strong> divide a coma por igual entre as doze quintas. Cada semitom tem exatamente o mesmo tamanho (100 cents). As consequências:</p>
        <ul class="article-steps-list">
          <li><strong>Quintas:</strong> quase 2 cents menores, praticamente puras. No máximo, ouve-se um batimento lento.</li>
          <li><strong>Terças maiores:</strong> cerca de 14 cents maiores que as puras. Com atenção, você percebe um cintilar rápido no som.</li>
          <li><strong>Em troca:</strong> todas as tonalidades soam igualmente boas, e modular ou transpor não tem limites.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Teste de escuta: pura e temperada</h4>
          <p>Preste atenção na ondulação rápida da terça temperada; na terça pura, o som fica parado. Nas quintas, a diferença é bem menor.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Terça maior pura (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Terça maior temperada</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Quinta pura (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Quinta temperada</button>
          </div>
        </div>

        <h3>Um olhar para a história</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Pitagórica (Idade Média)</h5>
            <p>Quintas puras, mas terças muito altas. Combinava com música construída sobretudo com quintas e oitavas.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Mesotônica (Renascimento &amp; início do Barroco)</h5>
            <p>Terças maiores puras, mas uma “quinta do lobo” inutilizável. Tonalidades distantes soavam azedas e eram evitadas.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Bem temperada &amp; igual</h5>
            <p><em>O cravo bem temperado</em> de Bach (1722) mostrou que dá para tocar nas 24 tonalidades, ainda com leves diferenças de cor. O temperamento totalmente igual se impôs no século XIX e é o padrão hoje.</p>
          </div>
        </div>

        <h3>O que o afinador tem a ver com isso</h3>
        <ul class="article-steps-list">
          <li><strong>Igual:</strong> o ajuste padrão. Cada corda é afinada na altura do temperamento igual.</li>
          <li><strong>Sweetened (violão e guitarra, em “Afinação”):</strong> os trastes seguem o temperamento igual, mas, ao pressionar, a tensão da corda e a força do dedo puxam muitas notas um pouco para cima. Por isso, a afinação sweetened abaixa a maioria das cordas em 0,5 a pouco mais de 2 cents, com a corda Si como referência. Acordes abertos nas primeiras casas soam mais redondos.</li>
          <li><strong>Railsback (piano, em “Alongamento”):</strong> as cordas do piano são rígidas, e por isso seus harmônicos ficam um pouco altos. Quem afina pianos estica então as oitavas: graves mais baixos, agudos mais altos, com até 30 cents nos extremos. A curva leva o nome do físico O. L. Railsback.</li>
          <li><strong>Diapasão:</strong> 440 Hz para o Lá é o padrão internacional. Muitas orquestras afinam um pouco mais alto, em 442 ou 443 Hz; grupos barrocos, muitas vezes mais baixo, em 415 Hz. No afinador, você ajusta o valor no controle do Lá.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Abrir o afinador →</button>
        </div>
      </div>
    `},{"id":"art-jazz-voicings","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 19h18M3 12h18M3 5h18\"/><circle cx=\"7\" cy=\"19\" r=\"2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"currentColor\"/><circle cx=\"17\" cy=\"5\" r=\"2\" fill=\"currentColor\"/></svg>","badgeClass":"badge-peach","title":"Ouvir voicings de jazz","subtitle":"Como a terça e a sétima definem o som e quando a quinta é importante","tag":"Harmonia do jazz","render":() => `
      <div class="article-body">
        <h2>Um acorde, dois voicings</h2>
        <p class="article-lead">Voicing é a forma como as notas do acorde se distribuem entre as vozes. Ouça o C7 duas vezes. A fundamental Dó fica no baixo. Qual nota sobe?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 fechado</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 aberto</button>
          <p>A terça, Mi, salta uma oitava para cima. A sétima menor fica agora abaixo da terça. Essa nota se chama Si♭: B♭ na notação internacional e B na alemã.</p>
        </div>
        <h3>O que dá para omitir</h3>
        <p>Os dois exemplos omitem a quinta, Sol. Acima do Dó, a terça maior e a sétima menor já identificam o C7. Suba a sétima um semitom, e você tem o Cmaj7. Acrescente Ré, a nona maior, e surge o Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 sem quinta</button>
        <h3>Quando um semitom decide</h3>
        <p>Os próximos dois acordes têm a mesma fundamental, a mesma terça menor e a mesma sétima menor. Preste atenção na quinta, Sol, entre as outras notas. No segundo exemplo, ela desce um semitom.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>É essa quinta diminuta que faz o acorde meio-diminuto se destacar.</p>
        </div>
        <p>Para praticar mais maj9, 7♭9 e 7♯9, experimente o nível 4 de “Acordes (em bloco)”.</p>
      </div>`},{"id":"art-jazz-progressions","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 8h4m3 4h4m3 4h4M3 14h4m3 4h4m3 4h4M3 2h4m3 4h4m3 4h4\"/></svg>","badgeClass":"badge-sage","title":"Ouvir progressões de jazz","subtitle":"Do ii–V–I ao turnaround e à substituição tritonal","tag":"Harmonia do jazz","render":() => `
      <div class="article-body">
        <h2>Dois caminhos até Dó maior</h2>
        <p class="article-lead">Siga o baixo. Ele começa em Ré ou em Fá? As duas progressões passam pelo G7 e voltam à tônica Cmaj7. Estes exemplos começam direto. No exercício, você ouve primeiro a tônica para se orientar.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>O Dm7 é construído sobre o segundo grau. Chamamos ii7–V7–Imaj7 de ii–V–I, em resumo. O Fá do Dm7 continua no G7 e depois desce um semitom até o Mi. No segundo exemplo, o baixo começa no quarto grau.</p>
        </div>
        <h3>Em menor</h3>
        <p>Acima do Ré, você ouve agora Fá, Lá♭ e Dó. A quinta diminuta Lá♭ transforma o Dm7 em um acorde meio-diminuto (iiø7). Compare com o Fm7 (iv7). Aqui o G7 se resolve em uma simples tríade de Dó menor.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>O turnaround leva de volta ao começo</h3>
        <p>Toque a progressão duas vezes seguidas. O final aberto no G7 puxa de volta para o Cmaj7. No segundo exemplo, a terça do Am7 sobe de Dó para Dó♯. Assim, o vi7 vira a dominante secundária A7 (VI7), que leva ao Dm7.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Substituição tritonal</h3>
        <p>Troque o G7 por D♭7 (♭II7). As fundamentais Sol e Ré♭ estão a um trítono de distância. As duas notas-guia do G7, Si e Fá, continuam soando. No D♭7, o Si se escreve Dó♭. A terça e a sétima trocam de papel. O baixo desce dois semitons, de Ré por Ré♭ até Dó.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – D♭7 – Cmaj7</button>
      </div>`},{"id":"art-jazz-phrasing","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V6l10-2v12\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"16\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"Fraseado de jazz e swing","subtitle":"Notas do acorde, aproximações cromáticas, síncopes e colcheias retas ou com swing","tag":"Jazz e melodia","render":() => `
      <div class="article-body">
        <h2>Notas do acorde e notas-alvo</h2>
        <p class="article-lead">Uma linha de jazz raramente passeia pela escala ao acaso. Ela mira âncoras audíveis da harmonia, sobretudo a terça e a sétima. Quando um motivo sobre Cmaj7 pousa na sétima maior, Si, você ouve na hora aquela cor inconfundível de jazz.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Motivo sobre Cmaj7 (nota-alvo Si)</button>
          <p>Fixe primeiro a nota inicial; depois observe em qual nota do acorde a frase pousa.</p>
        </div>
        <h3>Aproximação cromática e síncope</h3>
        <p>Para chegar a uma nota-alvo com mais atração, é comum tocar logo antes uma nota de fora da escala, a um semitom de distância, como Fá♯ indo para Sol ou Mi♭ indo para Mi. Ao mesmo tempo, linhas de jazz adoram acentos nos contratempos (no “e”), ligados até o tempo seguinte. Essas síncopes dão impulso à melodia.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Síncope e aproximação cromática</button>
        <h3>Fraseado sobre ii–V–I</h3>
        <p>Em Dm7 – G7 – Cmaj7, as notas-guia se ligam por semitom: Fá (a sétima do G7) desce suavemente até Mi (a terça do Cmaj7). Acompanhar as trocas de acorde durante o ditado torna essas notas-alvo muito mais fáceis de ouvir.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Frase reta sobre ii–V–I</button>
        <h3>Colcheias retas ou com swing: mesma escrita, outra sensação</h3>
        <p>Na escrita do jazz, colcheias com swing quase sempre aparecem como colcheias normais. A sensação típica de longa–curta surge na execução, dentro de cada tempo, enquanto pausas, ligaduras, barras de compasso e o acompanhamento harmônico seguem a métrica normal.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Mesma frase: reta</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Mesma frase: swing</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Só a melodia com swing</button>
          <p><strong>Observação:</strong> a proporção 2:1 usada aqui (como semínima mais colcheia de tercina) é um modelo simplificado para o treino auditivo. No jazz ao vivo, o swing nunca é uma grade rígida: conforme o andamento, o estilo e o fraseado, pode soar mais leve, mais marcado ou mais reto. No ditado, você escreve as mesmas colcheias nos dois casos.</p>
        </div>
      </div>`},{"id":"art-enharmonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.5 5v14M9.5 4v14M3 10l9-2M3 15.5l9-2\"/><path d=\"M16 3.5V19c3-1.6 5-3.6 5-5.7 0-2.6-3.2-2.9-5-.6\"/></svg>","badgeClass":"badge-lilac","title":"Enarmonia: Fá♯ é igual a Sol♭?","subtitle":"Uma tecla, dois nomes: por que a escrita mostra para onde a nota quer ir","tag":"Harmonia e notação","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Harmonia &amp; notação</span>
        <h2>Uma tecla, dois nomes</h2>
        <p class="article-lead">
          Entre Fá e Sol, o piano tem uma única tecla preta. Às vezes ela se chama Fá♯, às vezes Sol♭. Notas que soam iguais, mas se escrevem de forma diferente, são <strong>enarmônicas</strong>. Trocar um nome pelo outro se chama <strong>troca enarmônica</strong>.
        </p>

        <h3>Estas notas dividem a mesma tecla</h3>
        <ul class="article-steps-list">
          <li><strong>Teclas pretas:</strong> Dó♯ = Ré♭, Ré♯ = Mi♭, Fá♯ = Sol♭, Sol♯ = Lá♭, Lá♯ = Si♭.</li>
          <li><strong>Teclas brancas:</strong> Mi♯ = Fá, Fá♭ = Mi, Si♯ = Dó, Dó♭ = Si. Ou seja, teclas brancas também podem ter acidente.</li>
          <li><strong>Acidentes dobrados:</strong> Fá dobrado sustenido = Sol, Si dobrado bemol = Lá.</li>
        </ul>

        <h3>Por que um nome só não basta</h3>
        <p>
          Escalas maiores e menores usam cada nome de nota exatamente uma vez. Por isso, Ré maior se escreve Ré – Mi – <strong>Fá♯</strong> – Sol – Lá – Si – Dó♯. Com Sol♭, a escala teria dois tipos de Sol e nenhum Fá. Em Ré♭ maior é o contrário: Ré♭ – Mi♭ – Fá – <strong>Sol♭</strong> – Lá♭ – Si♭ – Dó. Aqui, Fá♯ quebraria o padrão.
        </p>
        <p>
          O mesmo vale para acordes. Tríades são feitas de terças, ou seja, pulam sempre um nome de nota. Dó menor se escreve Dó – Mi♭ – Sol. Dó – Ré♯ – Sol soa igual no piano, mas já não parece uma tríade.
        </p>

        <h3>A escrita mostra a direção</h3>
        <p>
          Um sustenido costuma apontar para cima, um bemol para baixo: Sol♯ se inclina para Lá, e Lá♭ para Sol. Ouça primeiro a tecla sozinha e depois em dois contextos diferentes.
        </p>
        <div class="article-highlight-box">
          <h4>Teste de escuta: Sol♯ ou Lá♭?</h4>
          <p>O acorde do meio contém a mesma tecla nas duas vezes. Em Lá menor, ela é a terça do E7 e sobe para Lá, como sensível. Em Dó maior, é a terça do Fá menor e desce para Sol.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ Só a nota</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ Como Sol♯: Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ Como Lá♭: C – Fm – C</button>
          </div>
        </div>
        <p>
          Os intervalos também mudam de nome assim. Fá – Lá♭ é uma <strong>terça menor</strong>, e Fá – Sol♯, uma <strong>segunda aumentada</strong>. Os dois têm três semitons. O ouvido decide pelo contexto, e a notação registra essa decisão.
        </p>

        <h3>Um trítono, dois destinos</h3>
        <p>
          Com o trítono, isso fica ainda mais interessante. As teclas Si e Fá pertencem ao G7 e, escritas como Dó♭ e Fá, também ao D♭7. Os dois acordes têm em comum o núcleo mais tenso, mas se resolvem em tonalidades completamente diferentes.
        </p>
        <div class="article-highlight-box">
          <h4>Teste de escuta: mesma tensão, duas resoluções</h4>
          <p>Si – Fá é uma quinta diminuta e se fecha em Dó – Mi. Dó♭ – Fá é uma quarta aumentada e se abre em Si♭ – Sol♭.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ Só o trítono</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ G7 → C</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ D♭7 → G♭</button>
          </div>
        </div>
        <p>
          Na composição, essa ambiguidade permite chegar de surpresa a tonalidades distantes. Isso se chama <strong>modulação enarmônica</strong>. No jazz, é comum trocar o G7 diretamente por D♭7, o que se chama <strong>substituição tritonal</strong>.
        </p>

        <h3>Tonalidades também têm duplos</h3>
        <p>
          Fá♯ maior (6 ♯) e Sol♭ maior (6 ♭) usam as mesmas teclas do piano e se encontram embaixo, no círculo das quintas. Em outros pares, costuma vencer a escrita com menos acidentes: Ré♭ maior (5 ♭) em vez de Dó♯ maior (7 ♯), Si maior (5 ♯) em vez de Dó♭ maior (7 ♭).
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Ir para o círculo das quintas →</button>
        </div>

        <h3>Elas soam mesmo sempre iguais?</h3>
        <p>
          No piano e no teclado, sim, porque no temperamento igual todos os semitons têm o mesmo tamanho. Na afinação pura, não: subindo duas terças maiores puras a partir de Dó, chega-se a um Sol♯. O Lá♭ fica uma terça maior pura abaixo do Dó agudo e é cerca de 41 cents mais alto, quase meio semitom.
        </p>
        <div class="article-highlight-box">
          <h4>Teste de escuta: Sol♯ puro contra Lá♭ puro</h4>
          <p>Compare primeiro as notas sozinhas. Juntas, elas se chocam claramente.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ Sol♯ puro</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ Lá♭ puro</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ Os dois juntos</button>
          </div>
        </div>
        <p>
          Por isso, alguns órgãos e cravos do Renascimento e do Barroco tinham teclas pretas divididas. Quem canta ou toca cordas ajusta a altura ao contexto até hoje. Em melodias, uma sensível como Sol♯ muitas vezes se aproxima ainda mais da nota de chegada e fica mais alta que o Lá♭.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">Ir para o artigo sobre afinação →</button>
        </div>

        <h3>Como encontrar a escrita certa</h3>
        <ul class="article-steps-list">
          <li><strong>Confira a tonalidade:</strong> se a nota pertence à escala, use o acidente da escala.</li>
          <li><strong>Confira o acorde:</strong> escreva tríades e acordes de sétima de modo que se empilhem em terças.</li>
          <li><strong>Confira a direção:</strong> notas de passagem cromáticas costumam ser escritas com ♯ subindo (Fá – Fá♯ – Sol) e com ♭ descendo (Sol – Sol♭ – Fá).</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">Ver acidentes na pauta →</button>
        </div>
      </div>
    `},{"id":"art-check-tabs","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 5h18M3 10h18M3 15h6M3 20h6\"/><path d=\"m12.5 17.5 3 3 5.5-6\"/></svg>","badgeClass":"badge-peach","title":"Esta tablatura está certa?","subtitle":"Cinco passos para conferir de ouvido se os números estão certos","tag":"Prática","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Prática</span>
        <h2>Esta tablatura está certa?</h2>
        <p class="article-lead">As tablaturas da internet muitas vezes são escritas por fãs, de ouvido. Algumas são muito precisas; outras têm números errados. Estes cinco passos mostram se dá para confiar em uma tablatura.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Nosso exemplo</h4>
          <p>Este é o riff como está na tablatura. Quando ele é tocado, um ponto soa diferente. Você encontra antes de continuar lendo?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Como está escrito</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Como é tocado</span></button>
          </div>
        </div>

        <h3>1. Confira afinação e capotraste</h3>
        <p>Olhe primeiro o alto da tablatura. É ali que costumam estar a afinação e a casa do capotraste. Se <strong>tudo soa grave ou agudo demais na mesma medida</strong>, os números provavelmente estão certos, e só falta o capotraste ou a afinação.</p>
        <div class="article-highlight-box tab-example">
          <h4>Mesmas posições, com e sem capotraste</h4>
          <p>Com capotraste na casa 2, o riff inteiro soa um tom acima.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Sem capotraste</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Capotraste na casa 2</span></button>
          </div>
        </div>

        <h3>2. Compare a primeira nota</h3>
        <p>Toque só a primeira nota e repita cantando. Depois, ouça o começo da gravação. É a mesma nota? Só vale a pena conferir o resto quando o começo está certo.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">Primeira nota</span></button>
        </div>

        <h3>3. Siga a melodia</h3>
        <p>Murmure a melodia e acompanhe a tablatura com o dedo. Quando o dedo vai para uma corda mais aguda ou uma casa mais alta, a melodia costuma subir. Cuidado na troca de corda: a casa 5 da corda Lá soa exatamente como a corda Ré solta.</p>

        <h3>4. Bata o ritmo</h3>
        <p>Muitas tablaturas da internet não mostram o ritmo. Bata junto com a gravação e fale os números. Assim você percebe quais notas são curtas.</p>
        <div class="article-highlight-box tab-example">
          <h4>Mesmos números, outro ritmo</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Nosso riff</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Outro ritmo</span></button>
          </div>
        </div>

        <h3>5. Confira os pontos suspeitos um por um</h3>
        <p>Se algo soar torto, toque só essa nota e a anterior. Depois experimente uma casa acima e uma casa abaixo. Muitas vezes é só uma casa ou a corda vizinha.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>A solução</h4>
          <p>A terceira nota estava errada: a tablatura mostra a casa 2 na corda Lá, mas toca-se a casa 3.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Como está escrito</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Como é tocado</span></button>
          </div>
        </div>

        <h3>Sua digitação também pode ser outra</h3>
        <p>Muitas vezes, dá para tocar a mesma nota em vários lugares. Se alguém em um vídeo usa um lugar diferente do da tablatura, os dois podem estar certos. O que conta é o que você ouve.</p>

        <div class="article-highlight-box">
          <h4>A tablatura é mais antiga do que parece</h4>
          <p>Alaudistas já escreviam tablaturas há mais de 500 anos. Em 1507, saíram em Veneza os primeiros livros impressos para alaúde, de Francesco Spinacino. Na Itália, a corda mais aguda costumava ficar <strong>embaixo</strong>. Na França, usavam-se <strong>letras</strong> em vez de números: a para a corda solta, b para a casa 1. Em 1536, o espanhol Luis de Milán escreveu números e pôs a corda mais aguda em cima, como hoje.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Teoria: Tablatura →</button>
        </div>
      </div>
    `},{"id":"art-piano-comping","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M9 13v7M15 13v7\"/><path d=\"M7.5 4v9h3V4M13.5 4v9h3V4\"/></svg>","badgeClass":"badge-sage","title":"Piano: da folha de cifras à música","subtitle":"Por que baixo na esquerda e tríades na direita ainda não soam como a música","tag":"Prática de piano","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Prática</span>
        <h2>Da cifra à música</h2>
        <p class="article-lead">Você conhece os acordes. Toca o baixo na esquerda e a tríade na direita, e mesmo assim não soa como a música. O problema não são as suas posições. É que a cifra deixa de fora a maior parte do que se ouve na gravação.</p>
        <p>Falta saber para onde o baixo vai, como as notas se distribuem, o ritmo, as viradas e a construção da intensidade. Aqui, tudo isso entra aos poucos, camada por camada, sempre sobre os mesmos quatro acordes.</p>
        <div class="article-highlight-box comping-example">
          <h4>Nas duas vezes, a cifra diz C, G, Am, F</h4>
          <p>Ouça primeiro as duas versões. No gráfico, cada linha é uma tecla, do agudo ao grave, e os blocos mostram quando ela soa. Toque em um acorde para ouvir só aquele compasso.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Como na cifra</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Como na música</span></button>
          </div>
        </div>
        <h3>1. Primeiro ouvir: quem toca o quê?</h3>
        <p>Na gravação, geralmente toca uma banda inteira. Você tem duas mãos. Por isso, não tente copiar tudo. Traduza o que mais importa.</p>
        <ul class="article-steps-list">
          <li><strong>Baixo e bumbo</strong> viram a sua mão esquerda.</li>
          <li><strong>Caixa ou palmas</strong> viram acentos na direita, geralmente em 2 e 4.</li>
          <li><strong>Chimbal ou guitarra</strong> viram notas suaves no meio, muitas vezes com o polegar.</li>
          <li><strong>Cordas e pads</strong> viram notas sustentadas e pedal.</li>
          <li><strong>O riff que todo mundo reconhece</strong> vai no topo da mão direita.</li>
          <li><strong>A voz</strong> não é você quem toca. Deixe espaço para ela.</li>
        </ul>
        <p>Ouça o refrão três vezes: uma só pelo baixo, uma só pela bateria e uma pelo que você cantarolaria junto. A partir disso, escolha <strong>uma linha de baixo, um ritmo e um elemento marcante</strong>. Raramente é preciso mais.</p>
        <h3>2. Mão esquerda: o baixo tem um destino</h3>
        <p>Se você só coloca a fundamental no tempo 1, saem quatro acordes separados. Na música, o baixo toca uma linha que os liga. Há três caminhos para isso:</p>
        <ul class="article-steps-list">
          <li><strong>Pegue emprestado o ritmo do bumbo.</strong> Muito comum: 1, o “e” do 2 e 3.</li>
          <li><strong>Caminhe em vez de saltar.</strong> Coloque Si no baixo do acorde de Sol, e a linha fica Dó, Si, Lá. Na cifra, isso se escreve G/B.</li>
          <li><strong>Toque uma nota de ligação logo antes da troca.</strong> Aqui, um Sol leva de Lá a Fá e, depois, de Fá de volta a Dó.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Das fundamentais à linha</h4>
          <p>A mão direita continua igual. Só a esquerda muda.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Só fundamentais</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Linha de baixo</span></button>
          </div>
        </div>
        <h3>3. Mão direita: som, não tríades</h3>
        <p>No pop, tríades simples aparecem menos do que a cifra sugere. Três coisas fazem a diferença:</p>
        <ul class="article-steps-list">
          <li><strong>Uma nota fica parada.</strong> Aqui, o Sol combina com os quatro acordes. Ele transforma o Am em Am7, e, sem a terça, Lá, o F soa aberto e amplo (Fsus2).</li>
          <li><strong>Notas dobradas saem.</strong> Se o Si já está no baixo, você não precisa dele de novo na direita.</li>
          <li><strong>A nota de cima é a que mais conta.</strong> Ela é ouvida como uma pequena melodia, aqui Dó, Ré, Dó, Dó. Se bater com a voz, procure outra posição.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Tríades ou som aberto?</h4>
          <p>A linha de baixo é a mesma. Na direita, só se movem as notas que precisam se mover.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Tríades</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Som aberto</span></button>
          </div>
        </div>
        <h3>4. As duas mãos tocam um só groove</h3>
        <p>Esta costuma ser a parte mais difícil. Muita gente pratica direita e esquerda separadas e depois junta. Mas o groove só nasce <strong>entre</strong> as mãos. Por isso, divida a mão direita: as notas de cima ficam nos tempos, e o polegar toca baixinho no meio. Com o baixo, isso dá colcheias constantes, como um chimbal.</p>
        <p>Bata primeiro na mesa e fale: “juntas, polegar, cima, juntas, juntas, polegar, cima, polegar.” Só vá para as teclas quando isso fluir.</p>
        <div class="article-highlight-box comping-example">
          <h4>Sustentado ou com groove?</h4>
          <p>As mesmas notas, só distribuídas de outro jeito no compasso.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Acordes sustentados</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Com groove</span></button>
          </div>
        </div>
        <h3>5. O acorde chega antes do que você pensa</h3>
        <p>Em muitas músicas pop, o acorde não muda no tempo 1, mas já no “e” do 4. O baixo continua caindo no 1. Esse pequeno deslocamento empurra a música para a frente; sem ele, ela pode soar dura. No gráfico, um contorno tracejado marca uma nota que ainda soa do compasso anterior.</p>
        <div class="article-highlight-box comping-example">
          <h4>No tempo 1 ou antes?</h4>
          <p>Preste atenção no momento entre dois compassos. Pratique a troca antecipada primeiro em um só ponto, por exemplo, antes do F.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Troca no tempo 1</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Troca antecipada</span></button>
          </div>
        </div>
        <h3>6. Toque nos espaços</h3>
        <p>Quando ninguém está cantando, o piano pode responder. Três a cinco notas bastam, e a última leva ao próximo acorde. Em Dó maior, <strong>Dó, Ré, Mi, Sol e Lá</strong> combinam com os quatro acordes. Se a música tem um riff conhecido, use-o em vez de uma virada sua. Ele revela qual é a música mais rápido que qualquer acorde bonito.</p>
        <div class="article-highlight-box comping-example">
          <h4>O quarto compasso responde</h4>
          <p>O gráfico mostra o compasso com a virada.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Sem virada</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Com virada</span></button>
          </div>
        </div>
        <h3>7. Estrofe e refrão não são iguais</h3>
        <p>Muitas vezes, os mesmos poucos acordes giram pela música inteira. Mesmo assim, ela vai a algum lugar, por causa de quatro controles: quantas notas, em que altura, com que volume e quanto o baixo se move.</p>
        <ul class="article-steps-list">
          <li><strong>Introdução:</strong> o riff ou só as notas de cima.</li>
          <li><strong>Estrofe:</strong> notas longas no baixo, poucas notas em cima, muito espaço para a letra.</li>
          <li><strong>Antes do refrão:</strong> o groove entra e cresce. Ou você deixa um tempo de silêncio.</li>
          <li><strong>Refrão:</strong> oitavas na esquerda (notas simples no baixo, se sua mão for pequena), acordes cheios na direita, acentos em 2 e 4.</li>
          <li><strong>Última estrofe ou ponte:</strong> quase nada outra vez. Assim, o refrão final ganha força.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Quatro compassos de estrofe, quatro de refrão</h4>
          <p>As duas partes usam os mesmos acordes e o mesmo andamento.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Estrofe, depois refrão</span></button>
          </div>
        </div>
        <h3>8. De que tipo é a sua música?</h3>
        <p>Nem toda música balança em colcheias. Mantenha a linha de baixo e o voicing e mude só o ritmo. As músicas citadas representam um jeito de tocar. Os exemplos são pequenos padrões nossos.</p>
        <div class="article-highlight-box comping-example">
          <h4>Semicolcheias dedilhadas</h4>
          <p>Você ouve uma ondulação uniforme, como em “Someone Like You”, de Adele. A mão direita alterna baixo, cima, meio, cima sobre uma nota longa no baixo. Só a primeira nota de cada grupo de quatro é acentuada.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Semicolcheias dedilhadas</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Três, três, dois</h4>
          <p>Você ouve um padrão circular que se atrita com o pulso, como em “Clocks”, do Coldplay. Divida oito colcheias em 3 + 3 + 2 e acentue sempre a nota de cima. O pé continua marcando semínimas constantes.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Três, três, dois</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Balada em seis por oito</h4>
          <p>Dá para contar “1 2 3 4 5 6” e balançar em 1 e 4, como em “Hallelujah”, de Leonard Cohen. O baixo vem em 1 e 4, e a direita sobe e desce pelo acorde.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Balada em seis por oito</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Música de violão</h4>
          <p>O original é sobretudo um violão. Transfira a batida dele em vez de segurar tríades. Uma muito comum é “baixo, baixo cima, cima baixo cima”: mão direita em 1, 2, no “e” do 2, no “e” do 3, em 4 e no “e” do 4. No 3 não há batida, então a esquerda preenche.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Música de violão</span></button>
          </div>
        </div>
        <h3>Como abordar uma música nova</h3>
        <ol class="article-steps-list">
          <li><strong>Ouvir:</strong> o refrão três vezes, como acima. Marque na cifra onde o baixo toca e se o acorde muda no tempo 1 ou antes.</li>
          <li><strong>Baixo:</strong> toque só a linha de baixo e cantarole a melodia.</li>
          <li><strong>Voicing:</strong> procure a nota que pode ficar parada e anote as notas de cima.</li>
          <li><strong>Groove:</strong> repita em loop com só dois acordes, devagar, até conseguir falar enquanto toca.</li>
          <li><strong>Música:</strong> toque do começo ao fim. Depois, deixe a estrofe mais leve e, por último, acrescente o riff e as viradas.</li>
        </ol>
        <h3>Quando você travar</h3>
        <ul class="article-steps-list">
          <li><strong>É coisa demais ao mesmo tempo:</strong> tire camadas nesta ordem: viradas, trocas antecipadas, polegar. O baixo fica.</li>
          <li><strong>O groove tropeça na troca:</strong> pratique só a emenda, o último tempo de um compasso e o primeiro do seguinte.</li>
          <li><strong>Soa duro:</strong> confira os volumes. O baixo e as notas de cima sustentam o som, e o polegar quase não aparece.</li>
          <li><strong>Soa embolado:</strong> levante o pedal a cada nova nota do baixo e pise de novo logo depois. E, no grave da mão esquerda, toque notas simples, quintas ou oitavas em vez de tríades fechadas.</li>
          <li><strong>Tudo desmonta quando você canta:</strong> volte uma camada até as duas coisas funcionarem juntas.</li>
          <li><strong>Ninguém canta:</strong> toque a melodia no topo da mão direita, com uma ou duas notas do acorde abaixo dela nos tempos. A esquerda assume as notas do meio.</li>
          <li><strong>Mesmo assim soa errado:</strong> confie mais no ouvido que na cifra. Cifras da internet muitas vezes omitem notas do baixo e trocas rápidas.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Ferramenta: Guia de piano →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Conhecimento: Cantar &amp; tocar →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Artigo: O fenômeno dos 4 acordes →</button>
        </div>
      </div>
    `},{"id":"art-earworms","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12a9 9 0 1 1-2.6-6.4\"/><polyline points=\"18.4 2.6 18.4 5.6 15.4 5.6\"/><circle cx=\"10.2\" cy=\"14.8\" r=\"2\"/><path d=\"M12.2 14.8V8.4l3.6 1.2\"/></svg>","badgeClass":"badge-lilac","title":"Por que uma música gruda na cabeça?","subtitle":"Como repetição, expectativa e memória musical fazem uma melodia girar na cabeça","tag":"Escuta e memória","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Escuta &amp; memória</span>
        <h2>Um loop que o cérebro monta sozinho</h2>
        <p class="article-lead">
          Você ouve de passagem alguns compassos de uma música, e horas depois aquele trecho continua girando na cabeça. A psicologia da música chama isso de <strong>imagem musical involuntária</strong>; no dia a dia, é a famosa <strong>música chiclete</strong>. Uma melodia que gruda assim não é defeito do sistema, mas o resultado de <strong>repetição</strong>, <strong>expectativa</strong> e <strong>memória musical</strong> trabalhando juntas.
        </p>

        <h3>1. Repetição: por que o cérebro adora padrões</h3>
        <p>
          O que gruda quase nunca é a música inteira. Geralmente é um trecho compacto: o gancho do refrão ou um motivo curto de dois a quatro compassos. Pedaços desse tamanho cabem bem na memória de trabalho e se repetem sem esforço:
        </p>
        <ul class="article-steps-list">
          <li><strong>Contorno curto e cantável:</strong> melodias marcantes andam sobretudo em passos e saltos pequenos, fáceis de cantar (segundas e terças). O ouvido segue a linha com a naturalidade de uma frase falada.</li>
          <li><strong>Um gancho marcante:</strong> liso demais fica previsível; saltado demais é difícil de guardar. Uma melodia gruda melhor quando uma linha calma por graus conjuntos se junta a <em>um</em> salto ou toque rítmico diferente.</li>
          <li><strong>Repetição com uma pequena virada:</strong> quando o mesmo motivo volta logo, um pouco deslocado ou terminando em outra nota, ele parece familiar na hora e continua interessante.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Ouça &amp; compare: o que gruda mais?</h4>
          <p>Os dois exemplos têm a mesma tonalidade e o mesmo andamento. O primeiro usa um motivo repetido com um gancho claro para cima; o segundo passeia por saltos amplos sem repetição:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Loop que gruda (motivo + gancho)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Contraste: sem repetição</button>
          </div>
        </div>

        <h3>2. Expectativa: a atração de um loop aberto</h3>
        <p>
          O cérebro nunca ouve música de forma passiva: está sempre prevendo o próximo passo. Ele antecipa o próximo tempo, o próximo grau e, acima de tudo, o alívio harmônico de voltar para a nota de casa (a <strong>tônica</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>Pensamentos inacabados continuam ativos:</strong> quando uma frase conhecida para em um grau tenso, como a dominante ou a sensível, o ouvido percebe que falta a chegada. Como no <strong>efeito Zeigarnik</strong> das tarefas inacabadas, o cérebro mantém ideias musicais abertas mais perto da superfície do que as bem resolvidas.</li>
          <li><strong>Feito para dar a volta:</strong> muitos refrões pop e loops de 4 acordes nunca repousam em uma tônica final. O último acorde e a anacruse se inclinam direto para o compasso 1: um loop infinito de propósito.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Sinta a atração: aberto ou resolvido?</h4>
          <p>Ouça primeiro a versão aberta: ela para na sensível, <strong>Si</strong>, sobre a dominante, e a mente quase completa sozinha o <strong>Dó</strong> que falta. Depois ouça a mesma frase chegar em paz ao repouso:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Final aberto (puxa para a frente)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Final fechado (repousa)</button>
          </div>
        </div>

        <h3>3. Memória musical: o loop da escuta interna</h3>
        <p>
          Você consegue ouvir uma melodia na cabeça sem caixa de som graças à <strong>alça fonológica</strong> da memória de trabalho. É o mesmo bloquinho mental que guarda um número de telefone enquanto você o repete em silêncio; só que aqui ele guarda altura, timbre e ritmo.
        </p>
        <p>
          Nesse loop, escuta e movimento estão muito ligados: até cantar em silêncio, só na cabeça, ativa áreas motoras da voz, da respiração e do pulso. Quando uma melodia já está bem gravada na memória de longo prazo, ela costuma aparecer sempre que a atenção está só levemente ocupada: escovando os dentes, caminhando, no banho ou pegando no sono.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Gatilhos comuns do dia a dia</h5>
            <p>Uma palavra solta da letra, um ritmo parecido, como passos ou a seta do carro, um lugar conhecido ou simplesmente uma rotina tranquila, com a mente em ponto morto.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Por que isso ajuda no treino auditivo</h5>
            <p>É exatamente esse loop interno que move a <strong>audiação</strong>: ouvir por dentro, em silêncio, intervalos, graus da escala e melodias. Se músicas grudam na sua cabeça, sua memória musical já está bem acordada.</p>
          </div>
        </div>

        <h3>4. Transformar em treino e deixar ir</h3>
        <p>
          Em vez de brigar com uma melodia teimosa, trate-a como um pequeno exercício de escuta: qual salto cria o gancho? A frase termina suspensa ou repousa com calma na tônica? Muitas vezes, essa mudança para a escuta curiosa já basta para desfazer o loop.
        </p>
        <p>
          Se a música ainda se recusar a ir embora, quatro passos simples costumam ajudar:
        </p>
        <ul class="article-steps-list">
          <li><strong>Ouça até um final de verdade:</strong> dê ao cérebro a resolução que ele procura. Ouvir a música terminar com clareza muitas vezes fecha a expectativa aberta.</li>
          <li><strong>Dê outra tarefa à memória de trabalho:</strong> uma palavra cruzada rápida, ler em voz alta ou fazer contas de cabeça usam o mesmo loop interno e empurram a melodia de lado com suavidade.</li>
          <li><strong>Ouça uma melodia curta e resolvida:</strong> uma melodia simples com cadência final clara pode substituir o trecho preso na memória de trabalho.</li>
          <li><strong>Não force:</strong> quem tenta com todas as forças <em>não</em> pensar em uma melodia fica conferindo se ela ainda está lá, e o loop recomeça a cada vez.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">Ir para a referência de Melodia →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Artigo: Magnetismo musical →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Artigo: Por que meus erros voltam? →</button>
        </div>
      </div>
    `},{"id":"art-major-mood","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-chords",{size:24}):"","badgeClass":"badge-lilac","title":"Por que uma música em maior pode soar triste?","subtitle":"Quatro acordes, três versões. Como andamento e melodia mudam o clima?","tag":"Maior e emoção","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Experimento de escuta</span>
        <h2>Reencontro ou despedida?</h2>
        <p class="article-lead">Duas pessoas acenam uma para a outra na estação. O trem está chegando ou partindo? Ouça as duas versões. Qual combina com cada cena, para você?</p>

        <div class="article-highlight-box">
          <h3>O que muda na segunda vez?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Animada</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Lenta</button>
          </div>
        </div>

        <p>As duas versões usam <strong>Dó maior, Fá maior, Sol maior e de novo Dó maior</strong>. Até as notas de cima sobem exatamente do mesmo jeito. Mas, em B, cada novo acorde demora duas vezes e meia mais para chegar. Cante junto as notas de cima. No terceiro acorde, você sente a espera pela última nota?</p>

        <h3>O que “maior” diz?</h3>
        <p>Toque Dó, Mi e Sol juntos, e você ouve uma tríade de Dó maior. O Mi fica uma terça maior acima do Dó. Esse intervalo mostra que a tríade é maior. Se a música parece alegre, calma ou saudosa, depende também de <strong>como as notas se movem</strong>.</p>

        <div class="article-highlight-box">
          <h3>Agora siga a nota de cima</h3>
          <p>Compare B e C. As duas têm a mesma lentidão. Murmure junto uma linha e depois a outra.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Subindo</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · Descendo</button>
          </div>
        </div>

        <p>Em B, a linha de cima sobe grau por grau até a tônica <strong>(Sol – Lá – Si – Dó)</strong>. Em C, ela desce <strong>(Dó – Lá – Sol – Mi)</strong>. Todas as outras vozes continuam iguais. A linha descendente pode soar como um suspiro. Talvez você ouça nela até um alívio.</p>
        <p>Experimente com a própria voz. Diga “até logo” duas vezes: primeiro rápido, com a voz subindo; depois devagar, com a voz descendo. Na segunda vez, talvez você ouça um toque de tristeza na despedida. Reconhecemos esses padrões conhecidos da fala também na melodia.</p>
        <h3>De volta à estação</h3>
        <p>Toque C de novo e imagine alguém finalmente descendo do trem. Depois ouça a mesma versão enquanto imagina o trem partindo. A sensação muda? A história que você tem em mente também molda o que você sente.</p>
        <p><strong>Na próxima vez que ouvir uma música,</strong> descreva primeiro o clima. Depois preste atenção no andamento e cante a melodia junto. Só então verifique se o acorde final é maior ou menor. Assim você separa as duas perguntas, mesmo quando uma despedida está em maior.</p>
      </div>
    `},{"id":"art-missing-fundamental","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"A nota que nem está lá","subtitle":"O que você ouve quando o Lauschebär tira a nota mais grave?","tag":"Psicoacústica","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Experimento de escuta</span>
        <h2>Você consegue continuar murmurando a mesma nota?</h2>
        <p class="article-lead">O Lauschebär misturou cinco tons puros em um só som. Na segunda vez, ele deixa de fora o mais grave. Ouça em volume moderado, com fones, se quiser.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Primeiro ouvir, depois murmurar</h3>
          <p>Toque o som 1 e murmure a nota que fica no ouvido. Agora toque o som 2. Você precisa murmurar mais agudo?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ Som 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Som 2</button>
          </div>
        </div>

        <p>O segundo som pode parecer mais fino ou mais claro, mas você consegue continuar murmurando na mesma altura. Nesse caso, a principal mudança está no <strong>timbre</strong>. Se você ouvir notas agudas separadas, ouça a nota grave sozinha e repita a comparação.</p>

        <h3>Qual nota falta?</h3>
        <p>O tom mais grave do som 1 vibra 220 vezes por segundo. Esse é o <strong>som fundamental</strong>, um Lá de 220 Hz. Acima dele há quatro <strong>harmônicos superiores</strong> em 440, 660, 880 e 1100 Hz. No som 2, o Lauschebär toca só esses quatro.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Desmonte o som 2</h3>
          <p>Ouça primeiro a nota que falta. Depois observe como os quatro harmônicos soam agudos sozinhos. Você reconhece de novo o Lá grave quando os quatro tocam juntos?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ Só 220 Hz</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Harmônicos um por um</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Harmônicos juntos</button>
          </div>
        </div>

        <h3>De onde vem o Lá grave?</h3>
        <p>Imagine quatro rodas, cada uma com um ponto vermelho na borda. Todos os pontos começam em cima. Quando a primeira roda completa duas voltas, as outras completam exatamente três, quatro e cinco. Agora todos os pontos estão em cima de novo.</p>
        <p>Os quatro harmônicos vibram duas, três, quatro e cinco vezes mais rápido que o som fundamental ausente. O padrão conjunto se repete <strong>220 vezes por segundo</strong>. O ouvido pode perceber uma altura de 220 Hz, embora o app não toque nenhuma onda senoidal nessa frequência. Isso se chama <strong>fundamental ausente</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>Desta vez, o Lá continua grave?</h3>
          <p>Compare o som 2 com o som 3. O tom mais grave tocado ainda é 440 Hz. Os números abaixo das barras são frequências em hertz. Linhas tracejadas marcam tons ausentes.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Som 2 · Quatro harmônicos
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ Som 3 · Só 440 e 880 Hz
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>Sem 660 e 1100 Hz, sobram só duas rodas. Quando uma completa uma volta, a outra completa duas. Os dois pontos voltam ao topo na metade do tempo. O padrão agora se repete 440 vezes por segundo. Se antes você ouvia o Lá grave, talvez agora ouça a altura saltar <strong>uma oitava para cima</strong>.</p>
        <h3>O grave no alto-falante do celular</h3>
        <p>Talvez você já tenha notado isso em um alto-falante pequeno. Ele quase não reproduz as notas mais graves de uma linha de baixo, e mesmo assim dá para cantarolar junto. Muitas vezes, os harmônicos mostram para onde o baixo vai.</p>
      </div>
    `},{"id":"art-song-intervals","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Por que não reconheço intervalos nas músicas?","subtitle":"Encontre a terça maior em uma melodia e cante a nota que falta.","tag":"Intervalos em músicas","render":() => `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Experimento de escuta</span>
        <h2>Onde está o salto?</h2>
        <p class="article-lead">Duas notas, um momento para pensar, e você sabe a resposta. Em uma música, a melodia já andou três notas enquanto você ainda pensa. Experimente alguns caminhos para reencontrar o ponto.</p>

        <div class="article-highlight-box">
          <h3>Primeiro sozinho, depois na frase</h3>
          <p>Ouça as duas notas da flauta e repita murmurando. De Dó até Mi, para cima, são quatro semitons: uma <strong>terça maior</strong>. Agora toque a melodia com piano. Levante um dedo quando ouvir a flauta dar o mesmo salto.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ Só Dó e Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Flauta com piano</button>
          </div>
        </div>

        <h3>O que torna mais difícil?</h3>
        <p>No exercício, você já sabe quais duas notas comparar. Na música, primeiro é preciso <strong>seguir uma voz</strong> e nela <strong>escolher duas notas vizinhas</strong>. Se você passar de uma nota grave do piano para a flauta, vai ouvir um intervalo bem diferente.</p>
        <p>O ritmo também conta. No primeiro exemplo, houve tempo para murmurar o Dó. Na melodia, o Mi vem só um quarto de segundo depois do Dó. O Mi longo se destaca muito mais. Esse é o seu ponto de partida.</p>

        <div class="article-highlight-box">
          <h3>Volte uma nota a partir da nota longa</h3>
          <p>Ouça a flauta sem piano. Cante junto o Mi longo do meio. Ouça de novo e acrescente a nota curta logo antes dele.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Só a flauta</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">Mi</span><span data-pitch="D">Ré</span><span class="target" data-pitch="C">Dó</span><span class="target" data-pitch="E">Mi</span><span data-pitch="F">Fá</span><span data-pitch="D">Ré</span><span data-pitch="C">Dó</span>
          </div>
          <p>A flauta toca Mi – Ré – <strong>Dó – Mi</strong> – Fá – Ré – Dó. A terceira e a quarta nota formam a terça maior que você procura.</p>
        </div>

        <h3>Você já ouve a próxima nota?</h3>
        <p>Desta vez, a flauta para depois do Dó. Imagine a próxima nota e então cante-a com a sílaba “na”. Toque a frase inteira e cante junto por cima do piano.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ Até o Dó</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Conferir com piano</button>
        </div>

        <h3>Como uma música conhecida pode ajudar?</h3>
        <p>O começo de uma música conhecida pode ajudar você a reconhecer uma terça. Mas talvez você só perceba o salto quando o ritmo e as notas seguintes também combinam com a música. Experimente cantar só as duas notas do salto. Pare depois da segunda. Cante o par rápido, depois devagar e depois a partir de outra nota inicial.</p>

        <div class="article-highlight-box">
          <h3>Teste de escuta com nova nota inicial</h3>
          <p>As duas melodias começam com Sol e Fá. Preste atenção no salto da <strong>segunda para a terceira nota</strong>. Em qual melodia a flauta sobe uma terça maior a partir de Fá?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ Melodia A</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ Melodia B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Solução do teste de escuta</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>Melodia B.</strong> De Fá a Lá são quatro semitons, como de Dó a Mi. Na melodia A, a flauta vai de Fá a Lá♭, só três semitons para cima. É uma terça menor. Cante o Fá nos dois exemplos e observe até onde você precisa subir em seguida.</p>
            </div>
          </details>
        </div>

        <h3>Experimente com a sua próxima música</h3>
        <p>Encontre uma nota longa no refrão. Volte alguns segundos. Cante só a nota anterior e depois a própria nota longa. Repita as duas notas em “na”, sem a letra. Você acaba de transformar uma música em seu próprio exercício de intervalos.</p>
      </div>
    `},{"id":"art-downbeat","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-rhythm",{size:24}):"","badgeClass":"badge-sage","title":"Onde está o “1”?","subtitle":"Entre no meio de um groove e encontre o primeiro tempo do compasso.","tag":"Pulso e compasso","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Experimento de escuta</span>
        <h2>O pé já está batendo. Quando você diz “um”?</h2>
        <p class="article-lead">Você liga o rádio. A banda já está tocando, e em poucos segundos você bate o pé junto. Agora tente dizer “um” no momento certo. O que mostra quando um novo compasso começa?</p>
        <div class="article-highlight-box">
          <h3>Entrar no meio do compasso</h3>
          <p>Bata o pé com os toques claros e constantes do chimbal. Mantenha o pé batendo e bata a mão só onde você acha que cai o tempo 1. A mão deve bater uma vez a cada quatro batidas do pé.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Groove A</span><span class="demo-action">Tocar</span></button>
          <p>O trecho começa no tempo um, dois, três ou quatro? Ouça de novo, se quiser, antes de conferir a resposta.</p>
        </div>

        <h3>O que cada instrumento revela</h3>
        <p>O <strong>chimbal</strong> dá o pulso aqui. Os toques têm a mesma distância entre si. Em <strong>4/4</strong>, você agrupa esses tempos de quatro em quatro. O primeiro tempo de cada grupo é o tempo forte do compasso, o “um”.</p>
        <p>A <strong>caixa</strong> soa como uma palma seca. Neste groove, ela cai nos tempos dois e quatro. Diga “dois” e “quatro” alternadamente a cada palma. Se você trocar os dois, eles também combinam com a caixa.</p>
        <p>Agora preste atenção no <strong>bumbo</strong> grave. Ele alterna entre um golpe só e dois golpes bem próximos. Qual deles coincide com o piano?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Conferir o groove A e contar junto</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Você entra no <strong>tempo dois</strong>. Conte “dois – três e – quatro – <strong>um</strong>”. O segundo golpe grave cai no “e”. Mantenha o pé constante. Só na quarta batida do pé você ouve o piano junto com o golpe único do bumbo.</p>
            <p>Um clique claro de madeira marca agora cada tempo 1. Os números mostram onde você está no compasso.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Contar o groove A</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Tocar</span></button>
          </div>
        </details>

        <h3>O tempo 1 precisa ser o mais forte?</h3>
        <p>Não. O tempo 1 é uma posição no compasso. A banda pode tocar baixinho ali ou até deixar uma pausa. Conte “um, dois, três, quatro” em voz alta. Na próxima vez, só pense o “um” e volte no “dois”. O pé guarda o lugar do tempo que falta.</p>

        <div class="article-highlight-box">
          <h3>Agora sem bumbo no tempo 1</h3>
          <p>O segundo trecho começa em outro lugar. O bumbo toca agora só o golpe duplo. Bata a mão de novo no tempo 1. Em qual tempo o trecho começa?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Groove B</span><span class="demo-action">Tocar</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Conferir o groove B e contar junto</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>O golpe duplo revela o <strong>tempo três</strong>. Conte “três e – quatro – <strong>um</strong>”. O piano entra na terceira batida do pé. É ali que começa o novo compasso, embora o bumbo fique em silêncio.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Contar o groove B</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Tocar</span></button>
          </div>
        </details>

        <h3>Experimente com a sua próxima música</h3>
        <p>Primeiro bata junto sem contar. Procure um padrão de baixo que recomeça ou uma troca de acorde. Tente contar a partir do um ali e continue por alguns compassos. Ainda combina na próxima volta? Se você só ouve um pulso constante, várias contagens podem servir. Espere outra voz entrar.</p>
      </div>
    `},{"id":"art-finding-key","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-sage","title":"Como descobrir a tonalidade de ouvido?","subtitle":"Murmure a nota de casa e distinga maior e menor","tag":"Ouvir a tonalidade","render":() => `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Experimento de escuta</span>
        <h2>Como você terminaria a melodia?</h2>
        <p class="article-lead">A flauta e o piano param logo antes do fim. Murmure a nota que daria à melodia um final satisfatório. O nome dela, você descobre já já.</p>

        <div class="article-highlight-box">
          <h3>Encontre a sua nota</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Melodia sem o final</button>
          </div>
          <p>Continue murmurando e toque estas notas uma por uma. Qual é igual à sua? Uma oitava acima ou abaixo também vale.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Dó</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ Ré</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ Mi</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Qual nota parece a casa?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>A flauta para em Mi. Você continuou murmurando esse Mi? Experimente descer um tom até <strong>Ré</strong>. Ouça como a tensão do piano se desfaz quando você chega. Ré é a <strong>tônica</strong>, a nota de casa desta tonalidade.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Conferir o final</button>
            </div>
          </details>
        </div>

        <h3>Maior ou menor?</h3>
        <p>Murmure a mesma nota de casa sobre os dois finais. Nas duas vezes, a flauta pousa em Ré. Preste atenção na nota mais aguda do piano no acorde final.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Ré maior</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ Ré menor</button>
        </div>
        <p>Você ouve o Fá♯ logo no começo. O final em <strong>Ré maior</strong> o traz de volta. No segundo final, só esse Fá♯ desce um semitom, até Fá. A terça maior acima de Ré vira uma terça menor. A cor do acorde final muda, e a nota que você murmura continua a mesma.</p>

        <div class="article-highlight-box">
          <h3>Mais uma vez, sem ajuda</h3>
          <p>A flauta começa em Mi. Onde você quer pousar no final? Murmure sua nota final e encontre-a em um instrumento. Ouça de novo o primeiro acorde do piano. Ele soa maior ou menor?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Segunda melodia</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Revelar a tonalidade</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Do Sol♯, a última nota da flauta, suba um semitom até <strong>Lá</strong>. O piano volta ao acorde inicial. Lá, Dó e Mi formam <strong>Lá menor</strong>. Para Lá maior, o Dó subiria para Dó♯.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Murmurar junto em Lá</button>
            </div>
          </details>
        </div>

        <h3>Experimente com uma música</h3>
        <p>Pause logo antes do fim de um verso do refrão. Murmure a nota com que você terminaria o verso. Procure-a no piano, tecla por tecla. Você não precisa de ouvido absoluto para isso. Monte sobre essa nota uma tríade maior e uma menor e compare cada uma com o ponto em que o refrão repousa.</p>
        <p>Teste um segundo ponto da música. Uma melodia também pode terminar na terça ou na quinta. Nem uma lista de todas as notas resolve sempre a dúvida: Dó maior e Lá menor natural têm as mesmas sete notas. O que conta é se você quer sempre voltar para Dó ou para Lá.</p>
        <p>As duas parecem possíveis? Alguns loops de acordes deixam a questão em aberto. E, se a nota de casa parece outra na estrofe e no refrão, talvez a tonalidade tenha mudado.</p>
      </div>`},{"id":"art-hearing-the-band","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Por que só ouço a melodia?","subtitle":"Destaque baixo, bateria e piano quando a banda inteira toca.","tag":"Escuta direcionada","render":() => `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Experimento de escuta</span>
        <h2>O que você vai repetir?</h2>
        <p class="article-lead">Deixe a banda tocar uma vez. Quando ficar em silêncio, murmure ou bata a primeira coisa que ficou no seu ouvido.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>A banda inteira</span><span class="demo-action">Tocar</span></button>
        <p>Foram quatro notas agudas, cada uma mais grave que a anterior? Você seguiu as cordas. Talvez tenham sido as notas rápidas do piano ou a batida grave do bumbo.</p>

        <h3>Uma voz entre muitas</h3>
        <p>Imagine uma mesa cheia de amigos. Todo mundo fala ao mesmo tempo. Aí você ouve o seu nome e, de repente, consegue acompanhar a conversa na outra ponta.</p>
        <p>Na música, também dá para mudar o foco da atenção. Quando as notas têm o mesmo timbre e ficam na mesma altura ou andam em passos pequenos, é fácil ouvi-las como uma linha só. E, quando você começa a cantar junto na cabeça, costuma ficar com ela.</p>
        <p>Então, como encontrar o baixo? Dê ao ouvido algo que ele reconheça. O Lauschebär pede ao resto da banda que espere um momento.</p>

        <div class="article-highlight-box">
          <h3>Primeiro sozinho, depois juntos</h3>
          <p>Escolha um instrumento. Depois de dois compassos, ele recomeça, e os outros entram. Fique com a sua voz. Com fones, o baixo pode ser mais fácil de ouvir que no alto-falante do celular.</p>
          <p><strong>Baixo</strong> · Murmure junto as quatro notas graves. Para que lado vai o salto da última?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Baixo, depois banda</span><span class="demo-action">Tocar</span></button>
          <p><strong>Bateria</strong> · Bata no joelho com o golpe grave e bata palma no golpe mais claro. Você consegue continuar alternando quando a banda entra?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Bateria, depois banda</span><span class="demo-action">Tocar</span></button>
          <p><strong>Piano</strong> · Caminhe com os dedos sobre a mesa nas quatro primeiras notas. Você ouve que o próximo grupo recomeça mais grave?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Piano, depois banda</span><span class="demo-action">Tocar</span></button>
        </div>

        <h3>Agora sem ajuda</h3>
        <p>Aqui está a mesma mixagem do começo. Siga o baixo até o fim. Na última nota, o baixo e as cordas se movem na mesma direção?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Ouvir a banda de novo</span><span class="demo-action">Tocar</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Comparar as duas últimas notas</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>O baixo salta <strong>para cima</strong>. Pouco depois, as cordas dão mais um passo <strong>para baixo</strong>. Toque o trecho duas vezes e desenhe cada movimento no ar com a mão, um de cada vez.</p>
          </div>
        </details>

        <h3>Experimente com a sua música favorita</h3>
        <p>Escolha um refrão que você sabe cantar. Na primeira vez, só bata o ritmo do baixo. Na segunda, cante junto. Onde o baixo faz algo interessante enquanto você segura uma nota longa?</p>
        <p>A direção também ajuda a destacar um instrumento. Em <strong>Palco sonoro e panorama</strong>, use fones para descobrir onde ele está entre esquerda e direita.</p>
      </div>`},{"id":"art-shepard","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"A escala que nunca termina","subtitle":"Ouça a escala de Shepard e descubra como três vozes constroem uma escada sem fim.","tag":"Ilusão auditiva","render":() => `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Experimento de escuta</span>
        <h2>Até que altura vai a escada?</h2>
        <p class="article-lead">O Lauschebär construiu uma escada de sons. Feche os olhos e mova a mão um pouco a cada passo. Onde está a sua mão quando a última nota some?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>A escada de sons</span><span class="demo-action">Tocar</span></button>
        <p>Quanto a última nota soa mais aguda que a primeira? Dê um palpite. Um passo pequeno, uma oitava ou até várias oitavas?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Só a primeira e a última nota</span><span class="demo-action">Tocar</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Até onde você chegou?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Você está de volta ao começo. Depois de doze semitons, ouve-se exatamente o mesmo som do início. Neste exemplo, você deu três voltas. Se a sua mão está lá no alto, a ilusão funcionou.</p>
          </div>
        </details>

        <h3>Quem dá o próximo passo?</h3>
        <p>Imagine três pessoas cantando a mesma melodia. Uma voz canta no grave, a segunda uma oitava acima e a terceira mais uma oitava acima. As três sobem juntas, um semitom por vez.</p>
        <p>Agora a voz mais aguda fica cada vez mais fraca. Ao mesmo tempo, uma voz suave lá embaixo aparece com mais clareza. Você consegue seguir a subida, embora o som como um todo continue na mesma região. Essa ilusão se chama <strong>escala de Shepard</strong>.</p>

        <div class="article-highlight-box">
          <h3>Ouça as três camadas</h3>
          <p>O Lauschebär usa tons senoidais puros como vozes. Cada barra representa um som do ciclo. A altura dela mostra o volume daquela camada na mistura. Comece por cima.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Camada aguda</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Tocar</span></button>
          <p>As notas sobem e somem quase sem que se perceba. Quando você as perde?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Camada grave</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Tocar</span></button>
          <p>Esta começa no silêncio. Você ouve as notas graves aparecendo aos poucos?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Camada média</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Tocar</span></button>
          <p>Esta voz é mais forte no meio do ciclo. Ela liga as outras duas.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Um ciclo com todas</span><span class="demo-action">Tocar</span></button>
          <p>No fim, a voz grave tem a mesma altura e o mesmo volume que a voz média tinha no começo. A voz média ocupou o lugar da aguda. Agora o próximo ciclo pode começar.</p>
        </div>

        <h3>Dá para descer também?</h3>
        <p>Vire a escada. Qual ponta precisa sumir agora para a descida continuar?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>Descer a escada</span><span class="demo-action">Tocar</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Conferir a direção</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Desta vez, é a voz mais grave que some. Uma nova entra em cima. Se você ouvir a passagem, preste atenção na próxima vez só na distância entre dois sons seguidos.</p>
          </div>
        </details>

        <h3>Na próxima vez que ouvir música</h3>
        <p>Quando ouvir uma longa subida até o refrão, preste atenção no baixo. Ele sobe com a melodia, fica em uma nota ou recomeça mais grave no caminho? Toque o trecho duas vezes e siga uma voz diferente em cada uma.</p>
        <p>No treino de frequências, você pratica distinguir os registros grave, médio e agudo com tons senoidais isolados.</p>
      </div>`},{"id":"art-matching-pitch","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("type-mic",{size:24}):"","badgeClass":"badge-sage","title":"Por que ouço a nota, mas não acerto ao cantar?","subtitle":"Guarde uma nota na mente e murmure-a sem microfone","tag":"Acertar as notas","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Experimento de escuta</span>
        <h2>Você ainda ouve a nota quando ela se cala?</h2>
        <p class="article-lead">Escolha uma nota confortável para murmurar. Deixe-a sumir. Ouça-a de novo na cabeça e então murmure em “mmm”. Este experimento não precisa de microfone.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Nota grave</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Nota média</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Nota aguda</button>
        </div>
        <p>Continue murmurando e toque no mesmo botão outra vez. Sua voz está acima da nota, abaixo ou exatamente nela? Na dúvida, deslize um pouco para cima. Se a distância aumentar, tente deslizar para baixo.</p>

        <div class="article-highlight-box">
          <h3>A segunda nota é mais aguda ou mais grave?</h3>
          <p>Ouça os dois pares e decida para que lado cada um vai. Por enquanto, só ouça. Depois toque cada par de novo e repita murmurando só a segunda nota.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Par de notas A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Par de notas B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Onde os dois pares chegam?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>O par <strong>A</strong> sobe e o par <strong>B</strong> desce. Os dois chegam à mesma nota. Continue murmurando a segunda nota de A enquanto toca B. A primeira nota soa acima da sua voz. Se você manteve a altura, a segunda coincide com ela.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Conferir a nota-alvo</button>
            </div>
          </details>
        </div>

        <h3>Por que você ouve antes de conseguir cantar?</h3>
        <p>Para dizer “mais aguda”, basta <strong>comparar</strong> duas notas. Para repetir uma delas cantando, também é preciso <strong>imaginar</strong> a altura no silêncio. Depois, a voz precisa <strong>começar</strong> exatamente nessa altura, desde o primeiro “mmm”. Dá para ouvir na hora que você começou baixo demais e mesmo assim precisar de um momento para achar a nota.</p>
        <p>Tente de novo. Desta vez, murmure junto enquanto a nota ainda soa. Pare por um momento e volte no silêncio. Quando isso ficar fácil, espere mais uma respiração antes de começar.</p>

        <h3>Um pouquinho alto ou uma oitava inteira acima?</h3>
        <p>Os dois exemplos começam na nota grave de antes. Quanto a sua voz precisaria subir em cada um?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Pequena diferença</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Uma oitava</button>
        </div>
        <p>No primeiro exemplo, a segunda nota está menos de um semitom acima. Uma pequena correção basta. No segundo, as duas notas são <strong>Ré</strong>. O Ré agudo vibra duas vezes mais rápido. As duas notas se fundem tão bem que talvez você cante uma oitava inteira acima sem perceber de início.</p>
        <p>Se o Ré grave for grave demais para você, use o Ré agudo como alvo. Agora você pode prestar atenção em pequenas correções para cima ou para baixo em uma região confortável.</p>

        <h3>Entrar no refrão</h3>
        <p>Toque o começo de um refrão conhecido e pause logo depois da primeira nota. Volte alguns segundos. Murmure a nota baixinho antes de a voz entrar. Onde você chega quando tenta de novo, desta vez cantando logo a primeira palavra?</p>
        <p>Se quiser um retorno pelo microfone, experimente <strong>Cantar graus</strong>.</p>
      </div>`},{"id":"art-kodaly-method","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-lilac","title":"O método Kodály","subtitle":"Desenvolvendo a audição interna com voz, sílabas e sinais manuais","tag":"Método","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Pedagogia musical e percepção auditiva</span>
        <h2>A música pertence a todos — começando pela sua própria voz</h2>
        <p class="article-lead">
          <em>“A música pertence a todos”</em> — essa convicção guiou o compositor e educador húngaro <strong>Zoltán Kodály</strong> (1882–1967). Em vez de começar por um instrumento ou por regras teóricas secas, sua abordagem parte do instrumento que todo mundo já carrega consigo: <strong>a voz humana</strong>. Primeiro cantar e ouvir, depois nomear e ler — é assim que a <strong>audição interna</strong> cresce.
        </p>

        <div class="article-highlight-box">
          <h3>Experimento auditivo: do chamado So–Mi à escala completa</h3>
          <p>
            Kodály não começa pelos doze semitons. O ponto de partida é o intervalo mais natural das cantigas infantis no mundo inteiro: a terça menor descendente <strong>So–Mi</strong> (chamada de <strong>Sol–Mi</strong> nos exercícios do Lauscher), como um chamado brincalhão de <em>“cuco!”</em>. Em seguida vem <strong>La</strong>, depois <strong>Do</strong> e <strong>Re</strong> — formando a <strong>escala pentatônica</strong>, sem semitons. Só quando esses cinco sons já soam naturais entram <strong>Fa</strong> e <strong>Ti</strong> (o 7º grau relativo, para diferenciar do Si fixo) com a atração de seu semitom.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ So–Mi (terça menor)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ So–La–So–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Pentatônica (Do–Re–Mi–So–La)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ Com Fa e Ti (escala maior)</button>
          </div>
          <p>
            Cantarole <strong>So–Mi</strong> baixinho primeiro. Depois ouça como a escala pentatônica soa aberta e estável — e como <strong>Fa</strong> e <strong>Ti</strong>, no quarto exemplo, trazem de repente uma tensão que puxa em direção a Mi e Do.
          </p>
        </div>

        <h3>Quatro ferramentas que se reforçam entre si</h3>
        <p>
          Kodály não inventou cada peça de seu método do zero. Junto com professores e colegas húngaros, reuniu ideias já comprovadas de toda a Europa e as uniu em um caminho coerente, das primeiras canções ao solfejo fluente à primeira vista.
        </p>

        <h3>1. Solfejo relativo ou dó móvel (Do–Re–Mi–Fa–So–La–Ti)</h3>
        <p>
          Vindo desde <em>Guido d’Arezzo</em> até a <em>Tonic Sol-fa</em> inglesa (Sarah Glover e John Curwen), o dó móvel coloca sempre o <strong>Do</strong> na tônica de uma tonalidade maior — esteja a música em Dó maior, Fá maior ou Mi♭ maior. Seu ouvido aprende o <strong>papel</strong> de cada som na tonalidade em vez de alturas fixas isoladas.
        </p>
        <div class="article-highlight-box">
          <h4>Comparação auditiva: outra tonalidade, mesmas sílabas</h4>
          <p>
            Os dois exemplos tocam exatamente o mesmo motivo <strong>Do–Mi–So–La–So–Mi–Do</strong> — primeiro com Dó como Do, depois com Fá como Do. Preste atenção na sensação dos graus da escala, e não nos nomes fixos das notas:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Motivo em Dó maior (Do = Dó)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Motivo em Fá maior (Do = Fá)</button>
          </div>
        </div>
        <p>
          <strong>E nas tonalidades menores?</strong> No ensino Kodály húngaro, a relativa menor começa em <strong>La</strong> (<em>La–Ti–Do–Re–Mi–Fa–So</em>), mantendo as mesmas sílabas entre o modo maior e o seu relativo menor. No Lauscher, o Solfejo em inglês e alemão usa por padrão o <strong>menor baseado em Do</strong> (<em>Do–Re–Me–Fa–Sol–Le–Te</em> com ♭3, ♭6, ♭7), enquanto húngaro, japonês e coreano usam o <strong>menor baseado em La</strong>. Os dois caminhos treinam o mesmo ouvido funcional.
        </p>

        <h3>2. Sinais manuais de Curwen</h3>
        <p>
          Desenvolvidos por John Curwen no século XIX e popularizados no mundo inteiro pelo ensino Kodály, os sinais manuais associam cada sílaba a um formato de mão na altura correspondente à frente do corpo. Você vê e sente a tensão melódica na prática: no <strong>Fa</strong>, o polegar aponta para baixo em direção a Mi, enquanto no <strong>Ti</strong> o indicador aponta para cima rumo ao Do agudo.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">Punho fechado na altura da cintura — âncora tranquila</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">Mão espalmada inclinada para cima — impulso suave</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Mão plana na horizontal — acolhedora e estável</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">Polegar apontando para baixo — atração clara para Mi</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">Palma voltada para o corpo — aberta e brilhante</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">Mão levemente arqueada — macia e flutuante</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Indicador apontando para cima — leva ao Do agudo</span>
          </div>
        </div>

        <h3>3. Sílabas rítmicas (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          Adaptadas do sistema francês de Aimé Paris e Émile Chevé, as sílabas rítmicas permitem falar os ritmos em voz alta antes de fazer qualquer conta com frações. Cada duração tem sua própria sensação na fala — nas escolas húngaras, a semínima é falada como <em>tá</em>, a mínima é sustentada (<em>ta-a</em>) e a pausa é sentida com um discreto <em>sh</em> ou abrindo as mãos.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — Semínima (1 tempo)</strong>
              <span>Um passo firme e regular exatamente sobre o pulso.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (semínima)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — Duas colcheias (2 por tempo)</strong>
              <span>Duas sílabas ágeis e iguais dentro de um único tempo.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (colcheias)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Quatro semicolcheias (4 por tempo)</strong>
              <span>Quatro sílabas rápidas e uniformes em uma única pulsação.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (semicolcheias)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Padrão combinado: Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>Fale as sílabas em voz alta duas vezes sobre o pulso constante.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Tocar padrão</button>
          </div>
        </div>

        <h3>4. Primeiro experimentar, depois ler</h3>
        <p>
          No centro da pedagogia Kodály está uma sequência em três etapas:
        </p>
        <ul class="article-steps-list">
          <li><strong>Preparar:</strong> Você canta, bate palmas e ouve um novo elemento musical em canções simples muito antes de dar um nome a ele.</li>
          <li><strong>Apresentar:</strong> Quando o seu ouvido já reconhece bem o som, ele recebe seu nome, seu sinal manual e sua grafia.</li>
          <li><strong>Praticar:</strong> Você reconhece, lê e canta o padrão em novas melodias — muitas vezes começando com <strong>notação simplificada por hastes</strong> (as hastes do ritmo apenas com as iniciais das sílabas <code>d r m s l</code> embaixo) como ponte para o pentagrama completo.</li>
        </ul>

        <h3>Canções folclóricas e o objetivo: audição interna</h3>
        <p>
          Ao lado de <strong>Béla Bartók</strong>, Kodály coletou milhares de canções folclóricas. Ele acreditava que melodias simples moldadas ao longo de gerações formam uma “língua materna” musical — a base mais natural para o canto coral, a música de concerto e a harmonia. Seus exercícios vocais a duas vozes sem acompanhamento também treinam uma afinação limpa e atenta, sem depender do piano.
        </p>
        <p>
          Cada etapa serve a um único objetivo: a <strong>audição interna</strong> (audiação). Você olha para uma frase escrita e a ouve na mente — e, quando uma música soa, seus graus e ritmos ganham forma imediatamente.
        </p>

        <h3>Como usar a abordagem Kodály no Lauscher</h3>
        <ul class="article-steps-list">
          <li><strong>Solfejo e Cantar graus:</strong> Cantarole a nota baixinho na sílaba dela antes de tocar na sua resposta.</li>
          <li><strong>Roda rítmica com sílabas Kodály:</strong> Abra <strong>Ritmo e compasso</strong>, mude a <strong>roda rítmica</strong> para <strong>Kodály</strong> e fale <em>Ta</em>, <em>Ti-ti</em> e todas as nove figuras junto com o pulso constante.</li>
          <li><strong>Cantar frases curtas inteiras:</strong> Nos exercícios de melodia e ritmo, perceba o pequeno trecho como um todo — cante ou bata o ritmo mentalmente antes de inserir as notas.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">Ir para a referência de Solfejo →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">Ir para a roda rítmica (sílabas Kodály) →</button>
        </div>
      </div>
    `}];
const PHYSICS_WAVE_EXPLANATIONS_PT = {"2,1":"<strong>Oitava (2 : 1):</strong> em duas longas ondas verdes da nota de baixo cabem exatamente <strong>4 ondas laranja com metade do comprimento</strong>. Na faixa 3, a forma somada se repete idêntica em cada linha vertical tracejada. Por isso, oitavas quase se fundem em uma só nota.","3,2":"<strong>5ª justa (3 : 2):</strong> enquanto a nota de baixo completa 2 longas ondas verdes, a de cima desenha exatamente <strong>3 ondas laranja</strong>. Elas voltam a coincidir com precisão a cada 2 ciclos: firme, aberta e cheia de força.","4,3":"<strong>4ª justa (4 : 3):</strong> 3 ciclos verdes se alinham direitinho com 4 ciclos laranja, e o padrão todo recomeça em sincronia.","5,4":"<strong>3ª maior (5 : 4):</strong> 4 ciclos verdes encontram 5 ciclos laranja. A faixa 3 desenha uma onda macia e ondulante: o som quente por trás dos acordes maiores.","6,5":"<strong>3ª menor (6 : 5):</strong> 5 ciclos verdes contra 6 laranja. A sobreposição é um pouco mais apertada que na 3ª maior e dá à harmonia menor sua cor cheia de alma.","5,3":"<strong>6ª maior (5 : 3):</strong> proporção 1,67 : 1, a inversão da 3ª menor. Ampla, cantante e agradavelmente equilibrada.","45,32":"<strong>Trítono (45 : 32):</strong> as cristas laranja se recusam a coincidir com a grade verde. Veja como a faixa 3 fica pontuda e inquieta de tensão!","16,15":"<strong>2ª menor (16 : 15):</strong> as duas ondas andam quase na mesma velocidade e entram e saem de sincronia devagar. É isso que cria as ondulações pulsantes, ora fortes, ora fracas, na faixa 3 (batimentos)."};
const PHYSICS_OVERTONES_PT = [{"num":1,"note":"C2","ratio":"1× · Fundam.","freq":65.41,"special":false},{"num":2,"note":"C3","ratio":"2× · Oitava","freq":130.82,"special":false},{"num":3,"note":"G3","ratio":"3× · 5ª justa","freq":196.23,"special":false},{"num":4,"note":"C4","ratio":"4× · 2ª oitava","freq":261.64,"special":false},{"num":5,"note":"E4","ratio":"5× · 3ª maior","freq":327.05,"special":false},{"num":6,"note":"G4","ratio":"6× · 5ª justa","freq":392.46,"special":false},{"num":7,"note":"~B♭4*","ratio":"7× · 7ª natural","freq":457.87,"special":true},{"num":8,"note":"C5","ratio":"8× · 3ª oitava","freq":523.28,"special":false},{"num":9,"note":"D5","ratio":"9× · 2ª maior","freq":588.69,"special":false},{"num":10,"note":"E5","ratio":"10× · 3ª maior","freq":654.1,"special":false},{"num":11,"note":"~F5/F♯*","ratio":"11× · Fá alpino","freq":719.51,"special":true},{"num":12,"note":"G5","ratio":"12× · 5ª justa","freq":784.92,"special":false}];
const CATEGORY_HELP_GUIDES_PT = {"cadence":{"tagClass":"tag-sage","tag":"Como funciona • Cadências","title":"Como funciona o treino de cadências","lead":"Em vez de adivinhar acordes isolados, você ouve uma progressão completa de quatro compassos no contexto, em <strong>maior</strong> e <strong>menor</strong>, e identifica a função harmônica que falta no ponto de interrogação. Também pratica finais de cadência, modulações, progressões de jazz e ditados.","sections":"\n      <h3>Encontrar o acorde que falta (maior &amp; menor)</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Maior • Encontrar o último acorde</h5>\n          <p>Os compassos 1–3 aparecem para firmar a tonalidade maior. Ouça os quatro compassos e escolha o acorde que falta no <strong>compasso 4</strong>.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Maior • Compasso aleatório (1–4)</h5>\n          <p>O ponto de interrogação muda de lugar entre os compassos 1–4. Mesmo quando o compasso 1 está oculto, uma tônica visível (<strong>I</strong>) continua orientando o ouvido.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Menor • Encontrar o último acorde</h5>\n          <p>O mesmo exercício em contexto, em tonalidades menores de verdade (por exemplo, <code>i–iv–V</code>): ouça três compassos de preparação e escolha o acorde menor que falta no <strong>compasso 4</strong>.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Menor • Compasso aleatório (1–4)</h5>\n          <p>O compasso oculto pode ser qualquer um de 1 a 4; pelo menos uma tônica menor (<strong>i</strong>) continua visível para orientar.</p>\n        </div>\n      </div>\n\n      <h3>Níveis de dificuldade (maior &amp; menor)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nível 1 – Básico (I–V / i–V):</strong> os quatro pilares: <code>I, IV, V, vi</code> em maior ou <code>i, iv, V, VI</code> em menor.</li>\n        <li><strong>Nível 2 – Diatônico (ii–vi / ii°–VII):</strong> mais acordes da tonalidade (em maior, entram <code>ii</code> &amp; <code>iii</code>; em menor, <code>ii°, III, v, V, VII</code>).</li>\n        <li><strong>Nível 3 – Ampliado (V/V / N6):</strong> acrescenta a sétima da dominante (<code>V7</code>), a dominante secundária <code>V/V</code> e, em menor, o acorde napolitano <code>N6</code>.</li>\n        <li><strong>Nível 4 – Jazz &amp; trítono (♭II7 / iiø7):</strong> toda a paleta harmônica até a substituição tritonal <code>♭II7</code> e o <code>ii–V</code> menor (<code>iiø7</code>).</li>\n        <li><strong>Nível 5 – Inversões (I⁶, I⁶₄–V, V⁶₅ …):</strong> identifique o acorde <em>e</em> a posição: primeiras inversões (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), acordes de quinta e sexta (<code>ii⁶₅</code>, <code>V⁶₅</code>) e o 6/4 cadencial <code>I⁶₄</code> antes da dominante, a quatro vozes, com linha de baixo em movimento (menor: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>\n      </ul>\n\n      <h3>Reconhecer tipos de cadência</h3>\n      <p>Aqui os compassos 3 e 4 ficam ocultos. Você decide <strong>como a frase termina</strong>: <strong>cadência autêntica</strong> (<code>V → I</code>, chegada), <strong>semicadência</strong> (<code>… → V</code>, aberta), <strong>cadência de engano</strong> (<code>V → vi</code> ou <code>V → VI</code>, surpresa) ou <strong>cadência plagal</strong> (<code>IV → I</code> ou <code>iv → i</code>, como um “amém”). O nível 1 começa com autêntica e semicadência; o nível 4 mistura as quatro com inversões e o 6/4 cadencial. Em menor, você sempre ouve a dominante maior com a sensível.</p>\n\n      <h3>Reconhecer a modulação</h3>\n      <p>Quatro acordes firmam a tonalidade inicial. Outros quatro levam a uma nova tonalidade. A partir de Dó maior, a tonalidade da dominante é Sol maior, a da subdominante é Fá maior e a relativa é Lá menor. A partir de Lá menor, os destinos são Mi menor, Ré menor e Dó maior. Os dois últimos acordes confirmam a nova tônica.</p>\n\n      <h3>Mais exercícios</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Finais e acordes:</strong> você ouve a tônica e depois o final. Identifique primeiro o tipo de cadência e depois os acordes.</li>\n        <li><strong>Que acorde encaixa?</strong> Ouça uma melodia curta e escolha um acorde para cada compasso. “Ouvir” toca também os seus acordes. Muitas vezes mais de um encaixa e, depois de conferir, você pode ouvir outro acompanhamento.</li>\n        <li><strong>Progressões de jazz:</strong> ouça a tônica e depois a progressão. Complete os acordes que faltam, do <code>ii–V–I</code> à substituição tritonal.</li>\n        <li><strong>Ditado de acordes:</strong> escreva progressões a quatro vozes. No começo bastam os símbolos; depois entram inversão, baixo e soprano.</li>\n      </ul>\n\n      <h3>Graus ou funções?</h3>\n      <p>Acima da lista de níveis (ou nos Ajustes, em “Nomes dos acordes”), você escolhe entre algarismos romanos (<code>I – IV – V</code>) e símbolos funcionais (<code>T – S – D</code>, <code>Tr</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, em menor <code>t – s – D</code>). O número subscrito indica a nota do baixo (<code>T₃</code> = terça no baixo). Seu progresso continua o mesmo.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Controles, Só ouvir &amp; prova</h4>\n        <p>No alto, ajuste <strong>Tonalidade</strong> e <strong>Andamento (BPM)</strong> quando quiser. Embaixo, <strong>Tônica (I)</strong> / <strong>Tônica (i)</strong> e <strong>Acorde de novo</strong> orientam o ouvido; bem embaixo, a <strong>repetição</strong> toca sem parar, e <strong>Só ouvir</strong> toca e revela as soluções automaticamente. Depois de um erro, <strong>Sua escolha</strong> e <strong>Solução</strong> tocam os dois acordes para comparar, e <strong>Ouvir a nota do baixo</strong> toca só o baixo. A <strong>prova de categoria</strong> dá uma tentativa por pergunta.</p>\n      </div>\n    "},"interval":{"tagClass":"tag-peach","tag":"Como funciona • Intervalos","title":"Como funciona o treino de intervalos","lead":"Treine a distância entre duas notas: melódica ascendente, melódica descendente, harmônica (juntas) e notas sobre uma base de cordas contínua. No início, os exercícios melódicos começam sempre em Dó; com um pouco de prática, a nota inicial passa a mudar. Com a base, ela muda a cada rodada, sempre na região média e clara do piano. (Procura acordes completos &amp; inversões? Eles têm uma área própria: <strong>Acordes</strong>!)","sections":"\n      <h3>Ouvir intervalos</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-peach\">\n          <h5>Intervalos melódicos (ascendentes)</h5>\n          <p>Duas notas soam uma depois da outra, subindo: o compasso 1 traz a nota inicial (<code>F3–E4</code>), e no compasso 2 você identifica o salto para cima.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Intervalos melódicos (descendentes)</h5>\n          <p>Duas notas soam uma depois da outra, descendo: o compasso 1 começa em uma nota aguda (<code>F♯4–F5</code>), e no compasso 2 você identifica o salto para baixo. Um desafio clássico para o ouvido! A medida parte da nota de cima. Maior e menor indicam aqui o tamanho dos intervalos, não a tonalidade: uma terça maior abaixo de Dó fica Lá♭.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Intervalos harmônicos</h5>\n          <p>As duas notas soam ao mesmo tempo. Preste atenção na fusão ou no atrito. Os cartões resolvidos mostram as duas notas (por exemplo, <code>C4 + G4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Intervalos sobre a base da tônica (cordas ➔ piano)</h5>\n          <p>Uma <strong>base de cordas</strong> quente sustenta a nota de referência como tapete harmônico. Pouco depois, o <strong>piano</strong> toca acima dela a nota do intervalo. Com os controles <strong>Base da tônica</strong> (padrão 50%) e <strong>Intervalo</strong>, você ajusta o equilíbrio quando quiser.</p>\n        </div>\n      </div>\n\n      <h3>Mais exercícios</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Afinação:</strong> uma segunda nota soa acima de uma nota sustentada. Ela está baixa, afinada ou alta?</li>\n        <li><strong>Ler intervalos:</strong> duas notas aparecem na pauta. Escolha o intervalo correspondente.</li>\n        <li><strong>Cantar intervalos:</strong> a nota inicial toca, e você canta o intervalo indicado. O Lauscher ouve pelo microfone.</li>\n        <li><strong>Tocar intervalos:</strong> toque o intervalo indicado no seu teclado ou no teclado da tela.</li>\n      </ul>\n\n      <h3>Níveis: maior, menor, extensão, cromático &amp; tonalidade própria</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Iniciante (nível 1 em maior / menor 1):</strong> quatro intervalos básicos da tríade: uníssono (<code>1J</code>), 3ª maior (<code>3M</code> em maior) ou 3ª menor (<code>3m</code> em menor), 5ª justa (<code>5J</code>) e oitava (<code>8J</code>).</li>\n        <li><strong>Metade inferior 1–4 (nível 2 em maior / menor 2):</strong> o tetracorde inferior (4 intervalos): uníssono (<code>1J</code>), 2ª maior (<code>2M</code>), 3ª maior ou menor (<code>3M</code> / <code>3m</code>) e 4ª justa (<code>4J</code>).</li>\n        <li><strong>Metade superior 5–8 (nível 3 em maior / menor 3):</strong> o tetracorde superior (4 intervalos): 5ª justa (<code>5J</code>), 6ª maior ou menor (<code>6M</code> / <code>6m</code>), 7ª maior ou menor (<code>7M</code> / <code>7m</code>) e oitava (<code>8J</code>).</li>\n        <li><strong>Todos os intervalos 1–8 (nível 4 em maior / menor 4):</strong> os 8 intervalos diatônicos do uníssono à oitava, em maior ou menor natural.</li>\n        <li><strong>Por extensão:</strong> conjuntos fixos sem o uníssono, como em muitas provas: primeiro até a quinta, depois até a oitava e, por fim, com o trítono.</li>\n        <li><strong>Nível 5 – Cromático:</strong> os 15 intervalos do uníssono à 9ª maior (<code>9M</code>), com todos os menores e maiores e o trítono (<code>TT</code>).</li>\n        <li><strong>Tonalidade e modo próprios (treino de intervalos personalizado):</strong> escolha uma <strong>tônica</strong> fixa (<code>C</code> a <code>B</code>) ou <strong>Aleatória</strong>, uma <strong>escala ou um modo</strong> (<em>maior/jônio</em>, <em>menor natural/harmônica/melódica</em>, <em>dórico</em>, <em>frígio</em>, <em>lídio</em>, <em>mixolídio</em>, <em>lócrio</em>, <em>cromática</em>), a <strong>extensão</strong> (<em>iniciante</em>, <em>1–4</em>, <em>5–8</em>, <em>1–8</em>) ou monte seu próprio conjunto de 2 a 8 intervalos, do uníssono à 10ª maior (<code>10M</code>). Tônica, escala e extensão também podem ser mudadas durante o exercício, no selo do canto superior direito.</li>\n      </ul>\n\n      <h3>Como funcionam as abreviaturas dos intervalos</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Número = distância na escala (<code>1</code>–<code>9</code>), letra = qualidade (justa, maior, menor):</strong> o número conta os nomes de notas a partir da nota inicial (<code>1</code> = uníssono, <code>2</code> = segunda, <code>3</code> = terça … até <code>9</code> = nona), e a letra define o tamanho exato em semitons.</li>\n        <li><strong><code>J</code> = justo (internacional <code>P</code>, de <em>perfect</em>):</strong> vale para uníssono (<code>1J</code>), 4ª (<code>4J</code>), 5ª (<code>5J</code>) e oitava (<code>8J</code>). Intervalos justos não se dividem em maiores e menores: eles se encaixam com clareza acústica aberta.</li>\n        <li><strong><code>M</code> &amp; <code>m</code>, depois do número (brasileira) ou antes dele (internacional):</strong> usados em segundas (<code>2</code>), terças (<code>3</code>), sextas (<code>6</code>), sétimas (<code>7</code>) e nonas (<code>9</code>):<br> – <strong><code>M</code> maiúsculo</strong> (<em>maior</em>) indica a versão mais ampla e clara (por exemplo, <code>3M</code> / <code>M3</code> = terça maior, 4 semitons).<br> – <strong><code>m</code> minúsculo</strong> (<em>menor</em>) é sempre <strong>1 semitom mais estreito</strong>, mais quente ou mais tenso (por exemplo, <code>3m</code> / <code>m3</code> = terça menor, 3 semitons). Atenção a <code>m</code> e <code>M</code>: são dois sons completamente diferentes!</li>\n        <li><strong><code>TT</code> = trítono:</strong> o eletrizante ponto médio de 6 semitons, que divide a oitava bem entre <code>4J</code> e <code>5J</code>.</li>\n      </ul>\n      <p><em>Mudar a notação:</em> você pode alternar quando quiser entre <strong>Brasileira (5J / 3M / 3m)</strong> e <strong>Internacional (P5 / M3 / m3)</strong> em <strong>Ajustes → Notação musical → Nomes dos intervalos</strong>.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Cantar junto, comparar &amp; prova</h4>\n        <p>O botão <strong>Cantar junto</strong>, no alto (com pausa opcional para murmurar), convida você a sentir a distância com a voz. Embaixo, <strong>Nota inicial</strong> toca de novo a primeira nota quando você quiser; depois de um erro, <strong>Sua escolha</strong> e <strong>Solução</strong> tocam os dois intervalos a partir da mesma nota inicial e na mesma direção. Use a <strong>repetição</strong> para tocar sem parar (ative <strong>Avançar automaticamente</strong> nos Ajustes para ir direto à próxima pergunta depois de um acerto), experimente <strong>Só ouvir</strong> para revisar com calma ou faça a <strong>prova de categoria</strong>: maior, menor, os dois misturados, cromática, por extensão ou na sua tonalidade própria.</p>\n      </div>\n    "},"chords":{"tagClass":"tag-sage","tag":"Como funciona • Acordes","title":"Como funciona o treino de acordes","lead":"Aprenda a reconhecer na hora os tipos de acorde, tocados nota por nota (arpejo ascendente ou descendente) ou todos juntos, e a perceber qual nota do acorde está no baixo.","sections":"\n      <h3>Os exercícios</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Arpejo de acorde (ascendente ↗)</h5>\n          <p>As notas do acorde soam uma por uma, de baixo para cima, para você seguir com clareza cada terça, quinta e sétima. Depois da resposta, o app as junta em um acorde completo.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Arpejo de acorde (descendente ↘)</h5>\n          <p>O acorde se desenrola de cima para baixo. Ótimo para quebrar o hábito de ouvir só subindo. Depois da resposta, o acorde completo em bloco revela a harmonia inteira.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Acordes (em bloco)</h5>\n          <p>Três a cinco notas soam juntas como uma só cor. Preste atenção na claridade geral ou na tensão. Os cartões resolvidos tocam um arpejo ascendente e mostram todas as notas (por exemplo, <code>C4 · E4 · G4 · B4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Inversões de acordes</h5>\n          <p>Descubra qual nota do acorde está no baixo: <code>baixo: 1</code> (estado fundamental), <code>baixo: 3</code> (1ª inversão), <code>baixo: 5</code> (2ª inversão) ou <code>baixo: 7</code> (3ª inversão). O baixo fica sempre na região média, para você julgar a tensão do voicing, e não se o som é grave ou agudo.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Tipo de acorde + inversão</h5>\n          <p>Identifique as duas coisas: toque no tipo de acorde e na inversão, em qualquer ordem. A conferência acontece quando os dois estiverem escolhidos. Combinações impossíveis, como tríade em 3ª inversão, ficam bloqueadas; depois de um erro, a parte certa continua selecionada.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Voicings de jazz</h5>\n          <p>Preste atenção em terças, sétimas e tensões em voicings variados e identifique o tipo de acorde.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Tocar acordes</h5>\n          <p>Toque o acorde indicado no seu teclado ou no teclado da tela; mais adiante, também com inversões e acordes de sétima.</p>\n        </div>\n      </div>\n\n      <h3>Níveis dos tipos de acorde</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nível inicial – Maior ou menor:</strong> só essas duas cores, clara ou suave. Ideal antes de entrarem diminuto e aumentado.</li>\n        <li><strong>Nível 1 – Tríades básicas:</strong> as quatro tríades principais: maior (<code>maj</code>), menor (<code>m</code>), diminuta (<code>dim</code>) e aumentada (<code>aug</code>).</li>\n        <li><strong>Nível 2 – Sétimas &amp; sus:</strong> acrescenta quarta suspensa (<code>sus4</code>), sétima da dominante (<code>7</code>), sétima maior (<code>maj7</code>) e menor com sétima (<code>m7</code>).</li>\n        <li><strong>Nível 3 – Sétimas ampliadas:</strong> acrescenta <code>sus2</code>, meio-diminuto (<code>m7♭5</code>), diminuto com sétima (<code>°7</code>) e menor com sétima maior (<code>m(maj7)</code>).</li>\n        <li><strong>Nível 4 – Jazz &amp; tensões:</strong> as 15 cores de acorde, com extensões ricas de jazz como <code>maj9</code>, <code>7♭9</code> e <code>7♯9</code>.</li>\n        <li><strong>Nível 5 – Como na prova, a quatro vozes:</strong> maior, menor, aumentado, <code>7</code>, <code>maj7</code>, <code>m7</code>, <code>°7</code>, além de maior e menor com sexta acrescentada (<code>6</code>, <code>m6</code>). Estado fundamental, quatro vozes em posição fechada, entre G3 e C6.</li>\n      </ul>\n\n      <h3>Níveis das inversões</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nível 1 – Tríade maior (3):</strong> estado fundamental (<code>baixo: 1</code>), 1ª inversão (<code>baixo: 3</code>) e 2ª inversão (<code>baixo: 5</code>).</li>\n        <li><strong>Nível 2 – Maior &amp; menor (3):</strong> as três posições da tríade, misturadas em acordes maiores claros e menores quentes.</li>\n        <li><strong>Nível 3 – Acordes de sétima (4):</strong> tétrades (<code>7</code>, <code>maj7</code>, <code>m7</code>), agora também com a 3ª inversão, com a sétima no baixo (<code>baixo: 7</code>).</li>\n        <li><strong>Nível 4 – Maior, menor &amp; diminuto (3):</strong> entra agora a tríade diminuta. A aumentada fica de fora de propósito: suas inversões soam como outras tríades aumentadas em estado fundamental.</li>\n        <li><strong>Nível 5 – Quatro vozes, posição fechada:</strong> baixo e três vozes superiores dentro de uma oitava; a nota do baixo é dobrada.</li>\n        <li><strong>Nível 6 – Quatro vozes, posição aberta:</strong> as vozes superiores se espalham por mais de uma oitava, como na escrita coral.</li>\n      </ul>\n\n      <h3>Níveis de tipo de acorde + inversão</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nível 1 – Tríades:</strong> maior, menor e diminuta em estado fundamental, 1ª ou 2ª inversão.</li>\n        <li><strong>Nível 2 – Tríades a quatro vozes:</strong> os mesmos acordes em posição fechada e aberta.</li>\n        <li><strong>Nível 3 – Acordes de sétima:</strong> <code>7</code>, <code>maj7</code>, <code>m7</code> e <code>ø7</code>, incluindo a 3ª inversão.</li>\n        <li><strong>Nível 4 – Tríades &amp; sétimas:</strong> todos os sete tipos de acorde misturados, em posição fechada e aberta.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Dicas de prática</h4>\n        <p><strong>Fundamental</strong> toca de novo a fundamental do acorde quando você quiser; depois de um erro, <strong>Sua escolha</strong> e <strong>Solução</strong> tocam os dois acordes sobre a mesma fundamental, e nas inversões <strong>Ouvir a nota do baixo</strong> isola a voz mais grave. Você também pode usar a <strong>repetição</strong>, <strong>Só ouvir</strong> e a <strong>prova de categoria</strong>.</p>\n      </div>\n    "},"melody":{"tagClass":"tag-lilac","tag":"Como funciona • Melodias","title":"Como funciona o treino de melodias","lead":"Junte o ouvido de solfejo com frases musicais de verdade, direto na pauta de 5 linhas: depois de uma cadência curta e um compasso de contagem, você ouve uma frase e a resolve nota por nota. Outros exercícios são para comparar frases, seguir uma voz e cantar.","sections":"\n      <h3>Resolver melodias de ouvido</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Cadência, contagem &amp; pauta:</strong> uma sequência fixa de 4 acordes (<code>I – vi – IV – V</code> em maior, <code>i – VI – iv – V</code> em menor) firma a tonalidade no ouvido; depois vêm um compasso de contagem e uma frase curta, mostrada direto na pauta.</li>\n        <li><strong>2. Estilos à escolha:</strong> na tela da categoria, escolha <strong>Melodia rítmica</strong> (as durações já aparecem na pauta, e você resolve as alturas), <strong>Ditado completo</strong> (resolva a altura no teclado <em>e</em> a figura abaixo, <code>1/8</code>, <code>1/4</code>, <code>1/4.</code>, <code>1/2</code>, em qualquer ordem) ou <strong>Regular (básico)</strong> (mínimas iguais, para um começo tranquilo).</li>\n        <li><strong>3. Descobrir a pauta passo a passo:</strong> quando uma nota está totalmente resolvida, sua <strong>sílaba de solfejo</strong> (ou o número do grau <code>1–7</code>) aparece abaixo da pauta, e o foco passa ao próximo ponto de interrogação.</li>\n        <li><strong>4. Ouvir de novo &amp; tocar nas notas:</strong> toque em <strong>▶ Ouvir</strong> quando quiser, para repetir a frase inteira; as notas resolvidas continuam visíveis. <strong>Repetir a nota</strong> (ou um toque em uma nota resolvida ou atual na pauta) isola só essa nota, com um pulso curto de referência.</li>\n      </ul>\n\n      <h3>Níveis, tonalidades &amp; controles</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nível 1 – Do–Fa:</strong> frases curtas com o tetracorde inferior (<code>Do, Re, Mi, Fa</code>).</li>\n        <li><strong>Nível 2 – Sol–Do:</strong> frases curtas na região superior, com mais tensão (<code>Sol, La, Ti, Do</code>).</li>\n        <li><strong>Nível 3 – Tonalidade completa:</strong> os sete graus do solfejo (<code>Do</code> a <code>Do</code>).</li>\n        <li><strong>Nível 4 – Menor harmônica:</strong> a escala menor com o 7º grau elevado como sensível (<code>Ti</code>).</li>\n        <li><strong>Níveis 5 &amp; 6 – Frases longas:</strong> mais notas e saltos de tríade, primeiro em maior, depois em menor harmônica.</li>\n        <li><strong>Tonalidade e extensão:</strong> acima da lista de níveis, escolha <strong>Dó maior / Dó menor</strong> ou <strong>Tonalidades aleatórias</strong>, e <strong>1 oitava</strong> ou <strong>Várias oitavas</strong>. O progresso conta em separado para cada combinação. “Também praticado”, em um nível, mostra as outras combinações que você já conhece.</li>\n        <li><strong>Ajudas:</strong> acima da pauta, ajuste <strong>Tonalidade</strong>, <strong>Pulso: ligado/desligado</strong> e <strong>Andamento (BPM)</strong>; abaixo estão <strong>Tônica (Do)</strong>, <strong>Avançar automaticamente</strong> (embaixo, à esquerda), <strong>Só ouvir</strong> e a <strong>prova de categoria</strong>.</li>\n      </ul>\n\n      <h3>Comparar frases e reconhecer características</h3>\n      <p><strong>Achar a mudança:</strong> compare A com B. No nível 3, dois tempos formam um compasso. No nível 5, você ouve só uma versão. Conte a partir da esquerda para achar a nota errada na partitura.</p>\n      <p><strong>Características musicais:</strong> a frase fica mais forte ou mais suave? Preste atenção nos espaços entre as notas para julgar a articulação e no tempo entre os ataques para julgar o andamento. A terça acima da nota final ajuda a distinguir maior de menor.</p>\n\n      <h3>Várias vozes, jazz e canto</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Ouvir vozes:</strong> várias vozes soam juntas. Escolha a notação da voz pedida.</li>\n        <li><strong>Duas perguntas de escuta:</strong> ouça uma frase e responda às duas perguntas antes de conferir.</li>\n        <li><strong>Frases de jazz:</strong> motivos curtos de jazz, de reconhecer e completar até o ditado em swing.</li>\n        <li><strong>Cantar uma das vozes:</strong> ouça várias vozes e depois cante sozinho a que foi pedida. Só conta a ordem das alturas.</li>\n        <li><strong>Cantar melodias:</strong> o Lauscher toca uma melodia curta, e você a repete cantando. O microfone dá retorno sobre cada nota.</li>\n      </ul>\n    "},"solfege":{"tagClass":"tag-sage","tag":"Como funciona • Solfejo","title":"Como funciona o solfejo relativo","lead":"O solfejo relativo (dó móvel) desenvolve o ouvido relativo em maior e menor: você aprende a reconhecer cada grau da escala (Do–Ti, Do–Re–Me–Fa–Sol–Le–Te ou números) pela tensão e pela atração próprias dele dentro da tonalidade.","sections":"\n      <h3>Como funciona cada rodada</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Cadência de contexto:</strong> uma progressão curta de referência firma a tonalidade no ouvido: <code>I – vi – IV – V</code> em maior ou <code>i – VI – iv – V</code> em menor.</li>\n        <li><strong>2. Grau procurado:</strong> depois de uma pausa curta, você ouve um único grau da parte ativa da escala.</li>\n        <li><strong>3. Tocar no teclado:</strong> só as notas ativas têm nome (maior: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, menor: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em>, ou <em>números da escala</em>), com uma tecla de borda de cada lado; as teclas inativas ficam apagadas.</li>\n        <li><strong>4. Erros em silêncio &amp; resolução natural:</strong> teclas erradas são marcadas sem som, para sua memória tonal continuar limpa. A tecla certa acende e toca a resolução funcional até a tônica (<code>Do–Fa</code> descendo, <code>Sol–Ti/Te</code> subindo).</li>\n      </ul>\n\n      <h3>Cantar graus</h3>\n      <p>Aqui é você quem canta: depois da cadência, aparece um grau da escala, e você o acerta com a voz. O Lauscher ouve pelo microfone.</p>\n\n      <h3>Maior, menor &amp; tonalidade própria (progressão dos níveis)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Níveis 1 &amp; 2 – Metades da escala (4 notas cada):</strong> começo tranquilo com só 4 teclas ativas: primeiro a metade inferior <code>Do–Fa</code>, depois a superior <code>Sol–Do</code>, sempre em <code>Dó maior</code> ou <code>Dó menor</code>.</li>\n        <li><strong>Níveis 3 &amp; 4 – Escala completa (1 oitava):</strong> os 7 graus sempre em <code>Dó maior</code> / <code>Dó menor</code> (nível 3) ou em uma tonalidade sorteada que vale para a sessão inteira (nível 4).</li>\n        <li><strong>Níveis 5 &amp; 6 – Várias oitavas:</strong> os graus saltam para oitavas mais graves ou mais agudas, sempre em <code>Dó maior</code> / <code>Dó menor</code> (nível 5) ou em uma tonalidade sorteada fixa (nível 6).</li>\n        <li><strong>Níveis 7 &amp; 8 – Mudanças de tonalidade:</strong> cada pergunta resolvida leva a uma nova tonalidade, primeiro dentro de 1 oitava (nível 7), depois em várias oitavas (nível 8).</li>\n        <li><strong>Maior &amp; menor em pé de igualdade:</strong> todos os níveis existem tanto em maior quanto em menor natural.</li>\n        <li><strong>Tonalidade própria (maior &amp; menor):</strong> escolha livremente maior ou menor, qualquer uma das 12 tonalidades (ou aleatória), a parte da escala (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>escala completa</code>) e a região de oitava, antes de começar ou a qualquer momento pelo selo clicável no canto superior direito do exercício.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Ajudas, cantar junto, nomes &amp; prova</h4>\n        <p>No alto, o botão <strong>Cantar junto</strong> (com pausa opcional para murmurar) convida você a cantar de volta até Do / 1, e <strong>BPM</strong> fica logo ao lado. Acima do teclado estão o <strong>selo da tonalidade</strong> (toque para ouvir a tríade da tônica maior ou menor), <strong>Tônica (Do)</strong> e <strong>Repetir a nota</strong>. Abaixo, o <strong>botão de repetição</strong> repete a nota-alvo a cada 3 segundos, e <strong>Só ouvir</strong> revela e resolve automaticamente. Alterne quando quiser entre <strong>sílabas</strong> e <strong>números</strong> (<code>1–7</code> / <code>♭3, ♭6, ♭7</code>) ou ative <strong>Avançar automaticamente</strong> nos <strong>Ajustes</strong>. E faça a <strong>prova de categoria</strong>: maior, menor, metades, maior &amp; menor misturados ou a sua tonalidade própria.</p>\n      </div>\n    "},"rhythm":{"tagClass":"tag-sage","tag":"Como funciona • Ritmo","title":"Como funciona o treino de ritmo","lead":"Treine pulso e compasso, ditado rítmico, eco e leitura rítmica à primeira vista &amp; sensação de groove. Tudo escrito com clareza em uma pauta de percussão de uma linha, com andamento (BPM) ajustável na hora.","sections":"\n      <h3>Os exercícios em resumo</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Fórmula de compasso &amp; métrica:</strong> ouça dois compassos de percussão (com acento no tempo <code>1</code>) e distinga <code>4/4</code> &amp; <code>3/4</code> (nível 1), <code>2/4</code> &amp; <code>6/8</code> (nível 2) e os compassos irregulares <code>5/4</code> &amp; <code>7/8</code> (nível 3). Use <strong>Pulso em semínimas</strong> quando quiser, como referência neutra.</li>\n        <li><strong>Ditado rítmico:</strong> depois de um compasso de contagem, a clave toca um ritmo. Até o nível 4, você resolve um padrão tempo por tempo: de semínimas, colcheias &amp; pausas, passando por contratempos &amp; tercinas, até semicolcheias e síncopes. A partir do nível 5, você ouve vários compassos e escolhe a notação certa de cada um. <strong>Metrônomo (1–4)</strong>, <strong>Tempo de novo</strong> ou <strong>Compasso de novo</strong> e <strong>Avançar automaticamente</strong> ajudam.</li>\n        <li><strong>Pulso e eco:</strong> bata junto com o pulso até preencher todos os quadros. Mais adiante, você também identifica o compasso ou repete dois compassos em eco.</li>\n        <li><strong>Bater o ritmo:</strong> o Lauscher conta e toca o padrão, e você o repete batendo na <strong>área</strong> (ou na <code>barra de espaço</code>). <strong>Clique: ligado/desligado</strong> e <strong>Ouvir o padrão</strong> ajudam; no nível 4 (<em>às cegas</em>), o clique some durante a sua vez.</li>\n        <li><strong>Ritmo: bater pela partitura:</strong> aqui não há exemplo sonoro. Leia o ritmo direto da pauta e bata com o metrônomo depois de 1 compasso de contagem (nível 4: <em>sem metrônomo</em>).</li>\n        <li><strong>Linha do tempo:</strong> depois de bater, você vê em cada batida se ela foi <code>exata</code>, <code>próxima</code>, <code>perdida</code> ou <code>a mais</code>.</li>\n        <li><strong>Groove, acentos &amp; microtempo:</strong> o nível 1 reconhece <em>estilos de groove</em> (marcha, backbeat, síncope, swing, 3 contra 2), o nível 2 localiza o <em>acento do cowbell no contratempo</em> (<code>1</code>–<code>4e</code>), o nível 3 treina <em>microtempo (±55 ms)</em> e o nível 4 <em>microtempo profissional (±28 ms)</em> (adiantado, no tempo ou atrasado / laid back).</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Dicas de prática &amp; prova de categoria</h4>\n        <p>Comece <strong>Bater o ritmo</strong> com o <strong>clique ligado</strong>, em torno de 80–95 BPM, e ative <strong>Avançar automaticamente</strong> embaixo, à esquerda, se quiser. Quando seu pulso interno estiver firme, experimente o modo <strong>às cegas</strong>, <strong>bater pela partitura sem metrônomo</strong>, <strong>Só ouvir</strong> ou a <strong>prova de categoria</strong>.</p>\n      </div>\n    "},"production":{"tagClass":"tag-lilac","tag":"Como funciona • Produção e mixagem","title":"Como funciona o treino de produção e mixagem","lead":"Treine o ouvido de estúdio, dos fundamentos até a mix da banda: tons senoidais isolados e EQ em ruído rosa, além de panorama, reforço e corte de EQ, equilíbrio de volumes, profundidade do reverb e compressão em grooves multipista reais.","sections":"\n      <h3>Os exercícios</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Reconhecer frequências (tom senoidal):</strong> ouça um tom senoidal com volume equilibrado, do subgrave (<code>63 Hz</code>) ao ar (<code>12 kHz</code>), em <strong>5 faixas principais</strong>, <strong>8 faixas de oitava</strong> ou <strong>12 faixas</strong>. Toque em <strong>“Ref.: 1 kHz”</strong> quando quiser recalibrar o ouvido.</li>\n        <li><strong>Reforço de EQ em ruído rosa:</strong> na <strong>prática livre</strong>, o ruído rosa contínuo começa direto <strong>com o reforço de EQ ativo</strong> (nível 1: EQ largo <code>+10 dB / Q 1,6</code>, nível 2: EQ de oitava <code>+8,5 dB / Q 2,6</code>, nível 3: cirúrgico <code>+7 dB / Q 4,2</code>). Alterne quando quiser entre o som com reforço e o original pelo cartão <strong>Neutro</strong>, no alto, ou pelo botão <strong>“Ouvir neutro”</strong>. No modo <strong>Só ouvir</strong>, o app toca primeiro o ruído neutro, depois passa ao <em>reforço de EQ</em>, por mais tempo, e então revela a faixa automaticamente.</li>\n        <li><strong>Palco sonoro e panorama:</strong> ouça grooves curtos de banda com várias pistas (<em>soul-funk, pop acústico, jazz bossa, pop de câmara</em>) e localize o instrumento pedido entre esquerda e direita: o <strong>nível 1</strong> usa <strong>5 zonas</strong> (<code>L 100%</code> a <code>R 100%</code>), o <strong>nível 2</strong> refina para <strong>7 posições</strong>, o <strong>nível 3</strong> tem um <strong>controle contínuo de pan</strong> (tolerância <code>±15%</code>), e no <strong>nível 4</strong> você posiciona <strong>3 instrumentos de uma vez</strong> no palco. A <strong>repetição</strong> liga sozinha, o <strong>“Teste L / R”</strong> confere os lados do fone e, depois da resposta, o <strong>palco em semicírculo</strong> e <strong>“Mix completa” / “Solo”</strong> permitem examinar a mix.</li>\n        <li><strong>EQ no mix da banda (reforço e corte):</strong> reconheça ajustes de EQ paramétrico na banda inteira ou em uma única pista, de <strong>5 faixas principais (+reforço)</strong> a <strong>reforço e corte</strong>, <strong>7 faixas</strong> e <strong>uma pista dentro da mix</strong> (com comparação A/B ao vivo com <strong>Neutro</strong> e solo depois da resposta).</li>\n        <li><strong>Equilíbrio de volumes:</strong> avalie a diferença de volume de um instrumento em <strong>5 ou 7 zonas de dB</strong> ou, nos <strong>níveis 3 e 4</strong>, mova <strong>um ou dois faders ao vivo</strong> até a pista combinar com a mix de referência equilibrada (tolerância <code>±1,5 dB</code>).</li>\n        <li><strong>Profundidade do reverb e espaço:</strong> ouça a terceira dimensão da mix. Perceba se um instrumento está perto ou longe (<strong>3 ou 4 camadas de profundidade</strong>), distinga <strong>tamanhos de espaço</strong> (<em>seco · sala pequena · plate · sala de concerto</em>) e, no <strong>nível 4</strong>, distribua <strong>3 instrumentos</strong> da frente para o fundo.</li>\n        <li><strong>Compressão e dinâmica:</strong> treine a escuta da dinâmica sem truques de volume (com compensação automática de ganho): encontre a mix comprimida na <strong>comparação A/B</strong>, distinga a <strong>intensidade da compressão</strong>, o <strong>tempo de ataque</strong> (<em>rápido / macio</em> ou <em>lento / estalado</em>) e o <strong>caráter da dinâmica</strong> (<em>punchy · smooth · pumping</em>), com curva de transferência e medidor de redução de ganho ao vivo depois da resposta.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Fones, segurança auditiva &amp; prova</h4>\n        <p>Use <strong>fones</strong> (ou monitores estéreo equilibrados) em <strong>Palco sonoro e panorama</strong>; os exercícios de mix da banda também são calibrados para que as diferenças continuem claras no alto-falante do celular e em fones comuns. Um limiter de segurança em −14 dBFS, a compensação de volume percebido em torno de 2–4 kHz e transições suaves protegem seus ouvidos. Depois de um erro, <strong>Por quê? (com solução)</strong>, a comparação ao vivo com <strong>Neutro</strong> e um leve <strong>destaque de foco</strong> opcional na pista procurada ajudam você a se localizar. Quando tiver confiança, teste-se na <strong>prova de categoria</strong>, incluindo as provas de mix de estúdio no <strong>nível 5 (EQ e equilíbrio)</strong> e no <strong>nível 6 (espaço e dinâmica)</strong>.</p>\n      </div>\n    "},"modes":{"tagClass":"tag-peach","tag":"Como funciona • Escalas e modos","title":"Como funciona o treino de escalas e modos","lead":"Nada de decorar digitações a seco: ouça cada modo grego com sua cor musical viva, sobre uma tônica fixa ou em tonalidades variadas, com uma base de cordas contínua opcional por baixo.","sections":"\n      <h3>Os exercícios em resumo</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Reconhecer modos e escalas:</strong> primeiro soa uma <strong>quinta vazia</strong> neutra (tônica + 5ª, de propósito sem terça), depois a escala ascendente de 8 notas: o nível 1 ensina os 4 modos principais (<code>jônio, eólio, dórico, mixolídio</code>), o nível 2 traz os 7 em <code>Dó</code>, e o nível 3 muda a tônica.</li>\n        <li><strong>Nota característica &amp; cor:</strong> depois da quinta vazia, uma frase melódica destaca a nota típica de cada modo (<code>♯4</code> lídio, <code>♭7</code> mixolídio, <code>♮6</code> dórico, <code>♭2</code> frígio ou a sensível <code>♮7</code> na <strong>menor harmônica</strong>): modos maiores (nível 1), modos menores (nível 2) e os 7 modos + menor harmônica com tônica aleatória (nível 3).</li>\n        <li><strong>Cadências modais &amp; loops de acordes:</strong> ouça sequências curtas e típicas de acordes (<code>i – IV</code> dórico, <code>I – ♭VII</code> mixolídio, <code>I – II</code> lídio, <code>i – ♭II</code> frígio), de 4 loops básicos em <code>Dó</code> (nível 1) até os 6 loops modais transpostos (nível 2). Um loop de acordes, aqui, é uma pequena sequência de acordes que revela a cor do modo.</li>\n        <li><strong>Tocar escalas e modos:</strong> toque a escala indicada, nota por nota, subindo, no seu teclado ou no teclado da tela. Primeiro vêm maior e menor, depois os modos gregos e então menor harmônica, menor melódica e as pentatônicas.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Base da tônica, quinta vazia &amp; comparação</h4>\n        <p>Pense em paralelo, não em relativo: compare modos a partir da <strong>mesma tônica</strong> (por exemplo, <strong>Dó jônio</strong> e <strong>Dó mixolídio</strong>). Use <strong>“Base da tônica: ligada/desligada”</strong>, no alto, para sustentar um tapete quente de cordas em qualquer exercício; toque em <strong>“Quinta vazia”</strong> (ou no cartão da esquerda) quando quiser e, depois de um erro, use <strong>Sua escolha</strong> e <strong>Solução</strong> para ouvir os dois modos sobre a mesma tônica. A <strong>repetição</strong>, <strong>Só ouvir</strong> e a <strong>prova de categoria</strong> também estão disponíveis.</p>\n      </div>\n    "},"warmup":{"tagClass":"tag-sage","tag":"Como funciona • Aquecimento vocal","title":"Como funciona o aquecimento vocal guiado","lead":"Feito para ensaio de coro, aula de canto e estudo em casa: escolha uma das 5 extensões vocais (SATB) e comece uma das 7 rotinas estruturadas, com guia de respiração, teclado ao vivo e controle imediato da tonalidade.","sections":"\n      <h3>7 rotinas à escolha &amp; 4 fases de aquecimento</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>7 rotinas à escolha:</strong> escolha <strong>Arpejos e registros</strong> para agilidade, <strong>Escalas (maior e menor)</strong>, <strong>Respiração e apoio</strong> (relaxamento 4–7–8, escala respiratória de Farinelli 4–10 s, expiração longa em S de até 20 s &amp; pulsos de apoio), <strong>Sirenes e fluxo de registros</strong> (deslizar suave com curva de altura ao vivo), <strong>Aquecimento compacto (~3 min)</strong> para começar a aula, o <strong>Aquecimento completo de 5 min</strong> (as 4 fases, com escalas maiores &amp; menores) ou <strong>Respiração e afinação para coral</strong>.</li>\n        <li><strong>Fase 1 – Respiração &amp; corpo:</strong> um guia de respiração em <code>ffff / ssss</code> e pulsos rítmicos suaves de articulação (<code>P – T – K</code>) despertam o apoio sem apertar a garganta.</li>\n        <li><strong>Fase 2 – Ressonância &amp; colocação:</strong> bocca chiusa / vibração de lábios (<code>Mmm / Brrr</code>) e suspiros descendentes de quinta (<code>5–4–3–2–1</code>) unem com suavidade as ressonâncias de peito e de cabeça.</li>\n        <li><strong>Fases 3 &amp; 4 – Escalas, arpejos &amp; som de coral:</strong> escalas de uma oitava em <strong>maior e em menor natural, harmônica &amp; melódica</strong>, além de arpejos de tríade e de oitava, sobem automaticamente por semitons na região escolhida (<strong>vozes médias, soprano, contralto, tenor ou baixo</strong>); depois vêm a passagem entre vogais (<code>U → Ô → A → É → I</code>) e um acorde final SATB em camadas.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Controles ao vivo &amp; teclado</h4>\n        <p>Use os botões do alto quando quiser mudar <strong>extensão vocal (SATB)</strong>, <strong>som</strong> (piano, piano + voz ou voz) e <strong>andamento</strong>, ou salte entre as partes com os <strong>botões das fases</strong>. Toque em <strong>“−1 / +1 semitom”</strong> e <strong>“Repetir”</strong> durante o exercício ou toque notas de referência no <strong>teclado ao vivo</strong>, embaixo.</p>\n      </div>\n    "},"notation":{"tagClass":"tag-sage","tag":"Como funciona • Notação e leitura","title":"Como funciona o treino de leitura","lead":"Leia notas, intervalos e acordes em várias claves, escreva-os você mesmo e anote o que ouve.","sections":"\n      <h3>Ler notas</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Notas isoladas:</strong> na <strong>clave de sol</strong>, de <strong>fá</strong>, de <strong>dó na 3ª linha</strong>, de <strong>dó na 4ª linha</strong>, em <strong>claves misturadas</strong> (muda a cada 3 notas, com uma pequena prévia da clave) e no <strong>sistema de piano</strong> de duas pautas (sol + fá unidas por uma chave), a faixa mais à esquerda marca a nota pedida. Toque-a no teclado abaixo para ouvi-la na oitava real e seguir em frente.</li>\n        <li><strong>Ler acordes:</strong> tríades e acordes de sétima empilhados aparecem na pauta. Em vez de teclas, escolha o <strong>cartão com a cifra</strong> certa (por exemplo, <code>E, Em, E7, Esus4</code>): nível 1 (tríades na clave de sol), nível 2 (tríades na clave de fá), nível 3 (inversões nas duas claves) e nível 4 (todos os tipos &amp; acordes de sétima).</li>\n        <li><strong>Ler intervalos:</strong> notas melódicas aparecem lado a lado, e harmônicas, uma sobre a outra. Conte as duas notas. A partir do nível 3, diga também a qualidade. Tonalidades aleatórias mudam a cada oito pares.</li>\n        <li><strong>Leitura com armadura de clave:</strong> leia frases inteiras com sustenidos ou bemóis no começo da pauta.</li>\n        <li><strong>Cantar à primeira vista:</strong> você ouve a primeira nota e canta as notas no seu ritmo. O microfone confere as alturas.</li>\n        <li><strong>Respostas erradas &amp; pular:</strong> teclas ou cartões errados são marcados e pausam a fila, para você conferir com calma a posição na pauta, a clave ou a inversão. Toque em <strong>Pular</strong> para ver a solução e continuar.</li>\n      </ul>\n\n      <h3>Escrever notas</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Formar intervalos:</strong> toque na pauta para colocar a segunda nota, escolha o acidente e confira.</li>\n        <li><strong>Formar acordes:</strong> complete as notas que faltam em posição fechada acima do baixo. Para mudar uma nota, selecione-a embaixo.</li>\n        <li><strong>Formar escalas:</strong> as oito notas já estão na pauta. Acrescente os sustenidos e bemóis que faltam e ouça sua escala antes de conferir.</li>\n      </ul>\n\n      <h3>Ditado</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Lacunas na melodia:</strong> ouça a melodia inteira, selecione uma lacuna e toque a altura na pauta. O ritmo já está dado.</li>\n        <li><strong>Escrever ritmos:</strong> escreva cada compasso livremente na linha rítmica, com figuras, pausas, pontos, ligaduras e tercinas.</li>\n        <li><strong>Ditado melódico livre:</strong> escolha uma figura e toque a altura na pauta. Aqui você mesmo escreve ritmo e notas.</li>\n        <li><strong>Ditado a duas vozes:</strong> duas vozes soam juntas. No começo, você escreve uma delas; depois, as duas.</li>\n      </ul>\n\n      <h3>Teoria musical e tablatura</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Identificar a tonalidade:</strong> leia a tonalidade pela armadura. A mesma armadura pode indicar maior ou menor.</li>\n        <li><strong>Identificar a escala:</strong> os semitons revelam o tipo.</li>\n        <li><strong>Ler a fórmula de compasso:</strong> cada colchete marca um tempo. Por exemplo, 2/2 (alla breve) tem dois tempos de mínima, e 4/4 tem quatro tempos de semínima.</li>\n        <li><strong>Símbolos e termos:</strong> dinâmica, andamento, articulação, ornamentos e sinais de roteiro, como <strong>Segno</strong> e <strong>coda</strong>. Para consultar, abra <strong>Sinais de expressão e símbolos</strong> em Conhecimento, com exemplos sonoros.</li>\n        <li><strong>Tablatura:</strong> leia números e acordes para violão, guitarra e baixo, marque as casas e escreva frases de ouvido. Ela tem guias próprios.</li>\n      </ul>\n\n      <h3>Níveis de dificuldade &amp; armaduras</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Notas isoladas:</strong> nível 1 (5 linhas &amp; 4 espaços da pauta), nível 2 (<code>±2 linhas suplementares</code>), nível 3 (<code>±3 linhas suplementares</code>) e nível 4 com sustenidos/bemóis avulsos (<code>♯</code>/<code>♭</code>) ou <strong>bequadros (<code>♮</code>)</strong>, quando há armadura, na escrita internacional (<code>B / B♭ / F♯</code>) ou alemã (<code>H / B / Fis</code>).</li>\n        <li><strong>Armaduras (1–6 ♯/♭):</strong> escolha uma tonalidade específica ou um grupo variado (fácil, médio, todas as 12) na página de Notação ou pelo botão <strong>Tonalidade</strong>, no alto. Sustenidos e bemóis aparecem só junto à clave, como em uma partitura de verdade.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Controles de som, Só ouvir &amp; prova</h4>\n        <p>Acima da área de resposta, <strong>Som da nota: ligado/desligado</strong> silencia o som para praticar só a leitura. Abaixo, <strong>▶ Ouvir a nota</strong> / <strong>▶ Ouvir o acorde</strong> dá uma dica sonora opcional na prática livre; na <strong>prova de categoria</strong>, vira <strong>▶ Nota de referência</strong> (<code>G4</code> / <code>F3</code> / <code>C4</code>), para não revelar as respostas. À direita, <strong>Só ouvir</strong> conduz uma leitura automática na <strong>velocidade</strong> escolhida (de <em>muito lento</em> a <em>muito rápido</em>).</p>\n      </div>\n    "},"tablature":{"tagClass":"tag-sage","tag":"Como funciona • Tablatura","title":"Como funciona “Ler tablaturas”","lead":"A tablatura mostra onde tocar. Aqui você aprende a dizer o nome da corda e da nota.","sections":"\n      <h3>Como funciona uma rodada</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Olhe o primeiro número:</strong> a pergunta é sempre sobre o primeiro número, em destaque. Os números claros depois dele vêm em seguida.</li>\n        <li><strong>2. Responda:</strong> no nível 1, toque na corda; a partir do nível 2, na nota do teclado. A oitava não importa.</li>\n        <li><strong>3. Ouça:</strong> depois de um acerto, a nota soa, e a fila avança. Toque em <strong>Ouvir a nota</strong> para ouvi-la antes.</li>\n        <li><strong>4. Erros:</strong> o palco mostra como contar até a resposta. O mesmo ponto volta mais tarde.</li>\n      </ul>\n\n      <h3>Os quatro níveis</h3>\n      <ul class=\"article-steps-list\">\n        <li data-tab-instrument=\"guitar\"><strong>Nível 1, linhas e cordas:</strong> a corda Mi aguda fica em cima, e a Mi grave, embaixo. A 1ª corda é a mais aguda.</li>\n        <li data-tab-instrument=\"bass\"><strong>Nível 1, linhas e cordas:</strong> a corda Sol, aguda, fica em cima, e a Mi, grave, embaixo. A 1ª corda é a mais aguda.</li>\n        <li><strong>Nível 2, notas até a casa 3:</strong> conte a partir da corda solta; cada casa é um semitom.</li>\n        <li><strong>Nível 3, primeira posição com ♯ e ♭:</strong> agora entram todas as notas até a casa 4.</li>\n        <li data-tab-instrument=\"guitar\"><strong>Nível 4, casas 5 a 12:</strong> a casa 5 soa como a próxima corda solta mais aguda; na corda Sol, é a casa 4. Na casa 12, o nome da própria corda se repete.</li>\n        <li data-tab-instrument=\"bass\"><strong>Nível 4, casas 5 a 12:</strong> a casa 5 soa como a próxima corda solta mais aguda. Na casa 12, o nome da própria corda se repete.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Praticar sem som</h4>\n        <p>Use <strong>Som da nota: ligado/desligado</strong>, acima das respostas, para silenciar a nota depois de cada resposta. <strong>Só ouvir</strong> toca os números um depois do outro e diz a solução.</p>\n      </div>\n    "},"tablature-ear":{"tagClass":"tag-sage","tag":"Como funciona • Tablatura","title":"Como funciona “Tablatura de ouvido”","lead":"Você ouve uma frase curta e verifica qual tablatura combina com ela. É assim também que se percebe quando um número em uma tablatura da internet está errado.","sections":"\n      <h3>Como funciona uma rodada</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Ouça:</strong> toque em <strong>Ouvir</strong>. As três tablaturas começam no mesmo lugar. <strong>Primeira nota</strong> toca só a primeira nota, e <strong>Frase</strong> repete tudo.</li>\n        <li><strong>2. Compare:</strong> encontre os pontos em que as tablaturas diferem e preste atenção bem ali.</li>\n        <li><strong>3. Responda:</strong> toque na tablatura certa. A frase soa mais uma vez, com um marcador acompanhando. Um toque avança direto.</li>\n        <li><strong>4. Erros:</strong> o número diferente ganha uma moldura. Com <strong>Sua escolha</strong> e <strong>Solução</strong>, você compara os dois. A mesma frase volta mais tarde.</li>\n      </ul>\n\n      <h3>Os quatro níveis</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nível 1, para cima ou para baixo:</strong> três ou quatro notas. O que conta é onde a melodia sobe e onde desce.</li>\n        <li><strong>Nível 2, exatamente a casa certa:</strong> cinco notas. Um número está uma ou duas casas fora, ou duas notas estão trocadas.</li>\n        <li><strong>Nível 3, riffs com ritmo:</strong> um compasso depois de quatro cliques suaves. Hastes e barras de ligação mostram quais notas são curtas.</li>\n        <li><strong>Nível 4, encontrar o erro:</strong> agora há uma única tablatura, e um número dela está errado. Encontre a nota que soa diferente. A primeira está sempre certa. Depois de um erro, compare <strong>Como está escrito</strong> com <strong>Como é tocado</strong>.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Rápido demais?</h4>\n        <p>Reduza o andamento. Murmurar junto ajuda: quando você canta uma nota, fica mais fácil perceber se a próxima é mais aguda ou mais grave.</p>\n      </div>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>Ouvir as notas graves</h4>\n        <p>O ideal aqui são fones. O alto-falante do celular toca notas graves do baixo muito baixinho.</p>\n      </div>\n    "},"tablature-symbols":{"tagClass":"tag-lilac","tag":"Como funciona • Tablatura","title":"Como funciona “Sinais da tablatura”","lead":"Os números dizem onde tocar. Os sinais dizem como tocar a nota. Aqui você aprende as duas formas: a impressa e a das tablaturas da internet.","sections":"\n      <h3>Como funciona uma rodada</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Leia:</strong> às vezes você vê um sinal e procura o significado; às vezes é o contrário. <strong>Dica</strong> ajuda você.</li>\n        <li><strong>2. Responda:</strong> depois, o palco mostra o nome do sinal, e você ouve como ele soa. Antes disso, os dois revelariam a resposta.</li>\n        <li><strong>3. Erros:</strong> você descobre a que sinal pertence a sua escolha e pode tentar de novo. Os dois voltam mais tarde.</li>\n      </ul>\n\n      <h3>Nível 1: Sinais básicos</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Corda solta</strong> <code>0</code>: você toca a corda sem pressioná-la.</li>\n        <li><strong>Nota abafada</strong> <code>x</code>: a mão do braço só encosta na corda. Você ouve um clique, não uma nota clara.</li>\n        <li><strong>Números um sobre o outro:</strong> você toca todas as notas ao mesmo tempo.</li>\n        <li><strong>Hammer-on</strong> <code>5h7</code>: você toca só a primeira nota. Para a segunda, um dedo da mão do braço bate na corda.</li>\n        <li><strong>Pull-off</strong> <code>7p5</code>: você puxa o dedo da corda, e a nota mais grave soa.</li>\n        <li><strong>Slide</strong> <code>5/7</code> e <code>7&#92;5</code>: o dedo desliza pela corda até o próximo número, para cima ou para baixo.</li>\n        <li><strong>Bend</strong> <code>7b8</code>: você empurra a corda para o lado até a nota subir.</li>\n        <li><strong>Vibrato</strong> <code>7 </code>: o dedo que pressiona balança um pouco a corda, e a nota ondula.</li>\n      </ul>\n\n      <h3>Nível 2: Mais sinais</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Bend de semitom</strong> <code>7b8</code>: a seta indica ½. Você sobe um semitom, a distância de uma casa.</li>\n        <li><strong>Bend de um tom</strong> <code>7b9</code>: a seta indica “full”. Você sobe um tom inteiro, a distância de duas casas.</li>\n        <li><strong>Bend e release</strong> <code>7b9r7</code>: você sobe e deixa a corda voltar.</li>\n        <li><strong>Palm mute</strong> <code>PM---</code>: o lado da mão que toca descansa de leve sobre as cordas, junto ao cavalete. O som fica curto e abafado. A linha tracejada mostra por quanto tempo.</li>\n        <li><strong>Let ring</strong> <code>let ring---</code>: as notas continuam soando e se sobrepõem.</li>\n        <li><strong>Harmônico natural</strong> <code>&lt;12&gt;</code>: você encosta na corda exatamente em cima do traste, sem pressionar. A nota soa clara, como um sino.</li>\n        <li><strong>Tapping</strong> <code>12t</code>: um dedo da mão que toca bate na casa.</li>\n        <li><strong>Trinado</strong> <code>5tr7</code>: você alterna rapidamente entre duas notas.</li>\n        <li><strong>Palhetada para baixo</strong> <code>d</code>: você toca para baixo, em direção ao chão. No papel, o sinal é quadrado e aberto embaixo.</li>\n        <li><strong>Palhetada para cima</strong> <code>u</code>: você toca para cima. No papel, o sinal parece um V.</li>\n        <li><strong>Número entre parênteses</strong> <code>(5)</code>: a nota só continua soando, ou você a toca baixinho. A legenda da tablatura diz qual dos dois.</li>\n      </ul>\n\n      <h3>Nível 3: De ouvido</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Ouça:</strong> todas as respostas começam na mesma casa. Ouça com atenção e escolha o sinal certo.</li>\n        <li><strong>Para cima:</strong> no hammer-on, a segunda nota salta para cima sem novo toque; no slide, ela anda casa por casa; e no bend, sobe sem degraus.</li>\n        <li><strong>Para baixo:</strong> você ouve um segundo toque? Então as duas notas são tocadas. No pull-off, a altura cai direto. No slide, você ouve por um instante a casa do meio.</li>\n        <li><strong>Uma nota:</strong> ela fica parada, ondula ou sobe uma ou duas casas?</li>\n        <li><strong>Compare:</strong> depois de um erro, <strong>Sua escolha</strong> e <strong>Solução</strong> tocam os dois sons.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Sem padrão fixo</h4>\n        <p>As tablaturas não seguem um padrão único. O mesmo sinal pode ter outra aparência ou outro significado. Muitas vezes há uma legenda no começo ou no fim, e é ela que vale.</p>\n      </div>\n    "},"tablature-chords":{"tagClass":"tag-lilac","tag":"Como funciona • Tablatura","title":"Como funciona “Acordes na tablatura”","lead":"Na tablatura, um acorde é um desenho de números. Aqui você aprende a reconhecer esse desenho de relance, em vez de ler número por número.","sections":"\n      <h3>Como funciona uma rodada</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Olhe:</strong> números um sobre o outro são tocados juntos; números lado a lado, um depois do outro. Linha sem número significa que a corda fica em silêncio.</li>\n        <li><strong>2. Ouça, se quiser:</strong> <strong>Ouvir o acorde</strong> toca o acorde. Assim você também percebe se ele soa maior ou menor.</li>\n        <li><strong>3. Responda:</strong> toque no nome certo. O palco então mostra as notas do acorde.</li>\n        <li><strong>4. Erros:</strong> o palco mostra como reconhecer o acorde que você escolheu. Compare o som com <strong>Sua escolha</strong> e <strong>Solução</strong>.</li>\n      </ul>\n\n      <h3>Os quatro níveis</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nível 1, acordes abertos:</strong> oito acordes com cordas soltas, primeiro juntos, depois nota por nota.</li>\n        <li><strong>Nível 2, acordes de sétima:</strong> oito acordes abertos com sétima, que acrescenta tensão ao som.</li>\n        <li><strong>Nível 3, acordes dedilhados:</strong> acordes dos níveis 1 e 2 como padrões de dedilhado. Junte mentalmente os números de volta em um só acorde.</li>\n        <li><strong>Nível 4, pestana e power chords:</strong> essas formas podem ser deslocadas, e o nome vai junto. Um power chord tem só a fundamental e a quinta, por isso não é maior nem menor.</li>\n      </ul>\n\n      <h3>O que observar</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>O número de baixo:</strong> em todos os acordes deste exercício, a nota mais grave é a fundamental.</li>\n        <li><strong>Mesmos números, outras cordas:</strong> Mi maior e Lá menor têm quase o mesmo desenho. Em Lá menor, ele fica uma linha acima.</li>\n        <li><strong>Maior ou menor:</strong> a diferença é um único número, a uma casa de distância.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Um acorde, muitas formas</h4>\n        <p>Dá para tocar cada acorde em vários lugares. Nos níveis 1 a 3, você vê sempre a mesma forma; no nível 4, alguns acordes aparecem em dois lugares. Há mais formas no braço, em “Ferramentas”.</p>\n      </div>\n    "},"tablature-place":{"tagClass":"tag-lilac","tag":"Como funciona • Tablatura","title":"Como funciona “Marcar as casas”","lead":"Aqui é você quem marca: leia uma nota ou um acorde e toque na corda e na casa certas no braço.","sections":"\n      <h3>Como funciona uma rodada</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Leia:</strong> o palco mostra o nome de uma nota ou de um acorde. O braço está disposto como na tablatura, com a corda aguda em cima.</li>\n        <li><strong>2. Marque:</strong> toque na corda e na casa. Cada nota soa. Nos acordes, um segundo toque transforma a nota em <strong>X</strong>: essa corda não é tocada. O terceiro toque limpa o lugar. Toque em outra casa da mesma corda para mover o dedo.</li>\n        <li><strong>3. Confira:</strong> notas contam na hora. Nos acordes, toque em <strong>Conferir</strong> quando a forma estiver pronta.</li>\n        <li><strong>4. Erros:</strong> só o que não serve é marcado. <strong>Solução</strong> mostra então como o acorde deveria soar. <strong>Próximo</strong> mostra a resposta.</li>\n      </ul>\n\n      <h3>Os cinco níveis</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nível 1, uma nota:</strong> notas naturais até a casa 4. Basta um lugar certo; depois, círculos mostram os outros.</li>\n        <li><strong>Nível 2, todos os lugares:</strong> as doze notas em trechos até a casa 12. Aqui você procura todos os lugares em que a nota está.</li>\n        <li><strong>Nível 3, acordes abertos:</strong> oito acordes com cordas soltas.</li>\n        <li><strong>Nível 4, acordes de sétima:</strong> oito acordes abertos com sétima.</li>\n        <li><strong>Nível 5, pestana e power chords:</strong> formas móveis até a casa 9, sem cordas soltas.</li>\n      </ul>\n      <p>Os níveis 1 e 2 também existem para baixo; os níveis de acordes são só para violão e guitarra.</p>\n\n      <h3>Quando uma forma vale</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Só notas do acorde:</strong> nenhuma nota sobra e nenhuma falta. Em acordes de sétima, a quinta pode ficar de fora, como no C7 comum.</li>\n        <li><strong>Fundamental embaixo:</strong> a nota mais grave é a fundamental.</li>\n        <li><strong>Tocável:</strong> quatro dedos bastam. Não precisa ser a forma mais conhecida, e muitas vezes três cordas já são suficientes.</li>\n        <li><strong>Cordas em silêncio:</strong> uma corda com X e uma corda sem marca valem o mesmo: nenhuma soa. O X ajuda a pensar, mas não é obrigatório. Uma corda solta que soa leva o 0.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Usar o teclado do computador</h4>\n        <p>As setas movem você pelo braço, Enter ou espaço marca o lugar, e Delete limpa a corda. Com os atalhos de teclado ativos, uma tecla numérica marca a casa correspondente na corda atual.</p>\n      </div>\n    "},"tablature-dictation":{"tagClass":"tag-lilac","tag":"Como funciona • Tablatura","title":"Como funciona “Ditado em tablatura”","lead":"Você ouve uma frase curta e a escreve em tablatura, nota por nota. É a habilidade necessária para tirar músicas de ouvido.","sections":"\n      <h3>Como funciona uma rodada</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Ouça:</strong> a frase toca logo. <strong>Ouvir a frase</strong> repete quantas vezes você quiser. Um marcador percorre a tablatura e mostra qual nota está soando.</li>\n        <li><strong>2. Escreva:</strong> toque na corda e na casa, no braço. A nota soa, o número aparece no lugar marcado da tablatura, e o próximo lugar fica ativo.</li>\n        <li><strong>3. Compare:</strong> <strong>Minha tablatura</strong> toca o que você já escreveu. Toque em um lugar da tablatura para ouvi-lo e mudá-lo. A tecla de apagar remove uma nota.</li>\n        <li><strong>4. Confira:</strong> nada conta até você tocar em <strong>Conferir</strong>. Notas certas ganham um sinal de visto e ficam. Na primeira nota errada, você descobre se ela está grave ou aguda demais.</li>\n      </ul>\n      <p><strong>Próximo</strong> resolve a tarefa e mostra a tablatura completa.</p>\n\n      <h3>Os quatro níveis</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Nível 1, frase curta:</strong> três ou quatro notas. A primeira já está dada.</li>\n        <li><strong>Nível 2, cinco notas:</strong> melodias curtas. A primeira nota já está dada.</li>\n        <li><strong>Nível 3, riffs:</strong> um compasso. O ritmo está escrito abaixo das linhas, e você encontra as notas. Quatro tempos suaves fazem a contagem.</li>\n        <li><strong>Nível 4, sem a primeira nota:</strong> melodias e riffs em que você também encontra a primeira nota.</li>\n      </ul>\n\n      <h3>Quando uma nota vale</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>O som decide:</strong> muitas notas podem ser tocadas em mais de uma corda. Todo lugar com exatamente a mesma altura está certo.</li>\n        <li><strong>O trecho ajuda:</strong> todas as notas da frase estão dentro das cinco casas que você vê.</li>\n        <li><strong>A primeira tentativa conta:</strong> depois disso, você pode melhorar com calma.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>Para baixo elétrico</h4>\n        <p>O ideal aqui são fones. O alto-falante do celular toca notas graves do baixo muito baixinho.</p>\n      </div>\n\n      <div class=\"article-highlight-box\">\n        <h4>Usar o teclado do computador</h4>\n        <p>As setas movem você pelo braço, Enter ou espaço escreve a nota, e Delete a apaga. Com os atalhos de teclado ativos, uma tecla numérica escreve a casa correspondente na corda atual.</p>\n      </div>\n    "}};
const RHYTHM_INSTRUMENTS_DATA_PT = [{"category":"drumset","tag":"Bateria • base do grave","tagClass":"tag-peach","name":"Bumbo (kick)","role":"Peso e impacto no peito (grave ~50–120 Hz)","earTip":"Golpe profundo e seco nos tempos fortes. Forma com o baixo a base do grave.","desc":"O maior tambor da bateria, tocado com pedal. Ancora os tempos fortes (geralmente 1 e 3, ou todos os tempos na música eletrônica de pista) e se encaixa com o baixo.","rhythmKey":"inst-kick","btnLabel":"Ouvir a base do bumbo"},{"category":"drumset","tag":"Bateria • estalo do backbeat","tagClass":"tag-peach","name":"Caixa (snare)","role":"Acento nítido nos tempos 2 e 4","earTip":"Estalo curto de esteira, bem no meio da mix. Dá a espinha dorsal a quase todo beat de pop e rock.","desc":"A esteira de fios de metal esticada sob a pele de baixo vibra a cada golpe e cria o estalo afiado do pop/rock, ghost notes sutis e rufos fechados.","rhythmKey":"inst-snare","btnLabel":"Ouvir caixa e rufo"},{"category":"drumset","tag":"Bateria • subdivisões","tagClass":"tag-peach","name":"Chimbal e pratos (condução / ataque)","role":"Subdivisão fina e mudança de seção","earTip":"Brilho prateado e claro no topo do espectro: seco e nítido fechado, largo e espalhado aberto.","desc":"Dois pratos controlados pelo pé (chimbal) marcam colcheias ou semicolcheias contínuas. O grande prato de condução leva o swing cintilante do jazz, e os pratos de ataque incendeiam o primeiro tempo do refrão.","rhythmKey":"inst-hat","btnLabel":"Ouvir a subdivisão do chimbal"},{"category":"drumset","tag":"Bateria • viradas melódicas","tagClass":"tag-peach","name":"Tons e surdo","role":"Transições, viradas e rufos descendentes","earTip":"Golpes redondos e ocos, sem o zumbido da esteira, em degraus do agudo ao grave.","desc":"Tambores de vários tamanhos, sem esteira. Afinados do agudo ao grave, descem em cascata e ligam a estrofe ao refrão.","rhythmKey":"inst-toms","btnLabel":"Ouvir virada de tons"},{"category":"world","tag":"Percussão de mão • versátil","tagClass":"tag-lilac","name":"Cajón","role":"Minibateria acústica portátil","earTip":"Alterna entre um grave quente e amadeirado no centro e um estalo seco de caixa perto da borda de cima.","desc":"Uma caixa de madeira do Peru, sobre a qual a gente se senta: bater perto do centro produz um grave parecido com o bumbo; tocar na borda de cima aciona a esteira interna.","rhythmKey":"inst-cajon","btnLabel":"Ouvir groove de cajón"},{"category":"world","tag":"Percussão de mão • latina e pop","tagClass":"tag-lilac","name":"Congas e bongôs","role":"Grooves ondulantes e enfeites precisos","earTip":"Pares quentes, com altura clara, tocados com as mãos. Fluidos e orgânicos em vez de metálicos.","desc":"Tambores afro-cubanos em pares. As congas levam grooves de tumbao cantantes e ondulantes, enquanto os bongôs, menores, brilham por cima com acentos agudos.","rhythmKey":"inst-conga","btnLabel":"Ouvir tumbao de conga"},{"category":"world","tag":"Percussão de mão e orquestra","tagClass":"tag-lilac","name":"Djembê, derbak e tímpanos","role":"Dinâmica do sussurro ao trovão","earTip":"Slaps agudos e estalados ao lado de graves cheios. Nos tímpanos, dá para ouvir até uma altura musical definida.","desc":"Tambores em forma de cálice, como o djembê da África Ocidental, unem graves profundos a slaps estalados. Na orquestra sinfônica, os tímpanos, afinados com pedal, somam altura definida a ritmos trovejantes.","rhythmKey":"inst-djembe-timpani","btnLabel":"Ouvir djembê e tímpanos"},{"category":"world","tag":"Teclados de percussão • melódicos","tagClass":"tag-lilac","name":"Marimba, xilofone, vibrafone e glockenspiel","role":"Ritmo com melodia e acordes completos","earTip":"A marimba soa quente, amadeirada e curta; o vibrafone cintila macio e metálico, com um tremolo de motor flutuante.","desc":"Lâminas de madeira ou metal dispostas como um teclado de piano, quase sempre sobre tubos ressonadores (o glockenspiel não usa). A <strong>marimba</strong> (grave, quente) e o <strong>xilofone</strong> (claro, seco) são de madeira dura; o <strong>vibrafone</strong> (com pedal de sustentação &amp; tremolo de motor, querido no jazz) e o <strong>glockenspiel</strong> são de metal.","demos":[{"label":"Marimba (arpejo de madeira)","style":"marimba","notes":"C4,E4,G4,B4,C5,G4,E4,C4","dur":0.55,"step":155,"articulation":"arpeggio"},{"label":"Vibrafone (brilho de jazz)","style":"vibraphone","notes":"F4,A4,C5,E5,G5","dur":1.55,"step":170,"articulation":"arpeggio"}]},{"category":"small","tag":"Marcação do tempo • madeira","tagClass":"tag-sage","name":"Claves e bloco de madeira","role":"Bússola rítmica que atravessa tudo","earTip":"Clique de madeira agudo e ultrasseco, sem cauda, que atravessa até o naipe de sopros mais forte.","desc":"Dois bastões ressonantes de madeira dura batidos um no outro. Cabem em uma mão, mas seu estalo claro atravessa uma big band inteira e forma a espinha dorsal da salsa e do groove latino: a clave de son 3–2.","rhythmKey":"inst-clave","btnLabel":"Ouvir a clave de son 3–2"},{"category":"small","tag":"Pequena percussão • movimento","tagClass":"tag-sage","name":"Shaker, maracas e pandeirola","role":"Movimento, impulso e textura leve","earTip":"Chiado constante e fino no agudo, que faz o pulso deslizar sem esforço para a frente.","desc":"Chocalhos cheios de grãos tecem ondas contínuas de semicolcheias, que ligam bumbo e caixa e dão impulso até às músicas lentas.","rhythmKey":"inst-shaker","btnLabel":"Ouvir camada de shaker"},{"category":"small","tag":"Pequena percussão • metal","tagClass":"tag-sage","name":"Cowbell, agogô e triângulo","role":"Contratempos marcantes e acentos claros","earTip":"Golpe metálico claro, levemente abafado, com uma ressonância inconfundível que salta da mix.","desc":"Vozes metálicas agudas, presentes no funk, na disco e em ritmos latinos, e também no Brasil: o agogô de duas campânulas do samba e o triângulo do forró.","rhythmKey":"inst-cowbell","btnLabel":"Ouvir riff de cowbell"},{"category":"small","tag":"Não se engane com estes!","tagClass":"tag-sage","name":"Baixo elétrico, contrabaixo e guitarra base","role":"A ponte entre ritmo e harmonia","earTip":"As notas graves do baixo se encaixam direto no bumbo, e acordes secos de guitarra nos tempos 2 e 4 funcionam como uma segunda caixa.","desc":"Groove não é só para bateristas! Bumbo e baixo formam juntos o motor da seção rítmica, e a batida curta e abafada da guitarra ou do Clavinet funciona como percussão com altura.","ensembleKey":"ens-rhythm-section","btnLabel":"Ouvir a seção rítmica junta"}];
const INSTRUMENT_MODULES_DATA_PT = {"strings":{"title":"Cordas friccionadas","subtitle":"Física do arco, família das cordas da orquestra, extensões e articulações","intro":{"tag":"Física e construção","tagClass":"tag-peach","chip":"Movimento de Helmholtz","heading":"Como nasce o som das cordas com arco?","body":"A crina de cavalo, passada em <em>breu</em> pegajoso, agarra e solta a corda centenas de vezes por segundo. Um <em>cavalete</em> de bordo leva essas vibrações ao tampo oco de abeto, apoiado por dentro pela alma e pela barra harmônica. Como não há trastes, quem toca ajusta cada nota livremente até a afinação pura."},"items":[{"name":"Violino","tag":"Soprano das cordas","tagClass":"tag-peach","range":"G3 – A7","tuning":"Afinação em quintas: G3 – D4 – A4 – E5","role":"Melodia principal, brilho e virtuosismo ágil","earTip":"Radiante, cantante e ágil no registro mais agudo das cordas; passagens rápidas respondem com leveza de pena.","desc":"O membro mais agudo e veloz da família. Na orquestra, divide-se em primeiros violinos (muitas vezes com a melodia no agudo) e segundos violinos (vozes intermediárias e harmonia). As cordas curtas e leves respondem com clareza até às passagens mais rápidas.","demos":[{"label":"Violino com arco (legato)","style":"violin","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":310,"articulation":"legato"},{"label":"Violino beliscado (pizzicato)","style":"pizzicato","notes":"G4,B4,D5,G5,D5,B4","dur":0.45,"step":210}]},{"name":"Viola de arco","tag":"Contralto das cordas","tagClass":"tag-sage","range":"C3 – E6","tuning":"Afinação em quintas: C3 – G3 – D4 – A4","role":"Calor nas vozes intermediárias e contracantos escuros","earTip":"Mais macia, aveludada, um pouco mais velada e melancólica que o violino: o elo quente do meio.","desc":"Afinada uma quinta abaixo do violino e tradicionalmente escrita na <em>clave de dó na 3ª linha</em>. Seu corpo é um pouco menor do que a física pediria para esse registro, e é isso que dá à viola seu timbre escuro, aveludado e expressivo.","demos":[{"label":"Viola (legato aveludado)","style":"viola","notes":"C3,E3,G3,A3,G3,D4","dur":1,"step":350,"articulation":"legato"}]},{"name":"Violoncelo","tag":"Tenor e barítono","tagClass":"tag-lilac","range":"C2 – A5","tuning":"Afinação em quintas: C2 – G2 – D3 – A3","role":"Base cheia e melodias líricas de solo","earTip":"Surpreendentemente próximo da voz humana: profundo, ressonante e terroso no grave; quente e apaixonado no agudo.","desc":"Uma oitava completa abaixo da viola e muito próximo da extensão da voz humana. As cordas graves dão calor profundo, enquanto a corda Lá, a mais aguda, canta solos comoventes, do barítono ao tenor.","demos":[{"label":"Cantilena de violoncelo (legato)","style":"cello","notes":"C2,G2,E3,D3,C3,G3","dur":1.05,"step":370,"articulation":"legato"}]},{"name":"Contrabaixo acústico","tag":"Base profunda","tagClass":"tag-peach","range":"E1 (ou C1 com extensão) – G4","tuning":"Afinação em quartas: E1 – A1 – D2 – G2","role":"Baixo da orquestra e walking bass do jazz","earTip":"Um rugido profundo e terroso com o arco, ou um pulso redondo e amadeirado quando beliscado no walking bass do jazz.","desc":"Afinado <em>em quartas</em>, e não em quintas, para que a abertura dos dedos continue tocável. Soa <strong>uma oitava abaixo</strong> do que está escrito. Com arco lento, dá enorme profundidade à orquestra; em pizzicato, move o jazz e o swing acústico.","demos":[{"label":"Contrabaixo com arco (orquestra)","style":"contrabass","notes":"E1,A1,D2,G2","dur":1.05,"step":420,"articulation":"legato"},{"label":"Walking bass de jazz (pizzicato)","style":"pizzicato","notes":"C2,E2,G2,A2,Bb2,A2,G2,E2","dur":0.42,"step":270}]},{"name":"Viola da gamba, violino Hardanger e violino elétrico","tag":"Histórico, folk e elétrico","tagClass":"tag-sage","range":"A1 – A7 (conforme o modelo)","tuning":"Gamba: 6–7 cordas com trastes • Violino elétrico: como o violino","role":"Música antiga, tradição nórdica e palcos de rock/pop","earTip":"A gamba soa prateada, íntima e delicada; as cordas simpáticas do violino Hardanger acrescentam um halo cintilante; o violino elétrico recebe efeitos como uma guitarra.","desc":"Antes da família moderna do violino, as <em>violas da gamba</em>, com 6–7 cordas de tripa e trastes amarrados, dominavam a música renascentista e barroca. Na Noruega, o <em>violino Hardanger</em> enriquece o som com cordas simpáticas que vibram junto. <em>Violinos</em> e <em>violoncelos elétricos</em> modernos dispensam o corpo oco e usam captadores com reverb, delay ou overdrive.","demos":[{"label":"Ouvir harmônicos etéreos","style":"strings-harmonics","notes":"E5,B5,E6","dur":1.25,"step":440,"articulation":"legato"}]}],"extraBox":{"heading":"As principais articulações das cordas em comparação direta","facts":[{"title":"Arco e pizzicato","text":"<em>Arco</em>: a corda é friccionada para linhas sustentadas. <em>Pizzicato</em>: a corda é beliscada com o dedo, em notas curtas, quentes e percussivas."},{"title":"Spiccato e martelé","text":"No <em>spiccato</em>, o arco salta leve sobre a corda, com agilidade cintilante; no <em>martelé</em>, cada nota ataca com mordida."},{"title":"Tremolo e sul ponticello","text":"Movimentos rapidíssimos de vaivém do arco criam um suspense trêmulo (tensão clássica de cinema). Tocar bem junto ao cavalete (<em>sul ponticello</em>) deixa o som vítreo e fantasmagórico."},{"title":"Harmônicos e con sordino","text":"Encostar de leve na corda em pontos nodais isola harmônicos etéreos, como sinos. Uma surdina no cavalete (<em>con sordino</em>) cobre o som como um véu de seda."}],"demos":[{"label":"Arco (friccionado)","style":"violin","notes":"D4,F#4,A4,D5","dur":0.9,"step":300,"articulation":"legato"},{"label":"Spiccato (saltado)","style":"violin","notes":"D4,F#4,A4,D5,A4,F#4","dur":0.4,"step":190,"articulation":"staccato"},{"label":"Tremolo (suspense)","style":"strings","notes":"D4,F4,A4","dur":1.6,"step":0,"articulation":"tremolo"},{"label":"Con sordino (com surdina)","style":"strings-sordino","notes":"D4,F#4,A4,D5","dur":0.95,"step":320,"articulation":"legato"}]}},"woodwinds":{"title":"Madeiras","subtitle":"Sopro sem palheta, palheta simples e dupla, timbres e saxofone","intro":{"tag":"Acústica da coluna de ar","tagClass":"tag-sage","chip":"3 formas de produzir o som","heading":"Por que um saxofone de metal é um instrumento de madeira","body":"O que decide não é o material (flautas modernas são de prata ou ouro, saxofones são de latão), mas a <strong>produção do som e os orifícios</strong>: ou um jato de ar se parte contra uma aresta (flautas), ou uma ou duas palhetas flexíveis de cana vibram na boquilha e colocam a coluna de ar em movimento."},"items":[{"name":"Flauta transversal e piccolo","tag":"Jato de ar (sem palheta)","tagClass":"tag-peach","range":"C4 – D7 (piccolo D5 – C8)","tuning":"Soa em Dó (piccolo +1 oitava)","role":"Linhas agudas prateadas, trinados e canto de pássaros","earTip":"Som arejado, puro e prateado, com um sopro suave e quase nenhuma aspereza. Mais límpido que qualquer instrumento de palheta.","desc":"O sopro se parte na borda do bocal e oscila rapidíssimo para dentro e para fora. O grave soa soprado e escuro, enquanto a terceira oitava corta com brilho prateado. O pequeno piccolo muitas vezes passa por cima da orquestra inteira.","demos":[{"label":"Flauta transversal (legato lírico)","style":"flute","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":290,"articulation":"legato"}]},{"name":"Flauta doce e flauta de Pã","tag":"Flautas de bisel e de tubos","tagClass":"tag-sage","range":"F3 – D7 em som real (da baixo à soprano)","tuning":"Geralmente em Dó (soprano/tenor) ou Fá (contralto/baixo)","role":"Música de câmara barroca, folk e iniciação musical","earTip":"Som direto, puro e amadeirado, reto e sem vibrato. Mais nítido que a flauta transversal, com um pequeno sopro no ataque.","desc":"Na <em>flauta doce</em>, um bloco de madeira fixo conduz o ar direto contra uma aresta afiada, o bisel. A família completa vai da minúscula sopranino à subcontrabaixo, do tamanho de uma pessoa. Na <em>flauta de Pã</em>, cada nota tem seu próprio tubo, com comprimento diferente.","demos":[{"label":"Flauta doce (som claro de madeira)","style":"recorder","notes":"C5,D5,E5,G5,E5,C5","dur":0.85,"step":260,"articulation":"legato"}]},{"name":"Oboé e corne inglês","tag":"Palheta dupla (tubo cônico)","tagClass":"tag-lilac","range":"B♭3 – A6 (corne inglês em Fá: som real E3 – C6)","tuning":"Oboé em Dó • Dá o A4 de afinação","role":"Referência de afinação da orquestra e solos comoventes","earTip":"Reconhecível na hora pelo núcleo concentrado, levemente nasal e cheio de alma, que atravessa a orquestra inteira com clareza.","desc":"Duas lâminas finíssimas de cana, amarradas uma à outra, vibram em um tubo cônico estreito e criam um canto intenso, rico em harmônicos e lamentoso. Como sua altura quase não oscila com o sopro, toda a orquestra afina pelo <strong>A4 (Lá) do oboé</strong>. Seu parente contralto, o corne inglês, tem uma campana em forma de pera, perfeita para solos melancólicos.","demos":[{"label":"Oboé (legato com palheta dupla)","style":"oboe","notes":"A4,C5,E5,D5,C5,A4","dur":0.95,"step":330,"articulation":"legato"}]},{"name":"Clarinete e clarone","tag":"Palheta simples (tubo cilíndrico)","tagClass":"tag-sage","range":"D3 – B♭6 em som real (clarone até B♭1)","tuning":"Geralmente em Si♭ ou Lá (transpositor)","role":"Do calor aveludado no grave ao jazz e ao klezmer ardentes","earTip":"Aveludado, oco e amadeirado no grave (sobretudo harmônicos ímpares); claro, redondo e ágil no agudo.","desc":"Uma única palheta de cana bate contra a boquilha rígida em um tubo cilíndrico. Curiosidade acústica: ele se comporta como um tubo fechado! Por isso, o registro grave <em>chalumeau</em> favorece os harmônicos ímpares e, na mudança de registro, salta logo uma <strong>12ª (oitava + quinta)</strong> em vez de uma oitava.","demos":[{"label":"Clarinete (chalumeau → claro)","style":"clarinet","notes":"D3,F3,A3,C4,E4,A4","dur":0.95,"step":300,"articulation":"legato"}]},{"name":"Fagote e contrafagote","tag":"Palheta dupla (grave)","tagClass":"tag-peach","range":"B♭1 – E5 (contrafagote desde B♭0)","tuning":"Soa em Dó (tubo dobrado)","role":"Baixo seco em staccato e tenor cantante","earTip":"Seco, nítido e travesso em notas curtas; quente e amadeirado como um barítono melancólico em legato.","desc":"Quase 2,6 m de tubo cônico de madeira dobrado em U. Em notas curtas no grave, soa nítido e espirituoso; em legato no registro médio, canta com o calor de um barítono humano. O contrafagote soa uma oitava abaixo do escrito e desce até o B♭0 (Si♭).","demos":[{"label":"Fagote staccato (seco)","style":"bassoon","notes":"Bb1,F2,Bb2,D3,F3,D3","dur":0.5,"step":240,"articulation":"staccato"},{"label":"Fagote legato (tenor)","style":"bassoon","notes":"F2,A2,C3,D3,C3","dur":0.95,"step":340,"articulation":"legato"}]},{"name":"Família do saxofone (soprano, alto, tenor, barítono)","tag":"A ponte moderna das madeiras","tagClass":"tag-lilac","range":"D♭2 a E♭6 em som real (somando os tamanhos)","tuning":"Alternam Mi♭ (alto/barítono) e Si♭ (soprano/tenor)","role":"Jazz, big band, funk, soul e solos de pop","earTip":"Mais quente e encorpado que o clarinete, mais redondo que o oboé, com uma mordida vocal inconfundível.","desc":"Adolphe Sax o inventou por volta de 1840 como um híbrido acústico: a palheta simples do clarinete com um tubo cônico largo de latão. Muda de registro na oitava, corta como metal com a agilidade das madeiras e vai do subtone sussurrado ao growl áspero.","demos":[{"label":"Sax alto/tenor (frase de blues)","style":"sax","notes":"C4,Eb4,F4,F#4,G4,Bb4","dur":0.95,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Comparar timbres e entender os transpositores","facts":[{"title":"A mesma nota A4 em quatro mundos diferentes","text":"Ouça abaixo a mesma nota <strong>A4 (Lá, 440 Hz)</strong> em sequência: a <em>flauta</em> é arejada e pura, o <em>oboé</em> é concentrado e nasal, o <em>clarinete</em> é redondo e oco, e o <em>saxofone</em> é quente e encorpado."},{"title":"Por que alguns sopros são escritos em Si♭, Mi♭ ou Fá?","text":"Para que saxofonistas possam trocar o alto pelo barítono, ou clarinetistas trocar de instrumento, e manter as mesmas digitações! Um <em>Dó</em> escrito no trompete em Si♭ ou no sax tenor soa como <em>Si♭</em> real (no trompete, um tom abaixo; no tenor, ainda uma oitava mais grave)."},{"title":"Mistura de timbres na orquestra","text":"Ao contrário da família homogênea das cordas, cada madeira tem uma assinatura harmônica própria, e quem orquestra adora misturá-las: flauta + oboé une brilho e núcleo; clarinete + trompa cria veludo derretido."}],"demos":[{"label":"Flauta em A4","style":"flute","notes":"A4","dur":1.35,"step":0},{"label":"Oboé em A4 (nota de afinação)","style":"oboe","notes":"A4","dur":1.35,"step":0},{"label":"Clarinete em A4","style":"clarinet","notes":"A4","dur":1.35,"step":0},{"label":"Saxofone em A4","style":"sax","notes":"A4","dur":1.35,"step":0}]}},"brass":{"title":"Metais","subtitle":"Série harmônica, pistos, vara e surdinas em comparação sonora","intro":{"tag":"Vibração dos lábios","tagClass":"tag-lilac","chip":"Harmônicos naturais + mecânica","heading":"Não é o metal que vibra: são os lábios!","body":"No trompete, na trompa, no trombone ou na tuba, os lábios de quem toca vibram como uma membrana viva contra um bocal em forma de taça ou funil. Sem apertar nenhum pisto, o instrumento só toca a <strong>série harmônica natural</strong> do comprimento do seu tubo (como uma corneta). <strong>Pistos ou válvulas</strong>, ou a <strong>vara</strong>, acrescentam pedaços de tubo na medida certa e liberam as 12 notas cromáticas."},"items":[{"name":"Trompete e flugelhorn","tag":"Metais agudos (cilíndrico e cônico)","tagClass":"tag-peach","range":"E3 – C6 (som real)","tuning":"Geralmente em Si♭ ou Dó","role":"Brilho de fanfarra, solos de big band e melodias radiantes","earTip":"O trompete brilha claro, afiado e heroico; nas mesmas notas, o flugelhorn soa bem mais macio, escuro e aveludado.","desc":"Cerca de dois terços do tubo do trompete são cilíndricos e estreitos antes de se abrir na campana. Por isso, as notas fortes ficam claras, cortantes e elétricas. Seu irmão gêmeo, o <em>flugelhorn</em>, é bem mais cônico de ponta a ponta e envolve as mesmas notas em um veludo quente e escuro de balada de jazz.","demos":[{"label":"Fanfarra de trompete (radiante)","style":"trumpet","notes":"C4,G4,C5,E5","dur":0.95,"step":290,"articulation":"legato"},{"label":"Flugelhorn (macio e escuro)","style":"flugelhorn","notes":"C4,G4,C5,E5","dur":1,"step":340,"articulation":"legato"}]},{"name":"Trompa (em Fá / trompa dupla Fá–Si♭)","tag":"Tubo cônico estreito + mão na campana","tagClass":"tag-sage","range":"B1 – F5 (som real)","tuning":"Trompa dupla em Fá / Si♭","role":"Temas épicos de cinema e a cola perfeita da orquestra","earTip":"Ampla, nobre e redonda, com ataque macio. Brilha como ouro entre madeiras e metais.","desc":"Descende de trompas de caça enroladas, com cerca de 3,7 m de tubo. Tocar na região alta da série harmônica dá à trompa uma redondeza nobre e luminosa, que une madeiras e metais pesados. Com a mão direita dentro da campana, o som escurece ou ganha o rosnado metálico do <em>bouché/cuivré</em>.","demos":[{"label":"Chamado de trompa (quinta e terça)","style":"horn","notes":"F3,C4,F4,A4","dur":1.05,"step":380,"articulation":"legato"}]},{"name":"Trombone (tenor e baixo)","tag":"Vara contínua (7 posições)","tagClass":"tag-lilac","range":"E2 – F5 (até C2 com a chave de Fá, trombone baixo até B1)","tuning":"Não transpositor, som real (fundamental Si♭)","role":"Acordes cheios, glissandos suaves e punch de jazz","earTip":"Médios-graves potentes e claros, inconfundíveis quando um glissando de vara desliza sem emendas de uma nota a outra.","desc":"Em vez de pistos, uma vara em U alonga o tubo cilíndrico ao longo de 7 posições, separadas por semitons. Quem toca ajusta a afinação só pelo ouvido e pode fazer <strong>glissandos</strong> contínuos inconfundíveis.","demos":[{"label":"Trombone (médios-graves)","style":"trombone","notes":"Bb2,F3,Bb3,D4","dur":1,"step":330,"articulation":"legato"},{"label":"Glissando de trombone (vara)","style":"trombone-gliss","notes":"F3,Bb3","dur":1.2,"step":520}]},{"name":"Tuba e eufônio","tag":"Baixo de tubo cônico largo","tagClass":"tag-peach","range":"D1 – F4 (tuba contrabaixo desde B♭0)","tuning":"Feita em Fá, Mi♭, Dó ou Si♭","role":"Peso grave majestoso e harmonias graves e macias","earTip":"Cheia, redonda e profunda como veludo, sem zumbido áspero. Sustenta todo o naipe de metais como uma almofada macia.","desc":"De cerca de 3,7 m (tuba em Fá) a 5,5 m (tuba em Si♭) de tubo cônico largo resultam em uma base surpreendentemente quente, redonda e macia, sem aspereza metálica. Na banda de música, a tuba e o cantante <em>eufônio</em> (o bombardino) formam o fundo aveludado do grave.","demos":[{"label":"Base de tuba (oitava + quinta)","style":"tuba","notes":"F1,C2,F2","dur":1.05,"step":420,"articulation":"legato"}]}],"extraBox":{"heading":"Como as surdinas transformam os metais: comparação sonora","facts":[{"title":"Surdina straight (reta)","text":"Surdina cônica de alumínio ou fibra: tira os graves e deixa trompete e trombone claros, metálicos e afiados (jazz e cinema)."},{"title":"Surdina Harmon (wah-wah)","text":"Imortalizada por Miles Davis: veda bem a campana e deixa aberto só um tubinho central. O som fica íntimo e zumbido, e a mão sobre o tubinho cria o clássico efeito vocal “wah-wah”. O próprio Miles Davis tirava esse tubinho."},{"title":"Surdina cup e plunger","text":"A surdina cup arredonda o brilho em uma maciez esfumaçada; na big band, os metais literalmente “falam” quando um <em>plunger</em> de borracha abre e fecha a campana."}],"demos":[{"label":"Trompete aberto","style":"trumpet","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Surdina straight (afiada)","style":"brass-mute","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Surdina Harmon / wah-wah","style":"brass-wah","notes":"G4,Bb4,C5,G4","dur":1.05,"step":340,"articulation":"legato"}]}},"keyboards":{"title":"Instrumentos de teclado","subtitle":"Martelos, plectros, tubos de órgão, eletromecânica e fole","intro":{"tag":"Polifônicos e versáteis","tagClass":"tag-peach","chip":"O mesmo teclado","heading":"Um teclado, mundos sonoros totalmente diferentes","body":"Piano, cravo, órgão de tubos, Fender Rhodes e acordeão têm em comum o prático teclado de 12 teclas por oitava (7 brancas, 5 pretas), que permite tocar baixo, acordes cheios e melodia ao mesmo tempo. Mas o que acontece lá dentro quando você aperta uma tecla é fisicamente tão diferente quanto dia e noite."},"items":[{"name":"Piano de armário e piano de cauda","tag":"Cordas percutidas (martelos)","tagClass":"tag-peach","range":"A0 – C8 (88 teclas • 27,5 – 4.186 Hz)","tuning":"Temperamento igual com oitavas esticadas (~230 cordas)","role":"Instrumento universal para clássico, jazz, pop e composição","earTip":"Ataque claro e dinâmico do martelo, seguido de um decaimento longo e natural. Expressivo do sussurro ao trovão.","desc":"Martelos forrados de feltro <strong>batem</strong> nas cordas de aço esticadas (até 3 cordas em uníssono por nota!) e recuam na hora para que elas vibrem livres. O <em>pedal de sustentação</em>, à direita, levanta todos os abafadores de uma vez, e até as cordas não tocadas brilham por ressonância simpática.","demos":[{"label":"Som de piano de cauda (arpejo com pedal)","style":"piano","notes":"C3,G3,E4,G4,B4,D5","dur":1.25,"step":210,"articulation":"arpeggio"}]},{"name":"Cravo","tag":"Cordas beliscadas (penas / plectros)","tagClass":"tag-sage","range":"F1 – F6","tuning":"Muitas vezes em temperamentos históricos (Werckmeister / Vallotti)","role":"Baixo contínuo barroco e ataque prateado e nítido","earTip":"Metálico, prateado e rápido no toque, com decaimento curto e quase nenhuma variação de volume: inconfundivelmente barroco.","desc":"Em vez de martelos, um pequeno plectro (antigamente pena de corvo, hoje Delrin) <strong>belisca</strong> a corda quando a tecla desce. A força do dedo quase não muda o volume; o contraste vem dos registros (4', 8', acoplamento) e de acordes mais ou menos cheios. Muito rico em harmônicos agudos e claros.","demos":[{"label":"Som prateado do cravo","style":"cembalo","notes":"D4,F4,A4,D5,C#5,D5","dur":0.72,"step":195,"articulation":"arpeggio"}]},{"name":"Órgão de tubos e harmônio","tag":"Aerofone (someiro e registros)","tagClass":"tag-lilac","range":"Do pedal de 32' (C0 ≈ 16,4 Hz) aos registros de 1'","tuning":"Tubos labiais e palhetados por comprimento em pés","role":"Polifonia monumental com sustentação infinita","earTip":"A nota não decai depois do ataque: enche o espaço com força constante até você soltar a tecla.","desc":"Teclas e pedais abrem válvulas que levam ar sob pressão a centenas ou milhares de tubos de metal e madeira. Os <em>tubos labiais</em> assobiam como flautas doces gigantes; os <em>palhetados</em> rosnam como clarinetes ou trompetes. A nota fica com o mesmo volume até o instante em que o dedo se levanta! Já o <strong>harmônio</strong> soa com palhetas livres de metal e é parente do acordeão e da gaita.","demos":[{"label":"Órgão de tubos (som pleno)","style":"organ","notes":"C3,G3,C4,E4,G4","dur":2,"step":0}]},{"name":"Fender Rhodes e stage piano","tag":"Lâminas metálicas eletromecânicas","tagClass":"tag-peach","range":"73 a 88 teclas (E1 – E7)","tuning":"Lâminas de metal (tines) sobre captadores","role":"Jazz, neo soul, baladas pop e lo-fi","earTip":"Ataque quente, como um sininho delicado de metal, sobre uma fundamental macia, muitas vezes com tremolo suave.","desc":"O lendário <strong>Fender Rhodes</strong> bate com martelos de borracha em lâminas de metal de verdade, bem em frente a captadores magnéticos como os da guitarra. Tocado de leve, soa cristalino e aveludado; com força, surge o famoso “bark” quente. Stage pianos modernos trazem Rhodes, Wurlitzer e pianos de cauda em formato portátil.","demos":[{"label":"Fender Rhodes (voicing de neo soul)","style":"rhodes","notes":"F3,A3,C4,E4,G4","dur":1.75,"step":110,"articulation":"arpeggio"}]},{"name":"Hammond B3 e Clavinet","tag":"Rodas fônicas, drawbars e ícones do funk","tagClass":"tag-sage","range":"2 manuais + pedaleira (C2 – C7)","tuning":"9 drawbars + caixa Leslie giratória","role":"Gospel, soul, trio de jazz, funk e rock clássico","earTip":"Clique percussivo no ataque, harmônicos cremosos de órgão e o cintilar giratório da caixa Leslie.","desc":"O <strong>Hammond B3</strong> mistura ondas senoidais, geradas eletromagneticamente por rodas fônicas giratórias, com 9 <em>drawbars</em> (em pés, como no órgão!) e as envia por um <em>alto-falante Leslie</em> giratório. O <strong>Clavinet</strong> eletromecânico percute cordas de verdade com pontas de borracha: a arma funk inconfundível de Stevie Wonder.","demos":[{"label":"Drawbars do Hammond (voicing de jazz)","style":"hammond","notes":"G3,B3,D4,F4,A4","dur":1.65,"step":0}]},{"name":"Acordeão e bandoneón","tag":"Palhetas livres + fole","tagClass":"tag-lilac","range":"F3 – A6 (teclado da mão direita; baixos soam mais graves)","tuning":"Fileiras de palhetas (muitas vezes desafinadas de leve para o brilho musette)","role":"Forró, tango, chanson, músicas do mundo e música contemporânea","earTip":"Som quente, que respira com o fole, com um batimento delicado (tremolo) entre palhetas levemente desafinadas entre si.","desc":"Abrir e fechar o <em>fole</em> empurra ar por dezenas de pequenas palhetas livres de metal. Como nas cordas com arco, dá para fazer a nota crescer enquanto ela soa (crescendo em uma nota sustentada!). No Brasil, o acordeão se chama também sanfona ou gaita. O <em>bandoneón</em>, inventado na Alemanha, é a voz comovente do tango.","demos":[{"label":"Acordeão (melodia musette)","style":"accordion","notes":"A3,C4,E4,A4,G4,E4","dur":0.9,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Uma tecla, quatro mundos físicos em comparação direta","facts":[{"title":"O envelope faz toda a diferença","text":"Ouça abaixo o mesmo acorde de Dó maior nos quatro instrumentos: o <em>piano</em> percute e decai devagar, o <em>cravo</em> belisca claro e curto, o <em>órgão</em> sustenta sem fim, e o <em>Rhodes</em> soa macio como um sino."},{"title":"Dinâmica com os dedos ou com o ar","text":"No piano e no Rhodes, a velocidade do toque controla o volume. No cravo e no órgão, os registros mudam a massa sonora. No acordeão, a pressão do fole molda cada frase."}],"demos":[{"label":"Piano (Dó maior)","style":"piano","notes":"C4,E4,G4","dur":1.5,"step":0},{"label":"Cravo (Dó maior)","style":"cembalo","notes":"C4,E4,G4","dur":1.2,"step":0},{"label":"Órgão (Dó maior)","style":"organ","notes":"C4,E4,G4","dur":1.6,"step":0},{"label":"Rhodes (Dó maior)","style":"rhodes","notes":"C4,E4,G4","dur":1.6,"step":0}]}},"plucked":{"title":"Cordas dedilhadas, violões e guitarras","subtitle":"Náilon, aço, captadores, baixo elétrico, harpa e cordas do mundo","intro":{"tag":"Impulso da corda beliscada","tagClass":"tag-sage","chip":"Ataque nítido e decaimento natural","heading":"O lugar do toque muda o timbre","body":"Tocar a corda com a polpa do dedo, a unha ou a palheta cria um transiente marcante (ataque); depois, os harmônicos agudos somem mais rápido que a fundamental. Tocar bem junto ao <strong>cavalete</strong> (<em>sul ponticello</em>) dá um som claro e metálico; tocar com suavidade sobre o <strong>braço</strong> (<em>sul tasto</em>) dá um calor redondo, quase de harpa."},"items":[{"name":"Violão de náilon e violão de aço","tag":"Caixas de ressonância acústicas","tagClass":"tag-peach","range":"E2 – B5 (som real • escrito +1 oitava)","tuning":"Padrão: E2 – A2 – D3 – G3 – B3 – E4","role":"Batida, dedilhado, bossa nova, flamenco e composição","earTip":"O náilon soa macio, redondo e amadeirado; o aço brilha bem mais claro, longo e metálico.","desc":"O <em>violão de náilon</em> encanta com calor macio, separação polifônica clara e toque suave. O <em>violão de aço</em> tem mais tensão e atravessa mixes densas com acordes cintilantes e cheios de brilho.","demos":[{"label":"Violão clássico (náilon, quente)","style":"nylon","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"},{"label":"Violão de aço (brilhante)","style":"guitar","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"}]},{"name":"Guitarra elétrica e cadeia de efeitos","tag":"Captadores magnéticos + amplificador","tagClass":"tag-lilac","range":"E2 – E6 (som real • escrito +1 oitava; mais bends e harmônicos)","tuning":"E – A – D – G – B – E (e afinações drop)","role":"Riffs de funk, clean cristalino, crunch e solos cantantes","earTip":"Limpa, soa cristalina e direta; com overdrive ou distorção, os harmônicos densos viram riffs de rock que cantam.","desc":"Sozinha, a guitarra de corpo sólido quase não tem som acústico: bobinas de fio (<em>captadores</em>) transformam a vibração das cordas de aço em corrente elétrica. <strong>Single coils</strong> (Strat/Tele) soam estalados e vítreos; <strong>humbuckers</strong>, com duas bobinas (Les Paul), eliminam o zumbido e trazem médios densos e cremosos. Amplificador, overdrive e efeitos dão vida a tudo isso.","demos":[{"label":"Guitarra clean (voicing em quartas)","style":"eguitar-clean","notes":"A2,D3,G3,C4,E4","dur":1.35,"step":120,"articulation":"arpeggio"},{"label":"Guitarra com overdrive (riff de rock)","style":"eguitar-overdrive","notes":"E2,G2,A2,E2,G2,B2,A2","dur":0.55,"step":220,"articulation":"legato"}]},{"name":"Baixo elétrico (4 e 5 cordas e fretless)","tag":"Ponte entre bumbo e harmonia","tagClass":"tag-sage","range":"E1 (ou B0 com 5 cordas) – G4 (som real • escrito +1 oitava)","tuning":"E1 – A1 – D2 – G2","role":"Âncora do groove com a bateria, base harmônica em todos os estilos","earTip":"Ataque grave firme e definido, uma oitava abaixo da guitarra. Une o ritmo e as fundamentais dos acordes em uma só âncora.","desc":"Soa uma oitava abaixo da guitarra e tem a afinação do contrabaixo acústico, mas com trastes para afinar com precisão. Tocado com os dedos, é redondo e cheio; com palheta, corta mixes de rock com clareza; o <strong>slap &amp; pop</strong> (polegar que bate + corda puxada) incendeia o funk; e o <em>baixo fretless</em> desliza com um vibrato fluido, quase vocal.","demos":[{"label":"Groove de baixo elétrico (oitava e quinta)","style":"ebass","notes":"E1,E1,G1,A1,B1,E2","dur":0.65,"step":260,"articulation":"legato"}]},{"name":"Harpa de concerto (com pedais de ação dupla)","tag":"47 cordas e 7 pedais duplos","tagClass":"tag-peach","range":"C♭1 – G♭7 (mais de 6,5 oitavas)","tuning":"Diatônica (vermelha = Dó, azul/preta = Fá)","role":"Glissandos cintilantes, arpejos e brilho orquestral","earTip":"Fluir leve, como de sinos, com ressonância longa. Inconfundível nos amplos glissandos de harpa.","desc":"Cada uma das 47 cordas da harpa de concerto corresponde a um grau da escala diatônica. Sete pedais com três posições cada (♭, ♮, ♯) mudam mecanicamente, em um instante, todas as oitavas de uma nota. Assim, dá para fazer um glissando cintilante por todas as cordas dentro de um único acorde.","demos":[{"label":"Glissando de harpa (pentatônica)","style":"harp","notes":"C3,D3,E3,G3,A3,C4,D4,E4,G4","dur":1.15,"step":115,"articulation":"arpeggio"}]},{"name":"Ukulele, bandolim e banjo","tag":"Cores compactas de folk e acústico","tagClass":"tag-sage","range":"D3 – A6 (banjo desde D3, bandolim desde G3, ukulele desde C4)","tuning":"Ukulele: G4–C4–E4–A4 • Bandolim: como o violino","role":"Acompanhamento ensolarado, choro, bluegrass, folk e indie pop","earTip":"O ukulele é leve, agudo e solto; o bandolim cintila com o tremolo em cordas duplas; o banjo estala claro na membrana.","desc":"O <strong>ukulele</strong> havaiano tem 4 cordas macias de náilon em afinação reentrante (a corda de cima é aguda!). O <strong>bandolim</strong> tem quatro pares de cordas de aço, afinados como o violino. No <strong>banjo</strong>, o cavalete transmite a vibração a uma membrana esticada, o que dá aquele som ultradireto e estalado.","demos":[{"label":"Ukulele (toque ensolarado)","style":"ukulele","notes":"G4,C4,E4,A4,G4,C5","dur":0.85,"step":150,"articulation":"arpeggio"},{"label":"Banjo (som estalado)","style":"banjo","notes":"G4,D3,G3,B3,D4,B3","dur":0.55,"step":155,"articulation":"arpeggio"}]},{"name":"Cordas do mundo: alaúde árabe (oud), sitar e koto","tag":"Tradições de cordas do mundo","tagClass":"tag-lilac","range":"Aprox. D2 – G5 (conforme a tradição)","tuning":"Oud: sem trastes (maqam) • Sitar: cordas simpáticas","role":"Música árabe de maqam, ragas indianos e música clássica japonesa","earTip":"O oud soa quente, redondo e amadeirado, sem trastes; o sitar zumbe com harmônicos cintilantes sobre cordas simpáticas.","desc":"O <strong>oud</strong> árabe, sem trastes, é o antepassado histórico do alaúde europeu. Seu braço liso permite quartos de tom e terças neutras. O <strong>sitar</strong> indiano tem até 13 cordas simpáticas, que tecem um halo harmônico cintilante, enquanto o <strong>koto</strong> japonês usa 13 cordas longas de seda ou náilon sobre cavaletes móveis.","demos":[{"label":"Oud (frase quente de maqam)","style":"oud","notes":"D3,Eb3,F#3,G3,A3,G3,F#3,D3","dur":0.85,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Ouvir o lugar do toque: sul tasto e sul ponticello","facts":[{"title":"Sul tasto (sobre o braço)","text":"Tocar mais perto do meio da corda reforça a fundamental e os harmônicos graves e quentes: redondo, como um sino, e macio."},{"title":"Sul ponticello (junto ao cavalete)","text":"Tocar bem ao lado do cavalete excita os harmônicos agudos. A mesma nota fica clara, metálica, magra e cortante."}],"demos":[{"label":"Sul tasto (macio, sobre o braço)","style":"sul-tasto","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"},{"label":"Sul ponticello (brilhante, no cavalete)","style":"sul-ponticello","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"}]}},"electronic":{"title":"Instrumentos eletrônicos e de estúdio","subtitle":"Blocos do sintetizador, FM, samplers, efeitos e DAW","intro":{"tag":"Sound design e produção","tagClass":"tag-sage","chip":"Eletrofones e digitais","heading":"Da ressonância física à modelagem direta da onda","body":"Instrumentos acústicos devem o timbre à madeira, ao metal ou à pele. Instrumentos eletrônicos partem de tensões elétricas puras ou de ondas digitais: você decide exatamente quantos harmônicos existem, com que rapidez a nota ataca e como ela evolui no tempo."},"items":[{"name":"Sintetizadores subtrativos (analógicos e virtuais)","tag":"Oscilador + filtro + envelope","tagClass":"tag-sage","range":"Toda a faixa audível (do subgrave de 20 Hz ao superagudo)","tuning":"Volt/oitava ou MIDI (também microtonal)","role":"Baixos massivos, leads de dente de serra e pads analógicos cheios","earTip":"Um núcleo rico em harmônicos, que vai suavemente do escuro e abafado ao radiante quando o filtro ressonante abre e fecha.","desc":"A arquitetura clássica do Minimoog: <strong>1. Oscilador (VCO)</strong> gera ondas brutas ricas em harmônicos, como <em>dente de serra</em> (todos os harmônicos: cheia, como cordas), <em>quadrada/pulso</em> (a quadrada só tem harmônicos ímpares; pulsos mais estreitos trazem também os pares: de oca a nasal) ou <em>triangular/senoidal</em> (pura/sub). <strong>2. Filtro (VCF)</strong> molda o brilho com varreduras de <em>cutoff</em> e <em>ressonância</em>! <strong>3. Envelope (ADSR)</strong> define ataque, decaimento, sustentação e release.","demos":[{"label":"Lead de dente de serra (legato)","style":"synth-saw","notes":"C3,E3,G3,B3,C4","dur":0.85,"step":240,"articulation":"legato"},{"label":"Varredura de filtro (cutoff + ressonância)","style":"synth-filter","notes":"C2,G2,C3,E3","dur":2.2,"step":0},{"label":"Pad analógico quente","style":"synth-pad","notes":"C3,G3,B3,D4,E4","dur":2.2,"step":0}]},{"name":"Síntese FM, wavetable e granular","tag":"Mundos sonoros digitais","tagClass":"tag-lilac","range":"De sons limpos a texturas de cinema em evolução","tuning":"Precisão digital / afinação livre","role":"Sinos vítreos e pianos elétricos dos anos 80, baixos modernos e paisagens sonoras","earTip":"Harmônicos vítreos, como sinos, ou metálicos e cintilantes, que mudam rapidamente durante o ataque.","desc":"A <strong>síntese FM</strong> (lendária no Yamaha DX7) modula a frequência de uma onda com outra em velocidade de áudio e cria, sem filtro, sinos metálicos gelados, pianos elétricos nítidos dos anos 80 e baixos de slap elásticos. Os <strong>sintetizadores wavetable</strong> deslizam suavemente por ondas em transformação, e os <strong>granulares</strong> picam gravações em grãos minúsculos de 10–50 ms e as tecem de novo em nuvens cintilantes.","demos":[{"label":"Sinos FM / caráter do DX7","style":"fm-bell","notes":"C5,G4,E5,B4,C5","dur":1.25,"step":260,"articulation":"arpeggio"},{"label":"Voicing de pad flutuante","style":"synth-pad","notes":"A2,E3,G3,B3,D4","dur":2.2,"step":0}]},{"name":"Samplers, Mellotron e baterias eletrônicas (808 / 909 / MPC)","tag":"Sampling e step sequencing","tagClass":"tag-peach","range":"Toda a extensão, por resampling","tuning":"Tocável cromaticamente com teclas e pads","role":"Hip-hop, house, techno, beats de pop e maquetes orquestrais","earTip":"Uma linha de baixo sub de 808 se reconhece pelo peso senoidal redondo e profundo, com um punch curto de bumbo logo no começo.","desc":"Um <strong>sampler</strong> captura qualquer som real (coros, breaks de vinil, passos) e o distribui pelo teclado (o <em>Mellotron</em>, de fita, já antecipava a ideia!). Baterias eletrônicas clássicas, como a Roland <em>TR-808</em>, nos deram caixas, palmas e cowbells sintéticas icônicas. E o decaimento prolongado do seu bumbo senoidal vira direto as melodias de sub do hip-hop e do trap atuais!","demos":[{"label":"Ouvir linha de baixo sub de 808","style":"sub-808","notes":"C2,C2,Eb2,G2,C2","dur":0.72,"step":310,"articulation":"legato"}]},{"name":"Efeitos e modelagem do som (reverb, delay, chorus, drive)","tag":"Espaço, movimento e saturação","tagClass":"tag-lilac","range":"Depois de qualquer sinal, acústico ou eletrônico","tuning":"Proporção entre dry e wet","role":"Profundidade espacial, ecos rítmicos e cor sonora","earTip":"O reverb envolve a nota em uma cauda suave de sala; o delay a repete com nitidez, como eco rítmico.","desc":"Os efeitos viraram instrumentos por mérito próprio: o <strong>reverb</strong> simula espaços reais, de quartos aconchegantes a catedrais imensas. O <strong>delay</strong> cria ecos rítmicos. <strong>Chorus &amp; phaser</strong> cintilam com pequenos deslocamentos de tempo e fase, e a <strong>saturação / overdrive</strong> acrescenta harmônicos quentes e um pouco de aspereza.","demos":[{"label":"Sinal seco (dry)","style":"fx-dry","notes":"A3,C4,E4,A4","dur":1,"step":140,"articulation":"arpeggio"},{"label":"+ Reverb (espaço)","style":"fx-reverb","notes":"A3,C4,E4,A4","dur":1.1,"step":140,"articulation":"arpeggio"},{"label":"+ Delay (eco)","style":"fx-delay","notes":"A3,C4,E4,A4","dur":0.9,"step":160,"articulation":"arpeggio"}]},{"name":"DAW, instrumentos virtuais e mix de estúdio","tag":"A bancada do estúdio moderno","tagClass":"tag-sage","range":"Ambiente musical no computador","tuning":"Pitch em tempo real e automação","role":"Compor, arranjar, mixar e masterizar","earTip":"Boas mixes soam limpas e abertas porque EQ, compressão e panorama dão a cada som um lugar claro.","desc":"Uma <em>Digital Audio Workstation (DAW)</em> moderna reúne em uma só tela gravadores, racks de equipamentos e orquestras virtuais inteiras. Por <strong>MIDI</strong> você controla sintetizadores de software ou bibliotecas de samples de vários gigabytes; depois, molda o espaço das frequências com <strong>equalizadores (EQ)</strong>, doma picos com <strong>compressores</strong> e mantém a música viva com <strong>automação</strong>.","demos":[{"label":"Ouvir camada quente de sintetizador","style":"synth-pad","notes":"F2,C3,A3,E4","dur":1.9,"step":0}]}],"extraBox":{"heading":"Os 4 blocos básicos de todo sintetizador","facts":[{"title":"1. Oscilador (OSC)","text":"Gera a onda bruta (senoidal, triangular, dente de serra, quadrada) e define a altura e os harmônicos iniciais."},{"title":"2. Filtro (VCF)","text":"Esculpe o brilho como um cinzel: um passa-baixas tira agudos, e a <em>ressonância</em> reforça a frequência de corte."},{"title":"3. Envelope (ADSR)","text":"Molda volume ou filtro no tempo: <em>attack</em> (subida), <em>decay</em> (queda), <em>sustain</em> (nível mantido) e <em>release</em> (final)."},{"title":"4. LFO (modulação)","text":"Um oscilador lento, abaixo do audível (0,1–10 Hz), que move ritmicamente a altura (vibrato), o volume (tremolo) ou o filtro."}]}},"ensembles":{"title":"Orquestras, bandas e conjuntos","subtitle":"Por que dezenas de instrumentos juntos continuam claros em vez de embolar","intro":{"tag":"Arranjo e espaço de frequências","tagClass":"tag-peach","chip":"Divisão de tarefas no som","heading":"O segredo da boa instrumentação: frequência + função","body":"Quando 80 músicos de orquestra ou 5 de uma banda de rock tocam juntos, cada instrumento precisa da sua própria <strong>faixa de frequências</strong> (graves, médios, agudos) e de uma <strong>função rítmica ou harmônica</strong> clara. Toda formação clássica nasceu para resolver exatamente esse quebra-cabeça."},"items":[{"name":"A orquestra sinfônica (~70–100 músicos)","tag":"4 famílias clássicas","tagClass":"tag-peach","range":"Do subgrave do contrabaixo ao brilho do piccolo (~29 Hz – > 4 kHz)","tuning":"Lá de concerto (A4) = 440–443 Hz","role":"Enorme amplitude dinâmica e paleta de cores orquestrais","earTip":"Um tapete largo de cordas como base, com cores distintas das madeiras e clímax radiantes dos metais por cima.","desc":"Por que mais de 50 músicos de cordas diante de só 2–4 de cada sopro? Porque um único trompete atravessa dez violinos sem esforço! As cordas, em grande número, tecem o <em>tapete</em> quente e contínuo; as madeiras, solistas, desenham melodias ágeis; os metais erguem clímax imponentes; e tímpanos &amp; percussão dão drama.","demos":[{"label":"Tapete de cordas + fanfarra de metais","ensembleKey":"ens-orchestra"}]},{"name":"Música de câmara (quarteto de cordas e quinteto de sopros)","tag":"Transparência solista","tagClass":"tag-sage","range":"4 a 5 vozes de igual importância","tuning":"Afinação pura, ajustada em conjunto","role":"Diálogo íntimo, como no canto a quatro vozes (SATB)","earTip":"Cada voz se acompanha com clareza cristalina, como uma conversa íntima entre quatro iguais.","desc":"O <strong>quarteto de cordas</strong> clássico (2 violinos, viola, violoncelo) corresponde ao coro a quatro vozes: timbre unificado, clareza total e contraponto ágil. O <strong>quinteto de sopros</strong> (flauta, oboé, clarinete, fagote + trompa!) aposta no contrário: cinco vozes contrastantes, unidas com suavidade pela trompa quente.","demos":[{"label":"Quarteto de cordas (4 vozes entrando)","ensembleKey":"ens-quartet"}]},{"name":"Big band e combo de jazz","tag":"Seção rítmica e naipe de sopros","tagClass":"tag-lilac","range":"Escrita fechada de naipe (block voicings)","tuning":"Fraseado de swing e pergunta e resposta","role":"Walking bass e bateria conduzem sob os sopros em bloco","earTip":"Pulso contínuo de swing no prato de condução e no walking bass, sob ataques sincopados e precisos dos sopros.","desc":"A big band se divide com clareza em duas partes: a <strong>seção rítmica</strong> (bateria, contrabaixo/baixo elétrico, piano, guitarra) garante groove, swing e harmonia sem parar, e o <strong>naipe de sopros</strong> (5 saxofones, 4 trombones, 4 trompetes) troca voicings de jazz cheios de punch (como <em>acordes drop 2</em>) em um jogo eletrizante de pergunta e resposta.","demos":[{"label":"Big band (walking bass + naipe de sopros)","ensembleKey":"ens-bigband"}]},{"name":"Banda moderna de pop, rock e funk","tag":"Papéis sonoros bem divididos","tagClass":"tag-peach","range":"Do chão do subgrave ao ar da voz","tuning":"Pocket fechado entre bumbo e baixo","role":"Groove firme, ganchos marcantes e destaque claro para a voz","earTip":"Bumbo e baixo elétrico formam um só chão, a caixa marca os tempos 2 e 4, e teclados e guitarras preenchem os médios, com espaço para a voz.","desc":"<strong>Bumbo + baixo (ou 808)</strong> travam juntos no pocket do grave (40–250 Hz). <strong>Caixa &amp; chimbal</strong> dão a moldura rítmica. <strong>Guitarras, teclados ou sintetizadores</strong> preenchem os médios quentes (300 Hz – 3 kHz) e recuam com educação nas estrofes, para deixar espaço de respiração à <strong>voz principal</strong> (1–4 kHz).","demos":[{"label":"Groove de banda (bateria + baixo + piano)","ensembleKey":"ens-rockband"}]},{"name":"Coro e conjunto vocal (SATB)","tag":"Vozes como instrumento","tagClass":"tag-lilac","range":"Do baixo E2 ao soprano C6 (SATB)","tuning":"Afinação pura flexível, sem teclas fixas","role":"Acordes unidos, texto e calor humano","earTip":"Fusão perfeita de soprano, contralto, tenor e baixo. A cappella, muitas vezes mais pura e radiante que qualquer teclado.","desc":"Um coro misto se divide, como o quarteto de cordas, em quatro vozes (<strong>soprano, contralto, tenor, baixo</strong>). Como a voz humana ajusta a altura de forma contínua, terças e quintas puras se encaixam sem batimentos. Esse brilho aparece com mais força no barbershop e no canto a cappella.","demos":[{"label":"Coro SATB (baixo → soprano)","ensembleKey":"ens-choir"}]}],"extraBox":{"heading":"Regras de ouro para um conjunto transparente","facts":[{"title":"Um andar de frequências para cada um","text":"Se baixo, mão esquerda do piano e trombone tocarem acordes densos abaixo de 150 Hz ao mesmo tempo, tudo embola na hora. Bons arranjos separam graves, médios e agudos com clareza."},{"title":"Pergunta e resposta (call & response)","text":"Em vez de todos tocarem sem parar, os naipes se revezam: enquanto a voz conduz a melodia, os sopros descansam e entram nos espaços livres."},{"title":"Profundidade no palco e no estéreo","text":"Na sala de concerto, as cordas, mais suaves, ficam na frente, e os metais e a percussão, mais fortes, ao fundo. No estúdio, o panorama distribui os instrumentos entre esquerda, centro e direita."}]}}};
const MODES_ENCYCLOPEDIA_PT = [{"id":"lydian","name":"Lídio","family":"major","familyLabel":"Família maior","brightness":"1 / 7 • Radiante e flutuante","badgeClass":"badge-peach","rootLabel":"C","stammton":"4º modo da escala maior (como Dó maior a partir do Fá)","formula":"1 · 2 · 3 · ♯4 · 5 · 6 · 7","steps":"T – T – T – st – T – T – st","charNote":"4ª aumentada (♯4, por exemplo, Fá♯ sobre Dó)","vamp":"I – II (C – D)","desc":"O mais claro dos sete modos diatônicos. Elevar a 4ª a ♯4 elimina o atrito clássico de semitom com a terça maior e dá ao lídio sua flutuação leve, sonhadora e cinematográfica.","usage":"<strong>Uso musical:</strong> um dos favoritos para encanto, ficção científica &amp; trilhas de cinema (<em>E.T.</em>, de John Williams, tema de <em>Os Simpsons</em>, Danny Elfman), guitarra solo expressiva (Joe Satriani, Steve Vai) e acordes maj7(♯11) flutuantes no jazz. Com ♭7, aparece muito no baião.","notes":"C4,D4,E4,F#4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["D3","F#4","A4"]]},{"id":"ionian","name":"Jônio (maior)","family":"major","familyLabel":"Família maior","brightness":"2 / 7 • Equilibrado e claro","badgeClass":"badge-sage","rootLabel":"C","stammton":"1º modo: a nossa escala maior do dia a dia (Dó maior)","formula":"1 · 2 · 3 · 4 · 5 · 6 · 7","steps":"T – T – st – T – T – T – st","charNote":"4ª justa (4) + sensível (7 → 1)","vamp":"I – IV – V – I","desc":"O maior clássico. O trítono entre os graus 4 e 7 se resolve com clareza na tônica e na terça e cria estabilidade, clareza e resolução inconfundíveis.","usage":"<strong>Uso musical:</strong> pilar da harmonia funcional ocidental, das sinfonias clássicas, dos refrões pop animados e das canções populares, sempre que clareza e alegria estão em primeiro lugar.","notes":"C4,D4,E4,F4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["F3","A4","C5"],["G3","B4","D5"],["C3","E4","G4"]]},{"id":"mixolydian","name":"Mixolídio","family":"major","familyLabel":"Família maior","brightness":"3 / 7 • Terroso e impulsivo","badgeClass":"badge-peach","rootLabel":"C","stammton":"5º modo da escala maior (como Dó maior a partir do Sol)","formula":"1 · 2 · 3 · 4 · 5 · 6 · ♭7","steps":"T – T – st – T – T – st – T","charNote":"7ª menor (♭7, por exemplo, Si♭ sobre Dó)","vamp":"I – ♭VII (C – B♭)","desc":"Um modo maior que troca a sensível clássica por uma ♭7 relaxada e traz na hora um groove de rock blueseiro e cheio de ginga.","usage":"<strong>Uso musical:</strong> modo dominante do rock clássico, do funk, do folk celta, do reggae e da música nordestina, como o baião (The Beatles, <em>Norwegian Wood</em>, AC/DC, Deep Purple), e a escala preferida do jazz sobre acordes de sétima da dominante (V7).","notes":"C4,D4,E4,F4,G4,A4,Bb4,C5","vampChords":[["C3","E4","G4"],["Bb3","D4","F4"]]},{"id":"dorian","name":"Dórico","family":"minor","familyLabel":"Família menor","brightness":"4 / 7 • Aveludado e com groove","badgeClass":"badge-lilac","rootLabel":"C","stammton":"2º modo da escala maior (como Dó maior a partir do Ré)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · ♭7","steps":"T – st – T – T – T – st – T","charNote":"6ª maior no menor (♮6, por exemplo, Lá sobre Dó)","vamp":"i – IV (Cm – F)","desc":"Bem no centro do espectro de brilho: uma 3ª menor e uma 7ª menor iluminadas por uma 6ª maior cheia de alma (♮6). Cool, elegante, nunca trágico demais: puro movimento para a frente.","usage":"<strong>Uso musical:</strong> campeão absoluto do funk, soul, jazz modal e rock progressivo (Miles Davis, <em>So What</em>; Santana, <em>Oye Como Va</em>; Daft Punk, <em>Get Lucky</em>; Pink Floyd), além de melodias folk celtas.","notes":"C4,D4,Eb4,F4,G4,A4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["F3","A4","C5"]]},{"id":"aeolian","name":"Eólio (menor natural)","family":"minor","familyLabel":"Família menor","brightness":"5 / 7 • Sério e melancólico","badgeClass":"badge-sage","rootLabel":"C","stammton":"6º modo da escala maior (como Dó maior a partir do Lá)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"T – st – T – T – st – T – T","charNote":"6ª menor (♭6, por exemplo, Lá♭) + 7ª menor (♭7)","vamp":"i – ♭VI – ♭VII (Cm – A♭ – B♭)","desc":"O menor natural. Baixar a 6ª para ♭6, só um semitom acima da quinta, cria grande emoção, drama e uma saudade profunda e terna.","usage":"<strong>Uso musical:</strong> em toda parte: baladas de rock, hinos pop em menor (Adele, <em>All Along the Watchtower</em>), R&amp;B e trailers épicos. Diferente da ♮6 clara do dórico, a ♭6 suspira suavemente até a quinta.","notes":"C4,D4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Ab3","C4","Eb4"],["Bb3","D4","F4"]]},{"id":"phrygian","name":"Frígio","family":"minor","familyLabel":"Família menor","brightness":"6 / 7 • Sombrio e exótico","badgeClass":"badge-lilac","rootLabel":"C","stammton":"3º modo da escala maior (como Dó maior a partir do Mi)","formula":"1 · ♭2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"st – T – T – T – st – T – T","charNote":"2ª menor logo acima da tônica (♭2, por exemplo, Ré♭ → Dó)","vamp":"i – ♭II (Cm – D♭)","desc":"Um atrito de semitom logo acima da tônica cria na hora mistério e um toque hispano-oriental. Essa ♭2 se inclina direto de volta para a tônica.","usage":"<strong>Uso musical:</strong> alma do flamenco espanhol (muitas vezes com terça maior, como <em>frígio dominante</em>), do heavy metal &amp; djent (Metallica), de beats sombrios de trap e de trilhas tensas de suspense.","notes":"C4,Db4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Db3","F4","Ab4"]]},{"id":"locrian","name":"Lócrio","family":"minor","familyLabel":"Família menor","brightness":"7 / 7 • Diminuto e instável","badgeClass":"badge-lilac","rootLabel":"C","stammton":"7º modo da escala maior (como Dó maior a partir do Si)","formula":"1 · ♭2 · ♭3 · 4 · ♭5 · ♭6 · ♭7","steps":"st – T – T – st – T – T – T","charNote":"5ª diminuta (♭5, por exemplo, Sol♭) + ♭2","vamp":"iø7 – ♭II (Cm7♭5 – D♭)","desc":"O único modo diatônico sem uma quinta justa estável sobre a tônica. O próprio acorde da tônica é diminuto / meio-diminuto (m7♭5), cheio de inquietação.","usage":"<strong>Uso musical:</strong> raro como tonalidade de uma música inteira (por exemplo, o clima de <em>Army of Me</em>, de Björk, ou o metal progressivo), mas indispensável no jazz sobre acordes meio-diminutos (iiø7 no ii–V–i menor) e em trilhas de suspense.","notes":"C4,Db4,Eb4,F4,Gb4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","Gb4","Bb4"],["Db3","F4","Ab4"]]},{"id":"harmonic-minor","name":"Menor harmônica (variante bônus)","family":"variant","familyLabel":"Variante menor","brightness":"Dramática • clássica, neoclássica e oriental","badgeClass":"badge-peach","rootLabel":"C","stammton":"Menor natural com a 7ª elevada como sensível (♭7 → 7)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · 7","steps":"T – st – T – T – st – 1½ – st","charNote":"Sensível (7) + salto de 2ª aumentada (♭6 → 7, 3 semitons!)","vamp":"i – V7 (Cm – G7)","desc":"Combina a ♭6 melancólica do eólio com uma sensível maior e clara (7). Entre elas se abre um salto expressivo de 3 semitons (♭6 a 7), que lembra na hora drama barroco, tango ou ornamentos orientais.","usage":"<strong>Uso musical:</strong> dá às tonalidades menores uma verdadeira dominante maior V7 (Bach, Mozart, flamenco, guitarra neoclássica como a de Yngwie Malmsteen). Seu 5º modo é o <em>frígio dominante</em>.","notes":"C4,D4,Eb4,F4,G4,Ab4,B4,C5","vampChords":[["C3","Eb4","G4"],["G3","B4","D5","F5"]]},{"id":"melodic-minor","name":"Menor melódica (jazz minor)","family":"variant","familyLabel":"Variante menor","brightness":"Elegante • film noir, jazz moderno e fusion","badgeClass":"badge-sage","rootLabel":"C","stammton":"Igual à maior, só que com 3ª menor (♭3)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · 7","steps":"T – st – T – T – T – T – st","charNote":"♭3 com ♮6 elevada e sensível 7","vamp":"im(maj7) – IV7 (Cm(maj7) – F7)","desc":"No uso tradicional, sobe assim para suavizar o salto amplo da menor harmônica e desce como menor natural. O jazz moderno mantém essa forma elevada nas duas direções (no Brasil, também chamada de menor bachiana), como um universo harmônico próprio.","usage":"<strong>Uso musical:</strong> o som misterioso de detetive do film noir (m(maj7)) e escala-mãe de estrelas do jazz como o lídio dominante (4º modo) e a escala alterada (7º modo).","notes":"C4,D4,Eb4,F4,G4,A4,B4,C5","vampChords":[["C3","Eb4","G4","B4"],["F3","A4","C5","Eb5"]]}];
const KEYS_CIRCLE_DATA_PT = [{"id":"key-0","group":"neutral","sigBadge":"0 acidentes","majorName":"Dó maior","minorName":"Lá menor","rootMidi":60,"minorMidi":57,"accidentalList":"Sem sustenidos nem bemóis (só teclas brancas)","chords":"I C · ii Dm · iii Em · IV F · V G · vi Am · vii° B°","instrumentTip":"Ponto de partida clássico para piano, flauta doce e aquecimento vocal"},{"id":"key-1s","group":"sharp","sigBadge":"1 ♯","majorName":"Sol maior","minorName":"Mi menor","rootMidi":55,"minorMidi":52,"accidentalList":"1♯: Fá♯ (sensível que leva a Sol)","chords":"I G · ii Am · iii Bm · IV C · V D · vi Em · vii° F♯°","instrumentTip":"Queridinha das cordas com arco (cordas soltas Sol/Ré/Lá/Mi) e do violão"},{"id":"key-2s","group":"sharp","sigBadge":"2 ♯","majorName":"Ré maior","minorName":"Si menor","rootMidi":62,"minorMidi":59,"accidentalList":"2♯: Fá♯, Dó♯","chords":"I D · ii Em · iii F♯m · IV G · V A · vi Bm · vii° C♯°","instrumentTip":"Tonalidade festiva e brilhante da orquestra (trompetes barrocos, violino, violoncelo)"},{"id":"key-3s","group":"sharp","sigBadge":"3 ♯","majorName":"Lá maior","minorName":"Fá♯ menor","rootMidi":57,"minorMidi":54,"accidentalList":"3♯: Fá♯, Dó♯, Sol♯","chords":"I A · ii Bm · iii C♯m · IV D · V E · vi F♯m · vii° G♯°","instrumentTip":"Aberta, luminosa e fácil no violão e nas cordas"},{"id":"key-4s","group":"sharp","sigBadge":"4 ♯","majorName":"Mi maior","minorName":"Dó♯ menor","rootMidi":64,"minorMidi":61,"accidentalList":"4♯: Fá♯, Dó♯, Sol♯, Ré♯","chords":"I E · ii F♯m · iii G♯m · IV A · V B · vi C♯m · vii° D♯°","instrumentTip":"Tonalidade típica de guitarra, blues e rock clássico (corda Mi grave solta)"},{"id":"key-5s","group":"sharp","sigBadge":"5 ♯ / 7 ♭","majorName":"Si maior (= Dó♭ maior)","minorName":"Sol♯ menor (= Lá♭ menor)","rootMidi":59,"minorMidi":56,"accidentalList":"5♯: Fá♯, Dó♯, Sol♯, Ré♯, Lá♯ (enarmônica de Dó♭ maior, com 7♭)","chords":"I B · ii C♯m · iii D♯m · IV E · V F♯ · vi G♯m · vii° A♯°","instrumentTip":"Surpreendentemente confortável no piano, porque os dedos caem naturalmente nas 5 teclas pretas"},{"id":"key-6","group":"sharp","sigBadge":"6 ♯ / 6 ♭","majorName":"Fá♯ maior / Sol♭ maior","minorName":"Ré♯ menor / Mi♭ menor","rootMidi":54,"minorMidi":51,"accidentalList":"6♯ (Fá♯, Dó♯, Sol♯, Ré♯, Lá♯, Mi♯) ou 6♭ (Si♭, Mi♭, Lá♭, Ré♭, Sol♭, Dó♭)","chords":"I F♯/G♭ · ii G♯m/A♭m · iii A♯m/B♭m · IV B/C♭ · V C♯/D♭ · vi D♯m/E♭m · vii° E♯°/F°","instrumentTip":"Exatamente do lado oposto a Dó maior no círculo (polo do trítono!). Encruzilhada enarmônica"},{"id":"key-5f","group":"flat","sigBadge":"5 ♭ / 7 ♯","majorName":"Ré♭ maior (= Dó♯ maior)","minorName":"Si♭ menor (= Lá♯ menor)","rootMidi":61,"minorMidi":58,"accidentalList":"5♭: Si♭, Mi♭, Lá♭, Ré♭, Sol♭ (enarmônica de Dó♯ maior, com 7♯)","chords":"I D♭ · ii E♭m · iii Fm · IV G♭ · V A♭ · vi B♭m · vii° C°","instrumentTip":"Tonalidade querida do piano romântico, do soul e das baladas de jazz (aveludada nas teclas pretas)"},{"id":"key-4f","group":"flat","sigBadge":"4 ♭","majorName":"Lá♭ maior","minorName":"Fá menor","rootMidi":56,"minorMidi":53,"accidentalList":"4♭: Si♭, Mi♭, Lá♭, Ré♭","chords":"I A♭ · ii B♭m · iii Cm · IV D♭ · V E♭ · vi Fm · vii° G°","instrumentTip":"Uma das favoritas de standards de jazz, bandas de sopro e baladas de R&B/pop"},{"id":"key-3f","group":"flat","sigBadge":"3 ♭","majorName":"Mi♭ maior","minorName":"Dó menor","rootMidi":63,"minorMidi":60,"accidentalList":"3♭: Si♭, Mi♭, Lá♭","chords":"I E♭ · ii Fm · iii Gm · IV A♭ · V B♭ · vi Cm · vii° D°","instrumentTip":"Tonalidade sinfônica heroica (Eroica de Beethoven); ideal para sax alto e metais"},{"id":"key-2f","group":"flat","sigBadge":"2 ♭","majorName":"Si♭ maior","minorName":"Sol menor","rootMidi":58,"minorMidi":55,"accidentalList":"2♭: Si♭, Mi♭","chords":"I B♭ · ii Cm · iii Dm · IV E♭ · V F · vi Gm · vii° A°","instrumentTip":"O pão de cada dia do jazz, da big band, das bandas de música e dos trompetes e clarinetes em Si♭"},{"id":"key-1f","group":"flat","sigBadge":"1 ♭","majorName":"Fá maior","minorName":"Ré menor","rootMidi":53,"minorMidi":62,"accidentalList":"1♭: Si♭ (o Si desce para Si♭)","chords":"I F · ii Gm · iii Am · IV B♭ · V C · vi Dm · vii° E°","instrumentTip":"Ressonância quente e pastoral; região confortável para trompas, flautas e coros"}];
const CIRCLE_OF_FIFTHS_PT_DATA = {"C":{"sig":"0 acidentes","major":"Dó maior","minor":"Lá menor","enharmonic":"","acc":"Nenhum sustenido ou bemol (só as teclas brancas do piano)","trick":"Ponto zero do círculo, às 12 horas: todas as notas naturais servem de referência.","vibe":"Aberta e neutra: ideal para começar, para coro e para leitura."},"G":{"sig":"1 sustenido (♯)","major":"Sol maior","minor":"Mi menor","enharmonic":"","acc":"1♯: Fá♯ (sensível de Sol)","trick":"Último sustenido (Fá♯) + 1 semitom acima = Sol maior.","vibe":"Aberta e ressonante no violão, nas cordas e no folk/pop."},"D":{"sig":"2 sustenidos (♯)","major":"Ré maior","minor":"Si menor","enharmonic":"","acc":"2♯: Fá♯, Dó♯","trick":"Último sustenido = Dó♯ → 1 semitom acima = Ré maior.","vibe":"Tonalidade radiante para cordas, rock e orquestra."},"A":{"sig":"3 sustenidos (♯)","major":"Lá maior","minor":"Fá♯ menor","enharmonic":"","acc":"3♯: Fá♯, Dó♯, Sol♯","trick":"Último sustenido = Sol♯ → 1 semitom acima = Lá maior.","vibe":"Quente e brilhante no violão, no violino e na voz."},"E":{"sig":"4 sustenidos (♯)","major":"Mi maior","minor":"Dó♯ menor","enharmonic":"","acc":"4♯: Fá♯, Dó♯, Sol♯, Ré♯","trick":"Último sustenido = Ré♯ → 1 semitom acima = Mi maior.","vibe":"A casa da guitarra, do blues e do rock clássico."},"B":{"sig":"5 sustenidos (♯) / 7♭","major":"Si maior","minor":"Sol♯ menor","enharmonic":"Enarmônica: Dó♭ maior (7♭) / Lá♭ menor","acc":"5♯: Fá♯, Dó♯, Sol♯, Ré♯, Lá♯","trick":"Último sustenido = Lá♯ → 1 semitom acima = Si maior.","vibe":"Surpreendentemente confortável sob os dedos no piano (usa as 5 teclas pretas)."},"F#":{"sig":"6 sustenidos / 6 bemóis","major":"Fá♯ maior","minor":"Ré♯ / Mi♭ menor","enharmonic":"Ponte enarmônica às 6 horas: Fá♯ maior (6♯) soa exatamente igual a Sol♭ maior (6♭: Sol♭–Lá♭–Si♭–Dó♭–Ré♭–Mi♭–Fá).","acc":"6♯: Fá♯, Dó♯, Sol♯, Ré♯, Lá♯, Mi♯  (ou 6♭: Si♭, Mi♭, Lá♭, Ré♭, Sol♭, Dó♭)","trick":"Bem em frente a Dó maior (polo do trítono!): daqui em diante, os bemóis costumam ser mais fáceis de ler.","vibe":"Cor rica e cintilante, querida no gospel, no R&B e no impressionismo."},"Db":{"sig":"5 bemóis (♭) / 7♯","major":"Ré♭ maior","minor":"Si♭ menor","enharmonic":"Enarmônica: Dó♯ maior (7♯) / Lá♯ menor","acc":"5♭: Si♭, Mi♭, Lá♭, Ré♭, Sol♭","trick":"O penúltimo bemol é Ré♭ → Ré♭ maior!","vibe":"Aveludada e romântica, a favorita de pianistas de jazz e baladas."},"Ab":{"sig":"4 bemóis (♭)","major":"Lá♭ maior","minor":"Fá menor","enharmonic":"","acc":"4♭: Si♭, Mi♭, Lá♭, Ré♭","trick":"Penúltimo bemol = Lá♭ → Lá♭ maior.","vibe":"Macia e ampla: um clássico para standards de jazz, soul e sopros."},"Eb":{"sig":"3 bemóis (♭)","major":"Mi♭ maior","minor":"Dó menor","enharmonic":"","acc":"3♭: Si♭, Mi♭, Lá♭","trick":"Penúltimo bemol = Mi♭ → Mi♭ maior.","vibe":"Nobre e forte para metais, sax alto e orquestra sinfônica."},"Bb":{"sig":"2 bemóis (♭)","major":"Si♭ maior","minor":"Sol menor","enharmonic":"","acc":"2♭: Si♭, Mi♭","trick":"Penúltimo bemol = Si♭ → Si♭ maior.","vibe":"A tonalidade de gala da big band, do trompete, do clarinete e do jazz moderno."},"F":{"sig":"1 bemol (♭)","major":"Fá maior","minor":"Ré menor","enharmonic":"","acc":"1♭: Si♭ (o Si desce para Si♭)","trick":"A única que se decora: um só bemol ao lado da clave é sempre Fá maior.","vibe":"Quente e terrosa, querida em coros, na trompa e em baladas folk."}};
const CIRCLE_ROLES_PT = {"major":{"I":"Tônica","ii":"Supertônica","iii":"Mediante","IV":"Subdom.","V":"Dominante","V7":"Dom. 7ª","vi":"Relativa men.","vii°":"Sensível dim."},"minor":{"i":"Tônica men.","ii°":"Diminuto","III":"Relativa mai.","iv":"Subdom. men.","v":"Dom. natural","V7":"Dom. harm. 7","VI":"Submediante","VII":"Subtônica"}};
registerKnowledgeBundle("pt",{"data":{"intervalEncyclopedia":INTERVAL_ENCYCLOPEDIA_PT,"cadenceEncyclopedia":CADENCE_ENCYCLOPEDIA_PT,"cadencesReferenceCopy":CADENCES_REFERENCE_COPY_PT,"chordsEncyclopedia":CHORDS_ENCYCLOPEDIA_PT,"chordsReferenceCopy":CHORDS_REFERENCE_COPY_PT,"productionReferenceCopy":PRODUCTION_REFERENCE_COPY_PT,"melodyReferenceCopy":MELODY_REFERENCE_COPY_PT,"counterpointReferenceCopy":COUNTERPOINT_REFERENCE_COPY_PT,"intonationReferenceCopy":INTONATION_REFERENCE_COPY_PT,"tablatureReferenceCopy":TABLATURE_REFERENCE_COPY_PT,"solfegeSteps":SOLFEGE_STEPS_PT,"solfegeStepsMinor":SOLFEGE_STEPS_MINOR_PT,"knowledgeArticles":KNOWLEDGE_ARTICLES_PT,"physicsWaveExplanations":PHYSICS_WAVE_EXPLANATIONS_PT,"physicsOvertones":PHYSICS_OVERTONES_PT,"categoryHelpGuides":CATEGORY_HELP_GUIDES_PT,"rhythmInstruments":RHYTHM_INSTRUMENTS_DATA_PT,"instrumentModules":INSTRUMENT_MODULES_DATA_PT,"modesEncyclopedia":MODES_ENCYCLOPEDIA_PT,"keysCircleData":KEYS_CIRCLE_DATA_PT},"renderers":{"arranging":renderArrangingReferenceHTML_PT,"circleOfFifthsTheory":renderCircleOfFifthsTheoryHTML_PT,"instrumentModule":renderInstrumentModuleHTML_PT,"intervalNamingGuide":getIntervalNamingGuideHTML_PT,"keys":renderKeysReferenceHTML_PT,"modes":renderModesReferenceHTML_PT,"notation":renderNotationReferenceHTML_PT,"physics":renderPhysicsReferenceHTML_PT,"rhythmInstruments":renderRhythmInstrumentsHTML_PT,"rhythm":renderRhythmReferenceHTML_PT,"singAndPlay":renderSingAndPlayReferenceHTML_PT,"vocals":renderVocalsReferenceHTML_PT},"circleData":CIRCLE_OF_FIFTHS_PT_DATA,"circleRoles":CIRCLE_ROLES_PT});
