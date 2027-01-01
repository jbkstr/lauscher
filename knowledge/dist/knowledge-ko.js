// Lauscher • Wissen (ko) – erzeugt von scripts/build-knowledge.py
// Quelle: knowledge/ – nie von Hand bearbeiten!
"use strict";
function renderCircleOfFifthsTheoryHTML_KO() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. 기본 생각</span>
        <span class="k-ratio-chip">3:2 • 12개의 조</span>
      </div>
      <h4>5도권이란? 왜 원이 될까요?</h4>
      <p>
        옥타브(<code>2:1</code>) 다음으로 음을 가장 세게 묶어 주는 것이 <strong>완전5도 (3:2)</strong>예요. <strong>C</strong>에서 5도씩 올라가면(<code>C → G → D → A → E → B → F♯…</code>) 한 걸음마다 음계의 음 하나만 올라가고, 그 음이 새 조의 이끎음이 돼요. 곧 시계 방향으로 <strong>♯이 하나씩</strong> 늘어요. 반대로 5도씩 내려가면(<strong>4도</strong>씩 올라가는 것과 같아요: <code>C → F → B♭ → E♭ → A♭ → D♭ → G♭</code>) 긴장이 조금씩 풀리고, 한 걸음마다 <strong>♭이 하나씩</strong> 늘어요.
      </p>
      <p>
        어느 쪽으로든 여섯 걸음 가면 ♯ 쪽과 ♭ 쪽이 <strong>6시 자리 (F♯ / G♭)</strong>에서 만나요. 평균율에서는 ♯ 6개와 ♭ 6개가 똑같은 건반이에요. 5도를 열두 번 가면 C로 돌아와요(<strong>딴이름한소리</strong>). 음계 12개를 따로따로 외우는 대신 나침반 하나가 생겨요!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>시계 방향 (♯이 하나씩 늘어요) • 5도 위로</h5>
          <p><code>C → G → D → A → E → B → F♯</code><br>한 걸음마다 밝아져요. ♯이 붙는 순서: <code>F♯ – C♯ – G♯ – D♯ – A♯ – E♯</code> (외우기: <em>파·도·솔·레·라·미·시</em>).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>시계 반대 방향 (♭이 하나씩 늘어요) • 4도 위로</h5>
          <p><code>C → F → B♭ → E♭ → A♭ → D♭ → G♭</code><br>따뜻하고 차분한 색이 돼요. ♭이 붙는 순서는 그 반대: <code>B♭ – E♭ – A♭ – D♭ – G♭ – C♭</code> (<em>시·미·라·레·솔·도·파</em>).</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. 읽는 방법</span>
            <span class="k-ratio-chip">시계처럼</span>
          </div>
          <h4>20초 만에 아는 5도권 읽기와 쓰기</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>바깥쪽 원은 장조, 안쪽 원은 나란한단조:</strong> 칸마다 장조 바로 안쪽에 <strong>나란한단조</strong>가 있어요(<code>C / Am</code>, <code>G / Em</code>, <code>D / Bm</code>…). 둘은 <em>똑같은 일곱 음과 조표</em>를 쓰고, 단조는 반음 세 개 아래(제6음, <em>라</em>)가 중심일 뿐이에요.</li>
          <li><strong>♯이 있는 조를 1초 만에 맞히는 요령:</strong> 조표의 <em>마지막 ♯</em>을 보고 <strong>반음 하나</strong> 올라가요. 그것이 장조의 으뜸음이에요! (예: ♯이 2개, <code>F♯, C♯</code>이면 <code>C♯</code>의 반음 위인 <strong>라장조 (D)</strong>)</li>
          <li><strong>♭이 있는 조를 1초 만에 맞히는 요령:</strong> 조표의 <em>끝에서 두 번째 ♭</em>이 바로 장조의 으뜸음이에요! (예: ♭이 3개, <code>B♭, E♭, A♭</code>이면 끝에서 두 번째인 <strong>내림마장조 (E♭)</strong>. <code>♭ 1개 = 바장조 (F)</code>만 외워 두세요)</li>
          <li><strong>왼쪽, 가운데, 오른쪽을 지도처럼 읽기:</strong> 고른 칸이 <code>I</code>(집)예요. 왼쪽 옆은 언제나 <strong>버금딸림 (IV)</strong>, 오른쪽 옆은 언제나 <strong>딸림 (V)</strong>이에요!</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. 왜 힘이 될까요?</span>
            <span class="k-ratio-chip">음악에서의 실제 효과</span>
          </div>
          <h4>5도권을 알면 무엇이 좋아질까요?</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. 작곡과 잼을 위한 코드 지도</strong> 위 그림에서 빛나는 세 칸을 보세요. 으뜸음과 바로 양옆만으로 그 조의 <strong>주요 코드 6개 모두</strong>(바깥쪽 <code>IV – I – V</code>, 안쪽 <code>ii – vi – iii</code>)가 모여요! 팝, 록, 포크의 수많은 히트곡이 이 한 조각만으로 만들어졌어요.
          </div>
          <div class="physics-fact-item">
            <strong>2. 쉬운 조옮김과 카포 계산</strong> 노래하기에 너무 높은가요? 세 칸 묶음을 원을 따라 시계 방향이나 반대 방향으로 옮기세요. 관계는 그대로예요(다장조의 <code>I–V–vi–IV</code>는 <code>G–D–Em–C</code>나 <code>F–C–Dm–B♭</code>이 돼요).
          </div>
          <div class="physics-fact-item">
            <strong>3. 자연스러운 조바꿈</strong> 바로 옆의 조끼리는 <strong>음이 하나만</strong> 달라요(일곱 음 가운데 여섯이 같아요!). 그래서 브리지로 가는 조바꿈이 매끄럽게 들려요. 원의 반대쪽(여섯 걸음, 트라이톤 거리)으로 뛰면 거의 모든 음이 바뀌어 영화처럼 강렬해요.
          </div>
          <div class="physics-fact-item">
            <strong>4. 듣기와 악보 읽기가 빨라져요</strong> 재즈와 팝의 유명한 진행(<code>iii – vi – ii – V – I</code>)에서는 근음이 원 위를 한 칸씩 <em>시계 반대 방향</em>으로 걸어요(<code>E → A → D → G → C</code>)! 귀가 짐작하지 않고 코드의 근음을 그림으로 미리 내다보게 돼요.
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. 연습 방법</span>
            <span class="k-ratio-chip">연주하고 듣기</span>
          </div>
          <h4>5도권으로 하는 효과 좋은 연습 4가지</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>‘C와 G만’ 하는 버릇 깨기:</strong> 새 프레이즈, 음계, 화음 진행을 하루에 한 걸음씩 시계 방향(<code>C → G → D → A</code>)으로, 또는 관악기에 어울리는 ♭ 조를 따라 반대 방향(<code>F → B♭ → E♭ → A♭</code>)으로 옮겨 보세요. 12일이면 건반이나 지판을 한 바퀴 돌아요.</li>
          <li><strong>5도의 사슬 듣기 (<code>vi–ii–V–I</code>):</strong> 12시를 향해 돌아가요. 코드마다 작은 딸림화음처럼 다음 칸으로 끌려요! 아래 버튼으로 그 끌림을 다장조로 들어 보세요.</li>
          <li><strong>옆 칸의 색 하나 빌리기 (부속딸림화음):</strong> 다장조에서 <code>G (V)</code> 앞에 힘을 더 주고 싶다면? 시계 방향으로 한 걸음 가서 <code>F♯</code>을 빌리세요. 마이너 <code>ii (Dm)</code>가 G를 똑바로 가리키는 밝은 <strong>D7 (V/V)</strong>로 바뀌어요!</li>
          <li><strong>노래에서 따뜻한 끌림과 밝은 끌림 비교하기:</strong> 원을 왼쪽으로 가면(<code>I → IV → ♭VII</code>) 느긋하고 소울풀하게, 오른쪽으로 가면(<code>I → V → V/V</code>) 설레고 밝게 들려요.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ 5도권의 끌림 듣기 (Am–Dm–G7–C)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ 시계 방향의 고조 듣기 (C–D (V/V)–G–C)</button>
        </div>
      </div>
    </details>
  `;
}
function renderInstrumentModuleHTML_KO(refKey) {
  const mod = INSTRUMENT_MODULES_DATA_KO[refKey];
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
        <span class="inst-meta-pill">음역: ${item.range}</span>
        <span class="inst-meta-pill">${item.tuning}</span>
      </div>
      <p><strong>역할:</strong> ${item.role}</p>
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
        <span class="k-card-tag tag-lilac">연주법과 듣는 요령</span>
        <span class="k-ratio-chip">더 자세히</span>
      </div>
      <h4>${mod.extraBox.heading}</h4>
      <div class="physics-fact-grid">
        ${mod.extraBox.facts.map(f => `
          <div class="physics-fact-item">
            <strong>${f.title}</strong> ${f.text}
          </div>
        `).join("")}
      </div>
    </article>
  ` : "";

  return introCard + itemCards + extraCard;
}
function getIntervalNamingGuideHTML_KO() {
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
}
function renderKeysReferenceHTML_KO(circleFilter = "all") {
  const keys = circleFilter === "all"
    ? KEYS_CIRCLE_DATA_KO
    : circleFilter === "sharps-flats"
      ? KEYS_CIRCLE_DATA_KO.filter(k => k.group === "sharp" || k.group === "flat")
      : KEYS_CIRCLE_DATA_KO.filter(k => k.group === circleFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. 기본 생각</span>
        <span class="k-ratio-chip">조성과 조표</span>
      </div>
      <h4>음계와 조: 조란 정확히 무엇일까요?</h4>
      <p>
        <strong>음계</strong>는 음을 높이 순서로 늘어놓은 것이에요(예: C–D–E–F–G–A–B–C). <strong>조</strong>는 중심음 둘레에 생기는 <em>끌어당김의 짜임새</em> 전체를 말해요. 돌아가 쉬는 자리(<strong>으뜸음</strong>), 종류(밝은 <strong>장조</strong>인지 깊이 있는 <strong>단조</strong>인지), 그리고 <strong>조표</strong>로 어느 음에 ♯이나 ♭이 붙는지를 정해요.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>조표는 왜 있을까요?</strong> 장음계는 언제나 똑같은 순서예요: <code>온 – 온 – 반 – 온 – 온 – 온 – 반</code>(3과 4 사이, 7과 8 사이가 반음). C에서 <code>G</code>로 옮기면 제7음(<code>F</code>)이 너무 낮아요. <code>F♯</code>으로 올려야 다시 진짜 이끎음이 돼요.
        </div>
        <div class="physics-fact-item">
          <strong>조표와 임시표</strong>
          <strong>조표</strong>는 음자리표 바로 오른쪽에 있고 곡 전체에 적용돼요. 마디 안의 <strong>임시표</strong>는 다음 마디줄까지만 적용되고 잠깐 색을 바꿔 줘요.
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>보고 들으며 확인하기:</strong> 코드와 조바꿈을 바로 들을 수 있는 움직이는 5도권을 열어 보세요.</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">5도권 열기 →</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. 5도권의 원리</span>
        <span class="k-ratio-chip">3:2 → 12개의 조</span>
      </div>
      <h4>12개의 조가 시계처럼 가지런히 놓이는 까닭</h4>
      <p>
        옥타브(2:1) 다음으로 음을 가장 세게 묶어 주는 것이 <strong>완전5도 (3:2)</strong>예요. 시계 방향으로 5도씩 가면(<code>C → G → D → A → E → B → F♯</code>) 조마다 새 <strong>♯</strong>이 하나씩 붙어요. 시계 반대 방향으로 4도씩 가면(<code>C → F → B♭ → E♭ → A♭ → D♭ → G♭</code>) 한 걸음마다 새 <strong>♭</strong>이 하나씩 붙어요.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>시계 방향: ♯이 있는 조</h5>
          <p><strong>♯이 있는 조의 순서:</strong> <em>G, D, A, E, B, F♯</em>.<br><strong>♯이 붙는 순서:</strong> <code>F♯ – C♯ – G♯ – D♯ – A♯ – E♯</code> (‘<em>파·도·솔·레·라·미·시</em>’로 외워요. 가장 새로 붙은 ♯은 언제나 제7음, 곧 이끎음이에요!)</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>시계 반대 방향: ♭이 있는 조</h5>
          <p><strong>♭이 있는 조의 순서:</strong> <em>F, B♭, E♭, A♭, D♭, G♭</em>.<br><strong>♭이 붙는 순서:</strong> <code>B♭ – E♭ – A♭ – D♭ – G♭ – C♭</code> (‘<em>시·미·라·레·솔·도·파</em>’로 외워요). 요령: <strong>끝에서 두 번째 ♭</strong>이 장조의 으뜸음이에요!</p>
        </div>
      </div>
      <p class="k-tip"><strong>피타고라스 콤마와 딴이름한소리:</strong> 순정한 3:2 5도를 열두 번 쌓으면 일곱 옥타브를 약 23.5센트 넘어요(<em>피타고라스 콤마</em>). 오늘날의 <strong>12평균율</strong>은 이 작은 차이를 열두 개의 5도에 똑같이 나눠요. 그래서 <code>올림바장조</code>(♯ 6개)와 <code>내림사장조</code>(♭ 6개)가 똑같은 건반에서 꼭 겹쳐요.</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. 12개 조의 도감</h2>
    </div>

    <div class="k-filter-row" aria-label="Filter keys by signature">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">12개 조 모두</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">C / Am (조표 없음)</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">♯이 있는 조</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">♭이 있는 조</button>
    </div>

    <div class="knowledge-list">
      ${keys.map(k => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${k.group === "sharp" ? "tag-peach" : k.group === "flat" ? "tag-lilac" : "tag-sage"}">${k.sigBadge}</span>
            <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
          </div>
          <h4>${k.majorName}와 나란한단조 ${k.minorName}</h4>
          <p><strong>조표:</strong> ${k.accidentalList}</p>
          <p><strong>음계 위의 3화음:</strong> <code>${k.chords}</code></p>
          <p class="k-tip">${k.instrumentTip}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ ${k.majorName} 화음 진행</button>
            <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. 단음계의 세 가지 종류</span>
        <span class="k-ratio-chip">단음계가 셋인 까닭</span>
      </div>
      <h4>자연·화성·가락단음계 (가단조의 예)</h4>
      <p>
        장음계의 모양은 하나지만, 단조의 음악은 서로를 채워 주는 세 가지 모양을 써요. 자연단음계에는 으뜸음으로 반음 올라가는 이끎음이 없기 때문이에요(<code>G → A</code>는 온음이라서 <code>G♯ → A</code>보다 약하게 끌려요).
      </p>
      <ul class="k-physics-list">
        <li><strong>자연단음계 (에올리안):</strong> 나란한장조와 똑같은 조표를 써요(<code>A–B–C–D–E–F–G–A</code>). 소박하고 자연스럽고 차분하게 들려요.</li>
        <li><strong>화성단음계:</strong> 제7음을 올려요(<code>G → G♯</code>). 그러면 V가 나아가는 힘이 있는 <strong>장화음 딸림화음 (E7)</strong>이 돼요. <code>F</code>와 <code>G♯</code> 사이에는 이국적인 반음 3개짜리 도약(증2도)이 남아요.</li>
        <li><strong>가락단음계:</strong> 노래나 베이스가 매끄럽게 움직이도록 올라갈 때 제6음도 올려서 그 도약을 없애요(<code>F → F♯, G → G♯</code>). 클래식에서는 내려올 때 자연단음계로 돌아올 때가 많고, 재즈에서는 위아래 모두 올린 모양을 써요.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ 가단조의 자연단음계</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ 가단조의 화성단음계</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ 가단조의 가락단음계</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. 조끼리의 관계와 조바꿈</span>
        <span class="k-ratio-chip">조 옮겨 가기</span>
      </div>
      <h4>조는 어떻게 관계를 맺고, 어떻게 매끄럽게 이어질까요?</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>나란한조 (반음 3개 차이)</strong> 똑같은 음과 조표를 써요: <code>다장조 ↔ 가단조</code>, <code>사장조 ↔ 마단조</code>. 중심만 옮겨 가서 아주 자연스러워요.
        </div>
        <div class="physics-fact-item">
          <strong>같은으뜸음조 (으뜸음이 같음)</strong> 으뜸음은 그대로이고 장조와 단조의 색만 바뀌어요: <code>다장조 ↔ 다단조</code>(♭ 3개 차이!). 밝은 ‘피카르디 3도’처럼 분위기를 극적으로 바꿔요.
        </div>
        <div class="physics-fact-item">
          <strong>가까운조 (5도권의 옆)</strong> 시계 방향이나 반대 방향으로 한 칸 옆의 조(<code>다장조 ↔ 사장조</code>나 <code>바장조</code>)는 음이 하나만 달라요. 두 조에 모두 있는 화음(예: <code>Am</code>)이 눈치채지 못하게 다리를 놓아 줘요.
        </div>
        <div class="physics-fact-item">
          <strong>3도 관계 조바꿈과 끝부분의 반음 올리기</strong> 3도 떨어진 조로 옮기면(<code>C → A♭</code>이나 <code>E</code>) 조표가 한꺼번에 많이 바뀌어 영화 같은 마법이 생겨요. 한국 발라드와 K-pop에서도 익숙한, 마지막 후렴을 반음이나 온음 올리는 조바꿈은 단번에 힘을 더해요.
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ 같은으뜸음조 C ↔ Cm</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ 3도 관계 C → A♭ → C</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. 이조악기와 조의 색깔</span>
        <span class="k-ratio-chip">합주에서는</span>
      </div>
      <h4>관악기의 조표가 피아노와 다른 까닭</h4>
      <p>
        피아노, 현악기, 플루트의 악보는 <strong>실음 (C)</strong>으로 적어요. 하지만 많은 관악기는 조를 옮겨 적어요. 크기가 다른 악기도 똑같은 운지로 불 수 있게 하려는 거예요.
      </p>
      <ul class="k-physics-list">
        <li><strong>B♭조 악기 (트럼펫, 클라리넷, 테너 색소폰):</strong> 악보의 <code>C</code>가 실음 <code>B♭</code>으로 울려요(트럼펫과 클라리넷은 장2도 아래, 테너 색소폰은 한 옥타브 더 낮은 장9도 아래). 합주가 <code>내림나장조 (♭ 2개)</code>일 때 트럼펫의 악보는 깔끔한 <code>다장조 (조표 없음)</code>예요!</li>
        <li><strong>E♭조 악기 (알토 색소폰, 바리톤 색소폰):</strong> 악보의 <code>C</code>가 실음 <code>E♭</code>으로 울려요(알토 색소폰은 장6도 아래, 바리톤 색소폰은 한 옥타브 더 아래). 합주가 <code>내림마장조 (♭ 3개)</code>일 때 알토 색소폰은 편하게 <code>다장조</code>로 불어요.</li>
        <li><strong>F조 악기 (호른, 잉글리시 호른):</strong> 악보의 <code>C</code>가 완전5도 아래의 실음 <code>F</code>로 울려요.</li>
      </ul>
      <p class="k-tip"><strong>조의 ‘성격’:</strong> 평균율이 널리 쓰이기 전에는 음정의 크기가 고르지 않아서 조마다 독특한 맛이 있었어요(따뜻한 <em>내림라장조</em>, 눈부신 <em>라장조</em>). 오늘날 12개의 조는 계산으로는 똑같아요. 그래도 진짜 악기에서는 개방현, 관의 울림, 노래하기 편한 음역 때문에 조마다 색이 달라요.</p>
    </article>
  `;
}
function renderModesReferenceHTML_KO(familyFilter = "all") {
  const list = familyFilter === "all"
    ? MODES_ENCYCLOPEDIA_KO
    : MODES_ENCYCLOPEDIA_KO.filter(m => m.family === familyFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">기본 원리</span>
        <span class="k-ratio-chip">같은 음으로 / 같은 으뜸음으로</span>
      </div>
      <h4>선법(교회선법)이란 정확히 무엇일까요?</h4>
      <p>
        <strong>선법</strong>은 똑같은 음들을 쓰면서 다른 음을 편안한 <strong>으뜸음(중심음)</strong>으로 삼을 때 생겨요. 피아노의 흰건반(다장조의 음)에서도 어느 음에서 시작하느냐에 따라 온음과 반음의 순서가 완전히 달라져요. <code>D</code>에서 시작하면 <em>도리안</em>, <code>E</code>는 <em>프리지안</em>, <code>F</code>는 <em>리디안</em>, <code>G</code>는 <em>믹솔리디안</em>, <code>A</code>는 <em>에올리안</em>, <code>B</code>는 <em>로크리안</em>이에요.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. 같은 음으로 (같은 건반)</h5>
          <p>이론과 운지에 좋아요: ‘D 도리안은 다장조와 똑같은 음을 써요.’ 하지만 귀에는 함정이에요. C가 아직 귀에 남아 있을 때가 많거든요.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. 같은 으뜸음으로!</h5>
          <p><strong>귀를 위한 열쇠:</strong> 선법 7개를 모두 <code>C</code>에서 연주해 보세요! 그러면 특징음 하나가 분위기의 변화를 바로 보여 줘요(예: <code>C → F♯</code> = 리디안, <code>C → B♭</code> = 믹솔리디안).</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">소리의 스펙트럼</span>
        <span class="k-ratio-chip">밝음 → 어두움</span>
      </div>
      <h4>밝기 순서 (5도권을 따라)</h4>
      <p>
        교회선법 7개를 번호(1–7)가 아니라 <strong>밝기</strong> 순서로 늘어놓으면, 선법마다 꼭 <strong>한 음만 반음씩 내려가요</strong>. 바로 5도권을 따라가는 순서예요.
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. 리디안 (♯4)</span>
        <span class="mode-spec-chip">2. 아이오니안</span>
        <span class="mode-spec-chip">3. 믹솔리디안 (♭7)</span>
        <span class="mode-spec-chip">4. 도리안 (♭3, ♭7)</span>
        <span class="mode-spec-chip">5. 에올리안 (+♭6)</span>
        <span class="mode-spec-chip">6. 프리지안 (+♭2)</span>
        <span class="mode-spec-chip is-dark">7. 로크리안 (+♭5)</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="Filter modes">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">전체 (${MODES_ENCYCLOPEDIA_KO.length})</button>
      <button class="k-filter-pill ${familyFilter === "major" ? "active" : ""}" aria-pressed="${familyFilter === "major"}" data-mfilter="major">장조 계열 (3)</button>
      <button class="k-filter-pill ${familyFilter === "minor" ? "active" : ""}" aria-pressed="${familyFilter === "minor"}" data-mfilter="minor">단조 계열 (4)</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">단음계의 변형 (2)</button>
    </div>

    <div class="knowledge-list">
      ${list.map(m => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${m.family === "major" ? "tag-peach" : m.family === "minor" ? "tag-lilac" : "tag-sage"}">${m.familyLabel} • ${m.brightness}</span>
            <span class="k-ratio-chip">${m.formula}</span>
          </div>
          <h4>${m.name} (${m.rootLabel} 위의 예)</h4>
          <p class="k-char">${m.stammton}</p>
          <p><strong>특징음:</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>음의 간격:</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
          <p>${m.desc}</p>
          <p>${m.usage}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-mode-scale="${m.id}">▶ 음계 (${m.rootLabel})</button>
            <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ 코드 루프: ${m.vamp}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">작곡에 쓰기</span>
        <span class="k-ratio-chip">선법을 지키는 방법</span>
      </div>
      <h4>보통의 장조로 넘어가지 않고 선법으로 작곡하기</h4>
      <ul class="k-physics-list">
        <li><strong>트라이톤 함정 피하기:</strong> 보통의 다장조에서는 <code>F</code>와 <code>B</code>가 G7 코드의 트라이톤을 이루고 C로 세게 끌어요. D 도리안이나 G 믹솔리디안에서 본래 장조의 긴 V7→I 움직임을 피하세요. 그러지 않으면 선법이 자기 집을 잃어요.</li>
        <li><strong>선법 코드 루프 쓰기:</strong> 선법 곡은 복잡한 네 화음의 기능 진행 대신, 으뜸화음과 <strong>특징음</strong>을 지닌 이웃 화음 사이를 오갈 때가 많아요(예: C 도리안의 <code>Cm – F</code>에는 밝은 <code>A</code>가 들어 있어요).</li>
        <li><strong>오르간 포인트 (드론):</strong> 베이스에 길게 머무는 으뜸음 + 5도가 선법을 바로 단단히 잡아 줘요. 그러면 귀가 음계의 모든 음을 저절로 그 중심에 대한 긴장으로 들어요.</li>
      </ul>
    </article>
  `;
}
function renderNotationReferenceHTML_KO() {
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
        <span class="k-card-tag tag-peach">1. 다섯 줄, 오선</span>
        <span class="k-ratio-chip">줄과 칸</span>
      </div>
      <h4>음의 높이와 시간은 종이 위에 어떻게 나타날까요?</h4>
      <p>
        악보는 음악의 그래프 같은 것이에요. <strong>세로축</strong>은 음의 높이(위로 갈수록 높고, 아래로 갈수록 낮아요), <strong>가로축</strong>은 왼쪽에서 오른쪽으로 흐르는 시간을 나타내요.
      </p>
      <ul class="k-physics-list">
        <li><strong>언제나 아래에서부터 세기:</strong> 오선에는 <strong>줄 5개</strong>(맨 아래가 첫째 줄, 맨 위가 다섯째 줄)와 그 사이의 <strong>칸 4개</strong>가 있어요.</li>
        <li><strong>줄 – 칸 – 줄 번갈아:</strong> 줄에서 바로 옆 칸으로 가면 음이름이 꼭 <strong>하나</strong> 올라가거나 내려가요(<code>C → D → E → F → G → A → B</code>, 다 → 라 → 마 → 바 → 사 → 가 → 나).</li>
        <li><strong>음자리표가 있는 까닭:</strong> 줄 다섯 개만으로는 음의 높이가 정해지지 않아요. <strong>음자리표</strong>가 어떤 줄에 기준음 하나를 정해 줘서 다른 음도 모두 정해져요.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. 음이름과 옥타브</span>
        <span class="k-ratio-chip" dir="ltr">C2 • C3 • C4 • C5</span>
      </div>
      <h4>어느 C일까요? 옥타브 번호와 가운데 도</h4>
      <p>
        일곱 음이름 <code>C D E F G A B</code>는 건반 전체에서 되풀이돼요. 그래서 글자만으로는 <em>어떤</em> 건반인지는 알아도 <em>어디</em>에 있는지는 알 수 없어요. 옥타브를 붙이면 건반이 하나로 정해져요. <code>C4</code>는 그냥 C가 아니라 가운데 도예요.
      </p>
      <ul class="k-physics-list">
        <li><strong>옥타브는 언제나 C에서 시작해요:</strong> 옥타브 번호는 <code>C</code>부터 <code>B</code>까지 같고 다음 C에서 바뀌어요. 그래서 <code>B3</code>은 <code>C4</code>보다 위가 아니라 바로 <em>아래</em> 음이에요.</li>
        <li><strong>국제 표기:</strong> 가운데 도는 <code>C4</code>, 조율하는 라는 <code>A4</code> = 440 Hz예요. 한 옥타브 위는 <code>C5</code>, 한 옥타브 아래는 <code>C3</code>이에요. 피아노는 <code>A0</code>부터 <code>C8</code>까지 있어요.</li>
        <li><strong>헬름홀츠식 (독일)과 한국 음이름:</strong> 독일식은 대문자와 소문자, 그리고 부호를 써요. <code>C</code> = C2, <code>c</code> = C3, <code>c'</code> = C4, <code>c''</code> = C5, <code>c'''</code> = C6이에요. 더 낮은 음은 <code>C₁</code> = C1, <code>C₂</code> = C0이에요. 한국 음이름은 <em>다 라 마 바 사 가 나</em>이고, C4를 ‘가온다’라고 불러요.</li>
        <li><strong>왜 대문자와 소문자일까요?</strong> 옛 독일의 오르간 기보법에서 왔어요. 낮은 음은 대문자, 높은 음은 소문자로 쓰고, 옥타브가 올라갈 때마다 글자 위에 줄을 더했어요. 소문자의 요령: 부호의 수 + 3 = 옥타브 번호.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>낮은음자리표: C2, C3, C4</h5>
          <p>한 옥타브씩 떨어진 C 세 개예요. <code>C2</code>는 아래 둘째 덧줄, <code>C3</code>은 둘째 칸, <code>C4</code>는 위 첫째 덧줄에 있어요.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C2</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ C3</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>높은음자리표: C4, C5, C6</h5>
          <p>이어지는 음은 높은음자리표에 있어요. <code>C4</code>는 아래 첫째 덧줄, <code>C5</code>는 셋째 칸, <code>C6</code>은 위 둘째 덧줄에 있어요.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ C5</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ C6</button>
          </div>
        </div>
      </div>
      <p><strong>피아노의 모든 옥타브를 한눈에:</strong></p>
      <ul class="k-physics-list">
        <li><strong>옥타브 0</strong>(<code>C₂ – B₂</code>): 피아노의 가장 낮은 건반 세 개뿐이에요. <code>A0</code>(27.5 Hz)에서 시작해요.</li>
        <li><strong>옥타브 1</strong>(<code>C₁ – B₁</code>): 아주 낮은 음. 더블베이스와 일렉트릭 베이스의 가장 낮은 <code>E1</code>(41 Hz) 등.</li>
        <li><strong>옥타브 2</strong>(<code>C – B</code>): 첼로의 C줄, 기타의 가장 낮은 <code>E2</code> 등.</li>
        <li><strong>옥타브 3</strong>(<code>c – b</code>): 남성 목소리의 중심 음역. 바이올린의 가장 낮은 음은 <code>G3</code>이에요.</li>
        <li><strong>옥타브 4</strong>(<code>c' – b'</code>): 가운데 도와 조율음 <code>A4</code> = 440 Hz.</li>
        <li><strong>옥타브 5</strong>(<code>c'' – b''</code>): 높은 여성 목소리, 플루트, 바이올린.</li>
        <li><strong>옥타브 6</strong>(<code>c''' – b'''</code>): 피콜로와 소프라노의 가장 높은 음. “밤의 여왕 아리아”는 <code>F6</code>까지 올라가요.</li>
        <li><strong>옥타브 7</strong>(<code>c'''' – b''''</code>): 이보다 위에는 피아노의 가장 높은 건반 <code>C8</code>만 있어요.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>Lauscher에서는:</strong> 음표 아래의 표시는 설정의 ‘음이름’을 따라요. ‘국제식’에서는 <code>C4</code>, <code>F♯5</code>, <code>B2</code>, ‘독일식’에서는 <code>c'</code>, <code>fis''</code>, <code>H</code>로 보여요.</div>
        <div><strong>키보드와 DAW에서는 조심하세요:</strong> 가운데 도를 <code>C4</code>가 아니라 <code>C3</code>이라고 부르는 프로그램과 악기가 있어요(에이블톤 라이브, 야마하 키보드 등). MIDI 번호라면 헷갈리지 않아요. 가운데 도는 언제나 60번이에요.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. 주요 음자리표 3가지 (와 특별한 음자리표)</span>
        <span class="k-ratio-chip">높은음 • 낮은음 • 알토</span>
      </div>
      <h4>같은 건반을 들여다보는 세 개의 창</h4>
      <p>
        빛나는 주황색 줄은 음자리표마다의 <strong>기준음</strong>을 나타내요. 그 표지 하나만 외우면 다른 줄과 칸도 금방 읽을 수 있어요.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>높은음자리표 (G)</h5>
          <p>가운데의 소용돌이가 <strong>아래에서 둘째 줄 = G4 (솔)</strong>을 감싸요. 노래(소프라노/알토), 바이올린, 플루트, 트럼펫, 기타, 피아노의 오른손에 써요.</p>
          <p><strong>외우는 방법 (아래에서 위로):</strong> 줄은 <em>E4 – G4 – B4 – D5 – F5</em>(‘미·솔·시·레·파’), 칸은 <em>F4 – A4 – C5 – E5</em>(‘파·라·도·미’).</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ 기준음 G4 듣기</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>낮은음자리표 (F)</h5>
          <p>점 두 개가 <strong>아래에서 넷째 줄 = F3 (파)</strong>을 사이에 두고 있어요. 피아노의 왼손, 첼로, 더블베이스, 일렉트릭 베이스, 트롬본, 바순, 낮은 목소리에 써요.</p>
          <p><strong>외우는 방법 (아래에서 위로):</strong> 줄은 <em>G2 – B2 – D3 – F3 – A3</em>(‘솔·시·레·파·라’), 칸은 <em>A2 – C3 – E3 – G3</em>(‘라·도·미·솔’).</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ 기준음 F3 듣기</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>알토표 (가온음자리표)</h5>
          <p>가운데의 오목한 곳이 <strong>셋째 줄 (꼭 한가운데) = 가운데 도 (C4)</strong>를 똑바로 가리켜요. 비올라가 늘 쓰는 음자리표이고, 옛 성악 악보에도 나와요.</p>
          <p><strong>대칭의 요령:</strong> <code>C4</code>가 꼭 한가운데 있어서 위로는 <em>E4</em>(넷째 줄)와 <em>G4</em>(다섯째 줄), 아래로는 <em>A3</em>(둘째 줄)과 <em>F3</em>(첫째 줄)으로 읽을 수 있어요.</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ 기준음 C4 듣기</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>같은 가운데 도 (C4)가 세 음자리표를 이어 줘요:</strong> <strong>높은음자리표</strong>에서 C4는 <em>아래</em> 첫째 덧줄, <strong>알토표</strong>에서는 <em>꼭 한가운데(셋째 줄)</em>, <strong>낮은음자리표</strong>에서는 <em>위</em> 첫째 덧줄에 있어요!</div>
        <div><strong>특별한 음자리표:</strong> <strong>테너표</strong>는 똑같은 가온음자리표를 넷째 줄에 놓은 것이고, 첼로, 바순, 트롬본의 높은 음역에 써요. 위나 아래에 작은 8이 붙은 높은음자리표는 피콜로나 기타의 음을 한 옥타브 옮겨 적어서 덧줄이 늘지 않아요.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. 덧줄 3개까지 읽기</span>
        <span class="k-ratio-chip">덧줄 ±3개</span>
      </div>
      <h4>천천히 세지 않고 오선 밖을 읽기</h4>
      <p>
        음표가 다섯째 줄보다 위나 첫째 줄보다 아래로 나가면, <strong>덧줄</strong>이라는 짧은 선이 그 음표가 있는 곳만 오선을 늘려 줘요. 이 연습에서는 <strong>위아래로 각각 3개까지</strong>의 덧줄을 다뤄요. 오케스트라, 밴드, 피아노 악보에 필요한 범위예요.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>높은음자리표: 덧줄 ±3개</h5>
          <p>왼쪽: 아래 셋째, 둘째, 첫째 덧줄(<code>F3 – A3 – C4</code>), 가운데: 셋째 줄 <code>B4</code>, 오른쪽: 위 첫째, 둘째, 셋째 덧줄(<code>A5 – C6 – E6</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>낮은음자리표: 낮은 음역과 높은 프레이즈</h5>
          <p>오선 아래: 덧줄 3개로 <code>E2 – C2</code>에서 낮은 <code>A1</code>까지. 오선 위: 가운데 도(<code>C4</code>)를 넘어 <code>E4</code>와 <code>G4</code>까지.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>오선 밖의 표지 두 개 외우기:</strong> 매번 줄을 세지 말고 첫째와 둘째 덧줄을 외우세요(높은음자리표의 아래는 <code>C4</code>와 <code>A3</code>, 위는 <code>A5</code>와 <code>C6</code>). 거기서 바로 위나 아래의 음을 읽어요.</li>
        <li><strong>줄에서 줄로, 칸에서 칸으로 뛰기:</strong> 덧줄 하나에서 다음 덧줄로 가면 언제나 <strong>3도</strong>예요(3화음을 쌓는 것과 똑같아요!).</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. 임시표와 음이름 표기</span>
        <span class="k-ratio-chip">♯ • ♭ • B와 H</span>
      </div>
      <h4>검은건반, 딴이름한소리, 국제식과 독일식 표기</h4>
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
            <li><strong>올림표 (<code>♯</code>, 샤프):</strong> 음을 <strong>반음 하나</strong> 올려요(건반 하나 오른쪽). <code>F</code>가 <code>F♯</code>이 돼요.</li>
            <li><strong>내림표 (<code>♭</code>, 플랫):</strong> 음을 <strong>반음 하나</strong> 내려요(건반 하나 왼쪽). <code>G</code>가 <code>G♭</code>이 돼요.</li>
            <li><strong>딴이름한소리:</strong> 피아노에서 <code>F♯</code>과 <code>G♭</code>은 똑같은 건반이에요. 악보에 어떻게 적는지를 보면 화성이 어디로 가는지 알 수 있어요.</li>
            <li><strong>독일식과 국제식:</strong> 독일식에서는 B를 <strong>H</strong>, B♭을 <strong>B</strong>라고 써요! 한국에서는 국제식을 주로 써요. <em>설정</em>에서 언제든지 바꿀 수 있어요.</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. 조표와 초견</span>
        <span class="k-ratio-chip">전체의 ♯/♭ + ♮</span>
      </div>
      <h4>기호가 오선 전체에 적용될 때</h4>
      <p>
        음표마다 <code>♯</code>이나 <code>♭</code>을 적는 대신, 조표를 <strong>음자리표 바로 오른쪽</strong>에 적어요. 이름이 같은 모든 음에 <strong>어느 옥타브에서나</strong> 저절로 적용돼요. 제자리표(<code>♮</code>)만이 이것을 취소할 수 있어요.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>♯이 있는 조 (순서: F♯ – C♯ – G♯ – D♯ – A♯ – E♯)</h5>
          <p><strong>라장조 (♯ 2개)</strong>에서는 적힌 <code>F</code>는 모두 <code>F♯</code>, <code>C</code>는 모두 <code>C♯</code>으로 연주해요. 셋째 음표 앞의 <code>♮</code>만이 흰건반 <code>F</code>로 되돌려요.</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>♭이 있는 조 (순서: B♭ – E♭ – A♭ – D♭ – G♭ – C♭)</h5>
          <p><strong>내림마장조 (♭ 3개)</strong>에서는 <code>B♭</code>, <code>E♭</code>, <code>A♭</code>이 처음부터 오선 전체에 적용돼요. 제자리표(<code>♮</code>)로 취소할 때까지 그 줄이나 칸의 음은 모두 내려가요.</p>
        </div>
      </div>
    </article>
  `;
}
function renderPhysicsReferenceHTML_KO() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. 소리가 생기는 원리</span>
        <span class="k-ratio-chip">약 343 m/s</span>
      </div>
      <h4>떨리는 공기에서 사인파까지</h4>
      <p>
        기타 줄을 뜯거나 흥얼거리기 시작하면 무언가가 재빨리 오가요. 그 작은 진동이 가까운 공기 분자를 밀어서, 압력의 물결이 <strong>1초에 약 343 m</strong>의 빠르기로 방 안에 퍼져요. 물결이 귀에 닿으면 고막이 똑같은 리듬으로 떨리고, 뇌가 그것을 음악으로 바꿔요.
      </p>
      <p>
        놀이터의 그네가 매끄럽게 흔들리는 모습을 떠올려 보세요. 그 부드러운 움직임을 시간을 따라 그리면 <strong>사인파</strong>(<em>정현파</em>)가 돼요. 자연에서 가장 순수한 부품이고 <strong>주파수 하나</strong>로만 되어 있어요. 하지만 진짜 악기는 많은 물결이 동시에 섞여서 더 복잡한 모양으로 떨려요.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>순수한 사인파 (주파수 하나)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>모난 곳 없이 매끄러운 S자 곡선이에요. 소리굽쇠나 부드러운 휘파람처럼 맑고 꾸밈없이 들려요.</span>
        </div>
        <div class="wave-compare-card">
          <strong>진짜 소리 (바탕음 + 배음)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>여러 사인파가 겹쳐요. 그 꼭대기와 골짜기가 악기마다의 목소리를 만들어요.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>헤르츠 (Hz) = 빠르기</strong>
          <span><code>65 Hz</code>(낮은 <code>C2</code>)는 1초에 65번 떨려요. 실제 공기 물결의 길이는 <strong>5.24 m</strong>예요! <code>440 Hz</code>(<code>A4</code>)에서는 겨우 <strong>78 cm</strong>가 돼요.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>옥타브 = 두 배의 빠르기</strong>
          <span>귀가 느끼는 것은 Hz의 차이가 아니라 비율이에요. <code>220 → 440 Hz</code>(+220 Hz)와 <code>440 → 880 Hz</code>(+440 Hz)는 똑같은 간격으로 들려요. 둘 다 2:1이에요!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>진폭 = 크기</strong>
          <span>물결이 얼마나 세게 흔들리는지(데시벨, dB)가 소리의 크기를 정해요. 음의 높이는 바뀌지 않아요.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>물결의 모양 = 음색</strong>
          <span>매끄러운 물결은 플루트처럼 부드러운 소리예요. 들쭉날쭉한 물결은 트럼펫이나 디스토션 기타처럼 날카롭고 밝은 소리예요.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>들어 보기 – 옥타브 도약과 C4 (261.6 Hz)의 물결 모양:</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ 순수한 사인파</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ 삼각파 (조금 부드럽게)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ 톱니파 (날카롭게)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. 주파수 스펙트럼</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>소리의 지문: 한 음 안에는 무엇이 있을까요?</h4>
      <p>
        피아노와 기타가 똑같은 <code>C4</code>를 연주해도 단번에 구별할 수 있어요. 중심 높이는 같은데도요! 비밀은 <strong>주파수 스펙트럼</strong>에 있어요. 진짜 음은 동시에 울리는 많은 사인파의 팀이거든요.
      </p>
      <p>
        스펙트럼(음악 앱의 이퀄라이저 화면 같은 것)은 소리의 엑스레이 사진이에요. 맨 왼쪽이 바탕음(<code>1×</code>)이고, 오른쪽으로 갈수록 더 빠른 배음(<code>2×</code>–<code>10×</code>)이 이어져요. 아래에서 소리를 골라 그 성분을 보고 들어 보세요.
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>순수한 사인파:</strong> 1× 자리에 막대가 하나뿐이에요. 배음이 없어요. 색을 입히는 높은 성분이 없어서 아주 맑고 조금 밋밋하게 들려요.">▶ 사인파 (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>피아노 (샘플):</strong> 든든한 바탕음을 둥글고 낮은 배음이 받치고, 높아질수록 서서히 줄어요. 피아노의 풍성하고 따뜻한 울림이 여기서 나와요.">▶ 피아노 샘플 (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>기타 (샘플):</strong> 뜯은 줄은 가운데와 위쪽 막대에 훨씬 많은 에너지를 지녀요. 밝은 느낌과 뜯는 순간의 날카로움이 여기 있어요.">▶ 기타 샘플 (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>스트링 (샘플):</strong> 활은 높은 배음(6×–10×)에도 에너지를 계속 보내요. 믹스 속에서도 잘 들리는 비단 같은 반짝임이 생겨요.">▶ 스트링 샘플 (C4)</button>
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
          <strong>순수한 사인파:</strong> 1× 자리에 막대가 하나뿐이에요. 배음이 없어요. 색을 입히는 높은 성분이 없어서 아주 맑고 조금 밋밋하게 들려요.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>저음 (20–250 Hz)</strong>
          <span>킥 드럼, 베이스 라인, 낮은 바탕이에요. 머리로 생각하기 전에 가슴으로 먼저 느낄 때가 많은 긴 물결이에요.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>중음과 따뜻함 (250 Hz – 2 kHz)</strong>
          <span>노래, 피아노의 울림, 기타 코드예요. 소리의 두께를 만들지만 너무 많으면 상자 속 소리처럼 돼요.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>윤곽과 날카로움 (2–6 kHz)</strong>
          <span>자음(‘ㅌ’, ‘ㅋ’), 피크 소리, 스네어의 또렷함이에요. 사람의 귀가 특히 민감한 곳이에요.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>공기감과 반짝임 (6–20 kHz)</strong>
          <span>심벌의 울림, 노래의 숨소리, 사람이 들을 수 있는 한계까지 이어지는 섬세한 반짝임이에요.</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. 물결 실험실</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ 물결 멈추기</button>
      </div>
      <h4>두 물결이 겹치는 모습 보기</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        점선은 <strong>근음 (초록)의 한 주기</strong>를 나타내요. 그 아래가 <strong>두 번째 음 (주황)</strong>, 맨 아래가 고막에 닿는 <strong>합쳐진 물결</strong>이에요.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_KO["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">옥타브 (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">5도 (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">4도 (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">장3도 (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">단3도 (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">장6도 (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">트라이톤 (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">단2도 (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. 자연 속의 음계</span>
        <span class="k-ratio-chip">바탕음의 1배~12배</span>
      </div>
      <h4>정상파와 자연배음열 (제1~제12배음)</h4>
      <p>
        기타 줄의 양 끝을 고정하고 뜯으면 끝은 움직일 수 없어요. 그래서 줄은 전체가 활 모양 하나로 떨리면서 동시에 둘로 나뉘고(2배 빠르기), 셋으로 나뉘고(3배 빠르기), 넷으로 나뉘어(4배)… 떨려요. 곧 음 하나 안에 배음의 사다리가 통째로 숨어 있어요!
      </p>
      <p>
        아래 타일을 눌러 보세요! 보라색으로 표시한 <strong>7</strong>과 <strong>11</strong>(‘알프호른의 파’)을 살펴보세요. 피아노 건반의 <em>꼭 사이</em>에 있는, 자연 그대로의 배음이에요.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_KO.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">제${ot.num}배음</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>장3화음이 안정되게 들리는 까닭:</strong> 배음 <strong>4 : 5 : 6</strong>은 낮은 쪽에서 저절로 밝은 장3화음을 이뤄요. 순정한 단3화음은 훨씬 위의 <strong>10 : 12 : 15</strong>에 숨어 있어요!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_KO.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ 자연배음열 전체 (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ 장3화음의 핵심 (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ 단3화음의 핵심 (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. 맥놀이</span>
        <span class="k-ratio-chip">Hz의 차이 = 1초에 울리는 횟수</span>
      </div>
      <h4>일렁이는 물결: 귀로 줄 맞추기</h4>
      <p>
        높이가 거의 같은 줄 두 개를 울리면 물결의 꼭대기가 겹쳤다가(진폭이 두 배, 그래서 커짐) 거꾸로 부딪쳐요(잠깐 작아짐). 이렇게 천천히 ‘와우, 와우, 와우’ 하고 일렁이는 것이 <strong>맥놀이</strong>예요. 1초에 들리는 횟수는 두 음의 <strong>Hz 차이</strong>와 꼭 같아요. 높이가 맞으면 맥놀이가 사라져요!
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · 일렁임 없음)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 1초에 2번)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · 빠른 떨림)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · 거친 부딪침)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. 조율과 피아노의 타협</span>
        <span class="k-ratio-chip">+23.5센트 차이</span>
      </div>
      <h4>‘완전히 순정한’ 피아노가 세상에 하나도 없는 까닭</h4>
      <p>
        수학의 신기한 점이에요. 순정한 5도(3:2)를 열두 번 쌓으면 순정한 일곱 옥타브를 약 <strong>23.5센트</strong> 넘어 버려요! 피아노를 다장조에 맞춰 순정하게 조율하면 올림바장조처럼 먼 조는 심하게 어긋나 들려요.
      </p>
      <p>
        오늘날의 음악을 받치는 슬기로운 해결책이 <strong>평균율</strong>이에요. 옥타브를 똑같은 크기의 작은 걸음 12개로 나눠요. 어떤 곡도 어떤 조로든 연주할 수 있지만, 피아노의 장3도(C–E)는 순정한 3도보다 <strong>14센트 높아져요</strong>. 이론의 순정률과 진짜 피아노 샘플을 견주어 들어 보세요.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>순정률 (5:4)</h5>
          <p>맥놀이 없이 매끄럽게 섞여요. 하지만 모든 조에서 깨끗하게 맞지는 않아요.</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ 순정한 3도 (5:4 · 일렁임 없음)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ 순정한 다장조 3화음</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>피아노 / 평균율 (+14센트)</h5>
          <p>진짜 피아노 샘플이에요. 살짝 일렁이지만 12개 조 모두에서 깨끗하게 연주할 수 있어요.</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ 피아노의 3도 (샘플 C4 + E4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ 피아노의 다장조 3화음 (샘플)</button>
        </div>
      </div>
    </article>
  `;
}
function renderRhythmInstrumentsHTML_KO(filterCat = "all") {
  const list = filterCat === "all"
    ? RHYTHM_INSTRUMENTS_DATA_KO
    : RHYTHM_INSTRUMENTS_DATA_KO.filter(i => i.category === filterCat);

  const ensembleCard = filterCat === "all" ? `
    <div class="article-highlight-box" style="margin-bottom:0.2rem;">
      <h4>타악기가 하나의 그루브를 나누는 방법 (주파수의 역할):</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-dark); line-height:1.4;">
        악기마다 자기 자리가 있어서 그루브가 깔끔하게 들려요. 맨 아래에 <strong>킥</strong>, 중음에 힘찬 <strong>스네어</strong>, 위에서 반짝이는 <strong>하이햇과 셰이커</strong>가 있어요.
      </p>
      <div class="k-btn-row" style="margin-top:0.35rem;">
        <button class="btn-tool" data-play-rhythm="band-groove">▶ 밴드 그루브 (킥 + 스네어 + 하이햇 + 셰이커)</button>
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
      <p><strong>역할:</strong> ${item.role}</p>
      <p>${item.desc}</p>
      ${item.rhythmKey ? `
        <div class="k-btn-row">
          <button class="btn-tool" data-play-rhythm="${item.rhythmKey}">▶ ${item.btnLabel}</button>
        </div>
      ` : ""}
    </article>
  `).join("");
}
function renderRhythmReferenceHTML_KO() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. 박과 박자</span>
        <span class="k-ratio-chip">박자</span>
      </div>
      <h4>모든 곡을 시간 속에서 묶어 주는 것</h4>
      <p>
        거의 모든 음악은 <strong>박 (비트)</strong>이라는 고른 맥박과 함께 숨 쉬어요. 박의 빠르기는 <strong>BPM</strong>(<em>beats per minute</em>, 1분 동안의 박의 수)으로 나타내요. <strong>박자</strong>는 박을 되풀이되는 마디로 묶어요. 가장 뚜렷이 느껴지는 것은 강세가 있는 <strong>첫 박 (센박)</strong>이에요.
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>4/4박자</strong>
          <span>한 마디에 4분음표 네 박(<strong>1</strong>–2–3–4)이에요. 팝, 록, 힙합, 펑크의 대부분을 받쳐요.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>3/4박자 (왈츠)</strong>
          <span>한 마디에 4분음표 세 박(<strong>1</strong>–2–3)이에요. 빙글빙글 도는 느낌이에요(<em>“아름답고 푸른 도나우”</em>, <em>“Piano Man”</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>6/8박자 (겹박자)</strong>
          <span>8분음표 여섯 개를 세 개씩 두 물결로 묶어요(<strong>1</strong>-2-3-<strong>4</strong>-5-6). 크게 흔들리는 발라드에 자주 나와요(<em>“Nothing Else Matters”</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>5/4박자 (홀수 박자)</strong>
          <span>3 + 2(또는 2 + 3)의 고르지 않은 묶음이에요. 데이브 브루벡의 재즈 명곡 <em>“Take Five”</em>와 <em>“미션 임파서블”</em> 주제곡으로 유명해요.</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4박자</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4 왈츠</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8 흔들리는 박자</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4 홀수 박자 (3+2)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. 음길이와 박 나누기</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>맥박 하나를 어떻게 나눌까요?</h4>
      <p>
        베이스드럼이 고른 박을 받치는 동안 연주자는 박을 더 잘게 나눠요(<strong>분할</strong>). 음표 바로 오른쪽에 <strong>점</strong>을 찍으면 길이가 절반만큼 늘어나서 ‘긴–짧은’ 하고 튀는 리듬이 돼요.
      </p>
      <ul class="k-physics-list">
        <li><strong>온음표와 2분음표:</strong> 네 박이나 두 박 동안 이어지는 긴 음.</li>
        <li><strong>4분음표:</strong> 한 박에 하나씩 (<em>1 – 2 – 3 – 4</em>, 타).</li>
        <li><strong>8분음표:</strong> 한 박에 고르게 둘 (<em>1& – 2&</em>, 티티).</li>
        <li><strong>셋잇단음표:</strong> 한 박에 고르게 셋 (<em>트리올라 – 트리올라</em>).</li>
        <li><strong>16분음표:</strong> 한 박에 넷 (<em>티리티리</em>). 펑크 그루브와 트랩 하이햇의 원동력이에요.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ 4분음표 (1×)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ 8분음표 (2×)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ 셋잇단음표 (3×)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ 16분음표 (4×)</button>
      </div>
    </article>

    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. 리듬 바퀴</span>
        <span class="k-ratio-chip">9가지 모양 · 한 박</span>
      </div>
      <h4>같은 박 위에서 모든 분할 듣기</h4>
      <p>
        가운데에서 4분음표 박이 이어져요. 바깥쪽 모양을 누르면 다음 박부터 매끄럽게 바뀌어요. <strong>자동으로 돌기</strong>를 켜면 시계 방향으로 차례차례 넘어가요.
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. 그루브, 백비트, 스윙</span>
        <span class="k-ratio-chip">정박과 엇박</span>
      </div>
      <h4>같은 4/4박자인데도 느낌이 전혀 다른 까닭</h4>
      <p>
        리듬이 똑바로 행진할지 저절로 몸이 흔들릴지는 강세의 자리로 정해져요.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>행진곡과 백비트 (2와 4)</h5>
          <p><strong>1박과 3박</strong>을 세게 하면 행진곡 같아요. 스네어를 <strong>2박과 4박</strong>으로 옮기면(<em>백비트</em>) 팝, 록, 소울이 시작돼요!</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ 행진곡 (1과 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ 백비트 (2와 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>당김음과 스윙 / 셔플</h5>
          <p><strong>당김음</strong>은 강세를 여린 엇박(‘&’)으로 옮겨요. <strong>스윙</strong>에서는 8분음표가 고르지 않게 굴러가요(1:1이 아니라 셋잇단음표처럼 대략 2:1).</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ 당김음 그루브</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ 스윙 느낌</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. 폴리리듬, 그리고 노래로 외우기</span>
        <span class="k-ratio-chip">3 대 2</span>
      </div>
      <h4>동시에 가는 시계 두 개와 익숙한 노래</h4>
      <p>
        <strong>폴리리듬</strong>은 서로 다른 박의 나눔 두 가지를 동시에 겹쳐요. 가장 유명한 것이 <strong>3 대 2</strong>예요(우드블록은 마디를 셋으로, 베이스드럼은 같은 길이를 고르게 둘로 나눠요). ‘물리와 소리’를 떠올려 보세요. 음높이에서는 똑같은 <code>3:2</code> 비율이 완전5도예요!
      </p>
      <div class="k-meta-box">
        <strong>잊을 수 없는 노래로 박자 외우기:</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>4/4박자:</strong> “We Will Rock You” (퀸) • “Billie Jean” (마이클 잭슨)</li>
          <li><strong>3/4박자:</strong> “Piano Man” (빌리 조엘) • 빈 왈츠</li>
          <li><strong>6/8박자:</strong> “Nothing Else Matters” (메탈리카) • “We Are the Champions” (퀸)</li>
          <li><strong>5/4박자:</strong> “Take Five” (데이브 브루벡) • “미션 임파서블” 주제곡</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ ‘3 대 2’ 폴리리듬 듣기</button>
      </div>
    </article>
  `;
}
const INTERVAL_ENCYCLOPEDIA_KO = [{"key":"P1","symbol":"P1","name":"완전1도","semitones":0,"ratio":"1 : 1","ratioExplain":"1 : 1은 두 음이 똑같은 빠르기로 진동한다는 뜻이에요. 첫째 음이 한 번 진동하는 동안 둘째 음도 꼭 한 번 진동해요. 바로 같은 음이에요.","category":"pure","mood":"완벽하게 하나가 됨, 쉼, 같음","physics":"두 음의 주파수가 똑같아요(예: 261.6 Hz와 261.6 Hz). 음파가 꼭 포개져요.","songsAsc":"“One Note Samba”(한 음으로 이어지는 앞부분 멜로디), 베토벤 “환희의 송가”의 처음 두 음","songsDesc":"리듬이 있는 훅에서 되풀이되는 모든 음(예: 레이디 가가 “Poker Face”의 도입부)"},{"key":"m2","symbol":"m2","name":"단2도","semitones":1,"ratio":"16 : 15","ratioExplain":"16 : 15는 높은 음이 낮은 음보다 아주 조금만 빨리 진동한다는 뜻이에요. 높은 음이 16번(낮은 음이 15번) 진동해야 물결의 꼭대기가 다시 만나요. 그 사이에는 귓속에서 세게 부딪쳐요.","category":"tension","mood":"팽팽하고, 도사리는 듯하고, 비밀스럽거나 재촉해요 (이끎음!)","physics":"위 음이 16번 진동해야 물결이 다시 만나요. 두 음이 귓속에서 아주 가까이 붙어 있어서 또렷한 음향적 부딪침(거칢)이 생겨요.","songsAsc":"“죠스”(주제: 두둥…), “핑크 팬더”(여린내기), “엘리제를 위하여”(E–D♯–E의 보조음)","songsDesc":"“엘리제를 위하여”(베토벤, 처음 두 음 E → D♯), “기쁘다 구주 오셨네”(첫걸음)"},{"key":"M2","symbol":"M2","name":"장2도","semitones":2,"ratio":"9 : 8","ratioExplain":"9 : 8은 낮은 음이 8번 진동하는 동안 높은 음이 꼭 9번 진동한다는 뜻이에요. 아직 가깝지만 벌써 또렷하고 열린 가락의 한 걸음처럼 들려요.","category":"major","mood":"자연스러운 걸음, 이야기하는 듯, 열려 있음, 멜로디의 시작","physics":"완전5도를 두 번 쌓고 한 옥타브를 빼면 9:8이 돼요. 으뜸음에서 살며시 멀어지는 움직임처럼 들려요.","songsAsc":"“생일 축하합니다”(둘째 음에서 셋째 음), “고요한 밤 거룩한 밤”, “학교종”(솔 → 라)","songsDesc":"“Yesterday”(비틀스, 첫머리), “비행기”(미 → 레)"},{"key":"m3","symbol":"m3","name":"단3도","semitones":3,"ratio":"6 : 5","ratioExplain":"6 : 5는 낮은 음이 5번 진동하는 동안 높은 음이 6번 진동한다는 뜻이에요. 단순하고 규칙적인 비율이라 귀에 부드럽고 조화롭게 들려요.","category":"minor","mood":"생각에 잠긴 듯, 따뜻하고, 쓸쓸하면서도 소박하고 친밀해요","physics":"6:5는 아직 아주 매끄러운 비율(협화)이지만 장3도보다 좁아요. 모든 단화음의 기본 재료예요.","songsAsc":"“Seven Nation Army”(화이트 스트라이프스, 베이스 리프의 첫 도약), 브람스 “자장가”, “Smoke on the Water”(첫걸음)","songsDesc":"“나비야”(솔 → 미), “산토끼”, “Hey Jude”(비틀스, 첫머리)"},{"key":"M3","symbol":"M3","name":"장3도","semitones":4,"ratio":"5 : 4","ratioExplain":"5 : 4는 낮은 음의 물결 4개에 높은 음의 물결 5개가 꼭 들어맞는다는 뜻이에요. 5와 4가 아주 작은 수라서 두 음이 따뜻하고 빛나는 장조의 소리로 섞여요.","category":"major","mood":"빛나고, 다정하고, 따뜻하고, 자신감 있음 (모든 장화음의 심장)","physics":"5:4 비율은 노래하거나 뜯은 모든 음의 자연배음열에 5번째 배음으로 저절로 나타나요.","songsAsc":"“성자의 행진”, “Morning Has Broken”(캣 스티븐스), “쿰바야”","songsDesc":"“Summertime”(거슈윈), “Swing Low, Sweet Chariot”, “운명”(베토벤 교향곡 5번)"},{"key":"P4","symbol":"P4","name":"완전4도","semitones":5,"ratio":"4 : 3","ratioExplain":"4 : 3은 낮은 음이 3번 진동하는 동안 높은 음이 꼭 4번 진동한다는 뜻이에요. 물결 3개마다 두 물결이 같은 자리에서 다시 만나요!","category":"pure","mood":"부르는 듯, 엄숙하고, 팡파르 같고, 열려 있음","physics":"완전5도를 옥타브 안에서 자리바꿈한 것이라 4:3이라는 아주 매끄러운 비율이에요. 따로 울리면 더없이 안정되지만, 베이스 위에서는 3도로 해결하고 싶어 할 때가 있어요.","songsAsc":"“애국가”(첫 도약), 바그너 “결혼 행진곡”, “해리 포터”(헤드위그 주제, 첫 도약), “Amazing Grace”","songsDesc":"“아이네 클라이네 나흐트무지크”(모차르트, 첫 음정), “참 반가운 신도여”"},{"key":"TT","symbol":"TT","name":"트라이톤 (증4도 / 감5도)","semitones":6,"ratio":"약 45 : 32","ratioExplain":"45 : 32는 두 물결이 함께하는 리듬을 거의 찾지 못한다는 뜻이에요. 32번과 45번 진동해야 다시 만나요. 귀는 이렇게 끊임없이 엇갈리는 것을 찌릿한 긴장으로 들어요!","category":"tension","mood":"떠 있는 듯, 신비롭고, 전율이 일고, 풀리지 않음","physics":"피아노에서는 옥타브를 꼭 반으로 나눠요(반음 6개). 물결이 단순하게 함께 만나는 자리가 없어서 뚜렷한 부딪침이 생기고, 딸림7화음(V7)에서는 음악을 움직이는 엔진이 돼요.","songsAsc":"“심슨 가족”(주제곡의 첫머리), “마리아”(웨스트 사이드 스토리)","songsDesc":"“Black Sabbath”(도입부 리프), “YYZ”(러시)"},{"key":"P5","symbol":"P5","name":"완전5도","semitones":7,"ratio":"3 : 2","ratioExplain":"3 : 2는 높은 음이 바탕음보다 꼭 한 배 반(1.5배) 빨리 진동한다는 뜻이에요. 아래의 긴 물결 2개에 위의 짧은 물결 3개가 꼭 들어맞아요. 그래서 완전5도는 바위처럼 단단하고 맑게 들려요!","category":"pure","mood":"영웅적이고, 힘차고, 든든하고, 수정처럼 맑음 (파워 코드의 바탕)","physics":"옥타브 다음으로 가장 단순한 비율(3:2)이에요. 위 음이 바탕음보다 꼭 1.5배 빨리 진동해요. 그래서 디스토션을 건 일렉트릭 기타도 5도(파워 코드)는 깨끗하게 들려요.","songsAsc":"“스타워즈”(메인 테마), “작은 별”, “차라투스트라는 이렇게 말했다”","songsDesc":"“고인돌 가족 플린스톤”, “왕좌의 게임”(주제곡, 아래로 가는 첫 도약)"},{"key":"m6","symbol":"m6","name":"단6도","semitones":8,"ratio":"8 : 5","ratioExplain":"8 : 5는 바탕음이 5번 진동하는 동안 위 음이 8번 진동한다는 뜻이에요. 무늬가 부드럽고 넓게 펼쳐지며 살짝 그리운 색이 있어요.","category":"minor","mood":"그립고, 극적이고, 달콤 쌉싸름하고, 영화처럼 낭만적임","physics":"장3도를 자리바꿈한 음정(8:5)이에요. 넓은 가락의 공간과 부드러운 단조의 색을 이어 줘요.","songsAsc":"“The Entertainer”(스콧 조플린, 여린내기 다음), “In My Life”(비틀스, 기타 도입부)","songsDesc":"“러브 스토리”(영화 주제곡 Where Do I Begin)"},{"key":"M6","symbol":"M6","name":"장6도","semitones":9,"ratio":"5 : 3","ratioExplain":"5 : 3은 낮은 음이 3번 진동하는 동안 높은 음이 5번 진동한다는 뜻이에요. 5와 3이 작은 수라서 이 넓은 음정은 유난히 따뜻하고 둥글고 다정하게 들려요.","category":"major","mood":"경쾌하고, 마음이 따뜻하고, 전원 같고, 반겨 주는 듯함","physics":"5:3 비율은 단3도와 가까운 사이이고, 아주 부드럽고 노래하는 듯해요.","songsAsc":"“My Bonnie Lies Over the Ocean”, 쇼팽 녹턴 Op. 9 No. 2(시작 부분), “징글벨”(“흰 눈 사이로”)","songsDesc":"“Music of the Night”(오페라의 유령), “Man in the Mirror”(마이클 잭슨, “I’m gonna make a change”)"},{"key":"m7","symbol":"m7","name":"단7도","semitones":10,"ratio":"16 : 9","ratioExplain":"16 : 9(자연배음열에서는 7 : 4도)는 위 음이 옥타브의 두 배 빠르기(18:9라면 2:1)에 거의 다 왔지만 조금 못 미친다는 뜻이에요. 그래서 블루스와 소울 특유의 느긋한 맛이 나요.","category":"tension","mood":"블루지하고, 느긋하고, 소울풀하고, 살며시 아래로 끌림","physics":"자연배음열에서는 자연7도가 7:4 비율로 나타나요. 음악의 딱딱함을 덜고 블루스, 펑크, 재즈에 느긋한 그루브를 줘요.","songsAsc":"“The Winner Takes It All”(아바), “Somewhere”(웨스트 사이드 스토리, “There’s a place for us”), “스타트렉”(오리지널 주제곡)","songsDesc":"“Watermelon Man”(허비 행콕)"},{"key":"M7","symbol":"M7","name":"장7도","semitones":11,"ratio":"15 : 8","ratioExplain":"15 : 8은 16 : 8(곧 2 : 1, 옥타브!)까지 아주 작은 한 걸음만 남았다는 뜻이에요. 두 음이 거의 옥타브처럼 맞아떨어지지만 아직 꼭 맞지는 않아서 섬세하게 아른거리는 부딪침이 생겨요.","category":"tension","mood":"꿈꾸듯 떠 있음 (메이저 7 코드 안에서) 또는 날카롭게 부딪침 (따로 울릴 때)","physics":"옥타브보다 반음 하나 좁아요(15:8). 따로 울리면 세게 부딪치지만, 장3화음에 넣으면(Cmaj7) 무게가 없는 라운지 음악이나 영화 음악처럼 들려요.","songsAsc":"“Take On Me”(아하, 후렴의 첫머리), “Don’t Know Why”(노라 존스), “슈퍼맨”(중간 부분)","songsDesc":"“I Love You”(콜 포터)"},{"key":"P8","symbol":"P8","name":"완전8도 (옥타브)","semitones":12,"ratio":"2 : 1","ratioExplain":"2 : 1은 높은 음이 바탕음보다 꼭 두 배 빨리 진동한다는 뜻이에요(파장은 꼭 절반이에요). 긴 물결마다 짧은 물결 2개가 꼭 들어맞아서 거의 한 음처럼 섞여요!","category":"pure","mood":"넓이, 광택, 완성: 한 층 위에 있는 같은 음","physics":"주파수가 꼭 두 배(2:1)예요. 남자가 여자나 어린이와 한 노래를 ‘함께’ 부르면 대개 저절로 옥타브 간격으로 불러요.","songsAsc":"“Over the Rainbow”(오즈의 마법사), “Singin’ in the Rain”","songsDesc":"“Willow Weep for Me”"},{"key":"m9","symbol":"m9","name":"단9도","semitones":13,"ratio":"32 : 15","ratioExplain":"32 : 15는 위 음이 바탕음보다 두 배를 조금 넘는 빠르기로 진동한다는 뜻이에요(옥타브 + 단2도). 비율이 복잡해서 극적이고 불꽃 같은 긴장이 생겨요.","category":"tension","mood":"이국적이고, 극적이고, 아주 팽팽함 (플라멩코와 재즈의 긴장)","physics":"옥타브에 단2도를 더한 음정이에요. 간격이 넓어서 좁은 단2도보다 조금 열려 있지만 어두운 날카로움은 그대로예요.","songsAsc":"얼터드 재즈 도미넌트(V7♭9)와 플라멩코 기타의 빠른 패시지","songsDesc":"극적인 영화 음악의 강조"},{"key":"M9","symbol":"M9","name":"장9도","semitones":14,"ratio":"9 : 4","ratioExplain":"9 : 4는 낮은 바탕음이 4번 진동하는 동안 높은 음이 9번 진동한다는 뜻이에요(두 배가 넘어요). 아주 열려 있고 고상하게 떠 있는 소리가 나요.","category":"major","mood":"가볍고, 현대적이고, 고상하게 떠 있음 (팝과 네오 소울의 색)","physics":"옥타브에 장2도를 더한 음정이에요(완전5도 두 개를 쌓은 것이기도 해요: C → G → D). 코드(add9 / maj9)에 반짝이는 넓은 소리를 줘요.","songsAsc":"“Every Breath You Take”(폴리스, 기타 아르페지오가 바로 이 넓게 벌린 9도를 써요!)","songsDesc":"현대 팝과 R&B의 피아노 보이싱"}];
const CADENCE_ENCYCLOPEDIA_KO = [{"id":"authentic","category":"classic","name":"기본 화음 진행 (정격종지)","formula":"I – IV – V – I","tag":"바탕과 집","tagClass":"tag-sage","bars":["I","IV","V","I"],"whyItWorks":"네 마디로 짧은 이야기 하나를 다 들려줘요. **I(으뜸화음)**은 집을 소개해요. **IV(버금딸림화음)**는 문을 열고 길을 떠나요. **V(딸림화음)**는 이끎음으로 가장 큰 긴장을 만들고, **I**이 그 긴장을 시원하게 풀어 줘요.","songs":["“Twist and Shout” – 비틀스 (I – IV – V)","“La Bamba” – 리치 밸런스","“Three Little Birds” – 밥 말리","거의 모든 동요와 민요"]},{"id":"plagal-amen","category":"classic","name":"변격종지 (‘아멘 종지’)","formula":"I – IV – I","tag":"따뜻하고 엄숙하게","tagClass":"tag-sage","bars":["I","IV","I"],"whyItWorks":"긴장이 큰 딸림화음(**V**)과 달리 **IV**에는 으뜸음으로 끌려가는 날카로운 이끎음이 없어요. 그래서 **IV → I**은 극적으로 치닫지 않고 부드럽고 위로가 되며 엄숙하기까지 해요. 찬송가 끝의 ‘아멘’으로 잘 알려져 있어요.","songs":["“Hey Jude” – 비틀스 (긴 ‘나나나’ 끝부분, ♭VII–IV–I)","“Let It Be” – 비틀스 (간주 F–C)","전통적인 가스펠과 찬송가의 끝 (‘아멘’)"]},{"id":"half-cadence","category":"classic","name":"반종지 (열린 질문)","formula":"I – IV – ii – V","tag":"이어지는 긴장","tagClass":"tag-peach","bars":["I","IV","ii","V"],"whyItWorks":"**딸림화음(V)**에서 멈춘 프레이즈는 문장 속의 쌍점 같아요. “…자, 이제 나와요!” 벌스나 프리코러스에서 반종지를 쓰면 **I**로 시작하는 후렴이 해방처럼 터져 나와요.","songs":["고전 소나타의 1악장 (모차르트, 하이든)","큰 후렴이 터지기 전 거의 모든 팝의 프리코러스","“환희의 송가” – 베토벤 (첫 줄의 끝)"]},{"id":"pachelbel","category":"classic","name":"파헬벨 진행 (캐논 코드)","formula":"I – V – vi – iii – IV – I – IV – V","tag":"바로크에서 팝까지","tagClass":"tag-lilac","bars":["I","V","vi","iii","IV","I","IV","V"],"stepMs":1500,"chordDur":1.38,"whyItWorks":"1700년 무렵의 기막힌 베이스 라인이에요. 베이스가 완전4도 내려가고 2도 올라가기를 번갈아 해요(**C → G → A → E → F → C**). 그다음 **F → G**가 으뜸화음으로 돌려보내요. 걸음마다 다음 걸음과 매끄럽게 맞물려서, 여덟 코드의 사슬 전체가 편안하면서도 끝없이 나아가는 듯해요. 한국에서는 ‘캐논 코드’라고 불러요.","songs":["“캐논 D장조” – 요한 파헬벨","“Basket Case” – 그린 데이","“Memories” – 마룬 5","“Go West” – 빌리지 피플 / 펫 숍 보이스"]},{"id":"pop4","category":"pop","name":"‘네 코드’ 팝 진행 (머니 코드)","formula":"I – V – vi – IV","tag":"팝의 고전","tagClass":"tag-peach","bars":["I","V","vi","IV"],"whyItWorks":"아마 지난 50년 동안 가장 성공한 코드 진행일 거예요! 비결은 한가운데의 **거짓종지(V → vi)**예요. 여기서 가슴 저린 감정이 생겨요. 그리고 **I**이 아니라 열린 **IV**에서 끝나기 때문에 완전히 쉬지 않아요. 후렴을 끝없이 되풀이해서 듣고 싶어져요.","songs":["“Let It Be” – 비틀스 (벌스)","“Someone Like You” – 아델 (후렴)","“With or Without You” – U2","“No Woman, No Cry” – 밥 말리","“Don’t Stop Believin’” – 저니"]},{"id":"doowop","category":"pop","name":"50년대 / 두왑 진행","formula":"I – vi – IV – V","tag":"소울과 복고","tagClass":"tag-lilac","bars":["I","vi","IV","V"],"whyItWorks":"환한 으뜸화음(**I**)에서 가까운 버금가온화음(**vi**)으로 부드럽게 미끄러져요. 두 화음은 세 음 가운데 두 음이 같아요! 그다음 **IV**와 **V**를 거치며 처음으로 돌아가는 거부할 수 없는 힘이 쌓여요.","songs":["“Stand By Me” – 벤 E. 킹","“Every Breath You Take” – 더 폴리스","“Unchained Melody” – 라이처스 브라더스","“Happiness Is a Warm Gun” – 비틀스 (아웃트로)"]},{"id":"sad-pop","category":"pop","name":"마이너로 시작하는 애틋한 진행","formula":"vi – IV – I – V","tag":"애수와 힘","tagClass":"tag-lilac","bars":["vi","IV","I","V"],"whyItWorks":"재미있게도 ‘I – V – vi – IV’와 똑같은 네 코드예요. 다만 루프가 **마이너 코드 vi**에서 시작해요. 그래서 바탕 분위기가 환한 낙관에서 생각에 잠긴 그리움으로 바로 바뀌어요. 그래도 **I**과 **V**에서는 다시 큰 에너지가 쌓여요.","songs":["“Zombie” – 크랜베리스 (Em – C – G – D)","“Save Tonight” – 이글아이 체리","“Numb” – 린킨 파크","“Despacito” – 루이스 폰시"]},{"id":"minor-plagal","category":"pop","name":"추억에 젖은 마이너 버금딸림화음","formula":"I – IV – iv – I","tag":"달콤쌉싸름한 영화의 느낌","tagClass":"tag-peach","bars":["I","IV","iv","I"],"whyItWorks":"화성학에서 가장 뭉클한 비결 가운데 하나예요. 먼저 밝게 **IV(F 메이저)**로 가는데, 바로 이 코드가 뜻밖에 **iv(F 마이너)**로 물들어요. 다단조에서 빌려오는 이런 방법을 *모달 인터체인지*라고 해요. 이때 **A**가 반음 내려가 **A♭**이 되고, 으뜸화음의 **G**로 다정하게 돌아가요.","songs":["“In My Life” – 비틀스","“Don’t Look Back in Anger” – 오아시스 (프리코러스 F → Fm → C)","“Wake Me Up When September Ends” – 그린 데이","디즈니의 고전 발라드와 옛 영화의 엔딩 크레디트"]},{"id":"creep-chromatic","category":"pop","name":"반음씩 올라가는 진행 (“Creep”)","formula":"I – III7 – IV – iv","tag":"가슴 저린 고전","tagClass":"tag-lilac","bars":["I","III7","IV","iv"],"whyItWorks":"숨어 있는 안쪽 성부를 들어 보세요. C 메이저(**I**)에는 **G**가 있고, 뜻밖의 메이저 코드 **E7(III7)**이 그것을 **G♯**으로 올려요. **F 메이저(IV)**는 **A**로 더 올라가고, **F 마이너(iv)**는 애틋하게 **A♭**으로 내려요. 눈에 띄지 않는 이 멜로디 선(**G → G♯ → A → A♭**)이 노래 전체의 감정을 하나로 묶어 줘요.","songs":["“Creep” – 라디오헤드","“The Air That I Breathe” – 더 홀리스","“Get Free” – 라나 델 레이"]},{"id":"royal-road","category":"pop","name":"‘왕도 진행’ (오도 신코)","formula":"IV – V – iii – vi","tag":"J-POP과 애니메이션 주제가","tagClass":"tag-sage","bars":["IV","V","iii","vi"],"whyItWorks":"일본에서는 코드 진행의 왕도로 통해요. 바로 힘차게 **IV**에서 시작해 **V**로 달려가지만, 안전한 **I**에 닿지 않고 **iii**와 **vi**를 떠다니듯 지나가요. 그래서 완전히 쉬지 못하고, 요즘 사운드트랙 특유의 벅차고 그리운 느낌이 생겨요.","songs":["“Kimi wa Rock o Kikanai” – 아이묭 (J-pop, 후렴)","“Never Gonna Give You Up” – 릭 애스틀리 (후렴)","수많은 애니메이션 오프닝과 닌텐도 사운드트랙 (예: 마리오 카트 / 젤다)"]},{"id":"sus4-resolve","category":"pop","name":"걸림음의 해결 (sus4)","formula":"I – IV – Vsus4 – V – I","tag":"우아한 긴장","tagClass":"tag-sage","bars":["I","IV","Vsus4","V","I"],"whyItWorks":"**Vsus4**에서는 딸림화음의 장3도 음(G 코드의 **B**)을 잠깐 미루고 4음(**C**)을 대신 넣어요. 그러면 떠 있는 듯한 금속성 긴장이 생기고, 다음 박에서 작은 걸음 **C → B**로 진짜 딸림화음 **V**가 되었다가 **I**로 시원하게 풀려요.","songs":["“Crazy Little Thing Called Love” – 퀸","“Pinball Wizard” – 더 후"]},{"id":"deceptive","category":"epic","name":"거짓종지","formula":"I – IV – V – vi","tag":"감정의 반전","tagClass":"tag-lilac","bars":["I","IV","V","vi"],"whyItWorks":"**I – IV – V** 다음에 뇌는 풀어 주는 화음(**I**)이 나올 것을 100% 기대해요. 이끎음은 정말로 으뜸음 C로 풀려요. 그런데 그 아래에서 베이스가 **C**가 아니라 **A**를 놓아요(C 메이저 대신 A 마이너). 그래서 뜻밖에 생각에 잠기게 하는, 소름 돋는 순간이 생겨요.","songs":["“Hallelujah” – 레너드 코언 (‘the minor fall, the major lift…’ 부분)","“Livin’ on a Prayer” – 본 조비","수많은 영화 음악의 절정 (한스 짐머, 존 윌리엄스)"]},{"id":"mario-cadence","category":"epic","name":"‘마리오 종지’ (승리의 팡파르)","formula":"I – ♭VI – ♭VII – I","tag":"비디오 게임과 팡파르","tagClass":"tag-peach","bars":["I","bVI","bVII","I"],"whyItWorks":"여기서는 **♭VI(A♭ 메이저)**와 **♭VII(B♭ 메이저)**, 단조 세계의 힘찬 메이저 코드 두 개가 갑자기 나타나요. 베이스가 온음씩 씩씩하게 올라가면(**A♭ → B♭ → C**) 승리와 모험, 스테이지 클리어의 벅찬 느낌이 바로 생겨요!","songs":["“슈퍼 마리오브라더스” – 스테이지 클리어 팡파르 (닌텐도)","“With a Little Help from My Friends” – 비틀스 / 조 코커 (끝부분)","“P.S. I Love You” – 비틀스, 고전적인 록 아웃트로"]},{"id":"mixolydian-rock","category":"epic","name":"스타디움 록 진행 (믹솔리디안)","formula":"I – ♭VII – IV – I","tag":"록과 그루브","tagClass":"tag-sage","bars":["I","bVII","IV","I"],"whyItWorks":"뾰족한 이끎음도, 뻣뻣한 교과서식 끝맺음도 없어요. **♭VII(B♭ 메이저, 이끎음 B 대신 B♭)** 덕분에 C 메이저가 흙냄새 나는 반항적인 록의 성격을 얻어요(믹솔리디안 음계). **I**에서 느긋하게 온음 아래 **♭VII**로 떨어지고, **IV**를 거쳐 묵직하게 집으로 굴러가요.","songs":["“Sweet Child o’ Mine” – 건스 앤 로지스","“Sympathy for the Devil” – 롤링 스톤스","“Hey Jude” – 비틀스 (후렴 아웃트로)","“Royals” – 로드"]},{"id":"andalusian","category":"epic","name":"안달루시아 종지","formula":"vi – V – IV – III7","tag":"플라멩코와 극적인 감정","tagClass":"tag-peach","bars":["vi","V","IV","III7"],"whyItWorks":"수백 년 동안 열정과 극적인 감정의 상징이었어요. 베이스가 멈추지 않고 한 음씩 내려가요(**A → G → F → E**). 그러다 불같은 메이저 코드 **E7(III7)**이 고개를 확 들게 하고 처음부터 다시 돌게 해요.","songs":["“Hit the Road Jack” – 레이 찰스","“Smooth Criminal” – 마이클 잭슨","“Sultans of Swing” – 다이어 스트레이츠 (벌스)"]},{"id":"jazz251","category":"jazz","name":"재즈의 투-파이브-원 (ii–V–I)","formula":"ii – V7 – I – I","tag":"재즈와 그루브","tagClass":"tag-sage","bars":["ii","V7","I","I"],"whyItWorks":"재즈와 소울에서는 부드러운 2도 화음(**ii**, 다장조에서는 Dm)이 보통의 IV를 자주 대신해요. **ii**에서 **V7**, **I**으로 갈 때마다 베이스가 완전5도씩 내려가요(D → G → C). 서양 음악에서 가장 자연스러운 중력의 움직임이에요.","songs":["“Sunday Morning” – 마룬 5 (노래 전체가 거의 ii – V7 – I뿐이에요!)","“Autumn Leaves” (고엽) – 재즈 스탠더드","“Fly Me to the Moon” – 프랭크 시나트라"]},{"id":"jazz1625","category":"jazz","name":"스윙의 표준 (I–vi–ii–V)","formula":"Imaj7 – vi – ii – V7 – Imaj7","tag":"스윙과 스탠더드","tagClass":"tag-lilac","bars":["Imaj7","vi","ii","V7","Imaj7"],"whyItWorks":"50년대 진행의 어른스러운 재즈 자매예요. **Imaj7(Cmaj7)**의 장7도 음이 집을 은은한 윤기로 꾸며 주고, 그다음 **vi → ii → V7**이 5도권을 따라 매끄럽게 마디를 넘어가요.","songs":["“I Got Rhythm” – 조지 거슈윈 (리듬 체인지)","“Blue Moon” – 리처드 로저스","“Heart and Soul” – 호기 카마이클"]},{"id":"tritonesub","category":"jazz","name":"트라이톤 대리","formula":"ii – ♭II7 – I – I","tag":"재즈의 비밀 무기","tagClass":"tag-peach","bars":["ii","bII7","I","I"],"whyItWorks":"C 키에서 **G7(V7)** 대신 왜 **D♭7(♭II7)**을 써도 될까요? 두 코드 안에 똑같은 **트라이톤(F와 B / C♭)**이 들어 있기 때문이에요! 게다가 베이스가 반음씩 매끄럽게 내려가요: **D → D♭ → C**.","songs":["“The Girl from Ipanema” – 안토니우 카를루스 조빙","로파이 힙합, 네오 소울, 가스펠의 전형적인 끝맺음"]},{"id":"blues12","category":"jazz","name":"블루스 진행 (도미넌트 블루스)","formula":"I7 – IV7 – I7 – V7 – IV7 – I7","tag":"블루스와 로큰롤","tagClass":"tag-peach","bars":["I7","IV7","I7","V7","IV7","I7"],"whyItWorks":"고전 화성학에서는 주로 V에 단7도 음이 붙어요(**V7**). 블루스는 이 규칙을 던져 버리고 기본 화음 세 개 모두(**I7, IV7, V7**)에 장3도와 단7도의 거칠고 흙냄새 나는 부딪침을 줘요. 바로 거기서 흉내 낼 수 없는 블루스의 느낌이 태어나요.","songs":["“Johnny B. Goode” – 척 베리","“Hound Dog” – 엘비스 프레슬리","“Sweet Home Chicago” – 로버트 존슨 / 블루스 브라더스"]}];
const CHORDS_ENCYCLOPEDIA_KO = [{"id":"maj","family":"triad","tagClass":"tag-peach","badge":"3화음 • 레벨 1","formula":"1 – 3 – 5","name":"장3화음, 메이저 (C / Cmaj)","notesC":"C · E · G","structure":"장3도 (반음 4개) + 단3도 (반음 3개)","character":"밝고 안정되고 열려 있고 편안해요. 음들이 한 음의 첫 배음(4:5:6)에서 바로 나오기 때문에 음향으로 가장 균형 잡힌 3화음이에요.","usage":"거의 모든 장조 곡의 집이자 마지막 화음(으뜸화음 I), 환한 후렴, 찬가, 민요.","offsets":[0,4,7],"bassMidi":48},{"id":"min","family":"triad","tagClass":"tag-peach","badge":"3화음 • 레벨 1","formula":"1 – ♭3 – 5","name":"단3화음, 마이너 (Cm / Cmin)","notesC":"C · E♭ · G","structure":"단3도 (반음 3개) + 장3도 (반음 4개)","character":"따뜻하고 생각에 잠긴 듯하며, 부드럽게 애틋하거나 진지해요. 3음이 반음만 낮아져도 분위기 전체가 달라져요.","usage":"단조 곡의 으뜸화음(i), 수많은 팝 발라드의 감성적인 6도 화음(vi).","offsets":[0,3,7],"bassMidi":48},{"id":"dim","family":"triad","tagClass":"tag-peach","badge":"3화음 • 레벨 1","formula":"1 – ♭3 – ♭5","name":"감3화음, 디미니쉬드 (C° / Cdim)","notesC":"C · E♭ · G♭","structure":"단3도 (반음 3개) + 단3도 (반음 3개)","character":"좁고 팽팽하고 불안하고 신비로워요. 근음과 ♭5 사이에 긴장 가득한 트라이톤(반음 6개)이 생겨서 해결을 몹시 바라요.","usage":"장조의 7도 화음(vii°)과 단조의 2도 화음(ii°), 극적인 경과 화음.","offsets":[0,3,6],"bassMidi":48},{"id":"aug","family":"triad","tagClass":"tag-peach","badge":"3화음 • 레벨 1","formula":"1 – 3 – ♯5","name":"증3화음, 오그먼티드 (C+ / Caug)","notesC":"C · E · G♯","structure":"장3도 (반음 4개) + 장3도 (반음 4개)","character":"떠 있는 듯 꿈같고 초현실적이며 조금 으스스해요. 간격이 모두 똑같아서(옥타브를 대칭으로 3등분) 귀가 잠깐 발 디딜 곳을 잃어요.","usage":"반음씩 올라가는 연결(예: C → C+ → C6 → C7), 비틀스의 발라드(“Oh! Darling”), 영화 음악, 꿈 장면.","offsets":[0,4,8],"bassMidi":48},{"id":"sus4","family":"sus","tagClass":"tag-sage","badge":"서스펜디드 • 레벨 2","formula":"1 – 4 – 5","name":"서스펜디드 4, sus4 (Csus4 / Csus)","notesC":"C · F · G","structure":"완전4도 (반음 5개) + 장2도 (반음 2개)","character":"열려 있고 기대에 차 있으며 떠 있는 듯해요. 3음이 없고 4음이 그 자리를 대신해서(걸림음) 장조도 단조도 아니에요.","usage":"고전적으로는 장3도 음으로 돌아가려고 해요(Csus4 → C). 록 리프(더 후 “Pinball Wizard”), 워십, 포크, 엄숙한 끝맺음에서 유명해요.","offsets":[0,5,7],"bassMidi":48},{"id":"sus2","family":"sus","tagClass":"tag-sage","badge":"서스펜디드 • 레벨 3","formula":"1 – 2 – 5","name":"서스펜디드 2, sus2 (Csus2)","notesC":"C · D · G","structure":"장2도 (반음 2개) + 완전4도 (반음 5개)","character":"시원하고 넓고 맑고 현대적이에요. sus4보다 더 열려 있고 덜 끌려가요. 노래와 멜로디가 놓일 자리가 넉넉해요.","usage":"어쿠스틱 팝, 인디, 앰비언트, 기타 아르페지오(더 폴리스, 콜드플레이, 톰 페티 “Free Fallin’”).","offsets":[0,2,7],"bassMidi":48},{"id":"5","family":"sus","tagClass":"tag-sage","badge":"실전의 색 • 두 음","formula":"1 – 5 (– 8)","name":"파워 코드 (C5)","notesC":"C · G (· C)","structure":"완전5도 (반음 7개), 일부러 3음 없이","character":"힘차고 거칠고 직접적이며 장조도 단조도 아니에요. 3음이 함께 울리지 않아서 기타를 심하게 디스토션해도 배음이 뭉개지지 않고 섞여요.","usage":"록, 펑크, 메탈의 뼈대예요. 손 모양 하나로 지판 전체를 옮겨 다닐 수 있어요.","offsets":[0,7,12],"bassMidi":48},{"id":"6","family":"sus","tagClass":"tag-sage","badge":"실전의 색 • 네 음","formula":"1 – 3 – 5 – 6","name":"메이저 6 (C6, 부가6화음)","notesC":"C · E · G · A","structure":"장3화음 + 장6도 (반음 9개)","character":"햇살 같고 매력적이며 추억에 젖은 듯 편안해요. 7음의 부딪침이 없는 따뜻한 빈티지 미소 같아요. (Am7과 같은 음이에요!)","usage":"스윙, 비틀스의 끝맺음(“She Loves You”), 하와이안 기타, 샹송, 그리고 으뜸화음에서 maj7을 대신하는 부드러운 선택.","offsets":[0,4,7,9],"bassMidi":48},{"id":"m6","family":"sus","tagClass":"tag-sage","badge":"실전의 색 • 네 음","formula":"1 – ♭3 – 5 – 6","name":"마이너 6 (Cm6)","notesC":"C · E♭ · G · A","structure":"단3화음 + 장6도 (반음 9개)","character":"쌉싸름하고 우아하고 조금 신비로워요. 장6도 음이 단화음을 밝혀 주고, 단3도 음과 6음 사이에 트라이톤이 있어요. (Aø7과 같은 음이에요!)","usage":"딸림화음 앞의 부가6화음을 지닌 마이너 버금딸림화음, 재즈와 보사노바의 마이너 으뜸화음, 영화와 추리물 음악.","offsets":[0,3,7,9],"bassMidi":48},{"id":"add9","family":"sus","tagClass":"tag-sage","badge":"실전의 색 • 네 음","formula":"1 – 3 – 5 – 9","name":"메이저 add9 (Cadd9)","notesC":"C · E · G · D","structure":"장3화음 + 장9도 (반음 14개), 7음 없이","character":"반짝이고 신선하고 감성적이고 현대적이에요. sus2와 달리 따뜻한 장3도 음이 남아 있고, maj9와 달리 재즈다운 7음이 없어요.","usage":"팝과 싱어송라이터 음악에서 가장 사랑받는 코드 가운데 하나(오아시스 “Wonderwall”, 그린 데이, 어쿠스틱 발라드).","offsets":[0,4,7,14],"bassMidi":48},{"id":"7","family":"seventh","tagClass":"tag-lilac","badge":"7화음 • 레벨 2","formula":"1 – 3 – 5 – ♭7","name":"딸림7화음, 도미넌트 7 (C7)","notesC":"C · E · G · B♭","structure":"장3화음 + 단7도 (반음 10개)","character":"힘차고 블루스답고 앞으로 밀고 가요. 장3도 음(E)과 단7도 음(B♭) 사이의 트라이톤이 자석처럼 으뜸화음(F)으로 끌어당겨요.","usage":"서양 화성의 엔진인 5도 화음(V7 → I). 블루스에서는 I7, IV7, V7 세 곳 모두에서 흙냄새 나는 바탕색이 돼요.","offsets":[0,4,7,10],"bassMidi":48},{"id":"maj7","family":"seventh","tagClass":"tag-lilac","badge":"7화음 • 레벨 2","formula":"1 – 3 – 5 – 7","name":"메이저 7 (Cmaj7 / CΔ7)","notesC":"C · E · G · B","structure":"장3화음 + 장7도 (반음 11개)","character":"비단 같고 꿈같고 고급스럽고 따뜻하게 떠 있어요. 장7도와 옥타브의 부드러운 부딪침이 장화음에 바로 깊이와 우아함을 줘요.","usage":"보사노바, 네오 소울, 로파이 비트, 재즈 발라드, 그리고 고급스러운 으뜸화음이나 버금딸림화음(Imaj7, IVmaj7).","offsets":[0,4,7,11],"bassMidi":48},{"id":"m7","family":"seventh","tagClass":"tag-lilac","badge":"7화음 • 레벨 2","formula":"1 – ♭3 – 5 – ♭7","name":"마이너 7 (Cm7 / Cmin7)","notesC":"C · E♭ · G · B♭","structure":"단3화음 + 단7도 (반음 10개)","character":"벨벳 같고 느긋하고 멋스럽고 부드러워요. 단7도 음이 단화음의 무게를 덜어 내고 둥글고 유연하게 만들어요.","usage":"펑크(funk), R&B, 소울, 로파이 어디에나 있고, 재즈 진행 ii7 – V7 – Imaj7의 대표적인 첫 코드예요.","offsets":[0,3,7,10],"bassMidi":48},{"id":"m7b5","family":"seventh","tagClass":"tag-lilac","badge":"7화음 • 레벨 3","formula":"1 – ♭3 – ♭5 – ♭7","name":"하프 디미니쉬드 7 (Cm7♭5 / Cø7)","notesC":"C · E♭ · G♭ · B♭","structure":"감3화음 + 단7도 (반음 10개)","character":"달콤쌉싸름하고 그립고 생각에 잠긴 듯하며 고급스럽게 어두워요. 디미니쉬드 7만큼 뾰족하지 않고, 따뜻한 가을 같은 긴장이 가득해요.","usage":"단조 진행의 중심이 되는 2도 화음(iiø7 – V7 – i). “Autumn Leaves”, 샹송, 영화 발라드로 유명해요.","offsets":[0,3,6,10],"bassMidi":48},{"id":"dim7","family":"seventh","tagClass":"tag-lilac","badge":"7화음 • 레벨 3","formula":"1 – ♭3 – ♭5 – ♭♭7","name":"감7화음, 디미니쉬드 7 (C°7 / Cdim7)","notesC":"C · E♭ · G♭ · B♭♭ (A)","structure":"단3도 3개를 쌓아서 (반음 3 + 3 + 3개)","character":"몹시 극적이고 날카롭고 연극 같아요. 트라이톤이 두 개나 서로 얽혀 있어요. 완전히 대칭이라서 네 음 모두 근음이 될 수 있어요!","usage":"고전 음악과 무성 영화에서 긴장을 높이고, 반음계 경과 화음(예: C → C♯°7 → Dm7)이나 자유로운 조바꿈의 만능 카드로 쓰여요.","offsets":[0,3,6,9],"bassMidi":48},{"id":"mMaj7","family":"seventh","tagClass":"tag-lilac","badge":"7화음 • 레벨 3","formula":"1 – ♭3 – 5 – 7","name":"마이너 메이저 7 (Cm(maj7))","notesC":"C · E♭ · G · B","structure":"단3화음 + 장7도 (반음 11개)","character":"신비롭고 영화 같고 긴장이 가득하며 조금 수상해요. 위쪽 세 음(E♭–G–B)에 증3화음이 숨어 있어요!","usage":"유명한 ‘제임스 본드’와 누아르 영화의 마지막 코드, 그리고 반음씩 움직이는 단조 선율(“Stairway to Heaven”, “My Funny Valentine”)의 특징적인 소리.","offsets":[0,3,7,11],"bassMidi":48},{"id":"maj9","family":"extended","tagClass":"tag-peach","badge":"재즈와 확장 • 레벨 4","formula":"1 – 3 – 5 – 7 – 9","name":"메이저 9 (Cmaj9)","notesC":"C · E · G · B · D","structure":"메이저 7 + 장9도 (반음 14개)","character":"풍성하고 반짝이고 떠 있는 듯 호화로워요. 따뜻한 C의 바탕 위에서 완전한 G 메이저 3화음(G–B–D)이 함께 울려요.","usage":"네오 소울, 퓨전, 스무드 재즈, R&B, 그리고 현대적인 편곡에서 넓게 빛나는 마지막 코드.","offsets":[0,4,7,11,14],"bassMidi":48},{"id":"7b9","family":"extended","tagClass":"tag-peach","badge":"재즈와 확장 • 레벨 4","formula":"1 – 3 – 5 – ♭7 – ♭9","name":"도미넌트 7♭9 (C7♭9)","notesC":"C · E · G · B♭ · D♭","structure":"딸림7화음 + 단9도 (반음 13개)","character":"불같고 극적이며 이국의 향신료 같고, 해결을 몹시 바라요. 근음 C 위에 완전한 감7화음(E–G–B♭–D♭)이 있어요!","usage":"마이너 코드 앞에 오는 재즈와 플라멩코의 대표적인 딸림화음(V7♭9 → i). 거부할 수 없이 목적지로 끌고 가요.","offsets":[0,4,7,10,13],"bassMidi":48},{"id":"7s9","family":"extended","tagClass":"tag-peach","badge":"재즈와 확장 • 레벨 4","formula":"1 – 3 – 5 – ♭7 – ♯9","name":"도미넌트 7♯9 • ‘헨드릭스 코드’ (C7♯9)","notesC":"C · E · G · B♭ · D♯","structure":"딸림7화음 + 증9도 (반음 15개)","character":"거칠고 펑키하고 매섭고 짜릿해요! 아래의 장3도 음(E)과 위의 ♯9(단3도 음 E♭처럼 들려요)가 부딪쳐서 장화음과 단화음이 한꺼번에 울리는 듯해요.","usage":"지미 헨드릭스(“Purple Haze”)가 불멸로 만든 코드. 펑크(funk), 블루스 록, 소울, 현대 재즈의 도미넌트에 쓰여요.","offsets":[0,4,7,10,15],"bassMidi":48}];
const CHORDS_REFERENCE_COPY_KO = {"sec1Tag":"1. 기본 원리","sec1Chip":"3도 쌓기","sec1Title":"화음이란 무엇이고, 어떻게 만들까요?","sec1Lead":"A <strong>chord</strong> needs at least <strong>three different notes</strong>, sounding together or in quick succession (<em>arpeggio</em>). The classic recipe is to stack <strong>thirds</strong>: take a note of the scale, skip the next one, add the one after that.","sec1Captions":{"maj":"<strong>Major 3rd below, minor 3rd above.</strong> The outer notes form a perfect 5th of 7 semitones (ST): bright, clear and stable.","min":"<strong>Minor 3rd below, major 3rd above.</strong> Only the middle note sits one semitone lower than in major. The 5th stays perfect, yet the sound turns warm and reflective.","dim":"<strong>Two minor 3rds.</strong> The outer notes are only 6 semitones apart, a tritone: tight, tense and restless.","aug":"<strong>Two major 3rds.</strong> The 5th grows to 8 semitones. Both steps are the same size, so the sound floats without firm ground."},"sec1After":"One more third on top turns the triad into a <strong>seventh chord</strong> (<code>7</code>).","sec1BtnBuild":"▶ Note by Note","sec1BtnCompare":"▶ 바로 비교: 장화음 ↔ 단화음","lexTag":"2. 코드 사전","lexChip":"들어 볼 수 있는 19종류","lexTitle":"중요한 코드 종류를 한눈에","lexIntro":"Tap a symbol to hear the chord and see which notes it needs above <code>C</code>.","filterTriad":"3화음","filterSus":"sus와 색","filterSeventh":"7화음","filterExtended":"재즈와 텐션","lblStructure":"구조:","lblCharacter":"소리의 성격:","lblUsage":"쓰임새와 듣기 요령:","btnBlock":"▶ 블록 코드","btnArpUp":"▶ 아르페지오 ↗","btnArpDown":"▶ 아르페지오 ↘","sec3Tag":"3. 자리바꿈과 슬래시 코드","sec3Chip":"베이스: 1 • 3 • 5 • 7","sec3Title":"가장 낮은 음이 화음의 성격을 바꾸는 까닭","sec3Lead":"A chord keeps its name even when its notes trade places. How settled it feels depends on the <strong>lowest note</strong>.","sec3Captions":["<strong>Root in the bass.</strong> As stable and grounded as it gets, ideal for openings and endings.","<strong>3rd in the bass</strong> (figured bass <code>6</code>). The root has moved to the top. Lighter and more fluid, it links neighboring chords smoothly.","<strong>5th in the bass</strong> (figured bass <code>6/4</code>). Suspended and expectant, before the dominant it often sets up the final cadence.","<strong>7th in the bass</strong>, possible only with seventh chords (figured bass <code>2</code>). It pulls one step down into the 3rd of the target chord: <code>G7/F → C/E</code>."],"sec3WalkTitle":"Inversions turn the bass into a line","sec3Slash":"<strong>Reading slash chords:</strong> the chord is left of the slash, the lowest note right of it. <code>C/E</code> is an inversion. In <code>F/G</code> the bass is not part of the chord, which creates the floating pop sound <code>G9sus4</code>.","sec3BtnWalkdown":"▶ 걸어 내려가는 베이스 (C – G/B – Am – C/G – F)","sec4Tag":"4. 음계에서 나오는 화음","sec4Chip":"음계 → 화음","sec4Title":"한 조에 저절로 들어 있는 화음","sec4Lead":"Stack two thirds on every degree of a scale using <em>only its own notes</em> and a fixed pattern appears. It is <strong>the same in every major key</strong>, and likewise in every natural minor key. Uppercase numerals mean major, lowercase minor, ° diminished.","sec4KeyMajor":"C major","sec4KeyMinor":"A minor (natural)","sec4Quality":{"major":"major triad,","minor":"minor triad,","dim":"diminished triad,"},"sec4Seventh":"with the 7th","sec4MajorNote":"Two steps of the scale are only a semitone wide: E–F and B–C. That is why the lower third is sometimes major, sometimes minor.","sec4MinorNote":"The same keys as C major, starting from degree vi. In minor, v is often replaced by E major or E7: its G♯ leads back to the root as the leading tone.","sec4MajorDegrees":[{"roman":"I","name":"C","sub":"Cmaj7 • 장","cls":"is-major","seq":"48:60,64,67"},{"roman":"ii","name":"Dm","sub":"Dm7 • 단","cls":"is-minor","seq":"50:62,65,69"},{"roman":"iii","name":"Em","sub":"Em7 • 단","cls":"is-minor","seq":"52:64,67,71"},{"roman":"IV","name":"F","sub":"Fmaj7 • 장","cls":"is-major","seq":"53:65,69,72"},{"roman":"V","name":"G","sub":"G7 • 장","cls":"is-major","seq":"55:67,71,74"},{"roman":"vi","name":"Am","sub":"Am7 • 단","cls":"is-minor","seq":"57:69,72,76"},{"roman":"vii°","name":"B°","sub":"Bm7♭5 • 감","cls":"is-dim","seq":"59:71,74,77"}],"sec4MinorDegrees":[{"roman":"i","name":"Am","sub":"Am7 • 단","cls":"is-minor","seq":"45:57,60,64"},{"roman":"ii°","name":"B°","sub":"Bm7♭5 • 감","cls":"is-dim","seq":"47:59,62,65"},{"roman":"III","name":"C","sub":"Cmaj7 • 장","cls":"is-major","seq":"48:60,64,67"},{"roman":"iv","name":"Dm","sub":"Dm7 • 단","cls":"is-minor","seq":"50:62,65,69"},{"roman":"v","name":"Em","sub":"Em7 (흔히 E7)","cls":"is-minor","seq":"52:64,67,71"},{"roman":"VI","name":"F","sub":"Fmaj7 • 장","cls":"is-major","seq":"53:65,69,72"},{"roman":"VII","name":"G","sub":"G7 • 장","cls":"is-major","seq":"55:67,71,74"}],"sec4BtnMajScale":"▶ 다장조의 일곱 화음 (I → vii° → I)","sec4BtnMinScale":"▶ 가단조의 일곱 화음 (i → VII → i)","sec5Tag":"5. 텐션, 보이싱, 성부 진행","sec5Chip":"9 • 11 • 13과 성부 진행","sec5Title":"기본 코드에서 고급스러운 소리로","sec5ExtTitle":"9, 11 and 13: counting past the octave","sec5ExtText":"Keep counting past the octave (<code>8</code>) and you meet 2, 4 and 6 again as the <strong>9th</strong>, <strong>11th</strong> and <strong>13th</strong>. Up there they hardly clash with the root and add color instead.","sec5ExtLow":"low","sec5ExtHigh":"above","sec5MixTitle":"sus2, add9, 9 or maj9?","sec5MixText":"<code>sus2</code> replaces the 3rd, <code>add9</code> keeps it. With a 7th, its size decides: <code>C9</code> has the minor one, <code>Cmaj9</code> the major one. Tap a symbol to hear it.","sec5Guide":"<strong>Guide tones:</strong> the 3rd and 7th define almost the entire character of a seventh chord. Full voicings can leave out the perfect 5th, because it already rings in the overtones of the root.","sec5VoiceTitle":"Voice leading: short steps instead of leaps","sec5VoiceAria":"Voice leading","sec5VoiceJumpy":"Root positions only","sec5VoiceSmooth":"Short steps","sec5JumpyCaption":"The whole hand jumps: together the three voices travel {n} semitones.","sec5SmoothCaption":"The same chords: <strong>shared notes stay put</strong> (wide lines) and the others move to the nearest note. Together that is only {n} semitones, and the progression sounds calm and singable.","sec6Tag":"6. 코드 기호 쪽지","sec6Chip":"기호 읽기","sec6Title":"전 세계 코드 기호를 자신 있게 읽기","sec6Intro":"The same chord is often written in several ways. The most common ones at a glance:","sec6Rows":[{"code":"C","meaning":"장3화음 (1–3–5)"},{"code":"Cm · Cmin · C-","meaning":"단3화음 (1–♭3–5)"},{"code":"C7","meaning":"딸림7화음 (장화음 + 단7도: 1–3–5–♭7)"},{"code":"Cmaj7 · CΔ · CΔ7 · CM7","meaning":"메이저 7 (장화음 + 장7도: 1–3–5–7)"},{"code":"Cm7 · C-7","meaning":"마이너 7 (단화음 + 단7도: 1–♭3–5–♭7)"},{"code":"C° · Cdim / C°7","meaning":"감3화음 / 감7화음"},{"code":"Cø7 · Cm7♭5","meaning":"하프 디미니쉬드 7 (1–♭3–♭5–♭7)"},{"code":"C+ · Caug · C(♯5)","meaning":"증3화음 (1–3–♯5)"},{"code":"Csus4 (Csus) · Csus2","meaning":"서스펜디드: 3음 대신 4음이나 2음"},{"code":"Cadd9 · C6 · C/E","meaning":"9음 추가 (7음 없음) · 메이저 6 · 베이스 E의 슬래시 코드"}],"sec6Note":"<strong>Capital or lowercase M?</strong> <code>CM7</code> means <em>Major 7</em>, <code>Cm7</code> means <em>Minor 7</em>. In German and Central European charts, international <code>B</code> is usually written <code>H</code>, and <code>B♭</code> is written <code>B</code>. Choose your naming style in Settings.","sec7Tag":"7. 음감 훈련 나침반","sec7Chip":"4단계 방법","sec7Title":"음감 훈련에서 코드를 확실히 알아듣는 방법","sec7Steps":["<strong>1. Core color:</strong> Does the chord sound bright (major), warm (minor), open (sus2/sus4) or tense (diminished/augmented)?","<strong>2. Fifth:</strong> Is it sturdy (perfect), narrow (♭5: diminished, half-diminished) or stretched (♯5: augmented)?","<strong>3. Seventh:</strong> Do you hear a fine shimmer (<code>maj7</code>), a forward pull (<code>7</code>) or a soft, round sound (<code>m7</code>)?","<strong>4. Inversion:</strong> Hum the lowest note. Does it feel like solid ground (<code>1</code>), a light 3rd (<code>3</code>) or a floating 5th (<code>5</code>)?"],"sec7JumpIntervals":"음정으로 가기 →","sec7JumpCadences":"화음 진행과 화성으로 가기 →","sec7JumpCircle":"5도권으로 가기 →","sec7JumpArranging":"편곡으로 가기 →"};
const PRODUCTION_REFERENCE_COPY_KO = {"sec1Tag":"1. 주파수 지도","sec1Chip":"63 Hz → 12 kHz","sec1Title":"주파수 스펙트럼: 악기마다 사는 곳","sec1Lead":"우리 귀는 대략 <strong>20 Hz에서 20 kHz</strong>까지 들어요. 하지만 음높이와 주파수는 <strong>로그 척도로, 옥타브 단위로</strong> 느껴요. 주파수가 두 배가 될 때마다(예: <code>125 Hz → 250 Hz → 500 Hz → 1 kHz</code>) 똑같은 크기의 한 걸음으로 들려요. 그래서 EQ 연습에서는 <strong>핑크 노이즈</strong>를 써요. 옥타브마다 꼭 같은 에너지가 들어 있거든요. 대역을 눌러 노이즈에서 키운 소리나 순수한 기준음을 들어 보세요:","btnEqAb":"▶ EQ A/B","btnTone":"▶ 음","bands":[{"hz":63,"title":"63 Hz • 서브 베이스","range":"20 – 80 Hz","desc":"들린다기보다 몸으로 느껴져요. 킥의 깊은 바탕, 808 서브, 극장의 묵직함이에요. 지나치면 헤드룸을 바로 다 잡아먹고 작은 스피커에서는 웅웅거려요."},{"hz":125,"title":"125 Hz • 베이스와 힘","range":"80 – 180 Hz","desc":"베이스 기타, 킥의 몸통, 낮은 남자 목소리의 따뜻함과 몸에 와닿는 힘이에요. 바탕이 든든한지 벙벙한지가 여기서 정해져요."},{"hz":250,"title":"250 Hz • 풍성함 / 뭉개짐","range":"180 – 350 Hz","desc":"기타, 피아노, 노래의 몸통이에요. 하지만 트랙이 너무 많이 쌓이면 가장 흔한 <strong>뭉개짐 구역</strong>이 돼요. 살짝 줄이면 바로 정리돼요."},{"hz":500,"title":"500 Hz • 나무와 상자","range":"350 – 750 Hz","desc":"어쿠스틱 악기의 나무 같은 따뜻함이에요. 지나치면 믹스가 바로 텅 비고 먹먹하게, ‘종이 상자 속에서 나는 것처럼’ 들려요."},{"hz":1000,"title":"1 kHz • 중심과 코","range":"750 Hz – 1.5 kHz","desc":"거의 모든 멜로디의 중심이에요. 아주 작은 휴대폰 스피커에서도 잘 들려요. 지나치면 금방 콧소리나 꽥꽥거리는 소리가 돼요."},{"hz":2000,"title":"2 kHz • 존재감과 어택","range":"1.5 – 3 kHz","desc":"말의 또렷함, 피크가 닿는 소리, 스네어의 딱 하는 소리, 뚫고 나오는 힘이에요. 사람의 귀는 이 영역에 특히 예민해요."},{"hz":4000,"title":"4 kHz • 직접감과 날카로움","range":"3 – 5.5 kHz","desc":"자음, 기타의 날, ‘바로 코앞’의 가까움이에요. 조심해서 쓰세요. 지나치면 귀가 금방 지쳐요."},{"hz":8000,"title":"8 kHz • 선명함과 윤기","range":"6 – 10 kHz","desc":"날카로운 ‘ㅅ’ 소리(6–7 kHz 부근의 치찰음), 심벌의 반짝임, 어쿠스틱 기타와 노래의 신선한 스튜디오 윤기예요."},{"hz":12000,"title":"12 kHz • 공기감 (에어)","range":"10 – 16 kHz","desc":"믹스 전체 위에 열려 있는 비단 같은 ‘에어’예요. 날카롭지 않으면서 막 창문을 연 것 같아요."}],"sec2Tag":"2. 이퀄라이저(EQ) 이해하기","sec2Chip":"필터 • Q값 • 컷과 부스트","sec2Title":"필터 모양 4가지와 ‘먼저 정리하고 그다음 색칠하기’","sec2Lead":"<strong>이퀄라이저</strong>는 간단히 말해 주파수 영역마다 있는 섬세한 음량 조절기예요. 기본 모양 네 가지를 알면 무엇을 바꿨는지 바로 골라 들을 수 있어요:","sec2Items":["<strong>로우컷 (하이패스 필터):</strong> 정한 주파수보다 낮은 것을 모두 잘라 내요. 믹스에서 가장 중요한 정리 필터예요. 노래, 기타, 현악기, 심벌에서 만지는 소리, 발소리, 쓸데없는 저음을 없애요.","<strong>하이컷 (로우패스 필터):</strong> 정한 주파수보다 높은 것을 모두 줄여요. 쏘는 트랙을 부드럽게 하거나 배경 패드를 은은하게 뒤로 보내요.","<strong>벨 필터와 Q값:</strong> 고른 주파수 둘레를 키우거나 줄여요. <strong>Q값</strong>이 폭을 정해요. <em>작은 Q</em>(예: <code>0.7</code>)는 넓고 음악적으로, <em>큰 Q</em>(예: <code>4–6</code>)는 좁고 수술하듯 거슬리는 주파수 하나를 다뤄요.","<strong>로우 셸프와 하이 셸프:</strong> 저음 전체나 고음 전체를 완만한 고원처럼 고르게 키우거나 줄여요(예: 10 kHz부터 +2 dB ‘에어’ 셸프).","<strong>부스트보다 컷 먼저, 그리고 마스킹:</strong> 두 악기가 같은 영역을 두고 다툴 때(예: 80–120 Hz의 킥과 베이스)는 주인공을 끝없이 키우기보다 조연을 살짝 <em>줄이는</em> 쪽이 거의 언제나 더 깨끗해요."],"sec2BtnLowcut":"▶ A/B: 로우컷 (380 Hz)","sec2BtnHighcut":"▶ A/B: 하이컷 (1.15 kHz)","sec2BtnWideQ":"▶ A/B: 넓은 Q (0.75)","sec2BtnNarrowQ":"▶ A/B: 좁은 Q (4.6)","sec2BtnCutMid":"▶ A/B: 중음 컷 (500 Hz에서 −11 dB)","sec3Tag":"3. 스테레오 이미지와 패닝","sec3Chip":"왼쪽 • 가운데 • 오른쪽","sec3Title":"믹스가 흩어지지 않게 폭 만들기","sec3Lead":"<strong>패닝</strong>으로 악기를 맨 왼쪽(<code>L 100%</code>), 가운데(<code>C 0%</code>), 맨 오른쪽(<code>R 100%</code>) 사이에 놓아요. 헤드폰이나 스피커 두 개로 들으면 차이가 가장 잘 들려요:","sec3LeftTitle":"가운데(센터)에 놓을 것","sec3LeftText":"<strong>킥, 베이스, 스네어, 메인 보컬</strong>이 가운데의 든든한 축이에요. 낮은 주파수는 에너지가 커서, 왼쪽이나 오른쪽 끝에 놓으면 불안정하게 들리고 모노 장비에서는 힘을 잃어요.","sec3RightTitle":"왼쪽 &amp; 오른쪽에 놓아도 되는 것","sec3RightText":"<strong>반주 기타, 피아노/키보드, 코러스, 퍼커션, 대선율</strong>은 양옆에서 노래에 숨 쉴 자리를 줘요. 거울처럼 마주 보는 짝(예: 왼쪽 기타, 오른쪽 피아노)이 균형을 잡아요.","sec3Note":"<strong>모노에서도 괜찮은지 확인하기:</strong> 클럽 장비, 블루투스 스피커, 휴대폰은 왼쪽과 오른쪽을 흔히 <em>모노</em>로 합쳐요. 아주 넓은 효과가 모노에서 갑자기 텅 비거나 얇게 들리면 위상이 서로 지워지고 있는 거예요.","sec3BtnMono":"▶ 1. 좁은 모노 믹스 (모두 가운데)","sec3BtnStereo":"▶ 2. 넓은 스테레오 믹스 (기타 L · 피아노 R)","sec3BtnPanSweep":"▶ 3. 패닝 움직임 (왼쪽 → 가운데 → 오른쪽)","sec4Tag":"4. 깊이 만들기 (가까이와 멀리)","sec4Chip":"리버브 • 딜레이 • 직접음","sec4Title":"세 번째 차원: 앞에 서 있는 것과 뒤에 떠 있는 것","sec4Lead":"살아 있는 믹스에는 축이 세 개 있어요. <strong>높이</strong>(주파수), <strong>폭</strong>(패닝), <strong>깊이</strong>(앞 ↔ 뒤)예요. 뇌는 간단한 단서 세 가지로 거리를 재요:","sec4Steps":["<strong>1. 드라이와 리버브 (Dry/Wet):</strong> 직접 오는 드라이한 소리가 많을수록 연주자가 가까이 있는 것처럼 들려요. <em>리버브</em>가 많으면 소리가 바로 뒤로 물러나요.","<strong>2. 밝기 (고음의 줄어듦):</strong> 멀어지면 공기가 높은 주파수를 삼켜요. 고음이 많은 소리는 가깝게, 살짝 어두운 소리(하이컷)는 멀게 들려요.","<strong>3. 끝없는 리버브 대신 프리딜레이와 딜레이:</strong> 짧은 <em>프리딜레이</em>(잔향이 시작되기 전 20–50 ms)가 있으면 공간감이 있어도 노래가 또렷하게 앞에 서 있어요. 리듬에 맞춘 <em>딜레이</em>(메아리)는 긴 잔향보다 훨씬 덜 뭉개지면서 더 깊은 느낌을 줄 때가 많아요."],"sec4BtnDry":"▶ 가깝고 직접적으로 (드라이, 믹스 앞쪽)","sec4BtnWet":"▶ 멀고 부드럽게 (더 작게, 리버브 많이)","sec5Tag":"5. 다이내믹, 컴프레서, 헤드룸","sec5Chip":"Threshold • Ratio • Attack • Release","sec5Title":"음악을 납작하게 누르지 않고 크기 다스리기","sec5Lead":"<strong>다이내믹</strong>은 작은 부분과 큰 부분의 차이예요. <strong>컴프레서</strong>는 번개처럼 빠른 자동 음량 조절기 같아요. 튀는 큰 소리를 부드럽게 잡아서 작은 부분이 더 잘 들리게 해 줘요:","sec5Facts":[{"title":"스레숄드 (기준값)","text":"컴프레서가 작동하기 시작하는 크기예요(예: −18 dBFS). 그보다 작은 소리는 건드리지 않아요."},{"title":"레시오 (비율)","text":"기준값을 넘은 소리를 얼마나 세게 누를지 정해요. <code>2:1</code>은 부드럽고 <code>4:1</code>은 단단해요. <code>10:1</code>부터는 리미터라고 불러요."},{"title":"어택 (반응 시간)","text":"얼마나 빨리 잡는지예요. <em>빠르게</em>(1–5 ms) 하면 딱딱한 피크가 매끈해지고, <em>느리게</em>(20–40 ms) 하면 첫 어택(펀치)이 살아남아요."},{"title":"릴리스 (풀리는 시간)","text":"크기가 얼마나 빨리 원래대로 돌아오는지예요. 노래의 빠르기와 그루브에 맞출 때 가장 음악적이에요."}],"sec5Headroom":"<strong>헤드룸과 디지털 클리핑 (<code>0 dBFS</code>):</strong> 디지털 세계에서 <code>0 dBFS</code>는 단단한 천장이에요. 이를 넘으면 심하게 찌그러져요(클리핑). 믹싱할 때는 전체 합에 <code>6 dB</code>쯤 여유(헤드룸)를 두세요. 전체 크기는 마지막에 잘 맞춘 <strong>리미터</strong>로 안전하게 올려요.","sec6Tag":"6. 모니터링과 청력 보호","sec6Chip":"플레처–먼슨과 휴식","sec6Title":"작게 듣는 것이 귀와 믹스를 지켜 주는 까닭","sec6Steps":["<strong>크기의 함정 (등청감 곡선, 플레처–먼슨 / ISO 226):</strong> 소리가 커지면 사람의 귀는 저음과 고음을 저절로 더 크게 느껴요. 그래서 A/B 비교에서 ‘1 dB 더 큰’ 쪽이 거의 언제나 더 좋게 들려요. 비교할 때는 꼭 크기를 맞추세요!","<strong>작게도 들어 보기:</strong> 믹스를 잠깐 방 안에서 이야기하는 크기로 줄여 보세요. 노래, 스네어, 주선율이 여전히 또렷하면 균형이 맞는 거예요.","<strong>청력 보호와 휴식:</strong> 30–45분 집중해서 들으면 귀가 지나친 고음이나 저음에 익숙해져요. 진짜 고요한 5분만으로도 귀가 새로 맞춰져요. 그리고 오래도록 청력을 지켜 줘요."],"sec6JumpArticle":"글: 중음, 엣지, 에어 →","sec6JumpPhysics":"물리와 소리로 가기 →","sec6JumpArranging":"편곡으로 가기 →"};
const MELODY_REFERENCE_COPY_KO = {"sec1Tag":"1. 걸음, 도약, 윤곽","sec1Chip":"멜로디가 귀에 남는 까닭","sec1Title":"잊을 수 없는 멜로디는 무엇이 다를까요?","sec1Lead":"음악사에서 가장 힘 있는 멜로디는 힘들이지 않고 부를 수 있어요. 우연이 아니에요. <strong>차분한 걸음</strong>(2도)과, 감정의 느낌표처럼 꼭 필요한 곳에만 쓰는 <strong>도약</strong>이 단순한 균형을 이뤄요:","sec1LeftTitle":"걸음은 흐름을 이끌어요","sec1LeftText":"멜로디가 주로 한 음씩 움직이면(예: <code>도 – 레 – 미 – 파 – 솔</code>) 귀는 말 한마디처럼 편안하게 따라가요. 순차 진행은 친근하고 부르기 쉬운 느낌을 줘요.","sec1RightTitle":"도약은 절정을 만들어요","sec1RightText":"위로 크게 뛰면(4도, 5도, 6도, 옥타브) 갑자기 공간이 열리고 소름이 돋아요. 그다음 멜로디가 <strong>반대쪽으로 한 음씩</strong> 되돌아올 때 효과가 가장 커요.","sec1Contours":"<strong>대표적인 멜로디 윤곽 4가지:</strong> <em>아치</em>(절정까지 올라갔다가 차분히 내려와요. 가장 오래 사랑받는 모양이에요), <em>물결</em>(부드럽게 오르내려요), <em>오르막</em>(후렴을 향해 긴장을 쌓아요), <em>내리막</em>(한숨 쉬듯 편안해져요).","sec1BtnStepwise":"▶ 부르기 쉬운 아치형 멜로디 (걸음 + 꼭 필요한 도약)","sec1BtnJumpy":"▶ 비교: 큰 도약만 (어수선하고 외우기 어려워요)","sec2Tag":"2. 동기, 변주, 동형진행","sec2Chip":"세 음이 노래가 돼요","sec2Title":"조금씩 바꾸며 되풀이하기: 귀에 맴도는 멜로디의 비밀","sec2Lead":"<strong>동기(모티프)</strong>는 알아들을 수 있는 가장 작은 음악 생각이에요. 흔히 3~5개의 음에 귀에 잘 붙는 리듬이 있어요(베토벤 “운명” 교향곡의 전설적인 <em>따따따 딴–</em>을 떠올려 보세요). 좋은 멜로디는 두 마디마다 새 생각을 던지지 않고 <strong>동기 하나를 발전시켜요</strong>:","sec2Items":["<strong>그대로 되풀이하기:</strong> 귀는 다시 알아듣는 것을 좋아해요! 동기를 두 번 들려주면 바로 기억에 자리 잡아요.","<strong>동형진행 (한 음씩 옮기기):</strong> 같은 동기가 한 음 위나 아래로 옮겨 가요(예: <code>C–D–E</code> → <code>D–E–F</code> → <code>E–F–G</code>). 익숙함을 그대로 지키면서 앞으로 나아가는 힘이 생겨요.","<strong>리듬 바꾸기:</strong> 같은 음도 새 리듬(당김음, 점음표, 쉼표)을 만나면 바로 새롭게 들리면서도 한 식구로 남아요.","<strong>절정 (클라이맥스):</strong> 세 번째 시도에서 멜로디가 무늬를 벗어나 가장 높거나 가장 표현이 풍부한 음에 닿아요."],"sec2BtnSeq":"▶ 동기의 동형진행 (같은 모양이 위로)","sec2BtnVar":"▶ 동기 + 리듬 바꾸기 (같은 음, 새 그루브)","sec3Tag":"3. 프레이징과 묻고 답하기","sec3Chip":"앞 악구 • 뒤 악구 • 숨","sec3Title":"음악의 문장 부호: 쉼이 음만큼 중요한 까닭","sec3Lead":"쉼이 없는 멜로디는 마침표도 쉼표도 없는 글과 같아요. 멜로디는 대개 2마디나 4마디 <strong>프레이즈(악구)</strong>로 묶이고, 대화처럼 <strong>질문(앞 악구)</strong>과 <strong>대답(뒤 악구)</strong>으로 움직여요:","sec3Steps":["<strong>1. 음악의 질문 (반종지):</strong> 딸림화음의 긴장된 음에서 끝나요(<code>V</code>. 흔히 <code>레</code>나 <code>시</code>). 귀는 바로 “아직 뭔가 더 나와!” 하고 느껴요.","<strong>2. 숨 쉴 자리 (쉼):</strong> 잠깐의 고요가 질문을 살려 주고, 목소리에 숨을 주고, 반주의 작은 필인이 들어갈 자리를 열어 줘요.","<strong>3. 음악의 대답 (정격종지):</strong> 질문의 처음을 이어받지만, 끝에서는 차분히 으뜸음(<code>I</code> / <code>도</code>)으로 돌아가요. ‘도착했다’는 느낌이에요."],"sec3BtnQuestion":"▶ 열린 질문 (V에서 팽팽하게 끝나요)","sec3BtnAnswer":"▶ 닫힌 대답 (I에 차분히 내려앉아요)","sec3BtnPeriod":"▶ 묻고 답하는 악절 전체","sec4Tag":"4. 코드톤과 긴장음","sec4Chip":"멜로디가 화성을 만날 때","sec4Title":"멜로디 음이 아래의 화음과 어떻게 부딪치고 풀릴까요?","sec4Lead":"화음마다 음계의 일곱 음은 전혀 다른 역할을 해요. 이 차이가 들리면 멜로디에 담긴 감정의 알맹이가 바로 보여요:","sec4Items":["<strong>코드톤 (<code>1, 3, 5</code>, 안정된 기준):</strong> 지금 울리는 화음에 바로 들어 있는 음이에요. 멜로디가 여기에 내려앉으면(센박에서 특히) 맑고 단단하고 안정되게 들려요.","<strong>경과음과 보조음:</strong> 대개 여린박에 있으면서 두 코드톤을 매끄럽게 이어 줘요(예: C 메이저 위의 <code>C – D – E</code>. <code>D</code>가 <code>C</code>에서 <code>E</code>로 우아하게 이끌어요).","<strong>걸림음 (아포자투라), 소름 돋는 비결:</strong> 화음에 없는 음이 당당하게 바로 <em>센박</em>에 서 있다가(예: C 메이저 위의 <code>A</code>), 그다음에야 한 음 움직여 코드톤(<code>G</code>)으로 풀려요. 바로 이 짧은 부딪침이 그리움을 만들어요!"],"sec4BtnChordTones":"▶ 코드톤만 (안정되지만 밋밋해요)","sec4BtnPassing":"▶ 경과음과 걸림음 더하기 (생생하고 감성적으로)","sec5Tag":"5. 노래 형식과 긴장의 흐름","sec5Chip":"인트로 • 벌스 • 후렴 • 브리지","sec5Title":"노래 한 곡의 설계도","sec5Lead":"서로 대비되는 멜로디 부분을 극적인 흐름으로 이으면 노래 한 곡이 돼요. 거의 모든 팝, 록, 포크 곡에서 이 여섯 가지를 만나요:","sec5Parts":[{"name":"인트로","role":"시작과 분위기","desc":"빠르기, 조성, 음색을 소개해요. 흔히 중심 리프나 코드 무늬가 나오고 노래는 아직 없어요."},{"name":"벌스 (절)","role":"이야기와 준비","desc":"가사로 이야기를 들려줘요. 대개 더 차분하고 낮은 음역에서 움직여서 나중에 올라갈 자리를 남겨 둬요."},{"name":"프리코러스","role":"긴장의 오르막","desc":"짧게 이어 주는 부분(2–4마디)이에요. 화성과 멜로디가 팽팽해지며 후렴에 대한 기대를 가장 크게 키워요."},{"name":"후렴 (코러스)","role":"절정과 훅","desc":"노래의 감정이 모이는 중심이에요. 가장 귀에 붙는 멜로디, 대개 더 높은 음역, 또렷한 리듬, 꽉 찬 편곡이 있어요."},{"name":"브리지","role":"대비와 전환점","desc":"두 번째 후렴 다음에 일부러 틀을 벗어나요(새 코드, 새 멜로디 윤곽). 그래야 마지막 후렴이 다시 확 타올라요."},{"name":"아웃트로","role":"여운과 마무리","desc":"에너지를 차분히 되돌리거나, 훅을 되풀이하거나, 뜻밖의 마지막 코드를 놓아요."}],"sec5FormLink":"음악 형식","sec5Note":"<strong>형식의 두 가지 고전:</strong> 요즘 노래는 대개 <strong>벌스–후렴 형식</strong>을 써요(예: <code>Intro – V1 – C – V2 – C – Bridge – C – Outro</code>). 재즈 스탠더드, 뮤지컬, 비틀스의 많은 노래(예: “Yesterday”)는 <strong>AABA 형식</strong>이에요. 주제(<code>A</code>)가 두 번, 대비되는 가운데 부분(<code>B</code> / 브리지), 그리고 다시 <code>A</code>로 돌아와요.","sec6Tag":"6. 멜로디 받아쓰기를 위한 나침반","sec6Chip":"4단계 방법","sec6Title":"연습에서 멜로디를 확실히 외우고 알아듣는 방법","sec6Steps":["<strong>1. 음 하나하나보다 윤곽 먼저:</strong> 선이 어디서 올라가고, 내려가고, 뛰는지 머릿속으로 함께 그려 보세요. 작은 산줄기처럼요.","<strong>2. 첫 음과 끝 음을 조성 안에 놓기:</strong> 조성을 알려 주는 화음 진행을 들은 다음, 프레이즈가 어느 계이름(<code>도, 미, 솔 …</code>)에서 시작해 어디에 내려앉는지 먼저 들으세요.","<strong>3. 리듬과 음높이 나누기:</strong> 먼저 리듬 무늬(8분음표, 4분음표, 점음표)를 두드리거나 머릿속으로 말하고, 그다음 음높이를 채우세요.","<strong>4. 바로 마음속으로 따라 부르기:</strong> 한 번 듣고 소리 없이 따라 부를 수 있으면 단기 기억에 담긴 거예요. 그러면 음 하나하나를 차분히 확인할 수 있어요."],"sec6JumpSolfege":"계이름과 음도로 가기 →","sec6JumpIntervals":"음정으로 가기 →","sec6JumpRhythm":"리듬과 박자로 가기 →","sec6JumpArranging":"편곡으로 가기 →"};
const COUNTERPOINT_REFERENCE_COPY_KO = {"sec1Tag":"1. 대위법이란?","sec1Chip":"Punctus contra punctum","sec1Title":"두 멜로디가 나란히 나누는 대화","sec1Lead":"<strong>대위법(counterpoint)</strong>이라는 말은 라틴어 <em>punctus contra punctum</em>, 곧 ‘점 대 점’(점 = 음표)에서 왔어요. 멜로디 하나에 조용한 화음 반주를 붙이는 대신, 대위법은 <strong>독립된 멜로디 선 두 개 이상</strong>을 엮어요. 성부마다 따로 불러도 노래가 되고, 모두 함께하면 앞뒤가 맞는 화성이 돼요:","sec1LeftTitle":"호모포니 (세로)","sec1LeftText":"뚜렷한 주선율이 이끌고, 나머지 성부는 그 아래에서 하나의 화음 양탄자처럼 따라가요. 가사가 중심인 노래에 딱 맞아요.","sec1RightTitle":"폴리포니 / 대위법 (가로)","sec1RightText":"대등한 여러 선이 저마다의 윤곽과 리듬으로 움직여요. 귀는 성부를 하나씩 따라갈 수도 있고, 함께 어울리는 소리를 즐길 수도 있어요.","sec1BtnHomo":"▶ 호모포니 (멜로디 + 블록 화음)","sec1BtnPoly":"▶ 대위법 (독립된 두 성부)","sec2Tag":"2. 성부 움직임 4가지","sec2Chip":"움직임의 기본","sec2Title":"두 성부는 서로 어떻게 움직일 수 있을까요?","sec2Lead":"두 성부가 한 음에서 다음 음으로 갈 때는 꼭 <strong>네 가지 움직임</strong>이 있어요. 성부가 하나로 섞일지, 저마다 빛날지를 이것이 정해요:","sec2Motions":[{"name":"반진행 (Motus contrarius)","desc":"한 성부는 올라가고 다른 성부는 내려가요. 대위법의 심장이에요. 가장 독립적이고 넓은 공간을 만들어요."},{"name":"사진행 (Motus obliquus)","desc":"한 성부는 머물고 다른 성부만 움직여요. 차분함과 또렷한 기준을 주고, 표현이 풍부한 걸림음의 바탕이 돼요."},{"name":"병진행 (Motus parallelus)","desc":"두 성부가 같은 간격으로 같은 방향으로 움직여요. 3도와 6도에서는 따뜻하고 풍성하지만, 완전5도와 옥타브에서는 성부가 지나치게 섞여요."},{"name":"유사진행 (Motus rectus)","desc":"두 성부가 같은 방향으로 가지만 음정이 바뀌어요(예: 3도 → 6도). 아껴 쓰면 균형을 지켜 줘요."}],"sec2BtnContrary":"▶ 반진행 (벌어지고 모이기)","sec2BtnOblique":"▶ 사진행 (한 성부는 머물기)","sec2BtnParallel":"▶ 병진행 (따뜻한 3도)","sec2BtnSimilar":"▶ 유사진행 (같은 방향, 새로운 간격)","sec3Tag":"3. 협화와 병행 금지","sec3Chip":"규칙이 아니라 듣기 심리","sec3Title":"대위법에서 병행5도와 병행8도를 피하는 까닭","sec3Lead":"유명한 대위법 규칙은 메마른 의무가 아니라 실제로 쓰는 음향학이에요. 목표는 오직 하나, <strong>성부마다 또렷하고 독립되게 들리도록</strong> 하는 거예요:","sec3Items":["<strong>완전 협화음정 (<code>1, 5, 8</code>):</strong> 완전1도, 완전5도, 옥타브는 진동수 비가 아주 단순해서 많은 배음이 겹쳐요. 두 성부가 완전5도나 옥타브로 나란히 가면 귀에는 잠깐 한 성부로 합쳐져 들려요. 여러 성부의 느낌이 무너져요!","<strong>불완전 협화음정 (<code>3, 6</code>):</strong> 3도와 6도는 대위법의 척추예요. 성부의 독립을 깨뜨리지 않으면서 따뜻하고 색깔 있게 들려요.","<strong>불협화음정 (<code>2, 4, 7, 트라이톤</code>):</strong> 부딪침은 생기와 나아가는 힘을 줘요. 엄격한 대위법에서는 불협화가 준비 없이 튀어나오지 않아요. 흐르듯 경과음으로, 또는 붙임줄로 이어진 걸림음으로 나타나서 순차로 해결돼요. 완전4도는 가장 낮은 음 위에서만 불협화로 쳐요. 음향으로는 4:3도 협화예요.","<strong>리듬 나누기와 저마다의 절정:</strong> 위 성부가 긴 음에 머물면 아래 성부가 피어나도 돼요. 그리고 선마다 가장 높은 음이 서로 다른 때에 나와요."],"sec3BtnParFifths":"▶ 병행5도 (성부가 텅 빈 소리로 합쳐져요)","sec3BtnContraryThirds":"▶ 반진행 (또렷하고 생생하게)","sec4Tag":"4. 푹스의 5가지 종별 대위법","sec4Chip":"Gradus ad Parnassum (1725)","sec4Title":"자유로운 대위법까지 한 걸음씩","sec4Lead":"작곡가 요한 요제프 푹스가 만든 훈련 과정으로 모차르트, 하이든, 베토벤도 배웠어요. 차분한 바탕 멜로디인 <strong>정선율(칸투스 피르무스)</strong> 위에서 차례로 쌓이는 다섯 단계(<em>종</em>)를 연습해요:","sec4Species":[{"name":"1종","role":"1 : 1 • 음표 대 음표","desc":"정선율의 음 하나마다 협화하는 음을 꼭 하나씩 놓아요. 반진행과 깨끗한 도착 음정을 보는 눈을 길러요."},{"name":"2종","role":"2 : 1 • 두 음 대 한 음","desc":"정선율의 음 하나마다 2분음표 두 개를 놓아요. 여기서 처음으로 약한 박에 흐르는 경과적 불협화가 나와요."},{"name":"3종","role":"4 : 1 • 네 음 대 한 음","desc":"정선율의 음 하나마다 4분음표 네 개를 놓아요. 경과음과 보조음이 있는 생생한 멜로디 곡선이 생겨요."},{"name":"4종","role":"당김음과 걸림음","desc":"협화하는 음을 세로줄 너머로 끌고, 잠깐 불협화로 부딪친 다음(예: 7–6, 4–3) 부드럽게 아래로 해결돼요."},{"name":"5종","role":"화려한 대위법 (Floridus)","desc":"네 가지 종을 자유롭게 엮어 표현이 풍부하고 유연한 대선율을 만들어요. 진짜 음악이에요!"}],"sec4Note":"<strong>4종을 듣는 요령:</strong> 세 번째 예에서 새 베이스음마다 바로 그 자리에서 잠깐 생기는 부딪침에 귀 기울여 보세요. 이것이 유명한 <strong>걸림음 효과</strong>(<em>서스펜션</em>)예요. 팔레스트리나부터 바흐, 요즘 영화 음악까지 소름 돋게 하는 소리예요.","sec4BtnSp1":"▶ 1종 (음표 대 음표)","sec4BtnSp2":"▶ 2종 (2 : 1, 경과음 포함)","sec4BtnSp4":"▶ 4종 (당김음과 7–6 걸림음의 사슬)","sec5Tag":"5. 모방, 카논, 푸가","sec5Chip":"생각 하나, 여러 성부","sec5Title":"성부가 서로 따라 하고 거울처럼 비출 때","sec5Lead":"성부가 그저 잘 어울리는 데 그치지 않고 <strong>똑같은 주제</strong>를 서로 주고받으면 대위법은 더욱 재미있어져요:","sec5Items":["<strong>모방:</strong> 둘째 성부가 첫째 성부 바로 뒤에 똑같은 동기를 이어받아요. 흔히 같은 높이, 한 옥타브 아래, 또는 완전5도 위에서요.","<strong>카논:</strong> 가장 엄격한 모방이에요. 모든 성부가 곡 전체에서 똑같은 멜로디를 시간만 달리해서 노래하거나 연주해요(돌림노래처럼요. 파헬벨의 캐논에서는 바이올린 세 대가 되풀이되는 베이스 위에서 카논을 이뤄요).","<strong>푸가:</strong> 대위법의 정점이에요(요한 제바스티안 바흐가 으뜸이에요). 한 성부가 주제(<em>둑스</em>)를 혼자 들려주면 다음 성부가 5도에서 응답하고(<em>코메스</em>), 그동안 첫째 성부는 고유한 대주제(<em>콘트라수브옉툼</em>)를 이어 가요.","<strong>거울과 변신:</strong> 작곡가는 주제를 거꾸로 뒤집거나(<em>전위</em>: 올라가는 걸음이 모두 내려가는 걸음이 돼요), 느린 화면처럼 늘이거나(<em>확대</em>), 뒤에서부터 연주해요(<em>역행</em>)."],"sec5BtnCanon":"▶ 2성부 카논 (시간차 모방)","sec5BtnInversion":"▶ 주제와 전위 (대위법의 거울)","sec6Tag":"6. 오늘날의 대위법과 듣기 나침반","sec6Chip":"바흐에서 팝과 영화까지","sec6Title":"날마다 만나는 대위법, 그리고 듣는 방법","sec6Lead":"대위법은 바로크 오르간이나 르네상스 합창에만 있지 않아요. 재즈의 <strong>워킹 베이스</strong>, 비틀스에서 폴 매카트니가 연주한 노래 같은 베이스 라인, 록에서 서로 답하는 두 대의 일렉트릭 기타, 팝 후렴의 대선율, 웅장한 영화 음악 주제도 똑같은 원리를 써요.","sec6Steps":["<strong>1. 성부를 하나씩 따라가기:</strong> 한 부분을 두 번 들으세요. 처음에는 가장 높은 선을 마음속으로 따라 부르고, 두 번째에는 가장 낮은 베이스만 따라가요.","<strong>2. 벌어짐과 모임에 귀 기울이기:</strong> 위의 선이 올라가고 베이스가 내려가면 반진행 특유의 피어나는 소리가 바로 들려요.","<strong>3. 걸림음을 부딪침으로 느끼기:</strong> 센박에서 잠깐 긴장했다가 바로 한 음 아래로 풀리는 순간에 주의해 보세요.","<strong>4. 편곡에서 직접 써 보기:</strong> 주선율이 바쁠 때는 다른 성부를 차분히 두고, 숨 쉬는 빈틈에서 대답하게 하세요."],"sec6JumpMelody":"멜로디와 노래 형식으로 가기 →","sec6JumpIntervals":"음정으로 가기 →","sec6JumpChords":"코드로 가기 →","sec6JumpArranging":"편곡으로 가기 →"};
const INTONATION_REFERENCE_COPY_KO = {"sec1Tag":"1. 인토네이션이란?","sec1Chip":"센트와 미세 조정","sec1Title":"‘맞다, 틀리다’를 넘어, 정확히 맞추는 기술","sec1Lead":"<strong>인토네이션</strong>은 음을 대강 맞추는 것이 아니라, 으뜸음이나 화음, 합주의 울림 속에서 정확히 맞추는 거예요. 작은 차이는 <strong>센트</strong>로 재요. 100센트가 꼭 반음 하나, 1,200센트가 한 옥타브예요.","sec1LeftTitle":"너무 낮음 (플랫, − 센트)","sec1LeftText":"흐릿하고 무겁고 처져 들려요. 합창, 현악기, 관악기에서는 몸의 긴장이 풀리거나 멜로디가 내려갈 때 자주 생겨요.","sec1RightTitle":"너무 높음 (샵, + 센트)","sec1RightText":"좁고 눌리고 날카롭게 들려요. 힘이나 숨, 긴장이 지나칠 때 자주 생겨요. 높은 음역과 큰 소리에서 특히 그래요.","sec1BtnFlat":"▶ 너무 낮음 (−25 ct)","sec1BtnClean":"▶ 정확 (0 ct)","sec1BtnSharp":"▶ 너무 높음 (+25 ct)","sec2Tag":"2. 맥놀이 듣기","sec2Chip":"귀에 있는 나침반","sec2Title":"어긋난 음이 ‘일렁이게’ 느껴지는 까닭","sec2Lead":"두 음이 아주 조금 어긋나면 음파가 번갈아 서로 커지게도 하고 작아지게도 해요. 그래서 규칙적으로 울렁이는 <strong>맥놀이</strong>가 생겨요. 차이가 클수록 빠르게 떨려요. 음이 깨끗한 자리에 가까워지면 울렁임이 느려지다가 마침내 사라져요. 얼마나 빠른지는 음높이에도 달려 있어요. A4(440 Hz)에서 30센트는 1초에 약 8번, 10센트는 약 2.5번이에요. 한 옥타브 아래에서는 절반이에요.","sec2Facts":[{"name":"±30–35 ct (뚜렷하게)","desc":"빠르고 어지러운 떨림이에요. 듣기 쉬워서 처음 시작하기에 딱 맞아요."},{"name":"±15–20 ct (보통)","desc":"소리 위에 부드러운 트레몰로가 얹힌 것처럼 또렷하게 울렁여요."},{"name":"±5–10 ct (섬세하게)","desc":"느리고 무거운 일렁임이에요. 합창, 오케스트라, 스튜디오에 필요한 섬세한 영역이에요."},{"name":"0 ct (딱 맞음)","desc":"고요하게 빛나고 울림이 몸으로 느껴져요. 음이 ‘딱 맞아떨어져요’."}],"sec2BtnFast":"▶ 빠른 떨림 (+30 ct)","sec2BtnSlow":"▶ 느린 일렁임 (+10 ct)","sec2BtnLocked":"▶ 딱 맞음 (0 ct)","sec3Tag":"3. 순정률과 평균율","sec3Chip":"5 : 4가 딱 맞는 까닭","sec3Title":"화음 속의 ‘순정’은 피아노와 다르게 들려요","sec3Lead":"피아노는 <strong>평균율</strong>을 써요(반음이 모두 꼭 100센트). 그래야 24개 조가 모두 똑같이 통해요. 목소리, 현악기, 관악기는 음을 자유롭게 조절할 수 있어서 화음을 <strong>순정</strong>으로 맞춰요. 그러면 배음이 맥놀이 없이 만나요:","sec3Ratios":[{"name":"옥타브 (2 : 1)","offset":"0 ct","desc":"두 조율에서 똑같아요. 완전히 고요하고 열려 있고 부딪침이 없어요."},{"name":"순정 완전5도 (3 : 2)","offset":"+2 ct","desc":"피아노보다 겨우 2센트 넓어요. 합주를 받쳐 주는 안정된 척추예요."},{"name":"장3도 (5 : 4)","offset":"−14 ct","desc":"피아노보다 확실히 낮아요! 장화음에서 바로 이것이 따뜻하고 환하게 ‘딱 맞는 느낌’을 만들어요."},{"name":"단3도 (6 : 5)","offset":"+16 ct","desc":"피아노보다 확실히 높아요. 단화음에 답답한 느낌 대신 맑은 고요를 줘요."}],"sec3Note":"<strong>연습할 때 중요한 점:</strong> 그래서 인토네이션 연습에서는 지속음이나 화음에 <em>순정으로</em> 맞은 것을 ‘정확’으로 봐요. 현악기, 관악기, 합창이 실제로 맞추는 방법과 똑같아요.","sec3BtnThirdEt":"▶ 평균율 장3도 (+14 ct)","sec3BtnThirdJust":"▶ 순정 장3도 (5 : 4)","sec3BtnChordCompare":"▶ 장화음: 평균율 → 순정","sec4Tag":"4. 함께 울릴 때의 인토네이션","sec4Chip":"화성과 멜로디","sec4Title":"같은 음도 역할에 따라 미세하게 달리 맞춰요","sec4Lead":"좋은 인토네이션은 고정되어 있지 않아요. 연주자는 늘 <strong>세로</strong>(화음) 듣기와 <strong>가로</strong>(멜로디) 듣기 사이에서 균형을 잡아요:","sec4Items":["<strong>화음의 3음 (세로):</strong> 길게 울리는 장화음에서는 장3도 음을 살짝 낮추고(−14 ct), 단화음에서는 단3도 음을 부드럽게 올려요(+16 ct). 떨림이 사라질 때까지요.","<strong>이끎음 (가로):</strong> 멜로디에서 이끎음(예: C 앞의 B)은 흔히 목표 음 쪽으로 조금 올라가요. 그러면 멜로디의 긴장이 커져요.","<strong>기준이 되는 근음과 5음:</strong> 베이스와 5음이 바탕을 받쳐요. 이 둘이 고요하면 3도와 6도는 거의 저절로 제자리를 찾아요.","<strong>크기와 음역:</strong> 소리가 커지거나 높은 음역으로 가면 많은 목소리와 악기가 위로 올라가요. 일부러 힘을 빼고 아래쪽 소리를 들으세요."],"sec4BtnChordSharp":"▶ 장화음: 3음이 너무 높음 (순정보다 +18 ct)","sec4BtnChordJust":"▶ 장화음: 순정 조율","sec4BtnMinorJust":"▶ 단화음: 순정 조율","sec5Tag":"5. 실제로 자주 빠지는 함정","sec5Chip":"목소리, 현악기, 관악기","sec5Title":"악기마다 특히 주의할 점","sec5Lead":"악기마다 고유한 인토네이션의 함정이 있어요. 알고 있으면 귀로 재빨리 고칠 수 있어요:","sec5Tips":[{"name":"노래 &amp; 합창","desc":"내려가는 선과 길게 끄는 음은 처지기 쉬워요. 마지막 화음의 장3도 음은 밀어 올리지 말고 편안하게 두는 편이 나아요."},{"name":"현악기 (바이올린, 첼로 …)","desc":"개방현을 순정 완전5도의 기준으로 삼고, 포지션을 옮길 때는 목표 음을 먼저 마음속으로 들은 다음 짚으세요."},{"name":"관악기 (목관 &amp; 금관)","desc":"앙부쉬르, 호흡, 실내 온도에 따라 음 하나하나가 달라져요. 지속음과 함께 꾸준히 연습하면 저절로 맞추게 돼요."},{"name":"기타 &amp; 프렛","desc":"너무 세게 누르거나 줄을 옆으로 당기면 음이 높아져요. 프렛 바로 뒤를 가볍게 누르세요."}],"sec6Tag":"6. 섬세한 귀를 위한 연습 나침반","sec6Chip":"연습 전략","sec6Title":"안정된 인토네이션까지 4단계","sec6Lead":"인토네이션은 타고난 재능이 아니라 꾸준한 익숙해짐이에요. 고요한 기준음 위에서 날마다 몇 분만 연습해도 듣는 귀가 확실히 달라져요:","sec6Steps":["<strong>1. 먼저 바탕 소리에 잠기기:</strong> 판단하기 전에 지속음이나 화음에 천천히 귀 기울여 보세요. 따로 떨어진 음높이가 아니라 고요하게 ‘딱 맞는’ 느낌을 찾으세요.","<strong>2. 작게 함께 흥얼거리기:</strong> 잘 모르겠으면 먼저 기준음을, 그다음 목표 음을 짧게 흥얼거려 보세요. 음이 위로 가고 싶은지 아래로 가고 싶은지 몸이 바로 느낄 때가 많아요.","<strong>3. 헤드폰과 적당한 크기:</strong> ±5–15센트의 섬세한 맥놀이는 작은 휴대폰 스피커보다 헤드폰에서 훨씬 또렷해요.","<strong>4. 지속음과 연습을 함께:</strong> <em>지속음과 기준음</em> 도구에 맞춰 느린 음계를 연주하거나 노래하고, <em>인토네이션 연습</em>의 레벨 1부터 5까지로 귀를 다듬으세요."],"sec6JumpIntervals":"음정으로 가기 →","sec6JumpVocals":"노래와 목소리로 가기 →","sec6JumpPhysics":"물리와 소리로 가기 →","sec6JumpTemperament":"글: 조율과 콤마 →"};
const TABLATURE_REFERENCE_COPY_KO = {"sec1Tag":"1. 여섯 선, 여섯 줄","sec1Chip":"높은 줄이 위에","sec1Title":"지판을 그린 그림","sec1Lead":"<strong>타블라투라</strong>, 짧게 <strong>타브</strong>는 기타에서 어디를 짚는지 보여 줘요. 선 하나가 줄 하나예요. 맨 위가 가늘고 높은 <strong>e줄</strong>(1번 줄), 맨 아래가 굵고 낮은 <strong>E줄</strong>(6번 줄)이에요.","sec1Memory":"<strong>기억하는 그림:</strong> 기타를 무릎 위에 눕히고 줄이 천장을 보게 하세요. 내 쪽에서 보면 높은 e줄이 가장 멀리, 곧 위쪽에 있어요. 타브와 똑같아요.","sec1FigTitle":"C 메이저 코드: 먼저 한 음씩, 그다음 함께","sec1FigText":"왼쪽부터 A줄 3프렛, D줄 2프렛, G줄 개방현, {h}줄 1프렛, 높은 e줄 개방현이에요. 맨 오른쪽에서는 다섯 음이 동시에 울려요.","sec1BtnSeq":"한 음씩","sec1BtnAll":"함께","sec1Points":["왼쪽의 글자는 줄 이름이에요. 많은 타브에서는 생략해요.","맨 앞의 ‘TAB’은 이것이 음표 오선이 아니라 타브 악보라는 뜻일 뿐이에요."],"sec2Tag":"2. 숫자 읽기","sec2Chip":"손가락이 아니라 프렛","sec2Title":"숫자는 모두 프렛이에요","sec2Lead":"숫자는 줄을 어느 <strong>프렛</strong>에서 누르는지 알려 줘요. 프렛은 넥에 있는 쇠막대 사이의 칸이에요. 기타 머리 쪽에서부터 세요.","sec2Points":["<strong>3</strong>은 3프렛을 누르라는 뜻이에요. 어느 손가락을 쓰는지는 적혀 있지 않아요.","<strong>0</strong>은 개방현이에요. 누르지 않고 뜯어요.","<strong>x</strong>는 뮤트예요. 줄에 손을 대기만 해서 틱 소리가 나요.","<strong>나란히</strong> 있으면 왼쪽에서 오른쪽으로 차례로, <strong>위아래로</strong> 있으면 동시에 연주해요.","선에 숫자가 없으면 그 줄은 연주하지 않아요."],"sec2FigTitle":"따라 읽는 짧은 리프","sec2FigText":"이렇게 시작해요. A줄 개방현 두 번, A줄 3프렛, D줄 개방현. 끝에서는 두 줄이 동시에 울려요. 표시가 지금 어디인지 보여 줘요.","sec2Btn":"리프 듣기","sec3Tag":"3. 타브, 코드 표, 악보?","sec3Chip":"세 가지 표기","sec3Title":"똑같은 A 마이너 코드를 세 번","sec3Lead":"여기서 타브와 악보는 코드를 한 음씩, 코드 표는 한 번에 보여 줘요.","sec3Btn":"듣기","sec3TabTitle":"타브","sec3TabText":"<strong>보여 주는 것:</strong> 줄, 프렛, 순서. <strong>없는 것:</strong> 음이름, 그리고 흔히 리듬.","sec3GripTitle":"코드 표","sec3GripLabel":"A 마이너 코드 표, 낮은 E줄부터: 치지 않음, 개방현, 2프렛, 2프렛, 1프렛, 개방현","sec3GripText":"<strong>보여 주는 것:</strong> 손 모양 전체. 줄은 세로로 서 있고 낮은 E줄이 왼쪽이에요. x는 치지 말라는 뜻이에요. <strong>없는 것:</strong> 순서와 리듬.","sec3NotesTitle":"악보","sec3NotesText":"<strong>보여 주는 것:</strong> 음높이와 길이. 어떤 악기에나 통해요. <strong>없는 것:</strong> 어느 줄에서 연주하는지.","sec3Tool":"지판에서는 어떤 운지든 타브로도 볼 수 있어요. 거기서 ‘타브로 보기’를 누르세요.","sec4Tag":"4. 타브의 리듬","sec4Chip":"있을 때도, 없을 때도","sec4Title":"같은 숫자, 다른 리듬","sec4Lead":"숫자는 무엇을 누르는지 알려 주지만 얼마나 오래 울리는지는 알려 주지 않아요. 해결 방법은 세 가지예요:","sec4Points":["<strong>리듬 없음:</strong> 인터넷의 많은 타브가 이래요. 숫자 사이의 간격은 기껏해야 힌트예요.","<strong>타브에 붙인 기둥:</strong> 기둥과 꼬리 묶음이 숫자 바로 옆이나 선 아래에 있어요.","<strong>위에 적은 악보:</strong> 오선이 리듬을, 타브가 짚는 자리를 보여 줘요."],"sec4LegendTitle":"Lauscher의 표기","sec4LegendText":"왼쪽부터 기둥이 있는 <strong>4분음표</strong>, 꼬리를 묶은 <strong>8분음표</strong> 두 개, 동그라미와 기둥이 있는 <strong>2분음표</strong>, 기둥 없이 동그라미만 있는 <strong>온음표</strong>예요. 정해진 규칙은 없어서 책마다 다르게 적어요.","sec4ATitle":"리듬 A","sec4AText":"4분음표 두 개, 8분음표 두 개, 4분음표 한 개.","sec4ABtn":"리듬 A 듣기","sec4BTitle":"리듬 B","sec4BText":"8분음표 네 개, 그다음 2분음표 한 개.","sec4BBtn":"리듬 B 듣기","sec4Tip":"<strong>도움말:</strong> 먼저 듣고 그다음 연주하세요. 소리가 귀에 들어 있으면 타브에서는 짚는 자리만 읽으면 돼요.","sec4Article":"글: 이 타브, 맞을까요? →","sec5Tag":"5. 타브 기호","sec5Chip":"인쇄된 악보와 인터넷","sec5Title":"음을 연주하는 방법","sec5Lead":"숫자에 붙은 기호가 주법을 알려 줘요. 위에는 인쇄된 기호가, 이름 옆에는 인터넷 타브의 표기가 보여요.","sec5Hammer":"첫 음만 뜯어요. 둘째 음은 손가락으로 줄을 때려서 내요.","sec5Pull":"첫 음만 뜯어요. 그다음 손가락을 떼면서 당기면 낮은 음이 울려요.","sec5Slide":"손가락이 줄 위에서 다음 숫자로 미끄러져요. 위로도 아래로도 가요.","sec5Bend":"음이 높아질 때까지 줄을 옆으로 밀어요. ½은 반음 높게라는 뜻이에요.","sec5Vibrato":"누르는 손가락이 줄을 살짝 흔들어서 음이 떨려요.","sec5Palm":"손날을 브리지 쪽 줄에 가볍게 대요. 짧고 먹먹한 소리가 나요.","sec5MuteName":"뮤트","sec5Mute":"왼손을 줄에 대기만 해요. 뚜렷한 음 없이 틱 소리가 나요.","sec5Note":"인터넷 타브의 기호는 통일되어 있지 않아요. 맨 앞이나 끝에 기호 설명이 있을 때가 많아요.","sec6Tag":"6. 조율과 카포","sec6Chip":"대개 맨 앞에 있어요","sec6Title":"먼저 조율, 그다음 연주","sec6Lead":"아무 말이 없으면 <strong>표준 조율</strong>이에요. 낮은 줄부터 E A D G {h} e예요. 다른 조율이나 카포는 대개 타브의 맨 앞에 적혀 있어요.","sec6FigTitle":"Drop D","sec6FigText":"낮은 E줄을 온음 낮춰 D로 맞춰요. 그러면 낮은 세 줄에서 힘찬 코드를 손가락 하나로 잡을 수 있어요.","sec6Points":["<strong>카포가 있으면</strong> 숫자는 카포에서부터 세요. 0은 카포에서 시작하는 줄, 2는 카포 다음 두 번째 프렛이에요.","카포가 2프렛에 있으면 모든 소리가 반음 두 개 높아져요. 숫자는 그대로예요."],"sec7Tag":"7. 베이스와 다른 악기","sec7Chip":"선 = 줄","sec7Title":"네 줄, 네 선","sec7Lead":"타브는 뜯는 악기에 두루 쓰이고, 대개 줄마다 선이 하나예요. <strong>베이스</strong>에는 네 개가 있어요. 위가 높은 G줄, 아래가 낮은 E줄이에요.","sec7FigTitle":"다장조 베이스 라인","sec7FigText":"휴대폰에서는 낮은 음이 헤드폰으로 더 잘 들려요.","sec7Btn":"베이스 라인 듣기","sec7Points":["<strong>우쿨렐레:</strong> 여기도 선이 네 개이고, 아래에서부터 G C E A예요. 보통 높은 G를 써서 맨 아래 선이 가장 낮은 줄이 아니에요.","<strong>한 옥타브 낮게:</strong> 기타와 베이스는 적힌 음표보다 한 옥타브 낮게 울려요. 타브에서는 상관없어요. 타브는 짚는 자리를 보여 주니까요."],"linkTitle":"기타와 베이스 타브","linkText":"음표 말고 타블라투라(타브 악보)도 있어요. 선은 줄, 숫자는 프렛을 나타내요.","linkBtn":"지식: 타브 악보 →"};
const VOCALS_REFERENCE_COPY_KO = {"sec1Tag":"The Human Voice","sec1Chip":"The First Instrument","sec1Title":"How the Human Voice Produces Sound","sec1Lead":"Three systems work together: the lungs supply air, the vocal folds turn it into tone, and the vocal tract shapes the sound. Unlike a guitar or flute, the “body” can move. Pitch, loudness, overtones and speech sounds change within milliseconds.","pathAria":"Part of the voice","pathOptions":{"breath":"Breath","folds":"Vocal folds","tract":"Vocal tract"},"pathLabels":{"nose":"Nasal cavity","mouth":"Mouth","throat":"Throat","larynx":"Larynx","lungs":"Lungs","diaphragm":"Diaphragm"},"pathStage":"Cross-section of head, neck and chest, highlighted: {part}","pathCaptions":{"breath":"<strong>The power source.</strong> On the inhale the <em>diaphragm</em> drops (dashed line) and the lungs widen. While you sing, abdominal and intercostal muscles regulate the <em>subglottal air pressure</em>, the pressure below the vocal folds. That is “breath support”. The throat stays free.","folds":"<strong>The vibrator.</strong> Two stretched <em>vocal folds</em> sit inside the larynx. Air pressure pushes them open, their elasticity and the <em>Bernoulli effect</em> close them again, 100 to 1,000 times per second. The result is a raw signal rich in overtones.","tract":"<strong>The resonator.</strong> Throat, mouth and nasal cavity filter the raw signal. Tongue, jaw, lips and soft palate reshape this space and with it the <em>formants</em>, its resonance peaks. The next picture shows what that does."},"vowelTitle":"Vowels are filters","vowelAria":"Vowel","vowelRaw":"Raw signal","vowelNames":{"u":"Ooh","o":"Oh","a":"Ah","e":"Eh","i":"Eee"},"vowelStageRaw":"Overtones of the raw signal, getting steadily weaker towards the top","vowelStage":"Overtones of the vowel {vowel}, formants at about {f1} and {f2} hertz","vowelCaptionRaw":"Each bar is one partial. Without the vocal tract they simply get weaker towards the top. Tap a vowel: <strong>the sung note stays the same</strong>, only the strength of the partials changes.","vowelCaptions":{"u":"Both formants sit low and the high partials almost vanish: <strong>dark</strong>.","o":"A little more open than “Ooh”: both formants move up a bit.","a":"With the jaw wide open the first formant is high. The middle becomes strong: <strong>open and full</strong>.","e":"The tongue moves forward. The second formant jumps up and brightens the sound.","i":"Tongue far forward and high: the first formant is low, the second very high. That sounds <strong>bright</strong>."},"vowelNote":"Calculated model sound on the note A, using typical values of a male voice.","ringTitle":"The singer’s formant (around 3,000 Hz)","ringAria":"Voice in front of the orchestra","ringOff":"Without","ringOn":"With singer’s formant","ringVoice":"Voice","ringOrchestra":"Orchestra","ringStageOff":"Frequency picture: around 3,000 hertz the voice lies below the orchestra","ringStageOn":"Frequency picture: around 3,000 hertz the voice rises above the orchestra","ringCaptionOff":"An orchestra is loudest at low frequencies and gets quieter towards the top. An ordinary voice disappears underneath.","ringCaptionOn":"Classically trained voices widen the lower throat and focus energy at 2.8 to 3.2 kHz. The orchestra is already quiet there. That is how a solo voice carries over 80 instruments without a microphone.","ringNote":"Simplified curves, not a measurement.","btnChoir":"▶ Real choir, sung as a chord","sec2Tag":"Registers & Techniques","sec2Chip":"Vocal Colors","sec2Title":"Vocal Registers & Singing Techniques","sec2Lead":"How thick and how tense the vocal folds are decides the <strong>register</strong>: does their whole mass vibrate or only the thin edge?","registerAria":"Register","registerOptions":{"chest":"Chest voice","head":"Head voice","mix":"Mixed voice","belt":"Belting"},"registerLabels":{"fold":"Vocal fold","air":"Air","low":"low","high":"high","chest":"Chest (M1)","head":"Head (M2)","passaggio":"Passaggio"},"registerStage":{"chest":"Cross-section: thick vocal folds, the whole mass vibrates. Range: low to middle","head":"Cross-section: thin, stretched vocal folds, only the edge vibrates. Range: middle to high","mix":"Cross-section: medium thickness. Range: at the transition between chest and head","belt":"Cross-section: thick vocal folds as in chest voice. Range: carried upward beyond the passaggio"},"registerCaptions":{"chest":"<strong>Modal register, M1.</strong> The whole mass vibrates: warm, grounded and rich in overtones. We also speak this way. This is the power base in low and middle range.","head":"<strong>Head voice and falsetto, M2.</strong> Stretched and thin, mainly the edges vibrate: light, floating, flute-like. In men it usually stands apart audibly as <em>falsetto</em>, in women it often connects seamlessly as a lyrical head voice.","mix":"<strong>Mix, voix mixte.</strong> Bridges the <em>passaggio</em>, the break between chest and head register. Balanced muscle tension keeps the transition stable and the voice does not flip.","belt":"<strong>Pop, musical theater, gospel.</strong> Chest voice stays dominant higher up, with strong breath support and adjusted vowels: loud, direct, present. Usually up to about D5–F5 (women) or A4–C5 (men)."},"vibratoTitle":"Vibrato","vibratoAria":"Held note","vibratoOff":"Straight tone","vibratoOn":"With vibrato","vibratoAxis":"Pitch","vibratoSecond":"1 second","vibratoStageOff":"Pitch over one second: a straight line","vibratoStageOn":"Pitch over one second: six even waves","vibratoCaption":"With a relaxed throat, pitch and loudness waver on their own, about <strong>5 to 7 times per second</strong>. This adds warmth to long notes and lets a voice stand out in an ensemble.","overtoneTitle":"Overtone singing: two notes from one throat","overtoneAria":"Boosted partial","overtoneStage":"Overtones above the fundamental {root}, partial {n} ({note}) stands out","overtoneFundamental":"Fundamental","overtoneCaption":"The fundamental {root} stays put. The mouth forms a very narrow resonance that lifts out a single partial, here number {n}, a {note}. When the resonance moves, a second, whistling melody appears on top.","overtoneBtn":"▶ Overtone melody","scat":"<strong>Scat</strong> comes from jazz: the voice imitates a horn solo with rhythmic syllables like “shoo-be-doo”.","sec3Tag":"Choral Writing (SATB)","sec3Chip":"Voice Parts & Ranges","sec3Title":"Inside a Choir: SATB Sections & Vocal Ranges","sec3Lead":"Mixed choirs usually sing in four parts: <strong>soprano, alto, tenor, bass</strong>, from top to bottom <strong>SATB</strong>. Three more voice types lie in between.","rangeAria":"Voice type","rangeNames":{"soprano":"Soprano","mezzo":"Mezzo-soprano","alto":"Alto","counter":"Countertenor","tenor":"Tenor","baritone":"Baritone","bass":"Bass"},"rangeNotes":{"soprano":"C4–C6","mezzo":"A3–A5","alto":"F3–E5","counter":"F3–E5","tenor":"C3–A4","baritone":"G2–G4","bass":"E2–E4"},"rangeMiddleC":"C4","rangeStage":"Ranges of all voice types above a keyboard. {name}: about {range}","rangeCaptions":{"soprano":"The highest female or treble voice. Usually carries the main melody and gives the chord its shine.","mezzo":"Warm, between soprano and alto.","alto":"The low female voice, also low treble or countertenor. Often sings the harmonic heart: thirds, sevenths and suspensions.","counter":"A male voice in alto range, sung with trained falsetto.","tenor":"The high male voice. When written in treble clef it sounds an octave lower than notated. Links low and high voices, sings counterlines and ringing high notes.","baritone":"The most common male voice, between tenor and bass.","bass":"The lowest male voice and the foundation of the choir. When the bass is in tune, the voices above find their place more easily."},"rangeBtn":"▶ All four parts: bass → soprano","sec3After":"Large choirs split each section again into I (higher, brighter) and II (lower, darker): eight parts, <em>SSAATTBB</em>. <strong>Treble choirs</strong> (<em>SSAA</em>) and <strong>men’s choirs</strong> (<em>TTBB</em>, barbershop) sing closer together, so their overtones blend very tightly. In <strong>a cappella pop</strong>, one voice replaces the drum kit (beatboxing).","sec4Tag":"Intonation & Listening","sec4Chip":"Just Intonation","sec4Title":"Why an A Cappella Choir Can Sound Purer Than a Piano","sec4Lead":"A piano is tuned in <strong>equal temperament</strong> so that all twelve keys are playable. The price: its major thirds are slightly sharp. A choir without instruments is not tied to any keys and can tune chords purely.","tuningAria":"Tuning","tuningPiano":"Like a piano","tuningChoir":"Pure, like a choir","tuningParts":{"s":"Soprano","a":"Alto","t":"Tenor","b":"Bass"},"tuningLow":"flat","tuningPure":"pure","tuningHigh":"sharp","tuningCents":"{n} cents","tuningBeats":"Shared overtone of bass and alto, 1 second","tuningStagePiano":"C major in four parts. The alto is 14 cents sharp, the tenor 2 cents flat. The shared overtone beats about five times per second","tuningStageChoir":"C major in four parts. All voices are pure, the shared overtone stays steady","tuningCaptionPiano":"The third in the alto is <strong>14 cents</strong> sharp, about a seventh of a semitone. Its overtone rubs against the one from the bass and the sound <strong>beats</strong>.","tuningCaptionChoir":"Simple frequency ratios: octave 2:1, fifth 3:2, major third 5:4. Shared overtones reinforce each other and the beating disappears. The chord sounds <strong>calmer, fuller and brighter</strong>.","sec4BtnBuild":"▶ Choir builds the chord","sec4BtnWarmup":"▶ Open the “Singing” section"};
const SING_AND_PLAY_REFERENCE_COPY_KO = {"sec1Tag":"1. Why Coordination Trips Us Up","sec1Chip":"Autopilot & Focus","sec1Title":"Why Singing While Playing Feels So Hard at First","sec1Lead":"Two systems share one beat: your <strong>hands</strong> (chord changes, strumming) and your <strong>voice</strong> (breath, pitch, lyrics). But working memory cannot consciously steer two <em>new</em> patterns at once. At least one has to run by itself, like climbing stairs.","loadAria":"What is already practiced?","loadOptions":{"both":"Everything new","hand":"Chords are solid","la":"First on “la”"},"loadParts":{"hand":"Hands","pitch":"Pitch","words":"Lyrics"},"loadLimit":"Attention available","loadOver":"too much","loadStage":{"both":"Hands, pitch and lyrics together need more attention than there is","hand":"The hands need hardly any attention, pitch and lyrics fit in","la":"Without lyrics there is enough attention for hands and pitch"},"loadCaptions":{"both":"Hands, pitch and lyrics at once are too much. Something stalls.","hand":"When the accompaniment runs by itself, there is room for singing. It also works the other way round: first the voice, then the hands.","la":"Lyrics take up a lot of attention. On a single syllable like “la” or “doo”, more is left for intonation and groove."},"loadNote":"A sketch, not measured values.","sec1After":"Most breakdowns are <strong>rhythm mistakes</strong>, not wrong notes: a syllable falls between two strums and the hand stalls. A shared pulse helps, such as a tapping foot. Hand and voice <em>both</em> follow it instead of chasing each other.","sec2Tag":"2. Practice Effectively in 5 Steps","sec2Chip":"Step-by-Step Method","sec2Title":"The 5-Step Routine for Any Song","sec2Lead":"Pick one or two bars instead of starting the whole song over again and again. Tap through the steps in order:","stepAria":"Practice step","stepOptions":{"hand":"Hand only","speak":"Speak","anchor":"Anchors","simple":"Simplify","slow":"Slow motion"},"syllables":["Night","by","night","I","sing","free"],"laneVoice":"Voice","laneSpoken":"Voice (spoken)","laneSilent":"Voice (silent first, then hummed)","laneCount":"Voice (counts out loud)","laneHand":"Strumming hand","breath":"breath","stepStage":{"hand":"Two bars: the strumming hand plays its pattern while the voice counts","speak":"Two bars: the words “{line}” are spoken over the strumming pattern","anchor":"Two bars with links between syllable and strum: “{first}” on beat 1, “{last}” on the upstroke after beat 2","simple":"Two bars: a single strum on each beat 1 with the whole melody above it","slow":"Two bars with the full strumming pattern, the melody only dashed"},"stepCaptions":{"hand":"<strong>1. Hand only.</strong> Play the pattern for 1 to 2 minutes without a break until you can easily count to 20 or chat along. If it stalls while you talk, practice the instrument alone for 5 more minutes.","speak":"<strong>2. Speak instead of singing.</strong> Say the lyrics in exact rhythm. Without the melody you notice right away which syllables sit on a beat and which fall in between.","anchor":"<strong>3. Learn the anchor points.</strong> “The bass note comes on ‘{first}’.” “‘{last}’ lands right on the upstroke between 2 and 3.” These are the spots where hand and voice meet.","simple":"<strong>4. Simplify the accompaniment.</strong> Just one chord on beat 1 with the whole line above it. Once that feels easy, add beat 3, then the full pattern. Always loop only 1 or 2 bars.","slow":"<strong>5. Slow motion and “ghost singing”.</strong> Play at 60% of the tempo. Only think the melody for one pass, hum it in the next, and sing after that."},"strokeNote":"Thick arrows are strums. On thin arrows the hand swings past the strings.","sec3Tag":"3. Daily Independence Drills","sec3Chip":"Try Right Now","sec3Title":"6 Targeted Exercises for More Independence","sec3Lead":"5 to 8 minutes with one or two of these drills before the actual song do more than brute repetition.","drillAria":"Drill","drillOptions":{"count":"1 Count","anchor":"2 Beat 1 only","drone":"3 Drone","early":"4 Come in early","hold":"5 Hold a note"},"laneChords":"Chords","laneDrone":"Instrument ({notes})","lanePulse":"Pulse","laneBass":"Bass","drillStage":{"count":"Four chords in even quarter notes while the voice counts down from 20","anchor":"Four bars with one chord on each beat 1 and a free melody above","drone":"A sustained two-note drone with a melody moving up and down above it","early":"The pulse runs in quarter notes, the chord changes on beat 1, the voice always starts half a beat before it","hold":"The bass moves through {bass} while the voice holds {note} the whole time"},"drillCaptions":{"count":"Play <code dir=\"ltr\">I – V – vi – IV</code> in calm quarter notes while counting out loud from 20 to 1 or reading a few lines. The groove must not wobble.","anchor":"Play each chord only once on beat 1 and sing freely over the ringing sound. This leaves room for expression, breath and clean chord changes.","drone":"Hold just the root and fifth and sing a short melody or single intervals above. This steadies your voice without chord changes to distract you.","early":"In pop and soul the voice often comes in half a beat <em>before</em> beat 1, on <code dir=\"ltr\">4 +</code>. The chord only changes on beat 1. Tap quarter notes and sing only phrases that start on “and”.","hold":"The bass moves, your voice stays on {note}. Over {clash} the note briefly rubs as a 9th: hold exactly this tension. Then reverse it: hold one chord and sing scales above it."},"sec3After":"<strong>Drill 6, the phone recording:</strong> Record 20 seconds of your loop. When you listen back, swallowed beats and late entries stand out at once.","sec4Tag":"4. Instrument Tips & Common Traps","sec4Chip":"Guitar, Piano & Voice","sec4Title":"What Matters on Each Instrument","swingTitle":"Guitar: your forearm is a pendulum","swingAria":"Strumming pattern","swingAll":"Every strum sounds","swingGaps":"With gaps","swingStage":"The forearm swings eight even eighth notes down and up. Sounding: {hits}","swingCaption":"The arm always swings in the same grid, <em>down, up, down, up</em>, even during vocal rests and syncopations. For a gap it does not stop, it simply misses the strings.","layerTitle":"Piano: layer by layer","layerAria":"Layer","layerOptions":["1 Left hand","2 Add triads","3 Add eighths"],"laneRight":"Right hand","laneLeft":"Left hand","layerStage":["Two bars: voice and left hand with the root on each beat 1","Two bars: with calm right-hand triads on beats 1 and 3","Two bars: the right hand plays eighth notes as broken chords"],"layerCaptions":["Start with the left hand only: root on beat 1 while you sing.","Then add calm right-hand triads on beats 1 and 3.","Eighth-note patterns and counterlines come last."],"keyTitle":"The right key for your voice","keyAria":"Key","keyOriginal":"Original","keyDown":"2 semitones lower","keyZone":"comfortable range","keyStage":"Melody {notes} against the comfortable range. Above it: {out}","keyNone":"none","keyCaptionOriginal":"The highest note sticks out of the comfortable range. If you struggle for high notes, your hands quickly fall apart too.","keyCaptionDown":"All notes sit comfortably and the distances stay the same. Transposing by ±2 semitones or using a <strong>capo</strong> is often enough. A capo raises your chord shapes. To go lower, play the shapes of a lower key.","sec4Breath":"<strong>Plan your breaths:</strong> People often stumble not <em>within</em> a line but before the next one. Plan a quarter-note breath there on purpose, as in the picture with the five steps. The instrument keeps playing.","sec4Tip":"<strong>Lauscher tip:</strong> In <strong>Solfège</strong> and <strong>Melodies</strong>, sing the note out loud before you tap. That way ear, voice and hand work together."};
const ARRANGING_REFERENCE_COPY_KO = {"sec1Tag":"1. What Is Arranging?","sec1Chip":"Sketch → Full Score","sec1Title":"One Song, Many Outfits","sec1Lead":"The <strong>composition</strong> provides melody, chords and lyrics. The <strong>arrangement</strong> decides: <em>who plays what, when, in which octave, with which rhythm, how loud and in which tone color?</em> Melody and chords are the same in all four examples:","styleAria":"Arrangement","styleOptions":{"ballad":"Ballad","funk":"Funk","choir":"Choir","orchestra":"Orchestra"},"parts":{"voice":"Vocals","piano":"Piano","guitar":"Guitar","brass":"Brass","bass":"Bass","drums":"Drums","strings":"Strings","soprano":"Soprano","alto":"Alto","tenor":"Tenor","choirBass":"Bass","violins":"Violins","lowStrings":"Cellos and double basses","timpani":"Timpani"},"styleStage":"Time grid with the tracks {parts}. The melody is the same in every arrangement","styleCaptions":{"ballad":"Just a voice and calm broken chords on the piano: <strong>close and fragile</strong>. A fingerpicked guitar works in a similar way.","funk":"Short notes with plenty of air in between. The horns add tight accents (<em>brass stabs</em>): <strong>driving and punchy</strong>.","choir":"Four voices without instruments. The soprano carries the melody, alto and tenor fill the middle, the bass sings the roots.","orchestra":"Sustained strings create <strong>width</strong>, the brass carries the harmony, the timpani mark beginning and end."},"sec1After":"Arranging also means <strong>tailoring</strong>: for school band, string quartet, choir, big band, orchestra or solo guitar, matched to the ranges and strengths of the players.","sec2Tag":"2. Form & Dramatic Arc","sec2Chip":"Adding and Removing Layers","sec2Title":"Why Not Everyone Plays All the Time","sec2Lead":"If everyone plays from start to finish, the ear soon has enough. Good arrangements add layers and take them away again. That way verse 2 and the last chorus can still surprise.","formAria":"Course of the song","formFlat":"Everyone, always","formArc":"With layers","formSections":["Intro","Verse","Chorus","Verse","Chorus","Bridge","Chorus"],"formStage":"Course of the song with six tracks. Playing at the same time: {counts}","formCaptionFlat":"Every section is equally dense. Without the labels you could hardly spot the chorus.","formCaptionArc":"The intro starts small and the chorus grows. Verse 2 keeps only vocals, bass and drums. After the quiet bridge the last chorus feels biggest.","sec2After":"The “glue” between sections comes from pickup notes, drum fills, bass walk-ups, build-ups (<em>crescendos, swells</em>) and sudden stops (<em>breaks</em>). Many songs add a <em>pre-chorus</em> before the chorus to build tension.","sec3Tag":"3. The 4-Layer Framework","sec3Chip":"Musical Roles","sec3Title":"Four Jobs, Clearly Assigned","sec3Lead":"We can consciously follow at most <strong>2 to 3 layers</strong> at once. That is why pop productions, jazz combos and orchestras usually divide their instruments into four jobs. Build them up one by one:","layerAria":"Layer","layerOptions":["1 Lead","2 Foundation","3 Pad","4 Fill"],"layerLanes":{"fill":"Fill (piano)","lead":"Lead (vocals)","pad":"Pad (strings)","bass":"Foundation (bass)","drums":"Foundation (drums)"},"layerStage":"Two bars, sounding: {parts}","layerCaptions":["<strong>Lead, the foreground.</strong> Vocals or a solo instrument carry melody and emotion. Everything else serves this line.","<strong>Foundation.</strong> Bass and drums provide floor and groove. The lowest note shapes how we hear the whole chord above it. Depending on the band, the bass job goes to double bass, tuba or the pianist’s left hand.","<strong>Harmonic pad.</strong> Strings, choir, organ or synth pads fill the middle range with warmth. Chords played rhythmically on guitar or piano are called <em>comping</em>.","<strong>Countermelody, fills and “ear candy”.</strong> Small answers or high sparkles. They almost always sit where the lead takes a breath."],"sec4Tag":"4. Register & Voicings","sec4Chip":"Clarity vs. Mud","sec4Title":"Wide Down Low, Close Up High","sec4Lead":"When two notes sit too close together, the ear no longer separates them cleanly: they fall into the same <strong>critical band</strong>. Down low this zone is much wider than up high.","registerAria":"Chord","registerMuddy":"Tight in the bass","registerOpen":"Wide down low","registerStage":"Notes {notes} with the width of their critical band. Neighboring pairs that are too close: {n}","registerLow":"low","registerHigh":"high","registerCaptionMuddy":"Each strip shows how far a note reaches into its surroundings. Thirds in the bass sit right inside their neighbor’s zone: the chord sounds <strong>dull and boomy</strong> (<em>low-interval limit</em>).","registerCaptionOpen":"Below {c} use only root, octave and fifth. Third, seventh and color tones (9, 11, 13) go into the middle and high range: the chord sounds <strong>clear</strong>.","dropTitle":"Close and open voicing: drop 2","dropAria":"Voicing","dropClose":"Close voicing","dropOpen":"Drop 2","dropCaptionClose":"All four notes of Cmaj7 lie within one octave: compact and dense.","dropCaptionOpen":"The second-highest note drops down an octave. The chord opens up, wide, warm and transparent. Popular for horns, strings and choir.","sec4After":"<strong>The most common beginner mistake:</strong> piano, guitar and strings all play full chords in the same middle octave and mask the voice. Spread them across different ranges or split the rhythm: the strings hold whole notes while the guitar adds short sixteenths.","sec5Tag":"5. Dynamics & Dialogue","sec5Chip":"Call & Response • The Drop","sec5Title":"Four Ways to Keep a Song Alive","dialogAria":"Technique","dialogOptions":{"call":"Call & response","counter":"Contrary motion","drop":"Stripping back","wide":"Opening up"},"dialogLanes":{"answer":"Response (guitar)","main":"Main melody","counter":"Countermelody (strings)","span":"All parts by pitch","octave":"Octave higher"},"dialogHeads":{"band":"Full band","drop":"Drop","verse":"Verse","chorus":"Chorus"},"dialogStage":{"call":"Two bars: the vocals sing for two beats at a time and the guitar plays in their rests","counter":"The main melody rises in four steps while the countermelody falls","drop":"Three bars: first everyone, then only vocals and bass, then everyone again","wide":"In the chorus the bass is an octave lower and an extra part is an octave higher"},"dialogCaptions":{"call":"<strong>Call & response:</strong> When the vocals rest for two beats, a short motif answers right there. The instruments hold a conversation instead of competing.","counter":"<strong>Countermelody:</strong> When the main melody rises, the second part falls. Or it holds calm notes while the melody leaps. Both stay audible.","drop":"<strong>Power through subtraction:</strong> If suddenly only bass and vocals remain before the last chorus or at the start of verse 2, the next full entry hits all the harder.","wide":"<strong>Opening the register:</strong> In the chorus the bass goes down an octave, and a high octave part or bright cymbal joins on top. The sound widens in both directions."},"sec6Tag":"6. Reharmonization & Checklist","sec6Chip":"New Light on Same Notes","sec6Title":"Same Melody, New Chords","sec6Lead":"In <strong>reharmonization</strong> the melody stays the same note for note and only the chords underneath change. This changes the job of every melody note:","reharmAria":"Chords under the melody","reharmPlain":"Plain","reharmNew":"Reharmonized","reharmMelody":"Melody","reharmChords":"Chords","reharmStage":"Melody notes and their job in the chord: {steps}","reharmStep":"{note} is {degree} of {chord}","reharmCaptionPlain":"Every melody note is the third, fifth or root of a simple triad (<span dir=\"ltr\">I–V–I</span>): clear and familiar.","reharmCaptionNew":"Now {first} is the major seventh of a warm Fmaj7 (<span dir=\"ltr\">IVmaj7</span>), {second} the sixth of a wistful Fm6 (<span dir=\"ltr\">iv6</span>) and {third} the minor third of Am9 (<span dir=\"ltr\">vi9</span>).","checkTitle":"Five Questions for Your Arrangement","checks":["<strong>Who has the floor right now?</strong> At most one element is in the spotlight.","<strong>Where are the breaths?</strong> Fills and countermelodies belong in the rests of the main melody.","<strong>Is the low end clean?</strong> Below {c} only root, fifth and octave.","<strong>Can you hear the chorus at once?</strong> Use contrasts in register, rhythm and number of instruments.","<strong>Would you miss this track?</strong> Mute it. If you don’t, give it a clear job or leave it out."],"sec6JumpEnsembles":"To Ensembles & Orchestras →","sec6JumpCadences":"To Cadences & Harmony →","sec6JumpPhysics":"To Physics & Overtones →"};
const SOLFEGE_STEPS_KO = [{"syllable":"Do","degree":"제1음 (으뜸음)","semitones":0,"resolvePath":[0],"resolveDesc":"벌써 으뜸음 도에 편안히 있어요 (확인하도록 도를 한 번 더 울려요)","color":"sage","character":"흔들리지 않는 바위, 쉼터, 집","desc":"다른 모든 음의 긴장은 도와의 관계에서만 생겨요. 멜로디가 도에서 끝나면 귀가 숨을 내쉬어요."},{"syllable":"Re","degree":"제2음","semitones":2,"resolvePath":[2,0],"resolveDesc":"으뜸음으로 내려가며 해결: 레 → 도","color":"peach","character":"떠 있는 듯, 묻는 듯, 길을 가는 중","desc":"레는 도와 미 사이에 있어요. 멜로디가 레에서 멈추면 열려 있는 듯 들려요. 살며시 한 걸음 아래 으뜸음으로 끌려요(레 → 도)."},{"syllable":"Mi","degree":"제3음 (장3도)","semitones":4,"resolvePath":[4,2,0],"resolveDesc":"음계를 따라 내려가며 해결: 미 → 레 → 도","color":"sage","character":"따뜻하고, 빛나고, 위로하는 듯하고, 안정됨","desc":"미는 이 조가 장조라는 것을 정하는 음이에요. 집으로 돌아갈 때는 레를 지나 으뜸음 도로 살며시 내려가요."},{"syllable":"Fa","degree":"제4음 (완전4도)","semitones":5,"resolvePath":[5,4,2,0],"resolveDesc":"으뜸음으로 내려가며 해결: 파 → 미 → 레 → 도","color":"peach","character":"묵직하고, 진지하고, 아래로 끌림","desc":"파는 미보다 반음 하나만 높아요! 그래서 아래로 끌어당기는 힘이 뚜렷이 느껴져요. 먼저 미로 떨어지고, 레를 지나 도로 가요."},{"syllable":"Sol","degree":"제5음 (완전5도)","semitones":7,"resolvePath":[7,9,11,12],"resolveDesc":"위의 으뜸음으로 올라가며 해결: 솔 → 라 → 시 → 도","color":"sage","character":"눈부시고, 열려 있고, 힘참. 두 번째 닻","desc":"솔부터는 가락의 선이 옥타브의 위쪽 절반을 지나 높은 도까지 올라가요(솔 → 라 → 시 → 도)."},{"syllable":"La","degree":"제6음 (장6도 / 나란한단조의 으뜸음)","semitones":9,"resolvePath":[9,11,12],"resolveDesc":"위의 으뜸음으로 올라가며 해결: 라 → 시 → 도","color":"lilac","character":"서정적이고, 부드럽고, 살짝 쓸쓸함","desc":"라는 나란한단조의 으뜸음이기도 해요. 장조 안에서는 이끎음 시를 지나 밝은 높은 도로 올라가요."},{"syllable":"Ti","degree":"제7음 (이끎음)","semitones":11,"resolvePath":[11,12],"resolveDesc":"이끎음이 바로 위로 해결: 시 → 도","color":"peach","character":"자석 같고, 뾰족하고, 위로 재촉함","desc":"시는 높은 도보다 딱 반음 아래에 있어요. 시 → 도만큼 해결을 세게 바라는 음은 또 없어요!"}];
const SOLFEGE_STEPS_MINOR_KO = [{"syllable":"Do","degree":"제1음 (으뜸음)","semitones":0,"resolvePath":[0],"resolveDesc":"벌써 단조의 으뜸음 라에 편안히 있어요 (확인하도록 라를 한 번 더 울려요)","color":"sage","character":"진지한 집, 어두운 쉼터","desc":"단조에서는 라가 모든 음이 돌아오는 으뜸음이에요. 으뜸화음 라 – 도 – 미가 이 집을 장조보다 어둡고 진지하게 물들여요."},{"syllable":"Re","degree":"제2음","semitones":2,"resolvePath":[2,0],"resolveDesc":"으뜸음으로 내려가며 해결: 시 → 라","color":"peach","character":"불안하고, 찾는 듯하고, 한숨 같음","desc":"시는 으뜸음 라보다 온음 위에 있어요. 바로 반음 위에 도가 있어서 장조의 제2음보다 좁고 불안하게 느껴져요. 그래서 다시 라로 가라앉아요."},{"syllable":"Me","degree":"♭제3음 (단3도)","semitones":3,"resolvePath":[3,2,0],"resolveDesc":"음계를 따라 내려가며 해결: 도 → 시 → 라","color":"lilac","character":"쓸쓸하고, 어둡고 따뜻하며, 생각에 잠긴 듯함","desc":"도는 으뜸음 라보다 단3도 위에 있고, 이 조를 단조로 만드는 음이에요. 장조의 제3음보다 꼭 반음 낮아요. 이 한 음이 소리 전체를 슬프거나 생각에 잠긴 듯 물들여요."},{"syllable":"Fa","degree":"제4음 (완전4도)","semitones":5,"resolvePath":[5,3,2,0],"resolveDesc":"으뜸음으로 내려가며 해결: 레 → 도 → 시 → 라","color":"peach","character":"무겁고, 탄식하는 듯하고, 아래로 끌림","desc":"단조에서 레는 도보다 온음 위에 있어요. 단조의 버금딸림화음(iv)을 받치고, 도와 시를 지나 라로 가라앉아요."},{"syllable":"Sol","degree":"제5음 (완전5도)","semitones":7,"resolvePath":[7,8,10,12],"resolveDesc":"위의 으뜸음으로 올라가며 해결: 미 → 파 → 솔 → 라","color":"sage","character":"안정되고, 열려 있음. 두 번째 닻","desc":"으뜸음에서 완전5도 위라는 관계는 장조와 단조가 같아요. 미부터는 단음계의 위쪽 절반을 지나 높은 라까지 올라가요."},{"syllable":"Le","degree":"♭제6음 (단6도)","semitones":8,"resolvePath":[8,10,12],"resolveDesc":"위의 으뜸음으로 올라가며 해결: 파 → 솔 → 라","color":"lilac","character":"그립고, 아프고, 극적임","desc":"파는 미보다 반음 하나만 높아서 아래로 세게 끌려요(파 → 미). 슬픈 단조 멜로디에 흔한 움직임이에요. 여기서는 솔을 지나 높은 라로 올라가는 길을 들어요."},{"syllable":"Te","degree":"♭제7음 (단7도)","semitones":10,"resolvePath":[10,12],"resolveDesc":"위의 으뜸음으로 올라가며 해결: 솔 → 라","color":"peach","character":"부드럽고, 선법 같고, 이끎음의 압박이 없음","desc":"솔은 높은 라보다 온음 아래에 있어서 장조의 이끎음 시만큼 세게 끌리지 않아요. 힘 있게 끝맺으려고 화성단음계에서는 이 음을 반음 올려 솔♯으로 만들어요. 화음 진행의 장화음 V에서 그 소리가 들려요."}];
const KNOWLEDGE_ARTICLES_KO = [{"id":"art-why-ear-training","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 8.5a6 6 0 1 1 11.4 2.5c-.6 1.3-1.4 1.9-1.9 3.1-.4 1-.5 2.4-1.7 3.2A2.5 2.5 0 0 1 10 15\"/><path d=\"M10.5 8.5a2.2 2.2 0 0 1 4 1.2c0 .9-.6 1.4-1 2.2\"/><path d=\"M19.5 6.5a8 8 0 0 1 0 7\"/></svg>","badgeClass":"badge-sage","title":"음감 훈련은 왜 필요할까요?","subtitle":"훈련된 귀가 주는 것, 어떤 사람에게 맞는지, 어떻게 시작하는지","tag":"기초와 동기","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">음감 훈련은 왜 필요할까요?</span>
        <h2>머릿속과 음악을 잇는 다리</h2>
        <p class="article-lead">
          이런 적이 있을 거예요. 머릿속에 멜로디가 떠오르거나 좋아하는 노래가 들리는데, 악기를 잡으면 맞는 음을 찾을 때까지 한참을 더듬어요. <strong>음감 훈련</strong>은 바로 그 연결을 길러요. 귀에 들어온 소리를 무늬, 긴장, 리듬으로 바로 알아듣게 돼요.
        </p>

        <h3>음감 훈련을 하면 무엇이 좋아질까요?</h3>
        <ul class="article-steps-list">
          <li><strong>멜로디와 노래를 더 빨리 따요:</strong> 음을 하나하나 어림짐작하지 않아도 도약(<em>“완전5도 위로 갔네!”</em>)과 자주 나오는 코드 진행(<em>“I–V–vi–IV다!”</em>)을 바로 알아들어요.</li>
          <li><strong>더 자유롭게 연주하고, 즉흥 연주하고, 곡을 써요:</strong> 버금딸림화음, 이끎음, 당김음이 어떤 느낌인지 알면 잼을 할 때도, 곡을 쓸 때도, DAW에서 작업할 때도 다음에 어울리는 소리를 자신 있게 찾아요.</li>
          <li><strong>더 정확하게 노래하고 더 안정감 있게 합주해요:</strong> 음이 정말 맞는지, 두 성부가 어떻게 섞이는지, 밴드에서 함께 느끼는 박이 어디인지 귀가 더 빨리 알아차려요.</li>
          <li><strong>음표와 코드 기호를 마음속으로 들어요:</strong> 코드 악보나 멜로디가 더는 소리 없는 글자가 아니에요. 읽으면서 곧 무슨 일이 일어날지 마음속으로 함께 들려요.</li>
        </ul>

        <h3>이 훈련은 누구에게 맞을까요?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>처음 시작하는 사람과 궁금한 사람 (약 8세부터)</h5>
            <p>오래 레슨을 받지 않았어도, 악보를 잘 읽지 못해도 괜찮아요. 듣고 견주고 놀라면서 놀이처럼 배우고, 처음부터 소리를 진짜로 이해하게 돼요.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>악기를 연주하거나 노래하는 사람</h5>
            <p>기타, 피아노, 관악기를 연주하거나 노래하면서 악보에 덜 기대고 싶고, 밴드나 합창에서 화성의 흐름을 바로 느끼고 싶다면 딱 맞아요.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>송라이터, 비트메이커, 프로듀서</h5>
            <p>DAW에서 작업할 때 훈련된 귀는 코드 진행, 베이스 라인, 그루브, 그리고 킥·스네어·퍼커션의 주파수 역할을 알아듣는 데 도움이 돼요.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>실력을 더 높이려는 사람과 시험을 준비하는 사람</h5>
            <p>트라이톤 대리, 모든 반음계 음정, 시창에서 조를 자유롭게 바꾸는 단계까지 있어서 어려운 내용도 골라서 연습할 수 있어요.</p>
          </div>
        </div>

        <h3>가장 큰 오해: ‘절대음감’이 있어야 할까요?</h3>
        <p>
          <strong>아니에요!</strong> 비교할 소리 없이 음 하나만 듣고 이름을 말하는 절대음감은 아주 적은 사람만 가지고 있어요. 그리고 평소 음악을 하는 데는 거의 필요 없어요. 음악은 거의 모두 <strong>상대음감(기능으로 듣기)</strong>으로 살아 움직여요. 음과 화음이 <em>서로</em> 어떤 관계인가 하는 거예요.
        </p>

        <div class="article-highlight-box">
          <h4>바로 확인: 귀는 저절로 관계를 알아들어요</h4>
          <p>다장조든 바장조든 똑같아요. 앞뒤 흐름이 들리는 순간 귀는 딸림화음(<strong>V</strong>)의 긴장과 으뜸화음(<strong>I</strong>)으로 돌아오는 편안함을 느껴요:</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ 기본 화음 진행 (I – IV – V7 – I) 듣기</button>
        </div>

        <h3>이렇게 하면 느는 게 느껴져요 (10분 규칙)</h3>
        <ul class="article-steps-list">
          <li><strong>가끔 길게보다 짧게 자주:</strong> 일주일에 나흘, 5분에서 10분씩 하는 쪽이 일요일에 두 시간 몰아서 하는 것보다 훨씬 나아요.</li>
          <li><strong>적극적으로 함께하기:</strong> 찾는 음을 작게 흥얼거리고, 발로 박을 두드리고, 틀린 다음에는 <strong>고른 답</strong>과 <strong>문제</strong>를 견주어 들어 보세요.</li>
          <li><strong>부담 대신 호기심:</strong> 틀려도 맞힌 것만큼 뇌가 훈련돼요. 바로 견주어 들어야 귀가 작은 차이를 배워요.</li>
        </ul>
      </div>
    `},{"id":"art-talking-about-music","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z\"/><path d=\"M9.5 10v3\"/><path d=\"M12.5 8.5v6\"/><path d=\"M15.5 10.5v2\"/></svg>","badgeClass":"badge-peach","title":"음악을 어떻게 말로 나눌까요?","subtitle":"느낌, 이미지, 들은 것을 쉽게 나누기. 전문 용어는 필요 없어요","tag":"듣기와 대화","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">느낌과 말</span>
        <h2>악보도 전문 용어도 없이 음악 이야기하기</h2>
        <p class="article-lead">
          노래가 마음 깊이 와닿거나, 왠지 불안하게 하거나, 눈앞에 어떤 장면을 떠올리게 해요. 그런데 누가 <em>“어땠어?”</em> 하고 물으면 겨우 <em>“그냥 좋았어”</em>, <em>“별로였어”</em>만 나올 때가 많아요. 들은 것을 말하기는 왜 이렇게 어려울까요? 그리고 어떻게 하면 아주 쉬워질까요?
        </p>

        <p>
          많은 사람이 음악 이야기 앞에서 입을 다물어요. 악보나 전문 용어, 악기 이름을 먼저 알아야 말할 수 있다고 생각하기 때문이에요. 그렇지 않아요. 함께 음악을 들을 때, 공연이 끝난 뒤, 수업이나 연습에서 기술적인 <strong>왜</strong>가 중요한 때는 드물어요. 중요한 것은 <strong>무엇</strong>이에요. 무엇이 느껴지나요? 무엇이 들리나요? 곡이 흘러가면서 소리가 어떻게 달라지나요?
        </p>

        <div class="k-song-ref">
          <strong>알아 두면 좋아요:</strong> 전문 연주자, 영화 음악 작곡가, 오케스트라와 합창 지휘자도 평소에는 대부분 <em>감정, 이미지, 몸의 느낌</em>으로 말해요. <em>“처음에는 짙은 안개 같다가 중간부터 갑자기 하늘이 열려요”</em> 같은 한마디가 딱딱한 용어보다 음악을 훨씬 잘 전할 때가 많아요.
        </div>

        <h3>1. 가장 중요한 원칙: 평가에서 느낌으로</h3>
        <p>
          <em>“지루해”</em>, <em>“이상해”</em>, <em>“최고야”</em> 같은 평가는 대화를 끝내 버려요. 귀에서 정확히 무슨 일이 있었는지 아무도 모르기 때문이에요. <strong>느낀 것</strong>을 말하면 다른 사람도 함께 듣게 돼요. 간단한 세 걸음이 도움이 돼요:
        </p>
        <ul class="article-steps-list">
          <li><strong>곡의 어디에서?</strong> 느낌이 든 때를 짧게 짚어 주세요. <em>“맨 처음에”</em>, <em>“소리가 커지자마자”</em>, <em>“끝나기 직전에”</em>, <em>“갑자기 뚝 끊긴 데서”</em>.</li>
          <li><strong>거기서 나에게 무슨 일이?</strong> ‘나’를 중심으로 말해요. <em>“나한테는 …처럼 들려요”</em>, <em>“거기서 …가 느껴져요”</em>, <em>“내 귀에는 거기서 …해져요”</em>.</li>
          <li><strong>그 느낌은 무엇을 닮았나요?</strong> 공간, 온도, 움직임, 기분에 관한 평범한 말을 쓰세요. <em>“답답한”</em>, <em>“따뜻한”</em>, <em>“쫓기는 듯한”</em>, <em>“숨이 트이는 듯한”</em>.</li>
        </ul>

        <h3>2. 일상에서 쓰는 여섯 가지 느낌 영역</h3>
        <p>
          어려운 말을 많이 알 필요는 없어요. 음악이 우리 안에 일으키는 것은 거의 모두 누구나 바로 알아듣는 여섯 가지 일상 감각으로 그릴 수 있어요:
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>A. 기분과 감정의 색</h5>
            <p>‘슬프다’와 ‘기쁘다’에서 한 걸음 더 나아가 보세요. 혹시 <em>위로가 되는, 아련한, 그리운, 포근한, 너그러운, 당당한, 장난스러운, 비꼬는 듯한, 안절부절못하는, 신비로운, 여린, 달콤쌉싸름한</em> 느낌인가요? 섞인 느낌을 말하면 더 또렷해져요. <em>“처음에는 가볍게 들리는데 밑에 진지함이 깔려 있어요.”</em></p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>B. 공간, 거리, 빽빽함</h5>
            <p>그 순간이 얼마나 꽉 차고 얼마나 가깝게 느껴지나요? <em>좁은, 빽빽한, 꽉 뭉친, 넘치는, 묵직한</em> 쪽인가요, 아니면 <em>넓은, 바람이 통하는, 투명한, 정돈된, 부서질 듯한</em> 쪽인가요? <em>아주 가까이(귀에 대고 속삭이듯이)</em>인지, <em>멀리서 / 큰 홀에서처럼</em>인지도 도움이 돼요.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>C. 색, 온기, 촉감</h5>
            <p>소리를 만지거나 볼 수 있다고 상상해 보세요. <em>따뜻한, 금빛의, 벨벳 같은, 윤기 없는, 연기 같은, 흙냄새 나는, 부드러운</em> 소리인가요? 아니면 <em>차가운, 은빛의, 유리 같은, 밝은, 눈부신, 뾰족한, 모난, 까슬까슬한, 거친, 깡통 같은</em> 소리인가요? 무게도 도움이 돼요. <em>납처럼 무거운</em> 또는 <em>깃털처럼 가벼운</em>.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>D. 움직임과 몸의 끌림</h5>
            <p>몸이 무엇을 하나요? 또는 무엇을 하고 싶어 하나요? 살아 있는 말이 많아요. <em>앞으로 밀고 가는, 통통 튀는, 질질 끄는, 행진하는, 비틀거리는, 휘청이는, 빙글빙글 도는, 숨 가쁜, 느긋하게 기댄, 머뭇거리는</em>. 그리고 물어보세요. <em>나를 끌고 가나요, 아니면 멈춰 세우나요?</em></p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>E. 긴장, 숨, 흐름</h5>
            <p>곡마다 작은 여행 이야기가 있어요. <em>도움닫기, 기다림, 갈림길, 풀려남, 갑작스러운 멈춤, 물러남, 열린 질문, 도착, 여운</em>. <em>“거기서 저도 모르게 숨을 참게 돼요”</em>나 <em>“그때 비로소 마음이 놓여요”</em> 같은 말이 정확히 짚어 줘요.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>F. 소리들이 함께하는 모습</h5>
            <p>악기 이름을 몰라도 어울림을 그릴 수 있어요. <em>“한 목소리가 앞에 나와 이야기하고 나머지는 양탄자처럼 받쳐 줘요”</em>, <em>“묻고 답하는 놀이 같아요”</em>, <em>“모두 한마음으로 끌고 가요”</em>, <em>“갑자기 다 같이 한꺼번에 떠들어요”</em>.</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>듣기 체크: 전문 용어 없이 소리의 차이 느끼기</h4>
          <p>다음 짧은 세 쌍에서는 ‘맞는 음’을 신경 쓰지 말고, 몸에서 저절로 떠오르는 <strong>평범한 말</strong>에만 귀 기울여 보세요:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-dense">▶ 좁고 빽빽하게</button>
            <button class="btn-tool" data-play-custom="talk-open">▶ 넓고 시원하게</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-warm">▶ 따뜻하고 부드럽게</button>
            <button class="btn-tool" data-play-custom="talk-sharp">▶ 밝고 뾰족하게</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-drive">▶ 앞으로 밀고 가듯</button>
            <button class="btn-tool" data-play-custom="talk-float">▶ 떠 있는 듯 차분하게</button>
          </div>
        </div>

        <h3>3. 대화에 도움이 되는 말, 대화를 막는 말</h3>
        <p>
          좋은 뜻으로 한 말도 대화를 좁히거나 오해를 낳을 수 있어요. 아는 정도가 서로 다른 사람이 함께 있을 때 특히 그래요.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>막히고 흐릿한 말</h5>
            <p><strong>알맹이 없는 평가:</strong> “좋다 / 나쁘다 / 싸구려 같다 / 프로 같다 / 음악성이 없다.” 평가만 전할 뿐, 무엇이 마음에 닿았고 무엇이 거슬렸는지는 상대가 전혀 알 수 없어요.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>도움이 되고 이어 주는 말</h5>
            <p><strong>느낀 것을 구체적으로:</strong> “처음에는 차분한 분위기에 바로 빠져들었는데, 가운데에서는 너무 쫓기고 날카로워졌어요.”</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>잘 모르고 쓰는 전문 용어</h5>
            <p>“부딪치는 느낌이야”, “너무 뾰족해져”, “따뜻함이 부족해”라고 말하고 싶은데 ‘틀렸다’, ‘무조적이다’, ‘찌그러졌다’, ‘다이내믹이 너무 크다’, ‘음이 나갔다’라고 할 때가 있어요. 전문가는 이런 말을 전혀 다른 기술적인 뜻으로 알아들을 때가 많아요.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>솔직한 비유</h5>
            <p>꾸미지 않는 편이 나아요. “용어는 모르겠는데, 거기서 두 가지가 잠깐 서로 부딪치다가 다시 부드러워지는 느낌이에요.”</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>사람 평가와 딱지 붙이기</h5>
            <p>“저 사람은 감정이 없어”, “딱 엘리베이터 음악이네 / 그냥 상업 음악이야.” 이런 말은 깎아내리는 말이라 듣는 사람을 바로 움츠러들게 해요.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>순간과 대비를 말하기</h5>
            <p>“저한테는 이 부분 전체가 너무 고르게 흘러가서, 붙잡을 만한 작은 고리나 모서리가 아쉬워요.”</p>
          </div>
        </div>

        <h3>4. 말 바꾸기: ‘그냥 좀…’에서 또렷한 문장으로</h3>
        <p>
          흐릿한 느낌을 딱 맞는 문장으로 바꾸는 데는 작은 힌트 하나면 될 때가 많아요. 일상에서 쓰는 여섯 가지 예를 보면 얼마나 쉬운지 알 수 있어요:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>이 말 대신: “뭔가 이상해.”</strong>
              <span>이렇게: “거기서 뭔가 잠깐 부딪치는 느낌이에요. 불안정해서 잠깐 중심을 잃은 것 같아요.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>이 말 대신: “완전 지루해.”</strong>
              <span>이렇게: “저한테는 한참 같은 분위기예요. 듣다 보면 작은 변화나 새로운 출발을 기다리게 돼요.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>이 말 대신: “그냥 너무 좋아.”</strong>
              <span>이렇게: “넘어가는 데서 갑자기 확 트여요. 숨을 깊이 쉴 수 있을 것 같아요.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>이 말 대신: “왠지 너무 빨라.”</strong>
              <span>이렇게: “거기서는 일이 한꺼번에 몰려오는 느낌이에요. 빠르기는 그대로인데도 쫓기는 것 같아요.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>이 말 대신: “너무 시끄러워!”</strong>
              <span>이렇게: “큰 부분에서는 모든 소리가 바짝 붙어서 제 귀에는 딱딱하고 날카롭게 들려요.”</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>이 말 대신: “그냥 슬퍼.”</strong>
              <span>이렇게: “절망하는 느낌은 아니고, 조용히 뒤돌아보는 것 같아요. 늦은 저녁처럼 조금 위로가 돼요.”</span>
            </div>
          </div>
        </div>

        <h3>5. 상황별 도움말</h3>
        <ul class="article-steps-list">
          <li><strong>공연이 끝난 뒤나 친구와 음악을 들을 때:</strong> <em>“어땠어?”</em>만 묻지 말고 이렇게 물어보세요. <em>“어느 순간이 기억에 남아?”</em>, <em>“하루 중 언제, 아니면 어떤 영화 장면이 어울려?”</em>, <em>“어디서 지루해졌고, 어디서 확 빠져들었어?”</em></li>
          <li><strong>합창, 밴드, 수업에서:</strong> 의견을 줄 때는 바라는 것을 말하기 전에 지금 들리는 느낌부터 비춰 주세요. <em>“벌스는 벌써 참 여리고 차분하게 들려요. 마지막 부분은 조금 더 환하고 과감하면 좋겠어요.”</em> 배우거나 노래하는 쪽이라면 <em>“거기가 저한테는 답답해요 / 무거워요 / 쫓겨요”</em> 하고 편하게 말해 보세요. 선생님은 바로 그런 솔직한 느낌에서 다음을 이어 갈 수 있어요!</li>
          <li><strong>두 사람이 전혀 다르게 들을 때:</strong> 나에게는 <em>위로가 되는</em> 소리가 다른 사람에게는 <em>쓸쓸하거나</em> <em>차갑게</em> 들릴 수 있어요. 음악의 느낌에는 정답도 오답도 없어요. 저마다의 기억, 문화, 그날의 기분이 늘 함께 듣고 있어요. 바로 그 차이가 대화를 재미있게 해요.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>다음 음악 이야기를 위한 쪽지 (쉬운 질문 4가지)</h4>
          <p>말이 떠오르지 않을 때는 이 네 가지 가운데 <strong>하나</strong>만 골라 보세요:</p>
          <ul class="article-steps-list">
            <li><strong>색과 느낌:</strong> 따뜻하고 부드럽고 어두운가요? 아니면 밝고 차갑고 뾰족한가요?</li>
            <li><strong>공간:</strong> 좁고 가까운가요? 아니면 넓고 열려 있고 시원한가요?</li>
            <li><strong>움직임:</strong> 앞으로 밀고 가나요, 흔들흔들하나요, 덜컥거리나요? 아니면 가만히 있나요?</li>
            <li><strong>흐름:</strong> 어느 순간에 곡의 느낌이 갑자기 달라지나요?</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-musical-form","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-melody",{size:24}):"","badgeClass":"badge-sage","title":"음악 형식","subtitle":"노래 형식, 론도, 변주곡을 듣고 소나타 형식 이해하기","tag":"형식 듣기","extraCopy":{"sentence":["센텐스는 힘을 모아 나아가요","같은 세 음으로 센텐스(sentence)를 시작할 수도 있어요. 짧은 생각이 바로 한 번 더, 흔히 다른 높이에서 나와요. 그다음에는 조각이 짧아지면서 마침을 향해 달려가요. 악절(period)이 묻고 답한다면, 센텐스는 목표를 향해 달려요.","▶ 센텐스 듣기"],"strophic":["유절 가곡","절마다 가사는 새롭고 음악은 그대로예요. 그래서 1절만 들으면 벌써 따라 부를 수 있어요. 많은 동요와 민요가 이렇게 되어 있고, 슈베르트도 “들장미”를 유절 가곡으로 썼어요."],"through":["통절 가곡","여기서는 부분마다 새로운 음악이 나와요. 그래서 노래가 이야기를 한 걸음씩 따라갈 수 있어요. 슈베르트의 “마왕”이 그래요. 거기서는 두드리는 피아노가 전체를 하나로 묶어 줘요. 부분이 바뀌는 곳을 들어 보세요. 아는 것이 다시 나오나요?"],"bar":["바르 형식 AAB","똑같은 두 부분(슈톨렌)이 새로운 세 번째 부분(압게장)으로 이어져요. 중세 독일의 음유 시인 미네젱거가 이미 이렇게 절을 지었고, 나중에는 “눈 뜨라고 부르는 소리 있어” 같은 많은 코랄도 이 형식을 따랐어요. AABA와 달리 곡이 B로 끝나요."],"blues":["12마디 블루스","블루스의 절도 AAB를 따를 때가 많아요. 여기서는 네 마디짜리 줄이 세 개예요. 첫째 줄을 되풀이하고, 셋째 줄이 대답해요. 그 아래에서 코드는 1도, 4도, 5도, 곧 I, IV, V로 바뀌어요. 줄이 시작되는 곳을 들어 보세요. 둘째 줄은 IV로, 셋째 줄은 V로 시작해요."],"aaba":["AABA 노래 형식","많은 재즈 스탠더드가 이 설계를 따르고, 비틀스의 “Yesterday”도 그래요. 주제 A가 바로 두 번 나와서 귀에 남아요. 그다음 B, 곧 브리지가 새로운 것을 가져오고 끝을 열어 둬요. A가 돌아오기 전에 이어서 흥얼거려 보세요. 보통 한 부분이 여덟 마디인데, 여기서는 두 마디뿐이에요."],"verseChorus":"팝과 록 노래는 대개 벌스와 후렴을 번갈아 가요. 벌스는 매번 새 가사를 가져오고, 후렴은 같은 말로 돌아와요. 인트로, 프리코러스, 브리지가 어떻게 더해지는지는 여기에서 읽어 보세요:","sonataKey":"여기서는 악장 하나를 작게 줄여서 들어요. 1은 제1주제, 2는 제2주제, 화살표는 경과구예요. 1′은 바뀐 제1주제예요.","sonataCompare":"제1주제의 긴 음은 으뜸음 C예요. 제시부와 재현부를 바로 이어서 재생하고, 끝날 때마다 이 음을 흥얼거려 보세요. 제시부에서는 제2주제가 다른 음 G에서 끝나요. 재현부에서는 한 옥타브 아래에서 C를 다시 만나요."},"render":() => renderMusicalFormArticle({
      heading: "시작 부분은 언제 다시 나올까요?",
      lead: "곡의 형식은 부분들이 어떻게 이어지는지를 말해요. 시작 부분을 흥얼거린 다음 세 가지에 귀 기울여 보세요. 어디서 반복이 들리나요? 무엇이 달라졌나요? 어디서 뚜렷한 대조가 들리나요?",
      periodTitle: "동기에서 악절까지",
      period: "동기는 짧고 뚜렷한 음악적 아이디어예요. 동기 여러 개가 모이면 한 호흡에 부를 수 있는 프레이즈가 돼요. 여기서는 처음 세 음을 들어 보세요. 악절의 두 절반이 모두 이 음으로 시작해요. 앞 악구는 물음처럼 열려 있고, 뒤 악구는 더 뚜렷한 끝맺음으로 대답해요.",
      periodPlay: "▶ 물음과 대답 듣기",
      letters: "더 큰 단락에는 글자를 붙여요. 첫 단락은 A예요. 그대로 돌아오면 다시 A라고 써요. 조금 바뀐 것은 A′, 새로운 부분은 B예요. 아래의 작은 예에서는 부분마다 두 마디예요.",
      binary: ["두도막 형식", "A는 두 번 뛰어오른 다음 첫 음으로 돌아와요. B는 높은 음에서 시작해 긴 음 세 개로 내려와요. 여기서는 B에서 곡이 끝나요."],
      ternary: ["세도막 형식", "똑같은 시작이 들려요. B가 끝날 때 A의 처음 음들을 흥얼거려 보세요. 이번에는 첫 부분 전체가 돌아와 가운데를 감싸요."],
      rondo: ["론도", "A가 주제(르프랭)로 자꾸 돌아와요. 그 사이에는 서로 다른 삽입부(쿠플레)가 있어요. 낮은 같은 음이 짧게 세 번 울리는 것으로 C를 알아챌 수 있나요?"],
      variations: ["주제와 변주", "주제 A는 어느 변주에서나 알아들을 수 있어요. A′에서는 리듬만 바뀌어요. A″에서는 더해진 음이 멜로디의 도약을 이어 줘요. 처음 음과 마지막 음에 귀 기울여 보세요."],
      sonataTitle: "소나타 형식",
      sonata: "소나타에는 악장이 여러 개 있을 수 있어요. 소나타 형식은 한 악장의 짜임새를 말해요. 들으면서 익숙한 주제가 어떤 조로 돌아오는지 살펴보세요.",
      stages: [
        ["제시부", "제1주제가 예를 들어 다장조로 시작해요. 연결구가 제2주제로 이끌고, 여기서는 사장조예요."],
        ["발전부", "짧은 동기가 여러 조를 돌아다녀요. 어쩌면 리듬으로만 알아들을 수 있을 거예요."],
        ["재현부", "제1주제가 돌아와요. 이제 제2주제도 으뜸조인 다장조로 울려요. 코다가 악장을 마무리하기도 해요."]
      ],
      tipTitle: "나의 듣기 계획",
      tip: "좋아하는 곡의 형식을 글자로 차례차례 적어 보세요. 처음 들을 때는 쉼이나 뚜렷한 끝맺음에 경계를 표시해요. 두 번째에는 경계마다 새로운 것이 시작되는지 확인해요. 가사만 바뀌고 음악이 같으면 글자도 그대로예요.",
      more: "멜로디와 노래 형식"
    })},{"id":"art-music-history","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("nav-knowledge",{size:24}):"","badgeClass":"badge-lilac","title":"음악사와 시대","subtitle":"중세부터 오늘까지 일곱 정거장. 들어 볼 예와 추천 작품이 있어요","tag":"듣기와 배우기","render":() => renderMusicHistoryArticle({
      heading: "성부가 몇 개 들리나요?",
      lead: "처음 두 예를 바로 이어서 들어 보세요. 멜로디는 그대로예요. 두 번째 성부가 들어오면 무엇이 달라지나요?",
      examples: "연도는 서양 예술음악의 대략적인 기준이에요. 양식은 서로 겹쳐요. 듣기 버튼은 따로 만든 짧은 예를 들려줘요. 소개한 작품은 그다음에 직접 찾아 들어 보세요.",
      since: "1945년부터",
      listen: "추천 음악",
      medieval: ["중세", "수도원에서 힐데가르트 폰 빙엔은 예배를 위한 노래를 지었어요. 여러 사람이 같은 멜로디를 부르면 들리는 성부는 하나예요. 이것을 단성음악이라고 해요. 중세에는 다성음악도 발전하기 시작했어요.", "멜로디 하나"],
      renaissance: ["르네상스", "악보 인쇄 덕분에 음악이 멀리까지 퍼졌어요. 조스캥 데 프레의 모테트에서는 한 성부가 다른 성부의 멜로디를 이어받아요. 예에서 낮은 성부가 높은 성부의 시작을 어떻게 따라 하는지 들어 보세요. 이것을 모방이라고 해요.", "두 성부"],
      baroque: ["바로크", "베네치아에 첫 공공 오페라 극장이 생겼어요. 비발디부터 바흐까지는 통주저음이 바탕을 이룰 때가 많았어요. 베이스 선율 위에서 하프시코드나 류트가 화음을 연주했어요. 여기서는 똑같은 작은 음형이 베이스 위에서 한 걸음씩 내려가요. 이것이 동형진행이에요.", "동형진행"],
      classical: ["빈 고전파", "하이든, 모차르트, 베토벤이 빈의 음악회를 이끌었어요. 펼친화음 반주에 귀 기울여 보세요. 그 위에서 멜로디가 두 번 똑같이 시작해요. 어느 끝맺음이 물음처럼, 어느 끝맺음이 대답처럼 들리나요?", "물음과 대답"],
      romantic: ["낭만주의", "살롱과 연주회장에서 피아노가 멜로디를 노래했어요. 클라라 슈만과 프레데리크 쇼팽은 직접 피아니스트로 무대에 섰어요. 맨 위 성부를 따라가 보세요. 반음씩 가라앉다가 마지막에 다시 올라가요.", "반음계 선율"],
      modern: ["20세기 초", "파리에서 작곡가들이 음색과 리듬을 실험했어요. 스트라빈스키의 발레 “봄의 제전”에서는 강세가 깜짝 놀라게 해요. 여기서 고른 박 여덟 개를 세어 보세요. 강세가 그것을 3박 두 묶음과 2박 한 묶음으로 나눠요.", "강세 3 + 3 + 2"],
      contemporary: ["전후부터 오늘까지", "전자 음악, 미니멀 음악을 비롯한 많은 양식이 나란히 있어요. 스티브 라이히는 되풀이되는 패턴을 써요. 캐럴라인 쇼는 “Partita for 8 Voices”에서 노래, 말, 속삭임을 이어요. 여기서는 되풀이할 때마다 음이 하나씩 늘어요.", "자라나는 패턴"],
      tipTitle: "특징 하나로는 부족해요",
      tip: "바로크와 미니멀 음악을 견주어 보세요. 두 예 모두 반복이 들려요. 음형이 다른 음높이로 옮겨 가나요, 아니면 길어지나요? 먼저 들리는 것을 말로 나타낸 다음 시대를 정해 보세요.",
      world: "세계의 음악 체계"
    })},{"id":"art-musical-genres","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-ensembles",{size:24}):"","badgeClass":"badge-peach","title":"음악 장르","subtitle":"소나타부터 레퀴엠까지. 누가, 무엇을 위해 연주할까요?","tag":"듣기와 배우기","render":() => renderMusicalGenresArticle({
      heading: "편성에서 무엇을 알 수 있을까요?",
      lead: "바이올린과 피아노가 함께 연주해요. 그러면 소나타일까요? 편성은 첫 번째 실마리예요. 갈래, 곧 작품의 종류를 알려면 쓰임새와 가사와 짜임새도 살펴야 해요.",
      exampleTitle: "작품 하나, 질문 셋",
      example: "베토벤 5번은 무엇인가요? 교향곡이에요. 이것이 갈래예요. 1악장은 어떻게 짜여 있나요? 소나타 형식을 따라요. 어느 시대의 작품인가요? 빈 고전파예요.",
      demos: "듣기 버튼은 이 글을 위해 만든 짧은 예를 들려줘요. ‘추천 음악’에는 이어서 들을 작품이 하나씩 있어요.",
      listen: "추천 음악",
      instruments: "누가 멜로디를 맡나요?",
      sonata: ["소나타", "소나타에는 악장이 여러 개일 때가 많아요. 악기 하나를 위한 곡도, 둘을 위한 곡도 있어요. 여기서는 피아노가 바이올린에 대답해요. 마지막에는 둘이 함께 연주해요.", "바이올린과 피아노"],
      quartet: ["현악 4중주", "이 이름은 연주하는 무리와 그들을 위한 작품을 모두 가리켜요. 바이올린 두 대, 비올라, 첼로가 저마다 자기 성부를 연주해요. 가장 낮은 악기부터 가장 높은 악기까지 차례로 들어오는 것을 세어 보세요.", "네 번 들어오기"],
      symphony: ["교향곡", "교향곡은 대개 악장이 여러 개인 관현악 작품이에요. 악기 하나가 잠깐 앞으로 나오기도 해요. 금관악기가 현악기의 멜로디를 어떻게 이어받는지 들어 보세요.", "오케스트라"],
      concerto: ["협주곡", "독주 악기가 오케스트라의 짝이 되어 마주 서요. 시작은 교향곡의 예와 똑같아요. 이번에는 피아노가 빠른 패시지로 대답하고, 그다음 오케스트라 전체가 돌아와요. 모두 함께 연주하는 것을 투티라고 해요.", "독주와 투티"],
      movement: "음악은 어떻게 움직이나요?",
      march: ["행진곡", "고른 발걸음이 행진곡의 특징이고, 주로 2/4박자나 4/4박자예요. 예를 들으며 계속 하나, 둘을 세어 보세요. 첫 박에 낮은 베이스음이 울려요.", "2박자 계열"],
      waltz: ["왈츠", "왈츠는 3박자의 춤이에요. 멜로디의 음은 행진곡과 똑같아요. 이제 베이스음 다음에 가벼운 화음이 몇 번 들리나요?", "3박자 계열"],
      suite: ["모음곡", "모음곡은 독립된 여러 곡을 하나로 묶어요. 바로크 모음곡에서는 알르망드, 쿠랑트, 사라반드, 지그 같은 춤곡이 이어질 때가 많아요. 발레 음악으로 모음곡을 만들기도 해요."],
      voices: "목소리는 무엇을 이야기하나요?",
      lied: ["예술가곡", "대개 노래하는 성부와 피아노가 시에 곡을 붙여요. 피아노는 장면을 들려주거나 노래에 말을 덧붙이기도 해요. 여기서는 가사 없는 노래의 멜로디를 피아노가 이어받아요.", "노래와 피아노"],
      opera: ["오페라", "무대 위에서 성악가가 이야기 속 인물을 연기해요. 레치타티보는 말의 리듬을 따를 때가 많아요. 아리아에서는 인물이 한 감정에 머무를 수 있어요."],
      oratorio: ["오라토리오", "독창, 합창, 오케스트라가 주로 성경 이야기를 들려주고, 대개 연기는 하지 않아요. 여기에도 아리아와 레치타티보가 있어요. 그래서 아리아 한 곡만 듣고는 오페라인지 오라토리오인지 알기 어려워요."],
      texts: "어떤 글에 곡을 붙였나요?",
      cantata: ["칸타타", "칸타타는 노래와 악기를 위한 여러 부분을 이어요. 종교적인 것도, 세속적인 것도 있어요. 바흐는 정해진 일요일과 축일을 위해 교회 칸타타를 많이 썼어요."],
      mass: ["미사곡", "미사곡은 키리에, 글로리아, 크레도, 상투스, 아뉴스 데이 같은 전례문에 곡을 붙인 것이에요. 예에서 합창의 네 성부가 같은 리듬으로 화음에서 화음으로 어떻게 옮겨 가는지 들어 보세요.", "합창 네 성부"],
      requiem: ["레퀴엠", "레퀴엠은 본래 죽은 이를 위한 미사예요. 첫머리 “Requiem aeternam”(영원한 안식)에서 이름이 왔어요. 나중에는 떠난 이를 기리는 자유로운 작품도 생겼어요."],
      tipTitle: "한 번 더 들어 보세요",
      tip: "교향곡과 협주곡을 견주어 보세요. 똑같은 시작에 누가 대답하나요? 작품 전체를 들을 때는 그 악기가 거듭 앞장서는지 살펴보세요. 짧은 독주 하나만으로는 협주곡이라고 할 수 없어요.",
      more: "오케스트라와 앙상블"
    })},{"id":"art-4chords","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>","badgeClass":"badge-peach","title":"네 코드 현상","subtitle":"수많은 세계적 히트곡이 같은 네 코드로 충분한 까닭","tag":"코드 진행과 팝","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">팝 음악의 코드 진행</span>
        <h2>네 코드만으로 어떻게 히트곡 1,000개가 나올까요?</h2>
        <p class="article-lead">
          비틀스(<em>Let It Be</em>)부터 아델(<em>Someone Like You</em>), 그린 데이와 테일러 스위프트까지, 똑같은 공식을 자꾸 만나요: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>공식을 바로 들어 보세요 (다장조: C – G – Am – F):</h4>
          <p>마디마다 분위기가 어떻게 바뀌는지 귀 기울여 보세요:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 팝 코드 진행 (I – V – vi – IV) 재생</button>
        </div>

        <h3>네 마디에 담긴 심리</h3>
        <ul class="article-steps-list">
          <li>
            <strong>1마디 – 으뜸화음 (I):</strong> 모든 것이 안정되고 또렷하고 익숙하게 시작돼요. 집이 어디인지 바로 알 수 있어요.
          </li>
          <li>
            <strong>2마디 – 딸림화음 (V):</strong> 공간이 넓어지고 처음으로 앞으로 나아가려는 힘이 생겨요.
          </li>
          <li>
            <strong>3마디 – 버금가온화음 (vi):</strong> 여기서 마법이 일어나요! 으뜸화음으로 돌아가는 대신 <em>거짓종지</em>처럼 옆길로 빠져요. 갑자기 따뜻하고 살짝 애틋한 감정이 노래에 섞여요.
          </li>
          <li>
            <strong>4마디 – 버금딸림화음 (IV):</strong> 네 번째 마디는 물음을 아직 다 풀지 않고, 숨을 들이쉰 채 열어 둬요. 그래서 1마디로 매끄럽게 되돌아가기에 딱 좋아요!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>시작하는 곳을 바꾸는 요령</h4>
          <p>
            많은 프로듀서가 똑같은 네 코드를 쓰면서 루프를 세 번째 코드, 곧 마이너 코드인 vi에서 시작해요(<strong>vi – IV – I – V</strong>). 토토도 <em>Africa</em> 후렴에서 그렇게 해요. 그러면 같은 루프가 바로 더 극적이고 진지하게 들려요. 린킨 파크의 <em>Numb</em>나 이글아이 체리의 <em>Save Tonight</em>이 그래요:
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ 마이너로 시작하는 버전 (vi – IV – I – V) 비교하기</button>
        </div>
      </div>
    `},{"id":"art-gravity","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 4v7a6 6 0 0 0 12 0V4\"/><line x1=\"4\" y1=\"4\" x2=\"8\" y2=\"4\"/><line x1=\"16\" y1=\"4\" x2=\"20\" y2=\"4\"/><line x1=\"6\" y1=\"8\" x2=\"8\" y2=\"8\"/><line x1=\"16\" y1=\"8\" x2=\"18\" y2=\"8\"/></svg>","badgeClass":"badge-sage","title":"귓속의 자석: 이끎음과 트라이톤","subtitle":"반음 두 개가 어떻게 해결을 바라게 만들까요","tag":"긴장과 해결","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">화성의 중력</span>
        <h2>음악은 왜 자석처럼 우리를 끌어당길까요?</h2>
        <p class="article-lead">
          음악을 들을 때 우리는 음을 따로따로 듣지 않아요. 음과 음 사이의 힘을 느껴요. 마치 중력이나 자석 같아요. 주로 두 가지가 그 힘을 만들어요.
        </p>

        <h3>1. 이끎음 (7 → 1)</h3>
        <p>
          장음계에서 7음(다장조의 <strong>B</strong>, 계이름 시)과 그 위 으뜸음(<strong>C</strong>, 계이름 도) 사이는 겨우 반음 하나예요. 음계를 C에서 B까지 연주하고 갑자기 멈추면 귀가 가만히 있지 못해요:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ B까지만 음계 (해결 안 됨!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ 해결 B → C 듣기</button>
        </div>

        <h3>2. 안으로 모이는 트라이톤 (V7 → I)</h3>
        <p>
          딸림화음(G–B–D)에 단7도 음(<strong>F</strong>)을 더하면 끌어당기는 힘이 더 세져요. 이제 <strong>G7</strong> 안에서 두 음이 <strong>트라이톤</strong> 간격으로 부딪쳐요:
        </p>
        <ul class="article-steps-list">
          <li><strong>B</strong>(7음, 시)는 반음 위 <strong>C</strong>(도)로 가고 싶어 해요.</li>
          <li><strong>F</strong>(4음, 파)는 반음 아래 <strong>E</strong>(미)로 가고 싶어 해요.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>두 음만 따로, 안으로 모이는 소리를 들어 보세요:</h4>
          <p>먼저 F와 B가 함께 울리고(긴장), 그다음 안쪽의 E와 C로 모여요(해결):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ 트라이톤의 해결 (F+B → E+C) 듣기</button>
        </div>
      </div>
    `},{"id":"art-minor-plagal","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z\"/></svg>","badgeClass":"badge-lilac","title":"소름 돋는 비결: 단조의 버금딸림화음 (iv → I)","subtitle":"비틀스부터 라디오헤드, 디즈니까지: 장조가 잠깐 애틋해질 때","tag":"곡 쓰기의 비밀","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">화성의 색</span>
        <h2>팝 음악에서 가장 아름다운 코드 바꿈?</h2>
        <p class="article-lead">
          따뜻한 여름날(장조의 으뜸화음 <strong>I</strong>)을 떠올려 보세요. 밝은 구름이 다가오고(버금딸림화음 <strong>IV</strong>), 갑자기 하늘이 잠깐 금빛으로 애틋하게 물들었다가 다시 해가 비쳐요.
        </p>

        <h3>IV → iv → I에서는 무슨 일이 일어날까요?</h3>
        <p>
          다장조의 버금딸림화음은 <strong>F 메이저 코드(F – A – C)</strong>예요. 가운데 음 <strong>A</strong>를 반음 내려 <strong>A♭</strong>으로 바꾸면 <strong>F 마이너 코드(iv)</strong>가 돼요. 이 <strong>A♭</strong>은 같은으뜸음조인 다단조에서 ‘빌려온’ 음이고, 이어서 C 메이저 코드의 <strong>G</strong>로 부드럽게 미끄러져 내려가요(<strong>A → A♭ → G</strong>).
        </p>

        <div class="article-highlight-box">
          <h4>바로 견주어 들어 보세요:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ 보통: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ 마이너를 넣어서: C – F – Fm – C</button>
          </div>
        </div>

        <h3>바로 이 효과가 나오는 유명한 노래</h3>
        <ul class="article-steps-list">
          <li><strong>비틀스 – “In My Life”</strong></li>
          <li><strong>라디오헤드 – “Creep”</strong> (벌스와 후렴 내내: G – B – C – Cm)</li>
          <li><strong>오아시스 – “Don’t Look Back in Anger”</strong> (프리코러스)</li>
          <li><strong>그린 데이 – “Wake Me Up When September Ends”</strong></li>
        </ul>
      </div>
    `},{"id":"art-physics-waves","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 12c2.5-6 5.5-6 8 0s5.5 6 8 0 3.5-3 4-2\"/></svg>","badgeClass":"badge-sage","title":"협화와 불협화: 공기의 물결이 춤출 때","subtitle":"협화의 스펙트럼부터 임계 대역, 맥락의 마법까지","tag":"물리와 음향","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">물리와 심리 음향</span>
        <h2>불협화는 ‘틀린 소리’가 아니라 긴장이에요!</h2>
        <p class="article-lead">
          <strong>협화</strong>라고 하면 ‘예쁘다’, <strong>불협화</strong>라고 하면 ‘틀렸다’를 떠올리기 쉬워요. 사실 둘은 음악이 이야기를 할 수 있게 해 주는 두 극이에요. 협화는 <em>도착과 쉼</em>, 불협화는 다음 소리로 가는 <em>출발, 자극, 힘</em>이에요.
        </p>

        <div class="article-highlight-box">
          <h4>간단한 테스트: 긴장은 풀림을 바라요</h4>
          <p>가만히 쉬기만 하는 코드 진행을 먼저 듣고, 바로 이어서 걸림음의 부딪침이 시원하게 풀리는 진행을 들어 보세요:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ 협화만 (움직임 없음)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ 부딪침 → 해결</button>
          </div>
        </div>

        <h3>1. 흑백이 아니에요: 네 단계 스펙트럼</h3>
        <p>
          피타고라스는 벌써 줄을 나누면서 알아냈어요. 진동수 비를 이루는 정수가 작을수록 두 음은 하나처럼 더 잘 섞여요. 음악 이론에서는 섬세하게 네 단계로 나눠요:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. 완전 협화 (가장 잘 섞임)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">옥타브(2:1), 완전5도(3:2), 완전4도(4:3): 매끄럽고 안정돼서 두 소리로 나뉘어 들리지 않을 정도예요. 파워 코드, 열린 지속음, 마지막 화음에 딱 맞아요.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ 옥타브 (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ 완전5도 (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ 완전4도 (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. 불완전 협화 (따뜻하고 색깔 있음)</span>
              <span>5:4 · 6:5 · 5:3 · 8:5</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">장·단3도와 장·단6도: 저마다의 개성이 넉넉해서 장화음과 단화음의 색을 살려 줘요. 재미있는 사실: 중세 초기에는 3도도 불협화로 여겼어요. 르네상스에 와서야 협화의 중심이 됐어요!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ 장3도 (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ 단3도 (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ 장6도 (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. 부드러운 불협화 (은근한 자극과 흐름)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">장2도와 단7도는 기분 좋게 움직이는 부딪침을 만들어요. 재즈의 7화음, 블루스, 요즘 발라드에 빠질 수 없어요.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ 장2도 (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ 단7도 (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. 날카로운 불협화 (큰 에너지와 거칠기)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">단2도, 장7도, 트라이톤은 빠른 맥놀이와 함께 부딪쳐요. 물속에서 다가오는 “죠스”처럼, 풀리기 직전의 이끎음처럼요.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ 트라이톤 (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ 장7도 (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ 단2도 (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. 그때 속귀에서는 무슨 일이 일어날까요?</h3>
        <ul class="article-steps-list">
          <li><strong>임계 대역 (달팽이관):</strong> 달팽이관의 바닥막에는 주파수마다 담당하는 자리가 나란히 있어요. 두 음이 너무 가까우면(주파수 차이가 약 15–20% 미만이면) 같은 털세포가 동시에 자극을 받아서 거칠게 떨리는 소리(‘거칠기’)로 느껴져요.</li>
          <li><strong>저음의 효과 (Lower Interval Limit):</strong> 낮은 베이스 음역에서는 헤르츠 간격이 아주 좁아져요! <code>C2</code>(65 Hz)와 <code>E2</code>(82 Hz)는 겨우 17 Hz 차이예요. 본래 ‘다정한’ 장3도도 거기서는 같은 임계 대역에 들어가서 뭉개지기 시작해요. 가운데 음역(<code>C4 + E4</code>, 68 Hz 차이)에서는 똑같은 음정이 환하고 또렷하게 들려요.</li>
          <li><strong>부딪치는 배음:</strong> 자연스러운 음에는 언제나 작은 배음이 함께 울려요. <code>C4 + B4</code>(장7도)에서는 C4의 첫 배음이 <code>C5</code>예요. 이 음이 <code>B4</code>와 겨우 반음 차이로 부딪쳐요!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>좁고 거칠게 (낮은 음역)</h5>
            <p>두 음이 속귀의 같은 임계 대역에 몰려요:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ 베이스의 장3도 (C2+E2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ 베이스의 단2도 (C2+D♭2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>맑고 또렷하게 (가운데 / 넓게)</h5>
            <p>같은 음정도 더 높거나 넓게 벌리면 깨끗하게 나뉘어 들려요:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ 가운데의 장3도 (C4+E4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ 넓게 벌려서 (C3+D♭5)</button>
          </div>
        </div>

        <h3>3. 맥락의 마법: 화음이 부딪침을 빛으로 바꾸는 방법</h3>
        <p>
          음이 날카로운지 황홀한지는 물리만이 아니라 음악 기억과 함께 울리는 음도 정해요. 두 음을 따로 들은 다음, 똑같은 음정이 풍성한 화음 안에 들어 있을 때를 들어 보세요:
        </p>

        <div class="article-highlight-box">
          <h4>실험: 장7도 C + B (15 : 8)</h4>
          <p><strong>C4 + B4</strong>만 연주하면 귀에 뾰족하게 부딪쳐요. 그 사이에 E4와 G4를 넣으면(<strong>Cmaj7</strong>) 뇌는 따뜻하고 잘 어울리는 코드로 들어요. 날카로움이 금빛 재즈의 윤기로 바뀌어요!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ 따로: C4 + B4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ 코드 안에서: Cmaj7 (C–E–G–B)</button>
          </div>
        </div>
      </div>
    `},{"id":"art-song-tricks","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"음정을 외우기 좋은 노래들","subtitle":"죠스부터 스타워즈, 심슨 가족까지","tag":"실전 안내","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">연습에 도움이 되는 기억법</span>
        <h2>노래의 첫머리로 음정 알아듣기</h2>
        <p class="article-lead">
          평소에 음정을 바로 알아듣는 가장 빠른 방법은, 첫머리에 바로 그 도약이 나오는 익숙한 노래를 머릿속에 두는 거예요. “생일 축하합니다”, “Seven Nation Army”, “작은 별”에서는 첫 음이 되풀이된 다음에 도약이 나와요. 위로 가는 중요한 음정을 한눈에 볼 수 있게 모았어요.
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>단2도 (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong>
              <span>죠스</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ 듣기</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>장2도 (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong>
              <span>학교종(솔 → 라) / 생일 축하합니다</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ 듣기</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>단3도 (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ 듣기</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>장3도 (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong>
              <span>성자의 행진 / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ 듣기</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>완전4도 (P4)</strong>
              <span>애국가 / 바그너 결혼 행진곡</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ 듣기</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>트라이톤 (TT)</strong>
              <span>심슨 가족 / 마리아 (웨스트 사이드 스토리)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ 듣기</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>완전5도 (P5)</strong>
              <span>작은 별 / 스타워즈</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ 듣기</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>장6도 (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ 듣기</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>완전8도 (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ 듣기</button>
          </div>
        </div>
      </div>
    `},{"id":"art-functional","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><polygon points=\"15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5\"/></svg>","badgeClass":"badge-lilac","title":"상대음감과 절대음감","subtitle":"음의 역할을 듣는 것이 음이름 맞히기보다 훨씬 음악적인 까닭","tag":"방법","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">배경과 교육 방법</span>
        <h2>왜 주파수보다 관계가 더 중요할까요?</h2>
        <p class="article-lead">
          ‘귀가 좋다’는 말을, 커피잔이 달그락거리는 소리를 듣고 바로 “방금 F♯이었어!” 하고 말하는 것(이른바 <em>절대음감</em>)으로 생각하는 사람이 많아요. 하지만 음악은 사실 전혀 다르게 움직여요.
        </p>

        <h3>음 하나만으로는 아직 느낌이 없어요</h3>
        <p>
          같은 음 <strong>E</strong>도 <strong>다장조</strong>에서는 따뜻하고 환하고 편안해요. 거기서는 3음 <em>미</em>이기 때문이에요. 그런데 똑같은 <strong>E</strong>를 <strong>바장조</strong>에서 연주하면 갑자기 팽팽하게 앞으로 끌려요. 거기서는 이끎음 <em>시</em>이기 때문이에요!
        </p>

        <div class="article-highlight-box">
          <h4>아하! 실험: 같은 음 E4의 두 가지 역할</h4>
          <p>똑같은 목표 음 <strong>E4</strong>를 두 번 들어 보세요. 한 번은 C 메이저 코드 다음에(편안함), 한 번은 F 메이저 코드 다음에(긴장):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ 다장조의 E4 (편안한 미)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ 바장조의 E4 (팽팽한 시)</button>
          </div>
        </div>

        <p>
          그래서 여기서는 <strong>기능으로 듣는 상대음감</strong>을 연습해요. 음이나 화음이 전체에서 어떤 <em>역할</em>을 하는지 귀가 배워요. 이 힘은 바로 12개 조 모두에서 통해요. 한국의 음악 수업에서 계이름(이동도법)으로 노래하는 것도 같은 생각이에요!
        </p>
      </div>
    `},{"id":"art-world-music-cultures","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"2\" y1=\"12\" x2=\"22\" y2=\"12\"/><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"/></svg>","badgeClass":"badge-lilac","title":"세계의 음악 체계: 12음, 미분음, 문화","subtitle":"서양 피아노가 수많은 소리 세계 가운데 하나일 뿐인 까닭","tag":"세계 음악과 음향","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">문화, 조율, 미분음</span>
        <h2>12음 격자는 자연법칙이 아니라 발명품이에요</h2>
        <p class="article-lead">
          피아노, 기타, 서양 팝 음악과 함께 자라면 옥타브를 고정된 반음 12개로 나누는 것이 모든 음악의 자연스러운 바탕이라고 생각하기 쉬워요. 하지만 지구를 한 바퀴 둘러보면 그렇지 않아요. 옥타브를 22개나 53개의 단계로 섬세하게 나누기도 하고, 음을 건반 사이로 일부러 구부리기도 하고, 악단 전체를 맥놀이가 생기게 조율하기도 해요. 서양식 화음 진행 없이 몇 시간씩 이야기를 풀어 가는 음악도 있어요.
        </p>

        <h3>1. 서양의 고민: 피아노를 왜 ‘살짝 어긋나게’ 조율했을까요?</h3>
        <p>
          자연의 물리에서 음정은 깔끔한 정수비로 진동해요(<em>순정률</em>). 순정 완전5도는 정확히 <code>3:2</code>(약 701.96센트), 순정 장3도는 <code>5:4</code>(386.31센트)예요. 그런데 순정 완전5도를 열두 번 쌓으면 일곱 옥타브 위에 꼭 맞게 닿지 않고 약 <strong>23.5센트</strong>가 남아요(<em>피타고라스 콤마</em>). 음이 고정된 건반 악기에서는 한 조를 수정처럼 맑게 맞추면 먼 조가 끔찍하게 어긋나 버려요.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>서양의 해결책 (19세기부터 오늘까지)</h5>
            <p>조마다 고유한 색이 남아 있던 여러 <em>웰 템퍼라먼트</em>(바흐의 시대)가 수백 년 이어진 다음, <strong>12평균율(12-TET)</strong>이 자리 잡았어요. 반음 12개가 모두 수학적으로 정확히 <code>100센트</code>예요. 그 대신 귀는 작은 값을 치러요. 장3도는 모두 약 <strong>+14센트</strong> 높고, 완전5도는 모두 <strong>−2센트</strong> 좁아요. 대신 12개 조를 자유롭게 옮겨 다니고, 오케스트라 전체로 화음을 <em>세로로</em> 쌓을 수 있어요.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>세계 여러 문화의 길</h5>
            <p>정교한 한 줄기 멜로디(<em>가로</em>)나 계속 울리는 으뜸음(<em>드론, 지속음</em>)에 집중하는 전통에서는 5도권을 가로지르는 조바꿈이 필요 없어요. 크기가 똑같은 반음을 일부러 쓰지 않고, 그 대신 종소리처럼 맑은 배음, 건반 사이의 섬세한 감정, 셀 수 없이 많은 음계의 색(<em>마캄</em>, <em>라가</em>, <em>다스트가</em>)을 얻어요.</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>비교 듣기: 순정 3화음과 서양의 12평균율</h4>
          <p>먼저 물리적으로 순수한 장3화음(<code>4:5:6</code>, 완전5도 <code>3:2</code>, 장3도 <code>5:4</code>)을 듣고, 바로 이어서 12평균율로 조율한 같은 C 메이저 코드를 들어 보세요. 12평균율의 3도에서 살짝 일렁이는 소리에 귀 기울여 보세요!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ 순정 장3화음 (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ 12평균율</button>
          </div>
        </div>

        <h3>2. ‘미분음’은 무슨 뜻일까요? (센트와 콤마)</h3>
        <p>
          피아노 격자 밖의 음높이를 정확히 재려고 음향학자는 옥타브를 정확히 <strong>1,200센트</strong>로 나눠요. 서양의 반음 하나가 꼭 <code>100센트</code>예요. 그 사이에 엄청난 우주가 펼쳐져 있어요:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>귀가 구별할 수 있는 한계</strong>
            잘 들리는 음역에서는 훈련된 귀가 <strong>3–6센트</strong> 차이부터 알아차려요. 길게 끄는 음에서는 미세한 맥놀이나 음색 변화 덕분에 더 잘 들려요.
          </div>
          <div class="physics-fact-item">
            <strong>4분음과 4분의 3음</strong>
            <strong>4분음</strong>은 <code>50센트</code>, 중립적인 <strong>4분의 3음</strong>은 <code>150센트</code>예요. 뒤의 것은 반음과 온음의 꼭 가운데에 있어서 전혀 다른 세계처럼 들려요.
          </div>
          <div class="physics-fact-item">
            <strong>콤마 (약 22–24센트)</strong>
            튀르키예의 마캄 이론에서는 온음을 <strong>홀더 콤마 9개</strong>(하나에 약 22.6센트)로 나눠요. 그러면 <strong>옥타브마다 53단계</strong>의 촘촘한 격자가 생겨요!
          </div>
          <div class="physics-fact-item">
            <strong>음은 점이 아니라 움직임</strong>
            많은 문화에서 음은 건반 위의 고정된 점이 아니에요. 중심을 향해 밀어 올리고, 떨고, 여운을 남기는 살아 있는 곡선이에요. 가야금의 농현과 판소리의 시김새도 그래요.
          </div>
        </div>

        <h3>3. 아랍, 페르시아, 튀르키예: 마캄과 다스트가</h3>
        <p>
          대서양에서 카이로, 바그다드, 테헤란을 지나 이스탄불까지, 예술 음악의 심장은 화음 진행이 아니라 섬세하게 조율된 멜로디의 길에서 뛰어요. 아랍의 <strong>마캄(Maqam)</strong>, 튀르키예의 <strong>마캄(Makam)</strong>, 페르시아의 <strong>다스트가(Dastgāh)</strong>(4분음 기호 <em>코론</em>과 <em>소리</em>를 써요)예요. 일곱 음 음계 전체를 재료로 보기보다 <strong>진스(Jins)</strong>(복수형 <em>아즈나스</em>)라는 3~5음짜리 작은 세포로 생각해요. 마캄은 음계인 동시에 멜로디가 나아가는 길(<em>사이르</em>: 어디서 시작하고, 어디서 쉬고, 어디로 풀리는지)이며 마음의 상태예요.
        </p>
        <p>
          이 세계의 가장 유명한 특징은 <strong>중립 음정</strong>이에요. 예를 들어 <em>중립 3도</em>는 약 <strong>350센트</strong>예요. 서양의 단3도(300센트)와 장3도(400센트)의 꼭 가운데예요! 서양 피아노에는 이 음이 아예 없어요. 프렛 없는 현악기 <em>우드</em>나 세로로 부는 피리 <em>네이</em>에서는 이 음이 환하면서도 부드러운 중심이 돼요.
        </p>

        <div class="article-highlight-box">
          <h4>미분음 실험: 세 가지 3도 바로 비교하기 (마캄 라스트와 바야티)</h4>
          <p>같은 근음 위에서 서양의 장3도(<code>400 ct</code>), 아랍의 중립 3도(<code>350 ct</code>), 서양의 단3도(<code>300&nbsp;ct</code>)를 들어 보세요. 그다음에는 <strong>마캄 라스트</strong>의 진짜 가락(3음과 7음이 중립)과 <strong>마캄 바야티</strong>의 특징적인 4분음 흔들림이 나와요:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ 장3도, 중립 3도, 단3도</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ 마캄 라스트 (350, 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ 마캄 바야티 (150 ct 음도)</button>
          </div>
        </div>

        <h3>4. 남아시아 (파키스탄, 인도): 라가, 22슈루티, 탄푸라, 탈라</h3>
        <p>
          북인도와 파키스탄에 깊이 뿌리내린 힌두스탄 고전 음악(<em>카얄</em> 노래, 영적인 <em>카왈리</em>, 시타르·사랑기·반수리 연주)에서는 모든 것이 끊임없이 울리는 하나의 소리 위에 놓여요. 배음이 풍부한 <strong>탄푸라</strong>의 지속음이에요(대개 으뜸음 <code>Sa</code>와 완전5도 <code>Pa</code>). 화성이 자꾸 으뜸음을 바꾸지 않으니 평균율로 타협할 필요가 없어요.
        </p>
        <ul class="article-steps-list">
          <li><strong>22슈루티 (아주 작은 음 단계):</strong> <em>라가</em>는 대개 5~7개의 주요 음(<em>스바라</em>)을 쓰지만, 옥타브마다 <strong>22개의 섬세한 미분음 자리(슈루티)</strong>에서 골라요. 라가 바이라브의 아주 낮은 <code>Ati-Komal Re</code>는 약 90센트예요. 서양의 단2도(100센트)보다 으뜸음에 조금 더 가까워서 새벽 같은 엄숙한 무게가 생겨요.</li>
          <li><strong>음과 음 사이의 공간 (민드, 안돌란, 가막):</strong> 시타르나 노래에서 곧고 움직이지 않는 음은 거의 벌거벗은 것처럼 여겨요. 진짜 아름다움은 <em>민드</em>(한 음에서 다른 음으로 매끄럽게 끌기), <em>안돌란</em>(미분음 둘레를 천천히 부드럽게 돌기), <em>가막</em>(힘찬 꾸밈)에 있어요. 점 하나가 음이 아니라, 그 사이의 휘어진 다리가 이야기를 들려줘요.</li>
          <li><strong>라가와 하루의 시간:</strong> 라가는 올라가는 길(<em>아로하</em>)과 내려오는 길(<em>아바로하</em>), 중심이 되는 음(<em>바디</em>), 고유한 시간을 가진 음악의 인물이에요. 아침 라가 <em>바이라브</em>, 밤 라가 <em>다르바리 카나다</em>처럼요.</li>
          <li><strong>탈라 (돌고 도는 시간):</strong> 마디를 따라 앞으로만 나아가지 않고, <em>타블라</em>의 리듬은 닫힌 주기를 돌아요. 16박(<em>틴탈</em>), 10박(<em>잡탈</em>), 7박(<em>루팍</em>) 같은 주기마다 늘 황금 같은 첫 박 <strong>삼(Sam)</strong>으로 돌아와요. 국악의 장단도 이렇게 돌고 돌아요.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>들어 볼 예: 울리는 탄푸라 지속음(Sa–Pa) 위의 라가 바이라브</h4>
          <p>아주 낮게 잡은 2음(<code>Ati-Komal Re</code>)과 똑같이 낮춘 6음(<code>Komal Dha</code>)의 긴장에 귀 기울여 보세요. 이 긴장은 천천히 편안한 <code>Sa</code>로 내려앉아요:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ 라가 바이라브 (탄푸라 + 22슈루티 조율)</button>
          </div>
        </div>

        <h3>5. 인도네시아 (자바, 발리): 가믈란, 슬렌드로, 펠로그, 바다의 물결</h3>
        <p>
          서양 학교 음악의 상식을 자바와 발리의 <strong>가믈란</strong>만큼 시원하게 깨는 전통도 드물어요. 모두에게 통하는 기준음 <code>A = 440 Hz</code>가 없어요. <strong>이름난 가믈란 악단은 저마다 세상에 하나뿐인 조율을 가지고 있어요!</strong> 그래서 두 악단이 그냥 함께 연주할 수 없어요. 악단마다 자기만의 소리를 지켜요.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>슬렌드로: 거의 같은 크기의 다섯 걸음</h5>
            <p>옥타브를 반음 12개로 나누지 않고 약 <code>240센트</code>씩 <strong>비슷한 간격 5개</strong>로 나눠요. 재미있게도 이상적인 슬렌드로 조율에는 정확한 서양식 장3도도, 순정 완전5도나 완전4도도 없어요. 귀가 서양 화음에 대한 기대를 그냥 내려놓게 돼요!</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>펠로그와 옴박 (‘바다의 물결’)</h5>
            <p><strong>펠로그</strong>에는 간격이 고르지 않은 음 7개(좁은 반음도 있고 아주 큰 도약도 있어요)가 있고, 거기서 다섯 음을 골라 선법을 만들어요. 발리에서는 금속 건반 악기를 둘씩 짝지어 연주해요. 하나는 <em>픙움방</em>(조금 낮게), 짝은 <em>픙이습</em>(약 <strong>5–8 Hz 높게</strong>)이에요. 함께 치면 틀린 소리가 아니라, 숨 쉬듯 일렁이는 <strong>옴박</strong>(‘물결’)이 생겨요.</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ 슬렌드로 음계 (~240 ct 고른 간격)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ 발리의 옴박 일렁임 (~7 Hz)</button>
        </div>

        <h3>6. 사하라 이남 아프리카와 동아시아: 폴리리듬, 블루 노트, 고요의 예술</h3>
        <ul class="article-steps-list">
          <li><strong>사하라 이남 아프리카 – 맞물린 주기와 비대칭:</strong> 서양 음악이 복잡한 화음 변화로 긴장을 만들 때, 서아프리카와 중앙아프리카의 전통 합주는 숨 막히게 정교한 리듬의 그물을 짜요. 여러 연주자가 서로 다른 기본 박(<strong>3 대 4</strong>나 <strong>3 대 2</strong>, 곧 진짜 <em>폴리리듬</em>)을 동시에 연주하고, <strong>벨 타임라인</strong>이라는 비대칭의 금속 소리 무늬(예: 12/8의 표준형 <code>x . x . x x . x . x . x</code>)가 모두를 묶어 줘요. 잘 들어 보면 어느 한 파트도 혼자 앞서지 않아요. 서로 맞물리고(<em>인터로킹</em>) 부르고 답할 때(<em>콜 앤드 리스폰스</em>) 비로소 전체 멜로디가 나타나요.</li>
          <li><strong>서아프리카에서 블루스, 재즈, 팝으로 (블루 노트!):</strong> 노예로 끌려온 아프리카 음악가들이 북아메리카에서 서양의 기타, 피아노, 금관악기를 만났을 때, 목소리처럼 살짝 낮게 구부린 3음, 5음, 7음은 고정된 건반에 맞지 않았어요. 이 만남에서 유명한 미분음 <strong>블루 노트</strong>가 태어났어요. 오늘까지 블루스, 가스펠, 재즈, 소울, 록에서 감정이 가장 짙은 ‘사이의 음’이에요!</li>
          <li><strong>동아시아 – 음색, 손가락의 힘, 그리고 여백:</strong> 중국의 <em>구친</em>(5음 음계에 100가지가 넘는 뜯기와 끌기 주법), 일본의 대나무 피리 <em>샤쿠하치</em>, 한국의 <em>대금</em>과 <em>가야금</em>은 흔히 다섯 음을 바탕으로 해요. 그 예술은 미분음의 휨, 숨소리, 떨림(한국의 <em>농현</em>과 <em>시김새</em>), 그리고 <strong>여백</strong>에 있어요. 일본에서는 ‘마’라고 불러요. 두 소리 <em>사이</em>의 팽팽한 고요가 연주한 음만큼이나 무게를 지녀요.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ 12/8 벨 타임라인 + 4 대 3 폴리리듬</button>
        </div>

        <h3>7. 세계를 견주는 네 가지 축, 그리고 귀에 주는 의미</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. 쓰는 음과 조율</strong>
              <span>서양: 100센트씩 고정된 12단계(12-TET). 세계: 5음 슬렌드로(~240 ct), 22슈루티, 53콤마 마캄, 미끄러지는 음의 중심.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. 세로와 가로</strong>
              <span>서양 클래식과 팝은 여러 성부의 화음 진행으로 이야기해요. 마캄과 라가는 하나의 으뜸음 위에서 미분음의 선과 꾸밈으로 이야기해요.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. 바라는 소리</strong>
              <span>‘깨끗하고 고요하게’ 섞이려는 서양의 소리와, 발리의 <em>옴박</em> 일렁임, 시타르의 윙윙거리는 줄받침(<em>자와리</em>), 바람 소리가 섞인 피리의 배음.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. 시간 감각</strong>
              <span>앞으로 나아가는 3/4박자와 4/4박자, 그리고 닫힌 주기(<em>탈라</em>, <em>장단</em>), 맞물린 폴리리듬(12/8 타임라인), 숨 쉬는 여백의 아름다움.</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>귀는 여기서 무엇을 얻을까요?</strong> 음악 전통마다 특별한 듣기 능력을 갈고닦아요. 서양 체계는 화음의 기능과 조바꿈을 길러 줘요. 마캄과 라가는 노래하거나 현악기를 연주할 때 필요한 <strong>미분음 레이더</strong>와 섬세한 인토네이션을 길러 줘요. 가믈란과 아프리카 폴리리듬은 딱딱한 박 세기를 풀어 주고 리듬 감각을 몸 깊이 심어 줘요. Lauscher에서 음정을 들을 때도 언제나 <em>이름표가 아니라 관계</em>를 찾는 거예요. 바로 그 호기심이 세상의 모든 소리 문화를 열어 줘요.
        </div>
      </div>
    `},{"id":"art-mnemonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/><path d=\"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1.1 2h5.8c.1-.8.5-1.5 1.1-2A7 7 0 0 0 12 2z\"/></svg>","badgeClass":"badge-peach","title":"음악 공부 암기법","subtitle":"5도권, 음자리표, 줄, 음정, 리듬을 쉽게 외우는 방법","tag":"암기법과 실전","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">암기법과 실전</span>
        <h2>음악 공부 암기법: 바로 머리에 남는 음악 지식</h2>
        <p class="article-lead">
          재미있는 말이나 노래는 10초면 외워지는데, 딱딱한 글자 줄은 왜 5분 뒤에 사라질까요? 뇌는 <strong>그림, 이야기, 운율, 리듬</strong>을 좋아해요. 한국의 음악 수업에서 많이 쓰는 쓸모 있는 암기법을 한눈에 모았어요.
        </p>

        <h3>1. 5도권과 조표</h3>
        <p>
          5도권에서는 시계 방향으로 완전5도씩 올라가며(걸음마다 <strong>♯</strong>이 하나씩 늘어요), 시계 반대 방향으로 완전5도씩 내려가요(걸음마다 <strong>♭</strong>이 하나씩 늘어요):
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>올림표 조 (♯ 1개~6개): G – D – A – E – B – F♯</h5>
            <p>
              <strong>“<u>사</u> <u>라</u> <u>가</u> <u>마</u> <u>나</u> <u>바</u>”</strong> (사장조, 라장조, 가장조, 마장조, 나장조, 올림바장조)<br>
              <em>♯이 붙는 순서:</em> “<strong>파 도 솔 레 라 미 시</strong>”.<br>
              다장조(조표 없음)에서 시작 → 1♯ = 사장조, 2♯ = 라장조, 3♯ = 가장조, 4♯ = 마장조, 5♯ = 나장조, 6♯ = 올림바장조.
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>내림표 조 (♭ 1개~6개): F – B♭ – E♭ – A♭ – D♭ – G♭</h5>
            <p>
              <strong>“<u>바</u> <u>나</u> <u>마</u> <u>가</u> <u>라</u> <u>사</u>”</strong> (바장조 다음부터는 모두 ‘내림’이 붙어요)<br>
              <em>♭이 붙는 순서:</em> “<strong>시 미 라 레 솔 도 파</strong>”. ♯의 순서를 거꾸로 읽으면 돼요.<br>
              1♭ = 바장조, 2♭ = 내림나장조, 3♭ = 내림마장조, 4♭ = 내림가장조, 5♭ = 내림라장조, 6♭ = 내림사장조.
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>조표를 보고 조성을 읽는 빠른 요령</h4>
          <ul class="article-steps-list">
            <li><strong>올림표(♯):</strong> <em>맨 오른쪽 ♯</em>의 자리가 언제나 계이름 <strong>‘시’(이끎음, 7음)</strong>예요. 거기서 <strong>반음 위</strong>가 ‘도’, 곧 장조의 으뜸음이에요! (예: 마지막 ♯이 <em>C♯</em> → 반음 위 = <strong>라장조, D</strong>).</li>
            <li><strong>내림표(♭):</strong> <em>맨 오른쪽 ♭</em>의 자리가 계이름 <strong>‘파’</strong>예요. 그리고 <em>끝에서 두 번째 ♭</em>이 바로 장조의 으뜸음이에요! (예: ♭ 3개 = B♭, <strong>E♭</strong>, A♭ → <strong>내림마장조</strong>. ♭ 1개 = <strong>바장조</strong>는 따로 외워요).</li>
            <li><strong>나란한조인 단조 찾기:</strong> 장조의 으뜸음에서 <strong>반음 3개(단3도) 아래</strong>로 내려가면 돼요. 계이름 ‘라’의 자리예요(다장조 → 가단조, 사장조 → 마단조).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ 5도권 바로 써 보기</button>
        </div>

        <h3>2. 높은음·낮은음·알토표의 줄과 칸</h3>
        <p>
          악보를 읽을 때 줄을 하나하나 셀 필요가 없어요. <strong>아래에서 위로</strong> 읽는 이 말들을 외우면 바로 기준이 생겨요:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>높은음자리표 • 네 칸: F – A – C – E</strong>
              <span>아래에서 위로 <strong>“파 라 도 미”</strong>예요. 영어 음이름으로는 <strong>“FACE”</strong>(얼굴)라는 낱말이 돼요.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>높은음자리표 • 다섯 줄: E – G – B – D – F</strong>
              <span><em>“<strong>미 솔 시 레 파</strong>”</em>. 한 음씩 건너뛰며 소리 내어 읽어 보세요.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>낮은음자리표 • 다섯 줄: G – B – D – F – A</strong>
              <span><em>“<strong>솔 시 레 파 라</strong>”</em>. 높은음자리표의 줄 이름에서 맨 앞 ‘미’를 빼고 끝에 ‘라’를 붙인 것과 같아요.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>낮은음자리표 • 네 칸: A – C – E – G</strong>
              <span><em>“<strong>라 도 미 솔</strong>”</em>. 가운데 ‘도 미 솔’은 익숙한 으뜸화음이에요.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>세 음자리표의 기준점 (사·바·다음자리표)</strong>
              <span>• <strong>높은음자리표 = 사음자리표(G):</strong> 달팽이 모양이 둘째 줄(<strong>G4</strong>)을 감아요.<br>• <strong>낮은음자리표 = 바음자리표(F):</strong> 두 점이 넷째 줄(<strong>F3</strong>)을 사이에 둬요. <em>바꿔 읽는 요령:</em> 낮은음자리표의 음은 높은음자리표의 같은 자리보다 이름이 <strong>두 음(3도) 위</strong>예요(맨 아랫줄: <strong>E</strong> → <strong>G</strong>)!<br>• <strong>알토표 = 다음자리표(C):</strong> 가운데 오목한 곳이 꼭 셋째 줄, <strong>가온다(C4)</strong>를 가리켜요!</span>
            </div>
          </div>
        </div>

        <h3>3. 기타, 베이스, 현악기, 우쿨렐레의 개방현</h3>
        <p>
          줄 이름은 보통 <strong>가장 낮은(굵은) 줄에서 가장 높은(가는) 줄로</strong> 외워요:
        </p>
        <ul class="article-steps-list">
          <li><strong>기타 (6줄: E – A – D – G – B – E):</strong> <em>“<strong>미 라 레 솔 시 미</strong>”</em>. 맨 굵은 줄과 맨 가는 줄이 모두 ‘미’예요.</li>
          <li><strong>베이스 기타와 콘트라베이스 (4줄: E – A – D – G):</strong> <em>“<strong>미 라 레 솔</strong>”</em>. 기타의 낮은 네 줄보다 한 옥타브 낮아요(모두 완전4도씩 위로).</li>
          <li><strong>바이올린 (4줄: G – D – A – E):</strong> <em>“<strong>솔 레 라 미</strong>”</em>. ‘파도<strong>솔레라미</strong>시’ 안에 그대로 들어 있어요. 완전5도씩 위로 올라가요!</li>
          <li><strong>비올라와 첼로 (4줄: C – G – D – A):</strong> <em>“<strong>도 솔 레 라</strong>”</em>. 이것도 ‘파<strong>도솔레라</strong>미시’ 안에 있어요(C부터 완전5도씩 위로).</li>
          <li><strong>우쿨렐레 (4줄, C 조율: G – C – E – A):</strong> <em>“<strong>솔 도 미 라</strong>”</em>. 영어권에서는 <em>“My Dog Has Fleas”</em>라는 짧은 가락으로 조율을 확인해요! 우쿨렐레는 예외예요. G줄은 높게 조율하고, 가장 낮은 줄은 C예요.</li>
        </ul>

        <h3>4. 노래 첫머리로 음정 바로 알아듣기</h3>
        <p>
          귀에 가장 좋은 암기법은 첫머리에 바로 그 음정이 나오는 익숙한 멜로디예요. 음정을 눌러 바로 들어 보세요:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>단2도 (반음 1개)와 장2도 (반음 2개)</strong>
              <span>• <strong>단2도:</strong> <em>“죠스”</em>(위로) / <em>“엘리제를 위하여”</em>(아래로).<br>• <strong>장2도:</strong> <em>“학교종”</em>(솔→라) 또는 <em>“생일 축하합니다”</em>(같은 음을 되풀이한 다음).</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ 단2도</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>단3도 (반음 3개)와 장3도 (반음 4개)</strong>
              <span>• <strong>단3도:</strong> <em>브람스의 “자장가”</em>(위로) / <em>“나비야”</em> 또는 <em>“산토끼”</em>(아래로, 솔→미).<br>• <strong>장3도:</strong> <em>“성자의 행진”</em>(위로), <em>베토벤 “운명” 교향곡의 첫머리</em>(아래로).</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ 장3도</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>완전4도 (반음 5개)와 트라이톤 (반음 6개)</strong>
              <span>• <strong>완전4도:</strong> <em>“애국가”</em>(‘동해’, 솔→도) 또는 <em>바그너의 “결혼 행진곡”</em>.<br>• <strong>트라이톤(증4도 / 감5도):</strong> <em>“심슨 가족”</em> 또는 <em>“마리아”(웨스트 사이드 스토리)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ 트라이톤</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>완전5도 (반음 7개), 장6도 (반음 9개), 옥타브 (반음 12개)</strong>
              <span>• <strong>완전5도:</strong> <em>“스타워즈” 메인 테마</em> 또는 <em>“작은 별”</em>(‘반짝’에서 다음 ‘반짝’으로).<br>• <strong>장6도:</strong> <em>“My Bonnie”</em>.<br>• <strong>옥타브:</strong> <em>“Over the Rainbow”</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ 완전5도</button>
          </div>
        </div>

        <h3>5. 교회선법, 3화음, 리듬 말</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>교회선법 7개를 순서대로</h5>
            <p>
              흰건반 <strong>C – D – E – F – G – A – B</strong>에서 차례로 시작해요:<br>
              <strong><u>아</u>이오니안 – <u>도</u>리안 – <u>프</u>리지안 – <u>리</u>디안 – <u>믹</u>솔리디안 – <u>에</u>올리안 – <u>로</u>크리안</strong><br>
              첫 글자만 이어서: <em>“<strong>아 도 프 리 믹 에 로</strong>”</em>.<br>
              <strong>특징음으로 빨리 알아듣기:</strong><br>
              • 장조 + 높은 <strong>♯4</strong>(떠 있는 듯) = <strong>리디안</strong><br>
              • 장조 + 낮은 <strong>♭7</strong>(블루스와 록 느낌) = <strong>믹솔리디안</strong><br>
              • 단조 + 밝은 <strong>♮6</strong> = <strong>도리안</strong><br>
              • 단조 + 어두운 <strong>♭2</strong>(플라멩코) = <strong>프리지안</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>리듬 말과 3화음 공식</h5>
            <p>
              <strong>계산하지 말고 말로 하는 리듬:</strong><br>
              • 4분음표 (♩): <em>“타”</em> / <em>“빵”</em><br>
              • 8분음표 두 개 (♪♪): <em>“티티”</em> / <em>“사과”</em><br>
              • 8분 셋잇단음표 (한 박에 3개): <em>“바나나”</em> / <em>“옥수수”</em><br>
              • 16분음표 네 개 (한 박에 4개): <em>“티리티리”</em> / <em>“해바라기”</em><br>
              <strong>3화음의 간격 (반음 수):</strong><br>
              • <strong>장3화음 = 4 + 3</strong> (먼저 장3도, 그다음 단3도)<br>
              • <strong>단3화음 = 3 + 4</strong> (먼저 단3도, 그다음 장3도)<br>
              • <strong>감3화음 = 3 + 3</strong> • <strong>증3화음 = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `},{"id":"art-nashville-number-system","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3.5\" width=\"18\" height=\"17\" rx=\"2.5\"/><line x1=\"3\" y1=\"12\" x2=\"21\" y2=\"12\" opacity=\"0.55\"/><line x1=\"12\" y1=\"3.5\" x2=\"12\" y2=\"20.5\" opacity=\"0.55\"/><text x=\"7.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">1</text><text x=\"16.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"7.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">5</text><text x=\"16.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"5.8\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">6-</text></svg>","badgeClass":"badge-peach","title":"내슈빌 넘버 시스템","subtitle":"코드 이름 대신 숫자를 쓰면 밴드 전체가 몇 초 만에 조를 옮길 수 있는 까닭","tag":"스튜디오와 실전","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">스튜디오 실전과 화성</span>
        <h2>내슈빌 넘버 시스템 (Nashville Number System)</h2>
        <p class="article-lead">
          녹음 현장을 떠올려 보세요. 연주자 다섯 명이 새 노래를 처음 듣고 3분 만에 <strong>1 – 5 – 6- – 4</strong> 같은 숫자를 종이에 적어요. 그때 가수가 갑자기 <em>“온음 하나 낮춰서 해 볼까요!”</em> 하고 말해도 숫자는 하나도 고칠 필요가 없어요. 바로 이런 때를 위해 <strong>내슈빌 넘버 시스템</strong>이 태어났어요.
        </p>

        <h3>1. 어떻게 생겨났을까요?</h3>
        <p>
          이 시스템의 뿌리는 <strong>1950년대 후반의 내슈빌</strong>, 전설적인 <em>뮤직 로</em> 거리에 있어요:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>닐 매슈스 주니어와 더 조더네어스 (1950년대 후반):</strong> 엘비스 프레슬리와 수많은 컨트리 스타의 코러스를 맡은 조더네어스는 날마다 다른 가수, 자꾸 바뀌는 키를 만났어요. 4성부 코러스 편곡을 번개처럼 맞추려고 닐 매슈스는 화음을 고정된 알파벳이 아니라 음계의 숫자로 적기 시작했어요.
          </li>
          <li>
            <strong>찰리 매코이와 스튜디오의 기술 (1960년대):</strong> 하모니카 명인이자 여러 악기를 다루는 <strong>찰리 매코이</strong>가 1960년대 초에 이 원리를 받아들여 리듬 섹션 전체(기타, 베이스, 피아노, 페달 스틸, 드럼)에 맞게 발전시켰어요. 스튜디오 정예 연주자들(<em>내슈빌 A팀</em>)의 빽빽한 3시간 세션에서는 미리 만든 악보도 없이 한 번에 서너 곡을 녹음해야 할 때가 많았어요.
          </li>
          <li>
            <strong>비밀 암호에서 세계 표준으로:</strong> 숫자 악보 한 장이 어떤 조에서든 바로 통하기 때문에, 이제는 컨트리 스튜디오만이 아니라 전 세계의 팝, 록, 가스펠, 워십, 라이브 밴드에서 널리 쓰여요.
          </li>
        </ul>

        <h3>2. 어떻게 쓸까요?</h3>
        <p>
          기본 생각은 놀랄 만큼 단순해요. 정해진 코드 이름(<em>G, C, D, Em</em> 등) 대신 <strong>장음계의 음도</strong>를 <strong>1부터 7까지</strong> 아라비아 숫자로 적어요. 원하는 키는 종이 맨 위에 한 번만 적어요(예: <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 — 메이저 코드 세 개 (으뜸화음, 버금딸림화음, 딸림화음)</strong>
              <span>기본형에는 덧붙는 표시가 없어요. 다장조에서는 <strong>C (1)</strong>, <strong>F (4)</strong>, <strong>G (5)</strong>예요.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- — 마이너 코드 세 개</strong>
              <span>작은 빼기 표시(<strong>-</strong>)나 <strong>m</strong>이 마이너를 나타내요. 다장조에서는 <strong>Dm (2-)</strong>, <strong>Em (3-)</strong>, <strong>Am (6-)</strong>이에요.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° — 디미니쉬드 코드 (또는 5/7)</strong>
              <span>7도 화음은 본래 디미니쉬드예요(다장조에서는 <strong>B°</strong>). 팝과 컨트리에서는 그 대신 자리바꿈한 <strong>5/7</strong>(베이스 B 위의 G)이 아주 자주 나와요!</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>로마 숫자(I – V – vi – IV)와 다른 점</h4>
          <p>
            음악으로는 <strong>I – V – vi – IV</strong>와 <strong>1 – 5 – 6- – 4</strong>가 똑같은 뜻이에요. 로마 숫자는 고전 화성학에서 왔어요. 하지만 바쁜 스튜디오에서는 아라비아 숫자가 훨씬 빨리 써지고, 2미터 떨어진 보면대에서도 바로 구별돼요(<code>4</code>와 <code>6-</code>는 아무도 헷갈리지 않지만, <code>iv</code>와 <code>vi</code>는 어두운 데서 비슷해 보여요!).
          </p>
        </div>

        <h3>3. 가장 중요한 차트 기호 (스튜디오 약어)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">빼기 표시(또는 m) = 마이너 코드</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">슬래시 = 베이스음이 다른 코드</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">밑줄 = 한 마디에 코드 2개 (스플릿 바)</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">다이아몬드 = 한 번 치고 울리게 두기</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">동그라미 = 감3화음</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">푸시 = 앞당겨 들어가기 (당김음)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li>
            <strong>숫자 1개 = 1마디:</strong> <code>1  4  5  1</code>이라고 적혀 있으면 코드마다 한 마디(대개 4박)씩이에요.
          </li>
          <li>
            <strong>밑줄 = 스플릿 바 (나눈 마디):</strong> 두 숫자에 함께 밑줄이 있으면(<u>4 &nbsp; 5</u>) 한 마디를 나눠 써요(각각 2박).
          </li>
          <li>
            <strong>스튜디오의 단조 노래:</strong> 많은 내슈빌 연주자는 단조 노래도 <em>나란한조인 장음계</em>로 생각해요. 가단조 노래는 흔히 ‘Key: C’ 아래에 <strong>6- – 4 – 1 – 5</strong>로 적어요. 그래서 익숙한 숫자 무늬를 언제나 바로 쓸 수 있어요. 단조의 으뜸음을 ‘라’로 부르는 계이름과 같은 생각이에요.
          </li>
        </ul>

        <h3>4. 스튜디오의 대표적인 색과 슬래시 코드</h3>
        <p>
          기본 화음 7개 말고도, 요즘 컨트리·팝·가스펠 차트에는 거의 언제나 이 여섯 가지 단골이 나와요(예: <strong>C 키</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1/3 (C/E) — 3음이 베이스인 첫째자리바꿈</strong>
              <span><strong>1 → 1/3 → 4</strong>(C → C/E → F)를 아름답게 흐르는 베이스 라인(C → E → F)으로 이어 줘요.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4/5 (F/G) — 가스펠과 팝의 걸림음 (9sus4 소리)</strong>
              <span>마지막 코드 앞에서 따뜻하고 떠 있는 듯 고급스럽게 들려요. 수많은 80~90년대 발라드의 상징이에요.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>5/7 (G/B) — 지나가는 베이스 (B)</strong>
              <span>스튜디오에서 디미니쉬드 7° 대신 아주 자주 쓰고, 내려가는 베이스 <strong>1 → 5/7 → 6-</strong>로 부드럽게 이끌어요.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>♭7 (B♭) — 록과 서던 컨트리의 색</strong>
              <span>믹솔리디안에서 빌려왔어요(예: <em>Sweet Home Alabama</em>나 수많은 록 찬가의 <strong>1 – ♭7 – 4 – 1</strong>).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4- (Fm) — 마이너 버금딸림화음</strong>
              <span><strong>4 → 4- → 1</strong>(F → Fm → C)로 짧게 바꾸면 후렴에 바로 애틋한 영화 같은 감정이 생겨요.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2 (Dm 대신 D) — 5도로 가는 부속딸림화음</strong>
              <span>2에 빼기 표시가 없으면 메이저 코드예요. 힘차게 <strong>5</strong>로 바로 이끌어요(D → G → C).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>표에서 바로 찾아보기</h4>
          <p>
            <strong>내슈빌 넘버 시스템 도구</strong>에서는 12개 키를 눌러 모든 코드를 바로 들을 수 있어요. 따로 있는 <strong>카포 변환기</strong>에서는 실제로 울리는 키, 프렛, 잡는 코드 폼을 바로 바꿔 계산해요:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ 내슈빌 표 도구 열기</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ 카포 변환기 열기</button>
        </div>
      </div>
    `},{"id":"art-review-mistakes","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 12a8.5 8.5 0 0 1 14.6-5.9L20.5 8.5\"/><path d=\"M20.5 3.5v5h-5\"/><path d=\"M20.5 12a8.5 8.5 0 0 1-14.6 5.9L3.5 15.5\"/><path d=\"M3.5 20.5v-5h5\"/><path d=\"M10 12.2l1.6 1.6 3-3.3\"/></svg>","badgeClass":"badge-sage","title":"틀린 문제가 왜 다시 나올까요?","subtitle":"Lauscher가 헷갈린 것을 골라 되풀이하는 방법, 그리고 나누어 연습하면 효과가 좋은 까닭","tag":"배움과 방법","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">체계적으로 배우기</span>
        <h2>틀린 문제가 바로 나만의 연습 계획이에요</h2>
        <p class="article-lead">
          벌써 눈치챘을지도 몰라요. 방금 단6도를 장6도로 잘못 들었다면, 바로 그 단6도가 몇 문제 뒤에 다시 나와요. 우연이 아니에요. Lauscher는 헷갈린 것을 기억해 두고 확실히 익힐 때까지 다시 가져와요. 점수도, 알림도 없이 조용히 해요.
        </p>

        <h3>뒤에서 일어나는 일</h3>
        <ul class="article-steps-list">
          <li><strong>먼저 짧은 쉼:</strong> 헷갈린 것은 바로 나오지 않고 빨라야 2–3문제 뒤에 나와요. 그래야 마지막 답을 떠올리는 것이 아니라 진짜로 알아들어야 해요.</li>
          <li><strong>그다음은 점점 넓게:</strong> 처음 맞히면 5–8문제, 그다음에는 8–11문제를 기다려요. 간격이 조금씩 넓어져요. 지식은 바로 이렇게 장기 기억으로 옮겨 가요.</li>
          <li><strong>확실히 익힐 때까지:</strong> 두 번을 한 번에 맞혀야 배운 것으로 쳐요. 여러 번 헷갈렸다면 세 번이 필요해요.</li>
          <li><strong>상대편도 함께:</strong> 잘못 고른 답도 한 번 나와요. 헷갈림에는 언제나 두 쪽이 있으니 둘 다 연습해요.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>연습에서는 이렇게 나올 수 있어요:</strong></div>
          <div>4번 문제: 단6도를 장6도로 들었어요. ✗</div>
          <div>7번 문제: 단6도가 다시 나와요. 이번에는 맞혔어요. ✓</div>
          <div>8번 문제: 견주어 보라고 장6도가 한 번 울려요.</div>
          <div>14번 문제: 또 단6도예요. 다시 맞혔어요. ✓ 익혔어요!</div>
        </div>

        <h3>며칠에 걸쳐: 약한 곳의 가중치</h3>
        <p>
          이번 연습의 기억은 앱이 열려 있는 동안만 남아요. 다시 시작했을 때 어려운 것이 그냥 사라지지 않도록, Lauscher는 작은 <strong>약점 가중치</strong>도 저장해요. 틀릴 때마다 그 항목의 가중치가 올라가고, 한 번에 맞힐 때마다 내려가요. 그래서 보통의 무작위 출제에서 어려운 것이 최대 네 배까지 자주 뽑혀요.
        </p>
        <p>
          그리고 실력은 정말로 느니까 가중치는 저절로 옅어져요. 나흘이 지나면 오래된 실수는 절반만 계산돼요. 이제 할 수 있게 된 것은 저절로 보통 빈도로 돌아가요.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>이런 곳에서 작동해요</h5>
            <p>답이 정해진 모든 연습: 음정, 화음, 화음 진행의 음도, 선법, 계이름, 악보 읽기, 박자, 주파수 대역.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>일부러 쓰지 않는 곳</h5>
            <p>테스트에서는 모두 공평하게 무작위이고, 듣기만 모드에서는 아무것도 평가하지 않아요. 가중치는 기기 안에만 있고, 프로필을 백업하면 함께 옮겨져요.</p>
          </div>
        </div>

        <h3>왜 이렇게 효과가 좋을까요?</h3>
        <ul class="article-steps-list">
          <li><strong>나누어 되풀이하기:</strong> 헤르만 에빙하우스는 19세기에 벌써 망각 곡선을 설명했어요. 그 뒤로 기억 연구는 거듭 확인하고 있어요. 점점 넓은 간격으로 되풀이한 것은 한꺼번에 몰아서 외운 것보다 훨씬 오래 남아요.</li>
          <li><strong>듣기만 하지 말고 떠올리기:</strong> 되풀이할 때마다 작은 테스트가 돼요. 스스로 떠올리면 그냥 다시 듣는 것보다 기억의 자국이 더 단단해져요.</li>
          <li><strong>그다음에는 틀어 두고 계속 듣기:</strong> 아마 두 가지를 함께 할 때 효과가 가장 좋을 거예요. 연습이 끝나면 “듣기만”을 켜고, 다른 일을 하는 동안 같은 소리를 몇 분 더 틀어 두세요.</li>
          <li><strong>대비가 귀를 날카롭게:</strong> 비슷한 소리를 바로 견주어 들으면 귀가 꼭 필요한 차이를 배워요.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>듣기 체크: 흔히 헷갈리는 것</h4>
          <p>단6도와 장6도는 겨우 반음 차이예요. 둘을 차례로 듣고 색깔에 귀 기울여 보세요. 부드럽고 애틋한가요, 아니면 열려 있고 환한가요?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ 단6도</button>
            <button class="btn-tool" data-play-int-asc="9">▶ 장6도</button>
          </div>
        </div>

        <h3>이렇게 하면 효과가 가장 커요</h3>
        <ul class="article-steps-list">
          <li><strong>틀린 문제를 그냥 넘기지 않기:</strong> 틀린 다음에는 A/B 비교 버튼으로 두 소리를 천천히 들어 보세요.</li>
          <li><strong>짧게 자주:</strong> 일주일에 여러 번 나누어 짧게 하면 넓어지는 간격과 딱 맞아요.</li>
          <li><strong>찍지 말고 듣기:</strong> 솔직하게 틀린 것이 운 좋게 맞힌 것보다 도움이 돼요. 귀에 무엇이 더 필요한지 정확히 보여 주니까요.</li>
        </ul>
      </div>
    `},{"id":"art-modes-colors","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 20h4v-3.5h4V13h4V9.5h4V6\"/><circle cx=\"19\" cy=\"4.5\" r=\"1.6\"/><path d=\"M3 20h18\"/></svg>","badgeClass":"badge-lilac","title":"도리안은 왜 산타나처럼 들릴까요?","subtitle":"단 한 음이 차이를 만들어요. 특징음으로 선법을 알아보는 방법","tag":"선법과 색깔","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">선법 듣기</span>
        <h2>같은 일곱 음에서 나오는 일곱 가지 색깔</h2>
        <p class="article-lead">
          피아노에서 흰건반만 쳐 보세요. 한 번은 C에서 C까지, 한 번은 D에서 D까지요. 음은 똑같은데 하나는 동요처럼, 다른 하나는 산타나의 <em>“Oye Como Va”</em>처럼 들려요. 으뜸음이 바뀌면 집이 옮겨 가고, 그래서 반음의 자리도 달라지기 때문이에요. 바로 그것이 선법마다 고유한 색깔을 줘요.
        </p>

        <h3>요령: 언제나 장조나 단조와 견주기</h3>
        <p>
          음계 일곱 개를 통째로 외워서 듣는 사람은 없어요. 훈련된 귀는 두 가지를 물어요. <strong>으뜸화음이 장조처럼 들리나요, 단조처럼 들리나요?</strong> 그다음 <strong>보통의 장조나 단조와 다른 음 하나는 무엇인가요?</strong> 그 음이 <strong>특징음</strong>이고, 선법의 성격을 통째로 담고 있어요.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>리디안 = 장조 + ♯4</h5>
            <p>높은 4음이 장조를 땅에서 띄워 올려요. 떠 있고, 놀랍고, 영화 같아요. 존 윌리엄스의 영화 음악, <em>심슨 가족</em> 주제곡, 조 새트리아니의 음악이 대표적이에요.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ 특징 가락</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ I – II 오가기</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>믹솔리디안 = 장조 + ♭7</h5>
            <p>낮은 7음은 장조를 흙냄새 나고 느긋하고 록답게 만들어요. 밀어붙이는 이끎음이 없어요. <em>“Sweet Home Alabama”</em>, <em>“Norwegian Wood”</em>, 수많은 록과 포크 리프에서 들을 수 있어요.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ 특징 가락</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ I – ♭VII 오가기</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>도리안 = 단조 + ♮6</h5>
            <p>장6도 음이 단조를 밝혀 줘요. 멋스럽고 그루브가 있고 조금은 희망차요. <em>“Oye Como Va”</em>, 마일스 데이비스의 <em>“So What”</em>, <em>“Scarborough Fair”</em>가 이 색으로 살아 있어요.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ 특징 가락</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ i – IV 오가기</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>프리지안 = 단조 + ♭2</h5>
            <p>으뜸음 바로 위의 낮은 2음은 어둡고 스페인 같고 위협적으로 들려요. 플라멩코와 메탈 리프가 아주 좋아해요.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ 특징 가락</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ i – ♭II 오가기</button>
            </div>
          </div>
        </div>

        <h3>한 음만 다른 이웃</h3>
        <p>가장 많이 헷갈리는 것은 딱 한 음만 다른 두 선법이에요. 으뜸음 C에서 시작하는 짝을 바로 이어서 들어 보세요:</p>
        <p><strong>아이오니안 ↔ 리디안:</strong> 4음만 달라요 (F 또는 F♯)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C 아이오니안</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ C 리디안</button>
        </div>
        <p><strong>아이오니안 ↔ 믹솔리디안:</strong> 7음만 달라요 (B 또는 B♭)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C 아이오니안</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ C 믹솔리디안</button>
        </div>
        <p><strong>에올리안 ↔ 도리안:</strong> 6음만 달라요 (A♭ 또는 A)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C 에올리안</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ C 도리안</button>
        </div>
        <p><strong>에올리안 ↔ 프리지안:</strong> 2음만 달라요 (D 또는 D♭)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C 에올리안</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ C 프리지안</button>
        </div>

        <h3>밝은 쪽에서 어두운 쪽으로</h3>
        <p>
          리디안보다 몇 음이 낮아졌는지에 따라 일곱 선법을 늘어놓으면 가장 밝은 소리에서 가장 어두운 소리까지 사다리가 생겨요: <strong>리디안 → 아이오니안 → 믹솔리디안 → 도리안 → 에올리안 → 프리지안 → 로크리안</strong>. 오른쪽으로 한 걸음 갈 때마다 꼭 한 음이 낮아져요. 로크리안은 맨 끝이에요. 감5도 때문에 안정된 으뜸화음이 없어서 거의 메탈과 재즈에서만 나와요.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">선법 자료로 가기 →</button>
        </div>

        <div class="article-highlight-box">
          <h4>선법 연습 도움말</h4>
          <ul class="article-steps-list">
            <li><strong>장조인지 단조인지 먼저 정하기:</strong> 으뜸음 위의 3음만 들어도 고를 것이 바로 절반으로 줄어요.</li>
            <li><strong>으뜸음 지속음 켜기:</strong> 계속 울리는 으뜸음 위에서는 특징음의 부딪침이 훨씬 또렷하게 들려요.</li>
            <li><strong>으뜸음을 함께 흥얼거리기:</strong> 어느 음이 ‘낯설지만 아름답게’ 느껴지는지 살펴보세요. 거의 언제나 그것이 특징음이에요.</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-frequency-words","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 21v-6\"/><path d=\"M5 11V3\"/><path d=\"M12 21v-9\"/><path d=\"M12 8V3\"/><path d=\"M19 21v-4\"/><path d=\"M19 13V3\"/><path d=\"M2.5 15h5\"/><path d=\"M9.5 8h5\"/><path d=\"M16.5 17h5\"/></svg>","badgeClass":"badge-peach","title":"중음, 엣지, 에어","subtitle":"음향 엔지니어는 주파수를 어떻게 말할까요. 그리고 프로덕션 연습의 대역이 뜻하는 것","tag":"프로덕션과 믹싱","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">주파수 듣기</span>
        <h2>20 Hz에서 20 kHz까지의 지도</h2>
        <p class="article-lead">
          스튜디오에서 “2.5 kHz를 3 dB 올려 주세요”라고 말하는 사람은 거의 없어요. 대신 “기타가 좀 더 날카로웠으면”, “믹스가 먹먹해요”, “목소리에 공기감을 주세요”라고 해요. 이런 말 뒤에는 꽤 정확한 주파수 범위가 있어요. 그 범위를 알면 믹싱 조언을 바로 이해하고, 프로덕션 연습에서도 대역을 더 빨리 알아맞혀요.
        </p>

        <p>
          우리 귀는 대략 20 Hz에서 20 kHz까지 듣고, 위쪽 한계는 나이가 들수록 낮아져요. 음높이는 차이가 아니라 비율로 느껴서, 주파수가 두 배가 될 때마다 한 옥타브예요. 63 → 125 → 250 → 500 Hz는 숫자의 간격이 점점 커지지만 귀에는 똑같은 걸음이에요.
        </p>

        <div class="article-highlight-box">
          <h4>듣기 확인: 스펙트럼을 한 번에 가로지르기</h4>
          <p>사인파가 63 Hz에서 12 kHz까지 큰 폭으로 올라가요. 가장 낮은 소리와 가장 높은 소리는 좋은 헤드폰이 있어야 들려요. 휴대폰 스피커는 양끝을 거의 내지 못해요. 작은 소리로 시작하세요!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ 사인파 여행 63 Hz → 12 kHz</button>
        </div>

        <h3>주파수 대역과 별명</h3>
        <p>버튼마다 핑크 노이즈를 먼저 원음으로, 그다음 그 대역을 크게 올려서 들려줘요. EQ 연습과 똑같아요. 무엇이 달라지는지 듣고, 나만의 낱말을 찾아보세요.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>저음: 바탕과 압력</h5>
            <p>킥 드럼, 베이스, 낮은 악기의 바탕음이 여기 있어요. 서브 베이스는 귀로 듣기보다 몸으로 느껴져요. 너무 많으면 웅웅거리고 쿵쿵대요. 너무 적으면 얇고 힘이 없어요.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>중저음: 따뜻함 아니면 먹먹함</h5>
            <p>거의 모든 악기의 에너지가 여기 있어서 금방 쌓여요. 조금이면 따뜻하고 꽉 차고, 너무 많으면 먹먹하거나 종이 상자 속 소리 같아요. 믹스에서 가장 자주 줄이는 곳이에요.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>중음: 몸통과 심지</h5>
            <p>기타, 피아노, 목소리의 중심이에요. 너무 많으면 콧소리나 양철, 전화 소리 같고, 너무 적으면 속이 비어요. 악기를 알아들을 수 있는지가 여기서 정해져요.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>존재감: 날카로움과 또렷함</h5>
            <p>우리 귀가 가장 민감한 곳이에요. 조금 올리면 목소리와 기타가 앞으로 나오고 자음이 또렷해져요. 너무 많으면 금방 딱딱하고 공격적이고 귀가 지쳐요.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>고음: 반짝임과 공기감</h5>
            <p>6–8 kHz 부근에는 ‘ㅅ’ 소리와 심벌이 있어요(너무 많으면 날카롭고 쉭쉭거려요). 그 위에는 선명함과, 믹스를 열려 있고 고급스럽게 들리게 하는 ‘공기감’이 있어요.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>왜 숫자 대신 낱말일까요?</h3>
        <p>
          숫자는 정확하고, 낱말은 들리는 것을 나타내요. 게다가 어떤 주파수든 사실은 하나의 범위예요. 넓은 EQ(EQ 연습 레벨 1처럼)는 거의 한 옥타브에 걸쳐 작용하고, 정밀한 EQ(레벨 3)는 좁은 띠에만 작용해요. 그래서 ‘날카로움’ 같은 낱말은 정확한 한 점이 아니라 한 동네를 뜻해요.
        </p>
        <div class="k-song-ref">
          <strong>전문가의 요령 ‘부스트 &amp; 스위프’:</strong> 음향 엔지니어는 좁은 대역을 크게 올린 채 거슬리는 소리가 커질 때까지 스펙트럼을 천천히 훑어요. 바로 그 자리를 줄여요. EQ 연습이 이렇게 듣는 귀를 길러 줘요.
        </div>

        <h3>귀를 지켜 주세요</h3>
        <p>
          주파수 연습은 작은 소리로 할 때 가장 잘돼요. 소리가 크면 저음과 고음이 더 두드러지고 귀가 금방 지쳐요. 옆에서 평소처럼 이야기할 수 있을 만큼으로 맞추고, 20–30분마다 쉬세요.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">‘프로덕션’ 자료 보기 →</button>
        </div>
      </div>
    `},{"id":"art-temperament","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.5 2.5v8a3.5 3.5 0 0 0 7 0v-8\"/><path d=\"M12 14v7.5\"/><path d=\"M9.5 21.5h5\"/><path d=\"M18.5 5.5c1 1.2 1 3 0 4.2\"/><path d=\"M20.8 3.8c2 2.2 2 5.4 0 7.6\"/></svg>","badgeClass":"badge-sage","title":"피아노는 왜 일부러 어긋나게 조율할까요?","subtitle":"순정률과 평균율, 피타고라스 콤마, 그리고 튜너의 ‘Sweetened’가 뜻하는 것","tag":"조율과 음향","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">조율과 음향</span>
        <h2>날마다 듣고 있는 타협</h2>
        <p class="article-lead">
          막 조율한 피아노도 엄밀히 말하면 거의 모든 음정이 아주 조금 어긋나 있어요. 완전히 일부러 그렇게 해요. 그래야 같은 건반에서 장조와 단조 24개를 모두 연주할 수 있거든요. 그 뒤에는 음악가들이 2,000년 넘게 씨름해 온 계산 문제가 있어요.
        </p>

        <h3>순정 음정: 간단한 정수비</h3>
        <p>
          두 음이 유난히 고요하게 함께 울리면 주파수가 간단한 비를 이뤄요. 옥타브 <strong>2 : 1</strong>, 완전5도 <strong>3 : 2</strong>, 장3도 <strong>5 : 4</strong>예요. 그러면 배음이 꼭 겹쳐서 맥놀이가 생기지 않아요.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">‘협화와 불협화’ 글로 가기 →</button>
        </div>

        <h3>문제: 완전5도 열두 개는 딱 맞아떨어지지 않아요</h3>
        <p>
          순정 완전5도를 열두 번 쌓으면(C – G – D – A – E 등) 일곱 옥타브 위의 C로 돌아와야 해요. 그런데 실제로는 5도 탑이 조금 더 높아요. (3/2)¹²는 약 129.75인데, 일곱 옥타브는 꼭 2⁷ = 128이에요. 이 약 23.5센트의 틈, 반음의 거의 4분의 1이 <strong>피타고라스 콤마</strong>예요.
        </p>
        <div class="article-highlight-box">
          <h4>듣기 체크: 콤마</h4>
          <p>먼저 보통의 C, 그다음 둘을 동시에 들어요. 순정 완전5도 열두 개 끝에 있는 C(처음 옥타브로 옮긴 것)와 원래 C예요. 일렁이는 소리가 바로 어딘가에 숨겨야 하는 그 틈이에요.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ 원래 C</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ 5도를 쌓은 C + 원래 C</button>
          </div>
        </div>

        <h3>해결책: 모든 반음을 똑같은 크기로</h3>
        <p><strong>평균율</strong>은 콤마를 완전5도 열두 개에 공평하게 나눠요. 반음이 모두 정확히 같은 크기(100센트)예요. 그 결과:</p>
        <ul class="article-steps-list">
          <li><strong>완전5도:</strong> 겨우 2센트쯤 좁아서 거의 순정이에요. 들려도 느린 맥놀이 정도예요.</li>
          <li><strong>장3도:</strong> 약 14센트 넓어요. 잘 들으면 빠르게 떨리는 소리를 알아차릴 수 있어요.</li>
          <li><strong>그 대신:</strong> 모든 조가 똑같이 좋게 들리고, 조바꿈과 조옮김이 끝없이 가능해요.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>듣기 체크: 순정률과 평균율</h4>
          <p>평균율 장3도의 빠른 떨림에 귀 기울여 보세요. 순정 장3도에서는 소리가 가만히 서 있어요. 완전5도에서는 차이가 훨씬 작아요.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ 순정 장3도 (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ 평균율 장3도</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ 순정 완전5도 (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ 평균율 완전5도</button>
          </div>
        </div>

        <h3>역사 들여다보기</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>피타고라스 음률 (중세)</h5>
            <p>완전5도는 순정이지만 장3도가 아주 날카로워요. 주로 완전5도와 옥타브로 이루어진 음악에 어울려요.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>가온음률 (르네상스와 초기 바로크)</h5>
            <p>장3도는 순정이지만 쓸 수 없는 ‘늑대 5도’가 생겨요. 먼 조는 어긋나게 들려서 피했어요.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>웰 템퍼라먼트와 평균율</h5>
            <p>바흐의 <em>평균율 클라비어 곡집</em>(1722)은 24개 조를 모두 연주할 수 있음을 보여 줬어요. 다만 그때는 조마다 색이 조금씩 달랐어요. 완전히 고른 평균율은 19세기에 자리 잡아 오늘의 표준이 됐어요.</p>
          </div>
        </div>

        <h3>튜너와는 무슨 상관일까요?</h3>
        <ul class="article-steps-list">
          <li><strong>평균율:</strong> 기본 설정이에요. 모든 줄을 평균율 음높이에 맞춰요.</li>
          <li><strong>Sweetened (기타, ‘인토네이션’ 항목):</strong> 프렛은 평균율로 박혀 있지만, 줄을 누르면 장력과 손가락 힘 때문에 많은 음이 살짝 올라가요. 그래서 Sweetened 조율은 대부분의 줄을 0.5~2센트 남짓 낮게 맞추고 B줄을 기준으로 그대로 둬요. 첫 포지션의 오픈 코드가 더 둥글게 들려요.</li>
          <li><strong>레일스백 (피아노, ‘스트레치’ 항목):</strong> 피아노 줄은 뻣뻣해서 배음이 조금 높게 나와요. 그래서 조율사는 옥타브를 넓혀요. 저음은 더 낮게, 고음은 더 높게, 양 끝에서는 최대 30센트까지요. 이 곡선의 이름은 물리학자 O. L. 레일스백에서 왔어요.</li>
          <li><strong>기준음:</strong> A = 440 Hz가 국제 표준이에요. 많은 오케스트라는 조금 높은 442나 443 Hz로, 바로크 합주단은 흔히 더 낮은 415 Hz로 맞춰요. 튜너에서는 A 조절기로 값을 정해요.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>튜너 열기 →</button>
        </div>
      </div>
    `},{"id":"art-jazz-voicings","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 19h18M3 12h18M3 5h18\"/><circle cx=\"7\" cy=\"19\" r=\"2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"currentColor\"/><circle cx=\"17\" cy=\"5\" r=\"2\" fill=\"currentColor\"/></svg>","badgeClass":"badge-peach","title":"재즈 보이싱 듣기","subtitle":"3음과 7음이 소리를 어떻게 정하는지, 5음은 언제 결정적인지","tag":"재즈 화성","render":() => `
      <div class="article-body">
        <h2>코드 하나, 배치 두 가지</h2>
        <p class="article-lead">보이싱은 코드톤을 성부에 나누어 놓는 방법이에요. C7을 두 번 들어 보세요. 근음 C는 베이스에 그대로 있어요. 어느 음이 위로 옮겨 가나요?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 좁게</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 넓게</button>
          <p>3음 E가 한 옥타브 위로 뛰어요. 이제 7음 B♭이 3음 아래에 있어요.</p>
        </div>
        <h3>빼도 되는 음</h3>
        <p>두 예 모두 5음 G가 없어요. C 위의 장3도와 단7도만으로도 C7인 것을 알아들을 수 있어요. 7음을 반음 올리면 Cmaj7이 돼요. 장9도 음 D를 더하면 Cmaj9가 돼요.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ 5음을 뺀 Cmaj9</button>
        <h3>반음 하나가 결정할 때</h3>
        <p>다음 두 소리에서는 근음, 단3도, 단7도가 그대로예요. 다른 음 사이에 있는 5음 G를 따라가 보세요. 두 번째 예에서는 반음 내려가요.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>감5도가 되어야 비로소 하프 디미니쉬드 코드로 들려요.</p>
        </div>
        <p>maj9, 7♭9, 7♯9는 ‘코드 (동시에)’ 연습의 레벨 4에서도 연습할 수 있어요.</p>
      </div>`},{"id":"art-jazz-progressions","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 8h4m3 4h4m3 4h4M3 14h4m3 4h4m3 4h4M3 2h4m3 4h4m3 4h4\"/></svg>","badgeClass":"badge-sage","title":"재즈 코드 연결 듣기","subtitle":"ii–V–I에서 턴어라운드와 트라이톤 대리까지","tag":"재즈 화성","render":() => `
      <div class="article-body">
        <h2>C 메이저로 가는 두 가지 길</h2>
        <p class="article-lead">베이스를 들어 보세요. D에서 시작하나요, F에서 시작하나요? 두 진행 모두 G7을 지나 으뜸화음 Cmaj7로 돌아가요. 여기서는 진행이 바로 나와요. 연습에서는 기준이 되도록 으뜸화음이 먼저 울려요.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7은 2도 화음이에요. ii7–V7–Imaj7 연결을 짧게 ii–V–I(투-파이브-원)라고 해요. Dm7의 F는 G7에서도 그대로 남아 있다가 반음 내려가 E가 돼요. 두 번째 예에서는 베이스가 4도에서 시작해요.</p>
        </div>
        <h3>단조에서는</h3>
        <p>이번에는 D 위에서 F, A♭, C가 들려요. 감5도 A♭이 Dm7을 하프 디미니쉬드 코드(iiø7)로 만들어요. Fm7(iv7)과 견주어 보세요. G7은 여기서 단순한 C 마이너 3화음으로 풀려요.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>턴어라운드는 처음으로 되돌려 줘요</h3>
        <p>진행을 두 번 이어서 들어 보세요. G7에서 열린 끝이 다시 Cmaj7로 끌어당겨요. 두 번째 예에서는 Am7의 3음이 C에서 C♯으로 올라가요. 그래서 vi7이 부속딸림화음 A7(VI7)로 바뀌고, Dm7로 밀고 가요.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>트라이톤 대리</h3>
        <p>G7을 D♭7(♭II7)로 바꿔 보세요. 근음 G와 D♭은 트라이톤만큼 떨어져 있어요. G7에서 긴장을 만드는 두 음 B와 F는 소리에 그대로 남아요. D♭7에서는 B를 C♭이라고 적어요. 3음과 7음이 서로 역할을 바꿔요. 베이스는 D에서 D♭을 거쳐 C까지 반음 두 걸음으로 내려가요.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – D♭7 – Cmaj7</button>
      </div>`},{"id":"art-jazz-phrasing","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V6l10-2v12\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"16\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"재즈 프레이징과 스윙","subtitle":"코드톤, 어프로치, 당김음, 스트레이트와 스윙 8분음표","tag":"재즈와 멜로디","render":() => `
      <div class="article-body">
        <h2>코드톤과 목표 음</h2>
        <p class="article-lead">재즈 멜로디는 음계를 아무렇게나 돌아다니지 않아요. 코드의 뚜렷한 기준점, 무엇보다 3음과 7음을 향해 가요. Cmaj7 위의 모티프가 장7도 음 B에 내려앉으면 바로 재즈다운 색이 들려요.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Cmaj7 위의 모티프 (목표 음 B)</button>
          <p>첫 음부터 귀 기울여 듣고, 프레이즈가 어느 코드톤에서 쉬는지 확인해 보세요.</p>
        </div>
        <h3>반음계 어프로치 노트와 당김음</h3>
        <p>목표 음에 더 재미있게 닿으려고, 음계 밖의 음을 반음 아래나 위에 먼저 넣을 때가 많아요. G 앞의 F♯, E 앞의 E♭처럼요. 재즈 프레이즈는 또 약한 박(‘앤드’ 박)에 악센트를 즐겨 두고 다음 박 너머로 이어 붙여요. 이런 당김음이 선에 앞으로 나아가는 힘을 줘요.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ 당김음과 반음계 어프로치</button>
        <h3>ii–V–I 위의 프레이징</h3>
        <p>Dm7 – G7 – Cmaj7 연결에서는 길잡이 음이 반음으로 움직여요. F(G7의 7음)가 바로 E(Cmaj7의 3음)로 내려가요. 받아쓰기에서 먼저 코드를 따라가면 많은 목표 음이 저절로 풀려요.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ ii–V–I 위의 스트레이트 프레이즈</button>
        <h3>스트레이트 8분음표와 스윙: 같은 악보, 다른 연주</h3>
        <p>재즈에서 스윙 8분음표는 거의 언제나 보통의 고른 8분음표로 적어요. 연주할 때 비로소 같은 박 안에서 길게–짧게 하는 느낌이 생겨요. 쉼표, 붙임줄, 세로줄, 반주는 박자 안의 제자리를 그대로 지켜요.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ 같은 프레이즈: 스트레이트</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ 같은 프레이즈: 스윙</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ 스윙 멜로디만</button>
          <p><strong>실전에서 중요한 점:</strong> 여기서 쓰는 2:1 비율(4분음표와 8분음표로 된 셋잇단음표 느낌)은 음감 훈련을 위해 단순하게 만든 것이에요. 진짜 재즈의 스윙은 굳은 격자가 아니에요. 빠르기, 스타일, 표현에 따라 더 가볍거나 느긋하거나 날카로워져요. 받아쓰기에서는 두 경우 모두 똑같은 8분음표로 적어요.</p>
        </div>
      </div>`},{"id":"art-enharmonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.5 5v14M9.5 4v14M3 10l9-2M3 15.5l9-2\"/><path d=\"M16 3.5V19c3-1.6 5-3.6 5-5.7 0-2.6-3.2-2.9-5-.6\"/></svg>","badgeClass":"badge-lilac","title":"딴이름한소리: F♯과 G♭은 같은 음일까요?","subtitle":"건반은 하나, 이름은 둘. 적는 방법이 음이 가려는 곳을 알려 주는 까닭","tag":"화성과 기보","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">화성과 기보</span>
        <h2>건반은 하나, 이름은 둘</h2>
        <p class="article-lead">
          피아노에서 F와 G 사이에는 검은건반이 딱 하나 있어요. 어떤 때는 F♯, 어떤 때는 G♭이라고 불러요. 소리는 같은데 다르게 적는 음을 <strong>딴이름한소리(이명동음)</strong>라고 해요. 한 이름을 다른 이름으로 바꿔 적는 것을 <strong>딴이름한소리 바꾸기</strong>라고 해요.
        </p>

        <h3>건반 하나를 나눠 쓰는 음</h3>
        <ul class="article-steps-list">
          <li><strong>검은건반:</strong> C♯ = D♭, D♯ = E♭, F♯ = G♭, G♯ = A♭, A♯ = B♭.</li>
          <li><strong>흰건반:</strong> E♯ = F, F♭ = E, B♯ = C, C♭ = B. 흰건반의 음에도 올림표나 내림표가 붙을 수 있어요.</li>
          <li><strong>겹올림표와 겹내림표:</strong> F𝄪(겹올림 바) = G, B𝄫(겹내림 나) = A.</li>
        </ul>

        <h3>이름 하나로는 왜 부족할까요?</h3>
        <p>
          장음계와 단음계는 알파벳 일곱 개를 꼭 한 번씩 써요. 그래서 라장조는 D – E – <strong>F♯</strong> – G – A – B – C♯이에요. G♭으로 적으면 음계에 서로 다른 G가 두 개 있고 F는 하나도 없게 돼요. 내림라장조에서는 거꾸로예요. D♭ – E♭ – F – <strong>G♭</strong> – A♭ – B♭ – C. 여기서는 F♯이 질서를 깨뜨려요.
        </p>
        <p>
          화음도 마찬가지예요. 3화음은 3도를 쌓아서, 곧 알파벳을 하나씩 건너뛰어 만들어요. C 마이너는 C – E♭ – G로 적어요. C – D♯ – G는 피아노에서 똑같이 들리지만 더는 3화음처럼 보이지 않아요.
        </p>

        <h3>적는 방법이 방향을 알려 줘요</h3>
        <p>
          ♯은 흔히 위를, ♭은 흔히 아래를 가리켜요. G♯은 A로, A♭은 G로 가려고 해요. 먼저 이 건반만 듣고, 그다음 두 가지 흐름 속에서 들어 보세요.
        </p>
        <div class="article-highlight-box">
          <h4>듣기 체크: G♯일까요, A♭일까요?</h4>
          <p>가운데 화음에는 두 번 다 같은 건반이 들어 있어요. 가단조에서는 E7의 3음이고, 이끎음으로서 A로 올라가요. 다장조에서는 F 마이너 코드의 3음이고 G로 내려가요.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ 음만</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ G♯으로: Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ A♭으로: C – Fm – C</button>
          </div>
        </div>
        <p>
          음정의 이름도 달라져요. F – A♭은 <strong>단3도</strong>, F – G♯은 <strong>증2도</strong>예요. 둘 다 반음 세 개예요. 귀는 앞뒤 흐름으로 정하고, 악보는 그 결정을 적어 둬요.
        </p>

        <h3>트라이톤 하나, 목적지 둘</h3>
        <p>
          트라이톤에서는 더 재미있어요. 건반 B와 F는 G7 안에 있고, C♭과 F로 적으면 D♭7 안에도 있어요. 두 코드는 긴장이 가장 큰 알맹이를 나눠 가졌는데, 전혀 다른 조로 풀려요.
        </p>
        <div class="article-highlight-box">
          <h4>듣기 체크: 같은 긴장, 두 가지 해결</h4>
          <p>B – F는 감5도이고 C – E로 오므라들어요. C♭ – F는 증4도이고 B♭ – G♭으로 벌어져요.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ 트라이톤만</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ G7 → C</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ D♭7 → G♭</button>
          </div>
        </div>
        <p>
          작곡가는 이런 두 가지 뜻을 이용해 뜻밖에 먼 조로 옮겨 가요. 이것을 <strong>딴이름한소리 조바꿈</strong>이라고 해요. 재즈에서는 G7을 바로 D♭7로 바꾸기도 해요. <strong>트라이톤 대리</strong>예요.
        </p>

        <h3>조에도 똑같이 들리는 짝이 있어요</h3>
        <p>
          올림바장조(♯ 6개)와 내림사장조(♭ 6개)는 같은 건반을 쓰고 5도권의 맨 아래에서 만나요. 다른 짝은 대개 조표가 적은 쪽을 써요. 올림다장조(♯ 7개) 대신 내림라장조(♭ 5개), 내림다장조(♭ 7개) 대신 나장조(♯ 5개)예요.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">5도권으로 가기 →</button>
        </div>

        <h3>정말 언제나 똑같이 들릴까요?</h3>
        <p>
          피아노와 키보드에서는 그래요. 평균율이 모든 반음을 똑같은 크기로 만들기 때문이에요. 순정률에서는 달라요. C에서 순정 장3도 두 개를 위로 쌓으면 G♯에 닿아요. A♭은 위쪽 C에서 순정 장3도 아래에 있고 약 41센트 더 높아요. 거의 반음의 절반이에요.
        </p>
        <div class="article-highlight-box">
          <h4>듣기 체크: 순정 G♯과 순정 A♭</h4>
          <p>먼저 한 음씩 견주어 보세요. 함께 울리면 또렷하게 부딪쳐요.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ 순정 G♯</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ 순정 A♭</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ 둘 다 함께</button>
          </div>
        </div>
        <p>
          그래서 르네상스와 바로크 시대의 몇몇 오르간과 하프시코드에는 둘로 나뉜 검은건반이 있었어요. 노래하거나 현악기를 연주하는 사람은 오늘날에도 앞뒤 흐름에 맞춰 음높이를 조절해요. 멜로디에서는 G♯ 같은 이끎음이 목표 음에 더 가까이 붙어서 A♭보다 높아질 때도 많아요.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">조율에 관한 글로 가기 →</button>
        </div>

        <h3>맞는 표기 찾는 방법</h3>
        <ul class="article-steps-list">
          <li><strong>조성 확인하기:</strong> 음계에 있는 음이면 그 조의 조표를 따라요.</li>
          <li><strong>화음 확인하기:</strong> 3화음과 7화음은 3도로 쌓이도록 적어요.</li>
          <li><strong>방향 확인하기:</strong> 반음계로 지나갈 때는 올라가면 대개 ♯(F – F♯ – G), 내려가면 대개 ♭(G – G♭ – F)으로 적어요.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">오선 위의 임시표 보기 →</button>
        </div>
      </div>
    `},{"id":"art-check-tabs","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 5h18M3 10h18M3 15h6M3 20h6\"/><path d=\"m12.5 17.5 3 3 5.5-6\"/></svg>","badgeClass":"badge-peach","title":"이 타브, 맞을까요?","subtitle":"숫자가 맞는지 다섯 단계로 귀로 확인하기","tag":"실전","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">실전</span>
        <h2>이 타브, 맞을까요?</h2>
        <p class="article-lead">인터넷의 타브는 팬이 귀로 따서 적은 것이 많아요. 아주 정확한 것도 있고, 숫자가 틀린 것도 있어요. 다섯 단계로 타브를 믿어도 되는지 알아낼 수 있어요.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>우리의 예</h4>
          <p>타브에는 리프가 이렇게 적혀 있어요. 실제 연주는 한 군데가 달라요. 더 읽기 전에 찾아낼 수 있나요?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">타브대로</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">실제 연주</span></button>
          </div>
        </div>

        <h3>1. 조율과 카포 확인하기</h3>
        <p>먼저 타브의 맨 앞을 보세요. 대개 거기에 조율과 카포 위치가 적혀 있어요. 내 소리가 <strong>전부 똑같은 만큼</strong> 높거나 낮다면 숫자는 아마 맞고, 카포나 조율만 빠진 거예요.</p>
        <div class="article-highlight-box tab-example">
          <h4>같은 운지, 카포가 있을 때와 없을 때</h4>
          <p>2프렛에 카포를 끼우면 리프 전체가 온음 높게 울려요.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">카포 없이</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">2프렛에 카포</span></button>
          </div>
        </div>

        <h3>2. 첫 음 비교하기</h3>
        <p>첫 음만 연주하고 따라 불러 보세요. 그다음 음원의 처음을 들어 보세요. 같은 음인가요? 시작이 맞아야 나머지도 살펴볼 만해요.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">첫 음</span></button>
        </div>

        <h3>3. 멜로디의 움직임 따라가기</h3>
        <p>멜로디를 흥얼거리면서 손가락으로 타브를 따라가 보세요. 손가락이 더 높은 줄이나 더 높은 프렛으로 가면 멜로디도 대개 올라가요. 줄이 바뀔 때는 조심하세요. A줄 5프렛은 개방현 D와 똑같은 소리예요.</p>

        <h3>4. 리듬 두드려 보기</h3>
        <p>인터넷 타브에는 리듬이 빠져 있을 때가 많아요. 음원에 맞춰 리듬을 두드리면서 숫자를 말해 보세요. 그러면 어느 음이 짧은지 알 수 있어요.</p>
        <div class="article-highlight-box tab-example">
          <h4>같은 숫자, 다른 리듬</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">우리 리프</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">다른 리듬</span></button>
          </div>
        </div>

        <h3>5. 수상한 곳만 따로 확인하기</h3>
        <p>어딘가 이상하게 들리면 그 음과 바로 앞 음만 연주해 보세요. 그다음 한 프렛 위와 한 프렛 아래를 시험해 보세요. 프렛 하나나 옆 줄 차이일 때가 많아요.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>정답</h4>
          <p>세 번째 음이 틀렸어요. 타브에는 A줄 2프렛이라고 적혀 있지만 실제로는 3프렛을 연주해요.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">타브대로</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">실제 연주</span></button>
          </div>
        </div>

        <h3>운지는 달라도 괜찮아요</h3>
        <p>같은 음을 여러 자리에서 낼 수 있을 때가 많아요. 영상에서 타브와 다른 자리를 잡아도 둘 다 맞을 수 있어요. 결정하는 것은 귀에 들리는 소리예요.</p>

        <div class="article-highlight-box">
          <h4>타브는 생각보다 오래됐어요</h4>
          <p>500년도 더 전에 류트 연주자들이 벌써 타블라투라(타브)로 음악을 적었어요. 1507년 베네치아에서 프란체스코 스피나치노의 류트 책이 처음으로 인쇄됐어요. 그때 이탈리아에서는 가장 높은 줄이 대개 <strong>맨 아래</strong>에 있었어요. 프랑스에서는 숫자 대신 <strong>글자</strong>를 써서 a는 개방현, b는 1프렛이었어요. 스페인의 루이스 데 밀란은 1536년에 숫자를 쓰고 가장 높은 줄을 위에 두었어요. 지금과 똑같아요.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">지식: 타브 악보 →</button>
        </div>
      </div>
    `},{"id":"art-piano-comping","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M9 13v7M15 13v7\"/><path d=\"M7.5 4v9h3V4M13.5 4v9h3V4\"/></svg>","badgeClass":"badge-sage","title":"피아노: 코드 악보에서 노래로","subtitle":"왼손 베이스와 오른손 3화음만으로는 아직 그 노래처럼 들리지 않는 까닭","tag":"피아노 실전","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">실전</span>
        <h2>코드 악보에서 노래로</h2>
        <p class="article-lead">코드는 칠 수 있어요. 왼손은 베이스, 오른손은 3화음. 그런데도 그 노래처럼 들리지 않아요. 손 모양 탓이 아니에요. 음원에서 들리는 것의 대부분이 코드 악보에는 적혀 있지 않기 때문이에요.</p>
        <p>베이스가 가는 길, 음의 배치, 리듬, 필인, 곡의 구성이 빠져 있어요. 여기서는 언제나 같은 네 코드로 한 층씩 차례로 더해 가요.</p>
        <div class="article-highlight-box comping-example">
          <h4>두 번 다 악보에는 C, G, Am, F라고 적혀 있어요</h4>
          <p>먼저 두 가지를 들어 보세요. 그림에서는 한 줄이 건반 하나이고, 위가 높고 아래가 낮아요. 네모 칸은 그 음이 언제 울리는지 보여 줘요. 코드를 누르면 그 마디만 들려요.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">악보대로</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">노래처럼</span></button>
          </div>
        </div>
        <h3>1. 먼저 듣기: 누가 무엇을 연주하나요?</h3>
        <p>음원에서는 대개 밴드 전체가 연주하는데 손은 두 개뿐이에요. 그러니 전부 따라 치지 말고 가장 중요한 것을 옮겨 오세요.</p>
        <ul class="article-steps-list">
          <li><strong>베이스와 킥 드럼</strong>은 왼손이 돼요.</li>
          <li><strong>스네어나 박수</strong>는 오른손의 악센트가 돼요. 대개 2박과 4박이에요.</li>
          <li><strong>하이햇이나 기타</strong>는 그 사이의 작은 음이 돼요. 흔히 엄지로 쳐요.</li>
          <li><strong>현악기와 패드</strong>는 길게 누르는 음과 페달이 돼요.</li>
          <li><strong>누구나 아는 리프</strong>는 오른손 맨 위로 가요.</li>
          <li><strong>노래</strong>는 함께 치지 않아요. 자리를 비워 두세요.</li>
        </ul>
        <p>후렴을 세 번 들어 보세요. 한 번은 베이스만, 한 번은 드럼만, 한 번은 따라 흥얼거리게 되는 것만 들어요. 거기서 <strong>베이스 라인 하나, 리듬 하나, 이 노래만의 특징 하나</strong>를 골라요. 그 이상 필요한 때는 드물어요.</p>
        <h3>2. 왼손: 베이스는 어딘가로 가고 싶어 해요</h3>
        <p>첫 박에 근음만 놓으면 네 코드가 그저 나란히 서 있어요. 노래에서는 베이스가 코드를 이어 주는 선을 연주해요. 세 가지 방법이 있어요:</p>
        <ul class="article-steps-list">
          <li><strong>킥 드럼의 리듬 가져오기.</strong> 1, ‘2 앤드’, 3이 아주 흔해요.</li>
          <li><strong>뛰지 말고 차례로 걷기.</strong> G 코드에서 B를 베이스에 두면 C, B, A로 걸어가요. 악보에는 G/B라고 적어요.</li>
          <li><strong>코드가 바뀌기 직전에 이어 주는 음 넣기.</strong> 여기서는 G가 A에서 F로, 나중에는 F에서 다시 C로 이어 줘요.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>근음에서 선으로</h4>
          <p>오른손은 그대로이고 왼손만 달라져요.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">근음만</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">베이스 라인</span></button>
          </div>
        </div>
        <h3>3. 오른손: 3화음 대신 울림</h3>
        <p>팝에서는 악보로 짐작하는 것보다 3화음 그대로를 들을 일이 드물어요. 세 가지가 차이를 만들어요:</p>
        <ul class="article-steps-list">
          <li><strong>한 음은 그대로 둬요.</strong> 여기서는 G가 네 코드 모두에 어울려요. 그러면 Am은 Am7이 되고, F는 3음 A 없이 열리고 넓게 들려요(Fsus2).</li>
          <li><strong>겹치는 음은 빼요.</strong> B가 벌써 베이스에 있으면 오른손에는 또 필요 없어요.</li>
          <li><strong>맨 위 음이 가장 중요해요.</strong> 작은 멜로디로 들려요. 여기서는 C, D, C, C예요. 노래와 부딪치면 다른 배치를 찾아보세요.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>3화음일까요, 열린 울림일까요?</h4>
          <p>베이스 라인은 똑같아요. 오른손에서는 움직여야 할 음만 움직여요.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">3화음</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">열린 울림</span></button>
          </div>
        </div>
        <h3>4. 두 손이 하나의 그루브를 연주해요</h3>
        <p>여기서 가장 많이 막혀요. 많은 사람이 오른손과 왼손을 따로 연습한 다음 합쳐요. 하지만 그루브는 두 손 <strong>사이</strong>에서 태어나요. 그러려면 오른손을 나누세요. 위쪽 음은 박 위에, 엄지는 그 사이에 여리게 쳐요. 베이스와 합치면 하이햇처럼 끊임없는 8분음표가 돼요.</p>
        <p>먼저 책상을 두드리면서 말해 보세요. “둘 다, 엄지, 위, 둘 다, 둘 다, 엄지, 위, 엄지”. 매끄럽게 돌아갈 때 건반으로 옮기세요.</p>
        <div class="article-highlight-box comping-example">
          <h4>길게 누르기와 그루브</h4>
          <p>같은 음인데 마디 안에 다르게 나누어 놓았어요.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">코드 길게</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">그루브로</span></button>
          </div>
        </div>
        <h3>5. 코드는 생각보다 일찍 와요</h3>
        <p>많은 팝에서 코드는 첫 박이 아니라 벌써 ‘4 앤드’에서 바뀌어요. 그래도 베이스는 첫 박에 와요. 이 작은 엇갈림이 추진력을 주고, 이것이 없으면 노래가 금방 얌전하게 들려요. 그림에서 점선 테두리는 앞 마디에서 이어지는 음을 보여 줘요.</p>
        <div class="article-highlight-box comping-example">
          <h4>첫 박에, 아니면 앞당겨서?</h4>
          <p>마디에서 마디로 넘어가는 곳에 귀 기울여 보세요. 앞당기기는 처음에 한 군데에서만 연습하세요. 예를 들면 F 앞에서요.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">첫 박에 바꾸기</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">앞당겨서</span></button>
          </div>
        </div>
        <h3>6. 빈 곳에 연주하기</h3>
        <p>아무도 노래하지 않을 때는 피아노가 대답해도 돼요. 음 세 개에서 다섯 개면 충분하고, 마지막 음이 다음 코드로 이끌어요. 다장조에서는 <strong>C, D, E, G, A</strong>가 네 코드 모두에 어울려요. 노래에 유명한 리프가 있으면 직접 만든 필인 대신 그것을 쓰세요. 어떤 멋진 코드보다 빨리 무슨 노래인지 알려 줘요.</p>
        <div class="article-highlight-box comping-example">
          <h4>넷째 마디가 대답해요</h4>
          <p>그림에 필인이 있는 마디가 보여요.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">필인 없이</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">필인 넣어서</span></button>
          </div>
        </div>
        <h3>7. 벌스와 후렴은 같지 않아요</h3>
        <p>노래 전체에서 대개 같은 코드 몇 개가 되풀이돼요. 그래도 흐름이 생기는 것은 조절할 것이 네 가지 있기 때문이에요. 음을 몇 개 쓰는지, 얼마나 높은지, 얼마나 큰지, 베이스가 얼마나 움직이는지예요.</p>
        <ul class="article-steps-list">
          <li><strong>인트로:</strong> 리프나 위쪽 음만.</li>
          <li><strong>벌스:</strong> 긴 베이스, 적은 음, 가사를 위한 넓은 자리.</li>
          <li><strong>후렴 직전:</strong> 그루브가 들어오고 점점 커져요. 아니면 한 박을 고요하게 비워 두세요.</li>
          <li><strong>후렴:</strong> 왼손은 옥타브(손이 작으면 베이스 한 음), 오른손은 꽉 찬 코드, 2박과 4박에 악센트.</li>
          <li><strong>마지막 벌스나 브리지:</strong> 다시 거의 아무것도 치지 않아요. 그래야 마지막 후렴이 살아나요.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>벌스 네 마디, 후렴 네 마디</h4>
          <p>두 부분은 코드도 빠르기도 똑같아요.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">벌스, 그다음 후렴</span></button>
          </div>
        </div>
        <h3>8. 내 노래는 어떤 유형일까요?</h3>
        <p>모든 노래가 8분음표로 흔들리지는 않아요. 베이스 라인과 배치는 그대로 가져가고 리듬만 바꿔요. 여기 나온 노래는 연주 방식을 보여 주는 예이고, 들리는 소리는 직접 만든 짧은 패턴이에요.</p>
        <div class="article-highlight-box comping-example">
          <h4>펼친 16분음표</h4>
          <p>아델의 “Someone Like You”처럼 고르게 구슬이 구르는 소리가 들려요. 오른손은 아래, 위, 가운데, 위를 오가고, 왼손은 긴 베이스예요. 네 음씩 묶음에서 첫 음만 강조해요.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">펼친 16분음표</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>셋, 셋, 둘</h4>
          <p>콜드플레이의 “Clocks”처럼 박자를 거스르며 빙글빙글 도는 무늬가 들려요. 8분음표 여덟 개를 3 + 3 + 2로 나누고 묶음마다 맨 위 음을 강조하세요. 발은 그동안 고르게 4분음표를 두드려요.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">셋, 셋, 둘</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>8분의 6박자 발라드</h4>
          <p>레너드 코언의 “Hallelujah”처럼 “하나 둘 셋 넷 다섯 여섯”을 셀 수 있고, 1과 4에서 몸이 흔들려요. 왼손은 1과 4에 베이스를 치고, 오른손은 코드를 올라갔다가 다시 내려와요.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">8분의 6박자 발라드</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>기타 노래</h4>
          <p>원곡에서는 주로 기타가 연주해요. 3화음을 길게 누르는 대신 기타의 스트로크 무늬를 옮겨 오세요. “다운, 다운 업, 업 다운 업”이 아주 흔해요. 오른손은 1, 2, ‘2 앤드’, ‘3 앤드’, 4, ‘4 앤드’에 와요. 3박에는 스트로크가 없어서 왼손이 채워 줘요.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">기타 노래</span></button>
          </div>
        </div>
        <h3>새 노래를 익히는 순서</h3>
        <ol class="article-steps-list">
          <li><strong>듣기:</strong> 위에서처럼 후렴을 세 번. 베이스가 어디에서 치는지, 코드가 첫 박에 바뀌는지 더 일찍 바뀌는지 악보에 적어 두세요.</li>
          <li><strong>베이스:</strong> 베이스 라인만 치면서 멜로디를 흥얼거려요.</li>
          <li><strong>배치:</strong> 그대로 둘 수 있는 음을 찾고, 맨 위 음들을 적어 두세요.</li>
          <li><strong>그루브:</strong> 코드 두 개만 돌리면서, 치는 동안 말을 할 수 있을 때까지 천천히 연습하세요.</li>
          <li><strong>노래:</strong> 처음부터 끝까지 한 번에 쳐 보세요. 그다음 벌스를 덜어 내고, 마지막에 리프와 필인을 더해요.</li>
        </ol>
        <h3>잘 안될 때</h3>
        <ul class="article-steps-list">
          <li><strong>한꺼번에 너무 많아요:</strong> 층을 이 순서로 빼세요. 필인, 앞당기기, 엄지. 베이스는 남겨 둬요.</li>
          <li><strong>코드가 바뀔 때 그루브가 끊겨요:</strong> 이어지는 곳만 연습하세요. 한 마디의 마지막 박과 다음 마디의 첫 박이에요.</li>
          <li><strong>딱딱하게 들려요:</strong> 소리 크기를 확인하세요. 베이스와 위쪽 음이 받쳐 주고, 엄지는 들릴 듯 말 듯해요.</li>
          <li><strong>뭉개져 들려요:</strong> 베이스음이 바뀔 때마다 페달을 잠깐 뗐다가 바로 다시 밟으세요. 왼손 낮은 음역에서는 좁은 3화음 대신 한 음, 완전5도, 옥타브를 치세요.</li>
          <li><strong>노래하면 다 무너져요:</strong> 둘이 함께 될 때까지 한 층 뒤로 돌아가세요.</li>
          <li><strong>노래하는 사람이 없어요:</strong> 그러면 오른손 위쪽이 멜로디를 치고, 그 아래 코드톤 한두 개를 박 위에 놓아요. 사이의 음은 왼손이 맡아요.</li>
          <li><strong>그래도 틀리게 들려요:</strong> 악보보다 귀를 더 믿으세요. 인터넷의 코드 악보에는 베이스음과 빠른 코드 바꿈이 빠져 있을 때가 많아요.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">도구: 건반 →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">지식: 노래하며 연주하기 →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">글: 네 코드 현상 →</button>
        </div>
      </div>
    `},{"id":"art-earworms","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12a9 9 0 1 1-2.6-6.4\"/><polyline points=\"18.4 2.6 18.4 5.6 15.4 5.6\"/><circle cx=\"10.2\" cy=\"14.8\" r=\"2\"/><path d=\"M12.2 14.8V8.4l3.6 1.2\"/></svg>","badgeClass":"badge-lilac","title":"노래가 왜 머릿속에서 맴돌까요?","subtitle":"반복, 기대, 음악 기억이 어떻게 멜로디를 머릿속에서 돌게 할까요","tag":"듣기와 기억","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">듣기와 기억</span>
        <h2>뇌가 스스로 만드는 끝없는 반복</h2>
        <p class="article-lead">
          지나가다가 노래 몇 마디를 들었을 뿐인데, 몇 시간 뒤에도 바로 그 소절이 머릿속에서 돌아가요. 음악 심리학에서는 <strong>비자발적 음악 심상</strong>, 일상에서는 <strong>귀벌레(이어웜)</strong>라고 해요. ‘수능 금지곡’이라는 말도 있죠. 멜로디가 이렇게 끈질기게 남는 것은 고장이 아니라 <strong>반복</strong>, <strong>기대</strong>, <strong>음악 기억</strong>이 함께 일한 결과예요.
        </p>

        <h3>1. 반복: 뇌는 왜 무늬를 좋아할까요?</h3>
        <p>
          귀벌레는 거의 언제나 노래 전체가 아니라 짧은 조각이에요. 대개 후렴이나 두 마디에서 네 마디짜리 짧은 동기예요. 뇌는 바로 이런 조각을 한 번에 잡아서 자꾸 다시 틀 수 있어요:
        </p>
        <ul class="article-steps-list">
          <li><strong>짧고 부르기 쉬운 선:</strong> 전형적인 귀벌레는 주로 부르기 쉬운 작은 음정(2도와 3도)으로 움직여요. 귀는 말 한마디처럼 힘들이지 않고 선을 따라가요.</li>
          <li><strong>눈에 띄는 고리 딱 하나:</strong> 너무 매끄러우면 금방 지루하고, 너무 뛰면 외우기 어려워요. 차분한 선에 눈에 띄는 도약 <em>하나</em>나 작은 리듬의 엇갈림이 있을 때 멜로디가 특히 귀에 잘 남아요.</li>
          <li><strong>살짝 비튼 반복:</strong> 같은 동기가 바로 이어서 한 번 더, 조금 옮겨지거나 목표 음이 바뀌어 돌아오면 바로 익숙하면서도 여전히 재미있어요.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>듣기 체크: 어느 쪽이 더 잘 남나요?</h4>
          <p>두 예는 조성도 빠르기도 같아요. 첫 번째는 위로 뛰는 뚜렷한 도약이 있는 동기를 되풀이하고, 두 번째는 되풀이 없이 크게 뛰어다녀요:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ 귀에 남는 루프 (동기 + 고리)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ 비교: 반복 없음</button>
          </div>
        </div>

        <h3>2. 기대: 열린 루프가 끌어당기는 힘</h3>
        <p>
          뇌는 음악을 그저 듣기만 하지 않아요. 늘 한 걸음 앞을 짐작해요. 다음 박, 음계의 다음 음, 그리고 무엇보다 으뜸음(<strong>으뜸화음</strong>)으로 돌아가는 화성의 해결을 기대해요.
        </p>
        <ul class="article-steps-list">
          <li><strong>끝나지 않은 것이 더 오래 남아요:</strong> 익숙한 프레이즈가 딸림화음이나 이끎음 같은 긴장된 곳에서 끊기면 귀는 쉴 곳을 찾지 못해요. 끝내지 못한 일에 관한 <strong>자이가르닉 효과</strong>처럼, 뇌는 열린 음악 생각을 깔끔하게 끝난 것보다 더 오래 깨워 둬요.</li>
          <li><strong>이음매 없이 되돌아가기:</strong> 많은 팝 후렴과 네 코드 루프는 끝에서 편안한 으뜸화음에 오래 머물지 않아요. 화성과 리듬이 바로 첫 마디로 다시 이끌어요. 끝이 처음을 준비하는, 잘 만든 무한 루프예요.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>끌림을 느껴 보세요: 열려 있나요, 도착했나요?</h4>
          <p>먼저 열린 버전을 들어 보세요. 딸림화음 위의 이끎음 <strong>B</strong>에서 끊겨서, 빠진 <strong>C</strong>를 머리가 거의 저절로 채워요. 그다음 편안하게 끝나는 같은 프레이즈를 들어 보세요:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ 열린 끝 (계속 나아가요)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ 닫힌 끝 (도착해요)</button>
          </div>
        </div>

        <h3>3. 음악 기억: 마음속의 듣기 고리</h3>
        <p>
          스피커 없이도 머릿속으로 멜로디를 들을 수 있는 것은 작업 기억의 <strong>음운 고리</strong> 덕분이에요. 전화번호를 소리 없이 되풀이해서 외울 때 쓰는 바로 그 짧은 저장소예요. 다만 음높이, 음색, 리듬에 쓸 뿐이에요.
        </p>
        <p>
          이때 듣기와 움직임이 긴밀하게 함께 일해요. 마음속으로만 따라 불러도 목소리, 호흡, 박자를 맡은 운동 영역이 함께 깨어나요. 그리고 멜로디가 장기 기억에 자주 이어질수록 더 쉽게 튀어나와요. 주의가 꽉 차 있지 않을 때, 곧 이를 닦거나 산책하거나 샤워하거나 잠들기 직전에요.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>일상에서 흔한 계기</h5>
            <p>가사 속 낱말 하나, 발걸음이나 깜빡이와 비슷한 리듬, 익숙한 장소, 아니면 그저 뇌가 쉬는 동안의 조용한 일상.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>음감 훈련에서 얻는 이점</h5>
            <p>바로 이 마음속 듣기 고리가 <strong>오디에이션</strong>을 가능하게 해요. 음정, 음도, 멜로디를 마음속으로 미리 듣는 힘이에요. 귀벌레가 자주 생긴다면 음악 기억이 벌써 아주 활발하다는 뜻이에요.</p>
          </div>
        </div>

        <h3>4. 귀벌레 활용하기, 그리고 떠나보내기</h3>
        <p>
          끈질긴 멜로디에 짜증 내는 대신 작은 듣기 연습으로 삼아 보세요. 눈에 띄는 고리는 어느 도약인가요? 선이 끝에서 올라가나요, 아니면 으뜸음으로 차분히 내려오나요? 이렇게 의식해서 듣기만 해도 루프가 끊길 때가 많아요.
        </p>
        <p>
          그래도 멜로디가 떠나지 않으면 간단한 네 가지 방법이 있어요:
        </p>
        <ul class="article-steps-list">
          <li><strong>진짜 끝까지 한 번 듣기:</strong> 빠진 해결을 뇌에 주세요. 노래가 깔끔하게 끝나면 열린 기대도 저절로 닫힐 때가 많아요.</li>
          <li><strong>마음속 고리에 다른 일 주기:</strong> 짧은 낱말 퍼즐, 소리 내어 읽기, 계산 문제 몇 개는 같은 작업 기억을 써서 멜로디를 밀어내요.</li>
          <li><strong>짧은 다른 동기 연주하기:</strong> 단순하고 뚜렷하게 끝나는 멜로디가 작업 기억에 걸린 자국을 덮어쓸 수 있어요.</li>
          <li><strong>억지로 밀어내지 않기:</strong> 노래를 생각하지 않으려고 애쓰면 아직 있는지 자꾸 확인하게 되고, 그때마다 루프가 다시 시작돼요.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">멜로디 자료로 가기 →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">글: 귓속의 자석 →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">글: 틀린 문제가 왜 다시 나올까요? →</button>
        </div>
      </div>
    `},{"id":"art-major-mood","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-chords",{size:24}):"","badgeClass":"badge-lilac","title":"장조는 왜 가끔 슬프게 들릴까요?","subtitle":"네 코드, 세 가지 버전. 빠르기와 멜로디는 분위기를 어떻게 바꿀까요?","tag":"장조와 감정","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">듣기 실험</span>
        <h2>만남일까요, 헤어짐일까요?</h2>
        <p class="article-lead">기차역 승강장에서 두 사람이 손을 흔들어요. 기차가 막 들어오는 걸까요, 떠나는 걸까요? 두 버전을 들어 보세요. 어느 쪽이 어느 장면에 어울리나요?</p>

        <div class="article-highlight-box">
          <h3>두 번째에는 무엇이 달라지나요?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · 빠르게</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · 느리게</button>
          </div>
        </div>

        <p>두 버전 모두 <strong>C 메이저, F 메이저, G 메이저, 다시 C 메이저</strong> 코드예요. 가장 높은 음도 똑같이 올라가요. 하지만 B에서는 다음 코드가 올 때까지 두 배 반이나 걸려요. 가장 높은 음을 함께 불러 보세요. 세 번째 코드에서 마지막 음을 얼마나 오래 기다리는지 느껴지나요?</p>

        <h3>‘장조’라는 말은 무엇을 알려 줄까요?</h3>
        <p>C, E, G를 함께 연주하면 C 장3화음이 들려요. E는 C보다 장3도 위에 있어요. 그래서 장조의 소리인 것을 알 수 있어요. 음악이 기쁜지 차분한지 애틋한지는 <strong>음이 어떻게 움직이는지</strong>에도 달려 있어요.</p>

        <div class="article-highlight-box">
          <h3>이제 가장 높은 음을 따라가 보세요</h3>
          <p>B와 C를 견주어 보세요. 둘 다 똑같이 느려요. 먼저 한 선을, 그다음 다른 선을 흥얼거려 보세요.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · 위로</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · 아래로</button>
          </div>
        </div>

        <p>B에서는 맨 위 성부가 한 걸음씩 으뜸음으로 올라가요<strong>(G – A – B – C)</strong>. C에서는 내려가요<strong>(C – A – G – E)</strong>. 나머지 성부는 모두 그대로예요. 내려가는 선은 한숨처럼 들릴 수 있어요. 어쩌면 안도감이 들릴지도 몰라요.</p>
        <p>목소리로 해 보세요. “또 봐요”를 두 번 말하는데, 한 번은 빠르고 끝을 올려서, 한 번은 느리고 끝을 내려서 말해요. 두 번째에는 벌써 헤어지는 느낌이 조금 묻어날지도 몰라요. 이렇게 익숙한 움직임을 멜로디에서도 들을 수 있어요.</p>
        <h3>다시 승강장으로</h3>
        <p>C를 한 번 더 재생하고, 누군가 드디어 기차에서 내리는 모습을 떠올려 보세요. 그다음 같은 버전을 떠나는 기차의 모습과 함께 들어 보세요. 느낌이 달라지나요? 머릿속의 이야기도 느낌을 만들어요.</p>
        <p><strong>다음에 노래를 들을 때는</strong> 먼저 분위기를 말로 그려 보세요. 그다음 빠르기를 듣고 멜로디를 따라 불러 보세요. 마지막에야 끝 화음이 장화음인지 단화음인지 확인하세요. 그러면 헤어짐이 장조로 들려도 둘을 나누어 들을 수 있어요.</p>
      </div>
    `},{"id":"art-missing-fundamental","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"실제로는 없는 음","subtitle":"라쿤이 가장 낮은 음을 빼면 무엇이 들릴까요?","tag":"심리 음향","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">듣기 실험</span>
        <h2>같은 음을 계속 흥얼거릴 수 있나요?</h2>
        <p class="article-lead">라쿤이 사인파 다섯 개를 섞어 소리 하나를 만들었어요. 두 번째에는 가장 낮은 음을 빼요. 먼저 너무 크지 않게 들어 보세요. 원하면 헤드폰을 쓰세요.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>먼저 듣고, 그다음 흥얼거리기</h3>
          <p>소리 1을 듣고 귀에 남는 음을 흥얼거려 보세요. 이제 소리 2를 재생해요. 목소리를 더 높여야 하나요?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ 소리 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ 소리 2</button>
          </div>
        </div>

        <p>두 번째 소리가 더 얇고 밝게 들리는데도 같은 음높이로 계속 흥얼거릴 수 있을지도 몰라요. 그렇다면 주로 <strong>음색</strong>이 바뀐 거예요. 높은 음이 따로따로 들린다면 낮은 음을 기준으로 삼아 바로 한 번 더 견주어 보세요.</p>

        <h3>어느 음이 빠졌을까요?</h3>
        <p>소리 1에서 가장 낮은 음은 1초에 220번 떨려요. 이것이 <strong>기본음</strong>, 220 Hz의 A예요. 그 위에 440, 660, 880, 1100 Hz의 <strong>배음</strong> 네 개가 있어요. 소리 2에서는 라쿤이 이 네 개만 울려요.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>소리 2를 나눠 보기</h3>
          <p>먼저 빠진 음을 들어 보세요. 그다음 네 배음이 하나씩 얼마나 높은지 들어 보세요. 네 개가 함께 울리면 낮은 A를 다시 알아들을 수 있나요?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ 220 Hz만</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ 배음 하나씩</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ 배음 함께</button>
          </div>
        </div>

        <h3>낮은 A는 어디에서 올까요?</h3>
        <p>테두리에 빨간 점이 하나씩 있는 바퀴 네 개를 떠올려 보세요. 모든 점이 맨 위에서 출발해요. 첫 바퀴가 두 번 도는 동안 나머지는 꼭 세 번, 네 번, 다섯 번 돌아요. 그러면 모든 점이 다시 맨 위에 와요.</p>
        <p>네 배음은 빠진 기본음보다 꼭 두 배, 세 배, 네 배, 다섯 배 빠르게 떨려요. 함께 만드는 무늬는 <strong>1초에 220번</strong> 되풀이돼요. 앱이 이 주파수의 사인파를 울리지 않아도 귀는 거기서 220 Hz의 음높이를 알아들을 수 있어요. 이것이 <strong>잃어버린 기본음(missing fundamental)</strong> 현상이에요.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>이번에도 A가 그대로 낮을까요?</h3>
          <p>소리 2와 소리 3을 견주어 보세요. 여기서도 실제로 울리는 가장 낮은 음은 440 Hz예요. 막대 아래 숫자는 헤르츠로 적은 주파수예요. 점선은 음이 빠진 자리를 보여 줘요.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ 소리 2 · 배음 네 개
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ 소리 3 · 440과 880 Hz만
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>660과 1100 Hz가 없으면 바퀴가 두 개만 남아요. 한 바퀴가 한 번 돌 때 다른 바퀴는 벌써 두 번 돌아요. 그래서 두 점은 절반의 시간 만에 다시 맨 위에 와요. 이제 무늬는 1초에 440번 되풀이돼요. 앞에서 낮은 A를 들었다면 여기서는 <strong>한 옥타브 위로</strong> 뛰는 소리가 들릴 수 있어요.</p>
        <h3>휴대폰에서 나오는 베이스</h3>
        <p>작은 스피커에서 이런 경험을 했을지도 몰라요. 베이스 라인의 가장 낮은 음을 거의 내지 못하는데도 따라 흥얼거릴 수 있어요. 베이스가 어디로 움직이는지 듣는 데는 배음만으로 충분할 때가 많아요.</p>
      </div>
    `},{"id":"art-song-intervals","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"왜 노래 속에서는 음정을 못 알아볼까요?","subtitle":"멜로디에서 장3도를 찾고 빠진 음을 불러 보세요.","tag":"노래 속 음정","render":() => `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">듣기 실험</span>
        <h2>도약은 어디에 숨어 있을까요?</h2>
        <p class="article-lead">연습에서는 두 음이 울리고 생각할 틈이 잠깐 있으면 알아맞혀요. 노래에서는 아직 생각하는 동안 멜로디가 벌써 세 음이나 앞서 가 있어요. 그 자리를 다시 찾는 데 무엇이 도움이 되는지 시험해 보세요.</p>

        <div class="article-highlight-box">
          <h3>먼저 따로, 그다음 한가운데서</h3>
          <p>플루트의 두 음을 듣고 따라 흥얼거려 보세요. C에서 E까지는 위로 반음 네 개, <strong>장3도</strong>예요. 그다음 피아노가 있는 멜로디를 재생하세요. 플루트에서 같은 도약이 들리면 바로 손가락을 드세요.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ C와 E만</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ 플루트와 피아노</button>
          </div>
        </div>

        <h3>왜 더 어려울까요?</h3>
        <p>연습에서는 어느 두 음을 견주어야 할지 벌써 정해져 있어요. 노래에서는 먼저 <strong>한 성부를 따라가고</strong>, 그 안에서 <strong>이어지는 두 음을 골라내야</strong> 해요. 낮은 피아노 음에서 플루트로 옮겨 가면 전혀 다른 간격이 들려요.</p>
        <p>리듬도 한몫해요. 아까는 C를 따라 흥얼거릴 시간이 있었어요. 멜로디에서는 C가 나오고 4분의 1초 만에 벌써 E가 들어와요. 이 긴 E가 훨씬 귀에 띄어요. 바로 거기서 시작하면 돼요.</p>

        <div class="article-highlight-box">
          <h3>긴 음에서 한 걸음 뒤로</h3>
          <p>피아노 없이 플루트만 들어 보세요. 가운데의 긴 E를 함께 불러요. 한 번 더 듣고 바로 앞의 짧은 음도 함께 불러 보세요.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ 플루트만</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">E</span><span data-pitch="D">D</span><span class="target" data-pitch="C">C</span><span class="target" data-pitch="E">E</span><span data-pitch="F">F</span><span data-pitch="D">D</span><span data-pitch="C">C</span>
          </div>
          <p>플루트는 E – D – <strong>C – E</strong> – F – D – C를 연주해요. 셋째 음과 넷째 음이 찾던 3도예요.</p>
        </div>

        <h3>목표 음이 벌써 들리나요?</h3>
        <p>이번에는 플루트가 C 다음에 멈춰요. 다음 음을 잠깐 떠올리고 ‘라’로 불러 보세요. 그다음 이 부분 전체를 재생하고, 이번에는 피아노 소리 위로 함께 불러 보세요.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ C까지</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ 피아노와 함께 확인</button>
        </div>

        <h3>익숙한 노래 첫머리는 어떻게 도움이 될까요?</h3>
        <p>노래 첫머리는 3도의 이름을 대는 데 도움이 될 수 있어요. 하지만 리듬과 다음 음까지 그 노래와 맞을 때만 알아듣는지도 몰라요. 그러니 도약하는 두 음만 불러 보세요. 두 번째 음에서 멈추세요. 그 두 음을 처음에는 빠르게, 그다음 느리게, 마지막에는 다른 첫 음에서 불러 보세요.</p>

        <div class="article-highlight-box">
          <h3>새로운 첫 음으로 듣기 테스트</h3>
          <p>두 멜로디 모두 G와 F로 시작해요. <strong>둘째 음에서 셋째 음으로</strong> 가는 도약을 들어 보세요. 어느 멜로디가 F에서 장3도 위로 가나요?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ 멜로디 A</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ 멜로디 B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>듣기 테스트 정답</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>멜로디 B예요.</strong> F에서 A까지는 C에서 E까지와 똑같이 반음 네 개예요. 멜로디 A는 F에서 A♭으로, 겨우 반음 세 개 올라가요. 단3도예요. 두 번 다 F를 함께 부르고, 그다음 얼마나 위로 올라가야 하는지 느껴 보세요.</p>
            </div>
          </details>
        </div>

        <h3>다음 노래에서는</h3>
        <p>후렴에서 긴 음 하나를 찾으세요. 몇 초 앞으로 되감으세요. 바로 앞의 음만 부르고, 그다음 긴 음을 부르세요. 가사 없이 ‘라’로 두 음을 되풀이하세요. 이제 노래에서 나만의 음정 문제를 만든 거예요.</p>
      </div>
    `},{"id":"art-downbeat","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-rhythm",{size:24}):"","badgeClass":"badge-sage","title":"첫 박은 어디일까요?","subtitle":"그루브 한가운데로 들어가서 마디의 시작을 찾아보세요.","tag":"박과 박자","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">듣기 실험</span>
        <h2>발은 벌써 까딱까딱해요. 그런데 ‘하나’는 언제 말할까요?</h2>
        <p class="article-lead">라디오를 켜요. 밴드는 벌써 연주하고 있고, 몇 초 지나면 저절로 박을 타요. 이제 맞는 순간에 “하나” 하고 말해 보세요. 새 마디가 어디서 시작하는지 무엇이 알려 줄까요?</p>
        <div class="article-highlight-box">
          <h3>마디 중간에 들어가기</h3>
          <p>하이햇의 고르고 밝은 소리에 맞춰 발을 까딱이세요. 발은 계속 움직이고, 손으로는 첫 박이라고 생각하는 곳만 두드리세요. 발 네 번에 손 한 번이에요.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>그루브 A</span><span class="demo-action">재생</span></button>
          <p>이 부분은 1박, 2박, 3박, 4박 가운데 어디에서 시작하나요? 정답을 보기 전에 편하게 한 번 더 들어 보세요.</p>
        </div>

        <h3>악기마다 알려 주는 것</h3>
        <p>여기서는 <strong>하이햇</strong>이 기본 박을 줘요. 소리가 똑같은 간격으로 와요. <strong>4/4박자</strong>에서는 이 소리를 네 개씩 한 묶음으로 묶어요. 묶음마다 첫 번째가 첫 박이에요.</p>
        <p><strong>스네어</strong>는 힘찬 박수처럼 들려요. 이 그루브에서는 2박과 4박에 있어요. 박수 소리마다 번갈아 “둘”, “넷”이라고 말해 보세요. 둘을 바꿔 말해도 스네어에는 여전히 맞아요.</p>
        <p>이제 낮은 <strong>킥 드럼</strong>을 들어 보세요. 한 번은 하나만 치고, 다른 때는 두 번을 바짝 붙여 쳐요. 어느 쪽이 피아노와 함께 울리나요?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>그루브 A의 정답과 함께 세기</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p><strong>2박</strong>에서 들어가요. “둘 – 셋 앤드 – 넷 – <strong>하나</strong>”로 세어 보세요. ‘앤드’에서 두 번째 낮은 소리가 들려요. 발은 같은 빠르기를 지켜요. 네 번째 발에서야 피아노가 킥 하나와 함께 들려요.</p>
            <p>이번에는 밝은 나무 소리가 첫 박마다 표시해 줘요. 숫자가 마디의 어디인지 보여 줘요.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>그루브 A 함께 세기</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">재생</span></button>
          </div>
        </details>

        <h3>첫 박은 꼭 가장 커야 할까요?</h3>
        <p>아니에요. 첫 박은 마디 안의 자리예요. 밴드는 거기서 여리게 연주해도 되고 아예 쉬어도 돼요. 한 번 큰 소리로 “하나, 둘, 셋, 넷” 세어 보세요. 다음에는 “하나”를 마음속으로만 생각하고 “둘”부터 다시 소리 내어 말해요. 빠진 하나의 자리는 발이 지켜 줘요.</p>

        <div class="article-highlight-box">
          <h3>첫 박에 킥이 없는 예도 해 보기</h3>
          <p>두 번째 부분은 다른 곳에서 시작해요. 킥 드럼은 두 번 붙여 치는 소리만 내요. 다시 첫 박에 두드리세요. 음원은 몇 박에서 들어가나요?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>그루브 B</span><span class="demo-action">재생</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>그루브 B의 정답과 함께 세기</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>두 번 붙은 소리가 <strong>3박</strong>을 알려 줘요. “셋 앤드 – 넷 – <strong>하나</strong>”로 세어 보세요. 피아노는 벌써 세 번째 발에서 들어와요. 킥 드럼은 쉬지만 거기서 새 마디가 시작돼요.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>그루브 B 함께 세기</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">재생</span></button>
          </div>
        </details>

        <h3>다음에 듣는 노래에서는?</h3>
        <p>처음에는 세지 말고 박만 타세요. 그다음 베이스 무늬가 처음부터 다시 시작하는 곳이나 코드가 바뀌는 곳을 들어 보세요. 거기를 ‘하나’로 놓고 몇 마디 세어 보세요. 다음 바퀴에도 맞나요? 고른 박만 들릴 때는 여러 가지로 셀 수 있어요. 다른 성부가 들어올 때까지 기다려 보세요.</p>
      </div>
    `},{"id":"art-finding-key","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-sage","title":"조성은 어떻게 알아들을까요?","subtitle":"으뜸음을 흥얼거리고 장조와 단조 구별하기","tag":"조성 듣기","render":() => `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">듣기 실험</span>
        <h2>이 멜로디를 어떻게 끝내고 싶나요?</h2>
        <p class="article-lead">플루트와 피아노가 끝나기 직전에 멈춰요. 고요 속에서, 곡이 끝날 것 같은 음을 흥얼거려 보세요. 음이름은 바로 알아낼 수 있어요.</p>

        <div class="article-highlight-box">
          <h3>내 음과 견주기</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ 끝이 없는 멜로디</button>
          </div>
          <p>계속 흥얼거리면서 음을 하나씩 재생하세요. 어느 음이 내 음과 맞나요? 한 옥타브 높거나 낮게 불러도 괜찮아요.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ D</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ E</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>어느 음에서 편안해지나요?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>플루트는 E에서 멈춰요. 그 E를 계속 흥얼거렸나요? 이번에는 온음 아래의 <strong>D</strong>에 내려앉아 보세요. 그때 피아노의 긴장이 어떻게 풀리는지 들어 보세요. 여기서는 D가 이 조의 <strong>으뜸음</strong>이에요.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ 끝까지 들으며 확인</button>
            </div>
          </details>
        </div>

        <h3>장조일까요, 단조일까요?</h3>
        <p>두 가지 끝에서 같은 으뜸음을 함께 흥얼거리세요. 플루트는 두 번 다 D에 내려앉아요. 마지막 화음에서 피아노의 가장 높은 음에 귀 기울여 보세요.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ 라장조 (D)</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ 라단조 (Dm)</button>
        </div>
        <p>처음부터 F♯이 들려요. <strong>라장조</strong>의 끝은 이 음을 다시 가져와요. 두 번째 끝에서는 이 F♯만 반음 내려가 F가 돼요. 그래서 D 위의 장3도가 단3도로 바뀌어요. 흥얼거리는 음은 그대로인데 마지막 화음의 색만 바뀌는 거예요.</p>

        <div class="article-highlight-box">
          <h3>이번에는 힌트 없이</h3>
          <p>플루트가 E에서 시작해요. 마지막에 어디에 닿고 싶나요? 끝낼 음을 흥얼거리고 악기에서 찾아보세요. 첫 피아노 화음을 한 번 더 들어 보세요. 장화음처럼 들리나요, 단화음처럼 들리나요?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ 두 번째 멜로디</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>조성 확인하기</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>플루트의 마지막 음 G♯에서 반음 위 <strong>A</strong>로 가요. 피아노는 첫 화음으로 돌아와요. A, C, E가 모이면 <strong>가단조</strong>예요. 가장조가 되려면 C를 C♯으로 올려야 해요.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ A로 함께 흥얼거리기</button>
            </div>
          </details>
        </div>

        <h3>노래로 해 보세요</h3>
        <p>후렴 한 줄이 끝나기 직전에 멈추세요. 그 줄을 끝내고 싶은 음을 흥얼거리세요. 피아노에서 건반을 하나씩 눌러 그 음을 찾으세요. 절대음감은 필요 없어요. 그 으뜸음 위에 장3화음과 단3화음을 쳐 보고, 후렴이 편안해지는 곳과 견주어 보세요.</p>
        <p>다른 곳에서도 되풀이해 보세요. 멜로디는 3음이나 5음에서 끝나기도 해요. 게다가 모든 음을 다 모아도 조성을 알 수 없을 때가 있어요. 다장조와 자연단음계의 가단조는 똑같은 일곱 음을 써요. 중요한 것은 자꾸 C(도)로 돌아가고 싶은지, A(라)로 돌아가고 싶은지예요.</p>
        <p>둘 다 그럴듯한가요? 어떤 코드 루프는 일부러 열어 둬요. 그리고 벌스와 후렴에서 다른 으뜸음이 자리 잡는다면 조가 바뀐 것일 수 있어요.</p>
      </div>`},{"id":"art-hearing-the-band","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"왜 늘 멜로디만 들릴까요?","subtitle":"밴드 전체의 소리에서 베이스, 드럼, 피아노를 찾아보세요.","tag":"골라서 듣기","render":() => `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">듣기 실험</span>
        <h2>무엇을 바로 따라 흥얼거리게 되나요?</h2>
        <p class="article-lead">밴드를 한 번 들어 보세요. 조용해지면 귀에 가장 먼저 남은 것을 흥얼거리거나 두드려 보세요.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>밴드 전체</span><span class="demo-action">재생</span></button>
        <p>조금씩 낮아지는 높은 음 네 개였나요? 그렇다면 현악기를 따라간 거예요. 빠른 피아노 음이나 큰 북의 쿵쿵거림에 끌렸을지도 몰라요.</p>

        <h3>많은 소리 가운데 하나</h3>
        <p>친구들과 북적이는 식탁에 앉아 있다고 떠올려 보세요. 모두가 한꺼번에 떠들어요. 그때 내 이름이 들리면, 갑자기 식탁 끝의 이야기를 따라갈 수 있어요.</p>
        <p>음악을 들을 때도 주의를 옮길 수 있어요. 음색이 비슷하고 같은 높이에 머물거나 작은 걸음으로 움직이는 음은 하나로 이어진 선처럼 들리기 쉬워요. 마음속으로 벌써 따라 부르고 있다면 그 선에 계속 머물 때가 많아요.</p>
        <p>그러면 베이스는 어떻게 찾을까요? 귀가 알아볼 만한 것을 주세요. 라쿤이 그동안 밴드를 잠깐 쉬게 해요.</p>

        <div class="article-highlight-box">
          <h3>먼저 따로, 그다음 함께</h3>
          <p>악기 하나를 고르세요. 두 마디가 지나면 처음부터 다시 시작하고 다른 악기도 함께 연주해요. 고른 소리에 계속 머무르세요. 베이스는 휴대폰 스피커보다 헤드폰으로 더 잘 들릴 때가 많아요.</p>
          <p><strong>베이스</strong> · 낮은 음 네 개를 함께 흥얼거리세요. 마지막 음은 어디로 뛰나요?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>베이스, 그다음 밴드</span><span class="demo-action">재생</span></button>
          <p><strong>드럼</strong> · 낮게 쿵 할 때는 무릎을, 더 밝은 소리에는 손뼉을 치세요. 밴드와 함께여도 바꿔 칠 수 있나요?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>드럼, 그다음 밴드</span><span class="demo-action">재생</span></button>
          <p><strong>피아노</strong> · 처음 네 음에 맞춰 손가락으로 책상 위를 걸어가 보세요. 다음 묶음이 다시 낮게 시작하는 것이 들리나요?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>피아노, 그다음 밴드</span><span class="demo-action">재생</span></button>
        </div>

        <h3>이제 미리 듣기 없이</h3>
        <p>밴드가 처음과 똑같이 연주해요. 이번에는 끝까지 베이스를 따라가세요. 마지막 음에서 베이스와 현악기는 같은 쪽으로 가나요?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>밴드 한 번 더</span><span class="demo-action">재생</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>마지막 두 음 비교하기</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>베이스는 <strong>위로</strong> 뛰어요. 바로 이어서 현악기는 한 걸음 더 <strong>아래로</strong> 내려가요. 이 부분을 두 번 재생하고, 손으로 먼저 한 움직임을, 그다음 다른 움직임을 허공에 그려 보세요.</p>
          </div>
        </details>

        <h3>좋아하는 노래에서는</h3>
        <p>따라 부를 수 있는 후렴을 고르세요. 한 번 들으면서 베이스의 리듬만 두드리세요. 두 번째에는 다시 따라 부르세요. 긴 음을 부르는 동안 베이스가 재미있는 일을 하는 곳은 어디인가요?</p>
        <p>방향도 악기를 다시 찾는 데 도움이 돼요. <strong>스테레오 이미지와 패닝</strong>에서는 헤드폰으로 악기가 왼쪽과 오른쪽 사이 어디에 있는지 들을 수 있어요.</p>
      </div>`},{"id":"art-shepard","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"끝없이 올라가는 음계","subtitle":"셰퍼드 음계를 듣고, 세 성부가 어떻게 끝없는 계단을 만드는지 알아보세요.","tag":"청각 착각","render":() => `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">듣기 실험</span>
        <h2>이 음계는 얼마나 높이 올라갈까요?</h2>
        <p class="article-lead">라쿤이 음으로 계단을 만들었어요. 눈을 감고 한 걸음마다 손도 조금씩 따라 올려 보세요. 마지막 음이 사라질 때 손은 어디에 있나요?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>소리 계단</span><span class="demo-action">재생</span></button>
        <p>마지막 음은 첫 음보다 얼마나 더 높게 들리나요? 간격을 짐작해 보세요. 작은 한 걸음, 한 옥타브, 아니면 여러 옥타브일까요?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>처음과 끝만</span><span class="demo-action">재생</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>얼마나 멀리 왔을까요?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>다시 출발한 자리예요. 반음을 열두 번 올라가면 처음과 똑같은 소리가 다시 들려요. 이 예에서는 세 바퀴를 돌았어요. 지금 손이 아주 높이 있다면 착각이 성공한 거예요.</p>
          </div>
        </details>

        <h3>다음 계단은 누가 이어받을까요?</h3>
        <p>세 사람이 같은 멜로디를 부른다고 떠올려 보세요. 한 목소리는 낮게, 두 번째는 한 옥타브 위에서, 세 번째는 또 한 옥타브 위에서 불러요. 모두 함께 반음씩 올라가요.</p>
        <p>이제 가장 높은 목소리가 점점 여려져요. 동시에 아래에서 작은 목소리가 점점 또렷해져요. 그래서 소리 전체는 같은 높이에 머무는데도 올라가는 것처럼 따라갈 수 있어요. 이 착각을 <strong>셰퍼드 음계</strong>라고 해요.</p>

        <div class="article-highlight-box">
          <h3>세 층을 하나씩 들어 보세요</h3>
          <p>라쿤은 여기에 순수한 사인파를 써요. 막대 하나가 한 바퀴 안의 소리 하나예요. 막대의 높이는 그 층을 얼마나 크게 섞는지 보여 줘요. 먼저 위쪽을 들어 보세요.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>위</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">재생</span></button>
          <p>음이 올라가면서 거의 눈치채지 못하게 사라져요. 언제부터 들리지 않나요?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>아래</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">재생</span></button>
          <p>여기는 고요에서 시작해요. 낮은 음이 앞으로 나오는 것이 들리나요?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>가운데</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">재생</span></button>
          <p>이 목소리는 중간쯤에서 가장 커요. 나머지 둘을 이어 줘요.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>한 바퀴 함께</span><span class="demo-action">재생</span></button>
          <p>끝에서 아래 목소리는 처음의 가운데 목소리와 똑같은 높이, 똑같은 크기로 들려요. 가운데 목소리는 위 목소리의 자리를 이어받았어요. 그래서 다음 바퀴가 시작될 수 있어요.</p>
        </div>

        <h3>내려갈 수도 있을까요?</h3>
        <p>계단을 뒤집어 보세요. 끝없이 내려가려면 이번에는 어느 쪽 끝의 목소리가 여려져야 할까요?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>내려가는 계단</span><span class="demo-action">재생</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>방향 확인하기</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>이번에는 가장 낮은 목소리가 사라져요. 위에서는 새 목소리가 들어와요. 바뀌는 것이 들린다면 다음에는 이어지는 두 소리 사이의 간격만 따라가 보세요.</p>
          </div>
        </details>

        <h3>다음에 음악을 들을 때</h3>
        <p>후렴 앞에서 길게 올라가는 부분이 나오면 베이스에 귀 기울여 보세요. 멜로디와 함께 올라가나요, 가만히 있나요, 아니면 중간에 더 낮은 곳에서 다시 시작하나요? 그 부분을 두 번 듣고 매번 다른 성부를 따라가 보세요.</p>
        <p>주파수 연습에서는 사인파 하나하나로 낮은 음역, 가운데 음역, 높은 음역을 구별하는 연습을 할 수 있어요.</p>
      </div>`},{"id":"art-matching-pitch","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("type-mic",{size:24}):"","badgeClass":"badge-sage","title":"들리는데 왜 부르면 그 음이 안 나올까요?","subtitle":"음 하나를 머릿속에 간직했다가 따라 흥얼거리기. 마이크는 전혀 필요 없어요","tag":"음 맞추기","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">듣기 실험</span>
        <h2>조용해져도 음이 아직 들리나요?</h2>
        <p class="article-lead">편하게 흥얼거릴 수 있는 음을 고르세요. 소리가 사라질 때까지 들으세요. 머릿속으로 한 번 더 재생하고, 그다음에야 “음–” 하고 흥얼거리세요. 이 실험에는 마이크가 필요 없어요.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ 낮은 음</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ 가운데 음</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ 높은 음</button>
        </div>
        <p>계속 흥얼거리면서 같은 버튼을 한 번 더 누르세요. 내 목소리가 그 음보다 위인가요, 아래인가요, 꼭 맞나요? 잘 모르겠으면 흥얼거리면서 조금 위로 미끄러져 보세요. 간격이 더 벌어지면 아래로 가 보세요.</p>

        <div class="article-highlight-box">
          <h3>두 번째 음은 더 높은가요, 더 낮은가요?</h3>
          <p>처음에는 듣기만 하고, 두 음마다 위로 가는지 아래로 가는지 정하세요. 그다음 한 쌍씩 다시 재생하고 두 번째 음만 따라 흥얼거리세요.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ 두 음 A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ 두 음 B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>두 쌍은 어디로 가나요?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>A</strong>는 위로, <strong>B</strong>는 아래로 가요. 둘 다 같은 음에 닿아요. A의 두 번째 음을 계속 흥얼거리면서 B를 재생하세요. B의 첫 음은 내 목소리보다 위에 있어요. 높이를 지켰다면 두 번째 음이 흥얼거리는 음과 꼭 맞아요.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ 비교할 목표 음</button>
            </div>
          </details>
        </div>

        <h3>왜 부르기보다 듣기가 먼저 될까요?</h3>
        <p>‘더 높다’를 알려면 두 음을 <strong>견주기</strong>만 하면 돼요. 따라 부르려면 고요 속에서도 음높이를 <strong>떠올려야</strong> 해요. 게다가 목소리가 첫 “음–”부터 바로 그 높이에서 <strong>시작해야</strong> 해요. 그래서 너무 낮게 시작한 것은 바로 들리는데도, 그 음에 닿기까지 잠깐 시간이 걸릴 수 있어요.</p>
        <p>한 번 더 해 보세요. 이번에는 음이 울리는 동안 벌써 함께 흥얼거리세요. 잠깐 멈췄다가 고요 속에서 새로 시작하세요. 잘되면 다음에는 숨 한 번만큼 더 기다렸다가 시작하세요.</p>

        <h3>살짝 빗나갔나요, 한 옥타브 위인가요?</h3>
        <p>두 예 모두 위의 낮은 음으로 시작해요. 목소리를 각각 얼마나 위로 움직여야 할까요?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ 작은 간격</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ 한 옥타브</button>
        </div>
        <p>첫 번째 예에서는 두 번째 음이 반음도 안 되게 높아요. 조금만 고치면 돼요. 두 번째에서는 <strong>D</strong>가 두 번 들려요. 높은 D는 두 배 빠르게 떨려요. 두 음이 아주 잘 어울려서, 따라 부르다가 자기도 모르게 한 옥타브 위로 가기 쉬워요.</p>
        <p>낮은 D가 너무 낮으면 높은 D를 목표 음으로 삼으세요. 이제 내 음역에서 조금 더 높여야 할지 낮춰야 할지 들을 수 있어요.</p>

        <h3>후렴에서 들어가기</h3>
        <p>익숙한 후렴의 처음을 재생하고 첫 음 바로 다음에 멈추세요. 몇 초 앞으로 되감으세요. 노래가 들어오기 전에 그 음을 미리 작게 흥얼거리세요. 그다음 바로 첫 낱말로 불러 보면 어디에 닿나요?</p>
        <p>마이크로 확인하고 싶다면 <strong>음도 맞혀 부르기</strong>를 해 보세요.</p>
      </div>`},{"id":"art-kodaly-method","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-lilac","title":"코다이 교수법","subtitle":"목소리, 계이름, 손기호로 기르는 내청 능력","tag":"교수법","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">음악 교육과 시창·청음</span>
        <h2>음악은 모두의 것 — 내 목소리에서 시작해요</h2>
        <p class="article-lead">
          <em>“음악은 모두의 것이다.”</em> 헝가리의 작곡가이자 음악 교육자인 <strong>졸탄 코다이 (Zoltán Kodály)</strong>(1882~1967)의 평생 신념을 한 줄로 줄이면 이 말이에요. 코다이 교수법은 악기나 딱딱한 이론 규칙이 아니라, 누구나 이미 지니고 있는 악기인 <strong>사람의 목소리</strong>에서 출발해요. 먼저 노래하고 들은 뒤, 이름을 붙이고 읽어요. 이렇게 <strong>내청(머릿속으로 듣는 힘)</strong>이 자라나요.
        </p>

        <div class="article-highlight-box">
          <h3>듣기 실험: ‘소–미’ 부름에서 온음계까지</h3>
          <p>
            코다이는 열두 반음을 한꺼번에 시작하지 않아요. 출발점은 전 세계 어린이 노래에서 가장 자연스러운 음정, 내려가는 단3도 <strong>소–미</strong>(코다이 표기로는 So–Mi, Lauscher 연습에서는 <strong>솔–미</strong>라고도 해요)예요. 마치 장난스럽게 <em>“뻐꾹!”</em> 하고 부르는 소리 같아요. 그다음 <strong>라</strong>가 들어오고, 이어서 <strong>도</strong>와 <strong>레</strong>가 더해져 반음이 없는 <strong>5음 음계(펜타토닉)</strong>가 완성돼요. 이 다섯 음이 편하게 자리 잡은 뒤에야 반음의 이끌림을 지닌 <strong>파</strong>와 <strong>티</strong>(한국에서는 시)가 들어와요.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ 소–미 (단3도)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ 소–라–소–미</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ 5음 음계 (도–레–미–소–라)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ 파와 티 넣기 (장음계)</button>
          </div>
          <p>
            먼저 <strong>소–미</strong>를 작게 흥얼거려 보세요. 그다음 5음 음계가 얼마나 트이고 편안하게 들리는지, 그리고 네 번째 예에서 <strong>파</strong>와 <strong>티</strong>가 미와 도를 향해 끌어당기는 긴장을 어떻게 단숨에 만들어 내는지 들어 보세요.
          </p>
        </div>

        <h3>서로 맞물려 돌아가는 네 가지 도구</h3>
        <p>
          코다이는 교수법의 모든 조각을 혼자 처음부터 만들지 않았어요. 헝가리의 교사들과 동료들과 함께 유럽 곳곳에서 검증된 아이디어를 모아, 첫 노래부터 막힘없는 시창까지 이어지는 하나의 체계로 엮어 냈어요.
        </p>

        <h3>1. 이동도법 계이름 (도–레–미–파–소–라–티)</h3>
        <p>
          뿌리는 <em>귀도 다레초</em>와 영국의 <em>토닉 솔파</em>(세라 글로버, 존 커웬)까지 거슬러 올라가요. 이동도법에서는 곡이 다장조이든, 바장조이든, 내림마장조이든 상관없이 장조의 으뜸음은 언제나 <strong>도</strong>예요. 귀는 낱낱의 고정된 음이름이 아니라 조 안에서 각 음이 맡은 <strong>역할</strong>을 익혀요.
        </p>
        <div class="article-highlight-box">
          <h4>비교해서 듣기: 조는 달라도 계이름은 같아요</h4>
          <p>
            두 예는 똑같은 짧은 가락 <strong>도–미–소–라–소–미–도</strong>를 들려줘요. 한 번은 C를 도로, 다음엔 F를 도로 삼아 연주해요. 음이름 글자보다 음도가 주는 느낌에 귀를 기울여 보세요:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ 다장조 모티브 (도 = C)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ 바장조 모티브 (도 = F)</button>
          </div>
        </div>
        <p>
          <strong>단조는 어떻게 될까요?</strong> 헝가리 코다이 교육에서는 나란한단조가 <strong>라</strong>에서 시작해요(<em>라–티–도–레–미–파–소</em>, 한국 학교에서는 제7음을 ‘시’라고 불러요). 그래서 나란한 장조와 단조가 같은 계이름을 그대로 써요. Lauscher에서 영어와 독일어 계이름은 기본으로 <strong>도 기준 단조</strong>(♭3, ♭6, ♭7이 들어간 <em>Do–Re–Me–Fa–Sol–Le–Te</em>)를 쓰지만, 한국어·일본어·헝가리어에서는 <strong>라 기준 단조</strong>를 써요. 두 길 모두 같은 기능적 듣기 능력을 길러 줘요.
        </p>

        <h3>2. 커웬 손기호</h3>
        <p>
          19세기에 존 커웬이 고안하고 코다이 교육을 통해 세계에 널리 알려진 손기호는 각 계이름에 맞는 손 모양과 몸 앞의 높이를 짝지어 줘요. 음의 긴장과 방향을 눈과 몸으로 직접 느낄 수 있어요. <strong>파</strong>에서는 엄지가 아래쪽 미를 가리키고, <strong>티</strong>에서는 검지가 위쪽 높은 도를 가리켜요.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">도</span>
            <span class="nns-legend-desc">허리 높이에서 쥔 주먹 — 고요한 닻</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">레</span>
            <span class="nns-legend-desc">위쪽으로 비스듬히 편 손 — 가벼운 오름</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">미</span>
            <span class="nns-legend-desc">수평으로 편 손 — 따뜻하고 안정된 느낌</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">파</span>
            <span class="nns-legend-desc">엄지가 아래를 가리킴 — 미로 끌리는 힘</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">소</span>
            <span class="nns-legend-desc">손바닥이 몸 쪽을 향함 — 트이고 환함</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">라</span>
            <span class="nns-legend-desc">힘을 빼고 둥글게 구부린 손 — 부드럽고 떠 있는 듯함</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">티</span>
            <span class="nns-legend-desc">검지가 위를 가리킴 — 높은 도로 이끌림 (한국에서는 ‘시’)</span>
          </div>
        </div>

        <h3>3. 리듬 음절 (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          프랑스의 에메 파리스와 에밀 슈베의 체계를 바탕으로 한 리듬 음절 덕분에, 분수 계산을 하기 전에 리듬을 입으로 말하며 익힐 수 있어요. 길이마다 고유한 입의 감각이 있어서, 헝가리 교실에서는 4분음표를 <em>tá</em>라고 읽고, 2분음표는 길게 늘이며(<em>ta-a</em>), 쉼표는 조용한 <em>‘쉬’</em>나 손을 펴는 동작으로 느껴요(우리말 리듬 말 ‘타, 티티, 티카티카’와 같은 원리예요).
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — 4분음표 (1박)</strong>
              <span>박 위에 고르게 내딛는 차분한 한 걸음이에요.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (4분음표)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — 8분음표 둘 (한 박에 2개)</strong>
              <span>한 박 안에 가볍고 고르게 들어가는 두 음절이에요.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (8분음표)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — 16분음표 넷 (한 박에 4개)</strong>
              <span>한 박을 고르게 넷으로 나누는 재빠른 음절이에요.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (16분음표)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>모음 패턴: Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>일정한 박에 맞춰 음절을 두 번 소리 내어 말해 보세요.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ 패턴 재생</button>
          </div>
        </div>

        <h3>4. 경험이 먼저, 악보는 나중</h3>
        <p>
          코다이 교육의 핵심은 뚜렷한 세 단계로 이어져요:
        </p>
        <ul class="article-steps-list">
          <li><strong>준비하기:</strong> 이름을 배우기 한참 전부터 쉬운 노래 속에서 새로운 음악 요소를 부르고, 손뼉 치고, 들어요.</li>
          <li><strong>인식하기:</strong> 귀가 이미 그 소리를 익숙하게 알아들을 때 비로소 이름, 손기호, 기호를 만나요.</li>
          <li><strong>익히고 옮기기:</strong> 새로운 멜로디에서 같은 패턴을 찾아내고, 읽고, 직접 불러요. 오선보로 가기 전 징검다리로 <strong>막대 기보법</strong>(리듬 기둥 아래에 계이름 첫 글자 <code>d r m s l</code>만 적는 방식)을 자주 써요.</li>
        </ul>

        <h3>민요와 최종 목표: 내청</h3>
        <p>
          코다이는 <strong>벨라 바르톡 (Béla Bartók)</strong>과 함께 수천 곡의 민요를 채집했어요. 세대를 거쳐 다듬어진 소박한 멜로디야말로 음악의 ‘모국어’이며, 합창과 예술 음악, 화성으로 자연스럽게 자라나는 가장 탄탄한 뿌리라고 믿었기 때문이에요. 반주 없이 부르는 2부 합창 연습도 피아노에 기대지 않고 맑고 정확한 음정을 세우는 힘을 길러 줘요.
        </p>
        <p>
          이 모든 과정은 단 하나의 목표, <strong>내청</strong>을 향해요. 악보를 보면 머릿속에서 소리가 울리고, 음악을 들으면 음도와 리듬이 곧장 눈앞에 그려지는 힘이에요.
        </p>

        <h3>Lauscher에서 코다이 방식을 바로 쓰는 방법</h3>
        <ul class="article-steps-list">
          <li><strong>계이름과 음도 맞혀 부르기:</strong> 답을 누르기 전에 들린 음을 먼저 낮은 목소리로 계이름에 맞춰 흥얼거려 보세요.</li>
          <li><strong>코다이 음절로 쓰는 리듬 바퀴:</strong> 참고 자료의 <strong>리듬과 박자</strong>를 열고 <strong>리듬 바퀴</strong>를 <strong>Kodály</strong>로 바꾼 뒤, 일정한 박에 맞춰 <em>Ta</em>, <em>Ti-ti</em> 등 아홉 가지 모양을 모두 말해 보세요.</li>
          <li><strong>짧은 악구를 통째로 부르기:</strong> 멜로디와 리듬 연습에서는 작은 가락 한 덩어리를 전체로 받아들이세요. 음을 입력하기 전에 먼저 속으로 부르거나 손뼉 쳐 보세요.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">계이름 참고 자료로 가기 →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">리듬 바퀴 (코다이 음절)로 가기 →</button>
        </div>
      </div>
    `}];
const PHYSICS_WAVE_EXPLANATIONS_KO = {"2,1":"<strong>옥타브 (2 : 1):</strong> 긴 초록 물결 2개에 <strong>길이가 절반인 주황 물결 4개</strong>가 꼭 들어맞아요. 3번 트랙에서는 점선마다 전체 모양이 똑같이 되풀이돼요. 그래서 두 음이 거의 하나로 섞여요.","3,2":"<strong>완전5도 (3 : 2):</strong> 바탕음이 긴 초록 물결 2개를 그리는 동안 높은 음은 꼭 <strong>주황 물결 3개</strong>를 그려요. 처음과 2개 묶음마다 깔끔하게 만나서 안정되고 열려 있고 힘이 넘쳐요.","4,3":"<strong>완전4도 (4 : 3):</strong> 초록 물결 3개가 주황 물결 4개와 꼭 만나요. 그다음에는 전체 무늬가 처음부터 똑같이 다시 시작돼요.","5,4":"<strong>장3도 (5 : 4):</strong> 초록 물결 4개에 주황 물결 5개예요. 3번 트랙에 부드럽고 둥근 혼합 물결이 생겨요. 바로 장화음의 따뜻한 소리예요.","6,5":"<strong>단3도 (6 : 5):</strong> 초록 물결 5개에 주황 물결 6개예요. 장3도보다 조금 촘촘해요. 바로 이 섬세한 물결이 단조에 감정 어린 색을 줘요.","5,3":"<strong>장6도 (5 : 3):</strong> 비율은 1.67 : 1이고 단3도를 자리바꿈한 음정이에요. 넓고 노래하는 듯하고 산뜻하게 정돈되어 들려요.","45,32":"<strong>트라이톤 (45 : 32):</strong> 주황 물결의 꼭대기가 초록 물결의 눈금에 거의 맞지 않아요. 3번 트랙을 보세요. 들쭉날쭉하고 불안하게 기우뚱거리는, 긴장 가득한 물결이에요.","16,15":"<strong>단2도 (16 : 15):</strong> 두 물결의 빠르기가 거의 같지만 조금씩 어긋나요. 그래서 3번 트랙에 굵고 가는 ‘배’가 생겨요(맥놀이)."};
const PHYSICS_OVERTONES_KO = [{"num":1,"note":"C2","ratio":"1배 · 바탕음","freq":65.41,"special":false},{"num":2,"note":"C3","ratio":"2배 · 옥타브","freq":130.82,"special":false},{"num":3,"note":"G3","ratio":"3배 · 완전5도","freq":196.23,"special":false},{"num":4,"note":"C4","ratio":"4배 · 2옥타브","freq":261.64,"special":false},{"num":5,"note":"E4","ratio":"5배 · 장3도","freq":327.05,"special":false},{"num":6,"note":"G4","ratio":"6배 · 완전5도","freq":392.46,"special":false},{"num":7,"note":"~B♭4*","ratio":"7배 · 자연7도","freq":457.87,"special":true},{"num":8,"note":"C5","ratio":"8배 · 3옥타브","freq":523.28,"special":false},{"num":9,"note":"D5","ratio":"9배 · 장2도","freq":588.69,"special":false},{"num":10,"note":"E5","ratio":"10배 · 장3도","freq":654.1,"special":false},{"num":11,"note":"~F5/F♯*","ratio":"11배 · 알프호른의 파","freq":719.51,"special":true},{"num":12,"note":"G5","ratio":"12배 · 완전5도","freq":784.92,"special":false}];
const CATEGORY_HELP_GUIDES_KO = {"cadence":{"tagClass":"tag-sage","tag":"안내 • 화음 진행","title":"화음 진행 연습은 이렇게 해요","lead":"화음을 하나씩 떼어 짐작하지 않고, <strong>장조</strong>와 <strong>단조</strong>의 네 마디 화음 진행 전체를 흐름 속에서 듣고 물음표 자리의 화음을 알아맞혀요. 종지의 종류, 조바꿈, 재즈 진행, 받아쓰기도 있어요.","sections":"\n      <h3>빠진 화음 찾기 (장조 &amp; 단조)</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>장조 • 마지막 화음 맞히기</h5>\n          <p>1–3마디는 보이고 장조의 조성을 다져 줘요. 네 마디를 모두 듣고 <strong>4마디</strong>에 빠진 화음을 알아맞혀요.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>장조 • 무작위 마디 (1–4)</h5>\n          <p>물음표가 1, 2, 3, 4마디 가운데 아무 데나 나와요. 1마디가 문제일 때도 눈에 보이는 으뜸화음(<strong>I</strong>)이 언제나 하나는 남아 있어요.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>단조 • 마지막 화음 맞히기</h5>\n          <p>같은 듣기 문제를 진짜 단조로 풀어요(예: <code>i–iv–V</code>). 세 마디의 흐름을 듣고 <strong>4마디</strong>에 빠진 단조의 화음을 고르세요.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>단조 • 무작위 마디 (1–4)</h5>\n          <p>물음표가 1–4마디 어딘가에 있어요. 기준을 잃지 않도록 눈에 보이는 단조 으뜸화음(<strong>i</strong>)이 언제나 적어도 하나 남아 있어요.</p>\n        </div>\n      </div>\n\n      <h3>난이도 레벨 (장조 &amp; 단조)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>레벨 1 – 기초 (I–V / i–V):</strong> 네 개의 기둥이에요. 장조는 <code>I, IV, V, vi</code>, 단조는 <code>i, iv, V, VI</code>.</li>\n        <li><strong>레벨 2 – 온음계 (ii–vi / ii°–VII):</strong> 조 안의 화음이 더 나와요(장조는 <code>ii</code>와 <code>iii</code> 포함, 단조는 <code>ii°, III, v, V, VII</code> 포함).</li>\n        <li><strong>레벨 3 – 확장 (V/V / N6):</strong> <code>V7</code>과 부속딸림화음 <code>V/V</code>, 단조에서는 나폴리 화음 <code>N6</code>도 나와요.</li>\n        <li><strong>레벨 4 – 재즈 &amp; 트라이톤 (♭II7 / iiø7):</strong> 트라이톤 대리 <code>♭II7</code>과 단조의 <code>ii–V</code>(<code>iiø7</code>)까지 모두 나와요.</li>\n        <li><strong>레벨 5 – 자리바꿈 (I⁶, I⁶₄–V, V⁶₅ …):</strong> 화음<em>과</em> 자리바꿈을 함께 알아맞혀요. 6화음(<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), 6/5화음(<code>ii⁶₅</code>, <code>V⁶₅</code>), 딸림화음 앞의 종지 6/4화음 <code>I⁶₄</code>가 베이스 성부가 움직이는 4성부로 나와요(단조: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>\n      </ul>\n\n      <h3>종지 알아맞히기</h3>\n      <p>여기서는 3마디와 4마디가 가려져 있어요. <strong>프레이즈가 어떻게 끝나는지</strong> 알아맞혀요. <strong>정격종지</strong>(<code>V → I</code>, 도착했어요), <strong>반종지</strong>(<code>… → V</code>, 열려 있어요), <strong>거짓종지</strong>(<code>V → vi</code>, 단조는 <code>V → VI</code>, 뜻밖이에요), <strong>변격종지</strong>(<code>IV → I</code>, 단조는 <code>iv → i</code>, ‘아멘’ 같아요)가 있어요. 레벨 1은 정격종지와 반종지로 시작하고, 레벨 4는 네 가지를 자리바꿈과 종지 6/4화음까지 섞어요. 단조에서는 언제나 이끎음이 있는 장화음 딸림화음이 울려요.</p>\n\n      <h3>조바꿈 알아맞히기</h3>\n      <p>네 화음이 처음 조를 다지고, 이어지는 네 화음이 새 조로 이끌어요. 다장조에서는 딸림음조인 사장조, 버금딸림음조인 바장조, 나란한조인 가단조로 가요. 가단조에서는 마단조, 라단조, 다장조로 가요. 마지막 두 화음이 새 으뜸화음을 확인해 줘요.</p>\n\n      <h3>다른 연습</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>종지와 화음:</strong> 으뜸화음 다음에 끝맺음이 들려요. 먼저 종지의 종류를, 그다음 화음을 알아맞혀요.</li>\n        <li><strong>어떤 코드가 어울릴까요?</strong> 짧은 멜로디를 듣고 마디마다 반주 코드를 고르세요. ‘재생’을 누르면 고른 코드도 함께 들려요. 여러 개가 어울릴 때가 많고, 확인한 뒤에 다른 반주도 들어 볼 수 있어요.</li>\n        <li><strong>재즈 진행:</strong> 으뜸화음을 듣고 그다음 진행을 들으세요. <code>ii–V–I</code>부터 트라이톤 대리까지 빠진 코드를 채워요.</li>\n        <li><strong>화음 진행 받아쓰기:</strong> 4성부 화음 진행을 적어요. 처음에는 기호만으로 충분하고, 나중에는 자리바꿈, 베이스, 맨 위 성부가 더해져요.</li>\n      </ul>\n\n      <h3>로마 숫자로 할까요, 기능으로 할까요?</h3>\n      <p>화음 선택 칸 위에서(또는 설정의 ‘화음 표기’에서) 로마 숫자(<code>I – IV – V</code>)와 기능 기호(<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, 단조는 <code>t – s – D</code>)를 바꿀 수 있어요. 아래에 작게 쓴 숫자는 베이스음을 나타내요(<code>T₃</code> = 3음이 베이스). 한국에서는 로마 숫자가 익숙해요. 바꿔도 연습 진도는 그대로예요.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>조절, 듣기만 &amp; 테스트</h4>\n        <p>문제 화면 위쪽에서 <strong>조</strong>와 <strong>템포(BPM)</strong>를 골라요. 아래쪽의 <strong>으뜸화음 (I)</strong> / <strong>으뜸화음 (i)</strong>과 <strong>코드 다시 듣기</strong>가 바로 기준을 잡아 줘요. 왼쪽 <strong>반복 재생 버튼</strong>은 끝없이 되풀이하고, 오른쪽 <strong>듣기만</strong>은 자동으로 넘어가요. 틀린 다음에는 <strong>고른 답</strong>과 <strong>문제</strong>로 두 화음을 견주어 들을 수 있고, <strong>베이스음 듣기</strong>는 베이스만 들려줘요. <strong>분야별 테스트</strong>에서는 문제마다 기회가 한 번이에요.</p>\n      </div>\n    "},"interval":{"tagClass":"tag-peach","tag":"안내 • 음정","title":"음정 연습은 이렇게 해요","lead":"두 음 사이의 거리를 듣는 귀를 길러요. 위로, 아래로, 동시에, 그리고 길게 울리는 현악기 지속음 위에서 들어요. 가락 음정은 처음에는 늘 C에서 시작하고, 조금 익숙해지면 첫 음이 바뀌어요. 지속음 연습에서는 문제마다 첫 음이 듣기 좋은 가운데 음역 안에서 바뀌어요. (코드와 자리바꿈은 따로 <strong>코드</strong>에 있어요!)","sections":"\n      <h3>음정 듣기</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-peach\">\n          <h5>가락 음정 (상행)</h5>\n          <p>두 음이 차례로 위로 울려요. 1마디에는 첫 음(<code>F3–E4</code> 음역)이 보이고, 2마디에서는 더 높은 음까지의 거리를 물어요.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>가락 음정 (하행)</h5>\n          <p>두 음이 차례로 아래로 울려요. 1마디는 더 높은 첫 음(<code>F♯4–F5</code> 음역)에서 시작하고, 2마디에서는 아래로 가는 거리를 물어요. 전통적으로 어려운 듣기 과제예요! 위 음에서 아래로 재요. 여기서 장조와 단조는 조성이 아니라 음정의 크기를 말해요. C에서 장3도 아래는 A♭이에요.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>화성 음정</h5>\n          <p>두 음이 동시에 울려요. 잘 섞이는지 부딪치는지 들어 보세요. 정답을 맞히면 위에 두 음이 모두 나와요(예: <code>C4 + G4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>으뜸음 지속음 위의 음정 (현악기 ➔ 피아노)</h5>\n          <p>따뜻한 <strong>현악기 지속음</strong>이 으뜸음을 양탄자처럼 깔아 줘요. 잠시 뒤 <strong>피아노</strong>가 그 위에 문제 음을 연주해요. <strong>으뜸음 지속음</strong>(기본 50%)과 <strong>음정</strong> 두 조절기로 크기의 비율을 언제든지 맞출 수 있어요.</p>\n        </div>\n      </div>\n\n      <h3>다른 연습</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>인토네이션:</strong> 길게 울리는 음 위에 두 번째 음이 울려요. 낮은가요, 정확한가요, 높은가요?</li>\n        <li><strong>음정 읽기:</strong> 오선에 음표 두 개가 있어요. 맞는 음정을 고르세요.</li>\n        <li><strong>음정 맞혀 부르기:</strong> 첫 음이 울리면 화면에 나온 음정을 노래해요. Lauscher가 마이크로 들어요.</li>\n        <li><strong>음정 연주하기:</strong> 화면에 나온 음정을 키보드나 화면 건반으로 연주하세요.</li>\n      </ul>\n\n      <h3>레벨 구성: 장조, 단조, 범위, 반음계 &amp; 자유 선택</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>입문 (장조 레벨 1 / 단조 1):</strong> 화음의 기둥이 되는 또렷한 음정 네 개예요(상행, 하행, 동시에, 지속음 위에서). 완전1도(<code>P1</code>), 장3도(장조의 <code>M3</code>)나 단3도(단조의 <code>m3</code>), 완전5도(<code>P5</code>), 옥타브(<code>P8</code>).</li>\n        <li><strong>아래 절반 1–4 (장조 레벨 2 / 단조 2):</strong> 아래 테트라코드의 음정 네 개예요. 완전1도(<code>P1</code>), 장2도(<code>M2</code>), 장3도나 단3도(<code>M3</code> / <code>m3</code>), 완전4도(<code>P4</code>).</li>\n        <li><strong>위 절반 5–8 (장조 레벨 3 / 단조 3):</strong> 위 테트라코드의 음정 네 개예요. 완전5도(<code>P5</code>), 장6도나 단6도(<code>M6</code> / <code>m6</code>), 장7도나 단7도(<code>M7</code> / <code>m7</code>), 옥타브(<code>P8</code>).</li>\n        <li><strong>모든 음정 1–8 (장조 레벨 4 / 단조 4):</strong> 첫 음에서 옥타브까지, 장조나 자연단음계의 음정 8개 모두예요.</li>\n        <li><strong>범위별:</strong> 많은 시험에서처럼 완전1도 없이 정해진 범위예요. 처음에는 완전5도까지, 그다음 옥타브까지, 마지막에는 트라이톤도 나와요.</li>\n        <li><strong>레벨 5 – 반음계:</strong> 완전1도부터 장9도(<code>M9</code>)까지 15개 음정 모두예요. 장·단음정과 트라이톤(<code>TT</code>)이 다 들어 있어요.</li>\n        <li><strong>자유롭게 고른 조와 선법 (나만의 음정 훈련):</strong> 고정된 <strong>으뜸음</strong>(<code>C</code>~<code>B</code>)이나 <strong>무작위</strong>, <strong>음계나 교회선법</strong>(<em>장조/아이오니안</em>, <em>자연/화성/가락단음계</em>, <em>도리안</em>, <em>프리지안</em>, <em>리디안</em>, <em>믹솔리디안</em>, <em>로크리안</em>, <em>반음계</em>), <strong>범위</strong>(<em>입문</em>, <em>1–4</em>, <em>5–8</em>, <em>1–8</em>)를 고르거나, 완전1도부터 장10도(<code>M10</code>)까지에서 음정 2~8개를 직접 모아 보세요. 으뜸음, 음계, 범위는 연습 중에도 오른쪽 위 배지에서 바꿀 수 있어요.</li>\n      </ul>\n\n      <h3>음정 줄임말 읽는 방법</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>글자 = 성질(완전, 장, 단), 숫자 = 도수 (<code>1</code>–<code>9</code>):</strong> 숫자는 첫 음부터 끝 음까지 음이름을 몇 개 세는지 나타내요(예: <code>1</code> = 1도, <code>2</code> = 2도, <code>3</code> = 3도, … <code>9</code> = 9도). 글자는 반음 수로 정확한 크기를 알려 줘요.</li>\n        <li><strong><code>P</code> = 완전 (영어 <em>Perfect</em>):</strong> 완전1도(<code>P1</code>), 완전4도(<code>P4</code>), 완전5도(<code>P5</code>), 완전8도(<code>P8</code>)에 써요. 이 음정에는 ‘장’이나 ‘단’이 없어요. 음향으로 특히 안정되고 맑게 섞여요.</li>\n        <li><strong><code>M</code>과 <code>m</code> (국제식), <code>G</code>와 <code>k</code> (독일식):</strong> 2도(<code>2</code>), 3도(<code>3</code>), 6도(<code>6</code>), 7도(<code>7</code>), 9도(<code>9</code>)에 써요:<br>\n          – <strong>대문자 <code>M</code></strong>(<em>Major</em>, 장), 독일식 <strong><code>G</code></strong>(<em>Groß</em>)는 더 넓고 밝은 쪽이에요(예: <code>M3</code> / <code>G3</code> = 장3도, 반음 4개).<br>\n          – <strong>소문자 <code>m</code></strong>(<em>minor</em>, 단), 독일식 <strong><code>k</code></strong>(<em>klein</em>)는 꼭 <strong>반음 하나 좁고</strong>, 더 부드럽거나 팽팽하게 들려요(예: <code>m3</code> / <code>k3</code> = 단3도, 반음 3개). 국제식에서는 소문자 <code>m</code>과 대문자 <code>M</code>을 잘 구별하세요!</li>\n        <li><strong><code>TT</code> = 트라이톤 (셋온음):</strong> 완전4도(<code>P4</code>)와 완전5도(<code>P5</code>)의 꼭 가운데에 있는, 반음 6개짜리 독특한 도약이에요.</li>\n      </ul>\n      <p><em>표기 바꾸기:</em> <strong>앱 설정 → 음악 표기법 → 음정 표기</strong>에서 <strong>국제식 (P / M / m)</strong>과 <strong>독일식 (P / G / k)</strong>을 언제든지 바꿀 수 있어요.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>함께 노래하기, 비교 &amp; 테스트</h4>\n        <p>위쪽의 <strong>따라 부르기</strong>(원하면 허밍할 틈도)는 목소리로 거리를 느끼게 도와줘요. 아래쪽의 <strong>첫 음</strong>은 언제든지 첫 음을 들려줘요. 틀린 다음에는 <strong>고른 답</strong>과 <strong>문제</strong>가 똑같은 첫 음에서, 같은 방향으로 두 음정을 들려줘요. <strong>반복 재생</strong>은 문제를 끝없이 되풀이하고(설정의 <strong>자동으로 다음</strong>은 맞히면 바로 다음 문제로 가요), <strong>듣기만</strong>은 정답까지 자동으로 이어 들려줘요. <strong>분야별 테스트</strong>는 장조, 단조, 둘 다 섞기, 반음계, 범위별, 직접 고른 조에 있어요.</p>\n      </div>\n    "},"chords":{"tagClass":"tag-sage","tag":"안내 • 코드","title":"코드 연습은 이렇게 해요","lead":"코드의 색을 펼친 아르페지오(상행과 하행)로도, 한꺼번에 울리는 소리로도 연습해요. 그리고 어느 코드톤이 맨 아래 베이스에 있는지 골라 듣는 법을 배워요.","sections":"\n      <h3>연습 종류</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>코드 아르페지오 (상행 ↗)</h5>\n          <p>코드톤이 아래에서 위로 차례로 울려요. 그래서 3음, 5음, 7음이 수정처럼 또렷하게 들려요. 맞히면 앱이 코드를 짧은 블록 코드로 한 번 모아 들려줘요.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>코드 아르페지오 (하행 ↘)</h5>\n          <p>코드가 위에서 아래로 굴러 내려가요. 익숙한 방향과 반대로도 코드의 구조를 확실히 알아듣기에 좋아요. 풀고 나면 코드 전체가 동시에 울려요.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>코드 (동시에)</h5>\n          <p>음 세 개에서 다섯 개가 한꺼번에 울려요. 전체의 성격에 귀 기울여 보세요. 정답을 맞히면 아르페지오가 음을 하나씩 깨끗하게 펼쳐 줘요(예: <code>C4 · E4 · G4 · B4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>코드 자리바꿈</h5>\n          <p>어느 코드톤이 맨 아래 베이스에 있는지 알아맞혀요. <code>베이스: 1</code>(기본위치), <code>베이스: 3</code>(첫째자리바꿈), <code>베이스: 5</code>(둘째자리바꿈), <code>베이스: 7</code>(셋째자리바꿈). 베이스음은 언제나 가운데 음역에 있어서, 음높이가 아니라 색으로 정하게 돼요.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>화음 종류 + 자리바꿈</h5>\n          <p>두 가지를 함께 알아맞혀요. 화음의 종류와 자리바꿈을 아무 순서로나 누르세요. 둘 다 고르면 바로 채점해요. 3화음 + 셋째자리바꿈처럼 있을 수 없는 짝은 막혀 있고, 틀려도 맞은 쪽은 그대로 남아요.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>재즈 보이싱</h5>\n          <p>바뀌는 배치 속에서 3음, 7음, 텐션을 듣고 코드의 종류를 알아맞혀요.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>코드 누르기</h5>\n          <p>화면에 나온 코드를 키보드나 화면 건반으로 누르세요. 나중에는 자리바꿈과 7화음도 나와요.</p>\n        </div>\n      </div>\n\n      <h3>난이도 레벨: 코드 종류</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>시작하기 – 메이저 또는 마이너:</strong> 밝은 색과 부드러운 색, 이 두 가지만 나와요. 디미니쉬드와 오그먼티드가 더해지기 전에 딱 좋아요.</li>\n        <li><strong>레벨 1 – 단순한 3화음:</strong> 기본색 네 가지, 메이저(<code>maj</code>), 마이너(<code>m</code>), 디미니쉬드(<code>dim</code>), 오그먼티드(<code>aug</code>)예요.</li>\n        <li><strong>레벨 2 – 7과 sus:</strong> 서스펜디드 4(<code>sus4</code>), 도미넌트 7(<code>7</code>), 메이저 7(<code>maj7</code>), 마이너 7(<code>m7</code>)이 더해져요.</li>\n        <li><strong>레벨 3 – 확장된 네 음 코드:</strong> <code>sus2</code>, 하프 디미니쉬드(<code>m7♭5</code>), 디미니쉬드 7(<code>°7</code>), 마이너 메이저 7(<code>m(maj7)</code>)이 있어요.</li>\n        <li><strong>레벨 4 – 재즈 &amp; 텐션:</strong> <code>maj9</code>, <code>7♭9</code>, <code>7♯9</code> 같은 다채로운 재즈의 긴장까지 15가지 코드 모두예요.</li>\n        <li><strong>레벨 5 – 시험에 가까운 4성부:</strong> 장화음, 단화음, 증화음, <code>7</code>, <code>maj7</code>, <code>m7</code>, <code>°7</code>, 그리고 장6도를 더한 장화음과 단화음(<code>6</code>, <code>m6</code>, 부가6화음)이 기본위치, 4성부 밀집배치로 G3에서 C6 사이에 나와요.</li>\n      </ul>\n\n      <h3>난이도 레벨: 코드 자리바꿈</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>레벨 1 – 장3화음 (3):</strong> 기본위치(<code>베이스: 1</code>), 6화음 / 첫째자리바꿈(<code>베이스: 3</code>), 6/4화음 / 둘째자리바꿈(<code>베이스: 5</code>).</li>\n        <li><strong>레벨 2 – 장화음 &amp; 단화음 (3):</strong> 밝은 장3화음과 부드러운 단3화음의 세 가지 자리예요.</li>\n        <li><strong>레벨 3 – 7화음 (4):</strong> 네 음의 7화음(<code>7</code>, <code>maj7</code>, <code>m7</code>)이에요. 7음이 베이스인 셋째자리바꿈(<code>베이스: 7</code>)도 나와요.</li>\n        <li><strong>레벨 4 – 장·단·감3화음 (3):</strong> 이제 감3화음도 나와요. 증3화음은 일부러 뺐어요. 자리바꿈해도 다른 증3화음의 기본위치처럼 들리거든요.</li>\n        <li><strong>레벨 5 – 4성부, 밀집배치:</strong> 베이스에 한 옥타브 안의 위 성부 세 개를 더해요. 베이스음을 중복해요.</li>\n        <li><strong>레벨 6 – 4성부, 개리배치:</strong> 위 성부가 한 옥타브보다 넓게 벌어져요. 합창곡 같아요.</li>\n      </ul>\n\n      <h3>난이도 레벨: 화음 종류 + 자리바꿈</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>레벨 1 – 3화음:</strong> 장·단·감3화음의 기본위치, 첫째자리바꿈, 둘째자리바꿈.</li>\n        <li><strong>레벨 2 – 4성부 3화음:</strong> 같은 화음을 밀집배치와 개리배치로.</li>\n        <li><strong>레벨 3 – 7화음:</strong> <code>7</code>, <code>maj7</code>, <code>m7</code>, <code>ø7</code>. 셋째자리바꿈도 나와요.</li>\n        <li><strong>레벨 4 – 3화음 &amp; 7화음:</strong> 화음 일곱 종류를 모두 섞어 밀집배치와 개리배치로.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>연습 도움말</h4>\n        <p><strong>근음</strong> 버튼은 언제든지 지금 문제의 근음을 들려줘요. 틀린 다음에는 <strong>고른 답</strong>과 <strong>문제</strong>로 두 코드를 같은 근음 위에서 들을 수 있고, 자리바꿈에서는 <strong>베이스음 듣기</strong>가 가장 낮은 성부만 따로 들려줘요. <strong>반복 재생</strong>, <strong>듣기만</strong>, <strong>분야별 테스트</strong>도 활용해 보세요.</p>\n      </div>\n    "},"melody":{"tagClass":"tag-lilac","tag":"안내 • 멜로디","title":"멜로디 연습은 이렇게 해요","lead":"계이름을 듣는 귀와 진짜 박자 감각을 오선 위에서 하나로 이어요. 짧은 화음 진행과 예비 박 한 마디 다음에 프레이즈가 들리고, 한 음씩 풀어 가요. 비교하기, 한 성부 골라 듣기, 노래하기 연습도 있어요.","sections":"\n      <h3>귀로 멜로디 풀기</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. 화음 진행, 예비 박, 진짜 오선:</strong> 기준이 되는 화음 진행(장조는 <code>I – vi – IV – V</code>, 단조는 <code>i – VI – iv – V</code>)이 귀를 조성에 맞춰 줘요. 예비 박 한 마디 다음에 짧은 프레이즈가 울리고, 오선에 음표로 나타나요.</li>\n        <li><strong>2. 고를 수 있는 멜로디 유형:</strong> 선택 화면에서 골라요. <strong>리듬 있는 멜로디</strong>는 음길이가 벌써 오선에 적혀 있어서 음높이에 집중해요. <strong>종합 받아쓰기</strong>는 건반에서 음높이를, 그 아래에서 음길이 <code>1/8</code>, <code>1/4</code>, <code>1/4.</code>, <code>1/2</code>를 아무 순서로나 <em>함께</em> 풀어요. <strong>고르게 (기초)</strong>는 차분한 2분음표로 시작해요.</li>\n        <li><strong>3. 악보에서 한 음씩 풀기:</strong> 음을 맞히면 음표 바로 아래에 계이름(또는 음도 숫자 <code>1–7</code>)이 나타나고, 다음 물음표로 넘어가요.</li>\n        <li><strong>4. 다시 듣기와 음 누르기:</strong> <strong>▶ 재생</strong>을 누르면 진도를 잃지 않고 프레이즈 전체를 다시 들어요. <strong>음 다시 듣기</strong>(또는 벌써 푼 음표나 지금 음표 누르기)는 짧은 예비 박과 함께 그 음만 들려줘요.</li>\n      </ul>\n\n      <h3>레벨, 조 &amp; 조절</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>레벨 1 – 도~파:</strong> 음계 아래쪽 절반의 짧은 프레이즈(<code>도, 레, 미, 파</code>).</li>\n        <li><strong>레벨 2 – 솔~도:</strong> 옥타브까지 위쪽 절반의 짧은 프레이즈(<code>솔, 라, 시, 도</code>).</li>\n        <li><strong>레벨 3 – 음계 전체:</strong> 계이름 일곱 개 모두(<code>도</code>~<code>도</code>).</li>\n        <li><strong>레벨 4 – 화성단음계:</strong> 7음을 올려 이끎음으로 만든 단음계(<code>솔♯</code>).</li>\n        <li><strong>레벨 5 &amp; 6 – 긴 프레이즈:</strong> 음이 더 많고 화음을 따라 뛰어요. 먼저 장조, 그다음 화성단음계예요.</li>\n        <li><strong>조와 음역:</strong> 레벨 목록 위에서 <strong>다장조 / 다단조</strong>나 <strong>무작위 조성</strong>, <strong>1옥타브</strong>나 <strong>여러 옥타브</strong>를 골라요. 진도는 조합마다 따로 쌓여요. 레벨마다 ‘함께 연습한 것’에 벌써 해 본 다른 조합이 나와요.</li>\n        <li><strong>도움 기능:</strong> 위쪽에서 <strong>조</strong>, <strong>박 소리: 켜짐/꺼짐</strong>, <strong>템포(BPM)</strong>를 조절해요. 아래쪽에는 <strong>으뜸음</strong>, <strong>자동으로 다음</strong>(왼쪽), <strong>듣기만</strong>, <strong>분야별 테스트</strong>가 있어요.</li>\n      </ul>\n\n      <h3>멜로디를 비교하고 설명하기</h3>\n      <p><strong>틀린 음 찾기:</strong> A와 B를 견주어 들으세요. 레벨 3에서는 두 박이 한 마디예요. 레벨 5에서는 한 번만 들려줘요. 왼쪽부터 음표를 세어 틀린 음을 찾으세요.</p>\n      <p><strong>음악의 특징:</strong> 프레이즈가 커지나요, 여려지나요? 아티큘레이션은 음 사이의 틈에, 빠르기는 음이 시작되는 간격에 귀 기울여 보세요. 끝 음 위의 3도가 장조와 단조를 구별하게 도와줘요.</p>\n\n      <h3>여러 성부, 재즈, 노래하기</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>성부 찾아 듣기:</strong> 여러 성부가 함께 울려요. 문제에 나온 성부의 악보를 고르세요.</li>\n        <li><strong>듣기 질문 두 가지:</strong> 프레이즈를 듣고, 두 질문에 모두 답한 다음 확인하세요.</li>\n        <li><strong>재즈 프레이즈:</strong> 짧은 재즈 동기를 알아듣기부터 채우기, 스윙 받아쓰기까지 해요.</li>\n        <li><strong>한 성부 따라 부르기:</strong> 여러 성부를 듣고, 문제에 나온 성부만 불러요. 음의 순서만 채점해요.</li>\n        <li><strong>멜로디 맞혀 부르기:</strong> Lauscher가 짧은 멜로디를 들려주면 따라 불러요. 마이크로 음마다 결과를 알려 줘요.</li>\n      </ul>\n    "},"solfege":{"tagClass":"tag-sage","tag":"안내 • 계이름","title":"계이름 연습은 이렇게 해요","lead":"계이름(이동도법)은 장조와 단조의 상대음감을 길러 줘요. 조 안에서 음마다 지닌 긴장과 돌아가려는 힘으로 그 음을 알아듣는 법을 배워요. 장조는 도~시, 단조는 라~솔이에요. 음도 숫자로 바꿔도 돼요.","sections":"\n      <h3>한 문제가 진행되는 순서</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. 조성을 알려 주는 화음 진행:</strong> 처음에 고른 빠르기로 기준 진행이 울려요. 장조는 <code>I – vi – IV – V</code>, 단조는 <code>i – VI – iv – V</code>예요. 귀가 조성에 단단히 자리 잡아요.</li>\n        <li><strong>2. 문제 음 하나:</strong> 뚜렷한 쉼 다음에 연습 범위 안의 음 하나가 들려요.</li>\n        <li><strong>3. 건반으로 답하기:</strong> 연습에 나오는 음에만 이름이 있어요(장조: <em>도–레–미–파–솔–라–시–도</em>, 단조: <em>라–시–도–레–미–파–솔–라</em>, 원하면 <em>음도 숫자</em>). 양옆에 건반이 하나씩 더 보이고, 쓰지 않는 건반은 어두워요.</li>\n        <li><strong>4. 결과와 해결:</strong> 틀린 건반은 소리 없이 틀렸다고만 표시해서 머릿속의 음이 흔들리지 않아요. 맞는 건반은 빛나고, 으뜸음으로 돌아가는 해결을 자동으로 들려줘요(음계의 아래쪽 절반은 아래로, 위쪽 절반은 위로).</li>\n      </ul>\n\n      <h3>음도 맞혀 부르기</h3>\n      <p>여기서는 직접 노래해요. 화음 진행 다음에 음도가 나오면 목소리로 맞혀요. Lauscher가 마이크로 들어요.</p>\n\n      <h3>장조, 단조 &amp; 직접 고른 조 (레벨 구성)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>레벨 1 &amp; 2 – 음계의 절반 (음 4개씩):</strong> 건반 네 개만으로 부드럽게 시작해요. 먼저 아래 절반(장조 <code>도~파</code>, 단조 <code>라~레</code>), 그다음 위 절반(장조 <code>솔~도</code>, 단조 <code>미~라</code>)이에요. 조는 <code>다장조</code>나 <code>다단조</code>로 고정돼요.</li>\n        <li><strong>레벨 3 &amp; 4 – 음계 전체 (1옥타브):</strong> <code>다장조</code> / <code>다단조</code>의 일곱 음 모두(레벨 3), 또는 연습하는 동안 바뀌지 않는 무작위 조에서(레벨 4).</li>\n        <li><strong>레벨 5 &amp; 6 – 여러 옥타브:</strong> 문제 음이 더 낮거나 높은 옥타브로도 뛰어요. <code>다장조</code> / <code>다단조</code> 고정(레벨 5), 또는 고정된 무작위 조(레벨 6)예요.</li>\n        <li><strong>레벨 7 &amp; 8 – 조 바꾸기:</strong> 맞힐 때마다 조가 바뀌어요. 먼저 한 옥타브 안에서(레벨 7), 그다음 여러 옥타브에서(레벨 8)예요.</li>\n        <li><strong>장조 &amp; 단조 모두:</strong> 모든 레벨이 장조와 자연단음계에 똑같이 준비되어 있어요.</li>\n        <li><strong>직접 고른 조 (장조 &amp; 단조):</strong> 장조/단조, 조(12개 전체나 무작위), 음 범위(<code>아래 절반</code>, <code>위 절반</code>, <code>음계 전체</code>), 옥타브를 자유롭게 고르세요. 시작하기 전에도, 연습 중에 오른쪽 위 배지를 눌러서도 바꿀 수 있어요.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>도움 기능, 따라 부르기, 표기 &amp; 테스트</h4>\n        <p>위쪽의 <strong>따라 부르기</strong>(원하면 허밍할 틈도)는 으뜸음까지 따라 부르게 이끌어 줘요. 그 오른쪽에서 <strong>템포(BPM)</strong>를 조절해요. 건반 위에는 <strong>조 버튼</strong>(장조나 단조의 으뜸화음을 들려줘요), <strong>으뜸음</strong>, <strong>음 다시 듣기</strong>가 있어요. 아래쪽의 <strong>반복 재생 버튼</strong>은 문제 음을 3초마다 되풀이하고, <strong>듣기만</strong>은 해결까지 자동으로 들려줘요. <strong>계이름</strong>과 <strong>숫자</strong>(<code>1–7</code>, 단조는 <code>♭3, ♭6, ♭7</code>), <strong>자동으로 다음</strong>은 <strong>앱 설정</strong>에서 바꿔요. <strong>분야별 테스트</strong>는 장조, 단조, 절반씩, 장조와 단조 번갈아, 직접 고른 조에 있어요.</p>\n      </div>\n    "},"rhythm":{"tagClass":"tag-sage","tag":"안내 • 리듬","title":"리듬 연습은 이렇게 해요","lead":"박과 박자 감각, 리듬 받아쓰기, 따라 치기 &amp; 악보 보고 치기, 그루브 타이밍을 연습해요. 한 줄 악보에 보기 쉽게 적혀 있고 빠르기(BPM)를 조절할 수 있어요.","sections":"\n      <h3>연습 한눈에 보기</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>박자와 강세 알아맞히기:</strong> 타악기 두 마디(<code>1</code>박이 세요)를 듣고 <code>4/4</code>와 <code>3/4</code>(레벨 1), <code>2/4</code>와 <code>6/8</code>(레벨 2), 홀수 박자 <code>5/4</code>와 <code>7/8</code>(레벨 3)을 구별해요. 아래쪽의 <strong>4분음표 박</strong>은 언제든지 기본 박을 들려줘요.</li>\n        <li><strong>리듬 받아쓰기:</strong> 예비 박 한 마디 다음에 클라베로 리듬이 울려요. 레벨 4까지는 4분·8분음표와 쉼표에서 엇박과 셋잇단음표, 16분음표와 당김음까지, 무늬를 한 박씩 풀어요. 레벨 5부터는 여러 마디를 듣고 마디마다 맞는 악보를 골라요. <strong>메트로놈 (1–4)</strong>, <strong>박 다시 듣기</strong>나 <strong>마디 다시 듣기</strong>, <strong>자동으로 다음</strong>이 도와줘요.</li>\n        <li><strong>박과 메아리:</strong> 칸이 모두 찰 때까지 박에 맞춰 누르세요. 나중에는 박자도 알아맞히거나 두 마디를 따라 쳐요.</li>\n        <li><strong>리듬 따라 치기:</strong> 예비 박과 시범을 듣고 <strong>탭 패드</strong>(또는 <code>스페이스 바</code>)로 리듬을 따라 쳐요. <strong>클릭: 켜짐/꺼짐</strong>과 <strong>재생</strong>이 도와줘요. 레벨 4(<em>블라인드 모드</em>)에서는 직접 치는 동안 클릭이 멈춰요.</li>\n        <li><strong>악보의 리듬 치기:</strong> 여기서는 미리 들려주지 않아요. 오선에서 리듬을 바로 읽고, 예비 박 한 마디 다음에 메트로놈에 맞춰 쳐요(레벨 4: <em>메트로놈 없이</em>).</li>\n        <li><strong>타임라인:</strong> 치고 나면 박마다 <code>정확</code>, <code>아깝게</code>, <code>놓침</code>, <code>더 침</code> 가운데 무엇이었는지 보여 줘요.</li>\n        <li><strong>그루브, 강세 &amp; 미세 타이밍:</strong> 레벨 1은 <em>그루브 스타일</em>(행진곡, 백비트, 당김음, 스윙, 3 대 2)을 구별하고, 레벨 2는 카우벨의 <em>엇박 강세</em>(<code>1</code>–<code>4+</code>)를 찾아요. 레벨 3은 <em>미세 타이밍(±55 ms)</em>, 레벨 4는 <em>전문가 타이밍(±28 ms)</em>을 연습해요(이르게, 딱 ‘포켓’에, 느긋하게 늦게).</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>연습 도움말 &amp; 분야별 테스트</h4>\n        <p><strong>탭 패드</strong>에서 <strong>클릭</strong>을 켜고 80–95 BPM으로 시작하고, 필요하면 왼쪽 아래에서 <strong>자동으로 다음</strong>을 켜세요. 마음속 박이 자리 잡으면 <strong>블라인드 모드</strong>, <strong>메트로놈 없이 악보의 리듬 치기</strong>, <strong>듣기만 모드</strong>, <strong>분야별 테스트</strong>로 확인해 보세요.</p>\n      </div>\n    "},"production":{"tagClass":"tag-lilac","tag":"안내 • 프로덕션과 믹싱","title":"프로덕션과 믹싱 연습은 이렇게 해요","lead":"스튜디오에서 필요한 귀를 기초부터 밴드 믹스까지 길러요. 순수한 사인파와 핑크 노이즈 EQ, 그리고 진짜 멀티트랙 그루브에서 듣는 스테레오 이미지, EQ 부스트/컷, 음량 밸런스, 리버브 깊이, 컴프레션이 있어요.","sections":"\n      <h3>연습 종류</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>주파수 알아맞히기 (사인파):</strong> 서브 베이스(<code>63 Hz</code>)부터 에어 고음(<code>12 kHz</code>)까지 크기를 고르게 맞춘 사인파를 듣고 <strong>5개 대역</strong>, <strong>옥타브 8개 대역</strong>, <strong>12개 대역</strong> 가운데 알맞은 곳에 넣어요. <strong>‘기준: 1 kHz’</strong>로 언제든지 귀를 다시 맞출 수 있어요.</li>\n        <li><strong>핑크 노이즈 속 EQ 부스트:</strong> <strong>자유 연습</strong>에서는 문제 대역을 키운 핑크 노이즈가 바로 계속 울려요(레벨 1: 넓은 EQ <code>+10 dB / Q 1.6</code>, 레벨 2: 옥타브 EQ <code>+8.5 dB / Q 2.6</code>, 레벨 3: 정밀 <code>+7 dB / Q 4.2</code>). 위쪽 카드 <strong>원음</strong>이나 <strong>‘원음 듣기’</strong> 버튼으로 언제든지 원래 노이즈로 바꿀 수 있어요. <strong>듣기만</strong>에서는 앱이 먼저 짧게 <em>원래 노이즈</em>를, 그다음 더 길게 <em>EQ 부스트</em>를 들려주고, 잠깐 생각할 틈을 준 뒤 대역을 자동으로 보여 줘요.</li>\n        <li><strong>스테레오 이미지와 패닝:</strong> 짧은 멀티트랙 밴드 편곡(예: <em>소울 펑크, 어쿠스틱 팝, 재즈 보사, 체임버 팝</em>)을 듣고 찾는 악기가 왼쪽과 오른쪽 사이 어디에 있는지 알아맞혀요. <strong>레벨 1</strong>은 <strong>5개 구역</strong>(<code>L 100%</code>~<code>R 100%</code>), <strong>레벨 2</strong>는 더 섬세한 <strong>7단계</strong>, <strong>레벨 3</strong>은 <strong>연속 조절기</strong>(허용 오차 <code>±15%</code>), <strong>레벨 4</strong>는 <strong>악기 3개를 동시에</strong> 무대에 놓아요. <strong>반복 재생</strong>은 자동으로 켜져 있어요. <strong>‘L / R 테스트’</strong>로 헤드폰의 좌우를 확인하고, 푼 다음에는 <strong>반원 무대</strong>와 <strong>‘전체 믹스’ / ‘솔로’</strong>로 믹스 전체를 볼 수 있어요.</li>\n        <li><strong>밴드 믹스 속 EQ (부스트 &amp; 컷):</strong> 밴드 전체나 트랙 하나에 건 파라메트릭 EQ를 들어요. <strong>주요 5개 대역(+부스트)</strong>에서 <strong>부스트 &amp; 컷</strong>, <strong>7개 대역</strong>을 거쳐 <strong>믹스 속 트랙 하나</strong>까지 있어요(<strong>원음</strong>과 바로 바꾸는 A/B 전환, 푼 다음 솔로 비교).</li>\n        <li><strong>음량 밸런스:</strong> 악기 하나의 크기가 얼마나 다른지 <strong>5개나 7개 dB 구역</strong>에서 짐작해요. <strong>레벨 3과 4</strong>에서는 <strong>실시간 페이더</strong>로 악기 한두 개를 균형 잡힌 기준에 정확히 맞춰요(허용 오차 <code>±1.5 dB</code>).</li>\n        <li><strong>리버브 깊이와 공간:</strong> 믹스의 세 번째 차원을 들어요. 악기가 공간에서 얼마나 가깝거나 깊은지(<strong>깊이 3단계나 4단계</strong>), <strong>공간의 크기</strong>(<em>드라이 · 작은 방 · 플레이트 · 큰 홀</em>)를 구별하고, <strong>레벨 4</strong>에서는 <strong>악기 3개</strong>를 앞에서 뒤로 공간에 놓아요.</li>\n        <li><strong>컴프레션과 다이내믹:</strong> 크기에 속지 않고 다이내믹을 듣는 연습이에요(크기를 자동으로 맞춰요). <strong>A/B 비교</strong>로 컴프레션이 걸린 믹스를 알아맞히고, <strong>컴프레션 세기</strong>, <strong>어택 시간</strong>(<em>빠름 / 부드럽게</em>와 <em>느림 / 또렷하게</em>), <strong>다이내믹의 성격</strong>(<em>펀치 · 부드러움 · 펌핑</em>)을 구별해요. 풀고 나면 특성 곡선과 실시간 게인 리덕션 미터가 나와요.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>헤드폰, 청력 보호 &amp; 테스트</h4>\n        <p><strong>스테레오 이미지와 패닝</strong>에는 밀폐형이나 개방형 <strong>헤드폰</strong>(또는 잘 배치한 스튜디오 모니터)이 좋아요. 밴드 믹스 연습은 밖에서 휴대폰으로도 또렷하게 들리도록 맞춰 두었어요. −14 dBFS 보호 리미터, 2–4 kHz 부근의 크기 보정, 부드러운 전환이 귀를 지치게 하는 피크를 막아 줘요. 틀린 다음에는 <strong>왜 그럴까요? (정답 포함)</strong>, 바로 하는 <strong>원음 비교</strong>, 스테레오 이미지에서는 찾는 악기를 살짝 키우는 <strong>또렷하게</strong>가 도와줘요. 자신이 생기면 <strong>분야별 테스트</strong>에 도전하세요. 스튜디오 믹스 테스트 <strong>레벨 5 (EQ와 밸런스)</strong>와 <strong>레벨 6 (공간과 다이내믹)</strong>까지 있어요.</p>\n      </div>\n    "},"modes":{"tagClass":"tag-peach","tag":"안내 • 음계와 선법","title":"음계와 선법 연습은 이렇게 해요","lead":"메마른 음정 표 대신 교회선법마다 진짜 색깔을 들어요. 같은 으뜸음 위에서 또는 으뜸음을 옮겨서 듣고, 원하면 으뜸음을 현악기 지속음으로 켤 수 있어요.","sections":"\n      <h3>연습 한눈에 보기</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>선법과 음계 알아맞히기:</strong> 중립적인 <strong>기준 5도</strong>(으뜸음 + 5음, 3음 없음) 다음에 8음 음계가 위로 울려요. 레벨 1은 기본 선법 4개(<code>아이오니안, 에올리안, 도리안, 믹솔리디안</code>), 레벨 2는 <code>C</code>의 교회선법 7개, 레벨 3은 으뜸음을 바꿔 가며 7개 모두예요.</li>\n        <li><strong>특징음과 색깔:</strong> 기준 5도 다음에 짧은 가락이 특징음(<code>♯4</code> 리디안, <code>♭7</code> 믹솔리디안, <code>♮6</code> 도리안, <code>♭2</code> 프리지안, <strong>화성단음계</strong>의 이끎음 <code>♮7</code>)을 또렷이 보여 줘요. 레벨 1(장조 계열 선법), 레벨 2(단조 계열 선법), 레벨 3(7개 모두 + 화성단음계, 자유로운 으뜸음)으로 나뉘어요.</li>\n        <li><strong>선법 종지와 코드 루프:</strong> 짧은 코드 루프(예: <code>i – IV</code> 도리안, <code>I – ♭VII</code> 믹솔리디안, <code>I – II</code> 리디안, <code>i – ♭II</code> 프리지안)예요. 먼저 <code>C</code>의 기본 루프 4가지(레벨 1), 그다음 으뜸음을 옮긴 선법 루프 6가지 모두(레벨 2)가 나와요. 여기서 코드 루프는 선법의 색깔을 들려주는 짧은 코드 진행이에요.</li>\n        <li><strong>음계와 선법 연주하기:</strong> 화면에 나온 음계를 키보드나 화면 건반으로 한 음씩 위로 연주하세요. 장조와 단조 다음에 교회선법, 그다음 화성단음계와 가락단음계, 펜타토닉이 나와요.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>으뜸음 지속음, 기준 5도 &amp; 비교</h4>\n        <p>처음에는 <strong>같은 으뜸음</strong>에서 선법을 견주어 보세요(예: <strong>C 아이오니안</strong>과 <strong>C 믹솔리디안</strong>). <strong>‘으뜸음 지속음: 켜짐/꺼짐’</strong> 버튼으로 문제마다 끊이지 않는 현악기 소리를 깔 수 있어요. <strong>‘기준 5도’</strong>(또는 왼쪽 카드)를 누르면 중립적인 5도 틀이 울려요. 틀린 다음에는 <strong>고른 답</strong>과 <strong>문제</strong>로 두 선법을 같은 으뜸음 위에서 들을 수 있어요. <strong>반복 재생</strong>, <strong>듣기만</strong>, <strong>분야별 테스트</strong>도 있어요.</p>\n      </div>\n    "},"warmup":{"tagClass":"tag-sage","tag":"안내 • 노래","title":"노래와 발성 연습은 이렇게 해요","lead":"합창 연습, 개인 레슨, 연습 전 준비에 딱 맞아요. 먼저 5가지 음역(SATB) 가운데 하나를 고르고, 짜임새 있는 7가지 프로그램 가운데 하나를 시작하세요. 집중 호흡 연습과 끊김 없는 사이렌부터 음계, 아르페지오, 합창 소리까지 있어요.","sections":"\n      <h3>프로그램 7가지 &amp; 단계 4가지</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>고를 수 있는 프로그램 7가지:</strong> 시간과 목표에 맞춰 시작하세요. <strong>아르페지오와 성구 훈련</strong>, <strong>음계 (장조 &amp; 단조)</strong>, <strong>호흡과 지지</strong>(4–7–8 이완 호흡, 파리넬리 호흡 계단 4–10초, 최대 20초 길게 스 내쉬기 &amp; 스타카토 지지), <strong>사이렌과 성구 흐름</strong>(실시간 곡선을 보며 끊김 없이 미끄러지기), <strong>짧은 목 풀기 (약 3분)</strong>, <strong>5분 전체 목 풀기</strong>, <strong>합창 호흡과 인토네이션</strong>이 있어요.</li>\n        <li><strong>1단계 – 호흡과 몸:</strong> 움직이는 호흡 공과 실시간 초 세기가 복식 호흡, 4–7–8, 파리넬리 늘리기, 스 소리 오래 내기, 횡격막 자극까지 안전하게 이끌어 줘요.</li>\n        <li><strong>2단계 – 공명과 사이렌:</strong> 부드러운 허밍 / 입술 떨기(<code>Mmm / Brrr</code>), 성구를 유연하게 넘어가는(파사지오) 끊김 없는 <strong>사이렌 곡선</strong>(5도, 옥타브, 롤러코스터 물결), 한숨처럼 내려오기가 공명 공간을 부드럽게 열어 줘요.</li>\n        <li><strong>3 &amp; 4단계 – 음계, 아르페지오 &amp; 합창 소리:</strong> <strong>장조와 자연·화성·가락단음계</strong>의 옥타브 음계 전체, 3화음과 옥타브 아르페지오가 <strong>합창 중간 음역, 소프라노, 알토, 테너, 베이스</strong>에 맞춰 반음씩 옮겨 가요. 이어서 모음 바꾸기(<code>U → O → A → E → I</code>)와 한 층씩 쌓는 SATB 마지막 화음이 나와요.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>실시간 조절 &amp; 건반</h4>\n        <p>위쪽에서 언제든지 <strong>음역(SATB)</strong>, <strong>소리</strong>(피아노, 피아노 + 목소리, 목소리), <strong>템포</strong>를 바꿔요. <strong>단계 버튼</strong>으로 원하는 부분으로 바로 건너뛰어요. 아래쪽에서는 연습마다 <strong>‘−1 / +1 반음’</strong>과 <strong>‘다시’</strong>로 바로 맞출 수 있어요. <strong>실시간 건반</strong>에서 기준음을 하나씩 직접 눌러도 돼요.</p>\n      </div>\n    "},"notation":{"tagClass":"tag-sage","tag":"안내 • 기보와 악보 읽기","title":"악보 읽기 연습은 이렇게 해요","lead":"여러 음자리표에서 음표, 음정, 화음을 읽고, 직접 만들고, 들은 것을 귀로 받아써요.","sections":"\n      <h3>악보 읽기</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>음표 하나씩:</strong> <strong>높은음자리표</strong>, <strong>낮은음자리표</strong>, <strong>알토표</strong>, <strong>테너표</strong>, <strong>모든 음자리표 섞기</strong>(음표 3개마다 짧은 신호와 함께 바뀌어요), 두 단짜리 <strong>큰보표</strong>(높은음자리표와 낮은음자리표 함께)에서 왼쪽의 지금 음표가 빛나요. 아래 건반에서 그 음을 누르세요. 맞히면 줄이 매끄럽게 넘어가요.</li>\n        <li><strong>코드 읽기:</strong> 쌓인 3화음과 7화음이 오선에 바로 나와요. 건반 대신 아래의 <strong>코드 기호 타일</strong>(예: <code>E, Em, E7, Esus4</code>)에서 골라요. 레벨 1은 높은음자리표, 레벨 2는 낮은음자리표, 레벨 3은 두 음자리표에서 자리바꿈까지, 레벨 4는 모든 종류와 7화음이에요.</li>\n        <li><strong>음정 읽기:</strong> 가락 음정은 음표가 나란히, 화성 음정은 위아래로 놓여요. 셀 때는 두 음표를 모두 넣어 세세요. 레벨 3부터는 음정의 성질도 맞혀야 해요. 무작위 모드에서는 음표 여덟 쌍마다 조가 바뀌어요.</li>\n        <li><strong>조표가 있는 악보 읽기:</strong> 줄 맨 앞에 조표가 있는 프레이즈 전체를 읽어요.</li>\n        <li><strong>시창:</strong> 첫 음을 듣고 음표를 자기 빠르기로 노래해요. 마이크가 음높이를 확인해요.</li>\n        <li><strong>틀렸을 때 &amp; 건너뛰기:</strong> 틀린 건반이나 타일은 표시되고 줄이 멈춰요. 자리, 음자리표, 자리바꿈을 차분히 확인할 수 있어요. <strong>건너뛰기</strong>를 누르면 정답을 보고 다음으로 넘어가요.</li>\n      </ul>\n\n      <h3>직접 만들기</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>음정 만들기:</strong> 두 번째 음표를 오선에 놓고 임시표를 고른 다음 확인하세요.</li>\n        <li><strong>화음 만들기:</strong> 베이스 위에 빠진 음을 밀집배치로 놓으세요. 고치려면 아래에서 음을 고르세요.</li>\n        <li><strong>음계 만들기:</strong> 여덟 음표는 이미 놓여 있어요. 빠진 올림표와 내림표를 붙이고, 확인하기 전에 직접 쓴 음계를 들어 보세요.</li>\n      </ul>\n\n      <h3>받아쓰기</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>멜로디 빈칸 채우기:</strong> 멜로디 전체를 듣고 빈칸을 골라 음높이를 오선에 놓으세요. 리듬은 주어져 있어요.</li>\n        <li><strong>리듬 적기:</strong> 리듬 보표에 마디마다 음길이, 쉼표, 점, 붙임줄, 셋잇단음표를 자유롭게 적으세요.</li>\n        <li><strong>멜로디 받아쓰기 (자유):</strong> 음길이를 고르고 음높이를 오선에 놓으세요. 여기서는 리듬도 음도 직접 적어요.</li>\n        <li><strong>2성부 받아쓰기:</strong> 두 성부가 함께 울려요. 처음에는 한 성부만, 나중에는 둘 다 적어요.</li>\n      </ul>\n\n      <h3>음악 이론과 타브 악보</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>조 알아맞히기:</strong> 조표에서 조를 읽어요. 같은 조표가 장조일 수도 단조일 수도 있어요.</li>\n        <li><strong>음계 알아맞히기:</strong> 반음의 자리가 음계의 종류를 알려 줘요.</li>\n        <li><strong>박자표 읽기:</strong> 묶음 표시 하나가 한 박이에요. 그래서 2/2박자(알라 브레베)는 2분음표 두 박, 4/4박자는 4분음표 네 박인 것을 알 수 있어요.</li>\n        <li><strong>기호와 나타냄말:</strong> 셈여림, 빠르기, 아티큘레이션, 꾸밈음, 그리고 <strong>세뇨</strong>와 <strong>코다</strong> 같은 연주 순서 기호예요. 지식의 <strong>나타냄말과 기호</strong>에서 소리 예시와 함께 찾아볼 수 있어요.</li>\n        <li><strong>타브 악보:</strong> 기타와 베이스의 숫자와 코드를 읽고, 운지를 놓고, 귀로 프레이즈를 받아써요. 여기에는 따로 안내가 있어요.</li>\n      </ul>\n\n      <h3>난이도 레벨 &amp; 조표</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>음표 하나씩:</strong> 레벨 1(다섯 줄 &amp; 네 칸), 레벨 2(<code>덧줄 ±2개</code>), 레벨 3(<code>덧줄 ±3개</code>), 레벨 4는 임시표(<code>♯</code>/<code>♭</code>, 조표가 있으면 제자리표 <code>♮</code>)까지 나와요. 음이름은 국제 표기(<code>B / B♭ / F♯</code>)나 독일식(<code>H / B / Fis</code>)으로 볼 수 있어요.</li>\n        <li><strong>조표 (♯/♭ 1–6개):</strong> 선택 화면 위쪽이나 문제 위의 <strong>조</strong> 버튼에서 조 하나나 번갈아 나오는 묶음(쉬움, 보통, 12개 전체)을 골라요. 조표는 진짜 악보처럼 줄 맨 앞에 있어요.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>소리 조절, 듣기만 &amp; 테스트</h4>\n        <p>입력 칸 위의 <strong>음표 소리: 켜짐/꺼짐</strong>으로 소리를 끄면 아주 조용히 악보를 읽을 수 있어요. 아래쪽의 <strong>▶ 음 듣기</strong>나 <strong>▶ 코드 듣기</strong>는 왼쪽의 문제를 도움 삼아 들려줘요. <strong>분야별 테스트</strong>에서는 정답이 드러나지 않도록 이 버튼이 <strong>▶ 기준음</strong>(<code>G4</code> / <code>F3</code> / <code>C4</code>)으로 바뀌어요. 오른쪽의 <strong>듣기만</strong>은 고른 <strong>빠르기</strong>(<em>아주 느리게</em>~<em>아주 빠르게</em>)로 자동으로 읽어 줘요.</p>\n      </div>\n    "},"tablature":{"tagClass":"tag-sage","tag":"안내 • 타브 악보","title":"‘타브 읽기’는 이렇게 해요","lead":"타브는 어디를 짚는지 보여 줘요. 여기서는 그 줄과 음을 말하는 법을 배워요.","sections":"\n      <h3>한 번의 연습은 이렇게 진행돼요</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. 첫 숫자 보기:</strong> 문제는 언제나 맨 앞의 진한 숫자예요. 뒤의 흐린 숫자는 그다음 차례예요.</li>\n        <li><strong>2. 답하기:</strong> 레벨 1에서는 줄을, 레벨 2부터는 건반에서 음을 눌러요. 옥타브는 상관없어요.</li>\n        <li><strong>3. 듣기:</strong> 맞히면 음이 울리고 줄이 앞으로 넘어가요. <strong>음 듣기</strong>를 누르면 미리 들을 수 있어요.</li>\n        <li><strong>4. 틀렸을 때:</strong> 정답까지 어떻게 세는지 화면에 보여 줘요. 같은 자리가 나중에 한 번 더 나와요.</li>\n      </ul>\n\n      <h3>네 가지 레벨</h3>\n      <ul class=\"article-steps-list\">\n        <li data-tab-instrument=\"guitar\"><strong>레벨 1, 선과 줄:</strong> 맨 위가 높은 e줄, 맨 아래가 낮은 E줄이에요. 1번 줄이 가장 높아요.</li>\n        <li data-tab-instrument=\"bass\"><strong>레벨 1, 선과 줄:</strong> 맨 위가 높은 G줄, 맨 아래가 낮은 E줄이에요. 1번 줄이 가장 높아요.</li>\n        <li><strong>레벨 2, 3프렛까지의 음:</strong> 개방현에서 위로 세세요. 프렛 하나가 반음이에요.</li>\n        <li><strong>레벨 3, ♯과 ♭이 있는 첫 포지션:</strong> 이제 4프렛까지의 모든 음이 더해져요.</li>\n        <li data-tab-instrument=\"guitar\"><strong>레벨 4, 5–12프렛:</strong> 5프렛은 다음 높은 줄의 개방현과 같은 소리예요. G줄에서는 4프렛이 그래요. 12프렛에서 줄 이름이 처음부터 다시 시작돼요.</li>\n        <li data-tab-instrument=\"bass\"><strong>레벨 4, 5–12프렛:</strong> 5프렛은 다음 높은 줄의 개방현과 같은 소리예요. 12프렛에서 줄 이름이 처음부터 다시 시작돼요.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>소리 없이 연습하기</h4>\n        <p>답 위의 <strong>음표 소리: 켜짐/꺼짐</strong>으로 답한 뒤의 소리를 끌 수 있어요. <strong>듣기만</strong>은 숫자를 차례로 들려주고 정답을 말해 줘요.</p>\n      </div>\n    "},"tablature-ear":{"tagClass":"tag-sage","tag":"안내 • 타브 악보","title":"‘귀로 찾는 타브’는 이렇게 해요","lead":"짧은 프레이즈를 듣고 어느 타브가 맞는지 확인해요. 그러면 인터넷 타브에서도 틀린 숫자를 알아차릴 수 있어요.","sections":"\n      <h3>한 번의 연습은 이렇게 진행돼요</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. 듣기:</strong> <strong>재생</strong>을 누르세요. 타브 세 개가 모두 같은 자리에서 시작해요. <strong>첫 음</strong>은 첫 음만, <strong>프레이즈</strong>는 전부를 다시 들려줘요.</li>\n        <li><strong>2. 비교하기:</strong> 타브가 서로 다른 자리를 찾고, 바로 거기에 귀 기울이세요.</li>\n        <li><strong>3. 답하기:</strong> 맞는 타브를 누르세요. 그러면 프레이즈가 한 번 더 울리고 표시가 함께 움직여요. 누르면 바로 넘어가요.</li>\n        <li><strong>4. 틀렸을 때:</strong> 다른 숫자에 테두리가 생겨요. <strong>고른 답</strong>과 <strong>문제</strong>로 둘을 견주어 들어 보세요. 같은 프레이즈가 나중에 한 번 더 나와요.</li>\n      </ul>\n\n      <h3>네 가지 레벨</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>레벨 1, 위로 아니면 아래로:</strong> 음 서너 개예요. 멜로디가 어디서 올라가고 내려가는지가 중요해요.</li>\n        <li><strong>레벨 2, 프렛까지 정확히:</strong> 음 다섯 개예요. 숫자 하나가 한두 프렛 빗나갔거나 두 음이 바뀌어 있어요.</li>\n        <li><strong>레벨 3, 리듬이 있는 리프:</strong> 조용한 예비 박 네 번과 한 마디예요. 기둥과 꼬리가 어느 음이 짧은지 보여 줘요.</li>\n        <li><strong>레벨 4, 틀린 곳 찾기:</strong> 이제 타브가 하나뿐이고 숫자 하나가 틀렸어요. 다르게 들리는 음을 찾으세요. 첫 음은 언제나 맞아요. 틀린 다음에는 <strong>타브대로</strong>와 <strong>연주대로</strong>를 비교해요.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>너무 빠른가요?</h4>\n        <p>템포를 낮추세요. 함께 흥얼거리면 도움이 돼요. 음을 직접 부르면 다음 음이 더 높은지 낮은지 알아차리기 쉬워요.</p>\n      </div>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>낮은 음을 잘 들으려면</h4>\n        <p>헤드폰을 쓰는 것이 가장 좋아요. 휴대폰 스피커에서는 낮은 베이스음이 작게만 나와요.</p>\n      </div>\n    "},"tablature-symbols":{"tagClass":"tag-lilac","tag":"안내 • 타브 악보","title":"‘타브 기호’는 이렇게 해요","lead":"숫자는 어디를 짚는지, 기호는 어떻게 연주하는지 알려 줘요. 여기서는 인쇄된 모양과 인터넷 타브의 모양을 모두 배워요.","sections":"\n      <h3>한 번의 연습은 이렇게 진행돼요</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. 읽기:</strong> 기호를 보고 뜻을 찾을 때도, 그 반대일 때도 있어요. <strong>힌트</strong>를 누르면 도움말이 나와요.</li>\n        <li><strong>2. 답하기:</strong> 그러면 기호의 이름이 화면에 나오고 소리도 들려요. 미리 보여 주면 둘 다 정답이 드러나거든요.</li>\n        <li><strong>3. 틀렸을 때:</strong> 고른 답이 어느 기호의 것인지 알려 주고, 한 번 더 해 볼 수 있어요. 둘 다 나중에 다시 나와요.</li>\n      </ul>\n\n      <h3>레벨 1: 기본 기호</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>개방현</strong> <code>0</code>: 줄을 누르지 않고 연주해요.</li>\n        <li><strong>뮤트</strong> <code>x</code>: 왼손을 줄에 대기만 해요. 뚜렷한 음 없이 틱 소리가 나요.</li>\n        <li><strong>위아래로 쌓인 숫자:</strong> 모든 음을 동시에 쳐요.</li>\n        <li><strong>해머링 온</strong> <code>5h7</code>: 첫 음만 쳐요. 둘째 음은 왼손 손가락으로 줄을 때려서 내요.</li>\n        <li><strong>풀링 오프</strong> <code>7p5</code>: 손가락을 떼면서 당기면 낮은 음이 울려요.</li>\n        <li><strong>슬라이드</strong> <code>5/7</code>, <code>7&#92;5</code>: 손가락이 줄 위에서 다음 숫자로 위나 아래로 미끄러져요.</li>\n        <li><strong>벤딩</strong> <code>7b8</code>: 음이 올라갈 때까지 줄을 옆으로 밀어요.</li>\n        <li><strong>비브라토</strong> <code>7~</code>: 왼손 손가락이 줄을 살짝 흔들어서 음이 떨려요.</li>\n      </ul>\n\n      <h3>레벨 2: 더 많은 기호</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>반음 벤딩</strong> <code>7b8</code>: 화살표에 ½이 있어요. 프렛 하나만큼, 반음 올려요.</li>\n        <li><strong>온음 벤딩</strong> <code>7b9</code>: 화살표에 ‘full’이 있어요. 프렛 두 개만큼, 온음 올려요.</li>\n        <li><strong>벤딩과 릴리스</strong> <code>7b9r7</code>: 밀어 올렸다가 줄을 다시 되돌려요.</li>\n        <li><strong>팜 뮤트</strong> <code>PM---</code>: 손날을 브리지 쪽 줄에 가볍게 대요. 짧고 먹먹한 소리가 나요. 점선은 얼마나 오래 하는지 보여 줘요.</li>\n        <li><strong>렛 링</strong> <code>let ring---</code>: 음을 계속 울리게 두어 서로 겹쳐요.</li>\n        <li><strong>하모닉스</strong> <code>&lt;12&gt;</code>: 프렛 쇠막대 바로 위에서 줄에 손을 대기만 하고 누르지 않아요. 종처럼 맑은 소리가 나요.</li>\n        <li><strong>태핑</strong> <code>12t</code>: 오른손 손가락으로 프렛을 때려요.</li>\n        <li><strong>트릴</strong> <code>5tr7</code>: 두 음을 빠르게 번갈아 내요.</li>\n        <li><strong>다운 스트로크</strong> <code>d</code>: 아래로, 바닥 쪽으로 쳐요. 인쇄된 기호는 네모나고 아래가 열려 있어요.</li>\n        <li><strong>업 스트로크</strong> <code>u</code>: 위로 쳐요. 인쇄된 기호는 V처럼 생겼어요.</li>\n        <li><strong>괄호 속 숫자</strong> <code>(5)</code>: 음이 계속 울리기만 하거나 여리게 연주해요. 어느 쪽인지는 기호 설명에 적혀 있어요.</li>\n      </ul>\n\n      <h3>레벨 3: 귀로 듣기</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>듣기:</strong> 답은 모두 같은 프렛에서 시작해요. 잘 듣고 맞는 기호를 고르세요.</li>\n        <li><strong>위로:</strong> 해머링 온에서는 둘째 음이 다시 치지 않고 뛰어오르고, 슬라이드에서는 프렛을 하나씩 미끄러지고, 벤딩에서는 계단 없이 올라가요.</li>\n        <li><strong>아래로:</strong> 두 번째로 뜯는 소리가 들리나요? 그러면 두 번 친 거예요. 풀링 오프에서는 음이 바로 아래로 뛰어요. 슬라이드에서는 사이의 프렛이 잠깐 들려요.</li>\n        <li><strong>한 음:</strong> 그대로 머무나요, 떨리나요, 아니면 프렛 한두 개만큼 올라가나요?</li>\n        <li><strong>비교하기:</strong> 틀린 다음에는 <strong>고른 답</strong>과 <strong>문제</strong>로 두 소리를 재생해요.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>정해진 표준은 없어요</h4>\n        <p>타브는 통일되어 있지 않아요. 같은 기호가 다르게 생겼거나 다른 뜻일 수 있어요. 맨 앞이나 끝에 기호 설명이 있을 때가 많고, 그 설명을 따르면 돼요.</p>\n      </div>\n    "},"tablature-chords":{"tagClass":"tag-lilac","tag":"안내 • 타브 악보","title":"‘타브 속 코드’는 이렇게 해요","lead":"코드는 타브에서 숫자로 된 그림이에요. 숫자를 하나씩 읽지 않고 그림을 한눈에 알아보는 법을 배워요.","sections":"\n      <h3>한 번의 연습은 이렇게 진행돼요</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. 보기:</strong> 위아래로 쌓인 숫자는 함께, 나란히 있는 숫자는 차례로 쳐요. 숫자가 없는 선의 줄은 울리지 않아요.</li>\n        <li><strong>2. 원하면 듣기:</strong> <strong>코드 듣기</strong>가 코드를 들려줘요. 메이저인지 마이너인지도 들을 수 있어요.</li>\n        <li><strong>3. 답하기:</strong> 맞는 이름을 누르세요. 그러면 코드의 음이 화면에 나와요.</li>\n        <li><strong>4. 틀렸을 때:</strong> 고른 코드라면 어떻게 보였을지 화면에 알려 줘요. <strong>고른 답</strong>과 <strong>문제</strong>로 두 소리를 견주어 들어 보세요.</li>\n      </ul>\n\n      <h3>네 가지 레벨</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>레벨 1, 오픈 코드:</strong> 개방현이 있는 코드 여덟 개예요. 먼저 함께, 그다음 한 음씩 나와요.</li>\n        <li><strong>레벨 2, 7 코드:</strong> 7음이 있는 오픈 코드 여덟 개예요. 7음이 소리에 긴장을 줘요.</li>\n        <li><strong>레벨 3, 펼쳐서:</strong> 레벨 1과 2의 코드가 핑거링 패턴으로 나와요. 머릿속에서 숫자를 다시 하나의 코드로 모아 보세요.</li>\n        <li><strong>레벨 4, 바레와 파워 코드:</strong> 여기서는 손 모양을 옮길 수 있고 이름도 함께 바뀌어요. 파워 코드에는 근음과 5음만 있어서 메이저도 마이너도 아니에요.</li>\n      </ul>\n\n      <h3>이런 점을 살펴보세요</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>맨 아래 숫자:</strong> 이 연습의 모든 코드에서 가장 낮은 음이 근음이에요.</li>\n        <li><strong>같은 숫자, 다른 줄:</strong> E와 Am은 숫자 그림이 거의 같아요. Am은 한 선 위에 있어요.</li>\n        <li><strong>메이저 아니면 마이너:</strong> 숫자 딱 하나, 프렛 하나 차이예요.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>코드 하나, 여러 가지 폼</h4>\n        <p>코드마다 짚을 수 있는 자리가 여러 군데 있어요. 레벨 1~3에서는 언제나 같은 폼이, 레벨 4에서는 몇몇 코드가 두 자리에서 나와요. 다른 폼은 ‘도구’의 지판에서 찾을 수 있어요.</p>\n      </div>\n    "},"tablature-place":{"tagClass":"tag-lilac","tag":"안내 • 타브 악보","title":"‘운지 놓기’는 이렇게 해요","lead":"여기서는 직접 놓아요. 음이나 코드를 읽고 지판에서 줄과 프렛을 눌러요.","sections":"\n      <h3>한 번의 연습은 이렇게 진행돼요</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. 읽기:</strong> 화면에 음이나 코드 이름이 나와요. 지판은 타브처럼 높은 줄이 위에 있어요.</li>\n        <li><strong>2. 놓기:</strong> 줄과 프렛을 누르세요. 누를 때마다 음이 울려요. 코드에서는 한 번 더 누르면 <strong>X</strong>가 돼요. 그 줄은 치지 않는다는 뜻이에요. 세 번째 누르면 다시 비워져요. 같은 줄의 다른 프렛을 누르면 손가락이 옮겨 가요.</li>\n        <li><strong>3. 채점:</strong> 음 하나는 바로 채점해요. 코드는 다 놓은 다음 <strong>확인</strong>을 누르세요.</li>\n        <li><strong>4. 틀렸을 때:</strong> 맞지 않는 곳만 표시해요. <strong>문제</strong>를 누르면 코드가 어떻게 울려야 하는지 들을 수 있어요. <strong>다음</strong>을 누르면 정답이 나와요.</li>\n      </ul>\n\n      <h3>다섯 가지 레벨</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>레벨 1, 음 하나:</strong> 4프렛까지의 ♯이나 ♭이 없는 음이에요. 맞는 자리 하나면 되고, 나머지 자리는 나중에 동그라미로 보여 줘요.</li>\n        <li><strong>레벨 2, 모든 자리:</strong> 12프렛까지 나눈 구간에서 열두 음 모두가 나와요. 그 음이 있는 자리를 모두 찾아요.</li>\n        <li><strong>레벨 3, 오픈 코드:</strong> 개방현이 있는 코드 여덟 개.</li>\n        <li><strong>레벨 4, 7 코드:</strong> 7음이 있는 오픈 코드 여덟 개.</li>\n        <li><strong>레벨 5, 바레와 파워 코드:</strong> 9프렛까지 옮길 수 있는 폼, 개방현 없음.</li>\n      </ul>\n      <p>레벨 1과 2는 베이스에도 있고, 코드 레벨은 기타에만 있어요.</p>\n\n      <h3>이런 폼이면 정답이에요</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>코드톤만:</strong> 다른 음이 섞이지 않고 빠진 음도 없어요. 7 코드에서는 흔히 쓰는 C7처럼 5음이 없어도 돼요.</li>\n        <li><strong>근음이 맨 아래:</strong> 가장 낮은 음이 근음이에요.</li>\n        <li><strong>연주할 수 있게:</strong> 손가락 네 개로 충분해요. 가장 유명한 폼이 아니어도 되고, 줄 세 개로 충분할 때도 많아요.</li>\n        <li><strong>치지 않는 줄:</strong> X가 있는 줄과 건드리지 않은 줄은 똑같이 봐요. 둘 다 울리지 않아요. X는 생각을 정리하는 데 도움이 될 뿐 꼭 넣지 않아도 돼요. 함께 울리는 개방현에는 0을 놓아요.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>키보드로</h4>\n        <p>화살표 키로 지판 위를 움직이고, Enter나 스페이스 바로 칸을 누르고, Del로 줄을 비워요. 키보드 단축키가 켜져 있으면 숫자를 눌러 지금 줄의 프렛을 바로 놓을 수 있어요.</p>\n      </div>\n    "},"tablature-dictation":{"tagClass":"tag-lilac","tag":"안내 • 타브 악보","title":"‘타브 받아쓰기’는 이렇게 해요","lead":"짧은 프레이즈를 듣고 한 음씩 타브로 적어요. 좋아하는 노래를 귀로 딸 때 필요한 힘을 길러요.","sections":"\n      <h3>한 번의 연습은 이렇게 진행돼요</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. 듣기:</strong> 프레이즈가 바로 울려요. <strong>프레이즈 듣기</strong>로 원하는 만큼 다시 들을 수 있어요. 타브에서 표시가 함께 움직이며 지금 울리는 음을 보여 줘요.</li>\n        <li><strong>2. 적기:</strong> 지판에서 줄과 프렛을 누르세요. 음이 울리고, 타브의 표시된 자리에 숫자가 적히고, 다음 자리로 넘어가요.</li>\n        <li><strong>3. 비교하기:</strong> <strong>적은 타브</strong>는 지금까지 적은 것을 들려줘요. 타브의 자리를 누르면 듣고 고칠 수 있어요. 지우기 버튼으로 음을 다시 지워요.</li>\n        <li><strong>4. 확인하기:</strong> <strong>확인</strong>을 눌러야 채점해요. 맞은 것에는 체크 표시가 붙고 그대로 남아요. 처음으로 틀린 음은 너무 높은지 낮은지 알려 줘요.</li>\n      </ul>\n      <p><strong>다음</strong>을 누르면 정답이 나오고 타브 전체가 보여요.</p>\n\n      <h3>네 가지 레벨</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>레벨 1, 짧은 프레이즈:</strong> 음 서너 개예요. 첫 음은 벌써 적혀 있어요.</li>\n        <li><strong>레벨 2, 음 다섯 개:</strong> 작은 멜로디예요. 첫 음은 벌써 적혀 있어요.</li>\n        <li><strong>레벨 3, 리프:</strong> 한 마디예요. 리듬은 선 아래에 적혀 있고 음을 찾아요. 조용한 4분음표 네 번이 예비 박이에요.</li>\n        <li><strong>레벨 4, 첫 음 없이:</strong> 첫 음까지 직접 찾는 멜로디와 리프예요.</li>\n      </ul>\n\n      <h3>이런 음이면 정답이에요</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>소리가 정해요:</strong> 많은 음이 여러 줄에 있어요. 똑같은 높이로 울리는 자리는 모두 맞아요.</li>\n        <li><strong>보이는 구간이 도와줘요:</strong> 프레이즈의 음은 모두 화면에 보이는 다섯 프렛 안에 있어요.</li>\n        <li><strong>첫 시도로 채점해요:</strong> 그다음에는 편하게 고쳐도 돼요.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>베이스를 연주한다면</h4>\n        <p>헤드폰을 쓰는 것이 가장 좋아요. 휴대폰 스피커에서는 낮은 베이스음이 작게만 나와요.</p>\n      </div>\n\n      <div class=\"article-highlight-box\">\n        <h4>키보드로</h4>\n        <p>화살표 키로 지판 위를 움직이고, Enter나 스페이스 바로 음을 적고, Del로 지워요. 키보드 단축키가 켜져 있으면 숫자를 눌러 지금 줄의 프렛을 바로 적을 수 있어요.</p>\n      </div>\n    "}};
const RHYTHM_INSTRUMENTS_DATA_KO = [{"category":"drumset","tag":"드럼 세트 • 저음의 바탕","tagClass":"tag-peach","name":"베이스드럼 / 킥","role":"무게 중심과 압력 (저음 약 50–120 Hz)","earTip":"센박에서 가슴을 깊고 건조하게 울려요. 베이스와 함께 바탕을 이뤄요.","desc":"드럼 세트에서 가장 큰 북이고 발 페달로 연주해요. 센박(주로 1박과 3박, 또는 댄스/하우스에서 네 박 모두 울리는 포 온 더 플로어)을 단단히 잡아 주고, 베이스와 함께 바탕을 이뤄요.","rhythmKey":"inst-kick","btnLabel":"킥의 바탕 듣기"},{"category":"drumset","tag":"드럼 세트 • 백비트","tagClass":"tag-peach","name":"스네어 드럼","role":"2박과 4박의 또렷한 강세","earTip":"주파수 한가운데에서 짧게 채찍처럼 터지는 소리예요. 거의 모든 팝과 록 비트를 붙들어 줘요.","desc":"아래쪽 막 밑에 팽팽한 금속 울림줄(스네어)이 있어요. 치면 날카롭고 또렷한 잡음이 나서 팝과 록의 백비트, 여린 고스트 노트, 빠른 롤에 딱 맞아요.","rhythmKey":"inst-snare","btnLabel":"스네어 치기와 롤 듣기"},{"category":"drumset","tag":"드럼 세트 • 심벌","tagClass":"tag-peach","name":"하이햇과 심벌 (라이드 / 크래시)","role":"가장 잘게 나눈 박과 단락의 구분","earTip":"소리의 맨 위에서 은빛으로 밝게 칙 하는 소리예요. 닫으면 짧고 정확하고, 열면 넓게 쏴 하고 퍼져요.","desc":"페달로 맞물리는 심벌 두 장(하이햇)이 8분음표나 16분음표를 쉬지 않고 세어요. 큰 라이드 심벌은 탄력 있는 재즈의 박을 맡을 때가 많고, 크래시 심벌은 새 후렴의 시작을 극적으로 알려요.","rhythmKey":"inst-hat","btnLabel":"하이햇의 박 듣기"},{"category":"drumset","tag":"드럼 세트 • 가락 있는 필인","tagClass":"tag-peach","name":"탐 (랙 탐과 플로어 탐)","role":"넘어가는 부분, 필인, 구르는 소리","earTip":"찰찰거림 없이 둥글고 속이 빈 북소리가 높은 음에서 낮은 음으로 계단처럼 내려가요.","desc":"크기와 높이가 서로 다르고 울림줄이 없는 북들이에요. 후렴 앞에서 넘어갈 때 높은 음에서 낮은 음으로 따뜻하게 떨어지는 소리를 내요.","rhythmKey":"inst-toms","btnLabel":"탐 필인 듣기"},{"category":"world","tag":"손으로 치는 타악기 • 만능","tagClass":"tag-lilac","name":"카혼 (상자 북)","role":"어쿠스틱 공연용 작은 드럼 세트","earTip":"따뜻한 나무 베이스 소리(가운데)와 건조한 나무 스네어 소리(위쪽 가장자리)가 번갈아 나와요.","desc":"페루에서 온, 위에 앉아서 치는 나무 상자예요. 가운데를 치면 킥처럼 깊은 저음이 나고, 위쪽 가장자리를 치면 안에 든 줄이나 울림줄이 스네어처럼 찰찰거려요.","rhythmKey":"inst-cajon","btnLabel":"카혼 그루브 듣기"},{"category":"world","tag":"손으로 치는 타악기 • 라틴과 팝","tagClass":"tag-lilac","name":"콩가와 봉고","role":"굴러가는 그루브와 장식","earTip":"손바닥에서 나오는 따뜻하고 음높이가 또렷한 한 쌍의 소리예요. 금속 같지 않고 자연스럽게 굴러가요.","desc":"아프로쿠반 음악에서 온, 짝을 이루어 치는 손북이에요. 키가 큰 콩가는 따뜻하게 노래하는 툼바오 패턴을 맡고, 작은 봉고는 그 위에 날카롭고 높은 강세를 얹어요.","rhythmKey":"inst-conga","btnLabel":"콩가 툼바오 듣기"},{"category":"world","tag":"손북과 오케스트라 타악기","tagClass":"tag-lilac","name":"젬베, 다르부카, 팀파니","role":"속삭임부터 오케스트라의 천둥까지","earTip":"채찍 같은 고음과 꽉 찬 저음의 울림이 나란히 있어요. 팀파니에서는 뚜렷한 음높이까지 들려요.","desc":"서아프리카의 젬베 같은 잔 모양 북은 아주 깊은 베이스와 채찍 같은 슬랩을 함께 지녀요. 교향악단에서는 조율할 수 있는 팀파니가 리듬에 또렷한 음높이를 더해 줘요.","rhythmKey":"inst-djembe-timpani","btnLabel":"젬베와 팀파니 듣기"},{"category":"world","tag":"건반 타악기 • 가락 타악기","tagClass":"tag-lilac","name":"마림바, 실로폰, 비브라폰, 글로켄슈필","role":"리듬에 온전한 가락과 화음까지","earTip":"마림바는 따뜻하고 짧은 나무 소리가 나요. 비브라폰은 모터로 일렁이는 트레몰로와 함께 금속이 부드럽게 반짝여요.","desc":"건반처럼 늘어놓은 나무나 금속 판이고, 대개 아래에 울림관이 있어요(글로켄슈필에는 없어요). <strong>마림바</strong>(낮고 따뜻함)와 <strong>실로폰</strong>(밝고 건조함)은 단단한 나무로, <strong>비브라폰</strong>(페달과 모터 트레몰로가 있고 재즈에서 인기)과 <strong>글로켄슈필</strong>은 금속으로 만들어요.","demos":[{"label":"마림바 (나무 아르페지오)","style":"marimba","notes":"C4,E4,G4,B4,C5,G4,E4,C4","dur":0.55,"step":155,"articulation":"arpeggio"},{"label":"비브라폰 (재즈의 반짝임)","style":"vibraphone","notes":"F4,A4,C5,E5,G5","dur":1.55,"step":170,"articulation":"arpeggio"}]},{"category":"small","tag":"박을 지키는 악기 • 나무","tagClass":"tag-sage","name":"클라베와 우드블록","role":"나침반처럼 또렷한 클릭","earTip":"울림 없이 아주 건조하고 높은 나무 클릭이에요. 큰 관악기 소리도 뚫고 나와요.","desc":"단단한 나무 막대 두 개를 맞부딪쳐요. 아주 작지만 밝은 클릭이 꽉 찬 빅 밴드도 뚫고 나와요. 살사와 라틴 음악에서는 유명한 3–2 손 클라베가 곡 전체의 뼈대예요.","rhythmKey":"inst-clave","btnLabel":"3–2 손 클라베 듣기"},{"category":"small","tag":"작은 타악기 • 흐름","tagClass":"tag-sage","name":"셰이커, 마라카스, 탬버린","role":"움직임, 빠르기, 촘촘한 바탕","earTip":"고음에서 고르고 고운 알갱이처럼 사각거려요. 박을 힘들이지 않고 계속 움직이게 해요.","desc":"모래나 알갱이를 넣은 셰이커와, 테에 징글이 달린 탬버린은 끊이지 않는 16분음표 물결을 만들어요. 베이스드럼과 스네어 사이를 채우고, 느린 곡에도 바로 앞으로 나아가는 힘을 줘요.","rhythmKey":"inst-shaker","btnLabel":"셰이커의 바탕 듣기"},{"category":"small","tag":"작은 타악기 • 금속","tagClass":"tag-sage","name":"카우벨, 아고고, 트라이앵글","role":"인상적인 엇박과 반짝이는 한 점","earTip":"살짝 막힌 듯 밝은 금속 소리이고 고유한 울림이 뚜렷해요. 바로 골라 들을 수 있어요.","desc":"잘 뚫고 나오는 밝은 금속 악기예요. 펑크, 디스코, 라틴 리프로 유명하고, 아고고 벨은 두 음으로 묻고 답해요.","rhythmKey":"inst-cowbell","btnLabel":"카우벨 리프 듣기"},{"category":"small","tag":"놓치지 마세요!","tagClass":"tag-sage","name":"일렉트릭 베이스, 더블베이스, 리듬 기타","role":"리듬과 화성을 잇는 다리","earTip":"낮은 베이스음이 킥 드럼에 딱 맞아떨어지고, 2박과 4박의 짧은 기타 코드는 두 번째 스네어처럼 들려요.","desc":"리듬은 북에서만 나오지 않아요! 거의 모든 밴드에서 베이스와 킥 드럼은 하나로 붙은 짝이에요. ‘리듬 섹션’의 심장이지요. 기타나 클라비넷의 짧게 끊은 코드는 음높이가 있는 타악기처럼 들릴 때가 많아요.","ensembleKey":"ens-rhythm-section","btnLabel":"함께 연주하는 리듬 섹션 듣기"}];
const INSTRUMENT_MODULES_DATA_KO = {"strings":{"title":"찰현악기","subtitle":"활의 음향, 현악기 가족, 음역, 연주법","intro":{"tag":"물리와 구조","tagClass":"tag-peach","chip":"헬름홀츠 진동","heading":"현악기 소리는 어떻게 생길까요?","body":"말총으로 만든 활에 <em>로진</em>(송진)을 발라요. 그러면 활을 그을 때 붙었다 미끄러지는 아주 작은 되풀이가 생겨요. 활이 줄을 잠깐 끌고 가면 줄은 미끄러져 돌아오고, 다시 붙잡혀요. 1초에 수백 번이나요. 나무 <em>브리지</em>가 이 진동을 속이 빈 울림통의 가문비나무 앞판에 전하고, 안에서는 울림기둥과 베이스 바가 현악기다운 소리를 만들어요. 바이올린, 비올라, 첼로, 더블베이스에는 프렛이 없어서 음높이를 끊김 없이 자유롭고 순정하게 맞출 수 있어요."},"items":[{"name":"바이올린","tag":"현악기의 소프라노","tagClass":"tag-peach","range":"G3 – A7","tuning":"5도 조율: G3 – D4 – A4 – E5","role":"주선율, 화려함, 뛰어난 기교","earTip":"현악기 가운데 가장 높은 음역에서 빛나고 노래하듯 민첩해요. 빠른 패시지도 깃털처럼 가볍게 반응해요.","desc":"가족 가운데 가장 높고 날렵한 악기예요. 교향악단에서는 제1바이올린(높은 음역에서 선율을 맡을 때가 많아요)과 제2바이올린(둘째 성부, 화성의 가운데)으로 나뉘어요. 가벼워서 빠른 패시지에도 순식간에 반응해요.","demos":[{"label":"활로 켠 바이올린 (레가토)","style":"violin","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":310,"articulation":"legato"},{"label":"손가락으로 뜯은 바이올린 (피치카토)","style":"pizzicato","notes":"G4,B4,D5,G5,D5,B4","dur":0.45,"step":210}]},{"name":"비올라","tag":"현악기의 알토","tagClass":"tag-sage","range":"C3 – E6","tuning":"5도 조율: C3 – G3 – D4 – A4","role":"화성의 중심과 어두운 대선율","earTip":"바이올린보다 부드럽고 벨벳 같으며 살짝 가라앉은 듯 쓸쓸해요. 가운데를 따뜻하게 이어 줘요.","desc":"바이올린보다 완전5도 낮게 조율하고, 전통적으로 <em>알토표</em>에 적어요. 몸통은 낮은 음에 음향적으로 이상적인 크기보다 사실 조금 작아요. 바로 그 점이 살짝 가려진 듯 벨벳 같고 쓸쓸하면서 따뜻한 비올라의 소리를 만들어요.","demos":[{"label":"비올라 (벨벳 같은 레가토)","style":"viola","notes":"C3,E3,G3,A3,G3,D4","dur":1,"step":350,"articulation":"legato"}]},{"name":"첼로","tag":"테너와 바리톤","tagClass":"tag-lilac","range":"C2 – A5","tuning":"5도 조율: C2 – G2 – D3 – A3","role":"따뜻한 바탕과 노래하는 독주 선율","earTip":"사람의 노랫소리에 놀랄 만큼 가까워요. 낮은 음은 깊고 거칠게 울리고, 높은 음은 따뜻하고 열정적이에요.","desc":"비올라보다 꼭 한 옥타브 낮고, 사람의 음역에 아주 가까워요. 낮은 음에서는 깊고 풍부하게 울리고, 가장 높은 A줄에서는 테너나 바리톤처럼 열정적인 독주 선율을 노래해요.","demos":[{"label":"첼로 칸틸레나 (레가토)","style":"cello","notes":"C2,G2,E3,D3,C3,G3","dur":1.05,"step":370,"articulation":"legato"}]},{"name":"더블베이스 (콘트라베이스)","tag":"저음의 바탕","tagClass":"tag-peach","range":"E1 (저음 확장 시 C1) – G4 (실음)","tuning":"4도 조율: E1 – A1 – D2 – G2","role":"오케스트라의 토대와 재즈 워킹 베이스","earTip":"활로 켜면 깊고 묵직하게 우르릉거리고, 재즈 워킹 베이스로 뜯으면 둥글고 나무 같은 맥박이 돼요.","desc":"왼손이 짚는 간격이 넓어서 대개 5도가 아니라 <em>4도로</em> 조율하고, 악보보다 <strong>한 옥타브 낮게</strong> 울려요. 오케스트라에서는 주로 활로 낮은 근음을 받치고, 재즈와 어쿠스틱 팝에서는 손가락으로 뜯는 피치카토(워킹 베이스)가 중심이에요.","demos":[{"label":"더블베이스 아르코 (오케스트라)","style":"contrabass","notes":"E1,A1,D2,G2","dur":1.05,"step":420,"articulation":"legato"},{"label":"재즈 워킹 베이스 (피치카토)","style":"pizzicato","notes":"C2,E2,G2,A2,Bb2,A2,G2,E2","dur":0.42,"step":270}]},{"name":"비올라 다 감바, 하르당에르 피들, 전자 바이올린","tag":"고악기, 민속 악기, 전자 악기","tagClass":"tag-sage","range":"A1 – A7 (악기에 따라 다름)","tuning":"감바: 6~7줄, 프렛 있음 • 전자 바이올린: 바이올린과 같음","role":"고음악, 북유럽 민속 음악, 무대의 록과 팝","earTip":"감바는 은은하고 친밀하며 여려요. 하르당에르 피들의 공명현은 반짝이는 여운을 구름처럼 만들고, 전자 바이올린은 일렉트릭 기타처럼 이펙트를 쓸 수 있어요.","desc":"오늘날의 바이올린 가족이 나오기 전, 르네상스와 바로크 음악에서는 거트현 6~7줄과 프렛이 있는 <em>감바</em>가 중심이었어요. 노르웨이의 <em>하르당에르 피들</em>은 함께 울리는 공명현으로 소리를 풍성하게 해요. 오늘날의 <em>전자 바이올린</em>과 <em>전자 첼로</em>는 울림통 대신 픽업을 쓰고 리버브, 딜레이, 디스토션을 더해요.","demos":[{"label":"신비로운 하모닉스 듣기","style":"strings-harmonics","notes":"E5,B5,E6","dur":1.25,"step":440,"articulation":"legato"}]}],"extraBox":{"heading":"현악기의 중요한 연주법을 귀로 비교하기","facts":[{"title":"아르코와 피치카토","text":"<em>아르코</em>는 보통처럼 활로 켜는 것이에요(길게 이어지는 음). <em>피치카토</em>는 손가락으로 뜯는 것이에요(짧고 타악기처럼 둥근 음)."},{"title":"스피카토와 마르텔레","text":"스피카토는 활이 줄에서 튀어 올라 가볍고 구슬처럼 빠른 음형에 어울리고, 마르텔레는 망치로 치듯 활을 날카롭게 강조해요."},{"title":"트레몰로와 술 폰티첼로","text":"활을 아주 빠르게 오가면 아른거리는 긴장이 생겨요(영화 음악). 브리지 바로 옆에서 켜면(<em>술 폰티첼로</em>) 배음이 많아 유리 같고 으스스한 소리가 나요."},{"title":"하모닉스와 콘 소르디노","text":"진동의 마디(줄의 절반이나 3분의 1)에 손가락을 살짝 대면 맑고 신비로운 배음만 남아요. 브리지에 약음기(<em>소르디노</em>)를 끼우면 소리가 비단처럼 은은해져요."}],"demos":[{"label":"아르코 (활로 켜기)","style":"violin","notes":"D4,F#4,A4,D5","dur":0.9,"step":300,"articulation":"legato"},{"label":"스피카토 (튀는 활)","style":"violin","notes":"D4,F#4,A4,D5,A4,F#4","dur":0.4,"step":190,"articulation":"staccato"},{"label":"트레몰로 (긴장감)","style":"strings","notes":"D4,F4,A4","dur":1.6,"step":0,"articulation":"tremolo"},{"label":"콘 소르디노 (약음기)","style":"strings-sordino","notes":"D4,F#4,A4,D5","dur":0.95,"step":320,"articulation":"legato"}]}},"woodwinds":{"title":"목관악기","subtitle":"에어 리드, 홑리드와 겹리드, 음색, 색소폰","intro":{"tag":"공기 기둥의 음향","tagClass":"tag-sage","chip":"소리 내는 원리 3가지","heading":"금속으로 만든 색소폰이 왜 목관악기일까요?","body":"오늘날 목관악기인지 가르는 기준은 재료가 아니에요(플루트는 대개 은이나 금, 색소폰은 황동으로 만들어요). <strong>소리를 내는 방법과 음구멍을 쓰는 연주 방식</strong>이 기준이에요. 공기 줄기가 날카로운 모서리에 부딪혀 갈라지거나(플루트류), 갈대로 만든 탄력 있는 리드 한 장이나 두 장이 관 안의 공기 기둥을 떨리게 해요."},"items":[{"name":"플루트와 피콜로","tag":"에어 리드 (리드 없음)","tagClass":"tag-peach","range":"C4 – D7 (피콜로 D5 – C8)","tuning":"C조, 실음대로 (피콜로는 한 옥타브 위)","role":"은빛 위 성부, 트릴, 새소리","earTip":"살짝 숨결이 섞인 가볍고 맑은 은빛 소리이고 날카로운 잡음이 거의 없어요. 어떤 리드 악기보다 맑아요.","desc":"숨이 취구의 모서리에 부딪혀 안팎으로 진동해요. 플루트는 낮은 음역에서 숨결이 섞여 부드럽고 어둡고, 셋째 옥타브에서는 눈부시고 날카로워요. 아주 작은 피콜로는 오케스트라 전체에서 가장 높은 악기일 때가 많아요.","demos":[{"label":"플루트 (서정적인 레가토)","style":"flute","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":290,"articulation":"legato"}]},{"name":"리코더와 팬플루트","tag":"블록 플루트와 관을 엮은 플루트","tagClass":"tag-sage","range":"F3 – D7 (베이스~소프라노 리코더, 실음)","tuning":"대개 C조 (소프라노/테너) 또는 F조 (알토/베이스)","role":"바로크 실내악, 민속 음악, 첫 악기","earTip":"비브라토 없이 곧고 맑은 나무 소리예요. 플루트보다 또렷하고, 첫소리에 가벼운 숨소리가 있어요.","desc":"<em>리코더</em>는 취구 안에 박힌 나무 블록이 숨을 날카로운 모서리(라비움)로 바로 보내요. 리코더 가족은 아주 작은 소프라니노부터 사람 키만 한 서브베이스까지 있어요. <em>팬플루트</em>는 음마다 길이가 다른 관이 따로 있어요.","demos":[{"label":"리코더 (맑은 나무 소리)","style":"recorder","notes":"C5,D5,E5,G5,E5,C5","dur":0.85,"step":260,"articulation":"legato"}]},{"name":"오보에와 잉글리시 호른","tag":"겹리드 (원뿔형 관)","tagClass":"tag-lilac","range":"B♭3 – A6 (잉글리시 호른 F조: 실음 E3 – C6)","tuning":"오보에 C조 • 조율음 A4","role":"조율음을 주는 악기, 표정 풍부한 독주 선율","earTip":"초점이 또렷하고 살짝 콧소리 섞인, 마음을 파고드는 소리라 바로 알 수 있어요. 가늘지만 오케스트라 전체를 뚫고 나와요.","desc":"서로 묶은 작은 갈대 조각 두 장이 좁은 원뿔형 나무 관에서 맞부딪치며 떨려요. 그래서 배음이 아주 많고 살짝 콧소리 섞인 파고드는 음색이 나요. 소리가 이렇게 잘 들리고 그 자리에서 음높이를 바꾸기가 어려워서, 오케스트라 전체가 <strong>오보에의 A4</strong>에 맞춰 조율해요. 잉글리시 호른은 알토 음역의 큰언니 같은 악기로, 서양배 모양의 벨을 지니고 애잔한 독주를 맡아요.","demos":[{"label":"오보에 (겹리드 레가토)","style":"oboe","notes":"A4,C5,E5,D5,C5,A4","dur":0.95,"step":330,"articulation":"legato"}]},{"name":"클라리넷과 베이스 클라리넷","tag":"홑리드 (원통형 관)","tagClass":"tag-sage","range":"D3 – B♭6 (실음, 베이스 클라리넷은 B♭1까지)","tuning":"대개 B♭조 또는 A조 (이조악기)","role":"벨벳 같은 저음부터 화려한 재즈와 클레즈머까지","earTip":"낮은 음은 벨벳처럼 속이 빈 듯하고 나무 같아요(거의 홀수 배음뿐이에요). 높은 음은 맑고 둥글고 민첩해요.","desc":"리드 한 장이 단단한 마우스피스에 맞대고 원통형 관 위에서 떨려요. 음향에 특별한 점이 있어요. 한쪽이 막힌 관처럼 움직여요! 그래서 어둡고 따뜻한 <em>샬뤼모 음역</em>에서는 거의 홀수 배음만 울리고, 오버블로잉을 하면 옥타브가 아니라 단번에 <strong>완전12도</strong>(옥타브 + 5도) 위로 뛰어요.","demos":[{"label":"클라리넷 (샬뤼모 → 밝은 음역)","style":"clarinet","notes":"D3,F3,A3,C4,E4,A4","dur":0.95,"step":300,"articulation":"legato"}]},{"name":"바순과 콘트라바순","tag":"겹리드 (베이스)","tagClass":"tag-peach","range":"B♭1 – E5 (콘트라바순은 B♭0부터)","tuning":"C조, 실음대로 (접힌 관)","role":"메마른 스타카토 베이스와 노래하는 테너","earTip":"짧게 끊으면 건조하고 또렷하며 장난스럽고, 이으면 쓸쓸한 바리톤처럼 따뜻한 나무 소리가 나요.","desc":"거의 2.6 m나 되는 원뿔형 관을 U자로 접어 손에 잡히는 크기로 만들었어요. 낮게 끊으면 메마르고 익살스러운 스타카토가 나고, 가운데 음역에서 이으면 사람의 바리톤처럼 따뜻하게 노래해요. 콘트라바순은 악보보다 한 옥타브 낮게 울리고 B♭0까지 내려가요.","demos":[{"label":"바순 스타카토 (건조하게)","style":"bassoon","notes":"Bb1,F2,Bb2,D3,F3,D3","dur":0.5,"step":240,"articulation":"staccato"},{"label":"바순 레가토 (테너)","style":"bassoon","notes":"F2,A2,C3,D3,C3","dur":0.95,"step":340,"articulation":"legato"}]},{"name":"색소폰 가족 (소프라노, 알토, 테너, 바리톤)","tag":"목관악기의 현대적인 다리","tagClass":"tag-lilac","range":"종류에 따라 약 D♭2~E♭6 (실음)","tuning":"대개 E♭조 (알토/바리톤) 또는 B♭조 (소프라노/테너)","role":"재즈, 빅 밴드, 펑크, 소울, 팝 솔로","earTip":"클라리넷보다 따뜻하고 힘 있고, 오보에보다 둥글어요. 노래하는 듯한 특유의 거친 맛이 있어요.","desc":"1840년 무렵 아돌프 삭스가 두 세계를 합쳐 만들었어요. 클라리넷의 홑리드와 넓은 원뿔형 황동 몸통이 만났어요. 그래서 오버블로잉을 하면 보통대로 옥타브 위로 가고, 금관의 힘과 목관의 민첩함을 함께 지니며, 숨결 같은 서브톤부터 울부짖는 그라울까지 소리를 자유롭게 바꿀 수 있어요.","demos":[{"label":"알토/테너 색소폰 (블루스 프레이즈)","style":"sax","notes":"C4,Eb4,F4,F#4,G4,Bb4","dur":0.95,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"음색 비교와 이조악기","facts":[{"title":"같은 음 A4, 서로 다른 네 세계","text":"아래에서 같은 음 <strong>A4 (440 Hz)</strong>를 차례로 들어 보세요. <em>플루트</em>는 가볍고 맑고, <em>오보에</em>는 초점이 또렷한 콧소리, <em>클라리넷</em>은 둥글고 속이 빈 듯하고, <em>색소폰</em>은 따뜻하고 힘이 있어요."},{"title":"왜 악보에 B♭조, E♭조, F조 악기가 있을까요?","text":"크기가 다른 악기(예: 알토 색소폰과 바리톤 색소폰)로 바꿔도 똑같은 운지를 쓰기 위해서예요! B♭조 악기로 악보의 <em>C</em>를 연주하면 실제로는 <em>B♭</em>이 울려요(온음 아래)."},{"title":"오케스트라에서 음색 섞기","text":"목관악기는 저마다 배음의 색이 뚜렷해서(고른 소리의 현악기 가족과 달라요) 섞어 쓰는 일이 많아요. 플루트 + 오보에는 심지가 있는 은빛 소리가 되고, 클라리넷 + 호른은 따뜻한 벨벳으로 녹아들어요."}],"demos":[{"label":"플루트의 A4","style":"flute","notes":"A4","dur":1.35,"step":0},{"label":"오보에의 A4 (조율음)","style":"oboe","notes":"A4","dur":1.35,"step":0},{"label":"클라리넷의 A4","style":"clarinet","notes":"A4","dur":1.35,"step":0},{"label":"색소폰의 A4","style":"sax","notes":"A4","dur":1.35,"step":0}]}},"brass":{"title":"금관악기","subtitle":"자연배음열, 밸브, 슬라이드, 약음기를 귀로 비교하기","intro":{"tag":"입술의 떨림","tagClass":"tag-lilac","chip":"자연배음 + 장치","heading":"소리를 내는 것은 금속이 아니라 입술이에요!","body":"트럼펫, 호른, 트롬본, 튜바에서는 맞댄 입술이 컵이나 깔때기 모양의 마우스피스 안에서 진동막처럼 떨려요. 밸브가 없으면 금관악기는 관 길이에 따른 <strong>자연배음열</strong>만 연주할 수 있어요(옛날 신호 나팔처럼요). <strong>밸브</strong>(로터리나 피스톤)나 <strong>슬라이드</strong>가 순식간에 관을 더 이어 주어서 반음 12개를 모두 연주할 수 있어요."},"items":[{"name":"트럼펫과 플뤼겔호른","tag":"높은 금관 (원통형과 원뿔형)","tagClass":"tag-peach","range":"E3 – C6 (실음)","tuning":"대개 B♭조 또는 C조","role":"팡파르, 빅 밴드 리드, 화려한 선율","earTip":"트럼펫은 신호처럼 밝고 날카롭게 빛나요. 플뤼겔호른은 같은 음도 훨씬 부드럽고 어둡고 벨벳 같아요.","desc":"트럼펫은 길이의 거의 3분의 2가 좁은 원통형이에요. 그래서 크게 불면 날카롭고 눈부시게 뚫고 나와요. 친척인 <em>플뤼겔호른</em>(넓은 원뿔형)은 음역은 같지만 훨씬 부드럽고 어두워서 재즈 발라드에 어울려요.","demos":[{"label":"트럼펫 팡파르 (눈부시게)","style":"trumpet","notes":"C4,G4,C5,E5","dur":0.95,"step":290,"articulation":"legato"},{"label":"플뤼겔호른 (부드럽고 어둡게)","style":"flugelhorn","notes":"C4,G4,C5,E5","dur":1,"step":340,"articulation":"legato"}]},{"name":"호른 (F조 호른 / 더블 호른)","tag":"좁은 원뿔형 + 벨 속의 손","tagClass":"tag-sage","range":"B1 – F5 (실음)","tuning":"F조/B♭조 더블 호른","role":"웅장한 영화 음악 선율, 소리를 잇는 따뜻한 다리","earTip":"넓고 고귀하고 둥글며 부드럽게 시작해요. 목관과 금관 사이의 금빛 광택 같아요.","desc":"3.7 m쯤 되는 사냥 나팔에서 발전했고 관을 둥글게 감아 놓았어요. 대부분 좁은 원뿔형 관으로 높은 자연배음을 연주해서 고귀하고 넓고 둥글게 들려요. 그래서 목관악기와 낮은 금관을 완벽하게 이어 줘요. 오른손을 벨 깊숙이 넣어 고음을 부드럽게 하거나 <em>막아서</em>(퀴브레) 금속처럼 쨍하게 울릴 수 있어요.","demos":[{"label":"호른 신호 (5도와 3도)","style":"horn","notes":"F3,C4,F4,A4","dur":1.05,"step":380,"articulation":"legato"}]},{"name":"트롬본 (테너와 베이스)","tag":"끊김 없는 슬라이드 (7포지션)","tagClass":"tag-lilac","range":"E2 – F5 (F 어태치먼트로 C2까지, 베이스 트롬본은 B1까지)","tuning":"기본 조율은 B♭, 악보는 실음 (이조하지 않음)","role":"꽉 찬 화음, 글리산도, 재즈 솔로","earTip":"힘차고 또렷한 중저음이에요. 슬라이드가 음에서 음으로 끊김 없이 미끄러지면 바로 알 수 있어요.","desc":"밸브 대신 잘 미끄러지는 U자 슬라이드가 원통형 관을 반음씩 7개 포지션으로 늘여요. 덕분에 트롬본 연주자는 아주 작은 음정도 귀로 들으며 순정하게 맞추고, 진짜 끊김 없는 <strong>글리산도</strong>(음에서 음으로 미끄러지기)를 연주할 수 있어요.","demos":[{"label":"트롬본 (중저음)","style":"trombone","notes":"Bb2,F3,Bb3,D4","dur":1,"step":330,"articulation":"legato"},{"label":"트롬본 글리산도 (슬라이드)","style":"trombone-gliss","notes":"F3,Bb3","dur":1.2,"step":520}]},{"name":"튜바와 유포니움","tag":"넓은 원뿔형 베이스","tagClass":"tag-peach","range":"D1 – F4 (콘트라베이스 튜바는 B♭0부터)","tuning":"F조, E♭조, C조, B♭조","role":"위엄 있는 저음의 바탕과 부드럽고 깊은 소리","earTip":"꽉 차고 둥글고 벨벳처럼 깊으며 거칠게 떨지 않아요. 금관 전체를 부드러운 바탕처럼 받쳐요.","desc":"3.7 m(F조 튜바)에서 5.5 m(B♭조 튜바)쯤 되는 넓은 원뿔형 황동관이 놀랄 만큼 따뜻하고 둥글고 풍성한 저음을 내요. 관이 좁은 금관악기처럼 날카롭게 쨍그랑거리지 않아요. 취주악단에서는 튜바가 (부드럽게 노래하는 <em>유포니움</em>과 함께일 때가 많아요) 바탕을 받쳐요.","demos":[{"label":"튜바의 바탕음 (옥타브 + 5도)","style":"tuba","notes":"F1,C2,F2","dur":1.05,"step":420,"articulation":"legato"}]}],"extraBox":{"heading":"약음기(뮤트)로 달라지는 소리를 귀로 비교하기","facts":[{"title":"스트레이트 뮤트","text":"금속이나 유리섬유로 만들어요. 낮은 성분을 걸러서 트럼펫과 트롬본을 금속처럼 뾰족하고 날카롭게 해요(재즈와 쇼스타코비치에 자주 나와요)."},{"title":"하몬 / 와와 뮤트","text":"마일스 데이비스로 유명해졌어요. 벨을 완전히 막고 작은 관으로만 소리를 내보내요. 친밀한 콧소리가 나고, 손으로 열고 닫으면 ‘와와’ 효과가 생겨요. 마일스 데이비스 자신은 이 관을 빼고 연주했어요."},{"title":"컵 뮤트와 플런저","text":"컵 뮤트는 날카로운 고음을 벨벳처럼 둥글게 해요. <em>플런저</em>(평범한 고무 뚫어뻥이에요!)를 쓰면 빅 밴드 연주자가 악기로 정말 ‘말’을 해요."}],"demos":[{"label":"뮤트 없는 트럼펫","style":"trumpet","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"스트레이트 뮤트 (뾰족하게)","style":"brass-mute","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"하몬 / 와와 뮤트","style":"brass-wah","notes":"G4,Bb4,C5,G4","dur":1.05,"step":340,"articulation":"legato"}]}},"keyboards":{"title":"건반악기","subtitle":"해머, 깃대, 파이프의 바람, 전기 기계 장치, 주름상자","intro":{"tag":"여러 성부를 다 해내는 악기","tagClass":"tag-peach","chip":"건반이라는 공통점","heading":"건반은 하나, 소리의 세계는 전혀 달라요","body":"피아노, 하프시코드, 파이프 오르간, 펜더 로즈, 아코디언의 공통점은 건반뿐이에요. 옥타브마다 건반 12개(흰건반 7개, 검은건반 5개)가 있어서 한 사람이 베이스, 온전한 화음, 선율을 동시에 연주할 수 있어요. 건반을 눌렀을 때 안에서 벌어지는 일은 물리적으로 낮과 밤처럼 달라요."},"items":[{"name":"피아노와 콘서트 그랜드","tag":"줄을 때림 (해머 장치)","tagClass":"tag-peach","range":"A0 – C8 (88건반 • 27.5–4,186 Hz)","tuning":"평균율 (줄 약 230개)","role":"클래식, 재즈, 팝, 작곡에 두루 쓰는 악기","earTip":"또렷하고 강약이 살아 있는 해머 소리 다음에 자연스럽고 긴 여운이 와요. 속삭임부터 힘찬 소리까지 폭이 아주 넓어요.","desc":"펠트를 씌운 해머가 팽팽한 강철 줄을 <strong>때리고</strong>(높은 음역에서는 음마다 줄이 3개예요!) 바로 물러나서 줄이 자유롭게 떨려요. 오른쪽 <em>댐퍼 페달</em>은 모든 댐퍼를 한꺼번에 들어 올려요. 치지 않은 줄도 배음 때문에 함께 울려서 빛나는 울림이 생겨요.","demos":[{"label":"그랜드 피아노 (페달 아르페지오)","style":"piano","notes":"C3,G3,E4,G4,B4,D5","dur":1.25,"step":210,"articulation":"arpeggio"}]},{"name":"하프시코드 (쳄발로)","tag":"줄을 뜯음 (깃대 / 플렉트럼)","tagClass":"tag-sage","range":"F1 – F6","tuning":"옛 조율법을 자주 씀 (베르크마이스터/발로티)","role":"바로크 통주저음의 토대와 은빛 터치","earTip":"금속 같은 은빛으로 재빨리 뜯고 여운이 짧으며 크기 차이가 거의 없어요. 듣자마자 바로크예요.","desc":"해머로 때리는 대신, 건반을 누르면 작은 깃대(요즘은 델린)가 줄을 뜯어요. 그래서 손가락 힘은 크기에 거의 영향을 주지 않아요. 하프시코드의 강약은 스톱(4′, 8′, 커플러), 그리고 두껍거나 성긴 화음과 꾸밈음으로 만들어요. 배음이 아주 많고 리듬이 또렷해요.","demos":[{"label":"하프시코드의 은빛 소리","style":"cembalo","notes":"D4,F4,A4,D5,C#5,D5","dur":0.72,"step":195,"articulation":"arpeggio"}]},{"name":"파이프 오르간과 하모늄","tag":"기명악기 (바람상자와 스톱)","tagClass":"tag-lilac","range":"페달 32′ (C0 ≈ 16.4 Hz)부터 1′ 스톱까지","tuning":"피트로 나타내는 플루 파이프와 리드 파이프","role":"끝없이 이어지는 장엄한 다성 음악","earTip":"건반을 눌러도 소리가 사그라들지 않아요. 손을 뗄 때까지 공간을 고르게 꽉 채워요.","desc":"오르간 연주자는 손(손건반)과 발(페달)로 금속과 나무로 된 수백, 수천 개 파이프의 밸브를 움직여요. <em>플루 파이프</em>는 리코더처럼 소리 나고, <em>리드 파이프</em>는 클라리넷이나 트럼펫처럼 떨려요. 손가락을 뗄 때까지 음이 똑같은 크기로 이어져요! <strong>하모늄</strong>은 금속 프리 리드로 소리를 내고, 아코디언과 하모니카의 친척이에요.","demos":[{"label":"파이프 오르간 (전체 스톱)","style":"organ","notes":"C3,G3,C4,E4,G4","dur":2,"step":0}]},{"name":"펜더 로즈와 스테이지 피아노","tag":"전기 기계식 금속 막대","tagClass":"tag-peach","range":"73~88건반 (E1 – E7)","tuning":"픽업 앞의 금속 타인","role":"재즈, 네오 소울, 팝 발라드, 로파이","earTip":"부드러운 바탕음 위에 종처럼 따뜻한 첫소리(가느다란 금속의 땡 소리)가 나요. 살며시 일렁이는 트레몰로를 더할 때가 많아요.","desc":"전설적인 <strong>펜더 로즈</strong>는 펠트나 고무 해머로 진짜 금속 막대(<em>타인</em>)를 때리고, 일렉트릭 기타처럼 전자기 픽업으로 받아요. 여리게 치면 수정처럼 맑고 벨벳 같고, 세게 치면 특유의 따뜻한 ‘바크’ 소리가 나요. 요즘 스테이지 피아노는 로즈, 월리처, 콘서트 그랜드의 소리를 무대에 들고 갈 수 있게 재현해요.","demos":[{"label":"펜더 로즈 (네오 소울 보이싱)","style":"rhodes","notes":"F3,A3,C4,E4,G4","dur":1.75,"step":110,"articulation":"arpeggio"}]},{"name":"해먼드 B3와 클라비넷","tag":"톤 휠, 드로바, 펑크의 상징","tagClass":"tag-sage","range":"손건반 2단 + 베이스 페달 (C2 – C7)","tuning":"드로바 9개 + 레슬리 스피커","role":"가스펠, 소울, 재즈 트리오, 펑크, 클래식 록","earTip":"누를 때마다 나는 짧은 타악기 같은 건반 클릭, 크림 같은 오르간 배음, 빙글빙글 도는 레슬리의 일렁임이 특징이에요.","desc":"<strong>해먼드 B3</strong>는 도는 톤 휠이 전자기로 만든 사인파를 <em>드로바</em> 9개로 섞고(오르간의 피트처럼요!), 회전하는 <em>레슬리 스피커</em>로 내보내요. 역시 전기 기계식인 <strong>클라비넷</strong>은 고무 팁으로 진짜 줄을 금속 모루에 때려요. 스티비 원더로 유명한, 톡 쏘는 펑크의 고전이에요.","demos":[{"label":"해먼드 드로바 (재즈 보이싱)","style":"hammond","notes":"G3,B3,D4,F4,A4","dur":1.65,"step":0}]},{"name":"아코디언과 반도네온","tag":"프리 리드 + 주름상자","tagClass":"tag-lilac","range":"F3 – A6 (오른손, 베이스는 더 낮게 울림)","tuning":"여러 줄의 리드 (맥놀이/뮈제트가 많음)","role":"탱고, 샹송, 월드 뮤직, 민속 음악, 현대음악","earTip":"숨 쉬는 듯 따뜻한 주름상자 소리예요. 살짝 어긋나게 조율한 리드 사이에 섬세한 맥놀이(트레몰로)가 생겨요.","desc":"<em>주름상자</em>를 당기고 밀면 공기가 수십 개의 가는 금속 리드를 지나가요. 현악기처럼 음이 울리는 동안 점점 크게 할 수 있어요(길게 누른 음에서 크레셴도!). 독일에서 만들어진 <em>반도네온</em>은 탱고의 그리움 가득한 소리를 맡아요.","demos":[{"label":"아코디언 (뮈제트 선율)","style":"accordion","notes":"A3,C4,E4,A4,G4,E4","dur":0.9,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"건반 하나, 네 가지 물리를 바로 비교하기","facts":[{"title":"엔벨로프가 차이를 만들어요","text":"아래 네 악기로 똑같은 C 메이저 코드를 들어 보세요. <em>피아노</em>는 때린 다음 천천히 사그라지고, <em>하프시코드</em>는 밝고 짧게 뜯고, <em>오르간</em>은 끝없이 꽉 차게 이어지고, <em>로즈</em>는 종처럼 부드럽게 노래해요."},{"title":"손가락으로 내는 강약, 바람으로 내는 강약","text":"피아노와 로즈에서는 건반을 치는 속도가 크기를 정해요. 하프시코드와 파이프 오르간은 스톱으로 소리의 두께를 바꾸고, 아코디언은 주름상자의 압력으로 바꿔요."}],"demos":[{"label":"피아노 (C 메이저)","style":"piano","notes":"C4,E4,G4","dur":1.5,"step":0},{"label":"하프시코드 (C 메이저)","style":"cembalo","notes":"C4,E4,G4","dur":1.2,"step":0},{"label":"오르간 (C 메이저)","style":"organ","notes":"C4,E4,G4","dur":1.6,"step":0},{"label":"로즈 (C 메이저)","style":"rhodes","notes":"C4,E4,G4","dur":1.6,"step":0}]}},"plucked":{"title":"뜯는 현악기와 기타","subtitle":"나일론, 스틸, 픽업, 일렉트릭 베이스, 하프, 세계의 발현악기","intro":{"tag":"줄 뜯기","tagClass":"tag-sage","chip":"또렷한 어택과 여운","heading":"어디를 뜯느냐에 따라 배음이 달라져요","body":"손가락, 손톱, 피크로 줄을 뜯으면 처음에 센 충격(어택)이 생기고, 그다음 높은 배음이 기본 진동보다 빨리 사그라져요. <strong>브리지</strong> 가까이에서 뜯으면(<em>술 폰티첼로</em>) 딱딱하고 금속처럼 화려하고, <strong>지판</strong> 위 가운데에서 뜯으면(<em>술 타스토</em>) 같은 음이 둥글고 종처럼 따뜻해요."},"items":[{"name":"클래식 기타 (나일론)와 스틸 기타 (강철)","tag":"어쿠스틱 울림통","tagClass":"tag-peach","range":"E2 – B5 (실음 • 악보는 한 옥타브 위)","tuning":"표준: E2 – A2 – D3 – G3 – B3 – E4","role":"반주, 핑거피킹, 플라멩코, 송라이팅","earTip":"나일론은 부드럽고 둥글고 나무 같아요. 스틸 줄은 훨씬 밝고 길게 반짝이며 금속처럼 또렷해요.","desc":"나일론 줄(베이스 줄은 금속선을 감아요)을 쓰는 <em>클래식 기타</em>는 둥글고 따뜻한 소리, 또렷이 나뉘는 성부, 부드러운 비브라토가 매력이에요. 스틸 줄을 쓰는 <em>스틸 기타</em>는 장력이 훨씬 세고, 밝게 반짝이는 배음으로 편곡 속에서 훨씬 크게 뚫고 나와요(스트러밍/어쿠스틱 팝).","demos":[{"label":"클래식 기타 (나일론, 따뜻하게)","style":"nylon","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"},{"label":"스틸 기타 (강철, 화려하게)","style":"guitar","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"}]},{"name":"일렉트릭 기타와 이펙트 체인","tag":"자석 픽업 + 앰프","tagClass":"tag-lilac","range":"E2 – E6 (실음 • 악보는 한 옥타브 위, 벤딩과 하모닉스 포함)","tuning":"E2 – A2 – D3 – G3 – B3 – E4 (드롭 튜닝도 많음)","role":"펑크 리프, 클린 코드, 록 리프, 노래하는 리드","earTip":"클린 톤은 유리처럼 맑고 직접적으로 굴러가요. 오버드라이브나 디스토션을 걸면 배음이 빽빽해져서 힘 있는 록 리프가 돼요.","desc":"통나무로 만든 일렉트릭 기타에는 울림통이 거의 없어요. 자석 코일(<em>픽업</em>)이 줄의 진동을 전류로 바꿔요. <strong>싱글 코일</strong>(스트랫/텔레)은 맑고 구슬처럼 또렷하고, 코일이 두 개인 <strong>험버커</strong>(레스폴)는 험 잡음을 없애고 두껍고 크림 같은 중음을 내요. 앰프, 오버드라이브/디스토션, 이펙트까지 거쳐야 소리가 완성돼요.","demos":[{"label":"일렉트릭 기타 클린 (4도 보이싱)","style":"eguitar-clean","notes":"A2,D3,G3,C4,E4","dur":1.35,"step":120,"articulation":"arpeggio"},{"label":"일렉트릭 기타 오버드라이브 (록 리프)","style":"eguitar-overdrive","notes":"E2,G2,A2,E2,G2,B2,A2","dur":0.55,"step":220,"articulation":"legato"}]},{"name":"일렉트릭 베이스 (4현, 5현, 프렛리스)","tag":"킥과 화성을 잇는 악기","tagClass":"tag-sage","range":"E1 (5현은 B0) – G4 (실음 • 악보는 한 옥타브 위)","tuning":"E1 – A1 – D2 – G2","role":"드럼과 함께 그루브의 닻, 모든 밴드 음악의 토대","earTip":"기타보다 한 옥타브 아래의 단단하고 또렷한 저음이에요. 리듬과 코드의 근음을 이어 줘요.","desc":"기타보다 한 옥타브 낮고 더블베이스와 똑같이 조율하지만, 프렛이 있어서 음높이가 정확해요. 손가락(따뜻하고 둥글게), 피크(록/펑크 록에서 어택이 센 또렷한 소리), 또는 <strong>슬랩과 팝</strong>(펑크를 위한 엄지 때리기 + 줄 튕기기)으로 연주해요. <em>프렛리스 베이스</em>는 프렛이 없어서 노래하는 듯한 비브라토를 낼 수 있어요.","demos":[{"label":"일렉트릭 베이스 그루브 (옥타브와 5도)","style":"ebass","notes":"E1,E1,G1,A1,B1,E2","dur":0.65,"step":260,"articulation":"legato"}]},{"name":"콘서트 하프 (더블 액션 페달 하프)","tag":"47줄과 더블 액션 페달 7개","tagClass":"tag-peach","range":"C♭1 – G♭7 (6.5옥타브 이상)","tuning":"온음계 (빨강 = C, 파랑/검정 = F)","role":"반짝이는 글리산도, 아르페지오, 오케스트라의 빛","earTip":"무게가 없는 듯 종처럼 구슬이 흐르고 여운이 길어요. 빠른 하프 글리산도는 비길 데가 없어요.","desc":"콘서트 하프의 47줄은 저마다 온음계의 한 음을 맡아요. 걸림 자리가 세 군데(♭, ♮, ♯)인 발 페달 일곱 개가 한 음이름의 모든 옥타브를 순식간에 바꿔 줘요. 그래서 모든 줄을 쓸어내려도 딱 한 화음으로만 빛나는 글리산도를 연주할 수 있어요.","demos":[{"label":"하프 글리산도 (펜타토닉)","style":"harp","notes":"C3,D3,E3,G3,A3,C4,D4,E4,G4","dur":1.15,"step":115,"articulation":"arpeggio"}]},{"name":"우쿨렐레, 만돌린, 밴조","tag":"아담한 포크와 어쿠스틱의 색","tagClass":"tag-sage","range":"D3 – A6 (밴조 D3부터, 만돌린 G3부터, 우쿨렐레 C4부터)","tuning":"우쿨렐레: G4–C4–E4–A4 • 만돌린: 바이올린과 같음","role":"햇살 같은 반주, 블루그래스, 포크, 인디 팝","earTip":"우쿨렐레는 가볍고 높고 화창해요. 만돌린은 겹줄 트레몰로로 은빛 소리를 내고, 밴조는 북처럼 팽팽한 막 덕분에 날카롭고 타악기 같아요.","desc":"하와이의 <strong>우쿨렐레</strong>는 부드러운 나일론 줄 4개를 쓰고 조율 순서가 특별해요(맨 위의 줄이 높은 음이에요!). <strong>만돌린</strong>은 바이올린처럼 조율한 스틸 겹줄이 네 쌍 있어요. <strong>밴조</strong>는 브리지가 팽팽한 북 막에 진동을 전해요. 그래서 아주 직접적이고 밝은 트왱 소리가 나요.","demos":[{"label":"우쿨렐레 (화창하게 뜯기)","style":"ukulele","notes":"G4,C4,E4,A4,G4,C5","dur":0.85,"step":150,"articulation":"arpeggio"},{"label":"밴조 (톡 쏘는 트왱)","style":"banjo","notes":"G4,D3,G3,B3,D4,B3","dur":0.55,"step":155,"articulation":"arpeggio"}]},{"name":"세계의 발현악기: 우드, 시타르, 고토","tag":"세계 여러 곳의 현악기 전통","tagClass":"tag-lilac","range":"약 D2 – G5 (문화권에 따라 다름)","tuning":"우드: 프렛 없음 (마캄) • 시타르: 공명현","role":"아랍 마캄 음악, 인도 라가, 일본 전통 음악","earTip":"우드는 프렛이 없고 따뜻하고 둥근 나무 소리가 나요. 시타르는 함께 울리는 줄 위로 배음이 가득 윙윙거려요.","desc":"프렛이 없는 아랍의 <strong>우드</strong>는 유럽 류트의 역사적 조상이에요. 매끈한 지판 덕분에 아주 섬세한 4분음과 중립 3도를 낼 수 있어요. 인도의 <strong>시타르</strong>에는 공명현이 최대 13줄 더 있어서 반짝이는 배음을 양탄자처럼 깔아 줘요. 일본의 <strong>고토</strong>는 움직일 수 있는 안족 위의 긴 명주실이나 나일론 줄 13개를 뜯어요. 한국의 가야금과 가까운 악기예요.","demos":[{"label":"우드 (따뜻한 마캄 가락)","style":"oud","notes":"D3,Eb3,F#3,G3,A3,G3,F#3,D3","dur":0.85,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"뜯는 자리를 바로 들어 보기: 술 타스토와 술 폰티첼로","facts":[{"title":"술 타스토 (지판 위)","text":"줄 가운데 가까이를 뜯으면 바탕음과 따뜻하고 낮은 배음이 도드라져요. 소리가 둥글고 종처럼 부드러워져요."},{"title":"술 폰티첼로 (브리지 바로 옆)","text":"브리지 바로 옆에서는 주로 높은 배음이 울려요. 같은 음이 갑자기 밝고 금속 같고 날씬하게 뚫고 나와요."}],"demos":[{"label":"술 타스토 (지판 위에서 부드럽게)","style":"sul-tasto","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"},{"label":"술 폰티첼로 (브리지 옆에서 화려하게)","style":"sul-ponticello","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"}]}},"electronic":{"title":"현대 악기와 전자 악기","subtitle":"신시사이저의 구성 요소, FM, 샘플러, 이펙트, DAW","intro":{"tag":"사운드 디자인과 프로덕션","tagClass":"tag-sage","chip":"전자 악기와 디지털","heading":"자연의 악기에서 소리 물결을 자유롭게 설계하기까지","body":"어쿠스틱 악기는 나무, 황동, 가죽의 물리가 음색을 거의 정해요. 전자 음원은 전기 신호나 수학적인 파형에서 출발해요. 배음이 얼마나 있는지, 음이 얼마나 빨리 시작하는지, 공간에서 어떻게 움직이는지를 직접 만들어요."},"items":[{"name":"감산 합성 신시사이저 (아날로그와 버추얼 아날로그)","tag":"오실레이터 + 필터 + 엔벨로프","tagClass":"tag-sage","range":"제한 없음 (서브 베이스 20 Hz부터 초고음까지)","tuning":"볼트/옥타브 또는 MIDI (미분음 포함)","role":"두꺼운 베이스, 톱니파 리드, 따뜻한 패드","earTip":"배음이 많고 꽉 찬 바탕 소리가, 레조넌스 필터를 열고 닫으면 먹먹한 소리에서 눈부신 소리로 물 흐르듯 바뀌어요.","desc":"미니무그 이후 가장 유명한 원리예요. <strong>1. 오실레이터 (VCO)</strong>가 배음이 많은 기본 파형을 만들어요. <em>톱니파</em>(모든 배음: 두껍고 현악기 같아요), <em>사각파/펄스파</em>(사각파는 홀수 배음뿐, 좁은 펄스파는 짝수 배음도: 속이 빈 소리에서 콧소리까지), <em>삼각파/사인파</em>(부드럽고 낮은 소리)가 있어요. <strong>2. 필터 (VCF)</strong>는 <em>컷오프</em>와 <em>레조넌스</em>로 배음을 깎아요(‘와우’ 하는 필터 움직임!). <strong>3. 엔벨로프 (ADSR)</strong>는 어택, 디케이, 서스테인, 릴리스를 정해요.","demos":[{"label":"톱니파 리드 (레가토)","style":"synth-saw","notes":"C3,E3,G3,B3,C4","dur":0.85,"step":240,"articulation":"legato"},{"label":"필터 스위프 (컷오프 + 레조넌스)","style":"synth-filter","notes":"C2,G2,C3,E3","dur":2.2,"step":0},{"label":"따뜻한 아날로그 패드","style":"synth-pad","notes":"C3,G3,B3,D4,E4","dur":2.2,"step":0}]},{"name":"FM, 웨이브테이블, 그래뉼러 합성","tag":"디지털 소리의 세계","tagClass":"tag-lilac","range":"잡음 같은 질감까지 아주 자유롭게","tuning":"디지털로 정확하게 / 자유롭게 조율","role":"1980년대의 종소리 같은 일렉트릭 피아노, EDM 베이스, 영화 사운드 디자인","earTip":"유리처럼 맑고 종 같거나 금속처럼 반짝이는 배음이 첫소리에서 순식간에 변해요.","desc":"<strong>FM 합성</strong>(야마하 DX7로 유명해졌어요)은 한 파형의 주파수를 두 번째 가청 주파수 파형으로 변조해요. 그래서 필터 없이도 복잡한 금속 종소리, 또렷한 일렉트릭 피아노, 뜯는 듯한 슬랩 베이스가 생겨요. <strong>웨이브테이블 신시사이저</strong>는 저장된 파형 사이를 매끄럽게 오가고, <strong>그래뉼러 합성</strong>은 녹음을 아주 작은 소리 알갱이(‘그레인’, 10–50 ms)로 쪼개 새로 쌓아요.","demos":[{"label":"FM 종소리 / DX7의 성격","style":"fm-bell","notes":"C5,G4,E5,B4,C5","dur":1.25,"step":260,"articulation":"arpeggio"},{"label":"떠 있는 듯한 패드 보이싱","style":"synth-pad","notes":"A2,E3,G3,B3,D4","dur":2.2,"step":0}]},{"name":"샘플러, 멜로트론, 드럼 머신 (808 / 909 / MPC)","tag":"샘플링과 스텝 시퀀싱","tagClass":"tag-peach","range":"피치 시프트로 모든 음역","tuning":"건반과 패드로 반음씩 연주 가능","role":"힙합, 하우스, 테크노, 팝 비트, 오케스트라 목업","earTip":"808 서브 베이스 라인은 맨 처음에 짧은 킥이 있고, 둥글고 깊은 사인파의 압력으로 들려요.","desc":"<strong>샘플러</strong>는 어떤 실제 소리든(합창, 음반, 일상의 소리) 녹음해서 반음씩 연주할 수 있게 해요(조상은 아날로그 테이프 악기 <em>멜로트론</em>으로, 비틀스 덕분에 유명해요!). 롤랜드 <em>TR-808</em> 같은 전설적인 <strong>드럼 머신</strong>은 상징적인 전자 킥, 클랩, 카우벨을 만들었어요. 서서히 사그라지는 808 킥의 사인파는 오늘날 힙합과 트랩에서 그대로 연주하는 서브 베이스 선율이 되었어요!","demos":[{"label":"808 서브 베이스 라인 듣기","style":"sub-808","notes":"C2,C2,Eb2,G2,C2","dur":0.72,"step":310,"articulation":"legato"}]},{"name":"이펙트와 소리 다듬기 (리버브, 딜레이, 코러스, 드라이브)","tag":"공간, 움직임, 새추레이션","tagClass":"tag-lilac","range":"어쿠스틱이든 전자음이든 모든 신호 뒤에","tuning":"드라이/웨트 비율","role":"공간의 깊이, 리듬 있는 메아리, 소리의 성격","earTip":"리버브는 음 둘레에 부드러운 공간의 여운을 깔고, 딜레이는 음을 리듬 있는 메아리로 또렷이 되풀이해요.","desc":"이펙트는 이미 하나의 악기예요. <strong>리버브</strong>는 거실만 한 방부터 대성당까지 실제 공간을 흉내 내요. <strong>딜레이(에코)</strong>는 리듬 있는 되풀이를 만들어요. <strong>코러스와 페이저</strong>는 아주 작은 시간차와 위상차로 일렁이고, <strong>새추레이션/오버드라이브</strong>는 따뜻한 배음을 더해요.","demos":[{"label":"드라이 (이펙트 없음)","style":"fx-dry","notes":"A3,C4,E4,A4","dur":1,"step":140,"articulation":"arpeggio"},{"label":"+ 리버브 (공간)","style":"fx-reverb","notes":"A3,C4,E4,A4","dur":1.1,"step":140,"articulation":"arpeggio"},{"label":"+ 딜레이 (에코)","style":"fx-delay","notes":"A3,C4,E4,A4","dur":0.9,"step":160,"articulation":"arpeggio"}]},{"name":"DAW, 가상 악기, 스튜디오 믹스","tag":"현대 스튜디오의 작업대","tagClass":"tag-sage","range":"소프트웨어 환경 (컴퓨터 속 스튜디오)","tuning":"실시간 피치와 오토메이션","role":"작곡, 편곡, 믹싱, 마스터링","earTip":"좋은 믹스가 정돈되어 들리는 까닭은 EQ, 컴프레션, 패닝이 소리마다 또렷한 자리를 주기 때문이에요.","desc":"오늘날에는 <em>디지털 오디오 워크스테이션 (DAW)</em> 하나가 테이프 녹음기와 녹음실 전체를 대신해요. <strong>MIDI</strong>로 소프트웨어 신시사이저나 거대한 오케스트라 샘플 라이브러리에 음길이와 셈여림을 정밀하게 보내요. 믹스에서는 <strong>이퀄라이저 (EQ)</strong>가 주파수 공간을 다듬고, <strong>컴프레서</strong>가 갑자기 튀는 크기를 다스리고, <strong>오토메이션</strong>이 곡을 살아 있게 해요.","demos":[{"label":"따뜻한 신스 레이어 듣기","style":"synth-pad","notes":"F2,C3,A3,E4","dur":1.9,"step":0}]}],"extraBox":{"heading":"모든 신시사이저의 기본 요소 4가지","facts":[{"title":"1. 오실레이터 (OSC)","text":"다듬지 않은 기본 파형(사인파, 삼각파, 톱니파, 사각파)을 만들고, 음높이와 처음의 배음 양을 정해요."},{"title":"2. 필터 (VCF)","text":"조각가처럼 밝기를 다듬어요. 로 패스는 고음을 덜어 내고, <em>레조넌스</em>는 컷오프 주파수를 강조해요."},{"title":"3. 엔벨로프 (ADSR)","text":"시간에 따른 변화를 정해요. <em>어택</em>(시작), <em>디케이</em>(줄어듦), <em>서스테인</em>(유지되는 크기), <em>릴리스</em>(사그라짐)."},{"title":"4. LFO (변조)","text":"귀에 들리지 않을 만큼 느린 오실레이터(0.1–10 Hz)예요. 음높이(비브라토), 크기(트레몰로), 필터를 규칙적으로 움직여요."}]}},"ensembles":{"title":"오케스트라, 밴드, 앙상블","subtitle":"여러 악기가 함께 연주해도 소리가 뭉개지지 않는 까닭","intro":{"tag":"편곡과 주파수 공간","tagClass":"tag-peach","chip":"소리의 역할 나누기","heading":"좋은 편성의 비결: 주파수 + 역할","body":"교향악단의 80명이나 록 밴드의 5명이 동시에 연주할 때는 악기마다 자기만의 <strong>주파수 영역</strong>(저음, 중음, 고음)과 <strong>리듬이나 화성의 역할</strong>을 맡아야 해요. 역사 속의 큰 편성은 모두 이 원리로 자라났어요."},"items":[{"name":"교향악단 (약 70–100명)","tag":"전통적인 네 가족","tagClass":"tag-peach","range":"콘트라베이스부터 피콜로의 고음까지 (약 29 Hz – 4 kHz 이상)","tuning":"함께 맞추는 기준음 A4 = 440–443 Hz","role":"가장 넓은 강약과 음색의 팔레트","earTip":"넓게 받쳐 주는 현악기의 양탄자 위에 목관의 색을 골라 얹고 금관이 눈부신 정점을 만들어요.","desc":"왜 오케스트라에는 현악기가 50명 넘게 앉고 목관과 금관은 2–4명씩일까요? 트럼펫이나 트롬본 하나가 바이올린 여러 대보다 크게 울리기 때문이에요! 큰 현악기 무리는 부드럽고 넓은 <em>바탕</em>을 이루고, 저마다 색이 다른 목관은 강조점을 찍고, 금관은 눈부신 정점을 쌓고, 팀파니와 타악기는 극적인 리듬을 더해요.","demos":[{"label":"현악기의 양탄자 + 금관 팡파르","ensembleKey":"ens-orchestra"}]},{"name":"실내악 (현악 4중주와 목관 5중주)","tag":"독주처럼 투명한 소리","tagClass":"tag-sage","range":"대등한 4~5성부","tuning":"함께 맞추는 순정한 인토네이션","role":"합창곡처럼 섬세하게 주고받는 대화","earTip":"성부 하나하나를 또렷이 따라갈 수 있어요. 대등한 네 사람의 대화 같아요.","desc":"전통적인 <strong>현악 4중주</strong>(바이올린 2, 비올라, 첼로)에서 네 악기는 4성부 SATB 합창과 꼭 짝을 이뤄요. 소리가 고르고, 더없이 투명하고 민첩해요. <strong>목관 5중주</strong>(플루트, 오보에, 클라리넷, 바순 + 호른!)의 매력은 정반대예요. 전혀 다른 다섯 음색이 사이를 이어 주는 호른 덕분에 하나로 녹아들어요.","demos":[{"label":"현악 4중주 (네 성부가 차례로)","ensembleKey":"ens-quartet"}]},{"name":"빅 밴드와 재즈 콤보","tag":"리듬 섹션과 혼 섹션","tagClass":"tag-lilac","range":"재즈 편곡 기법 전체 (블록 보이싱)","tuning":"스윙 프레이징과 콜 앤드 리스폰스","role":"워킹 베이스와 드럼의 추진력 + 관악기 리프","earTip":"심벌과 워킹 베이스의 끊임없는 스윙 박 위에 관악기가 당김음으로 정확하게 끼어들어요.","desc":"전통적인 빅 밴드는 역할이 또렷해요. <strong>리듬 섹션</strong>(드럼, 더블베이스나 일렉트릭 베이스, 피아노, 기타)은 박, 화성의 뼈대, 스윙을 쉬지 않고 이어 가요. 맞은편의 <strong>혼 섹션</strong>은 색소폰 5대, 트롬본 4대, 트럼펫 4대까지 있고, 풍성하고 부딪침이 많은 재즈 코드(<em>드롭 2 보이싱</em>)로 음악의 공을 주고받아요.","demos":[{"label":"빅 밴드 (워킹 베이스 + 혼 섹션)","ensembleKey":"ens-bigband"}]},{"name":"현대 팝·록·펑크 밴드","tag":"짜임새 있는 역할 나누기","tagClass":"tag-peach","range":"서브 저음부터 목소리가 또렷한 영역까지","tuning":"킥과 베이스의 빈틈없는 타이밍","role":"그루브, 귀에 남는 훅, 노래 중심","earTip":"킥과 일렉트릭 베이스가 바닥을 하나로 다지고, 스네어가 2박과 4박을 찍고, 건반과 기타가 노래할 자리를 남기며 중음을 채워요.","desc":"<strong>베이스드럼 + 일렉트릭 베이스(또는 808)</strong>는 저음 영역(40–250 Hz)을 나눠 쓰며 함께 엔진이 돼요. <strong>스네어와 하이햇</strong>은 리듬의 그물을 펼쳐요. <strong>기타, 피아노, 신시사이저</strong>는 따뜻한 중음 영역(300 Hz – 3 kHz)을 맡고, 벌스에서는 한발 물러나 <strong>노래</strong>가 또렷한 영역(1–4 kHz)에서 숨 쉴 자리를 줄 때가 많아요.","demos":[{"label":"밴드 그루브 (드럼 + 베이스 + 피아노)","ensembleKey":"ens-rockband"}]},{"name":"합창과 보컬 앙상블 (SATB)","tag":"악기가 된 목소리","tagClass":"tag-lilac","range":"베이스 E2부터 소프라노 C6까지 (SATB)","tuning":"고정된 건반 없이 유연한 순정 인토네이션","role":"맑게 섞이는 화음, 가사, 사람의 따뜻함","earTip":"소프라노, 알토, 테너, 베이스가 이음매 없이 섞여요. 아카펠라에서는 건반악기보다 더 맑고 눈부실 때가 많아요.","desc":"혼성 합창은 현악 4중주처럼 네 음역(<strong>소프라노, 알토, 테너, 베이스</strong>)으로 나뉘어요. 사람의 목소리는 음높이를 끊김 없이 맞출 수 있어서 순정한 3도와 5도가 맥놀이 없이 딱 들어맞아요. 바버숍과 아카펠라에서 특히 잘 들리는 효과예요.","demos":[{"label":"SATB 합창 (베이스 → 소프라노)","ensembleKey":"ens-choir"}]}],"extraBox":{"heading":"투명한 합주를 위한 황금 규칙","facts":[{"title":"모두에게 자기만의 주파수 층을","text":"베이스, 피아노의 왼손, 트롬본이 한꺼번에 150 Hz보다 낮은 화음을 연주하면 바로 소리가 뭉개져요. 좋은 편곡은 저음, 중음, 고음을 깔끔하게 나눠요."},{"title":"묻고 답하기 (콜 앤드 리스폰스)","text":"모두 한꺼번에 연주하지 않고 무리끼리 번갈아 해요. 노래가 나오면 관악기는 쉬고, 노래가 쉬는 틈에 리프가 대답해요."},{"title":"무대와 스테레오의 배치","text":"연주회장에서는 소리가 작은 현악기가 앞에, 소리가 큰 금관과 타악기가 뒤에 앉아요. 스튜디오에서는 스테레오 패닝으로 악기를 왼쪽, 가운데, 오른쪽에 나눠 놓아요."}]}}};
const MODES_ENCYCLOPEDIA_KO = [{"id":"lydian","name":"리디안","family":"major","familyLabel":"장조 계열","brightness":"1 / 7 • 눈부시게 떠 있음","badgeClass":"badge-peach","rootLabel":"C","stammton":"원음 음계의 4번째 음에서 시작 (다장조를 F부터)","formula":"1 · 2 · 3 · ♯4 · 5 · 6 · 7","steps":"온 – 온 – 온 – 반 – 온 – 온 – 반","charNote":"증4도 (♯4, 예: C 위의 F♯)","vamp":"I – II (C – D)","desc":"일곱 온음계 선법 가운데 가장 밝아요. ♯4 덕분에 제3음 바로 위의 까다로운 반음 ‘어보이드 노트’가 사라져서, 리디안은 땅에 묶이지 않고 떠 있는 듯, 꿈꾸는 듯, 끝없이 들려요.","usage":"<strong>음악에서 하는 일:</strong> 영화 음악, 경이로움, SF(존 윌리엄스 <em>E.T.</em>, <em>심슨 가족</em> 주제곡, 대니 엘프먼), 기교 넘치는 록(조 새트리아니, 스티브 바이), 그리고 재즈에서 머물러 있는 maj7(♯11) 코드 위에 딱 맞아요.","notes":"C4,D4,E4,F#4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["D3","F#4","A4"]]},{"id":"ionian","name":"아이오니안 (장조)","family":"major","familyLabel":"장조 계열","brightness":"2 / 7 • 균형 잡히고 또렷함","badgeClass":"badge-sage","rootLabel":"C","stammton":"원음 음계의 첫째 음 (다장조)","formula":"1 · 2 · 3 · 4 · 5 · 6 · 7","steps":"온 – 온 – 반 – 온 – 온 – 온 – 반","charNote":"완전4도 (4) + 이끎음 장7도 (7 → 1)","vamp":"I – IV – V – I","desc":"우리가 아는 장조예요. 제4음과 제7음 사이의 트라이톤이 으뜸음과 제3음으로 깔끔하게 풀려서 또렷한 ‘집’의 느낌, 안정감, 나아가는 힘이 생겨요.","usage":"<strong>음악에서 하는 일:</strong> 서양 기능화성, 고전 교향곡, 팝의 찬가, 동요의 뼈대예요. 음악이 분명한 중심음과 기쁜 해결을 찾을 때면 언제나 나와요.","notes":"C4,D4,E4,F4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["F3","A4","C5"],["G3","B4","D5"],["C3","E4","G4"]]},{"id":"mixolydian","name":"믹솔리디안","family":"major","familyLabel":"장조 계열","brightness":"3 / 7 • 소박하고 힘차게 나아감","badgeClass":"badge-peach","rootLabel":"C","stammton":"원음 음계의 5번째 음에서 시작 (다장조를 G부터)","formula":"1 · 2 · 3 · 4 · 5 · 6 · ♭7","steps":"온 – 온 – 반 – 온 – 온 – 반 – 온","charNote":"단7도 (♭7, 예: C 위의 B♭)","vamp":"I – ♭VII (C – B♭)","desc":"위로 끌어당기는 이끎음이 없는 장조 계열 선법이에요. 대신 단7도 ♭7이 느긋한 블루스, 록, 그루브의 성격과 앞으로 나아가는 힘을 줘요.","usage":"<strong>음악에서 하는 일:</strong> 클래식 록, 펑크, 포크, 레게를 이끄는 선법이에요(비틀스 <em>Norwegian Wood</em>, AC/DC, 딥 퍼플). 재즈에서는 도미넌트 7 코드(V7) 위에 꼭 필요한 음계예요.","notes":"C4,D4,E4,F4,G4,A4,Bb4,C5","vampChords":[["C3","E4","G4"],["Bb3","D4","F4"]]},{"id":"dorian","name":"도리안","family":"minor","familyLabel":"단조 계열","brightness":"4 / 7 • 벨벳 같고 그루브 있음","badgeClass":"badge-lilac","rootLabel":"C","stammton":"원음 음계의 2번째 음에서 시작 (다장조를 D부터)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · ♭7","steps":"온 – 반 – 온 – 온 – 온 – 반 – 온","charNote":"단조 옷을 입은 장6도 (♮6, 예: C 위의 A)","vamp":"i – IV (Cm – F)","desc":"모든 교회선법의 균형점이에요. 단3도와 단7도가 밝아진 장6도(♮6)를 만나요. 무겁게 슬프지도, 유치하지도 않아요. 시원하고 멋스럽고 춤추기 좋아요.","usage":"<strong>음악에서 하는 일:</strong> 펑크, 소울, 모달 재즈, 프로그레시브 록에서 단연 사랑받아요(마일스 데이비스 <em>So What</em>, 산타나 <em>Oye Como Va</em>, 다프트 펑크 <em>Get Lucky</em>, 핑크 플로이드).","notes":"C4,D4,Eb4,F4,G4,A4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["F3","A4","C5"]]},{"id":"aeolian","name":"에올리안 (자연단음계)","family":"minor","familyLabel":"단조 계열","brightness":"5 / 7 • 진지하고 쓸쓸함","badgeClass":"badge-sage","rootLabel":"C","stammton":"원음 음계의 6번째 음에서 시작 (다장조를 A부터)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"온 – 반 – 온 – 온 – 반 – 온 – 온","charNote":"단6도 (♭6, 예: A♭) + 단7도 (♭7)","vamp":"i – ♭VI – ♭VII (Cm – A♭ – B♭)","desc":"우리가 아는 자연단음계예요. 제5음 위의 어두워진 단6도(♭6)가 단번에 넓이, 비장함, 그리움, 서사시 같은 생각의 깊이를 만들어요.","usage":"<strong>음악에서 하는 일:</strong> 록 발라드, 단조의 팝(아델, <em>All Along the Watchtower</em>), R&B, 극적인 영화 음악 어디에나 있어요. 도리안과 달리 ♭6이 감정을 실어 아래의 제5음으로 끌려요.","notes":"C4,D4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Ab3","C4","Eb4"],["Bb3","D4","F4"]]},{"id":"phrygian","name":"프리지안","family":"minor","familyLabel":"단조 계열","brightness":"6 / 7 • 어둡고 이국적임","badgeClass":"badge-lilac","rootLabel":"C","stammton":"원음 음계의 3번째 음에서 시작 (다장조를 E부터)","formula":"1 · ♭2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"반 – 온 – 온 – 온 – 반 – 온 – 온","charNote":"맨 처음에 바로 나오는 단2도 (♭2, 예: D♭ → C)","vamp":"i – ♭II (Cm – D♭)","desc":"으뜸음 바로 위의 반음이 단번에 긴장과 신비, 스페인풍의 열정을 만들어요. ♭2는 자석처럼 으뜸음으로 되돌아가요.","usage":"<strong>음악에서 하는 일:</strong> 플라멩코(장3도를 쓰는 <em>프리지안 도미넌트</em>일 때가 많아요), 헤비메탈/젠트(메탈리카), 어두운 트랩 비트, 긴장감 넘치는 스릴러 영화의 핵심이에요.","notes":"C4,Db4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Db3","F4","Ab4"]]},{"id":"locrian","name":"로크리안","family":"minor","familyLabel":"단조 계열","brightness":"7 / 7 • 감화음처럼 불안정함","badgeClass":"badge-lilac","rootLabel":"C","stammton":"원음 음계의 7번째 음에서 시작 (다장조를 B부터)","formula":"1 · ♭2 · ♭3 · 4 · ♭5 · ♭6 · ♭7","steps":"반 – 온 – 온 – 반 – 온 – 온 – 온","charNote":"감5도 (♭5, 예: G♭) + ♭2","vamp":"iø7 – ♭II (Cm7♭5 – D♭)","desc":"온음계 선법 가운데 으뜸음 위에 완전5도가 없는 것은 이것뿐이에요. 으뜸화음이 편안한 자리가 아니라 부딪침 가득한 감3화음 / 하프 디미니쉬드 m7♭5가 돼요.","usage":"<strong>음악에서 하는 일:</strong> 곡 전체의 바탕이 되는 일은 드물어요(비요크 <em>Army of Me</em>의 분위기, 프로그레시브 메탈). 하지만 재즈에서는 하프 디미니쉬드 코드(단조 ii–V–i의 iiø7) 위에 꼭 필요한 도구이고, 공포와 서스펜스 영화 음악에도 쓰여요.","notes":"C4,Db4,Eb4,F4,Gb4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","Gb4","Bb4"],["Db3","F4","Ab4"]]},{"id":"harmonic-minor","name":"화성단음계 (실전 보충)","family":"variant","familyLabel":"단음계의 변형","brightness":"긴장 • 클래식, 네오클래식, 중동풍","badgeClass":"badge-peach","rootLabel":"C","stammton":"에올리안의 제7음을 올린 음계","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · 7","steps":"온 – 반 – 온 – 온 – 반 – 1½ – 반","charNote":"이끎음 장7도 (7) + 증2도 (♭6 → 7, 반음 3개!)","vamp":"i – V7 (Cm – G7)","desc":"에올리안의 진지한 ♭6과 장조의 진짜 이끎음(7)을 이어요. 그 사이에 유명한 온음 반의 간격(♭6–7의 증2도)이 벌어져서, 단번에 극적이거나 바로크 또는 중동풍으로 들려요.","usage":"<strong>음악에서 하는 일:</strong> 단조에서 진짜 장화음 딸림화음 V7을 만들어 줘요(바흐, 모차르트, 탱고, 잉베이 말름스틴 같은 네오클래식 속주). 제5음에서 시작하면 <em>프리지안 도미넌트</em>가 돼요.","notes":"C4,D4,Eb4,F4,G4,Ab4,B4,C5","vampChords":[["C3","Eb4","G4"],["G3","B4","D5","F5"]]},{"id":"melodic-minor","name":"가락단음계 (재즈 마이너)","family":"variant","familyLabel":"단음계의 변형","brightness":"현대적 • 필름 누아르, 재즈, 퓨전","badgeClass":"badge-sage","rootLabel":"C","stammton":"장음계와 같고 제3음만 단3도 (♭3)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · 7","steps":"온 – 반 – 온 – 온 – 온 – 온 – 반","charNote":"♭3이 밝아진 ♮6, 이끎음 7과 만남","vamp":"imMaj7 – IV7 (CmMaj7 – F7)","desc":"클래식에서는 올라갈 때 증2도의 간격을 매끄럽게 하려고 제6음과 제7음을 모두 올렸어요(내려올 때는 다시 자연단음계). 재즈에서는 이 음계를 위아래 모두 독립된 소리의 세계로 써요.","usage":"<strong>음악에서 하는 일:</strong> 고상하고 비밀스러운 ‘탐정 영화/필름 누아르’ 소리(imMaj7)예요. 리디안 도미넌트(제4음에서 시작)와 얼터드 스케일(제7음에서 시작) 같은 여러 현대 재즈 선법의 어머니이기도 해요.","notes":"C4,D4,Eb4,F4,G4,A4,B4,C5","vampChords":[["C3","Eb4","G4","B4"],["F3","A4","C5","Eb5"]]}];
const KEYS_CIRCLE_DATA_KO = [{"id":"key-0","group":"neutral","sigBadge":"조표 없음","majorName":"다장조","minorName":"가단조","rootMidi":60,"minorMidi":57,"accidentalList":"♯도 ♭도 없어요 (원음만)","chords":"I C · ii Dm · iii Em · IV F · V G · vi Am · vii° B°","instrumentTip":"피아노, 리코더, 노래 연습을 시작하는 기본 조"},{"id":"key-1s","group":"sharp","sigBadge":"1 ♯","majorName":"사장조","minorName":"마단조","rootMidi":55,"minorMidi":52,"accidentalList":"1♯: F♯ (G의 이끎음)","chords":"I G · ii Am · iii Bm · IV C · V D · vi Em · vii° F♯°","instrumentTip":"현악기(개방현 G/D/A/E)와 어쿠스틱 기타에서 아주 인기 있어요"},{"id":"key-2s","group":"sharp","sigBadge":"2 ♯","majorName":"라장조","minorName":"나단조","rootMidi":62,"minorMidi":59,"accidentalList":"2♯: F♯, C♯","chords":"I D · ii Em · iii F♯m · IV G · V A · vi Bm · vii° C♯°","instrumentTip":"화려한 오케스트라의 축제 조 (D조 트럼펫, 바이올린, 첼로)"},{"id":"key-3s","group":"sharp","sigBadge":"3 ♯","majorName":"가장조","minorName":"올림바단조","rootMidi":57,"minorMidi":54,"accidentalList":"3♯: F♯, C♯, G♯","chords":"I A · ii Bm · iii C♯m · IV D · V E · vi F♯m · vii° G♯°","instrumentTip":"기타와 현악기에서 열려 있고 따뜻하고 화려해요"},{"id":"key-4s","group":"sharp","sigBadge":"4 ♯","majorName":"마장조","minorName":"올림다단조","rootMidi":64,"minorMidi":61,"accidentalList":"4♯: F♯, C♯, G♯, D♯","chords":"I E · ii F♯m · iii G♯m · IV A · V B · vi C♯m · vii° D♯°","instrumentTip":"일렉트릭 기타, 블루스, 록의 단골 조 (낮은 E 개방현)"},{"id":"key-5s","group":"sharp","sigBadge":"5 ♯ / 7 ♭","majorName":"나장조 (= 내림다장조)","minorName":"올림사단조 (= 내림가단조)","rootMidi":59,"minorMidi":56,"accidentalList":"5♯: F♯, C♯, G♯, D♯, A♯ (딴이름한소리: ♭ 7개의 내림다장조)","chords":"I B · ii C♯m · iii D♯m · IV E · V F♯ · vi G♯m · vii° A♯°","instrumentTip":"검은건반 5개를 모두 써서 피아노에서 손에 놀랄 만큼 편하게 잡혀요"},{"id":"key-6","group":"sharp","sigBadge":"6 ♯ / 6 ♭","majorName":"올림바장조 / 내림사장조","minorName":"올림라단조 / 내림마단조","rootMidi":54,"minorMidi":51,"accidentalList":"6♯ (F♯, C♯, G♯, D♯, A♯, E♯) 또는 6♭ (B♭, E♭, A♭, D♭, G♭, C♭)","chords":"I F♯/G♭ · ii G♯m/A♭m · iii A♯m/B♭m · IV B/C♭ · V C♯/D♭ · vi D♯m/E♭m · vii° E♯°/F°","instrumentTip":"5도권에서 다장조의 맞은편(트라이톤 거리!)이에요. 딴이름한소리로 이어지는 다리예요"},{"id":"key-5f","group":"flat","sigBadge":"5 ♭ / 7 ♯","majorName":"내림라장조 (= 올림다장조)","minorName":"내림나단조 (= 올림가단조)","rootMidi":61,"minorMidi":58,"accidentalList":"5♭: B♭, E♭, A♭, D♭, G♭ (딴이름한소리: ♯ 7개의 올림다장조)","chords":"I D♭ · ii E♭m · iii Fm · IV G♭ · V A♭ · vi B♭m · vii° C°","instrumentTip":"낭만주의 피아노곡, 소울, 재즈 발라드에서 사랑받는 조 (검은건반 덕분에 벨벳 같아요)"},{"id":"key-4f","group":"flat","sigBadge":"4 ♭","majorName":"내림가장조","minorName":"바단조","rootMidi":56,"minorMidi":53,"accidentalList":"4♭: B♭, E♭, A♭, D♭","chords":"I A♭ · ii B♭m · iii Cm · IV D♭ · V E♭ · vi Fm · vii° G°","instrumentTip":"재즈 스탠더드, 취주악, 팝 발라드에 아주 자주 나와요"},{"id":"key-3f","group":"flat","sigBadge":"3 ♭","majorName":"내림마장조","minorName":"다단조","rootMidi":63,"minorMidi":60,"accidentalList":"3♭: B♭, E♭, A♭","chords":"I E♭ · ii Fm · iii Gm · IV A♭ · V B♭ · vi Cm · vii° D°","instrumentTip":"영웅의 조(베토벤 “영웅”), 알토 색소폰과 B♭조·E♭조 관악기의 고향"},{"id":"key-2f","group":"flat","sigBadge":"2 ♭","majorName":"내림나장조","minorName":"사단조","rootMidi":58,"minorMidi":55,"accidentalList":"2♭: B♭, E♭","chords":"I B♭ · ii Cm · iii Dm · IV E♭ · V F · vi Gm · vii° A°","instrumentTip":"재즈, 빅 밴드, 취주악, B♭ 트럼펫과 클라리넷의 대표 조"},{"id":"key-1f","group":"flat","sigBadge":"1 ♭","majorName":"바장조","minorName":"라단조","rootMidi":53,"minorMidi":62,"accidentalList":"1♭: B♭ (B를 반음 내려요)","chords":"I F · ii Gm · iii Am · IV B♭ · V C · vi Dm · vii° E°","instrumentTip":"따뜻하고 전원 같은 소리. 호른, 플루트, 합창이 편안한 조"}];
const CIRCLE_OF_FIFTHS_KO_DATA = {"C":{"sig":"조표 없음","major":"다장조","minor":"가단조","enharmonic":"","acc":"♯도 ♭도 없음 (피아노의 흰건반만)","trick":"5도권의 12시, 출발점이에요. 모든 원음이 기준이 돼요.","vibe":"열려 있고 꾸밈없는 소리예요. 첫 연습, 합창, 초견에 딱 맞아요."},"G":{"sig":"♯ 1개","major":"사장조","minor":"마단조","enharmonic":"","acc":"♯ 1개: F♯ (G의 이끎음)","trick":"마지막 ♯(F♯)의 반음 위가 사장조(G)예요.","vibe":"어쿠스틱 기타, 현악기, 포크와 팝에서 시원하게 울려요."},"D":{"sig":"♯ 2개","major":"라장조","minor":"나단조","enharmonic":"","acc":"♯ 2개: F♯, C♯","trick":"마지막 ♯은 C♯ → 반음 위가 라장조(D)예요.","vibe":"현악기, 록, 오케스트라에서 눈부시게 울리는 조예요."},"A":{"sig":"♯ 3개","major":"가장조","minor":"올림바단조","enharmonic":"","acc":"♯ 3개: F♯, C♯, G♯","trick":"마지막 ♯은 G♯ → 반음 위가 가장조(A)예요.","vibe":"기타, 바이올린, 노래에서 따뜻하고 밝게 울려요."},"E":{"sig":"♯ 4개","major":"마장조","minor":"올림다단조","enharmonic":"","acc":"♯ 4개: F♯, C♯, G♯, D♯","trick":"마지막 ♯은 D♯ → 반음 위가 마장조(E)예요.","vibe":"일렉트릭 기타, 블루스, 클래식 록의 본고장이에요."},"B":{"sig":"♯ 5개 / ♭ 7개","major":"나장조","minor":"올림사단조","enharmonic":"딴이름한소리: 내림다장조 (♭ 7개) / 내림가단조","acc":"♯ 5개: F♯, C♯, G♯, D♯, A♯","trick":"마지막 ♯은 A♯ → 반음 위가 나장조(B)예요.","vibe":"피아노에서 뜻밖에 손에 잘 맞아요(검은건반 5개를 모두 써요)."},"F#":{"sig":"♯ 6개 / ♭ 6개","major":"올림바장조","minor":"올림라단조 / 내림마단조","enharmonic":"6시 자리의 딴이름한소리: 올림바장조(♯ 6개)는 내림사장조(♭ 6개: G♭–A♭–B♭–C♭–D♭–E♭–F)와 똑같은 소리예요.","acc":"♯ 6개: F♯, C♯, G♯, D♯, A♯, E♯ (♭ 6개라면: B♭, E♭, A♭, D♭, G♭, C♭)","trick":"다장조의 맞은편(트라이톤 거리!)이에요. 여기부터는 ♭으로 읽는 편이 쉬울 때도 있어요.","vibe":"풍성하고 윤기 있는 음색이에요. 가스펠, R&B, 인상주의에서 사랑받아요."},"Db":{"sig":"♭ 5개 / ♯ 7개","major":"내림라장조","minor":"내림나단조","enharmonic":"딴이름한소리: 올림다장조 (♯ 7개) / 올림가단조","acc":"♭ 5개: B♭, E♭, A♭, D♭, G♭","trick":"끝에서 두 번째 ♭이 D♭ → 내림라장조예요!","vibe":"벨벳처럼 낭만적이에요. 재즈 피아노와 발라드에서 사랑받아요."},"Ab":{"sig":"♭ 4개","major":"내림가장조","minor":"바단조","enharmonic":"","acc":"♭ 4개: B♭, E♭, A♭, D♭","trick":"끝에서 두 번째 ♭이 A♭ → 내림가장조예요.","vibe":"부드럽고 넓게 퍼지는 소리예요. 재즈 스탠더드, 소울, 관악기의 단골이에요."},"Eb":{"sig":"♭ 3개","major":"내림마장조","minor":"다단조","enharmonic":"","acc":"♭ 3개: B♭, E♭, A♭","trick":"끝에서 두 번째 ♭이 E♭ → 내림마장조예요.","vibe":"금관악기, 알토 색소폰, 오케스트라에서 고귀하고 힘차게 울려요."},"Bb":{"sig":"♭ 2개","major":"내림나장조","minor":"사단조","enharmonic":"","acc":"♭ 2개: B♭, E♭","trick":"끝에서 두 번째 ♭이 B♭ → 내림나장조예요.","vibe":"빅 밴드, 트럼펫, 클라리넷, 취주악의 중심이 되는 조예요."},"F":{"sig":"♭ 1개","major":"바장조","minor":"라단조","enharmonic":"","acc":"♭ 1개: B♭ (B를 반음 내려요)","trick":"이것만은 외워 두세요. ♭이 1개면 언제나 바장조예요.","vibe":"따뜻하고 전원 같은 소리예요. 합창, 호른, 포크 발라드에서 사랑받아요."}};
const CIRCLE_ROLES_KO = {"major":{"I":"으뜸화음","ii":"ii도","iii":"iii도","IV":"버금딸림화음","V":"딸림화음","V7":"딸림7화음","vi":"나란한단조","vii°":"이끎음 (감화음)"},"minor":{"i":"으뜸화음","ii°":"ii도 (감화음)","III":"나란한장조","iv":"버금딸림화음","v":"자연단음계의 v","V7":"화성단음계의 V7","VI":"VI도","VII":"VII도"}};
registerKnowledgeBundle("ko",{"data":{"intervalEncyclopedia":INTERVAL_ENCYCLOPEDIA_KO,"cadenceEncyclopedia":CADENCE_ENCYCLOPEDIA_KO,"chordsEncyclopedia":CHORDS_ENCYCLOPEDIA_KO,"chordsReferenceCopy":CHORDS_REFERENCE_COPY_KO,"productionReferenceCopy":PRODUCTION_REFERENCE_COPY_KO,"melodyReferenceCopy":MELODY_REFERENCE_COPY_KO,"counterpointReferenceCopy":COUNTERPOINT_REFERENCE_COPY_KO,"intonationReferenceCopy":INTONATION_REFERENCE_COPY_KO,"tablatureReferenceCopy":TABLATURE_REFERENCE_COPY_KO,"vocalsReferenceCopy":VOCALS_REFERENCE_COPY_KO,"singAndPlayReferenceCopy":SING_AND_PLAY_REFERENCE_COPY_KO,"arrangingReferenceCopy":ARRANGING_REFERENCE_COPY_KO,"solfegeSteps":SOLFEGE_STEPS_KO,"solfegeStepsMinor":SOLFEGE_STEPS_MINOR_KO,"knowledgeArticles":KNOWLEDGE_ARTICLES_KO,"physicsWaveExplanations":PHYSICS_WAVE_EXPLANATIONS_KO,"physicsOvertones":PHYSICS_OVERTONES_KO,"categoryHelpGuides":CATEGORY_HELP_GUIDES_KO,"rhythmInstruments":RHYTHM_INSTRUMENTS_DATA_KO,"instrumentModules":INSTRUMENT_MODULES_DATA_KO,"modesEncyclopedia":MODES_ENCYCLOPEDIA_KO,"keysCircleData":KEYS_CIRCLE_DATA_KO},"renderers":{"circleOfFifthsTheory":renderCircleOfFifthsTheoryHTML_KO,"instrumentModule":renderInstrumentModuleHTML_KO,"intervalNamingGuide":getIntervalNamingGuideHTML_KO,"keys":renderKeysReferenceHTML_KO,"modes":renderModesReferenceHTML_KO,"notation":renderNotationReferenceHTML_KO,"physics":renderPhysicsReferenceHTML_KO,"rhythmInstruments":renderRhythmInstrumentsHTML_KO,"rhythm":renderRhythmReferenceHTML_KO},"circleData":CIRCLE_OF_FIFTHS_KO_DATA,"circleRoles":CIRCLE_ROLES_KO});
