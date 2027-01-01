// Lauscher • Wissen (ja) – erzeugt von scripts/build-knowledge.py
// Quelle: knowledge/ – nie von Hand bearbeiten!
"use strict";
function renderCircleOfFifthsTheoryHTML_JA() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. 基本の考え方</span>
        <span class="k-ratio-chip">3:2 • 12の調</span>
      </div>
      <h4>五度圏とは？ なぜ円になる？</h4>
      <p>
        オクターブ（<code>2:1</code>）の次に強い音の結びつきが、<strong>完全5度（3:2）</strong>です。<strong>C</strong>から5度ずつ上がっていくと（<code>C → G → D → A → E → B → F♯…</code>）、1歩ごとに音階の音が1つだけ上がり、それが次の調の新しい導音になります。つまり、時計回りに<strong>♯が1つずつ</strong>増えます。反対に、5度ずつ下がると（<strong>4度</strong>ずつ上がるのと同じ：<code>C → F → B♭ → E♭ → A♭ → D♭ → G♭</code>）、緊張が少しずつやわらぎ、1歩ごとに<strong>♭が1つずつ</strong>増えます。
      </p>
      <p>
        どちらの向きでも6歩進むと、♯側と♭側が<strong>6時の位置（F♯ / G♭）</strong>で出会います。平均律では、♯6つと♭6つは、まったく同じ鍵盤です。12回の5度で、Cに戻ります（<strong>異名同音</strong>）。12の音階をばらばらに覚える代わりに、1つの羅針盤が手に入ります！
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>時計回り（♯が1つ増える） • 5度上へ</h5>
          <p><code>C → G → D → A → E → B → F♯</code><br>1歩ごとに明るくなります。♯の付く順番：<code>F♯ – C♯ – G♯ – D♯ – A♯ – E♯</code>（覚え方：<em>ファ・ド・ソ・レ・ラ・ミ・シ</em>）。</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>反時計回り（♭が1つ増える） • 4度上へ</h5>
          <p><code>C → F → B♭ → E♭ → A♭ → D♭ → G♭</code><br>温かく、落ち着いた色になります。♭の付く順番はその逆：<code>B♭ – E♭ – A♭ – D♭ – G♭ – C♭</code>（<em>シ・ミ・ラ・レ・ソ・ド・ファ</em>）。</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. 読み方</span>
            <span class="k-ratio-chip">時計のように</span>
          </div>
          <h4>20秒でわかる、五度圏の読み方と使い方</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>外側の輪は長調、内側の輪は平行短調：</strong>どの区切りも、長調のすぐ内側に<strong>平行短調</strong>が並びます（<code>C / Am</code>、<code>G / Em</code>、<code>D / Bm</code>…）。2つは<em>まったく同じ7つの音と調号</em>を使い、短調は半音3つ分低いところ（第6音、<em>ラ</em>）が中心になるだけです。</li>
          <li><strong>♯の調を1秒で当てるコツ：</strong>調号の<em>最後の♯</em>を見て、<strong>半音1つ</strong>上がります。それが長調の主音です！（例：♯が2つ、<code>F♯、C♯</code>なら、<code>C♯</code>の半音上で<strong>ニ長調（D）</strong>）</li>
          <li><strong>♭の調を1秒で当てるコツ：</strong>調号の<em>最後から2番目の♭</em>が、そのまま長調の主音です！（例：♭が3つ、<code>B♭、E♭、A♭</code>なら、最後から2番目で<strong>変ホ長調（E♭）</strong>。<code>♭1つ＝ヘ長調（F）</code>だけは覚えましょう）</li>
          <li><strong>左、中央、右を地図のように読む：</strong>選んだ区切りが<code>I</code>（家）です。左隣はいつも<strong>サブドミナント（IV）</strong>、右隣はいつも<strong>ドミナント（V）</strong>です！</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. なぜ強力なのか</span>
            <span class="k-ratio-chip">音楽での実際の効果</span>
          </div>
          <h4>五度圏がわかると、何が上達する？</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. 作曲やセッションのコードの地図</strong> 上の図で光っている3つの区切りを見てください。主音とその左右の隣だけで、その調の<strong>主なコード6つ全部</strong>（外側に<code>IV – I – V</code>、内側に<code>ii – vi – iii</code>）がそろいます！ ポップス、ロック、フォークの何千ものヒット曲が、この一切れだけでできています。
          </div>
          <div class="physics-fact-item">
            <strong>2. 楽な移調とカポの計算</strong> 歌うには高すぎる？ 3つの区切りのまとまりを、円に沿って時計回りか反時計回りにずらしましょう。関係はそのままです（ハ長調の<code>I–V–vi–IV</code>は、<code>G–D–Em–C</code>や<code>F–C–Dm–B♭</code>になります）。
          </div>
          <div class="physics-fact-item">
            <strong>3. 自然な転調</strong> 隣どうしの調は、<strong>音が1つしか</strong>違いません（7つのうち6つが共通！）。だからCメロへの転調が、なめらかに聞こえます。円の反対側（6歩、トライトーンの位置）へ跳ぶと、ほとんどの音が変わり、映画のような衝撃が生まれます。
          </div>
          <div class="physics-fact-item">
            <strong>4. 聴き取りと読譜が速くなる</strong> ジャズやポップスの有名な進行（<code>iii – vi – ii – V – I</code>）では、根音が円の上を1つずつ<em>反時計回り</em>に進みます（<code>E → A → D → G → C</code>）！ 耳が当てずっぽうではなく、図形としてコードの根音を先読みするようになります。
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. 練習のしかた</span>
            <span class="k-ratio-chip">弾いて、聴く</span>
          </div>
          <h4>五度圏を使った、効果の高い4つの練習</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>「CとGだけ」の癖を破る：</strong>新しいフレーズ、音階、コード進行を、1日1歩ずつ時計回り（<code>C → G → D → A</code>）か、管楽器に向いた♭の調へ反時計回り（<code>F → B♭ → E♭ → A♭</code>）に動かしましょう。12日で、鍵盤や指板を一周できます。</li>
          <li><strong>五度の連なりを聴く（<code>vi–ii–V–I</code>）：</strong>12時へ向かって戻っていきます。どのコードも小さなドミナントのように、次の区切りへ引っぱられます！ 下のボタンで、その引力をハ長調で聴いてみましょう。</li>
          <li><strong>隣の色を1つ借りる（副属和音）：</strong>ハ長調で、<code>G（V）</code>の前にもっと勢いがほしいときは？ 時計回りに1歩進んで<code>F♯</code>を借りましょう。マイナーの<code>ii（Dm）</code>が、Gをまっすぐ指す明るい<strong>D7（V/V）</strong>に変わります！</li>
          <li><strong>曲の中で、温かい引力と明るい引力を比べる：</strong>円を左へ進む（<code>I → IV → ♭VII</code>）と、落ち着いてソウルフルに、右へ進む（<code>I → V → V/V</code>）と、わくわくと明るく響きます。</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ 五度圏の引力を聴く（Am–Dm–G7–C）</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ 時計回りの高まりを聴く（C–D (V/V)–G–C）</button>
        </div>
      </div>
    </details>
  `;
}
function renderInstrumentModuleHTML_JA(refKey) {
  const mod = INSTRUMENT_MODULES_DATA_JA[refKey];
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
        <span class="inst-meta-pill">音域：${item.range}</span>
        <span class="inst-meta-pill">${item.tuning}</span>
      </div>
      <p><strong>役割：</strong>${item.role}</p>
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
        <span class="k-card-tag tag-lilac">奏法と聴き方のコツ</span>
        <span class="k-ratio-chip">もっと詳しく</span>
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
function getIntervalNamingGuideHTML_JA() {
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
}
function renderKeysReferenceHTML_JA(circleFilter = "all") {
  const keys = circleFilter === "all"
    ? KEYS_CIRCLE_DATA_JA
    : circleFilter === "sharps-flats"
      ? KEYS_CIRCLE_DATA_JA.filter(k => k.group === "sharp" || k.group === "flat")
      : KEYS_CIRCLE_DATA_JA.filter(k => k.group === circleFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. 基本の考え方</span>
        <span class="k-ratio-chip">調性と調号</span>
      </div>
      <h4>音階と調：調とはいったい何？</h4>
      <p>
        <strong>音階</strong>は、音を高さの順に並べたものです（例：C–D–E–F–G–A–B–C）。<strong>調</strong>は、中心になる音のまわりにできる<em>引力の仕組み</em>全体を表します。落ち着く場所（<strong>主音</strong>）、種類（明るい<strong>長調</strong>か、深みのある<strong>短調</strong>か）、そして<strong>調号</strong>によってどの音に♯や♭が付くかを決めます。
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>調号はなぜあるの？</strong> 長音階は、いつもまったく同じ並びです：<code>全 – 全 – 半 – 全 – 全 – 全 – 半</code>（3と4の間、7と8の間が半音）。Cから<code>G</code>に移ると、第7音（<code>F</code>）が低すぎます。<code>F♯</code>に上げると、本来の導音に戻ります。
        </div>
        <div class="physics-fact-item">
          <strong>調号と臨時記号</strong>
          <strong>調号</strong>は音部記号のすぐ右に書かれ、曲全体に効きます。小節の中の<strong>臨時記号</strong>は、次の小節線までだけ効き、一時的に響きの色を変えます。
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>見て、聴いて確かめる：</strong>コードと転調をその場で聴ける、動く五度圏を開きましょう。</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">五度圏を開く →</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. 五度圏の仕組み</span>
        <span class="k-ratio-chip">3:2 → 12の調</span>
      </div>
      <h4>12の調が、時計のようにきれいに並ぶわけ</h4>
      <p>
        オクターブ（2:1）の次に強い音の結びつきが、<strong>完全5度（3:2）</strong>です。5度ずつ時計回りに進むと（<code>C → G → D → A → E → B → F♯</code>）、調ごとに新しい<strong>♯</strong>が1つ増えます。4度ずつ反時計回りに進むと（<code>C → F → B♭ → E♭ → A♭ → D♭ → G♭</code>）、1歩ごとに新しい<strong>♭</strong>が1つ増えます。
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>時計回り：♯の調</h5>
          <p><strong>♯の調の順番：</strong><em>G、D、A、E、B、F♯</em>。<br><strong>♯の付く順番：</strong><code>F♯ – C♯ – G♯ – D♯ – A♯ – E♯</code>（「<em>ファ・ド・ソ・レ・ラ・ミ・シ</em>」と覚えます。いちばん新しい♯は、いつも第7音、つまり導音です！）</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>反時計回り：♭の調</h5>
          <p><strong>♭の調の順番：</strong><em>F、B♭、E♭、A♭、D♭、G♭</em>。<br><strong>♭の付く順番：</strong><code>B♭ – E♭ – A♭ – D♭ – G♭ – C♭</code>（「<em>シ・ミ・ラ・レ・ソ・ド・ファ</em>」と覚えます）。コツ：<strong>最後から2番目の♭</strong>が、長調の主音です！</p>
        </div>
      </div>
      <p class="k-tip"><strong>ピタゴラスコンマと異名同音：</strong>純正な3:2の5度を12回重ねると、7オクターブを約23.5セント超えてしまいます（<em>ピタゴラスコンマ</em>）。今の<strong>12平均律</strong>は、このわずかなずれを12個の5度に均等に分けています。そのため<code>嬰ヘ長調</code>（♯6つ）と<code>変ト長調</code>（♭6つ）は、まったく同じ鍵盤でぴったり重なります。</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. 12の調の図鑑</h2>
    </div>

    <div class="k-filter-row" aria-label="Filter keys by signature">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">12の調すべて</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">C / Am（調号なし）</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">♯の調</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">♭の調</button>
    </div>

    <div class="knowledge-list">
      ${keys.map(k => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${k.group === "sharp" ? "tag-peach" : k.group === "flat" ? "tag-lilac" : "tag-sage"}">${k.sigBadge}</span>
            <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
          </div>
          <h4>${k.majorName}と平行短調${k.minorName}</h4>
          <p><strong>調号：</strong>${k.accidentalList}</p>
          <p><strong>音階の上の三和音：</strong><code>${k.chords}</code></p>
          <p class="k-tip">${k.instrumentTip}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ ${k.majorName}のカデンツ</button>
            <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. 短音階の3つの種類</span>
        <span class="k-ratio-chip">短音階が3つあるわけ</span>
      </div>
      <h4>自然・和声・旋律短音階（イ短調の例）</h4>
      <p>
        長音階の形は1つですが、短調の音楽は、互いに補い合う3つの形を使います。自然短音階には、主音へ半音で進む導音がないからです（<code>G → A</code>は全音で、<code>G♯ → A</code>ほど強く引っぱりません）。
      </p>
      <ul class="k-physics-list">
        <li><strong>自然短音階（エオリア）：</strong>平行長調とまったく同じ調号を使います（<code>A–B–C–D–E–F–G–A</code>）。素朴で、自然で、落ち着いた響きです。</li>
        <li><strong>和声短音階：</strong>第7音を上げます（<code>G → G♯</code>）。すると、Vのコードが推進力のある<strong>メジャーのドミナント（E7）</strong>になります。<code>F</code>と<code>G♯</code>の間には、異国風の、半音3つ分の跳躍（増2度）が残ります。</li>
        <li><strong>旋律短音階：</strong>歌やベースがなめらかに進めるように、上行では第6音も上げて、その跳躍をなくします（<code>F → F♯、G → G♯</code>）。クラシックでは、下行で自然短音階に戻ることが多く、ジャズでは、上行でも下行でも上げた形を使います。</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ イ短調の自然短音階</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ イ短調の和声短音階</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ イ短調の旋律短音階</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. 調どうしの関係と転調</span>
        <span class="k-ratio-chip">調を変える</span>
      </div>
      <h4>調はどう関係し、どうなめらかにつながる？</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>平行調（半音3つ分の差）</strong> まったく同じ音と調号を使います：<code>ハ長調 ↔ イ短調</code>、<code>ト長調 ↔ ホ短調</code>。中心が移るだけなので、とても自然です。
        </div>
        <div class="physics-fact-item">
          <strong>同主調（主音が同じ）</strong> 主音はそのままで、長調と短調の色だけが入れ替わります：<code>ハ長調 ↔ ハ短調</code>（♭3つ分の差！）。明るい「ピカルディの3度」のように、気分を劇的に変えます。
        </div>
        <div class="physics-fact-item">
          <strong>近親調（五度圏の隣）</strong> 時計回りか反時計回りに1つ隣の調（<code>ハ長調 ↔ ト長調</code>や<code>ヘ長調</code>）は、音が1つしか違いません。両方の調に共通の和音（<code>Am</code>など）が、気づかないうちに橋渡しをします。
        </div>
        <div class="physics-fact-item">
          <strong>3度関係の転調と、終盤の半音上げ</strong> 3度離れた調への移動（<code>C → A♭</code>や<code>E</code>）は、たくさんの調号が一度に変わり、映画のような魔法が生まれます。J-POPでもおなじみの、最後のサビで半音か全音上げる転調は、一気に勢いを加えます。
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ 同主調 C ↔ Cm</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ 3度関係 C → A♭ → C</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. 移調楽器と調の色</span>
        <span class="k-ratio-chip">合奏の実際</span>
      </div>
      <h4>管楽器の調号が、ピアノと違うわけ</h4>
      <p>
        ピアノ、弦楽器、フルートの楽譜は<strong>実音（C）</strong>で書かれます。一方、多くの管楽器は移調して書かれます。大きさの違う楽器でも、同じ指づかいで吹けるようにするためです。
      </p>
      <ul class="k-physics-list">
        <li><strong>B♭管（トランペット、クラリネット、テナーサックス）：</strong>楽譜の<code>C</code>が、実音の<code>B♭</code>で鳴ります（トランペットとクラリネットでは長2度下。テナーサックスはさらに1オクターブ低く、長9度下）。合奏が<code>変ロ長調（♭2つ）</code>のとき、トランペットの楽譜は、すっきりした<code>ハ長調（調号なし）</code>です！</li>
        <li><strong>E♭管（アルトサックス、バリトンサックス）：</strong>楽譜の<code>C</code>が、実音の<code>E♭</code>で鳴ります（アルトサックスでは長6度下。バリトンサックスはさらに1オクターブ下）。合奏が<code>変ホ長調（♭3つ）</code>のとき、アルトサックスは楽々と<code>ハ長調</code>で吹いています。</li>
        <li><strong>F管（ホルン、イングリッシュ・ホルン）：</strong>楽譜の<code>C</code>が、完全5度下の実音<code>F</code>で鳴ります。</li>
      </ul>
      <p class="k-tip"><strong>調の「性格」：</strong>平均律が広まる前は、音程の広さがそろっていなかったので、調ごとに独特の味わいがありました（温かい<em>変ニ長調</em>、輝かしい<em>ニ長調</em>）。今の12の調は、計算の上では同じです。それでも本物の楽器では、開放弦、管の響き、歌いやすい音域によって、調ごとに色が違います。</p>
    </article>
  `;
}
function renderModesReferenceHTML_JA(familyFilter = "all") {
  const list = familyFilter === "all"
    ? MODES_ENCYCLOPEDIA_JA
    : MODES_ENCYCLOPEDIA_JA.filter(m => m.family === familyFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">基本の考え方</span>
        <span class="k-ratio-chip">同じ鍵盤か、同じ主音か</span>
      </div>
      <h4>モードとは、いったい何？</h4>
      <p>
        <strong>モード（旋法）</strong>は、まったく同じ音の集まりを使いながら、別の音を<strong>落ち着く中心（主音）</strong>にしたときに生まれます。ピアノの白鍵（ハ長調の音）だけを弾くと、始める音ごとに、全音と半音の並びが変わります。<code>D</code>から始めれば<em>ドリア</em>、<code>E</code>なら<em>フリジア</em>、<code>F</code>なら<em>リディア</em>、<code>G</code>なら<em>ミクソリディア</em>、<code>A</code>なら<em>エオリア</em>、<code>B</code>なら<em>ロクリア</em>です。
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. 平行の関係（同じ鍵盤）</h5>
          <p>鍵盤の場所を覚えるのに便利です。「Dドリアは、ハ長調とまったく同じ鍵盤」。ただ、はじめのうちは耳には難しいかもしれません。Cがまだ家のように聞こえるからです。</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. 同主の関係（主音が同じ！）</h5>
          <p><strong>耳の練習の決め手：</strong>7つのモードを、すべて<code>C</code>から弾いてみましょう！ すると、たった1つの特性音で、雰囲気がすぐにわかります（例：<code>C → F♯</code>＝リディア、<code>C → B♭</code>＝ミクソリディア）。</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">モードの明るさの順番</span>
        <span class="k-ratio-chip">明るい → 暗い</span>
      </div>
      <h4>明るさの順に並べる（五度圏に沿って）</h4>
      <p>
        7つの教会旋法を、1〜7の順ではなく、明るいほうから暗いほうへ並べると、1歩ごとに<strong>音が1つだけ半音下がります</strong>。五度圏とぴったり同じ順番です。
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. リディア（♯4）</span>
        <span class="mode-spec-chip">2. イオニア</span>
        <span class="mode-spec-chip">3. ミクソリディア（♭7）</span>
        <span class="mode-spec-chip">4. ドリア（♭3、♭7）</span>
        <span class="mode-spec-chip">5. エオリア（＋♭6）</span>
        <span class="mode-spec-chip">6. フリジア（＋♭2）</span>
        <span class="mode-spec-chip is-dark">7. ロクリア（＋♭5）</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="Filter modes">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">すべて（${MODES_ENCYCLOPEDIA_JA.length}）</button>
      <button class="k-filter-pill ${familyFilter === "major" ? "active" : ""}" aria-pressed="${familyFilter === "major"}" data-mfilter="major">長調系（3）</button>
      <button class="k-filter-pill ${familyFilter === "minor" ? "active" : ""}" aria-pressed="${familyFilter === "minor"}" data-mfilter="minor">短調系（4）</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">短音階の変化形（2）</button>
    </div>

    <div class="knowledge-list">
      ${list.map(m => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${m.family === "major" ? "tag-peach" : m.family === "minor" ? "tag-lilac" : "tag-sage"}">${m.familyLabel} • ${m.brightness}</span>
            <span class="k-ratio-chip">${m.formula}</span>
          </div>
          <h4>${m.name}（${m.rootLabel}の例）</h4>
          <p class="k-char">${m.stammton}</p>
          <p><strong>特性音：</strong>${m.charNote}</p>
          <p class="k-step-row"><strong>音階の並び：</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
          <p>${m.desc}</p>
          <p>${m.usage}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-mode-scale="${m.id}">▶ 音階（${m.rootLabel}）</button>
            <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ コードループ：${m.vamp}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">作曲とモードの和声</span>
        <span class="k-ratio-chip">モードの中心を保つ</span>
      </div>
      <h4>長調に戻らずに、モードで曲を書くには</h4>
      <ul class="k-physics-list">
        <li><strong>元の調のトライトーンを避ける：</strong>ハ長調の音の中では、<code>F</code>と<code>B</code>がG7のトライトーンを作り、耳をまっすぐCへ引き戻します。DドリアやGミクソリディアで書くときは、G7 → Cを避けると、選んだモードが主役のままです。</li>
        <li><strong>2つのコードのループを使う：</strong>長い4つのコードの連なりではなく、主和音と、<strong>特性音</strong>を見せる隣のコードを、ゆったり往復します（例：Cドリアの<code>Cm – F</code>は、明るい<code>A</code>を際立たせます）。</li>
        <li><strong>持続音で支える：</strong>低音で根音と5度を伸ばすと、モードの中心がすぐに定まり、その上で旋律の色がくっきり浮かび上がります。</li>
      </ul>
    </article>
  `;
}
function renderNotationReferenceHTML_JA() {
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
        <span class="k-card-tag tag-peach">1. 5本の線、五線</span>
        <span class="k-ratio-chip">線と間</span>
      </div>
      <h4>音の高さと時間は、紙の上でどう表される？</h4>
      <p>
        楽譜は、音楽のグラフのようなものです。<strong>縦の軸</strong>は音の高さ（上に行くほど高く、下に行くほど低い）、<strong>横の軸</strong>は、左から右へ進む時間を表します。
      </p>
      <ul class="k-physics-list">
        <li><strong>いつも下から数える：</strong>五線には<strong>5本の線</strong>（いちばん下が第1線、いちばん上が第5線）と、その間の<strong>4つの間（かん）</strong>があります。</li>
        <li><strong>線 – 間 – 線と交互に：</strong>線からすぐ隣の間へ動くと、音名がちょうど<strong>1つ</strong>上がるか下がります（<code>C → D → E → F → G → A → B</code>、ド → レ → ミ → ファ → ソ → ラ → シ）。</li>
        <li><strong>音部記号があるわけ：</strong>5本の線だけでは、音の高さは決まりません。<strong>音部記号</strong>が、ある線に基準の音を1つ決めるので、ほかの音もすべて決まります。</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. 音名とオクターブ</span>
        <span class="k-ratio-chip" dir="ltr">C2 • C3 • C4 • C5</span>
      </div>
      <h4>どのC？ オクターブの番号、真ん中のド、一点ハ</h4>
      <p>
        7つの音名<code>C D E F G A B</code>は、鍵盤全体で繰り返されます。だから文字だけでは、並びの中の<em>どの</em>鍵盤かはわかっても、<em>どこ</em>にあるかはわかりません。オクターブを付けると、鍵盤が1つに決まります。<code>C4</code>は、ただのCではなく、真ん中のドです。
      </p>
      <ul class="k-physics-list">
        <li><strong>どのオクターブもCから始まる：</strong>オクターブの番号は、<code>C</code>から<code>B</code>まで同じで、次のCで変わります。だから<code>B3</code>は、すぐ<em>下</em>の音で、<code>C4</code>より上ではありません。</li>
        <li><strong>国際式の表記：</strong>真ん中のドは<code>C4</code>、チューニングのラは<code>A4</code>＝440 Hzです。1オクターブ上は<code>C5</code>、1オクターブ下は<code>C3</code>。ピアノは<code>A0</code>から<code>C8</code>まであります。</li>
        <li><strong>ヘルムホルツ式（ドイツ）と日本の音名：</strong>大文字と小文字、そして印を使います。<code>C</code>＝C2（日本では、ひらがなの「は」）、<code>c</code>＝C3（カタカナの「ハ」）、<code>c'</code>＝C4（一点ハ）、<code>c''</code>＝C5（二点ハ）、<code>c'''</code>＝C6（三点ハ）。さらに低い音は、<code>C₁</code>＝C1（下一点は）、<code>C₂</code>＝C0（下二点は）です。</li>
        <li><strong>なぜ大文字と小文字？</strong> 昔のドイツのオルガンの記譜法に由来します。低い音は大文字、高い音は小文字で書き、オクターブが上がるごとに、文字の上に線を足しました。日本の「一点」「二点」も、同じ考え方です。小文字のコツ：印の数＋3＝オクターブの番号。</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>ヘ音記号：C2、C3、C4</h5>
          <p>1オクターブずつ離れた3つのCです。<code>C2</code>は下第2線、<code>C3</code>は第2間、<code>C4</code>は上第1線にあります。</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C2</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ C3</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>ト音記号：C4、C5、C6</h5>
          <p>続きはト音記号です。<code>C4</code>は下第1線、<code>C5</code>は第3間、<code>C6</code>は上第2線にあります。</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ C5</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ C6</button>
          </div>
        </div>
      </div>
      <p><strong>ピアノの全オクターブを一目で：</strong></p>
      <ul class="k-physics-list">
        <li><strong>オクターブ0</strong>（<code>C₂ – B₂</code>）：ピアノのいちばん低い3つの鍵盤だけ。<code>A0</code>（27.5 Hz）から始まります。</li>
        <li><strong>オクターブ1</strong>（<code>C₁ – B₁</code>）：とても低い音。コントラバスやエレキベースのいちばん低い<code>E1</code>（41 Hz）など。</li>
        <li><strong>オクターブ2</strong>（<code>C – B</code>）：チェロのC線や、ギターのいちばん低い<code>E2</code>など。</li>
        <li><strong>オクターブ3</strong>（<code>c – b</code>）：男声の中心の音域。ヴァイオリンのいちばん低い音は<code>G3</code>です。</li>
        <li><strong>オクターブ4</strong>（<code>c' – b'</code>、一点）：真ん中のドと、チューニングの<code>A4</code>＝440 Hz。</li>
        <li><strong>オクターブ5</strong>（<code>c'' – b''</code>、二点）：高い女声、フルート、ヴァイオリン。</li>
        <li><strong>オクターブ6</strong>（<code>c''' – b'''</code>、三点）：ピッコロと、ソプラノの最高音。「夜の女王」は<code>F6</code>まで歌います。</li>
        <li><strong>オクターブ7</strong>（<code>c'''' – b''''</code>、四点）：この上にあるのは、ピアノのいちばん高い鍵盤<code>C8</code>だけです。</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>Lauscherでは：</strong>音符の下の表示は、設定の「音名」に従います。「国際式」では<code>C4</code>、<code>F♯5</code>、<code>B2</code>、「ドイツ式」では<code>c'</code>、<code>fis''</code>、<code>H</code>と表示します。</div>
        <div><strong>キーボードとDAWに注意：</strong>真ん中のドを<code>C3</code>と呼び、<code>C4</code>とは呼ばないソフトや楽器があります（Ableton Liveやヤマハのキーボードなど）。MIDI番号なら間違いありません。真ん中のドは、いつも60番です。</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. 3つの主な音部記号（と特別な音部記号）</span>
        <span class="k-ratio-chip">ト音 • ヘ音 • アルト</span>
      </div>
      <h4>同じ鍵盤をのぞく3つの窓</h4>
      <p>
        光るオレンジの線は、それぞれの音部記号の<strong>基準の音</strong>を示します。その1つの目印を覚えれば、ほかの線や間もすぐに読めます。
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>ト音記号（G）</h5>
          <p>真ん中の渦巻きが、<strong>下から2番目の線＝G4（ソ）</strong>を囲んでいます。歌（ソプラノ／アルト）、ヴァイオリン、フルート、トランペット、ギター、ピアノの右手に使います。</p>
          <p><strong>覚え方（下から上へ）：</strong>線は<em>E4 – G4 – B4 – D5 – F5</em>（「ミ・ソ・シ・レ・ファ」）、間は<em>F4 – A4 – C5 – E5</em>（「ファ・ラ・ド・ミ」）。</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ 基準のG4を聴く</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>ヘ音記号（F）</h5>
          <p>2つの点が、<strong>下から4番目の線＝F3（ファ）</strong>をはさんでいます。ピアノの左手、チェロ、コントラバス、エレキベース、トロンボーン、ファゴット、低い声に使います。</p>
          <p><strong>覚え方（下から上へ）：</strong>線は<em>G2 – B2 – D3 – F3 – A3</em>（「ソ・シ・レ・ファ・ラ」）、間は<em>A2 – C3 – E3 – G3</em>（「ラ・ド・ミ・ソ」）。</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ 基準のF3を聴く</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>アルト記号（ハ音記号）</h5>
          <p>真ん中のくぼみが、<strong>第3線（ちょうど中央）＝真ん中のド（C4）</strong>をまっすぐ指しています。ヴィオラでいつも使う音部記号で、昔の声楽の楽譜にも出てきます。</p>
          <p><strong>左右対称のコツ：</strong><code>C4</code>がちょうど中央にあるので、上へ<em>E4</em>（第4線）と<em>G4</em>（第5線）、下へ<em>A3</em>（第2線）と<em>F3</em>（第1線）と読めます。</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ 基準のC4を聴く</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>同じ真ん中のド（C4）が、3つの音部記号をつなぐ：</strong><strong>ト音記号</strong>では、C4は<em>下</em>第1線、<strong>アルト記号</strong>では<em>ちょうど中央（第3線）</em>、<strong>ヘ音記号</strong>では<em>上</em>第1線にあります！</div>
        <div><strong>特別な音部記号：</strong><strong>テノール記号</strong>は、同じハ音記号を第4線に置いたもので、チェロ、ファゴット、トロンボーンの高い音域に使います。小さな8が上や下に付いたト音記号は、ピッコロやギターの音を1オクターブずらして書くので、加線が増えません。</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. 加線3本までを読む</span>
        <span class="k-ratio-chip">加線 ±3本</span>
      </div>
      <h4>ゆっくり数えずに、五線の外を読む</h4>
      <p>
        音符が第5線より上や、第1線より下へ出ると、<strong>加線</strong>と呼ばれる短い線が、その音符のところだけ五線を延ばします。この練習では、<strong>上下それぞれ3本まで</strong>の加線を扱います。オーケストラ、バンド、ピアノの楽譜に必要な範囲です。
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>ト音記号：加線 ±3本</h5>
          <p>左：下第3線、下第2線、下第1線（<code>F3 – A3 – C4</code>）、中央：第3線<code>B4</code>、右：上第1線、上第2線、上第3線（<code>A5 – C6 – E6</code>）。</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>ヘ音記号：低い音域と高いフレーズ</h5>
          <p>五線の下：加線3本で、<code>E2 – C2</code>から低い<code>A1</code>まで。五線の上：真ん中のド（<code>C4</code>）を越えて、<code>E4</code>と<code>G4</code>まで。</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>五線の外の目印を2つ覚える：</strong>毎回線を数えるのではなく、第1と第2の加線を覚えましょう（ト音記号の下は<code>C4</code>と<code>A3</code>、上は<code>A5</code>と<code>C6</code>）。そこから、すぐ上やすぐ下の音を読みます。</li>
        <li><strong>線から線、間から間への跳躍：</strong>1本の加線から次の加線へ進むと、いつも<strong>3度</strong>です（三和音の積み重ねと同じです！）。</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. 臨時記号と音名の表記</span>
        <span class="k-ratio-chip">♯ • ♭ • BとH</span>
      </div>
      <h4>黒鍵、異名同音、国際式とドイツ式の表記</h4>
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
            <li><strong>シャープ（<code>♯</code>）：</strong>音を<strong>半音1つ</strong>上げます（鍵盤1つ右へ）。<code>F</code>が<code>F♯</code>になります。</li>
            <li><strong>フラット（<code>♭</code>）：</strong>音を<strong>半音1つ</strong>下げます（鍵盤1つ左へ）。<code>G</code>が<code>G♭</code>になります。</li>
            <li><strong>異名同音：</strong>ピアノでは、<code>F♯</code>と<code>G♭</code>はまったく同じ鍵盤です。楽譜での書き方で、和声がどちらへ進むかがわかります。</li>
            <li><strong>ドイツ式と国際式：</strong>ドイツ式では、Bを<strong>H</strong>、B♭を<strong>B</strong>と書きます！ 日本でも、クラシックの現場ではドイツ式がよく使われます。<em>設定</em>でいつでも切り替えられます。</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. 調号と初見読譜</span>
        <span class="k-ratio-chip">全体の♯/♭＋♮</span>
      </div>
      <h4>記号が五線全体に効くとき</h4>
      <p>
        音符ごとに<code>♯</code>や<code>♭</code>を書く代わりに、調号を<strong>音部記号のすぐ右</strong>に書きます。同じ名前の音すべてに、<strong>どのオクターブでも</strong>自動的に効きます。取り消せるのは、ナチュラル（<code>♮</code>）だけです。
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>♯の調（順番：F♯ – C♯ – G♯ – D♯ – A♯ – E♯）</h5>
          <p><strong>ニ長調（♯2つ）</strong>では、書かれた<code>F</code>はすべて<code>F♯</code>、<code>C</code>はすべて<code>C♯</code>として弾きます。3つ目の音符の前の<code>♮</code>だけが、白鍵の<code>F</code>に戻します。</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>♭の調（順番：B♭ – E♭ – A♭ – D♭ – G♭ – C♭）</h5>
          <p><strong>変ホ長調（♭3つ）</strong>では、<code>B♭</code>、<code>E♭</code>、<code>A♭</code>が最初から五線全体に効きます。ナチュラル（<code>♮</code>）で取り消すまで、その線や間の音はすべて下がります。</p>
        </div>
      </div>
    </article>
  `;
}
function renderPhysicsReferenceHTML_JA() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. 音が生まれる仕組み</span>
        <span class="k-ratio-chip">約343 m/s</span>
      </div>
      <h4>震える空気からサイン波へ</h4>
      <p>
        ギターの弦をはじいたり、ハミングを始めたりすると、何かがすばやく行ったり来たりします。その小さな振動が近くの空気の分子を押し、圧力の波が<strong>1秒に約343 m</strong>の速さで部屋に広がります。波が耳に届くと、鼓膜がまったく同じリズムで震え、脳がそれを音楽に変えます。
      </p>
      <p>
        公園のブランコが、なめらかに揺れるところを思い浮かべてください。そのやさしい動きを時間に沿って描くと、<strong>サイン波</strong>（<em>正弦波</em>）になります。自然界でいちばん純粋な部品で、<strong>1つの周波数だけ</strong>でできています。でも本物の楽器は、たくさんの波が同時に混ざるので、もっと複雑な形に揺れます。
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>純粋なサイン波（1つの周波数）</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>角のない、なめらかなS字の曲線。音叉ややわらかい口笛のように、澄んで素直に聞こえます。</span>
        </div>
        <div class="wave-compare-card">
          <strong>本物の音（基音＋倍音）</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>いくつものサイン波が重なります。その山と谷が、楽器それぞれの声を作ります。</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>ヘルツ（Hz）＝速さ</strong>
          <span><code>65 Hz</code>（低い<code>C2</code>）は、1秒に65回震えます。実際の空気の波の長さは<strong>5.24 m</strong>です！ <code>440 Hz</code>（<code>A4</code>）では、わずか<strong>78 cm</strong>になります。</span>
        </div>
        <div class="physics-fact-chip">
          <strong>オクターブ＝2倍の速さ</strong>
          <span>耳が感じるのは、Hzの差ではなく比率です。<code>220 → 440 Hz</code>（+220 Hz）と<code>440 → 880 Hz</code>（+440 Hz）は、まったく同じ幅に聞こえます。どちらも2:1です！</span>
        </div>
        <div class="physics-fact-chip">
          <strong>振幅＝音量</strong>
          <span>波がどれだけ強く振れるか（デシベル、dB）で、音の大きさが決まります。音の高さは変わりません。</span>
        </div>
        <div class="physics-fact-chip">
          <strong>波の形＝音色</strong>
          <span>なめらかな波は、フルートのようにやわらかい音。ぎざぎざの波は、トランペットや歪んだギターのように鋭く明るい音です。</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>聴いてみる – オクターブの跳躍と、C4（261.6 Hz）の波の形：</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ 純粋なサイン波</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ 三角波（やわらかめ）</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ ノコギリ波（鋭い）</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. 周波数スペクトル</span>
        <span class="k-ratio-chip">20 Hz〜20 kHz</span>
      </div>
      <h4>音の指紋：1つの音の中には何がある？</h4>
      <p>
        ピアノとギターが、まったく同じ<code>C4</code>を弾いても、一瞬で聴き分けられます。中心の高さは同じなのに！ 秘密は<strong>周波数スペクトル</strong>にあります。本物の音は、同時に鳴るたくさんのサイン波のチームなのです。
      </p>
      <p>
        スペクトル（音楽アプリのイコライザーの表示のようなもの）は、音のレントゲン写真です。いちばん左が基音（<code>1×</code>）、右へ向かって、より速い倍音（<code>2×</code>〜<code>10×</code>）が並びます。下の音を選んで、その成分を見て、聴いてみましょう。
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>純粋なサイン波：</strong> 1×のところに、棒が1本だけ。倍音はありません。色を付ける高い成分がないので、とても澄んで、少しそっけなく聞こえます。">▶ サイン波（C4）</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>ピアノ（サンプル）：</strong> しっかりした基音を、丸い低めの倍音が支え、高くなるほどゆるやかに減ります。これがピアノの豊かで温かい響きです。">▶ ピアノのサンプル（C4）</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>ギター（サンプル）：</strong> はじいた弦は、真ん中や上の棒にずっと多くのエネルギーをもっています。明るさと、はじいた瞬間の鋭さがここにあります。">▶ ギターのサンプル（C4）</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>ストリングス（サンプル）：</strong> 弓は、高い倍音（6×〜10×）にもエネルギーを送り続けます。ミックスの中でもよく通る、絹のような輝きが生まれます。">▶ ストリングスのサンプル（C4）</button>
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
          <strong>純粋なサイン波：</strong>1×のところに、棒が1本だけ。倍音はありません。色を付ける高い成分がないので、とても澄んで、少しそっけなく聞こえます。
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>低音（20〜250 Hz）</strong>
          <span>キックドラム、ベースライン、低い土台。頭で考えるより先に、胸で感じることも多い長い波です。</span>
        </div>
        <div class="physics-fact-chip">
          <strong>中音と温かさ（250 Hz〜2 kHz）</strong>
          <span>歌、ピアノの響き、ギターのコード。音の厚みを作りますが、多すぎると箱の中のような音になります。</span>
        </div>
        <div class="physics-fact-chip">
          <strong>輪郭と鋭さ（2〜6 kHz）</strong>
          <span>子音（「タ」「カ」）、ピックの音、スネアの歯切れ。人の耳がとくに敏感なところです。</span>
        </div>
        <div class="physics-fact-chip">
          <strong>空気感ときらめき（6〜20 kHz）</strong>
          <span>シンバルの響き、歌の息、人の聴力の上限まで続く細かなきらめき。</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. 波の実験室</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ 波を止める</button>
      </div>
      <h4>2つの波が重なるところを見る</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        点線は、<strong>根音（緑）の1周期</strong>を示します。その下が<strong>2つ目の音（オレンジ）</strong>、いちばん下が、鼓膜に届く<strong>重なった波</strong>です。
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_JA["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">オクターブ（2:1）</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">5度（3:2）</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">4度（4:3）</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">長3度（5:4）</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">短3度（6:5）</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">長6度（5:3）</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">トライトーン（45:32）</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">短2度（16:15）</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. 自然の中の音階</span>
        <span class="k-ratio-chip">基音の1倍〜12倍</span>
      </div>
      <h4>定常波と倍音列（第1〜第12倍音）</h4>
      <p>
        ギターの弦の両端を固定してはじくと、端は動けません。そこで弦は、全体が1つの弓形で揺れると同時に、2つに分かれて（2倍の速さ）、3つに分かれて（3倍の速さ）、4つに分かれて（4倍）…と揺れます。つまり、たった1つの音の中に、倍音のはしごが丸ごと隠れているのです！
      </p>
      <p>
        下のタイルをタップしてみましょう！ 紫で示した<strong>7</strong>と<strong>11</strong>（「アルプホルンのファ」）に注目してください。ピアノの鍵盤の<em>ちょうど間</em>にある、自然のままの倍音です。
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_JA.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">第${ot.num}倍音</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>長三和音が安定して聞こえるわけ：</strong>倍音<strong>4 : 5 : 6</strong>は、低いほうで自然に明るい長三和音を作ります。純正な短三和音は、ずっと上の<strong>10 : 12 : 15</strong>に隠れています！</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_JA.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ 倍音列全体（1〜12）</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ 長三和音の核（4:5:6）</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ 短三和音の核（10:12:15）</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. うなり</span>
        <span class="k-ratio-chip">Hzの差＝1秒の回数</span>
      </div>
      <h4>揺れる波：耳で弦を合わせる</h4>
      <p>
        ほとんど同じ高さの2本の弦を鳴らすと、波の山が重なって（振幅が2倍になり、大きく聞こえる）、そのあと逆さまにぶつかります（一瞬小さくなる）。このゆっくりした「ワウ、ワウ、ワウ」という揺れが<strong>うなり</strong>です。1秒に聞こえる回数は、2つの音の<strong>Hzの差</strong>とぴったり同じ。高さが合うと、うなりは消えます！
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz（440+440 · 揺れなし）</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz（440+442 · 1秒に2回）</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz（440+446 · 速い震え）</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz（440+466 · ざらざらした摩擦）</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. 調律とピアノの折り合い</span>
        <span class="k-ratio-chip">+23.5セントの差</span>
      </div>
      <h4>「完全に純正な」ピアノが、世界に1台もないわけ</h4>
      <p>
        数学の不思議です。数学的に純正な5度（3:2）を12回重ねると、純正な7オクターブを約<strong>23.5セント</strong>超えてしまいます！ ピアノをハ長調に合わせて純正に調律すると、嬰ヘ長調のような遠い調は、ひどく外れて聞こえます。
      </p>
      <p>
        今の音楽を支える賢い解決策が、<strong>平均律</strong>です。オクターブを、まったく同じ広さの12の小さな歩みに分けます。どの曲もどの調でも弾けますが、ピアノの長3度（C–E）は、純正な3度より<strong>14セント高く</strong>なります。理論上の純正律と、本物のピアノのサンプルを聴き比べましょう。
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>純正律（5:4）</h5>
          <p>うなりがなく、なめらかに溶け合います。ただし、すべての調ではきれいに合いません。</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ 純正な3度（5:4 · 揺れなし）</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ 純正なハ長調の三和音</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>ピアノ／平均律（+14セント）</h5>
          <p>本物のピアノのサンプル。わずかに揺らぎますが、12の調すべてできれいに弾けます。</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ ピアノの3度（サンプルC4＋E4）</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ ピアノのハ長調（サンプル）</button>
        </div>
      </div>
    </article>
  `;
}
function renderRhythmInstrumentsHTML_JA(filterCat = "all") {
  const list = filterCat === "all"
    ? RHYTHM_INSTRUMENTS_DATA_JA
    : RHYTHM_INSTRUMENTS_DATA_JA.filter(i => i.category === filterCat);

  const ensembleCard = filterCat === "all" ? `
    <div class="article-highlight-box" style="margin-bottom:0.2rem;">
      <h4>打楽器が1つのグルーヴを分け合う仕組み（周波数の分担）：</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-dark); line-height:1.4;">
        それぞれの楽器に自分の場所があるので、グルーヴはすっきり聞こえます。いちばん下に<strong>キック</strong>、中音域に力強い<strong>スネア</strong>、上できらめく<strong>ハイハットとシェイカー</strong>。
      </p>
      <div class="k-btn-row" style="margin-top:0.35rem;">
        <button class="btn-tool" data-play-rhythm="band-groove">▶ バンドのグルーヴ（キック＋スネア＋ハイハット＋シェイカー）</button>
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
      <p><strong>役割：</strong>${item.role}</p>
      <p>${item.desc}</p>
      ${item.rhythmKey ? `
        <div class="k-btn-row">
          <button class="btn-tool" data-play-rhythm="${item.rhythmKey}">▶ ${item.btnLabel}</button>
        </div>
      ` : ""}
    </article>
  `).join("");
}
function renderRhythmReferenceHTML_JA() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. 拍と拍子</span>
        <span class="k-ratio-chip">拍子</span>
      </div>
      <h4>どんな曲も時間でまとめているもの</h4>
      <p>
        ほとんどすべての音楽は、<strong>拍（ビート）</strong>という一定の鼓動とともに息づいています。拍の速さは<strong>BPM</strong>（<em>beats per minute</em>＝1分間の拍の数）で表します。<strong>拍子</strong>は、拍を繰り返す小節にまとめます。いちばんはっきり感じられるのは、アクセントのある<strong>1拍目（強拍）</strong>です。
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>4/4拍子</strong>
          <span>1小節に4分音符4拍（<strong>1</strong>–2–3–4）。ポップス、ロック、ヒップホップ、ファンクのほとんどを支えています。</span>
        </div>
        <div class="physics-fact-chip">
          <strong>3/4拍子（ワルツ）</strong>
          <span>1小節に4分音符3拍（<strong>1</strong>–2–3）。くるくる回る感じです（<em>「美しく青きドナウ」</em>、<em>「ピアノ・マン」</em>）。</span>
        </div>
        <div class="physics-fact-chip">
          <strong>6/8拍子（複合2拍子）</strong>
          <span>8分音符6つを、3つずつ2つの波にまとめます（<strong>1</strong>-2-3-<strong>4</strong>-5-6）。大きく揺れるバラードでおなじみです（<em>「ナッシング・エルス・マターズ」</em>）。</span>
        </div>
        <div class="physics-fact-chip">
          <strong>5/4拍子（変拍子）</strong>
          <span>3＋2（または2＋3）の不均等なまとまり。デイヴ・ブルーベックのジャズの名曲<em>「テイク・ファイヴ」</em>や、<em>「スパイ大作戦」（ミッション：インポッシブル）</em>のテーマで有名です。</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4拍子</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4 ワルツ</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8 揺れる拍子</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4 変拍子（3+2）</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. 音符の長さと拍の分割</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>1つの鼓動は、どう分けられる？</h4>
      <p>
        バスドラムが一定の拍を支える間に、奏者は拍をさらに細かく分けます（<strong>分割</strong>）。音符のすぐ右に<strong>付点</strong>を付けると、長さが半分だけ延び、「長い–短い」と弾むリズムになります。
      </p>
      <ul class="k-physics-list">
        <li><strong>全音符と2分音符：</strong>4拍または2拍続く、長く伸びる音。</li>
        <li><strong>4分音符：</strong>1拍ごとに1つ（<em>1 – 2 – 3 – 4</em>、ター）。</li>
        <li><strong>8分音符：</strong>1拍に均等に2つ（<em>1と – 2と</em>、タタ）。</li>
        <li><strong>3連符：</strong>1拍に均等に3つ（<em>タタタ – タタタ</em>）。</li>
        <li><strong>16分音符：</strong>1拍に4つ（<em>タカタカ</em>）。ファンクのグルーヴやトラップのハイハットの原動力です。</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ 4分音符（1×）</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ 8分音符（2×）</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ 3連符（3×）</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ 16分音符（4×）</button>
      </div>
    </article>

    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. リズムの輪</span>
        <span class="k-ratio-chip">9つの形 · 1拍</span>
      </div>
      <h4>同じ拍の上で、すべての分割を聴く</h4>
      <p>
        真ん中で4分音符の拍が続きます。外側の形をタップすると、次の拍からなめらかに切り替わります。<strong>自動めぐり</strong>をオンにすると、時計回りに順番に進みます。
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. グルーヴ、バックビート、スウィング</span>
        <span class="k-ratio-chip">表拍と裏拍</span>
      </div>
      <h4>同じ4/4拍子でも、ノリがまったく違うわけ</h4>
      <p>
        リズムがきっちり行進するか、思わず体が揺れるかは、アクセントの場所で決まります。
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>行進とバックビート（2と4）</h5>
          <p><strong>1拍目と3拍目</strong>を強くすると、行進曲のようになります。スネアを<strong>2拍目と4拍目</strong>に移せば（<em>バックビート</em>）、ポップス、ロック、ソウルの始まりです！</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ 行進（1と3）</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ バックビート（2と4）</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>シンコペーションとスウィング／シャッフル</h5>
          <p><strong>シンコペーション</strong>は、強調を弱い裏拍（「と」）へずらします。<strong>スウィング</strong>では、8分音符が不均等に転がります（1:1ではなく、3連符のようなおよそ2:1）。</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ シンコペーションのグルーヴ</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ スウィングのノリ</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. ポリリズムと、曲を手がかりに</span>
        <span class="k-ratio-chip">3対2</span>
      </div>
      <h4>同時に動く2つの時計と、おなじみの曲</h4>
      <p>
        <strong>ポリリズム</strong>は、2つの違う拍の刻みを同時に重ねます。いちばん有名なのが<strong>3対2</strong>です（ウッドブロックが小節を3つに、バスドラムが同じ長さを均等に2つに分けます）。「物理と音」を思い出してください。音の高さでは、まったく同じ<code>3:2</code>の比率が完全5度です！
      </p>
      <div class="k-meta-box">
        <strong>忘れられない曲で拍子を覚える：</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>4/4拍子：</strong>「ウィ・ウィル・ロック・ユー」（クイーン）•「ビリー・ジーン」（マイケル・ジャクソン）</li>
          <li><strong>3/4拍子：</strong>「ピアノ・マン」（ビリー・ジョエル）•ウィンナ・ワルツ</li>
          <li><strong>6/8拍子：</strong>「ナッシング・エルス・マターズ」（メタリカ）•「伝説のチャンピオン」（クイーン）</li>
          <li><strong>5/4拍子：</strong>「テイク・ファイヴ」（デイヴ・ブルーベック）•「スパイ大作戦」のテーマ</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ 「3対2」のポリリズムを聴く</button>
      </div>
    </article>
  `;
}
const INTERVAL_ENCYCLOPEDIA_JA = [{"key":"P1","symbol":"P1","name":"完全1度","semitones":0,"ratio":"1 : 1","ratioExplain":"1 : 1は、2つの音がまったく同じ速さで振動しているという意味です。1つ目の音が1回振動する間に、2つ目の音も1回振動します。つまり、まったく同じ高さの音です。","category":"pure","mood":"完全な溶け合い、落ち着き、同一","physics":"2つの音は、まったく同じ周波数です（たとえば261.6 Hzと261.6 Hz）。音の波がぴったり重なります。","songsAsc":"「ワン・ノート・サンバ」（同じ高さが続く歌い出し）、ABBA「サンキュー・フォー・ザ・ミュージック」の冒頭（最初の2音節）","songsDesc":"リズミカルなフックで繰り返される音（レディー・ガガ「ポーカー・フェイス」の冒頭など）"},{"key":"m2","symbol":"m2","name":"短2度","semitones":1,"ratio":"16 : 15","ratioExplain":"16 : 15は、上の音が下の音よりほんの少しだけ速く振動しているという意味です。波の山がそろうのは16回に1度（下の音では15回に1度）だけ。その間に、鋭いうなりが生まれます。","category":"tension","mood":"張りつめた、忍び寄る、謎めいた、差し迫った（導音！）","physics":"波が再びそろうまで、16回の振動が必要です。2つの音は内耳の基底膜の上でとても近くにあるので、はっきりとしたざらつきが聞こえます。","songsAsc":"「ジョーズ」のテーマ（ダーダン…）、「ピンク・パンサー」（冒頭の半音の動き）、「エリーゼのために」（E–D♯–Eの動き）","songsDesc":"「エリーゼのために」（ベートーヴェン、最初の2音E → D♯）、「もろびとこぞりて」（最初の下行）"},{"key":"M2","symbol":"M2","name":"長2度","semitones":2,"ratio":"9 : 8","ratioExplain":"9 : 8は、下の音が8回振動する間に、上の音が9回振動するという意味です。つながりを感じられるほど近く、はっきりした旋律の一歩に聞こえるだけの幅もあります。","category":"major","mood":"自然な歩み、語りかけるよう、開けた、メロディの始まり","physics":"9:8の比は、純正な5度を2つ重ねて1オクターブ下げると、自然に生まれます。家からそっと一歩踏み出すような響きです。","songsAsc":"「チューリップ」（「さいた」の最初の2音ド → レ）、「かえるの合唱」、「さくらさくら」（「さくら」のラ → シ）、「ハッピー・バースデー・トゥー・ユー」","songsDesc":"「メリーさんのひつじ」、「イエスタデイ」（ザ・ビートルズ、歌い出し）"},{"key":"m3","symbol":"m3","name":"短3度","semitones":3,"ratio":"6 : 5","ratioExplain":"6 : 5は、下の音が5回振動する間に、上の音が6回振動するという意味です。まとまりのよい安定した比で、温かく、やわらかく、表情豊かに響きます。","category":"minor","mood":"もの思いにふけるよう、温かい、哀愁のある、素朴で親密","physics":"6:5の比はまだとてもなめらか（協和）ですが、長3度より低い位置にあります。すべての短三和音の、感情の核となる音程です。","songsAsc":"「春の小川」（「はるの」のミ → ソ）、「グリーンスリーブス」、「スモーク・オン・ザ・ウォーター」（最初の動き）、「セヴン・ネイション・アーミー」（リフの最初の跳躍）","songsDesc":"「ちょうちょう」（ソ → ミ）、「どんぐりころころ」、カッコウの鳴き声、「ヘイ・ジュード」（ザ・ビートルズ、歌い出し）"},{"key":"M3","symbol":"M3","name":"長3度","semitones":4,"ratio":"5 : 4","ratioExplain":"5 : 4は、下の音が4回振動する間に、上の音が5回振動するという意味です。5も4も小さな整数なので、2つの音は明るく輝く、長調の響きに溶け合います。","category":"major","mood":"明るい、親しみやすい、温かい、自信に満ちた（長三和音の核）","physics":"5:4の比は、歌声や弦の音に含まれる倍音列の、すぐ下のほう（第5倍音）に自然に現れます。","songsAsc":"「聖者の行進」、「クンバヤ」、「雨にぬれた朝」（キャット・スティーヴンス）","songsDesc":"玄関のチャイム「ピンポーン」、救急車のサイレン「ピーポー」、ベートーヴェンの交響曲第5番「運命」の冒頭、「サマータイム」（ガーシュウィン）"},{"key":"P4","symbol":"P4","name":"完全4度","semitones":5,"ratio":"4 : 3","ratioExplain":"4 : 3は、下の音が3回振動する間に、上の音が4回振動するという意味です。下の音の波の山3つごとに、2つの音はまたぴったりそろいます！","category":"pure","mood":"呼びかけるよう、厳か、ファンファーレのよう、広く開けた","physics":"4度は、オクターブの中で完全5度を転回した音程で、すっきりした4:3の比をもちます。単独ではとても安定していますが、バスの上では、3度へ下りて落ち着こうとすることがよくあります。","songsAsc":"「蛍の光」、「赤とんぼ」、「荒城の月」（「はるこう」のミ → ラ）、「結婚行進曲」（ワーグナー）、「アメイジング・グレイス」","songsDesc":"「アイネ・クライネ・ナハトムジーク」（モーツァルト、最初の音程）、「神の御子は今宵しも」"},{"key":"TT","symbol":"TT","name":"トライトーン（三全音、増4度／減5度）","semitones":6,"ratio":"約45 : 32","ratioExplain":"45 : 32では、2つの波がなかなかそろいません。32回と45回の振動で、ようやく再び重なります。耳はこの絶え間ないすれ違いを、ぴりぴりした緊張として聴き取ります！","category":"tension","mood":"宙に浮いた、神秘的、しびれるよう、解決しない","physics":"ピアノでは、オクターブをちょうど半分に分けます（半音6つ）。波形に単純な公倍数がないので、独特のぶつかりが生まれます。属七の和音（V7）を動かす原動力です。","songsAsc":"「ザ・シンプソンズ」のテーマ（歌い出し）、「マリア」（ウエスト・サイド・ストーリー）","songsDesc":"「黒い安息日」（ブラック・サバス、冒頭のリフ）、「YYZ」（ラッシュ）"},{"key":"P5","symbol":"P5","name":"完全5度","semitones":7,"ratio":"3 : 2","ratioExplain":"3 : 2は、上の音が根音のちょうど1.5倍の速さで振動しているという意味です。下の長い波2つに、上の波3つがぴったり収まります。揺れがなく、とても安定しています！","category":"pure","mood":"勇ましい、力強い、どっしりした、澄みきった（パワーコードの土台）","physics":"オクターブに次いで、3:2は音楽でいちばん単純な周波数比です。この澄んだ響きのおかげで、強く歪ませたエレキギターの5度（パワーコード）も、引き締まって聞こえます。","songsAsc":"「きらきら星」（「きらきら」のド → ソ）、「スター・ウォーズ」（メインテーマ）、「ツァラトゥストラはかく語りき」（映画「2001年宇宙の旅」）","songsDesc":"「メヌエット ト長調」（ペツォルト。「ラヴァーズ・コンチェルト」の元の曲、最初の2音）、「ゲーム・オブ・スローンズ」（メインテーマ、最初の下行）"},{"key":"m6","symbol":"m6","name":"短6度","semitones":8,"ratio":"8 : 5","ratioExplain":"8 : 5は、根音が5回振動する間に、上の音が8回振動するという意味です。広がりがあり、のびやかで、ほのかなあこがれを帯びた響きです。","category":"minor","mood":"あこがれ、劇的、ほろ苦い、映画のようにロマンティック","physics":"長3度を転回した音程です（8:5）。旋律の大きな広がりと、やわらかな短調の色合いを合わせもっています。","songsAsc":"「黒いオルフェ」（カーニバルの朝、歌い出し）、「ジ・エンターテイナー」（スコット・ジョプリン、弱起のあと）、「イン・マイ・ライフ」（ザ・ビートルズ、ギターのイントロ）","songsDesc":"「ある愛の詩」のテーマ"},{"key":"M6","symbol":"M6","name":"長6度","semitones":9,"ratio":"5 : 3","ratioExplain":"5 : 3は、根音が3回振動する間に、上の音が5回振動するという意味です。小さな整数の比が、この広い跳躍に、歌うような温かい輝きを与えます。","category":"major","mood":"軽やか、心温まる、牧歌的、迎え入れるよう","physics":"転回すると短3度になる、近い関係の音程です。5:3の比はなめらかで叙情的に響き、歌いやすく感じられます。","songsAsc":"「マイ・ボニー」、「ジングルベル」（出だしの「走れそりよ」の部分）","songsDesc":"「ザ・ミュージック・オブ・ザ・ナイト」（オペラ座の怪人）、「マン・イン・ザ・ミラー」（マイケル・ジャクソン、歌い出し）"},{"key":"m7","symbol":"m7","name":"短7度","semitones":10,"ratio":"16 : 9","ratioExplain":"16 : 9（自然倍音列では7 : 4）は、オクターブの2:1にわずかに届きません。この小さな不足が、ブルース、ソウル、ファンクのくつろいだ引力を生みます。","category":"tension","mood":"ブルージー、ゆったり、ソウルフル、下へそっと引かれる","physics":"第7倍音（7:4）として自然に現れます。きつく響くのではなく、ハーモニーの硬さを和らげ、属七の和音のグルーヴを動かします。","songsAsc":"「サムウェア」（ウエスト・サイド・ストーリー、歌い出し）、「スター・トレック」の最初のテーマ、「ザ・ウィナー」（ABBA）","songsDesc":"「ウォーターメロン・マン」（ハービー・ハンコック）"},{"key":"M7","symbol":"M7","name":"長7度","semitones":11,"ratio":"15 : 8","ratioExplain":"15 : 8は、16 : 8（2:1のオクターブ！）にほんの半音だけ足りません。もう少しでオクターブに溶け合いそうで溶け合わないので、くっきりとした緊張がきらめきます。","category":"tension","mood":"夢のように豊か（メジャーセブンスの中で）、または鋭く張りつめた（単独で）","physics":"オクターブのわずか半音下です（15:8）。単独では根音と鋭くぶつかりますが、長三和音に包まれると（Cmaj7）、くつろいだジャズの温かさに変わります。","songsAsc":"「テイク・オン・ミー」（a-ha、サビの冒頭）、「ドント・ノー・ホワイ」（ノラ・ジョーンズ）、「スーパーマン」（中間部）","songsDesc":"「アイ・ラヴ・ユー」（コール・ポーター）"},{"key":"P8","symbol":"P8","name":"完全8度（オクターブ）","semitones":12,"ratio":"2 : 1","ratioExplain":"2 : 1は、上の音が下の音のちょうど2倍の速さで振動しているという意味です（波長は半分）。長い波1つに、短い波2つがぴったり収まり、ほとんど1つの音のように溶け合います！","category":"pure","mood":"広がり、澄んだ響き、完成。同じ音が1段高いところに","physics":"周波数がちょうど2倍です（2:1）。男性が女性や子どもと「同じ」メロディを歌うと、自然に1オクターブ離れて歌っています。","songsAsc":"「虹の彼方に」（オズの魔法使い）、「星に願いを」（ピノキオ）、時報の「ポ・ポ・ポ・ポーン」、「雨に唄えば」","songsDesc":"「柳よ泣いておくれ」"},{"key":"m9","symbol":"m9","name":"短9度","semitones":13,"ratio":"32 : 15","ratioExplain":"32 : 15は、上の音が根音の2倍より少しだけ速く振動しているという意味です（オクターブ＋短2度）。割り切れない比が、燃えるような強い緊張を生みます。","category":"tension","mood":"異国風、劇的、強い緊張（フラメンコやオルタードのジャズヴォイシング）","physics":"オクターブと半音1つ。間が広いので、短2度よりぶつかりは少し和らぎますが、暗い鋭さは残ります。","songsAsc":"ジャズのオルタードドミナント（V7♭9）、スペインのフラメンコギターのフレーズ","songsDesc":"映画音楽の劇的なアクセント"},{"key":"M9","symbol":"M9","name":"長9度","semitones":14,"ratio":"9 : 4","ratioExplain":"9 : 4は、低い根音が4回振動する間に、上の音が9回振動するという意味です（2倍以上の速さ）。広い間隔が、軽やかで明るい、現代的な色合いを生みます。","category":"major","mood":"軽やか、現代的、浮遊感、豊か（ポップスやネオソウルの色合い）","physics":"オクターブと長2度です（または5度を2つ重ねた形：C → G → D）。add9やmaj9のコードに、きらめく広がりを加えます。","songsAsc":"「見つめていたい」（ザ・ポリス。おなじみのギターのアルペジオが、9度まで一気に広がります！）","songsDesc":"現代のポップスやR&Bのピアノヴォイシング"}];
const CADENCE_ENCYCLOPEDIA_JA = [{"id":"authentic","category":"classic","name":"古典的な全終止","formula":"I – IV – V – I","tag":"土台と家","tagClass":"tag-sage","bars":["I","IV","V","I"],"whyItWorks":"4小節で1つの物語が完結します。**I（トニック）**が家を紹介し、**IV（サブドミナント）**が扉を開けて外へ出ます。**V（ドミナント）**は導音によって緊張を最高まで高め、**I**がすべてをきれいに落ち着かせます。","songs":["「ツイスト・アンド・シャウト」– ザ・ビートルズ（I – IV – V）","「ラ・バンバ」– リッチー・ヴァレンス","「スリー・リトル・バーズ」– ボブ・マーリー","数えきれない民謡や、時代をこえる名曲"]},{"id":"plagal-amen","category":"classic","name":"変終止（「アーメン」の終わり方）","formula":"I – IV – I","tag":"温かく厳か","tagClass":"tag-sage","bars":["I","IV","I"],"whyItWorks":"張りつめたドミナント（**V**）と違い、**IV**には、主音へ鋭く引っぱる導音がありません。そのため**IV → I**は、劇的に戻るのではなく、温かくやさしく落ち着きます。賛美歌の終わりの「アーメン」でおなじみです。","songs":["「ヘイ・ジュード」– ザ・ビートルズ（♭VII–IV–Iの長い終わりの部分）","「レット・イット・ビー」– ザ・ビートルズ（間奏のF–C）","ゴスペルや賛美歌の伝統的な終わり（「アーメン」）"]},{"id":"half-cadence","category":"classic","name":"半終止（開いたままの問い）","formula":"I – IV – ii – V","tag":"宙に浮いた緊張","tagClass":"tag-peach","bars":["I","IV","ii","V"],"whyItWorks":"フレーズの途中、**ドミナント（V）**の上で止まると、音楽の「コロン」のような働きをします。「…⁠さあ、来るぞ！」という感じです。Aメロやサビ前を半終止で終えると、**I**から始まるサビが晴れやかに響きます。","songs":["古典派ソナタの主題（モーツァルト、ハイドン）","ポップスのほとんどすべての「サビ前」","「歓喜の歌」– ベートーヴェン（最初のフレーズの終わり）"]},{"id":"pachelbel","category":"classic","name":"カノン進行","formula":"I – V – vi – iii – IV – I – IV – V","tag":"バロックからポップスまで","tagClass":"tag-lilac","bars":["I","V","vi","iii","IV","I","IV","V"],"stepMs":1500,"chordDur":1.38,"whyItWorks":"1700年ごろに生まれた、バスの動きの傑作です。バスが下がっては跳び、きれいに進みます（**C → G → A → E → F → C → F → G**）。1つ1つがなめらかにつながり、静かでありながら、どこまでも前へ進む8つのコードのループになります。","songs":["「カノン ニ長調」– ヨハン・パッヘルベル","「バスケット・ケース」– グリーン・デイ","「メモリーズ」– マルーン5","「クリスマス・イブ」– 山下達郎"]},{"id":"pop4","category":"pop","name":"ポップスの「4コード」","formula":"I – V – vi – IV","tag":"ポップスの定番","tagClass":"tag-peach","bars":["I","V","vi","IV"],"whyItWorks":"ここ50年で、おそらく最も成功した進行です！ 秘密は、まん中に隠れた**偽終止（V → vi）**。すぐに胸を締めつけるような感情が生まれます。最後は開いた**IV**で終わるので解決せず、サビをいつまでも繰り返せます。","songs":["「レット・イット・ビー」– ザ・ビートルズ（Aメロ）","「サムワン・ライク・ユー」– アデル（サビ）","「ウィズ・オア・ウィズアウト・ユー」– U2","「ノー・ウーマン、ノー・クライ」– ボブ・マーリー","「ドント・ストップ・ビリーヴィン」– ジャーニー"]},{"id":"doowop","category":"pop","name":"50年代ドゥーワップの進行","formula":"I – vi – IV – V","tag":"ソウルとレトロ","tagClass":"tag-lilac","bars":["I","vi","IV","V"],"whyItWorks":"明るいトニック（**I**）から、2つの音を共有する**平行短調のコード（vi）**へ、やさしく滑りこみます！ そこから**IV**と**V**が、最初の小節へ戻る、懐かしさに満ちた引力を生みます。","songs":["「スタンド・バイ・ミー」– ベン・E・キング","「見つめていたい」– ザ・ポリス","「アンチェインド・メロディ」– ライチャス・ブラザーズ","「ハッピネス・イズ・ア・ウォーム・ガン」– ザ・ビートルズ（終わりの部分）"]},{"id":"sad-pop","category":"pop","name":"マイナーから始まる感情的なループ","formula":"vi – IV – I – V","tag":"哀愁と推進力","tagClass":"tag-lilac","bars":["vi","IV","I","V"],"whyItWorks":"実は、「I – V – vi – IV」とまったく同じ4つのコードです。始まりを**平行短調のコード（vi）**に回しただけ！ マイナーから始めると、晴れやかな明るさが、内に秘めた激しさに変わり、それでも**I**と**V**を通って力強く前へ進みます。","songs":["「ゾンビ」– ザ・クランベリーズ（Em – C – G – D）","「セイヴ・トゥナイト」– イーグル・アイ・チェリー","「ナム」– リンキン・パーク","「デスパシート」– ルイス・フォンシ"]},{"id":"minor-plagal","category":"pop","name":"ほろ苦いサブドミナントマイナー","formula":"I – IV – iv – I","tag":"映画とノスタルジー","tagClass":"tag-peach","bars":["I","IV","iv","I"],"whyItWorks":"ハーモニーの中でも、とりわけ胸を打つ動きです。まず明るく**IV（F）**へ進み、同じコードがそのまま**iv（Fm）**に溶けていきます。*モーダルインターチェンジ*（ハ短調からの借用和音）と呼ばれる手法です。コードの中の**A**が半音下の**Ab**へ下がり、トニックの**G**に溶けこみます。","songs":["「イン・マイ・ライフ」– ザ・ビートルズ","「ドント・ルック・バック・イン・アンガー」– オアシス（サビ前のF → Fm → C）","「ウェイク・ミー・アップ・ホエン・セプテンバー・エンズ」– グリーン・デイ","ディズニーの名バラードや、黄金時代の映画の終わり"]},{"id":"creep-chromatic","category":"pop","name":"半音ずつ上がる内声（「クリープ」）","formula":"I – III7 – IV – iv","tag":"切なさの定番","tagClass":"tag-lilac","bars":["I","III7","IV","iv"],"whyItWorks":"隠れた内声に耳をすませましょう。**C（I）**には**G**があり、意外なメジャーの**E7（III7）**がそれを**G#**へ持ち上げます。**F（IV）**で**A**まで上がり、**Fm（iv）**で切なく**Ab**へ下がります。この細い半音の糸（**G → G# → A → Ab**）が、進行全体を1つに結びつけています。","songs":["「クリープ」– レディオヘッド","「安らぎの世界へ」（The Air That I Breathe）– ザ・ホリーズ","「ゲット・フリー」– ラナ・デル・レイ"]},{"id":"royal-road","category":"pop","name":"王道進行","formula":"IV – V – iii – vi","tag":"J-POPとアニメの定番","tagClass":"tag-sage","bars":["IV","V","iii","vi"],"whyItWorks":"J-POPで「王道」と呼ばれる進行です。いきなり動きのある**IV**から始まり、**V**を駆け抜け、**I**には落ち着かずに**iii**から**vi**へ滑りこみます。完全には解決しないので、息をのむような、舞い上がる勢いが生まれます。","songs":["「君はロックを聴かない」– あいみょん（サビ）","「ギヴ・ユー・アップ」– リック・アストリー（サビ）","数えきれないアニメの主題歌や、ゲーム音楽"]},{"id":"sus4-resolve","category":"pop","name":"サスペンデッドからドミナントへの解決（sus4）","formula":"I – IV – Vsus4 – V – I","tag":"上品な掛留","tagClass":"tag-sage","bars":["I","IV","Vsus4","V","I"],"whyItWorks":"**Vsus4**では、ドミナントの長3度（Gのコードなら**B**）がおあずけになり、4度（**C**）に置き換わります。このきらめく金属的な緊張が、半音下がって（**C → B**）本来の**V**に溶け、それから**I**へ解決します。","songs":["「愛という名の欲望」– クイーン","「ピンボールの魔術師」– ザ・フー"]},{"id":"deceptive","category":"epic","name":"偽終止","formula":"I – IV – V – vi","tag":"感情のどんでん返し","tagClass":"tag-lilac","bars":["I","IV","V","vi"],"whyItWorks":"**I – IV – V**のあと、耳は晴れやかな**I**が来るものと信じきっています。導音は予想どおりCへ解決しますが、その下でバスはCではなく**A**を鳴らし、**Aマイナー**になります。一瞬で鳥肌が立つような驚きです！","songs":["「ハレルヤ」– レナード・コーエン（歌詞が「the minor fall, the major lift…」と歌う、まさにその箇所）","「リヴィン・オン・ア・プレイヤー」– ボン・ジョヴィ","映画音楽の大きな山場（ハンス・ジマー、ジョン・ウィリアムズ）"]},{"id":"mario-cadence","category":"epic","name":"「マリオ終止」（勝利のファンファーレ）","formula":"I – ♭VI – ♭VII – I","tag":"ゲームのファンファーレ","tagClass":"tag-peach","bars":["I","bVI","bVII","I"],"whyItWorks":"同主短調からそのまま借りてきた、2つの力強いメジャーコード、**♭VI（Ab）**と**♭VII（Bb）**が、全音ずつ上へ進みます（**Ab → Bb → C**）。勝利、冒険、ステージクリアの高揚感が一気にわき上がります！","songs":["「スーパーマリオブラザーズ」– コースクリアのファンファーレ（任天堂）","「ウィズ・ア・リトル・ヘルプ・フロム・マイ・フレンズ」– ザ・ビートルズ／ジョー・コッカー（終わりの部分）","「P.S.アイ・ラヴ・ユー」– ザ・ビートルズ、アリーナロックの定番の終わり方"]},{"id":"mixolydian-rock","category":"epic","name":"スタジアムロックの終止（ミクソリディア）","formula":"I – ♭VII – IV – I","tag":"ロックと堂々たるノリ","tagClass":"tag-sage","bars":["I","bVII","IV","I"],"whyItWorks":"古典的な導音も、教科書のような堅さもありません。Vの代わりに**♭VII（ハ長調ならBb）**を使うと、トニックに土の香りのする、反抗的なミクソリディアのロックのノリが生まれます。**I**から**♭VII**へ全音気楽に下がり、**IV**を通って力強く家へ戻ります。","songs":["「スウィート・チャイルド・オブ・マイン」– ガンズ・アンド・ローゼズ","「悪魔を憐れむ歌」– ザ・ローリング・ストーンズ","「ヘイ・ジュード」– ザ・ビートルズ（終わりのコーラス）","「ロイヤルズ」– ロード"]},{"id":"andalusian","category":"epic","name":"アンダルシア終止","formula":"vi – V – IV – III7","tag":"フラメンコと情熱","tagClass":"tag-peach","bars":["vi","V","IV","III7"],"whyItWorks":"4つのコードに込められた、何世紀もの情熱。バスが一歩ずつ容赦なく下がり（**A → G → F → E**）、燃えるようなメジャーのドミナント**E7（III7）**で輝いて、また始めへと引き戻します。","songs":["「旅立てジャック」– レイ・チャールズ","「スムーズ・クリミナル」– マイケル・ジャクソン","「悲しきサルタン」– ダイアー・ストレイツ（Aメロ）"]},{"id":"jazz251","category":"jazz","name":"ジャズのツーファイブワン（ii–V–I）","formula":"ii – V7 – I – I","tag":"ジャズとソウル","tagClass":"tag-sage","bars":["ii","V7","I","I"],"whyItWorks":"ジャズやソウルでは、IVの代わりに温かいマイナーの2番目のコード（**ii**、ハ長調ではDm）が入ります。**ii → V7 → I**では、コードが変わるたびにバスが完全5度下がります（D → G → C）。西洋のハーモニーで、最も自然で力強い根音の動きです。","songs":["「サンデイ・モーニング」– マルーン5（ほぼ全曲がii – V7 – I！）","「枯葉」– ジャズスタンダード","「フライ・ミー・トゥ・ザ・ムーン」– フランク・シナトラ"]},{"id":"jazz1625","category":"jazz","name":"スウィングの定番（I–vi–ii–V）","formula":"Imaj7 – vi – ii – V7 – Imaj7","tag":"スウィングとスタンダード","tagClass":"tag-lilac","bars":["Imaj7","vi","ii","V7","Imaj7"],"whyItWorks":"50年代ドゥーワップの、大人びたジャズの親戚です。**Imaj7（Cmaj7）**の長7度が家にビロードのようなきらめきを添え、そこから**vi → ii → V7**が五度圏をなめらかに進みます。","songs":["「アイ・ガット・リズム」– ジョージ・ガーシュウィン（循環コード）","「ブルー・ムーン」– リチャード・ロジャース","「ハート・アンド・ソウル」– ホーギー・カーマイケル"]},{"id":"tritonesub","category":"jazz","name":"裏コード（トライトーン代理）","formula":"ii – ♭II7 – I – I","tag":"ジャズの秘密兵器","tagClass":"tag-peach","bars":["ii","bII7","I","I"],"whyItWorks":"なぜハ長調で、**Db7（♭II7）**が**G7（V7）**の代わりになれるのでしょう？ 2つのコードが、同じ**トライトーン**（**FとB/Cb**）を共有しているからです！ そのうえバスは、半音ずつまっすぐ家へ下ります：**D → Db → C**。","songs":["「イパネマの娘」– アントニオ・カルロス・ジョビン","ローファイ・ヒップホップ、ネオソウル、ゴスペルでおなじみの終わり方"]},{"id":"blues12","category":"jazz","name":"ブルースの終止","formula":"I7 – IV7 – I7 – V7 – IV7 – I7","tag":"ブルースとロックンロール","tagClass":"tag-peach","bars":["I7","IV7","I7","V7","IV7","I7"],"whyItWorks":"古典的な和声では、属七の和音はVだけのものです。ブルースはこの決まりを放り出し、3つの主要コードすべて（**I7、IV7、V7**）に、長3度と短7度の荒々しいぶつかりで味を付けます。これこそブルースです。","songs":["「ジョニー・B.グッド」– チャック・ベリー","「ハウンド・ドッグ」– エルヴィス・プレスリー","「スウィート・ホーム・シカゴ」– ロバート・ジョンソン／ブルース・ブラザース"]}];
const CHORDS_ENCYCLOPEDIA_JA = [{"id":"maj","family":"triad","tagClass":"tag-peach","badge":"三和音 • レベル1","formula":"1 – 3 – 5","name":"メジャーコード（C / Cmaj）","notesC":"C · E · G","structure":"長3度（半音4）＋短3度（半音3）","character":"明るく、安定し、開放的で、どっしりしています。構成音が、基音のいちばん低い倍音（4:5:6）と重なるので、音響的に最も落ち着いた三和音です。","usage":"ほとんどの長調の曲で、よりどころとなり解決先となるコード（トニックI）。力強いサビ、賛歌、民謡。","offsets":[0,4,7],"bassMidi":48},{"id":"min","family":"triad","tagClass":"tag-peach","badge":"三和音 • レベル1","formula":"1 – ♭3 – 5","name":"マイナーコード（Cm / Cmin）","notesC":"C · E♭ · G","structure":"短3度（半音3）＋長3度（半音4）","character":"温かく、もの思いにふけるようで、ほのかに哀愁を帯びた、まじめな響きです。まん中の音を半音下げるだけで、気分全体が変わります。","usage":"短調のよりどころとなるコード（i）。長調では、数えきれないポップバラードを彩るviのコード。","offsets":[0,3,7],"bassMidi":48},{"id":"dim","family":"triad","tagClass":"tag-peach","badge":"三和音 • レベル1","formula":"1 – ♭3 – ♭5","name":"ディミニッシュコード（C° / Cdim）","notesC":"C · E♭ · G♭","structure":"短3度（半音3）＋短3度（半音3）","character":"狭く、張りつめて、落ち着かず、神秘的です。根音と♭5がトライトーン（半音6）を作り、解決へ強く引っぱります。","usage":"長調の7番目（vii°）と短調の2番目（ii°）の和音。劇的な経過和音にも使われます。","offsets":[0,3,6],"bassMidi":48},{"id":"aug","family":"triad","tagClass":"tag-peach","badge":"三和音 • レベル1","formula":"1 – 3 – ♯5","name":"オーギュメントコード（C+ / Caug）","notesC":"C · E · G♯","structure":"長3度（半音4）＋長3度（半音4）","character":"浮遊感があり、夢のようで、不思議で、少し不気味です。2つの音程が同じで、オクターブを3等分するので、耳が一瞬、重心を見失います。","usage":"半音ずつ上がる動き（C → C+ → C6 → C7など）、ビートルズのバラード（「オー！ダーリン」）、映画音楽、夢の場面。","offsets":[0,4,8],"bassMidi":48},{"id":"sus4","family":"sus","tagClass":"tag-sage","badge":"サスペンデッド • レベル2","formula":"1 – 4 – 5","name":"サスフォー（Csus4 / Csus）","notesC":"C · F · G","structure":"完全4度（半音5）＋長2度（半音2）","character":"開放的で、何かを待つように宙に浮いています。第3音が4度に置き換わっているので、メジャーでもマイナーでもありません。","usage":"長3度へ下りて解決するのが基本です（Csus4 → C）。ロックのリフ（ザ・フー「ピンボールの魔術師」）、フォーク、壮大な終わりの部分でおなじみです。","offsets":[0,5,7],"bassMidi":48},{"id":"sus2","family":"sus","tagClass":"tag-sage","badge":"サスペンデッド • レベル3","formula":"1 – 2 – 5","name":"サスツー（Csus2）","notesC":"C · D · G","structure":"長2度（半音2）＋完全4度（半音5）","character":"軽やかで広く、澄んだ現代的な響きです。sus4よりもさらに開放的で、解決を急がず、歌やメロディにたっぷり余白を残します。","usage":"アコースティックポップ、インディー、アンビエント、きらめくギターのアルペジオ（ザ・ポリス、コールドプレイ、トム・ペティ「フリー・フォーリン」）。","offsets":[0,2,7],"bassMidi":48},{"id":"5","family":"sus","tagClass":"tag-sage","badge":"実用的な色合い • 2音","formula":"1 – 5 (– 8)","name":"パワーコード（C5）","notesC":"C · G（· C）","structure":"完全5度（半音7）、あえて第3音なし","character":"力強く、荒々しく、直接的で、中立的です。第3音がないので、ギターを強く歪ませても倍音がぴったりかみ合い、濁りません。","usage":"ロック、パンク、メタルの土台。1つの形のまま、指板の上を自由に移動できます。","offsets":[0,7,12],"bassMidi":48},{"id":"6","family":"sus","tagClass":"tag-sage","badge":"実用的な色合い • 4音","formula":"1 – 3 – 5 – 6","name":"メジャーシックス（C6）","notesC":"C · E · G · A","structure":"長三和音＋長6度（半音9）","character":"晴れやかで、愛らしく、懐かしく、心地よい響き。7thの鋭さのない、古い写真の温かな笑顔のようです。（Am7とまったく同じ音です！）","usage":"スウィング、ビートルズの曲の終わり（「シー・ラヴズ・ユー」）、ハワイアンギター、シャンソン。トニックで、maj7のやさしい代わりにも使われます。","offsets":[0,4,7,9],"bassMidi":48},{"id":"m6","family":"sus","tagClass":"tag-sage","badge":"実用的な色合い • 4音","formula":"1 – ♭3 – 5 – 6","name":"マイナーシックス（Cm6）","notesC":"C · E♭ · G · A","structure":"短三和音＋長6度（半音9）","character":"ほろ苦く、上品で、少し謎めいています。長6度が短調の響きを明るくし、短3度と6度の間にはトライトーンがあります。（Aø7とまったく同じ音です！）","usage":"ドミナントの前に置く、6度を加えた短調のサブドミナント。ジャズやボサノヴァの短調のトニック。映画音楽やサスペンス音楽。","offsets":[0,3,7,9],"bassMidi":48},{"id":"add9","family":"sus","tagClass":"tag-sage","badge":"実用的な色合い • 4音","formula":"1 – 3 – 5 – 9","name":"アドナインス（Cadd9）","notesC":"C · E · G · D","structure":"長三和音＋長9度（半音14）、7thなし","character":"きらめくように新鮮で、情感があり、現代的です。sus2と違って温かい長3度が残り、maj9と違ってジャズ風の7thは入りません。","usage":"ポップスや弾き語りで、特に愛されているヴォイシングの1つです（オアシス「ワンダーウォール」、グリーン・デイ、アコースティックバラード）。","offsets":[0,4,7,14],"bassMidi":48},{"id":"7","family":"seventh","tagClass":"tag-lilac","badge":"七の和音 • レベル2","formula":"1 – 3 – 5 – ♭7","name":"セブンス（C7）","notesC":"C · E · G · B♭","structure":"長三和音＋短7度（半音10）","character":"活気があり、ブルージーで、前へ進みます。長3度（E）と短7度（B♭）の間にトライトーンがあり、磁石のようにトニック（F）へ引っぱります。","usage":"Vの上で西洋のハーモニーを動かす原動力（V7 → I）。ブルースでは、3つのコードすべて（I7、IV7、V7）で、渋い基本の色合いになります。","offsets":[0,4,7,10],"bassMidi":48},{"id":"maj7","family":"seventh","tagClass":"tag-lilac","badge":"七の和音 • レベル2","formula":"1 – 3 – 5 – 7","name":"メジャーセブンス（Cmaj7 / CΔ7）","notesC":"C · E · G · B","structure":"長三和音＋長7度（半音11）","character":"絹のようになめらかで、夢見るように豊かで、温かく漂います。長7度とオクターブのやさしいきらめきが、メジャーに深みと洗練を加えます。","usage":"ボサノヴァ、ネオソウル、ローファイ、ジャズバラード。洗練されたトニックやサブドミナントとしても（Imaj7、IVmaj7）。","offsets":[0,4,7,11],"bassMidi":48},{"id":"m7","family":"seventh","tagClass":"tag-lilac","badge":"七の和音 • レベル2","formula":"1 – ♭3 – 5 – ♭7","name":"マイナーセブンス（Cm7 / Cmin7）","notesC":"C · E♭ · G · B♭","structure":"短三和音＋短7度（半音10）","character":"ビロードのようになめらかで、くつろいだ、クールな響きです。短7度が短三和音の硬さを和らげ、丸くまろやかにします。","usage":"ファンク、R&amp;B、ソウル、ローファイのいたるところに。ジャズのカデンツii7 – V7 – Imaj7の、最初のコードとしてもおなじみです。","offsets":[0,3,7,10],"bassMidi":48},{"id":"m7b5","family":"seventh","tagClass":"tag-lilac","badge":"七の和音 • レベル3","formula":"1 – ♭3 – ♭5 – ♭7","name":"ハーフディミニッシュ（Cm7♭5 / Cø7）","notesC":"C · E♭ · G♭ · B♭","structure":"減三和音＋短7度（半音10）","character":"ほろ苦く、あこがれに満ち、もの思いにふけるようで、暗い気品があります。ディミニッシュセブンスほど鋭くなく、秋のような温かな緊張に満ちています。","usage":"短調のカデンツを特徴づけるiiの和音（iiø7 – V7 – i）。「枯葉」、シャンソン、映画のようなバラードでおなじみです。","offsets":[0,3,6,10],"bassMidi":48},{"id":"dim7","family":"seventh","tagClass":"tag-lilac","badge":"七の和音 • レベル3","formula":"1 – ♭3 – ♭5 – ♭♭7","name":"ディミニッシュセブンス（C°7 / Cdim7）","notesC":"C · E♭ · G♭ · B♭♭（A）","structure":"短3度を3つ重ねる（3＋3＋3）","character":"とても劇的で、鋭く、芝居がかった響きです。組み合わさった2つのトライトーンを含みます。完全に対称なので、4つの音のどれもが根音になれます！","usage":"クラシックや無声映画の音楽で緊張を高めます。半音の経過和音（C → C♯°7 → Dm7など）や、転調の万能カードとしても使われます。","offsets":[0,3,6,9],"bassMidi":48},{"id":"mMaj7","family":"seventh","tagClass":"tag-lilac","badge":"七の和音 • レベル3","formula":"1 – ♭3 – 5 – 7","name":"マイナーメジャーセブンス（Cm(maj7)）","notesC":"C · E♭ · G · B","structure":"短三和音＋長7度（半音11）","character":"神秘的で、映画的で、張りつめた、フィルム・ノワール風の響きです。上の3つの音（E♭–G–B）には、オーギュメントコードが隠れています！","usage":"「ジェームズ・ボンド」やフィルム・ノワールの有名な終わりのコード。短調で半音ずつ下がる動きにも使われます（「天国への階段」「マイ・ファニー・ヴァレンタイン」）。","offsets":[0,3,7,11],"bassMidi":48},{"id":"maj9","family":"extended","tagClass":"tag-peach","badge":"ジャズとテンション • レベル4","formula":"1 – 3 – 5 – 7 – 9","name":"メジャーナインス（Cmaj9）","notesC":"C · E · G · B · D","structure":"メジャーセブンス＋長9度（半音14）","character":"豊かで、きらめき、重さを感じさせない、贅沢な響きです。Cの温かな土台の上に、完全なGのメジャーコード（G–B–D）が浮かびます。","usage":"ネオソウル、フュージョン、スムーズジャズ、R&amp;B。現代的な編曲の、輝かしい終わりのコードにも。","offsets":[0,4,7,11,14],"bassMidi":48},{"id":"7b9","family":"extended","tagClass":"tag-peach","badge":"ジャズとテンション • レベル4","formula":"1 – 3 – 5 – ♭7 – ♭9","name":"セブンスフラットナインス（C7♭9）","notesC":"C · E · G · B♭ · D♭","structure":"セブンス＋短9度（半音13）","character":"燃えるように劇的で、刺激的で、強く解決を求めます。根音Cの上には、完全なディミニッシュセブンス（E–G–B♭–D♭）があります！","usage":"マイナーコードへ向かう、ジャズとフラメンコの代表的なドミナント（V7♭9 → i）。抗いがたく家へ引っぱります。","offsets":[0,4,7,10,13],"bassMidi":48},{"id":"7s9","family":"extended","tagClass":"tag-peach","badge":"ジャズとテンション • レベル4","formula":"1 – 3 – 5 – ♭7 – ♯9","name":"セブンスシャープナインス • 「ジミヘンコード」（C7♯9）","notesC":"C · E · G · B♭ · D♯","structure":"セブンス＋増9度（半音15）","character":"荒々しく、ファンキーで、鋭く、しびれるような響きです！ 下の長3度（E）と、上の♯9（短3度のE♭に聞こえます）がぶつかり、メジャーとマイナーが同時に鳴っているように聞こえます。","usage":"ジミ・ヘンドリックス（「紫のけむり」）で不朽のものになりました。ファンク、ブルースロック、ソウル、モダンジャズの鋭いドミナントにも使われます。","offsets":[0,4,7,10,15],"bassMidi":48}];
const CHORDS_REFERENCE_COPY_JA = {"sec1Tag":"1. 基本の考え方","sec1Chip":"3度の積み重ね","sec1Title":"コードとは？ どう作られる？","sec1Lead":"A <strong>chord</strong> needs at least <strong>three different notes</strong>, sounding together or in quick succession (<em>arpeggio</em>). The classic recipe is to stack <strong>thirds</strong>: take a note of the scale, skip the next one, add the one after that.","sec1Captions":{"maj":"<strong>Major 3rd below, minor 3rd above.</strong> The outer notes form a perfect 5th of 7 semitones (ST): bright, clear and stable.","min":"<strong>Minor 3rd below, major 3rd above.</strong> Only the middle note sits one semitone lower than in major. The 5th stays perfect, yet the sound turns warm and reflective.","dim":"<strong>Two minor 3rds.</strong> The outer notes are only 6 semitones apart, a tritone: tight, tense and restless.","aug":"<strong>Two major 3rds.</strong> The 5th grows to 8 semitones. Both steps are the same size, so the sound floats without firm ground."},"sec1After":"One more third on top turns the triad into a <strong>seventh chord</strong> (<code>7</code>).","sec1BtnBuild":"▶ Note by Note","sec1BtnCompare":"▶ 聴き比べ：メジャー ↔ マイナー","lexTag":"2. コード事典","lexChip":"聴ける19種類","lexTitle":"大切なコードの種類を一目で","lexIntro":"Tap a symbol to hear the chord and see which notes it needs above <code>C</code>.","filterTriad":"三和音","filterSus":"susと色合い","filterSeventh":"七の和音","filterExtended":"ジャズとテンション","lblStructure":"構造：","lblCharacter":"性格：","lblUsage":"使われ方と聴き分け：","btnBlock":"▶ 同時に","btnArpUp":"▶ アルペジオ ↗","btnArpDown":"▶ アルペジオ ↘","sec3Tag":"3. 転回形と分数コード","sec3Chip":"バス：1 • 3 • 5 • 7","sec3Title":"いちばん低い音がコードの感じを変える理由","sec3Lead":"A chord keeps its name even when its notes trade places. How settled it feels depends on the <strong>lowest note</strong>.","sec3Captions":["<strong>Root in the bass.</strong> As stable and grounded as it gets, ideal for openings and endings.","<strong>3rd in the bass</strong> (figured bass <code>6</code>). The root has moved to the top. Lighter and more fluid, it links neighboring chords smoothly.","<strong>5th in the bass</strong> (figured bass <code>6/4</code>). Suspended and expectant, before the dominant it often sets up the final cadence.","<strong>7th in the bass</strong>, possible only with seventh chords (figured bass <code>2</code>). It pulls one step down into the 3rd of the target chord: <code>G7/F → C/E</code>."],"sec3WalkTitle":"Inversions turn the bass into a line","sec3Slash":"<strong>Reading slash chords:</strong> the chord is left of the slash, the lowest note right of it. <code>C/E</code> is an inversion. In <code>F/G</code> the bass is not part of the chord, which creates the floating pop sound <code>G9sus4</code>.","sec3BtnWalkdown":"▶ 下行するベース（C – G/B – Am – C/G – F）","sec4Tag":"4. ダイアトニックコード","sec4Chip":"音階 → コード","sec4Title":"調の中に自然にあるコード","sec4Lead":"Stack two thirds on every degree of a scale using <em>only its own notes</em> and a fixed pattern appears. It is <strong>the same in every major key</strong>, and likewise in every natural minor key. Uppercase numerals mean major, lowercase minor, ° diminished.","sec4KeyMajor":"C major","sec4KeyMinor":"A minor (natural)","sec4Quality":{"major":"major triad,","minor":"minor triad,","dim":"diminished triad,"},"sec4Seventh":"with the 7th","sec4MajorNote":"Two steps of the scale are only a semitone wide: E–F and B–C. That is why the lower third is sometimes major, sometimes minor.","sec4MinorNote":"The same keys as C major, starting from degree vi. In minor, v is often replaced by E major or E7: its G♯ leads back to the root as the leading tone.","sec4MajorDegrees":[{"roman":"I","name":"C","sub":"Cmaj7 • 長","cls":"is-major","seq":"48:60,64,67"},{"roman":"ii","name":"Dm","sub":"Dm7 • 短","cls":"is-minor","seq":"50:62,65,69"},{"roman":"iii","name":"Em","sub":"Em7 • 短","cls":"is-minor","seq":"52:64,67,71"},{"roman":"IV","name":"F","sub":"Fmaj7 • 長","cls":"is-major","seq":"53:65,69,72"},{"roman":"V","name":"G","sub":"G7 • 長","cls":"is-major","seq":"55:67,71,74"},{"roman":"vi","name":"Am","sub":"Am7 • 短","cls":"is-minor","seq":"57:69,72,76"},{"roman":"vii°","name":"B°","sub":"Bm7♭5 • 減","cls":"is-dim","seq":"59:71,74,77"}],"sec4MinorDegrees":[{"roman":"i","name":"Am","sub":"Am7 • 短","cls":"is-minor","seq":"45:57,60,64"},{"roman":"ii°","name":"B°","sub":"Bm7♭5 • 減","cls":"is-dim","seq":"47:59,62,65"},{"roman":"III","name":"C","sub":"Cmaj7 • 長","cls":"is-major","seq":"48:60,64,67"},{"roman":"iv","name":"Dm","sub":"Dm7 • 短","cls":"is-minor","seq":"50:62,65,69"},{"roman":"v","name":"Em","sub":"Em7（またはE7）","cls":"is-minor","seq":"52:64,67,71"},{"roman":"VI","name":"F","sub":"Fmaj7 • 長","cls":"is-major","seq":"53:65,69,72"},{"roman":"VII","name":"G","sub":"G7 • 長","cls":"is-major","seq":"55:67,71,74"}],"sec4BtnMajScale":"▶ ハ長調の7つのコードを聴く（I → vii° → I）","sec4BtnMinScale":"▶ イ短調の7つのコードを聴く（i → VII → i）","sec5Tag":"5. テンション、ヴォイシング、声部の動き","sec5Chip":"9 • 11 • 13と声部の動き","sec5Title":"基本の形から、プロのような響きへ","sec5ExtTitle":"9, 11 and 13: counting past the octave","sec5ExtText":"Keep counting past the octave (<code>8</code>) and you meet 2, 4 and 6 again as the <strong>9th</strong>, <strong>11th</strong> and <strong>13th</strong>. Up there they hardly clash with the root and add color instead.","sec5ExtLow":"low","sec5ExtHigh":"above","sec5MixTitle":"sus2, add9, 9 or maj9?","sec5MixText":"<code>sus2</code> replaces the 3rd, <code>add9</code> keeps it. With a 7th, its size decides: <code>C9</code> has the minor one, <code>Cmaj9</code> the major one. Tap a symbol to hear it.","sec5Guide":"<strong>Guide tones:</strong> the 3rd and 7th define almost the entire character of a seventh chord. Full voicings can leave out the perfect 5th, because it already rings in the overtones of the root.","sec5VoiceTitle":"Voice leading: short steps instead of leaps","sec5VoiceAria":"Voice leading","sec5VoiceJumpy":"Root positions only","sec5VoiceSmooth":"Short steps","sec5JumpyCaption":"The whole hand jumps: together the three voices travel {n} semitones.","sec5SmoothCaption":"The same chords: <strong>shared notes stay put</strong> (wide lines) and the others move to the nearest note. Together that is only {n} semitones, and the progression sounds calm and singable.","sec6Tag":"6. コード譜の早見表","sec6Chip":"記号を読む","sec6Title":"どこでも使えるコード記号の読み方","sec6Intro":"The same chord is often written in several ways. The most common ones at a glance:","sec6Rows":[{"code":"C","meaning":"長三和音（1–3–5）"},{"code":"Cm · Cmin · C-","meaning":"短三和音（1–♭3–5）"},{"code":"C7","meaning":"属七の和音（長三和音＋短7度：1–3–5–♭7）"},{"code":"Cmaj7 · CΔ · CΔ7 · CM7","meaning":"メジャーセブンス（長三和音＋長7度：1–3–5–7）"},{"code":"Cm7 · C-7","meaning":"マイナーセブンス（短三和音＋短7度：1–♭3–5–♭7）"},{"code":"C° · Cdim / C°7","meaning":"減三和音／減七の和音"},{"code":"Cø7 · Cm7♭5","meaning":"ハーフディミニッシュ（1–♭3–♭5–♭7）"},{"code":"C+ · Caug · C(♯5)","meaning":"増三和音（1–3–♯5）"},{"code":"Csus4 (Csus) · Csus2","meaning":"サスペンデッド：第3音の代わりに4度か2度"},{"code":"Cadd9 · C6 · C/E","meaning":"9度を追加（7thなし）· 長6度 · バスがE"}],"sec6Note":"<strong>Capital or lowercase M?</strong> <code>CM7</code> means <em>Major 7</em>, <code>Cm7</code> means <em>Minor 7</em>. In German and Central European charts, international <code>B</code> is usually written <code>H</code>, and <code>B♭</code> is written <code>B</code>. Choose your naming style in Settings.","sec7Tag":"7. 耳を育てる羅針盤","sec7Chip":"4つの手順","sec7Title":"コードを確実に聴き分けるには","sec7Steps":["<strong>1. Core color:</strong> Does the chord sound bright (major), warm (minor), open (sus2/sus4) or tense (diminished/augmented)?","<strong>2. Fifth:</strong> Is it sturdy (perfect), narrow (♭5: diminished, half-diminished) or stretched (♯5: augmented)?","<strong>3. Seventh:</strong> Do you hear a fine shimmer (<code>maj7</code>), a forward pull (<code>7</code>) or a soft, round sound (<code>m7</code>)?","<strong>4. Inversion:</strong> Hum the lowest note. Does it feel like solid ground (<code>1</code>), a light 3rd (<code>3</code>) or a floating 5th (<code>5</code>)?"],"sec7JumpIntervals":"音程へ →","sec7JumpCadences":"カデンツとハーモニーへ →","sec7JumpCircle":"五度圏へ →","sec7JumpArranging":"編曲へ →"};
const PRODUCTION_REFERENCE_COPY_JA = {"sec1Tag":"1. 周波数の地図","sec1Chip":"63 Hz → 12 kHz","sec1Title":"周波数の世界：どの楽器がどこに？","sec1Lead":"人の耳に聞こえるのは、およそ<strong>20 Hz〜20 kHz</strong>です。音の高さや周波数は<strong>オクターブごと、対数的に</strong>感じられ、2倍になるたびに（<code>125 Hz → 250 Hz → 500 Hz → 1 kHz</code>など）、同じ幅だけ上がったように聞こえます。だからEQの練習には<strong>ピンクノイズ</strong>を使います。どのオクターブにも同じ量のエネルギーがあるからです。帯域をタップして、ピンクノイズのEQブーストか、純粋な基準の音を聴いてみましょう：","btnEqAb":"▶ EQ A/B","btnTone":"▶ 音","bands":[{"hz":63,"title":"63 Hz • サブベース","range":"20 – 80 Hz","desc":"聞こえるというより、体で感じる帯域です。深いキックの重さ、808のサブ、映画館の地響き。多すぎると余裕がすぐになくなり、小さなスピーカーではぼんやり響きます。"},{"hz":125,"title":"125 Hz • 低音とパンチ","range":"80 – 180 Hz","desc":"ベース、キックの胴鳴り、低い男声の温かさと力強さ。低音が引き締まって聞こえるか、膨らみすぎるかが、ここで決まります。"},{"hz":250,"title":"250 Hz • 厚み／こもり","range":"180 – 350 Hz","desc":"ギター、ピアノ、歌の豊かさ。ただし、トラックが重なりすぎると<strong>こもりやすい帯域</strong>でもあります。少し抑えるだけで、ミックスがすぐにすっきりします。"},{"hz":500,"title":"500 Hz • 木の響きと箱鳴り","range":"350 – 750 Hz","desc":"アコースティック楽器の、木のような温かさ。多すぎると、空洞、箱、段ボールのような響きになります。"},{"hz":1000,"title":"1 kHz • 芯と鼻にかかった音","range":"750 Hz〜1.5 kHz","desc":"ほとんどすべてのメロディの中心です。スマートフォンの小さなスピーカーでも、しっかり聞こえます。多すぎると、鼻にかかった音になります。"},{"hz":2000,"title":"2 kHz • 存在感とアタック","range":"1.5〜3 kHz","desc":"歌のはっきりした発音、ピックの立ち上がり、スネアの鋭さ、音の輪郭。人の耳が特に敏感な帯域です。"},{"hz":4000,"title":"4 kHz • 鋭さと近さ","range":"3〜5.5 kHz","desc":"子音、ギターの鋭さ、すぐ近くにいるような感じ。多すぎると耳がすぐに疲れるので、控えめに使いましょう。"},{"hz":8000,"title":"8 kHz • 輝きとつや","range":"6 – 10 kHz","desc":"はっきりしたサ行の音（歯擦音は6〜7 kHzあたり）、シンバルのきらめき、アコースティックギターと歌の新鮮なスタジオのつや。"},{"hz":12000,"title":"12 kHz • 空気感","range":"10 – 16 kHz","desc":"ミックス全体の上に広がる、開けた絹のような「空気」。きつさを加えずに、窓を開けたような感じになります。"}],"sec2Tag":"2. EQを理解する","sec2Chip":"フィルター • Q幅 • カットとブースト","sec2Title":"4つのフィルターの形と、「色づけの前に掃除」","sec2Lead":"<strong>イコライザー</strong>は、特定の周波数帯のための精密な音量つまみです。4つの基本の形を知れば、どんな操作もすぐに聴き取れます。","sec2Items":["<strong>ローカット（ハイパスフィルター）：</strong>決めた周波数より下を取り除きます。ミックスでいちばん使われる掃除の道具で、歌、ギター、弦楽器、シンバルから、足音のような雑音や余分な低音を取り除きます。","<strong>ハイカット（ローパスフィルター）：</strong>決めた周波数より上をやわらげます。きつい音を抑えたり、背景のパッドをそっと奥へ下げたりします。","<strong>ベル型フィルターとQ幅：</strong>選んだ周波数のまわりを、持ち上げたり抑えたりします。<strong>Q</strong>が幅を決めます。<em>低いQ</em>（<code>0.7</code>など）は広く音楽的に、<em>高いQ</em>（<code>4〜6</code>など）は狭く、特定の共鳴だけに働きます。","<strong>ローシェルフとハイシェルフ：</strong>低域や高域の全体を、台地のようになめらかに上げ下げします（たとえば10 kHzより上を＋2 dB上げて「空気感」を出す）。","<strong>ブーストの前にカット、そしてマスキング：</strong>2つの楽器が同じ帯域を取り合うとき（80〜120 Hzのキックとベースなど）は、主役を延々と持ち上げるより、脇役をそっと<em>抑える</em>ほうが、たいていずっとすっきり聞こえます。"],"sec2BtnLowcut":"▶ A/B：ローカット（380 Hz）","sec2BtnHighcut":"▶ A/B：ハイカット（1.15 kHz）","sec2BtnWideQ":"▶ A/B：広いQ（0.75）","sec2BtnNarrowQ":"▶ A/B：狭いQ（4.6）","sec2BtnCutMid":"▶ A/B：中域のカット（500 Hzで−11 dB）","sec3Tag":"3. ステレオ音場とパンニング","sec3Chip":"左 • 中央 • 右","sec3Title":"安定を失わずに、広がりを作る","sec3Lead":"<strong>パンニング</strong>では、楽器を左端（<code>L 100%</code>）から中央（<code>C 0%</code>）、右端（<code>R 100%</code>）まで、自由な位置に置けます。ヘッドホンかステレオスピーカーで、広がりを聴いてみましょう：","sec3LeftTitle":"中央に置くもの","sec3LeftText":"<strong>キック、ベース、スネア、主役の歌</strong>が、まん中のしっかりした背骨になります。低い音はエネルギーが大きいので、片側に寄せると釣り合いが悪くなり、モノラルで再生すると力を失います。","sec3RightTitle":"左右に広げられるもの","sec3RightText":"<strong>リズムギター、ピアノ／キーボード、コーラス、パーカッション、対旋律</strong>が、主役のまわりに空間を作ります。左にギター、右にピアノのように対にすると、左右の釣り合いがとれます。","sec3Note":"<strong>モノラルでも確かめる：</strong>クラブの音響、Bluetoothスピーカー、スマートフォンでは、左右が<em>モノラル</em>に合わさることがよくあります。とても広い効果がモノラルで急に空洞になったり細くなったりしたら、位相が打ち消し合っています。","sec3BtnMono":"▶ 1. 狭いモノラルミックス（すべて中央）","sec3BtnStereo":"▶ 2. 広いステレオミックス（ギター左 · ピアノ右）","sec3BtnPanSweep":"▶ 3. パンの移動（左 → 中央 → 右）","sec4Tag":"4. 前後の奥行き","sec4Chip":"リバーブ • ディレイ • 直接音","sec4Title":"3つ目の次元：すぐ手前か、奥に漂うか","sec4Lead":"立体的なミックスには3つの軸があります。<strong>高さ</strong>（周波数）、<strong>広がり</strong>（パンニング）、<strong>奥行き</strong>（手前 ↔ 奥）です。脳は、3つの単純な手がかりから距離を判断します。","sec4Steps":["<strong>1. ドライとウェット（リバーブ）：</strong>直接届くドライな音が多いほど、演奏者が近くに感じられます。<em>リバーブ</em>を多くかけると、音はすぐに空間の奥へ下がります。","<strong>2. 明るさ（高域の減り方）：</strong>空気は、距離が長いほど高い周波数を吸収します。明るい音は近くに、少し暗くした音（ハイカット）は遠くに感じられます。","<strong>3. 延々と続くリバーブの代わりに、プリディレイとディレイ：</strong>短い<em>プリディレイ</em>（残響の前の20〜50 ms）で、歌を手前に残したまま空間を加えられます。リズムに合わせた<em>ディレイ</em>のほうが、大きなリバーブよりすっきりした奥行きになることもよくあります。"],"sec4BtnDry":"▶ 近くて直接的（ドライ、手前）","sec4BtnWet":"▶ 遠くてやわらか（小さめ、豊かなリバーブ）","sec5Tag":"5. ダイナミクス、コンプレッション、ヘッドルーム","sec5Chip":"Threshold • Ratio • Attack • Release","sec5Title":"音楽をつぶさずに、音量を整える","sec5Lead":"<strong>ダイナミクス</strong>とは、静かなところと大きなところの差です。<strong>コンプレッサー</strong>は、とても速い自動フェーダーのように大きな山をそっと抑え、静かな細部が聞こえるようにします。","sec5Facts":[{"title":"スレッショルド","text":"コンプレッサーが働き始める音量です（−18 dBFSなど）。それより小さい音は、そのまま通ります。"},{"title":"レシオ（比率）","text":"スレッショルドを超えた分を、どのくらい強く抑えるかです。<code>2:1</code>はやさしく、<code>4:1</code>はしっかり、<code>10:1以上</code>はリミッターのように働きます。"},{"title":"アタック（反応の速さ）","text":"どのくらい速く働くかです。<em>速い</em>（1〜5 ms）と鋭い立ち上がりがなめらかになり、<em>遅い</em>（20〜40 ms）と最初の一打が抜けてきます。"},{"title":"リリース（戻る速さ）","text":"元の音量に戻る速さです。曲のグルーヴに合わせて息をするように戻ると、いちばん音楽的に聞こえます。"}],"sec5Headroom":"<strong>ヘッドルームとデジタルクリップ（<code>0 dBFS</code>）：</strong>デジタル音声では、<code>0 dBFS</code>が絶対的な天井です。それを超えると、ひどく歪みます（クリップ）。ミックス中は<code>6 dB</code>ほどの余裕を残し、最後にきれいな<strong>リミッター</strong>で、安全に音量を上げましょう。","sec6Tag":"6. 音量と耳のケア","sec6Chip":"等ラウドネス曲線と休憩","sec6Title":"小さな音で聴くことが、耳もミックスも守る理由","sec6Steps":["<strong>音量の落とし穴（フレッチャー・マンソン曲線）：</strong>音量が大きいと、耳は低音と高音を自然に多く感じます。だから「1 dB大きい」だけで、ほとんどいつも「こちらのほうがいい」と錯覚します。A/Bで比べるときは、必ず音量をそろえましょう！","<strong>小さな音で確かめる：</strong>静かな会話くらいまで音量を下げましょう。それでも歌、スネア、主旋律がはっきり聞こえれば、バランスはうまくいっています。","<strong>耳のケアと新鮮な耳：</strong>30〜45分集中して聴くと、耳はきつい高音や強い低音に慣れてしまいます。5分間の本当の静けさで感覚が戻り、一生使う耳も守れます。"],"sec6JumpArticle":"記事：音の芯、輪郭、空気感 →","sec6JumpPhysics":"物理と音へ →","sec6JumpArranging":"編曲へ →"};
const MELODY_REFERENCE_COPY_JA = {"sec1Tag":"1. 順次進行、跳躍、旋律の線","sec1Chip":"メロディが耳に残る理由","sec1Title":"忘れられないメロディの秘密","sec1Lead":"すぐれたメロディは、苦もなく歌えるように聞こえます。偶然ではありません。<strong>なめらかな順次進行</strong>（2度）と、感情の「！」になる、いくつかの<strong>跳躍</strong>が釣り合っているのです。","sec1LeftTitle":"順次進行が流れを運ぶ","sec1LeftText":"メロディが主に隣の音へ進むと（<code>ド – レ – ミ – ファ – ソ</code>など）、耳は自然な話し声のように、楽に追いかけられます。順次進行は、温かさと歌いやすさを生みます。","sec1RightTitle":"跳躍が山場を作る","sec1RightText":"上への広い跳躍（4度、5度、6度、オクターブ）は、空がぱっと開けるようで、鳥肌が立ちます。そのあと<strong>反対の向きに順次進行で戻る</strong>と、特に効果的です。","sec1Contours":"<strong>4つの代表的な旋律の線：</strong><em>アーチ形</em>（頂点まで上がり、静かに戻る。時代をこえた定番）、<em>波形</em>（やさしくうねる）、<em>上行形</em>（サビへ向けて盛り上がる）、<em>下行形</em>（ため息のように、ほどけていく）。","sec1BtnStepwise":"▶ 歌いやすいアーチ形のメロディ（順次進行＋跳躍）","sec1BtnJumpy":"▶ 対照例：広い跳躍だけ（落ち着かず、覚えにくい）","sec2Tag":"2. 動機、変奏、反復進行","sec2Chip":"3つの音が歌になる","sec2Title":"ひとひねりした繰り返し：耳に残る曲の秘密","sec2Lead":"<strong>動機</strong>（モティーフ）は、それとわかる音楽の最小の種です。たいてい、覚えやすいリズムをもつ3〜5音だけでできています（ベートーヴェンの有名な<em>「ダダダダーン」</em>がそうです）。すぐれたメロディは、2小節ごとに新しい考えを出したりしません。<strong>1つの強い動機を発展させる</strong>のです。","sec2Items":["<strong>そのままの繰り返し：</strong>耳は、聞き覚えのあるものが大好きです。動機を2回聴くと、すぐに記憶に残ります。","<strong>反復進行（ゼクエンツ）：</strong>同じ動機が、一歩ずつ上がったり下がったりします（<code>C–D–E</code> → <code>D–E–F</code> → <code>E–F–G</code>など）。聞き覚えがあるのに、前へ進む力が生まれます。","<strong>リズムの変化：</strong>まったく同じ音を、新しいリズム（シンコペーション、付点、休符）で奏でます。つながりを保ちながら、新鮮に聞こえます。","<strong>頂点：</strong>3回目で型を破り、いちばん高い音、いちばん表情豊かな音へ到達します。"],"sec2BtnSeq":"▶ 反復進行（同じ動機が一歩ずつ上がる）","sec2BtnVar":"▶ 動機＋リズムの変化（同じ音、新しいグルーヴ）","sec3Tag":"3. フレーズと、問いと答え","sec3Chip":"前楽節 • 後楽節 • 息つぎ","sec3Title":"音楽の句読点：休符が音符と同じくらい大切な理由","sec3Lead":"休符のないメロディは、句読点のない文章のようです。ほとんどのメロディは2小節か4小節の<strong>フレーズ</strong>にまとまり、<strong>問い（前楽節）</strong>と<strong>答え（後楽節）</strong>のように語り合います。","sec3Steps":["<strong>1. 音楽の問い（半終止）：</strong>解決しないドミナントの音で終わります（<code>V</code>。<code>レ</code>や<code>シ</code>がよく使われます）。「まだ続きがある！」と、耳がすぐに感じます。","<strong>2. 息つぎの間（休符）：</strong>短い静けさが問いを響かせ、歌い手に息を、バンドにはフィルを入れる余地を与えます。","<strong>3. 音楽の答え（全終止）：</strong>問いの始まりをなぞってから、静かに家へ、主和音（<code>I</code>／<code>ド</code>）へ向かいます。すっかり落ち着いた終わりです。"],"sec3BtnQuestion":"▶ 開いた問い（Vで宙に浮いて終わる）","sec3BtnAnswer":"▶ 閉じた答え（Iへ静かに解決する）","sec3BtnPeriod":"▶ 問いと答えの全体","sec4Tag":"4. 和音の音と、緊張の音","sec4Chip":"メロディとハーモニーの出会い","sec4Title":"メロディの音が、コードとぶつかり、解決する仕組み","sec4Lead":"どのコードの上でも、音階の7つの音はそれぞれまったく違う役割をもちます。その違いを聴き取れると、メロディの感情の核が見えてきます。","sec4Items":["<strong>和音の音（<code>1、3、5</code>、安定したよりどころ）：</strong>今のコードに含まれる音です。特に強い拍でここに着くと、どっしりとして、はっきり、自信に満ちて聞こえます。","<strong>経過音と刺繍音：</strong>たいてい弱い拍にあり、2つの和音の音をなめらかにつなぎます（たとえばCメジャーの上の<code>C – D – E</code>。<code>D</code>が<code>C</code>から<code>E</code>へなめらかに運びます）。","<strong>倚音（鳥肌の技）：</strong>和音に含まれない音が、<em>強い</em>拍に大胆に現れ（Cメジャーの上の<code>A</code>など）、一歩下の和音の音（<code>G</code>）へ解決します。この短いぶつかりが、忘れがたいあこがれを生みます！"],"sec4BtnChordTones":"▶ 和音の音だけ（安定、簡素）","sec4BtnPassing":"▶ 経過音と倚音つき（表情豊かに、生き生きと）","sec5Tag":"5. 楽曲形式と曲の流れ","sec5Chip":"イントロ • Aメロ • サビ • Cメロ","sec5Title":"曲全体の設計図","sec5Lead":"1曲の歌は、対照的なメロディの部分を組み合わせて、1つの旅になります。次の6つの部品は、ほとんどのポップス、ロック、フォークの曲に登場します。日本のJ-POPでは、Aメロ・Bメロ・サビと呼ばれます。","sec5Parts":[{"name":"イントロ","role":"始まりと雰囲気","desc":"テンポ、調、音の世界を示します。歌が入る前に、中心となるリフやコードのループを聴かせることもよくあります。"},{"name":"Aメロ（ヴァース）","role":"物語と準備","desc":"物語を語ります。あとで盛り上がれるように、落ち着いた低めの音域で歌われることがほとんどです。"},{"name":"Bメロ（プレコーラス）","role":"緊張を高める坂道","desc":"2〜4小節ほどの短い部分です。ハーモニーとメロディを引き締めて、サビへの期待を最高まで高めます。"},{"name":"サビ（コーラス）","role":"頂点と決めのメロディ","desc":"曲の感情の中心です。いちばん耳に残るメロディ、高めの音域、はっきりしたリズム、厚みのある編曲が特徴です。"},{"name":"Cメロ（ブリッジ）","role":"対照と転換点","desc":"2回目のサビのあとで、わざと流れを変えます（新しいコード、新しい旋律の線）。最後のサビが、もう一度力強く響くようになります。"},{"name":"アウトロ","role":"解決と終わり","desc":"勢いを静かに収めたり、サビのメロディを繰り返したり、印象的なコードで終わったりします。"}],"sec5FormLink":"楽曲形式","sec5Note":"<strong>時代をこえた2つの形：</strong>最近の曲の多くは<strong>ヴァース・コーラス形式</strong>です（例：<code>イントロ – A – サビ – A – サビ – C – サビ – アウトロ</code>）。ジャズスタンダード、ミュージカル、ビートルズの名曲の多く（「イエスタデイ」など）は<strong>AABA形式</strong>で、主題を2回（<code>A</code>）、対照的な中間部（<code>B</code>／ブリッジ）、そして<code>A</code>へ戻ります。","sec6Tag":"6. メロディを聴き取る羅針盤","sec6Chip":"4つの手順","sec6Title":"メロディを確実に覚えて書き取るには","sec6Steps":["<strong>1. 1音ずつではなく、まず線を感じる：</strong>頭の中で山並みをなぞりましょう。どこで上がり、下がり、跳びますか？","<strong>2. 最初と最後の音を、調の中に位置づける：</strong>カデンツを聴いたらすぐに、フレーズがどの階名（<code>ド、ミ、ソ…</code>）で始まり、どこに着くかを聴き取りましょう。","<strong>3. リズムと音の高さを分ける：</strong>まずリズムを叩くか口で言い（8分、4分、付点）、それから音の高さを当てはめます。","<strong>4. すぐに心の中で歌い返す：</strong>1回聴いたフレーズを心の中でハミングできれば、記憶に残っています。落ち着いて1音ずつ確かめられます。"],"sec6JumpSolfege":"階名へ →","sec6JumpIntervals":"音程へ →","sec6JumpRhythm":"リズムと拍子へ →","sec6JumpArranging":"編曲へ →"};
const COUNTERPOINT_REFERENCE_COPY_JA = {"sec1Tag":"1. 対位法とは？","sec1Chip":"Punctus contra punctum","sec1Title":"2つのメロディが対等に語り合うとき","sec1Lead":"<strong>対位法</strong>という言葉は、ラテン語の<em>punctus contra punctum</em>、つまり「点に対する点」（点＝音符）から来ています。1つのメロディを動かない和音で支えるのではなく、<strong>独立した2つ以上の旋律</strong>を織り合わせます。どの声部もそれだけで歌えて、いっしょになると1つのハーモニーになります。","sec1LeftTitle":"ホモフォニー（縦の響き）","sec1LeftText":"1つの主旋律が導き、ほかの声部は和音の土台として、いっしょに動いて支えます。歌詞と1つの歌声が中心になる音楽にぴったりです。","sec1RightTitle":"ポリフォニー／対位法（横の流れ）","sec1RightText":"対等な複数の旋律が、それぞれの形とリズムで動きます。耳は、1つの声部を追うことも、絡み合いを楽しむこともできます。","sec1BtnHomo":"▶ ホモフォニー（メロディ＋和音）","sec1BtnPoly":"▶ 対位法（独立した2つの声部）","sec2Tag":"2. 4種類の進行","sec2Chip":"声部の動きの基礎","sec2Title":"2つの声部の動き方","sec2Lead":"2つの声部がそろって次の音へ動くとき、その関係は<strong>4種類だけ</strong>です。声部が溶け合うか、それぞれ独立して輝くかは、これで決まります。","sec2Motions":[{"name":"反進行（motus contrarius）","desc":"一方が上がり、もう一方が下がります。対位法の理想で、独立性と広がりがいちばん大きくなります。"},{"name":"斜進行（motus obliquus）","desc":"一方がとどまり、もう一方が動きます。落ち着きとまとまりが生まれ、表情豊かな掛留の土台になります。"},{"name":"平行進行（motus parallelus）","desc":"両方の声部が、同じ向きに同じ音程で動きます。3度や6度では温かく豊かですが、5度やオクターブでは溶け合いすぎてしまいます。"},{"name":"並進行（motus rectus）","desc":"両方の声部が、同じ向きに違う音程で動きます（3度 → 6度など）。控えめに使うと、釣り合いのとれた流れになります。"}],"sec2BtnContrary":"▶ 反進行（開いて、閉じる）","sec2BtnOblique":"▶ 斜進行（一方の声部がとどまる）","sec2BtnParallel":"▶ 平行進行（温かい3度）","sec2BtnSimilar":"▶ 並進行（同じ向き、違う音程）","sec3Tag":"3. 協和と平行5度","sec3Chip":"堅苦しい規則ではなく、音響の知恵","sec3Title":"対位法で平行5度と平行8度を避ける理由","sec3Lead":"有名な対位法の規則は、いわれのない決まりごとではありません。音響の知識を応用したもので、目的は1つ、<strong>どの声部もはっきりと独立して聞こえるようにすること</strong>です。","sec3Items":["<strong>完全協和音程（<code>1、5、8</code>）：</strong>1度、5度、オクターブは周波数比がとても単純なので、倍音の多くが重なります。2つの声部が5度やオクターブで平行に動くと、耳には一瞬1つの声部のように聞こえ、多声の感じが崩れてしまいます！","<strong>不完全協和音程（<code>3、6</code>）：</strong>3度と6度は対位法の主役です。温かく豊かに響きながら、両方の声部がはっきり聞こえます。","<strong>不協和音程（<code>2、4、7、トライトーン</code>）：</strong>ぶつかりが、生命感と前へ進む力をもたらします。厳格な様式では、不協和音は準備なしに現れません。経過音やタイによる掛留としてなめらかに入り、順次進行で解決します。4度が不協和とされるのは、いちばん低い声部の上だけです。音響的には、4:3は協和音程です。","<strong>リズムの譲り合いと、別々の頂点：</strong>上声が長い音で休むときは、下声が花開きます。それぞれの旋律は、別々のところで頂点を迎えます。"],"sec3BtnParFifths":"▶ 平行5度（声部が空洞のかたまりに溶け合う）","sec3BtnContraryThirds":"▶ 反進行（はっきり、生き生きと）","sec4Tag":"4. フックスの5つの類","sec4Chip":"Gradus ad Parnassum (1725)","sec4Title":"自由な対位法へ、一歩ずつ","sec4Lead":"作曲家ヨハン・ヨーゼフ・フックスは、モーツァルト、ハイドン、ベートーヴェンも学んだ練習の体系を作りました。静かな定旋律（<strong>カントゥス・フィルムス</strong>）の上で、5つの段階（<em>類</em>）を順に練習します。","sec4Species":[{"name":"第1類","role":"1 : 1 • 1音に1音","desc":"定旋律の1音ごとに、協和する1音を重ねます。反進行と、きれいな音程の選び方の感覚を養います。"},{"name":"第2類","role":"2 : 1 • 1音に2音","desc":"定旋律の1音に対して2分音符2つ。流れるリズムと、弱拍のなめらかな経過的不協和音を取り入れます。"},{"name":"第3類","role":"4 : 1 • 1音に4音","desc":"定旋律の1音に対して4分音符4つ。経過音と刺繍音を使って、生き生きとした旋律の弧を描きます。"},{"name":"第4類","role":"シンコペーションと掛留","desc":"協和する音がタイで小節線を越え、短い間だけ不協和音としてぶつかり（7–6、4–3など）、一歩下へやわらかく解決します。"},{"name":"第5類","role":"華麗対位法","desc":"4つの類すべてを自由に混ぜて、表情豊かでしなやかな対旋律にします。本物の、生きた音楽です！"}],"sec4Note":"<strong>第4類の聴きどころ：</strong>3つ目の例で、新しいバス音が鳴る瞬間の短いぶつかりに耳をすませましょう。これが<strong>掛留</strong>の効果です。パレストリーナやバッハから現代の映画音楽まで、鳥肌の立つような響きを生んできました。","sec4BtnSp1":"▶ 第1類（1音に1音）","sec4BtnSp2":"▶ 第2類（2 : 1、経過音つき）","sec4BtnSp4":"▶ 第4類（7–6の掛留の連なり）","sec5Tag":"5. 模倣、カノン、フーガ","sec5Chip":"1つの考えを、たくさんの声で","sec5Title":"声部がこだまし、映し合うとき","sec5Lead":"対位法が本当に魅力的になるのは、声部がただ合うだけでなく、<strong>同じ主題を受け渡していく</strong>ときです。","sec5Items":["<strong>模倣：</strong>第1声部のすぐあとに、第2声部がまったく同じ動機を引き継ぎます。同じ高さ、1オクターブ下、5度上などで始まることがよくあります。","<strong>カノン：</strong>最も厳格な模倣です。すべての声部が、同じ旋律を始めから終わりまで、時間をずらして奏でます（「かえるの合唱」の輪唱のように。パッヘルベルのカノンでは、繰り返すバスの上で、3つのヴァイオリンがカノンを奏でます）。","<strong>フーガ：</strong>模倣の最高峰です（ヨハン・ゼバスティアン・バッハが完成させました）。まず1つの声部が主題（<em>主唱</em>）を単独で示し、次の声部が5度離れて答えます（<em>応唱</em>）。その間、第1声部は対照的な<em>対主題</em>を紡ぎます。","<strong>鏡映しと変形：</strong>作曲家は、主題を上下逆さまにしたり（<em>反行</em>：上への一歩がすべて下への一歩になる）、引きのばしたり（<em>拡大</em>）、後ろから奏でたりします（<em>逆行</em>）。"],"sec5BtnCanon":"▶ 二声のカノン（ずらした模倣）","sec5BtnInversion":"▶ 主題と反行（鏡映しの対位法）","sec6Tag":"6. 今日の対位法と、聴き方の羅針盤","sec6Chip":"バッハからポップス、映画まで","sec6Title":"毎日の音楽に対位法を見つける","sec6Lead":"対位法は、バロックのオルガンやルネサンスの合唱だけのものではありません。ジャズの<strong>ウォーキングベース</strong>、ビートルズのポール・マッカートニーの歌うようなベース、ロックの2本のギターの掛け合い、ポップスのサビの対旋律、壮大な映画の主題も、まさに同じ考え方でできています。","sec6Steps":["<strong>1. 声部を1つずつ追う：</strong>同じところを2回聴きましょう。1回目は上の旋律を心の中で歌い、2回目はいちばん低いバスだけに集中します。","<strong>2. 開く動きと閉じる動きを感じる：</strong>上の声部が上がり、バスが下がるとき、反進行で空間が広がるのがすぐに聞こえます。","<strong>3. 掛留を、甘いぶつかりとして聴く：</strong>強い拍で一瞬ぶつかり、一歩下へやわらかくほどけるところに注目しましょう。","<strong>4. 自分の編曲に使う：</strong>主旋律がよく動くときは、もう一方の声部を落ち着かせましょう。息つぎの間には、対旋律に答えさせます。"],"sec6JumpMelody":"メロディと楽曲形式へ →","sec6JumpIntervals":"音程へ →","sec6JumpChords":"コードへ →","sec6JumpArranging":"編曲へ →"};
const INTONATION_REFERENCE_COPY_JA = {"sec1Tag":"1. 音の合い具合（イントネーション）とは？","sec1Chip":"セントと細かな調整","sec1Title":"「合っているか、いないか」だけではない、音を正確に捉える技","sec1Lead":"<strong>イントネーション</strong>とは、音楽の中で音の高さを正確に捉えることです。単独の音としてだけでなく、根音、和音、合奏とのつながりの中で合わせます。細かな高さのずれは<strong>セント</strong>で測ります。100セントが半音1つ、1,200セントが1オクターブです。","sec1LeftTitle":"低すぎる（−セント）","sec1LeftText":"鈍く、重く、「ぶら下がった」ように聞こえます。合唱、弦楽器、管楽器では、息の支えがゆるんだときや、下行の旋律で起こりやすくなります。","sec1RightTitle":"高すぎる（＋セント）","sec1RightText":"締めつけたように、張りつめて、または鋭く聞こえます。力み、息の圧、握る力が強すぎることが多く、特に高い音域や大きな音で起こりやすくなります。","sec1BtnFlat":"▶ 低すぎる（−25セント）","sec1BtnClean":"▶ 合っている（0セント）","sec1BtnSharp":"▶ 高すぎる（+25セント）","sec2Tag":"2. うなりを聴き取る","sec2Chip":"耳に備わった羅針盤","sec2Title":"ずれた音が「ゆらゆら」聞こえる理由","sec2Lead":"2つの音の高さが少しずれていると、音の波が強め合ったり打ち消し合ったりして、規則的な脈打ちが生まれます。これが<strong>うなり</strong>です。ずれが大きいほど、うなりは速くなります。音が合ってくると、うなりはゆっくりになり、やがて安定した響きに変わります。速さは音の高さによっても違います。A4（440 Hz）では30セントのずれで1秒に約8回、10セントで約2.5回。1オクターブ低いと、その半分になります。","sec2Facts":[{"name":"±30〜35セント（はっきり）","desc":"速く落ち着かないうなり。気づきやすく、始めるのにぴったりです。"},{"name":"±15〜20セント（中くらい）","desc":"響きの上にやわらかなトレモロが重なったような、はっきりした脈打ちです。"},{"name":"±5〜10セント（細かい）","desc":"ゆっくりとした膨らみ。合唱、オーケストラ、スタジオで求められる細かさです。"},{"name":"0セント（ぴったり）","desc":"静かな輝きと、開けた響き。音が「すっとはまり」ます。"}],"sec2BtnFast":"▶ 速いうなり（+30セント）","sec2BtnSlow":"▶ ゆっくりしたうなり（+10セント）","sec2BtnLocked":"▶ ぴったり（0セント）","sec3Tag":"3. 純正律と平均律","sec3Chip":"5 : 4がぴったりはまる理由","sec3Title":"和音の中の「合っている」は、ピアノとは違う","sec3Lead":"ピアノは<strong>平均律</strong>（どの半音もちょうど100セント）なので、24の調すべてが同じように使えます。声、弦楽器、管楽器は、音を1つずつその場で調整できるので、倍音がうなりなく重なるよう、和音を<strong>純正律</strong>に合わせられます。","sec3Ratios":[{"name":"オクターブ（2 : 1）","offset":"0 ct","desc":"どちらの音律でも同じです。とても静かで、開けて、ぶつかりがありません。"},{"name":"純正な5度（3 : 2）","offset":"+2 ct","desc":"ピアノよりわずか2セント広いだけ。どんな合奏でも、安定した背骨になります。"},{"name":"長3度（5 : 4）","offset":"−14 ct","desc":"ピアノよりはっきり低めです！ 長三和音では、このわずかなゆるみが、温かく輝く一体感を生みます。"},{"name":"短3度（6 : 5）","offset":"+16 ct","desc":"ピアノよりはっきり高めです。短三和音に、濁った緊張ではなく、澄んだ落ち着きを与えます。"}],"sec3Note":"<strong>練習のために知っておきたいこと：</strong>「音の合い具合」の練習では、持続音や和音に対して<em>純正な音程</em>が「合っている」とされます。合唱、弦楽四重奏、管楽器のセクションが、実際に合わせるときと同じです。","sec3BtnThirdEt":"▶ 平均律の長3度（+14セント）","sec3BtnThirdJust":"▶ 純正な長3度（5 : 4）","sec3BtnChordCompare":"▶ 長三和音：平均律 → 純正律","sec4Tag":"4. 場面によって変わる音程","sec4Chip":"ハーモニーとメロディ","sec4Title":"同じ音でも、役割によって細かな合わせ方が変わる","sec4Lead":"よい音程は、決して固定されたものではありません。演奏者は、<strong>縦</strong>（和音）と<strong>横</strong>（旋律）の聴き方をいつも釣り合わせています。","sec4Items":["<strong>和音の第3音（縦）：</strong>のばした長三和音では長3度を少し低め（−14セント）に、短三和音では短3度を少し高め（+16セント）にすると、うなりが消えます。","<strong>導音（横）：</strong>旋律の中では、導音（Cへ進むBなど）を目標の音へ少し寄せて高めにとると、表情豊かな引力が生まれます。","<strong>根音と5度をよりどころに：</strong>バスと5度が、ハーモニーの床を作ります。ここがどっしり安定すれば、3度や6度はほとんど自然にはまります。","<strong>音量と音域：</strong>クレシェンドや高い音では、声も楽器も高くなりがちです。体の力を抜いて、バスのほうへ耳を向けましょう。"],"sec4BtnChordSharp":"▶ 長三和音：第3音が高すぎる（純正より+18セント）","sec4BtnChordJust":"▶ 長三和音：純正","sec4BtnMinorJust":"▶ 短三和音：純正","sec5Tag":"5. 演奏で起こりやすい落とし穴","sec5Chip":"声、弦楽器、管楽器","sec5Title":"楽器ごとに気をつけること","sec5Lead":"どの楽器にも、それぞれ音程の癖があります。知っておけば、耳ですばやく調整できます。","sec5Tips":[{"name":"声・合唱","desc":"下行の旋律や長くのばす音は、下がりがちです。反対に、最後の長三和音の第3音は、上へ押さずに力を抜いて保ちましょう。"},{"name":"弦楽器（ヴァイオリン、チェロなど）","desc":"開放弦を純正な5度の基準にし、ポジションを移る前に、目標の音を心の中で聴きましょう。"},{"name":"管楽器（木管・金管）","desc":"アンブシュア、息の流れ、室温で、特定の音がずれます。持続音に合わせて音階を練習すると、自然に直せるようになります。"},{"name":"ギターとフレット","desc":"強く押さえすぎたり、弦を横に引っぱったりすると音が高くなります。フレットのすぐ後ろを、最小限の力で押さえましょう。"}],"sec6Tag":"6. 繊細な耳を育てる羅針盤","sec6Chip":"練習の進め方","sec6Title":"確かな音程への4つの手順","sec6Lead":"細かな音程の感覚は、生まれつきの才能ではなく、練習で身につく慣れです。安定した基準の音に合わせて、1日数分続けるだけで、耳ははっきりと鋭くなります。","sec6Steps":["<strong>1. まず土台を味わう：</strong>判断する前に、持続音や和音を少しの間聴きましょう。1つの音だけではなく、「すっとはまる」静けさに注目します。","<strong>2. 小さくハミングする：</strong>迷ったら、まず基準の音を、次に問題の音をハミングしましょう。上へ動きたいか、下へ動きたいか、声がすぐに感じ取ることがよくあります。","<strong>3. ヘッドホンを、ほどよい音量で：</strong>特に±5〜15セントでは、小さなスマートフォンのスピーカーより、ヘッドホンのほうが、かすかなうなりがずっとはっきり聞こえます。","<strong>4. 持続音と練習を組み合わせる：</strong>ツールの<em>持続音と基準音</em>に合わせて、ゆっくり音階を弾くか歌いましょう。そのあと、<em>音の合い具合</em>の練習のレベル1から5で、聴き分ける力を磨きます。"],"sec6JumpIntervals":"音程へ →","sec6JumpVocals":"声と歌へ →","sec6JumpPhysics":"物理と音へ →","sec6JumpTemperament":"記事：音律とコンマ →"};
const TABLATURE_REFERENCE_COPY_JA = {"sec1Tag":"1. 6本の線、6本の弦","sec1Chip":"高い弦が上","sec1Title":"指板を絵にしたもの","sec1Lead":"<strong>タブラチュア</strong>、略して<strong>タブ譜</strong>は、ギターのどこを押さえるかを示します。1本の線が1本の弦です。細くて高い<strong>e弦（1弦）</strong>がいちばん上、太くて低い<strong>E弦（6弦）</strong>がいちばん下です。","sec1Memory":"<strong>思い浮かべてみましょう：</strong>ギターの弦を上に向けて、ひざの上に平らに置きます。高いe弦が自分からいちばん遠く、つまり上になります。タブ譜と同じです。","sec1FigTitle":"Cメジャーコード：1音ずつ、次に同時に","sec1FigText":"左から：A弦の3フレット、D弦の2フレット、G弦の開放弦、{h}弦の1フレット、高いe弦の開放弦。右端では、5つすべてが同時に鳴ります。","sec1BtnSeq":"1音ずつ","sec1BtnAll":"同時に","sec1Points":["左の文字は弦の名前です。省略されているタブ譜もたくさんあります。","始めの「TAB」は、音符の五線ではなくタブ譜だという印です。"],"sec2Tag":"2. 数字を読む","sec2Chip":"指ではなくフレット","sec2Title":"数字は1つ1つがフレット","sec2Lead":"数字は、弦を押さえる<strong>フレット</strong>を示します。フレットは、ネックの上の金属の棒と棒の間です。ギターの頭のほうから数えます。","sec2Points":["<strong>3</strong>は、3フレットを押さえるという意味です。どの指を使うかは示しません。","<strong>0</strong>は開放弦です。押さえずに弾きます。","<strong>x</strong>はミュートです。弦に触れるだけで、「カツッ」と鳴ります。","<strong>横に並んでいれば</strong>、左から右へ順番に弾きます。<strong>縦に重なっていれば</strong>、同時に弾きます。","数字のない線の弦は、弾きません。"],"sec2FigTitle":"いっしょに読む短いリフ","sec2FigText":"始まりはこうです：A弦の開放弦を2回、A弦の3フレット、D弦の開放弦。最後は2本の弦が同時に鳴ります。今の位置は、動く印でわかります。","sec2Btn":"リフを再生","sec3Tag":"3. タブ譜、コードダイアグラム、五線譜？","sec3Chip":"3つの書き方","sec3Title":"同じAマイナーコードを3通りで","sec3Lead":"ここでは、タブ譜と五線譜はコードを1音ずつ、コードダイアグラムは全体を一度に示しています。","sec3Btn":"聴く","sec3TabTitle":"タブ譜","sec3TabText":"<strong>わかること：</strong>弦、フレット、順番。<strong>わからないこと：</strong>音の名前と、多くの場合はリズム。","sec3GripTitle":"コードダイアグラム","sec3GripLabel":"Aマイナーのコードダイアグラム。低いE弦から：弾かない、開放弦、2フレット、2フレット、1フレット、開放弦","sec3GripText":"<strong>わかること：</strong>押さえる形の全体。弦は縦に並び、左端が低いE弦、xは「弾かない」です。<strong>わからないこと：</strong>順番とリズム。","sec3NotesTitle":"音符","sec3NotesText":"<strong>わかること：</strong>音の高さと長さ。どの楽器でも使えます。<strong>わからないこと：</strong>どの弦で弾くか。","sec3Tool":"指板では、どのコードもタブ譜で表示できます。「タブ譜で表示」をタップしてください。","sec4Tag":"4. タブ譜のリズム","sec4Chip":"書かれていることも、いないことも","sec4Title":"同じ数字、違うリズム","sec4Lead":"数字は何を弾くかを示しますが、どのくらいのばすかは示しません。書き方には3通りあります。","sec4Points":["<strong>リズムなし：</strong>インターネットのタブ譜の多くがこの形です。数字の間隔は、せいぜい目安です。","<strong>タブ譜に符尾：</strong>縦の棒と連桁が、数字のすぐそばか、線の下に付きます。","<strong>上に五線譜：</strong>五線がリズムを、タブ譜が弾く場所を示します。"],"sec4LegendTitle":"Lauscherの書き方","sec4LegendText":"左から：<strong>4分音符</strong>は縦の棒、2つの<strong>8分音符</strong>は連桁つき、<strong>2分音符</strong>は丸と棒、<strong>全音符</strong>は丸だけで棒なし。決まった規則はなく、本によって書き方が違います。","sec4ATitle":"リズムA","sec4AText":"4分音符2つ、8分音符2つ、4分音符1つ。","sec4ABtn":"リズムAを再生","sec4BTitle":"リズムB","sec4BText":"8分音符4つ、そのあと2分音符。","sec4BBtn":"リズムBを再生","sec4Tip":"<strong>コツ：</strong>まず聴いて、それから弾きましょう。響きが耳に入っていれば、タブ譜は場所を確かめるだけで済みます。","sec4Article":"記事：このタブ譜は正しい？ →","sec5Tag":"5. 奏法記号","sec5Chip":"印刷譜とネット","sec5Title":"音の弾き方","sec5Lead":"数字のそばの記号は、奏法を示します。図は印刷譜の記号、名前の横はネットのタブ譜での書き方です。","sec5Hammer":"最初の音だけを弾きます。2つ目の音は、指で弦を上から叩いて鳴らします。","sec5Pull":"最初の音だけを弾きます。そのあと指を離すと、低いほうの音が鳴ります。","sec5Slide":"指を弦の上で、次の数字まで上か下へ滑らせます。","sec5Bend":"弦を横に押して、音を高くします。½は半音1つ分です。","sec5Vibrato":"押さえている指で弦を軽く動かし、音を揺らします。","sec5Palm":"弾くほうの手の側面を、ブリッジのところで弦に軽くのせます。短く、こもった音になります。","sec5MuteName":"ミュート音","sec5Mute":"押さえるほうの手で弦に触れるだけです。はっきりした音ではなく、「カツッ」という音がします。","sec5Note":"ネットのタブ譜の書き方はまちまちです。始めか終わりに、記号の凡例が付いていることがよくあります。","sec6Tag":"6. チューニングとカポ","sec6Chip":"たいてい上に書かれている","sec6Title":"まず合わせて、それから弾く","sec6Lead":"何も書かれていなければ、<strong>標準チューニング</strong>です。低いほうからE A D G {h} e。違うチューニングやカポは、たいていタブ譜の始めに書かれています。","sec6FigTitle":"Drop D","sec6FigText":"低いE弦を全音下げてDにします。いちばん低い3本の弦のパワーコードを、指1本で弾けるようになります。","sec6Points":["<strong>カポを付けたとき、</strong>数字はカポから数えます。0はカポから始まる弦、2はカポから2つ目のフレットです。","カポを2フレットに付けると、すべてが半音2つ分高く響きます。数字はそのままです。"],"sec7Tag":"7. ベースとほかの楽器","sec7Chip":"線＝弦","sec7Title":"4本の弦、4本の線","sec7Lead":"弦をはじく楽器の多くで、タブ譜が使われます。たいてい、1本の線が1本の弦です。<strong>ベース</strong>のタブ譜には4本の線があり、いちばん上が高いG弦、いちばん下が低いE弦です。","sec7FigTitle":"ハ長調のベースライン","sec7FigText":"スマートフォンでは、ヘッドホンを使うと低い音がよく聞こえます。","sec7Btn":"ベースラインを再生","sec7Points":["<strong>ウクレレ：</strong>こちらも4本の線で、下からG C E A。Gはたいてい高く合わせるので、いちばん下の線がいちばん低い弦とは限りません。","<strong>1オクターブ低い：</strong>ギターとベースは、五線譜に書かれた音より1オクターブ低く響きます。タブ譜は弾く場所を示すので、違いはありません。"],"linkTitle":"ギターとベースのタブ譜","linkText":"五線譜のほかに、タブ譜もあります。線は弦、数字はフレットを示します。","linkBtn":"理論：タブ譜 →"};
const VOCALS_REFERENCE_COPY_JA = {"sec1Tag":"The Human Voice","sec1Chip":"The First Instrument","sec1Title":"How the Human Voice Produces Sound","sec1Lead":"Three systems work together: the lungs supply air, the vocal folds turn it into tone, and the vocal tract shapes the sound. Unlike a guitar or flute, the “body” can move. Pitch, loudness, overtones and speech sounds change within milliseconds.","pathAria":"Part of the voice","pathOptions":{"breath":"Breath","folds":"Vocal folds","tract":"Vocal tract"},"pathLabels":{"nose":"Nasal cavity","mouth":"Mouth","throat":"Throat","larynx":"Larynx","lungs":"Lungs","diaphragm":"Diaphragm"},"pathStage":"Cross-section of head, neck and chest, highlighted: {part}","pathCaptions":{"breath":"<strong>The power source.</strong> On the inhale the <em>diaphragm</em> drops (dashed line) and the lungs widen. While you sing, abdominal and intercostal muscles regulate the <em>subglottal air pressure</em>, the pressure below the vocal folds. That is “breath support”. The throat stays free.","folds":"<strong>The vibrator.</strong> Two stretched <em>vocal folds</em> sit inside the larynx. Air pressure pushes them open, their elasticity and the <em>Bernoulli effect</em> close them again, 100 to 1,000 times per second. The result is a raw signal rich in overtones.","tract":"<strong>The resonator.</strong> Throat, mouth and nasal cavity filter the raw signal. Tongue, jaw, lips and soft palate reshape this space and with it the <em>formants</em>, its resonance peaks. The next picture shows what that does."},"vowelTitle":"Vowels are filters","vowelAria":"Vowel","vowelRaw":"Raw signal","vowelNames":{"u":"Ooh","o":"Oh","a":"Ah","e":"Eh","i":"Eee"},"vowelStageRaw":"Overtones of the raw signal, getting steadily weaker towards the top","vowelStage":"Overtones of the vowel {vowel}, formants at about {f1} and {f2} hertz","vowelCaptionRaw":"Each bar is one partial. Without the vocal tract they simply get weaker towards the top. Tap a vowel: <strong>the sung note stays the same</strong>, only the strength of the partials changes.","vowelCaptions":{"u":"Both formants sit low and the high partials almost vanish: <strong>dark</strong>.","o":"A little more open than “Ooh”: both formants move up a bit.","a":"With the jaw wide open the first formant is high. The middle becomes strong: <strong>open and full</strong>.","e":"The tongue moves forward. The second formant jumps up and brightens the sound.","i":"Tongue far forward and high: the first formant is low, the second very high. That sounds <strong>bright</strong>."},"vowelNote":"Calculated model sound on the note A, using typical values of a male voice.","ringTitle":"The singer’s formant (around 3,000 Hz)","ringAria":"Voice in front of the orchestra","ringOff":"Without","ringOn":"With singer’s formant","ringVoice":"Voice","ringOrchestra":"Orchestra","ringStageOff":"Frequency picture: around 3,000 hertz the voice lies below the orchestra","ringStageOn":"Frequency picture: around 3,000 hertz the voice rises above the orchestra","ringCaptionOff":"An orchestra is loudest at low frequencies and gets quieter towards the top. An ordinary voice disappears underneath.","ringCaptionOn":"Classically trained voices widen the lower throat and focus energy at 2.8 to 3.2 kHz. The orchestra is already quiet there. That is how a solo voice carries over 80 instruments without a microphone.","ringNote":"Simplified curves, not a measurement.","btnChoir":"▶ Real choir, sung as a chord","sec2Tag":"Registers & Techniques","sec2Chip":"Vocal Colors","sec2Title":"Vocal Registers & Singing Techniques","sec2Lead":"How thick and how tense the vocal folds are decides the <strong>register</strong>: does their whole mass vibrate or only the thin edge?","registerAria":"Register","registerOptions":{"chest":"Chest voice","head":"Head voice","mix":"Mixed voice","belt":"Belting"},"registerLabels":{"fold":"Vocal fold","air":"Air","low":"low","high":"high","chest":"Chest (M1)","head":"Head (M2)","passaggio":"Passaggio"},"registerStage":{"chest":"Cross-section: thick vocal folds, the whole mass vibrates. Range: low to middle","head":"Cross-section: thin, stretched vocal folds, only the edge vibrates. Range: middle to high","mix":"Cross-section: medium thickness. Range: at the transition between chest and head","belt":"Cross-section: thick vocal folds as in chest voice. Range: carried upward beyond the passaggio"},"registerCaptions":{"chest":"<strong>Modal register, M1.</strong> The whole mass vibrates: warm, grounded and rich in overtones. We also speak this way. This is the power base in low and middle range.","head":"<strong>Head voice and falsetto, M2.</strong> Stretched and thin, mainly the edges vibrate: light, floating, flute-like. In men it usually stands apart audibly as <em>falsetto</em>, in women it often connects seamlessly as a lyrical head voice.","mix":"<strong>Mix, voix mixte.</strong> Bridges the <em>passaggio</em>, the break between chest and head register. Balanced muscle tension keeps the transition stable and the voice does not flip.","belt":"<strong>Pop, musical theater, gospel.</strong> Chest voice stays dominant higher up, with strong breath support and adjusted vowels: loud, direct, present. Usually up to about D5–F5 (women) or A4–C5 (men)."},"vibratoTitle":"Vibrato","vibratoAria":"Held note","vibratoOff":"Straight tone","vibratoOn":"With vibrato","vibratoAxis":"Pitch","vibratoSecond":"1 second","vibratoStageOff":"Pitch over one second: a straight line","vibratoStageOn":"Pitch over one second: six even waves","vibratoCaption":"With a relaxed throat, pitch and loudness waver on their own, about <strong>5 to 7 times per second</strong>. This adds warmth to long notes and lets a voice stand out in an ensemble.","overtoneTitle":"Overtone singing: two notes from one throat","overtoneAria":"Boosted partial","overtoneStage":"Overtones above the fundamental {root}, partial {n} ({note}) stands out","overtoneFundamental":"Fundamental","overtoneCaption":"The fundamental {root} stays put. The mouth forms a very narrow resonance that lifts out a single partial, here number {n}, a {note}. When the resonance moves, a second, whistling melody appears on top.","overtoneBtn":"▶ Overtone melody","scat":"<strong>Scat</strong> comes from jazz: the voice imitates a horn solo with rhythmic syllables like “shoo-be-doo”.","sec3Tag":"Choral Writing (SATB)","sec3Chip":"Voice Parts & Ranges","sec3Title":"Inside a Choir: SATB Sections & Vocal Ranges","sec3Lead":"Mixed choirs usually sing in four parts: <strong>soprano, alto, tenor, bass</strong>, from top to bottom <strong>SATB</strong>. Three more voice types lie in between.","rangeAria":"Voice type","rangeNames":{"soprano":"Soprano","mezzo":"Mezzo-soprano","alto":"Alto","counter":"Countertenor","tenor":"Tenor","baritone":"Baritone","bass":"Bass"},"rangeNotes":{"soprano":"C4–C6","mezzo":"A3–A5","alto":"F3–E5","counter":"F3–E5","tenor":"C3–A4","baritone":"G2–G4","bass":"E2–E4"},"rangeMiddleC":"C4","rangeStage":"Ranges of all voice types above a keyboard. {name}: about {range}","rangeCaptions":{"soprano":"The highest female or treble voice. Usually carries the main melody and gives the chord its shine.","mezzo":"Warm, between soprano and alto.","alto":"The low female voice, also low treble or countertenor. Often sings the harmonic heart: thirds, sevenths and suspensions.","counter":"A male voice in alto range, sung with trained falsetto.","tenor":"The high male voice. When written in treble clef it sounds an octave lower than notated. Links low and high voices, sings counterlines and ringing high notes.","baritone":"The most common male voice, between tenor and bass.","bass":"The lowest male voice and the foundation of the choir. When the bass is in tune, the voices above find their place more easily."},"rangeBtn":"▶ All four parts: bass → soprano","sec3After":"Large choirs split each section again into I (higher, brighter) and II (lower, darker): eight parts, <em>SSAATTBB</em>. <strong>Treble choirs</strong> (<em>SSAA</em>) and <strong>men’s choirs</strong> (<em>TTBB</em>, barbershop) sing closer together, so their overtones blend very tightly. In <strong>a cappella pop</strong>, one voice replaces the drum kit (beatboxing).","sec4Tag":"Intonation & Listening","sec4Chip":"Just Intonation","sec4Title":"Why an A Cappella Choir Can Sound Purer Than a Piano","sec4Lead":"A piano is tuned in <strong>equal temperament</strong> so that all twelve keys are playable. The price: its major thirds are slightly sharp. A choir without instruments is not tied to any keys and can tune chords purely.","tuningAria":"Tuning","tuningPiano":"Like a piano","tuningChoir":"Pure, like a choir","tuningParts":{"s":"Soprano","a":"Alto","t":"Tenor","b":"Bass"},"tuningLow":"flat","tuningPure":"pure","tuningHigh":"sharp","tuningCents":"{n} cents","tuningBeats":"Shared overtone of bass and alto, 1 second","tuningStagePiano":"C major in four parts. The alto is 14 cents sharp, the tenor 2 cents flat. The shared overtone beats about five times per second","tuningStageChoir":"C major in four parts. All voices are pure, the shared overtone stays steady","tuningCaptionPiano":"The third in the alto is <strong>14 cents</strong> sharp, about a seventh of a semitone. Its overtone rubs against the one from the bass and the sound <strong>beats</strong>.","tuningCaptionChoir":"Simple frequency ratios: octave 2:1, fifth 3:2, major third 5:4. Shared overtones reinforce each other and the beating disappears. The chord sounds <strong>calmer, fuller and brighter</strong>.","sec4BtnBuild":"▶ Choir builds the chord","sec4BtnWarmup":"▶ Open the “Singing” section"};
const SING_AND_PLAY_REFERENCE_COPY_JA = {"sec1Tag":"1. Why Coordination Trips Us Up","sec1Chip":"Autopilot & Focus","sec1Title":"Why Singing While Playing Feels So Hard at First","sec1Lead":"Two systems share one beat: your <strong>hands</strong> (chord changes, strumming) and your <strong>voice</strong> (breath, pitch, lyrics). But working memory cannot consciously steer two <em>new</em> patterns at once. At least one has to run by itself, like climbing stairs.","loadAria":"What is already practiced?","loadOptions":{"both":"Everything new","hand":"Chords are solid","la":"First on “la”"},"loadParts":{"hand":"Hands","pitch":"Pitch","words":"Lyrics"},"loadLimit":"Attention available","loadOver":"too much","loadStage":{"both":"Hands, pitch and lyrics together need more attention than there is","hand":"The hands need hardly any attention, pitch and lyrics fit in","la":"Without lyrics there is enough attention for hands and pitch"},"loadCaptions":{"both":"Hands, pitch and lyrics at once are too much. Something stalls.","hand":"When the accompaniment runs by itself, there is room for singing. It also works the other way round: first the voice, then the hands.","la":"Lyrics take up a lot of attention. On a single syllable like “la” or “doo”, more is left for intonation and groove."},"loadNote":"A sketch, not measured values.","sec1After":"Most breakdowns are <strong>rhythm mistakes</strong>, not wrong notes: a syllable falls between two strums and the hand stalls. A shared pulse helps, such as a tapping foot. Hand and voice <em>both</em> follow it instead of chasing each other.","sec2Tag":"2. Practice Effectively in 5 Steps","sec2Chip":"Step-by-Step Method","sec2Title":"The 5-Step Routine for Any Song","sec2Lead":"Pick one or two bars instead of starting the whole song over again and again. Tap through the steps in order:","stepAria":"Practice step","stepOptions":{"hand":"Hand only","speak":"Speak","anchor":"Anchors","simple":"Simplify","slow":"Slow motion"},"syllables":["Night","by","night","I","sing","free"],"laneVoice":"Voice","laneSpoken":"Voice (spoken)","laneSilent":"Voice (silent first, then hummed)","laneCount":"Voice (counts out loud)","laneHand":"Strumming hand","breath":"breath","stepStage":{"hand":"Two bars: the strumming hand plays its pattern while the voice counts","speak":"Two bars: the words “{line}” are spoken over the strumming pattern","anchor":"Two bars with links between syllable and strum: “{first}” on beat 1, “{last}” on the upstroke after beat 2","simple":"Two bars: a single strum on each beat 1 with the whole melody above it","slow":"Two bars with the full strumming pattern, the melody only dashed"},"stepCaptions":{"hand":"<strong>1. Hand only.</strong> Play the pattern for 1 to 2 minutes without a break until you can easily count to 20 or chat along. If it stalls while you talk, practice the instrument alone for 5 more minutes.","speak":"<strong>2. Speak instead of singing.</strong> Say the lyrics in exact rhythm. Without the melody you notice right away which syllables sit on a beat and which fall in between.","anchor":"<strong>3. Learn the anchor points.</strong> “The bass note comes on ‘{first}’.” “‘{last}’ lands right on the upstroke between 2 and 3.” These are the spots where hand and voice meet.","simple":"<strong>4. Simplify the accompaniment.</strong> Just one chord on beat 1 with the whole line above it. Once that feels easy, add beat 3, then the full pattern. Always loop only 1 or 2 bars.","slow":"<strong>5. Slow motion and “ghost singing”.</strong> Play at 60% of the tempo. Only think the melody for one pass, hum it in the next, and sing after that."},"strokeNote":"Thick arrows are strums. On thin arrows the hand swings past the strings.","sec3Tag":"3. Daily Independence Drills","sec3Chip":"Try Right Now","sec3Title":"6 Targeted Exercises for More Independence","sec3Lead":"5 to 8 minutes with one or two of these drills before the actual song do more than brute repetition.","drillAria":"Drill","drillOptions":{"count":"1 Count","anchor":"2 Beat 1 only","drone":"3 Drone","early":"4 Come in early","hold":"5 Hold a note"},"laneChords":"Chords","laneDrone":"Instrument ({notes})","lanePulse":"Pulse","laneBass":"Bass","drillStage":{"count":"Four chords in even quarter notes while the voice counts down from 20","anchor":"Four bars with one chord on each beat 1 and a free melody above","drone":"A sustained two-note drone with a melody moving up and down above it","early":"The pulse runs in quarter notes, the chord changes on beat 1, the voice always starts half a beat before it","hold":"The bass moves through {bass} while the voice holds {note} the whole time"},"drillCaptions":{"count":"Play <code dir=\"ltr\">I – V – vi – IV</code> in calm quarter notes while counting out loud from 20 to 1 or reading a few lines. The groove must not wobble.","anchor":"Play each chord only once on beat 1 and sing freely over the ringing sound. This leaves room for expression, breath and clean chord changes.","drone":"Hold just the root and fifth and sing a short melody or single intervals above. This steadies your voice without chord changes to distract you.","early":"In pop and soul the voice often comes in half a beat <em>before</em> beat 1, on <code dir=\"ltr\">4 +</code>. The chord only changes on beat 1. Tap quarter notes and sing only phrases that start on “and”.","hold":"The bass moves, your voice stays on {note}. Over {clash} the note briefly rubs as a 9th: hold exactly this tension. Then reverse it: hold one chord and sing scales above it."},"sec3After":"<strong>Drill 6, the phone recording:</strong> Record 20 seconds of your loop. When you listen back, swallowed beats and late entries stand out at once.","sec4Tag":"4. Instrument Tips & Common Traps","sec4Chip":"Guitar, Piano & Voice","sec4Title":"What Matters on Each Instrument","swingTitle":"Guitar: your forearm is a pendulum","swingAria":"Strumming pattern","swingAll":"Every strum sounds","swingGaps":"With gaps","swingStage":"The forearm swings eight even eighth notes down and up. Sounding: {hits}","swingCaption":"The arm always swings in the same grid, <em>down, up, down, up</em>, even during vocal rests and syncopations. For a gap it does not stop, it simply misses the strings.","layerTitle":"Piano: layer by layer","layerAria":"Layer","layerOptions":["1 Left hand","2 Add triads","3 Add eighths"],"laneRight":"Right hand","laneLeft":"Left hand","layerStage":["Two bars: voice and left hand with the root on each beat 1","Two bars: with calm right-hand triads on beats 1 and 3","Two bars: the right hand plays eighth notes as broken chords"],"layerCaptions":["Start with the left hand only: root on beat 1 while you sing.","Then add calm right-hand triads on beats 1 and 3.","Eighth-note patterns and counterlines come last."],"keyTitle":"The right key for your voice","keyAria":"Key","keyOriginal":"Original","keyDown":"2 semitones lower","keyZone":"comfortable range","keyStage":"Melody {notes} against the comfortable range. Above it: {out}","keyNone":"none","keyCaptionOriginal":"The highest note sticks out of the comfortable range. If you struggle for high notes, your hands quickly fall apart too.","keyCaptionDown":"All notes sit comfortably and the distances stay the same. Transposing by ±2 semitones or using a <strong>capo</strong> is often enough. A capo raises your chord shapes. To go lower, play the shapes of a lower key.","sec4Breath":"<strong>Plan your breaths:</strong> People often stumble not <em>within</em> a line but before the next one. Plan a quarter-note breath there on purpose, as in the picture with the five steps. The instrument keeps playing.","sec4Tip":"<strong>Lauscher tip:</strong> In <strong>Solfège</strong> and <strong>Melodies</strong>, sing the note out loud before you tap. That way ear, voice and hand work together."};
const ARRANGING_REFERENCE_COPY_JA = {"sec1Tag":"1. What Is Arranging?","sec1Chip":"Sketch → Full Score","sec1Title":"One Song, Many Outfits","sec1Lead":"The <strong>composition</strong> provides melody, chords and lyrics. The <strong>arrangement</strong> decides: <em>who plays what, when, in which octave, with which rhythm, how loud and in which tone color?</em> Melody and chords are the same in all four examples:","styleAria":"Arrangement","styleOptions":{"ballad":"Ballad","funk":"Funk","choir":"Choir","orchestra":"Orchestra"},"parts":{"voice":"Vocals","piano":"Piano","guitar":"Guitar","brass":"Brass","bass":"Bass","drums":"Drums","strings":"Strings","soprano":"Soprano","alto":"Alto","tenor":"Tenor","choirBass":"Bass","violins":"Violins","lowStrings":"Cellos and double basses","timpani":"Timpani"},"styleStage":"Time grid with the tracks {parts}. The melody is the same in every arrangement","styleCaptions":{"ballad":"Just a voice and calm broken chords on the piano: <strong>close and fragile</strong>. A fingerpicked guitar works in a similar way.","funk":"Short notes with plenty of air in between. The horns add tight accents (<em>brass stabs</em>): <strong>driving and punchy</strong>.","choir":"Four voices without instruments. The soprano carries the melody, alto and tenor fill the middle, the bass sings the roots.","orchestra":"Sustained strings create <strong>width</strong>, the brass carries the harmony, the timpani mark beginning and end."},"sec1After":"Arranging also means <strong>tailoring</strong>: for school band, string quartet, choir, big band, orchestra or solo guitar, matched to the ranges and strengths of the players.","sec2Tag":"2. Form & Dramatic Arc","sec2Chip":"Adding and Removing Layers","sec2Title":"Why Not Everyone Plays All the Time","sec2Lead":"If everyone plays from start to finish, the ear soon has enough. Good arrangements add layers and take them away again. That way verse 2 and the last chorus can still surprise.","formAria":"Course of the song","formFlat":"Everyone, always","formArc":"With layers","formSections":["Intro","Verse","Chorus","Verse","Chorus","Bridge","Chorus"],"formStage":"Course of the song with six tracks. Playing at the same time: {counts}","formCaptionFlat":"Every section is equally dense. Without the labels you could hardly spot the chorus.","formCaptionArc":"The intro starts small and the chorus grows. Verse 2 keeps only vocals, bass and drums. After the quiet bridge the last chorus feels biggest.","sec2After":"The “glue” between sections comes from pickup notes, drum fills, bass walk-ups, build-ups (<em>crescendos, swells</em>) and sudden stops (<em>breaks</em>). Many songs add a <em>pre-chorus</em> before the chorus to build tension.","sec3Tag":"3. The 4-Layer Framework","sec3Chip":"Musical Roles","sec3Title":"Four Jobs, Clearly Assigned","sec3Lead":"We can consciously follow at most <strong>2 to 3 layers</strong> at once. That is why pop productions, jazz combos and orchestras usually divide their instruments into four jobs. Build them up one by one:","layerAria":"Layer","layerOptions":["1 Lead","2 Foundation","3 Pad","4 Fill"],"layerLanes":{"fill":"Fill (piano)","lead":"Lead (vocals)","pad":"Pad (strings)","bass":"Foundation (bass)","drums":"Foundation (drums)"},"layerStage":"Two bars, sounding: {parts}","layerCaptions":["<strong>Lead, the foreground.</strong> Vocals or a solo instrument carry melody and emotion. Everything else serves this line.","<strong>Foundation.</strong> Bass and drums provide floor and groove. The lowest note shapes how we hear the whole chord above it. Depending on the band, the bass job goes to double bass, tuba or the pianist’s left hand.","<strong>Harmonic pad.</strong> Strings, choir, organ or synth pads fill the middle range with warmth. Chords played rhythmically on guitar or piano are called <em>comping</em>.","<strong>Countermelody, fills and “ear candy”.</strong> Small answers or high sparkles. They almost always sit where the lead takes a breath."],"sec4Tag":"4. Register & Voicings","sec4Chip":"Clarity vs. Mud","sec4Title":"Wide Down Low, Close Up High","sec4Lead":"When two notes sit too close together, the ear no longer separates them cleanly: they fall into the same <strong>critical band</strong>. Down low this zone is much wider than up high.","registerAria":"Chord","registerMuddy":"Tight in the bass","registerOpen":"Wide down low","registerStage":"Notes {notes} with the width of their critical band. Neighboring pairs that are too close: {n}","registerLow":"low","registerHigh":"high","registerCaptionMuddy":"Each strip shows how far a note reaches into its surroundings. Thirds in the bass sit right inside their neighbor’s zone: the chord sounds <strong>dull and boomy</strong> (<em>low-interval limit</em>).","registerCaptionOpen":"Below {c} use only root, octave and fifth. Third, seventh and color tones (9, 11, 13) go into the middle and high range: the chord sounds <strong>clear</strong>.","dropTitle":"Close and open voicing: drop 2","dropAria":"Voicing","dropClose":"Close voicing","dropOpen":"Drop 2","dropCaptionClose":"All four notes of Cmaj7 lie within one octave: compact and dense.","dropCaptionOpen":"The second-highest note drops down an octave. The chord opens up, wide, warm and transparent. Popular for horns, strings and choir.","sec4After":"<strong>The most common beginner mistake:</strong> piano, guitar and strings all play full chords in the same middle octave and mask the voice. Spread them across different ranges or split the rhythm: the strings hold whole notes while the guitar adds short sixteenths.","sec5Tag":"5. Dynamics & Dialogue","sec5Chip":"Call & Response • The Drop","sec5Title":"Four Ways to Keep a Song Alive","dialogAria":"Technique","dialogOptions":{"call":"Call & response","counter":"Contrary motion","drop":"Stripping back","wide":"Opening up"},"dialogLanes":{"answer":"Response (guitar)","main":"Main melody","counter":"Countermelody (strings)","span":"All parts by pitch","octave":"Octave higher"},"dialogHeads":{"band":"Full band","drop":"Drop","verse":"Verse","chorus":"Chorus"},"dialogStage":{"call":"Two bars: the vocals sing for two beats at a time and the guitar plays in their rests","counter":"The main melody rises in four steps while the countermelody falls","drop":"Three bars: first everyone, then only vocals and bass, then everyone again","wide":"In the chorus the bass is an octave lower and an extra part is an octave higher"},"dialogCaptions":{"call":"<strong>Call & response:</strong> When the vocals rest for two beats, a short motif answers right there. The instruments hold a conversation instead of competing.","counter":"<strong>Countermelody:</strong> When the main melody rises, the second part falls. Or it holds calm notes while the melody leaps. Both stay audible.","drop":"<strong>Power through subtraction:</strong> If suddenly only bass and vocals remain before the last chorus or at the start of verse 2, the next full entry hits all the harder.","wide":"<strong>Opening the register:</strong> In the chorus the bass goes down an octave, and a high octave part or bright cymbal joins on top. The sound widens in both directions."},"sec6Tag":"6. Reharmonization & Checklist","sec6Chip":"New Light on Same Notes","sec6Title":"Same Melody, New Chords","sec6Lead":"In <strong>reharmonization</strong> the melody stays the same note for note and only the chords underneath change. This changes the job of every melody note:","reharmAria":"Chords under the melody","reharmPlain":"Plain","reharmNew":"Reharmonized","reharmMelody":"Melody","reharmChords":"Chords","reharmStage":"Melody notes and their job in the chord: {steps}","reharmStep":"{note} is {degree} of {chord}","reharmCaptionPlain":"Every melody note is the third, fifth or root of a simple triad (<span dir=\"ltr\">I–V–I</span>): clear and familiar.","reharmCaptionNew":"Now {first} is the major seventh of a warm Fmaj7 (<span dir=\"ltr\">IVmaj7</span>), {second} the sixth of a wistful Fm6 (<span dir=\"ltr\">iv6</span>) and {third} the minor third of Am9 (<span dir=\"ltr\">vi9</span>).","checkTitle":"Five Questions for Your Arrangement","checks":["<strong>Who has the floor right now?</strong> At most one element is in the spotlight.","<strong>Where are the breaths?</strong> Fills and countermelodies belong in the rests of the main melody.","<strong>Is the low end clean?</strong> Below {c} only root, fifth and octave.","<strong>Can you hear the chorus at once?</strong> Use contrasts in register, rhythm and number of instruments.","<strong>Would you miss this track?</strong> Mute it. If you don’t, give it a clear job or leave it out."],"sec6JumpEnsembles":"To Ensembles & Orchestras →","sec6JumpCadences":"To Cadences & Harmony →","sec6JumpPhysics":"To Physics & Overtones →"};
const SOLFEGE_STEPS_JA = [{"syllable":"Do","degree":"第1音（主音）","semitones":0,"resolvePath":[0],"resolveDesc":"主音ドに落ち着いています（安定を確かめるため、ドをもう一度鳴らします）","color":"sage","character":"どっしりと安定、穏やか、家に着いた","desc":"ほかのすべての音の緊張は、ドとの関係だけから生まれます。メロディがドに落ち着くと、耳もほっと息をつきます。"},{"syllable":"Re","degree":"第2音（上主音）","semitones":2,"resolvePath":[2,0],"resolveDesc":"主音へ下行して解決：レ → ド","color":"peach","character":"漂うよう、問いかけるよう、動きの途中","desc":"レは、ドとミの間でゆったりしています。フレーズがレで止まると、開いたまま問いかけるように聞こえます。自然に、一歩下のドへ向かいます。"},{"syllable":"Mi","degree":"第3音（長3度）","semitones":4,"resolvePath":[4,2,0],"resolveDesc":"音階をやさしく下行：ミ → レ → ド","color":"sage","character":"温かい、明るい、心地よい、安定した","desc":"ミは、この調が長調であることを決める音です。家へ帰るときは、レを通って、主音ドへ静かに滑りこみます。"},{"syllable":"Fa","degree":"第4音（下属音）","semitones":5,"resolvePath":[5,4,2,0],"resolveDesc":"主音へ下行して解決：ファ → ミ → レ → ド","color":"peach","character":"重みのある、まじめ、下へ引かれる","desc":"ファは、ミのわずか半音上にあります！ この狭い一歩が、下への強い引力を生みます。ファはまずミへ下り、レを通ってドへ帰ります。"},{"syllable":"Sol","degree":"第5音（属音）","semitones":7,"resolvePath":[7,9,11,12],"resolveDesc":"上の主音へ上行：ソ → ラ → シ → ド","color":"sage","character":"輝かしい、開けた、力強い、第2のよりどころ","desc":"ソからは、オクターブの上半分が高いドへ向かって上がります（ソ → ラ → シ → ド）。"},{"syllable":"La","degree":"第6音（平行短調の主音）","semitones":9,"resolvePath":[9,11,12],"resolveDesc":"上の主音へ上行：ラ → シ → ド","color":"lilac","character":"歌うよう、やさしい、少しほろ苦い","desc":"ラは、平行短調の主音でもあります。長調の中では、導音シを通って、明るい高いドへ上がります。"},{"syllable":"Ti","degree":"第7音（導音）","semitones":11,"resolvePath":[11,12],"resolveDesc":"導音がそのまま上へ解決：シ → ド","color":"peach","character":"磁石のよう、差し迫った、上へあこがれる","desc":"シは、高いドのわずか半音下にあります。音階の中で、シ → ドほど強く解決を求める音はありません！"}];
const SOLFEGE_STEPS_MINOR_JA = [{"syllable":"Do","degree":"第1音（主音）","semitones":0,"resolvePath":[0],"resolveDesc":"短調の主音ラに落ち着いています（安定を確かめるため、ラをもう一度鳴らします）","color":"sage","character":"まじめな家、暗い落ち着きどころ","desc":"短調では、ラがすべての帰り着く主音です。主和音のラ – ド – ミが、この家を長調より暗く、まじめな色に染めます。"},{"syllable":"Re","degree":"第2音（上主音）","semitones":2,"resolvePath":[2,0],"resolveDesc":"主音へ下行して解決：シ → ラ","color":"peach","character":"落ち着かない、探すよう、ため息のよう","desc":"シは、主音ラの全音上にあります。すぐ半音上にドがあるので、長調の第2音より窮屈で落ち着かなく感じられ、ラへ沈んで戻ります。"},{"syllable":"Me","degree":"第3音（短3度）","semitones":3,"resolvePath":[3,2,0],"resolveDesc":"音階を下行：ド → シ → ラ","color":"lilac","character":"哀愁のある、暗く温かい、もの思いにふけるよう","desc":"ドは、主音ラから短3度上の音で、この調を短調にしている音です。長調の第3音よりちょうど半音低く、この1音だけで、全体が悲しく、もの思いにふけるような色になります。"},{"syllable":"Fa","degree":"第4音（下属音）","semitones":5,"resolvePath":[5,3,2,0],"resolveDesc":"主音へ下行して解決：レ → ド → シ → ラ","color":"peach","character":"重い、悲しげ、下へ引かれる","desc":"短調では、レはドの全音上にあります。短調のサブドミナント（iv）を支え、ドとシを通ってラへ沈んでいきます。"},{"syllable":"Sol","degree":"第5音（属音）","semitones":7,"resolvePath":[7,8,10,12],"resolveDesc":"上の主音へ上行：ミ → ファ → ソ → ラ","color":"sage","character":"安定した、開けた、第2のよりどころ","desc":"主音から5度上という関係は、長調でも短調でも同じです。ミからは、短音階の上半分を通って、高いラまで上がります。"},{"syllable":"Le","degree":"第6音（短6度）","semitones":8,"resolvePath":[8,10,12],"resolveDesc":"上の主音へ上行：ファ → ソ → ラ","color":"lilac","character":"あこがれるよう、痛切、劇的","desc":"ファはミのわずか半音上なので、下へ強く引かれます（ファ → ミ）。悲しげな短調のメロディによく見られる動きです。ここでは、ソを通って高いラへ上がる道を聴きます。"},{"syllable":"Te","degree":"第7音（短7度）","semitones":10,"resolvePath":[10,12],"resolveDesc":"上の主音へ上行して解決：ソ → ラ","color":"peach","character":"やわらかい、モーダル、導音の引力がない","desc":"ソは高いラの全音下にあるので、長調の導音シほど強くは引かれません。力強く終えるために、和声短音階ではこの音を半音上げてソ♯にします。カデンツのメジャーのVの和音で、その響きが聞こえます。"}];
const KNOWLEDGE_ARTICLES_JA = [{"id":"art-why-ear-training","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 8.5a6 6 0 1 1 11.4 2.5c-.6 1.3-1.4 1.9-1.9 3.1-.4 1-.5 2.4-1.7 3.2A2.5 2.5 0 0 1 10 15\"/><path d=\"M10.5 8.5a2.2 2.2 0 0 1 4 1.2c0 .9-.6 1.4-1 2.2\"/><path d=\"M19.5 6.5a8 8 0 0 1 0 7\"/></svg>","badgeClass":"badge-sage","title":"なぜ耳を育てるの？","subtitle":"よく聴ける耳が開く扉、向いている人、始め方","tag":"基礎とモチベーション","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">なぜ聴音の練習を？</span>
        <h2>頭の中の音と、自分の音楽をつなぐ橋</h2>
        <p class="article-lead">
          こんな経験はありませんか？ 頭の中でメロディが鳴っていたり、好きな曲を聴いたりしているのに、楽器の前では音を探して手がさまよってしまう。<strong>聴音の練習</strong>は、この2つの世界をつなぎます。パターン、和音の緊張、グルーヴが、音だけですぐにわかるようになります。
        </p>

        <h3>聴音の練習で、具体的に何ができるようになる？</h3>
        <ul class="article-steps-list">
          <li><strong>メロディや曲を、もっと早く耳コピできる：</strong>1音ずつ当てずっぽうに探す代わりに、跳躍（<em>「これは上への完全5度！」</em>）や、おなじみの進行（<em>「I–V–vi–IVだ！」</em>）がわかります。</li>
          <li><strong>もっと自由に弾く、即興する、作曲する：</strong>サブドミナント、導音、シンコペーションの感じがわかると、セッション、作曲、DAWでの編曲が、アイデアからそのまま流れ出します。</li>
          <li><strong>音程が良くなり、アンサンブルがそろう：</strong>自分の音が合っているか、2つの声がどう溶け合うか、バンドのノリがどこにあるかに、早く気づけます。</li>
          <li><strong>楽譜やコード譜を、頭の中で鳴らせる：</strong>楽譜はただのインクではなくなります。弾く前に、次の音が聞こえてきます。</li>
        </ul>

        <h3>どんな人に向いている？</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>はじめての人、好奇心のある人（8歳くらいから）</h5>
            <p>長年のレッスンも、すらすら読める楽譜の知識もいりません。好奇心をもって聴き、直接比べることで、最初の日から本物の音楽の勘が育ちます。</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>楽器を弾く人、歌う人</h5>
            <p>ギター、ピアノ、管楽器を弾く人や歌う人で、楽譜に頼りすぎず、バンドや合唱のハーモニーにもっと深く入り込みたい人にぴったりです。</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>作曲する人、ビートを作る人、プロデューサー</h5>
            <p>コードループ、ベースの動き、ドラムのグルーヴ、キックやスネア、打楽器の周波数のバランスを聴き取る力がつき、DAWでの作業がはかどります。</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>経験者と、受験の準備をする人</h5>
            <p>裏コード、すべての音程、変拍子、ピンクノイズの細かなEQ帯域、階名の調の変化まで進めます。音大や音楽科の聴音・新曲視唱の準備にも役立ちます。</p>
          </div>
        </div>

        <h3>いちばん多い誤解：「絶対音感」は必要？</h3>
        <p>
          <strong>まったく必要ありません！</strong> 絶対音感（手がかりなしに、1つの音の名前がわかる力）は珍しく、ふだんの音楽ではほとんど必要ありません。音楽のほとんどは、<strong>相対音感</strong>でできています。音やコードが、<em>互いの関係の中で</em>どう働くかを聴く力です。
        </p>

        <div class="article-highlight-box">
          <h4>その場で確かめる：耳はもう前後関係を聴いている</h4>
          <p>ハ長調でもヘ長調でも、調が定まると、ドミナント（<strong>V</strong>）の「進みたい」感じと、トニック（<strong>I</strong>）に帰る安心感が、自然に感じられます。</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ 全終止を聴く（I – IV – V7 – I）</button>
        </div>

        <h3>着実に上達するには（10分の習慣）</h3>
        <ul class="article-steps-list">
          <li><strong>短く、こまめに：</strong>集中した5〜10分を週4回のほうが、日曜日の2時間より、ずっと効果があります。</li>
          <li><strong>体を使う：</strong>問題の音を小さくハミングし、足で拍を取り、間違えたら<strong>自分の答え</strong>と<strong>正解</strong>を聴き比べましょう。</li>
          <li><strong>プレッシャーより好奇心：</strong>間違いからも、正解と同じだけ学べます。耳を育てるのは、並べて聴き比べることです。</li>
        </ul>
      </div>
    `},{"id":"art-talking-about-music","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z\"/><path d=\"M9.5 10v3\"/><path d=\"M12.5 8.5v6\"/><path d=\"M15.5 10.5v2\"/></svg>","badgeClass":"badge-peach","title":"音楽について、どう話す？","subtitle":"感じたこと、イメージ、印象を、やさしい言葉で。楽典の知識はいりません","tag":"聴くことと、話すこと","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">感じることと、伝えること</span>
        <h2>音名も、コードも、専門用語も使わずに音楽を語る</h2>
        <p class="article-lead">
          ある曲に心を動かされたり、落ち着かなくなったり、目の前に情景が浮かんだりする。それなのに<em>「どうだった？」</em>と聞かれると、出てくるのは<em>「なんか良かった」</em>か<em>「あまり好みじゃない」</em>だけ。音楽の体験を言葉にするのは、なぜこんなに難しいのでしょう？ どうすれば楽にできるのでしょう？
        </p>

        <p>
          会話に加わるには、音名や理論の用語、楽器の知識が必要だと思って、遠慮する人がたくさんいます。でも、いりません。友だちとの会話でも、レッスンでも、合唱の練習でも、良い対話に専門的な<strong>「なぜ」</strong>はほとんど必要ないのです。大切なのは<strong>「何」</strong>です。耳に届くのは何？ 体の中で何が動く？ 始まりから終わりまで、響きはどう変わっていく？
        </p>

        <div class="k-song-ref">
          <strong>覚えておきたいこと：</strong>経験豊かな指揮者、映画の作曲家、録音エンジニア、合唱指揮者も、毎日<em>感覚のイメージや体のたとえ</em>に頼っています。<em>「始まりは深い霧のようで、途中で急に窓が開く」</em>という言葉は、そっけない専門用語より、ずっと多くを伝えます。
        </div>

        <h3>1. 大切な切り替え：評価から、感じたことへ</h3>
        <p>
          <em>「つまらない」</em><em>「変」</em><em>「最高」</em>といった評価だけでは、会話が止まってしまいます。何が心に届いたのか、相手には伝わらないからです。<strong>感じたこと</strong>を話すと、扉が開きます。この3つのステップは、どこでも使えます。
        </p>
        <ul class="article-steps-list">
          <li><strong>曲のどこで？</strong> 場面を示します：<em>「いちばん最初で」</em>、<em>「真ん中で盛り上がるところで」</em>、<em>「終わる直前に」</em>、<em>「急に静かになったところで」</em>。</li>
          <li><strong>そこで何を感じた？</strong> 自分の体験として、やわらかく話します：<em>「私には…のように感じる」</em>、<em>「…に耳が行く」</em>、<em>「そこで引っぱられる感じがする」</em>。</li>
          <li><strong>どんな身近なイメージに合う？</strong> 空間、光、手ざわり、動きの普通の言葉を借ります：<em>「せまい」</em>、<em>「温かい」</em>、<em>「急いでいる」</em>、<em>「やっと息を吐けたような」</em>。</li>
        </ul>

        <h3>2. 聴くための、身近な6つの視点</h3>
        <p>
          分厚い用語集はいりません。聴いているときに感じることは、ほとんどすべて、誰でも直感でわかる6つの感覚に分けられます。
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>A. 気分と感情の色合い</h5>
            <p>ただの「楽しい・悲しい」の、もう少し先を見てみましょう。それは<em>慰めるよう、切ない、あこがれるよう、誇らしい、いたずらっぽい、落ち着かない、壊れそう、おごそか、皮肉っぽい、どっしりした、和解するよう</em>、それとも<em>ほろ苦い</em>？ 混ざった気持ちを言葉にすると、とくによく伝わります：<em>「表面は明るいのに、奥のほうは疲れている」</em>。</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>B. 空間、近さ、密度</h5>
            <p>その瞬間は、混み合っていますか、親密ですか？ 役に立つ対比：<em>せまい、ぎっしり、重い、混み合った、濃い</em>と、<em>広い、風通しがいい、透き通った、まばらな、繊細な</em>。または<em>耳元でささやくように近い</em>と、<em>大きなホールの向こうで響くように遠い</em>。</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>C. 色、温度、手ざわり</h5>
            <p>音に触れたり、音を見たりするつもりで。<em>温かい、金色、ビロードのよう、つや消し、土のよう、煙のよう、やわらかい</em>？ それとも<em>ひんやり、ガラスのよう、銀色、明るい、まぶしい、鋭い、ざらざら、もろい、金属的</em>？ 重さの言葉も役立ちます：<em>石のようにどっしり</em>と、<em>羽のように軽い</em>。</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>D. 動き、勢い、引力</h5>
            <p>体がどう動きたくなるかに注目しましょう：<em>前へ進む、弾む、引きずる、つまずく、揺れる、ぐるぐる回る、息もつけない、ゆったり、ためらう</em>。<em>前へ押し出される？ やさしく揺られる？ それとも時間が止まる？</em>と問いかけてみましょう。</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>E. 流れ、緊張、息づかい</h5>
            <p>音楽は、小さな物語を語ります：<em>勢いをためる、待つ、転換点、急な解放、退く、残る余韻、答えのない問い、家に帰る</em>。<em>「そこで息を止めてしまう」</em>や<em>「重さがふっと消える」</em>は、いつもよく伝わります。</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>F. 声どうしの関係</h5>
            <p>楽器の名前がわからなくても、役割は言葉にできます：<em>「1つの線が前に出て話し、ほかはやわらかいクッションになる」</em>、<em>「ボールを投げ合うよう」</em>、<em>「1つのかたまりで動く」</em>、<em>「話がすれ違っている」</em>。</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>聴いて確かめる：対照的な言葉を音で</h4>
          <p>10秒だけ理論を忘れて、それぞれの組で、どんな<strong>身近な感覚</strong>が浮かぶかに注目しましょう。</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-dense">▶ せまく、混み合った</button>
            <button class="btn-tool" data-play-custom="talk-open">▶ 広く、風通しがいい</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-warm">▶ 温かく、包まれるよう</button>
            <button class="btn-tool" data-play-custom="talk-sharp">▶ 明るく、とがった</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-drive">▶ 前へ進む</button>
            <button class="btn-tool" data-play-custom="talk-float">▶ 漂って、静か</button>
          </div>
        </div>

        <h3>3. 会話を進めるもの、止めるもの</h3>
        <p>
          知らないうちに、音楽の会話を止めたり、誤解を生んだりする癖があります。経験の違う人どうしでは、とくにそうです。
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>会話を止める言い方</h5>
            <p><strong>中身のない評価：</strong>「良い／悪い／安っぽい／プロっぽい／音楽的じゃない」。評価は伝わっても、実際に何が聞こえたのかは相手にわかりません。</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>はっきりして、誘う言い方</h5>
            <p><strong>変化を伝える：</strong>「静かな始まりに、すぐ引き込まれた。でも途中から、少し急いでいて、まぶしい感じがした。」</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>あいまいな専門用語</h5>
            <p>本当は「きつくぶつかる」「とげとげしい」「温かさが足りない」と言いたいのに、「間違っている」「無調」「クリップしている」「ダイナミックすぎる」と言ってしまうこと。専門家は、こうした言葉を厳密な意味で使います。</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>正直な、身近なイメージ</h5>
            <p>自然な言葉で大丈夫です：「専門の言葉はわからないけれど、そこは2つの角がこすれ合って、またやわらかくなる感じがする。」</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>個人攻撃と決めつけ</h5>
            <p>「心がこもっていない」「エレベーターの音楽みたい」「ただの商業音楽」。人やジャンルにレッテルを貼ると、好奇心はすぐに閉じてしまいます。</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>質感と対比を言葉に</h5>
            <p>「私には、とてもなめらかで均一に流れるので、小さな驚きや、引っかかりが1つほしくなる。」</p>
          </div>
        </div>

        <h3>4. 言い換え集：「なんとなく」から、生き生きした言葉へ</h3>
        <p>
          ぼんやりした感じが、誰にでも伝わる言葉になるまで、具体的なイメージ1つで足りることがよくあります。
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>「なんか変。ずれてる」の代わりに</strong>
              <span>「そこで何かがこすれて、落ち着かない。一瞬バランスを失うみたい。」</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>「すごくつまらない」の代わりに</strong>
              <span>「ずっと同じ気分の部屋の中にいる感じ。ひらめきや変化を待ってしまう。」</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>「とにかく最高！」の代わりに</strong>
              <span>「あのつなぎ目で一気に広がって、やっと外の新鮮な空気に出たみたい。」</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>「なんか速すぎる」の代わりに</strong>
              <span>「そこは、いろいろなものが重なり合って聞こえる。拍は変わらないのに、せかされる感じがする。」</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>「うるさい！」の代わりに</strong>
              <span>「大きなところで全部がぎゅっと集まって、耳に明るく突き刺さる感じがする。」</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>「ただの悲しい曲」の代わりに</strong>
              <span>「悲劇というより、静かで、考え込むようで、やさしく慰めてくれる。夕暮れが降りてくるみたい。」</span>
            </div>
          </div>
        </div>

        <h3>5. 場面ごとのコツ</h3>
        <ul class="article-steps-list">
          <li><strong>コンサートのあとや、友だちと聴くとき：</strong><em>「良かった？」</em>の代わりに、もっと温かい質問をしてみましょう。<em>「どの瞬間が心に残った？」</em>、<em>「どんな天気や映画の場面に合いそう？」</em>、<em>「どこで引き込まれて、どこで気がそれた？」</em></li>
          <li><strong>合唱、バンド、レッスンで：</strong>変えてほしいことを言う前に、もうできていることを伝えましょう（<em>「始まりが、とても静かで親密に響いています。戻ってくるところに、もう少し輝きと広がりがあると、さらにすてきです」</em>）。習う側も、<em>「そこがせまく／重く／急いで感じます」</em>と、遠慮なく言って大丈夫です。良い先生は、その感覚を手がかりに、具体的な助言をくれます。</li>
          <li><strong>2人がまったく違うものを聴いたとき：</strong>自分が<em>安らぎ</em>を感じるところで、別の人は<em>寂しさ</em>を聴くかもしれません。思い出も、気分も、育った環境も、いつも耳といっしょに聴いています。その正直な印象を比べることが、音楽の会話を豊かにします。</li>
        </ul>

        <div class="article-highlight-box">
          <h4>早見メモ（どこでも使える4つの質問）</h4>
          <p>言葉に詰まったら、この4つの視点から<strong>1つだけ</strong>選びましょう。</p>
          <ul class="article-steps-list">
            <li><strong>色と気分：</strong>温かく、やわらかく、暗い？ それとも明るく、涼しく、くっきり？</li>
            <li><strong>空間：</strong>せまくて近い？ それとも広くて、開いていて、風通しがいい？</li>
            <li><strong>動き：</strong>前へ押す、揺れる、つまずく？ それとも漂って静か？</li>
            <li><strong>転換点：</strong>曲の感じが変わるのは、どの瞬間？</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-musical-form","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-melody",{size:24}):"","badgeClass":"badge-sage","title":"楽曲形式","subtitle":"二部形式、三部形式、ロンド、変奏で、部分がどう組み合わさるかを聴く","tag":"構成を聴く","extraCopy":{"sentence":["センテンスは勢いを作る","センテンスは、同じ3つの音で始まることがあります。音楽では、メロディの組み立て方の1つです。アイデアがすぐに、多くは違う高さで繰り返されます。そのあと部品が短くなり、終止へ向かって進みます。ピリオドは問いと答え、センテンスは目標へまっすぐ進む形です。","▶ センテンスを聴く"],"strophic":["有節歌曲","節ごとに歌詞は変わりますが、音楽は同じです。1番を聴けば、もういっしょに歌えます。多くの民謡や唱歌がこの形で、シューベルトの「野ばら」もそうです。"],"through":["通作歌曲","ここでは、どの部分にも独自の音楽が付きます。シューベルトの「魔王」のように、歌が物語を1歩ずつ追えます。「魔王」では、激しく打ち続けるピアノが全体をまとめています。区切りごとに聴いてみましょう。聞き覚えのあるものは戻ってきますか？"],"bar":["バール形式 AAB","同じ2つの部分（シュトレン）が、新しい3つ目の部分（アプゲザング）へ導きます。ドイツのミンネゼンガーがこの形で詩節を作り、「目を覚ませと呼ぶ声が聞こえ」など、のちのコラールにも多く見られます。AABAと違って、ここではBで終わります。"],"blues":["12小節ブルース","ブルースの多くの節もAABで、4小節ずつの3行でできています。1行目が繰り返され、3行目が答えます。その下でコードが、I度、IV度、V度の間を動きます。各行の始まりを聴きましょう。2行目はIV、3行目はVで始まります。"],"aaba":["AABA形式","多くのジャズのスタンダードがこの形で、ビートルズの「イエスタデイ」もそうです。主題のAが2回出て、耳に残ります。次のB（ブリッジ）は新しいものをもたらし、終わりを開いたままにします。Aが戻る前に、次に来るはずの音をハミングしてみましょう。各部分は8小節のことが多いですが、ここでは2小節だけです。"],"verseChorus":"ポップスやロックの曲は、多くの場合、Aメロ（ヴァース）とサビ（コーラス）が交代します。Aメロでは毎回歌詞が変わり、サビは同じ歌詞で戻ってきます。イントロ、Bメロ、Cメロがどう入るかは、こちらで読めます：","sonataKey":"1つの楽章全体の、小さな模型です。1は第1主題、2は第2主題、矢印は推移です。1′は、形を変えた第1主題です。","sonataCompare":"第1主題の長い音はC、つまり主音です。提示部と再現部を続けて鳴らし、それぞれの終わりでこの音をハミングしてみましょう。提示部の第2主題は、別の音Gで終わります。再現部では、1オクターブ低いCに、また出会えます。"},"render":() => renderMusicalFormArticle({
      heading: "始まりは、いつ戻ってくる？",
      lead: "楽式（形式）とは、曲の部分の組み合わせ方です。始まりをハミングしてから、反復、変化、対照に耳をすませましょう。覚えているとおりに戻ってくるのは何ですか？ 何が変わりますか？ まったく新しいのは何ですか？",
      periodTitle: "動機からピリオドへ",
      period: "動機は、短くて特徴のあるアイデアです。いくつかの動機で、一息で歌えるフレーズができます。このピリオドでは、前半も後半も、同じ3つの音で始まることに注目しましょう。前楽節は問いを残し、後楽節はもっと強い終止で答えます。",
      periodPlay: "▶ 問いと答えを聴く",
      letters: "大きな部分には文字を使います。最初はA。そのまま戻ってきたら、またAと書きます。変化して戻ればA′、新しい部分はBです。ここの小さな例では、どの部分も2小節です。",
      binary: ["二部形式", "Aは2回跳んで上がり、始めの音へ戻ります。Bは高く始まり、3つの長めの音で下がります。ここではBで終わります。"],
      ternary: ["三部形式", "始まりは同じです。Bが終わるとき、Aの最初の音をハミングしましょう。今度は始まりの部分が丸ごと戻り、真ん中を囲みます。"],
      rondo: ["ロンド形式", "Aはロンド主題として、何度も戻ってきます。その間に、違うエピソードがはさまります。低い音をすばやく3回繰り返すCを、見つけられますか？"],
      variations: ["主題と変奏", "主題Aは、どの変奏でも聞こえます。A′ではリズムだけが変わります。A″では、跳躍の間が新しい音で埋まります。最初と最後の音に耳をすませましょう。"],
      sonataTitle: "ソナタ形式",
      sonata: "ソナタは、いくつかの楽章でできていることがあります。ソナタ形式とは、1つの楽章の組み立て方のことです。聞き覚えのある主題が、どの調で戻ってくるかに注目しましょう。",
      stages: [
        ["提示部", "たとえば第1主題がハ長調で始まり、推移を経て、第2主題へ進みます。ここではト長調です。"],
        ["展開部", "短い動機が、いろいろな調を旅します。リズムだけで、その動機だとわかるかもしれません。"],
        ["再現部", "第1主題が戻ってきます。今度は第2主題も、元のハ長調です。コーダが楽章を締めくくることもあります。"]
      ],
      tipTitle: "耳で曲の地図を描く",
      tip: "好きな曲を、文字の並びで書いてみましょう。1回目は、休みや強い終止のところに区切りを付けます。もう一度聴いて、区切りのたびに新しい音楽が来るかを確かめます。次の節で歌詞が変わってもメロディが同じなら、同じ文字のままです。",
      more: "メロディと曲の形式"
    })},{"id":"art-music-history","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("nav-knowledge",{size:24}):"","badgeClass":"badge-lilac","title":"音楽史と時代","subtitle":"中世から今日までの7つの駅。聴く例と、おすすめの作品つき","tag":"聴く・学ぶ","render":() => renderMusicHistoryArticle({
      heading: "いくつの声が聞こえますか？",
      lead: "最初の2つの例を続けて鳴らしましょう。メロディは同じです。2つ目の声が加わると、何が変わりますか？",
      examples: "年代は、西洋の芸術音楽のおおよその目安です。様式は重なり合っています。ボタンでは、この記事のために作った短い例が流れます。挙げた作品は、さらに聴くためのおすすめです。",
      since: "1945年から",
      listen: "おすすめの作品",
      medieval: ["中世", "ヒルデガルト・フォン・ビンゲンは、修道院の礼拝のために聖歌を書きました。大勢で同じメロディを歌っても、聞こえるのは1本の線です。これがモノフォニー（単旋律）です。中世には、いくつもの独立した声部をもつ音楽も生まれました。", "1つのメロディ"],
      renaissance: ["ルネサンス", "楽譜の印刷によって、曲は遠くまで広まりました。ジョスカン・デ・プレのモテットでは、声部どうしがアイデアを受け渡します。低い声が、高い声の始まりをこだまするのを聴きましょう。これが模倣です。", "2つの声"],
      baroque: ["バロック", "ヴェネツィアに、最初の公開オペラハウスができました。ヴィヴァルディからバッハまで、作曲家たちはよく通奏低音を使いました。チェンバロやリュートなどが、低音の上に和音を弾きます。ここでは、短い形が低音の上を1段ずつ下がっていきます。これが反復進行（ゼクエンツ）です。", "反復進行"],
      classical: ["ウィーン古典派", "ハイドン、モーツァルト、ベートーヴェンが、ウィーンの演奏会を形作りました。伴奏の分散和音に耳をすませましょう。その上のメロディは、2回とも同じように始まります。問いのように終わるのはどちらで、答えのように終わるのはどちらですか？", "問いと答え"],
      romantic: ["ロマン派", "サロンやコンサートホールで、ピアニストたちはメロディを歌わせました。クララ・シューマンも、フレデリック・ショパンも、ピアニストとして活躍しました。いちばん上の声が半音ずつ下がり、最後にまた上がるところを追いましょう。", "半音階の線"],
      modern: ["近代", "パリの作曲家たちは、音色とリズムで新しい試みをしました。ストラヴィンスキーのバレエ「春の祭典」には、思いがけないアクセントがいっぱいです。ここで均等な8拍を数えましょう。アクセントが、3つのまとまりを2つと、2つのまとまりを1つに分けます。", "アクセント 3 + 3 + 2"],
      contemporary: ["戦後から今日まで", "電子音楽、ミニマル・ミュージック、そのほか多くの様式が並んでいます。スティーヴ・ライヒは、繰り返すパターンで作曲します。キャロライン・ショウは「8声のためのパルティータ」で、歌、話し声、ささやきを混ぜます。この例では、繰り返すたびにパターンの音が1つ増えます。", "伸びていくパターン"],
      tipTitle: "手がかり1つでは足りないことが多い",
      tip: "バロックの例とミニマル・ミュージックの例を比べましょう。どちらも繰り返しを使っています。形は新しい高さに移りますか、それとも長くなりますか？ 時代を考える前に、聞こえたことを言葉にしてみましょう。",
      world: "世界の音階と音律"
    })},{"id":"art-musical-genres","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-ensembles",{size:24}):"","badgeClass":"badge-peach","title":"音楽のジャンル","subtitle":"ソナタからレクイエムまで。誰が、どんな機会に演奏する？","tag":"聴く・学ぶ","render":() => renderMusicalGenresArticle({
      heading: "楽器から何がわかる？",
      lead: "ヴァイオリンとピアノがいっしょに演奏しています。それならソナタでしょうか？ 編成は最初の手がかりです。機会、歌詞、組み立ても、ジャンル（曲種）を知る助けになります。",
      exampleTitle: "1つの作品に、3つの問い",
      example: "ベートーヴェンの「運命」（交響曲第5番）とは何でしょう？ 交響曲、これがジャンルです。第1楽章はどう組み立てられている？ ソナタ形式です。どの時代？ ウィーン古典派です。",
      demos: "ボタンでは、この記事のために作った短い例が流れます。おすすめは、別に聴ける完全な作品です。",
      listen: "おすすめの作品",
      instruments: "誰がメロディを受け持つ？",
      sonata: ["ソナタ", "ソナタは、いくつかの楽章でできていることが多い曲です。1つの楽器だけのためのものも、2つの楽器のためのものもあります。ここでは、ピアノがヴァイオリンに答え、最後はいっしょに終わります。", "ヴァイオリンとピアノ"],
      quartet: ["弦楽四重奏", "この名前は、編成と、そのための曲の両方を指します。2つのヴァイオリン、ヴィオラ、チェロが、それぞれ別の声部を弾きます。いちばん低い楽器から高い楽器まで、入ってくる順に数えてみましょう。", "4つの入り"],
      symphony: ["交響曲", "交響曲はオーケストラのための曲で、多くはいくつかの楽章でできています。1つの楽器が短く主役になることもあります。金管が弦からメロディを受け取るのを聴きましょう。", "オーケストラ"],
      concerto: ["協奏曲", "独奏楽器が、オーケストラと向き合います。始まりは交響曲の例と同じです。今度はピアノがすばやい走句で答え、オーケストラ全体が戻ります。「トゥッティ」は、全員でという意味です。", "ソロとトゥッティ"],
      movement: "音楽はどう動く？",
      march: ["行進曲", "行進曲は、一定の歩く拍で進みます。多くは2/4か4/4拍子です。例の間、「1、2」と数えましょう。低い音は1拍目に来ます。", "2拍子"],
      waltz: ["ワルツ", "ワルツは3拍子の踊りです。ここのメロディは、行進曲と同じ高さの音を使っています。低い音のあとに、軽い和音はいくつ続きますか？", "3拍子"],
      suite: ["組曲", "組曲は、いくつかの曲を1つにまとめたものです。バロックの組曲には、アルマンド、クーラント、サラバンド、ジーグなどの舞曲がよく入っています。バレエの音楽から組曲を作ることもあります。"],
      voices: "声はどんな物語を語る？",
      lied: ["芸術歌曲（リート）", "芸術歌曲（ドイツ語でリート）は、多くの場合、詩を声とピアノのために作曲したものです。ピアノは情景を描いたり、言葉に答えたりします。ここでは、歌詞のない歌の線を、ピアノがこだまします。", "声とピアノ"],
      opera: ["オペラ", "歌手が舞台で役を演じます。レチタティーヴォは、話す言葉のリズムに近い歌い方です。アリアでは、1つの感情をじっくり味わえます。"],
      oratorio: ["オラトリオ", "独唱、合唱、オーケストラが、多くは聖書の物語を、ふつう舞台装置や演技なしで語ります。オラトリオにもアリアとレチタティーヴォがあります。アリア1曲だけでは、オペラかオラトリオかは、なかなかわかりません。"],
      texts: "どんな言葉に作曲されている？",
      cantata: ["カンタータ", "カンタータは、声と楽器のためのいくつかの部分を組み合わせた曲です。宗教的なものも、世俗的なものもあります。バッハは、決まった日曜日や祝日のために、多くの教会カンタータを書きました。"],
      mass: ["ミサ曲", "ミサ曲は、キリエ、グロリア、クレド、サンクトゥス、アニュス・デイなど、典礼の言葉に作曲したものです。4つの合唱の声部が、同じリズムで和音から和音へ進むのを聴きましょう。", "合唱の4つの声部"],
      requiem: ["レクイエム", "レクイエムは、もともと死者のためのミサ曲です。最初の言葉「Requiem aeternam」（永遠の安息を）から、この名前が付きました。のちの作曲家は、自由に選んだ言葉で追悼の作品も書きました。"],
      tipTitle: "もう一度聴いてみる",
      tip: "交響曲と協奏曲の例を比べましょう。同じ始まりに、答えるのは誰ですか？ 完全な作品では、その楽器が何度も主役になるかに注目します。短いソロが1回あるだけでは、協奏曲とは言えません。",
      more: "オーケストラとアンサンブル"
    })},{"id":"art-4chords","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>","badgeClass":"badge-peach","title":"4つのコードの不思議","subtitle":"何百ものヒット曲が、まったく同じ4つのコードでできているわけ","tag":"カデンツとポップス","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">ポップスのハーモニー</span>
        <h2>なぜ4つのコードで、1,000曲もの世界的ヒットが？</h2>
        <p class="article-lead">
          ビートルズ（<em>「レット・イット・ビー」</em>）からアデル（<em>「サムワン・ライク・ユー」</em>）、グリーン・デイ、テイラー・スウィフトまで。どこにでも出てくる公式が<strong>I – V – vi – IV</strong>です。
        </p>

        <div class="article-highlight-box">
          <h4>さっそく聴いてみましょう（ハ長調：C – G – Am – F）：</h4>
          <p>1小節ごとに、気分の色が変わるのに耳をすませましょう：</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ ポップスの進行を聴く（I – V – vi – IV）</button>
        </div>

        <h3>4小節の中の心理</h3>
        <ul class="article-steps-list">
          <li>
            <strong>1小節目 – トニック（I）：</strong>はっきりと、落ち着いて始まります。どこが家かが、すぐにわかります。
          </li>
          <li>
            <strong>2小節目 – ドミナント（V）：</strong>視界が開け、前へ進む勢いが加わります。
          </li>
          <li>
            <strong>3小節目 – 平行短調の和音（vi）：</strong>ここで気持ちが動きます！ まっすぐ家に帰らず、<em>偽終止</em>で寄り道をして、サビに温かい懐かしさを混ぜます。
          </li>
          <li>
            <strong>4小節目 – サブドミナント（IV）：</strong>扉を閉めずに、深呼吸のように開いたまま、また1小節目へなめらかに進みます！
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>始まりをずらす</h4>
          <p>
            同じ4つのコードのまま、3つ目のコード（平行短調）からループを始める作り手も多くいます（<strong>vi – IV – I – V</strong>）。TOTOの<em>「アフリカ」</em>のサビもこの形です。すると響きがすぐに暗く、物憂げに、劇的になります（リンキン・パークの<em>「ナム」</em>や、イーグル・アイ・チェリーの<em>「セイヴ・トゥナイト」</em>のように）。ちなみにJ-POPでは、IV – V – iii – vi（王道進行）もとてもよく使われます。
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ マイナーから始まるループと比べる（vi – IV – I – V）</button>
        </div>
      </div>
    `},{"id":"art-gravity","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 4v7a6 6 0 0 0 12 0V4\"/><line x1=\"4\" y1=\"4\" x2=\"8\" y2=\"4\"/><line x1=\"16\" y1=\"4\" x2=\"20\" y2=\"4\"/><line x1=\"6\" y1=\"8\" x2=\"8\" y2=\"8\"/><line x1=\"16\" y1=\"8\" x2=\"18\" y2=\"8\"/></svg>","badgeClass":"badge-sage","title":"音楽の引力：導音とトライトーン","subtitle":"2つの半音が、解決を求めさせるわけ","tag":"緊張と解放","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">和声の引力</span>
        <h2>音楽はなぜ、引力のように家へ引き寄せる？</h2>
        <p class="article-lead">
          調のある音楽を聴くとき、音は孤立した点ではありません。音と音の間に、磁石のような力を感じます。その大部分は、2つの小さな半音の仕組みが受け持っています。
        </p>

        <h3>1. 導音（7 → 1）</h3>
        <p>
          長音階では、第7音（ハ長調の<strong>B</strong>）と上の主音（<strong>C</strong>）の間は、半音1つだけです。CからBまで音階を弾いて、そこで止まってみましょう。耳が、最後の音をほしがります：
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Bで止まる音階（解決しない！）</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ B → Cの解決を聴く</button>
        </div>

        <h3>2. トライトーンの解決（V7 → I）</h3>
        <p>
          ドミナントのコード（Gメジャー）に短7度（<strong>F</strong>）を加えると<strong>G7</strong>になり、2つの音が<strong>トライトーン</strong>でぶつかります：
        </p>
        <ul class="article-steps-list">
          <li><strong>B</strong>（第7音）は、半音上の<strong>C</strong>へ進もうとします。</li>
          <li><strong>F</strong>（第4音）は、半音下の<strong>E</strong>へ溶けようとします。</li>
        </ul>
        <div class="article-highlight-box">
          <h4>2つの導く音が、内側へ動くのを聴きましょう：</h4>
          <p>まずFとBが鋭い緊張の中で鳴り、そのあと互いに近づいて、EとCに落ち着きます（完全な解放）：</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ トライトーンの解決を聴く（F+B → E+C）</button>
        </div>
      </div>
    `},{"id":"art-minor-plagal","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z\"/></svg>","badgeClass":"badge-lilac","title":"鳥肌の立つ進行：短調のivからIへ","subtitle":"ビートルズからレディオヘッド、ディズニーまで：長調がほろ苦くなる瞬間","tag":"作曲の秘密","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">和声の色</span>
        <h2>ポップスでいちばん心に響くコードチェンジ？</h2>
        <p class="article-lead">
          晴れた夏の午後（長調のトニック<strong>I</strong>）に、明るい雲が流れてきます（サブドミナント<strong>IV</strong>）。そして一瞬だけ、光が金色の懐かしい色に変わり、また日が差します。
        </p>

        <h3>IV → iv → Iで何が起こる？</h3>
        <p>
          ハ長調のサブドミナントは、<strong>Fメジャーの三和音（F – A – C）</strong>です。真ん中の音<strong>A</strong>を半音下げて<strong>A♭</strong>にすると、<strong>Fマイナー（iv）</strong>になります（サブドミナント・マイナー）。この借りてきた<strong>A♭</strong>は、同主調のハ短調の音です。ハ長調の<strong>G</strong>へなめらかに下がり、ビロードのような半音の線ができます：<strong>A → A♭ → G</strong>。
        </p>

        <div class="article-highlight-box">
          <h4>並べて聴き比べましょう：</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ ふつう：C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ マイナーの魔法：C – F – Fm – C</button>
          </div>
        </div>

        <h3>この進行を使った有名な曲</h3>
        <ul class="article-steps-list">
          <li><strong>ビートルズ「イン・マイ・ライフ」</strong></li>
          <li><strong>レディオヘッド「クリープ」</strong>（曲全体が、G – B – C – Cmの繰り返し）</li>
          <li><strong>オアシス「ドント・ルック・バック・イン・アンガー」</strong>（サビ前のBメロ）</li>
          <li><strong>グリーン・デイ「ウェイク・ミー・アップ・ホエン・セプテンバー・エンズ」</strong></li>
          <li>数えきれない<strong>ディズニーやピクサーのフィナーレ</strong></li>
        </ul>
      </div>
    `},{"id":"art-physics-waves","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 12c2.5-6 5.5-6 8 0s5.5 6 8 0 3.5-3 4-2\"/></svg>","badgeClass":"badge-sage","title":"協和と不協和：踊る音の波","subtitle":"比率の単純さから、臨界帯域、音楽の前後関係まで","tag":"物理と音響","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">物理と心理音響</span>
        <h2>不協和は「間違い」ではなく、前へ進む力！</h2>
        <p class="article-lead">
          はじめは、<strong>協和</strong>を「きれい」、<strong>不協和</strong>を「壊れている」と思いがちです。でも本当は、音の物語の陰と陽です。協和は<em>休息と到着</em>、不協和は<em>推進力、スパイス、あこがれ</em>を表します。
        </p>

        <div class="article-highlight-box">
          <h4>簡単な聴き比べ：緊張には解放が必要</h4>
          <p>まず動きのない協和だけを、次に、摩擦がきれいに解けて家へ帰るところを聴きましょう：</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ 協和だけ（動きなし）</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ 摩擦 → 解決</button>
          </div>
        </div>

        <h3>1. 白か黒かではない：4つの段階</h3>
        <p>
          ピタゴラスは、分けた弦で発見しました。振動比の数が小さいほど、2つの音はよく溶け合います。音楽理論では、音程を4つの色合いに分けます：
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. 完全協和音程（完全に溶け合う）</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">オクターブ（2:1）、完全5度（3:2）、完全4度（4:3）。とても澄んで溶け合い、ほとんど1つの音に聞こえます。パワーコード、持続音、力強い終わりにぴったりです。</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ オクターブ（2:1）</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ 5度（3:2）</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ 4度（4:3）</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. 不完全協和音程（温かく、色彩豊か）</span>
              <span>5:4 · 6:5 · 5:3 · 8:5</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">長・短3度と長・短6度。ほどよく独立していて、長調や短調の温かい感情を輝かせます。豆知識：中世のはじめの理論では、3度は不協和とされていました。ルネサンスになって、和声の中心になったのです！</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ 長3度（5:4）</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ 短3度（6:5）</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ 長6度（5:3）</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. おだやかな不協和（なめらかな動きとソウル）</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">長2度と短7度は、やわらかく動きのある摩擦を加えます。ブルース、ソウルフルなR&amp;B、豊かなジャズの七の和音に欠かせません。</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ 長2度（9:8）</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ 短7度（16:9）</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. 鋭い不協和（強い力とざらつき）</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">短2度、長7度、トライトーンは、速いうなりを伴ってぶつかります。「ジョーズ」で忍び寄るサメや、家へ急ぐ導音のようです。</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ トライトーン（45:32）</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ 長7度（15:8）</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ 短2度（16:15）</button>
            </div>
          </div>
        </div>

        <h3>2. 耳の中では、何が起きている？</h3>
        <ul class="article-steps-list">
          <li><strong>臨界帯域（蝸牛）：</strong>内耳の基底膜には、周波数を感じるところが並んでいます。2つの音のHzの差がおよそ15〜20%より近いと、同じ有毛細胞を同時に刺激して、「ざらつき」が生まれます。</li>
          <li><strong>低音の濁りの落とし穴（低音域での音程の限界）：</strong>低い音では、Hzの差がずっと小さくなります！ <code>C2</code>（65 Hz）と<code>E2</code>（82 Hz）の差は、わずか17 Hz。ふだんは「甘い」長3度が、同じ臨界帯域に入ってぼやけ、濁って聞こえます。中音域（<code>C4 + E4</code>、差は68 Hz）に上げると、きれいに花開きます。</li>
          <li><strong>ぶつかる倍音：</strong>自然の音には、弱い倍音が重なっています。<code>C4 + B4</code>（長7度）では、C4のすぐ上の倍音が<code>C5</code>。<code>B4</code>のわずか半音上でこすれ合います！</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>狭くざらざら（低い音域）</h5>
            <p>2つの音が、内耳の同じ臨界帯域に押し込まれます：</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ 低音の長3度（C2+E2）</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ 低音の短2度（C2+D♭2）</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>広く澄んだ響き（中音域／広い配置）</h5>
            <p>まったく同じ音程でも、高くしたり広げたりすると、はっきり分かれます：</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ 中音域の長3度（C4+E4）</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ オクターブ広げた形（C3+D♭5）</button>
          </div>
        </div>

        <h3>3. 前後関係の魔法：摩擦を輝きに変える</h3>
        <p>
          音が鋭く聞こえるか、美しく聞こえるかは、物理だけでなく、和音の中での役割にもよります。まず2つの音だけを、次に同じ音程を和音の中で聴きましょう：
        </p>

        <div class="article-highlight-box">
          <h4>実験：長7度 C + B（15 : 8）</h4>
          <p><strong>C4 + B4</strong>だけでは、鋭く刺さります。間にE4とG4を入れる（<strong>Cmaj7</strong>になる）と、豊かな倍音に支えられ、とげとげしさが、金色のジャズの温かさに変わります！</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ 2つの音だけ：C4 + B4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ 和音の中で：Cmaj7（C–E–G–B）</button>
          </div>
        </div>
      </div>
    `},{"id":"art-song-tricks","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"音程を覚える、おすすめの曲","subtitle":"「ジョーズ」から「スター・ウォーズ」「ザ・シンプソンズ」まで","tag":"練習のヒント","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">記憶の手がかり</span>
        <h2>有名な出だしで、音程をすぐに見つける</h2>
        <p class="article-lead">
          音程をいちばん早く見分けるコツは、忘れられないメロディの出だしと結びつけることです。「Seven Nation Army」と「きらきら星」では、最初の音がくり返されてから跳躍します。上行の音程の早見表です：
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>短2度（${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"}）</strong>
              <span>「ジョーズ」のテーマ／「エリーゼのために」（下がって戻る形）</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ 聴く</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>長2度（${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"}）</strong>
              <span>「チューリップ」／「かえるの合唱」</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ 聴く</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>短3度（${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"}）</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ 聴く</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>長3度（${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"}）</strong>
              <span>「聖者の行進」／「雨にぬれた朝」</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ 聴く</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>完全4度（P4）</strong>
              <span>「蛍の光」／「赤とんぼ」</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ 聴く</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>トライトーン（TT）</strong>
              <span>「ザ・シンプソンズ」／「マリア」（ウエスト・サイド・ストーリー）</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ 聴く</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>完全5度（P5）</strong>
              <span>「スター・ウォーズ」／「きらきら星」（2音目から3音目）</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ 聴く</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>長6度（${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"}）</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ 聴く</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>完全8度・オクターブ（P8）</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ 聴く</button>
          </div>
        </div>
      </div>
    `},{"id":"art-functional","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><polygon points=\"15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5\"/></svg>","badgeClass":"badge-lilac","title":"相対音感と絶対音感","subtitle":"ふだんの音楽で、音名よりも「役割」を聴くほうが役立つわけ","tag":"方法","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">聴き方の考え方</span>
        <h2>音の関係が、周波数より大切なわけ</h2>
        <p class="article-lead">
          「耳がいい」というと、カップの当たる音を聴いて「F♯！」と言える力（<em>絶対音感</em>）を思い浮かべる人が多いかもしれません。日本では、とくによく話題になります。でも実際の音楽で心を動かすのは、音の働きです。
        </p>

        <h3>1つの音だけでは、感情は生まれない</h3>
        <p>
          まったく同じ<strong>E</strong>が、<strong>ハ長調</strong>では温かく、明るく、落ち着いて聞こえます（ゆったりした第3音<em>ミ</em>だからです）。ところが同じ<strong>E</strong>を<strong>ヘ長調</strong>で弾くと、急に上へ進みたくて落ち着かなくなります（今度は導音<em>シ</em>だからです！）。
        </p>

        <div class="article-highlight-box">
          <h4>発見の実験：まったく同じE4、2つの役割</h4>
          <p>まったく同じ<strong>E4</strong>を2回聴きます。1回目はCメジャーのコードのあと（落ち着いた到着）、2回目はFメジャーのコードのあと（落ち着かない引力）です：</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ ハ長調のE4（落ち着いたミ）</button>
            <button class="btn-tool" data-play-custom="context-f">▶ ヘ長調のE4（引っぱられるシ）</button>
          </div>
        </div>

        <p>
          だからLauscherは、<strong>相対音感（音の働きを聴く力）</strong>を育てます。調の中で音やコードがどんな<em>役割</em>をもつかがわかれば、その力を12の調すべてで、すぐに使えます！
        </p>
      </div>
    `},{"id":"art-world-music-cultures","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"2\" y1=\"12\" x2=\"22\" y2=\"12\"/><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"/></svg>","badgeClass":"badge-lilac","title":"世界の音階と音律：12の音、微分音、文化","subtitle":"西洋のピアノは、たくさんある音の宇宙の1つにすぎない","tag":"世界の音楽と音響","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">文化、音律、微分音</span>
        <h2>12の音の網目は「発明」。自然の法則ではない</h2>
        <p class="article-lead">
          ピアノやギター、西洋のポップスとともに育つと、1オクターブに12の決まった半音があることが、音楽の当たり前の姿に思えるかもしれません。でも世界を見わたすと、ずっと豊かな風景が広がります。オクターブを22や53の細かい歩みに分ける伝統、ピアノの鍵盤の間をすべるように音を曲げる伝統、2台1組の楽器をわざとうなりが出るように調律する伝統、西洋のコード進行を1つも使わずに1時間もの物語を語る伝統があります。
        </p>

        <h3>1. 西洋の折り合い：なぜピアノを少し「ずらして」調律したのか</h3>
        <p>
          物理では、いちばん澄んだ音程は、単純な整数の比で振動します（<em>純正律</em>）。純正な5度は<code>3:2</code>（約701.96セント）、純正な長3度は<code>5:4</code>（386.31セント）です。ところが純正な5度を12回重ねても、7オクターブ上にぴったりとは着きません。約<strong>23.5セント</strong>行きすぎてしまいます（<em>ピタゴラスコンマ</em>）。鍵盤楽器で1つの調を完全に純正に合わせると、遠い調はひどく外れて聞こえます。
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>西洋の選択（19世紀から今日まで）</h5>
            <p>何世紀もの間、不均等な<em>ウェル・テンペラメント</em>（バッハの時代のように、調ごとに性格がある音律）が使われたあと、西洋では<strong>12平均律（12-TET）</strong>が標準になりました。どの半音も、数学的にちょうど<code>100セント</code>です。耳は小さな代償を払います。長3度はどれも約<strong>14セント</strong>高く、5度はどれも約<strong>2セント</strong>狭くなります。その代わり、12の調すべてに自由に転調でき、声部が高く積み重なる和声（<em>縦</em>の構造）が手に入りました。</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>世界の多くの伝統が選んだ道</h5>
            <p>持続する基準の音（<em>ドローン／ブルドン</em>）の上で、巧みな旋律の物語（<em>横</em>の構造）を中心にする音楽は、和音で12の調をめぐる必要がありません。等しい半音を使わないので、倍音が澄んだまま残り、西洋の音の間にある表情豊かな微妙な色合いが使え、広大な音の世界（<em>マカーム</em>、<em>ラーガ</em>、<em>ダストガー</em>）が生まれます。</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>聴く実験：純正な三和音と、西洋の12平均律</h4>
          <p>まず音響的に純正な長三和音（<code>4:5:6</code>。5度は<code>3:2</code>、長3度は<code>5:4</code>）を聴き、続けて同じハ長調の和音を12平均律で聴きましょう。12平均律の長3度の、わずかな揺らぎに気づきますか？</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ 純正な三和音（4:5:6）</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ 12平均律</button>
          </div>
        </div>

        <h3>2. 「微分音」とは？（セントとコンマ）</h3>
        <p>
          西洋の鍵盤の外にある音の高さを測るため、音響学ではオクターブをちょうど<strong>1,200セント</strong>に分けます。ピアノの半音は<code>100セント</code>。でもその間には、表情豊かな広い世界があります。
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>人の耳が聴き分けられる差</strong> 中音域では、訓練した耳なら、わずか<strong>3〜6セント</strong>の違いにも気づきます。とくに持続音に重ねると、小さなうなりや音色の変化でわかります。
          </div>
          <div class="physics-fact-item">
            <strong>四分音と中立の歩み</strong> 本物の<strong>四分音</strong>は<code>50セント</code>、中立の<strong>四分の三音</strong>は<code>150セント</code>です。半音と全音のちょうど真ん中にあり、旋律に独特の色を与えます。
          </div>
          <div class="physics-fact-item">
            <strong>コンマ（約22〜24セント）</strong> トルコのマカーム理論では、全音を<strong>9つのホルダーのコンマ</strong>（1つ約22.6セント）に分けます。オクターブ全体では、とても細かい<strong>53の音の網目</strong>になります！
          </div>
          <div class="physics-fact-item">
            <strong>音は点ではなく、動き</strong> 世界の多くの地域では、音は止まった鍵盤の1打ではありません。すべり、ヴィブラート、中心の高さのまわりの引力からなる、生きた身ぶりです。
          </div>
        </div>

        <h3>3. アラブ、ペルシア、トルコの伝統：マカームとダストガー</h3>
        <p>
          モロッコからカイロ、バグダード、テヘランを経てイスタンブールまで、古典の芸術音楽はコード進行ではなく、表情豊かな旋律の道筋の中に息づいています。<strong>マカーム</strong>（アラブ）、<strong>マカム</strong>（トルコ）、<strong>ダストガー</strong>（ペルシア。<em>コロン</em>や<em>ソリ</em>という微分音の記号を使う）です。7音の音階を固定した材料として扱うのではなく、<strong>ジンス</strong>（複数形<em>アジュナース</em>）と呼ばれる、3〜5音の小さな部品で組み立てます。マカームは、細かな音律、好んで進む旋律の道（<em>サイル</em>。どこで始まり、向きを変え、落ち着くか）、感情の性格を、まとめて決めています。
        </p>
        <p>
          いちばん特徴的なのが<strong>中立の音程</strong>です。とくに<em>中立3度</em>は約<strong>350セント</strong>で、短3度（300セント）と長3度（400セント）のちょうど真ん中です！ 西洋のピアノには、この高さがありません。フレットのない<em>ウード</em>や、葦笛の<em>ナーイ（ネイ）</em>では、明るくほろ苦い温かさで輝き、何世紀ものレパートリーの中心になっています。
        </p>

        <div class="article-highlight-box">
          <h4>微分音の実験：3つの3度を並べる（マカーム・ラーストとバヤーティー）</h4>
          <p>同じ根音の上で、西洋の長3度（<code>400セント</code>）、アラブの中立3度（<code>350セント</code>）、西洋の短3度（<code>300セント</code>）を比べましょう。続いて<strong>マカーム・ラースト</strong>（中立の第3音と第7音）と、<strong>マカーム・バヤーティー</strong>の特徴的な四分音の動きを聴きます：</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ 長3度・中立3度・短3度</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ マカーム・ラースト（350と1050セント）</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ マカーム・バヤーティー（150セントの動き）</button>
          </div>
        </div>

        <h3>4. 南アジア（パキスタンとインド）：ラーガ、22のシュルティ、タンプーラ、ターラ</h3>
        <p>
          北インドとパキスタンの古典音楽には、声楽の<em>カヤール</em>、信仰の歌<em>カッワーリー</em>、シタール、サーランギー、バーンスリーなどがあります。すべては、途切れることのない、倍音豊かな1つの基準の上に成り立っています。<strong>タンプーラ</strong>のきらめく持続音（ふつう主音<code>サ</code>と5度<code>パ</code>）です。和音が根音から根音へ跳ばないので、平均律の折り合いも必要ありません。
        </p>
        <ul class="article-steps-list">
          <li><strong>22のシュルティ（微分音の目印）：</strong><em>ラーガ</em>が使う主な音（<em>スヴァラ</em>）は5、6、7つですが、音程は、オクターブの中の<strong>22の細かな位置（シュルティ）</strong>から選ばれます。たとえばラーガ・バイラヴの、とても低い<code>アティ・コーマル・レ</code>は、主音<code>サ</code>の約90セント上。ピアノの短2度（100セント）より少し近く、夜明けの荘厳な重みを生みます。</li>
          <li><strong>音と音の間で生きる（ミーンド、アーンドーラン、ガマク）：</strong>シタールや声では、飾りのないまっすぐな音は、物足りなく感じられることがよくあります。本当の芸は、<em>ミーンド</em>（音と音をつなぐなめらかなすべり）、<em>アーンドーラン</em>（微分音のまわりのゆっくりした揺れ）、<em>ガマク</em>（力強い装飾）に宿ります。音楽は、着いた先の音と同じくらい、その間の曲線の中に生きています。</li>
          <li><strong>ラーガと時間：</strong>ラーガは、1つの旋律の人格のようなものです。上行（<em>アーローハ</em>）と下行（<em>アヴァローハ</em>）の決まり、中心になる音（<em>ヴァーディー</em>）、さらにふさわしい時刻（朝の<em>バイラヴ</em>、真夜中の<em>ダルバーリー・カーナダー</em>など）まで決まっています。</li>
          <li><strong>ターラ（めぐる時間）：</strong><em>タブラ</em>のリズムは、小節線をまっすぐ進むのではなく、閉じた輪をめぐります。16拍（<em>ティーンタール</em>）、10拍（<em>ジャプタール</em>）、7拍（<em>ルーパク</em>）などです。そして、磁石のような1拍目、<strong>サム</strong>に、いつも戻ってきます。</li>
        </ul>

        <div class="article-highlight-box">
          <h4>聴く実験：タンプーラの持続音（サ–パ）の上のラーガ・バイラヴ</h4>
          <p>とくに低い第2音（<code>アティ・コーマル・レ</code>）と、下げた第6音（<code>コーマル・ダ</code>）に注目しましょう。旋律は<code>サ</code>へ戻って落ち着きます：</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ ラーガ・バイラヴ（タンプーラと22シュルティの音程）</button>
          </div>
        </div>

        <h3>5. インドネシア（ジャワとバリ）：ガムラン、スレンドロ、ペロッグ、海の波</h3>
        <p>
          ジャワとバリの青銅の合奏<strong>ガムラン</strong>ほど、西洋の常識を大きく揺さぶる伝統は、なかなかありません。<code>A = 440 Hz</code>のような共通の基準はなく、<strong>主なガムランの楽団は、それぞれ大切に守られた独自の調律をもっています！</strong> 2つの楽団がいっしょに演奏することさえ、ふつうはできません。どの楽団も、自分だけの生きた声を守っているのです。
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>スレンドロ：ほぼ等しい5つの歩み</h5>
            <p>オクターブを12ではなく、およそ<strong>5つの広い歩み</strong>に分けます。1つは平均して約<code>240セント</code>です。大切なのは、理想的なスレンドロには、西洋の長3度も、純正な5度や4度もないことです。耳を、西洋の三和音の習慣から解き放ってくれます。</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>ペロッグとオンバック（きらめく「波」）</h5>
            <p><strong>ペロッグ</strong>は、不均等な7つの音（狭い歩みと広い跳躍）をもち、そこから5音の旋法を選びます。バリのガムランでは、青銅の鍵盤打楽器を2台1組で調律します。少し低い<em>プングンバン</em>と、相棒の<em>プンギサップ</em>（<strong>5〜8 Hz高い</strong>）です。いっしょに鳴らすと<strong>オンバック</strong>（「海の波」）が生まれます。わざと作るうなりで、わずかなずれが、合奏の響きの魂として大切にされています。</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ スレンドロ（ほぼ等しい約240セント）</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ バリのオンバック（約7 Hzのうなり）</button>
        </div>

        <h3>6. サハラ以南のアフリカと東アジア：ポリリズム、ブルーノート、静けさの芸術</h3>
        <ul class="article-steps-list">
          <li><strong>サハラ以南のアフリカ – かみ合う輪とタイムライン：</strong>ヨーロッパの交響曲が縦の和声を織るのに対し、西アフリカや中央アフリカの伝統的な合奏は、息をのむようなリズムの網を作ります。対照的な拍を同時にかみ合わせ（<strong>3対4</strong>や<strong>3対2</strong>、本物の<em>ポリリズム</em>）、鉄のベルの不均等な型<strong>ベル・タイムライン</strong>（12/8の<code>x . x . x x . x . x . x</code>など）が全体を導きます。1つの声が支配するのではなく、みんなのかみ合いと<em>コール＆レスポンス</em>が、生きたグルーヴを生みます。</li>
          <li><strong>西アフリカが、ブルース、ジャズ、ポップスを変えた（ブルーノート！）：</strong>奴隷として連れて来られたアフリカの人々が、北アメリカで西洋のギター、ピアノ、金管に出会ったとき、声のように自在に下がる3度、5度、7度は、平均律の固いフレットや鍵盤には収まりませんでした。この文化の出会いから、微分音の<strong>ブルーノート</strong>が生まれました。今のブルース、ゴスペル、ジャズ、ソウル、ロックの、表情豊かな鼓動です。</li>
          <li><strong>東アジア – 音色、指の表情、「間（ま）」：</strong>中国の古典音楽（<em>古琴</em>には100を超える触れ方やすべりの技法があります）も、日本の音楽（竹の<em>尺八</em>など）も、五音音階を中心にすることが多く、音の揺れ、息の質感、そして<strong>間（ま）</strong>の美しさに、とても細やかな表情を込めます。音と音の<em>あいだ</em>の張りつめた静けさが、音そのものと同じくらいの重みをもちます。</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ 12/8のベル・タイムライン＋4対3のポリリズム</button>
        </div>

        <h3>7. 文化を見わたす4つの軸と、耳が得るもの</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. 音の材料と音律</strong>
              <span>西洋：12の固定した100セントの歩み（12平均律）。世界：5音のスレンドロ（約240セント）、22のシュルティ、53コンマのマカーム、自在に動く声の中心音。</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. 縦の構造と横の構造</strong>
              <span>西洋の和声は、積み重ねた和音で動きます。マカームやラーガは、途切れない基準の音の上に、細やかな微分音の線を織ります。</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. 理想の響き</strong>
              <span>きれいに溶け合う響きか、バリの<em>オンバック</em>のきらめくうなりか、シタールの駒（<em>ジャワーリー</em>）が生む「ビーン」という倍音か、竹の息まじりの響き（尺八）か。日本の三味線の「さわり」も、同じ仲間です。</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. 音楽の時間</strong>
              <span>まっすぐ進む3/4や4/4の小節か、めぐる<em>ターラ</em>か、不均等な12/8のタイムラインか、ゆったりと瞑想的な静けさ（<em>間</em>）か。</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>耳は何を得る？</strong> どの伝統も、それぞれ違う力を育てます。西洋の和声は、コードの働きや転調を聴く力を、マカームとラーガは<strong>微分音のレーダー</strong>と、歌や弦楽器の音程を、ガムランとアフリカのポリリズムは、小節線を数える癖を破り、グルーヴを体全体に根づかせます。Lauscherで音程を練習するとき、聴いているのは<em>名札ではなく、音の関係</em>です。その好奇心が、地球のすべての音楽文化への扉を開きます。
        </div>
      </div>
    `},{"id":"art-mnemonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/><path d=\"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1.1 2h5.8c.1-.8.5-1.5 1.1-2A7 7 0 0 0 12 2z\"/></svg>","badgeClass":"badge-peach","title":"音楽の覚え方と記憶のコツ","subtitle":"五度圏、五線の読み方、開放弦、音程、リズムの、昔からの覚え方","tag":"覚え方と練習","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">覚え方と練習</span>
        <h2>一生忘れない、音楽の覚え方と記憶のコツ</h2>
        <p class="article-lead">
          語呂や歌なら10秒で覚えられるのに、文字の並びは5分で忘れてしまう。なぜでしょう？ 人の脳は、<strong>鮮やかなイメージ、物語、語呂、リズム</strong>が得意だからです。日本でおなじみの覚え方を、1つにまとめました。
        </p>

        <h3>1. 五度圏と、♯・♭の付く順番</h3>
        <p>
          シャープ（<strong>♯</strong>）とフラット（<strong>♭</strong>）は、五線の上でいつもまったく同じ順番に並びます。しかも、2つの順番はちょうど逆さまです：
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>♯の付く順番：F – C – G – D – A – E – B</h5>
            <p>
              <strong>「<u>ファ</u>・<u>ド</u>・<u>ソ</u>・<u>レ</u>・<u>ラ</u>・<u>ミ</u>・<u>シ</u>」</strong><br>
              <em>英語の音名では：</em><strong>F</strong>・<strong>C</strong>・<strong>G</strong>・<strong>D</strong>・<strong>A</strong>・<strong>E</strong>・<strong>B</strong>。声に出して、歌うように唱えましょう。<br> C（調号なし）から時計回りの長調：<strong>G</strong>（♯1）、<strong>D</strong>（♯2）、<strong>A</strong>（♯3）、<strong>E</strong>（♯4）、<strong>B</strong>（♯5）、<strong>F♯</strong>（♯6）。
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>♭の付く順番：B – E – A – D – G – C – F</h5>
            <p>
              <strong>「<u>シ</u>・<u>ミ</u>・<u>ラ</u>・<u>レ</u>・<u>ソ</u>・<u>ド</u>・<u>ファ</u>」</strong><br>
              <em>英語の音名のコツ：</em><strong><u>BEAD</u></strong>（英語で「ビーズ」）のあとに、<strong><u>G</u></strong>・<strong><u>C</u></strong>・<strong><u>F</u></strong>と続けます！<br> 反時計回りの長調：<strong>F</strong>（♭1）、<strong>B♭</strong>（♭2）、<strong>E♭</strong>（♭3）、<strong>A♭</strong>（♭4）、<strong>D♭</strong>（♭5）、<strong>G♭</strong>（♭6）。
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>調号をすぐに読む、2つのコツ</h4>
          <ul class="article-steps-list">
            <li><strong>♯のとき：</strong>いちばん<em>右の♯</em>が、いつも<strong>導音（シ、第7音）</strong>です。そこから<strong>半音1つ</strong>上がれば、長調の主音です！（例：最後の♯が<em>C♯</em> → 半音上で<strong>ニ長調（D）</strong>）</li>
            <li><strong>♭のとき：</strong><em>最後から2番目の♭</em>が、そのまま長調の主音です！（例：♭3つ＝B♭、<strong>E♭</strong>、A♭ → <strong>変ホ長調（E♭）</strong>。♭1つの<strong>ヘ長調（F）</strong>だけは、そのまま覚えましょう）</li>
            <li><strong>平行短調：</strong>長調の主音から<strong>半音3つ分（短3度）下</strong>がります（ハ長調 → イ短調、ト長調 → ホ短調）。</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ 動く五度圏を開く</button>
        </div>

        <h3>2. 五線の線と間（ト音・ヘ音・アルト記号）</h3>
        <p>
          五線の覚え方は、いつも<strong>いちばん下から上へ</strong>読みます：
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>ト音記号 • 4つの間：F – A – C – E</strong>
              <span><strong>「ファ・ラ・ド・ミ」</strong>。英語では、文字がそのままFACE（顔）になります。</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>ト音記号 • 5本の線：E – G – B – D – F</strong>
              <span><em>「<strong>ミ</strong>・<strong>ソ</strong>・<strong>シ</strong>・<strong>レ</strong>・<strong>ファ</strong>」</em>（英語の音名では<em><strong>E</strong>・<strong>G</strong>・<strong>B</strong>・<strong>D</strong>・<strong>F</strong></em>）。</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>ヘ音記号 • 5本の線：G – B – D – F – A</strong>
              <span><em>「<strong>ソ</strong>・<strong>シ</strong>・<strong>レ</strong>・<strong>ファ</strong>・<strong>ラ</strong>」</em>（英語の音名では<em><strong>G</strong>・<strong>B</strong>・<strong>D</strong>・<strong>F</strong>・<strong>A</strong></em>）。</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>ヘ音記号 • 4つの間：A – C – E – G</strong>
              <span><em>「<strong>ラ</strong>・<strong>ド</strong>・<strong>ミ</strong>・<strong>ソ</strong>」</em>（英語の音名では<em><strong>A</strong>・<strong>C</strong>・<strong>E</strong>・<strong>G</strong></em>）。</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3つの音部記号の目印（G、F、C）</strong>
              <span>• <strong>ト音記号＝G：</strong>内側の渦巻きが第2線（<strong>G4</strong>、ト音）を囲みます。<br>• <strong>ヘ音記号＝F：</strong>2つの点が第4線（<strong>F3</strong>、ヘ音）をはさみます。<br>• <strong>アルト記号＝C（ハ音記号）：</strong>真ん中のくぼみが第3線＝<strong>真ん中のド（C4）</strong>を指します！</span>
            </div>
          </div>
        </div>

        <h3>3. ギター、ベース、弦楽器、ウクレレの開放弦</h3>
        <p>
          弦の覚え方は、どれも<strong>いちばん低い（太い）弦から、いちばん高い（細い）弦へ</strong>読みます：
        </p>
        <ul class="article-steps-list">
          <li><strong>ギター（6本：E – A – D – G – B – E）：</strong><em>「<strong>ミ</strong>・<strong>ラ</strong>・<strong>レ</strong>・<strong>ソ</strong>・<strong>シ</strong>・<strong>ミ</strong>」</em>（英語の音名では<em><strong>E</strong>・<strong>A</strong>・<strong>D</strong>・<strong>G</strong>・<strong>B</strong>・<strong>E</strong></em>）。第6弦から第1弦の順です。</li>
          <li><strong>エレキベースとコントラバス（4本：E – A – D – G）：</strong><em>「<strong>ミ</strong>・<strong>ラ</strong>・<strong>レ</strong>・<strong>ソ</strong>」</em>。ギターの低いほうの4本と同じ音名で1オクターブ低く、完全4度ずつです。</li>
          <li><strong>ヴァイオリン（4本：G – D – A – E）：</strong><em>「<strong>ソ</strong>・<strong>レ</strong>・<strong>ラ</strong>・<strong>ミ</strong>」</em>。完全5度ずつ上がります！</li>
          <li><strong>ヴィオラとチェロ（4本：C – G – D – A）：</strong><em>「<strong>ド</strong>・<strong>ソ</strong>・<strong>レ</strong>・<strong>ラ</strong>」</em>。Cから、完全5度ずつ上がります。</li>
          <li><strong>ウクレレ（G – C – E – A）：</strong><em>「<strong>ソ</strong>・<strong>ド</strong>・<strong>ミ</strong>・<strong>ラ</strong>」</em>。英語圏では、<em>「My Dog Has Fleas」</em>という短い節で調弦を確かめます！ この楽器だけは例外で、G弦は高く調弦され、いちばん低い弦はCです。</li>
        </ul>

        <h3>4. 曲で覚える音程（音つき）</h3>
        <p>
          それぞれの音程を、よく知っている曲の出だしと結びつけましょう：
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>短2度（半音1つ）と長2度（半音2つ）</strong>
              <span>• <strong>短2度：</strong><em>「ジョーズ」のテーマ</em>（上行）／<em>「エリーゼのために」</em>（下行）。<br>• <strong>長2度：</strong><em>「チューリップ」</em>または<em>「かえるの合唱」</em>。</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ m2</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>短3度（半音3つ）と長3度（半音4つ）</strong>
              <span>• <strong>短3度：</strong><em>「春の小川」</em>（上行）／<em>「ちょうちょう」</em>（下行）。<br>• <strong>長3度：</strong><em>「聖者の行進」</em>（上行）／<em>「運命」の冒頭</em>（下行）。</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ M3</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>完全4度（半音5つ）とトライトーン（半音6つ）</strong>
              <span>• <strong>完全4度：</strong><em>「蛍の光」</em>または<em>「赤とんぼ」</em>。<br>• <strong>トライトーン（増4度／減5度）：</strong><em>「ザ・シンプソンズ」</em>または<em>「マリア」（ウエスト・サイド・ストーリー）</em>。</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ トライトーン</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>完全5度（半音7つ）、長6度（半音9つ）、オクターブ（半音12個）</strong>
              <span>• <strong>完全5度：</strong><em>「スター・ウォーズ」のテーマ</em>または<em>「きらきら星」</em>（2音目から3音目）。<br>• <strong>長6度：</strong><em>「マイ・ボニー」</em>。<br>• <strong>オクターブ：</strong><em>「虹の彼方に」</em>。</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ P5</button>
          </div>
        </div>

        <h3>5. モード、三和音、リズムの言葉</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>7つのモードの順番（CからBまでの白鍵）</h5>
            <p>
              <strong><u>イ</u>オニア – <u>ド</u>リア – <u>フ</u>リジア – <u>リ</u>ディア – <u>ミ</u>クソリディア – <u>エ</u>オリア – <u>ロ</u>クリア</strong><br> 頭の文字をつなげて：<em>「<strong>イ</strong><strong>ド</strong><strong>フ</strong><strong>リ</strong><strong>ミ</strong><strong>エ</strong><strong>ロ</strong>」</em>。<br>
              <strong>特性音で聴き分けるコツ：</strong><br> • 長調系＋明るい<strong>♯4</strong>＝<strong>リディア</strong><br> • 長調系＋ブルースのような<strong>♭7</strong>＝<strong>ミクソリディア</strong><br> • 短調系＋明るい<strong>♮6</strong>＝<strong>ドリア</strong><br> • 短調系＋異国風の<strong>♭2</strong>＝<strong>フリジア</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>リズムの言葉と、三和音の公式</h5>
            <p>
              <strong>拍の分け方を声に出す：</strong><br> • 4分音符（♩）：<em>「ター」</em>／<em>「パン」</em><br> • 8分音符2つ（♪♪）：<em>「タタ」</em>／<em>「モモ」</em><br> • 8分3連符（1拍に3つ）：<em>「タタタ」</em>／<em>「バナナ」</em><br> • 16分音符4つ（1拍に4つ）：<em>「タカタカ」</em>／<em>「くだもの」</em><br>
              <strong>三和音の半音の公式：</strong><br> • <strong>長三和音＝4 + 3</strong> • <strong>短三和音＝3 + 4</strong><br> • <strong>減三和音＝3 + 3</strong> • <strong>増三和音＝4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `},{"id":"art-nashville-number-system","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3.5\" width=\"18\" height=\"17\" rx=\"2.5\"/><line x1=\"3\" y1=\"12\" x2=\"21\" y2=\"12\" opacity=\"0.55\"/><line x1=\"12\" y1=\"3.5\" x2=\"12\" y2=\"20.5\" opacity=\"0.55\"/><text x=\"7.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">1</text><text x=\"16.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"7.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">5</text><text x=\"16.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"5.8\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">6-</text></svg>","badgeClass":"badge-peach","title":"ナッシュビル・ナンバー・システム","subtitle":"度数の数字だけで、スタジオのバンド全員が数秒で移調できるわけ","tag":"スタジオと実践","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">スタジオの現場と和声</span>
        <h2>ナッシュビル・ナンバー・システム（NNS）</h2>
        <p class="article-lead">
          レコーディングの場面を想像してください。5人のミュージシャンが初めて曲を聴き、3分で<strong>1 – 5 – 6- – 4</strong>のような数字だけの紙を1枚書きます。歌手が<em>「全音下げよう！」</em>と言っても、数字は1つも変わりません。これが<strong>ナッシュビル・ナンバー・システム</strong>の魔法です。
        </p>

        <h3>1. どうやって生まれた？</h3>
        <p>
          <strong>1950年代後半のナッシュビル</strong>、有名な<em>ミュージック・ロウ</em>で生まれました：
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>ニール・マシューズ・ジュニアとジョーダネアーズ（1950年代後半）：</strong>エルヴィス・プレスリーや多くのカントリー歌手のコーラスを務めた彼らは、毎日、違う歌手や直前の調の変更に合わせる必要がありました。そこでマシューズは、コードを音名ではなく、音階の数字で書き始めました。
          </li>
          <li>
            <strong>チャーリー・マッコイとスタジオのリズムセクション（1960年代）：</strong>ハーモニカの名手でマルチ奏者の<strong>チャーリー・マッコイ</strong>が、このアイデアを、リズムセクション（ギター、ベース、ピアノ、ペダルスティール、ドラム）のための記譜法に育てました。わずか3時間のセッションで、ナッシュビルの伝説的なスタジオ奏者たち（<em>ナッシュビル・Aチーム</em>）は、楽譜なしで3〜4曲を録音することもよくありました。
          </li>
          <li>
            <strong>スタジオのメモから、世界の標準へ：</strong>1枚の紙が12の調すべてですぐに使えるので、カントリーを越えて、ポップス、ロック、ゴスペル、世界中のツアーバンドに広まりました。
          </li>
        </ul>

        <h3>2. どう使う？</h3>
        <p>
          決まったコード名（<em>G、C、D、Em</em>など）の代わりに、<strong>長音階の7つの音</strong>に<strong>1〜7</strong>の番号を付けます。調は、いちばん上に1回だけ書きます（例：<strong>Key: G</strong>）：
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 – 3つのメジャーコード（トニック、サブドミナント、ドミナント）</strong>
              <span>数字だけで書きます。ハ長調なら、<strong>C（1）</strong>、<strong>F（4）</strong>、<strong>G（5）</strong>です。</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- – 3つのマイナーコード</strong>
              <span>マイナス記号（<strong>-</strong>）か<strong>m</strong>がマイナーを表します。ハ長調なら、<strong>Dm（2-）</strong>、<strong>Em（3-）</strong>、<strong>Am（6-）</strong>です。</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° – ディミニッシュの度数（または5/7）</strong>
              <span>第7音の上は、自然にディミニッシュになります（ハ長調なら<strong>B°</strong>）。ポップスやカントリーでは、代わりに第1転回形の分数コード<strong>5/7</strong>（G/B）をよく使います。</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>数字とローマ数字（I – V – vi – IV）</h4>
          <p>
            和声の意味はまったく同じです。<strong>I – V – vi – IV</strong>も<strong>1 – 5 – 6- – 4</strong>も、同じコードを表します。忙しいスタジオでは、算用数字のほうが有利です。手早く書けて、暗い譜面台でも見間違えません（<code>4</code>と<code>6-</code>は間違えませんが、手書きの<code>iv</code>と<code>vi</code>はとてもよく似ています）。
          </p>
        </div>

        <h3>3. 大切な記号（スタジオの略記）</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">マイナス（またはm）＝マイナーコード</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">スラッシュ＝別のバス音の上のコード</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">下線＝1小節に2つのコード（分割小節）</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">ひし形＝1回弾いて、響かせたまま</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">丸＝ディミニッシュの三和音</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">プッシュ＝先取りの拍（シンコペーション）</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li>
            <strong>数字1つ＝1小節：</strong><code>1  4  5  1</code>と書けば、コードはそれぞれ1小節（ふつう4拍）です。
          </li>
          <li>
            <strong>下線＝分割小節：</strong>下線でつないだ2つの数字（<u>4 &nbsp; 5</u>）は、1小節を分け合います（2拍ずつ）。
          </li>
          <li>
            <strong>NNSの短調の曲：</strong>ナッシュビルでは、短調の曲も<em>平行長調</em>の番号で書く人が多くいます。イ短調の曲は、「Key: C」と書いて<strong>6- – 4 – 1 – 5</strong>とすることがよくあります。見慣れた並びがそのまま使えます。
          </li>
        </ul>

        <h3>4. スタジオでよく使う色と分数コード</h3>
        <p>
          7つの基本のコードのほかに、カントリー、ポップス、ゴスペルの譜面に毎日のように出てくる、6つの定番があります（<strong>ハ長調</strong>の例）：
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1/3（C/E） – 第1転回形のベースの動き</strong>
              <span><strong>1 → 1/3 → 4</strong>（C → C/E → F）を、上へ歌うようなベース（C → E → F）でなめらかにつなぎます。</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4/5（F/G） – ゴスペルとポップスの浮遊感（9sus4）</strong>
              <span>家に帰る直前の、温かく漂う緊張。ポップスやソウルのバラードの定番です。</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>5/7（G/B） – 1へ向かう導音のベース</strong>
              <span>バンドでは、ディミニッシュの7°の代わりによく使います。<strong>1 → 5/7 → 6-</strong>のように、ベースが下がっていく進行を支えます。</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>♭7（B♭） – ロックやサザンの借用コード</strong>
              <span>ミクソリディアから借りたコードで（<strong>1 – ♭7 – 4 – 1</strong>）、すぐに勢いと高揚感が出ます。</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4-（Fm） – サブドミナント・マイナー</strong>
              <span><strong>4 → 4- → 1</strong>（F → Fm → C）は、映画のような、ほろ苦い温かさを生みます。</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2（Dmではなく、Dメジャー） – 副属和音 → 5</strong>
              <span>マイナス記号のない、メジャーの<strong>2</strong>は、<strong>5</strong>のコードへ強く進みたがります（D → G → C）。</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>動く図で試してみる</h4>
          <p>
            <strong>ナッシュビル・ナンバー・システム</strong>のツールで、12の調のどれかをタップして、すべての度数を鳴らしてみましょう。<strong>カポ早見</strong>では、実際の調、カポの位置、コードの形をすぐに変換できます：
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ ナッシュビルの図を開く</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ カポ早見を開く</button>
        </div>
      </div>
    `},{"id":"art-review-mistakes","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 12a8.5 8.5 0 0 1 14.6-5.9L20.5 8.5\"/><path d=\"M20.5 3.5v5h-5\"/><path d=\"M20.5 12a8.5 8.5 0 0 1-14.6 5.9L3.5 15.5\"/><path d=\"M3.5 20.5v-5h5\"/><path d=\"M10 12.2l1.6 1.6 3-3.3\"/></svg>","badgeClass":"badge-sage","title":"同じ間違いが、なぜ戻ってくる？","subtitle":"間違えやすいものをLauscherがもう一度出す仕組みと、間隔をあけた練習が効くわけ","tag":"学び方","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">仕組みで学ぶ</span>
        <h2>間違いは、自分だけの練習計画</h2>
        <p class="article-lead">
          もう気づいているかもしれません。さっき短6度を長6度と間違えたら、数問あとに、またその短6度が出てきます。偶然ではありません。Lauscherは間違えやすいものを覚えておき、身につくまで何度も出します。点数もカウンターもなく、裏側で静かに。
        </p>

        <h3>裏側で起きていること</h3>
        <ul class="article-steps-list">
          <li><strong>まず少し休む：</strong>間違えたものは、すぐには戻ってきません。早くても2〜3問あとです。前の答えを覚えているだけではなく、本当に聴き分ける必要があります。</li>
          <li><strong>それから間隔を広げる：</strong>1回正解すると5〜8問あと、次は8〜11問あとに出てきます。間隔は少しずつ長くなります。知識が長期記憶に移るのと、同じ仕組みです。</li>
          <li><strong>本当に身につくまで：</strong>2回、一発正解して、はじめて覚えたと数えます。何度も間違えたものは、3回必要です。</li>
          <li><strong>もう片方も：</strong>間違えて選んだほうの答えも、1回出てきます。間違いにはいつも2つの側があるので、両方を練習します。</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>1回の練習での例：</strong></div>
          <div>4問目：短6度を長6度と聴き間違える。✗</div>
          <div>7問目：短6度がもう一度。今度は正解。✓</div>
          <div>8問目：比べるために、長6度が1回出る。</div>
          <div>14問目：もう一度短6度。また正解。✓ 覚えた！</div>
        </div>

        <h3>日をまたいで：苦手の重み</h3>
        <p>
          1回の練習の記憶は、アプリを開いている間だけです。難しいものが再起動で消えてしまわないように、Lauscherは小さな<strong>苦手の重み</strong>も保存します。間違えるたびに重みが増え、一発正解するたびに減ります。ふつうのランダム出題では、難しいものが最大4倍の頻度で選ばれます。
        </p>
        <p>
          そして、上達は本物なので、重みは自然に薄れていきます。4日たつと、古い間違いの重みは半分になります。その間に身についたものは、自動的にふつうの出題へ戻ります。
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>働くところ</h5>
            <p>答えの決まった、すべての練習：音程、コード、カデンツの和音の度数、モード、階名、音符読み、拍子、周波数帯域。</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>あえて働かないところ</h5>
            <p>テストは公平なランダムのままで、「聴くだけ」は採点しません。重みは端末の中だけに保存され、プロフィールのバックアップに含まれます。</p>
          </div>
        </div>

        <h3>なぜ効くのか</h3>
        <ul class="article-steps-list">
          <li><strong>間隔をあけた反復：</strong>ヘルマン・エビングハウスは、19世紀にはもう忘却曲線を示していました。それ以来、記憶の研究が何度も確かめています。間をだんだん広げて繰り返したことは、一気に詰め込んだことより、ずっと長く残ります。</li>
          <li><strong>思い出すことは、聴き直すことより強い：</strong>繰り返しは、どれも小さなテストです。自分で思い出すほうが、ただもう一度聴くより、記憶を強くします。</li>
          <li><strong>そのあとは、流して聴き続ける：</strong>おそらく、両方を組み合わせるのがいちばん効果的です。練習のあとに「聴くだけ」をオンにして、ほかのことをしながら、同じ音をもう数分流しておきましょう。</li>
          <li><strong>対比が耳を鋭くする：</strong>似た響きを続けて聴くと、大切な違いそのものを耳が学びます。</li>
        </ul>

        <div class="article-highlight-box">
          <h4>聴いて確かめる：よくある間違い</h4>
          <p>短6度と長6度の違いは、半音1つだけです。続けて聴いて、色に注目しましょう。やわらかく切ない？ それとも開いて明るい？</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ 短6度</button>
            <button class="btn-tool" data-play-int-asc="9">▶ 長6度</button>
          </div>
        </div>

        <h3>効果をいちばん高めるコツ</h3>
        <ul class="article-steps-list">
          <li><strong>間違いを飛ばさない：</strong>間違えたら、A/B比較のボタンで、2つの響きをじっくり聴き比べましょう。</li>
          <li><strong>短く、こまめに：</strong>1週間に分けた短い練習は、広がっていく間隔にぴったりです。</li>
          <li><strong>当てずっぽうより、聴く：</strong>正直な間違いは、まぐれ当たりより役に立ちます。耳にまだ何が必要かを、はっきり示してくれるからです。</li>
        </ul>
      </div>
    `},{"id":"art-modes-colors","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 20h4v-3.5h4V13h4V9.5h4V6\"/><circle cx=\"19\" cy=\"4.5\" r=\"1.6\"/><path d=\"M3 20h18\"/></svg>","badgeClass":"badge-lilac","title":"ドリアは、なぜサンタナのように聞こえる？","subtitle":"違いはたった1音。特性音でモードを聴き分ける方法","tag":"モードと色","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">モードを聴く</span>
        <h2>同じ7つの音から生まれる、7つの色</h2>
        <p class="article-lead">
          ピアノの白鍵だけを、CからC、次にDからDまで弾いてみましょう。まったく同じ音なのに、片方は童謡のように、もう片方はサンタナの<em>「オエ・コモ・バ（僕のリズムを聞いとくれ）」</em>のように聞こえます。理由は、主音が動くと「家」もいっしょに動き、半音の場所が変わるからです。それがモードの色になります。
        </p>

        <h3>コツ：いつも長調か短調と比べる</h3>
        <p>
          7つの音階を耳で丸暗記する人はいません。慣れた耳は、2つの質問をします。<strong>中心のコードはメジャー、マイナー？</strong> そして、<strong>ふつうの長音階や短音階と違う音は、どれ？</strong> その音が<strong>特性音</strong>で、モードの個性そのものです。
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>リディア＝長音階＋♯4</h5>
            <p>上げた第4音が、長調を地面からふわりと浮かせます。漂うような、驚きに満ちた、映画のような響きです。ジョン・ウィリアムズの映画音楽、<em>「ザ・シンプソンズ」</em>のテーマ、ジョー・サトリアーニでおなじみです。</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ 特徴的な動き</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ ループ I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>ミクソリディア＝長音階＋♭7</h5>
            <p>下げた第7音が、長調を素朴で、ゆったりした、ロックの響きにします。せかすような導音がありません。<em>「スウィート・ホーム・アラバマ」</em>、<em>「ノルウェーの森」</em>、数えきれないロックやフォークのリフで聴けます。</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ 特徴的な動き</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ ループ I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>ドリア＝短音階＋♮6</h5>
            <p>長6度が短調を明るくします。クールで、グルーヴがあり、少し希望があります。<em>「オエ・コモ・バ」</em>、マイルス・デイヴィスの<em>「ソー・ホワット」</em>、<em>「スカボロー・フェア」</em>が、この色です。</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ 特徴的な動き</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ ループ i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>フリジア＝短音階＋♭2</h5>
            <p>主音のすぐ上の下げた第2音が、暗く、スペイン風で、迫るような響きになります。フラメンコやメタルのリフが大好きな音です。</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ 特徴的な動き</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ ループ i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>違いが1つだけの、お隣さん</h3>
        <p>間違いの多くは、1音だけ違う2つのモードの間で起こります。Cから始まる組を、続けて聴き比べましょう：</p>
        <p><strong>イオニア ↔ リディア：</strong>違いは第4音だけ（FかF♯）</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ Cイオニア</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ Cリディア</button>
        </div>
        <p><strong>イオニア ↔ ミクソリディア：</strong>違いは第7音だけ（BかB♭）</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ Cイオニア</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ Cミクソリディア</button>
        </div>
        <p><strong>エオリア ↔ ドリア：</strong>違いは第6音だけ（A♭かA）</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ Cエオリア</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ Cドリア</button>
        </div>
        <p><strong>エオリア ↔ フリジア：</strong>違いは第2音だけ（DかD♭）</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ Cエオリア</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ Cフリジア</button>
        </div>

        <h3>明るいほうから暗いほうへ</h3>
        <p>
          7つのモードを、リディアと比べて下がった音の数で並べると、いちばん明るい響きからいちばん暗い響きへのはしごができます：<strong>リディア → イオニア → ミクソリディア → ドリア → エオリア → フリジア → ロクリア</strong>。右へ1歩進むごとに、音が1つだけ下がります。いちばん下のロクリアは、減5度のせいで安定した中心のコードがなく、出てくるのはほとんどメタルとジャズだけです。
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">モードの図鑑へ →</button>
        </div>

        <div class="article-highlight-box">
          <h4>モードの練習のコツ</h4>
          <ul class="article-steps-list">
            <li><strong>まず長調系か短調系かを決める：</strong>主音の上の3度で、選択肢がすぐに半分になります。</li>
            <li><strong>主音パッドをオンに：</strong>主音が鳴り続けていると、特性音のこすれ合いがずっとはっきり聞こえます。</li>
            <li><strong>主音をいっしょにハミングする：</strong>「よそから来たのに、美しい」と感じる音に注目しましょう。それがほとんどの場合、特性音です。</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-frequency-words","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 21v-6\"/><path d=\"M5 11V3\"/><path d=\"M12 21v-9\"/><path d=\"M12 8V3\"/><path d=\"M19 21v-4\"/><path d=\"M19 13V3\"/><path d=\"M2.5 15h5\"/><path d=\"M9.5 8h5\"/><path d=\"M16.5 17h5\"/></svg>","badgeClass":"badge-peach","title":"芯、エッジ、空気感","subtitle":"エンジニアは周波数をどう話す？ 音楽制作の練習に出てくる帯域の意味","tag":"音楽制作とミックス","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">周波数を聴く</span>
        <h2>20 Hzから20 kHzまでの地図</h2>
        <p class="article-lead">
          スタジオで「2.5 kHzを3 dB上げてください」と言う人は、ほとんどいません。代わりに「ギターにもっとエッジを」「ミックスがこもっている」「ボーカルに空気感を」と言います。こうした言葉の裏には、かなりはっきりした周波数の範囲があります。それを知ると、ミックスの助言がすぐにわかり、音楽制作の練習でも帯域を早く当てられます。
        </p>

        <p>
          耳は、およそ20 Hzから20 kHzまで聞こえます。上の限界は、年齢とともに下がります。音の高さは、差ではなく比率で感じるので、周波数が2倍になるごとに1オクターブです。63 → 125 → 250 → 500 Hzは、数字の差がどんどん広がっても、耳には同じ幅の歩みです。
        </p>

        <div class="article-highlight-box">
          <h4>聴いて確かめる：スペクトルを横切る</h4>
          <p>サイン波が、63 Hzから12 kHzまで、大きな幅で段階的に上がります。いちばん下と上を聴くには、良いヘッドホンが必要です。スマートフォンのスピーカーでは、ほとんど聞こえません。小さな音から始めてください！</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ サイン波 63 Hz → 12 kHz</button>
        </div>

        <h3>帯域と、その呼び名</h3>
        <p>どのボタンも、ピンクノイズを、まず加工なしで、次にその帯域を強く上げて鳴らします。EQの練習と同じです。何が変わるかに注目して、自分の言葉を見つけましょう。</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>低音：土台とパンチ</h5>
            <p>キックドラム、ベース、低い楽器の基音がある場所です。サブベースは、耳で聴くより体で感じます。多すぎると、ぼわぼわ、ごろごろした音に。少なすぎると、薄く弱々しい音になります。</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>中低音：温かさか、こもりか</h5>
            <p>ほとんどの楽器がここに力をもつので、すぐに重なりすぎます。少しなら温かく豊かに、多すぎるとこもったり、箱の中のように聞こえたりします。ミックスでいちばんよく削られる場所です。</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>中音：ボディと芯</h5>
            <p>ギター、ピアノ、声の中心です。多すぎると、鼻にかかった音、ブリキのような音、電話のような音に。少なすぎると、うつろになります。楽器がそれとわかるかどうかは、ここで決まります。</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>中高音：エッジと明瞭さ</h5>
            <p>耳がいちばん敏感なところです。少し上げると、声やギターが前に出て、子音がはっきりします。多すぎると、すぐにきつく、攻撃的で、疲れる音になります。</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>高音：きらめきと空気感</h5>
            <p>6〜8 kHzあたりには、サ行の音とシンバルがあります（多すぎると、鋭くシャリシャリした音に）。その上には、きらめきと、ミックスを広く上質に聞かせる「空気感」があります。</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>なぜ数字ではなく、言葉で？</h3>
        <p>
          数字は正確で、言葉は聞こえるものを表します。しかも、周波数の数字は、いつも範囲です。広いEQ（EQの練習のレベル1）はほぼ1オクターブに効き、狭いEQ（レベル3）は細い帯だけに効きます。だから「エッジ」という言葉も、1つの点ではなく、ご近所全体を指します。
        </p>
        <div class="k-song-ref">
          <strong>プロの技「上げて探す」：</strong>エンジニアは、狭い帯域を強く上げ、問題の音が飛び出すまで、ゆっくりスペクトルの中を動かします。見つけたら、そこを削ります。EQの練習は、まさにこの聴き方を鍛えます。
        </div>

        <h3>耳を守る</h3>
        <p>
          周波数の練習は、小さな音量がいちばん効果的です。音が大きいと、低音と高音がより強く前に出て、耳もすぐに疲れます。隣でふつうに会話ができる音量にして、20〜30分ごとに休みましょう。
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">音楽制作の図鑑へ →</button>
        </div>
      </div>
    `},{"id":"art-temperament","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.5 2.5v8a3.5 3.5 0 0 0 7 0v-8\"/><path d=\"M12 14v7.5\"/><path d=\"M9.5 21.5h5\"/><path d=\"M18.5 5.5c1 1.2 1 3 0 4.2\"/><path d=\"M20.8 3.8c2 2.2 2 5.4 0 7.6\"/></svg>","badgeClass":"badge-sage","title":"ピアノは、なぜわざとずらして調律する？","subtitle":"純正律と平均律、ピタゴラスコンマ、そしてチューナーの「スウィートン」の意味","tag":"音律と音響","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">音律と音響</span>
        <h2>毎日聴いている、折り合い</h2>
        <p class="article-lead">
          厳密に言うと、調律したてのピアノも、ほとんどすべての音程が少しずれています。しかも、わざとです。24の長調と短調を、すべて同じ鍵盤で弾くには、それしか方法がありません。その裏には、2,000年以上も音楽家を悩ませてきた、数学の問題があります。
        </p>

        <h3>純正な音程：単純な数の比</h3>
        <p>
          2つの音がとくに落ち着いて響くとき、周波数は単純な比になっています。オクターブは<strong>2 : 1</strong>、5度は<strong>3 : 2</strong>、長3度は<strong>5 : 4</strong>です。倍音がぴったり重なり、うなりが出ません。
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">「協和と不協和」へ →</button>
        </div>

        <h3>問題：12の5度は、ぴったり閉じない</h3>
        <p>
          純正な5度を12回重ねると（C – G – D – A – E…）、7オクターブ上のCに戻るはずです。理屈の上では。でも実際には、5度の塔はほんの少し高すぎます。(3/2)¹²は約129.75、7オクターブはちょうど2⁷ = 128です。この約23.5セント（半音のほぼ4分の1）の差が、<strong>ピタゴラスコンマ</strong>です。
        </p>
        <div class="article-highlight-box">
          <h4>聴いて確かめる：コンマ</h4>
          <p>まずふつうのC、次に2つを同時に鳴らします。純正な5度を12回重ねたC（元のオクターブに戻したもの）と、元のCです。聞こえる揺れが、どこかで消さなければならない差です。</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ 元のC</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ 5度のC＋元のC</button>
          </div>
        </div>

        <h3>解決：すべての半音を同じ広さに</h3>
        <p><strong>平均律</strong>は、コンマを12の5度すべてに公平に分けます。どの半音も、まったく同じ広さ（100セント）です。その結果：</p>
        <ul class="article-steps-list">
          <li><strong>5度：</strong>2セント弱だけ狭く、ほとんど純正です。聞こえるとしても、ゆっくりしたうなりだけです。</li>
          <li><strong>長3度：</strong>約14セント広くなります。よく聴くと、速い揺らぎに気づきます。</li>
          <li><strong>その代わり：</strong>どの調も同じように響き、転調や移調が自由にできます。</li>
        </ul>
        <div class="article-highlight-box">
          <h4>聴いて確かめる：純正律と平均律</h4>
          <p>平均律の3度の、速い震えに耳をすませましょう。純正な3度では、音が静止しています。5度では、違いがずっと小さくなります。</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ 純正な長3度（5 : 4）</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ 平均律の長3度</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ 純正な5度（3 : 2）</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ 平均律の5度</button>
          </div>
        </div>

        <h3>歴史をふり返る</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>ピタゴラス音律（中世）</h5>
            <p>5度は純正ですが、3度はとても広くなります。主に5度とオクターブでできた音楽に合っていました。</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>中全音律（ルネサンスとバロック初期）</h5>
            <p>長3度は純正ですが、使えない「狼の5度（ウルフ）」ができます。遠い調は濁って聞こえ、避けられました。</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>ウェル・テンペラメントと平均律</h5>
            <p>バッハの<em>「平均律クラヴィーア曲集」</em>（1722年）は、24の調すべてで弾けることを示しました。日本語の題名には「平均律」とありますが、当時は調ごとにわずかな色の違いがある音律だったと考えられています。完全な平均律が広まったのは19世紀で、今の標準です。</p>
          </div>
        </div>

        <h3>チューナーとの関係</h3>
        <ul class="article-steps-list">
          <li><strong>平均律：</strong>最初の設定です。どの弦も、平均律の高さに合わせます。</li>
          <li><strong>スウィートン（ギター、「音程補正」）：</strong>フレットは平均律に合わせて並んでいますが、弦を押さえると、張力と指の力で、多くの音が少し高くなります。そこでスウィートンでは、B弦を基準に、ほとんどの弦を0.5〜2セント強下げます。ローポジションのオープンコードが、より丸く響きます。</li>
          <li><strong>レイルズバック（ピアノ、「ストレッチ」）：</strong>ピアノの弦は硬いので、倍音が少し高くなります。そこで調律師は、オクターブを広げます。低音はより低く、高音はより高く、端では最大30セントほどです。この曲線の名前は、物理学者O. L. レイルズバックに由来します。</li>
          <li><strong>基準の高さ：</strong>A = 440 Hzが国際標準です。日本のオーケストラやコンサートホールのピアノでは442 Hzがよく使われ、443 Hzのところもあります。バロックの合奏は、低めの415 Hzが多くなります。チューナーでは、Aの設定で変えられます。</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>チューナーを開く →</button>
        </div>
      </div>
    `},{"id":"art-jazz-voicings","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 19h18M3 12h18M3 5h18\"/><circle cx=\"7\" cy=\"19\" r=\"2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"currentColor\"/><circle cx=\"17\" cy=\"5\" r=\"2\" fill=\"currentColor\"/></svg>","badgeClass":"badge-peach","title":"ジャズのヴォイシングを聴く","subtitle":"3度と7度がどう響きを決めるか、5度が大切なのはいつか","tag":"ジャズの和声","render":() => `
      <div class="article-body">
        <h2>1つのコード、2つのヴォイシング</h2>
        <p class="article-lead">ヴォイシングとは、コードの音を声部に振り分ける方法です。C7を2回聴きましょう。根音のCは、いちばん下のままです。どの音が上へ移りますか？</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7（クローズ）</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7（オープン）</button>
          <p>3度のEが、1オクターブ上へ跳びます。すると、短7度は3度より下になります。この音は国際式でB♭、ドイツ式でBと書きます。</p>
        </div>
        <h3>省いてもよい音</h3>
        <p>どちらの例にも、5度のGがありません。Cの上の長3度と短7度だけで、もうC7だとわかります。7度を半音上げるとCmaj7、長9度のDを足すとCmaj9になります。</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ 5度のないCmaj9</button>
        <h3>半音1つが大切なとき</h3>
        <p>次の2つのコードは、根音、短3度、短7度が同じです。ほかの音の中から、5度のGを聴き取りましょう。2つ目の例では、それが半音下がります。</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>この減5度が、ハーフディミニッシュの決め手です。</p>
        </div>
        <p>maj9、7♭9、7♯9をもっと練習するなら、「コード（同時）」のレベル4へどうぞ。</p>
      </div>`},{"id":"art-jazz-progressions","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 8h4m3 4h4m3 4h4M3 14h4m3 4h4m3 4h4M3 2h4m3 4h4m3 4h4\"/></svg>","badgeClass":"badge-sage","title":"ジャズのコード進行を聴く","subtitle":"ii–V–Iから、ターンアラウンドと裏コードまで","tag":"ジャズの和声","render":() => `
      <div class="article-body">
        <h2>ハ長調への2つの道</h2>
        <p class="article-lead">バスを追いましょう。始まりはDですか、Fですか？ どちらの進行も、G7を通って主和音Cmaj7に戻ります。ここの例はすぐに始まります。練習では、手がかりとして、はじめに主和音が鳴ります。</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7は、第2音の上のコードです。ii7–V7–Imaj7を、短くii–V–I（ツー・ファイブ・ワン）と呼びます。Dm7のFはG7にも残り、そのあと半音下がってEになります。2つ目の例では、バスが第4音から始まります。</p>
        </div>
        <h3>短調では</h3>
        <p>Dの上に、今度はF、A♭、Cが聞こえます。減5度のA♭が、Dm7をハーフディミニッシュ（iiø7）に変えます。Fm7（iv7）と比べましょう。ここではG7が、素朴なCマイナーの三和音に解決します。</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>ターンアラウンドは、始めへ戻る道</h3>
        <p>進行を2回続けて弾いてみましょう。G7の開いた終わりが、Cmaj7へ引き戻します。2つ目の例では、Am7の3度がCからC♯へ上がります。すると、vi7が副属和音のA7（VI7）になり、Dm7へ導きます。</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>裏コード</h3>
        <p>G7をD♭7（♭II7）に置き換えます（裏コード）。根音のGとD♭は、トライトーンの関係です。G7の2つのガイドトーン、BとFは、そのまま鳴ります。D♭7では、BをC♭と書きます。3度と7度の役割が入れ替わるのです。バスは、DからD♭を通ってCへ、半音ずつ2回下がります。</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – D♭7 – Cmaj7</button>
      </div>`},{"id":"art-jazz-phrasing","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V6l10-2v12\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"16\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"ジャズのフレージングとスウィング","subtitle":"コードの音、半音のアプローチ、シンコペーション、イーブンとスウィングの8分音符","tag":"ジャズとメロディ","render":() => `
      <div class="article-body">
        <h2>コードの音と、目指す音</h2>
        <p class="article-lead">ジャズの旋律が、音階をあてもなくさまようことは、ほとんどありません。和音の中の目印になる音、とくに3度と7度を目指します。Cmaj7の上の動機が長7度のBに着くと、すぐにあのジャズの色が聞こえます。</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Cmaj7の上の動機（目指す音はB）</button>
          <p>まず最初の音をつかみ、次に、フレーズがコードのどの音に落ち着くかに注目しましょう。</p>
        </div>
        <h3>半音のアプローチとシンコペーション</h3>
        <p>目指す音へもっと引力をかけるために、すぐ前に、調の外の半音隣の音を置くことがよくあります。Gへ向かうF♯、Eへ向かうE♭などです。また、ジャズの旋律は、裏拍（「と」）にアクセントを置き、次の拍へタイでつなぐのが大好きです。このシンコペーションが、メロディを前へ進めます。</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ シンコペーションと半音のアプローチ</button>
        <h3>ii–V–Iの上のフレーズ</h3>
        <p>Dm7 – G7 – Cmaj7では、ガイドトーンが半音でつながります。F（G7の7度）が、なめらかにE（Cmaj7の3度）へ下がります。書き取りのときにコードの変化を追うと、目指す音がずっと聴き取りやすくなります。</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ ii–V–Iの上のフレーズ（イーブン）</button>
        <h3>イーブンとスウィングの8分音符：楽譜は同じ、ノリは違う</h3>
        <p>ジャズの楽譜では、スウィングの8分音符も、ほとんどの場合ふつうの8分音符で書きます。特徴的な「長い–短い」は、演奏のときに拍の中で生まれます。休符、タイ、小節線、和音の伴奏は、拍どおりに安定しています。</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ 同じフレーズ：イーブン</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ 同じフレーズ：スウィング</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ スウィングのメロディだけ</button>
          <p><strong>練習のためのメモ：</strong>ここで使う2:1の比（3連符の4分音符＋8分音符のような形）は、耳の練習のための簡単なモデルです。実際のジャズのスウィングは、決まった網目ではありません。テンポ、スタイル、フレーズによって、軽くも、深くも、まっすぐにもなります。書き取りでは、どちらも同じ8分音符で書きます。</p>
        </div>
      </div>`},{"id":"art-enharmonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.5 5v14M9.5 4v14M3 10l9-2M3 15.5l9-2\"/><path d=\"M16 3.5V19c3-1.6 5-3.6 5-5.7 0-2.6-3.2-2.9-5-.6\"/></svg>","badgeClass":"badge-lilac","title":"異名同音：F♯とG♭は同じ音？","subtitle":"1つの鍵盤、2つの名前。書き方で、音の行き先がわかる","tag":"和声と記譜","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">和声と記譜</span>
        <h2>1つの鍵盤、2つの名前</h2>
        <p class="article-lead">
          ピアノのFとGの間には、黒鍵が1つあります。F♯と呼ぶときも、G♭と呼ぶときもあります。同じ高さで書き方の違う音を<strong>異名同音</strong>（エンハーモニック）と言います。片方の名前をもう片方に書き換えることを、<strong>異名同音の読み替え</strong>と言います。
        </p>

        <h3>同じ鍵盤になる音</h3>
        <ul class="article-steps-list">
          <li><strong>黒鍵：</strong>C♯ = D♭、D♯ = E♭、F♯ = G♭、G♯ = A♭、A♯ = B♭。日本の音名では、嬰ハ＝変ニ、嬰ヘ＝変トのように言います。</li>
          <li><strong>白鍵：</strong>E♯ = F、F♭ = E、B♯ = C、C♭ = B。白鍵にも、臨時記号が付くことがあります。</li>
          <li><strong>ダブルシャープとダブルフラット：</strong>Fのダブルシャープ＝G、Bのダブルフラット＝A。</li>
        </ul>

        <h3>なぜ、名前が1つでは足りない？</h3>
        <p>
          長音階と短音階では、どの音名もちょうど1回ずつ使います。だからニ長調は、D – E – <strong>F♯</strong> – G – A – B – C♯と書きます。G♭と書くと、違うGが2つになり、Fがなくなってしまいます。変ニ長調では逆に、D♭ – E♭ – F – <strong>G♭</strong> – A♭ – B♭ – Cです。ここではF♯が並びを崩します。
        </p>
        <p>
          コードも同じです。三和音は3度の積み重ね、つまり音名を1つおきに使います。CマイナーはC – E♭ – Gと書きます。C – D♯ – Gも、ピアノでは同じ音ですが、もう三和音には見えません。
        </p>

        <h3>書き方が、向きを示す</h3>
        <p>
          ♯は上へ、♭は下へ向かうことが多くあります。G♯はAへ、A♭はGへ進みたがります。まず鍵盤の音だけを、次に2つの違う流れの中で聴きましょう。
        </p>
        <div class="article-highlight-box">
          <h4>聴いて確かめる：G♯かA♭か？</h4>
          <p>真ん中のコードには、どちらも同じ鍵盤が入っています。イ短調では、E7の3度で、導音としてAへ上がろうとします。ハ長調では、Fマイナーの3度で、Gへ沈んでいきます。</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ 音だけ</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ G♯として：Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ A♭として：C – Fm – C</button>
          </div>
        </div>
        <p>
          音程の名前も、同じように変わります。F – A♭は<strong>短3度</strong>、F – G♯は<strong>増2度</strong>。どちらも半音3つ分です。耳は前後関係から判断し、楽譜はその判断を書きとめます。
        </p>

        <h3>1つのトライトーン、2つの行き先</h3>
        <p>
          トライトーンでは、とくにおもしろいことが起こります。BとFの鍵盤はG7の一部ですが、C♭とFと書けばD♭7の一部でもあります。2つのコードは、いちばん緊張した核を分け合いながら、まったく違う調へ解決します。
        </p>
        <div class="article-highlight-box">
          <h4>聴いて確かめる：同じ緊張、2つの解決</h4>
          <p>B – Fは減5度で、内側のC – Eへ縮まります。C♭ – Fは増4度で、外側のB♭ – G♭へ開きます。</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ トライトーンだけ</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ G7 → C</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ D♭7 → G♭</button>
          </div>
        </div>
        <p>
          作曲家は、このあいまいさを使って、遠い調へふいに滑り込みます。これが<strong>異名同音の転調</strong>（エンハーモニック転調）です。ジャズでは、G7をそのままD♭7に置き換えることがよくあります。これが<strong>裏コード</strong>です。
        </p>

        <h3>調にも、そっくりさんがいる</h3>
        <p>
          嬰ヘ長調（♯6つ）と変ト長調（♭6つ）は、同じ鍵盤を使い、五度圏のいちばん下で出会います。ほかの組では、ふつう調号の少ないほうを使います。嬰ハ長調（♯7つ）より変ニ長調（♭5つ）、変ハ長調（♭7つ）よりロ長調（♯5つ）です。
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">五度圏へ →</button>
        </div>

        <h3>本当に、いつも同じ音？</h3>
        <p>
          ピアノやキーボードでは、同じです。平均律では、どの半音も同じ広さだからです。純正律では違います。Cから純正な長3度を2回上がるとG♯に着きます。A♭は、上のCから純正な長3度下で、約41セント高くなります。半音の半分近い差です。
        </p>
        <div class="article-highlight-box">
          <h4>聴いて確かめる：純正なG♯と純正なA♭</h4>
          <p>まず1音ずつ比べましょう。同時に鳴らすと、はっきりぶつかります。</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ 純正なG♯</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ 純正なA♭</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ 2つ同時に</button>
          </div>
        </div>
        <p>
          そのため、ルネサンスやバロックのオルガンやチェンバロには、黒鍵が2つに分かれたものもありました。歌手や弦楽器奏者は、今も前後関係に合わせて高さを変えます。旋律の中では、G♯のような導音は、目指す音にさらに近づき、A♭より高くなることがよくあります。
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">音律の記事へ →</button>
        </div>

        <h3>正しい書き方の見つけ方</h3>
        <ul class="article-steps-list">
          <li><strong>調を確かめる：</strong>音階の中の音なら、その音階の記号を使います。</li>
          <li><strong>コードを確かめる：</strong>三和音と七の和音は、3度で積み重なるように書きます。</li>
          <li><strong>向きを確かめる：</strong>半音の経過音は、ふつう、上がるときは♯（F – F♯ – G）、下がるときは♭（G – G♭ – F）で書きます。</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">五線の上の臨時記号を見る →</button>
        </div>
      </div>
    `},{"id":"art-check-tabs","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 5h18M3 10h18M3 15h6M3 20h6\"/><path d=\"m12.5 17.5 3 3 5.5-6\"/></svg>","badgeClass":"badge-peach","title":"このタブ譜、合っている？","subtitle":"数字が正しいかを耳で確かめる、5つのステップ","tag":"実践","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">実践</span>
        <h2>このタブ譜、合っている？</h2>
        <p class="article-lead">インターネットのタブ譜の多くは、ファンが耳で書いたものです。とても正確なものも、間違った数字があるものもあります。この5つのステップで、信用できるタブ譜かどうかがわかります。</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>ここで使う例</h4>
          <p>タブ譜に書かれたリフです。実際の演奏では、1か所だけ違って聞こえます。読み進める前に、見つけられますか？</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">書かれたとおり</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">弾かれたとおり</span></button>
          </div>
        </div>

        <h3>1. チューニングとカポを確かめる</h3>
        <p>まず、タブ譜のいちばん上を見ましょう。多くの場合、そこにチューニングとカポの位置が書かれています。<strong>全体が同じだけ高い、または低い</strong>なら、数字はおそらく正しく、カポかチューニングが抜けているだけです。</p>
        <div class="article-highlight-box tab-example">
          <h4>同じ形、カポありとカポなし</h4>
          <p>2フレットにカポを付けると、リフ全体が全音1つ高くなります。</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">カポなし</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">2フレットにカポ</span></button>
          </div>
        </div>

        <h3>2. 最初の音を比べる</h3>
        <p>最初の音だけを弾いて、声に出して歌ってみましょう。次に、録音の始まりを聴きます。同じ音ですか？ 始まりが合ってから、続きを確かめましょう。</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">最初の音</span></button>
        </div>

        <h3>3. メロディを追う</h3>
        <p>メロディをハミングしながら、タブ譜を指でなぞりましょう。指が高い弦や大きいフレットへ動くとき、メロディはふつう上がります。弦が変わるところは注意が必要です。A弦の5フレットは、開放のD弦とまったく同じ音です。</p>

        <h3>4. リズムを叩く</h3>
        <p>インターネットのタブ譜には、リズムが書かれていないことがよくあります。録音に合わせて手で叩きながら、数字を声に出しましょう。どの音が短いかがわかります。</p>
        <div class="article-highlight-box tab-example">
          <h4>同じ数字、違うリズム</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">ここのリフ</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">違うリズム</span></button>
          </div>
        </div>

        <h3>5. あやしいところを1つずつ確かめる</h3>
        <p>違って聞こえるところは、その音と、1つ前の音だけを弾きます。次に、1フレット上と1フレット下を試しましょう。1フレット違うだけか、隣の弦だった、ということがよくあります。</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>答え</h4>
          <p>3つ目の音が間違いでした。タブ譜ではA弦の2フレットですが、実際には3フレットを弾いています。</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">書かれたとおり</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">弾かれたとおり</span></button>
          </div>
        </div>

        <h3>押さえる場所が違ってもよい</h3>
        <p>同じ音を、いくつかの場所で弾けることがよくあります。動画の人がタブ譜と違う場所を使っていても、どちらも正しいことがあります。決め手は、聞こえる音です。</p>

        <div class="article-highlight-box">
          <h4>タブ譜は、思ったより古い</h4>
          <p>リュート奏者は、500年以上前からタブ譜を書いていました。1507年、ヴェネツィアで、フランチェスコ・スピナチーノによる最初の印刷されたリュート曲集が出版されました。当時のイタリアでは、多くの場合、いちばん高い弦が<strong>いちばん下</strong>でした。フランスでは、数字の代わりに<strong>文字</strong>を使いました。開放弦がa、1フレットがbです。1536年には、スペインのルイス・デ・ミランが、今と同じように、数字で書き、いちばん高い弦をいちばん上に置きました。日本の箏や三味線にも、弦や場所を示す独自の楽譜（文化譜など）があります。</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">理論：タブ譜 →</button>
        </div>
      </div>
    `},{"id":"art-piano-comping","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M9 13v7M15 13v7\"/><path d=\"M7.5 4v9h3V4M13.5 4v9h3V4\"/></svg>","badgeClass":"badge-sage","title":"ピアノ：コード譜から、曲らしい伴奏へ","subtitle":"左手にベース、右手に三和音。それだけでは、まだあの曲に聞こえないわけ","tag":"ピアノの実践","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">実践</span>
        <h2>コード譜から、曲らしい伴奏へ</h2>
        <p class="article-lead">コードは知っている。左手でベース、右手で三和音を弾いているのに、まだあの曲に聞こえない。問題はコードの形ではありません。録音で聞こえるもののほとんどが、コード譜には書かれていないのです。</p>
        <p>足りないのは、ベースの行き先、音の広げ方、リズム、フィル、盛り上がりです。ここでは、いつも同じ4つのコードの上で、1つずつ、層を重ねていきます。</p>
        <div class="article-highlight-box comping-example">
          <h4>どちらも、譜面はC、G、Am、F</h4>
          <p>まず両方を聴きましょう。図では、1行が1つの鍵盤で、上が高い音、下が低い音です。四角は、いつ鳴るかを示します。コードをタップすると、その小節だけを聴けます。</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">譜面のとおり</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">曲らしく</span></button>
          </div>
        </div>
        <h3>1. まず聴く：誰が何を弾いている？</h3>
        <p>録音では、たいていバンド全体が演奏しています。手は2本だけ。だから全部をまねするのではなく、いちばん大切なものを「翻訳」しましょう。</p>
        <ul class="article-steps-list">
          <li><strong>ベースとキックドラム</strong>は、左手に。</li>
          <li><strong>スネアやクラップ</strong>は、右手のアクセントに。多くは2拍目と4拍目です。</li>
          <li><strong>ハイハットやギター</strong>は、間の静かな音に。よく親指で弾きます。</li>
          <li><strong>ストリングスやパッド</strong>は、伸ばす音とペダルに。</li>
          <li><strong>誰でも知っているリフ</strong>は、右手のいちばん上に。</li>
          <li><strong>歌</strong>は、弾きません。歌のために場所を空けます。</li>
        </ul>
        <p>サビを3回聴きましょう。1回目はベースだけ、2回目はドラムだけ、3回目はつい口ずさみたくなるところだけ。そこから、<strong>ベースライン1つ、リズム1つ、目印になるもの1つ</strong>を選びます。それ以上必要なことは、めったにありません。</p>
        <h3>2. 左手：ベースには行き先がある</h3>
        <p>1拍目に根音を置くだけだと、4つのばらばらのコードになります。曲の中では、ベースがそれをつなぐ線を弾いています。方法は3つあります：</p>
        <ul class="article-steps-list">
          <li><strong>キックドラムのリズムを借りる。</strong>とてもよくあるのは、1、2の「と」、3です。</li>
          <li><strong>跳ばずに歩く。</strong>GのコードのベースにBを置くと、線はC、B、Aになります。コード譜ではG/Bと書きます。</li>
          <li><strong>変わる直前に、つなぎの音を弾く。</strong>ここでは、GがAからFへ、あとでFからCへ導きます。</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>根音から、線へ</h4>
          <p>右手は同じまま。変わるのは左手だけです。</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">根音だけ</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">ベースライン</span></button>
          </div>
        </div>
        <h3>3. 右手：三和音ではなく、響き</h3>
        <p>ポップスで素朴な三和音が聞こえることは、譜面から想像するより少ないものです。違いを生むのは3つです：</p>
        <ul class="article-steps-list">
          <li><strong>1つの音を動かさない。</strong>ここではGが、4つのコードすべてに合います。AmはAm7になり、3度のAがないFは、開いた広い響き（Fsus2）になります。</li>
          <li><strong>重なる音は省く。</strong>Bがもうベースにあるなら、右手にもう一度入れる必要はありません。</li>
          <li><strong>いちばん上の音が、いちばん大切。</strong>小さなメロディとして聞こえます。ここではC、D、C、Cです。歌とぶつかるときは、別の位置を探しましょう。</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>三和音？ それとも開いた響き？</h4>
          <p>ベースラインは同じです。右手では、動く必要のある音だけが動きます。</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">三和音</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">開いた響き</span></button>
          </div>
        </div>
        <h3>4. 両手で1つのグルーヴ</h3>
        <p>いちばん難しいのは、多くの場合ここです。右手と左手を別々に練習してから合わせる人が、たくさんいます。でもグルーヴは、手と手の<strong>間</strong>で生まれます。だから右手を分けましょう。上の音は拍の上に、親指はその間で静かに。ベースと合わせると、ハイハットのように続く8分音符になります。</p>
        <p>まず机の上で叩きながら、「両手、親指、上、両手、両手、親指、上、親指」と言ってみましょう。なめらかにできてから、鍵盤に移ります。</p>
        <div class="article-highlight-box comping-example">
          <h4>伸ばす？ それともグルーヴ？</h4>
          <p>同じ音を、小節の中で違うように配っただけです。</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">コードを伸ばす</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">グルーヴつき</span></button>
          </div>
        </div>
        <h3>5. コードは、思ったより早く来る</h3>
        <p>多くのポップスでは、コードが1拍目ではなく、もう4の「と」で変わります。ベースは1拍目のままです。この小さなずれが、音楽を前へ押し出します。これがないと、曲が固く聞こえることがあります。図の点線の枠は、前の小節から伸びている音です。</p>
        <div class="article-highlight-box comping-example">
          <h4>1拍目に？ それとも早めに？</h4>
          <p>小節と小節の境目に耳をすませましょう。早めの変化は、まず1か所だけで練習します。たとえばFの前です。</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">1拍目で変わる</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">早めに変わる</span></button>
          </div>
        </div>
        <h3>6. すき間に弾く</h3>
        <p>誰も歌っていないとき、ピアノが答えられます。3〜5音で十分で、最後の音が次のコードへ導きます。ハ長調なら、<strong>C、D、E、G、A</strong>が4つのコードすべてに合います。有名なリフがある曲なら、自分のフィルより、そのリフを使いましょう。どんなに美しいコードよりも早く、何の曲かが伝わります。</p>
        <div class="article-highlight-box comping-example">
          <h4>4小節目が答える</h4>
          <p>図は、フィルのある小節です。</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">フィルなし</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">フィルつき</span></button>
          </div>
        </div>
        <h3>7. Aメロとサビは、同じではない</h3>
        <p>曲の最初から最後まで、同じ少しのコードが続くことはよくあります。それでも曲は進みます。調節するつまみは4つ。音の数、高さ、大きさ、ベースの動きの多さです。</p>
        <ul class="article-steps-list">
          <li><strong>イントロ：</strong>リフ、または上の音だけ。</li>
          <li><strong>Aメロ：</strong>長いベース、少ない上の音、歌詞のための広い場所。</li>
          <li><strong>サビの前（Bメロ）：</strong>グルーヴが入って、大きくなります。または、1拍だけ静けさを入れます。</li>
          <li><strong>サビ：</strong>左手はオクターブ（手が小さければ1音ずつ）、右手は厚いコード、2拍目と4拍目にアクセント。</li>
          <li><strong>最後のAメロやCメロ：</strong>もう一度、ほとんど何もない状態に。すると最後のサビが生きます。</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Aメロ4小節、サビ4小節</h4>
          <p>どちらも同じコード、同じテンポです。</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Aメロ、続けてサビ</span></button>
          </div>
        </div>
        <h3>8. その曲は、どのタイプ？</h3>
        <p>どの曲も8分音符で揺れるわけではありません。ベースラインとヴォイシングはそのままに、リズムだけを変えましょう。ここに挙げた曲は、弾き方の例です。音の例は、この記事のために作った小さなパターンです。</p>
        <div class="article-highlight-box comping-example">
          <h4>16分音符の分散</h4>
          <p>アデルの「サムワン・ライク・ユー」のように、均等なさざ波が聞こえます。右手は、長いベースの上で、下、上、真ん中、上を交互に弾きます。強くするのは、4つのまとまりの最初の音だけです。</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">16分音符の分散</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>3、3、2</h4>
          <p>コールドプレイの「クロックス」のように、拍とずれながらめぐるパターンです。8分音符8つを3 + 3 + 2に分け、毎回いちばん上の音を強くします。足は、一定の4分音符を刻み続けます。</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">3、3、2</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>8分の6拍子のバラード</h4>
          <p>レナード・コーエンの「ハレルヤ」のように、「1 2 3 4 5 6」と数えて、1と4で揺れられます。ベースは1と4、右手はコードを上がって、また下がります。</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">8分の6拍子のバラード</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>ギターの曲</h4>
          <p>元の演奏が、主にギターの曲です。三和音を伸ばす代わりに、ストロークのパターンを移しましょう。とてもよくあるのは「ダウン、ダウン・アップ、アップ・ダウン・アップ」です。右手は、1、2、2の「と」、3の「と」、4、4の「と」。3拍目にはストロークがないので、左手が埋めます。</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">ギターの曲</span></button>
          </div>
        </div>
        <h3>新しい曲への取り組み方</h3>
        <ol class="article-steps-list">
          <li><strong>聴く：</strong>上のように、サビを3回。ベースがどこで鳴るか、コードが1拍目で変わるか早めに変わるかを、譜面に書き込みます。</li>
          <li><strong>ベース：</strong>ベースラインだけを弾きながら、メロディをハミングします。</li>
          <li><strong>ヴォイシング：</strong>動かさなくてよい音を見つけ、いちばん上の音を書き出します。</li>
          <li><strong>グルーヴ：</strong>2つのコードだけで、ゆっくり繰り返します。弾きながら話せるようになるまで。</li>
          <li><strong>曲：</strong>最後まで通して弾きます。そのあとAメロの音を減らし、リフとフィルは最後に加えます。</li>
        </ol>
        <h3>うまくいかないとき</h3>
        <ul class="article-steps-list">
          <li><strong>一度に多すぎる：</strong>この順に層を減らしましょう。フィル、早めの変化、親指。ベースは残します。</li>
          <li><strong>変わるところでグルーヴがつまずく：</strong>つなぎ目だけを練習します。小節の最後の拍と、次の小節の最初の拍です。</li>
          <li><strong>固く聞こえる：</strong>音量を確かめましょう。響きを支えるのはベースと上の音で、親指はほとんど聞こえないくらいです。</li>
          <li><strong>濁って聞こえる：</strong>ベースが変わるたびにペダルを上げ、すぐに踏み直します。左手の低いところでは、狭い三和音ではなく、1音、5度、オクターブを弾きます。</li>
          <li><strong>歌うと全部くずれる：</strong>両方がいっしょにできるところまで、1つ前の層に戻ります。</li>
          <li><strong>歌う人がいない：</strong>右手のいちばん上でメロディを弾き、拍の上で、その下にコードの音を1つか2つ加えます。間の音は、左手が受け持ちます。</li>
          <li><strong>それでも違って聞こえる：</strong>譜面より、耳を信じましょう。インターネットのコード譜には、ベースの音や短いコードチェンジが書かれていないことがよくあります。</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">ツール：ピアノガイド →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">解説：弾きながら歌う →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">記事：4つのコードの不思議 →</button>
        </div>
      </div>
    `},{"id":"art-earworms","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12a9 9 0 1 1-2.6-6.4\"/><polyline points=\"18.4 2.6 18.4 5.6 15.4 5.6\"/><circle cx=\"10.2\" cy=\"14.8\" r=\"2\"/><path d=\"M12.2 14.8V8.4l3.6 1.2\"/></svg>","badgeClass":"badge-lilac","title":"なぜ曲が頭から離れない？","subtitle":"繰り返し、予想、音楽の記憶が、頭の中でメロディをめぐらせる仕組み","tag":"聴くことと記憶","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">聴くことと記憶</span>
        <h2>脳がひとりでに作るループ</h2>
        <p class="article-lead">
          たまたま数小節聴いただけの曲が、何時間たっても頭の中で回っている。音楽心理学では<strong>不随意的音楽イメージ</strong>、ふだんの言葉では<strong>イヤーワーム（耳の虫）</strong>と呼びます。メロディがこんなふうに残るのは、故障ではありません。<strong>繰り返し</strong>、<strong>予想</strong>、<strong>音楽の記憶</strong>が、ぴったり協力した結果です。
        </p>

        <h3>1. 繰り返し：脳はパターンが大好き</h3>
        <p>
          頭から離れないのは、曲全体であることはほとんどありません。たいていは短い断片、サビのフックや2〜4小節の動機です。このくらいの大きさは作業記憶にすっぽり収まり、楽々と再生されます：
        </p>
        <ul class="article-steps-list">
          <li><strong>短くて歌いやすい形：</strong>覚えやすいメロディは、主に小さな、歌いやすい音程（2度と3度）で動きます。耳は、話し言葉のように自然に線を追います。</li>
          <li><strong>心に残るフックが1つ：</strong>なめらかすぎると先が読め、跳びすぎると覚えにくくなります。いちばん残るのは、落ち着いた順次進行に、特徴のある跳躍やリズムが<em>1つ</em>だけあるメロディです。</li>
          <li><strong>少しだけ変えた繰り返し：</strong>同じ動機がすぐに、少しずれたり、新しい音に着いたりして戻ってくると、なじみがあるのに飽きません。</li>
        </ul>

        <div class="article-highlight-box">
          <h4>聴き比べる：耳に残りやすいのはどちら？</h4>
          <p>どちらも、調とテンポは同じです。1つ目は、繰り返す動機と、上へのはっきりしたフックがあります。2つ目は、繰り返しなしに大きな跳躍でさまよいます：</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ 耳に残るループ（動機＋フック）</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ 対比：繰り返しなし</button>
          </div>
        </div>

        <h3>2. 予想：開いたループの引力</h3>
        <p>
          脳は、音楽をただ受け身で聴いてはいません。いつも一歩先を予想しています。次の拍、音階の次の音、そして何より、「家」の音（<strong>主音</strong>）への和声の解決を待っています。
        </p>
        <ul class="article-steps-list">
          <li><strong>終わっていない考えは残る：</strong>よく知っているフレーズが、ドミナントや導音のような緊張した音で止まると、耳は着地がないことに気づきます。終わっていない仕事の<strong>ツァイガルニク効果</strong>と似ていて、脳は、きれいに解決したアイデアより、開いたままのアイデアを近くに置いておきます。</li>
          <li><strong>戻るように作られている：</strong>多くのポップスのサビや4つのコードのループは、最後の主和音に落ち着きません。最後のコードと弱起の音が、そのまま1小節目へ傾きます。わざと作られた、終わらないループです。</li>
        </ul>

        <div class="article-highlight-box">
          <h4>引力を感じる：開いている？ 落ち着いている？</h4>
          <p>まず開いたほうを聴きましょう。ドミナントの上の導音<strong>B</strong>で止まるので、足りない<strong>C</strong>を、頭がほとんど自分で補ってしまいます。次に、同じフレーズが穏やかに落ち着くところを聴きます：</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ 開いた終わり（先へ引っぱる）</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ 閉じた終わり（落ち着く）</button>
          </div>
        </div>

        <h3>3. 音楽の記憶：頭の中の聴くループ</h3>
        <p>
          スピーカーなしでメロディが頭の中に聞こえるのは、作業記憶の<strong>音韻ループ</strong>のおかげです。電話番号を心の中で繰り返して覚えておくのと同じ、短いメモ帳です。ただし、ここに入るのは、音の高さ、音色、リズムです。
        </p>
        <p>
          このループの中では、聴くことと動くことが強く結びついています。声を出さずに頭の中で歌うだけでも、声、息、拍の運動の領域が働きます。長期記憶に深く刻まれたメロディは、注意が少しゆるんだときに浮かんできます。歯みがき、散歩、シャワー、眠りに落ちるときなどです。
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>ふだんの生活のきっかけ</h5>
            <p>歌詞の中の言葉、足音やウインカーのような似たリズム、なじみのある場所、頭が休んでいる静かなとき。</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>耳の練習に役立つわけ</h5>
            <p>まさにこの内側のループが、<strong>内的聴覚（オーディエーション）</strong>を支えています。音程や階名、メロディを、頭の中だけで聴く力です。曲が頭から離れないのは、音楽の記憶がもうしっかり目を覚ましている証拠です。</p>
          </div>
        </div>

        <h3>4. 離れない曲を練習に変える、そして手放す</h3>
        <p>
          しつこいメロディと戦う代わりに、短い聴音の練習にしてみましょう。フックを作っているのは、どの跳躍？ フレーズは宙ぶらりんで終わる？ それとも主音に落ち着く？ 好奇心をもって聴くだけで、ループがほどけることがよくあります。
        </p>
        <p>
          それでも離れないときは、たいてい4つの簡単な方法が役に立ちます：
        </p>
        <ul class="article-steps-list">
          <li><strong>本当の終わりまで聴く：</strong>脳がずっと求めていた解決を与えましょう。曲がきれいに終わるのを聴くと、開いた予想が閉じることがよくあります。</li>
          <li><strong>作業記憶に別の仕事を：</strong>短い言葉のパズル、音読、暗算などは、同じ内側のループを使うので、メロディをやさしく脇へ押しやります。</li>
          <li><strong>短くて、きちんと終わる曲を：</strong>はっきりした終止のある簡単なメロディが、残った断片を作業記憶の中で上書きしてくれます。</li>
          <li><strong>無理に追い払わない：</strong>メロディを<em>考えないように</em>がんばると、まだあるかどうかを何度も確かめることになり、そのたびにループが始まってしまいます。</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">メロディの図鑑へ →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">記事：音楽の引力 →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">記事：同じ間違いが、なぜ戻ってくる？ →</button>
        </div>
      </div>
    `},{"id":"art-major-mood","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-chords",{size:24}):"","badgeClass":"badge-lilac","title":"長調なのに、なぜ悲しく聞こえる？","subtitle":"4つのコード、3つのバージョン。テンポとメロディで気分はどう変わる？","tag":"長調と気分","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">聴く実験</span>
        <h2>再会？ それとも別れ？</h2>
        <p class="article-lead">駅で、2人が手を振り合っています。電車は着いたところ？ それとも出ていくところ？ 両方のバージョンを聴きましょう。どちらの場面に、どちらが合いますか？</p>

        <div class="article-highlight-box">
          <h3>2回目は、何が変わる？</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · 軽快</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · ゆっくり</button>
          </div>
        </div>

        <p>どちらも<strong>Cメジャー、Fメジャー、Gメジャー、そしてまたCメジャー</strong>です。いちばん上の音も、まったく同じように上がります。でもBでは、新しいコードが来るまでの時間が2.5倍です。上の音をいっしょに歌いましょう。3つ目のコードで、最後の音を待つ感じがしますか？</p>

        <h3>「長調」からわかること</h3>
        <p>C、E、Gを同時に弾くと、Cメジャーの三和音が聞こえます。EはCの長3度上で、この音程が長三和音の印です。明るく、穏やかに、それとも切なく感じるかは、<strong>音がどう動くか</strong>にもよります。</p>

        <div class="article-highlight-box">
          <h3>今度は上の音を追う</h3>
          <p>BとCを比べましょう。どちらも同じくらいゆっくりです。まず片方の線を、次にもう片方をハミングしましょう。</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · 上がる</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · 下がる</button>
          </div>
        </div>

        <p>Bでは、いちばん上の線が1歩ずつ主音へ上がります<strong>（G – A – B – C）</strong>。Cでは下がります<strong>（C – A – G – E）</strong>。ほかの声部はすべて同じです。下がる線は、ため息のように聞こえるかもしれません。ほっとした気持ちが聞こえるかもしれません。</p>
        <p>自分の声でも試しましょう。「またね」を2回言います。1回目は早く、声を上げて。2回目はゆっくり、声を下げて。2回目には、別れの寂しさが少し聞こえるかもしれません。話し方のおなじみの形は、メロディの中にも聞こえるのです。</p>
        <h3>もう一度、駅で</h3>
        <p>Cをもう一度鳴らして、待っていた人がやっと電車から降りてくるところを思い浮かべてください。次に、電車が出ていくところを思い浮かべながら、同じバージョンを聴きます。違って感じますか？ 頭の中の物語も、感じ方を変えます。</p>
        <p><strong>次に曲を聴くときは、</strong>まず気分を言葉にしてみましょう。それからテンポに耳をすませ、メロディをいっしょに歌います。最後のコードがメジャーかマイナーかを確かめるのは、そのあとです。そうすれば、別れの歌が長調でも、2つの問いを分けて考えられます。</p>
      </div>
    `},{"id":"art-missing-fundamental","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"そこにない音","subtitle":"Lauschebärがいちばん低い音を取り去ると、何が聞こえる？","tag":"心理音響","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">聴く実験</span>
        <h2>同じ音をハミングし続けられる？</h2>
        <p class="article-lead">Lauschebärが、5つの純音を混ぜて1つの響きを作りました。2回目は、いちばん低い音を抜きます。ほどよい音量で聴きましょう。ヘッドホンもおすすめです。</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>まず聴いて、それからハミング</h3>
          <p>響き1を鳴らして、耳に残った音をハミングしましょう。次に響き2を鳴らします。もっと高い音をハミングしたくなりますか？</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ 響き1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ 響き2</button>
          </div>
        </div>

        <p>2つ目の響きは、細く、または明るく聞こえるかもしれません。それでも同じ高さでハミングし続けられます。そのとき、主に変わったのは<strong>音色</strong>です。高い音がばらばらに聞こえるなら、低い音だけを聴いてから、もう一度比べてみましょう。</p>

        <h3>足りないのは、どの音？</h3>
        <p>響き1のいちばん低い音は、1秒に220回振動します。これが<strong>基音</strong>で、220 HzのA（ラ）です。その上に、440、660、880、1100 Hzの4つの<strong>倍音</strong>があります。響き2では、その4つだけが鳴ります。</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>響き2を分解する</h3>
          <p>まず、足りない音を聴きましょう。次に、4つの倍音が1つずつだと、どれだけ高く聞こえるかに注目します。4つがいっしょに鳴ると、低いAがまた聞こえてきますか？</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ 220 Hzだけ</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ 倍音を1つずつ</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ 倍音をいっしょに</button>
          </div>
        </div>

        <h3>低いAは、どこから来る？</h3>
        <p>縁に赤い点の付いた、4つの車輪を思い浮かべてください。どの点も、いちばん上から始まります。1つ目の車輪が2回まわると、ほかの車輪はちょうど3回、4回、5回まわります。そこで、すべての点がまた上にそろいます。</p>
        <p>4つの倍音は、足りない基音の2倍、3倍、4倍、5倍の速さで振動します。合わさった形は、<strong>1秒に220回</strong>繰り返します。だから、その周波数のサイン波が鳴っていなくても、耳は220 Hzの高さを聴き取れます。これを<strong>ミッシング・ファンダメンタル（失われた基音）</strong>と呼びます。</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>今度も、Aは低いまま？</h3>
          <p>響き2と響き3を比べましょう。鳴っているいちばん低い音は、どちらも440 Hzです。棒の下の数字は、周波数（ヘルツ）です。点線は、足りない音を示します。</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ 響き2 · 4つの倍音 <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ 響き3 · 440と880 Hzだけ <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>660と1100 Hzを取ると、残る車輪は2つだけです。1つが1回まわる間に、もう1つは2回まわります。2つの点は、半分の時間でまた上にそろいます。今度は、形が1秒に440回繰り返します。前に低いAが聞こえていたなら、高さが<strong>1オクターブ上</strong>へ跳ぶかもしれません。</p>
        <h3>スマートフォンのスピーカーから、低音？</h3>
        <p>小さなスピーカーで、気づいたことがあるかもしれません。ベースラインのいちばん低い音はほとんど出ないのに、いっしょにハミングできます。ベースがどこへ進むかは、多くの場合、倍音が教えてくれます。</p>
      </div>
    `},{"id":"art-song-intervals","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"曲の中だと、なぜ音程がわからない？","subtitle":"メロディの中の長3度を見つけて、足りない音を歌う","tag":"曲の中の音程","render":() => `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">聴く実験</span>
        <h2>跳躍はどこ？</h2>
        <p class="article-lead">2つの音を聴いて、少し考えれば答えられる。でも曲の中では、考えている間に、メロディがもう3つ先の音へ進んでいます。その場所を見つけ直す方法を、いくつか試してみましょう。</p>

        <div class="article-highlight-box">
          <h3>まず単独で、次にフレーズの中で</h3>
          <p>フルートの2つの音を聴いて、ハミングで返しましょう。Cから上のEまでは、半音4つ分、<strong>長3度</strong>です。次に、ピアノつきのメロディを鳴らします。フルートが同じ跳躍をしたら、指を上げましょう。</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ CとEだけ</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ フルートとピアノ</button>
          </div>
        </div>

        <h3>何が難しくしている？</h3>
        <p>練習では、比べる2つの音が、はじめからわかっています。曲の中では、まず<strong>1つの声部を追い</strong>、その中で<strong>隣り合う2つの音を選ぶ</strong>必要があります。低いピアノの音からフルートへ移ると、まったく違う音程になってしまいます。</p>
        <p>リズムも関係します。1つ目の例では、Cをハミングする時間がありました。メロディでは、Cのわずか4分の1秒あとにEが来ます。その長いEが、ずっと目立ちます。そこが手がかりになります。</p>

        <div class="article-highlight-box">
          <h3>長い音から、1つ前へ戻る</h3>
          <p>ピアノなしのフルートを聴きましょう。真ん中の長いEを、いっしょに歌います。もう一度聴いて、そのすぐ前の短い音も加えましょう。</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ フルートだけ</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">E</span><span data-pitch="D">D</span><span class="target" data-pitch="C">C</span><span class="target" data-pitch="E">E</span><span data-pitch="F">F</span><span data-pitch="D">D</span><span data-pitch="C">C</span>
          </div>
          <p>フルートはE – D – <strong>C – E</strong> – F – D – Cと吹いています。3番目と4番目の音が、探していた長3度です。</p>
        </div>

        <h3>次の音が、もう聞こえる？</h3>
        <p>今度は、フルートがCのあとで止まります。次の音を思い浮かべて、「ルー」で歌いましょう。それからフレーズ全体を鳴らし、ピアノに合わせていっしょに歌います。</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ Cまで</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ ピアノつきで確かめる</button>
        </div>

        <h3>知っている曲は、どう役立つ？</h3>
        <p>知っている曲の出だしは、3度の名前を思い出す助けになります。でも、リズムや続きの音も同じときだけ、跳躍に気づくのかもしれません。跳躍する2音だけを歌ってみましょう。2つ目で止めます。早く、ゆっくり、そして違う音から始めてみます。</p>

        <div class="article-highlight-box">
          <h3>新しい始まりの音で、聴くテスト</h3>
          <p>どちらのメロディも、GとFで始まります。<strong>2番目の音から3番目の音</strong>への跳躍に耳をすませましょう。フルートがFから長3度上がるのは、どちらのメロディですか？</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ メロディA</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ メロディB</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>聴くテストの答え</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>メロディBです。</strong>FからAまでは、CからEまでと同じ、半音4つ分です。メロディAでは、フルートがFからA♭へ、半音3つ分だけ上がります。これは短3度です。両方の例でFを歌い、次の音までどれだけ上がるかを感じましょう。</p>
            </div>
          </details>
        </div>

        <h3>次の曲で試してみる</h3>
        <p>サビの中の長い音を見つけます。数秒戻って、その1つ前の音だけを歌い、続けて長い音を歌います。歌詞なしで、「ルー」で2つの音を繰り返しましょう。これで、曲が自分だけの音程の練習になりました。</p>
      </div>
    `},{"id":"art-downbeat","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-rhythm",{size:24}):"","badgeClass":"badge-sage","title":"1拍目はどこ？","subtitle":"グルーヴの途中から入って、1拍目を見つける","tag":"拍と拍子","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">聴く実験</span>
        <h2>足はもう動いている。いつ「1」と言う？</h2>
        <p class="article-lead">ラジオをつけると、バンドはもう演奏中。数秒で、足が拍を取り始めます。では、ちょうどいいところで「1」と言ってみましょう。新しい小節の始まりは、何でわかりますか？</p>
        <div class="article-highlight-box">
          <h3>小節の途中から入る</h3>
          <p>ハイハットの明るく均等な音に合わせて、足で拍を取ります。足は動かし続けて、1拍目だと思うところだけ、手で叩きましょう。足が4回動くごとに、手は1回です。</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>グルーヴA</span><span class="demo-action">再生</span></button>
          <p>この例は、1拍目、2拍目、3拍目、4拍目のどこから始まっていますか？ 答えを見る前に、もう一度聴いてもかまいません。</p>
        </div>

        <h3>それぞれの楽器が教えてくれること</h3>
        <p>ここでは<strong>ハイハット</strong>が拍を示します。間隔はどれも同じです。<strong>4/4拍子</strong>では、この拍を4つずつまとめます。まとまりの最初の拍が、1拍目です。</p>
        <p><strong>スネア</strong>は、鋭い手拍子のように聞こえます。このグルーヴでは、2拍目と4拍目に来ます。鳴るたびに、「2」と「4」を交互に言いましょう。入れ替えても、スネアには合ってしまいます。</p>
        <p>次に、低い<strong>キックドラム</strong>を聴きましょう。1回だけの音と、続けて2回の音が交互に来ます。ピアノと同時に鳴るのは、どちらですか？</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>グルーヴAを確かめて、いっしょに数える</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>始まりは<strong>2拍目</strong>です。「2 – 3と – 4 – <strong>1</strong>」と数えましょう。低い音の2回目は、「と」に来ます。足は落ち着いて動かし続けます。4回目の足で、ピアノと1回だけのキックが重なります。</p>
            <p>今度は、1拍目ごとに、明るい木の音が鳴ります。数字は、小節のどこにいるかを示します。</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>グルーヴAを数える</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">再生</span></button>
          </div>
        </details>

        <h3>1拍目は、いちばん大きくないといけない？</h3>
        <p>いいえ。1拍目とは、小節の中の場所のことです。そこで静かに弾いても、休んでもかまいません。声に出して「1、2、3、4」と数えましょう。次は「1」を心の中で言い、「2」からまた声に出します。聞こえない拍の場所は、足が覚えていてくれます。</p>

        <div class="article-highlight-box">
          <h3>1拍目にキックがないときは？</h3>
          <p>2つ目の例は、違うところから始まります。キックドラムは、続けて2回の音だけになりました。もう一度、1拍目を手で叩きましょう。何拍目から始まっていますか？</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>グルーヴB</span><span class="demo-action">再生</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>グルーヴBを確かめて、いっしょに数える</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>続けて2回の音が、<strong>3拍目</strong>を教えてくれます。「3と – 4 – <strong>1</strong>」と数えましょう。3回目の足で、ピアノが入ります。キックは鳴りませんが、そこが新しい小節の始まりです。</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>グルーヴBを数える</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">再生</span></button>
          </div>
        </details>

        <h3>次の曲で試してみる</h3>
        <p>まず、数えずに拍を取ります。ベースのパターンが始めに戻るところや、コードが変わるところに耳をすませましょう。そこを1として、何小節か数え続けます。次にめぐってきたときも、合っていますか？ 一定の拍だけのときは、いくつもの数え方が合うことがあります。そのときは、ほかの楽器が入ってくるのを待ちましょう。</p>
      </div>
    `},{"id":"art-finding-key","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-sage","title":"耳で調を見つけるには？","subtitle":"「家」の音をハミングして、長調と短調を聴き分ける","tag":"調を見つける","render":() => `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">聴く実験</span>
        <h2>この旋律、どう終わらせる？</h2>
        <p class="article-lead">フルートとピアノは、終わりの直前で止まります。気持ちよく終わる音を、ハミングしてみましょう。音の名前は、このあとでわかります。</p>

        <div class="article-highlight-box">
          <h3>自分の音と合わせる</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ 終わりのない旋律</button>
          </div>
          <p>ハミングを続けながら、この音を1つずつ鳴らしましょう。自分の音と同じなのは、どれですか？ 1オクターブ高くても低くてもかまいません。</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ D</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ E</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>どの音が「家」に感じる？</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>フルートはEで止まります。そのEをハミングし続けていましたか？ 全音1つ下がって、<strong>D</strong>にしてみましょう。着いた瞬間、ピアノの緊張がほどけるのを聴いてください。Dは<strong>主音</strong>、この調の「家」の音です。</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ 終わりを確かめる</button>
            </div>
          </details>
        </div>

        <h3>メジャーかマイナーか</h3>
        <p>2つの終わり方で、同じ「家」の音をハミングしましょう。フルートは、どちらもDに着きます。最後のコードの、いちばん高いピアノの音に注目してください。</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ ニ長調</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ ニ短調</button>
        </div>
        <p>F♯は、始まりにもう聞こえます。<strong>ニ長調</strong>の終わりでは、それが戻ってきます。2つ目の終わりでは、このF♯だけが半音下がってFになります。Dの上の長3度が、短3度に変わるのです。最後のコードの色は変わりますが、ハミングしている音は同じです。</p>

        <div class="article-highlight-box">
          <h3>今度は手がかりなしで</h3>
          <p>フルートはEから始まります。最後はどこに着きたいですか？ 終わりの音をハミングして、楽器で探しましょう。最初のピアノのコードを、もう一度聴きます。メジャーですか、マイナーですか？</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ 2つ目の旋律</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>調の答えを見る</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>フルートの最後の音G♯から、半音上がって<strong>A</strong>へ。ピアノは最初のコードに戻ります。A、C、Eは<strong>イ短調</strong>です。イ長調なら、CがC♯になります。</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Aでいっしょにハミング</button>
            </div>
          </details>
        </div>

        <h3>曲で試してみる</h3>
        <p>サビの1行が終わる直前で止めます。その行を終わらせたい音をハミングして、ピアノで1つずつ鍵盤を試して見つけましょう。絶対音感はいりません。その音の上にメジャーとマイナーの三和音を作り、サビが落ち着くところと、それぞれ比べてみましょう。</p>
        <p>曲の別の場所でも試しましょう。メロディは、第3音や第5音で終わることもあります。使われている音をすべて並べても、まだ決められないことがあります。ハ長調とイ短調（自然短音階）は、同じ7つの音だからです。大切なのは、何度も帰りたくなるのがCかAかです。</p>
        <p>どちらもありそう？ コードのループには、答えを開いたままにするものもあります。Aメロとサビで「家」に感じる音が違うなら、転調しているのかもしれません。</p>
      </div>`},{"id":"art-hearing-the-band","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"なぜメロディしか聞こえない？","subtitle":"バンド全体の演奏から、ベース、ドラム、ピアノを聴き取る","tag":"的をしぼって聴く","render":() => `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">聴く実験</span>
        <h2>最初に口ずさむのは、何？</h2>
        <p class="article-lead">バンドの演奏を、1回鳴らしましょう。静かになったら、最初に耳に残ったものを、ハミングするか叩いてみます。</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>バンド全体</span><span class="demo-action">再生</span></button>
        <p>だんだん低くなる、4つの高い音でしたか？ それならストリングスを追っていました。ピアノのすばやい音や、キックドラムの低い音が耳に残ったかもしれません。</p>

        <h3>たくさんの声の中の、1つの声</h3>
        <p>友だちと、にぎやかなテーブルに座っているところを思い浮かべてください。みんなが同時に話しています。そのとき、自分の名前が聞こえると、急に、いちばん端の会話も追えるようになります。</p>
        <p>音楽でも、注意を移すことができます。音色が同じで、同じ高さか、小さな歩みで動く音は、1本の線として聞こえやすくなります。頭の中でいっしょに歌い始めると、その線についていきやすくなります。</p>
        <p>では、ベースはどう見つける？ 耳に目印をあげましょう。Lauschebärが、ほかの楽器に少しの間休んでもらいます。</p>

        <div class="article-highlight-box">
          <h3>まずソロで、次にみんなで</h3>
          <p>楽器を1つ選びましょう。2小節のあと、もう一度始まって、ほかの楽器も加わります。自分の声部についていきましょう。スマートフォンのスピーカーより、ヘッドホンのほうがベースを聴き取りやすくなります。</p>
          <p><strong>ベース</strong> · 4つの低い音をいっしょにハミングしましょう。最後の音は、どちらへ跳びますか？</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>ベース、次にバンド</span><span class="demo-action">再生</span></button>
          <p><strong>ドラム</strong> · 低い音で膝を叩き、明るい音で手を叩きましょう。バンドが加わっても、交互に続けられますか？</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>ドラム、次にバンド</span><span class="demo-action">再生</span></button>
          <p><strong>ピアノ</strong> · 最初の4つの音に合わせて、指を机の上で歩かせましょう。次のまとまりが、また低いところから始まるのが聞こえますか？</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>ピアノ、次にバンド</span><span class="demo-action">再生</span></button>
        </div>

        <h3>今度は、目印なしで</h3>
        <p>はじめに聴いたのと同じミックスです。最後までベースを追いましょう。ベースとストリングスは、最後の音で同じ方向へ動きますか？</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>もう一度バンドを聴く</span><span class="demo-action">再生</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>最後の2つの音を比べる</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>ベースは<strong>上へ</strong>跳びます。少しあとに、ストリングスがもう1歩<strong>下へ</strong>進みます。例を2回鳴らして、それぞれの動きを、1つずつ手で空中に描いてみましょう。</p>
          </div>
        </details>

        <h3>好きな曲で試してみる</h3>
        <p>いっしょに歌えるサビを選びます。1回目は、ベースのリズムだけを叩きます。2回目は、いっしょに歌います。自分が長い音を伸ばしている間、ベースがおもしろい動きをするのはどこですか？</p>
        <p>方向も、楽器を聴き取る助けになります。<strong>ステレオ音場と定位</strong>の練習では、ヘッドホンで、楽器が左右のどこにあるかを聴き分けます。</p>
      </div>`},{"id":"art-shepard","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"終わらない音階","subtitle":"シェパード・トーンを聴いて、3つの声が終わりのない階段を作る仕組みを見つける","tag":"音の錯覚","render":() => `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">聴く実験</span>
        <h2>この音階は、どこまで上がる？</h2>
        <p class="article-lead">Lauschebärが、音で階段を作りました。目を閉じて、1段ごとに手を少しずつ動かしましょう。最後の音が消えるとき、手はどこにありますか？</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>音の階段</span><span class="demo-action">再生</span></button>
        <p>最後の音は、最初の音よりどのくらい高く聞こえますか？ 予想してみましょう。小さな1歩？ 1オクターブ？ それとも何オクターブも？</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>最初と最後の音だけ</span><span class="demo-action">再生</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>どこまで来た？</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>始めの場所に戻っています。半音を12回上がると、始まりとまったく同じ響きになります。この例では、3周しました。手がずっと上にあるなら、錯覚は大成功です。</p>
          </div>
        </details>

        <h3>次の1段は、誰が上がる？</h3>
        <p>同じメロディを歌う3人を思い浮かべてください。1人は低く、2人目は1オクターブ上、3人目はさらに1オクターブ上で歌います。3人いっしょに、半音ずつ上がっていきます。</p>
        <p>いちばん高い声が、だんだん小さくなります。同時に、下から静かな声がはっきり聞こえてきます。響き全体は同じ音域にとどまっているのに、上がっていくように聞こえます。この錯覚を<strong>シェパード・トーン（無限音階）</strong>と呼びます。</p>

        <div class="article-highlight-box">
          <h3>3つの層を聴く</h3>
          <p>Lauschebärは、声の代わりに純粋なサイン波を使います。どの棒も、1周の中の1つの響きを表します。高さは、混ぜたときのその層の大きさです。上から始めましょう。</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>高い層</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">再生</span></button>
          <p>音は、ほとんど気づかないうちに、上がりながら消えていきます。どこで聞こえなくなりますか？</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>低い層</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">再生</span></button>
          <p>こちらは静けさの中から始まります。低い音が、少しずつ前に出てくるのが聞こえますか？</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>真ん中の層</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">再生</span></button>
          <p>この声は、途中の真ん中でいちばん強くなります。ほかの2つをつなぎます。</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>1周をいっしょに</span><span class="demo-action">再生</span></button>
          <p>終わりでは、低い声が、始まりの真ん中の声と同じ高さ、同じ大きさになります。真ん中の声は、高い声の場所に来ています。これで、次の1周を始められます。</p>
        </div>

        <h3>下りもできる？</h3>
        <p>階段を逆さまにしましょう。下り続けるには、今度はどちらの端が消えればいいでしょう？</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>階段を下りる</span><span class="demo-action">再生</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>方向を確かめる</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>今度は、いちばん低い声が消えていきます。上から、新しい声が入ってきます。入れ替わりに気づいたら、次は、隣り合う響きの間の幅だけを聴いてみましょう。</p>
          </div>
        </details>

        <h3>次に音楽を聴くときに</h3>
        <p>サビへ向かって長く上がっていくところで、ベースに耳をすませましょう。メロディといっしょに上がりますか？ 同じ音にとどまりますか？ それとも、途中でまた低いところから始まりますか？ その場面を2回鳴らして、毎回違う声を追いましょう。</p>
        <p>周波数の練習では、1つずつのサイン波で、低音、中音、高音の聴き分けを練習できます。</p>
      </div>`},{"id":"art-matching-pitch","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("type-mic",{size:24}):"","badgeClass":"badge-sage","title":"聴こえているのに、なぜ歌うとずれる？","subtitle":"音を頭の中に保って、マイクなしでハミングで返す","tag":"音の高さを合わせる","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">聴く実験</span>
        <h2>静かになっても、その音はまだ聞こえる？</h2>
        <p class="article-lead">楽にハミングできる音を選びましょう。音が消えるまで待ちます。頭の中でもう一度鳴らしてから、「ンー」とハミングします。この実験にマイクはいりません。</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ 低い音</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ 真ん中の音</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ 高い音</button>
        </div>
        <p>ハミングを続けながら、同じボタンをもう一度タップします。声は、音より上ですか、下ですか、ぴったりですか？ わからないときは、ハミングしながら少し上へ滑らせてみましょう。差が広がるなら、下へ滑らせます。</p>

        <div class="article-highlight-box">
          <h3>2つ目の音は、高い？ 低い？</h3>
          <p>2つの組を聴いて、それぞれどちらへ動くかを決めましょう。まずは聴くだけです。次に、もう一度鳴らして、2つ目の音だけをハミングで返します。</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ 2つの音 A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ 2つの音 B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>2つの組は、どこに着く？</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>A</strong>は上がり、<strong>B</strong>は下がります。でも、着くのは同じ音です。Aの2つ目の音をハミングしたまま、Bを鳴らしましょう。1つ目の音は、声より上に聞こえます。高さを保てていれば、2つ目の音はぴったり重なります。</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ 目標の音を確かめる</button>
            </div>
          </details>
        </div>

        <h3>聴き分けられるのに、すぐに歌えないのはなぜ？</h3>
        <p>「高い」と答えるには、2つの音を<strong>比べる</strong>だけで足ります。歌って返すには、静けさの中で高さを<strong>思い浮かべる</strong>必要もあります。そして声は、最初の「ンー」から、ちょうどその高さで<strong>始まらなければ</strong>なりません。低すぎたとすぐにわかっても、合わせるまでに少し時間がかかるのは、そのためです。</p>
        <p>もう一度やってみましょう。今度は、音が鳴っている間からいっしょにハミングします。少しだけ止めて、静けさの中でまた入ります。楽にできるようになったら、始める前に、もう一息長く待ちましょう。</p>

        <h3>少しだけ高い？ それとも1オクターブ上？</h3>
        <p>どちらの例も、さっきの低い音から始まります。それぞれ、声をどのくらい上げればいいでしょう？</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ 小さな差</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ 1オクターブ</button>
        </div>
        <p>1つ目の例では、2つ目の音は、半音より少ない差で高くなっています。少し直すだけで足ります。2つ目の例では、どちらも<strong>D</strong>です。高いDは、2倍の速さで振動します。2つの音はとてもよく溶け合うので、1オクターブ上で歌っていても、はじめは気づかないかもしれません。</p>
        <p>低いDが低すぎるなら、高いDを目標にしましょう。楽な音域で、小さな上下の直しに集中できます。</p>

        <h3>サビの出だしに合わせて</h3>
        <p>知っている曲のサビの出だしを鳴らして、最初の音のすぐあとで止めます。数秒戻って、歌が始まる前に、その音を小さくハミングします。もう一度、今度は最初の言葉からすぐに歌うと、どこに着きますか？</p>
        <p>マイクで確かめたいときは、<strong>音階の音を歌う</strong>の練習を試してみましょう。</p>
      </div>`},{"id":"art-kodaly-method","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-lilac","title":"コダーイ・メソッド","subtitle":"歌声・階名・ハンドサインで育てる「頭の中で聴く力」","tag":"指導法","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">音楽教育とソルフェージュ</span>
        <h2>音楽はすべての人のもの — 自分の声から始める耳づくり</h2>
        <p class="article-lead">
          <em>「音楽はすべての人のもの」</em>——この言葉は、ハンガリーの作曲家・音楽教育家<strong>ゾルターン・コダーイ（Zoltán Kodály）</strong>（1882–1967）の生涯の信念を表しています。彼の指導法は、楽器や難しい理論の規則からではなく、誰もがすでに持っている楽器、すなわち<strong>自分の声</strong>から始まります。まず歌って聴き、そのあとで名前をつけ、読む——こうして<strong>内なる聴覚（頭の中で音を鳴らす力）</strong>が育ちます。
        </p>

        <div class="article-highlight-box">
          <h3>聴く実験：ソ–ミの呼びかけから全音階へ</h3>
          <p>
            コダーイ法は、12の半音すべてから始めるわけではありません。出発点は、世界中の子どもの歌に現れる最も自然な音程、下行する短3度<strong>ソ–ミ</strong>（英語のコダーイ表記では So–Mi、Lauscherの練習では<strong>ソ–ミ</strong>）——まるで<em>「カッコー！」</em>と遊びで呼び合うような響きです。次に<strong>ラ</strong>が加わり、続いて<strong>ド</strong>と<strong>レ</strong>が入ると、半音のない<strong>ペンタトニック（五音音階）</strong>が完成します。この5つの音が無理なく体に染みこんでから、半音の引力をもつ<strong>ファ</strong>と<strong>ティ</strong>（日本ではシ）が登場します。
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ ソ–ミ（短3度）</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ ソ–ラ–ソ–ミ</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ ペンタトニック（ド–レ–ミ–ソ–ラ）</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ ファとティを加える（長音階）</button>
          </div>
          <p>
            まず<strong>ソ–ミ</strong>を小さな声でハミングしてみましょう。次に、ペンタトニックがどれほど開けて落ち着いた響きに聞こえるか、そして4つ目の例で<strong>ファ</strong>と<strong>ティ</strong>が加わると、ミとドへ向かう強い引力が一気に生まれるのを聴き取ってみましょう。
          </p>
        </div>

        <h3>響き合う4つの道具</h3>
        <p>
          コダーイは指導法の部品をすべてゼロから発明したわけではありません。ハンガリーの教師や仲間たちとともに、ヨーロッパ各地の実践で確かめられたアイデアを集め、最初のわらべうたから楽譜をすらすら歌う視唱までを一本の道にまとめました。
        </p>

        <h3>1. 移動ド唱法（ド–レ–ミ–ファ–ソ–ラ–ティ）</h3>
        <p>
          ルーツは<em>グイード・ダレッツォ</em>からイギリスの<em>トニック・ソルファ</em>（サラ・グローヴァーとジョン・カーウェン）にさかのぼります。移動ドでは、曲がハ長調でもヘ長調でも変ホ長調でも、長調の主音はいつでも<strong>ド</strong>です。ばらばらの絶対音名ではなく、調の中での音それぞれの<strong>役割</strong>を耳が覚えます。
        </p>
        <div class="article-highlight-box">
          <h4>聴き比べ：調が違っても、階名は同じ</h4>
          <p>
            2つの例はまったく同じ動機<strong>ド–ミ–ソ–ラ–ソ–ミ–ド</strong>を鳴らします——最初はCをドとして、次はFをドとして。音名（文字）ではなく、音度の感覚に注目して聴いてみましょう：
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ ハ長調の動機（ド = C）</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ ヘ長調の動機（ド = F）</button>
          </div>
        </div>
        <p>
          <strong>短調はどうなるでしょう？</strong> ハンガリーのコダーイ教育では、平行調の短調は<strong>ラ</strong>から始まります（<em>ラ–ティ–ド–レ–ミ–ファ–ソ</em>。日本の学校では第7音をシと呼びます）。そのため、平行する長調と短調で同じ階名をそのまま使えます。Lauscherでは、英語とドイツ語の階名は標準で<strong>ド基準の短調</strong>（♭3・♭6・♭7を含む<em>Do–Re–Me–Fa–Sol–Le–Te</em>）を使いますが、日本語・韓国語・ハンガリー語では<strong>ラ基準の短調</strong>を採用しています。どちらの道も、同じ機能的な耳を育てます。
        </p>

        <h3>2. カーウェンのハンドサイン</h3>
        <p>
          19世紀にジョン・カーウェンが考案し、コダーイ教育によって世界中に広まったハンドサインは、それぞれの階名に固有の手の形と体の前の高さを結びつけます。音の向かう先を目と体で感じ取れるのが特徴です——<strong>ファ</strong>では親指が下のミを指し、<strong>ティ</strong>では人差し指が上の高いドを指します。
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">ド</span>
            <span class="nns-legend-desc">お腹の高さで握りこぶし — 穏やかなよりどころ</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">レ</span>
            <span class="nns-legend-desc">平らな手を斜め上へ — 軽い上昇感</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">ミ</span>
            <span class="nns-legend-desc">水平な平手 — 温かく落ち着いた響き</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">ファ</span>
            <span class="nns-legend-desc">親指を下に向ける — ミへ引かれる感覚</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">ソ</span>
            <span class="nns-legend-desc">手のひらを体側へ — 開けて明るい響き</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">ラ</span>
            <span class="nns-legend-desc">力を抜いて丸めた手 — やわらかく浮かぶ</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">ティ</span>
            <span class="nns-legend-desc">人差し指を上に向ける — 高いドへ導く（日本ではシ）</span>
          </div>
        </div>

        <h3>3. リズム言葉（Ta、Ti-ti、Tiri-tiri）</h3>
        <p>
          フランスのエメ・パリスとエミール・シュヴェの方法をもとにしたリズム言葉を使うと、分数の計算をする前にリズムを声に出して感じ取れます。音の長さごとに口の感覚があり、ハンガリーの音楽教室では4分音符を<em>tá</em>、2分音符を伸ばして<em>ta-a</em>と発音し、休符は小さな<em>「シッ」</em>や静かに手を開く動きで感じます（日本のタン・タタ・タカタカに相当します）。
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — 4分音符（1拍）</strong>
              <span>拍のちょうど真上に乗る、落ち着いた一歩。</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta（4分音符）</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — 8分音符2つ（1拍に2つ）</strong>
              <span>1拍の中にきびきびと均等に入る2つの音節。</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti（8分音符）</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — 16分音符4つ（1拍に4つ）</strong>
              <span>1つの拍を均等に4つに分ける軽快な音節。</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri（16分音符）</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>組み合わせパターン：Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>一定の拍に合わせて、リズム言葉を2回声に出して唱えてみましょう。</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ パターンを再生</button>
          </div>
        </div>

        <h3>4. 体験が先、記譜はあと</h3>
        <p>
          コダーイの指導法の中核には、次の3つの明確な段階があります：
        </p>
        <ul class="article-steps-list">
          <li><strong>準備（Prepare）：</strong>名前を知るずっと前に、やさしい歌の中で新しい音のしくみを歌い、手拍子し、聴き慣れます。</li>
          <li><strong>意識化（Present）：</strong>耳がその響きをすでに知っている段階で、名前、ハンドサイン、楽譜の記号と結びつけます。</li>
          <li><strong>練習と応用（Practice）：</strong>新しいメロディの中でその型を見分け、読み、歌います——五線譜に入る前の橋渡しとして、<strong>棒記譜法</strong>（リズムの符尾の下に階名の頭文字<code>d r m s l</code>だけを記す方法）がよく使われます。</li>
        </ul>

        <h3>民謡と究極の目的：内なる聴覚</h3>
        <p>
          コダーイは<strong>バルトーク・ベーラ（Béla Bartók）</strong>とともに何千もの民謡を収集しました。何世代にもわたって歌い継がれた素朴なメロディこそ音楽の「母語」であり、合唱、芸術音楽、和声へと自然に進む最良の土台だと考えたのです。伴奏なしの二部合唱の練習は、ピアノに頼らずに澄んだ音程を保つ力も育てます。
        </p>
        <p>
          すべての積み重ねが目指すのは、ただひとつ<strong>内なる聴覚</strong>です。楽譜を見れば頭の中に音楽が鳴り、音楽を聴けば音度やリズムがすぐに浮かび上がる力です。
        </p>

        <h3>Lauscherでコダーイの考え方を活かすには</h3>
        <ul class="article-steps-list">
          <li><strong>階名（ドレミ）と音階の音を歌う：</strong>答えをタップする前に、聴こえた音をまず小声で階名（ドレミ）にして歌い返してみましょう。</li>
          <li><strong>コダーイ音節のリズムの輪：</strong>リファレンスの<strong>リズムと拍子</strong>を開き、<strong>リズムの輪</strong>の表示を<strong>Kodály</strong>に切り替えて、一定の拍に合わせて<em>Ta</em>や<em>Ti-ti</em>など9つの形すべてを声に出してみましょう。</li>
          <li><strong>短いフレーズをひとまとまりで歌う：</strong>メロディやリズムの練習では、小さなまとまりを全体として捉え、入力する前に頭の中で歌ったり手拍子したりしてみましょう。</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">階名と音度のリファレンスへ →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">リズムの輪（コダーイ音節）へ →</button>
        </div>
      </div>
    `}];
const PHYSICS_WAVE_EXPLANATIONS_JA = {"2,1":"<strong>オクターブ（2 : 1）：</strong>根音の長い緑の波2つに、<strong>半分の長さのオレンジの波4つ</strong>がぴったり収まります。3段目では、破線のところで毎回まったく同じ形が繰り返されます。だからオクターブは、ほとんど1つの音に溶け合うのです。","3,2":"<strong>完全5度（3 : 2）：</strong>根音が長い緑の波を2つ描く間に、上の音はちょうど<strong>オレンジの波を3つ</strong>描きます。2回の振動ごとに、またぴったりそろいます。安定し、開けて、力に満ちた響きです。","4,3":"<strong>完全4度（4 : 3）：</strong>緑の波3つとオレンジの波4つがきれいにそろい、そこから全体の形がまた始まります。","5,4":"<strong>長3度（5 : 4）：</strong>緑の波4つとオレンジの波5つが出会います。3段目には、なめらかにうねる波が描かれます。長三和音の温かい響きの正体です。","6,5":"<strong>短3度（6 : 5）：</strong>緑の波5つに対してオレンジの波6つ。長3度より少し細かく重なり、短調の情感のある色合いを生みます。","5,3":"<strong>長6度（5 : 3）：</strong>比は1.67 : 1、短3度の転回です。広く、歌うようで、落ち着いた響きです。","45,32":"<strong>トライトーン（45 : 32）：</strong>オレンジの波の山は、緑の波となかなかそろいません。3段目の波が、緊張でとがり、落ち着かなくなる様子を見てみましょう！","16,15":"<strong>短2度（16 : 15）：</strong>2つの波はほとんど同じ速さなので、ゆっくりとそろったりずれたりします。3段目の波が太くなったり細くなったりするのが、うなりです。"};
const PHYSICS_OVERTONES_JA = [{"num":1,"note":"C2","ratio":"1倍 · 基音","freq":65.41,"special":false},{"num":2,"note":"C3","ratio":"2倍 · オクターブ","freq":130.82,"special":false},{"num":3,"note":"G3","ratio":"3倍 · 完全5度","freq":196.23,"special":false},{"num":4,"note":"C4","ratio":"4倍 · 2オクターブ","freq":261.64,"special":false},{"num":5,"note":"E4","ratio":"5倍 · 長3度","freq":327.05,"special":false},{"num":6,"note":"G4","ratio":"6倍 · 完全5度","freq":392.46,"special":false},{"num":7,"note":"~Bb4*","ratio":"7倍 · 自然7度","freq":457.87,"special":true},{"num":8,"note":"C5","ratio":"8倍 · 3オクターブ","freq":523.28,"special":false},{"num":9,"note":"D5","ratio":"9倍 · 長2度","freq":588.69,"special":false},{"num":10,"note":"E5","ratio":"10倍 · 長3度","freq":654.1,"special":false},{"num":11,"note":"~F5/F#*","ratio":"11倍 · アルプホルンのファ","freq":719.51,"special":true},{"num":12,"note":"G5","ratio":"12倍 · 完全5度","freq":784.92,"special":false}];
const CATEGORY_HELP_GUIDES_JA = {"cadence":{"tagClass":"tag-sage","tag":"仕組み • カデンツ","title":"カデンツの練習の仕組み","lead":"コードを1つだけ当てるのではなく、流れの中で4小節の進行を聴き、<strong>長調</strong>と<strong>短調</strong>の両方で、「？」に入る和音の働きを聴き取ります。終止形、転調、ジャズの進行、聴音も練習できます。","sections":"\n      <h3>抜けているコードを見つける（長調・短調）</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>長調 • 最後のコードを見つける</h5>\n          <p>1〜3小節目が表示され、長調の響きが定まります。4小節すべてを聴いて、<strong>4小節目</strong>のコードを選びます。</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>長調 • ランダムな小節（1〜4）</h5>\n          <p>「？」が1〜4小節目のどこかに、予測できない形で現れます。1小節目が隠れていても、よりどころになるトニック（<strong>I</strong>）が1つは表示されます。</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>短調 • 最後のコードを見つける</h5>\n          <p>同じ練習を短調で行います（<code>i–iv–V</code>など）。3小節を聴いて、<strong>4小節目</strong>のコードを選びます。</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>短調 • ランダムな小節（1〜4）</h5>\n          <p>隠れる小節が1〜4小節目のどこかに移ります。よりどころになる短調のトニック（<strong>i</strong>）が、必ず1つは表示されます。</p>\n        </div>\n      </div>\n\n      <h3>難しさのレベル（長調・短調）</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>レベル1 – 基本（I–V / i–V）：</strong>4つの柱となるコード。長調では<code>I、IV、V、vi</code>、短調では<code>i、iv、V、VI</code>です。</li>\n        <li><strong>レベル2 – ダイアトニック（ii–vi / ii°–VII）：</strong>その調のコードが増えます（長調では<code>ii</code>と<code>iii</code>が加わり、短調では<code>ii°、III、v、V、VII</code>が出てきます）。</li>\n        <li><strong>レベル3 – 拡張（V/V / N6）：</strong>属七の和音（<code>V7</code>）と副属和音<code>V/V</code>、短調ではナポリの和音<code>N6</code>も加わります。</li>\n        <li><strong>レベル4 – ジャズとトライトーン（♭II7 / iiø7）：</strong>裏コード<code>♭II7</code>や、短調の<code>ii–V</code>（<code>iiø7</code>）まで、すべての響きが出てきます。</li>\n        <li><strong>レベル5 – 転回形（I⁶、I⁶₄–V、V⁶₅など）：</strong>コード<em>と</em>その配置を答えます。第1転回形（<code>I⁶</code>、<code>ii⁶</code>、<code>V⁶</code>）、五六の和音（<code>ii⁶₅</code>、<code>V⁶₅</code>）、ドミナントの前の終止の四六の和音<code>I⁶₄</code>。四声体で、バスが動いていきます（短調では<code>i⁶</code>、<code>ii°⁶</code>、<code>iiø⁶₅</code>など）。</li>\n      </ul>\n\n      <h3>終止形を聴き分ける</h3>\n      <p>ここでは3小節目と4小節目が隠れています。<strong>フレーズがどう終わるか</strong>を聴き取りましょう。<strong>全終止</strong>（<code>V → I</code>、到着）、<strong>半終止</strong>（<code>… → V</code>、開いたまま）、<strong>偽終止</strong>（<code>V → vi</code>や<code>V → VI</code>、意外な展開）、<strong>変終止</strong>（<code>IV → I</code>や<code>iv → i</code>、「アーメン」のように）です。レベル1は全終止と半終止から始まり、レベル4では4種類すべてに、転回形と終止の四六の和音が混ざります。短調では、いつも導音をもつメジャーのドミナントが鳴ります。</p>\n\n      <h3>転調先を聴き取る</h3>\n      <p>4つのコードが、始めの調を定めます。続く4つのコードが、新しい調へ導きます。ハ長調からは、属調がト長調、下属調がヘ長調、平行調がイ短調です。イ短調からは、ホ短調、ニ短調、ハ長調へ進みます。最後の2つのコードが、新しいトニックを確かめます。</p>\n\n      <h3>ほかの練習</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>終止形と和音：</strong>まず主和音、次に終わりの部分が鳴ります。先に終止形の種類を、次に和音を答えます。</li>\n        <li><strong>合うコードはどれ？</strong>短いメロディを聴いて、小節ごとに伴奏のコードを選びます。「再生」では選んだコードも一緒に鳴ります。合うコードは1つとは限らず、確認のあとで別の伴奏も聴けます。</li>\n        <li><strong>ジャズの進行：</strong>まずトニックを、次に進行を聴きます。<code>ii–V–I</code>から裏コードまで、抜けているコードを埋めます。</li>\n        <li><strong>和声聴音：</strong>四声体の和音進行を書き取ります。はじめは記号だけ、あとから転回形、バス、ソプラノも加わります。</li>\n      </ul>\n\n      <h3>度数？ 機能？</h3>\n      <p>レベル一覧の上（または設定の「コードの表示」）で、ローマ数字（<code>I – IV – V</code>）とドイツ式の機能記号（<code>T – S – D</code>、<code>Tp</code>、<code>DD</code>、<code>D⁷</code>、<code>S⁶₅</code>、短調では<code>t – s – D</code>）を切り替えられます。下付きの数字はバス音です（<code>T₃</code>＝第3音がバス）。進み具合はそのまま残ります。</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>操作、聴くだけ、テスト</h4>\n        <p>ステージの上で、<strong>調</strong>と<strong>テンポ（BPM）</strong>をいつでも変えられます。その下の<strong>主和音（I）</strong>／<strong>主和音（i）</strong>と<strong>コードをもう一度</strong>が、耳のよりどころになります。いちばん下では、<strong>ループ</strong>で繰り返し再生し、<strong>聴くだけ</strong>で自動的に再生して答えを表示します。間違えたときは、<strong>自分の答え</strong>と<strong>正解</strong>で2つのコードを聴き比べられ、<strong>バス音を聴く</strong>でバスだけを聴けます。<strong>分野テスト</strong>では、1問につき答えるのは1回だけです。</p>\n      </div>\n    "},"interval":{"tagClass":"tag-peach","tag":"仕組み • 音程","title":"音程の練習の仕組み","lead":"2つの音の幅だけに集中して耳を育てます。順番に上がる音、順番に下がる音、同時に鳴る2音、ストリングスのパッドの上の音があります。順番に鳴る練習は、はじめはいつもCから始まり、少し慣れると最初の音が変わります。パッドの練習では、最初の音が毎回、ピアノの中音域の中で変わります。（和音や転回形の練習は、<strong>コード</strong>の分野にあります！）","sections":"\n      <h3>音程を聴く</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-peach\">\n          <h5>旋律的音程（上行）</h5>\n          <p>2つの音が順番に上がります。1小節目が最初の音（<code>F3〜E4</code>）、2小節目で上への跳躍を答えます。</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>旋律的音程（下行）</h5>\n          <p>2つの音が順番に下がります。1小節目は高い音（<code>F#4〜F5</code>）から始まり、2小節目で下への跳躍を答えます。耳にとって手ごわい練習です！上の音から数えます。ここでの「長調」「短調」は音程の大きさを表し、調を指すものではありません。Cの長3度下はA♭です。</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>和声的音程</h5>\n          <p>2つの音が同時に鳴ります。溶け合いとうなりに注目しましょう。正解すると、両方の音が表示されます（<code>C4 + G4</code>など）。</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>主音パッドの上の音程（ストリングス ➔ ピアノ）</h5>\n          <p>温かい<strong>ストリングスのパッド</strong>が、主音を鳴らし続けます。少しあとに、その上で<strong>ピアノ</strong>が問題の音を弾きます。<strong>主音パッド</strong>（標準50%）と<strong>音程</strong>の音量は、いつでも別々に調整できます。</p>\n        </div>\n      </div>\n\n      <h3>ほかの練習</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>音の合い具合：</strong>持続音の上に、もう1つの音が鳴ります。低い、合っている、高いのどれでしょう？</li>\n        <li><strong>音程を読む：</strong>五線に2つの音符が表示されます。合う音程を選びます。</li>\n        <li><strong>音程を歌う：</strong>最初の音が鳴ったら、表示された音程を歌います。Lauscherがマイクで聴き取ります。</li>\n        <li><strong>音程を弾く：</strong>表示された音程を、キーボードか画面の鍵盤で弾きます。</li>\n      </ul>\n\n      <h3>レベル：長調、短調、範囲別、半音階、自由設定</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>入門（長調のレベル1／短調1）：</strong>三和音の柱となる4つの音程。1度（<code>P1</code>）、長3度（長調の<code>M3</code>）または短3度（短調の<code>m3</code>）、完全5度（<code>P5</code>）、オクターブ（<code>P8</code>）です。</li>\n        <li><strong>下半分1〜4（長調のレベル2／短調2）：</strong>音階の下半分の4つの音程。1度（<code>P1</code>）、長2度（<code>M2</code>）、長3度または短3度（<code>M3</code> / <code>m3</code>）、完全4度（<code>P4</code>）です。</li>\n        <li><strong>上半分5〜8（長調のレベル3／短調3）：</strong>音階の上半分の4つの音程。完全5度（<code>P5</code>）、長6度または短6度（<code>M6</code> / <code>m6</code>）、長7度または短7度（<code>M7</code> / <code>m7</code>）、オクターブ（<code>P8</code>）です。</li>\n        <li><strong>すべての音程1〜8（長調のレベル4／短調4）：</strong>1度からオクターブまで、長音階または自然短音階に含まれる8つの音程すべてです。</li>\n        <li><strong>範囲別：</strong>多くの試験と同じく、1度を除いた決まった範囲です。まず5度まで、次にオクターブまで、最後にトライトーンも加わります。</li>\n        <li><strong>レベル5 – 半音階：</strong>1度から長9度（<code>M9</code>）まで、15種類の音程すべて。長・短の音程とトライトーン（<code>TT</code>）を含みます。</li>\n        <li><strong>調とモードを選ぶ（音程カスタム練習）：</strong><strong>主音</strong>を固定する（<code>C</code>〜<code>B</code>）か<strong>ランダム</strong>にし、<strong>音階や教会旋法</strong>（<em>長音階／イオニア</em>、<em>自然・和声・旋律短音階</em>、<em>ドリア</em>、<em>フリジア</em>、<em>リディア</em>、<em>ミクソリディア</em>、<em>ロクリア</em>、<em>半音階</em>）と、<strong>範囲</strong>（<em>入門</em>、<em>1〜4</em>、<em>5〜8</em>、<em>1〜8</em>）を選びます。または、1度から長10度（<code>M10</code>）までの音程を、2〜8個自由に組み合わせられます。主音、音階、範囲は、練習中も右上の表示から変えられます。</li>\n      </ul>\n\n      <h3>音程の記号の仕組み</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>文字＝種類（完全・長・短）、数字＝音階上の距離（<code>1</code>〜<code>9</code>）：</strong>数字は、最初の音から音名を数えた数です（<code>1</code>＝1度、<code>2</code>＝2度、<code>3</code>＝3度…<code>9</code>＝9度）。前に付く文字が、半音の数をはっきりさせます。</li>\n        <li><strong><code>P</code>＝完全：</strong>1度（<code>P1</code>）、4度（<code>P4</code>）、5度（<code>P5</code>）、オクターブ（<code>P8</code>）に使います。完全音程には長・短の区別がなく、澄んだ響きで溶け合います。</li>\n        <li><strong><code>M</code>と<code>m</code>（国際式）、または<code>G</code>と<code>k</code>（ドイツ式）：</strong>2度（<code>2</code>）、3度（<code>3</code>）、6度（<code>6</code>）、7度（<code>7</code>）、9度（<code>9</code>）に使います。<br> – <strong>大文字の<code>M</code></strong>（<em>メジャー</em>、ドイツ式の<strong><code>G</code></strong>＝<em>Groß</em>）は「長」で、広く明るいほうです（<code>M3</code> / <code>G3</code>＝長3度、半音4つなど）。<br> – <strong>小文字の<code>m</code></strong>（<em>マイナー</em>、ドイツ式の<strong><code>k</code></strong>＝<em>klein</em>）は「短」で、いつも<strong>半音1つ狭く</strong>、温かく、または張りつめて響きます（<code>m3</code> / <code>k3</code>＝短3度、半音3つなど）。<code>m</code>と<code>M</code>の違いに注意しましょう。まったく違う響きです！</li>\n        <li><strong><code>TT</code>＝トライトーン：</strong>半音6つ分の緊張に満ちた音程です。<code>P4</code>と<code>P5</code>の間で、オクターブをちょうど半分に分けます。</li>\n      </ul>\n      <p><em>表記の切り替え：</em><strong>国際式（P / M / m）</strong>と<strong>ドイツ式（P / G / k）</strong>は、<strong>設定 → 音楽の表記 → 音程の記号</strong>で、いつでも切り替えられます。</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>いっしょに歌う、聴き比べる、テスト</h4>\n        <p>上の<strong>いっしょに歌う</strong>（ハミングの間も選べます）は、音の幅を声で感じるための誘いです。下の<strong>最初の音</strong>で、始まりの音をいつでも聴き直せます。間違えたときは、<strong>自分の答え</strong>と<strong>正解</strong>で、同じ最初の音から同じ向きに両方の音程を聴き比べられます。<strong>ループ</strong>で繰り返し（設定で<strong>自動で次へ</strong>をオンにすると、正解したらすぐ次の問題へ進みます）、<strong>聴くだけ</strong>でゆったり復習、<strong>分野テスト</strong>で、長調、短調、両方の混合、半音階、範囲別、または自分で選んだ調を確かめられます。</p>\n      </div>\n    "},"chords":{"tagClass":"tag-sage","tag":"仕組み • コード","title":"コードの練習の仕組み","lead":"1音ずつ（上行・下行のアルペジオ）でも、同時に鳴っても、コードの種類をすぐに聴き分ける力を育てます。どの音がバスにあるかも聴き取れるようになります。","sections":"\n      <h3>練習の種類</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>コードのアルペジオ（上行 ↗）</h5>\n          <p>コードの音が下から上へ順番に鳴るので、3度、5度、7度を1つずつ追えます。正解すると、すべての音が同時に鳴ります。</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>コードのアルペジオ（下行 ↘）</h5>\n          <p>コードが上から下へほどけていきます。いつもの読み方の癖から抜け出すのに役立ちます。答えたあとは、同時に鳴る響きで、まとまりを確かめられます。</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>コード（同時）</h5>\n          <p>3〜5つの音が、1つの色合いとして同時に鳴ります。全体の明るさや緊張に注目しましょう。正解すると、上行のアルペジオで1音ずつ表示されます（<code>C4 · E4 · G4 · B4</code>など）。</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>コードの転回形</h5>\n          <p>いちばん下のバスが、コードのどの音かを聴き取ります。<code>バス：1</code>（基本形）、<code>バス：3</code>（第1転回形）、<code>バス：5</code>（第2転回形）、<code>バス：7</code>（第3転回形）。バスは中音域にそろえてあるので、高さではなく響きの緊張で判断できます。</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>種類＋転回形</h5>\n          <p>両方を一度に答えます。コードの種類と転回形を、好きな順番でタップしてください。両方選ぶとすぐに判定されます。三和音の第3転回形のような、ありえない組み合わせは選べません。間違えたときは、合っていたほうがそのまま残ります。</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>ジャズのヴォイシング</h5>\n          <p>いろいろなヴォイシングの中で、3度、7度、テンションを聴き取り、コードの種類を答えます。</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>コードを弾く</h5>\n          <p>表示されたコードを、キーボードか画面の鍵盤で弾きます。進むと、転回形や七の和音も出てきます。</p>\n        </div>\n      </div>\n\n      <h3>コードの種類の難しさ</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>はじめのレベル – メジャーかマイナーか：</strong>色合いは、明るいかやわらかいかの2つだけ。ディミニッシュとオーギュメントが加わる前の準備にぴったりです。</li>\n        <li><strong>レベル1 – 基本の三和音：</strong>4つの基本。メジャー（<code>maj</code>）、マイナー（<code>m</code>）、ディミニッシュ（<code>dim</code>）、オーギュメント（<code>aug</code>）です。</li>\n        <li><strong>レベル2 – 7thとsus：</strong>サスフォー（<code>sus4</code>）、セブンス（<code>7</code>）、メジャーセブンス（<code>maj7</code>）、マイナーセブンス（<code>m7</code>）が加わります。</li>\n        <li><strong>レベル3 – 7thの拡張：</strong><code>sus2</code>、ハーフディミニッシュ（<code>m7♭5</code>）、ディミニッシュセブンス（<code>°7</code>）、マイナーメジャーセブンス（<code>m(maj7)</code>）が加わります。</li>\n        <li><strong>レベル4 – ジャズとテンション：</strong><code>maj9</code>、<code>7♭9</code>、<code>7♯9</code>のような豊かなジャズの響きまで、15種類すべてです。</li>\n        <li><strong>レベル5 – 試験形式の四声体：</strong>メジャー、マイナー、オーギュメント、<code>7</code>、<code>maj7</code>、<code>m7</code>、<code>°7</code>と、長6度を加えたメジャーとマイナー（<code>6</code>、<code>m6</code>）。基本形、G3〜C6の四声体の密集配置です。</li>\n      </ul>\n\n      <h3>転回形の難しさ</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>レベル1 – 長三和音（3種類）：</strong>基本形（<code>バス：1</code>）、第1転回形（<code>バス：3</code>）、第2転回形（<code>バス：5</code>）。</li>\n        <li><strong>レベル2 – メジャーとマイナー（3種類）：</strong>明るいメジャーと温かいマイナーを混ぜて、三和音の3つの形すべて。</li>\n        <li><strong>レベル3 – 七の和音（4種類）：</strong>4つの音のコード（<code>7</code>、<code>maj7</code>、<code>m7</code>）。第7音がバスになる第3転回形も出てきます（<code>バス：7</code>）。</li>\n        <li><strong>レベル4 – メジャー、マイナー、ディミニッシュ（3種類）：</strong>減三和音も加わります。オーギュメントはあえて除いています。転回しても、別のオーギュメントの基本形に聞こえるからです。</li>\n        <li><strong>レベル5 – 四声体の密集配置：</strong>バスと、1オクターブ以内の上3声。バス音は重ねられています。</li>\n        <li><strong>レベル6 – 四声体の開離配置：</strong>上の3声が、合唱曲のように1オクターブより広く離れます。</li>\n      </ul>\n\n      <h3>種類＋転回形の難しさ</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>レベル1 – 三和音：</strong>メジャー、マイナー、ディミニッシュの基本形、第1転回形、第2転回形。</li>\n        <li><strong>レベル2 – 四声体の三和音：</strong>同じコードを、密集配置と開離配置で。</li>\n        <li><strong>レベル3 – 七の和音：</strong><code>7</code>、<code>maj7</code>、<code>m7</code>、<code>ø7</code>。第3転回形も含みます。</li>\n        <li><strong>レベル4 – 三和音と七の和音：</strong>7種類のコードすべてを混ぜて、密集配置と開離配置で。</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>練習のコツ</h4>\n        <p><strong>コードの根音</strong>で、根音をいつでも聴き直せます。間違えたときは、<strong>自分の答え</strong>と<strong>正解</strong>で、同じ根音の上の2つのコードを聴き比べられます。転回形では、<strong>バス音を聴く</strong>でいちばん低い音だけを取り出せます。<strong>ループ</strong>、<strong>聴くだけ</strong>、<strong>分野テスト</strong>も使えます。</p>\n      </div>\n    "},"melody":{"tagClass":"tag-lilac","tag":"仕組み • メロディ","title":"メロディの練習の仕組み","lead":"階名を聴き取る耳を、本物のフレーズと五線に結びつけます。短いカデンツと1小節のカウントのあとにフレーズが流れ、1音ずつ解いていきます。ほかの練習では、フレーズを比べたり、1つの声部を追ったり、歌ったりします。","sections":"\n      <h3>メロディを耳で解く</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. カデンツ、カウント、五線：</strong>決まった4つのコード（長調は<code>I – vi – IV – V</code>、短調は<code>i – VI – iv – V</code>）で調が耳に定まり、1小節のカウントのあと、短いフレーズが五線に現れます。</li>\n        <li><strong>2. 選べる3つの形：</strong>分野の画面で、<strong>リズムつきのメロディ</strong>（音の長さは五線に表示され、高さだけを答える）、<strong>旋律聴音</strong>（鍵盤で高さを、<em>さらに</em>下で長さ（<code>1/8</code>、<code>1/4</code>、<code>1/4.</code>、<code>1/2</code>）を、好きな順番で答える）、<strong>均等（基礎）</strong>（均等な2分音符で、やさしく始める）から選びます。</li>\n        <li><strong>3. 五線の上で1音ずつ：</strong>1音が解けると、五線の下に<strong>階名</strong>（または音階の番号<code>1〜7</code>）が表示され、次の「？」へ進みます。</li>\n        <li><strong>4. もう一度聴く、音符をタップする：</strong><strong>▶ 再生</strong>をタップすると、解いた音を残したまま、フレーズ全体を何度でも聴けます。<strong>音をもう一度</strong>（または五線の、解いた音符や今の音符をタップ）では、その音だけを短い拍とともに聴けます。</li>\n      </ul>\n\n      <h3>レベル、調、操作</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>レベル1 – ド〜ファ：</strong>音階の下半分（<code>ド、レ、ミ、ファ</code>）の短いフレーズ。</li>\n        <li><strong>レベル2 – ソ〜ド：</strong>緊張のある上半分（<code>ソ、ラ、シ、ド</code>）を中心にした短いフレーズ。</li>\n        <li><strong>レベル3 – 音階全体：</strong>7つの階名すべて（<code>ド</code>から<code>ド</code>まで）。</li>\n        <li><strong>レベル4 – 和声短音階：</strong>導音（<code>ソ♯</code>）をもつ短音階。</li>\n        <li><strong>レベル5・6 – 長いフレーズ：</strong>音の数が増え、三和音の跳躍も加わります。まず長調、次に和声短音階です。</li>\n        <li><strong>調と音域：</strong>レベル一覧の上で、<strong>ハ長調／ハ短調</strong>か<strong>ランダムな調</strong>、<strong>1オクターブ</strong>か<strong>複数オクターブ</strong>を選びます。進み具合は、組み合わせごとに別々に数えます。レベルにある「ほかに練習したもの」は、すでに練習したほかの組み合わせです。</li>\n        <li><strong>補助：</strong>五線の上で<strong>調</strong>、<strong>拍：オン／オフ</strong>、<strong>テンポ（BPM）</strong>を、下で<strong>主音</strong>、<strong>自動で次へ</strong>（左下）、<strong>聴くだけ</strong>、<strong>分野テスト</strong>を使えます。</li>\n      </ul>\n\n      <h3>フレーズを比べ、特徴を聴き取る</h3>\n      <p><strong>違いを見つける：</strong>AとBを比べます。レベル3では2拍ずつで1小節になります。レベル5で流れるのは1つだけ。左から数えて、楽譜の間違った音を見つけましょう。</p>\n      <p><strong>音楽の特徴：</strong>フレーズはだんだん強くなりますか、弱くなりますか？ 音のすき間からアーティキュレーションを、音の始まりの間隔から速さの変化を聴き取ります。長調か短調かは、最後の音の上の3度が手がかりです。</p>\n\n      <h3>複数の声部、ジャズ、歌</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>声部を聴き取る：</strong>いくつかの声部が同時に鳴ります。指定された声部の楽譜を選びます。</li>\n        <li><strong>2つの問い：</strong>1つのフレーズを聴き、両方の問いに答えてから確認します。</li>\n        <li><strong>ジャズのフレーズ：</strong>短いジャズの動機を、聴き分け、続きを補い、最後はスウィングを書き取ります。</li>\n        <li><strong>声部を歌って返す：</strong>いくつかの声部を聴き、指定された声部だけを歌います。確かめるのは音の順番と高さだけです。</li>\n        <li><strong>メロディを歌う：</strong>Lauscherが鳴らす短いメロディを、歌って返します。マイクが1音ずつ確かめます。</li>\n      </ul>\n    "},"solfege":{"tagClass":"tag-sage","tag":"仕組み • 階名","title":"階名の練習の仕組み","lead":"移動ドの階名は、長調でも短調でも、相対的な音感を育てます。調の中のそれぞれの音（長調はド〜シ、短調はラ〜ソ、または音階の番号）を、その音ならではの緊張と引力で聴き分けられるようになります。","sections":"\n      <h3>1回の流れ</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. 調を示すカデンツ：</strong>短い進行で、調が耳に定まります。長調は<code>I – vi – IV – V</code>、短調は<code>i – VI – iv – V</code>です。</li>\n        <li><strong>2. 問題の音：</strong>短い間のあと、選んだ範囲の中から音が1つ鳴ります。</li>\n        <li><strong>3. 鍵盤で答える：</strong>使う鍵盤にだけ名前が付いています（長調：<em>ド–レ–ミ–ファ–ソ–ラ–シ–ド</em>、短調：<em>ラ–シ–ド–レ–ミ–ファ–ソ–ラ</em>、または<em>音階の番号</em>）。両端に1つずつ余分な鍵盤があり、使わない鍵盤は薄く表示されます。</li>\n        <li><strong>4. 間違えても静か、自然な解決：</strong>間違えた鍵盤は音を出さずに印が付くので、調の感覚が乱れません。正しい鍵盤は光り、主音へ自然に解決します（下半分の音、<code>ド〜ファ</code>は下へ、上半分の音、<code>ソ〜シ</code>は上へ。短調ではラ〜レが下へ、ミ〜ソが上へ）。</li>\n      </ul>\n\n      <h3>音階の音を歌う</h3>\n      <p>ここでは自分で歌います。カデンツのあとに表示された音階の音を、声で合わせましょう。Lauscherがマイクで聴き取ります。</p>\n\n      <h3>長調、短調、選んだ調（レベルの進み方）</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>レベル1・2 – 音階の半分ずつ（4音）：</strong>鍵盤4つだけのやさしい始まりです。まず下半分（長調は<code>ド〜ファ</code>、短調はラ〜レ）、次に上半分（長調は<code>ソ〜ド</code>、短調はミ〜ラ）。調は<code>ハ長調</code>か<code>ハ短調</code>に固定です。</li>\n        <li><strong>レベル3・4 – 音階全体（1オクターブ）：</strong>7つの音すべてを、<code>ハ長調</code>／<code>ハ短調</code>に固定して（レベル3）、または練習中ずっと同じランダムな調で（レベル4）。</li>\n        <li><strong>レベル5・6 – 複数オクターブ：</strong>問題の音が、低いオクターブや高いオクターブにも移ります。<code>ハ長調</code>／<code>ハ短調</code>に固定（レベル5）、または1つのランダムな調で（レベル6）。</li>\n        <li><strong>レベル7・8 – 調の変化：</strong>1問解くたびに、新しい調へ移ります。まず1オクターブの中で（レベル7）、次に複数オクターブで（レベル8）。</li>\n        <li><strong>長調も短調も同じように：</strong>すべてのレベルを、長調と自然短音階の両方で練習できます。</li>\n        <li><strong>調を選ぶ（長調・短調）：</strong>長調か短調、12の調のどれか（またはランダム）、音階の範囲（<code>ド〜ファ</code>、<code>ソ〜ド</code>、<code>音階全体</code>）、音域を自由に選べます。始める前にも、練習中に右上の表示をタップしても変えられます。</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>補助、いっしょに歌う、表示、テスト</h4>\n        <p>上の<strong>いっしょに歌う</strong>（ハミングの間も選べます）は、主音まで歌って戻るための誘いです。その横で<strong>BPM</strong>を変えられます。鍵盤の上には、<strong>調の表示</strong>（タップで主和音）、<strong>主音</strong>、<strong>音をもう一度</strong>があります。下の<strong>ループ</strong>は問題の音を3秒ごとに繰り返し、<strong>聴くだけ</strong>は自動で答えを表示して解決します。<strong>階名</strong>と<strong>番号</strong>（<code>1〜7</code>／<code>♭3、♭6、♭7</code>）、<strong>自動で次へ</strong>は、<strong>設定</strong>でいつでも切り替えられます。<strong>分野テスト</strong>では、長調、短調、音階の半分、長短の混合、自分で選んだ調を確かめられます。</p>\n      </div>\n    "},"rhythm":{"tagClass":"tag-sage","tag":"仕組み • リズム","title":"リズムの練習の仕組み","lead":"拍と拍子、リズム聴音、叩いて返す練習、楽譜を見て叩く練習、グルーヴの感覚を育てます。1本線の打楽器の譜で見やすく表示され、テンポ（BPM）はいつでも変えられます。","sections":"\n      <h3>練習の一覧</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>拍子：</strong>打楽器の2小節（<code>1</code>拍目にアクセント）を聴いて、<code>4/4</code>と<code>3/4</code>（レベル1）、<code>2/4</code>と<code>6/8</code>（レベル2）、変拍子の<code>5/4</code>と<code>7/8</code>（レベル3）を聴き分けます。<strong>4分音符の拍</strong>で、いつでも基準の拍を確かめられます。</li>\n        <li><strong>リズム聴音：</strong>1小節のカウントのあと、クラベスでリズムが鳴ります。レベル4までは、1つのリズムを1拍ずつ解きます。4分音符、8分音符、休符から、裏拍、3連符、16分音符、シンコペーションへ進みます。レベル5からは数小節を聴き、小節ごとに合う楽譜を選びます。<strong>メトロノーム（1–4）</strong>、<strong>拍をもう一度</strong>または<strong>小節をもう一度</strong>、<strong>自動で次へ</strong>が助けになります。</li>\n        <li><strong>拍とこだま：</strong>すべての枠が埋まるまで、拍に合わせて叩きます。進むと、拍子を答えたり、2小節をまねして返したりします。</li>\n        <li><strong>リズムを叩いて返す：</strong>Lauscherがカウントして手本を鳴らし、続けて<strong>タップパッド</strong>（または<code>スペースキー</code>）で叩いて返します。<strong>クリック：オン／オフ</strong>と<strong>手本を再生</strong>が助けになります。レベル4（<em>ブラインドモード</em>）では、叩く番の間、クリックが消えます。</li>\n        <li><strong>楽譜のリズムを叩く：</strong>ここには音のお手本がありません。五線のリズムを読み、1小節のカウントのあと、メトロノームに合わせて叩きます（レベル4：<em>メトロノームなし</em>）。</li>\n        <li><strong>タイムライン：</strong>叩いたあと、拍ごとに<code>ぴったり</code>、<code>惜しい</code>、<code>抜け</code>、<code>余分</code>のどれだったかがわかります。</li>\n        <li><strong>グルーヴ、アクセント、細かなタイミング：</strong>レベル1では<em>グルーヴの種類</em>（行進、バックビート、シンコペーション、スウィング、3対2）、レベル2では<em>カウベルの裏拍アクセント</em>（<code>1</code>〜<code>4と</code>）、レベル3では<em>細かなタイミング（±55 ms）</em>、レベル4では<em>上級のタイミング（±28 ms）</em>（前ノリ、ジャスト、後ノリ）を聴き分けます。</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>練習のコツと分野テスト</h4>\n        <p><strong>リズムを叩いて返す</strong>は、<strong>クリックをオン</strong>にして、80〜95 BPMほどから始めましょう。<strong>自動で次へ</strong>は左下で切り替えられます。拍が安定してきたら、<strong>ブラインドモード</strong>、<strong>メトロノームなしで楽譜のリズムを叩く</strong>練習、<strong>聴くだけ</strong>、<strong>分野テスト</strong>に挑戦しましょう。</p>\n      </div>\n    "},"production":{"tagClass":"tag-lilac","tag":"仕組み • 音楽制作とミックス","title":"音楽制作とミックスの練習の仕組み","lead":"基礎からバンドミックスまで、スタジオの耳を育てます。単独のサイン波、ピンクノイズのEQに加えて、本物のマルチトラックのグルーヴで、定位、EQのブースト／カット、音量バランス、リバーブの奥行き、コンプレッションを練習します。","sections":"\n      <h3>練習の種類</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>周波数の聴き分け（サイン波）：</strong>聞こえる大きさをそろえたサイン波を、サブベース（<code>63 Hz</code>）から空気感の高域（<code>12 kHz</code>）まで、<strong>主な5帯域</strong>、<strong>オクターブごとの8帯域</strong>、<strong>12帯域</strong>で聴き分けます。<strong>「基準：1 kHz」</strong>をタップすると、いつでも耳を整え直せます。</li>\n        <li><strong>ピンクノイズのEQブースト：</strong><strong>自由練習</strong>では、<strong>EQブーストをかけた</strong>ピンクノイズがすぐに流れ続けます（レベル1：広いEQ<code>+10 dB / Q 1.6</code>、レベル2：オクターブEQ<code>+8.5 dB / Q 2.6</code>、レベル3：狭いEQ<code>+7 dB / Q 4.2</code>）。上の<strong>原音</strong>のカードか<strong>「原音を聴く」</strong>ボタンで、強調した音と加工なしの音をいつでもなめらかに切り替えられます。<strong>聴くだけ</strong>では、まず加工なしのノイズ、次に長めの<em>EQブースト</em>が流れ、自動で答えが表示されます。</li>\n        <li><strong>ステレオ音場と定位：</strong>短いバンドのグルーヴ（<em>ソウルファンク、アコースティックポップ、ジャズボサ、室内楽風ポップ</em>）を聴き、問題の楽器の左右の位置を答えます。<strong>レベル1</strong>は<strong>5つの位置</strong>（<code>L 100%</code>〜<code>R 100%</code>）、<strong>レベル2</strong>は<strong>細かい7つの位置</strong>、<strong>レベル3</strong>は<strong>無段階のスライダー</strong>（許容範囲<code>±15%</code>）、<strong>レベル4</strong>では<strong>3つの楽器を同時に</strong>配置します。<strong>ループ</strong>は自動でオンになり、<strong>「L / Rチェック」</strong>でヘッドホンの左右を確かめられます。解いたあとは、<strong>半円形のステージ</strong>と<strong>「ミックス全体」／「ソロ」</strong>でミックスを確かめられます。</li>\n        <li><strong>バンドミックスのEQ（ブースト／カット）：</strong>バンド全体、または1つのトラックにかけたEQを聴き分けます。<strong>主な5帯域（＋ブースト）</strong>から、<strong>ブーストとカット</strong>、<strong>7帯域</strong>、<strong>ミックスの中の1トラック</strong>へ進みます（<strong>原音</strong>とのA/B切り替え、解いたあとのソロ比較つき）。</li>\n        <li><strong>音量バランス：</strong>問題の楽器の音量差を、<strong>5段階か7段階のdB</strong>で答えます。<strong>レベル3・4</strong>では、<strong>1〜2本のフェーダー</strong>を動かして、基準のミックスに合わせます（許容範囲<code>±1.5 dB</code>）。</li>\n        <li><strong>リバーブの奥行きと空間：</strong>ミックスの奥行きを聴き取ります。楽器がどのくらい手前・奥にあるか（<strong>奥行き3〜4段階</strong>）、<strong>空間の広さ</strong>（<em>ドライ · 小部屋 · プレート · コンサートホール</em>）を聴き分け、<strong>レベル4</strong>では<strong>3つの楽器</strong>を手前から奥へ配置します。</li>\n        <li><strong>コンプレッションとダイナミクス：</strong>音量差に惑わされずに、ダイナミクスを聴き取ります（音量は自動でそろえます）。<strong>A/B比較</strong>で圧縮されたミックスを選び、<strong>圧縮の強さ</strong>、<strong>アタックタイム</strong>（<em>速い／やわらか</em>と<em>遅い／歯切れよい</em>）、<strong>ダイナミクスの性格</strong>（<em>パンチ · スムーズ · ポンピング</em>）を聴き分けます。解いたあとは、特性曲線とゲインリダクションのメーターも表示されます。</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>ヘッドホン、耳の保護、テスト</h4>\n        <p><strong>ステレオ音場と定位</strong>では、<strong>ヘッドホン</strong>（または左右のバランスがとれたスピーカー）を使いましょう。バンドミックスの練習は、スマートフォンのスピーカーやふだんのヘッドホンでも違いがわかるように調整してあります。−14 dBFSの安全リミッター、2〜4 kHzあたりの聞こえ方の補正、なめらかなフェードが耳を守ります。間違えたときは、<strong>なぜ？（答えつき）</strong>、<strong>原音</strong>との比較、定位の練習で問題の楽器を少し前に出す<strong>補助</strong>が助けになります。自信がついたら、<strong>分野テスト</strong>に挑戦しましょう。<strong>レベル5（EQとバランス）</strong>と<strong>レベル6（空間とダイナミクス）</strong>には、スタジオミックスのテストもあります。</p>\n      </div>\n    "},"modes":{"tagClass":"tag-peach","tag":"仕組み • 音階とモード","title":"音階とモードの練習の仕組み","lead":"指板の形を丸暗記するのではなく、教会旋法の色合いを音で感じます。1つの主音の上でも、いろいろな調でも練習でき、必要ならストリングスの主音パッドを下に敷けます。","sections":"\n      <h3>練習の一覧</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>モード／音階の聴き分け：</strong>まず中立的な<strong>基準の5度</strong>（主音＋5度、あえて第3音なし）が鳴り、続いて8音の音階が上行します。レベル1は基本の4つのモード（<code>イオニア、エオリア、ドリア、ミクソリディア</code>）、レベル2は<code>C</code>の上の7つすべて、レベル3では主音が変わります。</li>\n        <li><strong>特性音と色合い：</strong>基準の5度のあと、旋律の動きが、それぞれのモードの特性音（リディアの<code>♯4</code>、ミクソリディアの<code>♭7</code>、ドリアの<code>♮6</code>、フリジアの<code>♭2</code>、導音<code>♮7</code>をもつ<strong>和声短音階</strong>）を際立たせます。長調系（レベル1）、短調系（レベル2）、7つすべて＋和声短音階をランダムな主音で（レベル3）。</li>\n        <li><strong>モードの終止形とコードループ：</strong>モードらしさの出る短いコード進行を聴きます（ドリア<code>i – IV</code>、ミクソリディア<code>I – ♭VII</code>、リディア<code>I – II</code>、フリジア<code>i – ♭II</code>）。<code>C</code>の上の代表的な4種類（レベル1）から、移調した6種類すべて（レベル2）へ進みます。ここでいうコードループとは、モードの色合いを示す短いコード進行のことです。</li>\n        <li><strong>音階とモードを弾く：</strong>表示された音階を、キーボードか画面の鍵盤で、1音ずつ上へ弾きます。まず長音階と短音階、次に教会旋法、そのあと和声・旋律短音階とペンタトニックです。</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>主音パッド、基準の5度、聴き比べ</h4>\n        <p>同じ主音で比べるのがコツです。<strong>同じ主音</strong>から始まるモード（<strong>Cイオニア</strong>と<strong>Cミクソリディア</strong>など）を聴き比べましょう。ステージの上の<strong>「主音パッド：オン／オフ」</strong>で、どの問題にも温かいストリングスの持続音を敷けます。<strong>「基準の5度」</strong>（または左のカード）はいつでもタップでき、間違えたときは<strong>自分の答え</strong>と<strong>正解</strong>で、同じ主音の上の両方のモードを聴き比べられます。<strong>ループ</strong>、<strong>聴くだけ</strong>、<strong>分野テスト</strong>もあります。</p>\n      </div>\n    "},"warmup":{"tagClass":"tag-sage","tag":"仕組み • 発声練習","title":"発声ウォーミングアップの仕組み","lead":"合唱の練習、歌のレッスン、家での練習のために作られています。5つの声域（混声四部など）から選び、7つのメニューのどれかを始めます。呼吸を導く円、鍵盤の表示、すぐに変えられる調の操作つきです。","sections":"\n      <h3>選べる7つのメニューと、4つの段階</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>7つのメニュー：</strong>声の軽やかさには<strong>アルペジオと声区の練習</strong>、ほかに<strong>音階（長調・短調）</strong>、<strong>呼吸と支え</strong>（4–7–8のリラックス呼吸、4〜10秒のファリネッリの呼吸階段、最長20秒の「スー」、短い息から長い息へ）、<strong>サイレンと声区の流れ</strong>（声の高さの曲線を見ながら、なめらかに滑らせる）、レッスン前にぴったりの<strong>短いウォーミングアップ（約3分）</strong>、<strong>5分間のフルウォーミングアップ</strong>（長調・短調の音階を含む4つの段階すべて）、<strong>合唱の呼吸とハーモニー</strong>があります。</li>\n        <li><strong>第1段階 – 呼吸と体：</strong><code>フー／スー</code>と息を吐きながら円に合わせて呼吸し、やさしいリズムの子音（<code>プ – トゥ – ク</code>）で、のどを締めつけずに息の支えを目覚めさせます。</li>\n        <li><strong>第2段階 – 共鳴と響きの位置：</strong>楽なハミングやリップロール（<code>ンー／ブルル</code>）と、5度下がるため息（<code>5–4–3–2–1</code>）で、胸声と頭声の響きをやさしくつなぎます。</li>\n        <li><strong>第3・第4段階 – 音階、アルペジオ、合唱の響き：</strong>1オクターブの<strong>長音階と、自然・和声・旋律短音階</strong>、三和音とオクターブのアルペジオが、選んだ声域（<strong>合唱の中音域、ソプラノ、アルト、テノール、バス</strong>）で、半音ずつ自動で移っていきます。続いて母音の移り変わり（<code>ウ → オ → ア → エ → イ</code>）、最後に混声四部を重ねた和音で終わります。</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>レッスン中の操作と鍵盤</h4>\n        <p>上の表示で、<strong>声域（混声四部）</strong>、<strong>音</strong>（ピアノ、ピアノ＋声、声）、<strong>テンポ</strong>をいつでも切り替えられます。<strong>段階のボタン</strong>で、好きな段階へ直接進めます。練習中に<strong>「−1 / +1 半音」</strong>や<strong>「もう一度」</strong>をタップしたり、下の<strong>鍵盤</strong>で基準の音を直接鳴らしたりできます。</p>\n      </div>\n    "},"notation":{"tagClass":"tag-sage","tag":"仕組み • 楽譜と初見読譜","title":"初見読譜の練習の仕組み","lead":"いろいろな音部記号で音符、音程、コードを読み、自分でも書き、聴いた音楽を書き取ります。","sections":"\n      <h3>楽譜を読む</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>単音：</strong><strong>ト音記号</strong>、<strong>ヘ音記号</strong>、<strong>アルト記号</strong>、<strong>テノール記号</strong>、<strong>音部記号ミックス</strong>（3音ごとに切り替わり、次の音部記号が小さく表示されます）、2段の<strong>大譜表</strong>（ト音＋ヘ音をかっこで結んだもの）で、左端の帯が問題の音を示します。下の鍵盤で弾くと、本来のオクターブで鳴り、次へ進みます。</li>\n        <li><strong>コードを読む：</strong>五線に、三和音や七の和音が重なって現れます。鍵盤の代わりに、合う<strong>コード記号のタイル</strong>（<code>E、Em、E7、Esus4</code>など）を選びます。レベル1（ト音記号の三和音）、レベル2（ヘ音記号の三和音）、レベル3（両方の音部記号で転回形）、レベル4（すべての種類と七の和音）です。</li>\n        <li><strong>音程を読む：</strong>旋律的音程は横に並び、和声的音程は縦に重なります。両方の音を含めて数えましょう。レベル3からは、長・短・完全も答えます。ランダムな調は、8組ごとに変わります。</li>\n        <li><strong>調号つきの初見読譜：</strong>五線の始めに♯や♭が付いたフレーズ全体を読みます。</li>\n        <li><strong>視唱：</strong>最初の音を聴き、自分のテンポで楽譜を歌います。マイクが音の高さを確かめます。</li>\n        <li><strong>間違いとスキップ：</strong>間違えた鍵盤やタイルには印が付き、列が止まります。線や間の位置、音部記号、転回形を、落ち着いて確かめましょう。<strong>スキップ</strong>をタップすると答えが表示され、先へ進みます。</li>\n      </ul>\n\n      <h3>楽譜を書く</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>音程を書く：</strong>五線に2つ目の音をタップし、臨時記号を選んで確認します。</li>\n        <li><strong>和音を書く：</strong>バスの上に、足りない音を密集配置で書き足します。音を直すには、下で選んでください。</li>\n        <li><strong>音階を書く：</strong>8つの音符はもう並んでいます。足りないシャープとフラットを付け、確認する前に書いた音階を聴いてみましょう。</li>\n      </ul>\n\n      <h3>聴音</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>メロディの穴埋め：</strong>メロディ全体を聴き、空いているところを選んで、五線の上で音の高さをタップします。リズムは書かれています。</li>\n        <li><strong>リズムを書き取る：</strong>1小節ずつ、線の上に自由に書きます。音符、休符、付点、タイ、3連符が使えます。</li>\n        <li><strong>自由な旋律聴音：</strong>音符の種類を選び、五線で音の高さをタップします。リズムも音も、自分で書きます。</li>\n        <li><strong>二声聴音：</strong>2つの声部が同時に鳴ります。はじめは片方だけ、あとから両方を書き取ります。</li>\n      </ul>\n\n      <h3>楽典とタブ譜</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>調を判定する：</strong>調号から調を読み取ります。同じ調号が、長調にも短調にもなります。</li>\n        <li><strong>音階を判定する：</strong>半音の位置から、種類がわかります。</li>\n        <li><strong>拍子を読む：</strong>かぎかっこ1つが1拍です。たとえば2/2（アラ・ブレーヴェ）は2分音符2拍、4/4は4分音符4拍です。</li>\n        <li><strong>記号と演奏指示：</strong>強弱、速度、アーティキュレーション、装飾音、<strong>セーニョ</strong>や<strong>コーダ</strong>のような進行の記号です。調べるときは、解説の<strong>演奏記号と用語</strong>を開きましょう。音の例もあります。</li>\n        <li><strong>タブ譜：</strong>ギターとベースの数字やコードを読み、押さえる場所を置き、フレーズを耳で書き取ります。専用の説明があります。</li>\n      </ul>\n\n      <h3>難しさのレベルと調号</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>単音：</strong>レベル1（5本の線と4つの間）、レベル2（<code>加線±2本</code>）、レベル3（<code>加線±3本</code>）、レベル4では臨時記号（<code>♯</code>／<code>♭</code>）が付き、調号があるときは<strong>ナチュラル（<code>♮</code>）</strong>も出てきます。音名は国際式（<code>B / B♭ / F♯</code>）かドイツ式（<code>H / B / Fis</code>）で表示できます。</li>\n        <li><strong>調号（♯/♭ 1〜6個）：</strong>楽譜の画面、または練習中の上の<strong>調</strong>の表示で、1つの調か、交代する調の組（やさしい、中くらい、12調すべて）を選びます。♯や♭は、本物の楽譜と同じく音部記号のところにだけ付きます。</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>音の操作、聴くだけ、テスト</h4>\n        <p>答える部分の上にある<strong>音符の音：オン／オフ</strong>で、音をすべて消して、読むだけの静かな練習ができます。その下の<strong>▶ 音を聴く</strong>／<strong>▶ コードを聴く</strong>は、自由練習での音のヒントです。<strong>分野テスト</strong>では、答えがわからないように<strong>▶ 基準の音</strong>（<code>G4</code>／<code>F3</code>／<code>C4</code>）に変わります。右の<strong>聴くだけ</strong>では、選んだ<strong>テンポ</strong>（<em>とても遅い</em>〜<em>とても速い</em>）で、自動的に譜面が進みます。</p>\n      </div>\n    "},"tablature":{"tagClass":"tag-sage","tag":"仕組み • タブ譜","title":"「タブ譜を読む」の仕組み","lead":"タブ譜は、弾く場所を示します。ここでは、弦と音の名前を答えられるようになります。","sections":"\n      <h3>1回の流れ</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. 最初の数字を見る：</strong>答えるのは、いつも最初の太い数字です。続く薄い数字は、このあとの問題です。</li>\n        <li><strong>2. 答える：</strong>レベル1では弦をタップし、レベル2からは鍵盤で音をタップします。オクターブは問いません。</li>\n        <li><strong>3. 聴く：</strong>正解すると音が鳴り、列が進みます。先に聴きたいときは、<strong>音を聴く</strong>をタップしてください。</li>\n        <li><strong>4. 間違えたとき：</strong>答えまでの数え方が、ステージに表示されます。同じ場所が、あとでもう一度出てきます。</li>\n      </ul>\n\n      <h3>4つのレベル</h3>\n      <ul class=\"article-steps-list\">\n        <li data-tab-instrument=\"guitar\"><strong>レベル1、線と弦：</strong>いちばん上が高いe弦、いちばん下が低いE弦です。第1弦がいちばん高い弦です。</li>\n        <li data-tab-instrument=\"bass\"><strong>レベル1、線と弦：</strong>いちばん上が高いG弦、いちばん下が低いE弦です。第1弦がいちばん高い弦です。</li>\n        <li><strong>レベル2、3フレットまでの音：</strong>開放弦から上へ数えます。1フレットが半音1つ分です。</li>\n        <li><strong>レベル3、♯と♭を含む第1ポジション：</strong>4フレットまでの、すべての音が出てきます。</li>\n        <li data-tab-instrument=\"guitar\"><strong>レベル4、5〜12フレット：</strong>5フレットは、次に高い弦の開放弦と同じ音です（G弦だけは4フレット）。12フレットで、弦の名前と同じ音に戻ります。</li>\n        <li data-tab-instrument=\"bass\"><strong>レベル4、5〜12フレット：</strong>5フレットは、次に高い弦の開放弦と同じ音です。12フレットで、弦の名前と同じ音に戻ります。</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>音なしで練習する</h4>\n        <p>答える部分の上の<strong>音符の音：オン／オフ</strong>で、答えたあとの音を消せます。<strong>聴くだけ</strong>では、数字が順番に鳴り、答えが表示されます。</p>\n      </div>\n    "},"tablature-ear":{"tagClass":"tag-sage","tag":"仕組み • タブ譜","title":"「耳で選ぶタブ譜」の仕組み","lead":"短いフレーズを聴き、合うタブ譜を確かめます。インターネットのタブ譜の数字が間違っていることにも、気づけるようになります。","sections":"\n      <h3>1回の流れ</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. 聴く：</strong><strong>再生</strong>をタップします。3つのタブ譜は、どれも同じ場所から始まります。<strong>最初の音</strong>は最初の音だけを、<strong>フレーズ</strong>は全体をもう一度鳴らします。</li>\n        <li><strong>2. 比べる：</strong>タブ譜の違っているところを見つけ、そこに耳をすませましょう。</li>\n        <li><strong>3. 答える：</strong>合うタブ譜をタップします。フレーズがもう一度流れ、印がいっしょに動きます。タップすると、すぐ次へ進みます。</li>\n        <li><strong>4. 間違えたとき：</strong>違っている数字に枠が付きます。<strong>自分の答え</strong>と<strong>正解</strong>で、両方を聴き比べられます。同じフレーズが、あとでもう一度出てきます。</li>\n      </ul>\n\n      <h3>4つのレベル</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>レベル1、上がる・下がる：</strong>3〜4音。メロディがどこで上がり、どこで下がるかが決め手です。</li>\n        <li><strong>レベル2、正確なフレット：</strong>5音。1つの数字が1〜2フレットずれているか、2つの音が入れ替わっています。</li>\n        <li><strong>レベル3、リズムつきのリフ：</strong>静かなクリック4回のあとに1小節。符尾と連桁が、短い音を示します。</li>\n        <li><strong>レベル4、間違いを見つける：</strong>タブ譜は1つだけで、その中の数字が1つ間違っています。違って聞こえる音を見つけましょう。最初の音はいつも合っています。間違えたら、<strong>書かれたとおり</strong>と<strong>弾かれたとおり</strong>を聴き比べてください。</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>速すぎるときは</h4>\n        <p>テンポを下げましょう。ハミングも役に立ちます。音を歌ってみると、次の音が高いか低いかがわかりやすくなります。</p>\n      </div>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>低い音を聴く</h4>\n        <p>ここではヘッドホンがおすすめです。スマートフォンのスピーカーでは、低いベース音がほとんど聞こえません。</p>\n      </div>\n    "},"tablature-symbols":{"tagClass":"tag-lilac","tag":"仕組み • タブ譜","title":"「奏法記号」の仕組み","lead":"数字は押さえる場所を、記号は弾き方を示します。ここでは、印刷譜の形と、ネットのタブ譜での形の両方を覚えます。","sections":"\n      <h3>1回の流れ</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. 読む：</strong>記号を見て意味を選ぶ問題と、その逆の問題があります。迷ったら<strong>ヒント</strong>を使いましょう。</li>\n        <li><strong>2. 答える：</strong>答えると、記号の名前が表示され、その響きが鳴ります。先に出すと答えがわかってしまうからです。</li>\n        <li><strong>3. 間違えたとき：</strong>選んだ答えがどの記号のものかがわかり、もう一度答えられます。どちらの記号も、あとでまた出てきます。</li>\n      </ul>\n\n      <h3>レベル1：基本の記号</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>開放弦</strong><code>0</code>：弦を押さえずに弾きます。</li>\n        <li><strong>ミュート音</strong><code>x</code>：押さえるほうの手で弦に触れるだけです。はっきりした音ではなく、「カツッ」という音がします。</li>\n        <li><strong>縦に重なった数字：</strong>すべての音を同時に弾きます。</li>\n        <li><strong>ハンマリング・オン</strong><code>5h7</code>：弾くのは最初の音だけです。2つ目の音は、押さえるほうの指で弦を叩いて鳴らします。</li>\n        <li><strong>プリング・オフ</strong><code>7p5</code>：指を弦から離し、低いほうの音を鳴らします。</li>\n        <li><strong>スライド</strong><code>5/7</code>と<code>7&#92;5</code>：指を弦の上で、次の数字まで上か下へ滑らせます。</li>\n        <li><strong>チョーキング（ベンド）</strong><code>7b8</code>：弦を横に押して、音を高くします。</li>\n        <li><strong>ヴィブラート</strong><code>7~</code>：押さえている指で弦を軽く動かし、音を揺らします。</li>\n      </ul>\n\n      <h3>レベル2：そのほかの記号</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>半音チョーキング</strong><code>7b8</code>：矢印に½と書かれています。半音、つまり1フレット分押し上げます。</li>\n        <li><strong>1音チョーキング</strong><code>7b9</code>：矢印に「full」と書かれています。全音、つまり2フレット分押し上げます。</li>\n        <li><strong>チョーキングとリリース</strong><code>7b9r7</code>：押し上げてから、弦を元に戻します。</li>\n        <li><strong>ブリッジミュート</strong><code>PM---</code>：弾くほうの手の側面を、ブリッジのところで弦に軽くのせます。短く、こもった音になります。破線は、どこまで続くかを示します。</li>\n        <li><strong>レット・リング</strong><code>let ring---</code>：音を止めずに、重ねて響かせます。</li>\n        <li><strong>ナチュラル・ハーモニクス</strong><code>&lt;12&gt;</code>：フレットの真上で、押さえずに弦に触れます。鐘のように明るい音がします。</li>\n        <li><strong>タッピング</strong><code>12t</code>：弾くほうの手の指で、フレットを叩きます。</li>\n        <li><strong>トリル</strong><code>5tr7</code>：2つの音をすばやく行き来します。</li>\n        <li><strong>ダウン・ピッキング</strong><code>d</code>：床のほうへ、下向きに弾きます。印刷譜の記号は四角く、下が開いています。</li>\n        <li><strong>アップ・ピッキング</strong><code>u</code>：上向きに弾きます。印刷譜の記号はVの形です。</li>\n        <li><strong>かっこ付きの数字</strong><code>(5)</code>：音がそのまま響き続けているか、弱く弾くかのどちらかです。どちらなのかは、タブ譜の凡例でわかります。</li>\n      </ul>\n\n      <h3>レベル3：耳で</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>聴く：</strong>どの答えも、同じフレットから始まります。よく聴いて、合う記号を選びましょう。</li>\n        <li><strong>上がるとき：</strong>ハンマリングでは、2つ目の音が弾き直さずに跳び上がります。スライドではフレットごとに進み、チョーキングでは段差なく上がります。</li>\n        <li><strong>下がるとき：</strong>弾き直しが聞こえますか？ それなら、両方の音を弾いています。プリングでは音がすぐに下がり、スライドでは間のフレットの音が一瞬聞こえます。</li>\n        <li><strong>1つの音：</strong>そのままですか、揺れますか、1フレット分または2フレット分上がりますか？</li>\n        <li><strong>聴き比べる：</strong>間違えたときは、<strong>自分の答え</strong>と<strong>正解</strong>で両方の響きを聴けます。</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>決まった標準はない</h4>\n        <p>タブ譜の書き方はまちまちです。同じ記号でも、形や意味が違うことがあります。始めか終わりに凡例があることが多く、それが決め手になります。</p>\n      </div>\n    "},"tablature-chords":{"tagClass":"tag-lilac","tag":"仕組み • タブ譜","title":"「タブ譜のコード」の仕組み","lead":"タブ譜では、コードは数字の並びです。数字を1つずつ読むのではなく、並びを一目で見分けられるようになりましょう。","sections":"\n      <h3>1回の流れ</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. 見る：</strong>縦に重なった数字は同時に、横に並んだ数字は順番に弾きます。数字のない線の弦は鳴りません。</li>\n        <li><strong>2. 必要なら聴く：</strong><strong>コードを聴く</strong>でコードが鳴ります。メジャーかマイナーかも、耳で確かめられます。</li>\n        <li><strong>3. 答える：</strong>合う名前をタップします。続けて、コードの構成音が表示されます。</li>\n        <li><strong>4. 間違えたとき：</strong>選んだコードの見分け方が表示されます。<strong>自分の答え</strong>と<strong>正解</strong>で、響きを聴き比べられます。</li>\n      </ul>\n\n      <h3>4つのレベル</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>レベル1、オープンコード：</strong>開放弦を使う8つのコード。まず同時に、次に1音ずつ。</li>\n        <li><strong>レベル2、七の和音：</strong>7thを加えた8つのオープンコード。響きに緊張が加わります。</li>\n        <li><strong>レベル3、分散和音：</strong>レベル1と2のコードを、アルペジオの形で。数字を頭の中で1つのコードにまとめましょう。</li>\n        <li><strong>レベル4、バレーコードとパワーコード：</strong>この形はそのままずらせて、名前もいっしょに変わります。パワーコードは根音と5度だけなので、メジャーでもマイナーでもありません。</li>\n      </ul>\n\n      <h3>見るポイント</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>いちばん下の数字：</strong>この練習のコードは、どれもいちばん低い音が根音です。</li>\n        <li><strong>同じ数字、違う弦：</strong>EメジャーとAマイナーは、並びがほとんど同じです。Aマイナーでは、1本上の線にずれています。</li>\n        <li><strong>メジャーかマイナーか：</strong>違いは数字1つ、1フレット分だけです。</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>1つのコード、たくさんの形</h4>\n        <p>どのコードも、いろいろな場所で弾けます。レベル1〜3ではいつも同じ形、レベル4では2か所に出てくるコードもあります。もっと知りたいときは、「ツール」の指板を開きましょう。</p>\n      </div>\n    "},"tablature-place":{"tagClass":"tag-lilac","tag":"仕組み • タブ譜","title":"「フレットを探す」の仕組み","lead":"ここでは、自分で場所を決めます。音やコードを読んで、指板の弦とフレットをタップしましょう。","sections":"\n      <h3>1回の流れ</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. 読む：</strong>ステージに音名かコード名が表示されます。指板はタブ譜と同じ向きで、いちばん上が高い弦です。</li>\n        <li><strong>2. 置く：</strong>弦とフレットをタップします。どの音も鳴ります。コードでは、2回目のタップで音が<strong>X</strong>（弾かない弦）に変わり、3回目で消えます。同じ弦の別のフレットをタップすると、指が移ります。</li>\n        <li><strong>3. 確認する：</strong>単音はすぐに判定されます。コードは、形ができたら<strong>確認</strong>をタップします。</li>\n        <li><strong>4. 間違えたとき：</strong>合わないところだけに印が付きます。<strong>正解</strong>で、コードの本来の響きを聴けます。<strong>次へ</strong>で答えが表示されます。</li>\n      </ul>\n\n      <h3>5つのレベル</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>レベル1、1つの音：</strong>4フレットまでの幹音。正しい場所を1か所見つければ十分で、ほかの場所は輪で示されます。</li>\n        <li><strong>レベル2、すべての場所：</strong>12フレットまでを区切って、12の音すべてを扱います。その音がある場所を、全部探しましょう。</li>\n        <li><strong>レベル3、オープンコード：</strong>開放弦を使う8つのコード。</li>\n        <li><strong>レベル4、七の和音：</strong>7thを加えた8つのオープンコード。</li>\n        <li><strong>レベル5、バレーコードとパワーコード：</strong>9フレットまでの、開放弦を使わないずらせる形。</li>\n      </ul>\n      <p>レベル1と2はベースでも練習できます。コードのレベルはギターだけです。</p>\n\n      <h3>正解になる形</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>コードの音だけ：</strong>余分な音も、足りない音もないこと。七の和音では、よく使うC7のように、5度を省いてもかまいません。</li>\n        <li><strong>根音がいちばん下：</strong>いちばん低い音が根音です。</li>\n        <li><strong>弾ける形：</strong>指4本で押さえられること。いちばん有名な形でなくてもよく、弦が3本で足りることもよくあります。</li>\n        <li><strong>鳴らさない弦：</strong>Xの付いた弦も、触れていない弦も扱いは同じで、どちらも鳴りません。Xは考えを整理するためのもので、必須ではありません。鳴らす開放弦には0を付けます。</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>キーボードで操作する</h4>\n        <p>矢印キーで指板の上を移動し、Enterかスペースでその場所をタップ、Deleteでその弦を消します。キーボードショートカットをオンにすると、数字キーで今の弦のそのフレットに置けます。</p>\n      </div>\n    "},"tablature-dictation":{"tagClass":"tag-lilac","tag":"仕組み • タブ譜","title":"「タブ譜の聴音」の仕組み","lead":"短いフレーズを聴いて、1音ずつタブ譜に書き取ります。曲を耳コピするときに必要な力です。","sections":"\n      <h3>1回の流れ</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. 聴く：</strong>フレーズはすぐに流れます。<strong>フレーズを聴く</strong>で、何度でも繰り返せます。印がタブ譜の上を動き、今鳴っている音を示します。</li>\n        <li><strong>2. 書く：</strong>指板の弦とフレットをタップします。音が鳴り、タブ譜の印の場所に数字が入って、次の場所へ進みます。</li>\n        <li><strong>3. 比べる：</strong><strong>自分のタブ譜</strong>で、ここまで書いた音を聴けます。タブ譜の場所をタップすると、その音を聴いて直せます。削除キーで音を消せます。</li>\n        <li><strong>4. 確認する：</strong><strong>確認</strong>をタップするまで、判定はされません。合っている音にはチェックが付いて、そのまま残ります。最初に間違えた音については、高すぎるか低すぎるかがわかります。</li>\n      </ul>\n      <p><strong>次へ</strong>をタップすると答えが出て、タブ譜全体が表示されます。</p>\n\n      <h3>4つのレベル</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>レベル1、短いフレーズ：</strong>3〜4音。最初の音は書かれています。</li>\n        <li><strong>レベル2、5つの音：</strong>短いメロディ。最初の音は書かれています。</li>\n        <li><strong>レベル3、リフ：</strong>1小節。リズムは線の下に書かれているので、音を見つけます。静かな4拍のカウントで始まります。</li>\n        <li><strong>レベル4、最初の音なし：</strong>メロディとリフ。最初の音も自分で見つけます。</li>\n      </ul>\n\n      <h3>正解になる音</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>決め手は音：</strong>同じ音を、いくつかの弦で弾けることがよくあります。高さがぴったり同じなら、どの場所でも正解です。</li>\n        <li><strong>範囲が手がかり：</strong>フレーズの音はすべて、見えている5フレットの中にあります。</li>\n        <li><strong>数えるのは1回目：</strong>そのあとは、落ち着いて直せます。</li>\n      </ul>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>ベースの場合</h4>\n        <p>ここではヘッドホンがおすすめです。スマートフォンのスピーカーでは、低いベース音がほとんど聞こえません。</p>\n      </div>\n\n      <div class=\"article-highlight-box\">\n        <h4>キーボードで操作する</h4>\n        <p>矢印キーで指板の上を移動し、Enterかスペースで音を書き、Deleteで消します。キーボードショートカットをオンにすると、数字キーで今の弦のそのフレットを書けます。</p>\n      </div>\n    "}};
const RHYTHM_INSTRUMENTS_DATA_JA = [{"category":"drumset","tag":"ドラムセット • 低音の土台","tagClass":"tag-peach","name":"バスドラム／キック","role":"重さと、胸に響く衝撃（低域、約50〜120 Hz）","earTip":"強い拍に鳴る、深く乾いた衝撃です。ベースと溶け合って、低音の土台を作ります。","desc":"ドラムセットでいちばん大きな太鼓で、足のペダルで鳴らします。強い拍（たいてい1と3、ダンス音楽では一定の4つ打ち）を支え、ベースとぴったりかみ合います。","rhythmKey":"inst-kick","btnLabel":"キックの拍を聴く"},{"category":"drumset","tag":"ドラムセット • バックビートの一打","tagClass":"tag-peach","name":"スネアドラム","role":"2・4拍目の鋭いアクセント","earTip":"ミックスのちょうどまん中で鳴る、短く鞭のような音です。ほとんどのポップスやロックのビートの背骨になります。","desc":"太鼓の底に張られた金属の響き線が、打つたびに震えます。ポップスやロックの鋭い音、かすかなゴーストノート、細かなロールを生み出します。","rhythmKey":"inst-snare","btnLabel":"スネアとロールを聴く"},{"category":"drumset","tag":"ドラムセット • 細かな分割","tagClass":"tag-peach","name":"ハイハットとシンバル（ライド／クラッシュ）","role":"細かな刻みと場面の合図","earTip":"周波数のいちばん上で、銀色に明るくきらめきます。閉じるときりっと短く、開くと広がりのある音になります。","desc":"足で操作する2枚のシンバル（ハイハット）が、流れるような8分や16分を刻みます。大きなライドシンバルはジャズのスウィングを運び、クラッシュシンバルはサビの始まりを輝かせます。","rhythmKey":"inst-hat","btnLabel":"ハイハットの刻みを聴く"},{"category":"drumset","tag":"ドラムセット • 旋律的なフィル","tagClass":"tag-peach","name":"タム（ラックタムとフロアタム）","role":"つなぎ、フィル、転がるようなロール","earTip":"響き線の音がない、丸く空洞のある太鼓の音です。高い音から低い音へ、段階的に下がっていきます。","desc":"響き線のない、大きさの違う太鼓です。高い音から低い音へ調律されていて、転がるように下がりながら、Aメロからサビへつなぎます。","rhythmKey":"inst-toms","btnLabel":"タムのフィルを聴く"},{"category":"world","tag":"手で叩く打楽器 • 万能選手","tagClass":"tag-lilac","name":"カホン（箱型の太鼓）","role":"持ち運べるアコースティックなミニドラム","earTip":"中央を叩いた温かく木質の低音と、上のふちを叩いた乾いたスネアのような音が交代します。","desc":"ペルー生まれの、またがって座る木の箱です。中央近くを叩くとキックのような低音、上のふちを叩くと内側の響き線が鳴ります。","rhythmKey":"inst-cajon","btnLabel":"カホンのグルーヴを聴く"},{"category":"world","tag":"手で叩く打楽器 • ラテンとポップス","tagClass":"tag-lilac","name":"コンガとボンゴ","role":"転がるグルーヴと、歯切れよい飾り","earTip":"手で叩く、温かくはっきりした高さの組太鼓です。金属的ではなく、転がるように自然に響きます。","desc":"アフロ・キューバ音楽の、背の高い組太鼓です。コンガは歌うように転がるトゥンバオのグルーヴを支え、小さなボンゴは、その上で鋭く高いアクセントをきらめかせます。","rhythmKey":"inst-conga","btnLabel":"コンガのトゥンバオを聴く"},{"category":"world","tag":"手とオーケストラの打楽器","tagClass":"tag-lilac","name":"ジャンベ、ダルブッカ、ティンパニ","role":"ささやきから雷鳴までの強弱","earTip":"鞭のような高い音と、豊かな低音。ティンパニでは、はっきりした音の高さまで聞こえます。","desc":"西アフリカのジャンベのような杯型の太鼓は、深い低音と鋭い高音を合わせもちます。交響楽団では、ペダルで調律するティンパニが、雷のようなリズムにはっきりした音の高さを加えます。","rhythmKey":"inst-djembe-timpani","btnLabel":"ジャンベとティンパニを聴く"},{"category":"world","tag":"鍵盤打楽器 • 旋律的","tagClass":"tag-lilac","name":"マリンバ、シロフォン、ヴィブラフォン、グロッケンシュピール","role":"リズムに、旋律と和音まで","earTip":"マリンバは温かく木質で短い音。ヴィブラフォンは、漂うようなトレモロをともない、やわらかく金属的にきらめきます。","desc":"ピアノの鍵盤のように木や金属の板が並びます。多くは下に共鳴管があります（グロッケンシュピールにはありません）。<strong>マリンバ</strong>（低く温かい）と<strong>シロフォン</strong>（明るく乾いた）は堅い木、<strong>ヴィブラフォン</strong>（ペダルとモーターのトレモロつき、ジャズで大人気）と<strong>グロッケンシュピール</strong>（鉄琴）は金属でできています。","demos":[{"label":"マリンバ（木のアルペジオ）","style":"marimba","notes":"C4,E4,G4,B4,C5,G4,E4,C4","dur":0.55,"step":155,"articulation":"arpeggio"},{"label":"ヴィブラフォン（ジャズのきらめき）","style":"vibraphone","notes":"F4,A4,C5,E5,G5","dur":1.55,"step":170,"articulation":"arpeggio"}]},{"category":"small","tag":"リズムの基準 • 木","tagClass":"tag-sage","name":"クラベスとウッドブロック","role":"くっきりと正確なタイミングの羅針盤","earTip":"余韻のない、とても乾いた高い木の音です。大音量のホーンセクションの中でも、まっすぐ抜けて聞こえます。","desc":"打ち合わせて鳴らす、よく響く2本の堅い木の棒です。片手に収まる小ささでも、明るい音がビッグバンド全体を突き抜けます。サルサやラテンのグルーヴの背骨、3–2のソン・クラーベを刻みます。","rhythmKey":"inst-clave","btnLabel":"3–2ソン・クラーベを聴く"},{"category":"small","tag":"小物打楽器 • 動き","tagClass":"tag-sage","name":"シェイカー、マラカス、タンバリン","role":"前へ進む勢いと、軽やかな質感","earTip":"高域で均等に鳴る細かな粒の音が、拍を軽やかに前へ運びます。","desc":"粒の入ったシェイカーが、途切れない16分音符の波を織りなし、キックとスネアの間をつなぎます。ゆっくりした曲にも、すぐに勢いが生まれます。","rhythmKey":"inst-shaker","btnLabel":"シェイカーの重なりを聴く"},{"category":"small","tag":"小物打楽器 • 金属","tagClass":"tag-sage","name":"カウベル、アゴゴ、トライアングル","role":"よく通る裏拍と、明るいアクセント","earTip":"明るく、少し抑えた金属の一打。独特の響きが、ミックスの中からくっきり浮かび上がります。","desc":"よく通る金属の音は、ファンク、ディスコ、ラテンのフックで大人気です。2つの高さで呼びかけ合う、アゴゴベルもその1つです。","rhythmKey":"inst-cowbell","btnLabel":"カウベルのリフを聴く"},{"category":"small","tag":"これも忘れずに！","tagClass":"tag-sage","name":"エレキベース、コントラバス、リズムギター","role":"リズムとハーモニーをつなぐ橋","earTip":"低いベース音はキックとぴったり重なり、2・4拍目の歯切れよいギターのコードは、2つ目のスネアのように働きます。","desc":"グルーヴはドラムだけのものではありません！ キックとベースがかみ合ってリズム隊の原動力になり、ギターやクラビネットの歯切れよいカッティングは、音の高さをもつ打楽器のように働きます。","ensembleKey":"ens-rhythm-section","btnLabel":"リズム隊の合奏を聴く"}];
const INSTRUMENT_MODULES_DATA_JA = {"strings":{"title":"擦弦楽器","subtitle":"弓の物理、オーケストラの弦楽器、音域と奏法","intro":{"tag":"物理と楽器作り","tagClass":"tag-peach","chip":"ヘルムホルツのスティック・スリップ運動","heading":"弓が弦を歌わせる仕組み","body":"粘りのある<em>松脂</em>を塗った馬の尾の毛が、1秒に何百回も弦を捕まえては放し、規則正しくくっつきと滑りを繰り返します。カエデを削った<em>駒</em>がその振動をトウヒの表板へ伝え、中の魂柱と力木が響きを整えます。フレットがないので、奏者はどの音も自由に、純正な高さに合わせられます。"},"items":[{"name":"ヴァイオリン","tag":"弦楽器のソプラノ","tagClass":"tag-peach","range":"G3〜A7","tuning":"5度調弦：G3 – D4 – A4 – E5","role":"主旋律、輝き、軽快な技巧","earTip":"弦楽器でいちばん高い音域を受け持ち、明るく歌い、軽やかに動きます。速い走句も羽のように軽く鳴ります。","desc":"弦楽器の中で、いちばん高く、いちばん身軽な楽器です。オーケストラでは第1ヴァイオリン（高い主旋律が多い）と第2ヴァイオリン（内声やハーモニー）に分かれます。短く軽い弦は、とても速い走句にもはっきり応えます。","demos":[{"label":"ヴァイオリンを弓で（レガート）","style":"violin","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":310,"articulation":"legato"},{"label":"ヴァイオリンを指で（ピッツィカート）","style":"pizzicato","notes":"G4,B4,D5,G5,D5,B4","dur":0.45,"step":210}]},{"name":"ヴィオラ","tag":"弦楽器のアルト","tagClass":"tag-sage","range":"C3〜E6","tuning":"5度調弦：C3 – G3 – D4 – A4","role":"温かい内声と、渋い対旋律","earTip":"ヴァイオリンよりやわらかく、ビロードのようで、少し陰りと哀愁があります。高音と低音をつなぐ、温かい真ん中の声です。","desc":"ヴァイオリンより5度低く、楽譜はふつう<em>アルト記号</em>で書かれます。低い音域に対して胴が理想より少し小さいため、ヴィオラならではの、陰りのある表情豊かな音色になります。","demos":[{"label":"ヴィオラ（ビロードのようなレガート）","style":"viola","notes":"C3,E3,G3,A3,G3,D4","dur":1,"step":350,"articulation":"legato"}]},{"name":"チェロ（ヴィオロンチェロ）","tag":"テノールとバリトン","tagClass":"tag-lilac","range":"C2〜A5","tuning":"5度調弦：C2 – G2 – D3 – A3","role":"豊かな土台と、歌うようなソロ","earTip":"人の歌声に驚くほど近い楽器です。低音は深く豊かに響き、高音は温かく情熱的です。","desc":"ヴィオラよりちょうど1オクターブ低く、人の声の音域によく似ています。低い弦は深い温かさを支え、いちばん高いA線は、バリトンからテノールの声のように切々と歌います。","demos":[{"label":"チェロのカンティレーナ（レガート）","style":"cello","notes":"C2,G2,E3,D3,C3,G3","dur":1.05,"step":370,"articulation":"legato"}]},{"name":"コントラバス（ウッドベース）","tag":"いちばん低い土台","tagClass":"tag-peach","range":"E1（延長装置つきはC1）〜G4","tuning":"4度調弦：E1 – A1 – D2 – G2","role":"オーケストラの低音とジャズのウォーキングベース","earTip":"弓では深くうなるように、ジャズのウォーキングベースのように指ではじくと、丸く木の温もりのある音になります。","desc":"指の幅に無理が出ないよう、5度ではなく<em>4度</em>で調弦します。実際の音は、楽譜より<strong>1オクターブ低く</strong>響きます。弓でゆったり弾けばオーケストラに深みを与え、ピッツィカートではジャズやアコースティックのスウィングを支えます。","demos":[{"label":"コントラバスを弓で（オーケストラ）","style":"contrabass","notes":"E1,A1,D2,G2","dur":1.05,"step":420,"articulation":"legato"},{"label":"ジャズのウォーキングベース（ピッツィカート）","style":"pizzicato","notes":"C2,E2,G2,A2,Bb2,A2,G2,E2","dur":0.42,"step":270}]},{"name":"ヴィオラ・ダ・ガンバ、ハーディングフェーレ、エレキヴァイオリン","tag":"古楽、民俗音楽、電気楽器","tagClass":"tag-sage","range":"A1〜A7（楽器による）","tuning":"ガンバ：フレットつきの6〜7弦 • エレキヴァイオリン：ヴァイオリンと同じ","role":"古楽、北欧の民俗音楽、ロックやポップスのライブ","earTip":"ガンバは銀のように繊細で親密な音、ハーディングフェーレは共鳴弦がきらめく余韻を加え、エレキヴァイオリンはエレキギターのようにエフェクトをかけられます。","desc":"ヴァイオリン属が広まる前、ルネサンスとバロックの時代には、6〜7本のガット弦と、巻き付けたフレットをもつ<em>ヴィオラ・ダ・ガンバ</em>が活躍しました。ノルウェーの<em>ハーディングフェーレ</em>は、共鳴弦で響きを豊かにします。現代の<em>エレキヴァイオリン</em>や<em>エレキチェロ</em>は、空洞の胴の代わりにピックアップを使い、リバーブやディレイ、オーバードライブをかけます。","demos":[{"label":"幻想的なハーモニクスを聴く","style":"strings-harmonics","notes":"E5,B5,E6","dur":1.25,"step":440,"articulation":"legato"}]}],"extraBox":{"heading":"弦楽器の主な奏法を聴き比べる","facts":[{"title":"アルコとピッツィカート","text":"<em>アルコ</em>は弓でなめらかに弾き、長い旋律に向きます。<em>ピッツィカート</em>は指ではじき、短く温かい、打楽器のような音になります。"},{"title":"スピッカートとマルトレ","text":"<em>スピッカート</em>は弓を弦の上で軽く跳ねさせ、きらきらと軽快に響きます。<em>マルトレ</em>は鋭く、歯切れよく弾き始めます。"},{"title":"トレモロとスル・ポンティチェロ","text":"弓を細かく往復させると、震えるような緊張感が生まれます（映画のサスペンスの定番です）。駒のすぐそば（<em>スル・ポンティチェロ</em>）で弾くと、ガラスのように冷たく、不気味な音になります。"},{"title":"ハーモニクスとコン・ソルディーノ","text":"弦の節に軽く触れると、鐘のような神秘的な倍音だけが残ります。駒に弱音器を付ける（<em>コン・ソルディーノ</em>）と、絹をかけたような音になります。"}],"demos":[{"label":"アルコ（弓で）","style":"violin","notes":"D4,F#4,A4,D5","dur":0.9,"step":300,"articulation":"legato"},{"label":"スピッカート（跳ねる弓）","style":"violin","notes":"D4,F#4,A4,D5,A4,F#4","dur":0.4,"step":190,"articulation":"staccato"},{"label":"トレモロ（緊張感）","style":"strings","notes":"D4,F4,A4","dur":1.6,"step":0,"articulation":"tremolo"},{"label":"コン・ソルディーノ（弱音器つき）","style":"strings-sordino","notes":"D4,F#4,A4,D5","dur":0.95,"step":320,"articulation":"legato"}]}},"woodwinds":{"title":"木管楽器","subtitle":"エアリード、シングルリードとダブルリード、音色、サクソフォン","intro":{"tag":"空気の柱の音響","tagClass":"tag-sage","chip":"3つの発音の仕組み","heading":"金属のサクソフォンが木管楽器なのはなぜ？","body":"分類を決めるのは材料ではありません（今のフルートは銀や金、サクソフォンは真ちゅうです）。決め手は<strong>音の出し方と音孔</strong>です。息が鋭い縁に当たって割れるか（フルート）、1枚または2枚の葦のリードがマウスピースで振動して、空気の柱を鳴らします。"},"items":[{"name":"フルートとピッコロ","tag":"息を縁に当てる（リードなし）","tagClass":"tag-peach","range":"C4〜D7（ピッコロはD5〜C8）","tuning":"C管・実音（ピッコロは1オクターブ上）","role":"銀色の高音、トリル、鳥の声の色彩","earTip":"息の気配をまとった、清らかな銀色の音です。角がほとんどなく、どのリード楽器よりも澄んでいます。","desc":"息が歌口の縁に当たって割れ、すばやく内と外へ振れます。低い音は息まじりで暗く、第3オクターブは銀色に輝いてよく通ります。小さなピッコロは、オーケストラ全体のいちばん上で響くことも多い楽器です。","demos":[{"label":"フルート（歌うようなレガート）","style":"flute","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":290,"articulation":"legato"}]},{"name":"リコーダーとパンフルート","tag":"ブロックのある笛と、管を並べた笛","tagClass":"tag-sage","range":"実音F3〜D7（バスからソプラノのリコーダー）","tuning":"ふつうC管（ソプラノ／テナー）かF管（アルト／バス）","role":"バロックの室内楽、民俗音楽、学校の音楽","earTip":"まっすぐで、木そのものの素朴な音です。ヴィブラートは少なく、フルートよりくっきりしていて、音の始まりに小さな息の音がします。","desc":"<em>リコーダー</em>では、はめ込まれた木のブロックが、息を鋭い縁へまっすぐ導きます。リコーダーの合奏には、小さなソプラニーノから人の背丈ほどのコントラバスまであります。<em>パンフルート</em>では、1つの音ごとに長さの違う管があります。","demos":[{"label":"リコーダー（澄んだ木の音）","style":"recorder","notes":"C5,D5,E5,G5,E5,C5","dur":0.85,"step":260,"articulation":"legato"}]},{"name":"オーボエとイングリッシュ・ホルン","tag":"ダブルリード（細い円すい管）","tagClass":"tag-lilac","range":"B♭3〜A6（F管のイングリッシュ・ホルンは実音E3〜C6）","tuning":"オーボエはC管 • チューニングのA4を出す楽器","role":"オーケストラの音の基準、胸を打つソロ","earTip":"芯があって少し鼻にかかった、心のこもった音は、すぐにそれとわかり、オーケストラの中からくっきり浮かび上がります。","desc":"細い円すい管の中で、束ねたごく薄い2枚の葦が互いに振動し、倍音の多い、訴えるような歌声を生みます。息の強さで高さがほとんど変わらないため、オーケストラ全体が<strong>オーボエのA4</strong>に合わせます。大きめのアルトの仲間イングリッシュ・ホルンは、洋梨形のベルをもち、哀愁のあるソロにぴったりです。","demos":[{"label":"オーボエ（ダブルリードのレガート）","style":"oboe","notes":"A4,C5,E5,D5,C5,A4","dur":0.95,"step":330,"articulation":"legato"}]},{"name":"クラリネットとバスクラリネット","tag":"シングルリード（円筒管）","tagClass":"tag-sage","range":"実音D3〜B♭6（バスクラリネットはB♭1まで）","tuning":"ふつうB♭管かA管（移調楽器）","role":"ビロードの低音から、熱いジャズやクレズマーまで","earTip":"低い音はビロードのようにやわらかく、うつろな木の響き（主に奇数倍音）。高くなると、澄んで丸く、軽やかになります。","desc":"円筒形の管で、1枚の葦のリードが固いマウスピースに当たって振動します。音響の面白いところは、片側が閉じた管のようにふるまうことです。そのため、暗い<em>シャリュモー</em>音域では奇数倍音が中心になり、息を強めると、ふつうのオクターブではなく<strong>12度（オクターブ＋5度）</strong>上へ跳びます。","demos":[{"label":"クラリネット（シャリュモーから明るい音域へ）","style":"clarinet","notes":"D3,F3,A3,C4,E4,A4","dur":0.95,"step":300,"articulation":"legato"}]},{"name":"ファゴットとコントラファゴット","tag":"ダブルリード（低音）","tagClass":"tag-peach","range":"B♭1〜E5（コントラファゴットはB♭0まで）","tuning":"C管・実音（U字に折り曲げた管）","role":"乾いたスタッカートの低音と、歌うテノール","earTip":"短くタンギングすると、乾いて歯切れよく、いたずらっぽい音。レガートでは、哀愁のあるバリトンのように温かい木の響きになります。","desc":"約2.6 mの円すい形の木の管が、U字に折り曲げられています。低音を短く吹くと歯切れよくユーモラスに、中音域をレガートで吹くと、人のバリトンのように温かく歌います。コントラファゴットは楽譜より1オクターブ低く響き、B♭0まで届きます。","demos":[{"label":"ファゴットのスタッカート（乾いた音）","style":"bassoon","notes":"Bb1,F2,Bb2,D3,F3,D3","dur":0.5,"step":240,"articulation":"staccato"},{"label":"ファゴットのレガート（テノール音域）","style":"bassoon","notes":"F2,A2,C3,D3,C3","dur":0.95,"step":340,"articulation":"legato"}]},{"name":"サクソフォン属（ソプラノ、アルト、テナー、バリトン）","tag":"木管と金管をつなぐ現代の楽器","tagClass":"tag-lilac","range":"実音D♭2〜E♭6（全種類で）","tuning":"E♭管（アルト／バリトン）とB♭管（ソプラノ／テナー）が交互","role":"ジャズ、ビッグバンド、ファンク、ソウル、ポップスのソロ","earTip":"クラリネットより温かく力強く、オーボエより丸い音。声のような独特の鋭さがあります。","desc":"1840年ごろ、アドルフ・サックスが発明した音響のハイブリッドです。クラリネットのような鳴らしやすいシングルリードと、太く広がる真ちゅうの円すい管を組み合わせました。息を強めるとふつうにオクターブ上がり、金管のようによく通り、木管のように軽快です。ささやくようなサブトーンから荒々しいグロウルまで、自在に変化します。","demos":[{"label":"アルト／テナーサックス（ブルースのフレーズ）","style":"sax","notes":"C4,Eb4,F4,F#4,G4,Bb4","dur":0.95,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"音色の比較と移調楽器","facts":[{"title":"同じA4、4つの違う世界","text":"まったく同じ<strong>A4（440 Hz）</strong>を、続けて聴き比べましょう。<em>フルート</em>は軽く澄み、<em>オーボエ</em>は芯があって少し鼻にかかり、<em>クラリネット</em>は丸くうつろで、<em>サクソフォン</em>は温かく力強く響きます。"},{"title":"管楽器の楽譜がB♭、E♭、Fで書かれるのはなぜ？","text":"アルトとバリトンのサックスを持ち替えても、クラリネットの種類を替えても、同じ指づかいで吹けるようにするためです。B♭管のトランペットやテナーサックスで、書かれた<em>C</em>を吹くと、実音の<em>B♭</em>が鳴ります（全音1つ低い音。テナーサックスはさらに1オクターブ下）。"},{"title":"オーケストラの色を混ぜる","text":"音色のそろった弦楽器と違い、木管楽器はどれも個性的な倍音をもっています。だから作曲家は好んで混ぜます。フルート＋オーボエは輝きに芯を、クラリネット＋ホルンはとろけるようなやわらかさを生みます。"}],"demos":[{"label":"フルートのA4","style":"flute","notes":"A4","dur":1.35,"step":0},{"label":"オーボエのA4（チューニングの音）","style":"oboe","notes":"A4","dur":1.35,"step":0},{"label":"クラリネットのA4","style":"clarinet","notes":"A4","dur":1.35,"step":0},{"label":"サクソフォンのA4","style":"sax","notes":"A4","dur":1.35,"step":0}]}},"brass":{"title":"金管楽器","subtitle":"自然倍音列、バルブ、スライド、ミュートを聴き比べる","intro":{"tag":"唇の振動","tagClass":"tag-lilac","chip":"倍音＋管の長さ","heading":"震えているのは金属ではなく、唇！","body":"トランペット、ホルン、トロンボーン、テューバでは、奏者の震える唇が、カップ形やじょうご形のマウスピースの中で生きた膜のように働きます。バルブを押さなければ、管の長さで決まる自然な<strong>倍音列</strong>の音だけが鳴ります（ビューグルと同じです）。<strong>バルブ</strong>や、伸び縮みする<strong>スライド</strong>で管の長さを変えることで、12の半音すべてが出せます。"},"items":[{"name":"トランペットとフリューゲルホルン","tag":"高音の金管（円筒管と円すい管）","tagClass":"tag-peach","range":"E3〜C6（実音）","tuning":"多くはB♭管かC管","role":"輝くファンファーレ、ビッグバンドのリード、晴れやかな旋律","earTip":"トランペットは明るく鋭く、堂々と輝きます。フリューゲルホルンは同じ音でも、はっきりとやわらかく、暗く、ビロードのようです。","desc":"トランペットの管は、約3分の2が細い円筒のままで、最後に広がります。そのため、強い音は明るく鋭く、刺激的です。姉妹の<em>フリューゲルホルン</em>は端から端までゆったり広がり、同じ音を、ジャズバラードのような暗く温かい響きで包みます。","demos":[{"label":"トランペットのファンファーレ（明るい）","style":"trumpet","notes":"C4,G4,C5,E5","dur":0.95,"step":290,"articulation":"legato"},{"label":"フリューゲルホルン（やわらかく暗い）","style":"flugelhorn","notes":"C4,G4,C5,E5","dur":1,"step":340,"articulation":"legato"}]},{"name":"ホルン（F／B♭ダブルホルン）","tag":"細い円すい管＋ベルの中の手","tagClass":"tag-sage","range":"B1〜F5（実音）","tuning":"F／B♭ダブルホルン","role":"壮大な映画音楽の主題と、オーケストラをつなぐ響き","earTip":"広々として気高く、丸い音。やわらかく花開くように鳴り始め、木管と金管の間で金色に輝きます。","desc":"約3.7 mの管を巻いた狩りの角笛から発展しました。倍音列の高いところを使うため、気高く輝く丸い響きになり、木管と重い金管をつなぎます。ベルに入れた右手で、音を暗くしたり、金属的な<em>ゲシュトップト／キュイヴレ</em>の鋭い音を出したりします。","demos":[{"label":"ホルンの呼び声（5度と3度）","style":"horn","notes":"F3,C4,F4,A4","dur":1.05,"step":380,"articulation":"legato"}]},{"name":"トロンボーン（テナーとバス）","tag":"切れ目のないスライド（7ポジション）","tagClass":"tag-lilac","range":"E2〜F5（F管アタッチメントつきはC2まで、バストロンボーンはB1まで）","tuning":"移調しない実音表記（基音はB♭）","role":"豊かな和音、なめらかなグリッサンド、ジャズの力強さ","earTip":"堂々とした、明るい中低音の金管です。音から音へ切れ目なく滑るスライドのグリッサンドは、すぐにそれとわかります。","desc":"バルブの代わりに、なめらかなU字のスライドが、円筒管の長さを7つの半音ポジションで変えます。奏者は耳だけを頼りに音程を細かく整えられ、段差のない独特の<strong>グリッサンド</strong>もできます。","demos":[{"label":"トロンボーン（中低音の金管）","style":"trombone","notes":"Bb2,F3,Bb3,D4","dur":1,"step":330,"articulation":"legato"},{"label":"トロンボーンのグリッサンド（スライド）","style":"trombone-gliss","notes":"F3,Bb3","dur":1.2,"step":520}]},{"name":"テューバとユーフォニアム","tag":"太い円すい管の低音","tagClass":"tag-peach","range":"D1〜F4（コントラバステューバはB♭0まで）","tuning":"F管、E♭管、C管、B♭管","role":"堂々とした重低音と、とろけるような低音のハーモニー","earTip":"豊かで丸く、ビロードのように深く、とげがありません。金管全体を、厚いクッションのように支えます。","desc":"約3.7 m（F管）から5.5 m（B♭管）の、ゆったり広がる太い円すい管が、金属的な鋭さのない、とても温かく丸い土台を作ります。吹奏楽では、テューバと、よく歌う<em>ユーフォニアム</em>が、やわらかな低音を受け持ちます。","demos":[{"label":"テューバの土台（オクターブ＋5度）","style":"tuba","notes":"F1,C2,F2","dur":1.05,"step":420,"articulation":"legato"}]}],"extraBox":{"heading":"ミュートで変わる金管の音を聴き比べる","facts":[{"title":"ストレートミュート","text":"アルミやファイバー製の円すい形のミュートです。低音を減らし、トランペットやトロンボーンを、明るく金属的で鋭い音にします（ジャズや映画音楽）。"},{"title":"ハーマン（ワウワウ）ミュート","text":"マイルス・デイヴィスで有名になりました。ベルをぴったりふさぎ、中央の小さな管だけが開いています。親密でささやくような音になり、管の前で手を動かすと、おなじみの「ワウワウ」という声のような音が生まれます。マイルス自身は、この管を外して吹いていました。"},{"title":"カップミュートとプランジャー","text":"カップミュートは、鋭さを丸めて、くすんだやわらかい音にします。ビッグバンドの奏者は、ゴムの<em>プランジャー</em>をベルにかぶせたり開いたりして、楽器に「しゃべらせ」ます。"}],"demos":[{"label":"ミュートなしのトランペット","style":"trumpet","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"ストレートミュート（鋭い）","style":"brass-mute","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"ハーマン／ワウワウミュート","style":"brass-wah","notes":"G4,Bb4,C5,G4","dur":1.05,"step":340,"articulation":"legato"}]}},"keyboards":{"title":"鍵盤楽器","subtitle":"ハンマー、弦をはじく爪、オルガンのパイプ、電気機械式、ふいご","intro":{"tag":"たくさんの音を同時に","tagClass":"tag-peach","chip":"共通の鍵盤","heading":"1つの鍵盤、まったく違う音の世界","body":"ピアノ、チェンバロ、パイプオルガン、フェンダー・ローズ、アコーディオンは、どれも同じ、1オクターブ12鍵（白鍵7、黒鍵5）の配列です。1人で低音、和音、旋律を同時に弾けます。でも、鍵盤を押したときに中で起きることは、物理的にまったく違います。"},"items":[{"name":"アップライトピアノとグランドピアノ","tag":"弦を打つ（ハンマーアクション）","tagClass":"tag-peach","range":"A0〜C8（88鍵 • 27.5〜4,186 Hz）","tuning":"12平均律、ストレッチ調律（弦は約230本）","role":"クラシック、ジャズ、ポップス、作曲に使われる万能の楽器","earTip":"はっきりした、強弱の幅の広いハンマーの音と、長く自然な余韻。ささやきから雷鳴まで、とても表情豊かです。","desc":"フェルトのハンマーが、強く張られた鋼の弦（1音に最大3本！）を<strong>打ち</strong>、すぐに跳ね返るので、弦は自由に響きます。右の<em>ダンパーペダル</em>を踏むと、すべてのダンパーが同時に上がり、弾いていない弦も共鳴してきらめきます。","demos":[{"label":"グランドピアノ（ペダルつきのアルペジオ）","style":"piano","notes":"C3,G3,E4,G4,B4,D5","dur":1.25,"step":210,"articulation":"arpeggio"}]},{"name":"チェンバロ","tag":"弦をはじく（プレクトラム／爪）","tagClass":"tag-sage","range":"F1〜F6","tuning":"歴史的な音律も多い（ヴェルクマイスター／ヴァロッティ）","role":"バロックの通奏低音と、くっきりした銀色の響き","earTip":"金属的な銀色の音で、すばやくはじかれ、短く消えます。強弱はほとんど変わりません。まぎれもないバロックの響きです。","desc":"ハンマーではなく、小さな爪（昔はカラスの羽の軸、今はデルリン）が、鍵盤を押すと弦を<strong>はじきます</strong>。指の力では、音量はほとんど変わりません。変化は、ストップ（4'、8'、カプラー）の切り替えや、和音の厚さで作ります。明るい高次倍音が豊かです。","demos":[{"label":"チェンバロの銀色の音","style":"cembalo","notes":"D4,F4,A4,D5,C#5,D5","dur":0.72,"step":195,"articulation":"arpeggio"}]},{"name":"パイプオルガンとハーモニウム","tag":"気鳴楽器（風箱とストップ）","tagClass":"tag-lilac","range":"ペダルの32'（C0 ≈ 16.4 Hz）から1'のストップまで","tuning":"フィート数で分けるフルー管とリード管","role":"終わりのない持続音をもつ、壮大なポリフォニー","earTip":"弾き始めたあとも、音は消えません。鍵盤を離すまで、同じ強さで空間を満たします。","desc":"鍵盤やペダルを押すと弁が開き、何百、何千もの金属や木のパイプに風が送られます。<em>フルー管</em>は大きなリコーダーのように、<em>リード管</em>はクラリネットやトランペットのように鳴ります。音は、指を離す瞬間まで同じ強さで続きます。一方<strong>ハーモニウム</strong>は、金属のフリーリードで鳴る、アコーディオンやハーモニカの仲間です。","demos":[{"label":"パイプオルガン（フルオルガン）","style":"organ","notes":"C3,G3,C4,E4,G4","dur":2,"step":0}]},{"name":"フェンダー・ローズとステージピアノ","tag":"電気機械式の金属棒（タイン）","tagClass":"tag-peach","range":"73〜88鍵（E1〜E7）","tuning":"磁気ピックアップの上の金属棒","role":"ジャズ、ネオソウル、ポップスのバラード、ローファイ","earTip":"やわらかい基音の上に、小さな鐘のような温かい音が重なり、ゆるやかなトレモロで揺れることもよくあります。","desc":"伝説の<strong>フェンダー・ローズ</strong>は、フェルトやゴムのハンマーが、ギターのような磁気ピックアップの前で、本物の金属棒を打ちます。やさしく弾くと、澄んでビロードのように輝き、強く弾くと、あの温かく歪んだ音になります。今のステージピアノは、ローズ、ウーリッツァー、グランドピアノの音を、持ち運べる形で再現します。","demos":[{"label":"フェンダー・ローズ（ネオソウルのヴォイシング）","style":"rhodes","notes":"F3,A3,C4,E4,G4","dur":1.75,"step":110,"articulation":"arpeggio"}]},{"name":"ハモンドB3とクラビネット","tag":"トーンホイール、ドローバー、ファンクの名器","tagClass":"tag-sage","range":"2段の鍵盤＋ペダル鍵盤（C2〜C7）","tuning":"ドローバー9本＋回転式のレスリースピーカー","role":"ゴスペル、ソウル、ジャズトリオ、ファンク、クラシックロック","earTip":"鳴り始めの、打楽器のようなキークリック。クリームのようなオルガンの倍音と、渦を巻くレスリースピーカーの揺らぎ。","desc":"<strong>ハモンドB3</strong>は、回転するトーンホイールが電磁気で生み出すサイン波を、9本の<em>ドローバー</em>（オルガンのフィート数と同じ！）で混ぜ、回転する<em>レスリースピーカー</em>から鳴らします。電気機械式の<strong>クラビネット</strong>は、ゴムのパッドで本物の弦を打ちます。スティーヴィー・ワンダーのファンクでおなじみの音です。","demos":[{"label":"ハモンドのドローバー（ジャズのヴォイシング）","style":"hammond","notes":"G3,B3,D4,F4,A4","dur":1.65,"step":0}]},{"name":"アコーディオンとバンドネオン","tag":"フリーリード＋ふいご","tagClass":"tag-lilac","range":"F3〜A6（右手側。左手の低音はさらに低い）","tuning":"フリーリードの列（少しずらして調律し、ミュゼットの揺らぎを出すことも多い）","role":"タンゴ、シャンソン、ワールドミュージック、民俗音楽、現代音楽","earTip":"温かく呼吸するような蛇腹の音。少しずつ高さの違うリードの間に、繊細なうなり（トレモロ）が生まれます。","desc":"<em>蛇腹</em>を引いたり押したりすると、何十枚もの小さな金属のフリーリードに空気が流れます。弓で弾く弦楽器のように、音を伸ばしたまま大きくすることもできます（持続音のクレッシェンド！）。ドイツで生まれた<em>バンドネオン</em>は、タンゴの切ない声を担っています。","demos":[{"label":"アコーディオン（ミュゼットの旋律）","style":"accordion","notes":"A3,C4,E4,A4,G4,E4","dur":0.9,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"1つの鍵盤、4つの物理の世界を聴き比べる","facts":[{"title":"決め手はエンベロープ（音の時間変化）","text":"まったく同じCメジャーのコードを、4つの楽器で聴き比べましょう。<em>ピアノ</em>は打たれてゆっくり消え、<em>チェンバロ</em>は明るく短くはじかれ、<em>オルガン</em>はいつまでも続き、<em>ローズ</em>は鐘のようにやわらかく響きます。"},{"title":"強弱は指で？ 空気で？","text":"ピアノとローズでは、鍵盤を押す速さがそのまま音量になります。チェンバロとパイプオルガンではストップで厚みを変え、アコーディオンでは蛇腹の圧力がフレーズの表情を作ります。"}],"demos":[{"label":"ピアノ（Cメジャー）","style":"piano","notes":"C4,E4,G4","dur":1.5,"step":0},{"label":"チェンバロ（Cメジャー）","style":"cembalo","notes":"C4,E4,G4","dur":1.2,"step":0},{"label":"オルガン（Cメジャー）","style":"organ","notes":"C4,E4,G4","dur":1.6,"step":0},{"label":"ローズ（Cメジャー）","style":"rhodes","notes":"C4,E4,G4","dur":1.6,"step":0}]}},"plucked":{"title":"撥弦楽器とギター","subtitle":"ナイロン弦、スチール弦、ピックアップ、エレキベース、ハープ、世界の撥弦楽器","intro":{"tag":"はじく力","tagClass":"tag-sage","chip":"くっきりした始まりと、自然な減衰","heading":"はじく場所で音色が変わる","body":"指先や爪、ピックで弦をはじくと、力強い音の立ち上がり（アタック）が生まれ、そのあと高い倍音が、基音より早く消えていきます。<strong>ブリッジ</strong>のすぐそば（<em>スル・ポンティチェロ</em>）ではじくと明るく金属的に、<strong>指板</strong>の上（<em>スル・タスト</em>）でやさしくはじくと、ハープのように丸く温かく響きます。"},"items":[{"name":"クラシックギター（ナイロン弦）とアコースティックギター","tag":"アコースティックの共鳴胴","tagClass":"tag-peach","range":"E2〜B5（実音 • 楽譜は1オクターブ上）","tuning":"標準：E2 – A2 – D3 – G3 – B3 – E4","role":"ストローク、指弾き、フラメンコ、弾き語り","earTip":"ナイロン弦はやわらかく丸い木の響き、スチール弦はより明るく、長く、金属的にきらめきます。","desc":"ナイロン弦の<em>クラシックギター</em>の魅力は、まろやかな温かさ、声部の聴き取りやすさ、やわらかなタッチです。<em>スチール弦のアコースティックギター</em>は張力が強く、きらめくコードストロークで、厚いミックスの中でもくっきり聞こえます。","demos":[{"label":"クラシックギター（ナイロン弦、温かい）","style":"nylon","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"},{"label":"アコースティックギター（スチール弦、明るい）","style":"guitar","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"}]},{"name":"エレキギターと信号の流れ","tag":"磁気ピックアップ＋アンプ","tagClass":"tag-lilac","range":"E2〜E6（実音 • 楽譜は1オクターブ上。チョーキングとハーモニクスでさらに上も）","tuning":"E – A – D – G – B – E（ドロップチューニングも）","role":"ファンクのリフ、澄んだクリーン、クランチ、歌うリード","earTip":"クリーンでは鐘のように澄み、音がまっすぐ届きます。オーバードライブやディストーションでは、密な倍音が、音を歌うようなロックのリフに変えます。","desc":"ソリッドボディのエレキギターは、それだけではほとんど響きません。コイル（<em>ピックアップ</em>）が、鋼の弦の振動を電流に変えます。<strong>シングルコイル</strong>（ストラト／テレ）は歯切れよくガラスのような音、2つのコイルの<strong>ハムバッカー</strong>（レスポール）は雑音を打ち消し、太くなめらかな中音域を出します。アンプ、オーバードライブ、エフェクトが加わって、音に命が吹き込まれます。","demos":[{"label":"エレキギターのクリーン（4度堆積のヴォイシング）","style":"eguitar-clean","notes":"A2,D3,G3,C4,E4","dur":1.35,"step":120,"articulation":"arpeggio"},{"label":"エレキギターのオーバードライブ（ロックのリフ）","style":"eguitar-overdrive","notes":"E2,G2,A2,E2,G2,B2,A2","dur":0.55,"step":220,"articulation":"legato"}]},{"name":"エレキベース（4弦、5弦、フレットレス）","tag":"キックドラムとハーモニーをつなぐ","tagClass":"tag-sage","range":"E1（5弦はB0）〜G4（実音 • 楽譜は1オクターブ上）","tuning":"E1 – A1 – D2 – G2","role":"ドラムと組むグルーヴの要、あらゆるジャンルの低音","earTip":"ギターより1オクターブ低い、しっかりした輪郭のある低音。リズムとコードの根音を1つにまとめます。","desc":"ギターより1オクターブ低く、コントラバスと同じ調弦ですが、フレットがあるので音程がぴったり決まります。指弾きでは丸く太く、ピック弾きではロックの中でもくっきり響き、<strong>スラップ</strong>（親指で叩き、指で引っぱる）はファンクに火をつけます。<em>フレットレスベース</em>は、歌うようなヴィブラートでなめらかに滑ります。","demos":[{"label":"エレキベースのグルーヴ（オクターブと5度）","style":"ebass","notes":"E1,E1,G1,A1,B1,E2","dur":0.65,"step":260,"articulation":"legato"}]},{"name":"コンサートハープ（ダブルアクションのペダルハープ）","tag":"47本の弦と7本のペダル","tagClass":"tag-peach","range":"C♭1〜G♭7（6オクターブ半）","tuning":"全音階（赤い弦＝C、青か黒の弦＝F）","role":"きらめくグリッサンド、アルペジオ、オーケストラの輝き","earTip":"鐘のように軽やかで、流れるように長く響きます。大きく広がるグリッサンドは、すぐにハープとわかります。","desc":"47本の弦は、それぞれ音階の1つの音に当たります。7本のペダルには3つの段（♭、♮、♯）があり、同じ音名の弦を、すべてのオクターブで一度に変えられます。だから、すべての弦を使って、1つのコードだけのきらめくグリッサンドができるのです。","demos":[{"label":"ハープのグリッサンド（ペンタトニック）","style":"harp","notes":"C3,D3,E3,G3,A3,C4,D4,E4,G4","dur":1.15,"step":115,"articulation":"arpeggio"}]},{"name":"ウクレレ、マンドリン、バンジョー","tag":"小さなフォーク楽器の音色","tagClass":"tag-sage","range":"D3〜A6（バンジョーはD3から、マンドリンはG3から、ウクレレはC4から）","tuning":"ウクレレ：G4–C4–E4–A4 • マンドリン：ヴァイオリンと同じ","role":"明るい伴奏、ブルーグラス、フォーク、インディーポップ","earTip":"ウクレレは軽く、高く、さわやか。マンドリンは複弦のトレモロできらめき、バンジョーは太鼓の皮から明るく弾けるように鳴ります。","desc":"ハワイの<strong>ウクレレ</strong>は、やわらかいナイロン弦4本で、いちばん上の弦が高く調弦されています（リエントラント）。<strong>マンドリン</strong>は、2本ずつ4組の鋼の弦を、ヴァイオリンと同じ高さに調弦します。<strong>バンジョー</strong>では、駒がぴんと張った皮を震わせるので、あの直接的で弾けるような音になります。","demos":[{"label":"ウクレレ（明るい音）","style":"ukulele","notes":"G4,C4,E4,A4,G4,C5","dur":0.85,"step":150,"articulation":"arpeggio"},{"label":"バンジョー（歯切れのよい音）","style":"banjo","notes":"G4,D3,G3,B3,D4,B3","dur":0.55,"step":155,"articulation":"arpeggio"}]},{"name":"世界の撥弦楽器：ウード、シタール、箏","tag":"世界の弦の伝統","tagClass":"tag-lilac","range":"およそD2〜G5（伝統による）","tuning":"ウード：フレットなし（マカーム） • シタール：共鳴弦","role":"アラブのマカーム音楽、インドのラーガ、日本の伝統音楽","earTip":"ウードはフレットがなく、温かく丸い木の響き。シタールは共鳴弦の上で、きらめく倍音が「ビーン」と鳴ります。","desc":"フレットのないアラブの<strong>ウード</strong>は、ヨーロッパのリュートの祖先です。なめらかな指板で、四分音や中立3度も出せます。インドの<strong>シタール</strong>は、最大13本の共鳴弦が、きらめく倍音の余韻を織りなします。日本の<strong>箏</strong>は、13本の長い弦（絹や化学繊維）を、動かせる柱（じ）の上に張り、爪ではじきます。","demos":[{"label":"ウード（温かいマカームのフレーズ）","style":"oud","notes":"D3,Eb3,F#3,G3,A3,G3,F#3,D3","dur":0.85,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"はじく場所を聴き比べる：スル・タストとスル・ポンティチェロ","facts":[{"title":"スル・タスト（指板の上で）","text":"弦の真ん中近くをはじくと、基音と低い倍音が強くなり、丸く、鐘のように、やわらかく響きます。"},{"title":"スル・ポンティチェロ（ブリッジの近くで）","text":"ブリッジのすぐそばをはじくと、高い倍音が強くなります。まったく同じ高さの音が、明るく、金属的で、細く鋭い音になります。"}],"demos":[{"label":"スル・タスト（指板の上でやわらかく）","style":"sul-tasto","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"},{"label":"スル・ポンティチェロ（ブリッジで明るく）","style":"sul-ponticello","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"}]}},"electronic":{"title":"電子楽器とスタジオの楽器","subtitle":"シンセサイザーの仕組み、FM、サンプラー、エフェクト、DAW","intro":{"tag":"音作りと音楽制作","tagClass":"tag-sage","chip":"電子楽器とデジタル","heading":"物の共鳴から、波形を直接作る世界へ","body":"アコースティック楽器の音色は、木や金属、皮から生まれます。電子楽器の出発点は、電圧やデジタルの波形です。倍音の量、音の立ち上がりの速さ、時間とともにどう変わるかを、細かく作り込めます。"},"items":[{"name":"減算方式のシンセサイザー（アナログ、バーチャルアナログ）","tag":"オシレーター＋フィルター＋エンベロープ","tagClass":"tag-sage","range":"聞こえる範囲すべて（20 Hzのサブベースから最高音まで）","tuning":"Volt/OctまたはMIDI（微分音も可能）","role":"重厚なベース、ノコギリ波のリード、豊かなアナログパッド","earTip":"倍音のぎっしり詰まった音が、レゾナンスのかかったフィルターの開閉で、暗くこもった音から輝く音へなめらかに変わります。","desc":"Minimoogでおなじみの構成です。<strong>1. オシレーター（VCO）</strong>は、倍音の豊かな元の波形を作ります。<em>ノコギリ波</em>（すべての倍音。太く、弦のよう）、<em>矩形波／パルス波</em>（矩形波は奇数倍音だけ、幅を狭めると偶数倍音も加わる。うつろな音から鼻にかかった音まで）、<em>三角波／サイン波</em>（純粋、低音向き）などです。<strong>2. フィルター（VCF）</strong>は、<em>カットオフ</em>と<em>レゾナンス</em>で明るさを変えます。<strong>3. エンベロープ（ADSR）</strong>は、アタック、ディケイ、サスティン、リリースを決めます。","demos":[{"label":"ノコギリ波のリード（レガート）","style":"synth-saw","notes":"C3,E3,G3,B3,C4","dur":0.85,"step":240,"articulation":"legato"},{"label":"フィルタースイープ（カットオフ＋レゾナンス）","style":"synth-filter","notes":"C2,G2,C3,E3","dur":2.2,"step":0},{"label":"温かいアナログパッド","style":"synth-pad","notes":"C3,G3,B3,D4,E4","dur":2.2,"step":0}]},{"name":"FM、ウェーブテーブル、グラニュラーシンセシス","tag":"デジタルの音の世界","tagClass":"tag-lilac","range":"澄んだ音から、変化し続ける映画のような響きまで","tuning":"サンプル単位で正確／微調律も可能","role":"1980年代のガラスのような鐘とエレピ、現代的なベース、サウンドスケープ","earTip":"ガラスや鐘、金属のようにきらめく倍音が、鳴り始めにすばやく変化します。","desc":"<strong>FM音源</strong>（ヤマハのDX7で有名）は、1つの波形の速さを、もう1つの波形で高速に揺らします。フィルターなしで、冷たい金属の鐘、くっきりした1980年代のエレピ、ゴムのようなスラップベースを作れます。<strong>ウェーブテーブル</strong>は、たくさんの波形の間をなめらかに移り変わり、<strong>グラニュラー</strong>は、録音を10〜50 msの細かな粒に刻み、きらめく音の雲に織り直します。","demos":[{"label":"FMの鐘／DX7のような音","style":"fm-bell","notes":"C5,G4,E5,B4,C5","dur":1.25,"step":260,"articulation":"arpeggio"},{"label":"漂うパッドのヴォイシング","style":"synth-pad","notes":"A2,E3,G3,B3,D4","dur":2.2,"step":0}]},{"name":"サンプラー、メロトロン、リズムマシン（808／909／MPC）","tag":"サンプリングとステップシーケンス","tagClass":"tag-peach","range":"サンプルの高さを変えて、全音域に対応","tuning":"鍵盤やパッドで半音階に演奏できる","role":"ヒップホップ、ハウス、テクノ、ポップスのビート、オーケストラのデモ","earTip":"808のサブベースは、丸く深いサイン波の重みと、鳴り始めの短いキックの一撃でわかります。","desc":"<strong>サンプラー</strong>は、合唱、レコードのブレイク、足音など、あらゆる音を取り込んで鍵盤に割り当てます（テープを使った<em>メロトロン</em>がその先駆けです！）。ローランドの<em>TR-808</em>のような名機は、おなじみの電子的なスネア、クラップ、カウベルを生みました。長く伸ばしたサイン波のキックは、今のヒップホップやトラップのサブベースのメロディになっています。","demos":[{"label":"808のサブベースを聴く","style":"sub-808","notes":"C2,C2,Eb2,G2,C2","dur":0.72,"step":310,"articulation":"legato"}]},{"name":"エフェクトと音作り（リバーブ、ディレイ、コーラス、歪み）","tag":"空間、動き、飽和感","tagClass":"tag-lilac","range":"アコースティックでも電子音でも、どんな信号にも","tuning":"ドライ／ウェットの割合","role":"空間の奥行き、リズミカルなこだま、音の色づけ","earTip":"リバーブは音をなめらかな残響で包み、ディレイははっきりしたこだまとして繰り返します。","desc":"エフェクトは、今ではそれ自体が楽器です。<strong>リバーブ</strong>は、小さな部屋から大聖堂まで、本物の空間をまねます。<strong>ディレイ</strong>は、リズミカルなこだまを作ります。<strong>コーラスとフェイザー</strong>は、わずかな時間や位相のずれできらめき、<strong>サチュレーション／オーバードライブ</strong>は、温かい倍音の歪みを加えます。","demos":[{"label":"加工なしの音","style":"fx-dry","notes":"A3,C4,E4,A4","dur":1,"step":140,"articulation":"arpeggio"},{"label":"＋リバーブ（空間）","style":"fx-reverb","notes":"A3,C4,E4,A4","dur":1.1,"step":140,"articulation":"arpeggio"},{"label":"＋ディレイ（こだま）","style":"fx-delay","notes":"A3,C4,E4,A4","dur":0.9,"step":160,"articulation":"arpeggio"}]},{"name":"DAW、ソフト音源、スタジオミックス","tag":"現代のスタジオの作業台","tagClass":"tag-sage","range":"コンピューターの音楽制作環境","tuning":"リアルタイムのピッチとオートメーション","role":"作曲、編曲、ミキシング、マスタリング","earTip":"良いミックスがすっきり聞こえるのは、EQ、コンプレッション、パンで、どの音にもはっきりした居場所があるからです。","desc":"今の<em>DAW（デジタル・オーディオ・ワークステーション）</em>には、テープレコーダー、機材の棚、オーケストラ全体が、1つの画面に収まっています。<strong>MIDI</strong>でソフトシンセや何ギガバイトもの音源を鳴らし、<strong>イコライザー（EQ）</strong>で周波数を整え、<strong>コンプレッサー</strong>で音量の山をならし、<strong>オートメーション</strong>で曲に動きをつけます。","demos":[{"label":"温かいシンセの音を聴く","style":"synth-pad","notes":"F2,C3,A3,E4","dur":1.9,"step":0}]}],"extraBox":{"heading":"どのシンセサイザーにもある4つの部品","facts":[{"title":"1. オシレーター（OSC）","text":"元になる波形（サイン波、三角波、ノコギリ波、矩形波）を作り、音の高さと最初の倍音を決めます。"},{"title":"2. フィルター（VCF）","text":"彫刻刀のように明るさを削ります。ローパスは高い音を減らし、<em>レゾナンス</em>はカットオフ周波数を強調します。"},{"title":"3. エンベロープ（ADSR）","text":"音量やフィルターの時間変化を決めます。<em>アタック</em>（立ち上がり）、<em>ディケイ</em>（減衰）、<em>サスティン</em>（保つ高さ）、<em>リリース</em>（余韻）です。"},{"title":"4. LFO（モジュレーション）","text":"耳には聞こえないゆっくりした振動（0.1〜10 Hz）が、音の高さ（ヴィブラート）、音量（トレモロ）、フィルターのカットオフを周期的に揺らします。"}]}},"ensembles":{"title":"オーケストラ、バンド、アンサンブル","subtitle":"何十もの楽器が同時に鳴っても、濁らないのはなぜか","intro":{"tag":"編曲と周波数の場所","tagClass":"tag-peach","chip":"音の役割分担","heading":"良い楽器の組み合わせの秘密：周波数＋役割","body":"80人のオーケストラでも、5人のロックバンドでも、同時に演奏するときは、それぞれの楽器に<strong>自分の周波数の場所</strong>（低音、中音、高音）と、はっきりした<strong>リズムや和声の役割</strong>が必要です。定番の編成はどれも、この難題を解くために生まれました。"},"items":[{"name":"交響楽団（約70〜100人）","tag":"伝統的な4つの楽器群","tagClass":"tag-peach","range":"コントラバスの重低音からピッコロの輝きまで（約29 Hz〜4 kHz以上）","tuning":"チューニングのA4＝440〜443 Hz","role":"大きな強弱の幅と、多彩な音色","earTip":"広く持続する弦の響きを土台に、個性的な木管の色彩と、輝かしい金管のクライマックスが重なります。","desc":"弦楽器が50人以上いるのに、管楽器は種類ごとに2〜4人だけ。なぜでしょう？ トランペット1本は、10本のヴァイオリンを楽々と突き抜けるからです！ 大人数の弦楽器が、温かく続く<em>布地</em>を織り、木管が軽やかな旋律を描き、金管が大きなクライマックスを築き、ティンパニと打楽器がドラマを動かします。","demos":[{"label":"弦の響き＋金管のファンファーレ","ensembleKey":"ens-orchestra"}]},{"name":"室内楽（弦楽四重奏と木管五重奏）","tag":"一人ひとりが聞こえる透明感","tagClass":"tag-sage","range":"4〜5つの対等な声部の対話","tuning":"合奏の中で合わせる純正な音程","role":"混声四部合唱のような、親密なやりとり","earTip":"どの声部も、はっきり追うことができます。4人の対等な親しい会話のようです。","desc":"定番の<strong>弦楽四重奏</strong>（ヴァイオリン2、ヴィオラ、チェロ）は、四部合唱によく似ています。音色がそろい、線がはっきりし、対位法も軽やかです。<strong>木管五重奏</strong>（フルート、オーボエ、クラリネット、ファゴット、そしてホルン！）はその正反対で、5つの対照的な声を、温かいホルンが1つに溶け合わせます。","demos":[{"label":"弦楽四重奏（4つの声が重なる）","ensembleKey":"ens-quartet"}]},{"name":"ビッグバンドとジャズコンボ","tag":"リズムセクションとホーンセクション","tagClass":"tag-lilac","range":"ジャズの密なセクション書法（ブロックヴォイシング）","tuning":"スウィングの歌い方とコール＆レスポンス","role":"積み重なった管楽器の下で進む、ウォーキングベースとドラム","earTip":"ライドシンバルとウォーキングベースの途切れないスウィングの上に、歯切れのよいシンコペーションの管楽器が飛び込みます。","desc":"ビッグバンドは2つに分かれます。<strong>リズムセクション</strong>（ドラム、コントラバスかエレキベース、ピアノ、ギター）は、グルーヴ、スウィング、コード進行を絶えず送り出します。<strong>ホーンセクション</strong>（サックス5、トロンボーン4、トランペット4）は、力強いジャズのヴォイシング（<em>ドロップ2</em>など）を、コール＆レスポンスで投げ合います。","demos":[{"label":"ビッグバンド（ウォーキングベース＋ホーンセクション）","ensembleKey":"ens-bigband"}]},{"name":"現代のポップス、ロック、ファンクのバンド","tag":"はっきり分けた音の居場所","tagClass":"tag-peach","range":"サブベースの床から、声の明るさと空気感まで","tuning":"キックとベースのそろったグルーヴ","role":"締まったグルーヴ、耳に残るフック、声に当たるスポットライト","earTip":"キックとエレキベースが土台を1つにまとめ、スネアが2拍目と4拍目を刻み、キーボードとギターが、声の場所を残しながら中音域を埋めます。","desc":"<strong>キック＋ベース（または808）</strong>が、低音（40〜250 Hz）でぴったりそろいます。<strong>スネアとハイハット</strong>が、リズムの枠を刻みます。<strong>ギター、キーボード、シンセ</strong>は、温かい中音域（300 Hz〜3 kHz）を埋め、Aメロでは一歩下がって、<strong>リードボーカル</strong>（1〜4 kHz）に場所を空けます。","demos":[{"label":"バンドのグルーヴ（ドラム＋ベース＋ピアノ）","ensembleKey":"ens-rockband"}]},{"name":"合唱と声のアンサンブル（混声四部）","tag":"楽器としての声","tagClass":"tag-lilac","range":"バスのE2からソプラノのC6まで（混声四部）","tuning":"鍵盤に縛られない、柔軟で純正な音程","role":"溶け合う和音、言葉、人の温かさ","earTip":"ソプラノ、アルト、テノール、バスが1つに溶け合います。アカペラでは、どの鍵盤楽器よりも澄んで輝くことがあります。","desc":"混声合唱は、弦楽四重奏のように4つの声域（<strong>ソプラノ、アルト、テノール、バス</strong>）に分かれます。人の声は高さをなめらかに変えられるので、純正な3度や5度が、うなりなくぴったり合います。バーバーショップやアカペラで、その輝きがいちばんよくわかります。","demos":[{"label":"混声合唱（バスからソプラノへ）","ensembleKey":"ens-choir"}]}],"extraBox":{"heading":"すっきり聞こえるアンサンブルの黄金ルール","facts":[{"title":"それぞれに周波数の居場所を","text":"ベース、ピアノの左手、トロンボーンが、150 Hzより下で同時に厚い和音を弾くと、すぐに濁ります。良い編曲は、低音、中音、高音をきれいに分けます。"},{"title":"問いと答え（コール＆レスポンス）","text":"全員が弾き続けるのではなく、交代します。歌がメロディを受け持つ間、管楽器は休み、すき間に飛び込みます。"},{"title":"舞台とステレオの奥行き","text":"コンサートホールでは、音の小さい弦楽器が前に、大きい金管や打楽器が後ろに座ります。スタジオでは、ステレオの定位で、楽器を左、中央、右に広げます。"}]}}};
const MODES_ENCYCLOPEDIA_JA = [{"id":"lydian","name":"リディア","family":"major","familyLabel":"長調系","brightness":"1 / 7 • 輝かしく、漂うよう","badgeClass":"badge-peach","rootLabel":"C","stammton":"長音階の第4音から始まるモード（ハ長調をFから始めた形）","formula":"1 · 2 · 3 · ♯4 · 5 · 6 · 7","steps":"全 – 全 – 全 – 半 – 全 – 全 – 半","charNote":"増4度（♯4、Cの上のF#など）","vamp":"I – II (C – D)","desc":"7つのモードの中で、いちばん明るいモードです。第4音を♯4に上げると、長3度との半音のぶつかりが消え、重さのない、夢のような、映画的な浮遊感が生まれます。","usage":"<strong>音楽での使われ方：</strong>驚き、SF、映画音楽に大人気です（ジョン・ウィリアムズの<em>「E.T.」</em>、<em>「ザ・シンプソンズ」</em>のテーマ、ダニー・エルフマン）。表情豊かなギターソロ（ジョー・サトリアーニ、スティーヴ・ヴァイ）や、ジャズで漂うMaj7(♯11)のコードにも使われます。","notes":"C4,D4,E4,F#4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["D3","F#4","A4"]]},{"id":"ionian","name":"イオニア（長調）","family":"major","familyLabel":"長調系","brightness":"2 / 7 • 釣り合いよく、澄んだ","badgeClass":"badge-sage","rootLabel":"C","stammton":"第1音から始まるモード。おなじみの長音階（ハ長調）","formula":"1 · 2 · 3 · 4 · 5 · 6 · 7","steps":"全 – 全 – 半 – 全 – 全 – 全 – 半","charNote":"完全4度（4）＋鋭い導音（7 → 1）","vamp":"I – IV – V – I","desc":"おなじみの長音階です。4番目と7番目の音が作るトライトーンが、主音と第3音へきれいに解決し、揺るぎない安定、明快さ、落ち着きを生みます。","usage":"<strong>音楽での使われ方：</strong>西洋の機能和声の柱です。クラシックの交響曲、明るいポップスのサビ、民謡など、明快さと喜びが中心になる音楽で使われます。","notes":"C4,D4,E4,F4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["F3","A4","C5"],["G3","B4","D5"],["C3","E4","G4"]]},{"id":"mixolydian","name":"ミクソリディア","family":"major","familyLabel":"長調系","brightness":"3 / 7 • 土の香り、前へ進む","badgeClass":"badge-peach","rootLabel":"C","stammton":"長音階の第5音から始まるモード（ハ長調をGから始めた形）","formula":"1 · 2 · 3 · 4 · 5 · 6 · ♭7","steps":"全 – 全 – 半 – 全 – 全 – 半 – 全","charNote":"短7度（♭7、Cの上のBbなど）","vamp":"I – ♭VII（C – Bb）","desc":"古典的な導音の堅さを、くつろいだ♭7に置き換えた長調系のモードです。すぐにブルージーで、堂々としたロックのノリが生まれます。","usage":"<strong>音楽での使われ方：</strong>クラシックロック、ファンク、ケルト音楽、レゲエの中心となるモードです（ザ・ビートルズ<em>「ノルウェイの森」</em>、AC/DC、ディープ・パープル）。ジャズでは、属七（V7）のコードに使う定番の音階です。","notes":"C4,D4,E4,F4,G4,A4,Bb4,C5","vampChords":[["C3","E4","G4"],["Bb3","D4","F4"]]},{"id":"dorian","name":"ドリア","family":"minor","familyLabel":"短調系","brightness":"4 / 7 • なめらかで、グルーヴィー","badgeClass":"badge-lilac","rootLabel":"C","stammton":"長音階の第2音から始まるモード（ハ長調をDから始めた形）","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · ♭7","steps":"全 – 半 – 全 – 全 – 全 – 半 – 全","charNote":"短調の中の長6度（♮6、Cの上のAなど）","vamp":"i – IV (Cm – F)","desc":"明るさの順で、ちょうどまん中にあります。短3度と短7度を、情感のある長6度（♮6）が明るくします。クールで粋、決して悲劇的になりすぎず、前へ進みます。","usage":"<strong>音楽での使われ方：</strong>ファンク、ソウル、モードジャズ、プログレッシブロックの王者です（マイルス・デイヴィス<em>「ソー・ホワット」</em>、サンタナ<em>「僕のリズムを聞いとくれ」</em>、ダフト・パンク<em>「ゲット・ラッキー」</em>、ピンク・フロイド）。ケルト民謡にもよく現れます。","notes":"C4,D4,Eb4,F4,G4,A4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["F3","A4","C5"]]},{"id":"aeolian","name":"エオリア（自然短音階）","family":"minor","familyLabel":"短調系","brightness":"5 / 7 • まじめで、哀愁のある","badgeClass":"badge-sage","rootLabel":"C","stammton":"長音階の第6音から始まるモード（ハ長調をAから始めた形）","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"全 – 半 – 全 – 全 – 半 – 全 – 全","charNote":"短6度（♭6、Abなど）＋短7度（♭7）","vamp":"i – ♭VI – ♭VII（Cm – Ab – Bb）","desc":"自然短音階です。第6音を、5度の半音上の♭6まで暗くすることで、大きな哀感、劇的な響き、とてもやさしいあこがれが生まれます。","usage":"<strong>音楽での使われ方：</strong>ロックバラード、短調のポップス（アデル、<em>「見張塔からずっと」</em>）、R&amp;B、壮大な映画の予告編など、いたるところで使われます。ドリアの明るい♮6と違い、♭6はため息のように5度へそっと沈みます。","notes":"C4,D4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Ab3","C4","Eb4"],["Bb3","D4","F4"]]},{"id":"phrygian","name":"フリジア","family":"minor","familyLabel":"短調系","brightness":"6 / 7 • 暗く、異国風","badgeClass":"badge-lilac","rootLabel":"C","stammton":"長音階の第3音から始まるモード（ハ長調をEから始めた形）","formula":"1 · ♭2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"半 – 全 – 全 – 全 – 半 – 全 – 全","charNote":"主音のすぐ上の短2度（♭2、Db → Cなど）","vamp":"i – ♭II（Cm – Db）","desc":"主音のすぐ上にある鋭い半音が、たちまち謎めいた、スペインや中東を思わせる色合いを生みます。この♭2は、まっすぐ主音へ戻りたがります。","usage":"<strong>音楽での使われ方：</strong>スペインのフラメンコの魂です（長3度と合わせて<em>フリジアドミナント</em>になることもよくあります）。ヘヴィメタルやジェント（メタリカ）、暗いトラップ、緊迫したスリラー音楽にも使われます。","notes":"C4,Db4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Db3","F4","Ab4"]]},{"id":"locrian","name":"ロクリア","family":"minor","familyLabel":"短調系","brightness":"7 / 7 • 減5度をもち、不安定","badgeClass":"badge-lilac","rootLabel":"C","stammton":"長音階の第7音から始まるモード（ハ長調をBから始めた形）","formula":"1 · ♭2 · ♭3 · 4 · ♭5 · ♭6 · ♭7","steps":"半 – 全 – 全 – 半 – 全 – 全 – 全","charNote":"減5度（♭5、Gbなど）＋♭2","vamp":"iø7 – ♭II（Cm7♭5 – Db）","desc":"7つのモードの中で唯一、主音の上に安定した完全5度をもちません。主和音そのものが減三和音／ハーフディミニッシュ（m7♭5）になり、落ち着かなさに満ちています。","usage":"<strong>音楽での使われ方：</strong>曲全体の中心になることはまれです（ビョーク<em>「アーミー・オブ・ミー」</em>の雰囲気、プログレッシブメタル）。それでもジャズでは、ハーフディミニッシュのコード（短調のii–V–iのiiø7）に欠かせません。サスペンス音楽にも使われます。","notes":"C4,Db4,Eb4,F4,Gb4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","Gb4","Bb4"],["Db3","F4","Ab4"]]},{"id":"harmonic-minor","name":"和声短音階（おまけの音階）","family":"variant","familyLabel":"短音階の変化形","brightness":"劇的 • クラシック、ネオクラシカル、中東風","badgeClass":"badge-peach","rootLabel":"C","stammton":"自然短音階の第7音を半音上げて導音にした形（♭7 → 7）","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · 7","steps":"全 – 半 – 全 – 全 – 半 – 全半 – 半","charNote":"導音（7）＋増2度のすき間（♭6 → 7、半音3つ！）","vamp":"i – V7 (Cm – G7)","desc":"エオリアの暗い♭6と、明るい導音（7）を合わせもっています。その間に、半音3つ分の表情豊かな跳躍（♭6から7）があり、バロックの劇的な響き、タンゴ、中東の装飾をすぐに思わせます。","usage":"<strong>音楽での使われ方：</strong>短調に、本物のメジャーのドミナントV7を与えます（バッハ、モーツァルト、フラメンコ、イングヴェイ・マルムスティーンのようなネオクラシカルメタル）。第5音から始めると<em>フリジアドミナント</em>になります。","notes":"C4,D4,Eb4,F4,G4,Ab4,B4,C5","vampChords":[["C3","Eb4","G4"],["G3","B4","D5","F5"]]},{"id":"melodic-minor","name":"旋律短音階（ジャズマイナー）","family":"variant","familyLabel":"短音階の変化形","brightness":"洗練 • フィルム・ノワール、モダンジャズ、フュージョン","badgeClass":"badge-sage","rootLabel":"C","stammton":"長音階とほとんど同じ、第3音だけが短3度（♭3）","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · 7","steps":"全 – 半 – 全 – 全 – 全 – 全 – 半","charNote":"♭3と、高い♮6、導音7の組み合わせ","vamp":"imMaj7 – IV7 (CmMaj7 – F7)","desc":"もともとは、和声短音階の大きなすき間をなめらかにするため、上行で使われました（下行では自然短音階に戻ります）。現代のジャズでは、この高い形を上行でも下行でも使い、独立したハーモニーの世界として扱います。","usage":"<strong>音楽での使われ方：</strong>探偵映画のような、陰のあるフィルム・ノワールの響き（mMaj7）。リディアドミナント（第4音から）やオルタードスケール（第7音から）など、ジャズで強力な音階の源でもあります。","notes":"C4,D4,Eb4,F4,G4,A4,B4,C5","vampChords":[["C3","Eb4","G4","B4"],["F3","A4","C5","Eb5"]]}];
const KEYS_CIRCLE_DATA_JA = [{"id":"key-0","group":"neutral","sigBadge":"調号なし","majorName":"ハ長調","minorName":"イ短調","rootMidi":60,"minorMidi":57,"accidentalList":"♯も♭もなし（白鍵だけ）","chords":"I C · ii Dm · iii Em · IV F · V G · vi Am · vii° B°","instrumentTip":"ピアノ、リコーダー、発声練習の定番の出発点"},{"id":"key-1s","group":"sharp","sigBadge":"1 ♯","majorName":"ト長調","minorName":"ホ短調","rootMidi":55,"minorMidi":52,"accidentalList":"♯1つ：F#（Gへの導音）","chords":"I G · ii Am · iii Bm · IV C · V D · vi Em · vii° F#°","instrumentTip":"弦楽器（開放弦G/D/A/E）とアコースティックギターに愛される調"},{"id":"key-2s","group":"sharp","sigBadge":"2 ♯","majorName":"ニ長調","minorName":"ロ短調","rootMidi":62,"minorMidi":59,"accidentalList":"2♯: F#, C#","chords":"I D · ii Em · iii F#m · IV G · V A · vi Bm · vii° C#°","instrumentTip":"輝かしく祝祭的なオーケストラの調（バロックトランペット、ヴァイオリン、チェロ）"},{"id":"key-3s","group":"sharp","sigBadge":"3 ♯","majorName":"イ長調","minorName":"嬰ヘ短調","rootMidi":57,"minorMidi":54,"accidentalList":"3♯: F#, C#, G#","chords":"I A · ii Bm · iii C#m · IV D · V E · vi F#m · vii° G#°","instrumentTip":"ギターや弦楽器で、開放的に、輝かしく、楽に響く調"},{"id":"key-4s","group":"sharp","sigBadge":"4 ♯","majorName":"ホ長調","minorName":"嬰ハ短調","rootMidi":64,"minorMidi":61,"accidentalList":"4♯: F#, C#, G#, D#","chords":"I E · ii F#m · iii G#m · IV A · V B · vi C#m · vii° D#°","instrumentTip":"エレキギター、ブルース、クラシックロックの代表的な調（低いE弦の開放）"},{"id":"key-5s","group":"sharp","sigBadge":"5 ♯ / 7 ♭","majorName":"ロ長調（＝変ハ長調）","minorName":"嬰ト短調（＝変イ短調）","rootMidi":59,"minorMidi":56,"accidentalList":"♯5つ：F#、C#、G#、D#、A#（異名同音の変ハ長調は♭7つ）","chords":"I B · ii C#m · iii D#m · IV E · V F# · vi G#m · vii° A#°","instrumentTip":"5つの黒鍵をすべて使うので、ピアノでは意外なほど指になじむ調"},{"id":"key-6","group":"sharp","sigBadge":"6 ♯ / 6 ♭","majorName":"嬰ヘ長調／変ト長調","minorName":"嬰ニ短調／変ホ短調","rootMidi":54,"minorMidi":51,"accidentalList":"♯6つ（F#、C#、G#、D#、A#、E#）または♭6つ（Bb、Eb、Ab、Db、Gb、Cb）","chords":"I F#/Gb · ii G#m/Abm · iii A#m/Bbm · IV B/Cb · V C#/Db · vi D#m/Ebm · vii° E#°/F°","instrumentTip":"五度圏でハ長調の真向かい（トライトーンの対極！）。異名同音の分かれ道"},{"id":"key-5f","group":"flat","sigBadge":"5 ♭ / 7 ♯","majorName":"変ニ長調（＝嬰ハ長調）","minorName":"変ロ短調（＝嬰イ短調）","rootMidi":61,"minorMidi":58,"accidentalList":"♭5つ：Bb、Eb、Ab、Db、Gb（異名同音の嬰ハ長調は♯7つ）","chords":"I Db · ii Ebm · iii Fm · IV Gb · V Ab · vi Bbm · vii° C°","instrumentTip":"ロマンティックなピアノ曲、ソウル、ジャズバラードに愛される調（黒鍵の上でなめらかな弾き心地）"},{"id":"key-4f","group":"flat","sigBadge":"4 ♭","majorName":"変イ長調","minorName":"ヘ短調","rootMidi":56,"minorMidi":53,"accidentalList":"♭4つ：Bb、Eb、Ab、Db","chords":"I Ab · ii Bbm · iii Cm · IV Db · V Eb · vi Fm · vii° G°","instrumentTip":"ジャズスタンダード、吹奏楽、R&B／ポップバラードで大人気の調"},{"id":"key-3f","group":"flat","sigBadge":"3 ♭","majorName":"変ホ長調","minorName":"ハ短調","rootMidi":63,"minorMidi":60,"accidentalList":"♭3つ：Bb、Eb、Ab","chords":"I Eb · ii Fm · iii Gm · IV Ab · V Bb · vi Cm · vii° D°","instrumentTip":"英雄的な交響曲の調（ベートーヴェン「英雄」）。アルトサックスや金管楽器がよく響く調"},{"id":"key-2f","group":"flat","sigBadge":"2 ♭","majorName":"変ロ長調","minorName":"ト短調","rootMidi":58,"minorMidi":55,"accidentalList":"♭2つ：Bb、Eb","chords":"I Bb · ii Cm · iii Dm · IV Eb · V F · vi Gm · vii° A°","instrumentTip":"ジャズ、ビッグバンド、吹奏楽、B♭管のトランペットやクラリネットの基本の調"},{"id":"key-1f","group":"flat","sigBadge":"1 ♭","majorName":"ヘ長調","minorName":"ニ短調","rootMidi":53,"minorMidi":62,"accidentalList":"♭1つ：Bb（BがBbに下がる）","chords":"I F · ii Gm · iii Am · IV Bb · V C · vi Dm · vii° E°","instrumentTip":"温かく牧歌的な響き。ホルン、フルート、合唱が心地よく響く音域"}];
const CIRCLE_OF_FIFTHS_JA_DATA = {"C":{"sig":"調号なし","major":"ハ長調","minor":"イ短調","enharmonic":"","acc":"♯も♭もなし（ピアノの白鍵だけ）","trick":"五度圏の12時、出発点です。すべての幹音が基準になります。","vibe":"開いて素直な響き。はじめての練習、合唱、初見読譜にぴったりです。"},"G":{"sig":"♯1つ","major":"ト長調","minor":"ホ短調","enharmonic":"","acc":"♯1つ：F♯（Gへの導音）","trick":"最後の♯（F♯）の半音上がト長調（G）。","vibe":"アコースティックギター、弦楽器、フォークやポップスで開放的に響きます。"},"D":{"sig":"♯2つ","major":"ニ長調","minor":"ロ短調","enharmonic":"","acc":"♯2つ：F♯、C♯","trick":"最後の♯はC♯ → 半音上がニ長調（D）。","vibe":"弦楽器、ロック、オーケストラで輝かしく響く調です。"},"A":{"sig":"♯3つ","major":"イ長調","minor":"嬰ヘ短調","enharmonic":"","acc":"♯3つ：F♯、C♯、G♯","trick":"最後の♯はG♯ → 半音上がイ長調（A）。","vibe":"ギター、ヴァイオリン、歌で、温かく明るく響きます。"},"E":{"sig":"♯4つ","major":"ホ長調","minor":"嬰ハ短調","enharmonic":"","acc":"♯4つ：F♯、C♯、G♯、D♯","trick":"最後の♯はD♯ → 半音上がホ長調（E）。","vibe":"エレキギター、ブルース、クラシックロックの本場です。"},"B":{"sig":"♯5つ／♭7つ","major":"ロ長調","minor":"嬰ト短調","enharmonic":"異名同音：変ハ長調（♭7つ）／変イ短調","acc":"♯5つ：F♯、C♯、G♯、D♯、A♯","trick":"最後の♯はA♯ → 半音上がロ長調（B）。","vibe":"ピアノでは意外なほど指になじみます（黒鍵5つをすべて使います）。"},"F#":{"sig":"♯6つ／♭6つ","major":"嬰ヘ長調","minor":"嬰ニ短調／変ホ短調","enharmonic":"6時の位置の異名同音：嬰ヘ長調（♯6つ）は、変ト長調（♭6つ：G♭–A♭–B♭–C♭–D♭–E♭–F）とまったく同じ響きです。","acc":"♯6つ：F♯、C♯、G♯、D♯、A♯、E♯（♭6つなら：B♭、E♭、A♭、D♭、G♭、C♭）","trick":"ハ長調の真向かい（トライトーンの対極！）。ここからは♭で読むほうが楽なこともあります。","vibe":"豊かでつややかな音色。ゴスペル、R&B、印象派で好まれます。"},"Db":{"sig":"♭5つ／♯7つ","major":"変ニ長調","minor":"変ロ短調","enharmonic":"異名同音：嬰ハ長調（♯7つ）／嬰イ短調","acc":"♭5つ：B♭、E♭、A♭、D♭、G♭","trick":"最後から2番目の♭がD♭ → 変ニ長調！","vibe":"ビロードのようにロマンチック。ジャズピアノやバラードで愛されます。"},"Ab":{"sig":"♭4つ","major":"変イ長調","minor":"ヘ短調","enharmonic":"","acc":"♭4つ：B♭、E♭、A♭、D♭","trick":"最後から2番目の♭がA♭ → 変イ長調。","vibe":"やわらかく広がる響き。ジャズのスタンダード、ソウル、管楽器の定番です。"},"Eb":{"sig":"♭3つ","major":"変ホ長調","minor":"ハ短調","enharmonic":"","acc":"♭3つ：B♭、E♭、A♭","trick":"最後から2番目の♭がE♭ → 変ホ長調。","vibe":"金管楽器、アルトサックス、オーケストラで気高く力強く響きます。"},"Bb":{"sig":"♭2つ","major":"変ロ長調","minor":"ト短調","enharmonic":"","acc":"♭2つ：B♭、E♭","trick":"最後から2番目の♭がB♭ → 変ロ長調。","vibe":"ビッグバンド、トランペット、クラリネット、吹奏楽の中心になる調です。"},"F":{"sig":"♭1つ","major":"ヘ長調","minor":"ニ短調","enharmonic":"","acc":"♭1つ：B♭（BがB♭に下がる）","trick":"これだけは覚えましょう。♭が1つなら、いつもヘ長調です。","vibe":"温かくのどかな響き。合唱、ホルン、フォークのバラードで好まれます。"}};
const CIRCLE_ROLES_JA = {"major":{"I":"トニック","ii":"II度","iii":"III度","IV":"サブドミナント","V":"ドミナント","V7":"属七","vi":"平行短調","vii°":"導音（減）"},"minor":{"i":"トニック","ii°":"II度（減）","III":"平行長調","iv":"サブドミナント","v":"自然短音階のV","V7":"和声短音階のV7","VI":"VI度","VII":"VII度"}};
registerKnowledgeBundle("ja",{"data":{"intervalEncyclopedia":INTERVAL_ENCYCLOPEDIA_JA,"cadenceEncyclopedia":CADENCE_ENCYCLOPEDIA_JA,"chordsEncyclopedia":CHORDS_ENCYCLOPEDIA_JA,"chordsReferenceCopy":CHORDS_REFERENCE_COPY_JA,"productionReferenceCopy":PRODUCTION_REFERENCE_COPY_JA,"melodyReferenceCopy":MELODY_REFERENCE_COPY_JA,"counterpointReferenceCopy":COUNTERPOINT_REFERENCE_COPY_JA,"intonationReferenceCopy":INTONATION_REFERENCE_COPY_JA,"tablatureReferenceCopy":TABLATURE_REFERENCE_COPY_JA,"vocalsReferenceCopy":VOCALS_REFERENCE_COPY_JA,"singAndPlayReferenceCopy":SING_AND_PLAY_REFERENCE_COPY_JA,"arrangingReferenceCopy":ARRANGING_REFERENCE_COPY_JA,"solfegeSteps":SOLFEGE_STEPS_JA,"solfegeStepsMinor":SOLFEGE_STEPS_MINOR_JA,"knowledgeArticles":KNOWLEDGE_ARTICLES_JA,"physicsWaveExplanations":PHYSICS_WAVE_EXPLANATIONS_JA,"physicsOvertones":PHYSICS_OVERTONES_JA,"categoryHelpGuides":CATEGORY_HELP_GUIDES_JA,"rhythmInstruments":RHYTHM_INSTRUMENTS_DATA_JA,"instrumentModules":INSTRUMENT_MODULES_DATA_JA,"modesEncyclopedia":MODES_ENCYCLOPEDIA_JA,"keysCircleData":KEYS_CIRCLE_DATA_JA},"renderers":{"circleOfFifthsTheory":renderCircleOfFifthsTheoryHTML_JA,"instrumentModule":renderInstrumentModuleHTML_JA,"intervalNamingGuide":getIntervalNamingGuideHTML_JA,"keys":renderKeysReferenceHTML_JA,"modes":renderModesReferenceHTML_JA,"notation":renderNotationReferenceHTML_JA,"physics":renderPhysicsReferenceHTML_JA,"rhythmInstruments":renderRhythmInstrumentsHTML_JA,"rhythm":renderRhythmReferenceHTML_JA},"circleData":CIRCLE_OF_FIFTHS_JA_DATA,"circleRoles":CIRCLE_ROLES_JA});
