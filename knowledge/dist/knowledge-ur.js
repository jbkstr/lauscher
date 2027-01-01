// Lauscher • Wissen (ur) – erzeugt von scripts/build-knowledge.py
// Quelle: knowledge/ – nie von Hand bearbeiten!
"use strict";
function renderCircleOfFifthsTheoryHTML_UR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. بنیادی خیال</span>
        <span class="k-ratio-chip">3:2 • 12 کلیدیں</span>
      </div>
      <h4>سرکل آف ففتھس کیا ہے — اور یہ گول دائرہ کیوں ہے؟</h4>
      <p>
        آکٹیو (<code>2:1</code>) کے بعد <strong>پرفیکٹ ففتھ (3:2)</strong> مضبوط ترین صوتی بندھن ہے۔ <strong>C</strong> سے ففتھس میں اوپر چڑھیں (<code>C → G → D → A → E → B → F♯…</code>) تو ہر قدم پر ایک نیا <strong>شارپ (♯)</strong> شامل ہوتا ہے۔ الٹی سمت ففتھس نیچے (یا فورتھس اوپر: <code>C → F → B♭ → E♭ → A♭ → D♭ → G♭</code>) چلیں تو ہر قدم پر ایک نیا <strong>فلیٹ (♭)</strong> آتا ہے۔
      </p>
      <p>
        دونوں سمتوں میں 6، 6 قدموں کے بعد شارپ اور فلیٹ کی طرفیں <strong>6 بجے (F♯ / G♭)</strong> پر ملتی ہیں، جہاں مساوی تقسیم میں 6 شارپس اور 6 فلیٹس عین ایک ہی کنجیوں پر بجتے ہیں۔ 12 ففتھس کے بعد آپ دوبارہ C پر ہوتے ہیں (<strong>این ہارمونک برابری</strong>)۔ یوں 12 الگ اسکیلز رٹنے کے بجائے ایک کمپاس مل جاتا ہے!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>گھڑی کی سمت (+1 ♯) • چڑھتے ففتھس</h5>
          <p><code>C → G → D → A → E → B → F♯</code><br>چمک قدم بہ قدم بڑھتی ہے۔ شارپس کی ترتیب: <code>F♯ – C♯ – G♯ – D♯ – A♯ – E♯</code>۔</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>گھڑی کے الٹ (+1 ♭) • چڑھتے فورتھس</h5>
          <p><code>C → F → B♭ → E♭ → A♭ → D♭ → G♭</code><br>رنگ گرم اور نرم ہوتا ہے۔ فلیٹس کی ترتیب بالکل الٹ ہے: <code>B♭ – E♭ – A♭ – D♭ – G♭ – C♭</code>۔</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. پڑھنے کا طریقہ</span>
            <span class="k-ratio-chip">گھڑی کی منطق</span>
          </div>
          <h4>20 سیکنڈ میں پہیہ پڑھنا اور استعمال کرنا</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>باہری حلقہ = میجر، اندرونی حلقہ = متوازی مائنر:</strong> ہر خانے میں میجر کے عین نیچے اس کا <strong>متوازی مائنر</strong> ہے (<code>C / Am</code>، <code>G / Em</code>…)۔ دونوں میں عین ایک جیسے 7 سُر ہوتے ہیں۔</li>
          <li><strong>شارپ کلید کا 1 سیکنڈ فارمولا:</strong> آخری شارپ سے <strong>ایک سیمی ٹون اوپر</strong> جائیں — وہی آپ کی میجر کلید ہے! (جیسے <code>F♯, C♯</code> ← اوپر = <strong>D میجر</strong>)۔</li>
          <li><strong>فلیٹ کلید کا 1 سیکنڈ فارمولا:</strong> کی سگنیچر میں <strong>آخری سے پہلا فلیٹ</strong> خود کلید کا نام ہے! (صرف <code>1♭ = F میجر</code> الگ یاد رکھیں)۔</li>
          <li><strong>بائیں، بیچ اور دائیں:</strong> پہیے پر کوئی بھی چنا ہوا خانہ <code>I</code> ہے، اس کے بائیں پڑوسی <strong>IV</strong> اور دائیں پڑوسی <strong>V</strong> ہوتا ہے!</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. یہ سپر پاور کیوں ہے</span>
            <span class="k-ratio-chip">عملی فائدہ</span>
          </div>
          <h4>سرکل آف ففتھس سمجھنے سے کیا کچھ آسان ہوتا ہے؟</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. گیت نگاری اور جیم کا فوری کورڈ نقشہ</strong>
            نمایاں 3 خانوں کے ٹکڑے میں آپ کے ٹانک اور اس کے دائیں بائیں پڑوسی مل کر کسی بھی کلید کے <strong>تمام 6 مرکزی کورڈز</strong> (باہر <code>IV – I – V</code> + اندر <code>ii – vi – iii</code>) دے دیتے ہیں!
          </div>
          <div class="physics-fact-item">
            <strong>2. آسان ٹرانسپوزنگ</strong>
            آواز کے لیے بہت اونچا لگے؟ پورا 3-خانہ بلاک گھما دیں — رشتے وہی رہتے ہیں (<code>I–V–vi–IV</code> فوراً <code>G–D–Em–C</code> یا <code>F–C–Dm–B♭</code> بن جاتا ہے)۔
          </div>
          <div class="physics-fact-item">
            <strong>3. فطری کلید تبدیلیاں (ماڈیولیشن)</strong>
            ساتھ کے خانوں میں <strong>صرف ایک سُر</strong> بدلتا ہے (7 میں سے 6 مشترک!) اس لیے تبدیلی مکھن جیسی ہموار رہتی ہے۔
          </div>
          <div class="physics-fact-item">
            <strong>4. تیز سماعت</strong>
            مشہور جاز سلسلے (<code>iii – vi – ii – V – I</code>) کے بنیادی سُر دائرے کے گرد الٹی سمت ایک ایک قدم چلتے ہیں (<code>E → A → D → G → C</code>)!
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. عملی مشقیں</span>
            <span class="k-ratio-chip">بجائیں اور سنیں</span>
          </div>
          <h4>پہیے کے ساتھ مشق کرنے کے 4 بہترین طریقے</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>«صرف C اور G» کی عادت توڑیں:</strong> کوئی بھی نئی دھن روزانہ ایک قدم آگے (<code>C → G → D → A</code>) یا فلیٹ سمت (<code>F → B♭ → E♭</code>) منتقل کریں۔</li>
          <li><strong>دائرے کی کشش (<code>vi–ii–V–I</code>) سنیں:</strong> ہر کورڈ اگلے خانے کے لیے ڈومیننٹ بن کر گھر کھینچتا ہے۔</li>
          <li><strong>پڑوسی رنگ ادھار لیں (سیکنڈری ڈومیننٹ):</strong> C میجر میں G سے پہلے ایک قدم دائیں سے F♯ لیں تو Dm روشن <strong>D7 (V/V)</strong> بن جاتا ہے!</li>
          <li><strong>گرم بمقابلہ روشن رخ:</strong> بائیں جانب سفر (<code>I → IV → ♭VII</code>) سول فل اور پُرسکون، جبکہ دائیں چڑھاؤ (<code>I → V → V/V</code>) روشن اور جوش بھرا لگتا ہے۔</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ دائرے کی کشش سنیں (Am–Dm–G7–C)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ روشن چڑھاؤ سنیں (C–D (V/V)–G–C)</button>
        </div>
      </div>
    </details>
  `;
}
function renderInstrumentModuleHTML_UR(refKey) {
  const mod = INSTRUMENT_MODULES_UR[refKey];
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
        <span class="k-ratio-chip">${item.role.split(" (")[0]}</span>
      </div>
      <h4>${item.name}</h4>
      <div class="inst-meta-row">
        <span class="inst-meta-pill">رینج: ${item.range}</span>
        <span class="inst-meta-pill">${item.tuning}</span>
      </div>
      <p><strong>کردار:</strong> ${item.role}</p>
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
        <span class="k-card-tag tag-lilac">تکنیک اور سننے کے مشورے</span>
        <span class="k-ratio-chip">گہرا جائزہ</span>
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
function getIntervalNamingGuideHTML_UR() {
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
}
function renderKeysReferenceHTML_UR(circleFilter = "all") {
  const keys = circleFilter === "all"
    ? KEYS_CIRCLE_DATA_UR
    : circleFilter === "sharps-flats"
      ? KEYS_CIRCLE_DATA_UR.filter(k => k.group === "sharp" || k.group === "flat")
      : KEYS_CIRCLE_DATA_UR.filter(k => k.group === circleFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. بنیادی تصور</span>
        <span class="k-ratio-chip">ٹونالٹی اور کی سگنیچرز</span>
      </div>
      <h4>اسکیل بمقابلہ کلید (Key): کلید کیا چیز بناتی ہے؟</h4>
      <p>
        <strong>اسکیل</strong> محض سُروں کی ترتیب وار قطار ہے (جیسے C–D–E–F–G–A–B–C)۔ جبکہ <strong>کلید (Key)</strong> پورے <em>مقناطیسی کشش کے نظام</em> کو بیان کرتی ہے جو ایک گھر سُر (<strong>ٹانک</strong>) کے گرد گھومتا ہے، مزاج (روشن <strong>میجر</strong> یا گہرا <strong>مائنر</strong>) طے کرتا اور <strong>کی سگنیچر</strong> کے ذریعے شارپ/فلیٹ مقرر کرتا ہے۔
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>کی سگنیچر کیوں موجود ہیں؟</strong>
          ہر میجر اسکیل کا فارمولا ایک ہی ہے: <code>W – W – H – W – W – W – H</code>۔ اگر C کے بجائے <code>G</code> سے شروع کریں تو ساتواں سُر <code>F</code> نیچا پڑ جاتا ہے — اسے <code>F#</code> کرنے سے درست لیڈنگ ٹون بحال ہو جاتا ہے۔
        </div>
        <div class="physics-fact-item">
          <strong>کی سگنیچر بمقابلہ عارضی علامت (Accidental)</strong>
          <strong>کی سگنیچر</strong> کلیف کے عین ساتھ لگ کر پورے ٹکڑے پر لاگو رہتی ہے، جبکہ بار کے اندر لگنے والی علامت صرف اس بار لائن تک رہتی ہے۔
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>بصری اور سماعتی طور پر دیکھیں:</strong> لائیو کورڈز اور ماڈیولیشن کے ساتھ انٹرایکٹو سرکل آف ففتھس کھولیں۔</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">سرکل آف ففتھس کھولیں ←</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. سرکل آف ففتھس کی منطق</span>
        <span class="k-ratio-chip">3:2 ← 12 مراکز</span>
      </div>
      <h4>بارہ کلیدیں گھڑی کی طرح صفائی سے کیوں جڑتی ہیں</h4>
      <p>
        آکٹیو کے بعد <strong>پرفیکٹ ففتھ (3:2)</strong> مضبوط ترین رشتہ ہے۔ گھڑی کی سمت چلیں (<code>C → G → D → A → E → B → F#</code>) تو ہر قدم پر ایک نیا <strong>شارپ (♯)</strong> شامل ہوتا ہے؛ الٹی سمت فورتھس میں چلیں (<code>C → F → Bb → Eb → Ab → Db → Gb</code>) تو ہر قدم پر ایک نیا <strong>فلیٹ (♭)</strong> جڑتا ہے۔
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>گھڑی کی سمت: شارپ کلیدیں (♯)</h5>
          <p><strong>ترتیب:</strong> <em>G, D, A, E, B, F#</em>۔<br><strong>شارپس کی ترتیب:</strong> <code>F# – C# – G# – D# – A# – E#</code> — آخری شارپ ہمیشہ ساتواں درجہ (لیڈنگ ٹون) ہوتا ہے!</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>الٹی سمت: فلیٹ کلیدیں (♭)</h5>
          <p><strong>ترتیب:</strong> <em>F, Bb, Eb, Ab, Db, Gb</em>۔<br><strong>فلیٹس کی ترتیب:</strong> <code>Bb – Eb – Ab – Db – Gb – Cb</code>۔ آسان گر: <strong>آخری سے پہلا فلیٹ</strong> میجر کلید کا نام ہوتا ہے!</p>
        </div>
      </div>
      <p class="k-tip"><strong>این ہارمونک ملاپ:</strong> جدید مساوی تقسیم میں <code>F# میجر</code> (6♯) اور <code>Gb میجر</code> (6♭) پیانو کی عین ایک ہی کنجیوں پر مل جاتے ہیں۔</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. تمام 12 کلیدوں کا مکمل نقشہ</h2>
    </div>

    <div class="k-filter-row" aria-label="علامتوں کے مطابق کلیدیں فلٹر کریں">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">تمام 12 کلیدیں</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">C / Am (0 علامت)</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">شارپس (♯)</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">فلیٹس (♭)</button>
    </div>

    <div class="knowledge-list">
      ${keys.map(k => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${k.group === "sharp" ? "tag-peach" : k.group === "flat" ? "tag-lilac" : "tag-sage"}">${k.sigBadge}</span>
            <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
          </div>
          <h4>${k.majorName} اور متوازی ${k.minorName}</h4>
          <p><strong>کی سگنیچر:</strong> ${k.accidentalList}</p>
          <p><strong>ڈایاٹونک ٹرائڈز:</strong> <code>${k.chords}</code></p>
          <p class="k-tip">${k.instrumentTip}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ ${k.majorName} کیڈنس</button>
            <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. مائنر کی 3 اقسام</span>
        <span class="k-ratio-chip">مائنر 3 اسکیلز کیوں رکھتا ہے</span>
      </div>
      <h4>نیچرل، ہارمونک اور میلوڈک مائنر (A مائنر میں مثال)</h4>
      <p>
        میجر ایک ہی شکل رکھتا ہے، مگر نیچرل مائنر میں ساتواں سُر ٹانک سے پورے قدم نیچے ہوتا ہے (<code>G → A</code>)، اس لیے تیز لیڈنگ ٹون بنانے کے لیے مائنر تین شکلیں اختیار کرتا ہے:
      </p>
      <ul class="k-physics-list">
        <li><strong>نیچرل مائنر (ایولین):</strong> متوازی میجر والی ہی علامتیں (<code>A–B–C–D–E–F–G–A</code>)۔ لوک اور فطری مزاج۔</li>
        <li><strong>ہارمونک مائنر:</strong> ساتویں درجے کو اٹھا کر (<code>G → G#</code>) مضبوط <strong>میجر ڈومیننٹ (E7)</strong> بناتا ہے، جس سے <code>F</code> اور <code>G#</code> کے بیچ 3 سیمی ٹون کی مشرقی چھلانگ آتی ہے۔</li>
        <li><strong>میلوڈک مائنر:</strong> چڑھتے وقت چھٹا سُر بھی اٹھا دیتا ہے (<code>F → F#, G → G#</code>) تاکہ دھن اور گائیکی بالکل رواں رہے۔</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ نیچرل A مائنر</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ ہارمونک A مائنر</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ میلوڈک A مائنر</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. کلیدوں کے رشتے اور ماڈیولیشن</span>
        <span class="k-ratio-chip">کلید بدلنا</span>
      </div>
      <h4>کلیدیں آپس میں کیسے جڑتی اور روانی سے بدلتی ہیں</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>نسبتی میجر/مائنر (3 سیمی ٹون کا فرق)</strong>
          عین ایک جیسے سُر اور علامتیں: <code>C میجر ↔ A مائنر</code>، <code>G میجر ↔ E مائنر</code>۔
        </div>
        <div class="physics-fact-item">
          <strong>متوازی میجر/مائنر (ایک ہی جڑ)</strong>
          ایک ہی بنیادی سُر پر میجر اور مائنر پلٹنا: <code>C میجر ↔ C مائنر</code> (3 فلیٹس کا فرق!)۔
        </div>
        <div class="physics-fact-item">
          <strong>قریبی پڑوسی (دائرے کے پڑوسی)</strong>
          ایک قدم دائیں یا بائیں پڑوسی (<code>C ↔ G</code> یا <code>F</code>) صرف ایک سُر کا فرق رکھتے ہیں — محور کورڈز (جیسے <code>Am</code>) ان میں مکھن کی طرح پل بناتے ہیں۔
        </div>
        <div class="physics-fact-item">
          <strong>کرومیٹک میڈینٹس اور سیمی ٹون لفٹ</strong>
          تھرڈ کے فاصلے (<code>C → Ab</code>) سے فلمی جادو ملتا ہے اور کورس کے آخر میں آدھا قدم اوپر جانا توانائی بڑھا دیتا ہے۔
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ متوازی C ↔ Cm</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ میڈینٹ تبدیلی C → Ab → C</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. ٹرانسپوزنگ ساز اور کلید کا رنگ</span>
        <span class="k-ratio-chip">بینڈ مشق</span>
      </div>
      <h4>ونڈ ساز پیانو سے مختلف کی سگنیچر کیوں پڑھتے ہیں</h4>
      <p>
        پیانو اور بانسری <strong>کنسرٹ پِچ (C میں)</strong> پڑھتے ہیں، جبکہ بہت سے پھونک ساز ٹرانسپوز کرتے ہیں تاکہ مختلف سائز کے سازوں پر انگلیوں کی ترتیب ایک سی رہے:
      </p>
      <ul class="k-physics-list">
        <li><strong>Bb ساز (ٹرمپٹ، کلارنیٹ، ٹینر سیکس):</strong> لکھا ہوا <code>C</code> دراصل <code>Bb</code> بجتا ہے (ٹرمپٹ اور کلارنیٹ پر ایک پورا قدم نیچے، ٹینر سیکس پر اس سے بھی ایک آکٹیو نیچے)۔</li>
        <li><strong>Eb ساز (آلٹو اور بیریٹون سیکس):</strong> لکھا ہوا <code>C</code> کنسرٹ <code>Eb</code> بجتا ہے (آلٹو پر میجر سکستھ نیچے، بیریٹون پر اس سے بھی ایک آکٹیو نیچے)۔</li>
        <li><strong>F ساز (فرنچ ہارن):</strong> لکھا ہوا <code>C</code> پرفیکٹ ففتھ نیچے <code>F</code> بجتا ہے۔</li>
      </ul>
      <p class="k-tip"><strong>کلید کا «کردار»:</strong> جدید مساوی تقسیم میں تمام 12 کلیدوں کا ریاضی یکساں ہے، مگر کھلے تاروں اور انسانی گلے کی رینج کے باعث ہر کلید اب بھی اپنا خاص رنگ رکھتی ہے۔</p>
    </article>
  `;
}
function renderModesReferenceHTML_UR(familyFilter = "all") {
  const list = familyFilter === "all"
    ? MODES_ENCYCLOPEDIA_UR
    : MODES_ENCYCLOPEDIA_UR.filter(m => m.family === familyFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">بنیادی اصول</span>
        <span class="k-ratio-chip">نسبتی بمقابلہ متوازی</span>
      </div>
      <h4>موڈز (Modes) دراصل کیا ہوتے ہیں؟</h4>
      <p>
        <strong>موڈ</strong> تب بنتا ہے جب آپ عین وہی سات سُر رکھیں مگر کسی دوسرے سُر کو اپنا گھر یعنی <strong>ٹانک (سا)</strong> مان لیں۔ صرف سفید کنجیاں (C میجر) رکھیں اور ہر نیا نقطہ آغاز الگ مزاج بناتا ہے: <code>D</code> سے <em>ڈورین</em>، <code>E</code> سے <em>فریجین</em>، <code>F</code> سے <em>لِڈین</em>، <code>G</code> سے <em>مکسولیڈین</em>، <code>A</code> سے <em>ایولین</em> اور <code>B</code> سے <em>لوکرین</em>۔
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. نسبتی (Relative — ایک ہی کنجیاں)</h5>
          <p>کی بورڈ پر مقام جاننے کے لیے آسان: «D ڈورین عین C میجر کی سفید کنجیاں استعمال کرتا ہے۔» مگر شروع میں کان C کو ہی گھر سمجھتا رہتا ہے۔</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. متوازی (Parallel — ایک ہی جڑ!)</h5>
          <p><strong>کان کی تربیت کی کنجی:</strong> ساتوں موڈز کو <code>C</code> ہی سے شروع کر کے سنیں! فوراً ایک خاص امتیازی سُر پورا مزاج کھول دیتا ہے (مثلاً <code>C → F#</code> = لِڈین، <code>C → Bb</code> = مکسولیڈین)۔</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">موڈل چمک کا اسپیکٹرم</span>
        <span class="k-ratio-chip">روشن تا گہرا</span>
      </div>
      <h4>چمک کے مطابق ترتیب (سرکل آف ففتھس کے ساتھ)</h4>
      <p>
        1 سے 7 کے بجائے ساتوں موڈز کو روشن ترین سے گہرے ترین تک ترتیب دیں تو ہر قدم پر عین <strong>ایک سُر آدھا قدم نیچے</strong> اترتا ہے:
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. لِڈین (⁦♯4⁩)</span>
        <span class="mode-spec-chip">2. آئیونین</span>
        <span class="mode-spec-chip">3. مکسولیڈین (⁦♭7⁩)</span>
        <span class="mode-spec-chip">4. ڈورین (⁦♭3, ♭7⁩)</span>
        <span class="mode-spec-chip">5. ایولین (+⁦♭6⁩)</span>
        <span class="mode-spec-chip">6. فریجین (+⁦♭2⁩)</span>
        <span class="mode-spec-chip is-dark">7. لوکرین (+⁦♭5⁩)</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="موڈز فلٹر کریں">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">تمام (${MODES_ENCYCLOPEDIA_UR.length})</button>
      <button class="k-filter-pill ${familyFilter === "major" ? "active" : ""}" aria-pressed="${familyFilter === "major"}" data-mfilter="major">میجر خاندان (3)</button>
      <button class="k-filter-pill ${familyFilter === "minor" ? "active" : ""}" aria-pressed="${familyFilter === "minor"}" data-mfilter="minor">مائنر خاندان (4)</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">مائنر اقسام (2)</button>
    </div>

    <div class="knowledge-list">
      ${list.map(m => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${m.family === "major" ? "tag-peach" : m.family === "minor" ? "tag-lilac" : "tag-sage"}">${m.familyLabel} • ${m.brightness}</span>
            <span class="k-ratio-chip">${m.formula}</span>
          </div>
          <h4>${m.name} (${m.rootLabel} پر مثال)</h4>
          <p class="k-char">${m.stammton}</p>
          <p><strong>امتیازی سُر:</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>قدموں کا فارمولا:</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
          <p>${m.desc}</p>
          <p>${m.usage}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-mode-scale="${m.id}">▶ اسکیل (${m.rootLabel})</button>
            <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ کورڈ لوپ: ${m.vamp}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">گیت نگاری اور موڈل ہارمونی</span>
        <span class="k-ratio-chip">مرکز قائم رکھنا</span>
      </div>
      <h4>موڈل موسیقی لکھتے ہوئے واپس میجر میں پھسلنے سے کیسے بچیں</h4>
      <ul class="k-physics-list">
        <li><strong>اصل کلید کے ٹرائی ٹون سے بچیں:</strong> سفید کنجیوں میں <code>F</code> اور <code>B</code> مل کر G7 کا ٹرائی ٹون بناتے ہیں جو کان کو واپس C کی طرف کھینچتا ہے۔ D ڈورین میں G7 → C بجانے سے گریز کریں۔</li>
        <li><strong>دو کورڈز کے موڈل لوپس استعمال کریں:</strong> طویل کورڈ سلسلوں کے بجائے ٹانک اور اس پڑوسی کورڈ پر جھولیں جو <strong>امتیازی سُر</strong> چمکائے (مثلاً C ڈورین میں <code>Cm – F</code> روشن <code>A</code> ابھارتا ہے)۔</li>
        <li><strong>باس ڈرون (تانپورہ انداز) قائم کریں:</strong> جڑ + ففتھ کا مستقل ڈرون بجانے سے موڈ کا گھر مضبوط رہتا ہے اور ہر امتیازی سُر چمک اٹھتا ہے۔</li>
      </ul>
    </article>
  `;
}
function renderNotationReferenceHTML_UR() {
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
        <span class="k-card-tag tag-peach">1. پانچ لائنوں کا اسٹاف</span>
        <span class="k-ratio-chip">لائنیں اور خانے</span>
      </div>
      <h4>کاغذ پر سُر اور وقت کا نقشہ کیسے بنتا ہے</h4>
      <p>
        معیاری نوٹیشن ایک گراف کی طرح کام کرتی ہے: <strong>عمودی محور</strong> سُر کی بلندی دکھاتا ہے (اوپر = باریک/تیز سُر، نیچے = بھاری/باس سُر)، جبکہ <strong>افقی محور</strong> ہمیشہ <strong>بائیں سے دائیں</strong> وقت میں آگے بڑھتا ہے۔
      </p>
      <ul class="k-physics-list">
        <li><strong>ہمیشہ نیچے سے اوپر گنیں:</strong> ہر اسٹاف میں <strong>5 لائنیں</strong> (نیچے 1st، اوپر 5th) اور ان کے بیچ <strong>4 خانے</strong> ہوتے ہیں۔</li>
        <li><strong>لائن – خانہ – لائن کی باری:</strong> لائن سے ساتھ والے خانے (یا خانے سے لائن) پر جانے سے سُر عین <strong>ایک اسکیل قدم</strong> بدلتا ہے (<code>C → D → E → F → G → A → B</code>)۔</li>
        <li><strong>کلیف کی ضرورت کیوں ہے:</strong> اکیلی پانچ لکیروں کا کوئی نام نہیں ہوتا — کلیف ایک مخصوص لائن پر <em>ایک واضح نشانی سُر</em> طے کر دیتا ہے۔</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. نوٹ کے نام اور اوکٹیو</span>
        <span class="k-ratio-chip" dir="ltr">C3 • C4 • C5</span>
      </div>
      <h4>کون سا C؟ اوکٹیو نمبر اور مڈل C</h4>
      <p>
        سات بنیادی سُر <code>C D E F G A B</code> پورے کی بورڈ پر بار بار دہرائے جاتے ہیں۔ اس لیے اکیلا حرف صرف یہ بتاتا ہے کہ پیٹرن میں <em>کون سی</em> کی مراد ہے، یہ نہیں کہ وہ <em>کہاں</em> ہے۔ اوکٹیو نمبر ساتھ لگانے سے ایک ہی کی طے ہو جاتی ہے: <code>C4</code> کوئی بھی C نہیں بلکہ پیانو کا مڈل C ہے۔
      </p>
      <ul class="k-physics-list">
        <li><strong>ہر اوکٹیو C سے شروع ہوتا ہے:</strong> ہر اوکٹیو نمبر <code>C</code> سے <code>B</code> تک چلتا ہے اور صرف اگلے C پر بدلتا ہے۔ اسی لیے <code>C4</code> سے بالکل <em>نیچے</em> والا B دراصل <code>B3</code> ہے۔</li>
        <li><strong>سائنسی (بین الاقوامی) طریقہ:</strong> مڈل C <code>C4</code> ہے اور ٹیوننگ والا A <code>A4</code> = 440 Hz۔ ایک اوکٹیو اوپر <code>C5</code>، ایک نیچے <code>C3</code>۔ پیانو <code>A0</code> سے <code>C8</code> تک جاتا ہے۔</li>
        <li><strong>جرمن (ہیلم ہولٹز) طریقہ:</strong> بڑے اور چھوٹے حروف کے ساتھ نشان۔ <code>C</code> (بڑا اوکٹیو) = C2، <code>c</code> (چھوٹا اوکٹیو) = C3، <code>c'</code> = C4، <code>c''</code> = C5، <code>c'''</code> = C6۔ اس سے نیچے <code>C₁</code> (کونٹرا، = C1) اور <code>C₂</code> (= C0)۔</li>
        <li><strong>بڑے اور چھوٹے حروف کیوں؟</strong> یہ نام پرانی جرمن آرگن ٹیبلیچر سے آئے ہیں: نیچے کے سُر بڑے حروف میں، اوپر کے چھوٹے حروف میں لکھے جاتے تھے، اور ہر اگلے اوکٹیو کے لیے حرف کے اوپر ایک لکیر کھینچی جاتی تھی۔ چھوٹے حروف کے لیے آسان اصول: نشانوں کی تعداد + 3 = اوکٹیو نمبر۔</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>باس کلیف: C2، C3، C4</h5>
          <p>ایک ایک اوکٹیو کے فاصلے پر تین C: نیچے کی دوسری لیجر لائن پر <code>C2</code>، دوسری جگہ میں <code>C3</code> اور اوپر کی پہلی لیجر لائن پر <code>C4</code>۔</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C2</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ C3</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>ٹریبل کلیف: C4، C5، C6</h5>
          <p>ٹریبل کلیف میں سلسلہ آگے بڑھتا ہے: نیچے کی پہلی لیجر لائن پر <code>C4</code>، تیسری جگہ میں <code>C5</code> اور اوپر کی دوسری لیجر لائن پر <code>C6</code>۔</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ C5</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ C6</button>
          </div>
        </div>
      </div>
      <p><strong>پیانو کے تمام اوکٹیو ایک نظر میں:</strong></p>
      <ul class="k-physics-list">
        <li><strong>اوکٹیو 0</strong> (<code>C₂ – B₂</code>): پیانو کی صرف تین سب سے نیچی کیز، <code>A0</code> (27.5 Hz) سے۔</li>
        <li><strong>اوکٹیو 1</strong> (کونٹرا، <code>C₁ – B₁</code>): سب سے گہرے باس سُر، مثلاً ڈبل باس اور باس گٹار کا نیچا <code>E1</code> (41 Hz)۔</li>
        <li><strong>اوکٹیو 2</strong> (بڑا، <code>C – B</code>): مثلاً چیلو کی C تار اور گٹار کا نیچا <code>E2</code>۔</li>
        <li><strong>اوکٹیو 3</strong> (چھوٹا، <code>c – b</code>): مردانہ آوازوں کا مرکزی حصہ؛ وائلن کا سب سے نیچا سُر <code>G3</code> ہے۔</li>
        <li><strong>اوکٹیو 4</strong> (<code>c' – b'</code>): مڈل C اور ٹیوننگ والا <code>A4</code> = 440 Hz۔</li>
        <li><strong>اوکٹیو 5</strong> (<code>c'' – b''</code>): اونچی زنانہ آوازیں، فلوٹ اور وائلن۔</li>
        <li><strong>اوکٹیو 6</strong> (<code>c''' – b'''</code>): پکولو اور سوپرانو کے سب سے اونچے سُر۔</li>
        <li><strong>اوکٹیو 7</strong> (<code>c'''' – b''''</code>)، اس کے اوپر صرف <code>C8</code> – پیانو کی سب سے اونچی کی۔</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>اس ایپ میں:</strong> نوٹس کے نیچے لکھے نام ایپ کی سیٹنگز میں „سُروں کے ناموں کا نظام“ کے مطابق ہوتے ہیں: „عالمی نظام“ میں <code>C4</code>، <code>F♯5</code>، <code>B2</code> اور „جرمن نظام“ میں <code>c'</code>، <code>fis''</code>، <code>H</code>۔</div>
        <div><strong>کی بورڈ اور DAW میں دھیان رکھیں:</strong> کچھ پروگرام اور ساز (مثلاً Ableton Live یا Yamaha کی بورڈ) مڈل C کو <code>C4</code> کے بجائے <code>C3</code> کہتے ہیں۔ MIDI نمبر ہمیشہ واضح ہوتا ہے: مڈل C ہمیشہ نوٹ 60 ہے۔</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. تین مرکزی کلیفس (اور خاص کلیفس)</span>
        <span class="k-ratio-chip">ٹریبل • باس • آلٹو</span>
      </div>
      <h4>ایک ہی کی بورڈ کو دیکھنے کی تین کھڑکیاں</h4>
      <p>
        روشن نارنجی لائن ہر کلیف کے <strong>نشانی سُر</strong> کو اجاگر کرتی ہے۔ صرف اس ایک نشان کو یاد کر لیں تو باقی تمام لائنیں اور خانے فوراً سمجھ آ جائیں گے۔
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>ٹریبل کلیف (G کلیف)</h5>
          <p>درمیانی گھومتا گھیرا <strong>نیچے سے 2nd لائن = مڈل C سے اوپر G4</strong> کو گھیرتا ہے۔ گلوکاری، وائلن، بانسری، گٹار اور پیانو کے دائیں ہاتھ کا معیار۔</p>
          <p><strong>یاد رکھنے کے حوالے (نیچے ← اوپر):</strong> لائنیں <em>E4 – G4 – B4 – D5 – F5</em>؛ خانے <em>F4 – A4 – C5 – E5</em> (FACE)۔</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ لنگر G4 سنیں</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>باس کلیف (F کلیف)</h5>
          <p>دونوں نقطے <strong>نیچے سے 4th لائن = F3</strong> کو درمیان میں رکھتے ہیں۔ پیانو کے بائیں ہاتھ، چیلّو، باس گٹار، ٹرامبون اور نچلی آوازوں کی بنیاد۔</p>
          <p><strong>یاد رکھنے کے حوالے (نیچے ← اوپر):</strong> لائنیں <em>G2 – B2 – D3 – F3 – A3</em>؛ خانے <em>A2 – C3 – E3 – G3</em>۔</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ لنگر F3 سنیں</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>آلٹو کلیف (3rd لائن C کلیف)</h5>
          <p>نشان کا مرکز عین <strong>3rd (درمیانی) لائن = مڈل C (C4)</strong> کی طرف اشارہ کرتا ہے۔ وائولا اور کلاسک آرکسٹرا اسکور کا بنیادی کلیف۔</p>
          <p><strong>توازن کی سہولت:</strong> چونکہ <code>C4</code> عین درمیان میں ہے، اوپر 4th اور 5th لائنوں پر <em>E4</em> و <em>G4</em> اور نیچے 2nd و 1st پر <em>A3</em> و <em>F3</em> آتے ہیں۔</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ لنگر C4 سنیں</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>ایک ہی مڈل C (C4) تینوں کلیفس کو جوڑتا ہے:</strong> <strong>ٹریبل</strong> میں یہ <em>نیچے</em> 1st لیجر لائن پر، <strong>آلٹو</strong> میں عین <em>درمیان (3rd لائن)</em> پر، اور <strong>باس</strong> میں <em>اوپر</em> 1st لیجر لائن پر ہوتا ہے!</div>
        <div><strong>خاص کلیفس:</strong> <strong>ٹینر کلیف</strong> C-کلیف کو 4th لائن پر لے جاتا ہے (اونچے چیلّو/ٹرامبون کے لیے)، اور آکٹیو کلیفس (ٹریبل کلیف جس کے نیچے یا اوپر چھوٹا 8 ہو) گٹار یا پِکولو کو بغیر اضافی لکیروں کے ایک آکٹیو منتقل کر دیتے ہیں۔</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. 3 لیجر لائنز تک پڑھنا</span>
        <span class="k-ratio-chip">±3 لیجر لائنز</span>
      </div>
      <h4>اوپر اور نیچے آہستہ گننے کے بغیر تیزی سے پڑھنا</h4>
      <p>
        جب دھن 5th لائن سے اوپر یا 1st لائن سے نیچے نکل جائے تو صرف ان نوٹس پر چھوٹی افقی لکیریں یعنی <strong>لیجر لائنز</strong> بنائی جاتی ہیں۔ مشقوں میں دونوں طرف <strong>3 لیجر لائنز</strong> تک شامل ہیں — یعنی اصل ساز و پیانو شیٹس کا پورا عملی دائرہ۔
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>ٹریبل کلیف: ±3 لیجر لائنز</h5>
          <p>بائیں جانب: نیچے 3rd، 2nd اور 1st لیجر لائنیں (<code>F3 – A3 – C4</code>)؛ بیچ میں: <code>B4</code>؛ دائیں جانب: اوپر 1st، 2nd اور 3rd لیجر لائنیں (<code>A5 – C6 – E6</code>)۔</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>باس کلیف: گہرا باس اور بالائی حصہ</h5>
          <p>اسٹاف کے نیچے 3 لیجر لائنیں <code>E2 – C2</code> سے گہرے <code>A1</code> تک جاتی ہیں، اور اوپر مڈل <code>C4</code> سے گزر کر <code>E4</code> اور <code>G4</code> تک کھلتی ہیں۔</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>اسٹاف سے باہر 2 نشانی «ستون» پکے کریں:</strong> نیچے 1st اور 2nd لیجر لائن (مثلاً ٹریبل میں <code>C4</code> و <code>A3</code>) ذہن میں جما لیں اور پڑوسی سُر فوراً پڑھیں۔</li>
        <li><strong>لائن سے لائن چھلانگ:</strong> ایک لیجر لائن سے اگلی لیجر لائن تک چھلانگ ہمیشہ ایک <strong>تھرڈ (3rd)</strong> کے برابر ہوتی ہے!</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. عارضی علامتیں اور تحریری نظام</span>
        <span class="k-ratio-chip">♯ • ♭ • B vs H</span>
      </div>
      <h4>کالی کنجیاں، این ہارمونکس اور عالمی بمقابلہ جرمن نظام</h4>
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
            <li><strong>شارپ (<code>♯</code>):</strong> سُر کو ٹھیک <strong>1 سیمی ٹون اوپر</strong> (دائیں کنجی) اٹھاتا ہے۔ <code>F</code> سے <code>F♯</code> بنتا ہے۔</li>
            <li><strong>فلیٹ (<code>♭</code>):</strong> سُر کو ٹھیک <strong>1 سیمی ٹون نیچے</strong> (بائیں کنجی) لاتا ہے۔ <code>G</code> سے <code>G♭</code> بنتا ہے۔</li>
            <li><strong>این ہارمونک برابری:</strong> کی بورڈ پر <code>F♯</code> اور <code>G♭</code> بالکل ایک ہی کالی کنجی ہیں، مگر کاغذ پر تحریر ہارمونی کا رخ بتاتی ہے۔</li>
            <li><strong>جرمن بمقابلہ عالمی نظام:</strong> جرمن موسیقی میں سفید نوٹ <em>B</em> کو <strong>H</strong> اور <em>B♭</em> کو <strong>B</strong> لکھا جاتا ہے! آپ ترتیبات میں کسی بھی وقت دونوں میں سوئچ کر سکتے ہیں۔</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. کلیدیں اور کی سگنیچرز (Key Signatures)</span>
        <span class="k-ratio-chip">عالمی ♯/♭ + ♮</span>
      </div>
      <h4>جب علامتیں پورے اسٹاف پر لاگو ہوں</h4>
      <p>
        ہر نوٹ سے پہلے بار بار <code>♯</code> یا <code>♭</code> لگانے کے بجائے کی سگنیچرز <strong>کلیف کے عین ساتھ</strong> آتی ہیں اور <strong>ہر آکٹیو</strong> میں ان تمام متعلقہ سُروں کو خودکار بدل دیتی ہیں، جب تک کوئی نیچرل علامت (<code>♮</code>) انہیں منسوخ نہ کرے۔
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>شارپ کلیدیں (ترتیب: F♯ – C♯ – G♯ – D♯ – A♯ – E♯)</h5>
          <p><strong>D میجر (2♯)</strong> میں ہر لکھا ہوا <code>F</code> دراصل <code>F♯</code> اور ہر <code>C</code> دراصل <code>C♯</code> بجتا ہے — صرف تیسرے نوٹ سے پہلے <code>♮</code> واپس سفید <code>F</code> لاتا ہے۔</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>فلیٹ کلیدیں (ترتیب: B♭ – E♭ – A♭ – D♭ – G♭ – C♭)</h5>
          <p><strong>E♭ میجر (3♭)</strong> میں <code>B♭</code>، <code>E♭</code> اور <code>A♭</code> شروع ہی سے پورے اسٹاف پر نافذ رہتے ہیں جب تک <code>♮</code> انہیں بحال نہ کرے۔</p>
        </div>
      </div>
    </article>
  `;
}
function renderPhysicsReferenceHTML_UR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. آواز اور موجیں کیسے بنتی ہیں</span>
        <span class="k-ratio-chip">تقریباً 343 m/s</span>
      </div>
      <h4>ہوا کے ارتعاش سے سائن ویو (Sine Curve) تک</h4>
      <p>
        جب آپ گٹار کا تار چھیڑتے ہیں یا گنگنانے لگتے ہیں تو کوئی چیز بڑی تیزی سے آگے پیچھے لرزتی ہے۔ یہ لرزش پاس کے ہوائی ذرات کو دھکیلتی ہے — بالکل پانی کی لہروں کی طرح تقریباً <strong>343 میٹر فی سیکنڈ</strong> کی رفتار سے دباؤ کی لہر کمرے میں پھیلتی ہے۔ جب یہ لہر کان تک پہنچتی ہے تو کان کا پردہ اسی تال پر ہلتا ہے اور دماغ اسے موسیقی بنا دیتا ہے۔
      </p>
      <p>
        تصور کریں ایک جھولا جو بنا کسی جھٹکے کے نہایت ہموار آگے پیچھے جھول رہا ہو: اگر وقت کے ساتھ اس نرم حرکت کا گراف بنائیں تو <strong>سائن ویو (Sine Curve)</strong> بنتی ہے۔ یہ آواز کا سب سے خالص اور بنیادی حصہ ہے — اس میں بس <strong>ایک ہی فریکوئنسی</strong> ہوتی ہے۔ اصلی ساز البتہ کہیں زیادہ اُبھری ہوئی لہر بناتے ہیں کیونکہ وہ کئی اضافی لہروں کو آپس میں ملاتے ہیں۔
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>خالص سائن ویو (صرف 1 فریکوئنسی)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>بغیر کسی نوک کے گول S-شکل — بالکل صاف اور سادہ سنائی دیتی ہے، جیسے ٹیوننگ فورک یا ہلکی سیٹی۔</span>
        </div>
        <div class="wave-compare-card">
          <strong>اصلی آواز (بنیادی سُر + اوورٹونز)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>کئی سائن ویوز اوپر نیچے جڑ جاتی ہیں۔ یہی اُتار چڑھاؤ ہر ساز کو اس کا خاص انداز دیتے ہیں۔</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>ہرٹز (Hz) = لرزنے کی رفتار</strong>
          <span><code>65 Hz</code> (نیچا <code>C2</code>) فی سیکنڈ 65 بار لرزتا ہے — کمرے میں <strong>5.24 میٹر</strong> لمبی لہر! <code>440 Hz</code> (<code>A4</code>) صرف <strong>78 سینٹی میٹر</strong> رہ جاتی ہے۔</span>
        </div>
        <div class="physics-fact-chip">
          <strong>آکٹیو = دوگنی رفتار</strong>
          <span>آپ کا کان نسبتیں محسوس کرتا ہے: <code>220 → 440 Hz</code> (+220 Hz) اور <code>440 → 880 Hz</code> (+440 Hz) بالکل یکساں فاصلہ محسوس ہوتے ہیں — 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>ایمپلی ٹیوڈ = آواز کا والیوم</strong>
          <span>لہر کتنا زیادہ آگے پیچھے ہلتی ہے (dB میں) وہ آواز کو تیز یا ہلکا کرتی ہے، مگر سُر (Pitch) کبھی نہیں بدلتا۔</span>
        </div>
        <div class="physics-fact-chip">
          <strong>لہر کی شکل = رنگت (Timbre)</strong>
          <span>نرم گول لہر = بانسری جیسی ملائم آواز۔ نوکیلی لہر = ترہی یا اوورڈرائیو گٹار جیسی چمکدار اور تیز آواز۔</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>خود سنیں – آکٹیو کی چھلانگ اور C4 (261.6 Hz) پر موجوں کی شکلیں:</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ خالص سائن ویو</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ مثلث (زیادہ نرم)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ آرا دندانہ (تیز / بھرپور)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. فریکوئنسی اسپیکٹرم (Spectrum)</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>آواز کا فنگر پرنٹ: ایک سُر کے اندر کیا کیا چھپا ہے؟</h4>
      <p>
        اگر پیانو اور گٹار دونوں بالکل ایک ہی سُر <code>C4</code> بجائیں، تب بھی آپ فوراً پہچان لیتے ہیں کہ کون سا ساز ہے — حالانکہ اصل سُر ایک جیسا ہے! راز <strong>فریکوئنسی اسپیکٹرم</strong> میں ہے: ہر اصلی سُر دراصل کئی سائن ویوز کی ایک پوری ٹیم ہوتا ہے جو ساتھ ساتھ بجتی ہیں۔
      </p>
      <p>
        اسپیکٹرم (میوزک پلیئر کے ایکوالائزر گراف جیسا) آواز کا ایکس رے دکھاتا ہے: بائیں طرف بنیادی سُر (<code>1×</code>) ہوتا ہے اور دائیں طرف اس کے تیز اوورٹونز (<code>2×</code> تا <code>10×</code>)۔ نیچے کوئی آواز چُن کر فرق دیکھیں اور سنیں:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>خالص سائن ٹون:</strong> صرف 1× پر ایک اکیلی بار — کوئی اوورٹون نہیں۔ بالکل صاف اور سادہ لگتا ہے کیونکہ اوپر کی فریکوئنسیاں شامل نہیں ہوتیں۔">▶ سائن ویو (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>پیانو (سیمپل):</strong> مضبوط بنیادی سُر اور گول نچلے اوورٹونز جو اوپر جا کر آہستہ آہستہ گھٹتے ہیں — اسی لیے پیانو بھرا ہوا اور گرم لگتا ہے۔">▶ پیانو سیمپل (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>گٹار (سیمپل):</strong> چھیڑا ہوا تار درمیانی اور بالائی بارز میں زیادہ توانائی بھرتا ہے — یہی چیز چمک اور تار چھیڑنے کی واضح جھنکار دیتی ہے۔">▶ گٹار سیمپل (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>اسٹرنگز (سیمپل):</strong> گز (Bow) اونچے اوورٹونز (6×–10×) کو بھی مسلسل زندہ رکھتا ہے — اس لیے اسٹرنگز ریشمی لگتے ہیں اور مِکس میں نمایاں رہتے ہیں۔">▶ اسٹرنگز سیمپل (C4)</button>
        </div>

        <div class="freq-spec-bars" dir="ltr">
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
          <strong>خالص سائن ٹون:</strong> صرف 1× پر ایک اکیلی بار — کوئی اوورٹون نہیں۔ بالکل صاف اور سادہ لگتا ہے کیونکہ اوپر کی فریکوئنسیاں شامل نہیں ہوتیں۔
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>سب اور باس (20 – 250 Hz)</strong>
          <span>کِک ڈرم، باس اور بنیاد۔ یہ لمبی موجیں آپ اکثر سمجھنے سے پہلے سینے میں محسوس کرتے ہیں۔</span>
        </div>
        <div class="physics-fact-chip">
          <strong>مِڈز اور گرمائش (250 Hz – 2 kHz)</strong>
          <span>آواز، پیانو کی گہرائی اور گٹار کورڈز۔ اس حصے میں بہت زیادہ بھیڑ آواز کو «ڈبے جیسا» بنا دیتی ہے۔</span>
        </div>
        <div class="physics-fact-chip">
          <strong>وضاحت اور کاٹ (2 – 6 kHz)</strong>
          <span>حروفِ صحیح («T»، «K»)، پِک کا کلک اور صفائی۔ انسانی کان اس حصے کے لیے خاصا حساس ہے۔</span>
        </div>
        <div class="physics-fact-chip">
          <strong>ہوا اور چمک (6 – 20 kHz)</strong>
          <span>سمبلز کی جھنکار، سانس کی ہلکی ہوا اور سماعت کی آخری حد تک باریک ریشمی چمک۔</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. انٹرایکٹو ویو لیب</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ موج روکیں</button>
      </div>
      <h4>دو موجوں کو براہِ راست جُڑتے ہوئے دیکھیں</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        ڈیش لائنیں <strong>بنیادی سُر (سبز) کا 1 پورا چکر</strong> دکھاتی ہیں۔ نیچے <strong>دوسرا سُر (نارنجی)</strong> ہے — اور سب سے نیچے ٹریک 3 آپ کے کان کے پردے تک پہنچنے والی اصل <strong>مشترکہ موج</strong> دکھاتا ہے۔
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_UR["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">آکٹیو (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">ففتھ (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">فورتھ (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">میجر 3rd (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">مائنر 3rd (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">میجر 6th (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">ٹرائی ٹون (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">مائنر 2nd (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. فطرت کا چھپا ہوا سرگم</span>
        <span class="k-ratio-chip">1× تا 12× بنیادی سُر</span>
      </div>
      <h4>ساکت موجیں اور ہارمونک اوورٹون سلسلہ (1–12)</h4>
      <p>
        گٹار کے تار کو دونوں سروں سے تھام کر چھیڑیں: کیونکہ دونوں کنارے ہل نہیں سکتے، تار ایک ساتھ پوری کمان کی طرح بھی تھرتھراتا ہے اور آدھے (2× تیز)، تہائی (3×) اور چوتھائی (4×) حصوں میں بھی بٹ جاتا ہے… یعنی ایک ہی سُر کے اندر اوورٹونز کی پوری سیڑھی چھپی ہوتی ہے!
      </p>
      <p>
        نیچے ٹائلز دبائیں! جامنی رنگ کے اجزاء <strong>7</strong> اور <strong>11</strong> دیکھیں: یہ پیانو کی کنجیوں کے <em>درمیان</em> بیٹھتے ہیں — بالکل خالص قدرتی سُر۔
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_UR.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">جزو #${ot.num}</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>میجر اتنا فطری کیوں لگتا ہے:</strong> اجزاء <strong>4 : 5 : 6</strong> نیچے ہی خود بخود ایک روشن میجر کورڈ بنا دیتے ہیں، جبکہ خالص مائنر کورڈ بہت اوپر <strong>10 : 12 : 15</strong> پر ملتا ہے!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_UR.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ مکمل سلسلہ (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ میجر قلب (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ مائنر قلب (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. صوتی دھڑکن (Beating)</span>
        <span class="k-ratio-chip">Hz کا فرق = دھڑکن/س</span>
      </div>
      <h4>لہر کی دھڑکن: کان سے تار مِلانا (Tune کرنا)</h4>
      <p>
        تقریباً ایک جیسے سُر پر بجتے دو تار ساتھ چلائیں تو ان کی چوٹیاں کبھی جُڑ کر دوگنی اور کبھی ایک دوسرے کو کاٹ کر دھیمی ہو جاتی ہیں۔ یہ «واہ-واہ-واہ» لرزش <strong>بیٹنگ (Beating)</strong> کہلاتی ہے۔ فی سیکنڈ دھڑکنوں کی تعداد عین <strong>Hz کے فرق</strong> کے برابر ہوتی ہے — سُر ملتے ہی لرزش غائب ہو جاتی ہے!
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · بالکل پُرسکون)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2 دھڑکن/س)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · تیز جھلملاہٹ)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · کھردرا پن)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. ٹیوننگ اور پیانو کا سمجھوتہ</span>
        <span class="k-ratio-chip">+23.5 سینٹ فرق</span>
      </div>
      <h4>دنیا کا کوئی پیانو «سو فیصد خالص» کیوں نہیں ہوتا</h4>
      <p>
        ریاضی کی ایک دلچسپ گتھی: 12 خالص ففتھس (3:2) اوپر تلے جوڑیں تو آپ 7 خالص آکٹیوز سے تقریباً <strong>23.5 سینٹ</strong> اوپر نکل جاتے ہیں! اگر پیانو کو صرف C میجر کے لیے بالکل خالص ٹیون کر دیں تو F# میجر جیسی کلیدیں بے حد بے سُری لگیں گی۔
      </p>
      <p>
        جدید موسیقی کا ہوشیار حل <strong>مساوی تقسیم (Equal Temperament)</strong> ہے: آکٹیو کو بالکل برابر 12 چھوٹے حصوں میں بانٹ دیا جاتا ہے۔ اب ہر گانا ہر کلید میں بجتا ہے — بس پیانو کا میجر تھرڈ (C–E) خالص فطرت سے <strong>14 سینٹ تیز</strong> ہوتا ہے۔ خالص نسبت اور اصلی اسٹوڈیو پیانو سیمپلز کا فرق سنیں:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>خالص قدرتی نسبت (5:4)</h5>
          <p>صفر دھڑکن — ہموار ملاپ، مگر سب کلیدوں میں کام نہیں کرتی:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ خالص 3rd (5:4 · ہموار)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ خالص C میجر ٹرائڈ</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>پیانو / مساوی تقسیم (+14 ct)</h5>
          <p>اصلی اسٹوڈیو پیانو سیمپلز: ہلکی سی چمک — تمام 12 کلیدوں میں بجنے کے قابل:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ پیانو 3rd (سیمپل C4 + E4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ پیانو C میجر (سیمپل)</button>
        </div>
      </div>
    </article>
  `;
}
function renderRhythmInstrumentsHTML_UR(filterCat = "all") {
  const list = filterCat === "all"
    ? RHYTHM_INSTRUMENTS_DATA_UR
    : RHYTHM_INSTRUMENTS_DATA_UR.filter(i => i.category === filterCat);

  const ensembleCard = filterCat === "all" ? `
    <div class="article-highlight-box" style="margin-bottom:0.2rem;">
      <h4>پرکشن ایک گروو میں جگہ کیسے بانٹتی ہے (فریکوئنسی تقسیم):</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-dark); line-height:1.4;">
        ہر ساز اپنی صوتی گلی سنبھالتا ہے تاکہ گروو صاف رہے: نیچے <strong>کِک</strong>، درمیان میں کڑکتا <strong>اسنیئر</strong>، اور اوپر چمکتے <strong>ہائی ہیٹ اور شیکر</strong>۔
      </p>
      <div class="k-btn-row" style="margin-top:0.35rem;">
        <button class="btn-tool" data-play-rhythm="band-groove">▶ بینڈ گروو (کِک + اسنیئر + ہیٹ + شیکر)</button>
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
      <p><strong>کردار:</strong> ${item.role}</p>
      <p>${item.desc}</p>
      ${item.rhythmKey ? `
        <div class="k-btn-row">
          <button class="btn-tool" data-play-rhythm="${item.rhythmKey}">▶ ${item.btnLabel}</button>
        </div>
      ` : ""}
    </article>
  `).join("");
}
function renderRhythmReferenceHTML_UR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. نبض (Beat) اور ٹائم سگنیچرز</span>
        <span class="k-ratio-chip">تال / میٹر</span>
      </div>
      <h4>وہ کیا شے ہے جو پوری موسیقی کو وقت میں جوڑے رکھتی ہے</h4>
      <p>
        تقریباً ہر موسیقی ایک مستقل دل کی دھڑکن یعنی <strong>نبض (Pulse / Beat)</strong> کے ساتھ سانس لیتی ہے۔ یہ نبض کتنی تیز چلتی ہے اسے <strong>BPM</strong> (<em>Beats per Minute</em>) میں ناپا جاتا ہے۔ <strong>ٹائم سگنیچر</strong> ان دھڑکنوں کو بار بار دہرائے جانے والے بارز میں بانٹتا ہے — جو خاص طور پر زوردار <strong>پہلی بیٹ (Downbeat)</strong> پر محسوس ہوتا ہے۔
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>4/4 تال (عام تال)</strong>
          <span>ہر بار میں چار کوارٹر بیٹس (<strong>1</strong>–2–3–4)۔ تقریباً ہر پاپ، راک، ہپ ہاپ اور فنک کی ریڑھ کی ہڈی (قہروہ / تال کی بنیادی گنتی سے ملتا جلتا)۔</span>
        </div>
        <div class="physics-fact-chip">
          <strong>3/4 تال (والٹز میٹر)</strong>
          <span>ہر بار میں تین کوارٹر بیٹس (<strong>1</strong>–2–3)۔ گول گھومتا ہوا جھول (<em>Blue Danube</em>، <em>Piano Man</em>)۔</span>
        </div>
        <div class="physics-fact-chip">
          <strong>6/8 تال (کمپاؤنڈ ڈوپل)</strong>
          <span>چھ آٹھویں نوٹس دو گھومتے ٹرپلیٹس میں (<strong>1</strong>-2-3-<strong>4</strong>-5-6): گہرے جذباتی گانوں کا خاص جھول (<em>Nothing Else Matters</em>)۔</span>
        </div>
        <div class="physics-fact-chip">
          <strong>5/4 تال (طاق تال)</strong>
          <span>غیر متوازی 3 + 2 (یا 2 + 3) تقسیم، جو ڈیو بروبیک کے جاز کلاسک <em>Take Five</em> اور <em>Mission: Impossible</em> تھیم سے مشہور ہے (پاکستانی/کلاسیکی جھپتال 10 ماترا سے مشابہ لچک)۔</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4 عام</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4 والٹز</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8 جھولتا</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4 طاق (3+2)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. نوٹ ویلیوز اور ذیلی تقسیم</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>ایک دل کی دھڑکن مزید حصوں میں کیسے بٹتی ہے</h4>
      <p>
        جب کِک ڈرم مرکزی نبض تھامے رکھتا ہے تو سازندے ہر بیٹ کو مزید چھوٹی لہروں (<strong>Subdivision</strong>) میں کاٹتے ہیں۔ کسی نوٹ کے ساتھ <strong>نقطہ (Dot)</strong> لگانے سے اس کی لمبائی آدھی مزید بڑھ جاتی ہے — جس سے مخصوص «لمبا-مختصر» جھول پیدا ہوتا ہے۔
      </p>
      <ul class="k-physics-list">
        <li><strong>ہول اور ہاف نوٹس:</strong> بالترتیب 4 بیٹس یا 2 بیٹس تک پھیلی کشادہ آوازیں۔</li>
        <li><strong>کوارٹر نوٹس:</strong> عین ہر مرکزی نبض پر (<em>1 – 2 – 3 – 4</em>)۔</li>
        <li><strong>آٹھویں نوٹس (Eighths):</strong> ہر بیٹ میں دو برابر ضربیں (<em>1-اور – 2-اور</em>)۔</li>
        <li><strong>ٹرپلیٹس (Triplets):</strong> ایک بیٹ میں تین برابر نوٹس (<em>1-ٹِرپ-لٹ</em>)۔</li>
        <li><strong>سولہویں نوٹس (Sixteenths):</strong> ہر بیٹ میں چار تیز ضربیں (<em>1-e-اور-a</em>) — فنک گرووز اور جدید ہائی ہیٹس کا انجن۔</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ کوارٹرز (1×)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ آٹھویں (2×)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ ٹرپلیٹس (3×)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ سولہویں (4×)</button>
      </div>
    </article>

    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. ردھم وہیل</span>
        <span class="k-ratio-chip">9 شکلیں · 1 بیٹ</span>
      </div>
      <h4>ایک ہی مستحکم نبض پر تمام ذیلی تقسیم سنیں</h4>
      <p>
        درمیان میں کوارٹر نوٹ مسلسل نبض برقرار رکھتا ہے۔ اگلی بیٹ پر بغیر رکے بدلنے کے لیے باہر کسی بھی شکل پر ٹیپ کریں — یا گھڑی کی سمت <strong>آٹو ٹور</strong> شروع کریں۔
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. گروو، بیک بیٹ اور سوئنگ</span>
        <span class="k-ratio-chip">آن بیٹ بمقابلہ آف بیٹ</span>
      </div>
      <h4>ایک ہی 4/4 بار کا مزاج دن رات کیسے بدل سکتا ہے</h4>
      <p>
        کوئی ردھم فوجی مارچ کی طرح اکڑا ہوا چلے گا یا آپ کا سر جھلائے گا، اس کا انحصار اس پر ہے کہ زور (اکسنٹ) کہاں پڑتا ہے:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>مارچ بمقابلہ بیک بیٹ (2 اور 4)</h5>
          <p><strong>1 اور 3</strong> پر زور بینڈ مارچ جیسا لگتا ہے۔ اسنیئر کی کڑک کو <strong>2 اور 4</strong> (<em>بیک بیٹ</em>) پر لائیں تو جدید پاپ، راک اور سول جنم لیتا ہے!</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ مارچ (1 اور 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ بیک بیٹ (2 اور 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>سنکوپیشن اور سوئنگ / شفل</h5>
          <p><strong>سنکوپیشن</strong> زور کو کمزور اپ بیٹس («اور») پر لے آتا ہے۔ <strong>سوئنگ</strong> میں آٹھویں نوٹس سیدھے 1:1 کے بجائے 2:1 کی جھولتی چال میں چلتے ہیں۔</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ سنکوپیٹڈ گروو</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ سوئنگ انداز</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. پولی ردھم اور مشہور گانے</span>
        <span class="k-ratio-chip">3 بمقابلہ 2</span>
      </div>
      <h4>بیک وقت دو گھڑیاں + یادگار گانوں کے حوالے</h4>
      <p>
        <strong>پولی ردھم</strong> دو متضاد تال گرِڈز کو ایک ساتھ چلاتا ہے — سب سے مشہور <strong>3 بمقابلہ 2</strong> ہے (ووڈ بلاک بار کو 3 حصوں میں بانٹتا ہے جبکہ باس ڈرم عین اتنے ہی وقت میں 2 برابر ضربیں لگاتا ہے)۔ فزکس میں یہی <code>3:2</code> نسبت پرفیکٹ ففتھ بناتی ہے!
      </p>
      <div class="k-meta-box">
        <strong>ناقابلِ فراموش گانوں سے تال یاد رکھیں:</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>4/4 تال:</strong> «We Will Rock You» (کوئین) • «Billie Jean» (مائیکل جیکسن)</li>
          <li><strong>3/4 تال:</strong> «Piano Man» (بلی جوئیل) • کلاسک ویانا والٹز</li>
          <li><strong>6/8 تال:</strong> «Nothing Else Matters» (میٹالیکا) • «We Are the Champions»</li>
          <li><strong>5/4 تال:</strong> «Take Five» (ڈیو بروبیک) • «Mission: Impossible»</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ «3 بمقابلہ 2» پولی ردھم سنیں</button>
      </div>
    </article>
  `;
}
const INTERVAL_ENCYCLOPEDIA_UR = [{"key":"P1","symbol":"P1","name":"پرفیکٹ یونی سن (ہم سُر)","semitones":0,"ratio":"1 : 1","ratioExplain":"1 : 1 کا مطلب ہے دونوں نوٹس عین ایک ہی رفتار سے تھرتھراتے ہیں۔ جب پہلا نوٹ ایک چکر پورا کرتا ہے، دوسرا بھی ایک ہی چکر پورا کرتا ہے — یہ بالکل ایک ہی سُر ہے۔","category":"pure","mood":"مکمل یکجہتی، ٹھہراؤ، ہم آہنگی","physics":"دونوں آوازوں کی فریکوئنسی بالکل برابر ہوتی ہے (مثلاً 261.6 Hz اور 261.6 Hz)۔ ان کی موجیں مکمل طور پر ہم قدم ہو جاتی ہیں۔","songsAsc":"«One Note Samba» (ایک ہی سُر پر چلتی دھن)، ABBA کے «Thank You for the Music» کے ابتدائی دو بول","songsDesc":"کسی بھی ردھمک ہُک میں دہرایا جانے والا سُر (مثلاً «Poker Face» کا تعارف)"},{"key":"m2","symbol":"m2","name":"مائنر سیکنڈ (کومل رے)","semitones":1,"ratio":"16 : 15","ratioExplain":"16 : 15 کا مطلب ہے اوپر والا سُر نیچے والے سے بس ذرا سا تیز تھرتھراتا ہے۔ ان کے عروج صرف ہر 16 چکروں میں ایک بار ملتے ہیں — جس سے بیچ میں تیز رگڑ (Beating) پیدا ہوتی ہے۔","category":"tension","mood":"تناؤ بھرا، سسپنس، رازدار، بے تاب (لیڈنگ ٹون!)","physics":"دونوں موجوں کو دوبارہ ہم آہنگ ہونے میں 16 چکر لگتے ہیں۔ اندرونی کان میں اتنے قریب سُر ایک ساتھ بجنے پر واضح کھردرا پن محسوس ہوتا ہے۔","songsAsc":"«Jaws» کا تھیم (ڈَڈم…)، «Pink Panther»، «Für Elise» کی ابتدائی حرکت","songsDesc":"«Für Elise» (بیتھووین کے پہلے دو نوٹس E → D#)، کرسمس نغمہ «Joy to the World» کا پہلا قدم"},{"key":"M2","symbol":"M2","name":"میجر سیکنڈ (شدھ رے)","semitones":2,"ratio":"9 : 8","ratioExplain":"9 : 8 کا مطلب ہے نیچے والے سُر کی 8 تھرتھراہٹیں اوپر والے کی 9 تھرتھراہٹوں کے برابر آتی ہیں۔ اتنا قریب کہ جڑاؤ رہے، اور اتنا کھلا کہ واضح قدم محسوس ہو۔","category":"major","mood":"فطری چلتا قدم، داستان گوئی، کھلا پن، دھن کا آغاز","physics":"9:8 کی نسبت دو خالص ففتھس کو جوڑ کر ایک آکٹیو نیچے لانے سے بنتی ہے۔ یہ گھر سے نکلنے والے پہلے نرمی بھرے قدم جیسا لگتا ہے۔","songsAsc":"«Happy Birthday» کا آغاز، «Silent Night»، «Frère Jacques» (پہلے دو نوٹ C → D)","songsDesc":"«Yesterday» (دی بیٹلز — «Yes-ter-day»)، «Mary Had a Little Lamb»"},{"key":"m3","symbol":"m3","name":"مائنر تھرڈ (کومل گا)","semitones":3,"ratio":"6 : 5","ratioExplain":"6 : 5 کا مطلب ہے جب نیچے والا نوٹ 5 بار تھرتھراتا ہے تو اوپر والا 6 بار تھرتھراتا ہے۔ ایک متوازن نسبت جو نرم، پُردرد اور گہرا احساس دیتی ہے۔","category":"minor","mood":"گہرا، گرمجوش، اداس، مٹی سے جڑا اور ذاتی","physics":"6:5 کی نسبت اب بھی نہایت ہموار (Consonant) ہے، مگر میجر تھرڈ سے نیچے رہتی ہے — یہی ہر مائنر کورڈ کی جذباتی جان ہے۔","songsAsc":"«Seven Nation Army» (رف کی پہلی چھلانگ)، «Greensleeves»، «Smoke on the Water»","songsDesc":"«Hey Jude» (پہلے دو لفظ)، جنگل میں کوئل کی کوکو، «This Old Man»"},{"key":"M3","symbol":"M3","name":"میجر تھرڈ (شدھ گا)","semitones":4,"ratio":"5 : 4","ratioExplain":"5 : 4 کا مطلب ہے جڑ کے 4 چکروں میں اوپر والے سُر کے ٹھیک 5 چکر آتے ہیں۔ چھوٹے صحیح اعداد ہونے کے باعث دونوں سُر مل کر روشن میجر خوشبو بناتے ہیں۔","category":"major","mood":"روشن، دوستانہ، پُراعتماد، خوشگوار (میجر ٹرائڈ کا دل)","physics":"5:4 کی نسبت قدرتی اوورٹون سلسلے میں بالکل نچلے حصے (5ویں جزو) پر خود بخود پیدا ہوتی ہے۔","songsAsc":"«When the Saints Go Marching In»، «Morning Has Broken» (کیٹ اسٹیونز)، «Kumbaya»","songsDesc":"«Summertime» (گرشون)، بیتھووین کی پانچویں سمفنی کا مشہور آغاز"},{"key":"P4","symbol":"P4","name":"پرفیکٹ فورتھ (شدھ ما)","semitones":5,"ratio":"4 : 3","ratioExplain":"4 : 3 کا مطلب ہے نیچے والے نوٹ کے 3 چکروں پر اوپر والا 4 چکر لگاتا ہے۔ ہر تیسری موج کی چوٹی پر دونوں دوبارہ ایک ساتھ جڑ جاتے ہیں!","category":"pure","mood":"بلند آواز پکار، پروقار، کشادہ اور کھلا","physics":"آکٹیو کے اندر پرفیکٹ ففتھ کا عکس ہونے کے باعث فورتھ 4:3 کی صاف نسبت رکھتا ہے۔ اکیلا مضبوط لگتا ہے مگر باس کے اوپر اکثر ایک قدم نیچے تھرڈ پر اترنا چاہتا ہے۔","songsAsc":"«Here Comes the Bride» (شادی کا مارچ)، «Harry Potter» (پہلی چھلانگ)، «Amazing Grace»","songsDesc":"موزارٹ کی «Eine kleine Nachtmusik» (پہلا انٹرول)، «O Come, All Ye Faithful»"},{"key":"TT","symbol":"TT","name":"ٹرائی ٹون (تیور ما / فلیٹ 5th)","semitones":6,"ratio":"تقریباً 45 : 32","ratioExplain":"45 : 32 کا مطلب ہے دونوں موجیں مشترکہ نقطے کے لیے ترستی ہیں — وہ 32 اور 45 چکروں کے بعد جا کر ملتی ہیں۔ کان اس کراس کرنٹ کو بجلی جیسا تناؤ محسوس کرتا ہے!","category":"tension","mood":"معلق، پُراسرار، برقی، نامکمل","physics":"پیانو پر آکٹیو کو عین آدھا (6 سیمی ٹونز) تقسیم کرتا ہے۔ سادہ نسبت نہ ہونے کی وجہ سے ڈومیننٹ سیونتھ (V7) کورڈز کا اصل انجن یہی ہے۔","songsAsc":"«The Simpsons» کا تھیم («The Simp-sons»)، ویسٹ سائیڈ اسٹوری کا «Maria»","songsDesc":"«Black Sabbath» کا تعارفی رف، Rush کا «YYZ»"},{"key":"P5","symbol":"P5","name":"پرفیکٹ ففتھ (پا)","semitones":7,"ratio":"3 : 2","ratioExplain":"3 : 2 کا مطلب ہے اوپر والا سُر جڑ سے ٹھیک ڈیڑھ گنا (1.5×) تیز تھرتھراتا ہے۔ دو لمبی نچلی موجوں میں تین اوپر والی موجیں بغیر کسی لرزش کے سما جاتی ہیں!","category":"pure","mood":"بہادرانہ، طاقتور، مضبوط، شیشے کی طرح صاف (پاور کورڈز کی ریڑھ)","physics":"آکٹیو کے بعد موسیقی کی سادہ ترین نسبت 3:2 ہے۔ یہی وجہ ہے کہ ڈسٹارشن والے راک گٹار پر بھی ففتھ کورڈز بالکل صاف گونجتے ہیں۔","songsAsc":"«Star Wars» (مرکزی تھیم)، «Twinkle, Twinkle, Little Star»، 2001 خلائی تھیم","songsDesc":"«The Flintstones» کا تھیم، «Game of Thrones» کا پہلا اترتا قدم"},{"key":"m6","symbol":"m6","name":"مائنر سکستھ (کومل دھا)","semitones":8,"ratio":"8 : 5","ratioExplain":"8 : 5 کا مطلب ہے جڑ کے 5 چکر اوپر والے سُر کے 8 چکروں کے برابر ہیں۔ یہ کشادہ، لہر دار اور ہلکی سی آرزو سے بھرا محسوس ہوتا ہے۔","category":"minor","mood":"تڑپ بھرا، ڈرامائی، میٹھا اور اداس، فلمی رومانوی","physics":"میجر تھرڈ کا الٹاؤ (8:5)۔ یہ وسیع دھنی پھیلاؤ کو نرم مائنر رنگت کے ساتھ جوڑتا ہے۔","songsAsc":"«The Entertainer» (اسکاٹ جوپلن، پہلے دو سُروں کے بعد)، دی بیٹلز کا «In My Life» گٹار تعارف","songsDesc":"«Love Story» کا مرکزی تھیم (Where Do I Begin)"},{"key":"M6","symbol":"M6","name":"میجر سکستھ (شدھ دھا)","semitones":9,"ratio":"5 : 3","ratioExplain":"5 : 3 کا مطلب ہے جب جڑ 3 بار تھرتھراتی ہے تو اوپر والا سُر 5 بار تھرتھراتا ہے۔ چھوٹے اعداد اس وسیع چھلانگ کو گرمجوش اور گائیکی کے قابل بناتے ہیں۔","category":"major","mood":"ہشاش بشاش، دلکش، دیہاتی، خوش آمدید کہنے والا","physics":"مائنر تھرڈ سے گہرا رشتہ رکھنے والی 5:3 کی نسبت نہایت ہموار اور گانے میں آسان ہے۔","songsAsc":"«My Bonnie Lies Over the Ocean»، «Dashing Through the Snow» (Jingle Bells)","songsDesc":"«Music of the Night» (Phantom)، مائیکل جیکسن کا «Man in the Mirror»"},{"key":"m7","symbol":"m7","name":"مائنر سیونتھ (کومل نی)","semitones":10,"ratio":"16 : 9","ratioExplain":"16 : 9 (یا قدرتی سلسلے میں 7 : 4) آکٹیو کی 2:1 رفتار سے ذرا پہلے رک جاتا ہے۔ یہی معمولی کمی بلوز، سول اور فنک کو ان کا پُرسکون جھول دیتی ہے۔","category":"tension","mood":"بلوز جیسا، آرام دہ، روح پرور، نیچے کی طرف ہلکی کشش","physics":"7ویں قدرتی اوورٹون (7:4) کے طور پر فطری طور پر ملتا ہے۔ سخت لگنے کے بجائے ڈومیننٹ سیونتھ گرووز میں جان ڈالتا ہے۔","songsAsc":"ABBA کا «The Winner Takes It All»، «Somewhere» (West Side Story)، پرانا «Star Trek» تھیم","songsDesc":"ہربی ہینکوک کا «Watermelon Man»"},{"key":"M7","symbol":"M7","name":"میجر سیونتھ (شدھ نی)","semitones":11,"ratio":"15 : 8","ratioExplain":"15 : 8 عین 16 : 8 (2:1 آکٹیو) سے بس ایک باریک سیمی ٹون کم ہے! چونکہ دونوں سُر آکٹیو میں ملتے ملتے رہ جاتے ہیں، ان میں خواب ناک چمک پیدا ہوتی ہے۔","category":"tension","mood":"خواب ناک اور مخملی (Maj7 کورڈ میں) یا تیز و برقی (اکیلے)","physics":"آکٹیو سے صرف ایک سیمی ٹون نیچے (15:8)۔ اکیلا بجے تو چبھتا ہے، مگر میجر ٹرائڈ (Cmaj7) میں گھل کر بہترین جاز گرمائش بن جاتا ہے۔","songsAsc":"a-ha کا «Take On Me» کورس آغاز، نورا جونز کا «Don’t Know Why»","songsDesc":"کول پورٹر کا «I Love You»"},{"key":"P8","symbol":"P8","name":"پرفیکٹ آکٹیو (تار سپتک)","semitones":12,"ratio":"2 : 1","ratioExplain":"2 : 1 کا مطلب ہے اوپر والا سُر نیچے والے سے ٹھیک دگنی تیزی سے تھرتھراتا ہے (نصف طولِ موج)۔ ہر لمبی موج دو چھوٹی موجوں کو سمیٹ لیتی ہے — گویا ایک ہی سُر اونچائی پر!","category":"pure","mood":"وسعت، صفائی، تکمیل — ایک ہی نوٹ اونچی سطح پر","physics":"عین دگنی فریکوئنسی (2:1)۔ جب مرد، خواتین اور بچے «ایک ہی» دھن گاتے ہیں تو وہ قدرتی طور پر آکٹیو کے فاصلے پر گاتے ہیں۔","songsAsc":"«Somewhere Over the Rainbow»، «Singin’ in the Rain»","songsDesc":"«Willow Weep for Me»"},{"key":"m9","symbol":"m9","name":"مائنر نائنتھ","semitones":13,"ratio":"32 : 15","ratioExplain":"32 : 15 کا مطلب ہے اوپر والا نوٹ جڑ کی دگنی رفتار سے ذرا سا تیز چلتا ہے (آکٹیو + مائنر سیکنڈ)۔ یہ غیر ہموار نسبت شعلہ دار اور ڈرامائی کاٹ دیتی ہے۔","category":"tension","mood":"اجنبی، ڈرامائی، شدید تناؤ (فلیمنکو اور جاز وائسنگز)","physics":"ایک آکٹیو جمع ایک سیمی ٹون۔ زیادہ فاصلہ مائنر سیکنڈ کی قریبی رگڑ کو ذرا نرم کرتا ہے مگر گہری شدت برقرار رکھتا ہے۔","songsAsc":"الٹرڈ جاز ڈومیننٹ کورڈز (V7♭9) اور ہسپانوی فلیمنکو گٹار رنز","songsDesc":"فلمی سسپنس کے اچانک جھٹکے"},{"key":"M9","symbol":"M9","name":"میجر نائنتھ","semitones":14,"ratio":"9 : 4","ratioExplain":"9 : 4 کا مطلب ہے جب گہری جڑ 4 چکر لگاتی ہے تو اوپر والا سُر 9 چکر پورا کرتا ہے (دگنی رفتار سے زیادہ)۔ یہ کھلا فاصلہ ہوا دار اور جدید رنگ پیدا کرتا ہے۔","category":"major","mood":"ہوا دار، جدید، تیرتا ہوا اور مخملی (پاپ اور نیو سول رنگ)","physics":"ایک آکٹیو جمع میجر سیکنڈ (یا دو جڑے ففتھس: C → G → D)۔ add9 اور maj9 کورڈز میں روشنی بکھیرتا ہے۔","songsAsc":"«Every Breath You Take» (دی پولیس — مشہور گٹار آرپیجیو عین نائنتھ تک جاتا ہے!)","songsDesc":"جدید پاپ اور آر اینڈ بی پیانو وائسنگز"}];
const CADENCE_ENCYCLOPEDIA_UR = [{"id":"authentic","category":"classic","name":"کلاسیکی مستند کیڈنس (Authentic)","formula":"I – IV – V – I","tag":"بنیاد اور گھر","tagClass":"tag-sage","bars":["I","IV","V","I"],"whyItWorks":"چار بار کی مکمل کہانی سناتا ہے: **I (ٹانک)** گھر دکھاتا ہے۔ **IV (سب ڈومیننٹ)** دروازہ کھول کر باہر قدم رکھتا ہے۔ **V (ڈومیننٹ)** لیڈنگ ٹون سے کشش پیدا کرتا ہے، اور **I** سب کو سکون سے گھر لے آتا ہے۔","songs":["«Twist and Shout» – دی بیٹلز (I – IV – V)","«La Bamba» – رچی ویلنس","«Three Little Birds» – باب مارلے","ان گنت لوک گیت اور کلاسک دھنیں"]},{"id":"plagal-amen","category":"classic","name":"پلیگل کیڈنس («آمین» اختتام)","formula":"I – IV – I","tag":"گرم اور پروقار","tagClass":"tag-sage","bars":["I","IV","I"],"whyItWorks":"تند و تیز ڈومیننٹ (**V**) کے برعکس **IV** کورڈ میں تیز لیڈنگ ٹون نہیں ہوتا۔ اس لیے **IV → I** کا سفر ڈرامائی جھٹکے کے بغیر نرمی اور گرمائش سے گھر بیٹھتا ہے۔","songs":["«Hey Jude» – دی بیٹلز (طویل اختتامی حصہ ⁦♭VII–IV–I⁩ کے ساتھ)","«Let It Be» – دی بیٹلز (F–C وقفہ)","روایتی گاسپل اور دعاؤں کے اختتامی «آمین» کورڈز"]},{"id":"half-cadence","category":"classic","name":"ہاف کیڈنس (کھلا سوال)","formula":"I – IV – ii – V","tag":"معلق تناؤ","tagClass":"tag-peach","bars":["I","IV","ii","V"],"whyItWorks":"درمیان ہی میں **ڈومیننٹ (V)** پر ٹھہر جانا موسیقی کے کوما یا سوالیہ نشان جیسا ہے: «…⁠ٹھہرو، اصل حصہ اب آتا ہے!» پری کورس میں اس کا استعمال کورس کو دھماکے دار بنا دیتا ہے۔","songs":["کلاسیکی سوناٹا تھیمز (موزارٹ، ہائیڈن)","تقریباً ہر پاپ پری کورس جو کورس سے عین پہلے رکتا ہے","«Ode to Joy» – لڈوِگ فان بیتھوون (پہلی سطر کا اختتام)"]},{"id":"pachelbel","category":"classic","name":"پاخیل بیل سلسلہ (Pachelbel)","formula":"I – V – vi – iii – IV – I – IV – V","tag":"باروک تا پاپ","tagClass":"tag-lilac","bars":["I","V","vi","iii","IV","I","IV","V"],"stepMs":1500,"chordDur":1.38,"whyItWorks":"تقریباً 1700ء کی باس لائن کا کمال: باس نیچے اترتا اور صفائی سے چھلانگ لگاتا ہے (**C → G → A → E → F → C → F → G**)۔ آٹھ کورڈز کا یہ چکر بیک وقت پُرسکون اور مسلسل رواں لگتا ہے۔","songs":["«Canon in D» – یوہان پاخیل بیل","«Basket Case» – گرین ڈے","«Memories» – میرون 5","«Go West» – ولیج پیپل / پیٹ شاپ بوائز"]},{"id":"pop4","category":"pop","name":"مشہور «4-کورڈ» پاپ فارمولا","formula":"I – V – vi – IV","tag":"پاپ کلاسک","tagClass":"tag-peach","bars":["I","V","vi","IV"],"whyItWorks":"شاید پچھلی نصف صدی کا کامیاب ترین سلسلہ! اس کا راز بیچ میں چھپا **دھوکا دہی کیڈنس (V → vi)** ہے جو فوری جذباتی کَسک دیتا ہے، اور کھلے **IV** پر رکنا اسے بار بار دوہرانے کے قابل بناتا ہے۔","songs":["«Let It Be» – دی بیٹلز (بند)","«Someone Like You» – ایڈیل (کورس)","«With or Without You» – U2","«No Woman, No Cry» – باب مارلے","«Don’t Stop Believin’» – جرنی"]},{"id":"doowop","category":"pop","name":"50ء کی دہائی / ڈو-ووپ سلسلہ","formula":"I – vi – IV – V","tag":"سول اور ریٹرو","tagClass":"tag-lilac","bars":["I","vi","IV","V"],"whyItWorks":"روشن ٹانک (**I**) سے ہارمونی نرمی سے اپنے **متوازی مائنر (vi)** میں سرک جاتی ہے — دونوں میں دو نوٹ ایک جیسے ہوتے ہیں! وہاں سے **IV** اور **V** پرانی یادوں بھری کشش سے دوبارہ پہلے بار پر لاتے ہیں۔","songs":["«Stand By Me» – بین ای کنگ","«Every Breath You Take» – دی پولیس","«Unchained Melody» – دی رائچس برادرز","«Happiness Is a Warm Gun» – دی بیٹلز"]},{"id":"sad-pop","category":"pop","name":"جذباتی مائنر آغاز لوپ","formula":"vi – IV – I – V","tag":"اداسی اور رفتار","tagClass":"tag-lilac","bars":["vi","IV","I","V"],"whyItWorks":"یہیں اصل چال ہے: یہ وہی «I – V – vi – IV» کے چار کورڈز ہیں — بس گھما کر **متوازی مائنر (vi)** سے شروع کیے گئے ہیں! مائنر آغاز پورے موڈ کو دھوپ سے گہری شدت میں بدل دیتا ہے۔","songs":["«Zombie» – دی کرین بیریز (Em – C – G – D)","«Save Tonight» – ایگل آئی چیری","«Numb» – لنکن پارک","«Despacito» – لوئس فونسی"]},{"id":"minor-plagal","category":"pop","name":"میٹھا اور اداس مائنر سب ڈومیننٹ","formula":"I – IV – iv – I","tag":"سنیما اور یادیں","tagClass":"tag-peach","bars":["I","IV","iv","I"],"whyItWorks":"ہارمونی کا سب سے دل چھو لینے والا موڑ: پہلے ہم پُرامید **IV (F میجر)** پر جاتے ہیں، پھر وہی کورڈ پگھل کر **iv (F مائنر)** بن جاتا ہے — جس کے اندر **A** آدھا قدم اتر کر **Ab** اور پھر **G** پر ٹک جاتا ہے۔","songs":["«In My Life» – دی بیٹلز","«Don’t Look Back in Anger» – اویسس (F → Fm → C)","«Wake Me Up When September Ends» – گرین ڈے","کلاسک ڈزنی بیلڈز اور سنہری فلمی اختتام"]},{"id":"creep-chromatic","category":"pop","name":"کرومیٹک سُر چڑھاؤ («Creep»)","formula":"I – III7 – IV – iv","tag":"دل گرفتہ کلاسک","tagClass":"tag-lilac","bars":["I","III7","IV","iv"],"whyItWorks":"اندرونی آواز سنیں: **C (I)** میں **G** ہے؛ غیر متوقع میجر **E7 (III7)** اسے **G#** پر اٹھاتا ہے؛ **F (IV)** میں **A** بنتا ہے؛ اور **Fm (iv)** درد کے ساتھ **Ab** پر اتر آتا ہے۔ یہ باریک لکیر (**G → G# → A → Ab**) پورا جادو کرتی ہے۔","songs":["«Creep» – ریڈیو ہیڈ","«The Air That I Breathe» – دی ہولیز","«Get Free» – لانا ڈیل رے"]},{"id":"royal-road","category":"pop","name":"«شاہی راستہ» (Ōdō Shinkō)","formula":"IV – V – iii – vi","tag":"جے پاپ اور اینیمے","tagClass":"tag-sage","bars":["IV","V","iii","vi"],"whyItWorks":"جاپانی پاپ موسیقی میں کورڈ سلسلوں کا شاہی راستہ کہلاتا ہے: یہ سیدھا **IV** پر دوڑ شروع کرتا ہے، **V** سے گزرتا ہے، اور **I** کو چکمہ دے کر **iii** اور **vi** پر پھسل جاتا ہے — جس سے مسلسل اڑان کا احساس رہتا ہے۔","songs":["«Kimi wa Rock o Kikanai» – Aimyon (J-Pop، کورس)","«Never Gonna Give You Up» – رک ایسٹلی (کورس)","بے شمار اینیمے اوپننگز اور زیلڈا / ماریو کارٹ تھیمز"]},{"id":"sus4-resolve","category":"pop","name":"سسپینڈڈ ڈومیننٹ حل (sus4)","formula":"I – IV – Vsus4 – V – I","tag":"نفیس تعلیق","tagClass":"tag-sage","bars":["I","IV","Vsus4","V","I"],"whyItWorks":"**Vsus4** پر ڈومیننٹ کا میجر تھرڈ (G کورڈ میں **B**) روک کر اس کی جگہ فورتھ (**C**) بجایا جاتا ہے۔ یہ دھاتی چمک نرمی سے آدھا قدم نیچے (**C → B**) اتر کر خالص **V** اور پھر **I** بن جاتی ہے۔","songs":["«Crazy Little Thing Called Love» – کوئین","«Pinball Wizard» – دی ہو"]},{"id":"deceptive","category":"epic","name":"دھوکا دہی کیڈنس (Deceptive)","formula":"I – IV – V – vi","tag":"جذباتی موڑ","tagClass":"tag-lilac","bars":["I","IV","V","vi"],"whyItWorks":"**I – IV – V** کے بعد دماغ سو فیصد فاتحانہ **I** میجر کی توقع کر رہا ہوتا ہے۔ اوپری سُر C پر جاتا بھی ہے — مگر نیچے باس C کے بجائے **A** بجا کر **A مائنر** میں بدل دیتا ہے۔ فوری حیرت!","songs":["«Hallelujah» – لیونارڈ کوہن (“the minor fall, the major lift…”)","«Livin’ on a Prayer» – بون جووی","بڑے فلمی عروج (ہانس زمر، جان ولیمز)"]},{"id":"mario-cadence","category":"epic","name":"«ماریو کیڈنس» (فتح کی گونج)","formula":"I – ♭VI – ♭VII – I","tag":"گیم فین فیئر","tagClass":"tag-peach","bars":["I","bVI","bVII","I"],"whyItWorks":"متوازی مائنر سے لیے گئے دو نڈر میجر کورڈز — **⁦♭VI⁩ (Ab میجر)** اور **⁦♭VII⁩ (Bb میجر)** — پورے قدموں سے چڑھتے ہوئے (**Ab → Bb → C**) فتح، مہم جوئی اور لیول مکمل ہونے کی خوشی بکھیرتے ہیں!","songs":["«Super Mario Bros.» – لیول مکمل ہونے کا نغمہ (نن ٹینڈو)","«With a Little Help from My Friends» – دی بیٹلز / جو کوکر","«P.S. I Love You» – دی بیٹلز اور کلاسک راک اختتام"]},{"id":"mixolydian-rock","category":"epic","name":"اسٹیڈیم راک کیڈنس (مکسولیڈین)","formula":"I – ♭VII – IV – I","tag":"راک اور انداز","tagClass":"tag-sage","bars":["I","bVII","IV","I"],"whyItWorks":"نہ کوئی کلاسیکی لیڈنگ ٹون، نہ نصابی سختی: V کی جگہ **⁦♭VII⁩ (C میں Bb میجر)** لانے سے بے باک مکسولیڈین راک چال پیدا ہوتی ہے اور **IV** سے ہوتے ہوئے طاقت سے گھر واپسی ہوتی ہے۔","songs":["«Sweet Child o’ Mine» – گنز اینڈ روزز","«Sympathy for the Devil» – دی رولنگ اسٹونز","«Hey Jude» – دی بیٹلز (اختتامی ویمپ)","«Royals» – لورڈ"]},{"id":"andalusian","category":"epic","name":"اندلسی کیڈنس (Andalusian)","formula":"vi – V – IV – III7","tag":"فلیمنکو اور ڈرامہ","tagClass":"tag-peach","bars":["vi","V","IV","III7"],"whyItWorks":"چار کورڈز میں صدیوں کا جوش: باس لگاتار قدم بہ قدم نیچے اترتا ہے (**A → G → F → E**) اور پھر شعلہ دار **E7 (III7)** پر بھڑک اٹھتا ہے، جس سے پورا چکر دوبارہ شروع ہونے کے لیے بے تاب ہو جاتا ہے۔","songs":["«Hit the Road Jack» – رے چارلس","«Smooth Criminal» – مائیکل جیکسن","«Sultans of Swing» – ڈائر اسٹریٹس"]},{"id":"jazz251","category":"jazz","name":"جاز کی ii–V–I پروگریشن","formula":"ii – V7 – I – I","tag":"جاز اور سول","tagClass":"tag-sage","bars":["ii","V7","I","I"],"whyItWorks":"جاز اور سول میں نرم مائنر سپرٹانک (**ii**، یعنی C میں Dm) IV کی جگہ لیتا ہے۔ **ii → V7 → I** میں ہر تبدیلی پر باس خالص ففتھ نیچے اترتا ہے (D → G → C) — مغربی ہارمونی کی مضبوط ترین حرکت۔","songs":["«Sunday Morning» – میرون 5 (تقریباً پورا گانا ii – V7 – I ہے!)","«Autumn Leaves» – جاز اسٹینڈرڈ","«Fly Me to the Moon» – فرینک سناٹرا"]},{"id":"jazz1625","category":"jazz","name":"سوئنگ اسٹینڈرڈ (I–vi–ii–V)","formula":"Imaj7 – vi – ii – V7 – Imaj7","tag":"سوئنگ اور اسٹینڈرڈز","tagClass":"tag-lilac","bars":["Imaj7","vi","ii","V7","Imaj7"],"whyItWorks":"50ء کے ڈو-ووپ کا بالغ جاز رشتہ دار: **Imaj7 (Cmaj7)** میں میجر سیونتھ کی مخملی چمک آتی ہے، جس کے بعد **vi → ii → V7** سرکل آف ففتھس پر پھسلتا ہوا گھر لوٹتا ہے۔","songs":["«I Got Rhythm» – جارج گرشون (Rhythm Changes)","«Blue Moon» – رچرڈ راجرز","«Heart and Soul» – ہوگی کارمائیکل"]},{"id":"tritonesub","category":"jazz","name":"ٹرائی ٹون متبادل (⁦♭II7⁩)","formula":"ii – ♭II7 – I – I","tag":"جاز کا خفیہ ہتھیار","tagClass":"tag-peach","bars":["ii","bII7","I","I"],"whyItWorks":"C میجر میں **Db7 (⁦♭II7⁩)** کیسے **G7 (V7)** کی جگہ لے سکتا ہے؟ کیونکہ دونوں میں عین ایک جیسے **ٹرائی ٹون** رہنما سُر (**F اور B/Cb**) موجود ہوتے ہیں! اس دوران باس کرومیٹک انداز میں سیدھا اترتا ہے: **D → Db → C**۔","songs":["«The Girl from Ipanema» – انتونیو کارلوس جوبم","لو فائی ہپ ہاپ، نیو سول اور گاسپل کے مخصوص اختتامی موڑ"]},{"id":"blues12","category":"jazz","name":"ڈومیننٹ بلوز کیڈنس","formula":"I7 – IV7 – I7 – V7 – IV7 – I7","tag":"بلوز اور راک اینڈ رول","tagClass":"tag-peach","bars":["I7","IV7","I7","V7","IV7","I7"],"whyItWorks":"کلاسیکی ہارمونی سیونتھ کورڈ صرف V کے لیے رکھتی ہے۔ بلوز یہ قاعدہ توڑ کر ہر مرکزی کورڈ (**I7, IV7, V7**) میں میجر تھرڈ اور فلیٹ سیونتھ کی کھردری چمک شامل کر دیتا ہے — خالص بلوز انداز۔","songs":["«Johnny B. Goode» – چک بیری","«Hound Dog» – ایلوس پریسلے","«Sweet Home Chicago» – رابرٹ جانسن / دی بلوز برادرز"]}];
const CHORDS_ENCYCLOPEDIA_UR = [{"id":"maj","family":"triad","tagClass":"tag-peach","badge":"تین سُری کورڈ • لیول 1","formula":"1 – 3 – 5","name":"میجر ٹرائڈ (C / Cmaj)","notesC":"C · E · G","structure":"بڑا تھرڈ (4 سیمی ٹون) + چھوٹا تھرڈ (3 سیمی ٹون)","character":"روشن، مستحکم، کھلا اور پُرسکون۔ آواز کی فطرت کے لحاظ سے سب سے متوازن کورڈ کیونکہ اس کے سُر بنیادی آواز کے پہلے اوورٹونز (4:5:6) سے ملتے ہیں۔","usage":"تقریباً ہر میجر دھن کا گھریلو اور اختتامی کورڈ (ٹونک I)، روشن کورس، ترانے اور لوک گیت۔","offsets":[0,4,7],"bassMidi":48},{"id":"min","family":"triad","tagClass":"tag-peach","badge":"تین سُری کورڈ • لیول 1","formula":"1 – ♭3 – 5","name":"مائنر ٹرائڈ (Cm / Cmin)","notesC":"C · E♭ · G","structure":"چھوٹا تھرڈ (3 سیمی ٹون) + بڑا تھرڈ (4 سیمی ٹون)","character":"نرم، گہرا، ہلکا اداس یا سنجیدہ۔ درمیانی سُر کو صرف ایک سیمی ٹون نیچے کرنے سے پورا جذباتی رنگ بدل جاتا ہے۔","usage":"مائنر اسکیل کا بنیادی کورڈ (i) اور لاتعداد پاپ بیلڈز کا جذباتی رشتہ دار درجہ (vi)۔","offsets":[0,3,7],"bassMidi":48},{"id":"dim","family":"triad","tagClass":"tag-peach","badge":"تین سُری کورڈ • لیول 1","formula":"1 – ♭3 – ♭5","name":"ڈمنشڈ ٹرائڈ (C° / Cdim)","notesC":"C · E♭ · G♭","structure":"چھوٹا تھرڈ (3 سیمی ٹون) + چھوٹا تھرڈ (3 سیمی ٹون)","character":"تنگ، تناؤ سے بھرپور، بے چین اور پراسرار۔ روٹ اور ⁦♭5⁩ کے درمیان ٹرائی ٹون (6 سیمی ٹون) فوری سکون کی طرف کھینچتا ہے۔","usage":"میجر کے ساتویں درجے (vii°) اور مائنر کے دوسرے درجے (ii°) پر، نیز ڈرامائی عبوری کورڈ کے طور پر۔","offsets":[0,3,6],"bassMidi":48},{"id":"aug","family":"triad","tagClass":"tag-peach","badge":"تین سُری کورڈ • لیول 1","formula":"1 – 3 – ♯5","name":"آگمینٹڈ ٹرائڈ (C+ / Caug)","notesC":"C · E · G♯","structure":"بڑا تھرڈ (4 سیمی ٹون) + بڑا تھرڈ (4 سیمی ٹون)","character":"معّلق، خوابناک، پراسرار اور غیر معمولی۔ دونوں فاصلے برابر ہونے (آکٹیو کے تین برابر حصے) کی وجہ سے کان لمحہ بھر کو زمین کھو دیتا ہے۔","usage":"اوپر جاتی کرومیٹک لائنیں (مثلاً C → C+ → C6 → C7)، بیٹلز بیلڈز («Oh! Darling»)، فلمی موسیقی اور خواب کے مناظر۔","offsets":[0,4,8],"bassMidi":48},{"id":"sus4","family":"sus","tagClass":"tag-sage","badge":"معّلق (Sus) • لیول 2","formula":"1 – 4 – 5","name":"سسپنڈڈ 4 کورڈ (Csus4 / Csus)","notesC":"C · F · G","structure":"خالص فورتھ (5 سیمی ٹون) + بڑا سیکنڈ (2 سیمی ٹون)","character":"کھلا، منتظر اور فضا میں معّلق — نہ میجر اور نہ مائنر، کیونکہ تھرڈ کی جگہ فورتھ لے لیتا ہے۔","usage":"روایتی طور پر میجر تھرڈ پر حل ہوتا ہے (Csus4 → C)۔ راک رفس (The Who «Pinball Wizard»)، فوک اور پُروقار اختتام میں مشہور۔","offsets":[0,5,7],"bassMidi":48},{"id":"sus2","family":"sus","tagClass":"tag-sage","badge":"معّلق (Sus) • لیول 3","formula":"1 – 2 – 5","name":"سسپنڈڈ 2 کورڈ (Csus2)","notesC":"C · D · G","structure":"بڑا سیکنڈ (2 سیمی ٹون) + خالص فورتھ (5 سیمی ٹون)","character":"ہوادار، وسیع، صاف اور جدید — sus4 سے بھی زیادہ کھلا اور پرسکون، آواز (ووکل) کے لیے خوب جگہ چھوڑتا ہے۔","usage":"اکوسٹک پاپ، انڈی، ایمبینٹ اور گٹار آرپیجیوز (The Police، Coldplay، Tom Petty «Free Fallin’»)۔","offsets":[0,2,7],"bassMidi":48},{"id":"5","family":"sus","tagClass":"tag-sage","badge":"عملی رنگ • دو سُری","formula":"1 – 5 (– 8)","name":"پاور کورڈ (C5)","notesC":"C · G (· C)","structure":"خالص ففتھ (7 سیمی ٹون)، جان بوجھ کر تھرڈ کے بغیر","character":"طاقتور، خام، سیدھا اور غیر جانبدار۔ تھرڈ نہ ہونے کی وجہ سے تیز گٹار ڈسٹارشن میں بھی آواز گدلی نہیں ہوتی۔","usage":"راک، پنک اور میٹل کی ریڑھ کی ہڈی — ایک ہی شکل پورے فریٹ بورڈ پر آسانی سے سرکائی جا سکتی ہے۔","offsets":[0,7,12],"bassMidi":48},{"id":"6","family":"sus","tagClass":"tag-sage","badge":"عملی رنگ • 4 سُر","formula":"1 – 3 – 5 – 6","name":"میجر سکستھ کورڈ (C6)","notesC":"C · E · G · A","structure":"میجر ٹرائڈ + بڑا سکستھ (9 سیمی ٹون)","character":"دھوپ بھرا، دلکش، پرانی یادوں والا اور گرمجوش — سیونتھ کی رگڑ کے بغیر۔ (اس میں بعینہ Am7 والے سُر ہیں!)","usage":"سوئنگ، بیٹلز کے اختتام («She Loves You»)، ہوائی گٹار اور ٹونک پر maj7 کا نرم متبادل۔","offsets":[0,4,7,9],"bassMidi":48},{"id":"m6","family":"sus","tagClass":"tag-sage","badge":"عملی رنگ • 4 سُر","formula":"1 – ♭3 – 5 – 6","name":"مائنر سکستھ کورڈ (Cm6)","notesC":"C · E♭ · G · A","structure":"مائنر ٹرائڈ + بڑا سکستھ (9 سیمی ٹون)","character":"کھٹا میٹھا، نفیس اور قدرے پراسرار: بڑا سکستھ مائنر رنگ کو روشن کرتا ہے، اور چھوٹے تھرڈ اور سکستھ کے درمیان ٹرائی ٹون ہوتا ہے۔ (اس میں بعینہ Aø7 والے سُر ہیں!)","usage":"ڈومیننٹ سے پہلے جوڑی گئی سکستھ والے مائنر سب ڈومیننٹ کے طور پر، جاز اور بوسا نووا میں مائنر ٹونک کے طور پر، اور فلمی و جاسوسی موسیقی میں۔","offsets":[0,3,7,9],"bassMidi":48},{"id":"add9","family":"sus","tagClass":"tag-sage","badge":"عملی رنگ • 4 سُر","formula":"1 – 3 – 5 – 9","name":"ایڈ 9 کورڈ (Cadd9)","notesC":"C · E · G · D","structure":"میجر ٹرائڈ + بڑا نائنتھ (14 سیمی ٹون)، سیونتھ کے بغیر","character":"چمکدار، تازہ، جذباتی اور جدید۔ sus2 کے برعکس اس میں میجر تھرڈ برقرار رہتا ہے، اور maj9 کے برعکس جاز سیونتھ نہیں ہوتا۔","usage":"پاپ اور گیت نگاروں کے پسندیدہ ترین کورڈز میں سے ایک (Oasis «Wonderwall»، Green Day، اکوسٹک بیلڈز)۔","offsets":[0,4,7,14],"bassMidi":48},{"id":"7","family":"seventh","tagClass":"tag-lilac","badge":"سیونتھ کورڈ • لیول 2","formula":"1 – 3 – 5 – ♭7","name":"ڈومیننٹ سیونتھ کورڈ (C7)","notesC":"C · E · G · B♭","structure":"میجر ٹرائڈ + چھوٹا سیونتھ (10 سیمی ٹون)","character":"پُرجوش، بلوز رنگ والا اور آگے دھکیلنے والا۔ بڑے تھرڈ (E) اور چھوٹے سیونتھ (B♭) کا ٹرائی ٹون مقناطیس کی طرح ٹونک (F) کی طرف کھینچتا ہے۔","usage":"مغربی ہارمونی میں پانچویں درجے کا انجن (V7 → I)، اور بلوز میں تینوں بنیادی کورڈز کا مخصوص رنگ (I7، IV7، V7)۔","offsets":[0,4,7,10],"bassMidi":48},{"id":"maj7","family":"seventh","tagClass":"tag-lilac","badge":"سیونتھ کورڈ • لیول 2","formula":"1 – 3 – 5 – 7","name":"میجر سیونتھ کورڈ (Cmaj7 / CΔ7)","notesC":"C · E · G · B","structure":"میجر ٹرائڈ + بڑا سیونتھ (11 سیمی ٹون)","character":"ریشمی، خوابناک، نفیس، گرم اور ہلکا پھلکا۔ بڑے سیونتھ اور آکٹیو کی لطیف چمک میجر کورڈ کو فوراً گہرائی دیتی ہے۔","usage":"بوسا نووا، نیو سول، لو فائی بیٹس، جاز بیلڈز اور نفیس ٹونک یا سب ڈومیننٹ کورڈز (Imaj7، IVmaj7)۔","offsets":[0,4,7,11],"bassMidi":48},{"id":"m7","family":"seventh","tagClass":"tag-lilac","badge":"سیونتھ کورڈ • لیول 2","formula":"1 – ♭3 – 5 – ♭7","name":"مائنر سیونتھ کورڈ (Cm7 / Cmin7)","notesC":"C · E♭ · G · B♭","structure":"مائنر ٹرائڈ + چھوٹا سیونتھ (10 سیمی ٹون)","character":"مخملی، پُرسکون، ملائم اور گول مٹول۔ چھوٹا سیونتھ سادہ مائنر کی سنجیدگی کو نرم اور رواں بنا دیتا ہے۔","usage":"فنک، R&amp;B، سول، لو فائی میں ہر جگہ اور مشہور جاز کیڈنس ii7 – V7 – Imaj7 کا پہلا قدم۔","offsets":[0,3,7,10],"bassMidi":48},{"id":"m7b5","family":"seventh","tagClass":"tag-lilac","badge":"سیونتھ کورڈ • لیول 3","formula":"1 – ♭3 – ♭5 – ♭7","name":"ہاف ڈمنشڈ سیونتھ (Cm7♭5 / Cø7)","notesC":"C · E♭ · G♭ · B♭","structure":"ڈمنشڈ ٹرائڈ + چھوٹا سیونتھ (10 سیمی ٹون)","character":"کھٹا میٹھا، پُرشوق، متفکر اور نفیس گہرائی والا۔ مکمل ڈمنشڈ 7 کے مقابلے میں کم تیز اور خزاں جیسے نرم تناؤ سے بھرا۔","usage":"ہر مائنر کیڈنس کا بنیادی دوسرا درجہ (iiø7 – V7 – i) — «Autumn Leaves» اور فلمی بیلڈز میں مشہور۔","offsets":[0,3,6,10],"bassMidi":48},{"id":"dim7","family":"seventh","tagClass":"tag-lilac","badge":"سیونتھ کورڈ • لیول 3","formula":"1 – ♭3 – ♭5 – ♭♭7","name":"مکمل ڈمنشڈ سیونتھ (C°7 / Cdim7)","notesC":"C · E♭ · G♭ · B♭♭ (A)","structure":"اوپر تلے 3 چھوٹے تھرڈز (3 + 3 + 3 سیمی ٹون)","character":"انتہائی ڈرامائی اور تھیٹریکل — اس میں دو ٹرائی ٹون باہم جڑے ہوتے ہیں۔ مکمل متناسب: اس کے چاروں سُروں میں سے کوئی بھی روٹ بن سکتا ہے!","usage":"کلاسیکل اور خاموش فلموں میں سسپنس، کرومیٹک گزر (C → C♯°7 → Dm7) اور اسکیل بدلنے (ماڈیولیشن) کا جادوئی کورڈ۔","offsets":[0,3,6,9],"bassMidi":48},{"id":"mMaj7","family":"seventh","tagClass":"tag-lilac","badge":"سیونتھ کورڈ • لیول 3","formula":"1 – ♭3 – 5 – 7","name":"مائنر میجر 7 (Cm(maj7))","notesC":"C · E♭ · G · B","structure":"مائنر ٹرائڈ + بڑا سیونتھ (11 سیمی ٹون)","character":"پراسرار، فلمی اور سنسنی خیز۔ اس کے اوپر کے تین سُروں (E♭–G–B) میں ایک آگمینٹڈ ٹرائڈ چھپا ہوتا ہے!","usage":"مشہور «جیمز بانڈ» اور فلم نوائر کا اختتامی کورڈ، نیز کرومیٹک مائنر دھنیں («Stairway to Heaven»، «My Funny Valentine»)۔","offsets":[0,3,7,11],"bassMidi":48},{"id":"maj9","family":"extended","tagClass":"tag-peach","badge":"جاز اور اضافی سُر • لیول 4","formula":"1 – 3 – 5 – 7 – 9","name":"میجر 9 کورڈ (Cmaj9)","notesC":"C · E · G · B · D","structure":"maj7 کورڈ + بڑا نائنتھ (14 سیمی ٹون)","character":"پُررونق، چمکدار، ہلکا پھلکا اور شاہانہ۔ گرم C بنیاد کے اوپر ایک مکمل G میجر ٹرائڈ (G–B–D) تیرتا محسوس ہوتا ہے۔","usage":"نیو سول، فیوژن، سموتھ جاز، R&amp;B اور جدید ارینجمنٹس کے تابناک اختتامی کورڈز۔","offsets":[0,4,7,11,14],"bassMidi":48},{"id":"7b9","family":"extended","tagClass":"tag-peach","badge":"جاز اور اضافی سُر • لیول 4","formula":"1 – 3 – 5 – ♭7 – ♭9","name":"ڈومیننٹ ⁦7♭9⁩ (C7♭9)","notesC":"C · E · G · B♭ · D♭","structure":"ڈومیننٹ 7 + چھوٹا نائنتھ (13 سیمی ٹون)","character":"پُرجوش، ڈرامائی، تیکھا اور حل ہونے کے لیے بے تاب۔ روٹ C کے اوپر ایک مکمل ڈمنشڈ 7 کورڈ (E–G–B♭–D♭) بیٹھا ہوتا ہے!","usage":"مائنر کورڈ کی طرف لے جانے والا کلاسیکی جاز اور فلیمنکو ڈومیننٹ (V7♭9 → i) — زبردست کشش پیدا کرتا ہے۔","offsets":[0,4,7,10,13],"bassMidi":48},{"id":"7s9","family":"extended","tagClass":"tag-peach","badge":"جاز اور اضافی سُر • لیول 4","formula":"1 – 3 – 5 – ♭7 – ♯9","name":"ڈومیننٹ ⁦7♯9⁩ • «ہینڈرکس کورڈ» (C7♯9)","notesC":"C · E · G · B♭ · D♯","structure":"ڈومیننٹ 7 + بڑھا ہوا نائنتھ (15 سیمی ٹون)","character":"کھردرا، فنکی، تیز اور برق رفتار! بیک وقت میجر اور مائنر لگتا ہے کیونکہ نیچے بڑا تھرڈ (E) اور اوپر ⁦♯9⁩ (جو مائنر تھرڈ E♭ جیسا سنائی دیتا ہے) ٹکراتے ہیں۔","usage":"جیمی ہینڈرکس («Purple Haze»)، فنک، بلوز راک، سول اور جدید جاز ڈومیننٹس میں امر۔","offsets":[0,4,7,10,15],"bassMidi":48}];
const CHORDS_REFERENCE_COPY_UR = {"sec1Tag":"1. بنیادی اصول","sec1Chip":"تھرڈز کی تہہ بندی","sec1Title":"کورڈ کیا ہے — اور یہ کیسے بنتا ہے؟","sec1Lead":"A <strong>chord</strong> needs at least <strong>three different notes</strong>, sounding together or in quick succession (<em>arpeggio</em>). The classic recipe is to stack <strong>thirds</strong>: take a note of the scale, skip the next one, add the one after that.","sec1Captions":{"maj":"<strong>Major 3rd below, minor 3rd above.</strong> The outer notes form a perfect 5th of 7 semitones (ST): bright, clear and stable.","min":"<strong>Minor 3rd below, major 3rd above.</strong> Only the middle note sits one semitone lower than in major. The 5th stays perfect, yet the sound turns warm and reflective.","dim":"<strong>Two minor 3rds.</strong> The outer notes are only 6 semitones apart, a tritone: tight, tense and restless.","aug":"<strong>Two major 3rds.</strong> The 5th grows to 8 semitones. Both steps are the same size, so the sound floats without firm ground."},"sec1After":"One more third on top turns the triad into a <strong>seventh chord</strong> (<code>7</code>).","sec1BtnBuild":"▶ Note by Note","sec1BtnCompare":"▶ موازنہ: میجر ↔ مائنر","lexTag":"2. کورڈز لغت","lexChip":"سننے کے لیے 19 اقسام","lexTitle":"تمام اہم کورڈ اقسام ایک نظر میں","lexIntro":"Tap a symbol to hear the chord and see which notes it needs above <code>C</code>.","filterTriad":"ٹرائڈز","filterSus":"Sus اور رنگ","filterSeventh":"سیونتھ کورڈز","filterExtended":"جاز اور اضافے","lblStructure":"ساخت:","lblCharacter":"مزاج:","lblUsage":"استعمال اور سماعی نشانی:","btnBlock":"▶ مکمل کورڈ","btnArpUp":"▶ آرپیجیو ↗","btnArpDown":"▶ آرپیجیو ↘","sec3Tag":"3. اُلٹ (انورژنز) اور سلیش کورڈز","sec3Chip":"باس: 1 • 3 • 5 • 7","sec3Title":"سب سے نچلا سُر پورے کورڈ کا احساس کیوں بدل دیتا ہے","sec3Lead":"A chord keeps its name even when its notes trade places. How settled it feels depends on the <strong>lowest note</strong>.","sec3Captions":["<strong>Root in the bass.</strong> As stable and grounded as it gets, ideal for openings and endings.","<strong>3rd in the bass</strong> (figured bass <code>6</code>). The root has moved to the top. Lighter and more fluid, it links neighboring chords smoothly.","<strong>5th in the bass</strong> (figured bass <code>6/4</code>). Suspended and expectant, before the dominant it often sets up the final cadence.","<strong>7th in the bass</strong>, possible only with seventh chords (figured bass <code>2</code>). It pulls one step down into the 3rd of the target chord: <code>G7/F → C/E</code>."],"sec3WalkTitle":"Inversions turn the bass into a line","sec3Slash":"<strong>Reading slash chords:</strong> the chord is left of the slash, the lowest note right of it. <code>C/E</code> is an inversion. In <code>F/G</code> the bass is not part of the chord, which creates the floating pop sound <code>G9sus4</code>.","sec3BtnWalkdown":"▶ اترتی باس لائن (C – G/B – Am – C/G – F)","sec4Tag":"4. اسکیل کے قدرتی کورڈز","sec4Chip":"اسکیل ← کورڈز","sec4Title":"کسی بھی ٹونالٹی میں قدرتی طور پر کون سے کورڈز ہوتے ہیں","sec4Lead":"Stack two thirds on every degree of a scale using <em>only its own notes</em> and a fixed pattern appears. It is <strong>the same in every major key</strong>, and likewise in every natural minor key. Uppercase numerals mean major, lowercase minor, ° diminished.","sec4KeyMajor":"C major","sec4KeyMinor":"A minor (natural)","sec4Quality":{"major":"major triad,","minor":"minor triad,","dim":"diminished triad,"},"sec4Seventh":"with the 7th","sec4MajorNote":"Two steps of the scale are only a semitone wide: E–F and B–C. That is why the lower third is sometimes major, sometimes minor.","sec4MinorNote":"The same keys as C major, starting from degree vi. In minor, v is often replaced by E major or E7: its G♯ leads back to the root as the leading tone.","sec4MajorDegrees":[{"roman":"I","name":"C","sub":"Cmaj7 • میجر","cls":"is-major","seq":"48:60,64,67"},{"roman":"ii","name":"Dm","sub":"Dm7 • مائنر","cls":"is-minor","seq":"50:62,65,69"},{"roman":"iii","name":"Em","sub":"Em7 • مائنر","cls":"is-minor","seq":"52:64,67,71"},{"roman":"IV","name":"F","sub":"Fmaj7 • میجر","cls":"is-major","seq":"53:65,69,72"},{"roman":"V","name":"G","sub":"G7 • میجر","cls":"is-major","seq":"55:67,71,74"},{"roman":"vi","name":"Am","sub":"Am7 • مائنر","cls":"is-minor","seq":"57:69,72,76"},{"roman":"vii°","name":"B°","sub":"Bm7♭5 • ڈمنشڈ","cls":"is-dim","seq":"59:71,74,77"}],"sec4MinorDegrees":[{"roman":"i","name":"Am","sub":"Am7 • مائنر","cls":"is-minor","seq":"45:57,60,64"},{"roman":"ii°","name":"B°","sub":"Bm7♭5 • ڈمنشڈ","cls":"is-dim","seq":"47:59,62,65"},{"roman":"III","name":"C","sub":"Cmaj7 • میجر","cls":"is-major","seq":"48:60,64,67"},{"roman":"iv","name":"Dm","sub":"Dm7 • مائنر","cls":"is-minor","seq":"50:62,65,69"},{"roman":"v","name":"Em","sub":"Em7 (یا E7)","cls":"is-minor","seq":"52:64,67,71"},{"roman":"VI","name":"F","sub":"Fmaj7 • میجر","cls":"is-major","seq":"53:65,69,72"},{"roman":"VII","name":"G","sub":"G7 • میجر","cls":"is-major","seq":"55:67,71,74"}],"sec4BtnMajScale":"▶ C میجر کے تمام 7 درجے سنیں (I → vii° → I)","sec4BtnMinScale":"▶ A مائنر کے تمام 7 درجے سنیں (i → VII → i)","sec5Tag":"5. اضافی سُر، وائسنگز اور وائس لیڈنگ","sec5Chip":"9 • 11 • 13 اور Voice Leading","sec5Title":"بنیادی گرفت سے پیشہ ورانہ ہارمونی تک","sec5ExtTitle":"9, 11 and 13: counting past the octave","sec5ExtText":"Keep counting past the octave (<code>8</code>) and you meet 2, 4 and 6 again as the <strong>9th</strong>, <strong>11th</strong> and <strong>13th</strong>. Up there they hardly clash with the root and add color instead.","sec5ExtLow":"low","sec5ExtHigh":"above","sec5MixTitle":"sus2, add9, 9 or maj9?","sec5MixText":"<code>sus2</code> replaces the 3rd, <code>add9</code> keeps it. With a 7th, its size decides: <code>C9</code> has the minor one, <code>Cmaj9</code> the major one. Tap a symbol to hear it.","sec5Guide":"<strong>Guide tones:</strong> the 3rd and 7th define almost the entire character of a seventh chord. Full voicings can leave out the perfect 5th, because it already rings in the overtones of the root.","sec5VoiceTitle":"Voice leading: short steps instead of leaps","sec5VoiceAria":"Voice leading","sec5VoiceJumpy":"Root positions only","sec5VoiceSmooth":"Short steps","sec5JumpyCaption":"The whole hand jumps: together the three voices travel {n} semitones.","sec5SmoothCaption":"The same chords: <strong>shared notes stay put</strong> (wide lines) and the others move to the nearest note. Together that is only {n} semitones, and the progression sounds calm and singable.","sec6Tag":"6. علامات کی فوری رہنمائی","sec6Chip":"کورڈ علامات پڑھنا","sec6Title":"دنیا بھر کے کورڈ سمبلز آسانی سے سمجھیں","sec6Intro":"The same chord is often written in several ways. The most common ones at a glance:","sec6Rows":[{"code":"C","meaning":"میجر ٹرائڈ <span dir=\"ltr\">(1–3–5)</span>"},{"code":"Cm · Cmin · C-","meaning":"مائنر ٹرائڈ <span dir=\"ltr\">(⁦1–♭3–5⁩)</span>"},{"code":"C7","meaning":"ڈومیننٹ سیونتھ <span dir=\"ltr\">(⁦1–3–5–♭7⁩)</span>"},{"code":"Cmaj7 · CΔ · CΔ7 · CM7","meaning":"میجر سیونتھ <span dir=\"ltr\">(1–3–5–7)</span>"},{"code":"Cm7 · C-7","meaning":"مائنر سیونتھ <span dir=\"ltr\">(⁦1–♭3–5–♭7⁩)</span>"},{"code":"C° · Cdim / C°7","meaning":"ڈمنشڈ / مکمل ڈمنشڈ 7"},{"code":"Cø7 · Cm7♭5","meaning":"ہاف ڈمنشڈ سیونتھ <span dir=\"ltr\">(⁦1–♭3–♭5–♭7⁩)</span>"},{"code":"C+ · Caug · C(♯5)","meaning":"آگمینٹڈ ٹرائڈ <span dir=\"ltr\">(⁦1–3–♯5⁩)</span>"},{"code":"Csus4 (Csus) · Csus2","meaning":"سسپنڈڈ: تھرڈ کی جگہ 4 یا 2"},{"code":"Cadd9 · C6 · C/E","meaning":"اضافی 9 (بغیر 7) · سکستھ · باس E"}],"sec6Note":"<strong>Capital or lowercase M?</strong> <code>CM7</code> means <em>Major 7</em>, <code>Cm7</code> means <em>Minor 7</em>. In German and Central European charts, international <code>B</code> is usually written <code>H</code>, and <code>B♭</code> is written <code>B</code>. Choose your naming style in Settings.","sec7Tag":"7. سماعی رہنمائی","sec7Chip":"4 قدمی طریقہ","sec7Title":"سن کر کورڈز کی درست پہچان کیسے کریں","sec7Steps":["<strong>1. Core color:</strong> Does the chord sound bright (major), warm (minor), open (sus2/sus4) or tense (diminished/augmented)?","<strong>2. Fifth:</strong> Is it sturdy (perfect), narrow (♭5: diminished, half-diminished) or stretched (♯5: augmented)?","<strong>3. Seventh:</strong> Do you hear a fine shimmer (<code>maj7</code>), a forward pull (<code>7</code>) or a soft, round sound (<code>m7</code>)?","<strong>4. Inversion:</strong> Hum the lowest note. Does it feel like solid ground (<code>1</code>), a light 3rd (<code>3</code>) or a floating 5th (<code>5</code>)?"],"sec7JumpIntervals":"انٹرولز کی طرف ←","sec7JumpCadences":"کیڈنسز اور ہارمونی کی طرف ←","sec7JumpCircle":"سرکل آف ففتھس کی طرف ←","sec7JumpArranging":"ارینجنگ کی طرف ←"};
const PRODUCTION_REFERENCE_COPY_UR = {"sec1Tag":"1. فریکوئنسی نقشہ","sec1Chip":"63 Hz → 12 kHz","sec1Title":"فریکوئنسی اسپیکٹرم: ہر ساز کہاں رہتا ہے","sec1Lead":"انسانی کان تقریباً <strong dir=\"ltr\">20 Hz – 20 kHz</strong> تک سنتا ہے، اور ہم فریکوئنسیز کو <strong>آکٹیوز میں لاگرتھمک</strong> محسوس کرتے ہیں: ہر دگنا ہونا (مثلاً <code>125 Hz → 250 Hz → 500 Hz → 1 kHz</code>) برابر قدم لگتا ہے۔ اسی لیے ای کیو مشقیں <strong>پنک نوائز</strong> استعمال کرتی ہیں جو ہر آکٹیو میں برابر توانائی دیتا ہے۔ ہر بینڈ پر ٹیپ کر کے EQ A/B یا خالص ٹون سنیں:","btnEqAb":"▶ EQ A/B","btnTone":"▶ ٹون","bands":[{"hz":63,"title":"63 Hz • سب باس","range":"20 – 80 Hz","desc":"سنائی دینے سے زیادہ محسوس ہوتا ہے: گہرا کِک وزن، 808 سب اور فلمی دھمک۔ زیادہ ہو تو ہیڈروم ختم کر دیتا ہے اور چھوٹے اسپیکر پر گونجتا ہے۔"},{"hz":125,"title":"125 Hz • باس اور پنچ","range":"80 – 180 Hz","desc":"باس گٹار، کِک باڈی اور بھاری آواز کی گرمائش اور دھکا۔ یہی طے کرتا ہے کہ بنیاد مضبوط ہے یا بوجھل۔"},{"hz":250,"title":"250 Hz • گہرائی / گدلاپن","range":"180 – 350 Hz","desc":"گٹار، پیانو اور آواز کا وزن — مگر زیادہ ٹریکس جمع ہوں تو مشہور <strong>مَڈ (گدلاپن) زون</strong> بن جاتا ہے۔ ہلکی کٹائی مکس کو فوراً صاف کر دیتی ہے۔"},{"hz":500,"title":"500 Hz • لکڑی اور ڈبہ پن","range":"350 – 750 Hz","desc":"اکوسٹک سازوں کی گرمائش؛ زیادہ ہو جائے تو آواز کھوکھلی یا «گتے کے ڈبے جیسی» لگتی ہے۔"},{"hz":1000,"title":"1 kHz • مرکز اور نکیلاپن","range":"750 Hz – 1.5 kHz","desc":"تقریباً ہر دھن کا مرکزی سہارا — فون کے چھوٹے اسپیکر پر بھی سنائی دیتا ہے۔ زیادہ ہو تو ناک سے بولی آواز لگتی ہے۔"},{"hz":2000,"title":"2 kHz • وضاحت اور اٹیک","range":"1.5 – 3 kHz","desc":"الفاظ کی صفائی، پِک کی چوٹ اور سنیئر کا چٹخاؤ۔ انسانی کان اس حصے میں خاص طور پر حساس ہے۔"},{"hz":4000,"title":"4 kHz • تیزی اور قربت","range":"3 – 5.5 kHz","desc":"حروفِ صحیح، گٹار کی دھار اور بالکل سامنے ہونے کا احساس۔ احتیاط سے استعمال کریں ورنہ کان جلد تھک جاتے ہیں۔"},{"hz":8000,"title":"8 kHz • چمک اور تازگی","range":"6 – 10 kHz","desc":"تیز «س» کی آوازیں (6–7 kHz)، سمبلز کی جھنکار اور اکوسٹک گٹار و آواز میں اسٹوڈیو چمک۔"},{"hz":12000,"title":"12 kHz • ہوا (Air)","range":"10 – 16 kHz","desc":"پورے مکس کے اوپر ریشمی اور کھلی «ہوا» کی جھلک — جیسے چبھن کے بغیر تازہ ہوا کی کھڑکی کھول دی ہو۔"}],"sec2Tag":"2. ایکولائزر (EQ) کو سمجھنا","sec2Chip":"فلٹرز • Q فیکٹر • کٹ بمقابلہ بوسٹ","sec2Title":"4 بنیادی فلٹر شکلیں اور «پہلے صفائی، پھر رنگ» کا اصول","sec2Lead":"<strong>ایکولائزر</strong> دراصل مختلف فریکوئنسی حصوں کے لیے باریک والیوم کنٹرول ہے۔ چار بنیادی شکلیں جان لیں تو ہر تبدیلی فوراً سنائی دیتی ہے:","sec2Items":["<strong>لو-کٹ (ہائی پاس فلٹر):</strong> مقررہ فریکوئنسی سے نیچے سب کچھ کاٹ دیتا ہے۔ مکس صاف کرنے کا نمبر 1 اوزار — آواز، گٹار، اسٹرنگز اور سمبلز سے غیر ضروری گڑگڑاہٹ ہٹاتا ہے۔","<strong>ہائی-کٹ (لو پاس فلٹر):</strong> مقررہ حد سے اوپر کی تیزی کو نرم کرتا ہے۔ چبھتے ٹریکس کو ملائم کرتا یا پس منظر کے پیڈز کو پیچھے دھکیلتا ہے۔","<strong>بیل فلٹر اور Q فیکٹر:</strong> کسی منتخب فریکوئنسی کے آس پاس بڑھاتا یا گھٹاتا ہے۔ <em>کم Q</em> (مثلاً <code>0.7</code>) چوڑا اور سُریلا اثر دیتا ہے؛ <em>زیادہ Q</em> (مثلاً <code>4–6</code>) باریک اور سرجیکل انداز میں کھٹکنے والی گونج ہٹاتا ہے۔","<strong>لو اور ہائی شیلف:</strong> پورے باس یا پورے ٹریبل سرے کو ہموار انداز میں اوپر یا نیچے کرتا ہے (مثلاً 10 kHz سے اوپر +2 dB «ایئر» شیلف)۔","<strong>بڑھانے سے پہلے کاٹیں اور ماسکنگ:</strong> جب دو ساز ایک ہی علاقے میں ٹکرائیں (مثلاً 80–120 Hz پر کِک اور باس)، تو ثانوی ساز کو ہلکا <em>کاٹنا</em> مرکزی ساز کو بڑھاتے جانے سے زیادہ صاف سنائی دیتا ہے۔"],"sec2BtnLowcut":"▶ A/B: Low-Cut (380 Hz)","sec2BtnHighcut":"▶ A/B: High-Cut (1.15 kHz)","sec2BtnWideQ":"▶ A/B: چوڑا Q (0.75)","sec2BtnNarrowQ":"▶ A/B: تنگ Q (4.6)","sec2BtnCutMid":"▶ A/B: درمیانی کٹ (−11 dB @ 500 Hz)","sec3Tag":"3. اسٹیریو امیج اور پیننگ","sec3Chip":"بائیں • درمیان • دائیں","sec3Title":"توازن کھوئے بغیر وسعت پیدا کرنا","sec3Lead":"<strong>پیننگ</strong> کے ذریعے سازوں کو بائیں (<code>L 100%</code>)، درمیان (<code>C 0%</code>) اور دائیں (<code>R 100%</code>) پھیلایا جاتا ہے۔ فرق سننے کے لیے ہیڈ فون یا دو اسپیکر بہترین ہیں:","sec3LeftTitle":"درمیان (سینٹر) میں کیا رہے","sec3LeftText":"<strong>کِک، باس، سنیئر اور مرکزی آواز</strong> درمیان کی مضبوط ریڑھ بناتے ہیں۔ نیچی فریکوئنسیز میں بہت توانائی ہوتی ہے؛ ایک طرف جھک جائیں تو توازن بگڑتا ہے اور مونو میں دم ٹوٹ جاتا ہے۔","sec3RightTitle":"بائیں اور دائیں کیا جا سکتا ہے","sec3RightText":"<strong>ردھم گٹار، پیانو/کی بورڈ، کورس، پرکشن اور جوابی دھنیں</strong> آواز کے لیے بیچ میں جگہ کھولتی ہیں۔ متوازن جوڑے (مثلاً گٹار بائیں، پیانو دائیں) مکس کو ہموار رکھتے ہیں۔","sec3Note":"<strong>مونو مطابقت چیک کریں:</strong> کلب سسٹم، بلوٹوتھ اسپیکر اور فون اکثر بائیں اور دائیں کو <em>مونو</em> میں ملا دیتے ہیں۔ اگر کوئی بہت چوڑا ایفیکٹ مونو میں کھوکھلا یا پتلا لگے تو فیز کینسلیشن ہو رہی ہے۔","sec3BtnMono":"▶ 1. تنگ مونو مکس (سب درمیان میں)","sec3BtnStereo":"▶ 2. کھلا اسٹیریو مکس (گٹار بائیں · پیانو دائیں)","sec3BtnPanSweep":"▶ 3. پیننگ سفر (بائیں ← درمیان ← دائیں)","sec4Tag":"4. گہرائی (قریب اور دور)","sec4Chip":"ریورب • ڈیلے • براہِ راست آواز","sec4Title":"تیسرا رُخ: بالکل سامنے یا کمرے کے پیچھے","sec4Lead":"جاندار مکس کے تین رُخ ہوتے ہیں: <strong>اونچائی</strong> (فریکوئنسیز)، <strong>چوڑائی</strong> (پیننگ) اور <strong>گہرائی</strong> (آگے ↔ پیچھے)۔ دماغ تین سادہ اشاروں سے فاصلہ ناپتا ہے:","sec4Steps":["<strong>1. خشک بمقابلہ ریورب (Dry/Wet):</strong> جتنی براہِ راست خشک آواز پہنچے، ساز اتنا قریب لگتا ہے۔ زیادہ <em>ریورب</em> آواز کو فوراً پیچھے کمرے میں دھکیل دیتا ہے۔","<strong>2. چمک (اونچی آواز کی کمی):</strong> ہوا فاصلے کے ساتھ باریک تیز آوازیں جذب کر لیتی ہے۔ روشن آواز قریب اور ہلکی مدھم (high-cut) آواز دور لگتی ہے۔","<strong>3. پری-ڈیلے اور ڈیلے:</strong> ریورب سے پہلے مختصر <em>پری-ڈیلے</em> (20–50 ms) آواز کو آگے واضح رکھتا ہے۔ تال کے ساتھ <em>ڈیلے</em> (گونج) اکثر بڑے ریورب کے مقابلے میں صاف گہرائی دیتا ہے۔"],"sec4BtnDry":"▶ قریب اور براہِ راست (خشک، آگے)","sec4BtnWet":"▶ دور اور نرم (ہلکا، زیادہ ریورب)","sec5Tag":"5. ڈائنامکس، کمپریسر اور ہیڈروم","sec5Chip":"Threshold • Ratio • Attack • Release","sec5Title":"موسیقی کو دبائے بغیر سطح سنبھالنا","sec5Lead":"<strong>ڈائنامکس</strong> دھیمی اور تیز آوازوں کا فرق ہے۔ <strong>کمپریسر</strong> ایک تیز خودکار والیوم کنٹرول کی طرح اونچی چوٹیوں کو نرمی سے تھامتا ہے تاکہ ہلکی باریکیاں بھی سنائی دیں:","sec5Facts":[{"title":"Threshold (حد)","text":"وہ سطح (مثلاً <span dir=\"ltr\">−18 dBFS</span>) جس کے اوپر کمپریسر کام شروع کرتا ہے۔ نیچے کی آواز بے اثر گزرتی ہے۔"},{"title":"Ratio (تناسب)","text":"حد سے اوپر کتنا دباؤ ڈالنا ہے: <code>2:1</code> نرم، <code>4:1</code> مضبوط، اور <code>10:1</code> سے اوپر لمیٹر بن جاتا ہے۔"},{"title":"Attack (رفتارِ گرفت)","text":"کتنی جلدی پکڑے: <em>تیز</em> (1–5 ms) نوکدار چوٹیاں ہموار کرتا ہے؛ <em>آہستہ</em> (20–40 ms) پہلا پنچ گزرنے دیتا ہے۔"},{"title":"Release (رہائی)","text":"کتنی جلدی واپس نارمل ہو — گانے کے گروو کے ساتھ سانس لے تو سب سے زیادہ فطری لگتا ہے۔"}],"sec5Headroom":"<strong>ہیڈروم اور ڈیجیٹل کلپنگ (<code>0 dBFS</code>):</strong> ڈیجیٹل آڈیو میں <code>0 dBFS</code> سخت چھت ہے — اس سے اوپر آواز پھٹ جاتی ہے (کلپنگ)۔ مکسنگ کے دوران تقریباً <code>6 dB</code> گنجائش رکھیں اور آخر میں صاف <strong>لمیٹر</strong> استعمال کریں۔","sec6Tag":"6. سننے کی عادت اور کان کی حفاظت","sec6Chip":"فلیچر-منسن اور وقفے","sec6Title":"دھیمے والیوم پر سننا کان اور مکس دونوں کو کیسے بچاتا ہے","sec6Steps":["<strong>اونچی آواز کا دھوکا (فلیچر-منسن اثر):</strong> زیادہ والیوم پر کان خود بخود باس اور ٹریبل زیادہ محسوس کرتا ہے۔ اس لیے «+1 dB تیز» ہمیشہ بہتر لگتا ہے — A/B موازنے میں والیوم ہمیشہ برابر رکھیں!","<strong>دھیمے والیوم پر چیک کریں:</strong> مکس کو عام گفتگو کی سطح تک کم کریں۔ اگر آواز، سنیئر اور دھن پھر بھی صاف ہوں تو توازن درست ہے۔","<strong>وقفے اور سماعت کی صحت:</strong> 30–45 منٹ مسلسل سننے سے کان تیز آوازوں کے عادی ہو جاتے ہیں۔ صرف 5 منٹ کی خاموشی کان کو تازہ کر دیتی ہے اور سماعت کو عمر بھر محفوظ رکھتی ہے۔"],"sec6JumpArticle":"مضمون: گہرائی، دھار اور ہوا ←","sec6JumpPhysics":"فزکس اور آواز کی طرف ←","sec6JumpArranging":"ارینجنگ کی طرف ←"};
const MELODY_REFERENCE_COPY_UR = {"sec1Tag":"1. قدم، چھلانگ اور خاکہ","sec1Chip":"دھنیں کان میں کیوں بس جاتی ہیں","sec1Title":"ایک یادگار دھن کیسے بنتی ہے","sec1Lead":"موسیقی کی تاریخ کی سب سے مضبوط دھنیں بڑی آسانی سے گائی جا سکتی ہیں — اور یہ محض اتفاق نہیں۔ وہ <strong>ہموار قدموں</strong> (سیکنڈز) اور چند نپے تلے <strong>چھلانگوں</strong> (لیپس) کے سادہ توازن پر چلتی ہیں:","sec1LeftTitle":"قدم روانی پیدا کرتے ہیں","sec1LeftText":"جب دھن زیادہ تر قدم بہ قدم چلے (مثلاً <code dir=\"ltr\">Do – Re – Mi – Fa – Sol</code>)، تو کان اسے بول چال کے جملے کی طرح آسانی سے پکڑ لیتا ہے۔ قدم اپنائیت اور گانے کی سہولت دیتے ہیں۔","sec1RightTitle":"چھلانگیں عروج بناتی ہیں","sec1RightText":"اوپر کی طرف ایک بڑی چھلانگ (فورتھ، ففتھ، سکستھ یا آکٹیو) اچانک فضا کھول دیتی ہے اور رونگٹے کھڑے کر دیتی ہے — خاص طور پر جب دھن اس کے بعد <strong>مخالف سمت میں قدم بہ قدم</strong> توازن بحال کرے۔","sec1Contours":"<strong>دھن کے 4 کلاسیکی خاکے (Contours):</strong> <em>قوس (Arch)</em> (عروج تک اٹھ کر نرمی سے اترتی ہے — سدا بہار انداز)، <em>لہر (Wave)</em> (نرمی سے اوپر نیچے جھولتی ہے)، <em>چڑھائی (Ascent)</em> (کورس سے پہلے جوش بڑھاتی ہے) اور <em>اترائی (Descent)</em> (پرسکون اور ٹھہراؤ بھری)۔","sec1BtnStepwise":"▶ گانے کے قابل قوسی دھن (قدم + نپی تلی چھلانگ)","sec1BtnJumpy":"▶ موازنہ: صرف بڑی چھلانگیں (بے چین اور یاد رکھنے میں مشکل)","sec2Tag":"2. موٹِف، تبدیلی اور سیکوئنس","sec2Chip":"3 سروں سے پورا گانا","sec2Title":"ہلکی سی تبدیلی کے ساتھ تکرار: یادگار دھن کا راز","sec2Lead":"<strong>موٹِف (Motif)</strong> موسیقی کا سب سے چھوٹا قابلِ شناخت خیال ہے — اکثر صرف 3 سے 5 سر اور ایک جاندار تال (بیتھوون کی پانچویں سمفنی کا مشہور <em>تا-تا-تا-تاااا</em> یاد کریں)۔ عمدہ دھنیں ہر دو بار کے بعد نیا خیال نہیں پھینکتیں بلکہ <strong>ایک ہی موٹِف کو آگے بڑھاتی ہیں</strong>:","sec2Items":["<strong>ہوبہو تکرار:</strong> کان پہچان کو پسند کرتا ہے! ایک موٹِف کو دو بار سنانے سے وہ فوراً ذہن میں بیٹھ جاتا ہے۔","<strong>سیکوئنس (درجہ وار منتقلی):</strong> وہی موٹِف ایک درجہ اوپر یا نیچے منتقل ہو جاتا ہے (مثلاً <code dir=\"ltr\">C–D–E → D–E–F → E–F–G</code>)۔ اس سے مانوسیت کے ساتھ آگے بڑھنے کی روانی آتی ہے۔","<strong>تال کی تبدیلی (Rhythmic Variation):</strong> وہی سر نئے تال (سنکوپیشن، ڈاٹڈ نوٹ یا وقفے) کے ساتھ فوراً تازہ لگتے ہیں مگر رشتہ برقرار رہتا ہے۔","<strong>عروج (Climax):</strong> تیسری کوشش پر دھن پیٹرن توڑ کر اپنے سب سے اونچے یا سب سے پُراثر سر تک پہنچ جاتی ہے۔"],"sec2BtnSeq":"▶ موٹِف سیکوئنس (ایک ہی شکل اوپر چڑھتی ہوئی)","sec2BtnVar":"▶ موٹِف + تال کی تبدیلی (وہی سر، نیا گروو)","sec3Tag":"3. فریزنگ اور سوال–جواب","sec3Chip":"سوالیہ جملہ • جوابی جملہ • سانس","sec3Title":"موسیقی کے رموزِ اوقاف: وقفے سروں جتنے اہم کیوں ہیں","sec3Lead":"وقفوں کے بغیر دھن اس عبارت جیسی لگتی ہے جس میں کوئی کوما یا فل اسٹاپ نہ ہو۔ اکثر دھنیں 2 یا 4 بارز کے <strong>فریزز</strong> میں بٹی ہوتی ہیں جو <strong>سوال</strong> اور <strong>جواب</strong> کی گفتگو کی طرح کام کرتی ہیں:","sec3Steps":["<strong>1. موسیقی کا سوال (ہاف کیڈنس):</strong> ڈومیننٹ (<code>V</code> — اکثر <code>Re</code> یا <code>Ti</code>) کے تناؤ بھرے سر پر رکتا ہے۔ کان فوراً محسوس کرتا ہے: «ابھی آگے کچھ اور آنا ہے!»","<strong>2. سانس کا وقفہ (Rest):</strong> خاموشی کا ایک مختصر لمحہ سوال کو اثر دکھانے دیتا ہے، گلوکار کو سانس لینے کا موقع دیتا ہے اور سازوں کے چھوٹے فل کے لیے جگہ کھولتا ہے۔","<strong>3. موسیقی کا جواب (فل کیڈنس):</strong> سوال کے آغاز کو دوبارہ اٹھاتا ہے مگر آخر میں اطمینان کے ساتھ بنیادی سر (<code>I</code> / <code>Do</code>) پر اترتا ہے — «منزل پر پہنچنے» کا احساس۔"],"sec3BtnQuestion":"▶ کھلا سوال (V پر تناؤ کے ساتھ رکتا ہے)","sec3BtnAnswer":"▶ مکمل جواب (I پر سکون سے اترتا ہے)","sec3BtnPeriod":"▶ مکمل سوال–جواب پیریڈ","sec4Tag":"4. کورڈ کے سر بمقابلہ تناؤ کے سر","sec4Chip":"دھن اور ہارمنی کا ملاپ","sec4Title":"دھن کے سر نیچے بجنے والے کورڈز سے کیسے ٹکراتے اور حل ہوتے ہیں","sec4Lead":"ہر کورڈ کے اوپر اسکیل کے 7 سروں کے بالکل مختلف کردار ہوتے ہیں — جو یہ فرق سن لیتا ہے وہ دھن کی جذباتی روح کو فوراً سمجھ جاتا ہے:","sec4Items":["<strong>کورڈ کے سر (<code dir=\"ltr\">1, 3, 5</code> — مضبوط لنگر):</strong> یہ براہِ راست موجودہ کورڈ کا حصہ ہوتے ہیں۔ دھن ان پر (خاص طور پر مضبوط بیٹ پر) اترے تو صاف، پُراعتماد اور مستحکم لگتی ہے۔","<strong>گزرنے والے اور پڑوسی سر (Passing &amp; Neighbor Tones):</strong> عموماً ہلکی بیٹ پر آتے ہیں اور دو کورڈ سروں کو ملائمت سے جوڑتے ہیں (مثلاً C میجر پر <code dir=\"ltr\">C – D – E</code>: یہاں <code>D</code> بڑی نرمی سے <code>C</code> کو <code>E</code> سے ملاتا ہے)۔","<strong>اپوجیاٹورا (Appoggiatura) — جذباتی جھرجھری کا راز:</strong> ایک غیر کورڈ سر دلیری سے عین <em>مضبوط</em> بیٹ پر آتا ہے (مثلاً C میجر پر <code>A</code>) اور پھر ایک قدم اتر کر کورڈ کے سر (<code>G</code>) میں حل ہوتا ہے۔ یہی مختصر کشمکش تڑپ اور کشش پیدا کرتی ہے!"],"sec4BtnChordTones":"▶ صرف کورڈ کے سر (مستحکم مگر سادہ)","sec4BtnPassing":"▶ گزرنے والے سر اور اپوجیاٹورا کے ساتھ (جاندار اور پُراحساس)","sec5Tag":"5. گانے کے حصے اور ساخت","sec5Chip":"Intro • Verse • Chorus • Bridge","sec5Title":"مکمل گانوں کا فنِ تعمیر","sec5Lead":"ایک مکمل گانا متضاد دھنی حصوں کو ایک ڈرامائی قوس میں جوڑ کر بنتا ہے۔ یہ چھ بنیادی حصے تقریباً ہر پاپ، راک اور فوک گانے میں ملتے ہیں:","sec5Parts":[{"name":"Intro (آغاز)","role":"افتتاح اور ماحول","desc":"رفتار، کی اور آواز کا رنگ متعارف کراتا ہے — اکثر مرکزی رِف یا کورڈ پیٹرن کے ساتھ، ابھی گائیکی کے بغیر۔"},{"name":"Verse (مکھڑا / بند)","role":"کہانی اور تعمیر","desc":"گیت کی کہانی آگے بڑھاتا ہے اور عموماً پرسکون، نچلے سر میں رہتا ہے تاکہ آگے اٹھان کے لیے گنجائش باقی رہے۔"},{"name":"Pre-Chorus (پیشِ کورس)","role":"جوش کی سیڑھی","desc":"مختصر عبوری حصہ (2–4 بارز) جو ہارمنی اور دھن کو اوپر اٹھا کر کورس کے لیے بھرپور اشتیاق جگاتا ہے۔"},{"name":"Chorus (کورس / استھائی)","role":"عروج اور مرکزی ہُک","desc":"گانے کا جذباتی مرکز: سب سے دلکش دھن، عموماً اونچا سر، واضح تال اور بھرپور ارینجمنٹ۔"},{"name":"Bridge (برِج / C حصہ)","role":"تضاد اور موڑ","desc":"دوسرے کورس کے بعد جان بوجھ کر رخ بدلتا ہے (نئے کورڈز، نیا خاکہ) تاکہ آخری کورس دوبارہ پوری طاقت سے اثر کرے۔"},{"name":"Outro (اختتامیہ)","role":"سمیٹ اور آخری تاثر","desc":"توانائی کو آہستہ سے نیچے لاتا ہے، مرکزی ہُک دہراتا ہے یا ایک چونکا دینے والے آخری کورڈ پر ختم ہوتا ہے۔"}],"sec5FormLink":"موسیقی کی ساخت","sec5Note":"<strong>گانے کی ساخت کی دو بڑی کلاسیک مثالیں:</strong> جدید گانے زیادہ تر <strong>ورس–کورس فارم</strong> استعمال کرتے ہیں (مثلاً <code dir=\"ltr\">Intro – V1 – C – V2 – C – Bridge – C – Outro</code>)۔ جاز اسٹینڈرڈز، میوزیکلز اور بیٹلز کے کئی گانے (مثلاً «Yesterday») <strong>AABA فارم</strong> پر بنتے ہیں: مرکزی تھیم دو بار (<code>A</code>)، ایک متضاد درمیانی حصہ (<code>B</code> / برِج) اور پھر <code>A</code> پر واپسی۔","sec6Tag":"6. میلوڈی ڈکٹیشن کے لیے سماعتی قطب نما","sec6Chip":"4 قدمی طریقہ","sec6Title":"مشق میں دھنوں کو اعتماد سے یاد رکھنے اور پہچاننے کا طریقہ","sec6Steps":["<strong>1. پہلے خاکہ، انفرادی سر نہیں:</strong> ذہن میں لکیر کھینچیں کہ دھن کہاں اوپر جاتی ہے، کہاں نیچے آتی ہے اور کہاں چھلانگ لگاتی ہے — بالکل پہاڑوں کے سلسلے کی طرح۔","<strong>2. آغاز اور اختتام کے سر کو کی میں پکڑیں:</strong> حوالہ کیڈنس کے فوراً بعد سنیں کہ جملہ کس سولفیج درجے (<code dir=\"ltr\">Do, Mi, Sol …</code>) سے شروع ہوتا ہے اور کہاں رکتا ہے۔","<strong>3. تال کو سر سے الگ کریں:</strong> پہلے ذہن میں صرف تال کا پیٹرن (آٹھویں، چوتھائی، ڈاٹڈ نوٹ) تھپتھپائیں یا بولیں، اور پھر اس میں سروں کی اونچائی بھریں۔","<strong>4. فوراً اندر ہی اندر گنگنائیں:</strong> اگر آپ ایک بار سن کر فریز کو خاموشی سے ذہن میں دہرا سکتے ہیں تو وہ مختصر یادداشت میں محفوظ ہو چکی ہے — اب ہر سر آرام سے پرکھا جا سکتا ہے۔"],"sec6JumpSolfege":"سولفیج اور درجات کی طرف ←","sec6JumpIntervals":"انٹرولز کی طرف ←","sec6JumpRhythm":"تال اور میٹر کی طرف ←","sec6JumpArranging":"ارینجنگ کی طرف ←"};
const COUNTERPOINT_REFERENCE_COPY_UR = {"sec1Tag":"1. کاؤنٹرپوائنٹ کیا ہے؟","sec1Chip":"Punctus contra punctum","sec1Title":"جب دو دھنیں برابر کی گفتگو کرتی ہیں","sec1Lead":"لفظ <strong>کاؤنٹرپوائنٹ</strong> لاطینی عبارت <em>punctus contra punctum</em> سے نکلا ہے — یعنی ’’نقطے کے مقابل نقطہ‘‘ (نقطہ = سُر)۔ محض ایک دھن اور اس کے نیچے ساکن کورڈز کے بجائے، کاؤنٹرپوائنٹ <strong>دو یا زیادہ خود مختار دھنوں</strong> کو اس طرح بُنتا ہے کہ ہر آواز اکیلے بھی گانے کے قابل رہے اور مل کر بھرپور ہم آہنگی بنائے:","sec1LeftTitle":"ہوموفونی (عمودی انداز)","sec1LeftText":"ایک مرکزی دھن آگے چلتی ہے جبکہ باقی آوازیں نیچے ایک ساتھ کورڈز کا سہارا بنتی ہیں۔ جب بول اور ایک مرکزی آواز پر توجہ ہو تو یہ بہترین ہے۔","sec1RightTitle":"پولی فونی / کاؤنٹرپوائنٹ (افقی انداز)","sec1RightText":"متعدد برابر کی لائنیں اپنے الگ خاکے اور تال کے ساتھ چلتی ہیں۔ کان ہر آواز کو الگ بھی سن سکتا ہے اور ان کے ملاپ سے بھی لطف اٹھا سکتا ہے۔","sec1BtnHomo":"▶ ہوموفونی (دھن + کورڈ بلاکس)","sec1BtnPoly":"▶ کاؤنٹرپوائنٹ (دو آزاد آوازیں)","sec2Tag":"2. آوازوں کی 4 حرکات","sec2Chip":"آوازوں کی رہنمائی کی بنیادی باتیں","sec2Title":"دو آوازیں ایک دوسرے کے مقابل کیسے حرکت کرتی ہیں","sec2Lead":"جب بھی دو آوازیں ایک سُر سے اگلے سُر پر جاتی ہیں تو حرکت کی ٹھیک <strong>چار صورتیں</strong> بنتی ہیں — یہی طے کرتی ہیں کہ آوازیں آپس میں ضم ہوں گی یا الگ چمکیں گی:","sec2Motions":[{"name":"مخالف حرکت (Motus contrarius)","desc":"ایک آواز اوپر جائے اور دوسری نیچے۔ کاؤنٹرپوائنٹ کی جان: یہ سب سے زیادہ آزادی اور کھلا پن پیدا کرتی ہے۔"},{"name":"ترچھی حرکت (Motus obliquus)","desc":"ایک آواز اپنی جگہ ٹھہری رہے جبکہ دوسری حرکت کرے۔ اس سے ٹھہراؤ، واضح سہارا اور پُراثر سسپینشن بنتے ہیں۔"},{"name":"متوازی حرکت (Motus parallelus)","desc":"دونوں آوازیں یکساں فاصلے کے ساتھ ایک ہی سمت چلیں۔ تھرڈز اور سکستھز میں یہ گرم لگتی ہے، لیکن ففتھ اور آکٹیو میں آوازیں زیادہ ضم ہو جاتی ہیں۔"},{"name":"مشابہ حرکت (Motus rectus)","desc":"دونوں آوازیں ایک سمت چلیں مگر ان کا درمیانی فاصلہ بدل جائے (جیسے تھرڈ ← سکستھ)۔ اعتدال سے استعمال کرنے پر توازن برقرار رہتا ہے۔"}],"sec2BtnContrary":"▶ مخالف حرکت (کھلنا اور سمٹنا)","sec2BtnOblique":"▶ ترچھی حرکت (ایک آواز ساکن)","sec2BtnParallel":"▶ متوازی حرکت (نرم تھرڈز)","sec2BtnSimilar":"▶ مشابہ حرکت (ایک سمت، نیا فاصلہ)","sec3Tag":"3. ہم آہنگی اور متوازی ففتھ کی ممانعت","sec3Chip":"قواعد نہیں بلکہ صوتی سائنس","sec3Title":"کاؤنٹرپوائنٹ میں متوازی ففتھ اور آکٹیو سے کیوں بچا جاتا ہے؟","sec3Lead":"کاؤنٹرپوائنٹ کے مشہور اصول خشک پابندیاں نہیں بلکہ عملی صوتیات ہیں جن کا ایک ہی مقصد ہے: <strong>ہر آواز کو واضح اور آزاد رکھنا</strong>:","sec3Items":["<strong>کامل ہم آہنگی (<code>1, 5, 8</code>):</strong> یونی سن، ففتھ اور آکٹیو کے تناسب اتنے سادہ ہوتے ہیں کہ ان کی بہت سی اوورٹونز مل جاتی ہیں۔ متوازی ففتھ یا آکٹیو میں دو آوازیں کان کو ایک ہی آواز لگنے لگتی ہیں — یوں کثیرالآواز اثر ختم ہو جاتا ہے!","<strong>غیر کامل ہم آہنگی (<code>3, 6</code>):</strong> تھرڈز اور سکستھز کاؤنٹرپوائنٹ کی ریڑھ کی ہڈی ہیں: یہ بھرپور اور رنگین لگتی ہیں اور دونوں آوازوں کی شناخت قائم رکھتی ہیں۔","<strong>تناؤ والے فاصلے (<code>2, 4, 7, tritone</code>):</strong> ہلکی رگڑ موسیقی میں جان اور روانی لاتی ہے۔ کلاسیکی انداز میں یہ اچانک نہیں آتے بلکہ عبوری سُر یا بندھے ہوئے سسپینشن کے طور پر آ کر ایک قدم پر حل ہو جاتے ہیں۔ فورتھ صرف سب سے نچلی آواز کے اوپر تناؤ والا فاصلہ مانا جاتا ہے – صوتی لحاظ سے 4:3 ہم آہنگ ہے۔","<strong>تال کی تقسیم اور الگ عروج:</strong> جب اوپری آواز لمبے سُر پر ٹھہرے تو نچلی آواز کھل سکتی ہے — اور ہر لائن کا بلند ترین مقام الگ وقت پر آتا ہے۔"],"sec3BtnParFifths":"▶ متوازی ففتھز (آوازیں کھوکھلے پن میں ضم)","sec3BtnContraryThirds":"▶ مخالف حرکت (واضح اور جاندار)","sec4Tag":"4. فُکس کی 5 اقسام (Species)","sec4Chip":"Gradus ad Parnassum (1725)","sec4Title":"قدم بہ قدم آزاد کاؤنٹرپوائنٹ کی طرف","sec4Lead":"موسیقار یوہان جوزف فُکس نے ایک مشقی نظام بنایا جس سے موزارٹ، ہائیڈن اور بیتھوون نے بھی سیکھا۔ ایک سادہ بنیادی دھن — <strong>کینٹس فرمس (Cantus firmus)</strong> — پر پانچ تدریجی درجوں (<em>اقسام</em>) کی مشق کی جاتی ہے:","sec4Species":[{"name":"پہلی قسم","role":"1 : 1 • سُر کے مقابل سُر","desc":"بنیادی دھن کے ہر سُر کے مقابل ایک ہم آہنگ سُر۔ مخالف حرکت اور صاف فاصلوں کی سمجھ پختہ کرتا ہے۔"},{"name":"دوسری قسم","role":"2 : 1 • ایک کے مقابل دو","desc":"ہر بنیادی سُر پر دو آدھے سُر۔ پہلی بار رواں تال اور ہلکے عبوری سُر شامل ہوتے ہیں۔"},{"name":"تیسری قسم","role":"4 : 1 • ایک کے مقابل چار","desc":"ہر بنیادی سُر پر چار کوارٹر سُر۔ عبوری اور ہمسایہ سُروں سے جاندار قوسیں بنتی ہیں۔"},{"name":"چوتھی قسم","role":"سنکوپیشن اور سسپینشن","desc":"ایک ہم آہنگ سُر اگلے بار تک کھنچ کر لمحے بھر کے لیے تناؤ (جیسے 7–6 یا 4–3) پیدا کرتا ہے اور نرمی سے نیچے حل ہوتا ہے۔"},{"name":"پانچویں قسم","role":"فلوریڈس • پُربہار انداز","desc":"پچھلی چاروں اقسام کو آزادانہ ملا کر ایک لچکدار اور پُراثر جوابی دھن بناتا ہے — اصل موسیقی!"}],"sec4Note":"<strong>چوتھی قسم سننے کا اشارہ:</strong> تیسرے آڈیو نمونے میں ہر نئے باس سُر پر پیدا ہونے والی ہلکی سی رگڑ پر غور کریں — یہی مشہور <strong>سسپینشن</strong> کا اثر ہے جو باخ سے جدید فلمی موسیقی تک دل کو چھو لیتا ہے۔","sec4BtnSp1":"▶ پہلی قسم (سُر کے مقابل سُر)","sec4BtnSp2":"▶ دوسری قسم (عبوری سُروں کے ساتھ 2 : 1)","sec4BtnSp4":"▶ چوتھی قسم (سنکوپیشن کے ساتھ 7–6 سسپینشن)","sec5Tag":"5. تقلید، کینن اور فیوگ","sec5Chip":"ایک خیال، کئی آوازیں","sec5Title":"جب آوازیں ایک دوسرے کی نقل اور عکاسی کرتی ہیں","sec5Lead":"کاؤنٹرپوائنٹ اس وقت مزید دلکش ہو جاتا ہے جب آوازیں صرف ساتھ نہ چلیں بلکہ <strong>ایک ہی موسیقی کا موضوع</strong> آپس میں بانٹیں:","sec5Items":["<strong>تقلید (Imitation):</strong> دوسری آواز پہلی آواز کے فوراً بعد وہی موٹف دہراتی ہے — اکثر اسی پچ پر، ایک آکٹیو نیچے یا ایک ففتھ اوپر۔","<strong>کینن (Canon):</strong> تقلید کی سب سے پابند صورت۔ تمام آوازیں وقت کے فرق کے ساتھ بالکل ایک ہی دھن گاتی یا بجاتی ہیں (جیسے پاخلبیل کا کینن)۔","<strong>فیوگ (Fugue):</strong> اس فن کا عروج (یوہان سیباسٹین باخ کا شاہکار)۔ ایک آواز اکیلے موضوع (<em>Dux</em>) پیش کرتی ہے، دوسری ففتھ پر جواب (<em>Comes</em>) دیتی ہے جبکہ پہلی ایک <em>جوابی موضوع</em> بُنتی ہے۔","<strong>آئینہ اور تبدیلیاں:</strong> موسیقار موضوع کو الٹ دیتے ہیں (<em>انورژن</em> — ہر اوپری قدم نیچے جاتا ہے)، اسے دھیمی رفتار میں پھیلاتے ہیں (<em>آگمینٹیشن</em>) یا الٹا چلاتے ہیں (<em>ریٹروگریڈ</em>)۔"],"sec5BtnCanon":"▶ دو آوازوں کا کینن (وقفے کے ساتھ تقلید)","sec5BtnInversion":"▶ موضوع اور انورژن (آئینہ دار کاؤنٹرپوائنٹ)","sec6Tag":"6. آج کا کاؤنٹرپوائنٹ اور سننے کا قطب نما","sec6Chip":"باخ سے پاپ اور فلم تک","sec6Title":"آپ روزمرہ موسیقی میں کاؤنٹرپوائنٹ کہاں سنتے ہیں — اور اسے کیسے پہچانیں","sec6Lead":"کاؤنٹرپوائنٹ صرف باروک آرگن تک محدود نہیں: جاز کا <strong>واکنگ باس</strong>، بیٹلز میں پال میکارٹنی کی سریلی باس لائنز، راک میں دو گٹاروں کا مکالمہ، پاپ کورس کی جوابی دھنیں اور فلمی تھیمز انہی اصولوں پر چلتے ہیں۔","sec6Steps":["<strong>1. ایک وقت میں ایک آواز سنیں:</strong> کسی حصے کو دو بار سنیں — پہلے ذہن میں سب سے اوپری دھن گنگنائیں، پھر صرف نچلی باس لائن پر توجہ دیں۔","<strong>2. کھلنے اور سمٹنے کو محسوس کریں:</strong> جب اوپری لائن اوپر جائے اور باس نیچے اترے تو مخالف حرکت کی وسعت فوراً سنائی دیتی ہے۔","<strong>3. سسپینشن کی رگڑ پہچانیں:</strong> مضبوط بیٹ پر آنے والے مختصر تناؤ کو سنیں جو فوراً ایک قدم نیچے اتر کر پرسکون ہو جاتا ہے۔","<strong>4. اپنے ارینجمنٹ میں آزمائیں:</strong> جب مرکزی دھن مصروف ہو تو دوسری آواز کو پرسکون رکھیں اور وقفوں میں جوابی دھن داخل کریں۔"],"sec6JumpMelody":"میلوڈی اور ساخت کی طرف ←","sec6JumpIntervals":"انٹرولز کی طرف ←","sec6JumpChords":"کورڈز کی طرف ←","sec6JumpArranging":"ارینجنگ کی طرف ←"};
const INTONATION_REFERENCE_COPY_UR = {"sec1Tag":"1. انٹونیشن کیا ہے؟","sec1Chip":"سینٹس اور باریک سُر","sec1Title":"صرف ”درست یا غلط“ نہیں — سُر کو عین مرکز پر لگانے کا فن","sec1Lead":"<strong>انٹونیشن</strong> کا مطلب ہے کسی سُر کو تنہا نہیں بلکہ موسیقی کے سیاق میں — بنیادی سُر، کورڈ یا گروپ کے ساتھ — بالکل صاف لگانا۔ سُر کے باریک فرق کو <strong>سینٹس</strong> میں ناپا جاتا ہے: <span dir=\"ltr\">100 cents</span> ایک نیم سُر اور <span dir=\"ltr\">1,200 cents</span> ایک آکٹیو کے برابر ہوتے ہیں۔","sec1LeftTitle":"نیچا (فلیٹ، <span dir=\"ltr\">− cents</span>)","sec1LeftText":"دھندلا، بوجھل یا ”ڈھلتا ہوا“ لگتا ہے۔ کورس، تار والے اور پھونک والے سازوں میں یہ اکثر سانس کا سہارا کم ہونے یا اترتی دھنوں میں ہوتا ہے۔","sec1RightTitle":"اونچا (شارپ، <span dir=\"ltr\">+ cents</span>)","sec1RightText":"تنگ، دبا ہوا یا تیز لگتا ہے۔ عموماً زیادہ دباؤ، ہوا یا کھنچاؤ سے پیدا ہوتا ہے — خاص طور پر اونچے رجسٹر اور بلند آواز میں۔","sec1BtnFlat":"▶ نیچا (<span dir=\"ltr\">−25 ct</span>)","sec1BtnClean":"▶ صاف (<span dir=\"ltr\">0 ct</span>)","sec1BtnSharp":"▶ اونچا (<span dir=\"ltr\">+25 ct</span>)","sec2Tag":"2. آواز کی دھڑکنیں (بیٹنگ) سننا","sec2Chip":"سمعی قطب نما","sec2Title":"کان بے سُرے پن کو ”لہرانے“ کی طرح کیوں محسوس کرتا ہے؟","sec2Lead":"جب دو سُر آپس میں ذرا سے بے سُرے ہوں تو ان کی موجیں باری باری ایک دوسرے کو تیز اور مدہم کرتی ہیں — اس تال دار تھرتھراہٹ کو <strong>بیٹنگ (دھڑکن)</strong> کہتے ہیں۔ فرق جتنا زیادہ ہو، کپکپاہٹ اتنی ہی تیز ہوتی ہے۔ سُر کے عین درست جگہ پہنچتے ہی لہرانا سست ہو کر پُرسکون چمک میں غائب ہو جاتا ہے۔ رفتار سُر کی بلندی پر بھی منحصر ہے: A4 (440 Hz) پر 30 سینٹ تقریباً 8 دھڑکنیں فی سیکنڈ اور 10 سینٹ تقریباً 2.5 دیتے ہیں — ایک آکٹیو نیچے اس کا آدھا۔","sec2Facts":[{"name":"<span dir=\"ltr\">±30–35 ct</span> (واضح)","desc":"تیز، بے چین تھرتھراہٹ — سننے میں آسان اور آغاز کے لیے بہترین۔"},{"name":"<span dir=\"ltr\">±15–20 ct</span> (درمیانہ)","desc":"آواز کے اوپر ہلکے ٹریمولو جیسی واضح دھڑکن۔"},{"name":"<span dir=\"ltr\">±5–10 ct</span> (باریک)","desc":"سست، نرم لہر — کورس، آرکسٹرا اور اسٹوڈیو کی باریک حد۔"},{"name":"<span dir=\"ltr\">0 ct</span> (پوری طرح بیٹھا ہوا)","desc":"پُرسکون چمک اور کھلی گونج — سُر گویا ”اپنی جگہ بیٹھ جاتا ہے“۔"}],"sec2BtnFast":"▶ تیز دھڑکن (<span dir=\"ltr\">+30 ct</span>)","sec2BtnSlow":"▶ سست لہر (<span dir=\"ltr\">+10 ct</span>)","sec2BtnLocked":"▶ بالکل صاف (<span dir=\"ltr\">0 ct</span>)","sec3Tag":"3. خالص سُر بمقابلہ مساوی ٹیمپرامینٹ","sec3Chip":"<span dir=\"ltr\">5 : 4</span> کیوں بیٹھتا ہے","sec3Title":"کورڈ میں ”صاف“ سُر پیانو سے مختلف سنائی دیتا ہے","sec3Lead":"پیانو <strong>مساوی ٹیمپرامینٹ</strong> استعمال کرتا ہے (ہر نیم سُر پورا <span dir=\"ltr\">100 cents</span>) تاکہ تمام 24 سکیلز یکساں چلیں۔ آواز، تار والے اور پھونک والے ساز ہر سُر کو براہِ راست سنوار سکتے ہیں اور کورڈز کو <strong>خالص انٹونیشن</strong> میں بجاتے ہیں تاکہ اوورٹونز بغیر دھڑکن کے مل جائیں:","sec3Ratios":[{"name":"آکٹیو (<span dir=\"ltr\">2 : 1</span>)","offset":"0 ct","desc":"دونوں نظاموں میں بالکل ایک جیسا — مکمل پُرسکون، کھلا اور بے رگڑ۔"},{"name":"خالص پانچواں (<span dir=\"ltr\">3 : 2</span>)","offset":"+2 ct","desc":"پیانو سے محض 2 سینٹس کشادہ — ہر گروپ کی مضبوط ریڑھ کی ہڈی۔"},{"name":"بڑا تیسرا (<span dir=\"ltr\">5 : 4</span>)","offset":"−14 ct","desc":"پیانو سے واضح طور پر نیچا! میجر کورڈ میں یہی ہلکا سکون گرم، روشن ہم آہنگی پیدا کرتا ہے۔"},{"name":"چھوٹا تیسرا (<span dir=\"ltr\">6 : 5</span>)","offset":"+16 ct","desc":"پیانو سے واضح طور پر اونچا — مائنر کورڈز کو بھاری پن کے بجائے صاف سکون دیتا ہے۔"}],"sec3Note":"<strong>مشق کے لیے اہم:</strong> اسی لیے انٹونیشن ٹرینر میں ڈرون یا کورڈ کے ساتھ <em>خالص انٹونیشن</em> کو ”صاف“ مانا جاتا ہے — بالکل ویسے ہی جیسے کورس، اسٹرنگ کوارٹیٹ اور آرکسٹرا کرتے ہیں۔","sec3BtnThirdEt":"▶ مساوی بڑا تیسرا (<span dir=\"ltr\">+14 ct</span>)","sec3BtnThirdJust":"▶ خالص بڑا تیسرا (<span dir=\"ltr\">5 : 4</span>)","sec3BtnChordCompare":"▶ میجر کورڈ: مساوی ← خالص","sec4Tag":"4. سیاق کے مطابق انٹونیشن","sec4Chip":"ہارمنی اور دھن","sec4Title":"ایک ہی نوٹ اپنے کردار کے مطابق مختلف باریک توازن مانگتا ہے","sec4Lead":"عمدہ انٹونیشن جامد نہیں ہوتی — موسیقار مسلسل <strong>عمودی</strong> (کورڈ) اور <strong>افقی</strong> (دھن) سماعت کے درمیان توازن رکھتے ہیں:","sec4Items":["<strong>کورڈ کے تیسرے سُر (عمودی):</strong> ٹھہرے ہوئے میجر کورڈ میں بڑے تیسرے کو ہلکا سا نیچا (<span dir=\"ltr\">−14 ct</span>) اور مائنر کورڈ میں چھوٹے تیسرے کو نرمی سے اونچا (<span dir=\"ltr\">+16 ct</span>) رکھیں یہاں تک کہ تھرتھراہٹ ختم ہو جائے۔","<strong>لیڈنگ ٹونز (افقی):</strong> دھن میں ساتواں سُر (مثلاً <span dir=\"ltr\">C</span> سے پہلے <span dir=\"ltr\">B</span>) اکثر ہلکا سا اوپر کی طرف کھنچتا ہے تاکہ منزل کے سُر کی کشش بڑھے۔","<strong>بنیادی سُر اور پانچواں بطور لنگر:</strong> بیس اور پانچواں بنیاد سنبھالتے ہیں۔ اگر وہ مضبوط ہوں تو تیسرے اور چھٹے سُر خود بخود جگہ پا لیتے ہیں۔","<strong>آواز کی بلندی اور رجسٹر:</strong> تیز آواز یا اونچے سُروں میں اکثر پِچ اوپر چڑھ جاتی ہے — جسم کو پُرسکون رکھیں اور نیچے بیس کی طرف سنیں۔"],"sec4BtnChordSharp":"▶ میجر کورڈ: تیسرا اونچا (خالص سے <span dir=\"ltr\">+18 ct</span>)","sec4BtnChordJust":"▶ میجر کورڈ: خالص سُر","sec4BtnMinorJust":"▶ مائنر کورڈ: خالص سُر","sec5Tag":"5. عملی مشق کی عام غلطیاں","sec5Chip":"آواز، تار، پھونک","sec5Title":"مختلف ساز کن باتوں کا خاص خیال رکھتے ہیں","sec5Lead":"ہر ساز کے اپنے انٹونیشن رجحانات ہوتے ہیں — انہیں جاننے سے کان فوراً درستگی کر لیتا ہے:","sec5Tips":[{"name":"گلوکاری اور کورس","desc":"اترتی ہوئی لکیریں اور لمبے سُر اکثر نیچے گر جاتے ہیں؛ اس کے برعکس اختتامی میجر کورڈ کے تیسرے سُر کو اوپر دھکیلنے کے بجائے پُرسکون رکھیں۔"},{"name":"تار والے ساز (وائلن، چیلو …)","desc":"کھلی تاروں کو خالص پانچویں کے حوالے کے طور پر استعمال کریں اور پوزیشن بدلتے وقت پہلے ہدف سُر ذہن میں سنیں، پھر انگلی رکھیں۔"},{"name":"پھونک والے ساز (لکڑی اور پیتل)","desc":"ہونٹوں کی پوزیشن، ہوا کا بہاؤ اور درجہ حرارت بعض سُروں کو ہلا دیتے ہیں — ڈرون کے ساتھ مشق خودکار توازن سکھاتی ہے۔"},{"name":"گٹار اور فریٹس","desc":"زیادہ زور سے دبانے یا تار کو ایک طرف کھینچنے سے سُر اونچا ہو جاتا ہے؛ فریٹ کے بالکل پیچھے ہلکے دباؤ سے پکڑیں۔"}],"sec6Tag":"6. باریک کان کے لیے مشق کا راستہ","sec6Chip":"عملی حکمتِ عملی","sec6Title":"مضبوط انٹونیشن کے 4 قدم","sec6Lead":"باریک انٹونیشن پیدائشی کرشمہ نہیں بلکہ باقاعدہ عادت ہے — روزانہ چند منٹ ایک مستقل حوالے کے ساتھ سننا کان کو نمایاں طور پر تیز کر دیتا ہے:","sec6Steps":["<strong>1. پہلے بنیاد کو جمنے دیں:</strong> فیصلہ کرنے سے پہلے ڈرون یا کورڈ کو لمحہ بھر محسوس کریں — الگ تھلگ پِچ کے بجائے پُرسکون ”بیٹھ جانا“ تلاش کریں۔","<strong>2. آہستہ گنگنائیں:</strong> شک ہو تو پہلے حوالہ سُر اور پھر ہدف سُر ہلکا سا گنگنائیں — جسم اکثر فوراً محسوس کر لیتا ہے کہ سُر اوپر جانا چاہتا ہے یا نیچے۔","<strong>3. ہیڈفون اور درمیانی آواز:</strong> خاص طور پر <span dir=\"ltr\">±5–15 cents</span> میں باریک دھڑکنیں فون اسپیکر کے مقابلے میں ہیڈفون پر کہیں زیادہ واضح سنائی دیتی ہیں۔","<strong>4. ڈرون اور ٹرینر کو ساتھ چلائیں:</strong> <em>ڈرون اور حوالہ سُر</em> ٹول کے ساتھ دھیمی سکیلز بجائیں یا گائیں، پھر <em>انٹونیشن ٹرینر</em> میں لیول 1 سے 5 تک اپنی پرکھ نکھاریں۔"],"sec6JumpIntervals":"انٹرولز کی طرف ←","sec6JumpVocals":"گلوکاری اور آواز کی طرف ←","sec6JumpPhysics":"طبیعیات اور آواز کی طرف ←","sec6JumpTemperament":"مضمون: ٹیمپرامینٹ اور کومہ ←"};
const TABLATURE_REFERENCE_COPY_UR = {"sec1Tag":"1. چھ لکیریں، چھ تار","sec1Chip":"اونچا تار اوپر","sec1Title":"فریٹ بورڈ کی تصویر","sec1Lead":"<strong>ٹیبلیچر</strong>، مختصراً <strong>ٹیب</strong>، دکھاتا ہے کہ گٹار پر انگلیاں کہاں رکھنی ہیں۔ ہر لکیر ایک تار ہے: سب سے اوپر پتلا اور اونچا <strong>e تار</strong>، سب سے نیچے موٹا اور نیچا <strong>E تار</strong>۔","sec1Memory":"<strong>یاد رکھنے کے لیے:</strong> گٹار کو گود میں سیدھا لٹا دیں، تار چھت کی طرف ہوں۔ آپ کی طرف سے اونچا e تار اب سب سے دور ہے، یعنی اوپر، بالکل ٹیب کی طرح۔","sec1FigTitle":"C میجر کورڈ: پہلے ایک ایک سُر، پھر ایک ساتھ","sec1FigText":"بائیں سے: A تار فریٹ 3 پر، D تار فریٹ 2 پر، G تار کھلا، {h} تار فریٹ 1 پر، اونچا e تار کھلا۔ بالکل دائیں طرف پانچوں ایک ساتھ بجتے ہیں۔","sec1BtnSeq":"ایک ایک کر کے","sec1BtnAll":"ایک ساتھ","sec1Points":["بائیں طرف کے حروف تاروں کے نام ہیں۔ بہت سے ٹیب انہیں نہیں لکھتے۔","شروع میں «TAB» صرف یہ بتاتا ہے کہ یہ ٹیبلیچر ہے، نوٹوں والا اسٹاف نہیں۔"],"sec2Tag":"2. اعداد پڑھنا","sec2Chip":"فریٹ، انگلی نہیں","sec2Title":"ہر عدد ایک فریٹ ہے","sec2Lead":"عدد بتاتا ہے کہ تار کو کس <strong>فریٹ</strong> پر دبانا ہے۔ فریٹ گردن پر دھاتی پٹیوں کے درمیان کے خانے ہیں۔ گنتی گٹار کے سرے سے شروع ہوتی ہے۔","sec2Points":["<strong>3</strong> کا مطلب ہے: فریٹ 3 پر دبائیں۔ کون سی انگلی لگانی ہے، یہ نہیں لکھا ہوتا۔","<strong>0</strong> کا مطلب ہے کھلا تار: دبائے بغیر چھیڑیں۔","<strong>x</strong> کا مطلب ہے دبی ہوئی آواز: آپ تار کو صرف چھوتے ہیں اور ٹک کی آواز آتی ہے۔","<strong>ساتھ ساتھ</strong> کا مطلب ہے باری باری، بائیں سے دائیں۔ <strong>اوپر نیچے</strong> کا مطلب ہے ایک ہی وقت میں۔","اگر کسی لکیر پر عدد نہ ہو تو وہ تار نہیں بجانا۔"],"sec2FigTitle":"ساتھ ساتھ پڑھنے کے لیے مختصر رِف","sec2FigText":"یہ یوں شروع ہوتا ہے: A تار دو بار کھلا، A تار فریٹ 3 پر، D تار کھلا۔ آخر میں دو تار ایک ساتھ بجتے ہیں۔ نشان دکھاتا ہے کہ آپ کہاں ہیں۔","sec2Btn":"رِف سنیں","sec3Tag":"3. ٹیب، کورڈ کا خاکہ یا نوٹ؟","sec3Chip":"لکھنے کے تین طریقے","sec3Title":"وہی A مائنر کورڈ، تین بار","sec3Lead":"یہاں ٹیب اور نوٹ کورڈ کو ایک ایک سُر کر کے دکھاتے ہیں۔ خاکہ اسے ایک ساتھ دکھاتا ہے۔","sec3Btn":"سنیں","sec3TabTitle":"ٹیب","sec3TabText":"<strong>دکھاتا ہے:</strong> تار، فریٹ اور ترتیب۔ <strong>کمی:</strong> سُروں کے نام اور اکثر تال۔","sec3GripTitle":"کورڈ کا خاکہ","sec3GripLabel":"A مائنر کورڈ کا خاکہ، نیچے E تار سے: نہ بجائیں، کھلا، فریٹ 2، فریٹ 2، فریٹ 1، کھلا","sec3GripText":"<strong>دکھاتا ہے:</strong> پوری پکڑ۔ تار عمودی ہیں، نیچا E تار بائیں طرف ہے، اور x کا مطلب ہے نہ بجائیں۔ <strong>کمی:</strong> ترتیب اور تال۔","sec3NotesTitle":"نوٹ","sec3NotesText":"<strong>دکھاتے ہیں:</strong> ہر ساز کے لیے سُر کی اونچائی اور دورانیہ۔ <strong>کمی:</strong> سُر کس تار پر بجانا ہے۔","sec3Tool":"فریٹ بورڈ پر ہر کورڈ ٹیب کی صورت میں بھی نظر آتا ہے۔ وہاں «بطور ٹیب» پر ٹیپ کریں۔","sec4Tag":"4. ٹیب میں تال","sec4Chip":"کبھی ہوتی ہے، کبھی نہیں","sec4Title":"وہی اعداد، مختلف تال","sec4Lead":"اعداد بتاتے ہیں کہ کیا بجانا ہے، مگر یہ نہیں کہ کتنی دیر۔ اس کے تین حل ملتے ہیں:","sec4Points":["<strong>تال نہیں:</strong> انٹرنیٹ پر بہت سے ٹیب ایسے ہی ہیں۔ اعداد کا فاصلہ زیادہ سے زیادہ ایک اشارہ ہے۔","<strong>ٹیب پر ڈنڈیاں:</strong> ڈنڈیاں اور جوڑنے والی پٹیاں اعداد کے پاس یا لکیروں کے نیچے ہوتی ہیں۔","<strong>اوپر نوٹ:</strong> اسٹاف تال دکھاتا ہے، ٹیب بجانے کی جگہ۔"],"sec4LegendTitle":"Lauscher اسے یوں لکھتا ہے","sec4LegendText":"بائیں سے: ڈنڈی والا <strong>کوارٹر نوٹ</strong>، پٹی سے جڑے دو <strong>آٹھویں نوٹ</strong>، دائرے اور ڈنڈی والا <strong>ہاف نوٹ</strong>، دائرے والا بغیر ڈنڈی کا <strong>پورا نوٹ</strong>۔ کوئی پکا اصول نہیں، دوسری کتابیں مختلف طرح لکھتی ہیں۔","sec4ATitle":"تال A","sec4AText":"دو کوارٹر نوٹ، دو آٹھویں نوٹ، ایک کوارٹر نوٹ۔","sec4ABtn":"تال A سنیں","sec4BTitle":"تال B","sec4BText":"چار آٹھویں نوٹ، پھر ایک ہاف نوٹ۔","sec4BBtn":"تال B سنیں","sec4Tip":"<strong>مشورہ:</strong> پہلے سنیں، پھر بجائیں۔ جب آواز کان میں بیٹھ جائے تو ٹیب کو صرف یہ دکھانا ہوتا ہے کہ وہ کہاں ملے گی۔","sec4Article":"مضمون: کیا یہ ٹیب درست ہے؟ ←","sec5Tag":"5. بجانے کی علامتیں","sec5Chip":"چھپی ہوئی اور انٹرنیٹ پر","sec5Title":"سُر کیسے بجایا جاتا ہے","sec5Lead":"اعداد کے پاس کی علامتیں بجانے کا طریقہ بتاتی ہیں۔ تصویر میں چھپی ہوئی علامت ہے، اور نام کے ساتھ انٹرنیٹ ٹیب کی لکھائی۔","sec5Hammer":"صرف پہلا سُر چھیڑیں۔ دوسرے کے لیے انگلی تار پر زور سے رکھیں۔","sec5Pull":"صرف پہلا سُر چھیڑیں۔ پھر انگلی کھینچ کر ہٹائیں تو نیچا سُر بجتا ہے۔","sec5Slide":"انگلی تار پر پھسل کر اگلے عدد تک جاتی ہے، اوپر یا نیچے۔","sec5Bend":"تار کو ایک طرف دھکیلیں یہاں تک کہ سُر اونچا ہو جائے۔ ½ کا مطلب ہے: ایک سیمی ٹون اونچا۔","sec5Vibrato":"دبانے والی انگلی تار کو ہلکا سا ہلاتی ہے اور سُر لہراتا ہے۔","sec5Palm":"ہتھیلی کا کنارہ برج کے پاس تاروں پر ہلکا سا ٹکا ہوتا ہے۔ آواز مختصر اور دبی ہوئی آتی ہے۔","sec5MuteName":"دبا ہوا سُر","sec5Mute":"گردن والا ہاتھ تار کو صرف چھوتا ہے۔ صاف سُر کے بجائے ٹک کی آواز آتی ہے۔","sec5Note":"انٹرنیٹ کے ٹیب یکساں نہیں ہوتے۔ شروع یا آخر میں اکثر علامتوں کی وضاحت ہوتی ہے۔","sec6Tag":"6. ٹیوننگ اور کیپو","sec6Chip":"عموماً شروع میں لکھا ہوتا ہے","sec6Title":"پہلے ٹیون کریں، پھر بجائیں","sec6Lead":"اگر کچھ نہ لکھا ہو تو <strong>معیاری ٹیوننگ</strong> ہوتی ہے، نیچے سے اونچے تک: E A D G {h} e۔ دوسری ٹیوننگ یا کیپو عموماً ٹیب کے شروع میں لکھا ہوتا ہے۔","sec6FigTitle":"Drop D","sec6FigText":"نیچے E تار کو ایک پورا سُر نیچے D پر ٹیون کیا جاتا ہے۔ یوں تین نچلے تاروں پر زوردار کورڈ صرف ایک انگلی سے بجتے ہیں۔","sec6Points":["<strong>کیپو کے ساتھ</strong> اعداد کیپو سے گنے جاتے ہیں: 0 وہ تار ہے جو کیپو سے شروع ہوتا ہے، 2 کیپو کے بعد دوسرا فریٹ ہے۔","کیپو فریٹ 2 پر ہو تو سب کچھ دو سیمی ٹون اونچا بجتا ہے۔ اعداد وہی رہتے ہیں۔"],"sec7Tag":"7. بیس اور دوسرے ساز","sec7Chip":"لکیریں = تار","sec7Title":"چار تار، چار لکیریں","sec7Lead":"بہت سے مضرابی سازوں کے ٹیب ہوتے ہیں، عموماً ہر تار کی ایک لکیر۔ <strong>بیس</strong> میں چار ہوتی ہیں: اوپر اونچا G تار، نیچے نیچا E تار۔","sec7FigTitle":"C میجر میں بیس لائن","sec7FigText":"فون پر نیچے سُر ہیڈفون سے بہتر سنائی دیتے ہیں۔","sec7Btn":"بیس لائن سنیں","sec7Points":["<strong>یوکولیلی:</strong> اس کی بھی چار لکیریں ہیں، نیچے سے G C E A۔ عموماً G اونچا ہوتا ہے، تب سب سے نچلی لکیر سب سے نیچا تار نہیں ہوتی۔","<strong>ایک آکٹیو نیچے:</strong> گٹار اور بیس اپنے لکھے ہوئے نوٹوں سے ایک آکٹیو نیچے بجتے ہیں۔ ٹیب میں اس سے فرق نہیں پڑتا، کیونکہ وہ بجانے کی جگہ دکھاتا ہے۔"],"linkTitle":"گٹار اور بیس کے ٹیب","linkText":"نوٹوں کے علاوہ ٹیبلیچر بھی ہے: لکیریں تار ہیں اور اعداد فریٹ۔","linkBtn":"علم: ٹیبلیچر ←"};
const VOCALS_REFERENCE_COPY_UR = {"sec1Tag":"The Human Voice","sec1Chip":"The First Instrument","sec1Title":"How the Human Voice Produces Sound","sec1Lead":"Three systems work together: the lungs supply air, the vocal folds turn it into tone, and the vocal tract shapes the sound. Unlike a guitar or flute, the “body” can move. Pitch, loudness, overtones and speech sounds change within milliseconds.","pathAria":"Part of the voice","pathOptions":{"breath":"Breath","folds":"Vocal folds","tract":"Vocal tract"},"pathLabels":{"nose":"Nasal cavity","mouth":"Mouth","throat":"Throat","larynx":"Larynx","lungs":"Lungs","diaphragm":"Diaphragm"},"pathStage":"Cross-section of head, neck and chest, highlighted: {part}","pathCaptions":{"breath":"<strong>The power source.</strong> On the inhale the <em>diaphragm</em> drops (dashed line) and the lungs widen. While you sing, abdominal and intercostal muscles regulate the <em>subglottal air pressure</em>, the pressure below the vocal folds. That is “breath support”. The throat stays free.","folds":"<strong>The vibrator.</strong> Two stretched <em>vocal folds</em> sit inside the larynx. Air pressure pushes them open, their elasticity and the <em>Bernoulli effect</em> close them again, 100 to 1,000 times per second. The result is a raw signal rich in overtones.","tract":"<strong>The resonator.</strong> Throat, mouth and nasal cavity filter the raw signal. Tongue, jaw, lips and soft palate reshape this space and with it the <em>formants</em>, its resonance peaks. The next picture shows what that does."},"vowelTitle":"Vowels are filters","vowelAria":"Vowel","vowelRaw":"Raw signal","vowelNames":{"u":"Ooh","o":"Oh","a":"Ah","e":"Eh","i":"Eee"},"vowelStageRaw":"Overtones of the raw signal, getting steadily weaker towards the top","vowelStage":"Overtones of the vowel {vowel}, formants at about {f1} and {f2} hertz","vowelCaptionRaw":"Each bar is one partial. Without the vocal tract they simply get weaker towards the top. Tap a vowel: <strong>the sung note stays the same</strong>, only the strength of the partials changes.","vowelCaptions":{"u":"Both formants sit low and the high partials almost vanish: <strong>dark</strong>.","o":"A little more open than “Ooh”: both formants move up a bit.","a":"With the jaw wide open the first formant is high. The middle becomes strong: <strong>open and full</strong>.","e":"The tongue moves forward. The second formant jumps up and brightens the sound.","i":"Tongue far forward and high: the first formant is low, the second very high. That sounds <strong>bright</strong>."},"vowelNote":"Calculated model sound on the note A, using typical values of a male voice.","ringTitle":"The singer’s formant (around 3,000 Hz)","ringAria":"Voice in front of the orchestra","ringOff":"Without","ringOn":"With singer’s formant","ringVoice":"Voice","ringOrchestra":"Orchestra","ringStageOff":"Frequency picture: around 3,000 hertz the voice lies below the orchestra","ringStageOn":"Frequency picture: around 3,000 hertz the voice rises above the orchestra","ringCaptionOff":"An orchestra is loudest at low frequencies and gets quieter towards the top. An ordinary voice disappears underneath.","ringCaptionOn":"Classically trained voices widen the lower throat and focus energy at 2.8 to 3.2 kHz. The orchestra is already quiet there. That is how a solo voice carries over 80 instruments without a microphone.","ringNote":"Simplified curves, not a measurement.","btnChoir":"▶ Real choir, sung as a chord","sec2Tag":"Registers & Techniques","sec2Chip":"Vocal Colors","sec2Title":"Vocal Registers & Singing Techniques","sec2Lead":"How thick and how tense the vocal folds are decides the <strong>register</strong>: does their whole mass vibrate or only the thin edge?","registerAria":"Register","registerOptions":{"chest":"Chest voice","head":"Head voice","mix":"Mixed voice","belt":"Belting"},"registerLabels":{"fold":"Vocal fold","air":"Air","low":"low","high":"high","chest":"Chest (M1)","head":"Head (M2)","passaggio":"Passaggio"},"registerStage":{"chest":"Cross-section: thick vocal folds, the whole mass vibrates. Range: low to middle","head":"Cross-section: thin, stretched vocal folds, only the edge vibrates. Range: middle to high","mix":"Cross-section: medium thickness. Range: at the transition between chest and head","belt":"Cross-section: thick vocal folds as in chest voice. Range: carried upward beyond the passaggio"},"registerCaptions":{"chest":"<strong>Modal register, M1.</strong> The whole mass vibrates: warm, grounded and rich in overtones. We also speak this way. This is the power base in low and middle range.","head":"<strong>Head voice and falsetto, M2.</strong> Stretched and thin, mainly the edges vibrate: light, floating, flute-like. In men it usually stands apart audibly as <em>falsetto</em>, in women it often connects seamlessly as a lyrical head voice.","mix":"<strong>Mix, voix mixte.</strong> Bridges the <em>passaggio</em>, the break between chest and head register. Balanced muscle tension keeps the transition stable and the voice does not flip.","belt":"<strong>Pop, musical theater, gospel.</strong> Chest voice stays dominant higher up, with strong breath support and adjusted vowels: loud, direct, present. Usually up to about D5–F5 (women) or A4–C5 (men)."},"vibratoTitle":"Vibrato","vibratoAria":"Held note","vibratoOff":"Straight tone","vibratoOn":"With vibrato","vibratoAxis":"Pitch","vibratoSecond":"1 second","vibratoStageOff":"Pitch over one second: a straight line","vibratoStageOn":"Pitch over one second: six even waves","vibratoCaption":"With a relaxed throat, pitch and loudness waver on their own, about <strong>5 to 7 times per second</strong>. This adds warmth to long notes and lets a voice stand out in an ensemble.","overtoneTitle":"Overtone singing: two notes from one throat","overtoneAria":"Boosted partial","overtoneStage":"Overtones above the fundamental {root}, partial {n} ({note}) stands out","overtoneFundamental":"Fundamental","overtoneCaption":"The fundamental {root} stays put. The mouth forms a very narrow resonance that lifts out a single partial, here number {n}, a {note}. When the resonance moves, a second, whistling melody appears on top.","overtoneBtn":"▶ Overtone melody","scat":"<strong>Scat</strong> comes from jazz: the voice imitates a horn solo with rhythmic syllables like “shoo-be-doo”.","sec3Tag":"Choral Writing (SATB)","sec3Chip":"Voice Parts & Ranges","sec3Title":"Inside a Choir: SATB Sections & Vocal Ranges","sec3Lead":"Mixed choirs usually sing in four parts: <strong>soprano, alto, tenor, bass</strong>, from top to bottom <strong>SATB</strong>. Three more voice types lie in between.","rangeAria":"Voice type","rangeNames":{"soprano":"Soprano","mezzo":"Mezzo-soprano","alto":"Alto","counter":"Countertenor","tenor":"Tenor","baritone":"Baritone","bass":"Bass"},"rangeNotes":{"soprano":"C4–C6","mezzo":"A3–A5","alto":"F3–E5","counter":"F3–E5","tenor":"C3–A4","baritone":"G2–G4","bass":"E2–E4"},"rangeMiddleC":"C4","rangeStage":"Ranges of all voice types above a keyboard. {name}: about {range}","rangeCaptions":{"soprano":"The highest female or treble voice. Usually carries the main melody and gives the chord its shine.","mezzo":"Warm, between soprano and alto.","alto":"The low female voice, also low treble or countertenor. Often sings the harmonic heart: thirds, sevenths and suspensions.","counter":"A male voice in alto range, sung with trained falsetto.","tenor":"The high male voice. When written in treble clef it sounds an octave lower than notated. Links low and high voices, sings counterlines and ringing high notes.","baritone":"The most common male voice, between tenor and bass.","bass":"The lowest male voice and the foundation of the choir. When the bass is in tune, the voices above find their place more easily."},"rangeBtn":"▶ All four parts: bass → soprano","sec3After":"Large choirs split each section again into I (higher, brighter) and II (lower, darker): eight parts, <em>SSAATTBB</em>. <strong>Treble choirs</strong> (<em>SSAA</em>) and <strong>men’s choirs</strong> (<em>TTBB</em>, barbershop) sing closer together, so their overtones blend very tightly. In <strong>a cappella pop</strong>, one voice replaces the drum kit (beatboxing).","sec4Tag":"Intonation & Listening","sec4Chip":"Just Intonation","sec4Title":"Why an A Cappella Choir Can Sound Purer Than a Piano","sec4Lead":"A piano is tuned in <strong>equal temperament</strong> so that all twelve keys are playable. The price: its major thirds are slightly sharp. A choir without instruments is not tied to any keys and can tune chords purely.","tuningAria":"Tuning","tuningPiano":"Like a piano","tuningChoir":"Pure, like a choir","tuningParts":{"s":"Soprano","a":"Alto","t":"Tenor","b":"Bass"},"tuningLow":"flat","tuningPure":"pure","tuningHigh":"sharp","tuningCents":"{n} cents","tuningBeats":"Shared overtone of bass and alto, 1 second","tuningStagePiano":"C major in four parts. The alto is 14 cents sharp, the tenor 2 cents flat. The shared overtone beats about five times per second","tuningStageChoir":"C major in four parts. All voices are pure, the shared overtone stays steady","tuningCaptionPiano":"The third in the alto is <strong>14 cents</strong> sharp, about a seventh of a semitone. Its overtone rubs against the one from the bass and the sound <strong>beats</strong>.","tuningCaptionChoir":"Simple frequency ratios: octave 2:1, fifth 3:2, major third 5:4. Shared overtones reinforce each other and the beating disappears. The chord sounds <strong>calmer, fuller and brighter</strong>.","sec4BtnBuild":"▶ Choir builds the chord","sec4BtnWarmup":"▶ Open the “Singing” section"};
const SING_AND_PLAY_REFERENCE_COPY_UR = {"sec1Tag":"1. Why Coordination Trips Us Up","sec1Chip":"Autopilot & Focus","sec1Title":"Why Singing While Playing Feels So Hard at First","sec1Lead":"Two systems share one beat: your <strong>hands</strong> (chord changes, strumming) and your <strong>voice</strong> (breath, pitch, lyrics). But working memory cannot consciously steer two <em>new</em> patterns at once. At least one has to run by itself, like climbing stairs.","loadAria":"What is already practiced?","loadOptions":{"both":"Everything new","hand":"Chords are solid","la":"First on “la”"},"loadParts":{"hand":"Hands","pitch":"Pitch","words":"Lyrics"},"loadLimit":"Attention available","loadOver":"too much","loadStage":{"both":"Hands, pitch and lyrics together need more attention than there is","hand":"The hands need hardly any attention, pitch and lyrics fit in","la":"Without lyrics there is enough attention for hands and pitch"},"loadCaptions":{"both":"Hands, pitch and lyrics at once are too much. Something stalls.","hand":"When the accompaniment runs by itself, there is room for singing. It also works the other way round: first the voice, then the hands.","la":"Lyrics take up a lot of attention. On a single syllable like “la” or “doo”, more is left for intonation and groove."},"loadNote":"A sketch, not measured values.","sec1After":"Most breakdowns are <strong>rhythm mistakes</strong>, not wrong notes: a syllable falls between two strums and the hand stalls. A shared pulse helps, such as a tapping foot. Hand and voice <em>both</em> follow it instead of chasing each other.","sec2Tag":"2. Practice Effectively in 5 Steps","sec2Chip":"Step-by-Step Method","sec2Title":"The 5-Step Routine for Any Song","sec2Lead":"Pick one or two bars instead of starting the whole song over again and again. Tap through the steps in order:","stepAria":"Practice step","stepOptions":{"hand":"Hand only","speak":"Speak","anchor":"Anchors","simple":"Simplify","slow":"Slow motion"},"syllables":["Night","by","night","I","sing","free"],"laneVoice":"Voice","laneSpoken":"Voice (spoken)","laneSilent":"Voice (silent first, then hummed)","laneCount":"Voice (counts out loud)","laneHand":"Strumming hand","breath":"breath","stepStage":{"hand":"Two bars: the strumming hand plays its pattern while the voice counts","speak":"Two bars: the words “{line}” are spoken over the strumming pattern","anchor":"Two bars with links between syllable and strum: “{first}” on beat 1, “{last}” on the upstroke after beat 2","simple":"Two bars: a single strum on each beat 1 with the whole melody above it","slow":"Two bars with the full strumming pattern, the melody only dashed"},"stepCaptions":{"hand":"<strong>1. Hand only.</strong> Play the pattern for 1 to 2 minutes without a break until you can easily count to 20 or chat along. If it stalls while you talk, practice the instrument alone for 5 more minutes.","speak":"<strong>2. Speak instead of singing.</strong> Say the lyrics in exact rhythm. Without the melody you notice right away which syllables sit on a beat and which fall in between.","anchor":"<strong>3. Learn the anchor points.</strong> “The bass note comes on ‘{first}’.” “‘{last}’ lands right on the upstroke between 2 and 3.” These are the spots where hand and voice meet.","simple":"<strong>4. Simplify the accompaniment.</strong> Just one chord on beat 1 with the whole line above it. Once that feels easy, add beat 3, then the full pattern. Always loop only 1 or 2 bars.","slow":"<strong>5. Slow motion and “ghost singing”.</strong> Play at 60% of the tempo. Only think the melody for one pass, hum it in the next, and sing after that."},"strokeNote":"Thick arrows are strums. On thin arrows the hand swings past the strings.","sec3Tag":"3. Daily Independence Drills","sec3Chip":"Try Right Now","sec3Title":"6 Targeted Exercises for More Independence","sec3Lead":"5 to 8 minutes with one or two of these drills before the actual song do more than brute repetition.","drillAria":"Drill","drillOptions":{"count":"1 Count","anchor":"2 Beat 1 only","drone":"3 Drone","early":"4 Come in early","hold":"5 Hold a note"},"laneChords":"Chords","laneDrone":"Instrument ({notes})","lanePulse":"Pulse","laneBass":"Bass","drillStage":{"count":"Four chords in even quarter notes while the voice counts down from 20","anchor":"Four bars with one chord on each beat 1 and a free melody above","drone":"A sustained two-note drone with a melody moving up and down above it","early":"The pulse runs in quarter notes, the chord changes on beat 1, the voice always starts half a beat before it","hold":"The bass moves through {bass} while the voice holds {note} the whole time"},"drillCaptions":{"count":"Play <code dir=\"ltr\">I – V – vi – IV</code> in calm quarter notes while counting out loud from 20 to 1 or reading a few lines. The groove must not wobble.","anchor":"Play each chord only once on beat 1 and sing freely over the ringing sound. This leaves room for expression, breath and clean chord changes.","drone":"Hold just the root and fifth and sing a short melody or single intervals above. This steadies your voice without chord changes to distract you.","early":"In pop and soul the voice often comes in half a beat <em>before</em> beat 1, on <code dir=\"ltr\">4 +</code>. The chord only changes on beat 1. Tap quarter notes and sing only phrases that start on “and”.","hold":"The bass moves, your voice stays on {note}. Over {clash} the note briefly rubs as a 9th: hold exactly this tension. Then reverse it: hold one chord and sing scales above it."},"sec3After":"<strong>Drill 6, the phone recording:</strong> Record 20 seconds of your loop. When you listen back, swallowed beats and late entries stand out at once.","sec4Tag":"4. Instrument Tips & Common Traps","sec4Chip":"Guitar, Piano & Voice","sec4Title":"What Matters on Each Instrument","swingTitle":"Guitar: your forearm is a pendulum","swingAria":"Strumming pattern","swingAll":"Every strum sounds","swingGaps":"With gaps","swingStage":"The forearm swings eight even eighth notes down and up. Sounding: {hits}","swingCaption":"The arm always swings in the same grid, <em>down, up, down, up</em>, even during vocal rests and syncopations. For a gap it does not stop, it simply misses the strings.","layerTitle":"Piano: layer by layer","layerAria":"Layer","layerOptions":["1 Left hand","2 Add triads","3 Add eighths"],"laneRight":"Right hand","laneLeft":"Left hand","layerStage":["Two bars: voice and left hand with the root on each beat 1","Two bars: with calm right-hand triads on beats 1 and 3","Two bars: the right hand plays eighth notes as broken chords"],"layerCaptions":["Start with the left hand only: root on beat 1 while you sing.","Then add calm right-hand triads on beats 1 and 3.","Eighth-note patterns and counterlines come last."],"keyTitle":"The right key for your voice","keyAria":"Key","keyOriginal":"Original","keyDown":"2 semitones lower","keyZone":"comfortable range","keyStage":"Melody {notes} against the comfortable range. Above it: {out}","keyNone":"none","keyCaptionOriginal":"The highest note sticks out of the comfortable range. If you struggle for high notes, your hands quickly fall apart too.","keyCaptionDown":"All notes sit comfortably and the distances stay the same. Transposing by ±2 semitones or using a <strong>capo</strong> is often enough. A capo raises your chord shapes. To go lower, play the shapes of a lower key.","sec4Breath":"<strong>Plan your breaths:</strong> People often stumble not <em>within</em> a line but before the next one. Plan a quarter-note breath there on purpose, as in the picture with the five steps. The instrument keeps playing.","sec4Tip":"<strong>Lauscher tip:</strong> In <strong>Solfège</strong> and <strong>Melodies</strong>, sing the note out loud before you tap. That way ear, voice and hand work together."};
const ARRANGING_REFERENCE_COPY_UR = {"sec1Tag":"1. What Is Arranging?","sec1Chip":"Sketch → Full Score","sec1Title":"One Song, Many Outfits","sec1Lead":"The <strong>composition</strong> provides melody, chords and lyrics. The <strong>arrangement</strong> decides: <em>who plays what, when, in which octave, with which rhythm, how loud and in which tone color?</em> Melody and chords are the same in all four examples:","styleAria":"Arrangement","styleOptions":{"ballad":"Ballad","funk":"Funk","choir":"Choir","orchestra":"Orchestra"},"parts":{"voice":"Vocals","piano":"Piano","guitar":"Guitar","brass":"Brass","bass":"Bass","drums":"Drums","strings":"Strings","soprano":"Soprano","alto":"Alto","tenor":"Tenor","choirBass":"Bass","violins":"Violins","lowStrings":"Cellos and double basses","timpani":"Timpani"},"styleStage":"Time grid with the tracks {parts}. The melody is the same in every arrangement","styleCaptions":{"ballad":"Just a voice and calm broken chords on the piano: <strong>close and fragile</strong>. A fingerpicked guitar works in a similar way.","funk":"Short notes with plenty of air in between. The horns add tight accents (<em>brass stabs</em>): <strong>driving and punchy</strong>.","choir":"Four voices without instruments. The soprano carries the melody, alto and tenor fill the middle, the bass sings the roots.","orchestra":"Sustained strings create <strong>width</strong>, the brass carries the harmony, the timpani mark beginning and end."},"sec1After":"Arranging also means <strong>tailoring</strong>: for school band, string quartet, choir, big band, orchestra or solo guitar, matched to the ranges and strengths of the players.","sec2Tag":"2. Form & Dramatic Arc","sec2Chip":"Adding and Removing Layers","sec2Title":"Why Not Everyone Plays All the Time","sec2Lead":"If everyone plays from start to finish, the ear soon has enough. Good arrangements add layers and take them away again. That way verse 2 and the last chorus can still surprise.","formAria":"Course of the song","formFlat":"Everyone, always","formArc":"With layers","formSections":["Intro","Verse","Chorus","Verse","Chorus","Bridge","Chorus"],"formStage":"Course of the song with six tracks. Playing at the same time: {counts}","formCaptionFlat":"Every section is equally dense. Without the labels you could hardly spot the chorus.","formCaptionArc":"The intro starts small and the chorus grows. Verse 2 keeps only vocals, bass and drums. After the quiet bridge the last chorus feels biggest.","sec2After":"The “glue” between sections comes from pickup notes, drum fills, bass walk-ups, build-ups (<em>crescendos, swells</em>) and sudden stops (<em>breaks</em>). Many songs add a <em>pre-chorus</em> before the chorus to build tension.","sec3Tag":"3. The 4-Layer Framework","sec3Chip":"Musical Roles","sec3Title":"Four Jobs, Clearly Assigned","sec3Lead":"We can consciously follow at most <strong>2 to 3 layers</strong> at once. That is why pop productions, jazz combos and orchestras usually divide their instruments into four jobs. Build them up one by one:","layerAria":"Layer","layerOptions":["1 Lead","2 Foundation","3 Pad","4 Fill"],"layerLanes":{"fill":"Fill (piano)","lead":"Lead (vocals)","pad":"Pad (strings)","bass":"Foundation (bass)","drums":"Foundation (drums)"},"layerStage":"Two bars, sounding: {parts}","layerCaptions":["<strong>Lead, the foreground.</strong> Vocals or a solo instrument carry melody and emotion. Everything else serves this line.","<strong>Foundation.</strong> Bass and drums provide floor and groove. The lowest note shapes how we hear the whole chord above it. Depending on the band, the bass job goes to double bass, tuba or the pianist’s left hand.","<strong>Harmonic pad.</strong> Strings, choir, organ or synth pads fill the middle range with warmth. Chords played rhythmically on guitar or piano are called <em>comping</em>.","<strong>Countermelody, fills and “ear candy”.</strong> Small answers or high sparkles. They almost always sit where the lead takes a breath."],"sec4Tag":"4. Register & Voicings","sec4Chip":"Clarity vs. Mud","sec4Title":"Wide Down Low, Close Up High","sec4Lead":"When two notes sit too close together, the ear no longer separates them cleanly: they fall into the same <strong>critical band</strong>. Down low this zone is much wider than up high.","registerAria":"Chord","registerMuddy":"Tight in the bass","registerOpen":"Wide down low","registerStage":"Notes {notes} with the width of their critical band. Neighboring pairs that are too close: {n}","registerLow":"low","registerHigh":"high","registerCaptionMuddy":"Each strip shows how far a note reaches into its surroundings. Thirds in the bass sit right inside their neighbor’s zone: the chord sounds <strong>dull and boomy</strong> (<em>low-interval limit</em>).","registerCaptionOpen":"Below {c} use only root, octave and fifth. Third, seventh and color tones (9, 11, 13) go into the middle and high range: the chord sounds <strong>clear</strong>.","dropTitle":"Close and open voicing: drop 2","dropAria":"Voicing","dropClose":"Close voicing","dropOpen":"Drop 2","dropCaptionClose":"All four notes of Cmaj7 lie within one octave: compact and dense.","dropCaptionOpen":"The second-highest note drops down an octave. The chord opens up, wide, warm and transparent. Popular for horns, strings and choir.","sec4After":"<strong>The most common beginner mistake:</strong> piano, guitar and strings all play full chords in the same middle octave and mask the voice. Spread them across different ranges or split the rhythm: the strings hold whole notes while the guitar adds short sixteenths.","sec5Tag":"5. Dynamics & Dialogue","sec5Chip":"Call & Response • The Drop","sec5Title":"Four Ways to Keep a Song Alive","dialogAria":"Technique","dialogOptions":{"call":"Call & response","counter":"Contrary motion","drop":"Stripping back","wide":"Opening up"},"dialogLanes":{"answer":"Response (guitar)","main":"Main melody","counter":"Countermelody (strings)","span":"All parts by pitch","octave":"Octave higher"},"dialogHeads":{"band":"Full band","drop":"Drop","verse":"Verse","chorus":"Chorus"},"dialogStage":{"call":"Two bars: the vocals sing for two beats at a time and the guitar plays in their rests","counter":"The main melody rises in four steps while the countermelody falls","drop":"Three bars: first everyone, then only vocals and bass, then everyone again","wide":"In the chorus the bass is an octave lower and an extra part is an octave higher"},"dialogCaptions":{"call":"<strong>Call & response:</strong> When the vocals rest for two beats, a short motif answers right there. The instruments hold a conversation instead of competing.","counter":"<strong>Countermelody:</strong> When the main melody rises, the second part falls. Or it holds calm notes while the melody leaps. Both stay audible.","drop":"<strong>Power through subtraction:</strong> If suddenly only bass and vocals remain before the last chorus or at the start of verse 2, the next full entry hits all the harder.","wide":"<strong>Opening the register:</strong> In the chorus the bass goes down an octave, and a high octave part or bright cymbal joins on top. The sound widens in both directions."},"sec6Tag":"6. Reharmonization & Checklist","sec6Chip":"New Light on Same Notes","sec6Title":"Same Melody, New Chords","sec6Lead":"In <strong>reharmonization</strong> the melody stays the same note for note and only the chords underneath change. This changes the job of every melody note:","reharmAria":"Chords under the melody","reharmPlain":"Plain","reharmNew":"Reharmonized","reharmMelody":"Melody","reharmChords":"Chords","reharmStage":"Melody notes and their job in the chord: {steps}","reharmStep":"{note} is {degree} of {chord}","reharmCaptionPlain":"Every melody note is the third, fifth or root of a simple triad (<span dir=\"ltr\">I–V–I</span>): clear and familiar.","reharmCaptionNew":"Now {first} is the major seventh of a warm Fmaj7 (<span dir=\"ltr\">IVmaj7</span>), {second} the sixth of a wistful Fm6 (<span dir=\"ltr\">iv6</span>) and {third} the minor third of Am9 (<span dir=\"ltr\">vi9</span>).","checkTitle":"Five Questions for Your Arrangement","checks":["<strong>Who has the floor right now?</strong> At most one element is in the spotlight.","<strong>Where are the breaths?</strong> Fills and countermelodies belong in the rests of the main melody.","<strong>Is the low end clean?</strong> Below {c} only root, fifth and octave.","<strong>Can you hear the chorus at once?</strong> Use contrasts in register, rhythm and number of instruments.","<strong>Would you miss this track?</strong> Mute it. If you don’t, give it a clear job or leave it out."],"sec6JumpEnsembles":"To Ensembles & Orchestras →","sec6JumpCadences":"To Cadences & Harmony →","sec6JumpPhysics":"To Physics & Overtones →"};
const SOLFEGE_STEPS_UR = [{"syllable":"Do","degree":"پہلا درجہ (ٹانک کی جڑ • سرگم: سا)","semitones":0,"resolvePath":[0],"resolveDesc":"پہلے ہی گھر یعنی ٹانک پر مطمئن (Do استحکام کی تصدیق کے لیے دہرایا جاتا ہے)","color":"sage","character":"چٹان جیسا مضبوط، پُرسکون، گھر واپسی","desc":"باقی تمام سُر اپنا تناؤ صرف Do (یعنی سرگم کے ‹سا›) کے ساتھ رشتے سے حاصل کرتے ہیں۔ جب دھن Do پر رکتی ہے تو کان سکون کی سانس لیتا ہے۔"},{"syllable":"Re","degree":"دوسرا درجہ (سپرٹانک • سرگم: شدھ رے)","semitones":2,"resolvePath":[2,0],"resolveDesc":"نیچے ٹانک پر حل ہوتا ہے: Re → Do","color":"peach","character":"معلق، متجسس، حرکت میں","desc":"Re، Do اور Mi کے درمیان آرام سے بیٹھتا ہے۔ Re پر جملہ ختم کرنا سوالیہ اور کھلا لگتا ہے — یہ فطری طور پر ایک قدم نیچے Do میں ڈھلنا چاہتا ہے۔"},{"syllable":"Mi","degree":"تیسرا درجہ (میجر تھرڈ • سرگم: شدھ گا)","semitones":4,"resolvePath":[4,2,0],"resolveDesc":"نرمی سے اسکیل کے نیچے اترتا ہے: Mi → Re → Do","color":"sage","character":"گرم، روشن، تسلی بخش، مستحکم","desc":"Mi کلید کے میجر کردار کا تعین کرتا ہے۔ گھر واپسی پر یہ Re سے گزرتا ہوا پُرسکون طریقے سے ٹانک Do پر اتر آتا ہے۔"},{"syllable":"Fa","degree":"چوتھا درجہ (سب ڈومیننٹ • سرگم: شدھ ما)","semitones":5,"resolvePath":[5,4,2,0],"resolveDesc":"نیچے ٹانک پر حل ہوتا ہے: Fa → Mi → Re → Do","color":"peach","character":"بوجھل، سنجیدہ، نیچے کھنچتا ہوا","desc":"Fa، Mi سے صرف ایک سیمی ٹون اوپر ہوتا ہے! یہی قریبی کشش اسے فوراً نیچے Mi اور پھر Re سے Do تک کھینچ لاتی ہے۔"},{"syllable":"Sol","degree":"پانچواں درجہ (ڈومیننٹ • سرگم: پا)","semitones":7,"resolvePath":[7,9,11,12],"resolveDesc":"اوپر والے ٹانک کی طرف چڑھتا ہے: Sol → La → Ti → Do","color":"sage","character":"چمکدار، کھلا، طاقتور، دوسرا ستون","desc":"Sol (سرگم کا ‹پا›) سے اوپر کا حصہ آکٹیو کے بالائی Do کی جانب چڑھتا ہے (Sol → La → Ti → Do)۔"},{"syllable":"La","degree":"چھٹا درجہ (متوازی مائنر جڑ • سرگم: شدھ دھا)","semitones":9,"resolvePath":[9,11,12],"resolveDesc":"اوپر والے ٹانک تک چڑھتا ہے: La → Ti → Do","color":"lilac","character":"غنائی، نرم، ذرا سا میٹھا اور اداس","desc":"La متوازی مائنر کلید کی جڑ بھی ہے۔ میجر سیاق میں سنتے وقت La لیڈنگ ٹون Ti کے راستے روشن اوپری Do تک جاتا ہے۔"},{"syllable":"Ti","degree":"ساتواں درجہ (لیڈنگ ٹون • سرگم: شدھ نی)","semitones":11,"resolvePath":[11,12],"resolveDesc":"اوپر سیدھا لیڈنگ ٹون حل: Ti → Do","color":"peach","character":"مقناطیسی، بے تاب، اوپر جانے کو تڑپتا","desc":"Ti اوپری Do سے صرف ایک سیمی ٹون نیچے جھکا ہوتا ہے۔ اسکیل میں کسی دوسرے سُر کو Do تک پہنچنے کی اتنی شدید تڑپ نہیں ہوتی!"}];
const SOLFEGE_STEPS_MINOR_UR = [{"syllable":"Do","degree":"پہلا درجہ (ٹانک)","semitones":0,"resolvePath":[0],"resolveDesc":"پہلے ہی مائنر ٹانک پر ٹھہرا ہوا ہے (استحکام کی تصدیق کے لیے Do دوبارہ بجتا ہے)","color":"sage","character":"سنجیدہ گھر، گہرا ٹھہراؤ","desc":"مائنر میں بھی Do وہ بنیادی سُر رہتا ہے جس پر سب کچھ لوٹتا ہے۔ مائنر کورڈ Do – Me – Sol اس گھر کو میجر کے مقابلے میں زیادہ گہرا اور سنجیدہ رنگ دیتا ہے۔"},{"syllable":"Re","degree":"دوسرا درجہ","semitones":2,"resolvePath":[2,0],"resolveDesc":"ٹانک کی طرف نیچے حل: Re → Do","color":"peach","character":"بے چین، تلاش کرتا، آہ کی طرح","desc":"Re، Do سے ایک پورا سُر اوپر ہے۔ چونکہ اس کے فوراً اوپر نیچا Me آتا ہے، مائنر میں Re زیادہ تنگ اور بے چین لگتا ہے – یہ واپس Do میں اتر جاتا ہے۔"},{"syllable":"Me","degree":"♭تیسرا درجہ (چھوٹی تیسری)","semitones":3,"resolvePath":[3,2,0],"resolveDesc":"اسکیل کے ساتھ نیچے: Me → Re → Do","color":"lilac","character":"اداس، گرم مگر گہرا، سوچ میں ڈوبا","desc":"Me وہ چھوٹی تیسری ہے جو ٹون کو مائنر بناتی ہے – میجر کے Mi سے ٹھیک آدھا سُر نیچے۔ یہ ایک سُر پوری آواز کو اداس یا فکرمند رنگ دیتا ہے۔"},{"syllable":"Fa","degree":"چوتھا درجہ (سب ڈومیننٹ)","semitones":5,"resolvePath":[5,3,2,0],"resolveDesc":"ٹانک کی طرف نیچے حل: Fa → Me → Re → Do","color":"peach","character":"بھاری، فریادی، نیچے کی طرف کھنچاؤ","desc":"مائنر میں Fa، Me سے ایک پورا سُر اوپر ہے۔ یہ مائنر سب ڈومیننٹ (iv) اٹھاتا ہے اور Me اور Re سے ہوتا ہوا واپس Do پر اترتا ہے۔"},{"syllable":"Sol","degree":"پانچواں درجہ (ڈومیننٹ)","semitones":7,"resolvePath":[7,8,10,12],"resolveDesc":"اوپری ٹانک کی طرف چڑھاؤ: Sol → Le → Te → Do","color":"sage","character":"مستحکم، کھلا، دوسرا سہارا","desc":"پانچواں سُر میجر اور مائنر میں ایک جیسا ہے۔ Sol سے لکیر مائنر اسکیل کے اوپری حصے سے ہوتی ہوئی اونچے Do تک چڑھتی ہے۔"},{"syllable":"Le","degree":"♭چھٹا درجہ (چھوٹی چھٹی)","semitones":8,"resolvePath":[8,10,12],"resolveDesc":"اوپری ٹانک کی طرف چڑھاؤ: Le → Te → Do","color":"lilac","character":"حسرت بھرا، دردناک، ڈرامائی","desc":"Le، Sol سے صرف آدھا سُر اوپر ہے، اس لیے یہ زور سے واپس نیچے کھینچتا ہے (Le → Sol) – فریادی مائنر دھنوں کی پہچان۔ یہاں آپ Te سے ہوتا ہوا اونچے Do تک کا راستہ سنتے ہیں۔"},{"syllable":"Te","degree":"♭ساتواں درجہ (چھوٹی ساتویں)","semitones":10,"resolvePath":[10,12],"resolveDesc":"اوپری ٹانک کی طرف اوپر حل: Te → Do","color":"peach","character":"نرم، موڈل، لیڈنگ ٹون کے دباؤ کے بغیر","desc":"Te اونچے Do سے ایک پورا سُر نیچے ہے، اس لیے یہ میجر کے Ti سے کہیں کم دھکیلتا ہے۔ مضبوط اختتام کے لیے ہارمونک مائنر اسے دوبارہ Ti بنا دیتا ہے – یہ آپ کیڈنس کے میجر V کورڈ میں سنتے ہیں۔"}];
const KNOWLEDGE_ARTICLES_UR = [{"id":"art-why-ear-training","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 8.5a6 6 0 1 1 11.4 2.5c-.6 1.3-1.4 1.9-1.9 3.1-.4 1-.5 2.4-1.7 3.2A2.5 2.5 0 0 1 10 15\"/><path d=\"M10.5 8.5a2.2 2.2 0 0 1 4 1.2c0 .9-.6 1.4-1 2.2\"/><path d=\"M19.5 6.5a8 8 0 0 1 0 7\"/></svg>","badgeClass":"badge-sage","title":"کان کی تربیت کیوں ضروری ہے؟","subtitle":"تربیت یافتہ سماعت کیا دروازے کھولتی ہے، یہ کس کے لیے ہے اور آغاز کیسے کریں","tag":"بنیاد اور ترغیب","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">کان کی تربیت کیوں؟</span>
        <h2>آپ کے تخیل اور آپ کی موسیقی کے درمیان پل</h2>
        <p class="article-lead">
          آپ نے یہ ضرور محسوس کیا ہوگا: دماغ میں ایک خوبصورت دھن گونجتی ہے یا آپ کوئی پسندیدہ گانا سن رہے ہیں، مگر ساز پر صحیح سُر ڈھونڈنے میں الجھن ہوتی ہے۔ <strong>کان کی تربیت</strong> ان دونوں دنیاؤں کو جوڑ دیتی ہے تاکہ نمونے، ہارمونی اور تال آواز سنتے ہی سمجھ آ جائیں۔
        </p>

        <h3>کان کی تربیت آپ کو کون سی عملی صلاحیتیں دیتی ہے؟</h3>
        <ul class="article-steps-list">
          <li><strong>گانے اور دھنیں تیزی سے کان سے نکالنا:</strong> اندھا دھند ہر نوٹ ڈھونڈنے کے بجائے آپ فوراً چھلانگ پہچان لیتے ہیں (<em>«یہ اوپر پرفیکٹ ففتھ ہے!»</em>) اور جانے پہچانے سلسلے (<em>«یہ I–V–vi–IV ہے!»</em>)۔</li>
          <li><strong>آزادانہ بجانا، امپرووائزیشن اور کمپوزنگ:</strong> جب آپ سب ڈومیننٹ، لیڈنگ ٹون یا سنکوپیشن کا مزاج محسوس کر لیتے ہیں تو جیم سیشن اور دھن سازی خود بخود بہنے لگتی ہے۔</li>
          <li><strong>بہتر سُر (Intonation) اور بینڈ/کورس ہم آہنگی:</strong> آپ فوری جان لیتے ہیں کہ کب سُر عین مل رہا ہے، دو آوازیں کیسے جڑتی ہیں اور بینڈ میں گروو کہاں بیٹھتا ہے۔</li>
          <li><strong>کاغذ کی تحریر کو ذہن میں سننا:</strong> نوٹس محض سیاہی نہیں رہتے — آپ کنجی دبانے سے پہلے ہی اگلی آواز اندر سن لیتے ہیں۔</li>
        </ul>

        <h3>اس تربیت سے کون فائدہ اٹھاتا ہے؟</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>ابتدائی اور متجسس سامعین (8+ سال)</h5>
            <p>اس کے لیے برسوں کی باقاعدہ کلاس یا رواں نوٹ پڑھنے کی شرط نہیں۔ تجسس کے ساتھ سن کر اور موازنہ کر کے پہلے ہی دن سے موسیقی کا حقیقی فہم بنتا ہے۔</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>سازندے اور گلوکار</h5>
            <p>گٹار، پیانو، ہارمونیم، بانسری بجانے والوں یا گلوکاروں کے لیے شاندار جو صرف کاغذ پر انحصار کم کر کے بینڈ اور راگ داری کو گہرائی سے محسوس کرنا چاہتے ہیں۔</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>نغمہ نگار، بیٹ میکرز اور پروڈیوسرز</h5>
            <p>DAW میں کورڈ لوپس، باس لائن، ڈرم گرووز اور کِک/اسنیئر کے فریکوئنسی توازن کو پہچاننے کی رفتار کئی گنا بڑھا دیتا ہے۔</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>ماہر موسیقار اور امتحان کی تیاری</h5>
            <p>ٹرائی ٹون متبادل، تمام کرومیٹک انٹرولز، طاق تال، باریک پنک نوائز EQ بینڈز اور سولفیج میں بدلتی کلیدوں تک مشق کریں۔</p>
          </div>
        </div>

        <h3>سب سے بڑا بھرم: کیا «Perfect Pitch» ضروری ہے؟</h3>
        <p>
          <strong>بالکل نہیں!</strong> بغیر کسی حوالے کے اکیلے نوٹ کا نام بتا دینا (Absolute/Perfect Pitch) نایاب ہے اور عملی موسیقی میں شاذ ہی درکار ہوتا ہے۔ تمام حقیقی موسیقی <strong>نسبتی سماعت (Relative Pitch)</strong> پر چلتی ہے: یعنی سُر اور کورڈز <em>ایک دوسرے کے مقابلے میں</em> کیسا رشتہ رکھتے ہیں۔
        </p>

        <div class="article-highlight-box">
          <h4>فوری ثبوت: آپ کا کان پہلے سے سیاق سمجھتا ہے</h4>
          <p>چاہے کلید C میجر ہو یا F میجر، جیسے ہی کلید قائم ہوتی ہے، آپ کا کان خود بخود ڈومیننٹ (<strong>V</strong>) کی تڑپ اور ٹانک (<strong>I</strong>) پر گھر لوٹنے کا سکون محسوس کر لیتا ہے:</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ مستند کیڈنس سنیں (I – IV – V7 – I)</button>
        </div>

        <h3>مستقل بہتری کا طریقہ (10 منٹ کی عادت)</h3>
        <ul class="article-steps-list">
          <li><strong>مختصر اور باقاعدہ مشق بہتر ہے:</strong> ہفتے میں چار بار 5 سے 10 منٹ کی توجہ اتوار کی دو گھنٹے کی تھکا دینے والی مشق سے کہیں بہتر ہے۔</li>
          <li><strong>جسم کو شامل کریں:</strong> مطلوبہ سُر ہلکے سے گنگنائیں، پاؤں سے نبض تھپتھپائیں اور غلطی کے بعد <strong>آپ کا انتخاب</strong> اور <strong>مطلوب</strong> کا موازنہ کریں۔</li>
          <li><strong>دباؤ کے بجائے تجسس:</strong> ہر غلط اندازہ اتنا ہی سکھاتا ہے جتنا صحیح جواب — آمنے سامنے موازنہ ہی کان کے عصبی راستے بناتا ہے۔</li>
        </ul>
      </div>
    `},{"id":"art-talking-about-music","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z\"/><path d=\"M9.5 10v3\"/><path d=\"M12.5 8.5v6\"/><path d=\"M15.5 10.5v2\"/></svg>","badgeClass":"badge-peach","title":"ہم موسیقی کے بارے میں بات کیسے کریں؟","subtitle":"بغیر تھیوری کے بھی احساسات، منظر اور تاثرات صاف لفظوں میں بانٹنا","tag":"سماعت اور گفتگو","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">تاثر اور اظہار</span>
        <h2>بغیر نوٹس، کورڈز یا اصطلاحات کے موسیقی پر گفتگو</h2>
        <p class="article-lead">
          کوئی دھن آپ کو گہرائی تک چھو لیتی ہے، بے چین کرتی ہے یا آنکھوں کے سامنے ایک منظر بنا دیتی ہے — مگر جب کوئی پوچھتا ہے، <em>«تو کیسا لگا؟»</em> تو منہ سے صرف <em>«بس اچھا تھا»</em> یا <em>«میرا انداز نہیں»</em> نکلتا ہے۔ موسیقی کے تجربے کو لفظوں میں ڈھالنا کیوں مشکل لگتا ہے — اور اسے آسان کیسے بنائیں؟
        </p>

        <p>
          بہت سے لوگ جھجکتے ہیں کیونکہ انہیں لگتا ہے بات کرنے کے لیے نوٹس کے نام یا تھیوری آنا ضروری ہے۔ بالکل نہیں۔ دوستوں سے محفل ہو، موسیقی کا سبق ہو یا ریہرسل، اچھی گفتگو کو شاذ ہی تکنیکی <strong>کیوں</strong> کی ضرورت ہوتی ہے۔ اصل اہمیت <strong>کیا</strong> کی ہے: آپ کے کان تک کیا پہنچا؟ جسم میں کیا تبدیلی آئی؟ آواز شروع سے آخر تک کیسے بدلی؟
        </p>

        <div class="k-song-ref">
          <strong>یاد رکھنے کی بات:</strong> بڑے کنڈکٹرز، فلمی کمپوزرز اور اسٹوڈیو انجینئرز بھی روزانہ <em>حسی منظرکشی اور روزمرہ استعاروں</em> پر انحصار کرتے ہیں۔ یہ کہنا کہ <em>«شروع میں گھنا کہرا سا لگتا ہے، پھر بیچ میں اچانک کھڑکی کھلتی ہے»</em> خشک اصطلاحات سے کہیں زیادہ واضح ہوتا ہے۔
        </div>

        <h3>1. سنہری اصول: فیصلے سے تاثر کی طرف</h3>
        <p>
          یکطرفہ فتوے جیسے <em>«بورنگ»</em>، <em>«عجیب»</em> یا <em>«زبردست»</em> گفتگو ختم کر دیتے ہیں کیونکہ وہ یہ نہیں بتاتے کہ آپ نے دراصل کیا محسوس کیا۔ جبکہ اپنا <strong>تاثر</strong> بانٹنا دروازہ کھولتا ہے۔ یہ سادہ 3 قدمی طریقہ ہر جگہ کام آتا ہے:
        </p>
        <ul class="article-steps-list">
          <li><strong>ٹکڑے میں کس جگہ؟</strong> وقت کا نشان لگائیں: <em>«بالکل شروع میں»</em>، <em>«جب بیچ میں آواز بڑھتی ہے»</em>، یا <em>«آخری موڑ پر۔»</em></li>
          <li><strong>وہاں مجھ پر کیا گزرتی ہے؟</strong> اپنی ذات سے بات کریں: <em>«مجھے یوں لگتا ہے…»</em>، <em>«میرے کان میں…»</em>، <em>«وہاں ایک کھنچاؤ محسوس ہوتا ہے…»</em></li>
          <li><strong>کون سا روزمرہ منظر ملتا جلتا ہے؟</strong> روشنی، خلا، لمس یا حرکت کے سادہ لفظ لیں: <em>«تنگ»</em>، <em>«گرم»</em>، <em>«تیز دوڑتا»</em>، <em>«جیسے گہری سانس خارج ہوئی ہو۔»</em></li>
        </ul>

        <h3>2. سننے کی چھ روزمرہ جہتیں</h3>
        <p>
          آپ کو ضخیم لغت کی ضرورت نہیں۔ سنتے وقت محسوس ہونے والا تقریباً ہر تجربہ ان چھ حسی خانوں میں بخوبی سما جاتا ہے:
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>A. موڈ اور جذباتی رنگت</h5>
            <p>محض «خوش یا اداس» سے آگے دیکھیں: کیا یہ <em>تسلی بخش، حسرت بھرا، تڑپ، شریر، بے چین، نازک، پروقار، میٹھا اور اداس</em> لگتا ہے؟ ملے جلے جذبات بتانا کمال کام کرتا ہے: <em>«اوپر سے روشن، مگر اندر سے تھکا ہوا۔»</em></p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>B. خلا، قربت اور گھنا پن</h5>
            <p>لمحہ کتنا بھرا بھرا یا کھلا لگتا ہے؟ مفید تضادات: <em>تنگ، گھنا، بوجھل، بھیڑ بھرا</em> بمقابلہ <em>کشادہ، ہوا دار، شفاف، ہلکا</em> — یا <em>بالکل کان کے قریب سرگوشی</em> بمقابلہ <em>وسیع ہال کی دور گونج</em>۔</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>C. رنگ، حرارت اور بناوٹ</h5>
            <p>آواز کو چھونے یا دیکھنے کا تصور کریں: کیا یہ <em>گرم، سنہری، مخملی، دھوئیں دار، ملائم</em> ہے — یا <em>ٹھنڈی، شیشے جیسی، چاندی سی چمکدار، تیز، نوکیلی، کھردری، دھاتی</em>؟ وزن بھی اہم ہے: <em>پتھر کی طرح بھاری</em> یا <em>پَر جیسا ہلکا</em>۔</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>D. حرکت، توانائی اور کھنچاؤ</h5>
            <p>دیکھیں جسم کیسے ردِعمل دینا چاہتا ہے: <em>آگے بڑھنا، اچھلنا، گھسیٹنا، جھولنا، گول گھومنا، سانس پھولنا، آرام سے پیچھے رہنا</em>۔ پوچھیں: <em>کیا یہ مجھے دھکیلتا ہے، جھلاتا ہے یا وقت روک دیتا ہے؟</em></p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>E. کہانی کا موڑ، تناؤ اور سانس</h5>
            <p>موسیقی ایک چھوٹی کہانی بناتی ہے: <em>رفتار پکڑنا، انتظار، نازک موڑ، اچانک رہائی، پیچھے ہٹنا، ادھورا سوال، گھر لوٹنا</em>۔ جملے جیسے <em>«وہاں میرا سانس رک سا جاتا ہے»</em> ہمیشہ اثر کرتے ہیں۔</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>F. آوازیں آپس میں کیسے بات کرتی ہیں</h5>
            <p>سازوں کے نام جانے بغیر کردار بتائیں: <em>«ایک آواز آگے آ کر بولتی ہے جبکہ باقی نرم گدّا بناتی ہیں»</em>، <em>«جیسے ایک دوسرے کو گیند اچھال رہے ہوں»</em>، یا <em>«یکجا دیوار کی طرح آگے بڑھتی ہیں۔»</em></p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>آواز کی جانچ: متضاد الفاظ براہِ راست سنیں</h4>
          <p>دس سیکنڈ کے لیے تھیوری بھول جائیں — بس دیکھیں ہر جوڑے میں کون سا <strong>روزمرہ احساس</strong> ابھرتا ہے:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-dense">▶ گھنا اور بھرا ہوا</button>
            <button class="btn-tool" data-play-custom="talk-open">▶ کشادہ اور ہوا دار</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-warm">▶ گرم اور نرم گداز</button>
            <button class="btn-tool" data-play-custom="talk-sharp">▶ چمکدار اور نوکیلا</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-drive">▶ آگے بڑھاتا ہوا</button>
            <button class="btn-tool" data-play-custom="talk-float">▶ تیرتا اور ساکت</button>
          </div>
        </div>

        <h3>3. گفتگو کو کیا چیز آگے بڑھاتی ہے — اور کیا روکتی ہے</h3>
        <p>
          کچھ عادتیں خاموشی سے موسیقی پر گفتگو روک دیتی ہیں یا غلط فہمی پیدا کرتی ہیں — خاص طور پر مختلف تجربے رکھنے والے سامعین کے درمیان۔
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>غیر مفید اور رکاوٹ ڈالنے والا</h5>
            <p><strong>خالی پاس/فیل لیبلز:</strong> «اچھا / برا / سستا / پیشہ ورانہ / بے سُرا۔» یہ فیصلہ سنا دیتے ہیں مگر دوسرے سمجھ نہیں پاتے آپ نے کیا سنا۔</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>واضح اور کھلا انداز</h5>
            <p><strong>تبدیلی بیان کریں:</strong> «نرم آغاز نے فوراً متوجہ کر لیا، مگر درمیان میں مجھے یہ ذرا تیز اور آنکھوں میں چبھتا محسوس ہوا۔»</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>اندازے سے تکنیکی الفاظ</h5>
            <p>«غلط»، «بے تال»، «کلپنگ» یا «بہت ڈائنامک» کہنا جب آپ کا مطلب دراصل «سخت رگڑ لگتی ہے» یا «گرمائش کم ہے» ہو — ماہرین ان الفاظ سے مخصوص تکنیکی معنی لیتے ہیں۔</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>سچی روزمرہ منظرکشی</h5>
            <p>فطری رہیں: «مجھے مشکل لفظ تو نہیں آتا، مگر وہاں دو کنارے آپس میں رگڑتے لگتے ہیں اور پھر نرم پڑ جاتے ہیں۔»</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>ذاتی حملے اور ٹھپے لگانا</h5>
            <p>«بالکل بے حس» یا «لفٹ میوزک / سستا کمرشل لگتا ہے۔» لوگوں یا صنفوں پر ٹھپے لگانے سے تجسس فوراً مر جاتا ہے۔</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>بناوٹ اور تضاد بتائیں</h5>
            <p>«میرے لیے یہ حصہ اتنا ہموار بہتا ہے کہ دل چاہتا ہے کہیں کوئی چھوٹا سا سرپرائز یا کھردرا موڑ آئے۔»</p>
          </div>
        </div>

        <h3>4. جملوں کا مترجم: «بس یوں ہی…» سے روشن وضاحت تک</h3>
        <p>
          اکثر مبہم خیال کو واضح تصویر میں بدلنے کے لیے صرف ایک ٹھوس تشبیہ کافی ہوتی ہے:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>اس کے بجائے: «کچھ عجیب / اکھڑا سا لگتا ہے۔»</strong>
              <span>آزمائیں: «وہاں کچھ بے آرامی سے رگڑ رہا ہے — جیسے لمحہ بھر توازن ہلا ہو۔»</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>اس کے بجائے: «بہت بورنگ ہے۔»</strong>
              <span>آزمائیں: «یہ دیر تک ایک ہی جذباتی کمرے میں ٹھہرا رہتا ہے؛ میں کسی چنگاری یا موڑ کا منتظر ہوں۔»</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>اس کے بجائے: «بس زبردست!»</strong>
              <span>آزمائیں: «یہ تبدیلی اتنی کشادہ کھلتی ہے گویا تازہ ہوا میں باہر قدم رکھا ہو۔»</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>اس کے بجائے: «پتا نہیں کیوں بہت تیز لگتا ہے۔»</strong>
              <span>آزمائیں: «مجھے چیزیں ایک دوسرے پر چڑھتی لگتی ہیں — چاہے بیٹ ایک سی ہو پھر بھی جلدبازی محسوس ہوتی ہے۔»</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>اس کے بجائے: «بہت شور / چبھتا ہے!»</strong>
              <span>آزمائیں: «تیز حصے میں سب کچھ جمع ہو کر کانوں کو چبھنے لگتا ہے۔»</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>اس کے بجائے: «بس اداس موسیقی ہے۔»</strong>
              <span>آزمائیں: «غمناک نہیں — بلکہ خاموش، سوچ بھرا اور پُرسکون، جیسے شام ڈھل رہی ہو۔»</span>
            </div>
          </div>
        </div>

        <h3>5. موقع کے مطابق عملی مشورے</h3>
        <ul class="article-steps-list">
          <li><strong>کنسرٹ کے بعد یا دوستوں کے ساتھ:</strong> <em>«پسند آیا؟»</em> کے بجائے گرمجوشی سے پوچھیں: <em>«کون سا لمحہ یاد رہ گیا؟»</em>، <em>«اس دھن کے ساتھ کیسا موسم یا فلمی منظر جچتا ہے؟»</em>، یا <em>«کہاں اس نے آپ کو پکڑا اور کہاں دھیان بٹا؟»</em></li>
          <li><strong>کورس، بینڈ یا سبق میں:</strong> تبدیلی مانگنے سے پہلے جو اچھا چل رہا ہے اس کی تعریف کریں (<em>«آغاز نہایت پُرسکون ہے — واپسی پر ذرا اور چمک اچھی لگے گی»</em>)۔ اور طالب علم ہوں تو بے جھجک کہیں <em>«مجھے یہاں بھاری/تنگ لگ رہا ہے»</em> — اچھا استاد اسے فوراً درست رہنمائی میں بدل دے گا۔</li>
          <li><strong>جب دو سننے والے بالکل الٹ محسوس کریں:</strong> جہاں آپ کو <em>سکون</em> ملے، کسی اور کو <em>تنہائی</em> سنائی دے سکتی ہے۔ ذاتی یادیں اور مزاج ہمیشہ ہمارے کانوں کے ساتھ سنتے ہیں — یہی ایمانداری موسیقی پر گفتگو کو خوبصورت بناتی ہے۔</li>
        </ul>

        <div class="article-highlight-box">
          <h4>جیبی پرچہ (ہر جگہ 4 آسان سوال)</h4>
          <p>جب الفاظ کم پڑیں تو بس ان چار میں سے <strong>ایک</strong> زاویہ چن لیں:</p>
          <ul class="article-steps-list">
            <li><strong>رنگ اور موڈ:</strong> گرم، نرم اور گہرا — یا روشن، ٹھنڈا اور تیز؟</li>
            <li><strong>خلا:</strong> تنگ اور بالکل قریب — یا کشادہ، کھلا اور ہوا دار؟</li>
            <li><strong>حرکت:</strong> آگے دھکیلتا، جھلاتا، لڑکھڑاتا — یا ساکت تیرتا ہوا؟</li>
            <li><strong>اہم موڑ:</strong> کس ایک لمحے میں پورے ٹکڑے کا احساس پلٹ گیا؟</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-musical-form","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-melody",{size:24}):"","badgeClass":"badge-sage","title":"موسیقی کی ساخت","subtitle":"دو حصوں، تین حصوں، رونڈو اور دُھن کی بدلتی صورتوں کو سن کر پہچانو","tag":"سننا اور سمجھنا","extraCopy":{"sentence":["«Satz» آگے بڑھتا ہے","انھی تین سُروں سے دُھن کی ایک اور بناوٹ بھی شروع ہو سکتی ہے۔ جرمن میں اسے «Satz» اور انگریزی میں «sentence» کہتے ہیں۔ خیال فوراً دہرایا جاتا ہے، اکثر کسی اور اونچائی پر۔ پھر ٹکڑے چھوٹے ہوتے جاتے ہیں اور اختتام کی طرف بڑھتے ہیں۔ پیریڈ سوال کر کے جواب دیتا ہے، جبکہ «Satz» ایک منزل کی طرف چلتا ہے۔","▶ «Satz» سنو"],"strophic":["ہر بند کی ایک ہی دُھن","ہر بند میں نئے بول آتے ہیں، لیکن موسیقی وہی رہتی ہے۔ پہلے بند کے بعد ہی تم ساتھ گا سکتے ہو۔ بہت سے لوک گیت ایسے ہی ہوتے ہیں، اور شوبرٹ کا «Heidenröslein» بھی۔"],"through":["ہر حصے کی نئی دُھن","یہاں ہر حصے کی اپنی موسیقی ہوتی ہے۔ یوں گیت قدم بہ قدم اپنی کہانی کے ساتھ چل سکتا ہے، جیسے شوبرٹ کے «Erlkönig» میں۔ وہاں پیانو کے لگاتار دھڑکتے سُر سب کچھ جوڑے رکھتے ہیں۔ ہر نئے حصے پر غور سے سنو: کیا کوئی جانی پہچانی چیز لوٹتی ہے؟"],"bar":["بار فارم AAB","دو یکساں حصے، جنھیں «Stollen» کہتے ہیں، ایک نئے تیسرے حصے «Abgesang» تک لے جاتے ہیں۔ جرمن منے زنگر اپنے بند اسی طرح بناتے تھے، اور بعد میں بہت سے کورال بھی ایسے ہی بنے، مثلاً «Wachet auf, ruft uns die Stimme»۔ AABA کے برعکس یہاں موسیقی B پر ختم ہوتی ہے۔"],"blues":["بارہ میزان کا بلوز","بلوز کے بہت سے بند بھی AAB پر چلتے ہیں، یہاں چار چار میزان کی تین سطروں میں۔ پہلی سطر دہرائی جاتی ہے، تیسری جواب دیتی ہے۔ نیچے پہلے، چوتھے اور پانچویں درجے کے کورڈ بدلتے ہیں: I، IV اور V۔ ہر سطر کا آغاز سنو۔ دوسری IV سے شروع ہوتی ہے، تیسری V سے۔"],"aaba":["گانے کی ساخت AABA","جاز کے بہت سے اسٹینڈرڈز اسی خاکے پر بنے ہیں، اور بیٹلز کا «Yesterday» بھی۔ دُھن A دو بار آتی ہے تاکہ کانوں میں بس جائے۔ پھر B یعنی برِج کچھ نیا لاتا ہے اور اس کا اختتام ادھورا سا رہتا ہے۔ A کے لوٹنے سے پہلے خود گنگناؤ کہ آگے کیا آنا چاہیے۔ اکثر ہر حصہ آٹھ میزان کا ہوتا ہے۔ یہاں صرف دو میزان ہیں۔"],"verseChorus":"پاپ اور راک گانوں میں عموماً ورس اور کورس باری باری آتے ہیں۔ ہر ورس میں نئے بول ہوتے ہیں، جبکہ کورس انھی بولوں کے ساتھ لوٹتا ہے۔ انٹرو، پری کورس اور برِج ان کے ساتھ کیسے جڑتے ہیں، یہ یہاں پڑھو:","sonataKey":"یہاں پوری موومنٹ چھوٹی شکل میں سنو۔ 1 پہلی دُھن ہے، 2 دوسری دُھن اور تیر ان کے بیچ کا رابطہ ہے۔ 1′ پہلی دُھن کی بدلی ہوئی صورت ہے۔","sonataCompare":"پہلی دُھن کا لمبا سُر سی (C) ہے، یعنی بنیادی سُر۔ تعارف اور واپسی کو ایک کے بعد ایک چلاؤ اور ہر ایک کے آخر میں یہی سُر گنگناؤ۔ تعارف میں دوسری دُھن ایک اور سُر، جی (G)، پر ختم ہوتی ہے۔ واپسی میں تمھیں اپنا سی ایک آکٹیو نیچے پھر مل جاتا ہے۔"},"render":() => renderMusicalFormArticle({
      heading: "شروع کی دُھن کب لوٹتی ہے؟",
      lead: "موسیقی کی ساخت سے پتا چلتا ہے کہ دُھن کے حصے آپس میں کیسے جڑے ہیں۔ شروع کے سُر گنگناؤ اور پھر غور سے سنو۔ کیا چیز جوں کی توں دہرائی جاتی ہے؟ کہاں تھوڑی سی تبدیلی آتی ہے؟ کہاں کچھ بالکل نیا سنائی دیتا ہے؟",
      periodTitle: "موٹیف سے پیریڈ تک",
      period: "موٹیف ایک چھوٹا سا خیال ہے جسے سن کر پہچاننا آسان ہوتا ہے۔ کئی موٹیف مل کر ایک ایسا فقرہ بنا سکتے ہیں جسے تم ایک سانس میں گا سکو۔ اس پیریڈ کے دونوں حصوں کے شروع میں وہی تین سُر سنو۔ پہلا فقرہ سوال کی طرح ادھورا لگتا ہے۔ دوسرا فقرہ زیادہ واضح اختتام کے ساتھ جواب دیتا ہے۔",
      periodPlay: "▶ سوال اور جواب سنو",
      letters: "بڑے حصوں کو حروف سے ظاہر کرتے ہیں۔ پہلا حصہ A ہے۔ وہ جوں کا توں لوٹے تو پھر A لکھو۔ اس کی بدلی ہوئی صورت کو A′ اور نئے حصے کو B کہتے ہیں۔ ان چھوٹی مثالوں میں ہر حصہ دو میزان کا ہے۔",
      binary: ["دو حصوں والی ساخت", "حصہ A دو چھلانگوں میں اوپر جاتا ہے اور پہلے سُر پر واپس آتا ہے۔ حصہ B اونچے سُر سے شروع ہوتا ہے اور تین لمبے سُروں میں نیچے آتا ہے۔ یہاں دُھن B پر ختم ہو جاتی ہے۔"],
      ternary: ["تین حصوں والی ساخت", "آغاز وہی ہے۔ جب B ختم ہونے لگے تو A کے پہلے سُر گنگناؤ۔ اس بار پورا پہلا حصہ لوٹتا ہے اور یوں درمیانی حصے کے دونوں طرف ایک ہی دُھن سنائی دیتی ہے۔"],
      rondo: ["رونڈو", "حصہ A بار بار لوٹتا ہے۔ اس کی ہر واپسی سے پہلے ایک الگ درمیانی حصہ آتا ہے۔ کیا تم ایک ہی نیچے کے سُر کو تیزی سے تین بار سن کر C کو پہچان سکتے ہو؟"],
      variations: ["مرکزی دُھن اور اس کی بدلتی صورتیں", "ہر بدلی ہوئی صورت میں اصل دُھن A پہچانی جا سکتی ہے۔ A′ میں صرف تال بدلتی ہے۔ A″ میں چھلانگوں کے بیچ کچھ سُر شامل ہو جاتے ہیں۔ پہلے اور آخری سُر پر توجہ دو۔"],
      sonataTitle: "سوناٹا کی ساخت",
      sonata: "ایک سوناٹا میں کئی موومنٹ ہو سکتی ہیں۔ سوناٹا فارم ایک موومنٹ کی ساخت کو بیان کرتا ہے۔ سنو کہ جانی پہچانی دُھن کس کلید میں واپس آتی ہے۔",
      stages: [
        ["تعارف", "فرض کرو پہلی دُھن سی میجر میں شروع ہوتی ہے۔ ایک رابطہ ہمیں دوسری دُھن تک لے جاتا ہے جو یہاں جی میجر میں ہے۔"],
        ["توسیع", "ایک چھوٹا سا موٹیف مختلف کلیدوں سے گزرتا ہے۔ شاید تم اسے صرف اس کی تال سے پہچانو۔"],
        ["واپسی", "پہلی دُھن لوٹ آتی ہے۔ اب دوسری دُھن بھی بنیادی کلید سی میجر میں سنائی دیتی ہے۔ آخر میں کوڈا آ سکتا ہے۔"]
      ],
      tipTitle: "سن کر خاکہ بناؤ",
      tip: "اپنا پسندیدہ گانا چنو۔ پہلی بار سنتے ہوئے وقفوں اور واضح اختتام پر نشان لگاؤ۔ دوبارہ سنو اور دیکھو کہ ہر نشان کے بعد کوئی نئی دُھن شروع ہوتی ہے یا نہیں۔ حروف ترتیب سے لکھو۔ اگر اگلے بند میں صرف الفاظ بدلتے ہیں تو حرف بھی وہی رکھو۔",
      more: "دُھن اور گانے کی ساخت"
    })},{"id":"art-music-history","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("nav-knowledge",{size:24}):"","badgeClass":"badge-lilac","title":"موسیقی کی تاریخ اور ادوار","subtitle":"قرونِ وسطیٰ سے آج تک سات ادوار، سننے کی مثالیں اور منتخب فن پارے","tag":"سننا اور سیکھنا","render":() => renderMusicHistoryArticle({
      heading: "تمہیں کتنی آوازیں سنائی دیتی ہیں؟",
      lead: "پہلی دو مثالیں یکے بعد دیگرے سنو۔ دُھن وہی رہتی ہے۔ جب دوسری آواز شامل ہوتی ہے تو کیا بدلتا ہے؟",
      examples: "یہ تاریخیں مغربی فنّی موسیقی کے ادوار کا اندازہ دیتی ہیں۔ مختلف انداز ایک ہی وقت میں بھی رائج رہتے ہیں۔ بٹن دبانے سے اس مضمون کے لیے بنائی گئی مختصر مثالیں سنائی دیں گی۔ نیچے دیے گئے فن پارے الگ سے سننے کے لیے ہیں۔",
      since: "۱۹۴۵ سے",
      listen: "یہ بھی سنو",
      medieval: ["قرونِ وسطیٰ", "ہلڈگارڈ فان بنگن اپنی خانقاہ میں عبادت کے لیے گیت بناتی تھیں۔ بہت سے لوگ مل کر ایک ہی دُھن گائیں تب بھی تمہیں ایک ہی سُریلی لکیر سنائی دیتی ہے۔ اسے یک آوازی کہتے ہیں۔ اسی دور میں کئی الگ دُھنوں کو ایک ساتھ گانے کا رواج بھی بڑھا۔", "ایک دُھن"],
      renaissance: ["نشاۃ ثانیہ", "موسیقی کے نوٹ چھپنے لگے تو دُھنیں دور دور تک پہنچیں۔ ژوسکیں دے پرے کے مذہبی گیتوں میں ایک آواز دوسری کا خیال دہراتی ہے۔ یہاں سنو کہ نیچی آواز کیسے اونچی آواز کے شروع کے سُر دہراتی ہے۔ اسے تقلید کہتے ہیں۔", "دو آوازیں"],
      baroque: ["باروک", "وینس میں اوپیرا کے پہلے عوامی تھیٹر کھلے۔ ویوالدی سے باخ تک بہت سے موسیقاروں نے مسلسل باس استعمال کیا۔ ہارپسی کورڈ یا لیوٹ پر باس کے اوپر کورڈ بجائے جاتے تھے۔ یہاں باس کے اوپر ایک چھوٹا سا ٹکڑا ہر بار ایک درجہ نیچے بجتا ہے۔ اسے سیکوینس کہتے ہیں۔", "سیکوینس"],
      classical: ["ویانا کا کلاسیکی دور", "ہائیڈن، موزارٹ اور بیتھوون نے ویانا کی موسیقی کی محفلوں کو نئی شکل دی۔ ساتھ بجنے والے کورڈ کے سُر باری باری سنو۔ اوپر کی دُھن دو بار ایک ہی طرح شروع ہوتی ہے۔ کون سا اختتام سوال اور کون سا جواب لگتا ہے؟", "سوال اور جواب"],
      romantic: ["رومانوی دور", "نجی محفلوں اور کنسرٹ ہالوں میں پیانو گاتا ہوا محسوس ہوتا تھا۔ کلارا شومان اور فریڈرک شوپیں خود بھی پیانو بجاتے تھے۔ اوپر کی دُھن پر دھیان دو۔ یہ آدھا آدھا سُر نیچے اترتی ہے اور آخر میں پھر اوپر جاتی ہے۔", "کرومیٹک دُھن"],
      modern: ["ابتدائی جدید دور", "پیرس میں موسیقاروں نے آواز کے رنگ اور تال کے ساتھ تجربے کیے۔ اسٹراونسکی کے بیلے میں غیر متوقع جگہوں پر زور سنائی دیتا ہے۔ یہاں آٹھ برابر ضربیں گنو۔ زور کی وجہ سے پہلے تین تین اور پھر دو ضربوں کا گروپ بنتا ہے۔", "ضربوں پر زور"],
      contemporary: ["جنگ کے بعد سے آج تک", "الیکٹرانک موسیقی، منیمل ازم اور کئی دوسرے انداز ساتھ ساتھ چلتے ہیں۔ اسٹیو رائش بار بار دہرائے جانے والے نمونے استعمال کرتے ہیں۔ کیرولائن شا نے Partita for 8 Voices میں گانے، بولنے اور سرگوشی کو ملایا ہے۔ یہاں ہر بار ایک سُر بڑھتا ہے۔", "بڑھتا ہوا نمونہ"],
      tipTitle: "ایک اشارہ اکثر کافی نہیں ہوتا",
      tip: "باروک اور منیمل ازم کی مثالیں ساتھ سنو۔ دونوں میں تکرار ہے۔ کیا دُھن کی اونچائی بدلتی ہے یا اس کی لمبائی بڑھتی ہے؟ پہلے بتاؤ کیا سنائی دیا، پھر دور کا اندازہ لگاؤ۔",
      world: "دنیا کے موسیقی کے نظام"
    })},{"id":"art-musical-genres","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-ensembles",{size:24}):"","badgeClass":"badge-peach","title":"موسیقی کی اصناف","subtitle":"سوناٹا سے ریکوئم تک۔ کون بجاتا ہے اور کس موقع پر؟","tag":"سننا اور سیکھنا","render":() => renderMusicalGenresArticle({
      heading: "سازوں سے کیا پتا چلتا ہے؟",
      lead: "وائلن اور پیانو ایک ساتھ بج رہے ہیں۔ کیا یہ سوناٹا ہے؟ سازوں سے پہلا اشارہ ملتا ہے۔ کسی فن پارے کی صنف پہچاننے میں موقع، بول اور ساخت بھی مدد دیتے ہیں۔",
      exampleTitle: "ایک فن پارہ، تین سوال",
      example: "بیتھوون کی پانچویں سمفنی کی صنف کیا ہے؟ سمفنی۔ اس کا پہلا حصہ کیسے بنا ہے؟ سوناٹا فارم میں۔ یہ کس دور کی ہے؟ ویانا کے کلاسیکی دور کی۔",
      demos: "بٹن دبانے سے اس مضمون کے لیے بنائی گئی مختصر مثالیں سنائی دیں گی۔ تجویز کردہ فن پارے تم الگ سے پورے سن سکتے ہو۔",
      listen: "یہ بھی سنو",
      instruments: "دُھن کون بجاتا ہے؟",
      sonata: ["سوناٹا", "سوناٹا کے اکثر کئی حصے ہوتے ہیں۔ یہ ایک ساز کے لیے بھی لکھا جا سکتا ہے اور دو کے لیے بھی۔ یہاں پیانو وائلن کو جواب دیتا ہے۔ آخر میں دونوں ساتھ بجاتے ہیں۔", "وائلن اور پیانو"],
      quartet: ["تار والے چار سازوں کا کوارٹیٹ", "اس نام سے گروہ اور اس کے لیے لکھی گئی موسیقی دونوں مراد ہیں۔ دو وائلن، ایک ویولا اور ایک چیلو اپنے اپنے حصے بجاتے ہیں۔ نیچی سے اونچی آواز تک گنو کہ کب کون سا ساز شامل ہوتا ہے۔", "چار سازوں کی آمد"],
      symphony: ["سمفنی", "سمفنی آرکسٹرا کے لیے لکھی جاتی ہے اور عموماً اس کے کئی حصے ہوتے ہیں۔ کبھی کوئی ساز تھوڑی دیر کے لیے نمایاں ہو جاتا ہے۔ یہاں سنو کہ پیتل کے ساز کس طرح تار والے سازوں سے دُھن لیتے ہیں۔", "آرکسٹرا"],
      concerto: ["سولو کنچرٹو", "ایک ساز آرکسٹرا کے ساتھ مکالمہ کرتا ہے۔ آغاز سمفنی کی مثال جیسا ہے۔ اس بار پیانو تیزی سے کئی سُر بجا کر جواب دیتا ہے، پھر پورا آرکسٹرا لوٹ آتا ہے۔ سب کے ساتھ بجانے کو توتّی کہتے ہیں۔", "سولو اور توتّی"],
      movement: "موسیقی کی چال کیسی ہے؟",
      march: ["مارچ", "مارچ میں قدم برابر پڑتے ہیں۔ میزان اکثر 2/4 یا 4/4 ہوتا ہے۔ مثال سنتے ہوئے ایک، دو گنو۔ ایک پر باس کا نیچا سُر آتا ہے۔", "دو ضربیں"],
      waltz: ["والٹز", "والٹز تین ضربوں کا رقص ہے۔ اس مثال کی دُھن کے سُر مارچ جیسے ہیں۔ اب ہر باس کے بعد کتنے ہلکے کورڈ سنائی دیتے ہیں؟", "تین ضربیں"],
      suite: ["سوئٹ", "سوئٹ کئی الگ دُھنوں کو یکجا کرتی ہے۔ باروک دور کی سوئٹ میں اکثر الماند، کورانت، ساراباند اور جیگ جیسے رقص ایک کے بعد ایک آتے ہیں۔ بیلے کی موسیقی سے بھی سوئٹ بن سکتی ہے۔"],
      voices: "آواز کیا کہانی سناتی ہے؟",
      lied: ["فنّی گیت", "جرمن لیڈ میں اکثر کسی نظم کو آواز اور پیانو کے لیے موسیقی دی جاتی ہے۔ پیانو کہانی کی تصویر کھینچ سکتا ہے یا بولوں پر تبصرہ کر سکتا ہے۔ یہاں پیانو بغیر الفاظ کے گائی گئی دُھن دہراتا ہے۔", "آواز اور پیانو"],
      opera: ["اوپیرا", "گلوکار اسٹیج پر کہانی کے کردار ادا کرتے ہیں۔ ریسیٹیٹو میں آواز اکثر گفتگو کی لے پر چلتی ہے۔ آریا میں ایک کردار کسی ایک جذبے کو تفصیل سے بیان کر سکتا ہے۔"],
      oratorio: ["اوریٹوریو", "انفرادی گلوکار، کورس اور آرکسٹرا مل کر اکثر بائبل کی کہانی سناتے ہیں۔ عموماً اسٹیج پر اداکاری نہیں ہوتی۔ اس میں بھی آریا اور ریسیٹیٹو ہوتے ہیں۔ صرف ایک آریا سن کر اوپیرا اور اوریٹوریو میں فرق کرنا مشکل ہے۔"],
      texts: "کس متن کو موسیقی دی گئی ہے؟",
      cantata: ["کانٹاٹا", "کانٹاٹا میں اکثر آوازوں اور سازوں کے لیے کئی حصے ہوتے ہیں۔ یہ مذہبی یا غیر مذہبی ہو سکتا ہے۔ باخ نے مخصوص اتواروں اور تہواروں کے لیے بہت سے کلیسائی کانٹاٹا لکھے۔"],
      mass: ["ماس", "ماس میں کلیسائی عبادت کے متن جیسے Kyrie، Gloria، Credo، Sanctus اور Agnus Dei کو موسیقی دی جاتی ہے۔ سنو کہ کورس کی چار آوازیں ایک ہی لے میں ایک کورڈ سے دوسرے تک کیسے جاتی ہیں۔", "کورس کی چار آوازیں"],
      requiem: ["ریکوئم", "ریکوئم اصل میں وفات پانے والوں کے لیے ماس ہے۔ اس کا نام پہلے الفاظ «Requiem aeternam» سے آیا ہے جن کا مطلب ابدی سکون ہے۔ بعد میں موسیقاروں نے اپنی پسند کے متون پر بھی یادگاری موسیقی لکھی۔"],
      tipTitle: "ایک بار پھر سنو",
      tip: "سمفنی اور سولو کنچرٹو کا موازنہ کرو۔ ایک ہی آغاز کا جواب کون دیتا ہے؟ پورا فن پارہ سنتے وقت دیکھو کہ کیا وہی ساز بار بار آگے آتا ہے۔ صرف ایک مختصر سولو سے کنچرٹو کی پہچان نہیں ہوتی۔",
      more: "آرکسٹرا اور سازوں کے گروہ"
    })},{"id":"art-4chords","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>","badgeClass":"badge-peach","title":"4 کورڈز کا حیرت انگیز راز","subtitle":"سینکڑوں عالمی ہٹ گانے انہی چار کورڈز پر کیوں چلتے ہیں","tag":"کیڈنسز اور پاپ","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">پاپ موسیقی کی ہارمونی</span>
        <h2>4 کورڈز نے 1,000 عالمی ہٹ گانے کیسے بنائے؟</h2>
        <p class="article-lead">
          دی بیٹلز (<em>Let It Be</em>) سے لے کر ایڈیل (<em>Someone Like You</em>)، گرین ڈے اور ٹیلر سوئفٹ تک — ایک فارمولا ہر جگہ ملتا ہے: <strong>I – V – vi – IV</strong>۔
        </p>

        <div class="article-highlight-box">
          <h4>فارمولا ابھی سنیں (C میجر میں: C – G – Am – F):</h4>
          <p>سنیں کہ ہر بار میں جذباتی رنگ کیسے بدلتا ہے:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ پاپ سلسلہ چلائیں (I – V – vi – IV)</button>
        </div>

        <h3>ان چار بارز کے اندر چھپی نفسیات</h3>
        <ul class="article-steps-list">
          <li><strong>بار 1 – ٹانک (I):</strong> سب کچھ واضح، مضبوط اور پُراعتماد شروع ہوتا ہے۔ ہمیں فوراً پتا چل جاتا ہے گھر کہاں ہے۔</li>
          <li><strong>بار 2 – ڈومیننٹ (V):</strong> افق کو کھولتا اور آگے بڑھنے کی تڑپ جگاتا ہے۔</li>
          <li><strong>بار 3 – متوازی مائنر (vi):</strong> یہاں جذباتی موڑ آتا ہے! سیدھا گھر لوٹنے کے بجائے ہارمونی <em>دھوکا دہی کیڈنس</em> سے گزر کر میٹھی حسرت بھر دیتی ہے۔</li>
          <li><strong>بار 4 – سب ڈومیننٹ (IV):</strong> دروازہ بند کرنے کے بجائے بار 4 گہری سانس کی طرح کھلا رہتا ہے — اور فوراً بار 1 میں لوٹنے کو تیار ہو جاتا ہے!</li>
        </ul>

        <div class="article-highlight-box">
          <h4>آغاز کا نقطہ گھمانا</h4>
          <p>بہت سے پروڈیوسر یہی چار کورڈز رکھتے ہیں مگر لوپ تیسرے کورڈ (متعلقہ مائنر: <strong>vi – IV – I – V</strong>) سے شروع کرتے ہیں، جیسے ٹوٹو <em>Africa</em> کے کورس میں۔ فوراً پورا ماحول گہرا اور ڈرامائی بن جاتا ہے (جیسے لنکن پارک کا <em>Numb</em>):</p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ مائنر آغاز لوپ سے موازنہ کریں (vi – IV – I – V)</button>
        </div>
      </div>
    `},{"id":"art-gravity","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 4v7a6 6 0 0 0 12 0V4\"/><line x1=\"4\" y1=\"4\" x2=\"8\" y2=\"4\"/><line x1=\"16\" y1=\"4\" x2=\"20\" y2=\"4\"/><line x1=\"6\" y1=\"8\" x2=\"8\" y2=\"8\"/><line x1=\"16\" y1=\"8\" x2=\"18\" y2=\"8\"/></svg>","badgeClass":"badge-sage","title":"موسیقی کی کشش: لیڈنگ ٹون اور ٹرائی ٹون","subtitle":"کیسے دو باریک آدھے قدم دماغ کو گھر لوٹنے کی تڑپ دیتے ہیں","tag":"تناؤ اور حل","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">ہارمونک کششِ ثقل</span>
        <h2>موسیقی کششِ ثقل کی طرح گھر کیوں کھینچتی ہے؟</h2>
        <p class="article-lead">
          جب ہم موسیقی سنتے ہیں تو الگ الگ نقاط نہیں سنتے — بلکہ سُروں کے درمیان مقناطیسی قوت محسوس کرتے ہیں۔ دو چھوٹے سیمی ٹون نظام ساری کشش پیدا کرتے ہیں۔
        </p>

        <h3>1. لیڈنگ ٹون (7 → 1)</h3>
        <p>
          میجر اسکیل میں ساتویں درجے (C میجر میں <strong>B</strong>) اور بالائی ٹانک (<strong>C</strong>) کے درمیان صرف ایک سیمی ٹون کا فاصلہ ہوتا ہے۔ C سے B تک اسکیل بجا کر رک جائیں تو کان آخری نوٹ مانگے گا:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ B پر رکتا اسکیل (ادھورا!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ حل سنیں B → C</button>
        </div>

        <h3>2. ٹرائی ٹون کا ملاپ (V7 → I)</h3>
        <p>
          ڈومیننٹ کورڈ (G میجر) میں مائنر سیونتھ (<strong>F</strong>) شامل کر کے <strong>G7</strong> بنائیں تو دو نوٹ آپس میں <strong>ٹرائی ٹون</strong> پر ٹکراتے ہیں:
        </p>
        <ul class="article-steps-list">
          <li><strong>B</strong> (ساتواں درجہ) آدھا قدم اوپر <strong>C</strong> کی طرف کھنچنا چاہتا ہے۔</li>
          <li><strong>F</strong> (چوتھا درجہ) آدھا قدم نیچے <strong>E</strong> میں ڈھلنا چاہتا ہے۔</li>
        </ul>
        <div class="article-highlight-box">
          <h4>دونوں رہنما سُروں کو اندر سمٹتے سنیں:</h4>
          <p>پہلے F اور B تیز تناؤ میں گونجتے ہیں، پھر اندر E اور C پر آ کر سکون پا لیتے ہیں:</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ ٹرائی ٹون کا حل سنیں (F+B → E+C)</button>
        </div>
      </div>
    `},{"id":"art-minor-plagal","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z\"/></svg>","badgeClass":"badge-lilac","title":"رونگٹے کھڑے کرنے والی چال: مائنر iv → I","subtitle":"دی بیٹلز سے ریڈیو ہیڈ اور ڈزنی تک: جب میجر ہارمونی میٹھی اداسی میں ڈھل جائے","tag":"کمپوزیشن کا راز","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">ہارمونک رنگت</span>
        <h2>پاپ موسیقی کا سب سے دل گداز کورڈ موڑ؟</h2>
        <p class="article-lead">
          تصور کریں دھوپ بھرا دوپہر (میجر ٹانک <strong>I</strong>)، سامنے ایک روشن بادل آتا ہے (سب ڈومیننٹ <strong>IV</strong>) — اور لمحہ بھر کو روشنی سنہری یادوں میں بدل کر دوبارہ دھوپ لوٹ آتی ہے۔
        </p>

        <h3>IV → iv → I میں کیا ہوتا ہے؟</h3>
        <p>
          C میجر میں سب ڈومیننٹ <strong>F میجر ٹرائڈ (F – A – C)</strong> ہوتا ہے۔ اس کے درمیانی سُر <strong>A</strong> کو آدھا قدم نیچے <strong>Ab</strong> پر لائیں تو یہ <strong>F مائنر (iv)</strong> بن جاتا ہے۔ یہ ادھار لیا گیا <strong>Ab</strong> متوازی C مائنر سے آتا ہے اور نرمی سے نیچے <strong>G</strong> پر پھسل جاتا ہے (مخملی لکیر: <strong>A → Ab → G</strong>)۔
        </p>

        <div class="article-highlight-box">
          <h4>دونوں کا آمنے سامنے موازنہ سنیں:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ معیاری: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ مائنر چال: C – F – Fm – C</button>
          </div>
        </div>

        <h3>اس موڑ پر مبنی مشہور گانے</h3>
        <ul class="article-steps-list">
          <li><strong>دی بیٹلز – «In My Life»</strong></li>
          <li><strong>ریڈیو ہیڈ – «Creep»</strong> (پورا بند اور کورس: G – B – C – Cm)</li>
          <li><strong>اویسس – «Don’t Look Back in Anger»</strong> (پری کورس میں)</li>
          <li><strong>گرین ڈے – «Wake Me Up When September Ends»</strong></li>
          <li>کلاسک <strong>ڈزنی اور پکسار فلموں کے اختتام</strong></li>
        </ul>
      </div>
    `},{"id":"art-physics-waves","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 12c2.5-6 5.5-6 8 0s5.5 6 8 0 3.5-3 4-2\"/></svg>","badgeClass":"badge-sage","title":"ہم آہنگی اور تنافر: ناچتی آواز کی موجیں","subtitle":"نسبتوں کی سادگی سے اندرونی کان اور موسیقی کے سیاق تک","tag":"فزکس اور صوتیات","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">فزکس اور نفسی صوتیات</span>
        <h2>تنافر (Dissonance) «غلط» نہیں — آگے بڑھنے کی توانائی ہے!</h2>
        <p class="article-lead">
          بہت سے مبتدی <strong>ہم آہنگی (Consonance)</strong> کو «خوبصورت» اور <strong>تنافر (Dissonance)</strong> کو «بگڑا ہوا» سمجھتے ہیں۔ حقیقت میں یہ داستان گوئی کے دو رخ ہیں: ہم آہنگی <em>ٹھہراؤ اور آرام</em> ہے، جبکہ تنافر <em>حرکت، مسالہ اور تڑپ</em> ہے۔
        </p>

        <div class="article-highlight-box">
          <h4>مختصر تجربہ: تناؤ کو حل چاہیے</h4>
          <p>پہلے ساکت ہم آہنگی سنیں — پھر رگڑ کو گھر میں ڈھلتے سنیں:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ صرف ساکت ہم آہنگی</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ رگڑ ← حل</button>
          </div>
        </div>

        <h3>1. کالا یا سفید نہیں: 4 سطحوں کا اسپیکٹرم</h3>
        <p>
          فیثاغورث نے تار تقسیم کر کے دریافت کیا: فریکوئنسی نسبت کے صحیح اعداد جتنے چھوٹے ہوں، دو سُر اتنے ہی پیار سے گھل مل جاتے ہیں۔ نظریہ انٹرولز کو چار رنگوں میں بانٹتا ہے:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. کامل ہم آہنگی (مکمل ملاپ)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">آکٹیو (2:1)، پرفیکٹ ففتھ (3:2) اور پرفیکٹ فورتھ (4:3): اتنے صاف کہ گویا ایک آواز بن جائیں — پاور کورڈز، ڈرون اور مضبوط اختتام کے لیے بہترین۔</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ آکٹیو (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ ففتھ (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ فورتھ (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. نرم ہم آہنگی (گرم اور رنگین)</span>
              <span>5:4 · 6:5 · 5:3 · 8:5</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">میجر اور مائنر تھرڈز اور سکستھس: اتنا فرق کہ میجر یا مائنر جذبات چمک اٹھیں۔ دلچسپ حقیقت: ابتدائی قرونِ وسطیٰ میں تھرڈز کو تنافر سمجھا جاتا تھا!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ میجر 3rd (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ مائنر 3rd (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ میجر 6th (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. ہلکا تنافر (روانی اور سول)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">میجر سیکنڈ اور مائنر سیونتھ ہلکی حرکت دیتے ہیں — بلوز، آر اینڈ بی اور جاز سیونتھ کورڈز کی جان۔</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ میجر 2nd (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ مائنر 7th (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. تیز تنافر (زیادہ توانائی اور رگڑ)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">مائنر سیکنڈ، میجر سیونتھ اور ٹرائی ٹون تیز صوتی دھڑکن پیدا کرتے ہیں — جیسے Jaws کا شارک تھیم یا گھر کھنچنے والا لیڈنگ ٹون۔</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ ٹرائی ٹون (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ میجر 7th (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ مائنر 2nd (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. اندرونی کان میں حیاتیاتی طور پر کیا ہوتا ہے؟</h3>
        <ul class="article-steps-list">
          <li><strong>کریٹیکل بینڈوتھ (کوکلیا):</strong> اندرونی کان کی جھلّی پر فریکوئنسی خلیے ساتھ ساتھ ہوتے ہیں۔ جب دو سُر ہرٹز میں تقریباً 15–20% کے اندر آئیں تو وہ ایک ہی خلیوں کو ہلاتے ہیں — جس سے کھردرا پن محسوس ہوتا ہے۔</li>
          <li><strong>لو اینڈ گدلا پن (Lower Interval Limit):</strong> گہرے باس میں ہرٹز کا فرق بہت کم ہوتا ہے! <code>C2</code> (65 Hz) اور <code>E2</code> (82 Hz) میں صرف 17 Hz کا فرق ہے — اس لیے میجر تھرڈ بھی وہاں گدلا لگتا ہے، جبکہ درمیانی رجسٹر (<code>C4 + E4</code>) میں بالکل صاف کھل اٹھتا ہے۔</li>
          <li><strong>اوورٹونز کا ٹکراؤ:</strong> <code>C4 + B4</code> (میجر سیونتھ) میں C4 کا پہلا اوورٹون <code>C5</code> ہے — جو عین <code>B4</code> سے صرف ایک سیمی ٹون اوپر رگڑ پیدا کرتا ہے!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>تنگ اور کھردرا (نچلا رجسٹر)</h5>
            <p>اندرونی کان کے ایک ہی بینڈ میں دو سُر آپس میں دب جاتے ہیں:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ باس میں میجر 3rd (C2+E2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ باس میں مائنر 2nd (C2+Db2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>کھلا اور صاف (درمیانی / کشادہ)</h5>
            <p>وہی انٹرول اوپر اٹھانے یا پھیلانے پر شیشے جیسا صاف ہو جاتا ہے:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ درمیانی میجر 3rd (C4+E4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ وسیع فاصلہ (C3+Db5)</button>
          </div>
        </div>

        <h3>3. سیاق کا جادو: رگڑ سے چمک تک</h3>
        <p>
          کوئی سُر چبھے گا یا دل موہ لے گا، اس کا دارومدار اتنا ہی ہارمونک سیاق پر بھی ہوتا ہے جتنا فزکس پر۔ دو نوٹس اکیلے سنیں، پھر پورے کورڈ کے اندر:
        </p>

        <div class="article-highlight-box">
          <h4>تجربہ: میجر سیونتھ C + B (15 : 8)</h4>
          <p>اکیلے بجانے پر <strong>C4 + B4</strong> تیز چبھتا ہے۔ بیچ میں E4 اور G4 رکھیں (تاکہ <strong>Cmaj7</strong> بنے)، تو اوورٹون سہارا اسے سنہری جاز گرمائش میں بدل دیتا ہے!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ اکیلا: C4 + B4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ سیاق میں: Cmaj7 (C–E–G–B)</button>
          </div>
        </div>
      </div>
    `},{"id":"art-song-tricks","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"انٹرولز پہچاننے کے لیے مشہور دھنوں کے اشارے","subtitle":"Jaws کے سسپنس سے لے کر Star Wars اور The Simpsons تک","tag":"عملی رہنمائی","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">یادداشت کے لنگر</span>
        <h2>مشہور گانوں کے آغاز سے فوراً انٹرول پہچانیں</h2>
        <p class="article-lead">
          کسی بھی سُر کی چھلانگ پہچاننے کا تیز ترین طریقہ اسے کسی یادگار دھن کے آغاز سے جوڑ لینا ہے۔ “Happy Birthday”، “Seven Nation Army” اور “Twinkle, Twinkle, Little Star” میں پہلا سُر دہرایا جاتا ہے، چھلانگ اس کے بعد آتی ہے۔ چڑھتے انٹرولز کا فوری نقشہ یہ ہے:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>مائنر سیکنڈ (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong>
              <span>Jaws تھیم / Pink Panther</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ سنیں</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>میجر سیکنڈ (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong>
              <span>Happy Birthday / Frère Jacques</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ سنیں</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>مائنر تھرڈ (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ سنیں</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>میجر تھرڈ (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong>
              <span>When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ سنیں</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>پرفیکٹ فورتھ (P4)</strong>
              <span>Harry Potter / Here Comes the Bride</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ سنیں</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>ٹرائی ٹون (TT)</strong>
              <span>The Simpsons / Maria</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ سنیں</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>پرفیکٹ ففتھ (P5)</strong>
              <span>Star Wars / Twinkle, Twinkle, Little Star</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ سنیں</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>میجر سکستھ (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ سنیں</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>پرفیکٹ آکٹیو (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ سنیں</button>
          </div>
        </div>
      </div>
    `},{"id":"art-functional","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><polygon points=\"15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5\"/></svg>","badgeClass":"badge-lilac","title":"نسبتی سماعت بمقابلہ کامل سماعت (Relative vs. Perfect Pitch)","subtitle":"ہارمونک کردار سننا صرف نوٹ کا نام بوجھنے سے کہیں زیادہ کارآمد کیوں ہے","tag":"طریقہ کار","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">سننے کا فلسفہ</span>
        <h2>فریکوئنسی اعداد سے زیادہ سُروں کے رشتے کیوں اہم ہیں</h2>
        <p class="article-lead">
          لوگ اکثر سمجھتے ہیں کہ «تیز کان» کا مطلب چمچ گرنے کی آواز سن کر فوراً «F#!» کہہ دینا ہے (Absolute/Perfect Pitch)۔ مگر حقیقی موسیقی میں سارا جذباتی اثر ہارمونک کردار سے پیدا ہوتا ہے۔
        </p>

        <h3>تنہا سُر میں کوئی جذبات نہیں ہوتے</h3>
        <p>
          عین وہی نوٹ <strong>E</strong> جب <strong>C میجر</strong> میں آتا ہے تو گرم اور پرسکون لگتا ہے (کیونکہ وہاں وہ پرسکون میجر تھرڈ یعنی <em>Mi / شدھ گا</em> ہے)۔ مگر یہی <strong>E</strong> جب <strong>F میجر</strong> میں بجے تو اچانک اوپر کھنچنے کی تڑپ بن جاتا ہے (کیونکہ اب وہ لیڈنگ ٹون <em>Ti / شدھ نی</em> بن چکا ہے!)۔
        </p>

        <div class="article-highlight-box">
          <h4>حیرت انگیز تجربہ: ایک ہی E4 دو بالکل الگ کرداروں میں</h4>
          <p>ایک ہی مطلوبہ سُر <strong>E4</strong> دو بار سنیں — ایک بار C میجر کورڈ کے بعد (پرسکون ٹھہراؤ) اور ایک بار F میجر کورڈ کے بعد (بے چین کھنچاؤ):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ C میجر میں E4 (پرسکون Mi)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ F میجر میں E4 (بے تاب Ti)</button>
          </div>
        </div>

        <p>
          اسی لیے Lauscher <strong>نسبتی/عملی سماعت</strong> تعمیر کرتا ہے: جب کان یہ پہچان لے کہ کوئی سُر یا کورڈ کلید میں کیا <em>کردار</em> ادا کر رہا ہے، تو آپ تمام 12 کلیدوں میں فوراً مہارت حاصل کر لیتے ہیں!
        </p>
      </div>
    `},{"id":"art-world-music-cultures","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"2\" y1=\"12\" x2=\"22\" y2=\"12\"/><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"/></svg>","badgeClass":"badge-lilac","title":"دنیا کے موسیقی نظام: 12 سُر، مائیکروٹونلٹی اور ثقافت","subtitle":"مغربی پیانو انسانیت کی بے شمار صوتی کائناتوں میں سے صرف ایک ہے","tag":"عالمی موسیقی اور صوتیات","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">ثقافتیں، سر بندھی &amp; مائیکروٹونلٹی</span>
        <h2>12 سُروں کا پیمانہ ایک ایجاد ہے — فطرت کا کوئی لازمی قانون نہیں</h2>
        <p class="article-lead">
          جو شخص پیانو، گٹار یا مغربی پاپ سن کر بڑا ہو، اُس کے لیے آکٹیو کے 12 مقررہ نیم سُر ہی شاید ہر موسیقی کی فطری بنیاد محسوس ہوں۔ لیکن دنیا بھر کی موسیقی پر نظر ڈالیں تو بالکل مختلف حقیقت سامنے آتی ہے: کہیں آکٹیو کو 22 شروتیوں یا 53 کوموں میں بانٹا جاتا ہے، کہیں پیانو کی چابیوں کے درمیان سُر کو ملائمت سے موڑا جاتا ہے، کہیں پورے آرکسٹرا جان بوجھ کر ہلکی لہروں والی گونج پر سر کیے جاتے ہیں — اور کہیں مغربی کورڈ تبدیلیوں کے بغیر گھنٹوں محیط جذباتی داستانیں سنائی جاتی ہیں۔
        </p>

        <h3>1. مغربی سمجھوتہ: ہم نے پیانو کو ہلکا سا ’’بے سُرا‘‘ کیوں کیا؟</h3>
        <p>
          خالص صوتیات میں فطری وقفے سادہ عددی تناسب پر گونجتے ہیں (<em>خالص سر بندھی / Just Intonation</em>): خالص پنچم <code>3:2</code> (تقریباً <code>701.96 cents</code>) اور خالص بڑا گندھار <code>5:4</code> (<code>386.31 cents</code>) پر ہوتا ہے۔ مگر اگر بارہ خالص پنچم اوپر تلے رکھیں تو سات آکٹیو اوپر عین اسی مقام پر واپسی نہیں ہوتی — تقریباً <strong>23.5 سینٹس</strong> کا فرق بچ جاتا ہے (<em>پیتھاگورین کوما</em>)۔ مقررہ کلیدوں والے پیانو پر ایک کلید کو بالکل خالص کرنے سے دور کی کلیدیں سخت بے سُری لگنے لگتی ہیں۔
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>مغربی انتخاب (19ویں صدی → آج)</h5>
            <p>صدیوں کے <em>Well-Tempered</em> تجربات (جیسے باخ کے دور میں، جب ہر کلید کا الگ مزاج تھا) کے بعد مغرب نے <strong>12-Tone Equal Temperament (<code>12-TET</code>)</strong> کو اپنا لیا: ہر نیم سُر حسابی طور پر عین <code>100 cents</code> کا ہوتا ہے۔ کان اس کی ہلکی قیمت ادا کرتا ہے — ہر بڑی تیسری تقریباً <strong>+14 سینٹس</strong> اونچی اور ہر پنچم <strong>−2 سینٹس</strong> تنگ ہوتی ہے — مگر بدلے میں تمام 12 کلیدوں میں آزادانہ انتقال اور کثیر السان کورڈز (<em>عمودی</em> ترتیب) ممکن ہو جاتے ہیں۔</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>بہت سی عالمی روایات کا راستہ</h5>
            <p>جو روایات ایک مسلسل بنیادی سُر (<em>ڈرون / تانپورہ</em>) کے اوپر باریک بین دھن کی کہانی (<em>افقی</em> ترتیب) بُنتی ہیں، انہیں بارہ کلیدوں میں کورڈ گھمانے کی ضرورت ہی نہیں پڑتی۔ وہ برابر نیم سُروں کی بجائے خالص اوورٹونز، سُروں کے درمیانی نازک رنگ اور <em>مقام</em>، <em>راگ</em> یا <em>دستگاہ</em> جیسی وسیع دنیائیں محفوظ رکھتی ہیں۔</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>سمعی تجربہ: خالص فطری ٹرائیاڈ بمقابلہ مغربی 12-TET سر بندھی</h4>
          <p>پہلے صوتیاتی طور پر خالص میجر ٹرائیاڈ (<code>4:5:6</code> — پنچم <code>3:2</code>، بڑی تیسری <code>5:4</code>) سنیں، اور پھر فوراً بعد برابر تقسیم شدہ <code>12-TET</code> میں وہی کورڈ سنیں۔ دوسری آواز میں ہلکی سی لرزش محسوس کیجیے!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ خالص فطری کورڈ (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ برابر تقسیم شدہ 12-TET</button>
          </div>
        </div>

        <h3>2. ’’مائیکروٹونلٹی‘‘ کا اصل مطلب کیا ہے؟ (سینٹس اور کومے)</h3>
        <p>
          پیانو کے خانوں سے باہر باریک سُروں کو ناپنے کے لیے ماہرینِ صوتیات ہر آکٹیو کو پورے <strong>1,200 سینٹس</strong> میں تقسیم کرتے ہیں۔ مغربی پیانو کا ہر نیم سُر <code>100 cents</code> کے برابر ہے — لیکن ان کے درمیان وسیع کائنات پوشیدہ ہے:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>انسانی کان کی باریک بینی</strong>
            درمیانی رجسٹر میں تربیت یافتہ کان محض <strong>3 سے 6 سینٹس</strong> کا فرق بھی پہچان لیتا ہے — خاص طور پر ٹھہرے ہوئے سُر پر ہلکی تھرتھراہٹ کے ذریعے۔
          </div>
          <div class="physics-fact-item">
            <strong>چوتھائی اور تین چوتھائی سُر</strong>
            اصلی <strong>چوتھائی سُر (Quarter-tone)</strong> <code>50 cents</code> کا ہوتا ہے اور غیر جانبدار <strong>تین چوتھائی سُر</strong> <code>150 cents</code> پر ٹھہرتا ہے — جو نیم سُر اور پورے سُر کے عین بیچ میں ہے اور اپنی الگ کیفیت رکھتا ہے۔
          </div>
          <div class="physics-fact-item">
            <strong>کوما (~22–24 سینٹس)</strong>
            ترک مقام نظریے میں ایک پورے سُر کو <strong>9 ہولڈرین کوموں</strong> (ہر ایک ~<code>22.6 ct</code>) میں بانٹا جاتا ہے — یوں فی آکٹیو <strong>53 باریک درجات</strong> بنتے ہیں!
          </div>
          <div class="physics-fact-item">
            <strong>سُر بطور حرکت، نہ کہ محض نقطہ</strong>
            بہت سی ثقافتوں میں سُر کوئی جامد کلید نہیں بلکہ مینڈ، اندولن اور گلے کی حرکت کا ایک زندہ سفر ہے۔
          </div>
        </div>

        <h3>3. عربی، فارسی اور ترک روایات: مقام (Maqam) اور دستگاہ (Dastgāh)</h3>
        <p>
          مراکش سے قاہرہ، بغداد اور تہران سے استنبول تک کلاسیکی موسیقی کورڈز کی قطاروں میں نہیں بلکہ سُروں کے لطیف سفر میں بستی ہے: عربی <strong>مقامات (Maqamat)</strong>، ترک <strong>مقام لار (Makamlar)</strong> اور ایرانی <strong>دستگاہ (Dastgāh)</strong> (جن میں <em>کورون</em> اور <em>سوری</em> جیسے باریک نشانات استعمال ہوتے ہیں)۔ یہاں سات سُروں کو محض ایک خام اسکیل ماننے کے بجائے 3 سے 5 سُروں کے چھوٹے خلیوں <strong>جِنس (Jins)</strong> کو جوڑا جاتا ہے۔ ہر مقام اپنی سر بندھی، آگے بڑھنے کی چال (<em>سَیر</em>) اور جذباتی اثر خود طے کرتا ہے۔
        </p>
        <p>
          اس دنیا کی سب سے مشہور علامت <strong>غیر جانبدار وقفے (Neutral Intervals)</strong> ہیں — خصوصاً تقریباً <strong>350 سینٹس</strong> والی <em>نیوٹرل تیسری</em> (جو مغربی مائنر تیسری <code>300 ct</code> اور میجر تیسری <code>400 ct</code> کے عین بیچ میں ہے!)۔ مغربی پیانو پر یہ سُر سرے سے موجود ہی نہیں، مگر بغیر پردوں والے <em>عود</em> اور بانسری نما <em>نے</em> پر صدیوں کی موسیقی کا دل اسی پر دھڑکتا ہے۔
        </p>

        <div class="article-highlight-box">
          <h4>مائیکروٹون تجربہ: تین تیسریوں کا موازنہ (Maqam Rast اور Bayati)</h4>
          <p>ایک ہی بنیادی سُر پر مغربی میجر تیسری (<code>400 ct</code>)، عربی نیوٹرل تیسری (<code>350 ct</code>) اور مغربی مائنر تیسری (<code>300 ct</code>) سنیں — پھر <strong>مقام راست</strong> اور <strong>مقام بیاتی</strong> کا خاص چوتھائی سُری جھکاؤ ملاحظہ کریں:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ میجر بمقابلہ نیوٹرل بمقابلہ مائنر</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ مقام راست (350 &amp; 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ مقام بیاتی (150 ct درجہ)</button>
          </div>
        </div>

        <h3>4. جنوبی ایشیا (پاکستان و بھارت): راگ، 22 شروتی، تانپورہ اور تال</h3>
        <p>
          پاکستان اور شمالی بھارت کی کلاسیکی موسیقی — چاہے <em>خیال گائیکی</em> ہو، روحانی <em>قوالی</em> ہو یا ستار، سارنگی اور بانسری — ایک ایسے مسلسل اور اوورٹونز سے بھرپور سہارے پر کھڑی ہوتی ہے جسے <strong>تانپورہ</strong> کہتے ہیں (عام طور پر <code>Sa</code> اور <code>Pa</code> پر گونجتا ہوا)۔ چونکہ بنیادی سُر بار بار بدلتا نہیں، اس لیے کسی برابر سمجھوتے کی ضرورت نہیں پڑتی۔
        </p>
        <ul class="article-steps-list">
          <li><strong>22 شروتیاں (باریک سُری مقامات):</strong> اگرچہ ایک <em>راگ</em> عموماً 5، 6 یا 7 اہم سُر (<em>سورا</em>) استعمال کرتا ہے، لیکن اُن کی اصل جگہ آکٹیو کی <strong>22 لطیف مائیکروٹون پوزیشنز (شروتیوں)</strong> سے چنی جاتی ہے۔ مثلاً راگ بھیرو میں نہایت نیچا کومل ریشب (<code>Ati-Komal Re</code>) تقریباً 90 سینٹ پر، پیانو کے نیم سُر (100 سینٹ) سے کچھ زیادہ <code>Sa</code> کے قریب رہتا ہے — یہی قربت صبحِ صادق جیسی سنجیدہ گہرائی پیدا کرتی ہے۔</li>
          <li><strong>سُروں کے بیچ کی دنیا (مینڈ، اندولن اور گمک):</strong> ستار یا آواز میں بالکل سیدھا سپاٹ سُر اکثر خالی لگتا ہے۔ اصل حسن <em>مینڈ</em> (ایک سُر سے دوسرے تک ریشمی پھسلن)، <em>اندولن</em> (باریک سُر کے گرد دھیمی لہر) اور <em>گمک</em> (پُرزور پلٹوں) میں بستا ہے۔ سُر محض منزل نہیں، درمیان کا سفر خود شاعری ہے۔</li>
          <li><strong>راگ اور وقت کی گھڑی:</strong> ہر راگ کی اپنی چڑھائی (<em>آروہ</em>)، اترائی (<em>اوَروہ</em>)، مرکزی سُر (<em>وادی</em>) اور مخصوص پہر ہوتا ہے — جیسے صبح کا <em>بھیرو</em> اور آدھی رات کا <em>درباری کانہڑا</em>۔</li>
          <li><strong>تال (دائروی وقت):</strong> سیدھے بارز میں گننے کے بجائے <em>طبلہ</em> بند چکروں میں گھومتا ہے — جیسے 16 ماترے (<em>تین تال</em>)، 10 ماترے (<em>جھپ تال</em>) یا 7 ماترے (<em>روپک</em>) — جو ہر چکر کے بعد مقناطیسی پہلی ضرب <strong>سم (Sam)</strong> پر آ ملتے ہیں۔</li>
        </ul>

        <div class="article-highlight-box">
          <h4>سمعی مثال: تانپورے (Sa–Pa) پر راگ بھیرو کی خالص سر بندھی</h4>
          <p>نہایت نیچے <code>Ati-Komal Re</code> اور دھیرے دھیرے <code>Sa</code> پر آ کر ٹھہرنے والی شش سُری اترائی پر توجہ دیجیے:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ راگ بھیرو (تانپورہ + 22 شروتی سر بندھی)</button>
          </div>
        </div>

        <h3>5. انڈونیشیا (جاوا اور بالی): گیملان، سلیندرو، پیلوگ اور اومباک</h3>
        <p>
          مغربی موسیقی کے تصورات کو جتنی جرات سے انڈونیشیا کے کانسی کے آرکسٹرا <strong>گیملان (Gamelan)</strong> چیلنج کرتے ہیں، شاید ہی کوئی اور روایت کرتی ہو۔ یہاں <code>A = 440 Hz</code> جیسا کوئی عالمی معیار نہیں: <strong>ہر بڑے گیملان آرکسٹرا کی اپنی منفرد، ذاتی سر بندھی ہوتی ہے!</strong> اسی لیے دو الگ گیملان مجموعے عموماً یکجا نہیں بجا سکتے — ہر آرکسٹرا اپنی الگ آواز کی شخصیت سنبھال کر رکھتا ہے۔
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>سلیندرو (Sléndro): 5 تقریباً برابر قدم</h5>
            <p>آکٹیو کو 12 حصوں کے بجائے تقریباً <strong>5 بڑے برابر وقفوں</strong> (ہر ایک ~<code>240 cents</code>) میں تقسیم کیا جاتا ہے۔ خالص سلیندرو میں نہ مغربی میجر تیسری ملتی ہے اور نہ خالص چوتھی یا پنچم — کان مغربی کورڈز کی توقع خود بخود چھوڑ دیتا ہے۔</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>پیلوگ (Pélog) اور اومباک (سمندری لہر)</h5>
            <p><strong>پیلوگ</strong> 7 غیر متناسب سُروں پر مشتمل ہے جن سے 5 سُری راگ نما موڈ نکالے جاتے ہیں۔ بالی میں دھاتی ساز جوڑوں کی صورت سر ہوتے ہیں: ایک ہلکا نیچا (<em>Pengumbang</em>) اور اس کا ساتھی تقریباً <strong>5–8 Hz اونچا</strong> (<em>Pengisep</em>)۔ اکٹھے بجنے پر <strong>اومباک (Ombak)</strong> یعنی ’’سمندری لہر‘‘ کی جھلملاتی گونج پیدا ہوتی ہے — جسے غلطی نہیں بلکہ آرکسٹرا کی روح سمجھا جاتا ہے۔</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ سلیندرو اسکیل (~240 ct متوازن قدم)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ بالی کا اومباک تھرتھراہٹ (~7 Hz)</button>
        </div>

        <h3>6. ذیلی صحارا افریقہ اور مشرقی ایشیا: پولی ردم، بلیو نوٹس اور خاموشی کا فن</h3>
        <ul class="article-steps-list">
          <li><strong>ذیلی صحارا افریقہ — باہم جڑے تال چکر:</strong> جہاں یورپ میں عمودی کورڈز پر زور رہا، مغربی و وسطی افریقہ نے حیرت انگیز تال کی تعمیرات کھڑی کیں۔ مختلف ساز ایک ہی وقت میں متضاد نبضیں بجاتے ہیں (مثلاً <strong>4 کے مقابلے 3</strong> — اصلی <em>پولی ردم</em>)، جنہیں ایک غیر متناسب گھنٹی کا پیٹرن <strong>Bell Timeline</strong> سنبھالتا ہے (مثلاً مشہور 12/8 ڈھانچہ: <code>x . x . x x . x . x . x</code>)۔ کوئی ایک آواز حاوی نہیں ہوتی؛ گروہی تال میل (<em>Interlocking</em>) اور <em>صدا و جواب</em> سے گروو جنم لیتا ہے۔</li>
          <li><strong>مغربی افریقہ سے بلیوز، جاز اور پاپ تک (Blue Notes!):</strong> جب شمالی امریکہ میں افریقی موسیقاروں کے گلے سے نکلنے والی لچکدار تیسری، پنچم اور ساتویں آوازیں مغربی پیانو اور گٹار سے ٹکرائیں تو وہ <code>12-TET</code> کے سخت خانوں میں سما نہ سکیں۔ اسی ملاپ نے مائیکروٹونل <strong>Blue Notes</strong> کو جنم دیا — جو آج بھی بلیوز، جاز، گاسپل اور سول کی روح ہیں۔</li>
          <li><strong>مشرقی ایشیا — تمبر، انگلی کا دباؤ اور ’’ما (Ma)‘‘:</strong> کلاسیکی چینی ساز <em>Guqin</em> (100 سے زائد چھیڑ اور پھسلن کی تکنیکوں کے ساتھ) یا جاپانی بانسری <em>Shakuhachi</em> اکثر پینٹاٹونک بنیاد رکھتی ہیں، مگر اصل کمال باریک سُری موڑ، سانس کی سرسراہٹ اور <strong>Ma (間)</strong> نامی تصورِ وقت میں ہوتا ہے — یعنی دو سُروں کے درمیان کی پُراثر خاموشی جو خود سُر جتنی وزن دار ہوتی ہے۔</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ 12/8 بیل ٹائم لائن + 4 بمقابلہ 3 پولی ردم</button>
        </div>

        <h3>7. عالمی موازنے کے چار ستون — اور آپ کے کان کو فائدہ</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. سُروں کا ذخیرہ اور سر بندھی</strong>
              <span>مغرب: 100 سینٹ کے 12 مقررہ قدم (<code>12-TET</code>)۔ دنیا: 5 سُری سلیندرو (~240 ct)، 22 شروتیاں، 53 کومے والا مقام یا لچکدار گائیکی مراکز۔</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. عمودی بمقابلہ افقی ساخت</strong>
              <span>مغربی موسیقی کورڈز کی تبدیلی سے کہانی کہتی ہے۔ مقام اور راگ ایک مستحکم سہارے پر مائیکروٹونل لکیروں اور آرائش سے رنگ بھرتے ہیں۔</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. صوتی معیار</strong>
              <span>ہموار کورڈ امتزاج بمقابلہ بالی کی لہر دار گونج (<em>Ombak</em>)، ستار کے جَواری برج کی جھنکار یا بانسری کی سانس بھری نرمی۔</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. وقت اور تال کا احساس</strong>
              <span>خطی 3/4 اور 4/4 بارز بمقابلہ دائرہ دار <em>تال</em> چکر، غیر متناسب 12/8 ٹائم لائنز یا بامعنی وقفے (<em>Ma</em>)۔</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>اس سے آپ کی سماعت کو کیا حاصل ہوتا ہے؟</strong> ہر روایت ایک خاص سمعی طاقت نکھارتی ہے: مغربی نظام کورڈز کے کردار اور کلید تبدیلی سکھاتا ہے؛ مقام اور راگ آپ کے <strong>مائیکروٹونل ریڈار</strong> اور گانے یا ساز کی باریک درستگی کو تیز کرتے ہیں؛ گیملان اور افریقی پولی ردم مشینی گنتی سے آزاد کر کے تال کو پورے وجود میں اتار دیتے ہیں۔ Lauscher میں وقفے سننے کی مشق دراصل <em>لیبل رٹنے کے بجائے سُروں کے زندہ رشتے پہچاننے</em> کا فن ہے — اور یہی تجسس دنیا کی ہر موسیقی کے دروازے کھول دیتا ہے۔
        </div>
      </div>
    `},{"id":"art-mnemonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/><path d=\"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1.1 2h5.8c.1-.8.5-1.5 1.1-2A7 7 0 0 0 12 2z\"/></svg>","badgeClass":"badge-peach","title":"موسیقی کے یادداشتی جملے اور آسان گر","subtitle":"دائرہ خمس (Circle of Fifths)، نوٹیشن، کھلے تاروں، انٹرولز اور تال کے لیے مشہور یادداشتی طریقے","tag":"یادداشت اور مشق","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">یادداشت اور مشق</span>
        <h2>موسیقی کے ایسے آسان گر جو عمر بھر یاد رہیں</h2>
        <p class="article-lead">
          انسان کوئی مزے دار جملہ یا تال والا لفظ چند سیکنڈ میں یاد کر لیتا ہے، جبکہ محض سُروں کے ناموں کی خشک فہرست پانچ منٹ میں ذہن سے نکل جاتی ہے۔ انسانی دماغ <strong>تصویروں، کہانیوں، قافیے اور تال</strong> کے لیے بنا ہے۔ یہاں موسیقی سیکھنے کے سب سے مشہور اور کارآمد یادداشتی طریقے یکجا کیے گئے ہیں۔
        </p>

        <h3>1. دائرہ خمس (Circle of Fifths) اور شارپ/فلیٹ کی ترتیب</h3>
        <p>
          نوٹیشن میں شارپ (<strong>♯</strong>) اور فلیٹ (<strong>♭</strong>) ہمیشہ ایک ہی مقررہ ترتیب سے آتے ہیں — اور دونوں ترتیبیں ایک دوسرے کا بالکل الٹ آئینہ ہیں:
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>شارپ (♯) کی ترتیب: F – C – G – D – A – E – B</h5>
            <p>
              <strong>“<u>F</u>ather <u>C</u>harles <u>G</u>oes <u>D</u>own <u>A</u>nd <u>E</u>nds <u>B</u>attle”</strong><br>
              <em>متبادل:</em> “<strong>F</strong>at <strong>C</strong>ats <strong>G</strong>o <strong>D</strong>own <strong>A</strong>lleys <strong>E</strong>ating <strong>B</strong>irds”۔<br>
              C (0) سے گھڑی کی سمت میجر کلیدیں: <strong>G</strong> (1♯)، <strong>D</strong> (2♯)، <strong>A</strong> (3♯)، <strong>E</strong> (4♯)، <strong>B</strong> (5♯)، <strong>F♯</strong> (6♯)۔
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>فلیٹ (♭) کی ترتیب: B – E – A – D – G – C – F</h5>
            <p>
              <strong>“<u>B</u>attle <u>E</u>nds <u>A</u>nd <u>D</u>own <u>G</u>oes <u>C</u>harles’ <u>F</u>ather”</strong><br>
              <em>شارٹ کٹ:</em> لفظ <strong><u>BEAD</u></strong> + <strong><u>G</u></strong>reatest <strong><u>C</u></strong>ommon <strong><u>F</u></strong>actor!<br>
              گھڑی کے الٹ سمت میجر کلیدیں: <strong>F</strong> (1♭)، <strong>B♭</strong> (2♭)، <strong>E♭</strong> (3♭)، <strong>A♭</strong> (4♭)، <strong>D♭</strong> (5♭)، <strong>G♭</strong> (6♭)۔
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>کلید (Key Signature) فوراً پہچاننے کے دو اصول</h4>
          <ul class="article-steps-list">
            <li><strong>شارپ (♯) کے لیے:</strong> دائیں جانب کا <em>آخری شارپ</em> ہمیشہ <strong>لیڈنگ ٹون (Ti / ساتواں درجہ)</strong> ہوتا ہے۔ اس سے <strong>ایک نیم سُر اوپر</strong> جائیں تو میجر کلید مل جاتی ہے! (مثال: آخری شارپ <em>C♯</em> → ایک نیم سُر اوپر = <strong>D میجر</strong>)۔</li>
            <li><strong>فلیٹ (♭) کے لیے:</strong> <em>آخری سے پہلے والا فلیٹ</em> خود میجر کلید کا نام ہوتا ہے! (مثال: 3 فلیٹ = B♭، <strong>E♭</strong>، A♭ → <strong>E♭ میجر</strong>۔ صرف 1♭ = <strong>F میجر</strong> الگ یاد رکھیں)۔</li>
            <li><strong>متعلقہ مائنر کلید:</strong> میجر بنیادی سُر سے <strong>3 نیم سُر (مائنر تھرڈ) نیچے</strong> اتریں (C میجر → A مائنر، G میجر → E مائنر)۔</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ انٹرایکٹو دائرہ خمس کھولیں</button>
        </div>

        <h3>2. اسٹاف کی لکیریں اور خانے (Treble، Bass اور Alto کلیف)</h3>
        <p>
          اسٹاف کے یادداشتی جملے ہمیشہ <strong>سب سے نیچے والی لکیر یا خانے سے اوپر کی طرف</strong> پڑھے جاتے ہیں:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>ٹریبل کلیف • 4 خانے: F – A – C – E</strong>
              <span>خانوں کے حروف مل کر سیدھا لفظ <strong>“FACE”</strong> بناتے ہیں (“Face in the space!”)۔</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>ٹریبل کلیف • 5 لکیریں: E – G – B – D – F</strong>
              <span><em>“<strong>E</strong>very <strong>G</strong>ood <strong>B</strong>oy <strong>D</strong>oes <strong>F</strong>ine”</em>۔</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>بیس کلیف • 5 لکیریں: G – B – D – F – A</strong>
              <span><em>“<strong>G</strong>ood <strong>B</strong>oys <strong>D</strong>o <strong>F</strong>ine <strong>A</strong>lways”</em>۔</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>بیس کلیف • 4 خانے: A – C – E – G</strong>
              <span><em>“<strong>A</strong>ll <strong>C</strong>ows <strong>E</strong>at <strong>G</strong>rass”</em>۔</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>تین کلیف کے نشانی نقاط (G، F اور C کلیف)</strong>
              <span>• <strong>ٹریبل = G کلیف:</strong> اندرونی گول گھماؤ دوسری لکیر (<strong>G4</strong>) کے گرد بنتا ہے۔<br>• <strong>بیس = F کلیف:</strong> دونوں نقطے چوتھی لکیر (<strong>F3</strong>) کے اوپر نیچے ہوتے ہیں۔<br>• <strong>آلٹو = C کلیف:</strong> درمیانی نوک سیدھی تیسری لکیر = <strong>درمیانی C (C4)</strong> کی طرف اشارہ کرتی ہے!</span>
            </div>
          </div>
        </div>

        <h3>3. گٹار، بیس، وائلن اور یوکولیلے کے کھلے تار</h3>
        <p>
          تاروں کی تمام ترتیبیں <strong>سب سے گہرے (موٹے) تار سے سب سے باریک (اونچے) تار</strong> تک پڑھی جاتی ہیں:
        </p>
        <ul class="article-steps-list">
          <li><strong>گٹار (6 تار: E – A – D – G – B – E):</strong> <em>“<strong>E</strong>ddy <strong>A</strong>te <strong>D</strong>ynamite, <strong>G</strong>ood <strong>B</strong>ye <strong>E</strong>ddy”</em> یا <em>“<strong>E</strong>lephants <strong>A</strong>nd <strong>D</strong>onkeys <strong>G</strong>row <strong>B</strong>ig <strong>E</strong>ars”</em>۔</li>
          <li><strong>بیس گٹار اور ڈبل بیس (4 تار: E – A – D – G):</strong> گٹار کے پہلے چار موٹے تاروں کی وہی ترتیب، مگر ایک آکٹیو نیچے؛ ہر تار میں پرفیکٹ فورتھ کا فاصلہ۔</li>
          <li><strong>وائلن (4 تار: G – D – A – E):</strong> <em>“<strong>G</strong>ood <strong>D</strong>ogs <strong>A</strong>lways <strong>E</strong>at”</em> — اوپر جاتے پرفیکٹ ففتھ کے فاصلے!</li>
          <li><strong>وایولا اور چیلو (4 تار: C – G – D – A):</strong> <em>“<strong>C</strong>ats <strong>G</strong>o <strong>D</strong>own <strong>A</strong>lleys”</em> — C سے شروع ہونے والے پرفیکٹ ففتھ۔</li>
          <li><strong>یوکولیلے (G – C – E – A):</strong> <em>“<strong>G</strong>ood <strong>C</strong>ooks <strong>E</strong>at <strong>A</strong> Lot”</em> — کان سے سر کرنے کے لیے مشہور دھن <em>“My Dog Has Fleas”</em> استعمال ہوتی ہے! اس قاعدے کی ایک استثنا: G کا تار اونچا سر کیا جاتا ہے، سب سے گہرا تار C ہے۔</li>
        </ul>

        <h3>4. انٹرولز کے لیے دھنوں کے لنگر (براہِ راست آڈیو کے ساتھ)</h3>
        <p>
          ہر انٹرول کی چھلانگ کو کسی ایسی معروف دھن کے آغاز سے جوڑ لیں جو آپ کو پہلے سے ازبر ہو:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>مائنر سیکنڈ (1 نیم سُر) اور میجر سیکنڈ (2 نیم سُر)</strong>
              <span>• <strong>مائنر سیکنڈ:</strong> اوپر <em>Jaws (Theme)</em> / نیچے <em>Für Elise</em>۔<br>• <strong>میجر سیکنڈ:</strong> <em>Happy Birthday</em> (سُر 2→3) یا <em>Frère Jacques</em>۔</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ m2</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>مائنر تھرڈ (3 نیم سُر) اور میجر تھرڈ (4 نیم سُر)</strong>
              <span>• <strong>مائنر تھرڈ:</strong> اوپر <em>Greensleeves</em> / نیچے <em>Hey Jude</em>۔<br>• <strong>میجر تھرڈ:</strong> اوپر <em>Oh When the Saints</em> / نیچے <em>Summertime</em>۔</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ M3</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>پرفیکٹ فورتھ (5 نیم سُر) اور ٹرائیٹون (6 نیم سُر)</strong>
              <span>• <strong>پرفیکٹ فورتھ:</strong> <em>Here Comes the Bride</em> یا <em>Amazing Grace</em>۔<br>• <strong>ٹرائیٹون:</strong> <em>The Simpsons</em> یا <em>Maria (West Side Story)</em>۔</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ ٹرائیٹون</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>پرفیکٹ ففتھ (7 نیم سُر)، میجر سکستھ (9 نیم سُر) اور آکٹیو (12 نیم سُر)</strong>
              <span>• <strong>پرفیکٹ ففتھ:</strong> <em>Star Wars (Main Title)</em> یا <em>Twinkle, Twinkle, Little Star</em> (پہلے “twinkle” سے دوسرے تک)۔<br>• <strong>میجر سکستھ:</strong> <em>My Bonnie Lies Over the Ocean</em>۔<br>• <strong>آکٹیو:</strong> <em>Somewhere Over the Rainbow</em>۔</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ P5</button>
          </div>
        </div>

        <h3>5. موڈز، ٹرائڈز اور تال کے بول</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>ساتوں موڈز کی ترتیب (سفید چابیاں C سے B تک)</h5>
            <p>
              <strong><u>I</u>onian – <u>D</u>orian – <u>P</u>hrygian – <u>L</u>ydian – <u>M</u>ixolydian – <u>A</u>eolian – <u>L</u>ocrian</strong><br>
              جملہ: <em>“<strong>I</strong> <strong>D</strong>on’t <strong>P</strong>articularly <strong>L</strong>ike <strong>M</strong>odes <strong>A</strong> <strong>L</strong>ot”</em>۔<br>
              <strong>رنگین سُر سے فوری پہچان:</strong><br>
              • میجر + چمکدار <strong>⁦♯4⁩</strong> = <strong>لڈین (Lydian)</strong><br>
              • میجر + بلوزی <strong>⁦♭7⁩</strong> = <strong>مکسولڈین (Mixolydian)</strong><br>
              • مائنر + روشن <strong>⁦♮6⁩</strong> = <strong>ڈورین (Dorian)</strong><br>
              • مائنر + پراسرار <strong>⁦♭2⁩</strong> = <strong>فریجین (Phrygian)</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>تال کے بول اور ٹرائڈ فارمولے</h5>
            <p>
              <strong>تقسیم کو بلند آواز میں بول کر محسوس کریں:</strong><br>
              • کواٹر نوٹ (♩): <em>“Pie”</em> / <em>“Walk”</em> (1 ضرب)<br>
              • دو ایٹتھ نوٹس (♪♪): <em>“Ap-ple”</em> / <em>“Run-ning”</em> (2 برابر حصے)<br>
              • ٹرپلٹ (3 فی بیٹ): <em>“Pine-ap-ple”</em> / <em>“Tri-po-let”</em><br>
              • چار سکسٹینتھ (4 فی بیٹ): <em>“Wa-ter-me-lon”</em> / <em>“A-vo-ca-do”</em><br>
              <strong>ٹرائڈ کا نیم سُر نسخہ:</strong><br>
              • <strong>میجر = 4 + 3</strong> • <strong>مائنر = 3 + 4</strong><br>
              • <strong>ڈمنشڈ = 3 + 3</strong> • <strong>آگمینٹڈ = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `},{"id":"art-nashville-number-system","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3.5\" width=\"18\" height=\"17\" rx=\"2.5\"/><line x1=\"3\" y1=\"12\" x2=\"21\" y2=\"12\" opacity=\"0.55\"/><line x1=\"12\" y1=\"3.5\" x2=\"12\" y2=\"20.5\" opacity=\"0.55\"/><text x=\"7.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">1</text><text x=\"16.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"7.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">5</text><text x=\"16.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"5.8\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">6-</text></svg>","badgeClass":"badge-peach","title":"نیش وِل نمبر سسٹم","subtitle":"کس طرح کورڈ کے ناموں کے بجائے ہندسے پورے بینڈ کو لمحوں میں اسکیل بدلنے دیتے ہیں","tag":"اسٹوڈیو اور مشق","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">اسٹوڈیو پریکٹس اور ہارمونی</span>
        <h2>نیش وِل نمبر سسٹم (Nashville Number System)</h2>
        <p class="article-lead">
          ایک اسٹوڈیو سیشن کا تصور کریں: پانچ موسیقار پہلی بار کوئی گانا سنتے ہیں، تین منٹ میں ایک صفحے پر <strong>1 – 5 – 6- – 4</strong> جیسے ہندسے لکھتے ہیں، اور جب گلوکار کہتا ہے <em>«آؤ ایک پورا سر نیچے گاتے ہیں!»</em> تو کسی کو ایک بھی ہندسہ نہیں بدلنا پڑتا۔ یہی <strong>نیش وِل نمبر سسٹم</strong> کا کمال ہے۔
        </p>

        <h3>1. یہ نظام کیسے شروع ہوا؟</h3>
        <p>
          اس کی جڑیں <strong>1950 کی دہائی کے آخر میں نیش وِل</strong> کی مشہور <em>Music Row</em> میں ہیں:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>نیل میتھیوز جونیئر اور دی جارڈنیئرز (1950 کی دہائی کے آخر میں):</strong> ایلوس پریسلے اور کنٹری گلوکاروں کے ساتھ بیکنگ ووکلز گاتے ہوئے روزانہ کی تبدیل کرنا پڑتی تھی۔ نیل میتھیوز نے فکسڈ حروف کے بجائے اسکیل کے ہندسوں سے کورڈ لکھنا شروع کیے۔
          </li>
          <li>
            <strong>چارلی مکائے اور اسٹوڈیو بینڈز (1960 کی دہائی):</strong> ملٹی انسٹرومینٹلسٹ <strong>چارلی مکائے</strong> نے اس طریقے کو پورے ردم سیکشن (گٹار، باس، پیانو، ڈرمز) کے لیے معیاری چارٹ کی شکل دی، جہاں مختصر سیشنز میں بغیر نوٹیشن شیٹ کے کئی گانے ریکارڈ کیے جاتے تھے۔
          </li>
          <li>
            <strong>اسٹوڈیو کوڈ سے عالمی معیار تک:</strong> ایک ہی چارٹ تمام 12 کیز میں فوراً کام کرتا ہے، اس لیے آج یہ پاپ، راک، گوسپل اور لائیو بینڈز میں دنیا بھر میں استعمال ہوتا ہے۔
          </li>
        </ul>

        <h3>2. یہ کیسے کام کرتا ہے؟</h3>
        <p>
          کورڈ کے مستقل ناموں کے بجائے میجر اسکیل کے <strong>7 درجات کو 1 سے 7</strong> تک نمبر دیے جاتے ہیں اور اوپر صرف ایک بار کی لکھی جاتی ہے (مثلاً <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 — تین میجر کورڈز (ٹانک، سب ڈومیننٹ، ڈومیننٹ)</strong>
              <span>بغیر علامت کے: C میجر میں یہ <strong>C (1)</strong>، <strong>F (4)</strong> اور <strong>G (5)</strong> ہیں۔</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- — تین مائنر کورڈز</strong>
              <span>مائنس (<strong>-</strong>) یا <strong>m</strong> مائنر کی علامت ہے: C میجر میں <strong>Dm (2-)</strong>، <strong>Em (3-)</strong> اور <strong>Am (6-)</strong>۔</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° — ڈمنشڈ درجہ (یا 5/7)</strong>
              <span>ساتواں درجہ ڈمنشڈ ہوتا ہے (C میں <strong>B°</strong>)، لیکن پاپ اور کنٹری میں اکثر <strong>5/7</strong> (G/B) استعمال ہوتا ہے۔</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>عربی ہندسے بمقابلہ رومن ہندسے (I – V – vi – IV)</h4>
          <p>
            موسیقی کے لحاظ سے دونوں کا مطلب بالکل ایک ہے، لیکن اسٹوڈیو میں عربی ہندسے ہاتھ سے تیزی سے لکھے جا سکتے ہیں اور دور سے بغیر غلطی پڑھے جا سکتے ہیں۔
          </p>
        </div>

        <h3>3. چارٹ کی اہم علامات (اسٹوڈیو مختصر علامات)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">مائنس (یا m) = مائنر کورڈ</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">سلیش = متبادل باس نوٹ پر کورڈ</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">انڈر لائن = ایک بار میں 2 کورڈز (Split Bar)</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">ڈائمنڈ = ایک بار بجا کر گونجنے دیں</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">دائرہ = ڈمنشڈ ٹرائڈ</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">پُش = سنکوپیشن کے ساتھ پیشگی آغاز</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li><strong>1 ہندسہ = 1 پورا بار:</strong> عام طور پر 4 بیٹس۔</li>
          <li><strong>مائنر گانے:</strong> اسٹوڈیو میں اکثر انہیں متوازی میجر کے حوالے سے (<strong>6-</strong> سے شروع کر کے) لکھا جاتا ہے۔</li>
        </ul>

        <h3>4. عام اسٹوڈیو رنگ اور سلیش کورڈز</h3>
        <p>
          بنیادی 7 درجات کے علاوہ یہ چھ اسٹوڈیو کورڈز جدید کنٹری، پاپ اور گوسپل چارٹس میں بار بار آتے ہیں (مثال <strong>C میجر</strong> میں):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row"><div><strong>1/3 (C/E) — تیسرے باس پر پہلا درجہ</strong><span><strong>1 → 1/3 → 4</strong> (C → C/E → F) کو رواں باس لائن سے جوڑتا ہے۔</span></div></div>
          <div class="song-cheat-row"><div><strong>4/5 (F/G) — گوسپل/پاپ سسپنشن</strong><span><strong>1</strong> پر ختم ہونے سے پہلے خوبصورت اور گرم تناؤ پیدا کرتا ہے۔</span></div></div>
          <div class="song-cheat-row"><div><strong>5/7 (G/B) — 1 کی طرف لیڈنگ ٹون باس</strong><span>اکثر 7° کی جگہ <strong>1 → 5/7 → 6-</strong> میں استعمال ہوتا ہے۔</span></div></div>
          <div class="song-cheat-row"><div><strong>⁦♭7⁩ (B♭) — راک اور کنٹری رنگ</strong><span>مکسولیڈین انداز (<strong>1 – ⁦♭7⁩ – 4 – 1</strong>) کے لیے مشہور۔</span></div></div>
          <div class="song-cheat-row"><div><strong>4- (Fm) — مائنر سب ڈومیننٹ</strong><span><strong>4 → 4- → 1</strong> فوری جذباتی گہرائی لاتا ہے۔</span></div></div>
          <div class="song-cheat-row"><div><strong>2 (D میجر) — ثانوی ڈومیننٹ → 5</strong><span>مائنس کے بغیر میجر 2 سیدھا <strong>5</strong> کی طرف کھینچتا ہے (D → G → C)۔</span></div></div>
        </div>

        <div class="article-highlight-box">
          <h4>انٹرایکٹو ڈایاگرام میں براہِ راست آزمائیں</h4>
          <p>
            <strong>نیش وِل نمبر سسٹم ٹول</strong> کھول کر تمام 12 کیز اور کورڈز سنیں، اور علیحدہ <strong>کیپو ٹرانسلیٹر</strong> میں اصل کی، فریٹ اور گٹار شیپس کو فوراً تبدیل کریں:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ نیش وِل ٹول کھولیں</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ کیپو ٹرانسلیٹر کھولیں</button>
        </div>
      </div>
    `},{"id":"art-review-mistakes","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 12a8.5 8.5 0 0 1 14.6-5.9L20.5 8.5\"/><path d=\"M20.5 3.5v5h-5\"/><path d=\"M20.5 12a8.5 8.5 0 0 1-14.6 5.9L3.5 15.5\"/><path d=\"M3.5 20.5v-5h5\"/><path d=\"M10 12.2l1.6 1.6 3-3.3\"/></svg>","badgeClass":"badge-sage","title":"میری غلطیاں بار بار کیوں آتی ہیں؟","subtitle":"Lauscher آپ کی الجھنوں کو کیسے دہراتا ہے – اور وقفے وقفے سے سیکھنا اتنا مؤثر کیوں ہے","tag":"سیکھنا اور طریقہ","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">منظم سیکھنا</span>
        <h2>آپ کی غلطیاں آپ کا ذاتی مشق کا منصوبہ ہیں</h2>
        <p class="article-lead">
          شاید آپ نے دیکھا ہو: آپ نے ابھی چھوٹے سکستھ کو بڑا سمجھا، اور چند سوالوں بعد وہی چھوٹا سکستھ پھر سامنے آ جاتا ہے۔ یہ اتفاق نہیں۔ Lauscher یاد رکھتا ہے کہ آپ کیا الجھاتے ہیں اور اسے تب تک واپس لاتا ہے جب تک وہ پکا نہ ہو جائے – نہ پوائنٹس، نہ گنتی، خاموشی سے پس منظر میں۔
        </p>

        <h3>پس منظر میں کیا ہوتا ہے</h3>
        <ul class="article-steps-list">
          <li><strong>پہلے مختصر وقفہ:</strong> الجھی ہوئی چیز کبھی فوراً واپس نہیں آتی، بلکہ کم از کم 2–3 سوالوں بعد۔ یوں آپ کو اسے واقعی پہچاننا پڑتا ہے، صرف پچھلا جواب یاد کرنا کافی نہیں ہوتا۔</li>
          <li><strong>پھر بڑھتے ہوئے وقفوں سے:</strong> پہلے درست جواب کے بعد 5–8 سوال، پھر 8–11 سوال انتظار ہوتا ہے۔ ہر وقفہ تھوڑا لمبا ہوتا ہے – علم بالکل اسی طرح طویل مدتی یادداشت میں جاتا ہے۔</li>
          <li><strong>جب تک واقعی پکا نہ ہو:</strong> کوئی چیز تبھی مکمل سمجھی جاتی ہے جب وہ پہلی کوشش میں 2 بار درست ہو۔ اگر آپ نے اسے کئی بار الجھایا ہو تو 3 بار۔</li>
          <li><strong>دوسرا پہلو بھی:</strong> جو جواب آپ نے غلطی سے چنا تھا، وہ بھی ایک بار آتا ہے۔ ہر الجھن کے دو پہلو ہوتے ہیں – آپ دونوں کی مشق کرتے ہیں۔</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>ایک نشست میں یہ کچھ یوں ہو سکتا ہے:</strong></div>
          <div>سوال 4: آپ چھوٹے سکستھ کو بڑا سکستھ سنتے ہیں۔ ✗</div>
          <div>سوال 7: چھوٹا سکستھ واپس آتا ہے – اس بار درست۔ ✓</div>
          <div>سوال 8: موازنے کے لیے ایک بار بڑا سکستھ بجتا ہے۔</div>
          <div>سوال 14: ایک بار پھر چھوٹا سکستھ – پھر درست۔ ✓ پکا ہو گیا!</div>
        </div>

        <h3>دنوں کے دوران: آپ کی کمزوری کے وزن</h3>
        <p>
          نشست کی یادداشت صرف تب تک کام کرتی ہے جب تک ایپ کھلی ہو۔ تاکہ مشکل چیزیں دوبارہ شروع کرنے کے بعد گم نہ ہوں، Lauscher چھوٹے چھوٹے <strong>کمزوری کے وزن</strong> بھی رکھتا ہے: ہر غلطی کسی چیز کا وزن بڑھاتی ہے، پہلی کوشش میں ہر درست جواب اسے کم کرتا ہے۔ عام بے ترتیب انتخاب میں مشکل چیزیں یوں چار گنا تک زیادہ آتی ہیں۔
        </p>
        <p>
          اور چونکہ ترقی حقیقی ہوتی ہے، وزن خود بخود کم ہوتے جاتے ہیں: چار دن بعد پرانی غلطی صرف آدھی گنی جاتی ہے۔ جو آپ نے اس دوران سیکھ لیا، وہ خود عام ذخیرے میں لوٹ جاتا ہے۔
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>یہ کہاں کام کرتا ہے</h5>
            <p>مقررہ جوابات والی تمام مشقوں میں: وقفے، کورڈز، کیڈنس کے درجے، موڈز، سولفیج، نوٹ پڑھنا، تال کے پیمانے اور فریکوئنسی بینڈ۔</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>جان بوجھ کر کہاں نہیں</h5>
            <p>امتحان منصفانہ طور پر بے ترتیب رہتے ہیں، اور صرف سننے کا موڈ جانچا نہیں جاتا۔ وزن صرف آپ کے آلے پر مقامی طور پر محفوظ ہوتے ہیں اور پروفائل بیک اپ میں شامل ہوتے ہیں۔</p>
          </div>
        </div>

        <h3>یہ اتنا اچھا کیوں کام کرتا ہے</h3>
        <ul class="article-steps-list">
          <li><strong>وقفے وقفے سے دہرانا:</strong> ہرمن ایبنگ ہاؤس نے انیسویں صدی میں ہی بھولنے کا خم بیان کیا تھا۔ تب سے یادداشت کی تحقیق بار بار اس کی تصدیق کرتی ہے: جو چیز بڑھتے وقفوں سے دہرائی جائے، وہ ایک ہی بار میں رٹی گئی چیز سے کہیں زیادہ دیر یاد رہتی ہے۔</li>
          <li><strong>دوبارہ سننے کے بجائے یاد کرنا:</strong> ہر دہرائی ایک چھوٹا سا امتحان ہے۔ فعال طور پر یاد کرنا یادداشت کے نشان کو محض دوبارہ سننے سے زیادہ مضبوط کرتا ہے۔</li>
          <li><strong>اس کے بعد ساتھ ساتھ سنتے رہنا:</strong> غالباً دونوں مل کر سب سے اچھا کام کرتے ہیں۔ مشق کے بعد «صرف سنیں» آن کریں اور کوئی اور کام کرتے ہوئے یہی آوازیں چند منٹ مزید چلنے دیں۔</li>
          <li><strong>تضاد کان کو تیز کرتا ہے:</strong> ملتی جلتی آوازیں ساتھ ساتھ سننے سے آپ کا کان وہی فرق سیکھتا ہے جو اہم ہے۔</li>
        </ul>

        <div class="article-highlight-box">
          <h4>سننے کا امتحان: ایک عام الجھن</h4>
          <p>چھوٹا اور بڑا سکستھ صرف آدھے سُر کا فرق رکھتے ہیں۔ دونوں کو یکے بعد دیگرے سنیں اور رنگ پر دھیان دیں: نرم اور اداس – یا کھلا اور روشن؟</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ چھوٹا سکستھ</button>
            <button class="btn-tool" data-play-int-asc="9">▶ بڑا سکستھ</button>
          </div>
        </div>

        <h3>اس سے زیادہ سے زیادہ فائدہ کیسے اٹھائیں</h3>
        <ul class="article-steps-list">
          <li><strong>غلطیوں کو نظر انداز نہ کریں:</strong> غلط جواب کے بعد A/B موازنے کے بٹن استعمال کریں اور دونوں آوازیں دھیان سے سنیں۔</li>
          <li><strong>مختصر اور بار بار:</strong> ہفتے بھر میں پھیلی چند مختصر نشستیں بڑھتے وقفوں کے ساتھ بالکل موزوں ہیں۔</li>
          <li><strong>اندازے کے بجائے سنیں:</strong> ایک ایماندار غلطی خوش قسمت اندازے سے زیادہ مدد کرتی ہے – یہ ٹھیک ٹھیک دکھاتی ہے کہ آپ کے کان کو ابھی کہاں مشق کی ضرورت ہے۔</li>
        </ul>
      </div>
    `},{"id":"art-modes-colors","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 20h4v-3.5h4V13h4V9.5h4V6\"/><circle cx=\"19\" cy=\"4.5\" r=\"1.6\"/><path d=\"M3 20h18\"/></svg>","badgeClass":"badge-lilac","title":"ڈورین موڈ سانتانا جیسا کیوں لگتا ہے؟","subtitle":"ایک سُر فرق پیدا کرتا ہے: یوں آپ موڈز کو ان کے خاص سُر سے پہچانتے ہیں","tag":"موڈز اور آواز کا رنگ","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">موڈز سننا</span>
        <h2>انہی سات سُروں سے سات رنگ</h2>
        <p class="article-lead">
          پیانو پر صرف سفید کیز بجائیں – ایک بار C سے C تک، ایک بار D سے D تک۔ یہ بالکل وہی سُر ہیں، پھر بھی ایک بچوں کے گیت جیسا لگتا ہے اور دوسرا سانتانا کے <em>«Oye Como Va»</em> جیسا۔ وجہ: جب ٹانک کھسکتا ہے تو «گھر» بھی کھسکتا ہے، اور آدھے سُر دوسری جگہوں پر آ جاتے ہیں۔ یہی ہر موڈ کو اس کا رنگ دیتا ہے۔
        </p>

        <h3>ترکیب: ہمیشہ میجر یا مائنر سے موازنہ کریں</h3>
        <p>
          کوئی بھی سات موڈز کو کان سے رٹتا نہیں۔ تربیت یافتہ کان خود سے دو سوال پوچھتے ہیں: <strong>بنیادی کورڈ میجر لگتا ہے یا مائنر؟</strong> پھر: <strong>کون سا ایک سُر عام میجر یا مائنر سے مختلف ہے؟</strong> یہی سُر <strong>خاص سُر</strong> ہے – موڈ کی پوری شخصیت۔
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>لِڈین = میجر مع ⁦♯4⁩</h5>
            <p>بڑھا ہوا فورتھ میجر کو زمین سے اٹھا دیتا ہے: تیرتا ہوا، مسحور، فلمی۔ جان ولیمز کی فلمی موسیقی، <em>دی سمپسنز</em> کے آغاز اور جو سیٹریانی میں عام ہے۔</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ خاص موڑ</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ جھولا I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>مکسولیڈین = میجر مع ⁦♭7⁩</h5>
            <p>چھوٹا سیونتھ میجر کو زمینی، بے فکر اور راک جیسا بناتا ہے – بے چین لیڈنگ ٹون کے بغیر۔ آپ اسے <em>«Sweet Home Alabama»</em>، <em>«Norwegian Wood»</em> اور بے شمار راک و فوک رفز میں سنتے ہیں۔</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ خاص موڑ</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ جھولا ⁦I – ♭VII⁩</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>ڈورین = مائنر مع ⁦♮6⁩</h5>
            <p>بڑا سکستھ مائنر کو روشن کرتا ہے: پُرسکون، گروووی، تھوڑا امید بھرا۔ <em>«Oye Como Va»</em>، مائلز ڈیوس کا <em>«So What»</em> اور <em>«Scarborough Fair»</em> اسی سے زندہ ہیں۔</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ خاص موڑ</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ جھولا i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>فریجین = مائنر مع ⁦♭2⁩</h5>
            <p>ٹانک کے بالکل اوپر چھوٹا سیکنڈ تاریک، ہسپانوی اور خطرناک لگتا ہے – فلامینکو اور میٹل رفز اسے پسند کرتے ہیں۔</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ خاص موڑ</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ جھولا ⁦i – ♭II⁩</button>
            </div>
          </div>
        </div>

        <h3>ایک سُر کے فرق والے پڑوسی</h3>
        <p>سب سے زیادہ الجھن ان دو موڈز میں ہوتی ہے جو صرف ایک سُر سے مختلف ہوں۔ جوڑوں کو یکے بعد دیگرے سنیں، ہمیشہ C سے:</p>
        <p><strong>آئیونین ↔ لِڈین:</strong> صرف فورتھ (F یا F#)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C آئیونین</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ C لِڈین</button>
        </div>
        <p><strong>آئیونین ↔ مکسولیڈین:</strong> صرف سیونتھ (B یا Bb)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C آئیونین</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ C مکسولیڈین</button>
        </div>
        <p><strong>ایولین ↔ ڈورین:</strong> صرف سکستھ (Ab یا A)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C ایولین</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ C ڈورین</button>
        </div>
        <p><strong>ایولین ↔ فریجین:</strong> صرف سیکنڈ (D یا Db)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C ایولین</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ C فریجین</button>
        </div>

        <h3>روشن سے تاریک تک</h3>
        <p>
          اگر آپ ساتوں موڈز کو اس ترتیب سے رکھیں کہ لِڈین کے مقابلے میں کتنے سُر نیچے کیے گئے ہیں، تو روشن ترین سے تاریک ترین آواز تک ایک سیڑھی بنتی ہے: <strong>لِڈین ← آئیونین ← مکسولیڈین ← ڈورین ← ایولین ← فریجین ← لوکرین</strong>۔ ہر قدم ٹھیک ایک سُر نیچے کرتا ہے۔ لوکرین سب سے نیچے ہے: گھٹے ہوئے ففتھ کی وجہ سے اس کا کوئی مستحکم بنیادی کورڈ نہیں، اور یہ تقریباً صرف میٹل اور جاز میں ملتا ہے۔
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">موڈز کی رہنمائی کی طرف →</button>
        </div>

        <div class="article-highlight-box">
          <h4>موڈز کی مشق کے لیے نکات</h4>
          <ul class="article-steps-list">
            <li><strong>پہلے فیصلہ کریں: میجر یا مائنر:</strong> ٹانک کے اوپر تھرڈ انتخاب کو فوراً آدھا کر دیتا ہے۔</li>
            <li><strong>ٹانک ڈرون چالو کریں:</strong> قائم ٹانک کے اوپر آپ خاص سُر کی ہر رگڑ کہیں زیادہ واضح سنتے ہیں۔</li>
            <li><strong>ٹانک گنگنائیں:</strong> دھیان دیں کہ کون سا سُر «اجنبی مگر خوبصورت» لگتا ہے۔ یہ تقریباً ہمیشہ خاص سُر ہوتا ہے۔</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-frequency-words","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 21v-6\"/><path d=\"M5 11V3\"/><path d=\"M12 21v-9\"/><path d=\"M12 8V3\"/><path d=\"M19 21v-4\"/><path d=\"M19 13V3\"/><path d=\"M2.5 15h5\"/><path d=\"M9.5 8h5\"/><path d=\"M16.5 17h5\"/></svg>","badgeClass":"badge-peach","title":"مِڈز، تیزی اور ہوا","subtitle":"ساؤنڈ انجینئر فریکوئنسیوں کے بارے میں کیسے بات کرتے ہیں – اور پروڈکشن مشقوں کے بینڈز کا کیا مطلب ہے","tag":"پروڈکشن اور مکس","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">فریکوئنسیاں سننا</span>
        <h2>20 Hz سے 20 kHz تک کا نقشہ</h2>
        <p class="article-lead">
          اسٹوڈیو میں تقریباً کوئی نہیں کہتا: «براہ کرم 2.5 kHz پر 3 dB بڑھا دیں۔» بلکہ کہا جاتا ہے: «گٹار میں تیزی کی کمی ہے»، «مکس دھندلا ہے» یا «آواز کو تھوڑی ہوا دیں»۔ ان تصویروں کے پیچھے کافی واضح فریکوئنسی رینجز ہوتی ہیں۔ انہیں جان کر آپ مکس کے مشورے فوراً سمجھ جاتے ہیں – اور پروڈکشن مشقوں میں بینڈز جلدی پہچانتے ہیں۔
        </p>

        <p>
          ہمارا کان تقریباً 20 Hz سے 20 kHz تک سنتا ہے، اور اوپری حد عمر کے ساتھ کم ہوتی جاتی ہے۔ چونکہ ہم سُر کی بلندی کو تناسب میں محسوس کرتے ہیں نہ کہ سیدھی لکیر میں، فریکوئنسی کا ہر دُگنا ہونا ایک آکٹیو ہے: 63 ← 125 ← 250 ← 500 Hz کان کو برابر قدم لگتے ہیں، حالانکہ اعداد کی چھلانگ بڑھتی جاتی ہے۔
        </p>

        <div class="article-highlight-box">
          <h4>سننے کا امتحان: پورے اسپیکٹرم میں ایک بار</h4>
          <p>ایک سائن ٹون 63 Hz سے 12 kHz تک بڑے قدموں میں چلتا ہے۔ سب سے گہرے باس اور سب سے اونچے سُروں کے لیے اچھے ہیڈفون چاہییں – فون کے اسپیکر انہیں مشکل سے بجاتے ہیں۔ آہستہ آواز سے شروع کریں!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ سائن سفر 63 Hz ← 12 kHz</button>
        </div>

        <h3>بینڈز اور ان کے عرفی نام</h3>
        <p>ہر بٹن پنک نوائز بجاتا ہے، پہلے سیدھا، پھر اس بینڈ میں زوردار اضافے کے ساتھ – بالکل EQ مشق کی طرح۔ دھیان دیں کہ کیا بدلتا ہے، اور اس کے لیے اپنا لفظ ڈھونڈیں۔</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>باس: بنیاد اور دھمک</h5>
            <p>یہاں کِک ڈرم، باس اور نچلے سازوں کے بنیادی سُر رہتے ہیں۔ سب باس آپ سننے سے زیادہ جسم سے محسوس کرتے ہیں۔ زیادہ: گونج دار۔ کم: پتلا اور بے جان۔</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>نچلا درمیانہ: گرمی یا دھند</h5>
            <p>تقریباً ہر ساز کی یہاں توانائی ہوتی ہے، اس لیے یہ حصہ جلدی جمع ہو جاتا ہے۔ تھوڑا ہو تو گرم اور بھرپور، زیادہ ہو تو دھندلا یا «گتے جیسا»۔ مکس میں سب سے زیادہ یہیں کاٹا جاتا ہے۔</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>درمیانہ: جسم اور مرکز</h5>
            <p>گٹار، پیانو اور آواز کا مرکز۔ زیادہ ہو تو ناک سے نکلتا، ٹین جیسا یا فون جیسا لگتا ہے، کم ہو تو کھوکھلا۔ یہیں طے ہوتا ہے کہ ساز پہچانا جائے گا یا نہیں۔</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>موجودگی: تیزی اور وضاحت</h5>
            <p>یہاں ہمارا کان سب سے زیادہ حساس ہے۔ ہلکا سا اضافہ آواز اور گٹار کو آگے لاتا ہے اور حروفِ صحیح کو واضح کرتا ہے۔ زیادہ ہو تو جلدی سخت، جارحانہ اور تھکا دینے والا ہو جاتا ہے۔</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>اونچے سُر: چمک اور ہوا</h5>
            <p>6–8 kHz کے آس پاس سیٹی جیسی آوازیں اور جھانجھ ہوتے ہیں (زیادہ: تیز اور سنسناتی)، اس سے اوپر چمک اور «ہوا» جو مکس کو کھلا اور نفیس بناتی ہے۔</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>اعداد کے بجائے الفاظ کیوں؟</h3>
        <p>
          اعداد درست ہوتے ہیں، الفاظ وہ بیان کرتے ہیں جو آپ سنتے ہیں۔ مزید یہ کہ ہر فریکوئنسی دراصل ایک علاقہ ہے: چوڑا EQ (جیسے EQ مشق کے لیول 1 میں) تقریباً ایک آکٹیو پر اثر کرتا ہے، باریک EQ (لیول 3) صرف ایک تنگ پٹی پر۔ اس لیے «تیزی» جیسا لفظ کسی خاص نقطے کے بجائے ایک علاقے کی بات کرتا ہے۔
        </p>
        <div class="k-song-ref">
          <strong>پیشہ ور ترکیب «boost &amp; sweep»:</strong> ساؤنڈ انجینئر ایک تنگ بینڈ کو زور سے بڑھاتے ہیں اور اسے آہستہ آہستہ اسپیکٹرم میں گھماتے ہیں، یہاں تک کہ مسئلہ صاف ابھر آئے۔ بالکل وہیں وہ کاٹتے ہیں۔ EQ مشق بالکل اسی سننے کی تربیت کرتی ہے۔
        </div>

        <h3>اپنے کانوں کی حفاظت کریں</h3>
        <p>
          فریکوئنسی کی مشق کم آواز میں سب سے اچھی ہوتی ہے۔ زیادہ آواز میں باس اور اونچے سُر زیادہ نمایاں ہو جاتے ہیں اور کان جلدی تھک جاتا ہے۔ آواز اتنی رکھیں کہ ساتھ میں عام بات چیت ہو سکے، اور ہر 20–30 منٹ بعد وقفہ لیں۔
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">پروڈکشن رہنمائی کی طرف →</button>
        </div>
      </div>
    `},{"id":"art-temperament","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.5 2.5v8a3.5 3.5 0 0 0 7 0v-8\"/><path d=\"M12 14v7.5\"/><path d=\"M9.5 21.5h5\"/><path d=\"M18.5 5.5c1 1.2 1 3 0 4.2\"/><path d=\"M20.8 3.8c2 2.2 2 5.4 0 7.6\"/></svg>","badgeClass":"badge-sage","title":"پیانو جان بوجھ کر بے سُرا کیوں ہے؟","subtitle":"خالص اور مساوی ٹیمپرامنٹ، فیثاغورثی کوما اور ٹیونر میں «Sweetened» کا مطلب","tag":"ٹیوننگ اور صوتیات","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">ٹیوننگ اور صوتیات</span>
        <h2>ایک سمجھوتہ جو آپ روز سنتے ہیں</h2>
        <p class="article-lead">
          سختی سے دیکھا جائے تو نیا ٹیون کیا ہوا پیانو تقریباً تمام وقفوں میں ہلکا سا بے سُرا ہوتا ہے – اور یہ مکمل طور پر جان بوجھ کر ہے۔ صرف اسی طرح ایک ہی کی بورڈ پر تمام 24 میجر اور مائنر اسکیلز بجائی جا سکتی ہیں۔ اس کے پیچھے ایک حسابی مسئلہ ہے جو موسیقاروں کو 2000 سال سے زیادہ سے مصروف رکھے ہوئے ہے۔
        </p>

        <h3>خالص وقفے: سادہ تناسب</h3>
        <p>
          جب دو سُر ساتھ مل کر خاص طور پر پُرسکون لگتے ہیں، تو ان کی فریکوئنسیاں ایک سادہ تناسب بناتی ہیں: آکٹیو <strong>2 : 1</strong>، ففتھ <strong>3 : 2</strong>، بڑا تھرڈ <strong>5 : 4</strong>۔ تب ان کے اوورٹونز بالکل ملتے ہیں اور کچھ نہیں لرزتا۔
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">مضمون «ہم آہنگی اور بے آہنگی» کی طرف →</button>
        </div>

        <h3>مسئلہ: بارہ ففتھ پورے نہیں بیٹھتے</h3>
        <p>
          بارہ خالص ففتھ ایک کے اوپر ایک رکھیں (C – G – D – A – E – …)، تو آپ سات آکٹیو اوپر پھر C پر پہنچتے ہیں۔ نظریاتی طور پر۔ حقیقت میں ففتھ کا مینار ذرا سا زیادہ اونچا ہوتا ہے: ‎(3/2)¹²‎ تقریباً 129.75 بنتا ہے، جبکہ سات آکٹیو ٹھیک ‎2⁷ = 128‎ ہیں۔ تقریباً 23.5 سینٹ کا یہ فرق – تقریباً آدھے سُر کا چوتھائی – <strong>فیثاغورثی کوما</strong> کہلاتا ہے۔
        </p>
        <div class="article-highlight-box">
          <h4>سننے کا امتحان: کوما</h4>
          <p>پہلے عام C، پھر دونوں ایک ساتھ: بارہ خالص ففتھ کے آخر والا C (ابتدائی آکٹیو میں واپس لایا گیا) اصل C کے ساتھ۔ یہ لرزش وہ فرق ہے جسے نظام میں کہیں غائب ہونا ہے۔</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ اصل C</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ ففتھ والا C + اصل C</button>
          </div>
        </div>

        <h3>حل: تمام آدھے سُر برابر</h3>
        <p><strong>مساوی ٹیمپرامنٹ</strong> کوما کو بارہوں ففتھ میں انصاف سے بانٹ دیتا ہے۔ ہر آدھا سُر بالکل برابر ہوتا ہے (100 سینٹ)۔ نتائج:</p>
        <ul class="article-steps-list">
          <li><strong>ففتھ:</strong> 2 سینٹ سے ذرا کم چھوٹے – عملی طور پر خالص۔ آپ زیادہ سے زیادہ ایک سست لرزش سنتے ہیں۔</li>
          <li><strong>بڑے تھرڈ:</strong> تقریباً 14 سینٹ بڑے۔ دھیان سے سنیں تو آواز میں تیز تھرتھراہٹ محسوس ہوگی۔</li>
          <li><strong>بدلے میں:</strong> ہر اسکیل یکساں اچھی لگتی ہے، اور موڈیولیشن اور ٹرانسپوز بلا روک ٹوک ممکن ہیں۔</li>
        </ul>
        <div class="article-highlight-box">
          <h4>سننے کا امتحان: خالص بمقابلہ مساوی</h4>
          <p>ٹیمپرڈ تھرڈ میں تیز پھڑپھڑاہٹ پر دھیان دیں – خالص تھرڈ میں آواز ٹھہری رہتی ہے۔ ففتھ میں فرق بہت کم ہے۔</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ خالص بڑا تھرڈ (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ ٹیمپرڈ بڑا تھرڈ</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ خالص ففتھ (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ ٹیمپرڈ ففتھ</button>
          </div>
        </div>

        <h3>تاریخ پر ایک نظر</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>فیثاغورثی (قرونِ وسطیٰ)</h5>
            <p>خالص ففتھ، مگر بہت سخت تھرڈ – ایسی موسیقی کے لیے موزوں جو زیادہ تر ففتھ اور آکٹیو پر مبنی ہو۔</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>میین ٹون (نشاۃِ ثانیہ اور ابتدائی باروک)</h5>
            <p>خالص بڑے تھرڈ، مگر ایک ناقابلِ استعمال «بھیڑیا ففتھ»۔ دور کی اسکیلز بے سُری لگتی تھیں اور ان سے بچا جاتا تھا۔</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>ویل ٹیمپرڈ اور مساوی</h5>
            <p>باخ کی <em>Das Wohltemperierte Klavier</em> ‏(1722) نے دکھایا کہ تمام 24 اسکیلز میں بجایا جا سکتا ہے – ابھی ہلکے رنگ کے فرق کے ساتھ۔ مکمل مساوی ٹیوننگ انیسویں صدی میں عام ہوئی اور آج معیار ہے۔</p>
          </div>
        </div>

        <h3>ٹیونر کا اس سے کیا تعلق ہے</h3>
        <ul class="article-steps-list">
          <li><strong>مساوی:</strong> بنیادی ترتیب۔ ہر تار مساوی ٹیمپرامنٹ میں اپنے سُر پر ٹیون ہوتا ہے۔</li>
          <li><strong>سویٹنڈ (گٹار، «انٹونیشن» میں):</strong> فریٹس مساوی ٹیوننگ کے حساب سے لگے ہوتے ہیں، مگر دباتے وقت تار کا تناؤ اور انگلی کا دباؤ کئی سُروں کو ذرا اونچا کر دیتا ہے۔ اس لیے سویٹنڈ زیادہ تر تاروں کو 0.5 سے 2 سینٹ سے کچھ زیادہ نیچا ٹیون کرتا ہے، جبکہ B تار حوالہ رہتا ہے۔ پہلی پوزیشن کے کھلے کورڈز یوں زیادہ بھرپور لگتے ہیں۔</li>
          <li><strong>Railsback (پیانو، «اسٹریچ» میں):</strong> پیانو کے تار سخت ہوتے ہیں، اس لیے ان کے اوورٹونز ذرا اونچے ہوتے ہیں۔ ٹیونر اس لیے آکٹیو کو کھینچتے ہیں: باس نیچے، اونچے سُر اوپر – کناروں پر 30 سینٹ تک۔ یہ خم طبیعیات دان O. L. Railsback کے نام پر ہے۔</li>
          <li><strong>کنسرٹ پِچ:</strong> A کے لیے 440 Hz بین الاقوامی معیار ہے۔ کئی آرکیسٹرا ذرا اونچا، 442 یا 443 Hz پر ٹیون کرتے ہیں، باروک گروپ اکثر نیچے، 415 Hz پر۔ ٹیونر میں آپ اسے A سلائیڈر سے سیٹ کرتے ہیں۔</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>ٹیونر کھولیں →</button>
        </div>
      </div>
    `},{"id":"art-jazz-voicings","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 19h18M3 12h18M3 5h18\"/><circle cx=\"7\" cy=\"19\" r=\"2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"currentColor\"/><circle cx=\"17\" cy=\"5\" r=\"2\" fill=\"currentColor\"/></svg>","badgeClass":"badge-peach","title":"جاز وائسنگز سننا","subtitle":"تھرڈ اور سیونتھ آواز کو کیسے ڈھالتے ہیں اور ففتھ کب فیصلہ کن ہوتا ہے","tag":"جاز ہارمونی","render":() => `
      <div class="article-body">
        <h2>ایک کورڈ، دو وائسنگز</h2>
        <p class="article-lead">وائسنگ سے مراد آوازوں میں کورڈ کے سُروں کی تقسیم ہے۔ C7 کو دو بار سنیں۔ بنیادی سُر C باس میں رہتا ہے۔ کون سا سُر اوپر جاتا ہے؟</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ قریبی C7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ کھلا C7</button>
          <p>تھرڈ یعنی E ایک آکٹیو اوپر چھلانگ لگاتا ہے۔ اب چھوٹا سیونتھ، تھرڈ کے نیچے آ جاتا ہے۔ بین الاقوامی تحریر میں اس سُر کو B♭ اور جرمن تحریر میں B کہا جاتا ہے۔</p>
        </div>
        <h3>آپ کیا چھوڑ سکتے ہیں</h3>
        <p>دونوں مثالوں میں ففتھ یعنی G شامل نہیں ہے۔ C کے اوپر بڑا تھرڈ اور چھوٹا سیونتھ پہلے ہی بتا دیتے ہیں کہ یہ C7 ہے۔ سیونتھ کو ایک سیمی ٹون اوپر اٹھائیں تو Cmaj7 بن جاتا ہے۔ بڑا نائنتھ یعنی D شامل کریں تو Cmaj9 بن جاتا ہے۔</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ ففتھ کے بغیر Cmaj9</button>
        <h3>جب ایک سیمی ٹون فیصلہ کرتا ہے</h3>
        <p>اگلے دو کورڈز میں بنیادی سُر، چھوٹا تھرڈ اور چھوٹا سیونتھ ایک جیسے رہتے ہیں۔ باقی سُروں کے درمیان ففتھ یعنی G پر دھیان دیں۔ دوسری مثال میں یہ ایک سیمی ٹون نیچے اترتا ہے۔</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>یہی ڈمنشڈ ففتھ، ہاف ڈمنشڈ کورڈ کو نمایاں بناتا ہے۔</p>
        </div>
        <p>maj9، ⁦7♭9⁩ اور ⁦7♯9⁩ کی مزید مشق کے لیے «کورڈز (بیک وقت)» کا لیول 4 آزمائیں۔</p>
      </div>`},{"id":"art-jazz-progressions","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 8h4m3 4h4m3 4h4M3 14h4m3 4h4m3 4h4M3 2h4m3 4h4m3 4h4\"/></svg>","badgeClass":"badge-sage","title":"جاز پروگریشنز سننا","subtitle":"ii–V–I سے ٹرن اراؤنڈز اور ٹرائی ٹون متبادل تک","tag":"جاز ہارمنی","render":() => `
      <div class="article-body">
        <h2>C میجر کی طرف دو راستے</h2>
        <p class="article-lead">باس کو غور سے سنیں۔ کیا یہ D سے شروع ہوتا ہے یا F سے؟ دونوں پروگریشنز G7 سے گزرتے ہوئے واپس ٹانک Cmaj7 پر آتی ہیں۔ یہ مثالیں فوراً شروع ہو جاتی ہیں۔ مشق میں رہنمائی کے لیے پہلے ٹانک سنائی دیتا ہے۔</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 دوسرے درجے پر بنتا ہے۔ ہم ii7–V7–Imaj7 کو مختصراً ii–V–I کہتے ہیں۔ Dm7 کا F سُر G7 میں برقرار رہتا ہے اور پھر ایک سیمی ٹون نیچے اتر کر E بن جاتا ہے۔ دوسری مثال میں باس چوتھے درجے سے شروع ہوتا ہے۔</p>
        </div>
        <h3>مائنر میں</h3>
        <p>D کے اوپر اب آپ F، A♭ اور C سنتے ہیں۔ کم ففتھ A♭ کی وجہ سے Dm7 ہاف ڈمنشڈ کورڈ (iiø7) بن جاتا ہے۔ اس کا موازنہ Fm7 (iv7) سے کریں۔ یہاں G7 ایک سادہ C مائنر ٹرائیڈ پر حل ہوتا ہے۔</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>ٹرن اراؤنڈ واپس شروعات پر لے آتا ہے</h3>
        <p>پروگریشن کو لگاتار دو بار سنیں۔ G7 پر کھلا اختتام دوبارہ Cmaj7 کی طرف کھینچتا ہے۔ دوسری مثال میں Am7 کا تھرڈ C سے بڑھ کر C♯ ہو جاتا ہے۔ اس طرح vi7 سیکنڈری ڈومیننٹ A7 (VI7) بن جاتا ہے، جو Dm7 کی طرف لے جاتا ہے۔</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>ٹرائی ٹون متبادل</h3>
        <p>G7 کی جگہ D♭7 (⁦♭II7⁩) رکھیں۔ ان کے بنیادی سُر G اور D♭ ایک ٹرائی ٹون کے فاصلے پر ہیں۔ G7 کے دونوں گائیڈ ٹونز، B اور F، اب بھی سنائی دیتے ہیں۔ D♭7 میں ہم B کو C♭ لکھتے ہیں۔ تھرڈ اور سیونتھ اپنے کردار بدل لیتے ہیں۔ باس دو سیمی ٹون نیچے اتر کر D سے D♭ کے راستے C پر آتا ہے۔</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – D♭7 – Cmaj7</button>
      </div>`},{"id":"art-jazz-phrasing","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V6l10-2v12\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"16\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"جاز فریزنگ اور سوئنگ","subtitle":"کورڈ کے سُر، کرومیٹک اپروچ، سنکوپیشن اور سیدھی بمقابلہ سوئنگ آٹھویں نوٹس","tag":"جاز اور دھن","render":() => `
      <div class="article-body">
        <h2>کورڈ کے سُر اور ہدف سُر</h2>
        <p class="article-lead">جاز دھن شاذ ہی اسکیل میں بے مقصد گھومتی ہے۔ یہ ہم آہنگی کے نمایاں سُروں — خاص طور پر تیسرے اور ساتویں سُر — کی طرف بڑھتی ہے۔ جب Cmaj7 پر کوئی موٹف بڑی ساتویں B پر ٹھہرتا ہے تو جاز کا مخصوص رنگ فوراً سنائی دیتا ہے۔</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Cmaj7 پر موٹف (ہدف سُر B)</button>
          <p>پہلے ابتدائی سُر پر توجہ دیں، پھر سنیں کہ فقرہ کورڈ کے کس سُر پر ٹھہرتا ہے۔</p>
        </div>
        <h3>کرومیٹک اپروچ سُر اور سنکوپیشن</h3>
        <p>ہدف سُر تک زیادہ کشش کے ساتھ پہنچنے کے لیے اکثر اس سے فوراً پہلے اسکیل سے باہر کا نیم سُر لگایا جاتا ہے — جیسے G سے پہلے F♯ یا E سے پہلے E♭۔ اسی طرح جاز فقرے کمزور حصوں پر زور دے کر انہیں اگلی بیٹ سے جوڑتے ہیں۔ یہ سنکوپیشن دھن کو آگے بڑھنے کی رفتار دیتا ہے۔</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ سنکوپیشن اور کرومیٹک اپروچ</button>
        <h3>ii–V–I پر فریزنگ</h3>
        <p>Dm7 – G7 – Cmaj7 کے تسلسل میں رہنما سُر نیم سُر کے فرق سے جڑتے ہیں: F (G7 کی ساتویں) سیدھا E (Cmaj7 کی تیسری) پر اترتا ہے۔ املا کے دوران کورڈز کی تبدیلی پر نظر رکھنے سے ہدف سُر سننا بہت آسان ہو جاتا ہے۔</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ ii–V–I پر سیدھا فقرہ</button>
        <h3>سیدھی بمقابلہ سوئنگ آٹھویں نوٹس — ایک ہی نوٹیشن، مختلف ادائیگی</h3>
        <p>جاز نوٹیشن میں سوئنگ آٹھویں نوٹس تقریباً ہمیشہ عام سیدھی آٹھویں نوٹس کے طور پر لکھے جاتے ہیں۔ لمبا–چھوٹا احساس بجاتے وقت ہر بیٹ کے اندر پیدا ہوتا ہے، جبکہ وقفے، ٹائیز، بار لائنیں اور ہم آہنگی اپنی مقررہ تال پر برقرار رہتی ہیں۔</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ وہی فقرہ: سیدھا</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ وہی فقرہ: سوئنگ</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ صرف سوئنگ دھن</button>
          <p><strong>عملی نوٹ:</strong> یہاں استعمال کیا گیا 2:1 تناسب (ٹرپلیٹ کوارٹر اور آٹھویں کی طرح) سماعت کی مشق کے لیے ایک سادہ ماڈل ہے۔ حقیقی جاز موسیقی میں سوئنگ کبھی سخت فریم نہیں ہوتا — رفتار، انداز اور تاثر کے مطابق یہ ہلکا، گہرا یا زیادہ سیدھا ہو سکتا ہے۔ املا میں دونوں صورتوں میں وہی آٹھویں نوٹس لکھے جاتے ہیں۔</p>
        </div>
      </div>`},{"id":"art-enharmonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.5 5v14M9.5 4v14M3 10l9-2M3 15.5l9-2\"/><path d=\"M16 3.5V19c3-1.6 5-3.6 5-5.7 0-2.6-3.2-2.9-5-.6\"/></svg>","badgeClass":"badge-lilac","title":"این ہارمونک سُر: کیا F♯‎ اور G♭‎ ایک ہی ہیں؟","subtitle":"ایک کنجی، دو نام: لکھنے کا طریقہ کیوں بتاتا ہے کہ سُر کہاں جانا چاہتا ہے","tag":"ہارمونی اور نوٹیشن","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">ہارمونی اور نوٹیشن</span>
        <h2>ایک کنجی، دو نام</h2>
        <p class="article-lead">
          پیانو پر F اور G کے درمیان صرف ایک کالی کنجی ہے۔ کبھی اس کا نام F♯‎ ہوتا ہے، کبھی G♭‎۔ جو سُر ایک جیسے سنائی دیں مگر مختلف لکھے جائیں، انہیں <strong>این ہارمونک برابر</strong> کہتے ہیں۔ ایک نام کی جگہ دوسرا نام لکھنا <strong>این ہارمونک تبدیلی</strong> کہلاتا ہے۔
        </p>

        <h3>یہ سُر ایک ہی کنجی پر ہیں</h3>
        <ul class="article-steps-list">
          <li><strong>کالی کنجیاں:</strong> C♯‎ = D♭‎, D♯‎ = E♭‎, F♯‎ = G♭‎, G♯‎ = A♭‎, A♯‎ = B♭‎۔ جرمن میں B♭‎ کو صرف B کہتے ہیں۔</li>
          <li><strong>سفید کنجیاں:</strong> E♯‎ = F, F♭‎ = E, B♯‎ = C, C♭‎ = B۔ یعنی سفید کنجیوں کے ساتھ بھی شارپ یا فلیٹ آ سکتا ہے۔</li>
          <li><strong>دہری علامتیں:</strong> F ڈبل شارپ اور G ایک ہی کنجی ہیں، اسی طرح B ڈبل فلیٹ اور A۔</li>
        </ul>

        <h3>ایک نام کافی کیوں نہیں</h3>
        <p>
          میجر اور مائنر اسکیل ہر حرف کو ٹھیک ایک بار استعمال کرتے ہیں۔ اسی لیے D میجر یوں لکھا جاتا ہے: D – E – <strong>F♯‎</strong> – G – A – B – C♯‎۔ اگر G♭‎ لکھیں تو اسکیل میں دو مختلف G ہوں گے اور F بالکل نہیں ہوگا۔ D♭‎ میجر میں معاملہ الٹا ہے: D♭‎ – E♭‎ – F – <strong>G♭‎</strong> – A♭‎ – B♭‎ – C۔ یہاں F♯‎ ترتیب بگاڑ دے گا۔
        </p>
        <p>
          کورڈز پر بھی یہی اصول لاگو ہے۔ ٹرائڈ تھرڈز سے بنتے ہیں، یعنی ایک حرف چھوڑ کر اگلا حرف۔ C مائنر کو C – E♭‎ – G لکھتے ہیں۔ C – D♯‎ – G پیانو پر ایک جیسا سنائی دیتا ہے، مگر دیکھنے میں ٹرائڈ نہیں لگتا۔
        </p>

        <h3>لکھائی سمت بتاتی ہے</h3>
        <p>
          شارپ اکثر اوپر اور فلیٹ اکثر نیچے کی طرف اشارہ کرتا ہے: G♯‎ کا رخ A کی طرف ہے، A♭‎ کا G کی طرف۔ پہلے کنجی اکیلی سنیں، پھر دو مختلف ماحول میں۔
        </p>
        <div class="article-highlight-box">
          <h4>سننے کا امتحان: G♯‎ یا A♭‎؟</h4>
          <p>درمیانی کورڈ میں دونوں بار وہی کنجی ہے۔ A مائنر میں یہ E7 کا تھرڈ ہے اور لیڈنگ ٹون کے طور پر اوپر A کی طرف کھنچتی ہے۔ C میجر میں یہ F مائنر کا تھرڈ ہے اور نیچے G پر اترتی ہے۔</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ صرف سُر</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ بطور G♯‎: Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ بطور A♭‎: C – Fm – C</button>
          </div>
        </div>
        <p>
          وقفوں کے نام بھی اسی طرح بدلتے ہیں۔ F – A♭‎ ایک <strong>چھوٹا تھرڈ</strong> ہے، جبکہ F – G♯‎ ایک <strong>آگمینٹڈ سیکنڈ</strong> ہے۔ دونوں میں تین سیمی ٹون ہیں۔ کان سیاق سے فیصلہ کرتا ہے اور نوٹیشن اس فیصلے کو محفوظ کر لیتی ہے۔
        </p>

        <h3>ایک ٹرائی ٹون، دو منزلیں</h3>
        <p>
          ٹرائی ٹون میں بات خاص طور پر دلچسپ ہو جاتی ہے۔ B اور F کی کنجیاں G7 میں شامل ہیں، اور C♭‎ اور F لکھی جائیں تو D♭‎7 میں بھی۔ دونوں کورڈز کا سب سے تناؤ بھرا حصہ مشترک ہے، پھر بھی وہ بالکل مختلف سُروں میں حل ہوتے ہیں۔
        </p>
        <div class="article-highlight-box">
          <h4>سننے کا امتحان: وہی تناؤ، دو حل</h4>
          <p>B – F ڈمنشڈ ففتھ ہے اور اندر کی طرف C – E پر سمٹتا ہے۔ C♭‎ – F آگمینٹڈ فورتھ ہے اور باہر کی طرف B♭‎ – G♭‎ پر کھلتا ہے۔</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ صرف ٹرائی ٹون</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ G7 → C</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ D♭‎7 → G♭‎</button>
          </div>
        </div>
        <p>
          موسیقار اس دہرے مطلب سے فائدہ اٹھا کر اچانک دور کی کیز میں چلے جاتے ہیں۔ اسے <strong>این ہارمونک ماڈیولیشن</strong> کہتے ہیں۔ جاز میں اکثر G7 کی جگہ سیدھا D♭‎7 بجایا جاتا ہے۔ اس کا نام <strong>ٹرائی ٹون سبسٹی ٹیوشن</strong> ہے۔
        </p>

        <h3>کیز کے بھی ہم شکل ہوتے ہیں</h3>
        <p>
          F♯‎ میجر ‎(6 ♯)‎ اور G♭‎ میجر ‎(6 ♭)‎ انہی کنجیوں پر بجتے ہیں اور سرکل آف ففتھس کے نچلے سرے پر ملتے ہیں۔ باقی جوڑوں میں عموماً کم علامتوں والی لکھائی جیتتی ہے: C♯‎ میجر ‎(7 ♯)‎ کے بجائے D♭‎ میجر ‎(5 ♭)‎، اور C♭‎ میجر ‎(7 ♭)‎ کے بجائے B میجر ‎(5 ♯)‎۔
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">سرکل آف ففتھس کی طرف →</button>
        </div>

        <h3>کیا یہ واقعی ہمیشہ ایک جیسے سنائی دیتے ہیں؟</h3>
        <p>
          پیانو اور کی بورڈ پر ہاں، کیونکہ مساوی ٹیمپرامنٹ تمام آدھے سُر برابر کر دیتا ہے۔ خالص ٹیوننگ میں نہیں: C سے دو خالص بڑے تھرڈ اوپر جائیں تو آپ G♯‎ پر پہنچتے ہیں۔ A♭‎ اوپر والے C سے ایک خالص بڑا تھرڈ نیچے ہے اور تقریباً 41 سینٹ اونچا ہے، یعنی تقریباً آدھے سُر کا نصف۔
        </p>
        <div class="article-highlight-box">
          <h4>سننے کا امتحان: خالص G♯‎ بمقابلہ خالص A♭‎</h4>
          <p>پہلے الگ الگ سُروں کا موازنہ کریں۔ ایک ساتھ وہ صاف ٹکراتے ہیں۔</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ خالص G♯‎</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ خالص A♭‎</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ دونوں ایک ساتھ</button>
          </div>
        </div>
        <p>
          اسی لیے نشاۃ ثانیہ اور باروک دور کے کچھ آرگن اور ہارپسیکورڈ میں کالی کنجیاں دو حصوں میں بٹی ہوتی تھیں۔ گانے والے اور گز سے بجنے والے تار ساز بجانے والے آج بھی سُر کی اونچائی سیاق کے مطابق ڈھالتے ہیں۔ دھنوں میں G♯‎ جیسا لیڈنگ ٹون اکثر اپنی منزل کے اور قریب چلا جاتا ہے اور A♭‎ سے اونچا ہو جاتا ہے۔
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">ٹیوننگ والے مضمون کی طرف →</button>
        </div>

        <h3>درست لکھائی کیسے ڈھونڈیں</h3>
        <ul class="article-steps-list">
          <li><strong>کی دیکھیں:</strong> اگر سُر اسکیل کا حصہ ہے تو اسکیل ہی کی علامت استعمال کریں۔</li>
          <li><strong>کورڈ دیکھیں:</strong> ٹرائڈ اور سیونتھ کورڈ اس طرح لکھیں کہ وہ تھرڈز کی ترتیب میں بیٹھیں۔</li>
          <li><strong>سمت دیکھیں:</strong> کرومیٹک گزرتے سُر اوپر جاتے ہوئے عموماً ♯‎ سے ‎(F – F♯‎ – G)‎ اور نیچے آتے ہوئے ♭‎ سے ‎(G – G♭‎ – F)‎ لکھے جاتے ہیں۔</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">اسٹاف پر شارپ اور فلیٹ دیکھیں →</button>
        </div>
      </div>
    `},{"id":"art-check-tabs","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 5h18M3 10h18M3 15h6M3 20h6\"/><path d=\"m12.5 17.5 3 3 5.5-6\"/></svg>","badgeClass":"badge-peach","title":"کیا یہ ٹیب درست ہے؟","subtitle":"سن کر جانچنے کے پانچ قدم کہ اعداد درست ہیں یا نہیں","tag":"مشق","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">مشق</span>
        <h2>کیا یہ ٹیب درست ہے؟</h2>
        <p class="article-lead">انٹرنیٹ پر ٹیب اکثر شائقین سن کر لکھتے ہیں۔ کچھ بہت درست ہوتے ہیں، کچھ میں غلط اعداد ہوتے ہیں۔ پانچ قدموں میں آپ جان لیں گے کہ کسی ٹیب پر بھروسا کیا جا سکتا ہے یا نہیں۔</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>ہماری مثال</h4>
          <p>ٹیب میں رِف یوں لکھا ہے۔ بجانے پر یہ ایک جگہ مختلف سنائی دیتا ہے۔ کیا آپ آگے پڑھنے سے پہلے وہ جگہ ڈھونڈ سکتے ہیں؟</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">لکھا ہوا</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">بجایا ہوا</span></button>
          </div>
        </div>

        <h3>1. ٹیوننگ اور کیپو دیکھیں</h3>
        <p>پہلے ٹیب کا شروع دیکھیں۔ وہاں عموماً ٹیوننگ اور کیپو کا فریٹ لکھا ہوتا ہے۔ اگر <strong>سب کچھ ایک جتنا</strong> زیادہ اونچا یا زیادہ نیچا سنائی دے تو اعداد غالباً درست ہیں، صرف کیپو یا ٹیوننگ کی معلومات نہیں ہیں۔</p>
        <div class="article-highlight-box tab-example">
          <h4>وہی پوزیشنیں، کیپو کے ساتھ اور بغیر</h4>
          <p>کیپو فریٹ 2 پر ہو تو پورا رِف ایک پورا سُر اونچا بجتا ہے۔</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">کیپو کے بغیر</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">کیپو فریٹ 2 پر</span></button>
          </div>
        </div>

        <h3>2. پہلے سُر کا موازنہ کریں</h3>
        <p>صرف پہلا سُر بجائیں اور اسے گائیں۔ پھر ریکارڈنگ کا شروع سنیں۔ کیا یہ وہی سُر ہے؟ باقی حصہ جانچنے کا فائدہ تب ہی ہے جب شروع درست ہو۔</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">پہلا سُر</span></button>
        </div>

        <h3>3. دھن کے ساتھ چلیں</h3>
        <p>دھن گنگنائیں اور ٹیب پر انگلی پھیریں۔ جب انگلی کسی اونچے تار یا اونچے فریٹ پر جائے تو دھن عموماً اوپر جاتی ہے۔ تار بدلتے وقت دھیان رکھیں: A تار کا فریٹ 5 بالکل کھلے D تار جیسا بجتا ہے۔</p>

        <h3>4. تال تھپتھپائیں</h3>
        <p>انٹرنیٹ کے بہت سے ٹیبز میں تال نہیں لکھی ہوتی۔ ریکارڈنگ کے ساتھ تال تھپتھپائیں اور اعداد بولتے جائیں۔ یوں پتا چلتا ہے کہ کون سے سُر چھوٹے ہیں۔</p>
        <div class="article-highlight-box tab-example">
          <h4>وہی اعداد، مختلف تال</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">ہمارا رِف</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">مختلف تال</span></button>
          </div>
        </div>

        <h3>5. مشکوک جگہیں ایک ایک کر کے جانچیں</h3>
        <p>اگر کچھ غلط سنائی دے تو صرف وہ سُر اور اس سے پہلے والا بجائیں۔ پھر ایک فریٹ اوپر اور ایک فریٹ نیچے آزمائیں۔ اکثر فرق صرف ایک فریٹ یا ساتھ والے تار کا ہوتا ہے۔</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>جواب</h4>
          <p>تیسرا سُر غلط تھا: ٹیب میں A تار کا فریٹ 2 لکھا تھا، جبکہ فریٹ 3 بجایا جاتا ہے۔</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">لکھا ہوا</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">بجایا ہوا</span></button>
          </div>
        </div>

        <h3>آپ کی پوزیشن بھی مختلف ہو سکتی ہے</h3>
        <p>ایک ہی سُر اکثر کئی جگہوں پر ملتا ہے۔ اگر ویڈیو میں کوئی ٹیب سے مختلف جگہ بجائے تو دونوں درست ہو سکتے ہیں۔ اصل بات وہ ہے جو آپ سنتے ہیں۔</p>

        <div class="article-highlight-box">
          <h4>ٹیب آپ کی سوچ سے زیادہ پرانے ہیں</h4>
          <p>لیوٹ بجانے والے 500 سال سے بھی پہلے ٹیبلیچر لکھتے تھے۔ 1507 میں وینس میں لیوٹ کی پہلی چھپی ہوئی کتابیں شائع ہوئیں، جو فرانچیسکو اسپیناچینو کی تھیں۔ اٹلی میں اُس وقت سب سے اونچا تار عموماً <strong>نیچے</strong> لکھا جاتا تھا۔ فرانس میں اعداد کی جگہ <strong>حروف</strong> استعمال ہوتے تھے: a کھلے تار کے لیے، b فریٹ 1 کے لیے۔ ہسپانوی لوئس دے میلان نے 1536 میں اعداد لکھے اور سب سے اونچا تار اوپر رکھا، جیسا آج ہوتا ہے۔</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">تھیوری: ٹیبلیچر →</button>
        </div>
      </div>
    `},{"id":"art-piano-comping","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M9 13v7M15 13v7\"/><path d=\"M7.5 4v9h3V4M13.5 4v9h3V4\"/></svg>","badgeClass":"badge-sage","title":"پیانو: کورڈ شیٹ سے گانے تک","subtitle":"بائیں ہاتھ میں باس اور دائیں ہاتھ میں کورڈ ابھی گانے جیسے کیوں نہیں لگتے","tag":"پیانو کی مشق","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">عملی مشق</span>
        <h2>کورڈ شیٹ سے گانے تک</h2>
        <p class="article-lead">آپ کو کورڈز آتے ہیں۔ بائیں ہاتھ سے باس اور دائیں ہاتھ سے تین سُروں کا کورڈ بجاتے ہیں، پھر بھی وہ گانے جیسا نہیں لگتا۔ مسئلہ آپ کے کورڈز پکڑنے میں نہیں۔ ریکارڈنگ میں جو کچھ سنائی دیتا ہے، اس کا زیادہ تر حصہ کورڈ شیٹ پر ہوتا ہی نہیں۔</p>
        <p>کمی ہے باس کے راستے، سُروں کی ترتیب، تال، چھوٹے فِلز اور گانے کی اٹھان کی۔ یہاں یہ سب ایک ایک کر کے، تہہ در تہہ شامل ہوتے ہیں، ہمیشہ انہی چار کورڈز پر۔</p>
        <div class="article-highlight-box comping-example">
          <h4>دونوں بار شیٹ پر ⁦C, G, Am, F⁩ ہی لکھا ہے</h4>
          <p>پہلے دونوں صورتیں سنیں۔ خاکے میں ہر سطر ایک کلید ہے، اونچی سے نیچی تک، اور خانے بتاتے ہیں کہ وہ کب بجتی ہے۔ کسی کورڈ پر ٹیپ کریں تو صرف وہی بار سنائی دے گا۔</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">جیسا شیٹ پر ہے</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">جیسا گانے میں ہے</span></button>
          </div>
        </div>
        <h3>1. پہلے سنیں: کون کیا بجا رہا ہے؟</h3>
        <p>ریکارڈنگ میں عموماً پورا بینڈ بجاتا ہے اور آپ کے پاس دو ہاتھ ہیں۔ اس لیے سب کچھ نقل نہ کریں، سب سے اہم چیزوں کو منتقل کریں۔</p>
        <ul class="article-steps-list">
          <li><strong>باس اور کِک ڈرم</strong> آپ کا بایاں ہاتھ بنتے ہیں۔</li>
          <li><strong>اسنیئر یا تالیاں</strong> دائیں ہاتھ کا زور بنتی ہیں، عموماً 2 اور 4 پر۔</li>
          <li><strong>ہائی ہیٹ یا گٹار</strong> درمیان کے ہلکے سُر بنتے ہیں، اکثر انگوٹھے سے۔</li>
          <li><strong>اسٹرنگز اور پیڈز</strong> لمبے سُر اور پیڈل بنتے ہیں۔</li>
          <li><strong>وہ رِف جسے سب پہچانتے ہیں</strong> دائیں ہاتھ میں سب سے اوپر آتا ہے۔</li>
          <li><strong>گائیکی</strong> آپ نہیں بجاتے۔ اس کے لیے جگہ چھوڑتے ہیں۔</li>
        </ul>
        <p>کورس تین بار سنیں: ایک بار صرف باس، ایک بار صرف ڈرمز، اور ایک بار وہ چیز جو آپ گنگنانا چاہیں۔ ان میں سے <strong>ایک باس لائن، ایک تال اور ایک پہچان</strong> چنیں۔ اس سے زیادہ کی ضرورت کم ہی پڑتی ہے۔</p>
        <h3>2. بایاں ہاتھ: باس کہیں جا رہا ہے</h3>
        <p>اگر آپ صرف بنیادی سُر 1 پر رکھیں تو چار الگ الگ کورڈز بنتے ہیں۔ گانے میں باس ایک ایسی لائن بجاتا ہے جو انہیں جوڑتی ہے۔ اس کے تین طریقے ہیں:</p>
        <ul class="article-steps-list">
          <li><strong>کِک ڈرم کی تال اپنائیں۔</strong> بہت عام تال ہے 1، «2 اور»، 3۔</li>
          <li><strong>چھلانگ کے بجائے قدم قدم چلیں۔</strong> G کورڈ میں باس پر B رکھیں تو لائن ⁦C, B, A⁩ چلتی ہے۔ شیٹ پر اسے ⁦G/B⁩ لکھتے ہیں۔</li>
          <li><strong>تبدیلی سے ذرا پہلے ایک جوڑنے والا سُر بجائیں۔</strong> یہاں G پہلے A سے F تک اور بعد میں F سے واپس C تک لے جاتا ہے۔</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>بنیادی سُر سے لائن تک</h4>
          <p>دایاں ہاتھ ویسا ہی رہتا ہے۔ صرف بایاں ہاتھ بدلتا ہے۔</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">صرف بنیادی سُر</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">باس لائن</span></button>
          </div>
        </div>
        <h3>3. دایاں ہاتھ: سادہ کورڈ کے بجائے رنگ</h3>
        <p>پاپ گانوں میں تین سُروں کا سادہ کورڈ اس سے کم سنائی دیتا ہے جتنا شیٹ سے لگتا ہے۔ تین چیزیں فرق ڈالتی ہیں:</p>
        <ul class="article-steps-list">
          <li><strong>ایک سُر اپنی جگہ رہتا ہے۔</strong> یہاں G چاروں کورڈز میں بیٹھتا ہے۔ اس سے Am بن جاتا ہے Am7، اور F اپنے تھرڈ A کے بغیر کھلا اور وسیع لگتا ہے (⁦Fsus2⁩)۔</li>
          <li><strong>دہرائے گئے سُر نکل جاتے ہیں۔</strong> اگر B پہلے ہی باس میں ہے تو دائیں ہاتھ میں اس کی دوبارہ ضرورت نہیں۔</li>
          <li><strong>سب سے اوپر کا سُر سب سے اہم ہے۔</strong> وہ ایک چھوٹی دھن کی طرح سنائی دیتا ہے، یہاں ⁦C, D, C, C⁩۔ اگر وہ گائیکی سے ٹکرائے تو کوئی اور پوزیشن تلاش کریں۔</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>سادہ کورڈ یا کھلی آواز؟</h4>
          <p>باس لائن وہی ہے۔ دائیں ہاتھ میں صرف وہی سُر ہلتے ہیں جنہیں ہلنا ہے۔</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">سادہ کورڈز</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">کھلی آواز</span></button>
          </div>
        </div>
        <h3>4. دونوں ہاتھ مل کر ایک گروو بجاتے ہیں</h3>
        <p>اکثر سب سے زیادہ مشکل یہیں آتی ہے۔ بہت سے لوگ دائیں اور بائیں ہاتھ کی الگ الگ مشق کرتے ہیں اور پھر انہیں ملاتے ہیں۔ لیکن گروو ہاتھوں کے <strong>درمیان</strong> ہی بنتا ہے۔ اس لیے دائیں ہاتھ کو تقسیم کریں: اوپر کے سُر بیٹ پر آتے ہیں اور انگوٹھا درمیان میں ہلکا بجاتا ہے۔ باس کے ساتھ مل کر یہ ہائی ہیٹ کی طرح مسلسل آٹھویں نوٹس بن جاتے ہیں۔</p>
        <p>پہلے اسے میز پر تھپتھپائیں اور ساتھ بولیں: «ساتھ، انگوٹھا، اوپر، ساتھ، ساتھ، انگوٹھا، اوپر، انگوٹھا»۔ جب یہ روانی سے ہونے لگے تبھی کلیدیں شامل کریں۔</p>
        <div class="article-highlight-box comping-example">
          <h4>لمبے کورڈز یا گروو؟</h4>
          <p>وہی سُر ہیں، بس بار میں الگ طرح سے پھیلے ہوئے۔</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">لمبے کورڈز</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">گروو کے ساتھ</span></button>
          </div>
        </div>
        <h3>5. کورڈ آپ کے اندازے سے پہلے آتا ہے</h3>
        <p>بہت سے پاپ گانوں میں کورڈ 1 پر نہیں بلکہ پہلے ہی «4 اور» پر بدل جاتا ہے۔ باس پھر بھی 1 پر آتا ہے۔ یہ چھوٹی سی تبدیلی گانے کو آگے دھکیلتی ہے، اور اس کے بغیر گانا بے جان لگ سکتا ہے۔ خاکے میں ٹوٹی لکیر والا خانہ وہ سُر دکھاتا ہے جو پچھلے بار سے ابھی جاری ہے۔</p>
        <div class="article-highlight-box comping-example">
          <h4>1 پر یا پہلے؟</h4>
          <p>دو بارز کے درمیان کا لمحہ غور سے سنیں۔ پہلے آنے والی تبدیلی کی مشق شروع میں صرف ایک جگہ کریں، مثلاً F سے پہلے۔</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">1 پر تبدیلی</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">پہلے تبدیلی</span></button>
          </div>
        </div>
        <h3>6. خالی جگہوں میں بجائیں</h3>
        <p>جب کوئی نہ گا رہا ہو تو پیانو جواب دے سکتا ہے۔ تین سے پانچ سُر کافی ہیں، اور آخری سُر اگلے کورڈ تک لے جاتا ہے۔ C میجر میں <strong>⁦C, D, E, G, A⁩</strong> چاروں کورڈز پر بیٹھتے ہیں۔ اگر گانے کا کوئی مشہور رِف ہے تو اپنے فِل کے بجائے وہی بجائیں۔ وہ کسی بھی خوبصورت کورڈ سے جلدی بتا دیتا ہے کہ کون سا گانا ہے۔</p>
        <div class="article-highlight-box comping-example">
          <h4>چوتھا بار جواب دیتا ہے</h4>
          <p>خاکہ فِل والا بار دکھاتا ہے۔</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">فِل کے بغیر</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">فِل کے ساتھ</span></button>
          </div>
        </div>
        <h3>7. ورس اور کورس ایک جیسے نہیں</h3>
        <p>اکثر پورے گانے میں وہی چند کورڈز بار بار آتے ہیں۔ پھر بھی گانا چار چیزوں سے آگے بڑھتا ہے: کتنے سُر ہیں، کتنے اونچے ہیں، آواز کتنی ہے اور باس کتنا متحرک ہے۔</p>
        <ul class="article-steps-list">
          <li><strong>انٹرو:</strong> رِف، یا صرف اوپر کے سُر۔</li>
          <li><strong>ورس:</strong> لمبا باس، کم سُر، بولوں کے لیے کھلی جگہ۔</li>
          <li><strong>کورس سے پہلے:</strong> گروو شروع ہوتا ہے اور آواز بڑھتی ہے۔ یا آپ ایک بیٹ خاموشی چھوڑ دیتے ہیں۔</li>
          <li><strong>کورس:</strong> بائیں ہاتھ میں آکٹیو (ہاتھ چھوٹا ہو تو باس کے اکیلے سُر)، دائیں ہاتھ میں بھرپور کورڈز، 2 اور 4 پر زور۔</li>
          <li><strong>آخری ورس یا برج:</strong> ایک بار پھر تقریباً کچھ نہیں۔ اس سے آخری کورس کا اثر بڑھتا ہے۔</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>چار بار ورس، چار بار کورس</h4>
          <p>دونوں حصوں کے کورڈز اور رفتار ایک ہی ہیں۔</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">ورس، پھر کورس</span></button>
          </div>
        </div>
        <h3>8. آپ کا گانا کس قسم کا ہے؟</h3>
        <p>ہر گانا آٹھویں نوٹس میں نہیں جھومتا۔ باس لائن اور پوزیشن وہی رکھیں، صرف تال بدلیں۔ جن گانوں کے نام دیے ہیں وہ بجانے کے ایک انداز کی مثال ہیں۔ یہاں کے نمونے ہمارے اپنے ہیں۔</p>
        <div class="article-highlight-box comping-example">
          <h4>بکھرے ہوئے سولہویں نوٹس</h4>
          <p>آپ کو ایک ہموار بہاؤ سنائی دیتا ہے، جیسے Adele کے «Someone Like You» میں۔ دایاں ہاتھ لمبے باس کے اوپر نیچے، اوپر، درمیان، اوپر بجاتا ہے۔ زور ہر چار سُروں میں سے صرف پہلے پر ہوتا ہے۔</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">بکھرے ہوئے سولہویں نوٹس</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>تین، تین، دو</h4>
          <p>آپ کو ایک گھومتا ہوا نمونہ سنائی دیتا ہے جو بیٹ کے خلاف کھنچتا ہے، جیسے Coldplay کے «Clocks» میں۔ آٹھ آٹھویں نوٹس کو ⁦3 + 3 + 2⁩ میں بانٹیں اور ہر بار سب سے اوپر کے سُر پر زور دیں۔ پاؤں اس دوران برابر کوارٹر نوٹس تھپتھپاتا رہتا ہے۔</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">تین، تین، دو</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>چھ آٹھ کا بیلڈ</h4>
          <p>آپ «⁦1 2 3 4 5 6⁩» گن سکتے ہیں اور 1 اور 4 پر جھومتے ہیں، جیسے Leonard Cohen کے «Hallelujah» میں۔ باس 1 اور 4 پر آتا ہے، اور دایاں ہاتھ کورڈ پر اوپر جا کر واپس نیچے آتا ہے۔</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">چھ آٹھ کا بیلڈ</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>گٹار والا گانا</h4>
          <p>اصل گانے میں زیادہ تر گٹار بجتا ہے۔ کورڈز تھامنے کے بجائے گٹار کا اسٹرمنگ پیٹرن منتقل کریں۔ بہت عام پیٹرن ہے «نیچے، نیچے اوپر، اوپر نیچے اوپر»: دایاں ہاتھ 1، 2، «2 اور»، «3 اور»، 4، «4 اور» پر۔ 3 پر کوئی اسٹروک نہیں، اس لیے وہاں بایاں ہاتھ آتا ہے۔</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">گٹار والا گانا</span></button>
          </div>
        </div>
        <h3>نئے گانے پر کیسے کام کریں</h3>
        <ol class="article-steps-list">
          <li><strong>سنیں:</strong> کورس تین بار، جیسا اوپر بتایا۔ شیٹ پر لکھیں کہ باس کہاں بجتا ہے اور کورڈ 1 پر بدلتا ہے یا اس سے پہلے۔</li>
          <li><strong>باس:</strong> صرف باس لائن بجائیں اور ساتھ دھن گنگنائیں۔</li>
          <li><strong>پوزیشن:</strong> وہ سُر ڈھونڈیں جو اپنی جگہ رہ سکتا ہے، اور سب سے اوپر کے سُر لکھ لیں۔</li>
          <li><strong>گروو:</strong> صرف دو کورڈز پر بار بار، آہستہ بجائیں، یہاں تک کہ بجاتے ہوئے بات کر سکیں۔</li>
          <li><strong>گانا:</strong> سب کچھ ایک ہی بار میں شروع سے آخر تک بجائیں۔ پھر ورس کو ہلکا کریں اور آخر میں رِف اور فِلز شامل کریں۔</li>
        </ol>
        <h3>جب کہیں اٹک جائیں</h3>
        <ul class="article-steps-list">
          <li><strong>ایک ساتھ بہت کچھ ہے:</strong> تہیں اس ترتیب سے ہٹائیں: فِلز، پہلے آنے والی تبدیلیاں، انگوٹھا۔ باس رہتا ہے۔</li>
          <li><strong>گروو تبدیلی پر لڑکھڑاتا ہے:</strong> صرف جوڑ کی مشق کریں، یعنی ایک بار کی آخری بیٹ اور اگلے کی پہلی۔</li>
          <li><strong>یہ اکڑا ہوا لگتا ہے:</strong> آواز کی سطح دیکھیں۔ باس اور اوپر کے سُر آواز سنبھالتے ہیں، انگوٹھا بمشکل سنائی دیتا ہے۔</li>
          <li><strong>یہ دھندلا لگتا ہے:</strong> باس کے ہر نئے سُر پر پیڈل ذرا اٹھائیں اور فوراً بعد دوبارہ دبائیں۔ اور بائیں ہاتھ سے نیچے کے حصے میں قریب قریب سُروں والے کورڈز کے بجائے اکیلے سُر، ففتھ یا آکٹیو بجائیں۔</li>
          <li><strong>گاتے ہی سب بکھر جاتا ہے:</strong> ایک تہہ پیچھے جائیں، یہاں تک کہ دونوں ساتھ چلنے لگیں۔</li>
          <li><strong>کوئی نہیں گا رہا:</strong> دائیں ہاتھ سے سب سے اوپر دھن بجائیں اور اس کے نیچے بیٹ پر کورڈ کے ایک دو سُر۔ درمیان کے سُر بایاں ہاتھ سنبھالتا ہے۔</li>
          <li><strong>پھر بھی غلط لگتا ہے:</strong> شیٹ سے زیادہ اپنے کان پر بھروسا کریں۔ انٹرنیٹ کی کورڈ شیٹس میں اکثر باس کے سُر اور تیز تبدیلیاں رہ جاتی ہیں۔</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">ٹول: پیانو کی بورڈ →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">تھیوری: گانا اور بجانا →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">مضمون: 4 کورڈز کا حیرت انگیز راز →</button>
        </div>
      </div>
    `},{"id":"art-earworms","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12a9 9 0 1 1-2.6-6.4\"/><polyline points=\"18.4 2.6 18.4 5.6 15.4 5.6\"/><circle cx=\"10.2\" cy=\"14.8\" r=\"2\"/><path d=\"M12.2 14.8V8.4l3.6 1.2\"/></svg>","badgeClass":"badge-lilac","title":"کوئی دھن ہمارے ذہن میں کیوں اٹک جاتی ہے؟","subtitle":"تکرار، توقع اور موسیقی کی یادداشت کسی دھن کو ذہن میں کیسے گھماتی رہتی ہیں","tag":"سننا اور یادداشت","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">سننا اور یادداشت</span>
        <h2>ایک مسلسل چکر جو آپ کا دماغ خود بناتا ہے</h2>
        <p class="article-lead">
          آپ چلتے پھرتے کسی گانے کے صرف چند بار سن لیتے ہیں – اور گھنٹوں بعد بھی وہی سطر آپ کے ذہن میں گھومتی رہتی ہے۔ موسیقی کی نفسیات میں اسے <strong>غیر ارادی موسیقی کا تصور</strong> کہا جاتا ہے، اور عام بول چال میں ہم کہتے ہیں کہ <strong>کوئی دھن ذہن میں اٹک گئی</strong>۔ کسی دھن کا یوں چپک جانا کوئی خرابی نہیں، بلکہ <strong>تکرار</strong>، <strong>توقع</strong> اور <strong>موسیقی کی یادداشت</strong> کے باہمی تال میل کا نتیجہ ہے۔
        </p>

        <h3>1. تکرار: آپ کا دماغ نمونوں کو کیوں پسند کرتا ہے</h3>
        <p>
          ذہن میں اٹکنے والی چیز شاذ ہی پورا گانا ہوتی ہے؛ عموماً یہ دو سے چار بار کا ایک مختصر ٹکڑا یا کورس ہوتا ہے۔ اتنا چھوٹا حصہ ورکنگ میموری میں آسانی سے سما جاتا ہے اور بار بار چلتا رہتا ہے:
        </p>
        <ul class="article-steps-list">
          <li><strong>مختصر اور گانے کے قابل لکیر:</strong> یاد رہنے والی دھنیں زیادہ تر چھوٹے اور آسان انٹرولز (سیکنڈ اور تھرڈ) میں چلتی ہیں۔ آپ کا کان اس لکیر کے ساتھ یوں چلتا ہے جیسے کوئی سادہ جملہ سن رہا ہو۔</li>
          <li><strong>ایک نمایاں ہُک:</strong> بہت زیادہ سیدھی دھن جلدی بے رنگ لگتی ہے، اور بہت زیادہ اچھل کود والی دھن یاد رکھنا مشکل ہوتا ہے۔ دھن تب سب سے زیادہ اثر چھوڑتی ہے جب پرسکون قدموں کے ساتھ <em>ایک</em> نمایاں چھلانگ یا ہلکا سا ردھم کا موڑ شامل ہو۔</li>
          <li><strong>ہلکے بدلاؤ کے ساتھ تکرار:</strong> جب وہی موٹف فوراً دوبارہ آتا ہے – تھوڑا سا اوپر نیچے یا نئے اختتامی سُر کے ساتھ – تو وہ مانوس بھی لگتا ہے اور دلچسپ بھی رہتا ہے۔</li>
        </ul>

        <div class="article-highlight-box">
          <h4>سنیں اور موازنہ کریں: کون سی دھن زیادہ یاد رہتی ہے؟</h4>
          <p>دونوں مثالیں ایک ہی کلید اور ایک ہی ٹیمپو میں ہیں۔ پہلی مثال ایک بار بار آنے والے موٹف اور اوپر کی واضح چھلانگ پر بنی ہے؛ دوسری بغیر تکرار کے بڑی چھلانگوں میں بھٹکتی ہے:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ یاد رہنے والا چکر (موٹف + ہُک)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ موازنہ: بغیر تکرار کے</button>
          </div>
        </div>

        <h3>2. توقع: کھلے چکر کی کشش</h3>
        <p>
          آپ کا دماغ موسیقی کو کبھی محض خاموشی سے نہیں سنتا – وہ ہر وقت ایک قدم آگے کا اندازہ لگاتا رہتا ہے۔ وہ اگلی نبض، اسکیل کے اگلے درجے اور خاص طور پر بنیادی سُر (<strong>ٹانک</strong>) پر واپس لوٹنے کے سکون کا منتظر رہتا ہے۔
        </p>
        <ul class="article-steps-list">
          <li><strong>ادھوری بات زیادہ جاگتی رہتی ہے:</strong> جب کوئی مانوس جملہ تناؤ والے درجے پر رک جائے – جیسے ڈومیننٹ یا لیڈنگ ٹون – تو کان کو ٹھہراؤ کی کمی فوراً محسوس ہوتی ہے۔ ادھورے کاموں کے <strong>زیگارنک اثر</strong> کی طرح، دماغ کھلے ہوئے موسیقی کے خیال کو مکمل جملے کے مقابلے میں زیادہ دیر تک تازہ رکھتا ہے۔</li>
          <li><strong>دوبارہ شروع کی طرف واپسی:</strong> بہت سے پاپ کورس اور 4 کورڈ والے چکر آخر میں پرسکون ٹانک پر رکتے ہی نہیں، بلکہ آخری کورڈ سیدھا پہلے بار کی طرف دھکیل دیتا ہے – یوں ایک مسلسل چکر بن جاتا ہے۔</li>
        </ul>

        <div class="article-highlight-box">
          <h4>کشش محسوس کریں: کھلا یا مکمل؟</h4>
          <p>پہلے کھلا ورژن سنیں: یہ ڈومیننٹ کے اوپر لیڈنگ ٹون <strong>B</strong> پر رک جاتا ہے، اور آپ کا ذہن تقریباً خود ہی غائب سُر <strong>C</strong> جوڑ لیتا ہے۔ پھر اسی جملے کا پرسکون اختتام سنیں:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ کھلا اختتام (آگے کھینچتا ہے)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ مکمل اختتام (سکون پر آتا ہے)</button>
          </div>
        </div>

        <h3>3. موسیقی کی یادداشت: اندرونی سماعتی چکر</h3>
        <p>
          اسپیکر کے بغیر ذہن کے اندر کوئی دھن سن سکنے کی وجہ ورکنگ میموری کا <strong>فونولوجیکل لوپ</strong> ہے۔ یہ وہی مختصر ذہنی کاپی ہے جس میں آپ کسی فون نمبر کو خاموشی سے دہرا کر یاد رکھتے ہیں – بس یہاں یہ سُروں کی اونچائی، آواز کے رنگ اور ردھم کو سنبھالتا ہے۔
        </p>
        <p>
          اس میں سننا اور حرکت ایک ساتھ کام کرتے ہیں: محض دل میں گنگنانے سے بھی آواز، سانس اور نبض سے جڑے حصے متحرک ہو جاتے ہیں۔ جب کوئی دھن طویل مدتی یادداشت میں مضبوط ہو جائے تو وہ تب ابھر آتی ہے جب آپ کا دھیان ہلکا ہو – دانت برش کرتے ہوئے، چہل قدمی میں، نہاتے وقت یا سونے سے ذرا پہلے۔
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>روزمرہ کے عام محرکات</h5>
            <p>گانے کے بول کا کوئی ایک لفظ، قدموں یا انڈیکیٹر جیسا ملتا جلتا ردھم، کوئی مانوس جگہ یا پھر دماغ کے فارغ لمحوں کی پرسکون روٹین۔</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>کان کی تربیت میں آپ کا فائدہ</h5>
            <p>یہی اندرونی سماعتی چکر <strong>آڈییشن</strong> کو ممکن بناتا ہے – یعنی انٹرولز، درجوں اور دھنوں کو ذہن کے اندر سن لینا۔ اگر دھنیں آپ کے ذہن میں اٹک جاتی ہیں تو آپ کی موسیقی کی یادداشت پہلے ہی بہت بیدار ہے۔</p>
          </div>
        </div>

        <h3>4. اٹکی ہوئی دھن سے فائدہ اٹھانا – اور اسے جانے دینا</h3>
        <p>
          کسی ضدی دھن سے الجھنے کے بجائے اسے ایک چھوٹی سی سماعتی مشق بنا لیں: کون سی چھلانگ اس کا ہُک بناتی ہے؟ کیا جملہ ہوا میں معلق رہتا ہے یا سکون سے ٹانک پر اترتا ہے؟ اکثر صرف یہ تجسس بھرا سننا ہی چکر کو توڑ دیتا ہے۔
        </p>
        <p>
          اگر دھن پھر بھی نہ جائے تو چار آسان طریقے عموماً مدد کرتے ہیں:
        </p>
        <ul class="article-steps-list">
          <li><strong>ایک بار اصلی اختتام تک سن لیں:</strong> اپنے دماغ کو وہ حل دے دیں جس کا وہ انتظار کر رہا ہے۔ گانے کا صاف اختتام سن لینے سے کھلی توقع اکثر بند ہو جاتی ہے۔</li>
          <li><strong>ورکنگ میموری کو دوسرا کام دیں:</strong> کوئی مختصر لفظی معما، بلند آواز میں پڑھنا یا ذہنی حساب اسی اندرونی چکر کو مصروف کر کے دھن کو ہٹا دیتا ہے۔</li>
          <li><strong>کوئی اور مختصر، مکمل دھن چلا لیں:</strong> واضح اختتامی کیڈنس والا ایک سادہ موٹف اٹکے ہوئے ٹکڑے کی جگہ لے سکتا ہے۔</li>
          <li><strong>زبردستی بھگانے کی کوشش نہ کریں:</strong> جب آپ خود کو گانے کے بارے میں <em>نہ</em> سوچنے پر مجبور کرتے ہیں تو بار بار جانچتے ہیں کہ وہ اب بھی ہے یا نہیں – اور یوں چکر دوبارہ شروع ہو جاتا ہے۔</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">دھن کے رہنما کی طرف ←</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">مضمون: موسیقی کی کشش ←</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">مضمون: میری غلطیاں بار بار کیوں آتی ہیں؟ ←</button>
        </div>
      </div>
    `},{"id":"art-major-mood","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-chords",{size:24}):"","badgeClass":"badge-lilac","title":"میجر کبھی کبھی اداس کیوں لگتا ہے؟","subtitle":"چار کورڈ، تین انداز۔ رفتار اور دھن سے موسیقی کا تاثر کیسے بدلتا ہے؟","tag":"میجر اور احساس","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">سننے کا تجربہ</span>
        <h2>ملاقات یا الوداع؟</h2>
        <p class="article-lead">پلیٹ فارم پر دو لوگ ایک دوسرے کو ہاتھ ہلا کر اشارہ کر رہے ہیں۔ ٹرین آ رہی ہے یا جا رہی ہے؟ دونوں انداز سنیے۔ آپ کے خیال میں کس منظر کے لیے کون سا انداز موزوں ہے؟</p>

        <div class="article-highlight-box">
          <h3>دوسری بار کیا بدلتا ہے؟</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · تیز</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · آہستہ</button>
          </div>
        </div>

        <p>دونوں بار آپ کو <strong>⁦C⁩ میجر، ⁦F⁩ میجر، ⁦G⁩ میجر اور پھر ⁦C⁩ میجر</strong> سنائی دیتے ہیں۔ یہاں تک کہ سب سے اونچے سُر بھی ایک ہی طرح اوپر جاتے ہیں۔ مگر انداز ⁦B⁩ میں اگلے کورڈ تک کا وقفہ ڈھائی گنا ہو جاتا ہے۔ ہر کورڈ کا سب سے اونچا سُر ساتھ ساتھ گائیے۔ تیسرے کورڈ پر محسوس کیجیے کہ آخری سُر کے لیے کتنا انتظار کرنا پڑتا ہے۔</p>

        <h3>لفظ «میجر» سے کیا پتا چلتا ہے؟</h3>
        <p>⁦C⁩، ⁦E⁩ اور ⁦G⁩ ایک ساتھ بجائیے تو آپ کو ⁦C⁩ میجر کا تین سُروں والا کورڈ سنائی دے گا۔ ⁦E⁩ کا سُر ⁦C⁩ سے ایک میجر تھرڈ اوپر ہے۔ اسی سے آپ پہچانتے ہیں کہ یہ کورڈ میجر ہے۔ موسیقی آپ کو خوش گوار، پُرسکون یا اداس لگتی ہے، اس کا انحصار اس بات پر بھی ہے کہ <strong>سُر کس طرح حرکت کرتے ہیں</strong>۔</p>

        <div class="article-highlight-box">
          <h3>اب سب سے اونچے سُر پر دھیان دیجیے</h3>
          <p>⁦B⁩ اور ⁦C⁩ کا موازنہ کیجیے۔ دونوں کی رفتار یکساں طور پر دھیمی ہے۔ پہلے ایک دھن کے ساتھ گنگنائیے، پھر دوسری کے ساتھ۔</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · اوپر کی طرف</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · نیچے کی طرف</button>
          </div>
        </div>

        <p>انداز ⁦B⁩ میں سب سے اونچی آواز قدم بہ قدم ٹانک تک چڑھتی ہے <strong>⁦(G ‑ A ‑ B ‑ C)⁩</strong>۔ انداز ⁦C⁩ میں یہ نیچے اترتی ہے <strong>⁦(C ‑ A ‑ G ‑ E)⁩</strong>۔ باقی تمام آوازیں وہی رہتی ہیں۔ اترتی ہوئی دھن ایک آہ جیسی لگ سکتی ہے۔ شاید آپ کو اس میں سکون کی سانس بھی سنائی دے۔</p>
        <p>اپنی آواز سے آزمائیے۔ دو بار کہیے «پھر ملیں گے»۔ پہلی بار تیزی سے سُر اوپر لے جاتے ہوئے اور دوسری بار آہستہ سے سُر نیچے لاتے ہوئے۔ شاید دوسری بار آپ کو جدائی کی ہلکی سی اداسی محسوس ہو۔ بول چال کے یہ مانوس اتار چڑھاؤ ہمیں دھن میں بھی سنائی دے سکتے ہیں۔</p>
        <h3>پھر اسی پلیٹ فارم پر</h3>
        <p>دوبارہ ⁦C⁩ سنیے اور تصور کیجیے کہ جس کا آپ انتظار کر رہے ہیں وہ آخرکار ٹرین سے اتر رہا ہے۔ اب یہی دھن پھر سنیے اور تصور کیجیے کہ ٹرین دور جا رہی ہے۔ کیا آپ کا تاثر بدلا؟ آپ کے ذہن میں چلنے والی کہانی بھی آپ کے احساس پر اثر ڈالتی ہے۔</p>
        <p><strong>اگلی بار جب کوئی گانا سنیں تو</strong> پہلے بتائیے کہ اس سے کیسا احساس ہوتا ہے۔ پھر رفتار پر دھیان دیجیے اور دھن کے ساتھ گائیے۔ اس کے بعد دیکھیے کہ آخری کورڈ میجر ہے یا مائنر۔ یوں آپ دونوں باتوں میں فرق کر سکیں گے، چاہے الوداع کی دھن میجر ہی میں کیوں نہ ہو۔</p>
      </div>
    `},{"id":"art-missing-fundamental","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"وہ سُر جو موجود ہی نہیں","subtitle":"جب ⁦Lauschebär⁩ سب سے نیچا سُر ہٹا دیتا ہے تو آپ کو کیا سنائی دیتا ہے؟","tag":"صوتی ادراک","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">سننے کا تجربہ</span>
        <h2>کیا آپ وہی سُر گنگناتے رہ سکتے ہیں؟</h2>
        <p class="article-lead">⁦Lauschebär⁩ نے پانچ خالص سُر ملا کر ایک آواز بنائی ہے۔ دوسری بار وہ سب سے نیچا سُر نکال دیتا ہے۔ آواز کی شدت درمیانی رکھیے۔ چاہیں تو ہیڈفون استعمال کیجیے۔</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>پہلے سنیے، پھر گنگنائیے</h3>
          <p>پہلی آواز سنیے اور جو سُر کان میں رہ جائے اسے گنگنائیے۔ اب دوسری آواز سنیے۔ کیا آپ کو پہلے سے اونچا سُر گانا پڑا؟</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ پہلی آواز</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ دوسری آواز</button>
          </div>
        </div>

        <p>شاید دوسری آواز زیادہ باریک یا چمک دار لگے، پھر بھی آپ اسی اونچائی پر گنگناتے رہ سکیں۔ ایسی صورت میں آپ کو سب سے زیادہ فرق <strong>آواز کے رنگ</strong> میں محسوس ہوا۔ اگر آپ کو الگ الگ اونچے سُر سنائی دیں تو پہلے نیچا سُر اکیلا سنیے اور پھر دونوں آوازوں کا موازنہ کیجیے۔</p>

        <h3>کون سا سُر غائب ہے؟</h3>
        <p>پہلی آواز کے سب سے نیچے سُر میں ایک سیکنڈ میں 220 ارتعاش ہوتے ہیں۔ یہ <strong>بنیادی سُر</strong> ہے، یعنی 220 ہرٹز کا ⁦A⁩۔ اس کے اوپر چار <strong>اوورٹونز</strong> ہیں جن کی فریکوئنسی 440، 660، 880 اور 1100 ہرٹز ہے۔ دوسری آواز میں ⁦Lauschebär⁩ صرف یہی چار بجاتا ہے۔</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>دوسری آواز کے سُر الگ الگ سنیے</h3>
          <p>پہلے غائب سُر سنیے۔ پھر غور کیجیے کہ چاروں اوورٹونز الگ الگ کتنے اونچے لگتے ہیں۔ جب چاروں ایک ساتھ بجتے ہیں تو کیا آپ کو پھر سے نیچا ⁦A⁩ سنائی دیتا ہے؟</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ صرف 220 ہرٹز</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ اوورٹونز ایک ایک کر کے</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ اوورٹونز ایک ساتھ</button>
          </div>
        </div>

        <h3>نیچا ⁦A⁩ کہاں سے آتا ہے؟</h3>
        <p>چار پہیوں کا تصور کیجیے جن میں سے ہر ایک کے کنارے پر ایک سرخ نقطہ ہے۔ شروع میں سب نقطے اوپر ہیں۔ جتنی دیر میں پہلا پہیہ دو چکر لگاتا ہے، اتنی دیر میں باقی پہیے بالترتیب پورے تین، چار اور پانچ چکر لگاتے ہیں۔ اب سب نقطے پھر اوپر ہیں۔</p>
        <p>چاروں اوورٹونز کی فریکوئنسی غائب بنیادی سُر کی فریکوئنسی سے بالترتیب دو، تین، چار اور پانچ گنا ہے۔ ان کی لہروں سے مل کر بننے والی شکل <strong>ایک سیکنڈ میں 220 بار</strong> دہرائی جاتی ہے۔ آپ کو 220 ہرٹز کا سُر سنائی دے سکتا ہے حالانکہ ایپ اس فریکوئنسی کی کوئی سائن لہر پیدا نہیں کرتی۔ اسی کو <strong>غائب بنیادی سُر</strong> کا مظہر کہتے ہیں۔</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>کیا ⁦A⁩ اب بھی اتنا ہی نیچا ہے؟</h3>
          <p>دوسری اور تیسری آواز کا موازنہ کیجیے۔ سب سے نیچے بجنے والے سُر کی فریکوئنسی اب بھی 440 ہرٹز ہے۔ لکیروں کے نیچے درج اعداد ہرٹز میں فریکوئنسی بتاتے ہیں۔ ٹوٹی ہوئی لکیر غائب سُر کی جگہ دکھاتی ہے۔</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ دوسری آواز · چار اوورٹونز
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ تیسری آواز · صرف 440 اور 880 ہرٹز
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>660 اور 1100 ہرٹز کے سُر ہٹا دیں تو صرف دو پہیے رہ جاتے ہیں۔ جتنی دیر میں ایک پہیہ ایک چکر لگاتا ہے، دوسرا دو چکر لگا لیتا ہے۔ دونوں نقطے آدھے وقت میں پھر اوپر پہنچ جاتے ہیں۔ اب لہروں کی شکل ایک سیکنڈ میں 440 بار دہرائی جاتی ہے۔ اگر پہلے آپ کو نیچا ⁦A⁩ سنائی دیا تھا تو اب شاید آپ کو سُر <strong>ایک آکٹیو اوپر</strong> جاتا سنائی دے۔</p>
        <h3>فون کے اسپیکر سے بیس کی آواز</h3>
        <p>شاید آپ نے چھوٹے اسپیکر پر یہ محسوس کیا ہو۔ بیس لائن کے سب سے نیچے سُر اس پر بمشکل سنائی دیتے ہیں، پھر بھی آپ بیس لائن گنگنا سکتے ہیں۔ اکثر صرف اوورٹونز ہی سے اندازہ ہو جاتا ہے کہ بیس کس طرف جا رہی ہے۔</p>
      </div>
    `},{"id":"art-song-intervals","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"مجھے گانوں میں انٹرول کیوں پہچان میں نہیں آتے؟","subtitle":"دھن میں میجر تھرڈ تلاش کیجیے اور چھوٹا ہوا سُر گائیے۔","tag":"گانوں میں انٹرول","render":() => `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">سننے کا تجربہ</span>
        <h2>سُر کہاں چھلانگ لگاتا ہے؟</h2>
        <p class="article-lead">دو سُر، سوچنے کے لیے ایک لمحہ اور جواب مل گیا۔ گانے میں آپ ابھی سوچ ہی رہے ہوتے ہیں کہ دھن تین سُر آگے نکل جاتی ہے۔ اس جگہ کو دوبارہ تلاش کرنے کے لیے یہ طریقے آزمائیے۔</p>

        <div class="article-highlight-box">
          <h3>پہلے الگ، پھر دھن کے بیچ میں</h3>
          <p>بانسری کے دونوں سُر سنیے اور گنگنائیے۔ ⁦C⁩ سے ⁦E⁩ تک اوپر جانے میں چار سیمی ٹون کا فاصلہ ہے، یعنی ایک <strong>میجر تھرڈ</strong>۔ اب پیانو کے ساتھ دھن سنیے۔ بانسری پر وہی چھلانگ سنائی دے تو ایک انگلی اٹھائیے۔</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ صرف ⁦C⁩ اور ⁦E⁩</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ پیانو کے ساتھ بانسری</button>
          </div>
        </div>

        <h3>یہ زیادہ مشکل کیوں ہے؟</h3>
        <p>مشق میں آپ کو پہلے سے معلوم ہوتا ہے کہ کن دو سُروں کا موازنہ کرنا ہے۔ گانے میں پہلے <strong>ایک آواز پر دھیان دیجیے</strong> اور پھر <strong>اس کے دو لگاتار سُر چنیے</strong>۔ اگر آپ پیانو کے کسی نیچے سُر سے بانسری کی طرف دھیان لے جائیں تو بالکل مختلف انٹرول سنائی دے گا۔</p>
        <p>تال کا بھی اثر ہوتا ہے۔ پہلے آپ کے پاس ⁦C⁩ گنگنانے کا وقت تھا۔ دھن میں ⁦C⁩ کے صرف چوتھائی سیکنڈ بعد ⁦E⁩ آ جاتا ہے۔ یہ لمبا ⁦E⁩ زیادہ نمایاں ہے۔ یہیں سے شروع کیجیے۔</p>

        <div class="article-highlight-box">
          <h3>لمبے سُر سے ایک سُر پیچھے جائیے</h3>
          <p>پیانو کے بغیر بانسری سنیے۔ درمیان کا لمبا ⁦E⁩ ساتھ گائیے۔ دوبارہ سنیے اور اس سے ٹھیک پہلے والا مختصر سُر بھی ساتھ گائیے۔</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ صرف بانسری</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">E</span><span data-pitch="D">D</span><span class="target" data-pitch="C">C</span><span class="target" data-pitch="E">E</span><span data-pitch="F">F</span><span data-pitch="D">D</span><span data-pitch="C">C</span>
          </div>
          <p>بانسری کے سُر ہیں ⁦E ‑ D ‑ <strong>C ‑ E</strong> ‑ F ‑ D ‑ C⁩۔ تیسرا اور چوتھا سُر مل کر وہ میجر تھرڈ بناتے ہیں جس کی آپ کو تلاش ہے۔</p>
        </div>

        <h3>کیا اگلا سُر ابھی سے سنائی دے رہا ہے؟</h3>
        <p>اس بار بانسری ⁦C⁩ کے بعد رک جاتی ہے۔ اگلے سُر کا تصور کیجیے اور اسے «لا» پر گائیے۔ پھر پورا ٹکڑا چلائیے اور پیانو کی سنگت میں بانسری کے ساتھ گائیے۔</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ ⁦C⁩ تک</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ پیانو کے ساتھ جانچیے</button>
        </div>

        <h3>جانا پہچانا گانا کیسے مدد کرتا ہے؟</h3>
        <p>کسی مانوس گانے کی شروعات سے تھرڈ پہچاننے میں مدد مل سکتی ہے۔ لیکن شاید آپ کو چھلانگ اسی وقت پہچان میں آتی ہو جب تال اور اگلے سُر بھی گانے سے ملتے ہوں۔ صرف وہ دو سُر گائیے جن کے بیچ چھلانگ ہے۔ دوسرے کے بعد رک جائیے۔ دونوں سُر پہلے تیزی سے، پھر آہستہ اور آخر میں کسی اور ابتدائی سُر سے گائیے۔</p>

        <div class="article-highlight-box">
          <h3>نئے ابتدائی سُر کے ساتھ سماعت کا امتحان</h3>
          <p>دونوں دھنیں ⁦G⁩ اور پھر ⁦F⁩ سے شروع ہوتی ہیں۔ <strong>دوسرے سُر سے تیسرے سُر تک</strong> کی چھلانگ پر دھیان دیجیے۔ کس دھن میں بانسری ⁦F⁩ سے ایک میجر تھرڈ اوپر جاتی ہے؟</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ دھن ⁦A⁩</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ دھن ⁦B⁩</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>امتحان کا جواب</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>دھن ⁦B⁩۔</strong> ⁦F⁩ سے ⁦A⁩ تک چار سیمی ٹون ہیں، بالکل جیسے ⁦C⁩ سے ⁦E⁩ تک۔ دھن ⁦A⁩ میں بانسری ⁦F⁩ سے ⁦A♭⁩ تک صرف تین سیمی ٹون اوپر جاتی ہے۔ یہ مائنر تھرڈ ہے۔ دونوں مثالوں میں ⁦F⁩ ساتھ گائیے اور غور کیجیے کہ اس کے بعد آپ کو کتنا اوپر جانا پڑتا ہے۔</p>
            </div>
          </details>
        </div>

        <h3>اگلی بار گانا سنتے ہوئے</h3>
        <p>گانے کے مکھڑے میں کوئی لمبا سُر تلاش کیجیے۔ چند سیکنڈ پیچھے جائیے۔ صرف اس سے ٹھیک پہلے والا سُر اور پھر وہ لمبا سُر گائیے۔ الفاظ کے بغیر دونوں سُر «لا» پر دہرائیے۔ یوں آپ نے گانے سے انٹرول کی اپنی مشق بنا لی۔</p>
      </div>
    `},{"id":"art-downbeat","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-rhythm",{size:24}):"","badgeClass":"badge-sage","title":"پہلی بیٹ کہاں ہے؟","subtitle":"گروو کے بیچ سے ساتھ دیجیے اور بار کا آغاز تلاش کیجیے۔","tag":"نبض اور بار","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">سننے کا تجربہ</span>
        <h2>پاؤں تال دے رہا ہے۔ «ایک» کب کہیں گے؟</h2>
        <p class="article-lead">آپ ریڈیو چلاتے ہیں۔ بینڈ پہلے ہی بجا رہا ہے اور چند سیکنڈ میں آپ کا پاؤں بھی تال دینے لگتا ہے۔ اب عین وقت پر «ایک» کہنے کی کوشش کیجیے۔ آپ کو کیسے پتا چلتا ہے کہ نیا بار کہاں شروع ہوتا ہے؟</p>
        <div class="article-highlight-box">
          <h3>بار کے بیچ سے شروع کیجیے</h3>
          <p>ہائی ہیٹ کی تیز اور باقاعدہ ضربوں کے ساتھ پاؤں سے تال دیجیے۔ پاؤں چلتا رہنے دیجیے اور ہاتھ سے صرف وہاں تھپکی دیجیے جہاں آپ کے خیال میں پہلی بیٹ آتی ہے۔ پاؤں کی ہر چار ضربوں پر ہاتھ کی ایک تھپکی بنتی ہے۔</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>گروو ⁦A⁩</span><span class="demo-action">چلائیں</span></button>
          <p>کیا یہ ٹکڑا پہلی، دوسری، تیسری یا چوتھی بیٹ پر شروع ہوتا ہے؟ جواب دیکھنے سے پہلے چاہیں تو پھر سنیے۔</p>
        </div>

        <h3>ہر ساز کیا بتاتا ہے؟</h3>
        <p>یہاں <strong>ہائی ہیٹ</strong> آپ کو نبض کا احساس دلاتی ہے۔ ضربوں کے درمیان برابر وقفہ ہے۔ <strong>⁦4/4⁩ کے بار</strong> میں آپ چار چار بیٹ کے گروپ بناتے ہیں۔ ہر گروپ کی پہلی بیٹ پر آپ «ایک» کہتے ہیں۔</p>
        <p>یہاں <strong>سنیئر ڈرم</strong> کی آواز زور سے تالی بجانے جیسی ہے۔ اس گروو میں یہ دوسری اور چوتھی بیٹ پر بجتا ہے۔ ہر تالی کے ساتھ باری باری «دو» اور «چار» کہیے۔ دونوں کی جگہ بدل دیں تب بھی گنتی سنیئر کے ساتھ ملے گی۔</p>
        <p>اب <strong>بیس ڈرم</strong> کی گہری آواز سنیے۔ باری باری ایک اکیلی ضرب اور دو قریب قریب ضربیں آتی ہیں۔ ان میں سے کون سی پیانو کے ساتھ سنائی دیتی ہے؟</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>گروو ⁦A⁩ کا جواب اور ساتھ گنتی</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>آپ <strong>دوسری بیٹ</strong> سے شروع کرتے ہیں۔ یوں گنیے «دو – تین اور – چار – <strong>ایک</strong>»۔ دوسری گہری ضرب «اور» پر آتی ہے۔ پاؤں کی رفتار یکساں رکھیے۔ پاؤں کی چوتھی ضرب پر آپ کو پیانو اور بیس ڈرم کی اکیلی ضرب ایک ساتھ سنائی دیتے ہیں۔</p>
            <p>اب ہر بار کی پہلی بیٹ پر لکڑی کی کھٹک سنائی دیتی ہے۔ اعداد بتاتے ہیں کہ آپ بار میں کہاں ہیں۔</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>گروو ⁦A⁩ کے ساتھ گنیے</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">چلائیں</span></button>
          </div>
        </details>

        <h3>کیا پہلی بیٹ سب سے زور دار ہونی چاہیے؟</h3>
        <p>نہیں۔ پہلی بیٹ بار میں ایک جگہ ہے۔ بینڈ وہاں آہستہ بجا سکتا ہے یا بالکل خاموش بھی رہ سکتا ہے۔ اونچی آواز میں «ایک، دو، تین، چار» گنیے۔ اگلی بار «ایک» دل میں کہیے اور «دو» سے پھر اونچی آواز میں گنیے۔ آپ کا پاؤں غائب بیٹ کی جگہ برقرار رکھتا ہے۔</p>

        <div class="article-highlight-box">
          <h3>پہلی بیٹ پر بیس ڈرم کے بغیر آزمائیے</h3>
          <p>دوسرا ٹکڑا کسی اور جگہ سے شروع ہوتا ہے۔ اب بیس ڈرم پر صرف دوہری ضرب بجتی ہے۔ پھر سے پہلی بیٹ پر ہاتھ سے تھپکی دیجیے۔ ریکارڈنگ کس بیٹ سے شروع ہوتی ہے؟</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>گروو ⁦B⁩</span><span class="demo-action">چلائیں</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>گروو ⁦B⁩ کا جواب اور ساتھ گنتی</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>دوہری ضرب سے <strong>تیسری بیٹ</strong> کا پتا چلتا ہے۔ یوں گنیے «تین اور – چار – <strong>ایک</strong>»۔ پیانو پاؤں کی تیسری ضرب پر ہی شروع ہو جاتا ہے۔ بیس ڈرم خاموش ہے پھر بھی نیا بار یہیں شروع ہوتا ہے۔</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>گروو ⁦B⁩ کے ساتھ گنیے</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">چلائیں</span></button>
          </div>
        </details>

        <h3>اگلی بار گانا سنتے ہوئے</h3>
        <p>پہلے گنتی کے بغیر پاؤں سے تال دیجیے۔ سنیے کہ بیس کا انداز کہاں دہرایا جاتا ہے یا کورڈ کہاں بدلتا ہے۔ وہاں «ایک» کہہ کر چند بار تک گنتی جاری رکھیے۔ کیا اگلی بار بھی گنتی میل کھاتی ہے؟ اگر صرف باقاعدہ نبض سنائی دے تو گنتی کے کئی طریقے مناسب ہو سکتے ہیں۔ کسی اور آواز کے شامل ہونے کا انتظار کیجیے۔</p>
      </div>
    `},{"id":"art-finding-key","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-sage","title":"سن کر کلید کیسے پہچانیں؟","subtitle":"بنیادی سُر گنگنائیں اور میجر اور مائنر میں فرق سنیں","tag":"کلید کی پہچان","render":() => `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">سننے کا تجربہ</span>
        <h2>آپ دھن کیسے ختم کریں گے؟</h2>
        <p class="article-lead">بانسری اور پیانو اختتام سے ذرا پہلے رک جاتے ہیں۔ اس خاموشی میں وہ سُر گنگنائیں جس پر آپ دھن ختم کرنا چاہیں گے۔ تھوڑی دیر میں آپ اس کا نام بھی جان لیں گے۔</p>

        <div class="article-highlight-box">
          <h3>اپنے سُر سے ملائیں</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ آخری سُر کے بغیر دھن</button>
          </div>
          <p>گنگناتے رہیں اور یہ سُر ایک ایک کر کے بجائیں۔ کون سا سُر آپ کے سُر سے ملتا ہے؟ اگر آپ ایک آکٹیو اوپر یا نیچے گا رہے ہیں تو بھی ٹھیک ہے۔</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ ⁦C⁩</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ ⁦D⁩</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ ⁦E⁩</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>کس سُر پر ٹھہراؤ محسوس ہوتا ہے؟</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>بانسری ⁦E⁩ پر رک جاتی ہے۔ کیا آپ بھی ⁦E⁩ گنگناتے رہے؟ اب ایک پورا سُر نیچے آ کر <strong>⁦D⁩</strong> پر ٹھہرنے کی کوشش کریں۔ سنیں کہ پیانو کی آواز میں تناؤ کیسے ختم ہوتا ہے۔ یہاں ⁦D⁩ اس کلید کا <strong>بنیادی سُر</strong> ہے جسے ٹانک کہتے ہیں۔</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ اختتام سن کر جانچیں</button>
            </div>
          </details>
        </div>

        <h3>میجر یا مائنر؟</h3>
        <p>دونوں اختتام کے ساتھ ایک ہی بنیادی سُر گنگنائیں۔ بانسری دونوں بار ⁦D⁩ پر آ کر رکتی ہے۔ آخری کورڈ میں پیانو کے سب سے اونچے سُر پر دھیان دیں۔</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ ⁦D⁩ میجر</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ ⁦D⁩ مائنر</button>
        </div>
        <p>شروع ہی میں آپ کو ⁦F♯⁩ سنائی دیتا ہے۔ <strong>⁦D⁩ میجر</strong> پر اختتام میں یہی سُر واپس آتا ہے۔ دوسرے اختتام میں صرف ⁦F♯⁩ ایک سیمی ٹون نیچے آ کر ⁦F⁩ بن جاتا ہے۔ یوں ⁦D⁩ سے اوپر کا میجر تھرڈ مائنر تھرڈ بن جاتا ہے۔ آخری کورڈ کا رنگ بدل جاتا ہے جبکہ آپ وہی سُر گنگناتے رہتے ہیں۔</p>

        <div class="article-highlight-box">
          <h3>اب بغیر اشارے کے آزمائیں</h3>
          <p>بانسری ⁦E⁩ سے شروع ہوتی ہے۔ آپ کس سُر پر رکنا چاہیں گے؟ وہ سُر گنگنائیں اور کسی ساز پر تلاش کریں۔ پیانو کا پہلا کورڈ دوبارہ سنیں۔ یہ میجر لگتا ہے یا مائنر؟</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ دوسری دھن</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>کلید دیکھیں</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>بانسری کے آخری سُر ⁦G♯⁩ سے ایک سیمی ٹون اوپر <strong>⁦A⁩</strong> پر جائیں۔ پیانو پہلے کورڈ پر واپس آتا ہے۔ ⁦A⁩، ⁦C⁩ اور ⁦E⁩ مل کر <strong>⁦A⁩ مائنر</strong> بناتے ہیں۔ ⁦A⁩ میجر کے لیے ⁦C⁩ کو بڑھا کر ⁦C♯⁩ کرنا ہو گا۔</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ ساتھ ساتھ ⁦A⁩ گنگنائیں</button>
            </div>
          </details>
        </div>

        <h3>کسی گانے پر آزمائیں</h3>
        <p>کورس کی کسی سطر کے اختتام سے ذرا پہلے گانا روک دیں۔ وہ سُر گنگنائیں جس پر آپ سطر ختم کرنا چاہیں گے۔ پیانو کی ایک ایک کنجی بجا کر وہ سُر تلاش کریں۔ اس کے لیے مطلق سماعت کی ضرورت نہیں۔ اسی بنیادی سُر پر ایک میجر اور ایک مائنر ٹرائڈ بجائیں۔ دونوں کا الگ الگ موازنہ اس جگہ سے کریں جہاں کورس کی دھن میں ٹھہراؤ آتا ہے۔</p>
        <p>گانے میں کسی اور جگہ بھی آزمائیں۔ دھن تیسرے یا پانچویں درجے پر بھی ختم ہو سکتی ہے۔ کبھی سب سُر معلوم ہوں تب بھی فیصلہ مشکل ہوتا ہے۔ ⁦C⁩ میجر اور ⁦A⁩ نیچرل مائنر کے ساتوں سُر ایک ہی ہیں۔ آپ بار بار کس سُر پر لوٹنا چاہتے ہیں، ⁦C⁩ یا ⁦A⁩؟</p>
        <p>کیا دونوں ٹھیک لگتے ہیں؟ کورڈز کی کچھ ترتیبیں بار بار دہرائی جائیں تو بھی جواب واضح نہیں ہوتا۔ اگر انترے اور کورس میں الگ الگ سُروں پر ٹھہراؤ محسوس ہو تو ممکن ہے کہ کلید بدل گئی ہو۔</p>
      </div>`},{"id":"art-hearing-the-band","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"مجھے ہمیشہ صرف دھن ہی کیوں سنائی دیتی ہے؟","subtitle":"جب پورا بینڈ بجے تو بیس، ڈرم اور پیانو کی آوازیں الگ الگ پہچانیں۔","tag":"توجہ سے سننا","render":() => `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">سننے کا تجربہ</span>
        <h2>آپ کیا گنگنائیں گے؟</h2>
        <p class="article-lead">بینڈ کو ایک بار سنیں۔ جیسے ہی خاموشی چھا جائے، جو آواز سب سے پہلے یاد آئے اسے گنگنائیں یا اس کی تال انگلیوں سے بجائیں۔</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>پورا بینڈ</span><span class="demo-action">چلائیں</span></button>
        <p>کیا چار اونچے سُر تھے جو ایک ایک کر کے نیچے آ رہے تھے؟ تو آپ تاروں والے سازوں کی آواز کا پیچھا کر رہے تھے۔ شاید پیانو کے تیز رفتار سُروں یا بڑے ڈرم کی دھمک نے آپ کی توجہ کھینچی ہو۔</p>

        <h3>کئی آوازوں میں سے ایک</h3>
        <p>سوچیں کہ آپ دوستوں کے ساتھ ایک بڑی میز پر بیٹھے ہیں۔ سب ایک ساتھ بول رہے ہیں۔ اچانک آپ کو اپنا نام سنائی دیتا ہے اور آپ میز کے دوسرے سرے پر ہونے والی گفتگو سمجھنے لگتے ہیں۔</p>
        <p>موسیقی سنتے ہوئے بھی آپ اپنی توجہ کسی خاص آواز کی طرف موڑ سکتے ہیں۔ جب سُروں کی آواز کا رنگ ملتا جلتا ہو اور وہ ایک ہی بلندی پر رہیں یا چھوٹے چھوٹے قدموں سے اوپر نیچے ہوں تو وہ ایک ہی سلسلے کی طرح سنائی دیتے ہیں۔ جب آپ دل ہی دل میں اسے گنگنانے لگتے ہیں تو اکثر آپ کی توجہ اسی پر رہتی ہے۔</p>
        <p>پھر بیس کو کیسے پہچانیں؟ پہلے اس کی آواز سے اپنے کان کو آشنا کریں۔ ⁦Lauschebär⁩ باقی بینڈ سے کہے گا کہ ذرا دیر رک جائے۔</p>

        <div class="article-highlight-box">
          <h3>پہلے اکیلا ساز، پھر سب ساتھ</h3>
          <p>ایک ساز چنیں۔ دو میزانوں کے بعد وہ دوبارہ شروع سے بجے گا اور باقی ساز بھی شامل ہو جائیں گے۔ اپنے چنے ہوئے ساز پر توجہ رکھیں۔ اکثر فون کے اسپیکر کی نسبت ہیڈفون پر بیس زیادہ صاف سنائی دیتی ہے۔</p>
          <p><strong>بیس</strong> · چاروں نیچے سُر ساتھ ساتھ گنگنائیں۔ آخری سُر کس طرف چھلانگ لگاتا ہے؟</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>پہلے بیس، پھر بینڈ</span><span class="demo-action">چلائیں</span></button>
          <p><strong>ڈرم</strong> · بھاری دھمک پر گھٹنے پر ہاتھ ماریں اور تیز کھنک پر تالی بجائیں۔ جب بینڈ ساتھ بجنے لگے تو کیا آپ باری باری یہ دونوں کام کر سکتے ہیں؟</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>پہلے ڈرم، پھر بینڈ</span><span class="demo-action">چلائیں</span></button>
          <p><strong>پیانو</strong> · پہلے چار سُروں کے ساتھ میز پر انگلیاں چلائیں۔ کیا آپ کو سنائی دیتا ہے کہ اگلا سلسلہ پھر نیچے سے شروع ہوتا ہے؟</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>پہلے پیانو، پھر بینڈ</span><span class="demo-action">چلائیں</span></button>
        </div>

        <h3>اب شروع سے ہی پورا بینڈ</h3>
        <p>یہ وہی ملی جلی آواز ہے جو آپ نے شروع میں سنی تھی۔ آخر تک بیس پر توجہ رکھیں۔ کیا آخری سُر پر بیس اور تاروں والے ساز ایک ہی سمت میں جاتے ہیں؟</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>بینڈ دوبارہ سنیں</span><span class="demo-action">چلائیں</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>آخری دو سُروں کا موازنہ کریں</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>بیس کا سُر <strong>اوپر</strong> کی طرف چھلانگ لگاتا ہے۔ ذرا دیر بعد تاروں والے ساز ایک قدم اور <strong>نیچے</strong> جاتے ہیں۔ اس حصے کو دو بار سنیں اور ہاتھ سے ہوا میں پہلے ایک حرکت بنائیں، پھر دوسری۔</p>
          </div>
        </details>

        <h3>اپنے پسندیدہ گانے کے ساتھ آزمائیں</h3>
        <p>کوئی ایسا مکھڑا چنیں جو آپ ساتھ گا سکتے ہوں۔ پہلی بار صرف بیس کی تال تھپتھپائیں۔ دوسری بار ساتھ گائیں۔ جب آپ ایک سُر کو دیر تک کھینچتے ہیں تو بیس کیا کرتی ہے؟</p>
        <p>آواز کی سمت بھی ساز کو پہچاننے میں مدد دیتی ہے۔ «<strong>ساؤنڈ اسٹیج اور پینوراما</strong>» کی مشق میں ہیڈفون لگا کر سنیں کہ ساز کی آواز بائیں اور دائیں کے درمیان کہاں سے آ رہی ہے۔</p>
      </div>`},{"id":"art-shepard","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"وہ اسکیل جو کبھی ختم نہیں ہوتا","subtitle":"شیپرڈ اسکیل سنیں اور جانیں کہ تین آوازیں مل کر ایسی سیڑھی کیسے بناتی ہیں جس کا کوئی سرا نہیں۔","tag":"سماعت کا دھوکا","render":() => `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">سننے کا تجربہ</span>
        <h2>اسکیل کتنی بلندی تک جاتا ہے؟</h2>
        <p class="article-lead">⁦Lauschebär⁩ نے سُروں کی ایک سیڑھی بنائی ہے۔ آنکھیں بند کریں اور ہر زینے کے ساتھ اپنا ہاتھ تھوڑا سا حرکت دیں۔ جب آخری سُر مدھم ہو کر ختم ہوتا ہے تو آپ کا ہاتھ کہاں ہوتا ہے؟</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>سُروں کی سیڑھی</span><span class="demo-action">چلائیں</span></button>
        <p>آخری سُر آپ کو پہلے سُر سے کتنا اونچا لگتا ہے؟ فاصلے کا اندازہ لگائیں۔ ایک چھوٹا سا قدم، ایک آکٹیو یا کئی آکٹیو؟</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>صرف پہلا اور آخری سُر</span><span class="demo-action">چلائیں</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>آپ کہاں تک پہنچے؟</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>آپ واپس وہیں پہنچ گئے ہیں جہاں سے چلے تھے۔ بارہ سیمی ٹون کے بعد آپ کو بالکل وہی آواز سنائی دیتی ہے جو شروع میں سنی تھی۔ اس مثال میں آپ نے تین چکر لگائے۔ اگر اب آپ کا ہاتھ ہوا میں کافی اوپر ہے تو آپ کے کانوں نے دھوکا کھایا ہے۔</p>
          </div>
        </details>

        <h3>اگلا قدم کون سی آواز اٹھاتی ہے؟</h3>
        <p>تصور کریں کہ تین لوگ ایک ہی دھن گا رہے ہیں۔ ایک نیچے سُروں میں گاتا ہے، دوسرا اس سے ایک آکٹیو اوپر اور تیسرا دوسرے سے ایک آکٹیو مزید اوپر۔ تینوں آوازیں ہر قدم پر ایک ساتھ ایک سیمی ٹون اوپر جاتی ہیں۔</p>
        <p>سب سے اونچی آواز آہستہ آہستہ مدھم ہوتی جاتی ہے۔ ساتھ ہی نیچے سے آنے والی ایک ہلکی سی آواز زیادہ واضح سنائی دینے لگتی ہے۔ یوں آپ کو سُر مسلسل اوپر جاتے محسوس ہوتے ہیں حالانکہ مجموعی آواز ایک ہی دائرے میں رہتی ہے۔ سماعت کے اس دھوکے کو <strong>شیپرڈ اسکیل</strong> کہتے ہیں۔</p>

        <div class="article-highlight-box">
          <h3>تینوں تہوں کو الگ الگ سنیں</h3>
          <p>⁦Lauschebär⁩ اس کے لیے خالص سائن ٹون استعمال کرتا ہے۔ ہر ستون چکر کے ایک سُر کو ظاہر کرتا ہے۔ ستون کی اونچائی بتاتی ہے کہ تمام آوازوں میں اس تہہ کی آواز کتنی بلند رکھی گئی ہے۔ پہلے اوپر والی تہہ سنیں۔</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>اوپر</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">چلائیں</span></button>
          <p>سُر اوپر جاتے ہیں اور اتنی آہستگی سے مدھم ہوتے ہیں کہ پتا ہی نہیں چلتا۔ آپ کو وہ کب سنائی دینا بند ہوتے ہیں؟</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>نیچے</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">چلائیں</span></button>
          <p>یہاں ابتدا خاموشی سے ہوتی ہے۔ کیا آپ کو نچلے سُر رفتہ رفتہ نمایاں ہوتے سنائی دیتے ہیں؟</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>درمیان</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">چلائیں</span></button>
          <p>یہ آواز آدھے راستے پر سب سے زیادہ زور سے سنائی دیتی ہے۔ یہ باقی دونوں آوازوں کو جوڑتی ہے۔</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>تینوں کا ایک چکر ایک ساتھ</span><span class="demo-action">چلائیں</span></button>
          <p>آخر میں نچلی آواز کا سُر اور اس کی شدت وہی ہوتی ہے جو شروع میں درمیانی آواز کی تھی۔ درمیانی آواز نے اوپر والی کی جگہ لے لی ہے۔ اب اگلا چکر شروع ہو سکتا ہے۔</p>
        </div>

        <h3>کیا نیچے بھی جا سکتے ہیں؟</h3>
        <p>سیڑھی پر الٹی سمت میں چلیں۔ اب کس سرے پر ایک آواز کو مدھم ہونا چاہیے تاکہ اترنے کا سلسلہ چلتا رہے؟</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>سیڑھی سے نیچے</span><span class="demo-action">چلائیں</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>سمت کی جانچ کریں</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>اس بار سب سے نچلی آواز غائب ہوتی ہے اور اوپر ایک نئی آواز شامل ہو جاتی ہے۔ اگر آپ کو یہ تبدیلی سنائی دے تو اگلی بار صرف دو لگاتار سُروں کے درمیان فاصلے پر توجہ دیں۔</p>
          </div>
        </details>

        <h3>اگلی بار جب آپ موسیقی سنیں</h3>
        <p>جب کسی گانے کے مکھڑے سے پہلے سُر دیر تک اوپر جاتے رہیں تو بیس پر توجہ دیں۔ کیا یہ دھن کے ساتھ اوپر جاتی ہے، ایک ہی سُر پر رہتی ہے یا بیچ میں کہیں نیچے سے دوبارہ شروع ہوتی ہے؟ اس حصے کو دو بار سنیں اور ہر بار ایک الگ آواز پر توجہ دیں۔</p>
        <p>فریکوئنسی کی مشق میں آپ الگ الگ سائن ٹون سن کر نچلے، درمیانی اور اونچے سُروں میں فرق کرنا سیکھ سکتے ہیں۔</p>
      </div>`},{"id":"art-matching-pitch","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("type-mic",{size:24}):"","badgeClass":"badge-sage","title":"سُر سنائی تو دیتا ہے مگر گاتے وقت میرا سُر کیوں نہیں ملتا؟","subtitle":"سُر کو ذہن میں رکھیں اور مائیکروفون کے بغیر گنگنائیں","tag":"سُر ملانا","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">سننے کا تجربہ</span>
        <h2>کیا خاموشی میں بھی آپ کو سُر سنائی دیتا ہے؟</h2>
        <p class="article-lead">ایسا سُر چنیں جسے آپ آسانی سے گنگنا سکیں۔ آواز ختم ہونے دیں۔ پہلے ذہن میں وہی سُر ایک بار پھر سنیں، پھر ہونٹ بند کر کے «ممم» پر گنگنائیں۔ اس تجربے کے لیے مائیکروفون کی ضرورت نہیں۔</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ نیچا سُر</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ درمیانی سُر</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ اونچا سُر</button>
        </div>
        <p>گنگناتے رہیں اور وہی بٹن دوبارہ دبائیں۔ کیا آپ کی آواز اس سُر سے اونچی ہے، نیچی ہے یا بالکل اسی سُر پر ہے؟ اگر اندازہ نہ ہو تو گنگناتے ہوئے اپنا سُر آہستہ سے ذرا اونچا کریں۔ اگر فرق بڑھ جائے تو سُر نیچا کر کے دیکھیں۔</p>

        <div class="article-highlight-box">
          <h3>دوسرا سُر اونچا ہے یا نیچا؟</h3>
          <p>دونوں جوڑیاں سنیں اور ہر جوڑی کے بارے میں طے کریں کہ سُر اوپر جاتا ہے یا نیچے۔ ابھی صرف سنیں۔ پھر ہر جوڑی دوبارہ بجائیں اور صرف دوسرا سُر گنگنائیں۔</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ جوڑی ⁦A⁩</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ جوڑی ⁦B⁩</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>دونوں جوڑیاں کس سُر پر ختم ہوتی ہیں؟</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>جوڑی <strong>⁦A⁩</strong> میں سُر اوپر جاتا ہے اور جوڑی <strong>⁦B⁩</strong> میں نیچے۔ دونوں ایک ہی سُر پر ختم ہوتی ہیں۔ جوڑی ⁦A⁩ کا دوسرا سُر گنگناتے رہیں اور ساتھ ہی جوڑی ⁦B⁩ بجائیں۔ جوڑی ⁦B⁩ کا پہلا سُر آپ کی آواز سے اونچا ہوگا۔ اگر آپ نے سُر کی اونچائی برقرار رکھی ہے تو دوسرا سُر آپ کی آواز سے مل جائے گا۔</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ اصل سُر سے ملا کر سنیں</button>
            </div>
          </details>
        </div>

        <h3>سُر سن لینا اسے گانے سے آسان کیوں ہے؟</h3>
        <p>یہ کہنے کے لیے کہ دوسرا سُر اونچا ہے، دو سُروں کا <strong>موازنہ</strong> کافی ہے۔ سنا ہوا سُر گانے کے لیے خاموشی میں بھی اس کی اونچائی کا <strong>تصور</strong> کرنا پڑتا ہے۔ پھر پہلے ہی «ممم» سے آواز کو عین اسی سُر پر <strong>شروع</strong> کرنا ہوتا ہے۔ آپ کو فوراً سنائی دے سکتا ہے کہ آپ نے بہت نیچے سے شروع کیا ہے، پھر بھی صحیح سُر تک پہنچنے میں کچھ وقت لگ سکتا ہے۔</p>
        <p>دوبارہ کوشش کریں۔ اس بار سُر بجتے ہی اس کے ساتھ گنگنائیں۔ ذرا رکیں اور خاموشی میں پھر سے شروع کریں۔ جب یہ آسان لگنے لگے تو اگلی بار شروع کرنے سے پہلے ایک سانس اور لے لیں۔</p>

        <h3>ذرا سا اونچا یا پورا ایک آکٹیو اوپر؟</h3>
        <p>دونوں مثالیں اسی نیچے سُر سے شروع ہوتی ہیں جو آپ نے پہلے سنا تھا۔ ہر مثال میں آپ کو اپنا سُر کتنا اونچا کرنا ہوگا؟</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ معمولی فرق</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ ایک آکٹیو</button>
        </div>
        <p>پہلی مثال میں دوسرا سُر ذرا سا اونچا ہے۔ فرق ایک سیمی ٹون سے بھی کم ہے۔ یہاں معمولی سی تبدیلی کافی ہے۔ دوسری مثال میں آپ کو دونوں بار <strong>⁦D⁩</strong> سنائی دیتا ہے۔ اونچے ⁦D⁩ کے ارتعاش کی رفتار دگنی ہے۔ دونوں سُر اتنے اچھے سے ملتے ہیں کہ ساتھ گاتے ہوئے آپ پورا ایک آکٹیو اوپر جا سکتے ہیں اور شروع میں اس کا احساس بھی نہیں ہوتا۔</p>
        <p>اگر نیچا ⁦D⁩ آپ کے لیے بہت نیچا ہے تو اونچے ⁦D⁩ سے اپنی آواز ملائیں۔ اب آپ اپنی آواز کی آرام دہ حد میں سن کر اندازہ کر سکتے ہیں کہ سُر کو ذرا سا اونچا کرنا ہے یا نیچا۔</p>

        <h3>کورس میں گانا شروع کرنا</h3>
        <p>کسی مانوس گانے کے کورس کا آغاز سنیں اور پہلے سُر کے فوراً بعد ریکارڈنگ روک دیں۔ چند سیکنڈ پیچھے جائیں۔ گلوکار کی آواز آنے سے پہلے وہ سُر آہستہ سے گنگنائیں۔ اب دوبارہ کوشش کریں اور سیدھا پہلا لفظ گائیں۔ اس بار آپ کس سُر سے شروع کرتے ہیں؟</p>
        <p>اگر آپ مائیکروفون کی مدد سے جاننا چاہیں کہ سُر کتنا ملا تو «<strong>درجے گا کر پکڑیں</strong>» کی مشق آزمائیں۔</p>
      </div>`},{"id":"art-kodaly-method","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-lilac","title":"کوڈالی طریقہ","subtitle":"گائیکی، سولفیج ہجّوں اور ہاتھ کے اشاروں سے اندرونی سماعت کی تعمیر","tag":"طریقۂ تعلیم","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">موسیقی کی تعلیم اور کان کی تربیت</span>
        <h2>موسیقی سب کی ہے — آغاز آپ کی اپنی آواز سے</h2>
        <p class="article-lead">
          <em>«موسیقی سب کی ہے»</em> — یہی یقین ہنگری کے موسیقار اور ماہرِ تعلیم <strong>زولتان کوڈالی (Zoltán Kodály)</strong> (1882–1967) کی زندگی بھر کی لگن کا خلاصہ ہے۔ ان کا طریقہ کسی ساز یا خشک نظری اصولوں سے نہیں بلکہ اس ساز سے شروع ہوتا ہے جو ہر انسان کے پاس پہلے سے موجود ہے: <strong>انسانی آواز</strong>۔ پہلے گائیں اور سنیں، پھر نام دیں اور پڑھیں — یوں <strong>اندرونی سماعت</strong> پروان چڑھتی ہے۔
        </p>

        <div class="article-highlight-box">
          <h3>سننے کا تجربہ: ⁦So–Mi⁩ کی پکار سے پورے اسکیل تک</h3>
          <p>
            کوڈالی تمام بارہ سیمی ٹونز سے آغاز نہیں کرتے۔ پہلا قدم دنیا بھر کے بچوں کے گیتوں کا سب سے فطری وقفہ ہے: نیچے اترتا ہوا مائنر تھرڈ <strong>⁦So–Mi⁩</strong> (Lauscher کی مشقوں میں اسے <strong>⁦Sol–Mi⁩</strong> کہا جاتا ہے) — بالکل <em>«کُو کُو!»</em> کی پکار کی طرح۔ اس کے بعد <strong>⁦La⁩</strong> آتا ہے، پھر <strong>⁦Do⁩</strong> اور <strong>⁦Re⁩</strong> — یوں سیمی ٹون کے بغیر <strong>پینٹاٹونک اسکیل</strong> تیار ہو جاتا ہے۔ جب یہ پانچوں سُر سہولت سے بیٹھ جائیں، تب سیمی ٹون کی کشش کے ساتھ <strong>⁦Fa⁩</strong> اور <strong>⁦Ti⁩</strong> شامل ہوتے ہیں۔
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ ⁦So–Mi⁩ (مائنر تھرڈ)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ ⁦So–La–So–Mi⁩</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ پینٹاٹونک (⁦Do–Re–Mi–So–La⁩)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ ⁦Fa⁩ اور ⁦Ti⁩ کے ساتھ (میجر اسکیل)</button>
          </div>
          <p>
            پہلے دھیمے سے <strong>⁦So–Mi⁩</strong> گنگنائیں۔ پھر سنیں کہ پینٹاٹونک اسکیل کتنا کھلا اور پُرسکون محسوس ہوتا ہے — اور چوتھی مثال میں <strong>⁦Fa⁩</strong> اور <strong>⁦Ti⁩</strong> کس طرح اچانک ⁦Mi⁩ اور ⁦Do⁩ کی طرف کھنچاؤ پیدا کرتے ہیں۔
          </p>
        </div>

        <h3>چار اوزار جو ایک دوسرے کو مضبوط کرتے ہیں</h3>
        <p>
          کوڈالی نے اپنے طریقے کا ہر حصہ خود ایجاد نہیں کیا۔ ہنگری کے اساتذہ اور ساتھیوں کے ساتھ مل کر انہوں نے پورے یورپ سے آزمودہ خیالات جمع کیے اور انہیں پہلے گیت سے لے کر روانی سے دیکھ کر گانے (سائٹ سنگنگ) تک ایک مربوط راستے میں پرو دیا۔
        </p>

        <h3>1. متحرک دو سولفیج (⁦Do–Re–Mi–Fa–So–La–Ti⁩)</h3>
        <p>
          <em>گائیڈو آف آریٹزو (Guido of Arezzo)</em> سے لے کر انگریزی <em>Tonic Sol-fa</em> (سارہ گلوور اور جان کَروِن) تک اس خیال کی جڑیں ملتی ہیں: میجر اسکیل میں <strong>⁦Do⁩</strong> ہمیشہ ٹانک یعنی بنیاد کا سُر رہتا ہے — چاہے دھن ⁦C⁩ میجر میں ہو، ⁦F⁩ میجر میں یا ⁦E♭⁩ میجر میں۔ آپ کا کان الگ الگ حروفِ سُر کے بجائے کلید میں ہر سُر کا <strong>کردار</strong> پہچاننا سیکھتا ہے۔
        </p>
        <div class="article-highlight-box">
          <h4>سننے کا موازنہ: اسکیل بدلا، ہجّے وہی رہے</h4>
          <p>
            دونوں مثالیں بالکل ایک ہی مختصر دھن <strong>⁦Do–Mi–So–La–So–Mi–Do⁩</strong> بجاتی ہیں — پہلے ⁦C⁩ کو ⁦Do⁩ مان کر، پھر ⁦F⁩ کو ⁦Do⁩ مان کر۔ حروف کے بجائے اسکیل کے درجوں کے احساس پر دھیان دیں:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ ⁦C⁩ میجر میں دھن (⁦Do = C⁩)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ ⁦F⁩ میجر میں دھن (⁦Do = F⁩)</button>
          </div>
        </div>
        <p>
          <strong>مائنر اسکیل کا کیا طریقہ ہے؟</strong> ہنگری کی کوڈالی روایت میں متوازی (ریلیٹیو) مائنر <strong>⁦La⁩</strong> سے شروع ہوتا ہے (<em>⁦La–Ti–Do–Re–Mi–Fa–So⁩</em>)، تاکہ متعلقہ میجر اور مائنر اسکیلز میں ہجّے ایک جیسے رہیں۔ Lauscher میں اردو، انگریزی اور جرمن سولفیج بنیادی طور پر <strong>⁦Do⁩ پر مبنی مائنر</strong> استعمال کرتے ہیں (<em>⁦Do–Re–Me–Fa–Sol–Le–Te⁩</em> مع ⁦♭3⁩، ⁦♭6⁩، ⁦♭7⁩)، جبکہ ہنگری، جاپانی اور کوریائی میں <strong>⁦La⁩ پر مبنی مائنر</strong> چلتا ہے۔ دونوں راستے ایک ہی فنکشنل سماعت کو تربیت دیتے ہیں۔
        </p>

        <h3>2. کَروِن کے ہاتھ کے اشارے</h3>
        <p>
          انیسویں صدی میں جان کَروِن نے انہیں وضع کیا اور کوڈالی کی تعلیم کے ذریعے یہ دنیا بھر میں مشہور ہوئے: ہر ہجّے کے لیے جسم کے سامنے مناسب اونچائی پر ہاتھ کی ایک خاص شکل مقرر ہے۔ آپ آواز کے کھنچاؤ کو عملاً دیکھ اور محسوس کر سکتے ہیں — <strong>⁦Fa⁩</strong> میں انگوٹھا نیچے ⁦Mi⁩ کی طرف اشارہ کرتا ہے، جبکہ <strong>⁦Ti⁩</strong> میں شہادت کی انگلی اوپر اونچے ⁦Do⁩ کی سمت اٹھتی ہے۔
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">کمر کی سطح پر بند مٹھی — پُرسکون سہارا</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">اوپر کی طرف ترچھا سیدھا ہاتھ — ہلکا سا ابھار</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">افقی سیدھا ہاتھ — گرمجوش اور متوازن</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">انگوٹھا نیچے کی طرف — ⁦Mi⁩ کی سمت واضح کھنچاؤ</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">ہتھیلی جسم کی طرف — کھلا اور روشن</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">نرمی سے مڑا ہوا ہاتھ — ملائم اور تیرتا ہوا</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">شہادت کی انگلی اوپر کی طرف — اونچے ⁦Do⁩ کی طرف لے جاتی ہے</span>
          </div>
        </div>

        <h3>3. تال کے ہجّے (⁦Ta, Ti-ti, Tiri-tiri⁩)</h3>
        <p>
          ایمے پیرس اور ایمیل شیوے کے فرانسیسی نظام سے اخذ کردہ یہ تال ہجّے کسور کے حساب سے پہلے ہی ردھم کو بول کر محسوس کرنے دیتے ہیں۔ ہر دورانیے کا اپنا بولنے کا انداز ہے — ہنگری کے اسکولوں میں کوارٹر نوٹ کو <em>⁦tá⁩</em> بولا جاتا ہے، ہاف نوٹ کو کھینچا جاتا ہے (<em>⁦ta-a⁩</em>)، اور وقفے کو ہلکی سی <em>«ش»</em> یا کھلے ہاتھوں سے محسوس کیا جاتا ہے۔
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>⁦Ta⁩ — کوارٹر نوٹ (1 بیٹ)</strong>
              <span>عین نبض پر پڑنے والا ایک مستحکم قدم۔</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ ⁦Ta⁩ (کوارٹر)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>⁦Ti-ti⁩ — دو آٹھویں نوٹس (فی بیٹ 2)</strong>
              <span>ایک ہی بیٹ کے اندر دو تیز اور برابر ہجّے۔</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ ⁦Ti-ti⁩ (آٹھویں)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>⁦Tiri-tiri⁩ — چار سولہویں نوٹس (فی بیٹ 4)</strong>
              <span>ایک نبض کے اندر چار تیز اور برابر ہجّے۔</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ ⁦Tiri-tiri⁩ (سولہویں)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>مجموعی نمونہ: ⁦Ta · Ti-ti · Tiri-tiri · Ta⁩</strong>
              <span>مستحکم نبض کے ساتھ یہ ہجّے دو بار بلند آواز سے بولیں۔</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ نمونہ چلائیں</button>
          </div>
        </div>

        <h3>4. پہلے تجربہ، پھر تحریر</h3>
        <p>
          کوڈالی کی تدریس کے مرکز میں تین واضح مراحل ہیں:
        </p>
        <ul class="article-steps-list">
          <li><strong>تیاری:</strong> آپ سادہ گیتوں میں کسی نئے موسیقی کے عنصر کو نام جاننے سے بہت پہلے گاتے، تالی بجاتے اور سنتے ہیں۔</li>
          <li><strong>شعور و تعارف:</strong> جب آپ کا کان اس آواز کو بخوبی پہچاننے لگے، تب اسے اس کا نام، ہاتھ کا اشارہ اور تحریری علامت دی جاتی ہے۔</li>
          <li><strong>مشق اور منتقلی:</strong> آپ نئی دھنوں میں اسی نمونے کو پہچانتے، پڑھتے اور گاتے ہیں — اکثر پانچ لکیروں والے اسٹاف تک جانے سے پہلے <strong>اسٹِک نوٹیشن</strong> (تال کی ڈنڈیوں کے نیچے صرف ہجّوں کے ابتدائی حروف <code>d r m s l</code>) سے شروعات کرتے ہوئے۔</li>
        </ul>

        <h3>لوک گیت اور اصل مقصد: اندرونی سماعت</h3>
        <p>
          <strong>بیلا بارٹوک (Béla Bartók)</strong> کے ساتھ مل کر کوڈالی نے ہزاروں لوک گیت جمع کیے۔ ان کا ماننا تھا کہ نسلوں سے نکھری سادہ دھنیں موسیقی کی «مادری زبان» بناتی ہیں — جو کورس گائیکی، آرٹ میوزک اور ہارمونی کی سب سے فطری بنیاد ہے۔ ساز کے سہارے کے بغیر دو آوازوں والی گائیکی کی مشقیں بھی پیانو پر انحصار کیے بغیر صاف اور باریک سُر کی تربیت دیتی ہیں۔
        </p>
        <p>
          ہر قدم ایک ہی مقصد کے لیے ہے: <strong>اندرونی سماعت</strong>۔ آپ لکھی ہوئی دھن کو دیکھتے ہی ذہن میں سن لیں — اور جب موسیقی سنیں تو اس کے اسکیل درجے اور تال فوراً ذہن میں ابھر آئیں۔
        </p>

        <h3>Lauscher میں کوڈالی کا انداز براہِ راست کیسے اپنائیں</h3>
        <ul class="article-steps-list">
          <li><strong>سولفیج (سرگم) اور درجے گا کر پکڑیں:</strong> جواب پر ٹیپ کرنے سے پہلے مطلوبہ سُر کو اس کے ہجّے پر دھیمے سے گنگنا کر دیکھیں۔</li>
          <li><strong>کوڈالی ہجّوں کے ساتھ ردھم وہیل:</strong> <strong>ردھم اور تال</strong> کا حوالہ کھولیں، <strong>ردھم وہیل</strong> کو <strong>Kodály</strong> پر سوئچ کریں، اور مستقل بیٹ کے ساتھ <em>⁦Ta⁩</em>، <em>⁦Ti-ti⁩</em> اور تمام نو شکلیں بول کر دہرائیں۔</li>
          <li><strong>مختصر جملے اکٹھے گائیں:</strong> دھن اور تال کی مشقوں میں چھوٹے جملے کو ایک مکمل اکائی کے طور پر سنیں — سُر درج کرنے سے پہلے اسے دل ہی دل میں گائیں یا تالی بجائیں۔</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">سولفیج رہنما کی طرف →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">ردھم وہیل (کوڈالی ہجّے) کی طرف →</button>
        </div>
      </div>
    `}];
const PHYSICS_WAVE_EXPLANATIONS_UR = {"2,1":"<strong>آکٹیو (2 : 1):</strong> بنیادی سُر کی 2 لمبی سبز موجوں میں عین <strong>4 آدھی لمبائی کی نارنجی موجیں</strong> سما جاتی ہیں۔ ٹریک 3 میں مجموعی تصویر ہر ڈیش لائن پر بالکل ویسی ہی دہرائی جاتی ہے — اسی لیے دونوں سُر تقریباً ایک لگتے ہیں۔","3,2":"<strong>پرفیکٹ ففتھ (3 : 2):</strong> جب بنیادی سُر 2 لمبی سبز موجیں مکمل کرتا ہے تو اوپر والا سُر عین <strong>3 نارنجی موجیں</strong> بناتا ہے۔ ہر 2 چکروں پر دونوں صاف ملتے ہیں — مضبوط، کھلا اور بھرا ہوا۔","4,3":"<strong>پرفیکٹ فورتھ (4 : 3):</strong> 3 سبز چکروں کا میل ٹھیک 4 نارنجی چکروں سے ہوتا ہے، پھر پورا نمونہ ایک ساتھ دوبارہ شروع ہو جاتا ہے۔","5,4":"<strong>میجر تھرڈ (5 : 4):</strong> 4 سبز اور 5 نارنجی چکر۔ ٹریک 3 میں نرم اور گول موج بنتی ہے — یہی میجر کورڈز کی گرم آواز ہے۔","6,5":"<strong>مائنر تھرڈ (6 : 5):</strong> 5 سبز موجیں بمقابلہ 6 نارنجی: میجر تھرڈ سے ذرا قریب گُتھی ہوئی حرکت، جو مائنر کو جذباتی رنگ دیتی ہے۔","5,3":"<strong>میجر سکستھ (5 : 3):</strong> نسبت 1.67 : 1 — مائنر تھرڈ کا الٹ۔ کشادہ، غنائی اور متوازن۔","45,32":"<strong>ٹرائی ٹون (45 : 32):</strong> نارنجی چوٹیاں سبز گرِڈ پر کہیں فٹ نہیں بیٹھتیں — ٹریک 3 دیکھیں: تناؤ سے بھری نوکیلی اور بے چین لہر!","16,15":"<strong>مائنر سیکنڈ (16 : 15):</strong> دونوں موجوں کی رفتار تقریباً ایک جیسی ہے مگر وہ آہستہ آہستہ سرکتی ہیں — اسی سے ٹریک 3 میں موٹے اور پتلے ابھار (دھڑکن) بنتے ہیں۔"};
const PHYSICS_OVERTONES_UR = [{"num":1,"note":"C2","ratio":"1× · جڑ","freq":65.41,"special":false},{"num":2,"note":"C3","ratio":"2× · آکٹیو","freq":130.82,"special":false},{"num":3,"note":"G3","ratio":"3× · پرف۔ ففتھ","freq":196.23,"special":false},{"num":4,"note":"C4","ratio":"4× · 2nd آکٹیو","freq":261.64,"special":false},{"num":5,"note":"E4","ratio":"5× · میجر 3rd","freq":327.05,"special":false},{"num":6,"note":"G4","ratio":"6× · پرف۔ ففتھ","freq":392.46,"special":false},{"num":7,"note":"~Bb4*","ratio":"7× · قدرتی 7th","freq":457.87,"special":true},{"num":8,"note":"C5","ratio":"8× · 3rd آکٹیو","freq":523.28,"special":false},{"num":9,"note":"D5","ratio":"9× · میجر 2nd","freq":588.69,"special":false},{"num":10,"note":"E5","ratio":"10× · میجر 3rd","freq":654.1,"special":false},{"num":11,"note":"~F5/F#*","ratio":"11× · الپہورن ما","freq":719.51,"special":true},{"num":12,"note":"G5","ratio":"12× · پرف۔ ففتھ","freq":784.92,"special":false}];
const CATEGORY_HELP_GUIDES_UR = {"cadence":{"tagClass":"tag-sage","tag":"طریقہ کار • کیڈنسز","title":"کیڈنسز کی تربیت کیسے کام کرتی ہے","lead":"بغیر سیاق کے کورڈز کا اندازہ لگانے کے بجائے آپ چار بار کا پورا سلسلہ سنتے ہیں — <strong>میجر</strong> اور <strong>مائنر</strong> دونوں میں — اور سوالیہ نشان پر غائب درجہ پہچانتے ہیں۔ آپ کیڈنس کی اقسام، سُر کی تبدیلی، جاز پروگریشنز اور املا کی مشق بھی کرتے ہیں۔","sections":"\n      <h3>غائب کورڈ تلاش کرنا (میجر اور مائنر)</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>میجر • ہدف: بار 4</h5>\n          <p>میجر کلید قائم کرنے کے لیے بار 1 تا 3 دکھائے جاتے ہیں۔ چاروں کورڈز سنیں اور <strong>بار 4</strong> کی غائب ہارمونی چنیں۔</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>میجر • بے ترتیب بار (1–4)</h5>\n          <p>سوالیہ نشان بار 1 تا 4 میں کہیں بھی آ سکتا ہے۔ بار 1 چھپا ہو تب بھی ٹانک (<strong>I</strong>) کا نشان رہنمائی کے لیے موجود رہتا ہے۔</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>مائنر • ہدف: بار 4</h5>\n          <p>حقیقی مائنر کلیدوں میں یہی مشق (مثلاً <code>i–iv–V</code>): تین بار سیاق سن کر <strong>بار 4</strong> کا مائنر کورڈ منتخب کریں۔</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>مائنر • بے ترتیب بار (1–4)</h5>\n          <p>مطلوبہ بار 1–4 میں بدلتا رہتا ہے اور کم از کم ایک مائنر ٹانک (<strong>i</strong>) واضح نظر آتی رہتی ہے۔</p>\n        </div>\n      </div>\n\n      <h3>مشکل کی سطحیں (میجر اور مائنر)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>لیول 1 – بنیادی ستون (I–V / i–V):</strong> چار کلیدی ستون: میجر میں <code>I, IV, V, vi</code> اور مائنر میں <code>i, iv, V, VI</code>۔</li>\n        <li><strong>لیول 2 – ڈایاٹونک (ii–vi / ii°–VII):</strong> کلید کے مزید کورڈز (میجر میں <code>ii</code> اور <code>iii</code>؛ مائنر میں <code>ii°, III, v, V, VII</code>)۔</li>\n        <li><strong>لیول 3 – توسیعی (V/V / N6):</strong> <code>V7</code>، سیکنڈری ڈومیننٹ <code>V/V</code> اور مائنر میں نیپولٹن <code>N6</code> شامل۔</li>\n        <li><strong>لیول 4 – جاز اور ٹرائی ٹون (⁦♭II7 / iiø7⁩):</strong> ٹرائی ٹون متبادل <code>♭II7</code> اور مائنر <code>ii–V</code> (<code>iiø7</code>) تک مکمل ذخیرہ۔</li>\n        <li><strong>لیول 5 – اُلٹاؤ (I⁶، I⁶₄–V، V⁶₅ …):</strong> کورڈ <em>اور</em> اس کی پوزیشن پہچانیں: سکستھ کورڈز (<code>I⁶</code>، <code>ii⁶</code>، <code>V⁶</code>)، فِفتھ-سکستھ کورڈز (<code>ii⁶₅</code>، <code>V⁶₅</code>) اور ڈومیننٹ سے پہلے کیڈنشل سکس-فور <code>I⁶₄</code> – رواں باس لائن کے ساتھ چار آوازی ترتیب میں (مائنر: <code>i⁶</code>، <code>ii°⁶</code>، <code>iiø⁶₅</code> …)۔</li>\n      </ul>\n\n      <h3>کیڈنس کی اقسام پہچانیں</h3>\n      <p>یہاں بار 3 اور 4 چھپے ہوتے ہیں۔ آپ طے کرتے ہیں کہ <strong>جملہ کیسے ختم ہوتا ہے</strong>۔ <strong>مکمل کیڈنس</strong> (<code>V → I</code>، پہنچ گئے)، <strong>نصف کیڈنس</strong> (<code>… → V</code>، کھلا)، <strong>فریبی کیڈنس</strong> (<code>V → vi</code> یا <code>V → VI</code>، حیرت) اور <strong>پلیگل کیڈنس</strong> (<code>IV → I</code> یا <code>iv → i</code>، ”آمین“ کی طرح)۔ لیول 1 مکمل اور نصف کیڈنس سے شروع ہوتا ہے، لیول 4 چاروں کو اُلٹاؤ اور کیڈنشل سکس-فور کے ساتھ ملاتا ہے۔ مائنر میں ہمیشہ لیڈنگ ٹون والا میجر ڈومیننٹ سنائی دیتا ہے۔</p>\n\n      <h3>سُر کی تبدیلی پہچانیں</h3>\n      <p>پہلے چار کورڈ ابتدائی کی قائم کرتے ہیں اور اگلے چار نئی کی تک لے جاتے ہیں۔ سی میجر سے ڈومیننٹ جی میجر، سب ڈومیننٹ ایف میجر اور متعلقہ مائنر اے مائنر ہے۔ اے مائنر سے یہ ای مائنر، ڈی مائنر اور سی میجر ہیں۔ آخری دو کورڈ نئے بنیادی سُر کی تصدیق کرتے ہیں۔</p>\n\n      <h3>مزید مشقیں</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>اختتام اور کورڈ:</strong> آپ پہلے ٹانک اور پھر اختتام سنتے ہیں۔ پہلے کیڈنس کی قسم چنیں، پھر کورڈز۔</li>\n        <li><strong>کون سا کورڈ موزوں ہے؟</strong> ایک مختصر دھن سنیں اور ہر بار کے لیے ایک کورڈ چنیں۔ «چلائیں» آپ کے کورڈ بھی ساتھ بجاتا ہے۔ اکثر کئی کورڈ موزوں ہوتے ہیں، اور جانچنے کے بعد آپ دوسری سنگت سن سکتے ہیں۔</li>\n        <li><strong>جاز پروگریشنز:</strong> پہلے ٹانک اور پھر پروگریشن سنیں۔ غائب کورڈز مکمل کریں، <code>ii–V–I</code> سے لے کر ٹرائی ٹون سبسٹی ٹیوشن تک۔</li>\n        <li><strong>کورڈ پروگریشن املا:</strong> چار آوازوں کی پروگریشنز لکھیں۔ شروع میں علامتیں کافی ہیں، بعد میں اُلٹاؤ، باس اور اوپری آواز بھی شامل ہوتی ہیں۔</li>\n      </ul>\n\n      <h3>درجات یا فنکشنز؟</h3>\n      <p>لیولز کی فہرست کے اوپر (یا سیٹنگز میں ”کورڈ کی علامات“ کے تحت) آپ رومن اعداد (<code>I – IV – V</code>) اور جرمن فنکشن علامات (<code>T – S – D</code>، <code>Tp</code>، <code>DD</code>، <code>D⁷</code>، <code>S⁶₅</code>، مائنر میں <code>t – s – D</code>) کے درمیان بدل سکتے ہیں۔ نیچے لکھا عدد باس کا سُر بتاتا ہے (<code>T₃</code> = باس میں تیسرا)۔ آپ کی پیش رفت وہی رہتی ہے۔</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>کنٹرولز، صرف سنیں اور امتحان</h4>\n        <p>اوپر چِپس سے <strong>کلید</strong> اور <strong>ٹیمپو (BPM)</strong> بدلیں۔ نیچے <strong>ٹانک (I)</strong> / <strong>ٹانک (i)</strong> اور <strong>کورڈ دوبارہ سنیں</strong> سہارا دیتے ہیں؛ <strong>لوپ</strong> مسلسل بجاتا ہے اور <strong>صرف سنیں</strong> خودکار جواب دکھاتا ہے۔ غلطی کے بعد <strong>آپ کا انتخاب</strong> اور <strong>مطلوب</strong> دونوں کورڈز سناتے ہیں اور <strong>باس نوٹ سنیں</strong> صرف باس بجاتا ہے۔ <strong>زمرہ امتحان</strong> میں ہر سوال کے لیے ایک کوشش ملتی ہے۔</p>\n      </div>\n    "},"interval":{"tagClass":"tag-peach","tag":"طریقہ کار • انٹرولز","title":"انٹرولز کی تربیت کیسے کام کرتی ہے","lead":"دو سُروں کے خالص فاصلوں پر سماعت تیز کریں — چڑھتے، اترتے، بیک وقت ہارمونک اور بنیادی سُر کے پیڈ پر۔ دھنی مشقیں پہلے ہمیشہ ⁦C⁩ سے شروع ہوتی ہیں، تھوڑی مشق کے بعد ابتدائی سُر بدلنے لگتا ہے۔ پیڈ پر وہ ہر بار بدلتا ہے، ہمیشہ درمیانے رجسٹر میں۔ (مکمل کورڈز اور اُلٹاؤ الگ <strong>کورڈز</strong> ماڈیول میں ہیں!)","sections":"\n      <h3>انٹرولز سننا</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-peach\">\n          <h5>دھنی انٹرولز (چڑھتے)</h5>\n          <p>دو سُر نیچے سے اوپر ترتیب سے بجتے ہیں: بار 1 ابتدائی سُر (<code>F3–E4</code>) دیتا ہے، بار 2 چڑھتی چھلانگ پوچھتا ہے۔</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>دھنی انٹرولز (اترتے)</h5>\n          <p>دو سُر اوپر سے نیچے اترتے ہیں: بار 1 اوپری سُر (<code>F#4–F5</code>) سے شروع ہوتا ہے، بار 2 اتار پوچھتا ہے — کلاسک سماعتی چیلنج! گنتی اوپر والے سُر سے ہوتی ہے۔ یہاں میجر اور مائنر سے مراد انٹرولز کا سائز ہے، کلید نہیں: C سے ایک میجر تھرڈ نیچے ⁦A♭⁩ ہے۔</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>ہارمونک انٹرولز</h5>\n          <p>دونوں سُر بیک وقت بجتے ہیں۔ ملاپ بمقابلہ دھڑکن سنیں — حل ہونے پر دونوں نوٹس (مثلاً <code>C4 + G4</code>) نظر آتے ہیں۔</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>بنیادی سُر کے پیڈ پر انٹرولز (اسٹرنگز ➔ پیانو)</h5>\n          <p>ایک گرم <strong>اسٹرنگز پیڈ</strong> بنیادی سُر کو مسلسل سنبھالے رکھتا ہے۔ تھوڑے وقفے کے بعد <strong>پیانو</strong> اس کے اوپر مطلوبہ سُر بجاتا ہے — اور <strong>بنیادی پیڈ</strong> (معیاری 50%) و <strong>انٹرول</strong> سلائیڈرز سے آپ توازن بدل سکتے ہیں۔</p>\n        </div>\n      </div>\n\n      <h3>مزید مشقیں</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>انٹونیشن:</strong> ایک مسلسل سُر کے اوپر دوسرا سُر بجتا ہے۔ کیا وہ نیچا، درست یا اونچا ہے؟</li>\n        <li><strong>وقفے پڑھیں:</strong> اسٹاف پر دو نوٹس نظر آتے ہیں۔ درست وقفہ چنیں۔</li>\n        <li><strong>وقفے گا کر پکڑیں:</strong> ابتدائی سُر بجتا ہے اور آپ دکھایا گیا وقفہ گاتے ہیں۔ Lauscher مائیکروفون سے سنتا ہے۔</li>\n        <li><strong>وقفے بجائیں:</strong> دکھایا گیا وقفہ اپنے کی بورڈ یا اسکرین کے کی بورڈ پر بجائیں۔</li>\n      </ul>\n\n      <h3>سطحیں: میجر، مائنر، دائرہ کار، کرومیٹک اور آزاد انتخاب</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>ابتدائی (لیول 1 میجر / مائنر 1):</strong> چار بنیادی ٹرائڈ انٹرولز: یونی سن (<code>P1</code>)، میجر تھرڈ (<code>M3</code>) یا مائنر تھرڈ (<code>m3</code>)، پرفیکٹ ففتھ (<code>P5</code>) اور آکٹیو (<code>P8</code>)۔</li>\n        <li><strong>نچلا نصف 1–4 (لیول 2 میجر / مائنر 2):</strong> نچلا ٹیٹراکورڈ (4 انٹرولز): یونی سن (<code>P1</code>)، میجر سیکنڈ (<code>M2</code>)، میجر یا مائنر تھرڈ (<code>M3</code> / <code>m3</code>) اور پرفیکٹ فورتھ (<code>P4</code>)۔</li>\n        <li><strong>اوپری نصف 5–8 (لیول 3 میجر / مائنر 3):</strong> اوپری ٹیٹراکورڈ (4 انٹرولز): پرفیکٹ ففتھ (<code>P5</code>)، میجر یا مائنر سکستھ (<code>M6</code> / <code>m6</code>)، میجر یا مائنر سیونتھ (<code>M7</code> / <code>m7</code>) اور آکٹیو (<code>P8</code>)۔</li>\n        <li><strong>تمام انٹرولز 1–8 (لیول 4 میجر / مائنر 4):</strong> میجر یا قدرتی مائنر میں یونی سن سے آکٹیو تک تمام 8 ڈایاٹونک انٹرولز۔</li>\n        <li><strong>دائرہ کار کے مطابق:</strong> بہت سے امتحانات کی طرح یونی سن کے بغیر مقررہ مجموعے: پہلے ففتھ تک، پھر آکٹیو تک، آخر میں ٹرائی ٹون کے ساتھ۔</li>\n        <li><strong>لیول 5 – کرومیٹک:</strong> میجر نائنتھ (<code>M9</code>) تک تمام 15 انٹرولز مع مائنر اور ٹرائی ٹون (<code>TT</code>)۔</li>\n        <li><strong>آزاد کلید اور موڈز (اپنی انٹرول ٹریننگ):</strong> مستقل <strong>بنیادی سُر</strong> (<code>C</code> تا <code>B</code>) یا <strong>بے ترتیب</strong> چنیں، کوئی بھی <strong>اسکیل یا موڈ</strong> (<em>میجر/آئونین</em>، <em>قدرتی/ہارمونک/میلوڈک مائنر</em>، <em>ڈورین</em>، <em>فریجین</em>، <em>لیڈین</em>، <em>مکسولیڈین</em>، <em>لوکرین</em>، <em>کرومیٹک</em>) اور <strong>حد</strong> (<em>ابتدائی</em>، <em>1–4</em>، <em>5–8</em>، <em>1–8</em>) منتخب کریں یا انفرادی انٹرولز آن/آف کریں — زمرہ اسکرین پر بھی اور مشق کے دوران اوپر دائیں بیج سے بھی۔</li>\n      </ul>\n\n      <h3>انٹرول علامتیں کیسے کام کرتی ہیں</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>حرف = نوعیت (پرفیکٹ، میجر، مائنر)، عدد = فاصلہ (<code>1</code>–<code>9</code>):</strong> عدد اسکیل کے قدم گنتا ہے (<code>1</code> = یونی سن، <code>3</code> = تھرڈ … <code>9</code> = نائنتھ)، جبکہ حرف درست سیمی ٹون ناپ بتاتا ہے۔</li>\n        <li><strong><code>P</code> = پرفیکٹ:</strong> <code>P1</code>، <code>P4</code>، <code>P5</code> اور <code>P8</code> کے لیے — ان میں میجر/مائنر کی تقسیم نہیں ہوتی۔</li>\n        <li><strong><code>M</code> اور <code>m</code> (عالمی) یا <code>G</code> اور <code>k</code> (جرمن):</strong> <code>2, 3, 6, 7, 9</code> کے لیے: بڑا حرف <strong><code>M</code></strong> (میجر) چوڑے اور روشن سُر کو اور چھوٹا <strong><code>m</code></strong> (مائنر) 1 سیمی ٹون کم کو ظاہر کرتا ہے۔</li>\n        <li><strong><code>TT</code> = ٹرائی ٹون:</strong> 6 سیمی ٹونز کا مرکز عین <code>P4</code> اور <code>P5</code> کے درمیان۔</li>\n      </ul>\n      <p><em>علامت بدلیں:</em> <strong>ایپ کی ترتیبات ← موسیقی کی تحریر ← انٹرول کے مخففات</strong> میں کبھی بھی <strong>عالمی (P / M / m)</strong> اور <strong>جرمن (P / G / k)</strong> میں سوئچ کریں۔</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>ساتھ گانا، موازنہ اور امتحان</h4>\n        <p>اوپر <strong>ساتھ گائیں</strong> چِپ (اختیاری <em>گنگنانے کے وقفے</em> کے ساتھ) آواز سے فاصلہ محسوس کرنے میں مدد دیتا ہے۔ نیچے <strong>ابتدائی سُر</strong> پہلا نوٹ سناتا ہے اور غلطی کے بعد <strong>آپ کا انتخاب</strong> اور <strong>مطلوب</strong> اسی سُر و سمت سے دونوں وقفے بجاتے ہیں۔ <strong>لوپ</strong> دہراتا رہتا ہے (<em>خودکار اگلا</em> ترتیبات میں ہے)، <strong>صرف سنیں</strong> خودکار چلتا ہے اور <strong>زمرہ امتحان</strong> میجر، مائنر، دونوں ملا کر، کرومیٹک، دائرہ کار کے مطابق یا آپ کی آزاد کلید میں دستیاب ہے۔</p>\n      </div>\n    "},"chords":{"tagClass":"tag-sage","tag":"طریقہ کار • کورڈز","title":"کورڈز کی تربیت کیسے کام کرتی ہے","lead":"چاہے نوٹس ایک ایک کر کے بجیں (اوپر یا نیچے آرپیجیو) یا بیک وقت، کورڈز کی قسم فوراً پہچانیں — نیز جانیں کہ باس میں کون سا سُر بنیاد بنا رہا ہے۔","sections":"\n      <h3>مشقیں</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>کورڈ آرپیجیو (چڑھتا ↗)</h5>\n          <p>کورڈ کے سُر نیچے سے اوپر باری باری بجتے ہیں تاکہ ہر تھرڈ، ففتھ اور سیونتھ صاف سنائی دے — حل ہونے پر پورا کورڈ یکجا بجتا ہے۔</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>کورڈ آرپیجیو (اترتا ↘)</h5>\n          <p>کورڈ اوپر سے نیچے کھلتا ہے — یکطرفہ سننے کی عادت توڑنے کے لیے شاندار۔</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>کورڈز (بیک وقت)</h5>\n          <p>تین سے پانچ سُر ایک ساتھ ایک رنگ بن کر گونجتے ہیں۔ حل کے بعد کورڈ چڑھتے آرپیجیو میں ہر نوٹ (مثلاً <code>C4 · E4 · G4 · B4</code>) دکھاتا ہے۔</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>کورڈ انورژنز (اُلٹاؤ)</h5>\n          <p>پہچانیں سب سے نیچے باس میں کون سا سُر ہے: <code>Bass: 1</code> (بنیادی)، <code>Bass: 3</code> (1st اُلٹاؤ)، <code>Bass: 5</code> (2nd اُلٹاؤ) یا <code>Bass: 7</code> (3rd اُلٹاؤ)۔</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>کورڈ کی قسم + اُلٹاؤ</h5>\n          <p>دونوں ایک ساتھ پہچانیں: کورڈ کی قسم اور اُلٹاؤ کسی بھی ترتیب میں چنیں – دونوں چن لینے پر جواب جانچا جاتا ہے۔ ناممکن جوڑے، جیسے 3rd اُلٹاؤ میں ٹرائیڈ، بند ہیں؛ غلطی کے بعد درست حصہ چنا ہوا رہتا ہے۔</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>جاز وائسنگز</h5>\n          <p>بدلتی وائسنگز میں تھرڈ، سیونتھ اور اضافی سُر سنیں اور کورڈ کی قسم پہچانیں۔</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>کورڈز بجائیں</h5>\n          <p>دکھایا گیا کورڈ اپنے کی بورڈ یا اسکرین کے کی بورڈ پر بجائیں، بعد میں انورژنز اور سیونتھ کورڈز بھی۔</p>\n        </div>\n      </div>\n\n      <h3>کورڈ اقسام کی سطحیں</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>ابتدائی لیول – میجر یا مائنر:</strong> صرف یہ دو رنگ، روشن یا نرم۔ ڈِمنشڈ اور آگمینٹڈ شامل ہونے سے پہلے بہترین۔</li>\n        <li><strong>لیول 1 – بنیادی ٹرائڈز:</strong> میجر (<code>maj</code>)، مائنر (<code>m</code>)، ڈِمنشڈ (<code>dim</code>) اور آگمینٹڈ (<code>aug</code>)۔</li>\n        <li><strong>لیول 2 – 7th اور Sus:</strong> <code>sus4</code>، ڈومیننٹ <code>7</code>، <code>maj7</code> اور <code>m7</code> کا اضافہ۔</li>\n        <li><strong>لیول 3 – توسیعی سیونتھ:</strong> <code>sus2</code>، ہاف ڈِمنشڈ (<code>m7♭5</code>)، فل ڈِمنشڈ (<code>°7</code>) اور <code>m(maj7)</code>۔</li>\n        <li><strong>لیول 4 – جاز اور ٹینشنز:</strong> تمام 15 رنگ بشمول <code>maj9</code>، <code>7♭9</code> اور <code>7♯9</code>۔</li>\n        <li><strong>سطح 5 – امتحانی انداز، چار آوازی:</strong> میجر، مائنر، آگمینٹڈ، <code>7</code>، <code>maj7</code>، <code>m7</code>، <code>°7</code> اور جوڑی گئی سکستھ کے ساتھ میجر و مائنر (<code>6</code>، <code>m6</code>) – بنیادی حالت میں، G3 اور C6 کے درمیان قریبی ترتیب میں چار آوازی۔</li>\n      </ul>\n\n      <h3>انورژنز کی سطحیں</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>لیول 1 – میجر ٹرائڈ (3):</strong> بنیادی، پہلا اُلٹاؤ اور دوسرا اُلٹاؤ۔</li>\n        <li><strong>لیول 2 – میجر اور مائنر (3):</strong> تینوں پوزیشنز میجر اور مائنر دونوں میں۔</li>\n        <li><strong>لیول 3 – سیونتھ کورڈز (4):</strong> چار سُری کورڈز میں باس پر ساتویں سُر (<code>Bass: 7</code>) سمیت تیسرا اُلٹاؤ۔</li>\n        <li><strong>سطح 4 – میجر، مائنر اور ڈِمنشڈ (3):</strong> اب ڈِمنشڈ ٹرائیڈ بھی۔ آگمینٹڈ جان بوجھ کر شامل نہیں: اس کے اُلٹاؤ بنیادی حالت والے دوسرے آگمینٹڈ ٹرائیڈز جیسے سنائی دیتے ہیں۔</li>\n        <li><strong>سطح 5 – چار آوازی، قریبی ترتیب:</strong> باس کے ساتھ ایک آکٹیو کے اندر تین اوپری آوازیں؛ باس کا سُر دہرایا جاتا ہے۔</li>\n        <li><strong>سطح 6 – چار آوازی، کھلی ترتیب:</strong> اوپری آوازیں ایک آکٹیو سے زیادہ پھیلی ہوتی ہیں – جیسے کورس کی تحریر میں۔</li>\n      </ul>\n\n      <h3>کورڈ کی قسم + اُلٹاؤ کی سطحیں</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>سطح 1 – ٹرائیڈز:</strong> بنیادی حالت، 1st یا 2nd اُلٹاؤ میں میجر، مائنر اور ڈِمنشڈ۔</li>\n        <li><strong>سطح 2 – چار آوازی ٹرائیڈز:</strong> یہی کورڈز قریبی اور کھلی ترتیب میں۔</li>\n        <li><strong>سطح 3 – سیونتھ کورڈز:</strong> 3rd اُلٹاؤ سمیت <code>7</code>، <code>maj7</code>، <code>m7</code> اور <code>ø7</code>۔</li>\n        <li><strong>سطح 4 – ٹرائیڈز اور سیونتھ کورڈز:</strong> ساتوں کورڈ اقسام ملی جلی، قریبی اور کھلی ترتیب میں۔</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>مشق کے مشورے</h4>\n        <p><strong>بنیادی سُر</strong> کورڈ کی جڑ بجاتا ہے؛ غلطی کے بعد <strong>آپ کا انتخاب</strong> اور <strong>مطلوب</strong> دونوں کورڈز ایک ہی جڑ پر بجاتے ہیں اور انورژن میں <strong>باس نوٹ سنیں</strong> سب سے نچلا سُر الگ سناتا ہے۔ <strong>لوپ</strong>، <strong>صرف سنیں</strong> اور <strong>زمرہ امتحان</strong> بھی موجود ہیں۔</p>\n      </div>\n    "},"melody":{"tagClass":"tag-lilac","tag":"طریقہ کار • دھنیں","title":"دھنوں کی تربیت کیسے کام کرتی ہے","lead":"اپنی سولفیج سماعت کو ردھم کے ساتھ براہِ راست اسٹاف پر جوڑیں: ایک مختصر کیڈنس اور ایک بار گنتی کے بعد آپ ایک فقرہ سنتے اور اسے سُر بہ سُر حل کرتے ہیں۔ دوسری مشقیں موازنہ کرنا، ایک آواز کا پیچھا کرنا اور گانا سکھاتی ہیں۔","sections":"\n      <h3>دھنیں سن کر حل کرنا</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. کیڈنس، گنتی اور اصلی میوزک اسٹاف:</strong> سلسلہ (میجر میں <code>I – vi – IV – V</code>، مائنر میں <code>i – VI – iv – V</code>) کان کو کلید میں جماتا ہے، پھر ایک بار گنتی کے بعد ایک مختصر فقرہ بجتا اور اسٹاف پر نظر آتا ہے۔</li>\n        <li><strong>2. قابلِ انتخاب انداز:</strong> چنیں <strong>ردھمک دھن</strong> (لمبائی اسٹاف پر نظر آتی ہے، آپ سُر پہچانتے ہیں)، <strong>مکمل ڈکٹیشن</strong> (کی بورڈ پر سُر <em>اور</em> نیچے نوٹ کا دورانیہ <code>1/8</code>, <code>1/4</code>, <code>1/4.</code>, <code>1/2</code> کسی بھی ترتیب میں حل کریں) یا <strong>یکساں (بنیادی)</strong> (سادہ ہاف نوٹس)۔</li>\n        <li><strong>3. اسٹاف پر قدم بہ قدم دریافت:</strong> ہر نوٹ حل ہونے پر اس کا نام (<code>Do–Ti</code> یا درجہ نمبر <code>1–7</code>) نیچے ظاہر ہوتا اور اگلا سوالیہ نشان فعال ہو جاتا ہے۔</li>\n        <li><strong>4. دوبارہ سنیں اور نوٹس پر ٹیپ کریں:</strong> <strong>▶ چلائیں</strong> دبا کر پوری دھن سنیں، یا <strong>سُر دوبارہ سنیں</strong> (یا اسٹاف پر حل شدہ/موجودہ نوٹ پر ٹیپ) سے صرف اس ایک نوٹ کو سنیں۔</li>\n      </ul>\n\n      <h3>لیولز، کلیدیں اور کنٹرولز</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>لیول 1 – Do–Fa:</strong> زیریں ٹیٹرا کورڈ (<code>Do, Re, Mi, Fa</code>) سے مختصر فقرے۔</li>\n        <li><strong>لیول 2 – Sol–Do:</strong> بالائی حصے (<code>Sol, La, Ti, Do</code>) سے مختصر فقرے۔</li>\n        <li><strong>لیول 3 – مکمل کلید:</strong> تمام سات درجات (<code>Do</code> تا <code>Do</code>)۔</li>\n        <li><strong>لیول 4 – ہارمونک مائنر:</strong> مائنر اسکیل، جس کا ساتواں درجہ بلند ہو کر لیڈنگ ٹون (<code>Ti</code>) بنتا ہے۔</li>\n        <li><strong>لیول 5 اور 6 – طویل فقرے:</strong> زیادہ سُر اور سہ سُری کورڈ کی چھلانگیں، پہلے میجر میں، پھر ہارمونک مائنر میں۔</li>\n        <li><strong>کلید اور دائرہ کار:</strong> سطحوں کی فہرست کے اوپر <strong>C میجر / C مائنر</strong> یا <strong>بے ترتیب سُر</strong> اور <strong>1 آکٹیو</strong> یا <strong>کئی آکٹیو</strong> چنیں۔ ہر امتزاج کی پیش رفت الگ گنی جاتی ہے۔ «مزید مشق شدہ» ہر سطح پر وہ دوسرے امتزاج دکھاتا ہے جن کی آپ مشق کر چکے ہیں۔</li>\n        <li><strong>مددگار بٹن:</strong> اوپر <strong>کلید</strong>، <strong>نبض: آن/آف</strong> اور <strong>ٹیمپو (BPM)</strong> بدلیں؛ نیچے <strong>ٹانک (Do)</strong>، بائیں جانب <strong>خودکار اگلا</strong>، <strong>صرف سنیں</strong> اور <strong>زمرہ امتحان</strong> موجود ہیں۔</li>\n      </ul>\n\n      <h3>دھنوں کا موازنہ اور خصوصیات</h3>\n      <p><strong>تبدیلی پہچانیں:</strong> A اور B کا موازنہ کریں۔ سطح 3 پر ہر میزان میں دو ضربیں ہیں۔ سطح 5 پر صرف ایک دھن سنائی دیتی ہے۔ غلط سُر تلاش کرنے کے لیے بائیں سے گنیں۔</p>\n      <p><strong>موسیقی کی خصوصیات:</strong> کیا آواز بلند ہو رہی ہے یا مدھم؟ ادائیگی کے لیے وقفوں اور رفتار کے لیے سُروں کی شروعات کے درمیان وقت پر توجہ دیں۔ آخری سُر سے اوپر کا تیسرا سُر میجر اور مائنر میں فرق بتاتا ہے۔</p>\n\n      <h3>کئی آوازیں، جاز اور گانا</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>آوازیں پہچانیں:</strong> کئی آوازیں ایک ساتھ بجتی ہیں۔ پوچھی گئی آواز کی نوٹیشن چنیں۔</li>\n        <li><strong>سن کر دو سوال:</strong> ایک فقرہ سنیں اور جانچنے سے پہلے دونوں سوالوں کا جواب دیں۔</li>\n        <li><strong>جاز فقرے:</strong> جاز کے مختصر موٹیف: پہلے پہچاننا، پھر مکمل کرنا اور آخر میں سوئنگ ڈکٹیشن۔</li>\n        <li><strong>ایک آواز سن کر گاؤ:</strong> کئی آوازیں سنیں، پھر پوچھی گئی آواز اکیلے گائیں۔ صرف سُروں کی ترتیب گنی جاتی ہے۔</li>\n        <li><strong>دھنیں دہرائیں:</strong> Lauscher ایک مختصر دھن بجاتا ہے اور آپ اسے گا کر دہراتے ہیں۔ مائیکروفون ہر سُر پر رائے دیتا ہے۔</li>\n      </ul>\n    "},"solfege":{"tagClass":"tag-sage","tag":"طریقہ کار • سولفیج (سرگم)","title":"عملی سولفیج کیسے کام کرتا ہے","lead":"Movable-Do سولفیج میجر اور مائنر دونوں میں نسبتی سماعت تعمیر کرتا ہے: آپ کلید کے اندر ہر درجے (Do–Ti، Do–Re–Me–Fa–Sol–Le–Te یا نمبرز) کو اس کے مخصوص کھنچاؤ سے پہچاننا سیکھتے ہیں۔","sections":"\n      <h3>ہر راؤنڈ کیسے چلتا ہے</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. سیاق کیڈنس:</strong> مختصر سلسلہ کان کو کلید میں سیٹ کرتا ہے — میجر میں <code>I – vi – IV – V</code> اور مائنر میں <code>i – VI – iv – V</code>۔</li>\n        <li><strong>2. مطلوبہ درجہ:</strong> مختصر وقفے کے بعد فعال دائرے کا ایک سُر اکیلا بجتا ہے۔</li>\n        <li><strong>3. کی بورڈ پر بجائیں:</strong> صرف فعال کنجیوں پر نام (میجر: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>، مائنر: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em> یا <em>درجہ نمبرز</em>) لکھے ہوتے ہیں؛ غیر متعلقہ کنجیاں مدھم رہتی ہیں۔</li>\n        <li><strong>4. خاموش غلطی اور فطری حل:</strong> غلط کنجی بغیر آواز کے غلط نشان زد ہوتی ہے تاکہ کان کی یادداشت خراب نہ ہو۔ صحیح کنجی روشن ہو کر ٹانک تک واپسی سناتی ہے (<code>Do–Fa</code> نیچے، <code>Sol–Ti/Te</code> اوپر)۔</li>\n      </ul>\n\n      <h3>درجے گا کر پکڑیں</h3>\n      <p>یہاں آپ خود گاتے ہیں: کیڈنس کے بعد ایک درجہ نظر آتا ہے اور آپ اسے گا کر پکڑتے ہیں۔ Lauscher مائیکروفون سے سنتا ہے۔</p>\n\n      <h3>میجر، مائنر اور اپنی کلید (سطحوں کی ترتیب)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>لیول 1 و 2 – اسکیل کے حصے (4 سُر):</strong> آسان شروعات صرف 4 فعال کنجیوں کے ساتھ: پہلے نچلا حصہ <code>Do–Fa</code> اور پھر اوپری حصہ <code>Sol–Do</code> مقررہ <code>C میجر</code> یا <code>C مائنر</code> میں۔</li>\n        <li><strong>لیول 3 و 4 – مکمل اسکیل (1 آکٹیو):</strong> تمام 7 درجات <code>C میجر</code> / <code>C مائنر</code> میں (لیول 3) یا پورے سیشن کے لیے ایک بے ترتیب کلید میں (لیول 4)۔</li>\n        <li><strong>لیول 5 و 6 – متعدد آکٹیو:</strong> سُر اوپری یا نچلے آکٹیو میں چھلانگ لگاتے ہیں — مقررہ <code>C</code> (لیول 5) یا مقررہ بے ترتیب کلید (لیول 6) میں۔</li>\n        <li><strong>لیول 7 و 8 – کلید کی تبدیلی:</strong> ہر سوال کے بعد نئی کلید آتی ہے — 1 آکٹیو (لیول 7) پھر متعدد آکٹیو (لیول 8)۔</li>\n        <li><strong>مکمل میجر اور مائنر:</strong> تمام سطحیں میجر اور نیچرل مائنر دونوں کے لیے یکساں دستیاب ہیں۔</li>\n        <li><strong>اپنی کلید (میجر اور مائنر):</strong> میجر یا مائنر، تمام 12 کلیدوں (یا بے ترتیب)، دائرہ (<code>Do–Fa</code>، <code>Sol–Do</code>، <code>مکمل اسکیل</code>) اور آکٹیو اپنی مرضی سے چنیں — شروع سے پہلے یا مشق کے دوران اوپر دائیں کلک ایبل بیج سے۔</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>مددگار بٹن، ساتھ گانا، لیبلز اور امتحان</h4>\n        <p>اوپر <strong>ساتھ گائیں</strong> (اختیاری <em>گنگنانے کا وقفہ</em>) سُر واپس Do / 1 تک گانے کی دعوت دیتا ہے اور برابر میں <strong>BPM</strong> بٹن ہے۔ کی بورڈ کے اوپر <strong>کلید بیج</strong> (میجر یا مائنر ٹانک کورڈ)، <strong>ٹانک (Do)</strong> اور <strong>سُر دوبارہ سنیں</strong> موجود ہیں۔ <strong>لوپ</strong> ہر 3 سیکنڈ بعد نوٹ دہراتا ہے اور <strong>صرف سنیں</strong> خود حل دکھاتا ہے۔ <strong>ترتیبات</strong> میں <strong>Do–Ti</strong> بمقابلہ <strong>⁦1–7 / ♭3, ♭6, ♭7⁩</strong> اور خودکار اگلا بدلیں — اور <strong>زمرہ امتحان</strong> میں میجر، مائنر، حصے، میجر و مائنر باری باری یا اپنی کلید آزمائیں۔</p>\n      </div>\n    "},"rhythm":{"tagClass":"tag-sage","tag":"طریقہ کار • ردھم","title":"ردھم کی تربیت کیسے کام کرتی ہے","lead":"نبض اور میزان، ردھم ڈکٹیشن، سن کر اور دیکھ کر ٹیپنگ اور گروو کی ٹائمنگ کی مشق کریں — یک سطری اسٹاف پر اور اپنی پسند کے ٹیمپو (BPM) میں۔","sections":"\n      <h3>مشقوں کا جائزہ</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>ٹائم سگنیچر اور تال کی پہچان:</strong> دو بار پرکشن سنیں (پہلی بیٹ <code>1</code> پر توجہ) اور <code>4/4</code> و <code>3/4</code> (لیول 1)، <code>2/4</code> و <code>6/8</code> (لیول 2) نیز طاق تال <code>5/4</code> و <code>7/8</code> (لیول 3) پہچانیں۔ <strong>کوارٹر نبض</strong> صاف حوالہ دیتا ہے۔</li>\n        <li><strong>ردھم ڈکٹیشن:</strong> ایک بار گنتی کے بعد کلیو پر ایک ردھم بجتا ہے۔ لیول 4 تک آپ ایک پیٹرن بیٹ بہ بیٹ حل کرتے ہیں: کوارٹر، ایٹتھ اور وقفوں سے آف بیٹ اور ٹرپلٹ تک، پھر سکسٹینتھ اور سنکوپیشن تک۔ لیول 5 سے آپ کئی بار سنتے ہیں اور ہر ایک کے لیے درست نوٹیشن چنتے ہیں۔ <strong>میٹرونوم (1–4)</strong>، <strong>بیٹ دوبارہ سنیں</strong> یا <strong>میزان دہرائیں</strong> اور <strong>خودکار اگلا</strong> مدد کرتے ہیں۔</li>\n        <li><strong>نبض اور گونج:</strong> نبض کے ساتھ ٹیپ کریں یہاں تک کہ تمام خانے بھر جائیں۔ بعد میں آپ میزان بھی پہچانتے ہیں یا دو بار دہراتے ہیں۔</li>\n        <li><strong>ردھم ٹیپ بیک:</strong> Lauscher گنتی اور نمونہ بجاتا ہے، پھر آپ ردھم <strong>ٹیپ پیڈ</strong> (یا <code>Spacebar</code>) پر دہراتے ہیں۔ <strong>کلک</strong> اور <strong>ردھم سنیں</strong> مدد کرتے ہیں؛ لیول 4 (<em>بلائنڈ موڈ</em>) میں آپ کی باری پر کلک خاموش ہو جاتا ہے۔</li>\n        <li><strong>نوٹیشن سے ردھم ٹیپ کریں:</strong> یہاں پہلے کچھ نہیں بجایا جاتا۔ ردھم سیدھا اسٹاف سے پڑھیں اور ایک بار گنتی کے بعد میٹرونوم کے ساتھ ٹیپ کریں (لیول 4: <em>بغیر میٹرونوم</em>)۔</li>\n        <li><strong>ٹائم لائن:</strong> ٹیپ کرنے کے بعد آپ ہر ضرب کے لیے دیکھتے ہیں کہ وہ <code>درست</code>، <code>قریب</code>، <code>چھوٹ گیا</code> یا <code>زائد</code> تھی۔</li>\n        <li><strong>گروو، اکسنٹس اور مائیکرو ٹائمنگ:</strong> لیول 1 <em>گروو انداز</em> (مارچ، بیک بیٹ، سنکوپیشن، سوئنگ، 3 بمقابلہ 2)، لیول 2 <em>کاؤ بیل آف بیٹ</em> (<code>1</code>–<code>4+</code>)، لیول 3 <em>مائیکرو ٹائمنگ (±55 ms)</em> اور لیول 4 <em>پرو (±28 ms)</em>۔</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>مشق کا مشورہ اور امتحان</h4>\n        <p><strong>ردھم ٹیپ بیک</strong> کو 80–95 BPM پر <strong>کلک آن</strong> رکھ کر شروع کریں۔ ہاتھ جمنے پر <strong>بلائنڈ موڈ</strong>، <strong>بغیر میٹرونوم اسٹاف ٹیپ</strong>، <strong>صرف سنیں</strong> یا <strong>زمرہ امتحان</strong> آزمائیں۔</p>\n      </div>\n    "},"production":{"tagClass":"tag-lilac","tag":"طریقہ کار • پروڈکشن اور مکسنگ","title":"پروڈکشن اور مکسنگ کی تربیت کیسے کام کرتی ہے","lead":"بنیادی باتوں سے سیدھا بینڈ مکس تک اپنے اسٹوڈیو کانوں کو تربیت دیں: خالص سائن ویوز اور پنک نوائز EQ کے ساتھ حقیقی ملٹی ٹریک گرووز پر ساؤنڈ اسٹیج پینوراما، EQ بوسٹ/کٹ، والیوم بیلنس، ریورب کی گہرائی اور کمپریشن۔","sections":"\n      <h3>مشقیں</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>فریکوئنسی کی پہچان (سائن ویو):</strong> سب باس (<code>63 Hz</code>) سے Air ہائیز (<code>12 kHz</code>) تک <strong>5 بینڈز</strong>، <strong>8 آکٹیو بینڈز</strong> یا <strong>12 بینڈز</strong> میں متوازن سائن ٹون سنیں اور پہچانیں۔ اپنے کان کو دوبارہ متوازن کرنے کے لیے کسی بھی وقت <strong>«حوالہ: 1 kHz»</strong> دبائیں۔</li>\n        <li><strong>پنک نوائز میں EQ بوسٹ:</strong> <strong>آزاد مشق</strong> میں پنک نوائز فوراً مسلسل <strong>فعال EQ بوسٹ کے ساتھ</strong> شروع ہوتا ہے (لیول 1: چوڑا EQ <code>+10 dB / Q 1.6</code>، لیول 2: آکٹیو EQ <code>+8.5 dB / Q 2.6</code>، لیول 3: سرجیکل <code>+7 dB / Q 4.2</code>)۔ اوپری <strong>غیر جانبدار</strong> خانے یا <strong>«غیر جانبدار سنیں»</strong> بٹن سے کسی بھی وقت غیر جانبدار نوائز پر سوئچ کریں۔ <strong>صرف سنیں</strong> موڈ میں ایپ پہلے مختصر <em>غیر جانبدار نوائز</em>، پھر طویل <em>EQ بوسٹ</em> چلاتی ہے اور مختصر وقفے کے بعد خودکار بینڈ دکھاتی ہے۔</li>\n        <li><strong>ساؤنڈ اسٹیج اور پینوراما:</strong> مختصر ملٹی ٹریک بینڈ مکس (<em>سول فنک، اکوسٹک پاپ، جاز بوسا، چیمبر پاپ</em>) سنیں اور مطلوبہ ساز کو بائیں سے دائیں پہچانیں: <strong>لیول 1</strong> میں <strong>5 زونز</strong> (<code>L 100 %</code> تا <code>R 100 %</code>)، <strong>لیول 2</strong> میں <strong>7 باریک مقامات</strong>، <strong>لیول 3</strong> میں <strong>مسلسل سلائیڈر</strong> (<code>±15 %</code> گنجائش) اور <strong>لیول 4</strong> میں ایک ساتھ <strong>3 سازوں</strong> کو اسٹیج پر رکھنا شامل ہے۔ <strong>لوپ (Loop)</strong> خودکار فعال رہتا ہے، <strong>«L / R ٹیسٹ»</strong> ہیڈ فون کی سمت چیک کرتا ہے، اور حل کے بعد <strong>نیم دائرہ اسٹیج</strong> نیز <strong>«مکمل مکس» / «سولو»</strong> پورا مکس دکھاتے ہیں۔</li>\n        <li><strong>بینڈ مکس میں EQ (Boost اور Cut):</strong> پیرامیٹرک EQ تبدیلیوں کو براہِ راست پورے بینڈ مکس یا سنگل ٹریک پر سنیں – <strong>5 بنیادی بینڈز (+Boost)</strong> سے <strong>Boost اور Cut</strong>، <strong>7 بینڈز</strong> اور <strong>مکس میں سنگل ٹریک</strong> تک (<strong>غیر جانبدار</strong> کے مقابلے میں لائیو A/B سوئچ اور حل کے بعد سولو موازنے کے ساتھ)۔</li>\n        <li><strong>والیوم بیلنس:</strong> کسی ساز کے لیول فرق کو <strong>5 یا 7 dB زونز</strong> میں پرکھیں، یا <strong>لیول 3 اور 4</strong> میں ایک یا دو سازوں کو <strong>لائیو فیڈرز</strong> سے بالکل متوازن حوالہ بیلنس کے مطابق لائیں (<code>±1.5 dB</code> گنجائش)۔</li>\n        <li><strong>ریورب کی گہرائی اور اسپیس:</strong> مکس کی تیسری جہت پہچانیں – کوئی ساز اسپیس میں کتنا قریب یا دور ہے (<strong>3 یا 4 گہرائی کی سطحیں</strong>)، <strong>کمرے کے سائز</strong> میں فرق کریں (<em>خشک · چھوٹا کمرہ · پلیٹ · بڑا ہال</em>) اور <strong>لیول 4</strong> میں <strong>3 سازوں</strong> کو آگے سے پیچھے ترتیب دیں۔</li>\n        <li><strong>کمپریشن اور ڈائنامکس:</strong> بلندی کے دھوکے کے بغیر (خودکار میک اپ گین کے ساتھ) ڈائنامکس سننے کی مشق کریں: <strong>A/B موازنے</strong> میں کمپریسڈ مکس پہچانیں، <strong>کمپریشن کی شدت</strong>، <strong>اٹیک ٹائم</strong> (<em>تیز / نرم</em> بمقابلہ <em>سست / تیکھا</em>) اور <strong>ڈائنامکس کا انداز</strong> (<em>پنچ والا · نرم · پمپنگ</em>) میں فرق کریں – حل کے بعد ٹرانسفر کرو اور لائیو گین ریڈکشن میٹر کے ساتھ۔</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>ہیڈ فون، سماعت کا تحفظ اور امتحان</h4>\n        <p><strong>ساؤنڈ اسٹیج اور پینوراما</strong> کے لیے بند یا کھلے <strong>ہیڈ فون</strong> (یا متوازن اسٹوڈیو مانیٹرز) تجویز کیے جاتے ہیں؛ بینڈ مکس کی مشقیں اس طرح بھی کیلیبریٹ کی گئی ہیں کہ چلتے پھرتے موبائل ڈیوائسز پر بھی واضح سنائی دیں۔ بلٹ ان -14 dBFS حفاظتی لِمٹر، 2–4 kHz کے گرد یکساں بلندی کا توازن اور نرم فیڈز تھکا دینے والی چوٹیوں سے بچاتے ہیں۔ غلطی کے بعد <strong>کیوں؟ (جواب کے ساتھ)</strong>، براہِ راست <strong>غیر جانبدار</strong> موازنہ اور ساؤنڈ اسٹیج میں ہدف ساز کا ہلکا <strong>فوکس ابھار</strong> مددگار ثابت ہوتے ہیں۔ جب اعتماد آ جائے تو <strong>زمرہ امتحان</strong> میں خود کو آزمائیں – <strong>لیول 5 (EQ اور بیلنس)</strong> اور <strong>لیول 6 (اسپیس اور ڈائنامکس)</strong> کے اسٹوڈیو مکس امتحانات تک۔</p>\n      </div>\n    "},"modes":{"tagClass":"tag-peach","tag":"طریقہ کار • اسکیلز اور موڈز","title":"اسکیلز اور موڈز کی تربیت کیسے کام کرتی ہے","lead":"خشک رٹّا بھول جائیں: ہر موڈ کو جیتے جاگتے رنگ میں سنیں — ایک جڑ پر یا بدلتی کلیدوں پر، اختیاری مسلسل اسٹرنگز بنیادی سُر کے پیڈ کے ساتھ۔","sections":"\n      <h3>مشقوں کا جائزہ</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>موڈ / اسکیل کی پہچان:</strong> پہلے غیر جانبدار <strong>لنگر ففتھ</strong> (بغیر تھرڈ) بجتی ہے، پھر 8 سُروں کا چڑھتا اسکیل: لیول 1 میں 4 بنیادی موڈز (<code>آئیونین، ایولین، ڈورین، مکسولیڈین</code>)، لیول 2 میں C پر تمام 7 اور لیول 3 میں بدلتی جڑیں شامل ہیں۔</li>\n        <li><strong>امتیازی سُر اور رنگت:</strong> لنگر ففتھ کے بعد مختصر موڑ خاص سُر ابھارتا ہے (<code>♯4</code> لِڈین، <code>♭7</code> مکسولیڈین، <code>♮6</code> ڈورین، <code>♭2</code> فریجین، یا <code>♮7</code> <strong>ہارمونک مائنر</strong> میں) — میجر (لیول 1)، مائنر (لیول 2) اور سب + ہارمونک مائنر (لیول 3) میں منقسم۔</li>\n        <li><strong>موڈل کیڈنسز اور کورڈ لوپس:</strong> مختصر کورڈ پروگریشنز (<code>i–IV</code>، <code>I–♭VII</code>، <code>I–II</code>، <code>i–♭II</code>): پہلے C پر 4 معیاری (لیول 1) پھر بدلتی کلیدوں میں تمام 6 موڈل ویمپس (لیول 2)۔</li>\n        <li><strong>اسکیلز اور موڈز بجائیں:</strong> دکھایا گیا اسکیل قدم بہ قدم اوپر کی طرف اپنے کی بورڈ یا اسکرین کے کی بورڈ پر بجائیں۔ میجر اور مائنر کے بعد چرچ موڈز آتے ہیں، پھر ہارمونک اور میلوڈک مائنر اور پینٹاٹونک۔</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>بنیادی سُر کا پیڈ، لنگر ففتھ اور موازنہ</h4>\n        <p>شروع میں تمام موڈز <strong>ایک ہی جڑ</strong> سے پرکھیں۔ اوپر <strong>«بنیادی سُر کا پیڈ: آن/آف»</strong> بٹن سے اسٹرنگز ڈرون شامل کریں؛ <strong>«لنگر ففتھ»</strong> (یا بائیں کارڈ) سے کسی بھی وقت چیک کریں اور غلطی پر <strong>آپ کا انتخاب</strong> اور <strong>مطلوب</strong> سے دونوں موڈز سنیں۔ <strong>لوپ</strong>، <strong>صرف سنیں</strong> اور <strong>امتحان</strong> بھی تیار ہیں۔</p>\n      </div>\n    "},"warmup":{"tagClass":"tag-sage","tag":"طریقہ کار • ووکل وارم اپ","title":"رہنمائی والا ووکل وارم اپ کیسے کام کرتا ہے","lead":"کورس ریہرسل، گلوکاری سبق اور گھر کی مشق کے لیے: 5 میں سے کوئی بھی آواز کی رینج (SATB) چنیں اور 5 میں سے ایک پروگرام شروع کریں — سانس کے گولے، لائیو کی بورڈ اور سیمی ٹون کنٹرول کے ساتھ۔","sections":"\n      <h3>5 پروگرام اور وارم اپ کے 4 مراحل</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>5 دستیاب پروگرام:</strong> چنیں <strong>5 منٹ مکمل وارم اپ</strong> (4 مراحل، 11 مشقیں بشمول میجر اور مائنر اسکیلز)، <strong>مختصر وارم اپ (تقریباً 3 منٹ)</strong>، <strong>اسکیلز (میجر اور مائنر)</strong>، <strong>آرپیجیو اور رجسٹر تربیت</strong> یا <strong>کورس سانس اور سُر کی صفائی</strong>۔</li>\n        <li><strong>مرحلہ 1 – سانس اور جسم:</strong> <code>ffff / ssss</code> پر سانس کا دائرہ اور ہلکی ضربیں (<code>P – T – K</code>) گلے کو دبائے بغیر سانس کے سہارے کو جگاتی ہیں۔</li>\n        <li><strong>مرحلہ 2 – گونج اور آواز کا مقام:</strong> ہلکی گنگناہٹ / ہونٹ لرزانا (<code>Mmm / Brrr</code>) اور اترتی ففتھ آہ (<code>5–4–3–2–1</code>) رجسٹرز کو ملائم جوڑتے ہیں۔</li>\n        <li><strong>مراحل 3 و 4 – اسکیلز، آرپیجیوز اور کورس:</strong> مکمل آکٹیو اسکیلز (<strong>میجر اور نیچرل، ہارمونک و میلوڈک مائنر</strong>) اور آرپیجیوز آپ کی رینج (<strong>کورس مڈ، سوپرانو، آلٹو، ٹینر یا باس</strong>) میں سیمی ٹون کے ساتھ چڑھتے اترتے ہیں، پھر حروفِ علت اور SATB کورڈ آتا ہے۔</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>لائیو کنٹرولز اور کی بورڈ</h4>\n        <p>اوپر چِپس سے <strong>آواز کی رینج (SATB)</strong>، <strong>ساتھ کا ساز</strong> (پیانو، پیانو+آواز یا آواز) اور <strong>ٹیمپو</strong> بدلیں یا <strong>مرحلہ چِپس</strong> سے آگے پیچھے جائیں۔ نیچے <strong>«−1 / +1 سیمی ٹون»</strong> و <strong>«دوبارہ»</strong> دبائیں یا <strong>لائیو کی بورڈ</strong> پر براہِ راست سُر بجائیں۔</p>\n      </div>\n    "},"notation":{"tagClass":"tag-sage","tag":"طریقہ کار • نوٹیشن اور اسٹاف ریڈنگ","title":"اسٹاف ریڈنگ کی تربیت کیسے کام کرتی ہے","lead":"مختلف کلیف میں سُر، وقفے اور کورڈز پڑھیں، انہیں خود لکھیں اور جو سنیں اسے نوٹ کریں۔","sections":"\n      <h3>نوٹس پڑھنا</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>اکیلے نوٹس:</strong> اسٹاف ہمیشہ بائیں سے دائیں رہتا ہے! <strong>ٹریبل</strong>، <strong>باس</strong>، <strong>آلٹو</strong>، <strong>ٹینر</strong>، <strong>کلیف مکس</strong> (ہر 3 نوٹس بعد کلیف بدلتا ہے) اور <strong>گرینڈ اسٹاف</strong> (ٹریبل + باس) میں بائیں جانب چمکتا نوٹ کی بورڈ پر دبائیں۔</li>\n        <li><strong>کورڈز پڑھنا:</strong> اوپر تلے لکھے کورڈز پڑھ کر نیچے درست <strong>کورڈ علامت ٹائل</strong> (جیسے <code>E, Em, E7, Esus4</code>) چنیں: لیول 1 (ٹریبل ٹرائڈز)، لیول 2 (باس ٹرائڈز)، لیول 3 (دونوں کلیف میں انورژنز) اور لیول 4 (تمام اقسام و سیونتھ کورڈز)۔</li>\n        <li><strong>وقفے پڑھیں:</strong> میلَوڈک وقفے میں سُر ساتھ ساتھ اور ہارمونک وقفے میں اوپر نیچے ہوتے ہیں۔ دونوں کو گنیں۔ تیسرے درجے سے وقفے کی قسم بھی بتائیں۔ بے ترتیب انتخاب میں ہر آٹھ جوڑوں کے بعد اسکیل بدلتا ہے۔</li>\n        <li><strong>کی سگنیچر کے ساتھ ریڈنگ:</strong> اسٹاف کے شروع میں دی گئی کی سگنیچر کے ساتھ پورے فقرے پڑھیں۔</li>\n        <li><strong>نوٹ دیکھ کر گائیں:</strong> آپ پہلا سُر سنتے ہیں اور اپنی رفتار سے نوٹس گاتے ہیں۔ مائیکروفون سُروں کی اونچائی جانچتا ہے۔</li>\n        <li><strong>غلطی اور چھوڑیں:</strong> غلط کنجی یا ٹائل غلط نشان زد ہو کر قطار روک دیتی ہے تاکہ آپ آرام سے جگہ، کلیف یا اُلٹاؤ جانچ سکیں۔ <strong>چھوڑیں</strong> دبا کر جواب دیکھیں اور آگے بڑھیں۔</li>\n      </ul>\n\n      <h3>خود لکھنا</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>وقفے بنائیں:</strong> دوسرا نوٹ اسٹاف پر رکھیں، اس کی علامت چنیں اور جانچیں۔</li>\n        <li><strong>کورڈ بنائیں:</strong> باس کے اوپر غائب سُر قریبی ترتیب میں لگائیں۔ کسی نوٹ کو بدلنے کے لیے اسے نیچے چنیں۔</li>\n        <li><strong>اسکیل بنائیں:</strong> آٹھوں نوٹ پہلے سے موجود ہیں۔ جو شارپ اور فلیٹ باقی ہیں وہ لگائیں، اور جانچنے سے پہلے اپنا اسکیل سنیں۔</li>\n      </ul>\n\n      <h3>املا</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>دُھن کے خلا:</strong> پوری دھن سنیں، ایک خلا چنیں اور سُر کو اسٹاف پر رکھیں۔ ردھم پہلے سے دیا گیا ہے۔</li>\n        <li><strong>تال لکھیں:</strong> ہر بار کو ردھم کی لکیر پر آزادانہ لکھیں: نوٹ کے دورانیے، وقفے، نقطے، ٹائی اور ٹرپلٹ۔</li>\n        <li><strong>دھن ڈکٹیشن (آزاد):</strong> نوٹ کا دورانیہ چنیں اور سُر کو اسٹاف پر رکھیں۔ یہاں ردھم اور سُر دونوں آپ خود لکھتے ہیں۔</li>\n        <li><strong>دو آوازوں کا املا:</strong> دو آوازیں ایک ساتھ بجتی ہیں۔ شروع میں آپ ایک لکھتے ہیں، بعد میں دونوں۔</li>\n      </ul>\n\n      <h3>موسیقی کا نظریہ اور ٹیبلیچر</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>کی پہچانیں:</strong> کی سگنیچر سے کلید پہچانیں۔ ایک ہی سگنیچر میجر یا مائنر دونوں کی ہو سکتی ہے۔</li>\n        <li><strong>اسکیل پہچانیں:</strong> نصف سُر قسم ظاہر کرتے ہیں۔</li>\n        <li><strong>میزان پڑھیں:</strong> ہر قوس ایک ضرب دکھاتی ہے۔ 2/2 (الا بریوے) میں دو نصف نوٹ کی ضربیں ہیں اور 4/4 میں چار چوتھائی نوٹ کی۔</li>\n        <li><strong>علامات اور ہدایات:</strong> ڈائنامکس، ٹیمپو، آرٹیکولیشن، آرائشیں اور <strong>Segno</strong> اور <strong>Coda</strong> جیسے ترتیب کے نشان۔ دیکھنے کے لیے علم کے حصے میں <strong>علامات اور ہدایات</strong> کھولیں، آواز کی مثالوں کے ساتھ۔</li>\n        <li><strong>ٹیبلیچر:</strong> گٹار اور باس کے نمبر اور کورڈز پڑھیں، انگلیوں کی جگہ لگائیں اور فقرے سن کر لکھیں۔ ٹیبلیچر کی اپنی ہدایات ہیں۔</li>\n      </ul>\n\n      <h3>سطحیں اور کی سگنیچرز (Key Signatures)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>اکیلے نوٹس:</strong> لیول 1 (5 لائنیں و 4 خانے)، لیول 2 (<code>±2 لیجرز</code>)، لیول 3 (<code>±3 لیجرز</code>) اور لیول 4 میں <code>♯</code>/<code>♭</code> یا فعال کلید پر <strong>نیچرل (<code>♮</code>)</strong> شامل ہیں — عالمی یا جرمن تحریر میں۔</li>\n        <li><strong>کی سگنیچرز (1–6 ♯/♭):</strong> نوٹیشن صفحے یا اوپر <strong>کلید</strong> چِپ سے کوئی کلید یا گروپ چنیں؛ شروعاتی نشان پورے اسٹاف پر نافذ رہتے ہیں۔</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>آڈیو کنٹرولز، صرف سنیں اور امتحان</h4>\n        <p><strong>نوٹ آواز: آن/آف</strong> سے بالکل خاموش سائٹ ریڈنگ کریں۔ نیچے <strong>▶ نوٹ سنیں</strong> / <strong>▶ کورڈ سنیں</strong> عام مشق میں آواز سنانے کی مدد دیتا ہے — مگر <strong>زمرہ امتحان</strong> میں یہ <strong>▶ لنگر سُر</strong> (<code>G4</code> / <code>F3</code> / <code>C4</code>) بن جاتا ہے تاکہ جواب ظاہر نہ ہو۔ دائیں جانب <strong>صرف سنیں</strong> منتخب <strong>ٹیمپو</strong> (<em>بہت آہستہ</em> تا <em>بہت تیز</em>) پر خودکار چلتا ہے۔</p>\n      </div>\n    "},"tablature":{"tagClass":"tag-sage","tag":"طریقہ کار • ٹیبلیچر","title":"«ٹیب پڑھنا» کیسے کام کرتا ہے","lead":"ٹیب دکھاتا ہے کہ انگلیاں کہاں رکھنی ہیں۔ یہاں آپ تار اور سُر کا نام بتانا سیکھتے ہیں۔","sections":"\n      <h3>ایک راؤنڈ کیسے چلتا ہے</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. پہلا عدد دیکھیں:</strong> سوال ہمیشہ پہلے، نمایاں عدد کا ہوتا ہے۔ اس کے بعد والے ہلکے اعداد آگے آئیں گے۔</li>\n        <li><strong>2. جواب دیں:</strong> لیول 1 میں تار پر ٹیپ کریں، لیول 2 سے کی بورڈ پر سُر پر۔ اوکٹیو سے فرق نہیں پڑتا۔</li>\n        <li><strong>3. سنیں:</strong> درست جواب کے بعد سُر بجتا ہے اور قطار آگے بڑھتی ہے۔ <strong>نوٹ سنیں</strong> سے آپ اسے پہلے ہی سن سکتے ہیں۔</li>\n        <li><strong>4. غلطیاں:</strong> اسٹیج دکھاتا ہے کہ جواب تک کیسے گننا ہے۔ وہی جگہ بعد میں پھر آتی ہے۔</li>\n      </ul>\n\n      <h3>چار درجے</h3>\n      <ul class=\"article-steps-list\">\n        <li data-tab-instrument=\"guitar\"><strong>لیول 1، لکیریں اور تار:</strong> سب سے اوپر اونچا e تار ہے، سب سے نیچے نیچا E تار۔ تار 1 سب سے اونچا ہے۔</li>\n        <li data-tab-instrument=\"bass\"><strong>لیول 1، لکیریں اور تار:</strong> سب سے اوپر اونچا G تار ہے، سب سے نیچے نیچا E تار۔ تار 1 سب سے اونچا ہے۔</li>\n        <li><strong>لیول 2، فریٹ 3 تک کے سُر:</strong> کھلے تار سے اوپر کی طرف گنیں، ہر فریٹ ایک سیمی ٹون ہے۔</li>\n        <li><strong>لیول 3، پہلی پوزیشن، ♯ اور ♭ کے ساتھ:</strong> اب فریٹ 4 تک کے تمام سُر شامل ہو جاتے ہیں۔</li>\n        <li data-tab-instrument=\"guitar\"><strong>لیول 4، فریٹ 5 تا 12:</strong> فریٹ 5 اگلے، زیادہ اونچے کھلے تار جیسا بجتا ہے، G تار پر یہ فریٹ 4 ہی ہے۔ فریٹ 12 پر تار کا اپنا نام پھر آ جاتا ہے۔</li>\n        <li data-tab-instrument=\"bass\"><strong>لیول 4، فریٹ 5 تا 12:</strong> فریٹ 5 اگلے، زیادہ اونچے کھلے تار جیسا بجتا ہے۔ فریٹ 12 پر تار کا اپنا نام پھر آ جاتا ہے۔</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>آواز کے بغیر مشق</h4>\n        <p>جوابات کے اوپر <strong>نوٹ آواز: آن/آف</strong> سے آپ جواب کے بعد کا سُر بند کر سکتے ہیں۔ <strong>صرف سنیں</strong> اعداد کو باری باری بجاتا ہے اور جواب بتاتا ہے۔</p>\n      </div>\n    "},"tablature-ear":{"tagClass":"tag-sage","tag":"طریقہ کار • ٹیبلیچر","title":"«سُن کر ٹیب» کیسے کام کرتا ہے","lead":"آپ ایک مختصر جملہ سنتے ہیں اور دیکھتے ہیں کہ کون سا ٹیب اس کے مطابق ہے۔ اس طرح آپ انٹرنیٹ کے ٹیب میں بھی غلط عدد پہچان لیتے ہیں۔","sections":"\n      <h3>ایک راؤنڈ کیسے چلتا ہے</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. سنیں:</strong> <strong>چلائیں</strong> پر ٹیپ کریں۔ تینوں ٹیب ایک ہی جگہ سے شروع ہوتے ہیں۔ <strong>ابتدائی سُر</strong> صرف پہلا سُر بجاتا ہے، <strong>جملہ</strong> سب کچھ دوبارہ۔</li>\n        <li><strong>2. موازنہ کریں:</strong> وہ جگہیں ڈھونڈیں جہاں ٹیب مختلف ہیں، اور وہیں غور سے سنیں۔</li>\n        <li><strong>3. جواب دیں:</strong> درست ٹیب پر ٹیپ کریں۔ پھر جملہ ایک بار اور بجتا ہے اور نشان ساتھ ساتھ چلتا ہے۔ ٹیپ کرنے سے آپ فوراً آگے بڑھ جاتے ہیں۔</li>\n        <li><strong>4. غلطیاں:</strong> مختلف عدد کے گرد فریم آ جاتا ہے۔ <strong>آپ کا انتخاب</strong> اور <strong>مطلوبہ</strong> سے آپ دونوں کا سُن کر موازنہ کرتے ہیں۔ وہی جملہ بعد میں پھر آتا ہے۔</li>\n      </ul>\n\n      <h3>چار درجے</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>لیول 1، اوپر یا نیچے:</strong> تین یا چار سُر۔ اہم یہ ہے کہ دھن کہاں اوپر جاتی ہے اور کہاں نیچے آتی ہے۔</li>\n        <li><strong>لیول 2، بالکل درست فریٹ:</strong> پانچ سُر۔ ایک عدد ایک یا دو فریٹ ہٹا ہوا ہے، یا دو سُروں کی جگہ آپس میں بدلی ہوئی ہے۔</li>\n        <li><strong>لیول 3، تال کے ساتھ رِف:</strong> چار ہلکی ٹِک کے بعد ایک بار۔ ڈنڈیاں اور پٹیاں دکھاتی ہیں کہ کون سے سُر چھوٹے ہیں۔</li>\n        <li><strong>لیول 4، غلطی ڈھونڈنا:</strong> اب صرف ایک ٹیب ہے اور اس میں ایک عدد غلط ہے۔ وہ سُر ڈھونڈیں جو مختلف بجتا ہے۔ پہلا ہمیشہ درست ہوتا ہے۔ غلطی کے بعد آپ <strong>لکھا ہوا</strong> اور <strong>بجایا ہوا</strong> کا موازنہ کرتے ہیں۔</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>بہت تیز؟</h4>\n        <p>رفتار کم کریں۔ ساتھ گنگنانا مدد دیتا ہے: سُر گانے سے آسانی سے پتا چلتا ہے کہ اگلا سُر اونچا ہے یا نیچا۔</p>\n      </div>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>نیچے سُر اچھی طرح سننا</h4>\n        <p>بہتر ہے ہیڈ فون لگائیں۔ فون کے اسپیکر سے باس کے نیچے سُر صرف دھیمے سنائی دیتے ہیں۔</p>\n      </div>\n    "},"tablature-symbols":{"tagClass":"tag-lilac","tag":"طریقہ کار • ٹیبلیچر","title":"«بجانے کی علامتیں» کیسے کام کرتی ہیں","lead":"اعداد بتاتے ہیں کہ تار کہاں دبانا ہے۔ علامتیں بتاتی ہیں کہ سُر کیسے بجایا جائے۔ یہاں آپ دونوں شکلیں سیکھتے ہیں: چھپی ہوئی، اور وہ جو انٹرنیٹ ٹیب میں ہوتی ہے۔","sections":"\n      <h3>ایک راؤنڈ کیسے چلتا ہے</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. پڑھیں:</strong> کبھی آپ علامت دیکھ کر اس کا مطلب ڈھونڈتے ہیں، کبھی اس کے برعکس۔ <strong>اشارہ</strong> آپ کو مدد دیتا ہے۔</li>\n        <li><strong>2. جواب دیں:</strong> اس کے بعد علامت کا نام اسٹیج پر آتا ہے اور آپ سنتے ہیں کہ وہ کیسی سنائی دیتی ہے۔ پہلے دونوں سے جواب ظاہر ہو جاتا۔</li>\n        <li><strong>3. غلطیاں:</strong> آپ کو معلوم ہوتا ہے کہ آپ کا انتخاب کس علامت کا ہے، اور آپ دوبارہ کوشش کر سکتے ہیں۔ دونوں بعد میں پھر آتی ہیں۔</li>\n      </ul>\n\n      <h3>لیول 1: بنیادی علامتیں</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>کھلا تار</strong> <code>0</code>: آپ تار کو دبائے بغیر بجاتے ہیں۔</li>\n        <li><strong>دبا ہوا سُر</strong> <code>x</code>: گردن والا ہاتھ تار کو صرف چھوتا ہے۔ صاف سُر کے بجائے ٹک کی آواز آتی ہے۔</li>\n        <li><strong>اوپر تلے اعداد:</strong> سب سُر ایک ساتھ بجائے جاتے ہیں۔</li>\n        <li><strong>Hammer-on</strong> <code>5h7</code>: آپ صرف پہلا سُر چھیڑتے ہیں۔ دوسرے کے لیے گردن والے ہاتھ کی انگلی تار پر ضرب لگاتی ہے۔</li>\n        <li><strong>Pull-off</strong> <code>7p5</code>: آپ انگلی کھینچ کر ہٹاتے ہیں تو نیچا سُر بجتا ہے۔</li>\n        <li><strong>Slide</strong> <code>5/7</code> اور <code>7&#92;5</code>: انگلی تار پر پھسل کر اگلے عدد تک جاتی ہے، اوپر یا نیچے۔</li>\n        <li><strong>Bend</strong> <code>7b8</code>: آپ تار کو ایک طرف دھکیلتے ہیں یہاں تک کہ سُر اونچا ہو جائے۔</li>\n        <li><strong>وائبریٹو</strong> <code>7~</code>: دبانے والی انگلی تار کو ہلکا سا ہلاتی ہے اور سُر لہراتا ہے۔</li>\n      </ul>\n\n      <h3>لیول 2: مزید علامتیں</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>آدھے سُر کا bend</strong> <code>7b8</code>: تیر پر ½ لکھا ہوتا ہے۔ آپ سُر کو ایک سیمی ٹون اونچا کرتے ہیں، یعنی ایک فریٹ جتنا۔</li>\n        <li><strong>پورے سُر کا bend</strong> <code>7b9</code>: تیر پر «full» لکھا ہوتا ہے۔ آپ سُر کو ایک پورا ٹون اونچا کرتے ہیں، یعنی دو فریٹ جتنا۔</li>\n        <li><strong>Bend اور release</strong> <code>7b9r7</code>: آپ تار کو دھکیلتے ہیں اور پھر واپس چھوڑ دیتے ہیں۔</li>\n        <li><strong>Palm mute</strong> <code>PM---</code>: ہتھیلی کا کنارہ برج کے پاس تاروں پر ہلکا سا ٹکا ہوتا ہے۔ آواز مختصر اور دبی ہوئی آتی ہے۔ ٹوٹی ہوئی لکیر بتاتی ہے کہ کب تک۔</li>\n        <li><strong>Let ring</strong> <code>let ring---</code>: سُر بجتے رہتے ہیں اور ایک دوسرے میں گھل جاتے ہیں۔</li>\n        <li><strong>قدرتی ہارمونک</strong> <code>&lt;12&gt;</code>: آپ تار کو عین فریٹ کی پتری کے اوپر چھوتے ہیں اور نیچے نہیں دباتے۔ سُر گھنٹی کی طرح صاف بجتا ہے۔</li>\n        <li><strong>Tapping</strong> <code>12t</code>: چھیڑنے والے ہاتھ کی انگلی فریٹ پر ضرب لگاتی ہے۔</li>\n        <li><strong>ٹرل</strong> <code>5tr7</code>: آپ دو سُروں کے بیچ تیزی سے بدلتے ہیں۔</li>\n        <li><strong>نیچے کی ضرب</strong> <code>d</code>: آپ تار پر نیچے، یعنی فرش کی طرف ضرب لگاتے ہیں۔ چھپی ہوئی علامت چوکور اور نیچے سے کھلی ہوتی ہے۔</li>\n        <li><strong>اوپر کی ضرب</strong> <code>u</code>: آپ تار پر اوپر کی طرف ضرب لگاتے ہیں۔ چھپی ہوئی علامت V جیسی دکھتی ہے۔</li>\n        <li><strong>قوسین میں عدد</strong> <code>(5)</code>: سُر صرف بجتا رہتا ہے، یا آپ اسے ہلکا بجاتے ہیں۔ کیا مراد ہے، یہ علامتوں کی وضاحت میں لکھا ہوتا ہے۔</li>\n      </ul>\n\n      <h3>لیول 3: سُن کر</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>سنیں:</strong> سبھی جواب ایک ہی فریٹ سے شروع ہوتے ہیں۔ غور سے سنیں اور درست علامت چنیں۔</li>\n        <li><strong>اوپر جاتے وقت:</strong> Hammer-on میں تار دوبارہ چھیڑے بغیر دوسرا سُر یک دم اوپر جاتا ہے۔ Slide میں سُر ایک ایک فریٹ سے گزرتا ہے اور bend میں ہموار انداز میں بلند ہوتا ہے۔</li>\n        <li><strong>نیچے آتے وقت:</strong> کیا تار دوبارہ چھیڑنے کی آواز آئی؟ تو دونوں سُر الگ الگ چھیڑے گئے ہیں۔ Pull-off میں سُر یک دم نیچے آتا ہے۔ Slide میں بیچ کے فریٹ کا سُر ایک لمحے کے لیے سنائی دیتا ہے۔</li>\n        <li><strong>ایک سُر:</strong> کیا وہ ٹھہرا رہتا ہے، لہراتا ہے، یا ایک یا دو فریٹ اونچا ہوتا ہے؟</li>\n        <li><strong>موازنہ کریں:</strong> غلطی کے بعد <strong>آپ کا انتخاب</strong> اور <strong>مطلوبہ</strong> دونوں آوازیں بجاتے ہیں۔</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>کوئی مقررہ معیار نہیں</h4>\n        <p>ٹیب یکساں نہیں ہوتے۔ ایک ہی علامت مختلف دکھ سکتی ہے یا اس کا مطلب کچھ اور ہو سکتا ہے۔ شروع یا آخر میں اکثر علامتوں کی وضاحت ہوتی ہے، اور وہی معتبر ہے۔</p>\n      </div>\n    "},"tablature-chords":{"tagClass":"tag-lilac","tag":"طریقہ کار • ٹیبلیچر","title":"«ٹیب میں کورڈز» کیسے کام کرتا ہے","lead":"ٹیب میں کورڈ اعداد کی ایک شکل بناتا ہے۔ یہاں آپ ہر عدد الگ پڑھنے کے بجائے اس شکل کو ایک نظر میں پہچاننا سیکھتے ہیں۔","sections":"\n      <h3>ایک راؤنڈ کیسے چلتا ہے</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. دیکھیں:</strong> اوپر نیچے لکھے اعداد ایک ساتھ بجائے جاتے ہیں، ساتھ ساتھ لکھے ایک کے بعد ایک۔ جس لکیر پر عدد نہ ہو، وہ تار نہیں بجتا۔</li>\n        <li><strong>2. چاہیں تو سنیں:</strong> <strong>کورڈ سنیں</strong> کورڈ بجاتا ہے۔ یوں آپ یہ بھی سن لیتے ہیں کہ وہ میجر ہے یا مائنر۔</li>\n        <li><strong>3. جواب دیں:</strong> درست نام پر ٹیپ کریں۔ پھر اسٹیج پر کورڈ کے سُر لکھے آتے ہیں۔</li>\n        <li><strong>4. غلطیاں:</strong> اسٹیج بتاتا ہے کہ آپ کا چنا ہوا کورڈ کس بات سے پہچانا جاتا ہے۔ <strong>آپ کا انتخاب</strong> اور <strong>مطلوبہ</strong> سے آپ دونوں کی آواز کا موازنہ کر سکتے ہیں۔</li>\n      </ul>\n\n      <h3>چار درجے</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>لیول 1، کھلے کورڈز:</strong> کھلے تاروں والے آٹھ کورڈز، پہلے اکٹھے، پھر ایک ایک سُر۔</li>\n        <li><strong>لیول 2، سیونتھ کورڈز:</strong> سیونتھ والے آٹھ کھلے کورڈز۔ سیونتھ آواز میں تناؤ لاتا ہے۔</li>\n        <li><strong>لیول 3، الگ الگ سُروں میں:</strong> لیول 1 اور 2 کے کورڈز، ایک ایک تار چھیڑ کر۔ ذہن میں اعداد کو پھر سے ایک کورڈ میں جوڑیں۔</li>\n        <li><strong>لیول 4، بیری اور پاور کورڈز:</strong> یہ شکلیں سرکائی جا سکتی ہیں اور نام ان کے ساتھ بدلتا ہے۔ پاور کورڈ میں صرف جڑ اور ففتھ ہوتے ہیں، اس لیے وہ نہ میجر ہے نہ مائنر۔</li>\n      </ul>\n\n      <h3>کن باتوں پر دھیان دیں</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>سب سے نیچے کا عدد:</strong> اس مشق کے تمام کورڈز میں سب سے نیچا سُر ہی جڑ ہے۔</li>\n        <li><strong>وہی اعداد، دوسرے تار:</strong> E اور Am کی شکل تقریباً ایک جیسی ہے۔ Am میں یہ ایک لکیر اوپر ہوتی ہے۔</li>\n        <li><strong>میجر یا مائنر:</strong> فرق صرف ایک عدد کا ہے، ایک فریٹ کے فاصلے پر۔</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>ایک کورڈ، کئی جگہیں</h4>\n        <p>ہر کورڈ کئی جگہوں پر بجایا جا سکتا ہے۔ لیول 1 سے 3 میں آپ ہمیشہ ایک ہی جگہ دیکھتے ہیں، لیول 4 میں کچھ کورڈز دو جگہوں پر آتے ہیں۔ مزید آپ کو «اوزار» کے فریٹ بورڈ میں ملیں گے۔</p>\n      </div>\n    "},"tablature-place":{"tagClass":"tag-lilac","tag":"طریقہ کار • ٹیبلیچر","title":"«انگلیاں رکھنا» کیسے کام کرتا ہے","lead":"یہاں آپ خود رکھتے ہیں: ایک سُر یا کورڈ پڑھیں اور فریٹ بورڈ پر تار اور فریٹ پر ٹیپ کریں۔","sections":"\n      <h3>ایک راؤنڈ کیسے چلتا ہے</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. پڑھیں:</strong> اسٹیج ایک سُر یا کورڈ کا نام دیتا ہے۔ فریٹ بورڈ ٹیب کی طرح رکھا ہے، اونچا تار اوپر۔</li>\n        <li><strong>2. رکھیں:</strong> تار اور فریٹ پر ٹیپ کریں۔ ہر سُر بجتا ہے۔ کورڈز میں دوسرا ٹیپ سُر کو <strong>X</strong> بنا دیتا ہے: یہ تار آپ نہیں بجاتے۔ تیسرا ٹیپ جگہ کو پھر خالی کر دیتا ہے۔ اسی تار کے دوسرے فریٹ پر ٹیپ کرنے سے انگلی وہاں سرک جاتی ہے۔</li>\n        <li><strong>3. جانچیں:</strong> سُر فوراً شمار ہوتے ہیں۔ کورڈز میں جب گرفت تیار ہو تو <strong>جانچیں</strong> پر ٹیپ کریں۔</li>\n        <li><strong>4. غلطیاں:</strong> صرف وہی نشان زد ہوتا ہے جو درست نہیں۔ پھر <strong>مطلوبہ</strong> سے آپ سنتے ہیں کہ کورڈ کو کیسا بجنا چاہیے۔ <strong>اگلا</strong> سے حل دکھائی دیتا ہے۔</li>\n      </ul>\n\n      <h3>پانچ درجے</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>لیول 1، ایک سُر:</strong> چوتھے فریٹ تک خالص سُر۔ ایک درست جگہ کافی ہے، پھر حلقے باقی جگہیں دکھاتے ہیں۔</li>\n        <li><strong>لیول 2، تمام جگہیں:</strong> تمام بارہ سُر، حصوں میں بارہویں فریٹ تک۔ یہاں آپ ہر وہ جگہ ڈھونڈتے ہیں جہاں سُر موجود ہے۔</li>\n        <li><strong>لیول 3، کھلے کورڈز:</strong> کھلے تاروں والے آٹھ کورڈز۔</li>\n        <li><strong>لیول 4، سیونتھ کورڈز:</strong> سیونتھ والے آٹھ کھلے کورڈز۔</li>\n        <li><strong>لیول 5، بیری اور پاور کورڈز:</strong> نویں فریٹ تک سرکنے والی شکلیں، کھلے تاروں کے بغیر۔</li>\n      </ul>\n      <p>لیول 1 اور 2 باس کے لیے بھی ہیں، کورڈز والے درجے صرف گٹار کے لیے۔</p>\n\n      <h3>گرفت کب مانی جاتی ہے</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>صرف کورڈ کے سُر:</strong> کوئی سُر باہر کا نہیں اور کوئی کم نہیں۔ سیونتھ کورڈز میں ففتھ چھوٹ سکتا ہے، جیسے عام C7 میں۔</li>\n        <li><strong>جڑ سب سے نیچے:</strong> سب سے نیچا سُر کورڈ کی جڑ ہے۔</li>\n        <li><strong>بجانے کے قابل:</strong> چار انگلیاں کافی ہیں۔ سب سے مشہور گرفت ہونا ضروری نہیں، اور اکثر تین تار ہی کافی ہوتے ہیں۔</li>\n        <li><strong>خاموش تار:</strong> X والا تار اور وہ تار جسے نہ چھوا ہو برابر شمار ہوتے ہیں، دونوں نہیں بجتے۔ X سوچنے میں مدد دیتا ہے، مگر لازمی نہیں۔ جو کھلا تار بجتا ہے اس پر 0 لکھا ہوتا ہے۔</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>کی بورڈ کے ساتھ</h4>\n        <p>تیر والی کلیدیں آپ کو فریٹ بورڈ پر حرکت دیتی ہیں، Enter یا اسپیس منتخب جگہ پر ٹیپ کرتا ہے، Delete تار خالی کرتا ہے۔ اگر کی بورڈ شارٹ کٹس آن ہوں تو عدد والی کلید موجودہ تار پر سیدھا وہی فریٹ رکھ دیتی ہے۔</p>\n      </div>\n    "},"tablature-dictation":{"tagClass":"tag-lilac","tag":"طریقہ کار • ٹیبلیچر","title":"«ٹیب ڈکٹیشن» کیسے کام کرتا ہے","lead":"آپ ایک مختصر جملہ سنتے ہیں اور اسے سُر بہ سُر ٹیب میں لکھتے ہیں۔ گانے سُن کر نکالنے کے لیے یہی مہارت چاہیے۔","sections":"\n      <h3>ایک راؤنڈ کیسے چلتا ہے</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. سنیں:</strong> جملہ فوراً بجتا ہے۔ <strong>جملہ سنیں</strong> سے آپ اسے جتنی بار چاہیں سن سکتے ہیں۔ ٹیب میں ایک نشان ساتھ ساتھ چلتا ہے اور دکھاتا ہے کہ ابھی کون سا سُر بج رہا ہے۔</li>\n        <li><strong>2. لکھیں:</strong> فریٹ بورڈ پر تار اور فریٹ پر ٹیپ کریں۔ سُر بجتا ہے، اس کا عدد ٹیب میں نشان زدہ جگہ پر آ جاتا ہے، اور پھر اگلی جگہ کی باری آتی ہے۔</li>\n        <li><strong>3. موازنہ کریں:</strong> <strong>میرا ٹیب</strong> وہ بجاتا ہے جو آپ نے اب تک لکھا ہے۔ ٹیب میں کسی جگہ پر ٹیپ کر کے اسے سنیں اور بدلیں۔ مٹانے والا بٹن سُر ہٹا دیتا ہے۔</li>\n        <li><strong>4. جانچیں:</strong> <strong>جانچیں</strong> پر ٹیپ کرنے سے پہلے کچھ شمار نہیں ہوتا۔ درست سُروں پر ٹک کا نشان لگتا ہے اور وہ اپنی جگہ رہتے ہیں۔ پہلے غلط سُر کے بارے میں آپ کو پتا چلتا ہے کہ وہ زیادہ اونچا ہے یا زیادہ نیچا۔</li>\n      </ul>\n      <p><strong>اگلا</strong> سوال حل کر دیتا ہے اور پورا ٹیب دکھاتا ہے۔</p>\n\n      <h3>چار درجے</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>لیول 1، مختصر جملہ:</strong> تین یا چار سُر۔ پہلا دیا ہوا ہے۔</li>\n        <li><strong>لیول 2، پانچ سُر:</strong> چھوٹی دھنیں۔ پہلا سُر دیا ہوا ہے۔</li>\n        <li><strong>لیول 3، رِف:</strong> ایک بار۔ تال لکیروں کے نیچے لکھی ہے، سُر آپ ڈھونڈتے ہیں۔ چار ہلکی بیٹس شروع کی گنتی دیتی ہیں۔</li>\n        <li><strong>لیول 4، ابتدائی سُر کے بغیر:</strong> دھنیں اور رِف جن میں پہلا سُر بھی آپ خود ڈھونڈتے ہیں۔</li>\n      </ul>\n\n      <h3>سُر کب شمار ہوتا ہے</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>آواز فیصلہ کرتی ہے:</strong> بہت سے سُر کئی تاروں پر ہوتے ہیں۔ ہر وہ جگہ درست ہے جو بالکل اتنی ہی اونچی بجتی ہے۔</li>\n        <li><strong>دکھایا گیا حصہ مدد دیتا ہے:</strong> جملے کے تمام سُر انہی پانچ فریٹس میں ہیں جو آپ کو نظر آتے ہیں۔</li>\n        <li><strong>پہلی کوشش شمار ہوتی ہے:</strong> اس کے بعد آپ اطمینان سے درست کر سکتے ہیں۔</li>\n      </ul>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>باس کے لیے</h4>\n        <p>بہتر ہے ہیڈ فون لگائیں۔ فون کے اسپیکر سے باس کے نیچے سُر صرف دھیمے سنائی دیتے ہیں۔</p>\n      </div>\n\n      <div class=\"article-highlight-box\">\n        <h4>کی بورڈ کے ساتھ</h4>\n        <p>تیر والی کلیدیں آپ کو فریٹ بورڈ پر حرکت دیتی ہیں، Enter یا اسپیس سُر لکھتا ہے، Delete اسے مٹاتا ہے۔ اگر کی بورڈ شارٹ کٹس آن ہوں تو عدد والی کلید موجودہ تار پر سیدھا وہی فریٹ لکھ دیتی ہے۔</p>\n      </div>\n    "}};
const RHYTHM_INSTRUMENTS_DATA_UR = [{"category":"drumset","tag":"ڈرم کِٹ • زیریں لنگر","tagClass":"tag-peach","name":"باس ڈرم / کِک","role":"وزن اور سینے کی دھمک (نچلا بینڈ ~50–120 Hz)","earTip":"بھاری بیٹس پر سینے میں محسوس ہونے والی گہری، خشک دھمک — باس کے ساتھ مل کر پوری بنیاد بناتی ہے۔","desc":"کِٹ کا سب سے بڑا ڈرم جو پاؤں کے پیڈل سے بجایا جاتا ہے۔ بھاری بیٹس (عموماً 1 و 3، یا ڈانس موسیقی میں چاروں پر) تھامتا ہے اور باس گٹار سے جڑتا ہے۔","rhythmKey":"inst-kick","btnLabel":"کِک نبض سنیں"},{"category":"drumset","tag":"ڈرم کِٹ • بیک بیٹ کڑک","tagClass":"tag-peach","name":"اسنیئر ڈرم (Snare)","role":"بیٹ 2 اور 4 پر تیز کڑک","earTip":"آواز کے وسط میں تیز، کوڑے جیسی جھنکار دار کڑک — تقریباً ہر پاپ اور راک بیٹ کو سہارا دیتی ہے۔","desc":"نچلی جھلّی پر کھنچے دھاتی تار ٹکرانے پر جھنجھناہٹ پیدا کرتے ہیں، جو پاپ/راک کی تیز کڑک، ہلکے گھوسٹ نوٹس اور رولز بناتی ہے۔","rhythmKey":"inst-snare","btnLabel":"اسنیئر اور رول سنیں"},{"category":"drumset","tag":"ڈرم کِٹ • ذیلی تقسیم","tagClass":"tag-peach","name":"ہائی ہیٹ اور سمبلز (Ride / Crash)","role":"باریک وقت شناسی اور حصوں کا اشارہ","earTip":"آواز کے سب سے اوپر چاندی جیسی روشن سنسناہٹ — بند ہو تو مختصر اور چست، کھلا ہو تو پھیلی ہوئی اور گونج دار۔","desc":"پاؤں سے کنٹرول ہونے والی دو جھانجھیں (ہائی ہیٹ) آٹھویں یا سولہویں تقسیم گنتی ہیں۔ رائڈ سمبل جاز سوئنگ اٹھاتا ہے اور کریش کورس کی شروعات چمکاتا ہے۔","rhythmKey":"inst-hat","btnLabel":"ہائی ہیٹ تقسیم سنیں"},{"category":"drumset","tag":"ڈرم کِٹ • دھنی فِلز","tagClass":"tag-peach","name":"ٹومز (Rack & Floor Toms)","role":"تبدیلیاں، فِلز اور گول گھومتے رولز","earTip":"بغیر جھنکار کے گول، کھوکھلی ڈرم ضربیں جو سیڑھیوں کی طرح اونچے سے نیچے اترتی ہیں۔","desc":"بغیر تاروں والے گہرے ڈرم جو اونچے سے نیچے سُروں پر ٹیون ہوتے ہیں اور بند کو کورس سے جوڑنے کے لیے لڑھکتے اترتے ہیں۔","rhythmKey":"inst-toms","btnLabel":"ٹوم فِل سنیں"},{"category":"world","tag":"دستی پرکشن • ہمہ گیر","tagClass":"tag-lilac","name":"کاہون (Cajón / باکس ڈرم)","role":"سفری ایکوسٹک منی ڈرم کِٹ","earTip":"درمیان میں گرم لکڑی جیسی باس دھپ اور اوپری کنارے پر خشک لکڑی-اسنیئر کی کڑک کی باری باری تبدیلی۔","desc":"پیرو کا لکڑی کا ڈبہ جس پر بیٹھ کر بجایا جاتا ہے: بیچ میں مارنے پر گہری کِک جیسی گونج اور اوپری کنارے پر اندرونی اسنیئر کی کڑک ملتی ہے۔","rhythmKey":"inst-cajon","btnLabel":"کاہون گروو سنیں"},{"category":"world","tag":"دستی پرکشن • لاطینی اور پاپ","tagClass":"tag-lilac","name":"کونگاز اور بونگوز","role":"لہر دار گرووز اور تیز سجاوٹ","earTip":"ہتھیلی سے نکلنے والے گرم، واضح سُری جوڑے — دھاتی کڑک کے بجائے قدرتی اور لہر دار۔","desc":"افرو-کیوبن لمبے دستی ڈرم۔ کونگاز گنگناتے تومباؤ گروو سنبھالتے ہیں جبکہ چھوٹے بونگوز اوپر تیز چٹکی بھرتے ہیں۔","rhythmKey":"inst-conga","btnLabel":"کونگا تومباؤ سنیں"},{"category":"world","tag":"دستی اور آرکسٹرا پرکشن","tagClass":"tag-lilac","name":"طبلہ، ڈھولک، جیمبے، دربُکہ اور ٹمپانی","role":"سرگوشی سے گرج تک اتار چڑھاؤ","earTip":"بھرپور گہرے باس کے ساتھ تیز چابک جیسی اوپری ضربیں؛ ٹمپانی میں آپ ایک واضح موسیقائی سُر بھی صاف سن سکتے ہیں۔","desc":"پاکستان و جنوبی ایشیا کے <strong>طبلہ اور ڈھولک</strong> بولیوں اور باریک انگلیوں کے کام سے بے مثال دھن دار تال بناتے ہیں، جبکہ مغربی افریقی <em>جیمبے</em> اور آرکسٹرا کے <em>ٹمپانی</em> گہری باس اور واضح سُر شامل کرتے ہیں۔","rhythmKey":"inst-djembe-timpani","btnLabel":"جیمبے اور ٹمپانی سنیں"},{"category":"world","tag":"میلیٹ ساز • دھن دار پرکشن","tagClass":"tag-lilac","name":"مارمبا، زائلوفون، وائبرافون اور گلوکن اشپیل","role":"مکمل دھن اور کورڈز کے ساتھ تال","earTip":"مارمبا گرم، لکڑی جیسا اور مختصر بجتا ہے؛ وائبرافون نرم دھاتی چمک اور ہلکورے لیتے موٹر ٹریمولو کے ساتھ جھلملاتا ہے۔","desc":"کی بورڈ کی ترتیب میں سجی لکڑی یا دھات کی پٹیاں جن کے نیچے عموماً گونجنے والی نلیاں ہوتی ہیں (گلوکن اشپیل میں نہیں ہوتیں)۔ <strong>مارمبا</strong> (گہرا، گرم) اور <strong>زائلوفون</strong> (روشن، خشک) سخت لکڑی کے بنے ہوتے ہیں؛ جبکہ <strong>وائبرافون</strong> (سسٹین پیڈل اور موٹر ٹریمولو کے ساتھ، جاز کا پسندیدہ) اور <strong>گلوکن اشپیل</strong> دھات کے۔","demos":[{"label":"مارمبا (لکڑی کا آرپیجیو)","style":"marimba","notes":"C4,E4,G4,B4,C5,G4,E4,C4","dur":0.55,"step":155,"articulation":"arpeggio"},{"label":"وائبرافون (جاز جھلملاہٹ)","style":"vibraphone","notes":"F4,A4,C5,E5,G5","dur":1.55,"step":170,"articulation":"arpeggio"}]},{"category":"small","tag":"وقت نگار • لکڑی","tagClass":"tag-sage","name":"کلاوے اور ووڈ بلاک","role":"لیزر جیسا تیز وقت کا کمپاس","earTip":"بغیر کسی گونج کے نہایت خشک، اونچی لکڑی کی ٹک ٹک جو بلند ترین پھونک سازوں کو بھی چیر کر سنائی دیتی ہے۔","desc":"سخت لکڑی کی دو چھوٹی چھڑیاں جن کی روشن کڑک پورے بینڈ کو چیر کر گزر جاتی ہے — سالسا اور لاطینی گروو کی 3–2 سون کلاوے بنیاد۔","rhythmKey":"inst-clave","btnLabel":"3–2 سون کلاوے سنیں"},{"category":"small","tag":"چھوٹا پرکشن • روانی","tagClass":"tag-sage","name":"شیکر، ماراکاس اور ڈف / ٹیمبورین","role":"آگے بڑھتی حرکت اور ہوا دار پرت","earTip":"اونچی فریکوئنسیوں میں یکساں، باریک دانے دار سرسراہٹ — نبض کو بے تکلف حرکت میں رکھتی ہے۔","desc":"دانوں سے بھرے شیکر مسلسل سولہویں لہریں بن کر کِک اور اسنیئر کو جوڑتے اور دھیمے گانوں میں بھی فوری جان ڈال دیتے ہیں۔","rhythmKey":"inst-shaker","btnLabel":"شیکر کی پرت سنیں"},{"category":"small","tag":"چھوٹا پرکشن • دھات","tagClass":"tag-sage","name":"کاؤ بیل، آگوگو اور ٹرائی اینگل","role":"چمکتے آف بیٹس اور واضح زور","earTip":"روشن، ہلکی دبی ہوئی دھاتی ٹنکار جس کا اپنا منفرد رنگ فوراً کان میں الگ پکڑا جاتا ہے۔","desc":"فنک، ڈسکو اور لاطینی ہُکس میں مقبول دھاتی آوازیں — بشمول دو سُروں والی آگوگو گھنٹیوں کا سوال و جواب۔","rhythmKey":"inst-cowbell","btnLabel":"کاؤ بیل رف سنیں"},{"category":"small","tag":"انہیں مت بھولیں!","tagClass":"tag-sage","name":"باس گٹار، اپ رائٹ باس اور ردھم گٹار","role":"تال اور ہارمونی کے درمیان پل","earTip":"گہرے باس سُر ٹھیک کِک ڈرم کے ساتھ جڑ جاتے ہیں، جبکہ بیٹ 2 اور 4 پر مختصر گٹار کورڈز دوسرے اسنیئر کی طرح کام کرتے ہیں۔","desc":"گروو صرف ڈرمر کا کام نہیں! کِک ڈرم اور باس مل کر ردھم سیکشن کا انجن بنتے ہیں، جبکہ گٹار کی کٹیلی اسٹرمز سُر دار پرکشن کی طرح کام کرتی ہیں۔","ensembleKey":"ens-rhythm-section","btnLabel":"ردھم سیکشن کو ایک ساتھ سنیں"}];
const INSTRUMENT_MODULES_UR = {"strings":{"title":"تار والے کمانی ساز (Bowed Strings)","subtitle":"کمان کی فزکس، آرکسٹرا خاندان، سُری حدود اور بجانے کی تکنیکیں","intro":{"tag":"فزکس اور ہنر","tagClass":"tag-peach","chip":"ہیلم ہولٹز چپک-پھسل حرکت","heading":"کمان تاروں کو کیسے گوا دیتی ہے","body":"گھوڑے کے بالوں پر لگی چپچپی <em>روزِن (Rosin)</em> فی سیکنڈ سینکڑوں بار تار کو کھینچتی اور چھوڑتی ہے۔ میپل لکڑی کا <em>برِج</em> ان لہروں کو کھوکھلے صنوبر (Spruce) کے باکس میں پہنچاتا ہے۔ بغیر فریٹس کے باعث نوازندے ہر سُر کو مکمل خالص ٹیون کر سکتے ہیں۔"},"items":[{"name":"وائلن (Violin)","tag":"تاروں کا سوپرانو","tagClass":"tag-peach","range":"G3 – A7","tuning":"ففتھس میں ٹیون: G3 – D4 – A4 – E5","role":"مرکزی دھن، چمک اور تیز مہارت","earTip":"سب سے اونچی اسٹرنگ رینج میں روشن، گنگناتی اور پھرتیلی آواز؛ تیز تانیں پر کی طرح ہلکے پن سے ابھرتی ہیں۔","desc":"اس خاندان کا سب سے اونچا اور تیز ترین ساز۔ آرکسٹرا میں وائلن I (اونچی دھنیں) اور وائلن II (اندرونی ہارمونی) الگ الگ رکھے جاتے ہیں۔ چھوٹے ہلکے تار بجلی جیسی تیزی کو سنبھال لیتے ہیں۔","demos":[{"label":"وائلن کمان سے (Legato)","style":"violin","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":310,"articulation":"legato"},{"label":"وائلن انگلی سے چھیڑنا (Pizzicato)","style":"pizzicato","notes":"G4,B4,D5,G5,D5,B4","dur":0.45,"step":210}]},{"name":"وائولا (Viola)","tag":"تاروں کا آلٹو","tagClass":"tag-sage","range":"C3 – E6","tuning":"ففتھس میں ٹیون: C3 – G3 – D4 – A4","role":"اندرونی ہارمونک گرمائش اور دھوئیں دار جوابی دھنیں","earTip":"وائلن سے زیادہ نرم، مخملی اور ہلکی سی اُداس و دبی ہوئی رنگت — درمیانی حصے کی گرم کڑی۔","desc":"وائلن سے ایک ففتھ نیچے اور روایتی طور پر <em>آلٹو کلیف</em> میں لکھا جاتا ہے۔ اس کا حجم اپنی نچلی رینج کے مقابلے میں ذرا چھوٹا ہوتا ہے — یہی اسے مخصوص گہری، مخملی اور پُردرد آواز دیتا ہے۔","demos":[{"label":"وائولا (مخملی Legato)","style":"viola","notes":"C3,E3,G3,A3,G3,D4","dur":1,"step":350,"articulation":"legato"}]},{"name":"چیلّو (Violoncello / Cello)","tag":"ٹینر اور بیریٹون","tagClass":"tag-lilac","range":"C2 – A5","tuning":"ففتھس میں ٹیون: C2 – G2 – D3 – A3","role":"بھرپور بنیاد اور گنگناتی سولو دھنیں","earTip":"انسانی گلوکاری کی آواز کے حیران کن حد تک قریب — نیچے گہرا اور گھمبیر، اوپر گرم اور پُرجوش۔","desc":"وائولا سے پورا ایک آکٹیو نیچے اور انسانی آواز کے بے حد قریب۔ نچلے تار گہرا سہارا دیتے ہیں جبکہ اوپر والا A تار دل چھونے والی سولو دھنیں گاتا ہے۔","demos":[{"label":"چیلّو غنائی دھن (Legato)","style":"cello","notes":"C2,G2,E3,D3,C3,G3","dur":1.05,"step":370,"articulation":"legato"}]},{"name":"ڈبل باس (Upright Bass)","tag":"گہری بنیاد (Sub)","tagClass":"tag-peach","range":"E1 (یا C1) – G4","tuning":"فورتھس میں ٹیون: E1 – A1 – D2 – G2","role":"آرکسٹرا باس اور جاز واکنگ باس","earTip":"کمان کے ساتھ گہری، زمینی گرج یا انگلی سے چھیڑے گئے جاز واکنگ باس میں گول، لکڑی جیسی نبض۔","desc":"انگلیوں کی رسائی کے لیے ففتھس کے بجائے <em>فورتھس میں ٹیون</em> ہوتا ہے اور لکھے سے <strong>ایک آکٹیو نیچے</strong> بجتا ہے۔ کمان سے گہری گونج اور انگلی سے جاز کا جھول دیتا ہے۔","demos":[{"label":"ڈبل باس آرکو (آرکسٹرا)","style":"contrabass","notes":"E1,A1,D2,G2","dur":1.05,"step":420,"articulation":"legato"},{"label":"جاز واکنگ باس (پِزیکاٹو)","style":"pizzicato","notes":"C2,E2,G2,A2,Bb2,A2,G2,E2","dur":0.42,"step":270}]},{"name":"وائولا دا گامبا، ہارڈینگر فِڈل اور الیکٹرک وائلن","tag":"تاریخی، لوک اور الیکٹرک","tagClass":"tag-sage","range":"A1 – A7 (ساخت کے مطابق)","tuning":"گامبا: 6–7 فریٹ والے تار • الیکٹرک وائلن: وائلن کی طرح","role":"قدیم موسیقی، نارڈک لوک روایت اور اسٹیج راک/پاپ","earTip":"گامبا کی آواز چاندی جیسی نرم اور نجی لگتی ہے؛ ہارڈینگر فِڈل کے ہمنوا تار جھلملاتی گونج بُنتے ہیں؛ الیکٹرک وائلن الیکٹرک گٹار کی طرح ایفیکٹس قبول کرتی ہے۔","desc":"جدید وائلن خاندان سے پہلے رینائسانس اور باروک موسیقی میں 6–7 تاروں اور فریٹس والے <em>گامبا</em> ساز چھائے ہوئے تھے۔ ناروے کی <em>ہارڈینگر فِڈل</em> میں نیچے لگے اضافی ہمنوا تار آواز کو رنگین گونج دیتے ہیں۔ جدید <em>الیکٹرک وائلن</em> اور <em>الیکٹرک چیلّو</em> کھوکھلے باکس کے بغیر پک اپس اور ریورب، ڈیلے یا ڈسٹورشن استعمال کرتے ہیں۔","demos":[{"label":"آسمانی ہارمونکس (Flageolet) سنیں","style":"strings-harmonics","notes":"E5,B5,E6","dur":1.25,"step":440,"articulation":"legato"}]}],"extraBox":{"heading":"اسٹرنگز کی اہم تکنیکوں کا سماعتی موازنہ","facts":[{"title":"Arco بمقابلہ Pizzicato","text":"<em>Arco</em> کا مطلب کمان سے طویل کھینچا سُر؛ <em>Pizzicato</em> کا مطلب انگلی سے چھیڑ کر مختصر گرم ضرب لگانا۔"},{"title":"Spiccato اور Martelé","text":"<em>Spiccato</em> ہلکی اچھلتی کمان سے چمک پیدا کرتا ہے؛ <em>Martelé</em> تیز اور کٹیلا حملہ کرتا ہے۔"},{"title":"Tremolo اور Sul Ponticello","text":"کمان کو تیزی سے آگے پیچھے چلانا فلمی سسپنس بناتا ہے۔ برِج کے قریب بجانا (<em>sul ponticello</em>) شیشے جیسی سحر انگیز آواز نکالتا ہے۔"},{"title":"Harmonics اور Con Sordino","text":"تار کے گرہ نقاط کو ہلکا چھونے سے گھنٹی جیسے سُر نکلتے ہیں۔ برِج پر مِیوٹ لگانا آواز کو ریشمی بنا دیتا ہے۔"}],"demos":[{"label":"Arco (کمان سے)","style":"violin","notes":"D4,F#4,A4,D5","dur":0.9,"step":300,"articulation":"legato"},{"label":"Spiccato (اچھلتی کمان)","style":"violin","notes":"D4,F#4,A4,D5,A4,F#4","dur":0.4,"step":190,"articulation":"staccato"},{"label":"Tremolo (سسپنس)","style":"strings","notes":"D4,F4,A4","dur":1.6,"step":0,"articulation":"tremolo"},{"label":"Con sordino (میوٹ کے ساتھ)","style":"strings-sordino","notes":"D4,F#4,A4,D5","dur":0.95,"step":320,"articulation":"legato"}]}},"woodwinds":{"title":"لکڑی کے پھونک ساز (Woodwinds)","subtitle":"ہوا کا دھارا، سنگل و ڈبل ریڈ، آواز کی رنگتیں اور سیکسوفون","intro":{"tag":"ہوائی ستون کی صوتیات","tagClass":"tag-sage","chip":"3 آواز پیدا کرنے کے اصول","heading":"دھاتی سیکسوفون «وڈونڈ» کیوں کہلاتا ہے؟","body":"گروہ بندی مادے سے نہیں (جدید بانسری چاندی یا سونے کی ہوتی ہے) بلکہ <strong>آواز بننے کے طریقے اور سوراخوں</strong> سے طے ہوتی ہے: یا تو ہوا کا دھارا تیز کنارے سے ٹکراتا ہے (بانسری)، یا ایک یا دو لچکدار ریڈز تھرتھرا کر ہوا کو حرکت دیتی ہیں۔"},"items":[{"name":"فلوٹ / بانسری اور پِکولو","tag":"بغیر ریڈ کے ہوا کا دھارا","tagClass":"tag-peach","range":"C4 – D7 (پِکولو D5 – C8)","tuning":"کنسرٹ پِچ C میں (پِکولو +1 آکٹیو)","role":"چاندی جیسی اوپری دھنیں اور پرندوں جیسی لچک","earTip":"ہوا دار، خالص اور چاندی جیسا سُر جس میں سانس کی نرم مہک ہو اور کوئی تیکھا ریڈ شور نہ ہو۔","desc":"سانس کنارے سے کٹ کر تیزی سے اندر باہر لرزتی ہے۔ نچلے سُر سانس بھرے اور گہرے، جبکہ اونچا آکٹیو چاندی کی طرح پورے آرکسٹرا کے اوپر چمکتا ہے۔","demos":[{"label":"فلوٹ (غنائی Legato)","style":"flute","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":290,"articulation":"legato"}]},{"name":"ریکارڈر اور پین فلوٹ","tag":"فپل اور بند نلی کی بانسریاں","tagClass":"tag-sage","range":"F3 – D7 (اصل آواز، باس تا سوپرانو ریکارڈر)","tuning":"عموماً C (سوپرانو/ٹینر) یا F (آلٹو/باس)","role":"باروک چیمبر میوزک، لوک موسیقی اور ابتدائی تربیت","earTip":"سیدھی، خالص لکڑی جیسی اور بغیر وائبراٹو آواز — کنسرٹ فلوٹ سے زیادہ شفاف، آغاز میں ہلکی سی پھونک کے ساتھ۔","desc":"<em>ریکارڈر</em> میں ماؤتھ پیس کے اندر لکڑی کا ٹکڑا ہوا کو سیدھا تیز کنارے (لیبیم) پر بھیجتا ہے۔ اس کا مکمل خاندان ننھے سوپرانینو سے قدِ آدم سب باس تک پھیلا ہے۔ <em>پین فلوٹ</em> میں ہر سُر کے لیے الگ لمبائی کی نلی ہوتی ہے۔","demos":[{"label":"ریکارڈر (صاف لکڑی جیسا سُر)","style":"recorder","notes":"C5,D5,E5,G5,E5,C5","dur":0.85,"step":260,"articulation":"legato"}]},{"name":"اوبو اور انگلش ہارن (Oboe)","tag":"ڈبل ریڈ (تنگ مخروطی نلی)","tagClass":"tag-lilac","range":"Bb3 – A6 (انگلش ہارن F میں: اصل آواز E3 – C6)","tuning":"C میں • پورے آرکسٹرا کو A4 دیتا ہے","role":"آرکسٹرا کا پِچ لنگر اور پُردرد سولو","earTip":"فوراً پہچانی جانے والی مرتکز، ہلکی سی گنگنی اور سوز بھری آواز جو پورے آرکسٹرا کو چیر کر گزر جاتی ہے۔","desc":"بندھی ہوئی دو باریک سرکنڈے کی پتیوں کے ٹکراؤ سے گہری، اوورٹونز سے بھری سوزناک آواز نکلتی ہے۔ اس کا سُر سانس سے شاذ ہی ہلتا ہے، اس لیے پورا آرکسٹرا <strong>اوبو کے A4</strong> سے ٹیون ہوتا ہے۔","demos":[{"label":"اوبو (ڈبل ریڈ Legato)","style":"oboe","notes":"A4,C5,E5,D5,C5,A4","dur":0.95,"step":330,"articulation":"legato"}]},{"name":"کلارنیٹ اور باس کلارنیٹ","tag":"سنگل ریڈ (سلنڈر نما)","tagClass":"tag-sage","range":"D3 – Bb6 اصل آواز (باس کلارنیٹ تا Bb1)","tuning":"عموماً Bb یا A میں (ٹرانسپوزنگ)","role":"مخملی گہری گرمائش تا شعلہ دار جاز","earTip":"نیچے مخملی، کھوکھلا اور لکڑی جیسا (زیادہ تر طاق ہارمونکس)، جبکہ اوپر روشن، گول اور لچکدار۔","desc":"ایک ریڈ سخت ماؤتھ پیس پر لرزتی ہے۔ صوتی خصوصیت: یہ بند نلی کی طرح برتاؤ کرتی ہے! چنانچہ گہرا نچلا رجسٹر طاق ہارمونکس رکھتا ہے اور اوپر جاتے وقت آکٹیو کے بجائے <strong>12ویں (آکٹیو + ففتھ)</strong> پر چھلانگ مارتا ہے۔","demos":[{"label":"کلارنیٹ (نچلا رجسٹر ← روشن)","style":"clarinet","notes":"D3,F3,A3,C4,E4,A4","dur":0.95,"step":300,"articulation":"legato"}]},{"name":"بسون اور کانٹرا بسون (Bassoon)","tag":"ڈبل ریڈ (باس)","tagClass":"tag-peach","range":"Bb1 – E5 (کانٹرا تا Bb0)","tuning":"کنسرٹ پِچ C (U-مڑی نلی)","role":"خشک اسٹاکاٹو باس اور بیریٹون غنائیت","earTip":"مختصر ضرب پر خشک، کٹیلا اور شوخ؛ جُڑے ہوئے انداز میں اُداس بیریٹون جیسا گرم اور لکڑی دار۔","desc":"تقریباً 2.60 میٹر لمبی لکڑی کی نلی U شکل میں مڑی ہوتی ہے۔ نیچے کٹیلے انداز میں بجے تو مزاحیہ، اور درمیان میں گائے تو انسانی بیریٹون جیسی گرم لگتی ہے۔ کانٹرا بسون لکھے سے ایک آکٹیو نیچے بجتا ہے اور سب کانٹرا Bb0 تک اترتا ہے۔","demos":[{"label":"بسون اسٹاکاٹو (خشک باس)","style":"bassoon","notes":"Bb1,F2,Bb2,D3,F3,D3","dur":0.5,"step":240,"articulation":"staccato"},{"label":"بسون لیگاٹو (ٹینر)","style":"bassoon","notes":"F2,A2,C3,D3,C3","dur":0.95,"step":340,"articulation":"legato"}]},{"name":"سیکسوفون خاندان (سوپرانو، آلٹو، ٹینر، بیریٹون)","tag":"جدید وڈونڈ پل","tagClass":"tag-lilac","range":"Db2 تا Eb6","tuning":"باری باری Eb (آلٹو/بیری) اور Bb (سوپ/ٹینر)","role":"جاز، بگ بینڈ، فنک، سول اور پاپ لیڈز","earTip":"کلارنیٹ سے زیادہ گرم اور جاندار، اوبو سے زیادہ گول — ایک بے مثال گنگناتی کاٹ کے ساتھ۔","desc":"ایڈولف سیکس کا ایجاد کردہ صوتی ملاپ: کلارنیٹ کی آسان سنگل ریڈ کو پیتل کے چوڑے مخروطی جسم کے ساتھ جوڑا گیا۔ آکٹیو پر معمول کے مطابق چڑھتا اور سرگوشی سے گرج تک ہر رنگ دیتا ہے۔","demos":[{"label":"آلٹو/ٹینر سیکسوفون (بلوز جملہ)","style":"sax","notes":"C4,Eb4,F4,F#4,G4,Bb4","dur":0.95,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"آواز کی رنگت کا موازنہ اور ٹرانسپوزنگ ساز","facts":[{"title":"ایک ہی سُر A4، چار الگ دنیائیں","text":"نیچے یکے بعد دیگرے ایک ہی سُر <strong>A4 (440 Hz)</strong> سنیں: <em>فلوٹ</em> ہوا دار و صاف، <em>اوبو</em> مرتکز و گنگنا، <em>کلارنیٹ</em> گول و کھوکھلا، اور <em>سیکسوفون</em> گرم و جاندار لگتا ہے۔"},{"title":"Bb، Eb یا F میں تحریر کیوں؟","text":"تاکہ آلٹو اور ٹینر سیکس بدلنے پر انگلیوں کا انداز یکساں رہے! Bb ٹرمپٹ یا کلارنیٹ پر لکھا ہوا <em>C</em> بجانے پر اصل آواز <em>Bb</em> نکلتی ہے۔"},{"title":"آرکسٹرا رنگوں کا امتزاج","text":"اسٹرنگز کے برعکس ہر وڈونڈ کا اپنا تیکھا کردار ہے — بانسری + اوبو چمک اور مرکز کو جوڑتے ہیں؛ کلارنیٹ + ہارن پگھلی ہوئی مخمل بناتے ہیں۔"}],"demos":[{"label":"فلوٹ پر A4","style":"flute","notes":"A4","dur":1.35,"step":0},{"label":"اوبو پر A4 (ٹیوننگ سُر)","style":"oboe","notes":"A4","dur":1.35,"step":0},{"label":"کلارنیٹ پر A4","style":"clarinet","notes":"A4","dur":1.35,"step":0},{"label":"سیکسوفون پر A4","style":"sax","notes":"A4","dur":1.35,"step":0}]}},"brass":{"title":"پیتل کے پھونک ساز (Brass)","subtitle":"اوورٹون سلسلہ، والوز، سلائیڈز اور میوٹس کا سماعتی موازنہ","intro":{"tag":"ہونٹوں کی تھرتھراہٹ","tagClass":"tag-lilac","chip":"اوورٹونز + نلیاں","heading":"دھات نہیں — آپ کے ہونٹ تھرتھراتے ہیں!","body":"ٹرمپٹ، ہارن، ٹرامبون یا ٹیوبا میں نوازندے کے بند ہونٹ جھلّی کا کام کرتے ہیں۔ بغیر والو دبائے ساز صرف قدرتی <strong>ہارمونک اوورٹون سلسلہ</strong> بجا سکتا ہے۔ <strong>والوز</strong> یا <strong>سلائیڈ</strong> نلی کی لمبائی بڑھا کر تمام 12 سیمی ٹونز کھول دیتے ہیں۔"},"items":[{"name":"ٹرمپٹ اور فلوگل ہارن","tag":"اونچا براس","tagClass":"tag-peach","range":"E3 – C6","tuning":"عموماً Bb یا C میں","role":"فین فیئر چمک، بگ بینڈ لیڈ اور روشن دھنیں","earTip":"ٹرمپٹ تیز، چمکدار اور بگل کی طرح گونجتا ہے؛ فلوگل ہارن انہی سُروں پر نمایاں طور پر نرم، گہرا اور مخملی لگتا ہے۔","desc":"ٹرمپٹ کی دو تہائی نلی تنگ سلنڈر رہتی ہے جو تیز آواز کو برقی اور چمکدار بناتی ہے۔ اس کا جڑواں <em>فلوگل ہارن</em> شروع ہی سے چوڑا کھلتا ہے اور جاز بیلڈز کو مخملی نرمی دیتا ہے۔","demos":[{"label":"ٹرمپٹ فین فیئر (روشن)","style":"trumpet","notes":"C4,G4,C5,E5","dur":0.95,"step":290,"articulation":"legato"},{"label":"فلوگل ہارن (نرم اور گہرا)","style":"flugelhorn","notes":"C4,G4,C5,E5","dur":1,"step":340,"articulation":"legato"}]},{"name":"فرنچ ہارن (F / Bb ڈبل ہارن)","tag":"گول نلی + گھنٹی میں ہاتھ","tagClass":"tag-sage","range":"B1 – F5","tuning":"F / Bb ڈبل ہارن","role":"عظیم فلمی تھیمز اور آرکسٹرا کا جوڑ","earTip":"وسیع، شاہانہ اور گول آواز جس کا آغاز نرم ہو — لکڑی اور پیتل کے سازوں کے درمیان سنہری چمک کی طرح۔","desc":"تقریباً 3.7 میٹر لمبی مڑی شکار کی نلی سے ارتقا پذیر۔ ہارمونک سلسلے میں اونچا بجنے سے شاہانہ گولائی ملتی ہے جو لکڑی اور پیتل کے سازوں کو آپس میں جوڑ دیتی ہے۔","demos":[{"label":"ہارن کی پکار (ففتھ اور تھرڈ)","style":"horn","notes":"F3,C4,F4,A4","dur":1.05,"step":380,"articulation":"legato"}]},{"name":"ٹرامبون (ٹینر اور باس)","tag":"بے درجہ سلائیڈ (7 پوزیشنز)","tagClass":"tag-lilac","range":"E2 – F5 (F-ٹریگر کے ساتھ C2 تک، باس ٹرامبون B1 تک)","tuning":"کنسرٹ پِچ (Bb بنیادی سُر)","role":"گہرے کورڈ پیڈز، ہموار گلسانڈو اور جاز پنچ","earTip":"طاقتور، واضح نچلی درمیانی آواز — اور جب سلائیڈ ایک سُر سے دوسرے پر پھسلتی ہے تو گلسانڈو فوراً پہچان لیا جاتا ہے۔","desc":"والوز کے بجائے U-شکل سلائیڈ 7 سیمی ٹون پوزیشنز میں نلی لمبی کرتی ہے۔ نوازندے کان سے پِچ بالکل درست رکھ سکتے اور بے مثال <strong>گلسانڈو</strong> پھسلن بجا سکتے ہیں۔","demos":[{"label":"ٹرامبون (نچلی درمیانی آواز)","style":"trombone","notes":"Bb2,F3,Bb3,D4","dur":1,"step":330,"articulation":"legato"},{"label":"ٹرامبون گلسانڈو (سلائیڈ)","style":"trombone-gliss","notes":"F3,Bb3","dur":1.2,"step":520}]},{"name":"ٹیوبا اور یوفونیم","tag":"چوڑا مخروطی باس","tagClass":"tag-peach","range":"D1 – F4 (کانٹرا باس تا Bb0)","tuning":"F, Eb, C یا Bb میں","role":"شاندار نچلا وزن اور مکھن جیسی گہری ہارمونی","earTip":"بھرپور، گول اور مخملی گہرائی بغیر کسی کھردری جھنکار کے — پورے براس سیکشن کو نرم بنیاد فراہم کرتا ہے۔","desc":"3.7 سے 5.5 میٹر لمبی چوڑی نلی بغیر کسی کھردری دھاتی جھنجھناہٹ کے حیران کن طور پر گرم، گول اور گہری بنیاد بناتی ہے۔","demos":[{"label":"ٹیوبا بنیاد (آکٹیو + ففتھ)","style":"tuba","notes":"F1,C2,F2","dur":1.05,"step":420,"articulation":"legato"}]}],"extraBox":{"heading":"میوٹس (Mutes) سے براس کے رنگ بدلنے کا سماعتی موازنہ","facts":[{"title":"اسٹریٹ میوٹ","text":"ایلومینیم یا فائبر مخروط جو نچلی فریکوئنسی کم کر کے ٹرمپٹ کو تیز، دھاتی اور نوکیلا بناتا ہے۔"},{"title":"ہارمون (Wah-Wah) میوٹ","text":"مائلس ڈیوس کا مشہور کردہ: گھنٹی کو بند کر کے درمیان باریک نلی چھوڑتا ہے جس پر ہاتھ ہلانے سے «واہ-واہ» آواز نکلتی ہے۔ مائلس ڈیوس خود یہ نلی نکال دیتے تھے۔"},{"title":"کپ میوٹ اور پلنجر","text":"کپ میوٹ چمک کو مدھم اور دھوئیں دار بناتا ہے؛ بگ بینڈ نوازندے ربڑ کا پلنجر کھول بند کر کے ساز سے باتیں کرواتے ہیں۔"}],"demos":[{"label":"کھلا ٹرمپٹ","style":"trumpet","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"اسٹریٹ میوٹ (تیکھا)","style":"brass-mute","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"ہارمون / واہ-واہ میوٹ","style":"brass-wah","notes":"G4,Bb4,C5,G4","dur":1.05,"step":340,"articulation":"legato"}]}},"keyboards":{"title":"کی بورڈ ساز (Keyboards)","subtitle":"ہتھوڑیاں، مضرابی تار، آرگن پائپس، برقی-میکانکی اور دھونکنی","intro":{"tag":"کثیر آواز طاقتور ساز","tagClass":"tag-peach","chip":"مشترکہ کی بورڈ نقشہ","heading":"ایک ہی کی بورڈ — بالکل مختلف صوتی دنیائیں","body":"پیانو، ہارپسی کورڈ، پائپ آرگن، فینڈر روڈز اور اکارڈین سب ایک ہی 12 کنجیوں والے آکٹیو (7 سفید، 5 کالی) پر چلتے ہیں تاکہ ایک ہی نوازندہ بیک وقت باس، کورڈز اور دھن سنبھال سکے — مگر کنجی کے پیچھے ہر ساز کی فزکس دن رات کی طرح مختلف ہے۔"},"items":[{"name":"ایکوسٹک اپ رائٹ اور کنسرٹ گرینڈ پیانو","tag":"ہتھوڑی کی ضرب والے تار","tagClass":"tag-peach","range":"A0 – C8 (88 کنجیاں • 27.5 – 4,186 Hz)","tuning":"12-TET مع اسٹریچ ٹیوننگ (~230 تار)","role":"کلاسیکل، جاز، پاپ اور کمپوزنگ کا ہمہ گیر مرکز","earTip":"واضح، جاندار ہتھوڑی کی ضرب جس کے بعد فطری لمبی گونج آہستہ بجھتی ہے — سرگوشی سے گرج تک بے پناہ لچک۔","desc":"نمدے کی ہتھوڑیاں کشیدہ فولادی تاروں (ہر نوٹ پر 3 تک یکساں تار!) پر <strong>ضرب لگا کر</strong> فوراً پلٹتی ہیں۔ دایاں <em>سسٹین پیڈل</em> تمام ڈیمپرز اٹھا کر پورے پیانو میں گونج بھر دیتا ہے۔","demos":[{"label":"گرینڈ پیانو (پیڈل آرپیجیو)","style":"piano","notes":"C3,G3,E4,G4,B4,D5","dur":1.25,"step":210,"articulation":"arpeggio"}]},{"name":"ہارپسی کورڈ (Harpsichord)","tag":"چٹکی سے چھیڑے جانے والے تار","tagClass":"tag-sage","range":"F1 – F6","tuning":"اکثر تاریخی ٹیوننگز (Werckmeister)","role":"باروک دور کی بنیاد اور کرسٹل جیسی تیز ضرب","earTip":"دھاتی-چاندی جیسی تیز چٹکی، مختصر گونج اور تقریباً یکساں والیوم — سنتے ہی باروک دور کا احساس دلاتا ہے۔","desc":"ہتھوڑی کے بجائے ایک باریک مضراب (Plectrum) کنجی دبانے پر تار کو <strong>چھیڑتا</strong> ہے۔ انگلی کی طاقت سے والیوم زیادہ نہیں بدلتا، مگر بالائی اوورٹونز کی چمک بے مثال ہوتی ہے۔","demos":[{"label":"ہارپسی کورڈ کی چاندی جیسی ضرب","style":"cembalo","notes":"D4,F4,A4,D5,C#5,D5","dur":0.72,"step":195,"articulation":"arpeggio"}]},{"name":"پائپ آرگن اور ہارمونیم","tag":"ہوائی ساز (بیلو اور اسٹاپس)","tagClass":"tag-lilac","range":"پیڈل 32' (C0 ≈ 16.4 Hz) تا 1' اسٹاپس","tuning":"فلو اور ریڈ پائپس","role":"لامحدود ٹھہراؤ کے ساتھ عظیم الشان کثیر آوازیت","earTip":"سُر ضرب کے بعد مدھم نہیں ہوتا بلکہ کنجی چھوڑنے تک پوری طاقت کے ساتھ فضا میں جما رہتا ہے۔","desc":"کنجیاں دبانے سے دباؤ والی ہوا سینکڑوں دھاتی و لکڑی کے پائپوں میں داخل ہوتی ہے (جنوبی ایشیائی <strong>ہارمونیم</strong> اسی اصول پر دستی دھونکنی اور ریڈز سے چلتا ہے!)۔ جب تک کنجی دبی رہے، سُر بغیر کمزور ہوئے بجتا رہتا ہے۔","demos":[{"label":"پائپ آرگن (مکمل رجسٹریشن)","style":"organ","notes":"C3,G3,C4,E4,G4","dur":2,"step":0}]},{"name":"فینڈر روڈز اور اسٹیج پیانو","tag":"برقی-میکانکی دھاتی شاخیں","tagClass":"tag-peach","range":"73 تا 88 کنجیاں (E1 – E7)","tuning":"پک اپس کے اوپر دھاتی ٹائنز (Tines)","role":"جاز، نیو-سول، پاپ بیلڈز اور لو-فائی","earTip":"نرم بنیادی سُر کے اوپر گھنٹی جیسی گرم جھنکار، اکثر ہلکے جھولتے ٹریمولو کے ساتھ۔","desc":"مشہور <strong>فینڈر روڈز</strong> نمدے اور ربڑ کی ہتھوڑیوں سے اصل دھاتی شاخوں (<em>Tines</em>) پر ضرب لگاتا ہے جنہیں الیکٹرک گٹار کی طرح مقناطیسی پک اپس پکڑتے ہیں۔ ہلکا بجائیں تو مخملی اور شیشے جیسا، تیز ماریں تو مخصوص گرم «بارک» کاٹ ابھرتی ہے۔ جدید اسٹیج پیانو اسٹیج کے لیے روڈز، ورلٹزر اور گرینڈ پیانو سب سمیٹ لیتے ہیں۔","demos":[{"label":"فینڈر روڈز (نیو-سول وائسنگ)","style":"rhodes","notes":"F3,A3,C4,E4,G4","dur":1.75,"step":110,"articulation":"arpeggio"}]},{"name":"ہیمنڈ B3 اور کلاوینٹ","tag":"ٹون وہیلز، ڈرا بارز اور فنک کی پہچان","tagClass":"tag-sage","range":"2 مینوئلز + باس پیڈل (C2 – C7)","tuning":"9 ڈرا بارز + لیزلی اسپیکر کیبنٹ","role":"گاسپل، سول، جاز ٹریو، فنک اور کلاسک راک","earTip":"کنجی دباتے ہی ہلکا پرکسیو کلِک، گاڑھے آرگن اوورٹونز اور گھومتے لیزلی اسپیکر کی جھلملاہٹ۔","desc":"<strong>ہیمنڈ B3</strong> میں 9 <em>ڈرا بارز</em> گھومتے مقناطیسی ٹون وہیلز کی سائن ویوز کو ملا کر گھومنے والے <em>لیزلی اسپیکر</em> سے گزارتے ہیں۔ اسی دور کا برقی-میکانکی <strong>کلاوینٹ</strong> ربڑ کی پیڈز سے اصل تاروں پر ضرب لگاتا ہے — اسٹیوی ونڈر کی فنک موسیقی کی پہچان۔","demos":[{"label":"ہیمنڈ ڈرا بارز (جاز وائسنگ)","style":"hammond","notes":"G3,B3,D4,F4,A4","dur":1.65,"step":0}]},{"name":"اکارڈین اور بینڈونین","tag":"آزاد ریڈز + دھونکنی (Bellows)","tagClass":"tag-lilac","range":"F3 – A6 (دائیں کنجیاں؛ باس نیچے بجتے ہیں)","tuning":"ریڈ کورس (اکثر ہلکی جھلملاہٹ / میوزیٹ)","role":"ٹینگو، شانسن، عالمی موسیقی، لوک اور جدید ساز","earTip":"سانس لیتا ہوا گرم دھونکنی کا رنگ جس میں ہلکی سی الگ ٹیون ریڈز کی باریک لرزش (ٹریمولو) جھلملاتی ہے۔","desc":"<em>دھونکنی</em> کو کھینچنے اور دبانے سے ہوا درجنوں باریک دھاتی ریڈز سے گزرتی ہے۔ اسٹرنگز کی طرح نوازندہ کسی چلتے ہوئے سُر کی آواز کو درمیان میں بھی بڑھا سکتا ہے! جرمنی میں ایجاد ہونے والا <em>بینڈونین</em> ٹینگو موسیقی کی پُرسوز روح ہے۔","demos":[{"label":"اکارڈین (میوزیٹ دھن)","style":"accordion","notes":"A3,C4,E4,A4,G4,E4","dur":0.9,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"ایک کنجی، چار صوتی دنیائیں براہِ راست موازنے میں","facts":[{"title":"آواز کا غلاف (Envelope) فرق بناتا ہے","text":"نیچے چاروں سازوں پر ایک ہی C میجر کورڈ سنیں: <em>پیانو</em> ضرب لگا کر آہستہ بجھتا ہے، <em>ہارپسی کورڈ</em> تیز اور مختصر چھیڑتا ہے، <em>آرگن</em> برابر تھما رہتا ہے، اور <em>روڈز</em> گھنٹی کی طرح نرم گاتا ہے۔"},{"title":"انگلی کی طاقت بمقابلہ ہوا کا دباؤ","text":"پیانو اور روڈز پر والیوم انگلی کی رفتار سے بدلتا ہے۔ ہارپسی کورڈ اور پائپ آرگن پر اسٹاپس/رجسٹرز رنگ بدلتے ہیں، جبکہ اکارڈین پر دھونکنی کا دباؤ۔"}],"demos":[{"label":"پیانو (C میجر)","style":"piano","notes":"C4,E4,G4","dur":1.5,"step":0},{"label":"ہارپسی کورڈ (C میجر)","style":"cembalo","notes":"C4,E4,G4","dur":1.2,"step":0},{"label":"آرگن (C میجر)","style":"organ","notes":"C4,E4,G4","dur":1.6,"step":0},{"label":"روڈز (C میجر)","style":"rhodes","notes":"C4,E4,G4","dur":1.6,"step":0}]}},"plucked":{"title":"مضرابی ساز اور گٹار (Plucked Strings)","subtitle":"نائلون، اسٹیل، پک اپس، الیکٹرک باس، ہارپ اور عالمی مضرابی ساز","intro":{"tag":"چھیڑنے کی ضرب","tagClass":"tag-sage","chip":"تیز اٹیک اور فطری زوال","heading":"آپ تار کہاں سے چھیڑتے ہیں، اس سے آواز بدلتی ہے","body":"انگلی، ناخن یا پِک (مضراب) سے تار چھیڑنے پر پہلے ایک تیز جھٹکا ملتا ہے، پھر اونچے اوورٹونز بنیادی سُر سے پہلے بجھتے ہیں۔ <strong>برِج</strong> کے قریب چھیڑیں تو دھاتی تیکھا پن ملتا ہے، اور <strong>فنگر بورڈ</strong> کے اوپر چھیڑیں تو گول، نرم گرمائش۔"},"items":[{"name":"کلاسیکل گٹار (نائلون) اور اسٹیل اسٹرنگ ایکوسٹک","tag":"ایکوسٹک گونجتے باکس","tagClass":"tag-peach","range":"E2 – B5","tuning":"معیاری: E2 – A2 – D3 – G3 – B3 – E4","role":"اسٹرمنگ، فنگر پکنگ، فلیمنکو اور نغمہ نگاری","earTip":"نائلون کی آواز نرم، گول اور لکڑی جیسی لگتی ہے؛ اسٹیل کے تار نمایاں طور پر زیادہ روشن، لمبے اور دھاتی چمک رکھتے ہیں۔","desc":"نائلون تاروں والا <em>کلاسیکل گٹار</em> نرم گرمائش اور صاف کثیر آوازیت رکھتا ہے، جبکہ <em>اسٹیل اسٹرنگ ایکوسٹک</em> زیادہ تناؤ کے باعث بھرے مکس کو چیر کر چمکدار کورڈز سناتا ہے۔","demos":[{"label":"کلاسیکل گٹار (نائلون، گرم)","style":"nylon","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"},{"label":"اسٹیل ایکوسٹک گٹار (روشن)","style":"guitar","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"}]},{"name":"الیکٹرک گٹار اور ایفیکٹ چین","tag":"مقناطیسی پک اپس + ایمپ","tagClass":"tag-lilac","range":"E2 – E6 (بشمول بینڈز اور ہارمونکس)","tuning":"E – A – D – G – B – E (اور ڈراپ ٹیوننگز)","role":"فنک رفس، صاف کلین کورڈز، راک رفس اور گاتی لیڈز","earTip":"کلین ٹون میں شیشے کی طرح شفاف اور براہِ راست؛ اوور ڈرائیو کے ساتھ اوورٹونز گاڑھے ہو کر طاقتور راک رفس بن جاتے ہیں۔","desc":"ٹھوس لکڑی کا الیکٹرک گٹار خود سے کمرے میں کم آواز بناتا ہے: <em>پک اپس</em> کی کوائلز تار کی تھرتھراہٹ کو بجلی میں بدلتی ہیں۔ <strong>سنگل کوائل</strong> شیشے جیسا تیز اور <strong>ہمبکر</strong> موٹی گرمائش دیتا ہے — جسے ٹیوب ایمپ، اوور ڈرائیو، ڈیلے اور ریورب زندہ کر دیتے ہیں۔","demos":[{"label":"الیکٹرک گٹار کلین (فورتھ وائسنگ)","style":"eguitar-clean","notes":"A2,D3,G3,C4,E4","dur":1.35,"step":120,"articulation":"arpeggio"},{"label":"الیکٹرک گٹار اوور ڈرائیو (راک رف)","style":"eguitar-overdrive","notes":"E2,G2,A2,E2,G2,B2,A2","dur":0.55,"step":220,"articulation":"legato"}]},{"name":"الیکٹرک باس (4، 5 تار اور فریٹ لیس)","tag":"کِک اور ہارمونی کے بیچ پل","tagClass":"tag-sage","range":"E1 (یا B0) – G4","tuning":"E1 – A1 – D2 – G2","role":"ڈرمز کے ساتھ گروو لنگر اور ہارمونک بنیاد","earTip":"گٹار سے ایک آکٹیو نیچے مضبوط اور واضح گہری ضرب — تال اور کورڈ کے بنیادی سُروں کو آپس میں باندھتا ہے۔","desc":"گٹار سے ایک آکٹیو نیچے اور ڈبل باس کی طرح ٹیون — مگر درست پِچ کے لیے فریٹس کے ساتھ۔ انگلیوں سے گرم و موٹا، پِک سے راک میں کٹیلا، اور <strong>سلیپ اینڈ پاپ</strong> فنک میں جان بھر دیتا ہے۔","demos":[{"label":"الیکٹرک باس گروو (آکٹیو اور ففتھ)","style":"ebass","notes":"E1,E1,G1,A1,B1,E2","dur":0.65,"step":260,"articulation":"legato"}]},{"name":"کنسرٹ ہارپ (ڈبل ایکشن پیڈل ہارپ)","tag":"47 تار اور 7 ڈبل پیڈلز","tagClass":"tag-peach","range":"Cb1 – Gb7 (6.5 آکٹیو سے زائد)","tuning":"ڈایاٹونک (لال = C، نیلا/کالا = F)","role":"چمکتے گلسانڈو، آرپیجیو اور آرکسٹرا کی چمک","earTip":"بے وزن، گھنٹی جیسی بہتی ہوئی جھنکار اور طویل گونج — تیز ہارپ گلسانڈو میں فوراً پہچانا جاتا ہے۔","desc":"کنسرٹ ہارپ کے 47 تاروں میں سے ہر تار کا اپنا الگ ڈایاٹونک درجہ ہوتا ہے۔ سات پیڈلز (♭، ♮، ♯ کی تین پوزیشنز کے ساتھ) کسی بھی سُر کے تمام آکٹیو لمحہ بھر میں بدل دیتے ہیں، چنانچہ ہارپ ایک ہی کورڈ میں تمام تاروں پر چمکتا گلسانڈو بجا سکتا ہے۔","demos":[{"label":"ہارپ گلسانڈو (پینٹاٹونک)","style":"harp","notes":"C3,D3,E3,G3,A3,C4,D4,E4,G4","dur":1.15,"step":115,"articulation":"arpeggio"}]},{"name":"یوکولیلے، مینڈولن اور بینجو","tag":"مختصر لوک اور ایکوسٹک رنگ","tagClass":"tag-sage","range":"D3 – A6 (بینجو D3 سے، مینڈولن G3 سے، یوکولیلے C4 سے)","tuning":"یوکولیلے: G4–C4–E4–A4 • مینڈولن: وائلن کی طرح","role":"خوشگوار سنگت، بلو گراس، لوک اور انڈی پاپ","earTip":"یوکولیلے ہلکا، اونچا اور دھوپ جیسا؛ مینڈولن دوہرے تاروں کے ٹریمولو کے ساتھ چاندی جیسا؛ بینجو ڈرم جھلّی کی وجہ سے تیکھا اور پرکسیو۔","desc":"ہوائی کا <strong>یوکولیلے</strong> 4 نرم نائلون تار استعمال کرتا ہے جن میں اوپری تار بھی اونچا ٹیون ہوتا ہے۔ <strong>مینڈولن</strong> میں وائلن کی طرح 4 جوڑے اسٹیل تار ہوتے ہیں۔ <strong>بینجو</strong> میں برِج جھلّی پر ٹکا ہوتا ہے — اسی لیے اس میں تیز، روشن کھنک پیدا ہوتی ہے۔","demos":[{"label":"یوکولیلے (خوشگوار چھیڑ)","style":"ukulele","notes":"G4,C4,E4,A4,G4,C5","dur":0.85,"step":150,"articulation":"arpeggio"},{"label":"بینجو (تیکھی کھنک)","style":"banjo","notes":"G4,D3,G3,B3,D4,B3","dur":0.55,"step":155,"articulation":"arpeggio"}]},{"name":"عالمی مضرابی ساز: عود، ستار اور کوتو","tag":"عالمی تاردار روایات","tagClass":"tag-lilac","range":"تقریباً D2 – G5 (روایت کے مطابق)","tuning":"عود: بغیر فریٹس (مقام) • ستار: ہمنوا تَرَب کے تار","role":"عربی مقام، برِصغیر کے راگ اور جاپانی کلاسیکی موسیقی","earTip":"عود بغیر فریٹس کے گرم، گول اور لکڑی دار بجتا ہے؛ ستار ہمنوا تاروں کے اوپر گونج دار جھنکار بکھیرتا ہے۔","desc":"بغیر فریٹس والا عربی <strong>عود</strong> یورپی لیوٹ کا تاریخی پیش رو ہے، جس پر چوتھائی سُر اور باریک سُری کیفیتیں آسانی سے بجتی ہیں۔ برِصغیر کے <strong>ستار</strong> میں 13 تک ہمنوا (تَرَب) تار چمکدار گونج کی چادر بُنتے ہیں، جبکہ جاپانی <strong>کوتو</strong> میں متحرک برِجز پر 13 لمبے تار چھیڑے جاتے ہیں۔","demos":[{"label":"عود (گرم مقامی جملہ)","style":"oud","notes":"D3,Eb3,F#3,G3,A3,G3,F#3,D3","dur":0.85,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"چھیڑنے کی جگہ کا فرق سنیں: Sul tasto بمقابلہ Sul ponticello","facts":[{"title":"Sul tasto (فنگر بورڈ کے اوپر)","text":"تار کے وسط کے قریب چھیڑنے سے بنیادی سُر اور گرم نچلے اوورٹونز نمایاں ہوتے ہیں — آواز گول، نرم اور گھنٹی جیسی ہو جاتی ہے۔"},{"title":"Sul ponticello (برِج کے بالکل قریب)","text":"برِج کے پاس چھیڑنے سے اونچے اوورٹونز ابھرتے ہیں — وہی سُر فوراً روشن، دھاتی، پتلا اور تیکھا سنائی دیتا ہے۔"}],"demos":[{"label":"Sul tasto (فنگر بورڈ پر نرم)","style":"sul-tasto","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"},{"label":"Sul ponticello (برِج پر روشن)","style":"sul-ponticello","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"}]}},"electronic":{"title":"الیکٹرانک اور اسٹوڈیو ساز","subtitle":"سنتھیسائزر کے حصے، FM، سیمپلرز، ایفیکٹس اور DAW","intro":{"tag":"ساؤنڈ ڈیزائن اور پروڈکشن","tagClass":"tag-sage","chip":"برقی اور ڈیجیٹل","heading":"طبعی گونج سے براہِ راست موجوں کی تراش خراش تک","body":"ایکوسٹک ساز لکڑی یا پیتل سے رنگ پاتے ہیں، جبکہ الیکٹرانک ساز براہِ راست برقی وولٹیج یا ڈیجیٹل موجوں سے شروع ہوتے ہیں — یوں آپ خود طے کرتے ہیں کہ کتنے اوورٹونز ہوں، حملہ کتنا تیز ہو اور آواز وقت کے ساتھ کیسے بدلے۔"},"items":[{"name":"سب ٹریکٹو سنتھیسائزرز (Analog & Virtual Analog)","tag":"آسیلیٹر + فلٹر + اینویلوپ","tagClass":"tag-sage","range":"پوری قابلِ سماعت حد (20 Hz سب تا بلند چمک)","tuning":"Volt/Octave یا MIDI","role":"وزنی باس، تیز لیڈز اور وسیع اینالاگ پیڈز","earTip":"اوورٹونز سے بھری گہری بنیاد جو ریزوننس فلٹر کھلنے اور بند ہونے پر دبے ہوئے رنگ سے چمکدار روشنی میں ڈھلتی ہے۔","desc":"کلاسک Minimoog ڈھانچہ: <strong>1. آسیلیٹر (VCO)</strong> خام موجیں بناتا ہے جیسے <em>Sawtooth</em> یا <em>Square</em>؛ <strong>2. فلٹر (VCF)</strong> <em>Cutoff</em> اور <em>Resonance</em> سے چمک تراشتا ہے؛ اور <strong>3. ADSR اینویلوپ</strong> آغاز و اختتام کی رفتار طے کرتا ہے۔","demos":[{"label":"Sawtooth لیڈ (Legato)","style":"synth-saw","notes":"C3,E3,G3,B3,C4","dur":0.85,"step":240,"articulation":"legato"},{"label":"فلٹر سوئپ (Cutoff + ریزوننس)","style":"synth-filter","notes":"C2,G2,C3,E3","dur":2.2,"step":0},{"label":"گرم اینالاگ پیڈ","style":"synth-pad","notes":"C3,G3,B3,D4,E4","dur":2.2,"step":0}]},{"name":"FM، ویو ٹیبل اور گرینولر سنتھیسس","tag":"ڈیجیٹل آواز کی دنیا","tagClass":"tag-lilac","range":"صاف سُروں سے فلمی ماحول تک","tuning":"مائیکرو سیکنڈ درستگی","role":"80ء کی شیشے جیسی گھنٹیاں، جدید باس اور ساؤنڈ اسکیپس","earTip":"شیشے جیسے صاف، گھنٹی نما یا دھاتی جھلملاتے اوورٹونز جو آواز کے پہلے لمحے میں تیزی سے بدلتے ہیں۔","desc":"<strong>FM سنتھیسس</strong> (مشہور Yamaha DX7) ایک موج کی رفتار کو دوسری موج سے آڈیو اسپیڈ پر بدلتی ہے — جس سے برفیلی گھنٹیاں اور ربڑی باس بنتا ہے۔ <strong>ویو ٹیبل</strong> موجوں کی شکلوں میں ہموار تیرتا ہے اور <strong>گرینولر</strong> ریکارڈنگ کے ننھے ٹکڑوں (10–50 ms) سے بادل بُنتا ہے۔","demos":[{"label":"FM گھنٹیاں / DX7 رنگ","style":"fm-bell","notes":"C5,G4,E5,B4,C5","dur":1.25,"step":260,"articulation":"arpeggio"},{"label":"تیرتا ہوا پیڈ وائسنگ","style":"synth-pad","notes":"A2,E3,G3,B3,D4","dur":2.2,"step":0}]},{"name":"سیمپلرز، میلّوٹرون اور ڈرم مشینز (808 / 909 / MPC)","tag":"سیمپلنگ اور اسٹیپ سیکوئنسنگ","tagClass":"tag-peach","range":"ری سیمپلنگ سے مکمل رینج","tuning":"کنجیوں اور پیڈز سے کرومیٹک","role":"ہپ ہاپ، ہاؤس، ٹیکنو، پاپ بیٹس اور آرکسٹرا ماک اپس","earTip":"808 سب باس لائن گول، گہرے سائن دباؤ کی طرح سنائی دیتی ہے جس کے بالکل شروع میں مختصر کِک کی ضرب ہو۔","desc":"<strong>سیمپلر</strong> کسی بھی حقیقی آواز کو قید کر کے کی بورڈ پر پھیلا دیتا ہے۔ مشہور <em>TR-808</em> ڈرم مشین کی طویل سائن کِک آج جدید ہپ ہاپ اور ٹریپ موسیقی کی بنیادی 808 باس لائن بن چکی ہے!","demos":[{"label":"808 سب باس لائن سنیں","style":"sub-808","notes":"C2,C2,Eb2,G2,C2","dur":0.72,"step":310,"articulation":"legato"}]},{"name":"ایفیکٹس اور آواز کی تراش خراش (Reverb، Delay، Chorus، Drive)","tag":"فضا، حرکت اور گرمائش","tagClass":"tag-lilac","range":"ہر سگنل کے بعد — ایکوسٹک ہو یا الیکٹرانک","tuning":"Dry / Wet کا توازن","role":"کمرے کی گہرائی، تال دار گونج اور آواز کا کردار","earTip":"ریورب آواز کے گرد نرم فضائی گونج کی چادر پھیلاتا ہے؛ ڈیلے اسی سُر کو صاف تال دار بازگشت میں دہراتا ہے۔","desc":"ایفیکٹس اب خود باقاعدہ ساز بن چکے ہیں: <strong>Reverb (ریورب)</strong> چھوٹے کمرے سے بڑے ہال تک حقیقی فضا بناتا ہے۔ <strong>Delay (بازگشت)</strong> تال کے مطابق تکرار پیدا کرتا ہے۔ <strong>Chorus اور Phaser</strong> معمولی وقت و فیز کے فرق سے لہریں لاتے ہیں، جبکہ <strong>Saturation / Overdrive</strong> گرم اوورٹونز شامل کرتا ہے۔","demos":[{"label":"خشک آواز (Dry)","style":"fx-dry","notes":"A3,C4,E4,A4","dur":1,"step":140,"articulation":"arpeggio"},{"label":"+ ریورب (Reverb)","style":"fx-reverb","notes":"A3,C4,E4,A4","dur":1.1,"step":140,"articulation":"arpeggio"},{"label":"+ بازگشت (Delay)","style":"fx-delay","notes":"A3,C4,E4,A4","dur":0.9,"step":160,"articulation":"arpeggio"}]},{"name":"DAW، ورچوئل ساز اور اسٹوڈیو مکس","tag":"جدید اسٹوڈیو ورک بینچ","tagClass":"tag-sage","range":"کمپیوٹر پر مبنی موسیقی کا ماحول","tuning":"لائیو پِچ اور آٹومیشن","role":"کمپوزنگ، ارینجمنٹ، مکسنگ اور ماسٹرنگ","earTip":"اچھا مکس صاف ستھرا لگتا ہے کیونکہ EQ، کمپریسر اور پینوراما ہر آواز کو اس کی واضح جگہ دیتے ہیں۔","desc":"جدید <em>DAW</em> پوری ورچوئل اسٹوڈیو کو ایک اسکرین میں سمیٹ لیتی ہے۔ <strong>MIDI</strong> کے ذریعے آپ سافٹ ویئر سنتھ بجاتے ہیں اور پھر <strong>EQ</strong>، <strong>کمپریسر</strong> اور <strong>آٹومیشن</strong> سے مکس کو جاندار بناتے ہیں۔","demos":[{"label":"گرم سنتھ پرت سنیں","style":"synth-pad","notes":"F2,C3,A3,E4","dur":1.9,"step":0}]}],"extraBox":{"heading":"ہر سنتھیسائزر کے 4 بنیادی حصے","facts":[{"title":"1. آسیلیٹر (OSC)","text":"خام بنیادی موج (سائن، مثلث، آری دندانے، مربع) بناتا ہے اور پِچ و ابتدائی اوورٹونز طے کرتا ہے۔"},{"title":"2. فلٹر (VCF)","text":"سنگ تراش کی طرح آواز کی چمک کاٹتا ہے: لو-پاس اونچی فریکوئنسی کم کرتا ہے اور <em>ریزوننس</em> کٹ آف نقطے کو نمایاں کرتا ہے۔"},{"title":"3. اینویلوپ (ADSR)","text":"وقت کے ساتھ آواز کا سفر طے کرتا ہے: <em>Attack</em> (ابھار)، <em>Decay</em> (اتار)، <em>Sustain</em> (ٹھہراؤ)، <em>Release</em> (بجھنا)۔"},{"title":"4. LFO (ماڈیولیشن)","text":"نہایت دھیمی موج (0.1–10 Hz) جو پِچ (وائبراٹو)، والیوم (ٹریمولو) یا فلٹر کو تال کے ساتھ جھلاتی رہتی ہے۔"}]}},"ensembles":{"title":"آرکسٹرا، بینڈز اور اینسمبلز","subtitle":"درجنوں ساز ایک ساتھ گدلا ہوئے بغیر صاف کیسے سنائی دیتے ہیں","intro":{"tag":"ارینجمنٹ اور فریکوئنسی اسپیس","tagClass":"tag-peach","chip":"آواز کی تقسیمِ کار","heading":"عظیم ساز ترتیب کا راز: فریکوئنسی + کردار","body":"جب 80 آرکسٹرا نوازندے یا 5 راک بینڈ ساتھی ایک ساتھ بجائیں تو ہر ساز کو اپنا الگ <strong>فریکوئنسی راستہ</strong> (نیچا، درمیانہ، اونچا) اور واضح <strong>ردھمک یا ہارمونک کام</strong> سنبھالنا ہوتا ہے۔"},"items":[{"name":"سمفنی آرکسٹرا (~70–100 موسیقار)","tag":"4 کلاسک خاندان","tagClass":"tag-peach","range":"کانٹرا باس تا پِکولو (~29 Hz – > 4 kHz)","tuning":"کنسرٹ A4 = 440–443 Hz","role":"وسعت اور آرکسٹرا رنگوں کا سمندر","earTip":"بنیاد پر اسٹرنگز کا وسیع ریشمی فرش، اس کے اوپر وڈونڈز کے رنگ اور براس کے شاندار عروج۔","desc":"صرف 2–4 ٹرمپٹ کے سامنے 50 اسٹرنگز کیوں؟ کیونکہ ایک ٹرمپٹ دس وائلنوں کی آواز چیر دیتا ہے! اسٹرنگز نرم بنیاد بُنتے ہیں، وڈونڈز دھنیں سجاتے ہیں، براس عروج اٹھاتا ہے اور پرکشن ڈرامہ بھرتا ہے۔","demos":[{"label":"اسٹرنگز فرش + براس فین فیئر","ensembleKey":"ens-orchestra"}]},{"name":"چیمبر میوزک (اسٹرنگ کوارٹیٹ اور وڈونڈ کوئنٹیٹ)","tag":"سولو جیسی شفافیت","tagClass":"tag-sage","range":"4–5 برابر گفتگو کرتی آوازیں","tuning":"خالص باہمی ہم آہنگی","role":"SATB کورس کی طرح قریبی مکالمہ","earTip":"ہر ایک آواز شیشے کی طرح الگ پیچھا کی جا سکتی ہے — گویا چار برابر ساتھی آپس میں گفتگو کر رہے ہوں۔","desc":"<strong>اسٹرنگ کوارٹیٹ</strong> (2 وائلن، وائولا، چیلّو) چار حصوں کے کورس کا آئینہ دار ہے، جبکہ <strong>وڈونڈ کوئنٹیٹ</strong> (فلوٹ، اوبو، کلارنیٹ، بسون + فرنچ ہارن) پانچ الگ رنگوں کو خوبصورتی سے ملاتا ہے۔","demos":[{"label":"اسٹرنگ کوارٹیٹ (4 آوازیں جڑتی ہوئی)","ensembleKey":"ens-quartet"}]},{"name":"بگ بینڈ اور جاز کومبو","tag":"ردھم سیکشن بمقابلہ ہارن سیکشن","tagClass":"tag-lilac","range":"کسے ہوئے جاز بلاک وائسنگز","tuning":"سوئنگ اور سوال و جواب","role":"چلتے باس اور ڈرمز کے اوپر کڑکتے ہارنز","earTip":"سمبلز اور واکنگ باس کی مسلسل سوئنگ نبض کے اوپر ہارنز کے چست، سنکوپیٹڈ جملے۔","desc":"<strong>ردھم سیکشن</strong> (ڈرمز، باس، پیانو، گٹار) مسلسل گروو اور کورڈز دیتا ہے، جبکہ <strong>ہارن سیکشن</strong> (سیکسز، ٹرامبون، ٹرمپٹ) شاندار سوال و جواب میں جاز کورڈز اچھالتا ہے۔","demos":[{"label":"بگ بینڈ (واکنگ باس + ہارن سیکشن)","ensembleKey":"ens-bigband"}]},{"name":"جدید پاپ، راک اور فنک بینڈ","tag":"مخصوص صوتی گلیاں","tagClass":"tag-peach","range":"سب باس سے آواز کی چمک تک","tuning":"کِک اور باس کا بندھا پاکٹ","role":"کسا ہوا گروو، یادگار ہُکس اور واضح لیڈ آواز","earTip":"کِک اور باس نچلا فرش جوڑتے ہیں، اسنیئر 2 اور 4 پر نشان لگاتا ہے، اور گٹار و کی بورڈز گلوکاری کے لیے جگہ چھوڑ کر درمیان بھرتے ہیں۔","desc":"<strong>کِک + باس</strong> (40–250 Hz) نچلا پاکٹ تھامتے ہیں۔ <strong>اسنیئر و ہائی ہیٹ</strong> تال کا فریم بناتے ہیں۔ <strong>گٹار و کی بورڈز</strong> درمیانی رینج بھرتے اور <strong>مرکزی گلوکار</strong> (1–4 kHz) کے لیے کھلی جگہ چھوڑتے ہیں۔","demos":[{"label":"بینڈ گروو (ڈرمز + باس + پیانو)","ensembleKey":"ens-rockband"}]},{"name":"کوائر اور ووکل اینسمبل (SATB)","tag":"آوازیں بطور ساز","tagClass":"tag-lilac","range":"باس E2 سے سوپرانو C6 تک (SATB)","tuning":"بغیر مقررہ کنجیوں کے خالص لچکدار سُر","role":"خالص کورڈ امتزاج، بول اور انسانی گرمائش","earTip":"سوپرانو، آلٹو، ٹینر اور باس کا بے جوڑ ملاپ — آ کاپیلا (بغیر ساز) کورڈز اکثر کی بورڈ سے زیادہ صاف اور روشن لگتے ہیں۔","desc":"مخلوط کوائر اسٹرنگ کوارٹیٹ کی طرح چار حصوں (<strong>سوپرانو، آلٹو، ٹینر، باس</strong>) میں بٹتا ہے۔ چونکہ انسانی آواز پِچ کو باریکی سے ایڈجسٹ کر سکتی ہے، اس لیے خالص تھرڈز اور ففتھس بغیر کسی لرزش کے جڑ جاتے ہیں۔","demos":[{"label":"SATB کوائر (باس ← سوپرانو)","ensembleKey":"ens-choir"}]}],"extraBox":{"heading":"صاف اور متوازن اجتماعی ساز بندی کے سنہری اصول","facts":[{"title":"ہر ساز کی اپنی فریکوئنسی منزل","text":"اگر باس، پیانو کا بایاں ہاتھ اور ٹرامبون سب 150 Hz سے نیچے بھاری کورڈز بجائیں تو فوراً گدلا پن بن جاتا ہے۔ عمدہ ارینجمنٹ نیچے، درمیان اور اوپر کو الگ رکھتا ہے۔"},{"title":"سوال اور جواب (Call & Response)","text":"سب ایک ساتھ بجانے کے بجائے گروہ باری لیتے ہیں: جب گلوکار گائے تو ہارنز خاموش، اور وقفے میں رف جواب دیتا ہے۔"},{"title":"اسٹیج اور اسٹیریو ترتیب","text":"کنسرٹ ہال میں نرم اسٹرنگز آگے اور بلند براس و پرکشن پیچھے بیٹھتے ہیں؛ اسٹوڈیو میں اسٹیریو پینوراما سازوں کو بائیں، درمیان اور دائیں بانٹتا ہے۔"}]}}};
const MODES_ENCYCLOPEDIA_UR = [{"id":"lydian","name":"لِڈین (Lydian • ٹھاٹ کلیان)","family":"major","familyLabel":"میجر خاندان","brightness":"1 / 7 • تابناک اور تیرتا ہوا","badgeClass":"badge-peach","rootLabel":"C","stammton":"میجر اسکیل کا چوتھا موڈ (گویا C میجر کو F سے شروع کرنا)","formula":"1 · 2 · 3 · ♯4 · 5 · 6 · 7","steps":"W – W – W – H – W – W – H","charNote":"تیور ما / آگمینٹڈ 4th (⁦♯4⁩، مثلاً C پر F#)","vamp":"I – II (C – D)","desc":"ساتوں ڈایاٹونک موڈز میں سب سے روشن۔ فورتھ کو ⁦♯4⁩ پر اٹھانے سے تیسرے سُر کی قریبی ٹکر ختم ہو جاتی ہے — جو اسے خواب ناک اور فلمی بلندی دیتی ہے (جنوبی ایشیائی <em>کلیان</em> ٹھاٹ سے عین ہم آہنگ)۔","usage":"<strong>استعمال:</strong> حیرت، خلا اور فلم اسکورز (<em>E.T.</em>، <em>The Simpsons</em>)، راگ یمن/کلیان اور جاز Maj7(♯11) کورڈز میں بے حد مقبول۔","notes":"C4,D4,E4,F#4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["D3","F#4","A4"]]},{"id":"ionian","name":"آئیونین (Ionian / میجر • ٹھاٹ بلاول)","family":"major","familyLabel":"میجر خاندان","brightness":"2 / 7 • متوازن اور صاف","badgeClass":"badge-sage","rootLabel":"C","stammton":"پہلا موڈ — ہمارا عام میجر اسکیل (تمام شدھ سُر / بلاول ٹھاٹ)","formula":"1 · 2 · 3 · 4 · 5 · 6 · 7","steps":"W – W – H – W – W – W – H","charNote":"خالص 4th (4) + تیز لیڈنگ ٹون (7 → 1)","vamp":"I – IV – V – I","desc":"کلاسیکی میجر اسکیل۔ ڈگری 4 اور 7 کے بیچ کا ٹرائی ٹون صفائی سے جڑ اور تیسرے سُر میں سمٹ جاتا ہے — مکمل استحکام اور خوشی۔","usage":"<strong>استعمال:</strong> مغربی ہارمونی کا ستون، سمفونیز، خوشگوار پاپ کورسز اور سادہ لوک گیت۔","notes":"C4,D4,E4,F4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["F3","A4","C5"],["G3","B4","D5"],["C3","E4","G4"]]},{"id":"mixolydian","name":"مکسولیڈین (Mixolydian • ٹھاٹ کھماج)","family":"major","familyLabel":"میجر خاندان","brightness":"3 / 7 • زمینی اور رواں","badgeClass":"badge-peach","rootLabel":"C","stammton":"میجر اسکیل کا پانچواں موڈ (گویا C میجر کو G سے شروع کرنا)","formula":"1 · 2 · 3 · 4 · 5 · 6 · ♭7","steps":"W – W – H – W – W – H – W","charNote":"کومل نی / فلیٹ سیونتھ (⁦♭7⁩، مثلاً C پر Bb)","vamp":"I – ♭VII (C – Bb)","desc":"ایسا میجر موڈ جو سخت کلاسیکی لیڈنگ ٹون چھوڑ کر آرام دہ ⁦♭7⁩ اپناتا ہے — جو فوری بلوز، صوفی لوک، کھماج ٹھاٹ اور راک گروو بناتا ہے۔","usage":"<strong>استعمال:</strong> کلاسک راک، فنک، قوالی و پنجابی لوک دھنیں، اور جاز میں ڈومیننٹ 7th (V7) کورڈز کا پسندیدہ اسکیل۔","notes":"C4,D4,E4,F4,G4,A4,Bb4,C5","vampChords":[["C3","E4","G4"],["Bb3","D4","F4"]]},{"id":"dorian","name":"ڈورین (Dorian • ٹھاٹ کافی)","family":"minor","familyLabel":"مائنر خاندان","brightness":"4 / 7 • مخملی اور گرووی","badgeClass":"badge-lilac","rootLabel":"C","stammton":"میجر اسکیل کا دوسرا موڈ (گویا C میجر کو D سے شروع کرنا)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · ♭7","steps":"W – H – W – W – W – H – W","charNote":"مائنر کے اندر شدھ دھا / میجر 6th (⁦♮6⁩، مثلاً C پر A)","vamp":"i – IV (Cm – F)","desc":"چمک کے بالکل وسط میں: کومل گا (⁦♭3⁩) اور کومل نی (⁦♭7⁩) کو روح پرور شدھ دھا (⁦♮6⁩) روشن کر دیتا ہے۔ پُرخلوص، اسٹائلش اور آگے بڑھنے والا (پاکستانی کافی و صوفی رنگ کے نہایت قریب)۔","usage":"<strong>استعمال:</strong> فنک، سول، موڈل جاز (مائلس ڈیوس <em>So What</em>)، سینٹانا، ڈافٹ پنک اور جنوبی ایشیائی کافی گائیکی۔","notes":"C4,D4,Eb4,F4,G4,A4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["F3","A4","C5"]]},{"id":"aeolian","name":"ایولین (نیچرل مائنر • ٹھاٹ آساوری)","family":"minor","familyLabel":"مائنر خاندان","brightness":"5 / 7 • سنجیدہ اور درد بھرا","badgeClass":"badge-sage","rootLabel":"C","stammton":"میجر اسکیل کا چھٹا موڈ (گویا C میجر کو A سے شروع کرنا)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"W – H – W – W – H – W – W","charNote":"کومل دھا / مائنر 6th (⁦♭6⁩، مثلاً Ab) + ⁦♭7⁩","vamp":"i – ♭VI – ♭VII (Cm – Ab – Bb)","desc":"فطری مائنر اسکیل۔ 5ویں سے صرف آدھا قدم اوپر کومل دھا (⁦♭6⁩) گہرا سوز، المیہ اور تڑپ پیدا کرتا ہے۔","usage":"<strong>استعمال:</strong> راک بیلڈز، پاپ مائنر گیت (ایڈیل)، R&B اور غزلیہ/فلمی جذباتی دھنیں۔","notes":"C4,D4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Ab3","C4","Eb4"],["Bb3","D4","F4"]]},{"id":"phrygian","name":"فریجین (Phrygian • ٹھاٹ بھیرویں)","family":"minor","familyLabel":"مائنر خاندان","brightness":"6 / 7 • گہرا اور پُراسرار","badgeClass":"badge-lilac","rootLabel":"C","stammton":"میجر اسکیل کا تیسرا موڈ (گویا C میجر کو E سے شروع کرنا)","formula":"1 · ♭2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"H – W – W – W – H – W – W","charNote":"جڑ کے عین اوپر کومل رے / مائنر 2nd (⁦♭2⁩، مثلاً Db → C)","vamp":"i – ♭II (Cm – Db)","desc":"ٹانک کے عین اوپر آدھے قدم کا کھنچاؤ فوری مشرقی، اندلسی اور بھیرویں جیسا پُراسرار جادو پیدا کرتا ہے جو سیدھا گھر (C) پر اترتا ہے۔","usage":"<strong>استعمال:</strong> ہسپانوی فلیمنکو، مشرق وسطیٰ و کلاسیکی بھیرویں، ہیوی میٹل اور سسپنس فلمی موسیقی۔","notes":"C4,Db4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Db3","F4","Ab4"]]},{"id":"locrian","name":"لوکرین (Locrian)","family":"minor","familyLabel":"مائنر خاندان","brightness":"7 / 7 • ڈِمنشڈ اور غیر مستحکم","badgeClass":"badge-lilac","rootLabel":"C","stammton":"میجر اسکیل کا ساتواں موڈ (گویا C میجر کو B سے شروع کرنا)","formula":"1 · ♭2 · ♭3 · 4 · ♭5 · ♭6 · ♭7","steps":"H – W – W – H – W – W – W","charNote":"ڈِمنشڈ ففتھ (⁦♭5⁩، مثلاً Gb) + کومل رے (⁦♭2⁩)","vamp":"iø7 – ♭II (Cm7♭5 – Db)","desc":"واحد ڈایاٹونک موڈ جس میں جڑ سے خالص پرفیکٹ ففتھ نہیں ہوتا۔ خود ٹانک کورڈ بھی ہاف ڈِمنشڈ (m7♭5) ہوتا ہے، جو مسلسل بے چینی رکھتا ہے۔","usage":"<strong>استعمال:</strong> اکیلی کلید کے طور پر نایاب، مگر مائنر جاز (iiø7) اور سنسنی خیز پس منظر کے لیے ناگزیر۔","notes":"C4,Db4,Eb4,F4,Gb4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","Gb4","Bb4"],["Db3","F4","Ab4"]]},{"id":"harmonic-minor","name":"ہارمونک مائنر (بونس قسم • مشابہ کیرواانی)","family":"variant","familyLabel":"مائنر قسم","brightness":"ڈرامائی • کلاسیکی اور مشرقی","badgeClass":"badge-peach","rootLabel":"C","stammton":"نیچرل مائنر میں اٹھایا ہوا 7واں لیڈنگ ٹون (⁦♭7 → 7⁩)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · 7","steps":"W – H – W – W – H – 1½ – H","charNote":"تیز لیڈنگ ٹون (7) + 3 سیمی ٹون کی آگمینٹڈ 2nd چھلانگ (⁦♭6 → 7⁩)","vamp":"i – V7 (Cm – G7)","desc":"ایولین کے گہرے ⁦♭6⁩ کو روشن لیڈنگ ٹون (7) سے جوڑتا ہے۔ بیچ کی ڈیڑھ قدم کی چھلانگ مشرقی، غزل، ٹینگو اور باروک ڈرامہ پیدا کرتی ہے۔","usage":"<strong>استعمال:</strong> مائنر کلیدوں کو مضبوط میجر V7 ڈومیننٹ دیتا ہے (باخ، موزارٹ، مشرقی دھنیں اور فلیمنکو)۔","notes":"C4,D4,Eb4,F4,G4,Ab4,B4,C5","vampChords":[["C3","Eb4","G4"],["G3","B4","D5","F5"]]},{"id":"melodic-minor","name":"میلوڈک مائنر (جاز مائنر)","family":"variant","familyLabel":"مائنر قسم","brightness":"نفیس • فلم نوائر اور جدید جاز","badgeClass":"badge-sage","rootLabel":"C","stammton":"بالکل میجر جیسا، بس تیسرے سُر پر کومل (⁦♭3⁩)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · 7","steps":"W – H – W – W – W – W – H","charNote":"⁦♭3⁩ کے ساتھ بلند شدھ دھا (⁦♮6⁩) اور شدھ نی (7)","vamp":"imMaj7 – IV7 (CmMaj7 – F7)","desc":"اصل میں چڑھتے وقت ہارمونک مائنر کی بڑی چھلانگ ہموار کرنے کے لیے بنا، مگر جدید جاز اسے دونوں سمتوں میں ایک پُراسرار اور باشعور آواز (mMaj7) کے لیے استعمال کرتا ہے۔","usage":"<strong>استعمال:</strong> جاسوسی فلم نوائر انداز (mMaj7) اور جاز کے لِڈین ڈومیننٹ و آلٹرڈ اسکیلز کی ماں۔","notes":"C4,D4,Eb4,F4,G4,A4,B4,C5","vampChords":[["C3","Eb4","G4","B4"],["F3","A4","C5","Eb5"]]}];
const KEYS_CIRCLE_DATA_UR = [{"id":"key-0","group":"neutral","sigBadge":"0 علامتیں","majorName":"C میجر","minorName":"A مائنر","rootMidi":60,"minorMidi":57,"accidentalList":"کوئی شارپ یا فلیٹ نہیں (صرف سفید کنجیاں)","chords":"I C · ii Dm · iii Em · IV F · V G · vi Am · vii° B°","instrumentTip":"پیانو، بانسری اور ووکل وارم اپ کا کلاسک نقطہ آغاز"},{"id":"key-1s","group":"sharp","sigBadge":"1 ♯","majorName":"G میجر","minorName":"E مائنر","rootMidi":55,"minorMidi":52,"accidentalList":"1♯: F# (G تک لیڈنگ ٹون)","chords":"I G · ii Am · iii Bm · IV C · V D · vi Em · vii° F#°","instrumentTip":"اسٹرنگز (کھلے G/D/A/E تار) اور ایکوسٹک گٹار کی پسندیدہ کلید"},{"id":"key-2s","group":"sharp","sigBadge":"2 ♯","majorName":"D میجر","minorName":"B مائنر","rootMidi":62,"minorMidi":59,"accidentalList":"2♯: F#, C#","chords":"I D · ii Em · iii F#m · IV G · V A · vi Bm · vii° C#°","instrumentTip":"روشن اور پُروقار آرکسٹرا کلید (وائلن، چیلّو اور باروک ٹرمپٹ)"},{"id":"key-3s","group":"sharp","sigBadge":"3 ♯","majorName":"A میجر","minorName":"F# مائنر","rootMidi":57,"minorMidi":54,"accidentalList":"3♯: F#, C#, G#","chords":"I A · ii Bm · iii C#m · IV D · V E · vi F#m · vii° G#°","instrumentTip":"گٹار اور اسٹرنگز پر کھلی، چمکدار اور آرام دہ"},{"id":"key-4s","group":"sharp","sigBadge":"4 ♯","majorName":"E میجر","minorName":"C# مائنر","rootMidi":64,"minorMidi":61,"accidentalList":"4♯: F#, C#, G#, D#","chords":"I E · ii F#m · iii G#m · IV A · V B · vi C#m · vii° D#°","instrumentTip":"الیکٹرک گٹار، بلوز اور کلاسک راک کی خاص کلید"},{"id":"key-5s","group":"sharp","sigBadge":"5 ♯ / 7 ♭","majorName":"B میجر (= Cb میجر)","minorName":"G# مائنر (= Ab مائنر)","rootMidi":59,"minorMidi":56,"accidentalList":"5♯: F#, C#, G#, D#, A# (این ہارمونک Cb میجر 7♭)","chords":"I B · ii C#m · iii D#m · IV E · V F# · vi G#m · vii° A#°","instrumentTip":"پیانو پر پانچوں کالی کنجیوں کے فطری ملاپ سے انگلیوں کے نیچے حیران کن آرام دہ"},{"id":"key-6","group":"sharp","sigBadge":"6 ♯ / 6 ♭","majorName":"F# میجر / Gb میجر","minorName":"D# مائنر / Eb مائنر","rootMidi":54,"minorMidi":51,"accidentalList":"6♯ (F#, C#, G#, D#, A#, E#) یا 6♭ (Bb, Eb, Ab, Db, Gb, Cb)","chords":"I F#/Gb · ii G#m/Abm · iii A#m/Bbm · IV B/Cb · V C#/Db · vi D#m/Ebm · vii° E#°/F°","instrumentTip":"دائرے میں C میجر کے عین مقابل (ٹرائی ٹون قطب) — این ہارمونک چوراہا"},{"id":"key-5f","group":"flat","sigBadge":"5 ♭ / 7 ♯","majorName":"Db میجر (= C# میجر)","minorName":"Bb مائنر (= A# مائنر)","rootMidi":61,"minorMidi":58,"accidentalList":"5♭: Bb, Eb, Ab, Db, Gb (این ہارمونک C# میجر 7♯)","chords":"I Db · ii Ebm · iii Fm · IV Gb · V Ab · vi Bbm · vii° C°","instrumentTip":"رومانوی پیانو، سول اور جاز بیلڈز کی مخملی کلید"},{"id":"key-4f","group":"flat","sigBadge":"4 ♭","majorName":"Ab میجر","minorName":"F مائنر","rootMidi":56,"minorMidi":53,"accidentalList":"4♭: Bb, Eb, Ab, Db","chords":"I Ab · ii Bbm · iii Cm · IV Db · V Eb · vi Fm · vii° G°","instrumentTip":"جاز اسٹینڈرڈز، ونڈ بینڈز اور R&B بیلڈز کی مقبول کلید"},{"id":"key-3f","group":"flat","sigBadge":"3 ♭","majorName":"Eb میجر","minorName":"C مائنر","rootMidi":63,"minorMidi":60,"accidentalList":"3♭: Bb, Eb, Ab","chords":"I Eb · ii Fm · iii Gm · IV Ab · V Bb · vi Cm · vii° D°","instrumentTip":"بہادرانہ سمفنی کلید؛ آلٹو سیکسوفون اور براس کے لیے بہترین"},{"id":"key-2f","group":"flat","sigBadge":"2 ♭","majorName":"Bb میجر","minorName":"G مائنر","rootMidi":58,"minorMidi":55,"accidentalList":"2♭: Bb, Eb","chords":"I Bb · ii Cm · iii Dm · IV Eb · V F · vi Gm · vii° A°","instrumentTip":"جاز، بگ بینڈ، Bb ٹرمپٹ اور کلارنیٹ کی مرکزی کلید"},{"id":"key-1f","group":"flat","sigBadge":"1 ♭","majorName":"F میجر","minorName":"D مائنر","rootMidi":53,"minorMidi":62,"accidentalList":"1♭: Bb (B♮ کو آدھا قدم نیچے کر کے Bb)","chords":"I F · ii Gm · iii Am · IV Bb · V C · vi Dm · vii° E°","instrumentTip":"گرم اور دیہاتی گونج؛ کورس، ہارن اور فلوٹ کے لیے آرام دہ"}];
const CIRCLE_OF_FIFTHS_UR_DATA = {"C":{"sig":"0 علامتیں","major":"C میجر","minor":"A مائنر","enharmonic":"","acc":"کوئی شارپ یا فلیٹ نہیں (صرف پیانو کی سفید کنجیاں)","trick":"گھڑی کے 12 بجے صفر نقطہ: خالص سفید سُر پورے دائرے کا حوالہ بنتے ہیں۔","vibe":"کھلی، غیر جانبدار کلید — آغاز، کورس اور اسٹاف ریڈنگ کے لیے بہترین۔"},"G":{"sig":"1 شارپ (♯)","major":"G میجر","minor":"E مائنر","enharmonic":"","acc":"1♯: F♯ (G تک لیڈنگ ٹون)","trick":"آخری شارپ (F♯) + 1 سیمی ٹون اوپر = G میجر۔","vibe":"روشن اور کھلی کلید — ایکوسٹک گٹار، اسٹرنگز، لوک اور پاپ میں مقبول۔"},"D":{"sig":"2 شارپس (♯)","major":"D میجر","minor":"B مائنر","enharmonic":"","acc":"2♯: F♯, C♯","trick":"آخری شارپ = C♯ ← اوپر سیمی ٹون = D میجر۔","vibe":"چمکدار اور پروقار — آرکسٹرا اسٹرنگز اور راک میں شاندار۔"},"A":{"sig":"3 شارپس (♯)","major":"A میجر","minor":"F♯ مائنر","enharmonic":"","acc":"3♯: F♯, C♯, G♯","trick":"آخری شارپ = G♯ ← اوپر سیمی ٹون = A میجر۔","vibe":"گرم اور کشادہ — گٹار، وائلن اور گلوکاری کے لیے سہل۔"},"E":{"sig":"4 شارپس (♯)","major":"E میجر","minor":"C♯ مائنر","enharmonic":"","acc":"4♯: F♯, C♯, G♯, D♯","trick":"آخری شارپ = D♯ ← اوپر سیمی ٹون = E میجر۔","vibe":"الیکٹرک گٹار، بلوز اور کلاسک راک کی فطری دنیا۔"},"B":{"sig":"5 شارپس (♯) / 7♭","major":"B میجر","minor":"G♯ مائنر","enharmonic":"این ہارمونک: C♭ میجر (7♭) / A♭ مائنر","acc":"5♯: F♯, C♯, G♯, D♯, A♯","trick":"آخری شارپ = A♯ ← اوپر سیمی ٹون = B میجر۔","vibe":"پانچوں کالی کنجیوں کے فطری ملاپ سے پیانو پر حیرت انگیز آرام دہ۔"},"F#":{"sig":"6 شارپس / 6 فلیٹس","major":"F♯ میجر","minor":"D♯ / E♭ مائنر","enharmonic":"6 بجے این ہارمونک پل: F♯ میجر (6♯) عین G♭ میجر (6♭) کی آواز رکھتا ہے۔","acc":"6♯: F♯, C♯, G♯, D♯, A♯, E♯ (یا 6♭: B♭, E♭, A♭, D♭, G♭, C♭)","trick":"C میجر کے عین مقابل (ٹرائی ٹون قطب!): یہاں سے آگے فلیٹ تحریر عموماً آسان رہتی ہے۔","vibe":"جھلملاتی اور زرخیز رنگت — گاسپل، آر اینڈ بی اور جدید موسیقی کی محبوب۔"},"Db":{"sig":"5 فلیٹس (♭) / 7♯","major":"D♭ میجر","minor":"B♭ مائنر","enharmonic":"این ہارمونک: C♯ میجر (7♯) / A♯ مائنر","acc":"5♭: B♭, E♭, A♭, D♭, G♭","trick":"آخری سے پہلا فلیٹ D♭ ہے ← لہٰذا D♭ میجر!","vibe":"مخملی اور رومانوی — جاز پیانو اور سول بیلڈز کے لیے لاجواب۔"},"Ab":{"sig":"4 فلیٹس (♭)","major":"A♭ میجر","minor":"F مائنر","enharmonic":"","acc":"4♭: B♭, E♭, A♭, D♭","trick":"آخری سے پہلا فلیٹ = A♭ ← A♭ میجر۔","vibe":"نرم اور گہری — جاز اسٹینڈرڈز، سول اور ہارن سیکشن کی کلاسک کلید۔"},"Eb":{"sig":"3 فلیٹس (♭)","major":"E♭ میجر","minor":"C مائنر","enharmonic":"","acc":"3♭: B♭, E♭, A♭","trick":"آخری سے پہلا فلیٹ = E♭ ← E♭ میجر۔","vibe":"پروقار اور بہادرانہ — براس، آلٹو سیکس اور سمفنیز کے لیے۔"},"Bb":{"sig":"2 فلیٹس (♭)","major":"B♭ میجر","minor":"G مائنر","enharmonic":"","acc":"2♭: B♭, E♭","trick":"آخری سے پہلا فلیٹ = B♭ ← B♭ میجر۔","vibe":"بگ بینڈز، ٹرمپٹ، کلارنیٹ اور جدید جاز کی بنیادی کلید۔"},"F":{"sig":"1 فلیٹ (♭)","major":"F میجر","minor":"D مائنر","enharmonic":"","acc":"1♭: B♭ (خالص B کو آدھا قدم نیچے کر کے B♭)","trick":"اکیلی یاد رکھنے والی فلیٹ کلید: کلیف پر ایک فلیٹ ہمیشہ F میجر ہوتا ہے۔","vibe":"گرم اور دیہاتی رنگت جسے کورس، ہارن اور لوک گلوکار پسند کرتے ہیں۔"}};
const CIRCLE_ROLES_UR = {"major":{"I":"ٹانک","ii":"سپر ٹانک","iii":"میڈینٹ","IV":"سب ڈومیننٹ","V":"ڈومیننٹ","V7":"ڈوم۔ سیونتھ","vi":"متعلقہ مائنر","vii°":"ڈِمنشڈ لیڈنگ"},"minor":{"i":"مائنر ٹانک","ii°":"ڈِمنشڈ","III":"متعلقہ میجر","iv":"مائنر سب ڈوم۔","v":"نیچرل ڈوم۔","V7":"ہارم۔ ڈوم۔7","VI":"سب میڈینٹ","VII":"سب ٹانک"}};
registerKnowledgeBundle("ur",{"data":{"intervalEncyclopedia":INTERVAL_ENCYCLOPEDIA_UR,"cadenceEncyclopedia":CADENCE_ENCYCLOPEDIA_UR,"chordsEncyclopedia":CHORDS_ENCYCLOPEDIA_UR,"chordsReferenceCopy":CHORDS_REFERENCE_COPY_UR,"productionReferenceCopy":PRODUCTION_REFERENCE_COPY_UR,"melodyReferenceCopy":MELODY_REFERENCE_COPY_UR,"counterpointReferenceCopy":COUNTERPOINT_REFERENCE_COPY_UR,"intonationReferenceCopy":INTONATION_REFERENCE_COPY_UR,"tablatureReferenceCopy":TABLATURE_REFERENCE_COPY_UR,"vocalsReferenceCopy":VOCALS_REFERENCE_COPY_UR,"singAndPlayReferenceCopy":SING_AND_PLAY_REFERENCE_COPY_UR,"arrangingReferenceCopy":ARRANGING_REFERENCE_COPY_UR,"solfegeSteps":SOLFEGE_STEPS_UR,"solfegeStepsMinor":SOLFEGE_STEPS_MINOR_UR,"knowledgeArticles":KNOWLEDGE_ARTICLES_UR,"physicsWaveExplanations":PHYSICS_WAVE_EXPLANATIONS_UR,"physicsOvertones":PHYSICS_OVERTONES_UR,"categoryHelpGuides":CATEGORY_HELP_GUIDES_UR,"rhythmInstruments":RHYTHM_INSTRUMENTS_DATA_UR,"instrumentModules":INSTRUMENT_MODULES_UR,"modesEncyclopedia":MODES_ENCYCLOPEDIA_UR,"keysCircleData":KEYS_CIRCLE_DATA_UR},"renderers":{"circleOfFifthsTheory":renderCircleOfFifthsTheoryHTML_UR,"instrumentModule":renderInstrumentModuleHTML_UR,"intervalNamingGuide":getIntervalNamingGuideHTML_UR,"keys":renderKeysReferenceHTML_UR,"modes":renderModesReferenceHTML_UR,"notation":renderNotationReferenceHTML_UR,"physics":renderPhysicsReferenceHTML_UR,"rhythmInstruments":renderRhythmInstrumentsHTML_UR,"rhythm":renderRhythmReferenceHTML_UR},"circleData":CIRCLE_OF_FIFTHS_UR_DATA,"circleRoles":CIRCLE_ROLES_UR});
