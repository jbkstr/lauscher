// Lauscher • Wissen (ar) – erzeugt von scripts/build-knowledge.py
// Quelle: knowledge/ – nie von Hand bearbeiten!
"use strict";
function renderArrangingReferenceHTML_AR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. ما هو التوزيع الموسيقي (Arranging)؟</span>
        <span class="k-ratio-chip">من المسودة إلى القطعة الكاملة</span>
      </div>
      <h4>فن تحويل فكرة موسيقية إلى عالم صوتي حي</h4>
      <p>
        إذا كان <strong>التأليف</strong> هو المخطط الأولي للأغنية (اللحن، التآلفات الأساسية، والكلمات)، فإن <strong>التوزيع الموسيقي (Arranging)</strong> هو معمارها وإضاءتها ولوحة ألوانها بالكامل: <em>من يعزف ماذا، ومتى، وفي أي أوكتاف، وبأي إيقاع، وبأي ديناميكية، وبأي لون صوتي؟</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>الآلات والألوان الصوتية</strong>
          اختيار الآلات أو الأصوات التي ستحمل اللحن الرئيسي، والباص، والبساط الهارموني، والإيقاع، وكيف ستتمازج ألوانها معاً.
        </div>
        <div class="physics-fact-item">
          <strong>القالب والقوس الدرامي</strong>
          بناء الرحلة العاطفية من مقدمة حميمية إلى اللازمة والجسر والختام.
        </div>
        <div class="physics-fact-item">
          <strong>المناطق الصوتية وتوزيع التآلفات (Voicing)</strong>
          توزيع النغمات من الباص العميق إلى الترددات العليا البلورية كي تتنفس كل آلة دون أن تخنق غيرها.
        </div>
        <div class="physics-fact-item">
          <strong>الحوار والملمس والسكتات</strong>
          تحديد متى يعزف الجميع معاً (<em>Tutti</em>)، وأي آلة تجيب في فراغات الغناء، وأين يصنع الصمت لحظة قشعريرة.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. الوظيفة ومجالات الاستخدام</span>
        <span class="k-ratio-chip">لماذا نوزّع؟</span>
      </div>
      <h4>ما فائدة التوزيع الموسيقي وأين يُستخدم؟</h4>
      <p>
        يمكن للأغنية نفسها بالتآلفات الأربعة نفسها أن تصبح <strong>بالاد بيانو حميمياً</strong>، أو <strong>مقطوعة فانك متقدة</strong>، أو <strong>كورال أكابيلا رباعي الأصوات</strong>، أو <strong>لوحة أوركسترالية سينمائية</strong>:
      </p>
      <ul class="article-steps-list">
        <li><strong>1. توجيه انتباه الأذن:</strong> لا تستطيع الأذن البشرية تتبع أكثر من <strong>طبقتين أو ثلاث طبقات صوتية</strong> بوعي في اللحظة نفسها. التوزيع الجيد يترك المنطقة الوسطى مفتوحة للغناء أو اللحن الرئيسي.</li>
        <li><strong>2. ترجمة الشعور والأسلوب:</strong> يمنح بساط الوتريات دفئاً واتساعاً، وتضخ ضربات النحاسيات القصيرة قوة، بينما يخلق الجيتار الأكوستيك حميمية قريبة.</li>
        <li><strong>3. تجنّب إجهاد الاستماع:</strong> إذا عزفت كل الآلات منذ المازورة الأولى، تتشبع الأذن سريعاً. إضافة الطبقات وسحبها يُبقي كل مقطع ولازمة متجددين.</li>
        <li><strong>4. تكييف الموسيقى مع فرقة حقيقية:</strong> فرقة روك، رباعي وتري، كورال SATB، بيغ باند أو بيانو منفرد: يشكّل التوزيع الكتابة وفق الآلات والمدى الصوتي المتاح.</li>
        <li><strong>5. صياغة الانتقالات بعناية:</strong> فواصل الدرامز، وممرات الباص، والكريشيندو، والتوقفات المفاجئة (<em>Breaks</em>) تربط المقاطع بسلاسة.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. الطبقات الصوتية الأربع</span>
        <span class="k-ratio-chip">توزيع الأدوار</span>
      </div>
      <h4>الطبقات الأربع الأساسية لتوزيع واضح</h4>
      <ul class="k-physics-list">
        <li><strong>1. المقدمة الأمامية (اللحن الرئيسي / Lead):</strong> الصوت الغنائي أو الآلة المنفردة التي تروي القصة الرئيسية.</li>
        <li><strong>2. الأساس (الباص والإيقاع):</strong> يرسّخ الباص النغمة الأساسية الهارمونية بينما يثبّت الدرامز والإيقاع النبض.</li>
        <li><strong>3. البساط الهارموني (الباد والمرافقة):</strong> وتريات ممتدة، كورال، أورغن، أو تآلفات جيتار/بيانو إيقاعية في وسط الطيف.</li>
        <li><strong>4. اللحن المضاد والزخارف (Fills):</strong> ردود لحنية صغيرة تتدخل تحديداً حين يتنفس اللحن الرئيسي.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. مسودة بسيطة (لحن وباص)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. توزيع كامل بـ 4 طبقات</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. المناطق الصوتية وتوزيع التآلفات (Voicing)</span>
        <span class="k-ratio-chip">الوضوح مقابل التكدس</span>
      </div>
      <h4>لماذا تبدو بعض التوزيعات صافية وأخرى موحلة؟</h4>
      <ul class="k-physics-list">
        <li><strong>قانون التوافقيات (واسع في الأسفل، متقارب في الأعلى):</strong> أسفل <code>C3</code> تُربك الثالثات الضيقة المنطقة الجهيرة وتُغيمها (<em>حد المسافات المنخفضة / Low-Interval Limit</em>). خصّص الجهير للأساسات والخامسات والأوكتافات، وضع الثالثات والسابعات والامتدادات في الوسط والأعلى.</li>
        <li><strong>الوضع المغلق مقابل الوضع المفتوح (Drop-2):</strong> خفض ثاني أعلى نغمة في تآلف متقارب بمقدار أوكتاف يفتح المساحة الصوتية فوراً.</li>
        <li><strong>التكامل الإيقاعي:</strong> لتفادي التغطية الصوتية، اقرن النغمات الممتدة (الباد) بزخارف قصيرة وواضحة.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ غائم: ثالثات ضيقة في الباص</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ صافٍ: توزيع مفتوح متوازن</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. الديناميكية والحوار</span>
        <span class="k-ratio-chip">نداء واستجابة • دروب</span>
      </div>
      <h4>الحفاظ على التشويق من البداية حتى النهاية</h4>
      <ul class="article-steps-list">
        <li><strong>النداء والاستجابة (Call &amp; Response):</strong> تجيب المرافقة في فراغات الصوت الرئيسي.</li>
        <li><strong>الحركة العكسية واللحن المضاد:</strong> خط لحني ثانٍ يهبط بينما يصعد اللحن الرئيسي، أو يتحرك أثناء استقرار نغمة ممتدة.</li>
        <li><strong>قوة الحذف («الدروب / Drop»):</strong> سحب معظم الآلات فجأة لمازورة واحدة يخلق غالباً أثراً أعظم من إضافة آلات جديدة.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ نداء واستجابة (سؤال / جواب)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ كونترابنط بحركة عكسية</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. إعادة التآلف وقائمة المراجعة</span>
        <span class="k-ratio-chip">النغمات نفسها، لون آخر</span>
      </div>
      <h4>تغيير الشعور بالكامل دون المساس بنغمة واحدة من اللحن</h4>
      <p>
        تُبقي <strong>إعادة التآلف (Reharmonization)</strong> اللحن كما هو تماماً مع تبديل التآلفات أسفله (مثل استبدال <code>C – G – C</code> البسيطة بـ <code>Fmaj7 – Fm6 – Am9</code>).
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ اللحن فوق تآلفات بسيطة (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ اللحن نفسه بإعادة تآلف سينمائية</button>
      </div>
      <div class="k-meta-box">
        <div><strong>5 أسئلة جوهرية لمراجعة توزيعاتك:</strong></div>
        <div>1. <strong>من يتحدث الآن؟</strong> يجب أن يتصدر عنصر رئيسي واحد فقط المشهد في كل لحظة.</div>
        <div>2. <strong>أين فراغات التنفس؟</strong> ضع الردود اللحنية في لحظات توقف الغناء.</div>
        <div>3. <strong>هل المنطقة الجهيرة نظيفة؟</strong> لا ثالثات ضيقة أسفل <code>C3</code>.</div>
        <div>4. <strong>هل يختلف المقطع عن اللازمة بوضوح؟</strong> نوّع في اتساع الأوكتافات والكثافة.</div>
        <div>5. <strong>اختبار زر الكتم (Mute):</strong> إن كتمت مساراً ولم تفقد الأغنية شيئاً، فامنحه دوراً حقيقياً أو احذفه!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">إلى الأوركسترا والمجموعات →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">إلى القفلات والهارموني →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">إلى الفيزياء والتوافقيات →</button>
      </div>
    </article>
  `;
}
function renderCircleOfFifthsTheoryHTML_AR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. الفكرة الكبرى</span>
        <span class="k-ratio-chip">3:2 • 12 مقاماً</span>
      </div>
      <h4>ما هي دائرة الخامسات، ولماذا هي دائرة؟</h4>
      <p>
        مباشرة بعد الأوكتاف (<code>2:1</code>)، تُعد <strong>الخامسة التامة (3:2)</strong> أقوى رابط صوتي في الموسيقى. اصعد بخامسات متتالية بدءاً من <strong>C</strong> (<code>C → G → D → A → E → B → F♯…</code>): في كل خطوة ترتفع نغمة واحدة لصنع النغمة الحساسة الجديدة، فتُضاف <strong>علامة دييز (♯)</strong> واحدة مع عقارب الساعة. واهبط بخامسات (أي اصعد <strong>برابعات</strong>: <code>C → F → B♭ → E♭ → A♭ → D♭ → G♭</code>): يزداد اللون دفئاً وتُضاف <strong>علامة بيمول (♭)</strong> واحدة عكس عقارب الساعة.
      </p>
      <p>
        بعد 6 خطوات في كل اتجاه يلتقي جانب الدييز وجانب البيمول عند <strong>الساعة 6 (F♯ / G♭)</strong>، حيث تقع في التعديل المتساوي 6 علامات دييز و6 علامات بيمول على مفاتيح البيانو نفسها تماماً. وبعد 12 خامسة تعود إلى C (<strong>الترادف الإنهارموني</strong>). وبدلاً من حفظ 12 سلماً منفصلاً، تمتلك بوصلة موسيقية واحدة!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>مع عقارب الساعة (+1 ♯) • خامسات صاعدة</h5>
          <p><code>C → G → D → A → E → B → F♯</code><br>يزداد الإشراق خطوة بعد خطوة. ترتيب الدييز: <code>F♯ – C♯ – G♯ – D♯ – A♯ – E♯</code>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>عكس عقارب الساعة (+1 ♭) • رابعات صاعدة</h5>
          <p><code>C → F → B♭ → E♭ → A♭ → D♭ → G♭</code><br>يزداد اللون دفئاً ونعومة. ترتيب البيمول معاكس تماماً: <code>B♭ – E♭ – A♭ – D♭ – G♭ – C♭</code>.</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. دليل الاستخدام</span>
            <span class="k-ratio-chip">منطق الساعة</span>
          </div>
          <h4>كيف تقرأ العجلة وتستخدمها في 20 ثانية</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>الحلقة الخارجية = الكبير، والحلقة الداخلية = الصغير النسبي:</strong> يقرن كل قطاع مقاماً كبيراً بـ<strong>صغيره النسبي</strong> أسفله مباشرة (<code>C / Am</code>، <code>G / Em</code>، <code>D / Bm</code>…). ويتقاسم الاثنان <em>النغمات السبع نفسها ودليل المقام نفسه</em>: ينقل الصغير المركز 3 أنصاف أبعاد للأسفل فقط (الدرجة 6 / <em>La</em>).</li>
          <li><strong>الحيلة السريعة لمقامات الدييز:</strong> انظر إلى <em>آخر دييز</em> في دليل المقام واصعد <strong>نصف بُعد واحد</strong>: ها قد وصلت إلى درجة القرار الكبيرة! (مثال: 2 دييز <code>F♯, C♯</code> ← نصف بُعد فوق <code>C♯</code> = <strong>D كبير</strong>).</li>
          <li><strong>الحيلة السريعة لمقامات البيمول:</strong> <em>البيمول قبل الأخير</em> في دليل المقام يمنحك اسم المقام الكبير مباشرة! (مثال: 3 بيمول <code>B♭, E♭, A♭</code> ← قبل الأخير هو <strong>E♭ كبير</strong>؛ ويُحفظ <code>1♭ = F كبير</code> بمفرده).</li>
          <li><strong>اقرأ اليسار والوسط واليمين كالبوصلة:</strong> أي قطاع تختاره يصبح <code>I</code> (درجة القرار). جاره الأيسر هو دائماً <strong>تحت المسيطرة (IV)</strong>، وجاره الأيمن هو دائماً <strong>المسيطرة (V)</strong>!</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. قوة موسيقية خارقة</span>
            <span class="k-ratio-chip">تطبيقات عملية</span>
          </div>
          <h4>ما الذي يتحسن فعلياً حين تتقن الدائرة؟</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. خريطة فورية لتآلفات المقام</strong>
            انظر إلى القطاعات الثلاثة المضاءة أعلاه: تجمع درجة القرار وجاراها المباشران <strong>التآلفات الدياتونية الستة الرئيسية</strong> للمقام (<code>IV – I – V</code> في الخارج + <code>ii – vi – iii</code> في الداخل)! وتعيش آلاف أغاني البوب والروك والفولك داخل هذه الشريحة وحدها.
          </div>
          <div class="physics-fact-item">
            <strong>2. النقل المقامي (Transpose) بلا حساب ذهني</strong>
            الطبقة حادة جداً للغناء؟ أدر هذه الكتلة ذات القطاعات الثلاثة حول القرص: تبقى العلاقات كلها مطابقة (<code>I–V–vi–IV</code> في C تصبح بخطوة واحدة <code>G–D–Em–C</code>، أو بالتحرك يساراً <code>F–C–Dm–B♭</code>).
          </div>
          <div class="physics-fact-item">
            <strong>3. انتقالات سلسة وتحولات مفاجئة</strong>
            يختلف القطاعان المتجاوران في <strong>نغمة واحدة فقط</strong> (6 نغمات مشتركة من أصل 7!)، مما يمنح انتقالات حريرية بين المقطع واللازمة. أما القفز إلى الجهة المقابلة تماماً (6 خطوات / الترايتون) فيجدد معظم النغمات لأقصى أثر درامي.
          </div>
          <div class="physics-fact-item">
            <strong>4. أذن هارمونية وقراءة أسرع</strong>
            لاحظ كيف تسير النغمات الأساسية في تتابعات الجاز والبوب الشهيرة (<code>iii – vi – ii – V – I</code>) خطوة بخطوة <em>عكس عقارب الساعة</em> حول العجلة (<code>E → A → D → G → C</code>)! فتبدأ أذنك بتوقع النغمة الأساسية التالية هندسياً بدلاً من التخمين.
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. تمارين تطبيقية</span>
            <span class="k-ratio-chip">العزف والاستماع</span>
          </div>
          <h4>4 طرق عملية عالية الأثر للتدرب على الدائرة</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>تحرر من عادة «C وG فقط»:</strong> خذ أي جملة أو سلم أو تتابع وحرّكه يومياً خطوة واحدة مع عقارب الساعة (<code>C → G → D → A</code>) أو عكسها عبر مقامات النفخ (<code>F → B♭ → E♭ → A♭</code>). خلال 12 يوماً تكون قد أتقنت لوحة المفاتيح أو رقبة الجيتار كاملة.</li>
          <li><strong>استمع لتتابعات الخامسات (<code>vi–ii–V–I</code>):</strong> عُد تدريجياً نحو الساعة 12: يتصرف كل تآلف كمسيطرة صغيرة تجذبك إلى القطاع التالي! اضغط أدناه لسماع هذه الجاذبية المغناطيسية في C كبير.</li>
          <li><strong>استعر لوناً من الجار (المسيطرات الثانوية):</strong> هل تريد دفعاً أقوى قبل <code>G (V)</code> في C كبير؟ استعر <code>F♯</code> من الجار الأيمن لتحويل <code>ii (Dm)</code> الصغير إلى <strong>D7 (V/V)</strong> مشرق يشير مباشرة نحو G.</li>
          <li><strong>قارن بين الدفء والاندفاع المشرق:</strong> التحرك يساراً في الدائرة (<code>I → IV → ♭VII</code>) يمنح أساساً دافئاً وراسخاً؛ أما الصعود يميناً (<code>I → V → V/V</code>) فيضاعف الحماس والإشراق.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ استمع لجاذبية الدائرة (Am–Dm–G7–C)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ استمع للاندفاع مع عقارب الساعة (C–D (V/V)–G–C)</button>
        </div>
      </div>
    </details>
  `;
}
function renderInstrumentModuleHTML_AR(refKey) {
  const mod = INSTRUMENT_MODULES_DATA_AR[refKey];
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
        <span class="inst-meta-pill">المدى الصوتي: ${item.range}</span>
        <span class="inst-meta-pill">${item.tuning}</span>
      </div>
      <p><strong>الدور:</strong> ${item.role}</p>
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
        <span class="k-card-tag tag-lilac">تقنيات ونصائح للاستماع</span>
        <span class="k-ratio-chip">للتعمّق أكثر</span>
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
function getIntervalNamingGuideHTML_AR() {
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
}
function renderKeysReferenceHTML_AR(circleFilter = "all") {
  const list = KEYS_CIRCLE_DATA_AR.filter(k => circleFilter === "all" || k.group === circleFilter);

  const theoryIntro = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. المفهوم الأساسي</span>
        <span class="k-ratio-chip">المقامات ودليل المقام</span>
      </div>
      <h4>السلم مقابل المقام (Key): ماذا يفعل المقام فعلياً؟</h4>
      <p>
        <strong>السلم (Scale)</strong> هو مجرد قائمة مرتبة من النغمات (مثل C–D–E–F–G–A–B–C). أما <strong>المقام / الدرجة النغمية (Key)</strong> فيصف <em>نظام الجاذبية المغناطيسية</em> بأكمله حول مركز واحد: يحدد نقطة الاستقرار (<strong>درجة القرار / التونيك</strong>)، واللون (<strong>الكبير</strong> المشرق مقابل <strong>الصغير</strong> العميق)، وعلامات التحويل الثابتة (♯ أو ♭) عبر <strong>دليل المقام</strong>.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>لماذا يوجد دليل المقام؟</strong>
          يتطلب كل سلم كبير نمط المسافات نفسه تماماً: <code>W – W – H – W – W – W – H</code> (أنصاف الأبعاد بين 3–4 و7–8). إذا بدأت من <code>G</code> بدلاً من C، ستكون الدرجة السابعة (<code>F</code>) أخفض مما ينبغي: لذا يجب رفعها إلى <code>F♯</code> لاستعادة النغمة الحساسة!
        </div>
        <div class="physics-fact-item">
          <strong>دليل المقام مقابل علامات التحويل العارضة</strong>
          يوضع <strong>دليل المقام</strong> بجانب المفتاح مباشرة ويسري على القطعة كلها. أما <strong>علامة التحويل العارضة</strong> وسط المازورة فتمنح لوناً مؤقتاً ينتهي عند خط المازورة.
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>استكشف بالعين والأذن:</strong> افتح عجلة دائرة الخامسات التفاعلية مع التآلفات الحية والانتقالات المقامية.</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">افتح دائرة الخامسات →</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. منطق دائرة الخامسات</span>
        <span class="k-ratio-chip">3:2 ← 12 مقاماً</span>
      </div>
      <h4>لماذا تشكّل المقامات الاثنا عشر قرص ساعة مثالياً؟</h4>
      <p>
        مباشرة بعد الأوكتاف (2:1)، تُعد <strong>الخامسة التامة (3:2)</strong> أقوى رابط هارموني في الموسيقى. تحرك مع عقارب الساعة بخامسات صاعدة (<code>C → G → D → A → E → B → F♯</code>): تضيف كل خطوة علامة <strong>دييز (♯)</strong> جديدة. وتحرك عكس عقارب الساعة برابعات صاعدة (<code>C → F → Bb → Eb → Ab → Db → Gb</code>): تضيف كل خطوة علامة <strong>بيمول (♭)</strong> جديدة.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>مع عقارب الساعة: مقامات الدييز (♯)</h5>
          <p><strong>ترتيب المقامات:</strong> <em>G, D, A, E, B, F♯</em>.<br><strong>ترتيب الدييز:</strong> <code>F♯ – C♯ – G♯ – D♯ – A♯ – E♯</code> (آخر دييز هو دائماً النغمة الحساسة أسفل درجة القرار بنصف بُعد!).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>عكس عقارب الساعة: مقامات البيمول (♭)</h5>
          <p><strong>ترتيب المقامات:</strong> <em>F, Bb, Eb, Ab, Db, Gb</em>.<br><strong>ترتيب البيمول:</strong> <code>Bb – Eb – Ab – Db – Gb – Cb</code>. حيلة سريعة: <strong>البيمول قبل الأخير</strong> يمنحك اسم المقام الكبير!</p>
        </div>
      </div>
      <p class="k-tip"><strong>فاصلة فيثاغورس والترادف الإنهارموني:</strong> تكديس 12 خامسة صافية (3:2) يتجاوز 7 أوكتافات بنحو 23.5 سنتاً (<em>فاصلة فيثاغورس</em>). يوزّع <strong>التعديل المتساوي</strong> الحديث هذا الفارق الضئيل على الخامسات الـ 12، بحيث يلتقي <code>F♯ كبير</code> (6♯) و<code>Gb كبير</code> (6♭) على مفاتيح البيانو نفسها تماماً.</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. الأطلس الكامل للمقامات الـ 12</h2>
    </div>

    <div class="k-filter-row" aria-label="تصفية المقامات حسب دليل المقام">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">جميع المقامات الـ 12</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">C / Am (0 علامات)</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">الدييز (♯)</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">البيمول (♭)</button>
    </div>
  `;

  const keyCards = list.map(k => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${k.group === "neutral" ? "tag-sage" : k.group === "sharp" ? "tag-peach" : "tag-lilac"}">${k.sigBadge}</span>
        <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
      </div>
      <h4>${k.majorName} والنسبي ${k.minorName}</h4>
      <p><strong>دليل المقام:</strong> ${k.accidentalList}</p>
      <p><strong>التآلفات الدياتونية:</strong> <code>${k.chords}</code></p>
      <p class="k-tip">${k.instrumentTip}</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ قفلة ${k.majorName}</button>
        <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName}</button>
      </div>
    </article>
  `).join("");

  const extraSections = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. الأوجه الثلاثة للسلم الصغير</span>
        <span class="k-ratio-chip">لماذا توجد 3 سلالم صغيرة؟</span>
      </div>
      <h4>الصغير الطبيعي والهارموني واللحني (في A صغير)</h4>
      <p>
        بينما يحتفظ الكبير بصورة واحدة ثابتة، تستخدم الموسيقى في الصغير ثلاث صيغ متكاملة؛ لأن الصغير الطبيعي يفتقر إلى نغمة حساسة أسفل القرار بنصف بُعد (<code>G → A</code> بُعد كامل، ليس بحدة <code>G♯ → A</code>):
      </p>
      <ul class="k-physics-list">
        <li><strong>الصغير الطبيعي (الإيولي):</strong> يأخذ دليل مقام الكبير النسبي كما هو (<code>A–B–C–D–E–F–G–A</code>). شعبي، طبيعي، وسلس.</li>
        <li><strong>الصغير الهارموني:</strong> يرفع الدرجة السابعة (<code>G → G♯</code>) ليصبح تآلف الدرجة الخامسة <strong>مسيطرة كبيرة حقيقية (E7)</strong>، ويولّد قفزة تعبيرية من 3 أنصاف أبعاد بين <code>F</code> و<code>G♯</code>.</li>
        <li><strong>الصغير اللحني:</strong> لتليين تلك القفزة للمغنين، يرفع الدرجة السادسة أيضاً صعوداً (<code>F → F♯, G → G♯</code>)؛ وفي الكلاسيك غالباً ما يعود للصغير الطبيعي هبوطاً بينما يحتفظ الجاز بالصيغة المرفوعة في الاتجاهين.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ A صغير طبيعي</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ A صغير هارموني</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ A صغير لحني</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. علاقات المقامات والانتقالات (Modulations)</span>
        <span class="k-ratio-chip">تغيير المقام</span>
      </div>
      <h4>كيف تتواصل المقامات وتنتقل بسلاسة؟</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>الصغير / الكبير النسبي (بفارق 3 أنصاف أبعاد)</strong>
          يتقاسمان النغمات ودليل المقام نفسه: <code>C كبير ↔ A صغير</code>، <code>G كبير ↔ E صغير</code>. والانتقال من مركز إلى آخر يبدو طبيعياً وسلساً.
        </div>
        <div class="physics-fact-item">
          <strong>الكبير / الصغير الموازي (درجة القرار نفسها)</strong>
          يحتفظان بدرجة القرار نفسها مع تبديل الكبير والصغير: <code>C كبير ↔ C صغير</code> (بفارق 3 بيمولات!). يمنح تحولات درامية مثل «ثالثة بيكاردي» الشهيرة.
        </div>
        <div class="physics-fact-item">
          <strong>المقامات المتقاربة (الجيران في الدائرة)</strong>
          تختلف المقامات المجاورة بخطوة واحدة (<code>C كبير ↔ G</code> أو <code>F</code>) في نغمة واحدة فقط. وتتيح التآلفات المشتركة (المحورية مثل <code>Am</code>) انتقالات خفية سلسة.
        </div>
        <div class="physics-fact-item">
          <strong>الوسائط الكروماتية والانتقال ببُعد كامل</strong>
          الانتقال بمسافة ثالثة (<code>C → Ab</code> أو <code>E</code>) يبدّل عدة علامات تحويل دفعة واحدة لأثر سينمائي ساحر؛ أما الصعود بنصف بُعد أو بُعد كامل في اللازمة الأخيرة فيضاعف الطاقة.
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ الموازي C ↔ Cm</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ وسيط كروماتي C → Ab → C</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. الآلات الناقلة للطبقة ولون المقام</span>
        <span class="k-ratio-chip">ممارسة الفرق</span>
      </div>
      <h4>لماذا لا تقرأ آلات النفخ دليل المقام نفسه الذي يقرؤه البيانو؟</h4>
      <p>
        بينما يقرأ البيانو والوتريات والفلوت <strong>بدرجة C (الصوت الفعلي)</strong>، صُممت كثير من آلات النفخ الناقلة للطبقة للحفاظ على مواضع الأصابع نفسها عبر الأحجام المختلفة:
      </p>
      <ul class="k-physics-list">
        <li><strong>آلات Bb (الترومبيت، الكلارينيت، التينور ساكسفون):</strong> نغمة <code>C</code> المكتوبة تُسمع فعلياً <code>Bb</code> (أخفض بثانية كبيرة في الترومبيت والكلارينيت، وفي التينور ساكسفون أخفض بأوكتاف إضافي). عندما تعزف الفرقة في <code>Bb كبير (2♭)</code>، يقرأ الترومبيت بسهولة في <code>C كبير (0 علامات)</code>!</li>
        <li><strong>آلات Eb (الألتو ساكسفون، الباريتون ساكسفون):</strong> نغمة <code>C</code> المكتوبة تُسمع فعلياً <code>Eb</code> (أخفض بسادسة كبيرة في الألتو ساكسفون، وفي الباريتون ساكسفون أخفض بأوكتاف إضافي). وعندما تعزف الفرقة في <code>Eb كبير (3♭)</code>، يقرأ الألتو ساكسفون في <code>C كبير</code>.</li>
        <li><strong>آلات F (الهورن الفرنسي، الكورنو الإنجليزي):</strong> نغمة <code>C</code> المكتوبة تُسمع أخفض بخامسة تامة، أي <code>F</code> الفعلية.</li>
      </ul>
      <p class="k-tip"><strong>«شخصية» المقام:</strong> قبل التعديل المتساوي، كانت فروق الضبط تمنح كل مقام مذاقاً مستقلاً (دفء <em>Db</em>، بريق <em>D</em>). واليوم تتقاسم المقامات الـ 12 النسب الرياضية نفسها، لكن الآلات الحقيقية لا تزال تلوّن كل مقام بطريقتها عبر الأوتار المطلقة ورنين الأنابيب والمدى الصوتي.</p>
    </article>
  `;

  return theoryIntro + `<div class="knowledge-list">${keyCards}</div>` + extraSections;
}
function renderModesReferenceHTML_AR(familyFilter = "all") {
  const list = MODES_ENCYCLOPEDIA_AR.filter(m => familyFilter === "all" || m.family === familyFilter);

  const introHeader = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">المبدأ الأساسي</span>
        <span class="k-ratio-chip">النسبي مقابل الموازي</span>
      </div>
      <h4>ما هو النمط (Mode) بالضبط؟</h4>
      <p>
        ينشأ <strong>النمط (Mode)</strong> عندما تستخدم مجموعة النغمات نفسها تماماً، ولكنك تختار نغمة مختلفة لتكون <strong>مركز الاستقرار (درجة القرار / التونيك)</strong>. ابقَ على المفاتيح البيضاء للبيانو فقط (نغمات C كبير)؛ كل نقطة بداية ترسم تسلسلاً جديداً من الأبعاد الكاملة والأنصاف: ابدأ من <code>D</code> فتحصل على <em>الدوري</em>، ومن <code>E</code> على <em>الفريجي</em>، ومن <code>F</code> على <em>الليدي</em>، ومن <code>G</code> على <em>الميكسوليدي</em>، ومن <code>A</code> على <em>الإيولي</em>، ومن <code>B</code> على <em>اللوكري</em>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. المقاربة النسبية (المفاتيح نفسها)</h5>
          <p>عملية لمعرفة جغرافية لوحة المفاتيح: «D دوري يستخدم مفاتيح C كبير نفسها». لكنها قد تربك الأذن في البداية لأن C لا تزال تمارس جاذبيتها.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. المقاربة الموازية (النغمة الأساسية نفسها!)</h5>
          <p><strong>مفتاح تدريب الأذن:</strong> اعزف الأنماط السبعة كلها بدءاً من <code>C</code>! عندها تكشف نغمة مميِّزة واحدة لون النمط فوراً (مثل <code>C → F♯</code> = ليدي، <code>C → Bb</code> = ميكسوليدي).</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">طيف الإشراق النمطي</span>
        <span class="k-ratio-chip">مشرق ← داكن</span>
      </div>
      <h4>الترتيب من الأكثر إشراقاً إلى الأكثر قتامة (وفق دائرة الخامسات)</h4>
      <p>
        رتّب الأنماط السبعة من الأكثر إشراقاً إلى الأكثر قتامة بدلاً من الدرجات 1–7: في كل خطوة <strong>تنخفض نغمة واحدة فقط بمقدار نصف بُعد</strong>، تماماً وفق ترتيب دائرة الخامسات:
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. ليدي (⁦♯4⁩)</span>
        <span class="mode-spec-chip">2. أيوني</span>
        <span class="mode-spec-chip">3. ميكسوليدي (⁦♭7⁩)</span>
        <span class="mode-spec-chip">4. دوري (⁦♭3, ♭7⁩)</span>
        <span class="mode-spec-chip">5. إيولي (+⁦♭6⁩)</span>
        <span class="mode-spec-chip">6. فريجي (+⁦♭2⁩)</span>
        <span class="mode-spec-chip is-dark">7. لوكري (+⁦♭5⁩)</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="تصفية الأنماط">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">الكل (9)</button>
      <button class="k-filter-pill ${familyFilter === "major" ? "active" : ""}" aria-pressed="${familyFilter === "major"}" data-mfilter="major">عائلة الكبير (3)</button>
      <button class="k-filter-pill ${familyFilter === "minor" ? "active" : ""}" aria-pressed="${familyFilter === "minor"}" data-mfilter="minor">عائلة الصغير (4)</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">تنويعات الصغير (2)</button>
    </div>
  `;

  const cards = list.map(m => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${m.family === "major" ? "tag-peach" : m.family === "minor" ? "tag-lilac" : "tag-sage"}">${m.familyLabel} • ${m.brightness}</span>
        <span class="k-ratio-chip">${m.formula}</span>
      </div>
      <h4>${m.name} (مثال على ${m.rootLabel})</h4>
      <p class="k-char">${m.stammton}</p>
      <p><strong>النغمة المميِّزة:</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>البنية:</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
      <p>${m.desc}</p>
      <p>${m.usage}</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-mode-scale="${m.id}">▶ السلم (${m.rootLabel})</button>
        <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ حلقة تآلفات: ${m.vamp}</button>
      </div>
    </article>
  `).join("");

  const tipsCard = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">التأليف والهارموني النمطي</span>
        <span class="k-ratio-chip">الحفاظ على مركز النمط</span>
      </div>
      <h4>كيف تؤلف نمطياً دون الانزلاق إلى السلم الكبير؟</h4>
      <ul class="k-physics-list">
        <li><strong>تجنّب ترايتون السلم الأم:</strong> ضمن نغمات C كبير، يشكّل <code>F</code> و<code>B</code> ترايتون G7 الذي يجذب الأذن فوراً نحو C. هل تؤلف على D دوري أو G ميكسوليدي؟ تجنّب الإلحاح على G7 → C كي يحافظ نمطك على مركزه.</li>
        <li><strong>اعتمد على حلقات من تآلفين:</strong> بدلاً من القفلات الوظيفية الطويلة، دع القطعة تتنفس بين تآلف القرار والتآلف المجاور الذي يضم <strong>النغمة المميِّزة</strong> (مثل <code>Cm – F</code> في C دوري لإبراز <code>A</code> المشرقة).</li>
        <li><strong>ثبّت القطعة بنغمة قرار مستمرة (Pedal):</strong> إبقاء خامسة مفتوحة في الباص يرسّخ المركز النمطي فوراً، فتبرز كل مسافة مميِّزة فوقها بوضوح تام.</li>
      </ul>
    </article>
  `;

  return introHeader + `<div class="knowledge-list">${cards}</div>` + tipsCard;
}
function renderNotationReferenceHTML_AR() {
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
        <span class="k-card-tag tag-peach">1. المدرج الموسيقي ذو الخطوط الخمسة</span>
        <span class="k-ratio-chip">الخطوط والمسافات</span>
      </div>
      <h4>كيف تُقرأ الموسيقى على الورق؟</h4>
      <p>
        يعمل التدوين الموسيقي كنظام إحداثيات: يمثل <strong>المحور العمودي</strong> الطبقة الصوتية (الأعلى = أحدّ، والأسفل = أعمق)، بينما يمثل <strong>المحور الأفقي</strong> الزمن المتدفق من اليسار إلى اليمين.
      </p>
      <ul class="k-physics-list">
        <li><strong>عدّ دائماً من الأسفل إلى الأعلى:</strong> يتكوّن المدرج الموسيقي من <strong>5 خطوط</strong> (من الخط 1 في الأسفل إلى الخط 5 في الأعلى) وبينها <strong>4 مسافات</strong>.</li>
        <li><strong>التناوب بين خط ومسافة:</strong> الانتقال من أي خط إلى المسافة الملاصقة له يعني دائماً الصعود أو الهبوط <strong>درجةً دياتونية واحدة</strong> (<code>C → D → E → F → G → A → B</code>).</li>
        <li><strong>لماذا يُعد المفتاح ضرورياً:</strong> دون مفتاح تبقى الخطوط صامتة: فالمفتاح هو الذي يثبّت <em>نغمة مرجعية دقيقة</em> على أحد الخطوط فتنتظم بقية النغمات تلقائياً.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. أسماء النغمات والأوكتافات</span>
        <span class="k-ratio-chip" dir="ltr">C3 • C4 • C5</span>
      </div>
      <h4>أيّ دو؟ أرقام الأوكتاف ودو الوسطى</h4>
      <p>
        تتكرّر النغمات السبع <code>دو ري مي فا صول لا سي</code> (<code>C D E F G A B</code>) على امتداد لوحة المفاتيح كلّها. لذلك يدلّ الاسم وحده على <em>أيّ</em> مفتاح في النمط هو المقصود، لا على <em>مكانه</em>. وبإضافة رقم الأوكتاف يتحدّد مفتاح واحد بعينه: <code>C4</code> ليس أيّ دو، بل هو دو الوسطى في البيانو.
      </p>
      <ul class="k-physics-list">
        <li><strong>كل أوكتاف يبدأ من دو:</strong> يمتدّ كل رقم أوكتاف من <code>دو</code> إلى <code>سي</code> ولا يتغيّر إلا عند الدو التالية. لذلك فإن السي الواقعة مباشرةً <em>تحت</em> <code>C4</code> هي <code>B3</code>.</li>
        <li><strong>الترميز العلمي (الدولي):</strong> دو الوسطى هي <code>C4</code>، ولا الدوزان <code>A4</code> = 440 Hz. بعد أوكتاف إلى الأعلى <code>C5</code>، وإلى الأسفل <code>C3</code>. يمتدّ البيانو من <code>A0</code> إلى <code>C8</code>.</li>
        <li><strong>الترميز الألماني (هلمهولتز):</strong> حروف كبيرة وصغيرة مع علامات. <code>C</code> (الأوكتاف الكبير) = C2، <code>c</code> (الأوكتاف الصغير) = C3، <code>c'</code> = C4، <code>c''</code> = C5، <code>c'''</code> = C6. وتحتها <code>C₁</code> (الكونترا، = C1) و<code>C₂</code> (= C0).</li>
        <li><strong>لماذا حروف كبيرة وصغيرة؟</strong> تعود هذه الأسماء إلى التدوين الألماني القديم للأرغن: كانت النغمات المنخفضة تُكتب بحروف كبيرة والأعلى بحروف صغيرة، ويُرسم خط فوق الحرف لكل أوكتاف أعلى. قاعدة سهلة للحروف الصغيرة: عدد العلامات + 3 = رقم الأوكتاف.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>مفتاح فا: C2 وC3 وC4</h5>
          <p>ثلاث نغمات دو بفارق أوكتاف: <code>C2</code> على الخط الإضافي الثاني في الأسفل، و<code>C3</code> في الفراغ الثاني، و<code>C4</code> على الخط الإضافي الأول في الأعلى.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C2</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ C3</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>مفتاح صول: C4 وC5 وC6</h5>
          <p>ويتابع مفتاح صول: <code>C4</code> على الخط الإضافي الأول في الأسفل، و<code>C5</code> في الفراغ الثالث، و<code>C6</code> على الخط الإضافي الثاني في الأعلى.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ C5</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ C6</button>
          </div>
        </div>
      </div>
      <p><strong>كل أوكتافات البيانو في لمحة:</strong></p>
      <ul class="k-physics-list">
        <li><strong>الأوكتاف 0</strong> (<code>C₂ – B₂</code>): فقط أخفض ثلاثة مفاتيح في البيانو، بدءًا من <code>A0</code> (27.5 Hz).</li>
        <li><strong>الأوكتاف 1</strong> (الكونترا، <code>C₁ – B₁</code>): أعمق نغمات الباص، مثل <code>E1</code> المنخفضة في الكونترباص والغيتار الباص (41 Hz).</li>
        <li><strong>الأوكتاف 2</strong> (الكبير، <code>C – B</code>): مثل وتر دو في التشيلو ونغمة مي المنخفضة (<code>E2</code>) في الغيتار.</li>
        <li><strong>الأوكتاف 3</strong> (الصغير، <code>c – b</code>): المنطقة الأساسية لأصوات الرجال؛ أخفض نغمة في الكمان هي <code>G3</code>.</li>
        <li><strong>الأوكتاف 4</strong> (<code>c' – b'</code>): دو الوسطى ولا الدوزان <code>A4</code> = 440 Hz.</li>
        <li><strong>الأوكتاف 5</strong> (<code>c'' – b''</code>): أصوات النساء الحادّة والفلوت والكمان.</li>
        <li><strong>الأوكتاف 6</strong> (<code>c''' – b'''</code>): البيكولو وأعلى نغمات السوبرانو – ملكة الليل تصل حتى <code>F6</code>.</li>
        <li><strong>الأوكتاف 7</strong> (<code>c'''' – b''''</code>)، ولا يعلوه إلا <code>C8</code>، أعلى مفتاح في البيانو.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>في هذا التطبيق:</strong> تتبع الأسماء تحت النوتات إعداد «تسمية النغمات» في إعدادات التطبيق: «الدولية» يعرض <code>C4</code> و<code>F♯5</code> و<code>B2</code>، و«الألمانية» يعرض <code>c'</code> و<code>fis''</code> و<code>H</code>.</div>
        <div><strong>انتبه مع لوحات المفاتيح وبرامج DAW:</strong> بعض البرامج والآلات (مثل Ableton Live أو لوحات Yamaha) تسمّي دو الوسطى <code>C3</code> بدلًا من <code>C4</code>. رقم MIDI لا يحتمل اللبس: دو الوسطى هي دائمًا النغمة 60.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. المفاتيح الثلاثة الرئيسية (والمفاتيح الخاصة)</span>
        <span class="k-ratio-chip">صول • فا • دو (الألتو)</span>
      </div>
      <h4>ثلاث نوافذ على لوحة المفاتيح نفسها</h4>
      <p>
        يُظهر الخط المضاء بالبرتقالي <strong>نقطة الارتكاز المرجعية</strong> لكل مفتاح. احفظ هذا المرجع الوحيد لتستنتج كل الخطوط والمسافات المجاورة بسرعة.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>مفتاح صول (G Clef)</h5>
          <p>يلتف حلزونه الأوسط حول <strong>الخط الثاني من الأسفل = G4</strong>. وهو المعيار للغناء (سوبرانو/ألتو)، والكمان، والفلوت، والترومبيت، والجيتار، واليد اليمنى للبيانو.</p>
          <p><strong>مرجع سريع (من الأسفل للأعلى):</strong> الخطوط <em>E – G – B – D – F</em>؛ والمسافات <em>F – A – C – E</em>.</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ استمع لمرجع G4</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>مفتاح فا (F Clef)</h5>
          <p>تحيط نقطتاه بـ<strong>الخط الرابع من الأسفل = F3</strong>. لا غنى عنه لليد اليسرى للبيانو، والتشيلو، والكونتراباص، وجيتار الباص، والترومبون، والأصوات الجهيرة.</p>
          <p><strong>مرجع سريع (من الأسفل للأعلى):</strong> الخطوط <em>G – B – D – F – A</em>؛ والمسافات <em>A – C – E – G</em>.</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ استمع لمرجع F3</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>مفتاح الألتو / دو (الخط الثالث)</h5>
          <p>يشير منتصفه تماماً إلى <strong>الخط الثالث (الأوسط) = دو الوسطى (C4)</strong>. وهو المفتاح الطبيعي للفيولا في الأوركسترا والعديد من المدونات متعددة الأصوات.</p>
          <p><strong>حيلة التماثل:</strong> فوق <code>C4</code> الوسطى تقع <em>E</em> (الرابع) و<em>G</em> (الخامس)، وتحتها مباشرة تقع <em>A</em> (الثاني) و<em>F</em> (الأول).</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ استمع لمرجع C4</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>دو الوسطى (C4) نفسها تربط المفاتيح الثلاثة:</strong> في <strong>مفتاح صول</strong> تقع على الخط الإضافي الأول <em>أسفل</em> المدرج؛ وفي <strong>مفتاح الألتو</strong> في <em>المنتصف تماماً (الخط 3)</em>؛ وفي <strong>مفتاح فا</strong> على الخط الإضافي الأول <em>أعلى</em> المدرج.</div>
        <div><strong>المفاتيح الخاصة (نظرة سريعة):</strong> يضع <strong>مفتاح التينور (دو على الخط الرابع)</strong> دو الوسطى على الخط الرابع لمقاطع التشيلو والباصون والترومبون العالية؛ أما مفاتيح الأوكتاف (مفتاح صول مع رقم 8 صغير أسفله أو أعلاه) فتجنّب الجيتار والبيكولو تكدس الخطوط الإضافية.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. حتى 3 خطوط إضافية</span>
        <span class="k-ratio-chip">±3 خطوط إضافية</span>
      </div>
      <h4>القراءة أعلى وأسفل المدرج دون عدٍّ بطيء</h4>
      <p>
        عندما تتجاوز النغمات الخطوط الخمسة، تمدّد خطوط قصيرة تُسمى <strong>الخطوط الإضافية (Ledger Lines)</strong> المدرجَ موضعياً. هنا تتدرب حتى <strong>3 خطوط إضافية صعوداً وهبوطاً</strong> — وهو المدى الفعلي لمدونات الأوركسترا والبيانو.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>مفتاح صول: ±3 خطوط إضافية</h5>
          <p>يساراً: الخطوط الإضافية 3 و2 و1 في الأسفل (<code>F3 – A3 – C4</code>)؛ في الوسط: <code>B4</code>؛ يميناً: الخطوط الإضافية 1 و2 و3 في الأعلى (<code>A5 – C6 – E6</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>مفتاح فا: العمق الجهير والمدى اللحني العالي</h5>
          <p>في الأسفل: تهبط 3 خطوط إضافية حتى <code>A1</code>؛ وفي الأعلى: تصعد عبر دو الوسطى (<code>C4</code>) إلى <code>E4</code> و<code>G4</code>.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>احفظ نقطتي ارتكاز خارج المدرج:</strong> ثبّت الخط الإضافي الأول والثاني في ذهنك (مثل <code>C4</code> و<code>A3</code> أسفل مفتاح صول، و<code>A5</code> و<code>C6</code> أعلاه) لتتعرف فوراً على كل درجة مجاورة.</li>
        <li><strong>انتبه لقفزات الثالثة:</strong> الانتقال من خط إضافي إلى الخط الإضافي التالي مباشرة يقفز دائماً مسافة <strong>ثالثة</strong> (بنفس مبدأ تكديس التآلفات).</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. علامات التحويل وأنظمة التسمية</span>
        <span class="k-ratio-chip">♯ • ♭ • B مقابل H</span>
      </div>
      <h4>المفاتيح السوداء، الترادف الإنهارموني، والفارق الألماني</h4>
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
            <li><strong>الدييز (<code>♯</code>):</strong> يرفع النغمة <strong>نصف بُعد واحد</strong> (المفتاح الأيمن). فتصبح <code>F</code> ← <code>F♯</code>.</li>
            <li><strong>البيمول (<code>♭</code>):</strong> يخفض النغمة <strong>نصف بُعد واحد</strong> (المفتاح الأيسر). فتصبح <code>G</code> ← <code>G♭</code>.</li>
            <li><strong>الترادف الإنهارموني:</strong> على البيانو، <code>F♯</code> و<code>G♭</code> هما المفتاح الأسود نفسه تماماً، وتتغيّر الكتابة فقط تبعاً للوظيفة الهارمونية.</li>
            <li><strong>انتبه للتدوين الألماني:</strong> في التدوين الألماني يُكتب مفتاح <em>B</em> الأبيض بالحرف <strong>H</strong>، بينما تُكتب <em>B♭</em> بالحرف <strong>B</strong>! يمكنك التبديل بين النظامين بسهولة في <em>إعدادات التطبيق</em>.</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. دليل المقام والقراءة الفورية</span>
        <span class="k-ratio-chip">دليل ♯/♭ + ♮</span>
      </div>
      <h4>عندما تسري علامات التحويل على المدرج بأكمله</h4>
      <p>
        بدلاً من تكرار كتابة <code>♯</code> أو <code>♭</code> أمام كل نغمة، يوضع دليل المقام <strong>بجانب المفتاح مباشرة</strong> ليعدّل تلك الدرجات تلقائياً في <strong>جميع الأوكتافات</strong> حتى تظهر علامة بيكار (<code>♮</code>) تلغيه.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>مقامات الدييز (الترتيب: F – C – G – D – A – E)</h5>
          <p>في <strong>D كبير (2♯)</strong> تصبح كل <code>F</code> ← <code>F♯</code> وكل <code>C</code> ← <code>C♯</code>؛ وعلامة البيكار (<code>♮</code>) أمام النغمة الثالثة وحدها تعيد F الطبيعية.</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>مقامات البيمول (الترتيب: B – E – A – D – G – C)</h5>
          <p>في <strong>E♭ كبير (3♭)</strong> تحكم <code>B♭</code> و<code>E♭</code> و<code>A♭</code> المدرج منذ البداية حتى تلغيها علامة بيكار (<code>♮</code>) محتملة.</p>
        </div>
      </div>
    </article>
  `;
}
function renderPhysicsReferenceHTML_AR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. كيف ينشأ الصوت والنغمات</span>
        <span class="k-ratio-chip">نحو 343 m/s</span>
      </div>
      <h4>من اهتزاز الهواء إلى الموجة الجيبية</h4>
      <p>
        انقر وتراً على الجيتار أو ابدأ بالدندنة، وسيهتز شيء ما ذهاباً وإياباً بسرعة. هذه الاهتزازات الدقيقة تدفع جزيئات الهواء المجاورة — فتبعث موجة ضغط عبر الغرفة بسرعة تقارب <strong>343 متراً في الثانية</strong>. وحين تصل تلك الموجة إلى أذنك، تهتز طبلة الأذن بالإيقاع نفسه تماماً ليحوّله دماغك إلى موسيقى.
      </p>
      <p>
        تخيّل أرجوحة في حديقة تنساب ذهاباً وإياباً بسلاسة بلا أي ارتجاج: إذا رسمت تلك الحركة اللطيفة صعوداً وهبوطاً عبر الزمن، تحصل على <strong>موجة جيبية</strong> (<em>منحنى الجيب</em>). إنها أنقى لبنة في الطبيعة — <strong>تردد واحد فقط</strong> بلا أي إضافات. أما الآلات الحقيقية فتهتز بأشكال أكثر تعرجاً لأنها تمزج العديد من الموجات الإضافية معاً في وقت واحد.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>موجة جيبية نقية (تردد واحد)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>منحنى سلس بلا أي زوايا حادة — يبدو نقياً ومحايداً مثل الشوكة الرنانة أو الصفير الناعم.</span>
        </div>
        <div class="wave-compare-card">
          <strong>نغمة حقيقية (أساسية + توافقيات)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>تتراكب عدة موجات جيبية معاً. وتلك القمم والمنخفضات هي ما يمنح كل آلة صوتها المميز.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>الهرتز (Hz) = السرعة</strong>
          <span><code>65 Hz</code> (<code>C2</code> العميقة) تهتز 65 مرة في الثانية — موجة هوائية طولها الفعلي <strong>5.24 أمتار</strong>! أما <code>440 Hz</code> (<code>A4</code>) فتتقلص إلى <strong>78 سم</strong> فقط.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>الأوكتاف = ضعف السرعة</strong>
          <span>تتبع أذنك النسب لا الهرتز الخام: القفز <code>220 → 440 Hz</code> (+220 Hz) و <code>440 → 880 Hz</code> (+440 Hz) يمنحان الإحساس نفسه تماماً — نسبة 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>السعة = شدة الصوت</strong>
          <span>مدى قوة اندفاع الموجة ذهاباً وإياباً (بالديسيبل، dB) يتحكم في العلوّ دون تغيير الطبقة الصوتية إطلاقاً.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>شكل الموجة = الجرس الصوتي</strong>
          <span>موجة ناعمة = دافئة شبيهة بالفلوت. موجة مسننة = حادة ومشرقة مثل الترومبيت أو الجيتار الكهربائي المشوَّه.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>استمع – قفزات الأوكتاف وأشكال الموجة على C4 (261.6 Hz):</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ موجة جيبية نقية</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ مثلثية (أنعم)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ سنّ منشار (حادة)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. طيف الترددات</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>البصمة الصوتية: ماذا يوجد فعلياً داخل النغمة؟</h4>
      <p>
        إذا عزف بيانو وجيتار نغمة <code>C4</code> نفسها بالضبط، تميّز بينهما في جزء من الثانية — مع أن الطبقة الأساسية متطابقة! والسر هو <strong>طيف الترددات</strong>: كل نغمة في العالم الحقيقي هي مجموعة كاملة من الموجات الجيبية التي ترنّ معاً في اللحظة نفسها.
      </p>
      <p>
        تخيّل الطيف (مثل محلل الـ EQ في تطبيق الموسيقى) كصورة أشعة سينية للصوت: في أقصى اليسار تقف النغمة الأساسية (<code>1×</code>)، وتمتد نحو اليمين توافقياتها الأسرع (من <code>2×</code> إلى <code>10×</code>). اختر صوتاً أدناه لترى وصفته وتسمعها:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>نغمة جيبية نقية:</strong> عمود واحد منفرد عند 1× — صفر توافقيات. تبدو فائقة الصفاء، شبه معقّمة، بلا أي ترددات أعلى تلوّن الصوت.">▶ موجة جيبية (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>بيانو (عينة):</strong> نغمة أساسية قوية مدعومة بتوافقيات سفلية مستديرة تتلاشى بلطف كلما صعدنا — مما يمنح البيانو جسمه الدافئ الممتلئ.">▶ عينة بيانو (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>جيتار (عينة):</strong> الأوتار المنقورة تحشد طاقة أكبر بوضوح في الأعمدة الوسطى والعليا — وهناك تعيش لمعة النقر والهجوم الواضح.">▶ عينة جيتار (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>وتريات (عينة):</strong> يُبقي القوس حتى التوافقيات العالية (6×–10×) نشطة باستمرار — ليصنع بريقاً حريرياً يخترق المزيج بسهولة.">▶ عينة وتريات (C4)</button>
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
          <strong>نغمة جيبية نقية:</strong> عمود واحد منفرد عند 1× — صفر توافقيات. تبدو فائقة الصفاء، شبه معقّمة، بلا أي ترددات أعلى تلوّن الصوت.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>الباس العميق والباس (20 – 250 Hz)</strong>
          <span>طبول الكيك وخطوط الباس والأساس المنخفض. موجات طويلة تشعر بها في صدرك قبل أن تحللها أذنك.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>الترددات الوسطى والدفء (250 Hz – 2 kHz)</strong>
          <span>الغناء وجسم البيانو وتآلفات الجيتار. هذه المنطقة تبني الامتلاء — والإفراط فيها يجعل الصوت مكتوماً.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>الحضور والوضوح (2 – 6 kHz)</strong>
          <span>الحروف الساكنة («ت»، «ك»)، نقر الريشة، فرقعة السنير. الأذن البشرية شديدة الحساسية في هذا النطاق.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>الهواء والبريق (6 – 20 kHz)</strong>
          <span>رنين الصنوج ونفَس الغناء ولمعان الترددات العليا الممتدة حتى الحد الأقصى لسمع الإنسان.</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. مختبر الموجات التفاعلي</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ إيقاف الموجة</button>
      </div>
      <h4>شاهِد موجتين تندمجان مباشرةً</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        الخطوط المتقطعة تحدد <strong>دورة كاملة واحدة للنغمة الأساسية (خضراء)</strong>. وتحتها <strong>النغمة الثانية (برتقالية)</strong> — بينما يرسم المسار 3 في الأسفل <strong>موجتهما المدمجة</strong> في الزمن الحقيقي تماماً كما تصل إلى طبلة أذنك.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_AR["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">أوكتاف (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">خامسة (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">رابعة (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">ثالثة كبيرة (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">ثالثة صغيرة (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">سادسة كبيرة (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">ترايتون (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">ثانية صغيرة (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. سلم الطبيعة الفطري</span>
        <span class="k-ratio-chip">1× إلى 12× الأساسية</span>
      </div>
      <h4>الموجات الموقوفة وسلسلة النغمات التوافقية (1–12)</h4>
      <p>
        ثبّت وتر جيتار من طرفيه وانقره: بما أن الطرفين ثابتان، يهتز الوتر طبيعياً كقوس كامل واحد <strong>وفي الوقت نفسه</strong> ينقسم إلى نصفين (أسرع 2×)، وأثلاث (أسرع 3×)، وأرباع (أسرع 4×)… وهذا يعني أن نغمة واحدة تحتوي سراً على سلم كامل من التوافقيات!
      </p>
      <p>
        انقر البطاقات أدناه! لاحظ النغمتين المظللتين بالبنفسجي <strong>7</strong> و <strong>11</strong> («فا الألبورن» الشهيرة): تقعان <em>في الفراغات بين</em> مفاتيح البيانو — توافقيات طبيعية خام.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_AR.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">التوافقية #${ot.num}</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>لماذا يبدو التآلف الكبير راسخاً جداً؟</strong> التوافقيات <strong>4 : 5 : 6</strong> تكوّن تلقائياً تآلفاً كبيراً مشرقاً بالقرب من الأسفل. أما التآلف الصغير النقي فيختبئ أعلى بكثير عند <strong>10 : 12 : 15</strong>!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_AR.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ السلسلة الكاملة (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ نواة الكبير (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ نواة الصغير (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. التذبذب الصوتي (Beating)</span>
        <span class="k-ratio-chip">الفرق بالـ Hz = نبضة/ث</span>
      </div>
      <h4>الموجات المتموّجة: دوزنة الأوتار بالأذن</h4>
      <p>
        اعزف وترين مدوزنين بشكل متقارب جداً، وستتطابق قممهما الموجية للحظة (سعة مضاعفة، أي أعلى صوتاً)، ثم تتصادم معكوسةً (فتخفت لحظياً). هذا النبض البطيء «وا-وا-وا» يُسمّى <strong>التذبذب الصوتي (Beating)</strong>. وعدد النبضات التي تسمعها في الثانية يساوي تماماً <strong>الفرق بالهرتز</strong> بين النغمتين — وما إن يتطابقا في الدوزنة حتى يختفي التموج تماماً!
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · ثبات تام)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · نبضتان/ث)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · رفرفة سريعة)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · احتكاك خشن)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. الدوزنة وتسوية البيانو</span>
        <span class="k-ratio-chip">فارق +23.5 سنت</span>
      </div>
      <h4>لماذا لا يوجد بيانو على وجه الأرض «نقيّاً تماماً»؟</h4>
      <p>
        مفارقة رياضية عجيبة: ركّب 12 خامسة نقية رياضياً (3:2) على التوالي، وستتجاوز 7 أوكتافات نقية بنحو <strong>23.5 سنت</strong>! فإذا دوزنت بيانو بدقة نقية تماماً لدو الكبير، ستبدو السلالم البعيدة مثل F# الكبير نشازاً مؤلماً.
      </p>
      <p>
        الحل الذكي وراء الموسيقى الحديثة هو <strong>التعديل المتساوي (Equal Temperament)</strong>: يُقسَّم الأوكتاف إلى 12 خطوة صغيرة متساوية تماماً. وهكذا تعمل كل أغنية في أي سلم — وإن كانت الثالثة الكبيرة على البيانو (C–E) أعلى بـ <strong>14 سنتاً</strong> من النسبة الطبيعية النقية. قارن الدوزنة الطبيعية النظرية بعينات البيانو الحقيقية:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>الدوزنة الطبيعية النقية (5:4)</h5>
          <p>بلا أي تذبذب — تذوب معاً بنعومة، لكنها لا تعمل بصفاء عبر جميع السلالم:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ ثالثة نقية (5:4 · ثابتة)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ تآلف دو الكبير النقي</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>البيانو / التعديل المتساوي (+14 سنت)</h5>
          <p>عينات بيانو استوديو حقيقية: بريق لطيف — قابلة للعزف بصفاء في جميع السلالم الـ 12:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ ثالثة البيانو (عينة C4 + E4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ دو الكبير بالبيانو (عينة)</button>
        </div>
      </div>
    </article>
  `;
}
function renderRhythmInstrumentsHTML_AR(filterCat = "all") {
  const ensembleCard = `
    <div class="article-highlight-box" style="margin-bottom:0.2rem;">
      <h4>كيف تتقاسم الآلات الإيقاعية نمطاً واحداً (توزيع الترددات):</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-dark); line-height:1.4;">
        ليبقى الإيقاع واضحاً، تشغل كل آلة نطاقها الصوتي الخاص: <strong>الكيك</strong> في الأسفل، <strong>السنير</strong> ينفجر في الوسط، و<strong>الهاي-هات والشيكر</strong> يتألقان في الأعلى.
      </p>
      <div class="k-btn-row" style="margin-top:0.35rem;">
        <button class="btn-tool" data-play-rhythm="band-groove">▶ إيقاع الفرقة الكامل (كيك + سنير + هاي-هات + شيكر)</button>
      </div>
    </div>
  `;

  const items = RHYTHM_INSTRUMENTS_DATA_AR.filter(item => filterCat === "all" || item.category === filterCat);
  return (filterCat === "all" ? ensembleCard : "") + items.map(item => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${item.tagClass}">${item.tag}</span>
        <span class="k-ratio-chip">${item.role.split("(")[0].trim()}</span>
      </div>
      <h4>${item.name}</h4>
      <p><strong>الدور:</strong> ${item.role}</p>
      <p>${item.desc}</p>
      ${item.rhythmKey ? `
        <div class="k-btn-row">
          <button class="btn-tool" data-play-rhythm="${item.rhythmKey}">▶ ${item.btnLabel}</button>
        </div>
      ` : ""}
    </article>
  `).join("");
}
function renderRhythmReferenceHTML_AR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. النبض والأوزان الإيقاعية</span>
        <span class="k-ratio-chip">الوزن الإيقاعي</span>
      </div>
      <h4>ما الذي يُمسك كل قطعة موسيقية في الزمن؟</h4>
      <p>
        تتنفس كل الموسيقى تقريباً بنبض قلب ثابت يُسمّى <strong>النبض (Pulse / Beat)</strong>. وتُقاس سرعة ذلك النبض بوحدة <strong>BPM</strong> (<em>نبضة في الدقيقة</em>). ويجمع <strong>الوزن الإيقاعي</strong> تلك النبضات في موازير متكررة — تُحسّ بأوضح صورة عند <strong>النبضة القوية الأولى (النبضة 1)</strong>.
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>وزن 4/4 (الوزن الشائع)</strong>
          <span>أربع نبضات نوار (ربع) في كل مازورة (<strong>1</strong>–2–3–4). العمود الفقري لمعظم موسيقى البوب والروك والهيب هوب والفانك.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>وزن 3/4 (وزن الفالس)</strong>
          <span>ثلاث نبضات نوار في كل مازورة (<strong>1</strong>–2–3). دوّار ومتمايل (<em>الدانوب الأزرق</em>، <em>Piano Man</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>وزن 6/8 (المركّب الثنائي)</strong>
          <span>ستة أثمان مجمّعة في ثلاثيتين متدحرجتين (<strong>1</strong>-2-3-<strong>4</strong>-5-6): الإحساس المميز للبالاد الجارفة (<em>Nothing Else Matters</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>وزن 5/4 (الوزن الفردي)</strong>
          <span>تجميع غير متماثل 3 + 2 (أو 2 + 3)، شهير من معزوفة الجاز الكلاسيكية <em>Take Five</em> لديف بروبيك ولحن <em>Mission: Impossible</em>.</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4 شائع</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4 فالس</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8 متدحرج</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4 فردي (3+2)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. قيم النغمات والتقسيمات</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>كيف تنقسم نبضة واحدة؟</h4>
      <p>
        بينما يثبّت طبل الكيك النبض الرئيسي المستقر، يقطّع العازفون كل نبضة إلى تموجات أصغر (<strong>التقسيم / Subdivision</strong>). وإضافة <strong>نقطة</strong> مباشرةً بعد النغمة تطيل مدتها بمقدار نصفها مجدداً — فتصنع قفزات «طويل–قصير» مميزة.
      </p>
      <ul class="k-physics-list">
        <li><strong>المستديرة والبيضاء (الكاملة والنصف):</strong> امتدادات رحبة تستغرق 4 نبضات أو نبضتين على التوالي.</li>
        <li><strong>النوار (الأرباع):</strong> مباشرةً على كل نبضة رئيسية (<em>1 – 2 – 3 – 4</em>).</li>
        <li><strong>الأثمان:</strong> ضربتان متساويتان في كل نبضة (<em>1-و – 2-و</em>).</li>
        <li><strong>الثلاثيات (Triplets):</strong> ثلاث نغمات متساوية مضغوطة بانتظام داخل نبضة واحدة (<em>1-تري-بليت – 2-تري-بليت</em>).</li>
        <li><strong>أسداس العشر:</strong> أربع ضربات حادة في كل نبضة (<em>تا-كا-دي-مي</em>) — المحرك وراء إيقاعات الفانك والهاي-هات في التراب.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ أرباع (1×)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ أثمان (2×)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ ثلاثيات (3×)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ أسداس عشر (4×)</button>
      </div>
    </article>

    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. عجلة الإيقاع</span>
        <span class="k-ratio-chip">9 أشكال · نبضة واحدة</span>
      </div>
      <h4>اسمع كل التقسيمات فوق النبض الثابت نفسه</h4>
      <p>
        تحافظ نغمة الربع في الوسط على نبض ثابت. المس أي شكل في الخارج للانتقال بسلاسة في النبضة التالية — أو شغّل <strong>الجولة التلقائية</strong> باتجاه عقارب الساعة.
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. الغروف، الباكبيت والسوينغ</span>
        <span class="k-ratio-chip">على النبضة ضد خارجها</span>
      </div>
      <h4>لماذا يختلف إحساس مازورة 4/4 نفسها كالليل والنهار؟</h4>
      <p>
        ما إذا كان الإيقاع يسير كمارش صارم أم يجعل رأسك يتمايل فوراً يتوقف على موضع النبرات القوية:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>المارش مقابل الباكبيت (2 و 4)</h5>
          <p>إبراز النبضتين <strong>1 و 3</strong> يبدو كمارش نحاسي. اقلب ضربة السنير إلى <strong>2 و 4</strong> (<em>الباكبيت</em>) فيولد البوب والروك والسول الحديث!</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ مارش (1 و 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ باكبيت (2 و 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>السنكوب والسوينغ / الشافل</h5>
          <p>ينقل <strong>السنكوب</strong> النبرة إلى الأجزاء الضعيفة بين النبضات («و»). وفي <strong>السوينغ</strong>، تتدحرج الأثمان بشكل غير متساوٍ (بنسبة تقارب 2:1 ثلاثية بدلاً من 1:1 المستقيمة).</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ غروف بسنكوب</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ إحساس السوينغ</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. تعدد الإيقاعات وأغانٍ مرجعية</span>
        <span class="k-ratio-chip">3 ضد 2</span>
      </div>
      <h4>ساعتان في آنٍ واحد + أغانٍ أيقونية</h4>
      <p>
        <strong>تعدد الإيقاعات (Polyrhythm)</strong> يضع شبكتين نبضيتين متقابلتين فوق بعضهما في الوقت نفسه — وأشهرها <strong>3 ضد 2</strong> (يقسّم الخشب الإيقاعي المازورة إلى 3 بينما يضرب طبل الباس ضربتين متساويتين عبر المدة نفسها بالضبط). هل تذكر الفيزياء والصوت؟ تلك النسبة <code>3:2</code> نفسها في الطبقة الصوتية هي الخامسة التامة!
      </p>
      <div class="k-meta-box">
        <strong>اربِط الأوزان بأغانٍ لا تُنسى:</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>وزن 4/4:</strong> «We Will Rock You» (Queen) • «Billie Jean» (مايكل جاكسون)</li>
          <li><strong>وزن 3/4:</strong> «Piano Man» (بيلي جويل) • فالس فيينا الكلاسيكي</li>
          <li><strong>وزن 6/8:</strong> «Nothing Else Matters» (Metallica) • «We Are the Champions» (Queen)</li>
          <li><strong>وزن 5/4:</strong> «Take Five» (ديف بروبيك) • «Mission: Impossible»</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ استمع لتعدد إيقاعات «3 ضد 2»</button>
      </div>
    </article>
  `;
}
function renderSingAndPlayReferenceHTML_AR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. لماذا يتعثر التنسيق في البداية؟</span>
        <span class="k-ratio-chip">الطيار الآلي والتركيز</span>
      </div>
      <h4>لماذا يبدو الغناء أثناء العزف صعباً للغاية في البداية؟</h4>
      <p>
        لحظة تعزف وتغني في آنٍ واحد، يتقاسم نظامان مستقلان تماماً النبض نفسه: <strong>يداك</strong> (الذاكرة العضلية، مواضع التآلفات، الإيقاع) و<strong>صوتك</strong> (التنفس، الضبط الصوتي، الكلمات). ولا تستطيع الذاكرة العاملة إدارة مهمتين جديدتين بالكامل تحت المجهر في الثانية نفسها.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>ضع طرفاً واحداً على الأقل في وضع الطيار الآلي</strong>
          ما دام الصوت واليدان يتصادمان، فهذا يعني أن دماغك لا يزال يقود كليهما بوعي كامل. الحل: كرّر المرافقة (أو الخط الغنائي) حتى تنساب تلقائياً مثل صعود السلالم.
        </div>
        <div class="physics-fact-item">
          <strong>ثبّت الإيقاع قبل النغمات</strong>
          معظم التعثرات إيقاعية وليست لحنية! عندما يقع مقطع لفظي بين ضربتين، تتجمد اليدان إلى أن يتطابق الإيقاعان بوضوح.
        </div>
        <div class="physics-fact-item">
          <strong>دندن أولاً على «لا» أو «دو»</strong>
          تذكّر الكلمات يستهلك قدراً هائلاً من الطاقة الذهنية. دندنة اللحن بمقطع محايد واحد يفتح فوراً مساحة للضبط الصوتي والإيقاع.
        </div>
        <div class="physics-fact-item">
          <strong>نبض داخلي واحد مشترك</strong>
          دع نقرة قدم خفيفة أو المترونوم يتولى القيادة: لا الصوت يلاحق اليدين ولا اليدان تنتظران الصوت؛ بل <em>كلاهما</em> يستجيب للنبض نفسه.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. تدريب منهجي في 5 خطوات</span>
        <span class="k-ratio-chip">منهج خطوة بخطوة</span>
      </div>
      <h4>الروتين المثبت من 5 خطوات لأي أغنية</h4>
      <p>
        بدلاً من البدء دوماً من المازورة الأولى والتعثر عند الموضع نفسه، قسّم التنسيق بإيجاز إلى خمس خطوات عملية:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. اختبار المحادثة (أتمتة اليدين):</strong> كرّر المرافقة في حلقة لمدة 1–2 دقيقة حتى تتمكن من العد بصوت عالٍ حتى 20 أو التحدث بأريحية أثناء العزف. إن توقفت يداك عند الكلام، امنح الآلة 5 دقائق منفردة إضافية.
        </li>
        <li>
          <strong>2. إلقاء الكلمات على الإيقاع:</strong> أثناء عزف تآلفاتك، <strong>اقرأ الكلمات بصوت كلام عادي وبدقة إيقاعية تامة</strong>. إزالة اللحن تكشف فوراً أي المقاطع تقع على النبضات وأيها تقع بينها.
        </li>
        <li>
          <strong>3. تحديد نقاط الالتقاء الجسدية:</strong> ضع علامات واضحة: <em>«الإبهام يضرب الباص مع كلمة “ليل”»</em> أو <em>«كلمة “حر” تقع على الضربة الصاعدة بين 2 و3»</em>. يرتبط الدماغ بسهولة بنقاط الارتكاز الملموسة!
        </li>
        <li>
          <strong>4. بسّط التآلفات وكرّر مازورة أو مازورتين:</strong> ابدأ حرفياً بـ<strong>تآلف واحد ممتد على النبضة 1 فقط</strong> وغنِّ فوقه بحرية. وعندما يستقر، أضف النبضة 3 ثم استعد الإيقاع الكامل — دائماً في حلقات صغيرة من مازورة إلى مازورتين!
        </li>
        <li>
          <strong>5. الحركة البطيئة (60%) و«الغناء الشبح»:</strong> اخفض السرعة إلى النصف تقريباً. في المداخل الصعبة، حرّك شفتيك باللحن صمتاً أو اسمعه داخلياً خلال دورة، ثم دندنه في الدورة التالية، ثم غنّه بثقة.
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. تمارين الاستقلالية اليومية</span>
        <span class="k-ratio-chip">جرّب الآن</span>
      </div>
      <h4>6 تمارين عملية للتنسيق والاستقلالية</h4>
      <p>
        خمس إلى ثماني دقائق مع تمرين أو اثنين من هذه التمارين قبل أغنياتك تمنحك استقلالية أسرع بكثير من التكرار العشوائي:
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>التمرين 1 – اختبار الكلام والعد:</strong> اعزف تتابعاً سلساً من أربعة تآلفات (<code>I – V – vi – IV</code>) بإيقاع منتظم بينما تقرأ نصاً قصيراً بصوت عالٍ أو تعد تنازلياً من 20 إلى 1. القاعدة: لا يجوز للإيقاع أن يختل ملليمتراً واحداً.
        </li>
        <li>
          <strong>التمرين 2 – تآلفات النبضة الأولى:</strong> اعزف كل تآلف مرة واحدة فقط على النبضة 1 (كنغمة مستديرة ممتدة) وغنِّ المقطع كاملاً فوق هذا الرنين المفتوح. يطوّر التعبير وإدارة التنفس وانتقال التآلفات بهدوء.
        </li>
        <li>
          <strong>التمرين 3 – نغمة قرار بخامسة ثابتة (Drone):</strong> أبقِ على قرار + خامسة بسيطة (<code>C3 + G3</code>) على آلتك وغنِّ فوقها ألحاناً أو مسافات. يدرب الأذن دون إرهاق اليد اليسرى.
        </li>
        <li>
          <strong>التمرين 4 – المداخل المبكرة وفخ «4-و»:</strong> في البوب والسول يدخل الغناء غالباً <em>مبكراً</em> بنصف نبضة (على <code>4-و</code>) بينما يتغير الجيتار أو البيانو على النبضة 1 تماماً. انقر نبضات ربع منتظمة بينما تبدأ الجملة الغنائية على «و».
        </li>
        <li>
          <strong>التمرين 5 – باص متحرك مقابل نغمة غنائية ثابتة:</strong> عزّز خط باص بسيطاً متحركاً (مثل <code>C – F – G – C</code>) بينما يثبت صوتك على نغمة واحدة (<code>G</code>، تصير فوق F تاسعة للحظة) — أو اعكس الأمر: ثبّت تآلفاً واحداً وغنِّ سلماً صعوداً وهبوطاً.
        </li>
        <li>
          <strong>التمرين 6 – فحص الـ 20 ثانية بالهاتف:</strong> سجّل حلقة قصيرة بهاتفك واستمع إليها فوراً. سماع نفسك من الخارج يكشف النبضات الضائعة أو التسارع في اللحظة نفسها.
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ تمرين 1: إيقاع للتحدث فوقه</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ تمرين 3: قرار ثابت + لحن</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ تمرين 4: النبض مقابل الدخول المبكر</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ تمرين 5: باص متحرك، نغمة ثابتة</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. نصائح خاصة بالآلات والأخطاء الشائعة</span>
        <span class="k-ratio-chip">الجيتار، البيانو والصوت</span>
      </div>
      <h4>نصائح عملية توفر عليك أسابيع من المحاولات</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>الجيتار: لا توقف البندول أبداً</strong>
          ساعدك الأيمن مترونوم لا يتوقف (<em>أسفل – أعلى – أسفل – أعلى</em>). حتى في السكتات أو السنكوب الغنائي، لا توقف ذراعك أبداً: مرّرها في الهواء فوق الأوتار دون لمسها.
        </div>
        <div class="physics-fact-item">
          <strong>البيانو: أضف الإيقاعات طبقة تلو الأخرى</strong>
          ابدأ فقط بـ<em>نغمات أساس باليد اليسرى على النبضة 1 + الغناء</em>. ثم أضف تآلفات هادئة باليد اليمنى على 1 و3. واترك الأربيجات الكثيفة والألحان المضادة للخطوة الأخيرة.
        </div>
        <div class="physics-fact-item">
          <strong>انقل الطبقة إلى مدى صوتي مريح</strong>
          الإجهاد في النغمات الحادة يدمّر تنسيق اليدين فوراً. لا تتردد أبداً في استخدام <strong>الكابو (Capo)</strong> أو النقل بمقدار ±2 نصف بُعد لينساب صوتك بأريحية.
        </div>
        <div class="physics-fact-item">
          <strong>خطط للتنفس كأنه نغمة موسيقية</strong>
          تحدث التعثرات غالباً بين الجمل وليس وسط المازورة! احجز بوعي ربع نبضة للشهيق قبل اللازمة بينما تواصل الآلة انسيابها بهدوء.
        </div>
      </div>
      <p class="k-tip"><strong>نصيحة إضافية من Lauscher:</strong> في وحدتي <strong>الصولفيج</strong> و<strong>الألحان</strong> داخل Lauscher، جرّب غناء النغمة المطلوبة بصوت عالٍ <em>قبل</em> الضغط على المفتاح: هكذا تربط الأذن والصوت والأصابع في رد فعل واحد.</p>
    </article>
  `;
}
function renderVocalsReferenceHTML_AR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">الصوت البشري</span>
        <span class="k-ratio-chip">الآلة الأولى</span>
      </div>
      <h4>كيف يُنتج الصوت البشري النغمات؟</h4>
      <p>يجمع صوتك ثلاثة أنظمة صوتية وميكانيكية متكاملة داخل آلة حية واحدة. وعلى عكس الجيتار أو الفلوت، يتغيّر «صندوق الرنين» خلال أجزاء من الألف من الثانية ليشكّل الطبقة، والشدة، والتوافقيات، والحروف المتحركة والساكنة في آنٍ واحد.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. مصدر الطاقة (التنفس ودعم الحجاب الحاجز)</strong>
          عند الشهيق يهبط <em>الحجاب الحاجز</em> بسلاسة ليوسّع سعة الرئتين. وأثناء الغناء، تنظّم عضلات البطن والأضلاع <em>ضغط هواء ثابتاً تحت المزمار</em> («دعم التنفس») دون أي شدٍّ في الحلق.
        </div>
        <div class="physics-fact-item">
          <strong>2. مصدر الاهتزاز (الحنجرة والأحبال الصوتية)</strong>
          تمتد داخل الحنجرة <em>طيتان صوتيتان (حبلان صوتيان)</em> مرنتان. يدفعهما تيار الهواء للانغلاق والانفتاح بانتظام عبر <em>تأثير برنولي</em> (من 100 إلى 1000 مرة في الثانية)، منتجاً صوتاً خاماً غنياً بالتوافقيات.
        </div>
        <div class="physics-fact-item">
          <strong>3. الرنّان (المجرى الصوتي والفورمانت)</strong>
          ترشّح تجاويف الحلق والفم والأنف هذا الصوت الخام. وتؤدي حركة اللسان والفك والشفتين والحنك الرخو إلى إزاحة قمم الرنين المسماة <em>الفورمانت (Formants)</em>، محوّلةً حرف «أو» الدافئ إلى «إي» اللامع.
        </div>
        <div class="physics-fact-item">
          <strong>4. فورمانت المغني (~3000 Hz)</strong>
          بتوسيع البلعوم السفلي، يركّز مغنو الأوبرا الطاقة الصوتية حول 2.8–3.2 kHz — تحديداً في الفجوة التي يتركها طيف الأوركسترا — مما يتيح لصوت واحد دون ميكروفون أن يعلو بوضوح فوق 80 آلة موسيقية!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ استمع لتآلف الكورال</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">المناطق الصوتية والتقنيات</span>
        <span class="k-ratio-chip">ألوان الصوت</span>
      </div>
      <h4>المناطق الصوتية (Registers) وتقنيات الغناء</h4>
      <p>تبعاً لعضلات الحنجرة النشطة وما إذا كانت الأحبال الصوتية تهتز بكامل سماكتها أم بحوافها الرقيقة فقط، يتبدل طابع الصوت جذرياً:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>صوت الصدر (المنطقة الأساسية، M1)</strong>
          تهتز الكتلة العضلية الكاملة للأحبال الصوتية معاً. يُنتج طابعاً دافئاً وراسخاً وغنياً بالتوافقيات: وهو طبقة كلامنا الطبيعية وأساس القوة في المنطقتين الجهيرة والمتوسطة.
        </div>
        <div class="physics-fact-item">
          <strong>صوت الرأس والفالسيتو (M2)</strong>
          تستطيل الأحبال الصوتية وترقّ فتهتز حوافها الخارجية الدقيقة فحسب. يمنح لوناً خفيفاً شبيهاً بالفلوت ومحلّقاً (صوت رأس غنائي متجانس أو <em>فالسيتو</em> هوائي مميز).
        </div>
        <div class="physics-fact-item">
          <strong>الصوت المختلط (Mix Voice)</strong>
          يبني جسراً سلساً عبر منطقة الانتقال (<em>Passaggio</em>). ويحافظ التوازن العضلي الدقيق على اتصال اللون الصوتي من الجهير إلى الحاد دون انكسار مفاجئ.
        </div>
        <div class="physics-fact-item">
          <strong>البيلتينغ (البوب، المسرح الغنائي، الغوسبل)</strong>
          يحمل امتلاء صوت الصدر صعوداً إلى الطبقات الحادة عبر دعم تنفس قوي وتشكيل حروف علة مفتوحة: حضور جريء ومباشر، عادةً حتى نحو D5–F5 للأصوات النسائية أو A4–C5 للرجالية.
        </div>
        <div class="physics-fact-item">
          <strong>الفيبراتو (Vibrato)</strong>
          تموّج طبيعي مرن ومنتظم في الطبقة والشدة حول 5–7 Hz. يضفي دفئاً على النغمات الممتدة ويساعد الصوت المنفرد على البروز بوضوح فوق المجموعة.
        </div>
        <div class="physics-fact-item">
          <strong>السكات والغناء التوافقي (Overtone Singing)</strong>
          في الجاز، يحاكي <em>السكات (Scat)</em> عزف آلات النفخ المنفرد بمقاطع إيقاعية («شو-بي-دو»). أما في <em>الغناء التوافقي</em>، فيُبرز تشكيل اللسان الدقيق توافقيةً ضيقة فوق نغمة قرار ثابتة — فيُسمع صوتان في وقت واحد!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">الكتابة الكورالية (SATB)</span>
        <span class="k-ratio-chip">الأصوات والمدى الصوتي</span>
      </div>
      <h4>في قلب الكورال: أقسام SATB والمدى الصوتي</h4>
      <p>تتبع الكورالات المختلطة حول العالم توزيع <strong>SATB</strong> — المسمى من الأعلى إلى الأسفل تبعاً للأقسام الأربعة الرئيسية. وغالباً ما تقسّم الكورالات السيمفونية الكبرى كل قسم إلى أول (I) وثانٍ (II) لتشكيل ثمانية أصوات: <em>SSAATTBB</em>.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>السوبرانو (S) • المدى النموذجي C4–C6</strong>
          أعلى صوت نسائي أو طفولي. يحمل عادةً اللحن الرئيسي، والهارمونيات العليا، والإشراقة البلورية في التآلفات.
        </div>
        <div class="physics-fact-item">
          <strong>الألتو / الكونترالتو (A) • المدى النموذجي F3–E5</strong>
          الصوت النسائي الأعمق (أو صوت الكونترتينور). يمنح الدفء الداخلي للتآلف (الثالثات، السابعات، والتعليقات التعبيرية) أسفل اللحن مباشرة.
        </div>
        <div class="physics-fact-item">
          <strong>التينور (T) • المدى النموذجي C3–A4</strong>
          الصوت الرجالي الحاد (يُكتب غالباً في مفتاح صول ويُسمع أخفض بأوكتاف!). يربط النصفين العلوي والسفلي بألحان مضادة غنائية أو نغمات عالية مشرقة.
        </div>
        <div class="physics-fact-item">
          <strong>الباص (B) • المدى النموذجي E2–E4</strong>
          أعمق صوت رجالي والركيزة الصوتية للكورال. يثبّت الباص النغمة الأساسية للتآلف: وعندما يضبط الباص طبقته بدقة، يستقر التآلف بأكمله فوراً في مكانه.
        </div>
        <div class="physics-fact-item">
          <strong>الميتزو سوبرانو والباريتون والكونترتينور</strong>
          ثلاثة أصوات وسطية أساسية: <em>الميتزو سوبرانو</em> (A3–A5، جسر ثري بين السوبرانو والألتو)، و<em>الباريتون</em> (G2–G4، أكثر المدى الرجالي شيوعاً)، و<em>الكونترتينور</em> (رجل يغني في مدى الألتو بصوت رأس مدرَّب).
        </div>
        <div class="physics-fact-item">
          <strong>تشكيلات صوتية أخرى</strong>
          تحرص <em>كورالات النساء (SSAA)</em> و<em>كورالات الرجال (TTBB / الباربرشوب)</em> على تقارب التآلفات لإبراز الرنين التوافقي. أما فرق <em>الأكابيلا</em> الحديثة فتضيف الإيقاع الفموي (البيت بوكس) بديلاً لطقم الدرامز.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ مدى السوبرانو</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ مدى الألتو</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ مدى التينور</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ أساس الباص</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">الضبط الصوتي والاستماع</span>
        <span class="k-ratio-chip">الضبط الطبيعي الصافي</span>
      </div>
      <h4>لماذا قد يبدو كورال الأكابيلا أصفى من البيانو؟</h4>
      <p>تُضبط آلات البيانو وفق نظام <strong>التعديل المتساوي ذي 12 نصف بُعد</strong>: فتكون الثالثات الكبيرة فيه أحدّ بنحو 14 سنتاً حتى تظل السلالم الاثنا عشر كلها صالحة للعزف. أما المغنون فليسوا مقيّدين بمفاتيح أو مطارق ثابتة.</p>
      <p>عند الغناء دون مرافقة آلية، يضبط المنشدون الماهرون مسافاتهم غريزياً وفق <strong>النسب الصافية للضبط الطبيعي</strong> (2:1 للأوكتاف، 3:2 للخامسة، 5:4 للثالثة الكبيرة). ولحظة تستقر الثالثة الكبيرة بلا أي تذبذب، تتعزز التوافقيات المشتركة ويتفتح التآلف بأكمله بإشراقة مدهشة (تأثير «رنين الباربرشوب» الشهير).</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ بناء صوتاً تلو الآخر (باص → سوبرانو)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ تآلف كورال SATB كامل</button>
        <button class="btn-tool" data-open-warmup="true">▶ افتح إحماء الصوت لـ 5 دقائق</button>
      </div>
    </article>
  `;
}
const INTERVAL_ENCYCLOPEDIA_AR = [{"key":"P1","symbol":"P1","name":"التطابق التام (أونيسون)","semitones":0,"ratio":"1 : 1","ratioExplain":"النسبة 1 : 1 تعني أن النغمتين تهتزان بالسرعة نفسها تماماً. بينما تُكمل النغمة الأولى دورة واحدة، تُكمل النغمة الثانية دورة واحدة — فهما نفس الطبقة الصوتية تماماً.","category":"pure","mood":"اندماج كامل، نقطة استقرار، تطابق تام","physics":"تشترك النغمتان في التردد نفسه بالضبط (مثلاً 261.6 Hz و 261.6 Hz). تتطابق موجاتهما الصوتية في انسجام كامل.","songsAsc":"«One Note Samba» (لحن المقطع على نغمة واحدة)، بداية «Thank You for the Music» (ABBA – أول مقطعين)","songsDesc":"أي نغمة متكررة في مقاطع إيقاعية (مثلاً مقدمة «Poker Face» لـ Lady Gaga)"},{"key":"m2","symbol":"m2","name":"ثانية صغيرة","semitones":1,"ratio":"16 : 15","ratioExplain":"النسبة 16 : 15 تعني أن النغمة الأعلى تهتز أسرع بقليل جداً من النغمة الأدنى. لا تلتقي قممهما إلا مرة كل 16 دورة (أو 15 للنغمة الأدنى) — مما يُحدث تذبذباً صوتياً حاداً بينهما.","category":"tension","mood":"مشدود، متسلل، غامض، مُلحّ (النغمة الحساسة!)","physics":"تستغرق الموجتان 16 دورة لإعادة التزامن. وبسبب تقارب الطبقتين الشديد على الغشاء القاعدي للأذن الداخلية، ينشأ احتكاك صوتي مسموع بوضوح.","songsAsc":"لحن فيلم «Jaws» (الفك المفترس)، «Pink Panther» (الخطوة الكروماتية الافتتاحية)، «Für Elise» (الموتيف E–D#–E)","songsDesc":"«Für Elise» (بيتهوفن – أول نغمتين E → D#)، «Joy to the World» (أول خطوة هابطة)"},{"key":"M2","symbol":"M2","name":"ثانية كبيرة","semitones":2,"ratio":"9 : 8","ratioExplain":"النسبة 9 : 8 تعني أن 8 اهتزازات من النغمة الأدنى تتزامن مع 9 اهتزازات من النغمة الأعلى. قريبتان بما يكفي للشعور بالاتصال، ومنفتحتان بما يكفي لتبدو كخطوة لحنية واضحة.","category":"major","mood":"خطوة طبيعية، سردية، منفتحة، بداية لحن","physics":"تنشأ النسبة 9:8 طبيعياً بتراكم خامستين تامتين ثم الهبوط بأوكتاف. تبدو كخطوة لطيفة للانطلاق من نقطة القرار.","songsAsc":"«Happy Birthday»، «Silent Night»، «Frère Jacques» (أول نغمتين C → D)","songsDesc":"«Yesterday» (The Beatles – «Yes-ter-day»)، «Mary Had a Little Lamb»"},{"key":"m3","symbol":"m3","name":"ثالثة صغيرة","semitones":3,"ratio":"6 : 5","ratioExplain":"النسبة 6 : 5 تعني أنه بينما تهتز النغمة الأدنى 5 مرات، تهتز النغمة الأعلى 6 مرات. نسبة متماسكة ومستقرة تمنح صوتاً دافئاً وسلساً ومفعماً بالتعبير.","category":"minor","mood":"تأملي، دافئ، حزين قليلاً، حميمي وعميق","physics":"عند النسبة 6:5 يظل التوافق سلساً جداً (مؤتلفاً)، لكنه أخفض من الثالثة الكبيرة — وهو القلب العاطفي لكل تآلف صغير.","songsAsc":"«Seven Nation Army» (The White Stripes – أول قفزة في الريف)، «Greensleeves»، «Smoke on the Water» (أول خطوة)","songsDesc":"«Hey Jude» (The Beatles – «Hey Jude»)، نداء طائر الوقواق الكلاسيكي، «This Old Man»"},{"key":"M3","symbol":"M3","name":"ثالثة كبيرة","semitones":4,"ratio":"5 : 4","ratioExplain":"النسبة 5 : 4 تعني أن 5 دورات من النغمة الأعلى تتناسب بوضوح مع 4 دورات من النغمة الأساسية. ولأن 5 و 4 عددان صحيحان صغيران، تندمج النغمتان في صوت كبير مشرق ومضيء.","category":"major","mood":"مشرق، ودود، دافئ، واثق (قلب كل تآلف ثلاثي كبير)","physics":"تظهر النسبة 5:4 طبيعياً في أسفل سلسلة النغمات التوافقية العلوية (التوافقية الخامسة) في كل نغمة مُغنّاة أو منقورة.","songsAsc":"«When the Saints Go Marching In»، «Morning Has Broken» (Cat Stevens)، «Kumbaya»","songsDesc":"«Summertime» (Gershwin)، «Swing Low, Sweet Chariot»، افتتاحية السيمفونية الخامسة لبيتهوفن"},{"key":"P4","symbol":"P4","name":"رابعة تامة","semitones":5,"ratio":"4 : 3","ratioExplain":"النسبة 4 : 3 تعني أنه بينما تهتز النغمة الأدنى 3 مرات، تهتز النغمة الأعلى 4 مرات. عند كل ثالث قمة موجية، تتطابق النغمتان مجدداً بدقة!","category":"pure","mood":"ندائي، احتفالي، يشبه الأبواق، واسع ومنفتح","physics":"باعتبارها انقلاباً للخامسة التامة داخل الأوكتاف، تحتفظ الرابعة بنسبة 4:3 النقية. تبدو صلبة بمفردها، لكنها فوق نغمة باس غالباً ما تميل للاستقرار خطوةً إلى الثالثة.","songsAsc":"«Here Comes the Bride» (مارش الزفاف)، «Harry Potter» (أول قفزة في لحن هيدويغ)، «Amazing Grace»","songsDesc":"«Eine kleine Nachtmusik» (موتسارت – المسافة الأولى)، «O Come, All Ye Faithful»"},{"key":"TT","symbol":"TT","name":"ترايتون (رابعة زائدة / خامسة ناقصة)","semitones":6,"ratio":"تقريباً 45 : 32","ratioExplain":"النسبة 45 : 32 تعني أن الموجتين تجدان صعوبة في إيجاد أرضية مشتركة — لا تعودان للتزامن إلا بعد 32 و 45 دورة. وتسمع أذننا هذا التقاطع المستمر كتوتر متأجج!","category":"tension","mood":"عائم، غامض، مكهرب، غير محلول","physics":"يقسم الأوكتاف على البيانو إلى نصفين تماماً (6 أنصاف نغمات). ولأن الموجتين تفتقران إلى مضاعف مشترك بسيط، ينشأ احتكاك هارموني لا تخطئه الأذن — وهو المحرك داخل تآلفات الدومينانت السباعية (V7).","songsAsc":"لحن «The Simpsons» («The Simp-sons»)، «Maria» (West Side Story)","songsDesc":"«Black Sabbath» (الريف الافتتاحي)، «YYZ» (Rush)"},{"key":"P5","symbol":"P5","name":"خامسة تامة","semitones":7,"ratio":"3 : 2","ratioExplain":"النسبة 3 : 2 تعني أن النغمة الأعلى تهتز أسرع مرة ونصف بالضبط (1.5×) من النغمة الأساسية. موجتان طويلتان في الأسفل تحتضنان ثلاث موجات في الأعلى بلا أي اهتزاز — استقرار نقي!","category":"pure","mood":"بطولي، قوي، راسخ، شديد الصفاء (العمود الفقري لتآلفات الباور)","physics":"بعد الأوكتاف، تُعد 3:2 أبسط نسبة تردد في الموسيقى. وهذا الصفاء الفائق هو السبب في أن الجيتار الكهربائي المشوَّه بشدة يظل متماسكاً عند عزف الخامسات (Power Chords).","songsAsc":"«Star Wars» (اللحن الرئيسي)، «Twinkle, Twinkle, Little Star»، «Also sprach Zarathustra» (2001)","songsDesc":"لحن «The Flintstones»، «Game of Thrones» (اللحن الرئيسي – أول قفزة هابطة)"},{"key":"m6","symbol":"m6","name":"سادسة صغيرة","semitones":8,"ratio":"8 : 5","ratioExplain":"النسبة 8 : 5 تعني أن 5 دورات من النغمة الأساسية تقابل 8 دورات من النغمة الأعلى. يمنح هذا التشكيل إحساساً رحباً جارفاً مشوباً بحنين رقيق.","category":"minor","mood":"مشتاق، درامي، حلو ومُر، سينمائي رومانسي","physics":"هي انقلاب الثالثة الكبيرة (8:5). تجمع بين اتساع المدى اللحني ولون التآلف الصغير الناعم.","songsAsc":"«The Entertainer» (سكوت جوبلين – بعد النغمة التمهيدية)، «In My Life» (The Beatles – مقدمة الجيتار)","songsDesc":"لحن «Love Story» (Where Do I Begin)"},{"key":"M6","symbol":"M6","name":"سادسة كبيرة","semitones":9,"ratio":"5 : 3","ratioExplain":"النسبة 5 : 3 تعني أنه بينما تهتز النغمة الأساسية 3 مرات، تهتز النغمة الأعلى 5 مرات. الأعداد الصحيحة الصغيرة تمنح هذه القفزة الواسعة توهجاً غنائياً دافئاً بشكل خاص.","category":"major","mood":"مرح، دافئ القلب، ريفي، مُرحِّب","physics":"وثيقة الصلة بالثالثة الصغيرة (انقلابها)، وتبدو النسبة 5:3 سلسة وغنائية وسهلة الغناء طبيعياً.","songsAsc":"«My Bonnie Lies Over the Ocean»، «Dashing Through the Snow» (Jingle Bells)، نغمة قناة NBC","songsDesc":"«The Music of the Night» (شبح الأوبرا)، «Man in the Mirror» (مايكل جاكسون – «I’m gonna make a change»)"},{"key":"m7","symbol":"m7","name":"سابعة صغيرة","semitones":10,"ratio":"16 : 9","ratioExplain":"النسبة 16 : 9 (أو 7 : 4 في السلسلة التوافقية الطبيعية) تتوقف قبل سرعة الأوكتاف 2:1 بقليل. هذا الفارق الطفيف يمنح البلوز والسول والفانك جاذبيتها المسترخية.","category":"tension","mood":"بلوزي، مسترخٍ، مفعم بالروح، مع ميل لطيف للهبوط","physics":"تظهر طبيعياً كالتوافقية السابعة (7:4). وبدلاً من أن تبدو قاسية، تُليّن الجمود الهارموني وتغذي إيقاعات تآلفات الدومينانت السباعية.","songsAsc":"«The Winner Takes It All» (ABBA)، «Somewhere» (West Side Story – «There’s a place for us»)، لحن «Star Trek» الأصلي","songsDesc":"«Watermelon Man» (هيربي هانكوك)"},{"key":"M7","symbol":"M7","name":"سابعة كبيرة","semitones":11,"ratio":"15 : 8","ratioExplain":"النسبة 15 : 8 تقل بنصف نغمة ضئيل فقط عن 16 : 8 (الأوكتاف 2:1!). ولأن النغمتين تكادان تندمجان في تطابق الأوكتاف — دون أن تفعلا تماماً — تتلألآن بتوتر حاد ورقيق.","category":"tension","mood":"حالم وثرِي (داخل تآلف Maj7) أو لاذع ومتوتر (بمفرده)","physics":"أقل من الأوكتاف بنصف خطوة واحدة فقط (15:8). تحتك بحدة بالنغمة الأساسية عندما تُعزف منفردة، لكنها حين تُحتضن داخل تآلف ثلاثي كبير (Cmaj7) تتحول إلى دفء جازي آسر.","songsAsc":"«Take On Me» (a-ha – بداية اللازمة)، «Don’t Know Why» (نورا جونز)، «Superman» (الجسر)","songsDesc":"«I Love You» (كول بورتر)"},{"key":"P8","symbol":"P8","name":"أوكتاف تام","semitones":12,"ratio":"2 : 1","ratioExplain":"النسبة 2 : 1 تعني أن النغمة الأعلى تهتز بالضبط ضعف سرعة النغمة الأدنى (نصف الطول الموجي). كل موجة طويلة تحتضن موجتين قصيرتين بدقة — فتندمجان كأنهما نغمة واحدة!","category":"pure","mood":"رحابة، وضوح، اكتمال — نفس النغمة في مستوى أعلى","physics":"مضاعفة تردد دقيقة (2:1). كلما غنّى الرجال اللحن «نفسه» مع النساء أو الأطفال، يغنون تلقائياً بفارق أوكتاف.","songsAsc":"«Somewhere Over the Rainbow» (ساحر أوز)، «Singin’ in the Rain»","songsDesc":"«Willow Weep for Me»"},{"key":"m9","symbol":"m9","name":"تاسعة صغيرة","semitones":13,"ratio":"32 : 15","ratioExplain":"النسبة 32 : 15 تعني أن النغمة الأعلى تهتز أسرع بقليل من ضعف سرعة النغمة الأساسية (أوكتاف + ثانية صغيرة). هذه النسبة المتوترة تُنتج لدغة هارمونية نارية وحادة.","category":"tension","mood":"شرقي وغرائبي، درامي، عالي التوتر (تآلفات الفلامنكو والجاز المعدّلة)","physics":"أوكتاف مضاف إليه نصف نغمة. المسافة الأوسع تُخفف قليلاً من الاحتكاك القريب مقارنةً بالثانية الصغيرة، لكنها تحافظ على حدّتها الداكنة.","songsAsc":"تآلفات دومينانت الجاز المعدّلة (V7♭9) ومقاطع جيتار الفلامنكو الإسباني","songsDesc":"لمسات درامية حادة في الموسيقى التصويرية للأفلام"},{"key":"M9","symbol":"M9","name":"تاسعة كبيرة","semitones":14,"ratio":"9 : 4","ratioExplain":"النسبة 9 : 4 تعني أنه بينما تهتز النغمة الأساسية العميقة 4 مرات، تُكمل النغمة الأعلى 9 دورات (أكثر من ضعف السرعة). المسافة الواسعة تمنح لوناً هوائياً مضيئاً وعصرياً.","category":"major","mood":"هوائي، عصري، عائم وثرِي (لون البوب والنيو-سول)","physics":"أوكتاف مضاف إليه ثانية كبيرة (أو خامستان متراكمتان: C → G → D). تضيف اتساعاً متلألئاً لتآلفات add9 و maj9.","songsAsc":"«Every Breath You Take» (The Police – أربيج الجيتار الشهير يمتد مباشرة حتى التاسعة!)","songsDesc":"توزيعات بيانو البوب و R&B الحديثة"}];
const CADENCE_ENCYCLOPEDIA_AR = [{"id":"authentic","category":"classic","name":"القفلة الأصيلة الكلاسيكية","formula":"I – IV – V – I","tag":"الأساس والقرار","tagClass":"tag-sage","bars":["I","IV","V","I"],"whyItWorks":"تروي قصة كاملة في أربع موازير: **I (درجة القرار / التونيك)** تقدّم البيت. **IV (تحت المسيطرة)** تفتح الباب وتخطو إلى الخارج. **V (المسيطرة)** تبني ذروة الشدّ الهارموني بنغمتها الحساسة، ثم تعيد **I** كل شيء إلى السكون بوضوح تام.","songs":["«Twist and Shout» – The Beatles (I – IV – V)","«La Bamba» – Ritchie Valens","«Three Little Birds» – Bob Marley","عدد لا يُحصى من الأغاني الشعبية والكلاسيكيات الخالدة"]},{"id":"plagal-amen","category":"classic","name":"القفلة البلاغالية (نهاية «آمين»)","formula":"I – IV – I","tag":"دافئ ووقور","tagClass":"tag-sage","bars":["I","IV","I"],"whyItWorks":"على عكس الدرجة المسيطرة المتوترة (**V**)، يفتقر تآلف **IV** إلى نغمة حساسة حادة تشدّه بقوة نحو القرار. لذلك لا يندفع الانتقال **IV → I** بعنف درامي نحو البيت — بل يستقر بدفء ولطف، تماماً كما يُغنّى «آمين» في ختام الترانيم.","songs":["«Hey Jude» – The Beatles (الخاتمة الطويلة «Na-na-na» مع ⁦♭VII–IV–I⁩)","«Let It Be» – The Beatles (الفاصل الموسيقي F–C)","نهايات موسيقى الغوسبل والترانيم التقليدية («آمين»)"]},{"id":"half-cadence","category":"classic","name":"نصف القفلة (السؤال المفتوح)","formula":"I – IV – ii – V","tag":"توتر معلّق","tagClass":"tag-peach","bars":["I","IV","ii","V"],"whyItWorks":"التوقف في منتصف الجملة مباشرةً على **الدرجة المسيطرة (V)** يعمل مثل نقطتين رأسيتين في الموسيقى: «…⁠ترقّب، ها هو قادم!» وفي المقطع أو ما قبل اللازمة، تجعل نصف القفلة دخول اللازمة على **I** يبدو مبهجاً للغاية.","songs":["موضوعات السوناتا الكلاسيكية (موتسارت، هايدن)","تقريباً كل مقطع تمهيدي (Pre-Chorus) في البوب قبل دخول اللازمة","«نشيد الفرح» – لودفيغ فان بيتهوفن (نهاية السطر الأول)"]},{"id":"pachelbel","category":"classic","name":"تتابع باخيلبيل","formula":"I – V – vi – iii – IV – I – IV – V","tag":"من الباروك إلى البوب","tagClass":"tag-lilac","bars":["I","V","vi","iii","IV","I","IV","V"],"stepMs":1500,"chordDur":1.38,"whyItWorks":"عبقرية في خط الباس من حوالي عام 1700: يهبط الباس ويقفز بسلاسة فائقة (**C → G → A → E → F → C → F → G**). كل حلقة تتشابك بانسيابية مع التالية، فتكوّن دورة من ثمانية تآلفات تبدو هادئة ومندفعة إلى الأمام بلا نهاية.","songs":["«Canon in D» – يوهان باخيلبيل","«Basket Case» – Green Day","«Memories» – Maroon 5","«Go West» – Village People / Pet Shop Boys"]},{"id":"pop4","category":"pop","name":"تتابع البوب الشهير ذو التآلفات الأربعة","formula":"I – V – vi – IV","tag":"كلاسيكي البوب","tagClass":"tag-peach","bars":["I","V","vi","IV"],"whyItWorks":"ربما يكون أنجح تتابع هارموني في آخر 50 عاماً! سرّه: في منتصفه تختبئ **قفلة مخادعة (V → vi)** تمنح شحنة عاطفية فورية. والختام على **IV** المفتوح يبقيه دون استقرار تام فتدور اللازمة بسلاسة إلى الأبد.","songs":["«Let It Be» – The Beatles (المقطع)","«Someone Like You» – Adele (اللازمة)","«With or Without You» – U2","«No Woman, No Cry» – Bob Marley","«Don’t Stop Believin’» – Journey"]},{"id":"doowop","category":"pop","name":"تتابع الخمسينيات / دو-ووب","formula":"I – vi – IV – V","tag":"سول وريترو","tagClass":"tag-lilac","bars":["I","vi","IV","V"],"whyItWorks":"من درجة القرار المشرقة (**I**)، تنزلق الهارمونية برقة إلى **الصغير النسبي (vi)** — وهما يشتركان في نغمتين بالضبط! ومن هناك، يبني **IV** و **V** جاذبية حنين لا تُقاوم للعودة إلى المازورة الأولى.","songs":["«Stand By Me» – Ben E. King","«Every Breath You Take» – The Police","«Unchained Melody» – The Righteous Brothers","«Happiness Is a Warm Gun» – The Beatles (الخاتمة)"]},{"id":"sad-pop","category":"pop","name":"الدورة العاطفية البادئة بالصغير","formula":"vi – IV – I – V","tag":"شجن واندفاع","tagClass":"tag-lilac","bars":["vi","IV","I","V"],"whyItWorks":"إليك المفاجأة: هذه هي التآلفات الأربعة نفسها في «I – V – vi – IV» — لكنها أُديرت لتبدأ من **الصغير النسبي (vi)**! البدء بالصغير يقلب المزاج بالكامل من التفاؤل المشرق إلى الكثافة العاطفية مع استمرار الاندفاع القوي عبر **I** و **V**.","songs":["«Zombie» – The Cranberries (Em – C – G – D)","«Save Tonight» – Eagle-Eye Cherry","«Numb» – Linkin Park","«Despacito» – Luis Fonsi"]},{"id":"minor-plagal","category":"pop","name":"تحت المسيطرة الصغير الحلو والمُر","formula":"I – IV – iv – I","tag":"سينما وحنين","tagClass":"tag-peach","bars":["I","IV","iv","I"],"whyItWorks":"واحدة من أكثر الحركات الهارمونية إثارة للمشاعر: ننطلق أولاً بتفاؤل نحو **IV (فا كبير)**، ثم يذوب التآلف نفسه فوراً إلى **iv (فا صغير)** — وهي حركة تُعرف بـ *الاستعارة النمطية* (مقتبسة من سلم دو الصغير). داخل التآلف، تنزلق **A** نصف خطوة إلى **Ab** ثم تذوب في **G** على درجة القرار.","songs":["«In My Life» – The Beatles","«Don’t Look Back in Anger» – Oasis (ما قبل اللازمة F → Fm → C)","«Wake Me Up When September Ends» – Green Day","أغاني ديزني الكلاسيكية وخاتمات أفلام العصر الذهبي"]},{"id":"creep-chromatic","category":"pop","name":"الصعود الكروماتي الداخلي («Creep»)","formula":"I – III7 – IV – iv","tag":"كلاسيكي الشجن","tagClass":"tag-lilac","bars":["I","III7","IV","iv"],"whyItWorks":"أصغِ إلى الصوت الداخلي الخفي: يحتفظ **C (I)** بنغمة **G**؛ ويرفعها التآلف الكبير غير المتوقع **E7 (III7)** إلى **G#**؛ ويصعد بها **F (IV)** إلى **A**؛ ثم يُسقطها **Fm (iv)** بشجن إلى **Ab**. هذا الخيط الكروماتي الرقيق (**G → G# → A → Ab**) يُمسك التتابع بأكمله.","songs":["«Creep» – Radiohead","«The Air That I Breathe» – The Hollies","«Get Free» – Lana Del Rey"]},{"id":"royal-road","category":"pop","name":"«الطريق الملكي» (Ōdō Shinkō)","formula":"IV – V – iii – vi","tag":"بوب ياباني وأنيمي","tagClass":"tag-sage","bars":["IV","V","iii","vi"],"whyItWorks":"يُحتفى به في البوب الياباني باعتباره الطريق الملكي لتتابعات التآلفات: ينطلق مباشرةً في الحركة من **IV**، ويمرّ مسرعاً بـ **V**، ثم يتجاوز **I** تماماً لينساب عبر **iii** و **vi**. تجنّب الاستقرار التام يولّد ذلك الزخم المحلّق الذي لا يهدأ.","songs":["«Kimi wa Rock o Kikanai» – Aimyon (J-Pop، اللازمة)","«Never Gonna Give You Up» – Rick Astley (اللازمة)","عدد لا يُحصى من شارات الأنيمي وألحان نينتندو (مثل Mario Kart / Zelda)"]},{"id":"sus4-resolve","category":"pop","name":"حلّ الدرجة المسيطرة المعلّقة (sus4)","formula":"I – IV – Vsus4 – V – I","tag":"تعليق أنيق","tagClass":"tag-sage","bars":["I","IV","Vsus4","V","I"],"whyItWorks":"في **Vsus4**، تُؤجَّل الثالثة الكبيرة للدرجة المسيطرة (**B** في تآلف G) وتحلّ محلها الرابعة (**C**). ثم يذوب هذا التعليق المتلألئ بسلاسة نصف خطوة إلى الأسفل (**C → B**) نحو **V** النقي قبل أن ينفرج إلى **I**.","songs":["«Crazy Little Thing Called Love» – Queen","«Pinball Wizard» – The Who"]},{"id":"deceptive","category":"epic","name":"القفلة المخادعة","formula":"I – IV – V – vi","tag":"انعطافة عاطفية","tagClass":"tag-lilac","bars":["I","IV","V","vi"],"whyItWorks":"بعد **I – IV – V**، يكون دماغك مهيّأً بنسبة 100% لتوقع وصول منتصر إلى **I** الكبير. تحلّ النغمة الحساسة فعلاً إلى C — لكن في الأسفل يضع الباس نغمة **A** بدلاً من C (فينتج **لا صغير**). مفاجأة فورية تبعث القشعريرة!","songs":["«Hallelujah» – Leonard Cohen (تحديداً عند «the minor fall, the major lift…»)","«Livin’ on a Prayer» – Bon Jovi","ذروات الموسيقى التصويرية الكبرى (هانز زيمر، جون ويليامز)"]},{"id":"mario-cadence","category":"epic","name":"«قفلة ماريو» (نغمة الانتصار)","formula":"I – ♭VI – ♭VII – I","tag":"نغمة ألعاب الفيديو","tagClass":"tag-peach","bars":["I","bVI","bVII","I"],"whyItWorks":"تآلفان كبيران جريئان مستعاران مباشرةً من السلم الصغير الموازي — **⁦♭VI⁩ (لا بيمول كبير)** و **⁦♭VII⁩ (سي بيمول كبير)** — يصعدان بخطوات كاملة (**Ab → Bb → C**)، ليمنحا دفعة فورية من الانتصار والمغامرة وإتمام المرحلة!","songs":["«Super Mario Bros.» – نغمة إنهاء المرحلة (Nintendo)","«With a Little Help from My Friends» – The Beatles / Joe Cocker (النهاية)","«P.S. I Love You» – The Beatles وخاتمات روك الملاعب الكلاسيكية"]},{"id":"mixolydian-rock","category":"epic","name":"قفلة روك الملاعب (الميكسوليدي)","formula":"I – ♭VII – IV – I","tag":"روك وثقة","tagClass":"tag-sage","bars":["I","bVII","IV","I"],"whyItWorks":"بلا نغمة حساسة كلاسيكية وبلا رسمية أكاديمية: استبدال V بـ **⁦♭VII⁩ (سي بيمول كبير في دو)** يمنح درجة القرار خطوة روك ميكسوليدية متمردة وأصيلة. تهبط بسلاسة خطوة كاملة من **I** إلى **⁦♭VII⁩** وتعود بقوة إلى البيت عبر **IV**.","songs":["«Sweet Child o’ Mine» – Guns N’ Roses","«Sympathy for the Devil» – The Rolling Stones","«Hey Jude» – The Beatles (مقطع اللازمة المتكرر)","«Royals» – Lorde"]},{"id":"andalusian","category":"epic","name":"القفلة الأندلسية","formula":"vi – V – IV – III7","tag":"فلامنكو ودراما","tagClass":"tag-peach","bars":["vi","V","IV","III7"],"whyItWorks":"قرون من الشغف في أربعة تآلفات: يهبط الباس بإصرار خطوةً تلو الأخرى (**A → G → F → E**) قبل أن يشتعل على الدرجة المسيطرة الكبيرة النارية **E7 (III7)**، مما يجذب الانتباه بحدة لتكرار الدورة.","songs":["«Hit the Road Jack» – Ray Charles","«Smooth Criminal» – Michael Jackson","«Sultans of Swing» – Dire Straits (المقطع)"]},{"id":"jazz251","category":"jazz","name":"تتابع الجاز ii–V–I","formula":"ii – V7 – I – I","tag":"جاز وسول","tagClass":"tag-sage","bars":["ii","V7","I","I"],"whyItWorks":"في الجاز والسول، تحلّ الدرجة الثانية الصغيرة الدافئة (**ii**، Dm في دو) محل IV. والانتقال **ii → V7 → I** يُسقط الباس بمقدار خامسة تامة عند كل تغيير تآلف (D → G → C) — وهي أقوى حركة جذور طبيعية في الهارموني الغربي.","songs":["«Sunday Morning» – Maroon 5 (الأغنية بأكملها تقريباً ii – V7 – I!)","«Autumn Leaves» – معيار جاز","«Fly Me to the Moon» – فرانك سيناترا"]},{"id":"jazz1625","category":"jazz","name":"معيار السوينغ (I–vi–ii–V)","formula":"Imaj7 – vi – ii – V7 – Imaj7","tag":"سوينغ ومعايير","tagClass":"tag-lilac","bars":["Imaj7","vi","ii","V7","Imaj7"],"whyItWorks":"النسخة الجازية الناضجة من دو-ووب الخمسينيات: إضافة السابعة الكبيرة إلى **Imaj7 (Cmaj7)** تمنح درجة القرار بريقاً مخملياً قبل أن ينساب **vi → ii → V7** بنعومة حول دائرة الخامسات.","songs":["«I Got Rhythm» – جورج غيرشوين (Rhythm Changes)","«Blue Moon» – ريتشارد رودجرز","«Heart and Soul» – هوغي كارمايكل"]},{"id":"tritonesub","category":"jazz","name":"استبدال الترايتون","formula":"ii – ♭II7 – I – I","tag":"سلاح الجاز السري","tagClass":"tag-peach","bars":["ii","bII7","I","I"],"whyItWorks":"كيف يمكن لـ **Db7 (⁦♭II7⁩)** أن يحلّ محل **G7 (V7)** في دو الكبير؟ لأن التآلفين يشتركان في نغمتَي **الترايتون** الدليليتين نفسيهما (**F و B/Cb**)! وفي الأثناء، ينزلق الباس كروماتياً مباشرةً نحو القرار: **D → Db → C**.","songs":["«The Girl from Ipanema» – أنطونيو كارلوس جوبيم","الختامات المميزة في اللو-فاي هيب هوب والنيو-سول والغوسبل"]},{"id":"blues12","category":"jazz","name":"قفلة البلوز الدومينانت","formula":"I7 – IV7 – I7 – V7 – IV7 – I7","tag":"بلوز وروك أند رول","tagClass":"tag-peach","bars":["I7","IV7","I7","V7","IV7","I7"],"whyItWorks":"تقصر الهارمونية الكلاسيكية تآلفات الدومينانت السباعية على الدرجة V وحدها. لكن البلوز يكسر هذه القاعدة ويُتبّل كل تآلف رئيسي (**I7, IV7, V7**) بالاحتكاك الخشن بين الثالثة الكبيرة والسابعة المخفضة — روح البلوز الخالصة.","songs":["«Johnny B. Goode» – تشاك بيري","«Hound Dog» – إلفيس بريسلي","«Sweet Home Chicago» – روبرت جونسون / The Blues Brothers"]}];
const CADENCES_REFERENCE_COPY_AR = {"sec1Tag":"1. Rest & Tension","sec1Chip":"Four Endings","sec1Title":"Why Chord Progressions Have a Goal","sec1Lead":"In a key, chords take on three roles: the <strong>tonic</strong> (I) rests, the <strong>subdominant</strong> (IV) leads away, the <strong>dominant</strong> (V) pushes back. The last step decides most of all how a phrase feels.","sec1Aria":"Ending","sec1Captions":{"authentic":"<strong>V → I: arrived.</strong> The leading tone of the dominant rises to the root, and the tension resolves completely.","half":"<strong>… → V: open.</strong> The phrase stops on the tension, like a sentence stopping on a colon. The resolution (dashed) only comes afterward.","deceptive":"<strong>V → vi: redirected.</strong> The ear expects I (dashed). The leading tone does resolve, but the bass moves to the root of the relative minor.","plagal":"<strong>IV → I: gently home.</strong> IV has no leading tone. That is why this ending sounds calm and solemn, known as the “Amen”."},"sec2Tag":"2. Cadence Library","sec2Chip":"{n} Progressions to Hear","sec2Title":"Famous Progressions and What Is Inside Them","sec2Lead":"Tap a progression: you hear it in C major and see where each voice goes. Wide bands are notes that stay in place.","sec2GroupAria":"Style","sec2Aria":"Chord progression","sec2Line":"Bold line:","sec2Bass":"bass","sec2Inner":"inner voice","sec2Top":"top voice","sec3Tag":"3. Loops","sec3Chip":"Same Chords, New Start","sec3Title":"The First Chord Sets the Mood","sec3Lead":"Many pop songs circle through the same four chords. Shift the start of the loop and compare.","sec3Aria":"Start of the loop","sec3Major":"Start in Major","sec3Minor":"Start in Minor","sec3MajorCaption":"<strong>Bright and open</strong>, as in “Let It Be” or “With or Without You”. The loop ends on IV instead of I, never quite settles and wants to start again.","sec3MinorCaption":"<strong>Thoughtful and yearning</strong>, as in “Zombie” or “Numb”. The same chords, but the relative minor vi sets the mood. Energy builds up again through I and V."};
const CHORDS_ENCYCLOPEDIA_AR = [{"id":"maj","family":"triad","tagClass":"tag-peach","badge":"تآلف ثلاثي • المستوى 1","formula":"1 – 3 – 5","name":"التآلف الثلاثي الكبير (C / Cmaj)","notesC":"C · E · G","structure":"ثالثة كبيرة (4 أنصاف أبعاد) + ثالثة صغيرة (3 أنصاف أبعاد)","character":"مشرق ومستقر ومفتوح ومطمئن. هو أكثر التآلفات توازناً صوتياً لأن نغماته تعكس أوائل التوافقيات الطبيعية (4:5:6) للنغمة الأساسية.","usage":"نقطة الاستقرار والختام في معظم القطع الكبيرة (الأساس I)، واللازمات المضيئة والأناشيد والأغاني الشعبية.","offsets":[0,4,7],"bassMidi":48},{"id":"min","family":"triad","tagClass":"tag-peach","badge":"تآلف ثلاثي • المستوى 1","formula":"1 – ♭3 – 5","name":"التآلف الثلاثي الصغير (Cm / Cmin)","notesC":"C · E♭ · G","structure":"ثالثة صغيرة (3 أنصاف أبعاد) + ثالثة كبيرة (4 أنصاف أبعاد)","character":"دافئ ومتأمل وشجيّ برقة أو جادّ. خفض الثالثة بنصف بُعد واحد فقط يقلب المزاج العاطفي بالكامل.","usage":"تآلف القرار في السلالم الصغيرة (i) والدرجة النسبية المؤثرة (vi) في عدد لا يُحصى من أغاني البوب الهادئة.","offsets":[0,3,7],"bassMidi":48},{"id":"dim","family":"triad","tagClass":"tag-peach","badge":"تآلف ثلاثي • المستوى 1","formula":"1 – ♭3 – ♭5","name":"التآلف الثلاثي الناقص (C° / Cdim)","notesC":"C · E♭ · G♭","structure":"ثالثة صغيرة (3 أنصاف أبعاد) + ثالثة صغيرة (3 أنصاف أبعاد)","character":"ضيق ومتوتر وقلق وغامض. بين الأساس و⁦♭5⁩ تنشأ مسافة الترايتون المتوترة (6 أنصاف أبعاد) التي تتطلب حلاً فورياً.","usage":"تآلف الحساس على الدرجة السابعة في السلم الكبير (vii°) والدرجة الثانية في الصغير (ii°)، وتآلف عبور درامي.","offsets":[0,3,6],"bassMidi":48},{"id":"aug","family":"triad","tagClass":"tag-peach","badge":"تآلف ثلاثي • المستوى 1","formula":"1 – 3 – ♯5","name":"التآلف الثلاثي الزائد (C+ / Caug)","notesC":"C · E · G♯","structure":"ثالثة كبيرة (4 أنصاف أبعاد) + ثالثة كبيرة (4 أنصاف أبعاد)","character":"معلّق وحالم وسريالي وغامض قليلاً. لأن المسافتين متساويتان (تقسيم الأوكتاف إلى 3 أجزاء متماثلة)، تفقد الأذن الإحساس بالجاذبية للحظة.","usage":"الخطوط الكروماتية الصاعدة (مثل C → C+ → C6 → C7)، أغاني البيتلز («Oh! Darling»)، والموسيقى التصويرية ومشاهد الأحلام.","offsets":[0,4,8],"bassMidi":48},{"id":"sus4","family":"sus","tagClass":"tag-sage","badge":"معلّق • المستوى 2","formula":"1 – 4 – 5","name":"التآلف المعلّق الرابع (Csus4 / Csus)","notesC":"C · F · G","structure":"رابعة تامة (5 أنصاف أبعاد) + ثانية كبيرة (نصفا بُعد)","character":"مفتوح ومترقب ومعلّق — ليس كبيراً ولا صغيراً لأن الرابعة تحلّ مؤقتاً محل الثالثة.","usage":"يُحلّ تقليدياً بالهبوط إلى الثالثة الكبيرة (Csus4 → C). شهير في ريفات الروك (The Who «Pinball Wizard») والفولك والنهايات المهيبة.","offsets":[0,5,7],"bassMidi":48},{"id":"sus2","family":"sus","tagClass":"tag-sage","badge":"معلّق • المستوى 3","formula":"1 – 2 – 5","name":"التآلف المعلّق الثاني (Csus2)","notesC":"C · D · G","structure":"ثانية كبيرة (نصفا بُعد) + رابعة تامة (5 أنصاف أبعاد)","character":"هوائي وواسع وصافٍ وعصري — أكثر انفتاحاً وهدوءاً من sus4 ويترك مساحة رحبة للغناء واللحن.","usage":"البوب الصوتي، الإندي، الأمبينت، وأربيجيو الجيتار (The Police، Coldplay، Tom Petty «Free Fallin’»).","offsets":[0,2,7],"bassMidi":48},{"id":"5","family":"sus","tagClass":"tag-sage","badge":"لون عملي • ثنائي","formula":"1 – 5 (– 8)","name":"باور كورد / تآلف الخامسة (C5)","notesC":"C · G (· C)","structure":"خامسة تامة (7 أنصاف أبعاد)، بلا ثالثة عمداً","character":"قوي وخام ومباشر ومحايد. بغياب الثالثة تندمج التوافقيات بنقاء حتى مع تشويه الجيتار الكهربائي العالي دون تشويش.","usage":"العمود الفقري للروك والبانك والميتال — شكل واحد قابل للتحريك بسهولة على كامل زند الجيتار.","offsets":[0,7,12],"bassMidi":48},{"id":"6","family":"sus","tagClass":"tag-sage","badge":"لون عملي • 4 نغمات","formula":"1 – 3 – 5 – 6","name":"تآلف السادسة الكبير (C6)","notesC":"C · E · G · A","structure":"ثلاثي كبير + سادسة كبيرة (9 أنصاف أبعاد)","character":"مشمس وساحر وحنيني ودافئ بلا احتكاك السابعة. (يضمّ نفس نغمات Am7 تماماً!)","usage":"السوينغ، نهايات البيتلز («She Loves You»)، جيتار هاواي، وكبديل لطيف لـ maj7 على الدرجة الأولى.","offsets":[0,4,7,9],"bassMidi":48},{"id":"m6","family":"sus","tagClass":"tag-sage","badge":"لون عملي • 4 نغمات","formula":"1 – ♭3 – 5 – 6","name":"تآلف السادسة الصغير (Cm6)","notesC":"C · E♭ · G · A","structure":"ثلاثي صغير + سادسة كبيرة (9 أنصاف أبعاد)","character":"حلو مُر وأنيق وغامض قليلًا: السادسة الكبيرة تضيء اللون الصغير، وبين الثالثة الصغيرة والسادسة يقع تريتون. (يضمّ نفس نغمات Aø7 تماماً!)","usage":"كتآلف تحت مسيطر صغير مع سادسة مضافة قبل المسيطر، وكدرجة أولى صغيرة في الجاز والبوسا نوفا، وفي موسيقى الأفلام والتشويق.","offsets":[0,3,7,9],"bassMidi":48},{"id":"add9","family":"sus","tagClass":"tag-sage","badge":"لون عملي • 4 نغمات","formula":"1 – 3 – 5 – 9","name":"تآلف add9 (Cadd9)","notesC":"C · E · G · D","structure":"ثلاثي كبير + تاسعة كبيرة (14 نصف بُعد)، بلا سابعة","character":"متلألئ ومنعش وعاطفي وعصري. بخلاف sus2 يحافظ على الثالثة الكبيرة الدافئة، وبخلاف maj9 يستغني عن السابعة الجازية.","usage":"من أكثر التآلفات المحبوبة في البوب وموسيقى المؤلفين المغنين (Oasis «Wonderwall»، Green Day، البالاد الصوتي).","offsets":[0,4,7,14],"bassMidi":48},{"id":"7","family":"seventh","tagClass":"tag-lilac","badge":"رباعي سابعة • المستوى 2","formula":"1 – 3 – 5 – ♭7","name":"تآلف السابعة المسيطر (C7)","notesC":"C · E · G · B♭","structure":"ثلاثي كبير + سابعة صغيرة (10 أنصاف أبعاد)","character":"نابض بالحيوية وبطابع البلوز ويدفع للأمام بقوة. بين الثالثة الكبيرة (E) والسابعة الصغيرة (B♭) يتوتر ترايتون يجذب نحو القرار (F).","usage":"محرك الهارموني الغربي على الدرجة الخامسة (V7 → I)، وفي البلوز يشكل اللون الأساسي لكل الدرجات الثلاث (I7، IV7، V7).","offsets":[0,4,7,10],"bassMidi":48},{"id":"maj7","family":"seventh","tagClass":"tag-lilac","badge":"رباعي سابعة • المستوى 2","formula":"1 – 3 – 5 – 7","name":"تآلف السابعة الكبير (Cmaj7 / CΔ7)","notesC":"C · E · G · B","structure":"ثلاثي كبير + سابعة كبيرة (11 نصف بُعد)","character":"حريري وحالم وراقٍ ودافئ وطافٍ. البريق اللطيف بين السابعة الكبيرة والأوكتاف يضفي عمقاً وأناقة فورية.","usage":"البوسا نوفا، النيو سول، اللو-فاي، بالاد الجاز، وتآلفات القرار أو تحت المسيطر الراقية (Imaj7، IVmaj7).","offsets":[0,4,7,11],"bassMidi":48},{"id":"m7","family":"seventh","tagClass":"tag-lilac","badge":"رباعي سابعة • المستوى 2","formula":"1 – ♭3 – 5 – ♭7","name":"تآلف السابعة الصغير (Cm7 / Cmin7)","notesC":"C · E♭ · G · B♭","structure":"ثلاثي صغير + سابعة صغيرة (10 أنصاف أبعاد)","character":"مخملي ومسترخٍ ولين ومستدير. السابعة الصغيرة تخفف صرامة الصغير الخالص وتجعله سلساً ومرناً.","usage":"حاضر بقوة في الفانك وR&amp;B والسول واللو-فاي، وهو الخطوة الأولى في قفلة الجاز الشهيرة ii7 – V7 – Imaj7.","offsets":[0,3,7,10],"bassMidi":48},{"id":"m7b5","family":"seventh","tagClass":"tag-lilac","badge":"رباعي سابعة • المستوى 3","formula":"1 – ♭3 – ♭5 – ♭7","name":"تآلف السابعة نصف الناقص (Cm7♭5 / Cø7)","notesC":"C · E♭ · G♭ · B♭","structure":"ثلاثي ناقص + سابعة صغيرة (10 أنصاف أبعاد)","character":"حلو ومرّ ومشتاق ومتأمل وداكن بأناقة. أقل حدة من الناقص الكامل، ومليء بتوتر خريفي دافئ.","usage":"الدرجة الثانية المحورية في كل قفلة صغيرة (iiø7 – V7 – i)، شهير في «Autumn Leaves» والموسيقى السينمائية.","offsets":[0,3,6,10],"bassMidi":48},{"id":"dim7","family":"seventh","tagClass":"tag-lilac","badge":"رباعي سابعة • المستوى 3","formula":"1 – ♭3 – ♭5 – ♭♭7","name":"تآلف السابعة الناقص الكامل (C°7 / Cdim7)","notesC":"C · E♭ · G♭ · B♭♭ (A)","structure":"3 ثالثات صغيرة متتالية (3 + 3 + 3 أنصاف أبعاد)","character":"شديد الدرامية والمسرحية — يضمّ ترايتونين متشابكين. متماثل تماماً: يمكن لأي نغمة من نغماته الأربع أن تكون الأساس!","usage":"تصعيد التوتر في الموسيقى الكلاسيكية والسينما الصامتة، والعبور الكروماتي (C → C♯°7 → Dm7) والانتقال المقامي السريع.","offsets":[0,3,6,9],"bassMidi":48},{"id":"mMaj7","family":"seventh","tagClass":"tag-lilac","badge":"رباعي سابعة • المستوى 3","formula":"1 – ♭3 – 5 – 7","name":"صغير بسابعة كبيرة (Cm(maj7))","notesC":"C · E♭ · G · B","structure":"ثلاثي صغير + سابعة كبيرة (11 نصف بُعد)","character":"غامض وسينمائي ومشحون بالتوتر. تختبئ داخل نغماته الثلاث العليا (E♭–G–B) بنية تآلف زائد!","usage":"تآلف الختام الشهير في أفلام «جيمس بوند» والسينما السوداء، وخطوط الباص الكروماتية في الصغير («Stairway to Heaven»، «My Funny Valentine»).","offsets":[0,3,7,11],"bassMidi":48},{"id":"maj9","family":"extended","tagClass":"tag-peach","badge":"جاز وامتدادات • المستوى 4","formula":"1 – 3 – 5 – 7 – 9","name":"تآلف التاسعة الكبير (Cmaj9)","notesC":"C · E · G · B · D","structure":"تآلف maj7 + تاسعة كبيرة (14 نصف بُعد)","character":"غني ومتلألئ وخفيف وفاخر. فوق أساس C الدافئ يطفو تآلف G كبير كامل (G–B–D).","usage":"النيو سول، الفيوجن، الجاز الهادئ، R&amp;B، وتآلفات الختام المشرقة في التوزيعات الحديثة.","offsets":[0,4,7,11,14],"bassMidi":48},{"id":"7b9","family":"extended","tagClass":"tag-peach","badge":"جاز وامتدادات • المستوى 4","formula":"1 – 3 – 5 – ♭7 – ♭9","name":"تآلف مسيطر ⁦7♭9⁩ (C7♭9)","notesC":"C · E · G · B♭ · D♭","structure":"تآلف مسيطر 7 + تاسعة صغيرة (13 نصف بُعد)","character":"متقد ودرامي ولاذع ومتعطش بشدة للحل. فوق النغمة الأساسية C يستقر تآلف سابعة ناقص كامل (E–G–B♭–D♭)!","usage":"المسيطر الكلاسيكي في الجاز والفلامنكو قبل تآلف صغير (V7♭9 → i) — يجذب بقوة لا تُقاوَم.","offsets":[0,4,7,10,13],"bassMidi":48},{"id":"7s9","family":"extended","tagClass":"tag-peach","badge":"جاز وامتدادات • المستوى 4","formula":"1 – 3 – 5 – ♭7 – ♯9","name":"تآلف مسيطر ⁦7♯9⁩ • «تآلف هندريكس» (C7♯9)","notesC":"C · E · G · B♭ · D♯","structure":"تآلف مسيطر 7 + تاسعة زائدة (15 نصف بُعد)","character":"خشن وفانكي وحادّ ومكهرب! يبدو كبيراً وصغيراً في آنٍ واحد لأن الثالثة الكبيرة (E) أسفل تصطدم مع ⁦♯9⁩ (التي تُسمع كثالثة صغيرة E♭) في الأعلى.","usage":"خلّده جيمي هندريكس («Purple Haze»)، ويزدهر في الفانك والبلوز روك والسول ومسيطرات الجاز الحديثة.","offsets":[0,4,7,10,15],"bassMidi":48}];
const CHORDS_REFERENCE_COPY_AR = {"sec1Tag":"1. المبدأ الأساسي","sec1Chip":"تراكم الثالثات","sec1Title":"ما هو التآلف — وكيف يُبنى؟","sec1Lead":"A <strong>chord</strong> needs at least <strong>three different notes</strong>, sounding together or in quick succession (<em>arpeggio</em>). The classic recipe is to stack <strong>thirds</strong>: take a note of the scale, skip the next one, add the one after that.","sec1Captions":{"maj":"<strong>Major 3rd below, minor 3rd above.</strong> The outer notes form a perfect 5th of 7 semitones (ST): bright, clear and stable.","min":"<strong>Minor 3rd below, major 3rd above.</strong> Only the middle note sits one semitone lower than in major. The 5th stays perfect, yet the sound turns warm and reflective.","dim":"<strong>Two minor 3rds.</strong> The outer notes are only 6 semitones apart, a tritone: tight, tense and restless.","aug":"<strong>Two major 3rds.</strong> The 5th grows to 8 semitones. Both steps are the same size, so the sound floats without firm ground."},"sec1After":"One more third on top turns the triad into a <strong>seventh chord</strong> (<code>7</code>).","sec1BtnBuild":"▶ Note by Note","sec1BtnCompare":"▶ مقارنة: كبير ↔ صغير","lexTag":"2. موسوعة التآلفات","lexChip":"19 نوعاً بالصوت","lexTitle":"جميع أنواع التآلفات الأساسية في لمحة","lexIntro":"Tap a symbol to hear the chord and see which notes it needs above <code>C</code>.","filterTriad":"الثلاثيات","filterSus":"معلّق وألوان","filterSeventh":"تآلفات السابعة","filterExtended":"الجاز والامتدادات","lblStructure":"البنية:","lblCharacter":"الطابع الصوتي:","lblUsage":"الاستخدام والعلامة السمعية:","btnBlock":"▶ تآلف كامل","btnArpUp":"▶ أربيجيو ↗","btnArpDown":"▶ أربيجيو ↘","sec3Tag":"3. الانقلابات وتآلفات السلاش","sec3Chip":"الباص: 1 • 3 • 5 • 7","sec3Title":"لماذا تغيّر النغمة الأخفض شخصية التآلف بالكامل","sec3Lead":"A chord keeps its name even when its notes trade places. How settled it feels depends on the <strong>lowest note</strong>.","sec3Captions":["<strong>Root in the bass.</strong> As stable and grounded as it gets, ideal for openings and endings.","<strong>3rd in the bass</strong> (figured bass <code>6</code>). The root has moved to the top. Lighter and more fluid, it links neighboring chords smoothly.","<strong>5th in the bass</strong> (figured bass <code>6/4</code>). Suspended and expectant, before the dominant it often sets up the final cadence.","<strong>7th in the bass</strong>, possible only with seventh chords (figured bass <code>2</code>). It pulls one step down into the 3rd of the target chord: <code>G7/F → C/E</code>."],"sec3WalkTitle":"Inversions turn the bass into a line","sec3Slash":"<strong>Reading slash chords:</strong> the chord is left of the slash, the lowest note right of it. <code>C/E</code> is an inversion. In <code>F/G</code> the bass is not part of the chord, which creates the floating pop sound <code>G9sus4</code>.","sec3BtnWalkdown":"▶ باص هابط (C – G/B – Am – C/G – F)","sec4Tag":"4. تآلفات الدرجات الدياتونية","sec4Chip":"السلم ← التآلفات","sec4Title":"ما التآلفات التي تنتمي طبيعياً لأي مقام أو سلم","sec4Lead":"Stack two thirds on every degree of a scale using <em>only its own notes</em> and a fixed pattern appears. It is <strong>the same in every major key</strong>, and likewise in every natural minor key. Uppercase numerals mean major, lowercase minor, ° diminished.","sec4KeyMajor":"C major","sec4KeyMinor":"A minor (natural)","sec4Quality":{"major":"major triad,","minor":"minor triad,","dim":"diminished triad,"},"sec4Seventh":"with the 7th","sec4MajorNote":"Two steps of the scale are only a semitone wide: E–F and B–C. That is why the lower third is sometimes major, sometimes minor.","sec4MinorNote":"The same keys as C major, starting from degree vi. In minor, v is often replaced by E major or E7: its G♯ leads back to the root as the leading tone.","sec4MajorDegrees":[{"roman":"I","name":"C","sub":"Cmaj7 • كبير","cls":"is-major","seq":"48:60,64,67"},{"roman":"ii","name":"Dm","sub":"Dm7 • صغير","cls":"is-minor","seq":"50:62,65,69"},{"roman":"iii","name":"Em","sub":"Em7 • صغير","cls":"is-minor","seq":"52:64,67,71"},{"roman":"IV","name":"F","sub":"Fmaj7 • كبير","cls":"is-major","seq":"53:65,69,72"},{"roman":"V","name":"G","sub":"G7 • كبير","cls":"is-major","seq":"55:67,71,74"},{"roman":"vi","name":"Am","sub":"Am7 • صغير","cls":"is-minor","seq":"57:69,72,76"},{"roman":"vii°","name":"B°","sub":"Bm7♭5 • ناقص","cls":"is-dim","seq":"59:71,74,77"}],"sec4MinorDegrees":[{"roman":"i","name":"Am","sub":"Am7 • صغير","cls":"is-minor","seq":"45:57,60,64"},{"roman":"ii°","name":"B°","sub":"Bm7♭5 • ناقص","cls":"is-dim","seq":"47:59,62,65"},{"roman":"III","name":"C","sub":"Cmaj7 • كبير","cls":"is-major","seq":"48:60,64,67"},{"roman":"iv","name":"Dm","sub":"Dm7 • صغير","cls":"is-minor","seq":"50:62,65,69"},{"roman":"v","name":"Em","sub":"Em7 (أو E7)","cls":"is-minor","seq":"52:64,67,71"},{"roman":"VI","name":"F","sub":"Fmaj7 • كبير","cls":"is-major","seq":"53:65,69,72"},{"roman":"VII","name":"G","sub":"G7 • كبير","cls":"is-major","seq":"55:67,71,74"}],"sec4BtnMajScale":"▶ استمع للدرجات السبع في دو كبير (I → vii° → I)","sec4BtnMinScale":"▶ استمع للدرجات السبع في لا صغير (i → VII → i)","sec5Tag":"5. الامتدادات وتوزيع الأصوات وقيادة الخطوط","sec5Chip":"9 • 11 • 13 و Voice Leading","sec5Title":"من القبضة الأساسية إلى هارموني احترافي","sec5ExtTitle":"9, 11 and 13: counting past the octave","sec5ExtText":"Keep counting past the octave (<code>8</code>) and you meet 2, 4 and 6 again as the <strong>9th</strong>, <strong>11th</strong> and <strong>13th</strong>. Up there they hardly clash with the root and add color instead.","sec5ExtLow":"low","sec5ExtHigh":"above","sec5MixTitle":"sus2, add9, 9 or maj9?","sec5MixText":"<code>sus2</code> replaces the 3rd, <code>add9</code> keeps it. With a 7th, its size decides: <code>C9</code> has the minor one, <code>Cmaj9</code> the major one. Tap a symbol to hear it.","sec5Guide":"<strong>Guide tones:</strong> the 3rd and 7th define almost the entire character of a seventh chord. Full voicings can leave out the perfect 5th, because it already rings in the overtones of the root.","sec5VoiceTitle":"Voice leading: short steps instead of leaps","sec5VoiceAria":"Voice leading","sec5VoiceJumpy":"Root positions only","sec5VoiceSmooth":"Short steps","sec5JumpyCaption":"The whole hand jumps: together the three voices travel {n} semitones.","sec5SmoothCaption":"The same chords: <strong>shared notes stay put</strong> (wide lines) and the others move to the nearest note. Together that is only {n} semitones, and the progression sounds calm and singable.","sec6Tag":"6. ملخص رموز التآلفات","sec6Chip":"قراءة الرموز","sec6Title":"كيف تقرأ رموز التآلفات بثقة في أي نوتة","sec6Intro":"The same chord is often written in several ways. The most common ones at a glance:","sec6Rows":[{"code":"C","meaning":"ثلاثي كبير <span dir=\"ltr\">(1–3–5)</span>"},{"code":"Cm · Cmin · C-","meaning":"ثلاثي صغير <span dir=\"ltr\">(⁦1–♭3–5⁩)</span>"},{"code":"C7","meaning":"مسيطر سابعة <span dir=\"ltr\">(⁦1–3–5–♭7⁩)</span>"},{"code":"Cmaj7 · CΔ · CΔ7 · CM7","meaning":"سابعة كبيرة <span dir=\"ltr\">(1–3–5–7)</span>"},{"code":"Cm7 · C-7","meaning":"صغير سابعة <span dir=\"ltr\">(⁦1–♭3–5–♭7⁩)</span>"},{"code":"C° · Cdim / C°7","meaning":"ناقص ثلاثي / ناقص سابعة كامل"},{"code":"Cø7 · Cm7♭5","meaning":"نصف ناقص سابعة <span dir=\"ltr\">(⁦1–♭3–♭5–♭7⁩)</span>"},{"code":"C+ · Caug · C(♯5)","meaning":"ثلاثي زائد <span dir=\"ltr\">(⁦1–3–♯5⁩)</span>"},{"code":"Csus4 (Csus) · Csus2","meaning":"معلّق: استبدال الثالثة بالرابعة أو الثانية"},{"code":"Cadd9 · C6 · C/E","meaning":"تاسعة مضافة (بلا 7) · سادسة · باص E"}],"sec6Note":"<strong>Capital or lowercase M?</strong> <code>CM7</code> means <em>Major 7</em>, <code>Cm7</code> means <em>Minor 7</em>. In German and Central European charts, international <code>B</code> is usually written <code>H</code>, and <code>B♭</code> is written <code>B</code>. Choose your naming style in Settings.","sec7Tag":"7. بوصلة التدريب السمعي","sec7Chip":"منهجية من 4 خطوات","sec7Title":"كيف تميّز التآلفات سمعياً بثقة","sec7Steps":["<strong>1. Core color:</strong> Does the chord sound bright (major), warm (minor), open (sus2/sus4) or tense (diminished/augmented)?","<strong>2. Fifth:</strong> Is it sturdy (perfect), narrow (♭5: diminished, half-diminished) or stretched (♯5: augmented)?","<strong>3. Seventh:</strong> Do you hear a fine shimmer (<code>maj7</code>), a forward pull (<code>7</code>) or a soft, round sound (<code>m7</code>)?","<strong>4. Inversion:</strong> Hum the lowest note. Does it feel like solid ground (<code>1</code>), a light 3rd (<code>3</code>) or a floating 5th (<code>5</code>)?"],"sec7JumpIntervals":"إلى المسافات الموسيقية ←","sec7JumpCadences":"إلى القفلات والهارموني ←","sec7JumpCircle":"إلى دائرة الخامسات ←","sec7JumpArranging":"إلى التوزيع الموسيقي ←"};
const PRODUCTION_REFERENCE_COPY_AR = {"sec1Tag":"1. خريطة الترددات","sec1Chip":"63 Hz → 12 kHz","sec1Title":"الطيف الترددي: أين يسكن كل آلة في المكس","sec1Lead":"يلتقط سمع الإنسان نحو <strong dir=\"ltr\">20 Hz – 20 kHz</strong>، ويدرك الترددات <strong>لوغاريتمياً بالأوكتافات</strong>: كل مضاعفة (مثل <code>125 Hz → 250 Hz → 500 Hz → 1 kHz</code>) تُسمع كخطوة متساوية نحو الأعلى. لذلك تستخدم تدريبات المعادل <strong>الضوضاء الوردية (Pink Noise)</strong> لأنها توزّع طاقة متساوية لكل أوكتاف. المس أي نطاق لسماع مقارنة EQ A/B أو النغمة النقية:","btnEqAb":"▶ EQ A/B","btnTone":"▶ نغمة","bands":[{"hz":63,"title":"63 Hz • سب-باص","range":"20 – 80 Hz","desc":"يُحسّ أكثر مما يُسمع: عمق الكيك والـ808 والزخم السينمائي. الإفراط فيه يلتهم الهامش (Headroom) ويُحدث دويّاً في السماعات الصغيرة."},{"hz":125,"title":"125 Hz • الباص والقوة","range":"80 – 180 Hz","desc":"دفء وضربة الباص وجسم الكيك والأصوات الرجالية العميقة. يحدّد هل الأساس متماسك أم منتفخ."},{"hz":250,"title":"250 Hz • الامتلاء / العكارة","range":"180 – 350 Hz","desc":"جسم الجيتار والبيانو والغناء — لكنها أشهر <strong>منطقة عكارة (Mud)</strong> عند تكدّس عدة مسارات. خفض لطيف ينظّف المكس فوراً."},{"hz":500,"title":"500 Hz • الخشب والصندوقية","range":"350 – 750 Hz","desc":"دفء خشبي للآلات الأكوستيكية؛ زيادتها تجعل المكس مجوّفاً أو «كأنه داخل صندوق كرتون»."},{"hz":1000,"title":"1 kHz • القلب والغُنّة","range":"750 Hz – 1.5 kHz","desc":"المرساة الوسطى لمعظم الألحان — تبقى مسموعة حتى على سماعة الهاتف الصغيرة. الإفراط يبدو أنفياً."},{"hz":2000,"title":"2 kHz • الحضور والهجوم","range":"1.5 – 3 kHz","desc":"وضوح الكلام ونقرة الريشة وفرقعات السنير. الأذن البشرية حساسة للغاية في هذه المنطقة."},{"hz":4000,"title":"4 kHz • الحدّة والمباشرة","range":"3 – 5.5 kHz","desc":"الحروف الساكنة وحدّة الجيتار وإحساس القرب الأمامي. تُستخدم بحذر لأن الإفراط يُتعب الأذن سريعاً."},{"hz":8000,"title":"8 kHz • البريق واللمعان","range":"6 – 10 kHz","desc":"أصوات السين الحادة (الصفير حول 6–7 kHz) وبريق الصنوج ونضارة الاستوديو للجيتار والغناء."},{"hz":12000,"title":"12 kHz • الهواء (Air)","range":"10 – 16 kHz","desc":"لمعان حريري مفتوح يطفو فوق المكس كله — كفتح نافذة من دون قسوة أو حدّة."}],"sec2Tag":"2. فهم المعادل الصوتي (EQ)","sec2Chip":"الفلاتر • معامل Q • الخفض مقابل الرفع","sec2Title":"أشكال الفلاتر الأربعة وقاعدة «نظّف أولاً ثم لوّن»","sec2Lead":"<strong>المعادل (EQ)</strong> هو أداة تحكم دقيقة في مستوى الصوت لمناطق ترددية محددة. معرفة الأشكال الأربعة الأساسية تجعلك تسمع كل تعديل فوراً:","sec2Items":["<strong>قطع المنخفضات (High-Pass / Low-Cut):</strong> يزيل كل ما تحت تردد القطع. أداة التنظيف رقم 1 — يزيل الدويّ والضجيج السفلي من الغناء والجيتار والوتريات والصنوج.","<strong>قطع المرتفعات (Low-Pass / High-Cut):</strong> يلطّف كل ما فوق التردد المحدد. يهدّئ المسارات الحادة أو يدفع الوسائد الخلفية بهدوء للوراء.","<strong>فلتر الجرس (Bell) ومعامل Q:</strong> يرفع أو يخفض حول تردد مختار. <em>معامل Q صغير</em> (مثل <code>0.7</code>) يشكّل باتساع وموسيقية؛ <em>معامل Q كبير</em> (مثل <code>4–6</code>) يعمل بضيق ودقة جراحية لإزالة رنين مزعج.","<strong>الرف (Low / High Shelf):</strong> يرفع أو يخفض كامل الطرف المنخفض أو المرتفع بسلاسة كهضبة (مثل +2 dB «هواء» فوق 10 kHz).","<strong>الخفض قبل الرفع والتغطية (Masking):</strong> حين تتنافس آلتان على النطاق نفسه (مثل الكيك والباص عند 80–120 Hz)، يكون <em>خفض</em> المسار الثانوي أنظف دائماً من رفع الرئيسي بلا توقف."],"sec2BtnLowcut":"▶ A/B: Low-Cut (380 Hz)","sec2BtnHighcut":"▶ A/B: High-Cut (1.15 kHz)","sec2BtnWideQ":"▶ A/B: معامل Q واسع (0.75)","sec2BtnNarrowQ":"▶ A/B: معامل Q ضيق (4.6)","sec2BtnCutMid":"▶ A/B: خفض الوسط (−11 dB عند 500 Hz)","sec3Tag":"3. الصورة الستيريو والبانوراما","sec3Chip":"يسار • وسط • يمين","sec3Title":"صناعة الاتساع من دون أن يفقد المكس توازنه","sec3Lead":"عبر <strong>البانوراما (Panning)</strong> نوزّع الآلات بين أقصى اليسار (<code>L 100%</code>) والوسط (<code>C 0%</code>) وأقصى اليمين (<code>R 100%</code>). استمع بسماعات الرأس أو مكبرين لسماع الفرق:","sec3LeftTitle":"ما ينتمي إلى الوسط (Center)","sec3LeftText":"<strong>الكيك والباص والسنير والغناء الرئيسي</strong> تشكّل العمود الفقري المستقر في المنتصف. الترددات المنخفضة تحمل طاقة ضخمة؛ تحريكها بالكامل لجهة واحدة يخلّ بالتوازن ويضعفها في المونو.","sec3RightTitle":"ما ينفتح يساراً ويميناً","sec3RightText":"<strong>جيتارات الإيقاع والبيانو والكورال والإيقاعات والألحان المرافقة</strong> تفتح مساحة للغناء في المنتصف. الموازنة المتقابلة (مثل الجيتار يساراً والبيانو يميناً) تحفظ الاتزان.","sec3Note":"<strong>تحقق من التوافق مع المونو:</strong> أنظمة النوادي وسماعات البلوتوث والهواتف تجمع اليسار واليمين إلى <em>مونو</em>. إذا بدا مؤثر واسع فجأة مجوّفاً أو نحيفاً في المونو فثمة إلغاء طوري (Phase Cancellation).","sec3BtnMono":"▶ 1. مكس مونو ضيق (الكل في الوسط)","sec3BtnStereo":"▶ 2. مكس ستيريو واسع (جيتار يسار · بيانو يمين)","sec3BtnPanSweep":"▶ 3. حركة بانوراما (يسار ← وسط ← يمين)","sec4Tag":"4. العمق (القرب والبعد)","sec4Chip":"صدى • تأخير • صوت مباشر","sec4Title":"البُعد الثالث: في المقدمة أم في عمق القاعة","sec4Lead":"يمتلك المكس الحيّ ثلاثة محاور: <strong>الارتفاع</strong> (الترددات)، <strong>العرض</strong> (البانوراما) و<strong>العمق</strong> (أمام ↔ خلف). يقدّر الدماغ المسافة بثلاث إشارات بسيطة:","sec4Steps":["<strong>1. جاف مقابل الصدى (Dry/Wet):</strong> كلما زاد الصوت المباشر الجاف، بدا العازف أقرب إليك. وكثرة <em>الصدى (Reverb)</em> تدفع الصوت فوراً إلى عمق الغرفة.","<strong>2. السطوع (تخميد المرتفعات):</strong> يمتصّ الهواء الترددات العالية مع المسافة. الصوت اللامع يبدو قريباً، بينما يبدو الصوت الداكن قليلاً (High-Cut) أبعد.","<strong>3. Pre-Delay وDelay بدل الصدى المفرط:</strong> تأخير مبدئي قصير <em>Pre-Delay</em> (20–50 ms قبل ذيل الصدى) يُبقي الغناء واضحاً في المقدمة. وغالباً ما يمنح <em>التأخير الإيقاعي (Delay)</em> عمقاً أنظف من الصدى الكثيف."],"sec4BtnDry":"▶ قريب ومباشر (جاف في المقدمة)","sec4BtnWet":"▶ بعيد وناعم (أخفض مع صدى غني)","sec5Tag":"5. الديناميكية والضاغط والهامش","sec5Chip":"Threshold • Ratio • Attack • Release","sec5Title":"ضبط المستويات من دون سحق حيوية الموسيقى","sec5Lead":"<strong>الديناميكية</strong> هي الفرق بين أخفض اللحظات وأعلاها. يعمل <strong>الضاغط (Compressor)</strong> كمنزلق صوت آلي فائق السرعة يروض القمم العالية برفق فتبقى التفاصيل الهادئة مسموعة:","sec5Facts":[{"title":"Threshold (العتبة)","text":"المستوى (مثل <span dir=\"ltr\">−18 dBFS</span>) الذي يبدأ عنده الضاغط بالعمل؛ كل ما دونه يمرّ بلا تغيير."},{"title":"Ratio (النسبة)","text":"شدة الضغط فوق العتبة: <code>2:1</code> لطيف، <code>4:1</code> متماسك، ومن <code>10:1</code> فأكثر يعمل كمحدّد (Limiter)."},{"title":"Attack (زمن الاستجابة)","text":"سرعة الإمساك: <em>سريع</em> (1–5 ms) ينعّم القمم الحادة؛ <em>بطيء</em> (20–40 ms) يسمح بمرور الضربة الأولى (Punch)."},{"title":"Release (زمن التحرير)","text":"سرعة عودة الصوت لوضعه الطبيعي — يكون أكثر موسيقية حين يتنفس مع إيقاع الأغنية."}],"sec5Headroom":"<strong>الهامش والقصّ الرقمي (<code>0 dBFS</code>):</strong> في الصوت الرقمي يمثّل <code>0 dBFS</code> سقفاً صلباً يتشوّه الصوت فوقه بقسوة (Clipping). اترك نحو <code>6 dB</code> هامشاً أثناء المكس، ثم ارفع العلوّ النهائي بمحدّد <strong>Limiter</strong> نظيف.","sec6Tag":"6. ممارسة الاستماع وحماية السمع","sec6Chip":"فليتشر-مانسون والاستراحات","sec6Title":"لماذا يحمي الاستماع الهادئ أذنيك ويحسّن المكس معاً","sec6Steps":["<strong>فخّ العلوّ (منحنى فليتشر-مانسون):</strong> عند ارتفاع الصوت تلتقط الأذن الباص والمرتفعات بقوة أكبر تلقائياً. لذلك يخدعنا «+1 dB أعلى» ويبدو أفضل — ساوى مستوى الصوت دائماً عند مقارنة A/B!","<strong>المراجعة بصوت منخفض:</strong> اخفض المكس إلى مستوى محادثة هادئة. إذا ظل الغناء والسنير واللحن الرئيسي واضحين، فالتوازن سليم.","<strong>الاستراحات وصحة السمع:</strong> بعد 30–45 دقيقة من التركيز تتكيّف الأذن مع الحدّة أو الباص الزائد. خمس دقائق من الصمت الحقيقي تعيد معايرة أذنيك وتحفظ سمعك مدى الحياة."],"sec6JumpArticle":"مقال: العمق والحدّة والهواء ←","sec6JumpPhysics":"إلى الفيزياء والصوت ←","sec6JumpArranging":"إلى التوزيع الموسيقي ←"};
const MELODY_REFERENCE_COPY_AR = {"sec1Tag":"1. الخطوة والقفزة والخط اللحني","sec1Chip":"لماذا تعلق الألحان في الذهن","sec1Title":"ما الذي يجعل اللحن لا يُنسى","sec1Lead":"Singable melodies keep a simple balance: many <strong>steps</strong> to the neighboring note and a few well-placed <strong>leaps</strong>. In the picture, height shows pitch and length shows duration. Leaps of a fourth or more are drawn bold.","sec1Aria":"Type of melody","sec1Options":{"steps":"Steps + One Leap","leaps":"Leaps Only"},"sec1Captions":{"steps":"<strong>Steps carry the line, the leap marks the peak.</strong> The ear follows stepwise motion like natural speech. The upward leap opens the space, then steps in the opposite direction balance it.","leaps":"<strong>Every move is a leap.</strong> The line sounds restless and is hard to remember."},"sec1ShapeTitle":"Four Classic Contours","sec1ShapeAria":"Contour","sec1ShapeOptions":{"arch":"Arch","wave":"Wave","rise":"Ascent","fall":"Descent"},"sec1ShapeCaptions":{"arch":"<strong>Arch:</strong> rises to a peak and settles calmly. The timeless classic.","wave":"<strong>Wave:</strong> moves gently up and down.","rise":"<strong>Ascent:</strong> builds energy, for example into a chorus.","fall":"<strong>Descent:</strong> sounds like a sigh and releases tension."},"sec2Tag":"2. الفكرة اللحنية والتنويع والتتابع","sec2Chip":"من 3 نغمات تولد أغنية","sec2Title":"التكرار مع تغيير صغير: سرّ الألحان الجذّابة","sec2Lead":"A <strong>motif</strong> is the smallest recognizable musical idea, often just 3 to 5 notes with a catchy rhythm like the <em>da-da-da-daaa</em> of Beethoven’s Fifth. Good melodies do not keep adding new ideas, they <strong>develop one</strong>.","sec2Aria":"What happens to the motif","sec2Options":{"repeat":"Repetition","sequence":"Sequence","rhythm":"New Rhythm","climax":"Climax"},"sec2Captions":{"repeat":"<strong>Exact repetition:</strong> The ear loves recognition. Hearing the motif a second time already locks it into memory.","sequence":"<strong>Sequence:</strong> The same motif moves up one scale step each time, and it works downward just as well. This creates forward drive and stays familiar.","rhythm":"<strong>Rhythmic variation:</strong> The same pitches, first dotted, then syncopated with a rest. It sounds fresh and stays related.","climax":"<strong>Climax:</strong> On the third pass the melody breaks out of the pattern and reaches its highest note."},"sec3Tag":"3. الصياغة والسؤال والجواب","sec3Chip":"جملة أولى • جملة ثانية • تنفّس","sec3Title":"علامات الترقيم في الموسيقى: لماذا لا تقل السكتات أهمية عن النغمات","sec3Lead":"Without rests, a melody sounds like a text with no periods or commas. Usually 2 or 4 bars form a <strong>phrase</strong>. Two phrases often behave like a <strong>question (antecedent)</strong> and an <strong>answer (consequent)</strong>.","sec3BtnQuestion":"▶ Question","sec3BtnAnswer":"▶ Answer","sec3BtnPeriod":"▶ Question and Answer","sec3Question":"Question","sec3Answer":"Answer","sec3Caption":"<strong>Both begin the same way, only the ending differs.</strong> The question stays suspended on a note of the dominant (V), often Re or Ti: a half cadence. The rest lets it sink in, gives the voice air and leaves room for a short fill. The answer lands on the root over I: an authentic cadence.","sec4Tag":"4. نغمات الكورد مقابل نغمات التوتر","sec4Chip":"حين يلتقي اللحن بالهارموني","sec4Title":"كيف تحتك نغمات اللحن بالكوردات تحتها ثم تستقر","sec4Lead":"Over every chord, the notes of the scale play different roles. The colored lanes show the notes of C major: <code>1</code>, <code>3</code> and <code>5</code>. Outlined notes do not belong to the chord.","sec4Aria":"Melody notes over C major","sec4Options":{"chord":"Chord Tones Only","passing":"Passing Tone","leaning":"Appoggiatura"},"sec4Captions":{"chord":"<strong>Chord tones are stable anchors.</strong> When the melody lands on them, especially on strong beats, it sounds clear and grounded, but also plain.","passing":"<strong>Passing and neighbor tones:</strong> D connects C and E. F only steps away briefly and returns to E. Both usually fall on weak beats.","leaning":"<strong>Appoggiatura (leaning tone):</strong> A lands right on the strong beat outside the chord and only then resolves one step down to G. That brief friction creates longing."},"sec5Tag":"5. قوالب الأغاني والقوس الدرامي","sec5Chip":"مقدمة • كوبليه • لازمة • بريدج","sec5Title":"هندسة الأغنية الكاملة","sec5Lead":"A song joins contrasting sections into one arc. Tap a building block to see where it appears. The taller the block, the more tension, as a rough outline.","sec5Parts":[{"name":"المقدمة (Intro)","role":"الافتتاح والجو العام","desc":"تقدّم الإيقاع والمقام واللون الصوتي — غالباً بالريف الرئيسي أو نمط الكوردات قبل دخول الغناء."},{"name":"الكوبليه (Verse)","role":"القصة والتمهيد","desc":"يروي كلمات الأغنية ويتحرك غالباً في طبقة أهدأ وأخفض لتبقى هناك مساحة للصعود لاحقاً."},{"name":"ما قبل اللازمة (Pre-Chorus)","role":"منحدر التصعيد","desc":"قسم انتقالي قصير (2–4 مازورات) يصعّد التوتر الهارموني واللحني ليولّد ترقّباً للّازمة."},{"name":"اللازمة (Chorus)","role":"الذروة والخطاف (Hook)","desc":"القلب العاطفي للأغنية: أكثر الألحان رسوخاً، غالباً في طبقة أعلى وإيقاع أوضح وتوزيع أوسع."},{"name":"الجسر (Bridge / C)","role":"التباين ونقطة التحول","desc":"يكسر النمط عمداً بعد اللازمة الثانية (كوردات وخط لحني جديد) لتعود اللازمة الأخيرة بطاقة متجددة."},{"name":"الخاتمة (Outro)","role":"التهدئة والختام","desc":"تعيد الطاقة بهدوء أو تكرّر الخطاف الرئيسي أو تضع كورد ختامٍ مفاجئاً."}],"sec5FormLink":"الشكل الموسيقي","sec5Note":"Modern songs mostly follow the <strong>verse–chorus form</strong> shown above. Jazz standards, musicals and many Beatles songs (like “Yesterday”) use <strong>AABA form</strong>: the main theme twice, a contrasting middle section (bridge), then back.","sec5Aria":"Song section","sec5AabaTitle":"AABA: The Other Classic Form","sec6Tag":"6. بوصلة الأذن للإملاء اللحني","sec6Chip":"طريقة الخطوات الأربع","sec6Title":"كيف تحفظ الألحان وتتعرف عليها بثقة أثناء التدريب","sec6Steps":["<strong>1. Contour first:</strong> Where does the line rise, fall or leap? Single notes come later.","<strong>2. Start and goal:</strong> After the reference cadence, on which degree (<code>Do, Mi, Sol …</code>) does the phrase begin, and where does it land?","<strong>3. Separate rhythm from pitch:</strong> Tap or speak the pattern first, then fill in the pitches.","<strong>4. Sing it silently:</strong> What you can sing back in your head is stored. Now you can check every note calmly."],"sec6JumpSolfege":"إلى الصولفيج والدرجات ←","sec6JumpIntervals":"إلى المسافات الموسيقية ←","sec6JumpRhythm":"إلى الإيقاع والموازين ←","sec6JumpArranging":"إلى التوزيع الموسيقي ←"};
const COUNTERPOINT_REFERENCE_COPY_AR = {"sec1Tag":"1. ما هو الكونترابنط؟","sec1Chip":"Punctus contra punctum","sec1Title":"عندما يتحاور لحنان على قدم المساواة","sec1Lead":"<strong>Counterpoint</strong> comes from the Latin <em>punctus contra punctum</em>, “point against point” (point = note). Instead of one tune with accompaniment, <strong>two or more independent lines</strong> interweave. Each stays singable on its own, and together they form coherent harmony.","sec1Aria":"Texture","sec1Options":{"homo":"Homophony","poly":"Counterpoint"},"sec1Captions":{"homo":"<strong>One line leads (vertical thinking).</strong> The other parts sit underneath as chords. Ideal when the lyrics take center stage.","poly":"<strong>Two equal lines (horizontal thinking, polyphony).</strong> Each has its own contour and rhythm. The ear can follow one voice or both together."},"sec2Tag":"2. حركات الأصوات الأربع","sec2Chip":"أبجدية قيادة الأصوات","sec2Title":"كيف يمكن لصوتين أن يتحركا بالنسبة لبعضهما","sec2Lead":"When two voices move to the next note, there are <strong>four types of motion</strong>. They decide whether the voices fuse or stay independent. The numbers below name the interval: 3 is a third, 8 an octave.","sec2Aria":"Type of motion","sec2Options":{"contrary":"Contrary","oblique":"Oblique","parallel":"Parallel","similar":"Similar"},"sec2Captions":{"contrary":"<strong>One rises, the other falls</strong> (<em>motus contrarius</em>). The heart of counterpoint: the greatest independence and space.","oblique":"<strong>One holds, the other moves</strong> (<em>motus obliquus</em>). This brings calm and orientation and is the basis for suspensions.","parallel":"<strong>Same direction, same interval</strong> (<em>motus parallelus</em>). In thirds and sixths this sounds warm and full, in fifths and octaves the voices fuse too strongly.","similar":"<strong>Same direction, different interval</strong> (<em>motus rectus</em>), here alternating thirds and sixths. Used sparingly, it keeps the balance."},"sec3Tag":"3. التآلف ومنع الخامسات المتوازية","sec3Chip":"Acoustics, Not Bureaucracy","sec3Title":"لماذا تُتجنّب الخامسات والأوكتافات المتوازية في الكونترابنط","sec3Lead":"The rules of counterpoint have one goal: <strong>every voice should stay clearly audible and independent.</strong> Compare two upper voices over the same lower voice.","sec3Aria":"Upper voice","sec3Options":{"fifths":"Parallel Fifths","contrary":"Contrary Motion"},"sec3Captions":{"fifths":"<strong>Always 5: the upper voice becomes a copy.</strong> The ear briefly fuses both lines into a single, hollow-sounding voice. Polyphony collapses.","contrary":"<strong>Each line keeps its own profile.</strong> One reaches its highest note while the other is at its lowest. Rhythm can separate them too: when one voice rests on a long note, the other may bloom."},"sec3OvertoneTitle":"Why Fifths Fuse","sec3OvertoneText":"Every note carries a series of overtones. The simpler the frequency ratio of two notes, the more of them coincide. Linked overtones coincide, shown in just intonation above C.","sec3Groups":{"perfect":"Perfect consonance","imperfect":"Imperfect consonance","dissonant":"Dissonance"},"sec3OvertoneLabel":"Overtones of {a} and {b}: {n} of the first {max} partials of {a} coincide with {b}","sec3OvertoneCaptions":{"perfect":"Many overtones coincide, so the notes fuse. That is why voices lose their independence when they move in parallel.","imperfect":"Only a little overlaps. Thirds and sixths sound warm and colorful while both voices stay distinct. They are the backbone of counterpoint, minor thirds and sixths included.","dissonant":"Nothing overlaps in this range. The friction brings life and forward pull. In strict style it is prepared, as a passing tone or a tied suspension, and resolves by step.","fourth":"A special case: acoustically, the fourth is a consonance. Above the lowest voice, strict style still treats it as a dissonance."},"sec4Tag":"4. الأنواع الخمسة عند فوكس","sec4Chip":"Gradus ad Parnassum (1725)","sec4Title":"خطوة بخطوة نحو الكونترابنط الحر","sec4Lead":"Johann Joseph Fux created a training method that Haydn, Mozart and Beethoven all studied. Over a calm given melody, the <strong>cantus firmus</strong>, the second voice becomes more agile in five levels (<em>species</em>). Circled numbers are dissonances.","sec4Species":[{"name":"النوع الأول","role":"1 : 1 • نغمة مقابل نغمة","desc":"نغمة متآلفة واحدة مقابل كل نغمة من اللحن الأساسي. يصقل الإحساس بالحركة العكسية والمسافات النقية."},{"name":"النوع الثاني","role":"2 : 1 • نغمتان مقابل واحدة","desc":"نغمتان بيضاوان مقابل كل نغمة أساسية. يُدخل سلاسة الإيقاع ونغمات العبور المتنافرة على النبض الضعيف."},{"name":"النوع الثالث","role":"4 : 1 • أربع مقابل واحدة","desc":"أربع نغمات سوداء مقابل كل نغمة أساسية. ينسج أقواسًا لحنية حيوية بنغمات عبور ومجاورة."},{"name":"النوع الرابع","role":"السنكوب والتعليقات","desc":"تُربط نغمة متآلفة عبر خط المازورة فتحدث احتكاكًا وجيزًا (مثل 7–6 أو 4–3) ثم تنحل بنعومة خطوةً إلى الأسفل."},{"name":"النوع الخامس","role":"المزهر (Floridus)","desc":"يمزج الأنواع الأربعة بحرية في لحن مضاد مرن ومعبّر — موسيقى حيّة متكاملة!"}],"sec4Aria":"Species","sec4Hint":"Listen for the brief friction on each new bass note: 7, then 6. This <strong>suspension</strong> effect gives chills from Palestrina and Bach to film scores.","sec5Tag":"5. التقليد والكانون والفوجا","sec5Chip":"فكرة واحدة، أصوات متعددة","sec5Title":"عندما تحاكي الأصوات بعضها وتعكس لحنها كالمرآة","sec5Lead":"Counterpoint becomes especially dense when the voices pass on <strong>the same theme</strong>. When voice 2 picks up the motif shortly after voice 1, this is called <strong>imitation</strong>, often at the same pitch, an octave lower or a fifth higher.","sec5Aria":"Form of imitation","sec5Options":{"canon":"Canon","fugue":"Fugue"},"sec5Theme":"Theme","sec5Countersubject":"Countersubject","sec5Captions":{"canon":"<strong>Canon: the same melody, only later.</strong> The strictest form of imitation, kept up through the whole piece, as in “Frère Jacques”. In Pachelbel’s Canon, three violins form the canon over a repeating bass.","fugue":"<strong>Fugue: answer on the fifth.</strong> One voice introduces the theme (<em>dux</em>) alone. The next answers a fifth higher (<em>comes</em>) while the first spins its own countermelody (<em>countersubject</em>). Perfected by Johann Sebastian Bach."},"sec5TransformTitle":"Transforming a Theme","sec5TransformAria":"Transformation","sec5TransformOptions":{"inversion":"Inversion","retrograde":"Retrograde","augmentation":"Augmentation"},"sec5TransformCaptions":{"inversion":"<strong>Turned upside down:</strong> Every move up becomes the same move down, mirrored at the dashed line.","retrograde":"<strong>Played backwards:</strong> The last note comes first.","augmentation":"<strong>In slow motion:</strong> Every note lasts twice as long."},"sec6Tag":"6. الكونترابنط اليوم وبوصلة الاستماع","sec6Chip":"من باخ إلى البوب والسينما","sec6Title":"أين تسمع الكونترابنط كل يوم — وكيف تتبّعه بأذنك","sec6Lead":"A <strong>walking bass</strong> in jazz, Paul McCartney’s bass lines with the Beatles, two answering guitars in rock, countermelodies in pop choruses or film music: the same principles apply everywhere.","sec6Steps":["<strong>1. Track one voice at a time:</strong> Silently sing the top line on the first listen, only the bass on the second.","<strong>2. Opening and closing:</strong> When the top line rises and the bass falls, you hear contrary motion bloom.","<strong>3. Feel suspensions:</strong> brief tension on strong beats that relaxes one step lower.","<strong>4. Use it yourself:</strong> Keep one voice calm when the melody is busy, and let it answer in the breathing gaps."],"sec6JumpMelody":"إلى اللحن والصيغة ←","sec6JumpIntervals":"إلى المسافات الموسيقية ←","sec6JumpChords":"إلى الكوردات ←","sec6JumpArranging":"إلى التوزيع الموسيقي ←"};
const INTONATION_REFERENCE_COPY_AR = {"sec1Tag":"1. ما هو التنغيم (ضبط الطبقة)؟","sec1Chip":"السنت والضبط الدقيق","sec1Title":"أكثر من «صح أو خطأ» — فنّ إصابة النغمة بدقّة تامّة","sec1Lead":"يعني <strong>التنغيم</strong> إصابة النغمة بنقاء داخل السياق الموسيقي — نسبةً إلى نغمة أساس أو تآلف أو فرقة، لا بمعزل عنها. يقيس الموسيقيون الانحرافات الدقيقة بوحدة <strong>السنت</strong>: <span dir=\"ltr\">100 cents</span> تساوي نصف بُعد، و<span dir=\"ltr\">1,200 cents</span> تساوي أوكتافاً كاملاً.","sec1LeftTitle":"منخفض (فلات، <span dir=\"ltr\">− cents</span>)","sec1LeftText":"يبدو باهتاً أو ثقيلاً أو «هابطاً». يحدث كثيراً في الكورال والوتريات وآلات النفخ عند ضعف دعم النفس أو في الجمل الهابطة.","sec1RightTitle":"مرتفع (شارب، <span dir=\"ltr\">+ cents</span>)","sec1RightText":"يبدو مشدوداً أو ضيّقاً أو حادّاً. ينتج غالباً عن فرط الضغط أو التوتر أو دفع الهواء — خصوصاً في الطبقات العالية والمقاطع القوية.","sec1BtnFlat":"▶ منخفض (<span dir=\"ltr\">−25 ct</span>)","sec1BtnClean":"▶ مضبوط (<span dir=\"ltr\">0 ct</span>)","sec1BtnSharp":"▶ مرتفع (<span dir=\"ltr\">+25 ct</span>)","sec2Tag":"2. سماع النبضات الصوتية","sec2Chip":"البوصلة السمعية","sec2Title":"لماذا تشعر الأذن بعدم الضبط كـ «تموّج»؟","sec2Lead":"عندما تنحرف نغمتان قليلاً إحداهما عن الأخرى، تتعزّز موجتاهما وتضعفان بالتناوب، فيظهر نبض إيقاعي يُعرف بـ <strong>النبضات (Beating)</strong>. كلّما زاد الانحراف تسارع الارتجاف؛ وحين تستقرّ النغمة في مكانها الصحيح يبطؤ التموّج حتى يختفي في صفاء هادئ. وتتوقف السرعة أيضاً على الطبقة: عند A4 (440 Hz) يعطي انحراف 30 سنتاً نحو 8 نبضات في الثانية، و10 سنتات نحو 2.5 — وفي الأوكتاف الأدنى نصف ذلك.","sec2Facts":[{"name":"<span dir=\"ltr\">±30–35 ct</span> (واضح)","desc":"ارتجاف سريع وقلق — سهل التمييز ومثالي للبداية."},{"name":"<span dir=\"ltr\">±15–20 ct</span> (متوسط)","desc":"نبض مسموع بوضوح يشبه تريمولو ناعماً فوق الصوت."},{"name":"<span dir=\"ltr\">±5–10 ct</span> (دقيق)","desc":"تموّج بطيء وهادئ — نطاق الدقّة للجوقة والأوركسترا والاستوديو."},{"name":"<span dir=\"ltr\">0 ct</span> (مستقر تماماً)","desc":"إشراق هادئ ورنين مفتوح — «تستقر» النغمة في موضعها."}],"sec2BtnFast":"▶ نبض سريع (<span dir=\"ltr\">+30 ct</span>)","sec2BtnSlow":"▶ تموّج بطيء (<span dir=\"ltr\">+10 ct</span>)","sec2BtnLocked":"▶ مستقر تماماً (<span dir=\"ltr\">0 ct</span>)","sec3Tag":"3. الضبط الخالص مقابل التعديل المتساوي","sec3Chip":"لماذا تستقر نسبة <span dir=\"ltr\">5 : 4</span>","sec3Title":"في التآلف، «المضبوط» يختلف صوته عن البيانو","sec3Lead":"يعتمد البيانو <strong>التعديل المتساوي</strong> (كل نصف بُعد يساوي <span dir=\"ltr\">100 cents</span> تماماً) لتعمل السلالم الـ 24 بالتساوي. أمّا الصوت البشري والوتريات وآلات النفخ فتستطيع تعديل كل نغمة حيّاً وضبط التآلفات بـ <strong>الضبط الخالص</strong> حتى تتطابق التوافقيات بلا نبضات:","sec3Ratios":[{"name":"الأوكتاف (<span dir=\"ltr\">2 : 1</span>)","offset":"0 ct","desc":"متطابق في النظامين — ساكن تماماً ومفتوح بلا احتكاك."},{"name":"الخامسة التامّة (<span dir=\"ltr\">3 : 2</span>)","offset":"+2 ct","desc":"أوسع من البيانو بسنتَين فقط — العمود الفقري الثابت لأي فرقة."},{"name":"الثالثة الكبيرة (<span dir=\"ltr\">5 : 4</span>)","offset":"−14 ct","desc":"أخفض بوضوح من البيانو! هذا الاسترخاء الطفيف يمنح التآلف الكبير دفئاً واستقراراً مشرقاً."},{"name":"الثالثة الصغيرة (<span dir=\"ltr\">6 : 5</span>)","offset":"+16 ct","desc":"أعلى بوضوح من البيانو — تمنح التآلف الصغير صفاءً هادئاً بدل الثقل."}],"sec3Note":"<strong>مهم للتمرين:</strong> لذلك يُعَدّ <em>الضبط الخالص</em> نسبةً إلى نغمة البردون أو التآلف هو «المضبوط» في مدرّب التنغيم — تماماً كما يضبط الكورال والوتريات وآلات النفخ في العزف الحي.","sec3BtnThirdEt":"▶ ثالثة كبيرة بالتعديل المتساوي (<span dir=\"ltr\">+14 ct</span>)","sec3BtnThirdJust":"▶ ثالثة كبيرة خالصة (<span dir=\"ltr\">5 : 4</span>)","sec3BtnChordCompare":"▶ تآلف كبير: متساوٍ ← خالص","sec4Tag":"4. التنغيم داخل السياق الموسيقي","sec4Chip":"الهارموني واللحن","sec4Title":"النغمة نفسها تحتاج ضبطاً دقيقاً مختلفاً حسب دورها","sec4Lead":"التنغيم الجيّد ليس جامداً أبداً؛ فالموسيقي يوازن باستمرار بين الاستماع <strong>العمودي</strong> (التآلفي) و<strong>الأفقي</strong> (اللحني):","sec4Items":["<strong>ثالثات التآلف (عمودياً):</strong> أرخِ الثالثة الكبيرة قليلاً (<span dir=\"ltr\">−14 ct</span>) في التآلف الكبير الممتد، وارفع الثالثة الصغيرة بلطف (<span dir=\"ltr\">+16 ct</span>) في الصغير حتى تختفي النبضات.","<strong>النغمات الحسّاسة (أفقياً):</strong> في اللحن غالباً ما تميل النغمة الحسّاسة (مثل سي نحو دو) قليلاً إلى الأعلى لزيادة التجاذب نحو نغمة القرار.","<strong>الأساس والخامسة كمرساة:</strong> يحمل الباص والخامسة القاعدة. وحين يثبتان، تجد الثالثات والسادسات مكانها بسهولة.","<strong>الشدّة والطبقة:</strong> عند تصاعد الصوت أو في الطبقات العالية تميل الأصوات والآلات للارتفاع — حافظ على الاسترخاء واستمع نحو الباص."],"sec4BtnChordSharp":"▶ تآلف كبير: ثالثة مرتفعة (<span dir=\"ltr\">+18 ct</span> فوق النقية)","sec4BtnChordJust":"▶ تآلف كبير: ضبط خالص","sec4BtnMinorJust":"▶ تآلف صغير: ضبط خالص","sec5Tag":"5. أخطاء شائعة في العزف والغناء","sec5Chip":"الصوت، الوتريات، النفخ","sec5Title":"ما الذي تنتبه إليه الآلات المختلفة خصوصاً؟","sec5Lead":"لكل آلة ميولها الخاصة في التنغيم؛ ومعرفتها تتيح تصحيح الطبقة فوراً بالأذن:","sec5Tips":[{"name":"الغناء والكورال","desc":"تميل الجمل الهابطة والنغمات الطويلة للهبوط؛ وفي المقابل يُفضّل إبقاء الثالثة الكبيرة في التآلف الختامي مسترخية دون دفعها للأعلى."},{"name":"الوتريات (الكمان، التشيلو …)","desc":"استعن بالأوتار المطلقة كمرجع لخامسات خالصة، واسمع النغمة المستهدفة داخلياً قبل الانتقال بين المواضع."},{"name":"آلات النفخ (الخشبية والنحاسية)","desc":"وضعية الفم وتدفق الهواء ودرجة الحرارة تغيّر بعض النغمات — التمرين مع البردون يبني تصحيحاً تلقائياً."},{"name":"الغيتار والدستانات","desc":"الضغط الزائد أو شدّ الوتر جانبياً يرفع النغمة؛ اضغط خلف الدستان مباشرةً بضغط خفيف."}],"sec6Tag":"6. بوصلة التمرين لأذن دقيقة","sec6Chip":"استراتيجية عملية","sec6Title":"4 خطوات نحو تنغيم واثق","sec6Lead":"دقّة التنغيم ليست موهبة فطرية، بل عادة سمعية — بضع دقائق يومياً فوق نغمة مرجعية ثابتة تصقل الأذن بوضوح:","sec6Steps":["<strong>1. دع الأساس يستقرّ أولاً:</strong> استمع للبردون أو التآلف لحظة قبل الحكم — ابحث عن «الاستقرار» الهادئ لا عن نغمة معزولة.","<strong>2. دندِن بخفوت:</strong> عند الشك، دندِن المرجع أولاً ثم النغمة المستهدفة — غالباً ما يشعر الجسد فوراً هل تميل للصعود أم للهبوط.","<strong>3. سمّاعات الرأس ومستوى صوت معتدل:</strong> خصوصاً بين <span dir=\"ltr\">±5–15 cents</span> تكون النبضات الدقيقة أوضح بكثير عبر السمّاعات مقارنةً بمكبّر الهاتف.","<strong>4. اجمع بين البردون والمدرّب:</strong> اعزف أو غنّ سلالم بطيئة مع أداة <em>البردون ونغمة الضبط</em>، ثم صقل حكمك من المستوى 1 إلى 5 في <em>مدرّب التنغيم</em>."],"sec6JumpIntervals":"إلى المسافات الموسيقية ←","sec6JumpVocals":"إلى الصوت والغناء ←","sec6JumpPhysics":"إلى الفيزياء والصوت ←","sec6JumpTemperament":"مقال: التعديل والكوما ←"};
const TABLATURE_REFERENCE_COPY_AR = {"sec1Tag":"1. ستة خطوط، ستة أوتار","sec1Chip":"الوتر الحاد في الأعلى","sec1Title":"صورة لرقبة الجيتار","sec1Lead":"<strong>التابلاتشر</strong>، واختصاره <strong>تاب</strong>، يريك أين تضع أصابعك على الجيتار. كل خط يمثّل وترًا: في الأعلى <strong>وتر e</strong> الرفيع الحاد، وفي الأسفل <strong>وتر E</strong> السميك الغليظ.","sec1Memory":"<strong>لتتذكّر:</strong> ضع الجيتار مسطّحًا على حضنك والأوتار نحو السقف. من مكانك يصبح وتر e الحاد هو الأبعد، أي في الأعلى، تمامًا كما في التابلاتشر.","sec1FigTitle":"تآلف C كبير: نغمة نغمة أولًا، ثم معًا","sec1FigText":"من اليسار: وتر A عند الحاجز 3، وتر D عند الحاجز 2، وتر G مفتوح، وتر {h} عند الحاجز 1، وتر e الحاد مفتوح. في أقصى اليمين ترنّ الخمسة معًا.","sec1BtnSeq":"واحدة تلو الأخرى","sec1BtnAll":"معًا","sec1Points":["الحروف على اليسار هي أسماء الأوتار. كثير من التابلاتشر لا يكتبها.","كلمة «TAB» في البداية تعني فقط أن هذا تابلاتشر وليس مدرجًا موسيقيًا."],"sec2Tag":"2. قراءة الأرقام","sec2Chip":"الحاجز لا الإصبع","sec2Title":"كل رقم هو حاجز","sec2Lead":"يخبرك الرقم عند أي <strong>حاجز</strong> تضغط الوتر. المقصود هو الخانات بين القضبان المعدنية على الرقبة. يبدأ العدّ من رأس الجيتار.","sec2Points":["<strong>3</strong> يعني: اضغط عند الحاجز 3. ولا يُذكر أي إصبع تستخدم.","<strong>0</strong> يعني وترًا مفتوحًا: انقره دون ضغط.","<strong>x</strong> يعني وترًا مكتومًا: تلمس الوتر فقط فتسمع نقرة.","<strong>جنبًا إلى جنب</strong> يعني واحدًا بعد الآخر، من اليسار إلى اليمين. <strong>فوق بعضها</strong> يعني في الوقت نفسه.","إذا لم يكن على الخط رقم، فلا تعزف ذلك الوتر."],"sec2FigTitle":"لحن قصير لتتابعه","sec2FigText":"يبدأ هكذا: وتر A مفتوح مرتين، وتر A عند الحاجز 3، وتر D مفتوح. في النهاية يرنّ وتران معًا. تريك العلامة أين وصلت.","sec2Btn":"استمع إلى اللحن","sec3Tag":"3. تابلاتشر أم مخطط أم نوتة؟","sec3Chip":"ثلاث طرق للكتابة","sec3Title":"تآلف A صغير نفسه ثلاث مرات","sec3Lead":"هنا يعرض التابلاتشر والنوتة التآلف نغمة نغمة. أما المخطط فيعرضه دفعة واحدة.","sec3Btn":"استمع","sec3TabTitle":"التابلاتشر","sec3TabText":"<strong>يعرض</strong> الوتر والحاجز والترتيب. <strong>ينقصه</strong> أسماء النغمات والإيقاع غالبًا.","sec3GripTitle":"مخطط التآلف","sec3GripLabel":"مخطط تآلف A صغير، بدءًا من وتر E الغليظ: لا يُعزف، مفتوح، الحاجز 2، الحاجز 2، الحاجز 1، مفتوح","sec3GripText":"<strong>يعرض</strong> المسكة كاملة. الأوتار عمودية، ووتر E الغليظ على اليسار، وx تعني لا تعزف. <strong>ينقصه</strong> الترتيب والإيقاع.","sec3NotesTitle":"النوتة","sec3NotesText":"<strong>تعرض</strong> طبقة النغمة ومدتها لأي آلة. <strong>ينقصها</strong> على أي وتر تعزف النغمة.","sec3Tool":"يمكنك أن ترى كل مسكة على رقبة الجيتار كتابلاتشر أيضًا. اضغط هناك على «تابلاتشر».","sec4Tag":"4. الإيقاع في التابلاتشر","sec4Chip":"أحيانًا موجود وأحيانًا لا","sec4Title":"الأرقام نفسها وإيقاع آخر","sec4Lead":"تخبرك الأرقام ماذا تعزف، لا كم يدوم الصوت. ستجد لذلك ثلاثة حلول:","sec4Points":["<strong>بلا إيقاع:</strong> هكذا كثير من التابلاتشر على الإنترنت. المسافة بين الأرقام مجرد تلميح في أحسن الأحوال.","<strong>سيقان على التابلاتشر:</strong> توجد السيقان والروابط عند الأرقام أو تحت الخطوط.","<strong>نوتة في الأعلى:</strong> يعرض المدرج الإيقاع، ويعرض التابلاتشر المسكة."],"sec4LegendTitle":"هكذا يكتبه Lauscher","sec4LegendText":"من اليسار: <strong>سوداء</strong> بساق، اثنتان من <strong>ذات السن</strong> برابط، <strong>بيضاء</strong> بدائرة وساق، <strong>كاملة</strong> بدائرة دون ساق. لا توجد قاعدة ثابتة، وتكتبها كتب أخرى بشكل مختلف.","sec4ATitle":"الإيقاع A","sec4AText":"سوداوان، اثنتان من ذات السن، ثم سوداء.","sec4ABtn":"استمع إلى الإيقاع A","sec4BTitle":"الإيقاع B","sec4BText":"أربع من ذات السن، ثم بيضاء.","sec4BBtn":"استمع إلى الإيقاع B","sec4Tip":"<strong>نصيحة:</strong> استمع أولًا ثم اعزف. حين يستقر الصوت في أذنك، يبقى على التابلاتشر أن يريك مكانه فقط.","sec4Article":"مقالة: هل هذا التابلاتشر صحيح؟ ←","sec5Tag":"5. علامات العزف","sec5Chip":"في المطبوع وعلى الإنترنت","sec5Title":"كيف تُعزف النغمة","sec5Lead":"تكشف العلامات عند الأرقام أسلوب العزف. ترى في الصورة العلامة المطبوعة، وبجانب الاسم طريقة كتابتها في تابلاتشر الإنترنت.","sec5Hammer":"انقر النغمة الأولى فقط. للثانية اطرق الوتر بإصبع على الرقبة.","sec5Pull":"انقر النغمة الأولى فقط. ثم اسحب الإصبع عن الوتر فترنّ النغمة الأغلظ.","sec5Slide":"ينزلق الإصبع على الوتر إلى الرقم التالي، صعودًا أو هبوطًا.","sec5Bend":"ادفع الوتر جانبًا حتى ترتفع النغمة. ½ يعني: أعلى بنصف بُعد.","sec5Vibrato":"يحرّك الإصبع الضاغط الوتر قليلًا فتتموّج النغمة.","sec5Palm":"تستند حافة الكف بخفة على الأوتار قرب الجسر. يأتي الصوت قصيرًا ومكتومًا.","sec5MuteName":"نغمة مكتومة","sec5Mute":"تلمس اليد التي على الرقبة الوتر فقط. تسمع نقرة دون نغمة واضحة.","sec5Note":"التابلاتشر على الإنترنت غير موحّد. كثيرًا ما تجد شرحًا للعلامات في البداية أو النهاية.","sec6Tag":"6. الدوزان والكابو","sec6Chip":"يُكتب عادةً في البداية","sec6Title":"اضبط الأوتار أولًا ثم اعزف","sec6Lead":"إن لم يُذكر شيء فالمقصود <strong>الدوزان القياسي</strong>، من الغليظ إلى الحاد: E A D G {h} e. أما الدوزان المختلف أو الكابو فيُكتب عادةً في بداية التابلاتشر.","sec6FigTitle":"Drop D","sec6FigText":"يُخفض وتر E الغليظ بُعدًا كاملًا إلى D. هكذا تعزف تآلفات قوية على الأوتار الثلاثة الغليظة بإصبع واحد.","sec6Points":["<strong>مع الكابو</strong> تُعدّ الأرقام ابتداءً منه: 0 هو الوتر الذي يبدأ عند الكابو، و2 هو الحاجز الثاني بعده.","إذا كان الكابو عند الحاجز 2، يرنّ كل شيء أعلى بمقدار نصفَي بُعد. وتبقى الأرقام كما هي."],"sec7Tag":"7. الباص وآلات أخرى","sec7Chip":"الخطوط = الأوتار","sec7Title":"أربعة أوتار، أربعة خطوط","sec7Lead":"يوجد تابلاتشر لكثير من الآلات الوترية المنبورة، وغالبًا بخط لكل وتر. في <strong>الباص</strong> أربعة خطوط: في الأعلى وتر G الحاد، وفي الأسفل وتر E الغليظ.","sec7FigTitle":"خط باص في C كبير","sec7FigText":"على الهاتف تسمع النغمات الغليظة أفضل بالسماعات.","sec7Btn":"استمع إلى خط الباص","sec7Points":["<strong>الأوكوليلي:</strong> أربعة خطوط أيضًا، من الأسفل G C E A. المعتاد أن يكون G حادًا، فلا يكون الخط الأسفل عندها أغلظ وتر.","<strong>أغلظ بأوكتاف:</strong> يرنّ الجيتار والباص أغلظ بأوكتاف مما تُكتب نوتتهما. لا يهم ذلك في التابلاتشر لأنه يعرض المسكة."],"linkTitle":"تابلاتشر للجيتار والباص","linkText":"إلى جانب النوتة يوجد التابلاتشر: الخطوط هي الأوتار والأرقام هي الحواجز.","linkBtn":"المعرفة: تابلاتشر ←"};
const SOLFEGE_STEPS_AR = [{"syllable":"Do","degree":"الدرجة الأولى (أساس القرار / التونيك)","semitones":0,"resolvePath":[0],"resolveDesc":"مستقرّ بالفعل في البيت على درجة القرار (يتكرر Do لتأكيد الثبات)","color":"sage","character":"راسخ كالصخر، هادئ، وصول إلى البيت","desc":"كل درجة أخرى في السلم تستمد توترها فقط من علاقتها بـ Do. عندما يستقر اللحن على Do، تتنفس أذنك الصعداء."},{"syllable":"Re","degree":"الدرجة الثانية (فوق القرار)","semitones":2,"resolvePath":[2,0],"resolveDesc":"يحلّ هابطاً نحو القرار: Re → Do","color":"peach","character":"عائم، متسائل، في حالة حركة","desc":"يجلس Re بارتياح بين Do و Mi. التوقف على Re في نهاية جملة يبدو مفتوحاً وتساؤلياً — فهو يميل بطبيعته خطوةً واحدة إلى الأسفل نحو Do."},{"syllable":"Mi","degree":"الدرجة الثالثة (الثالثة الكبيرة)","semitones":4,"resolvePath":[4,2,0],"resolveDesc":"يهبط بلطف على السلم: Mi → Re → Do","color":"sage","character":"دافئ، مضيء، مريح، مستقر","desc":"يحدد Mi الطابع الكبير للمفتاح الموسيقي. وعند العودة إلى البيت، ينساب بسلام عبر Re هبوطاً إلى درجة القرار Do."},{"syllable":"Fa","degree":"الدرجة الرابعة (تحت المسيطرة)","semitones":5,"resolvePath":[5,4,2,0],"resolveDesc":"يحلّ هابطاً نحو القرار: Fa → Mi → Re → Do","color":"peach","character":"ثقيل، جاد، مشدود إلى الأسفل","desc":"يقع Fa فوق Mi بنصف خطوة واحدة فقط! هذا القرب الشديد يولّد جاذبية قوية للأسفل: يهبط Fa أولاً إلى Mi ثم يسير إلى البيت عبر Re نحو Do."},{"syllable":"Sol","degree":"الدرجة الخامسة (المسيطرة)","semitones":7,"resolvePath":[7,9,11,12],"resolveDesc":"يصعد نحو القرار العلوي: Sol → La → Ti → Do","color":"sage","character":"متألق، منفتح، قوي، المرتكز الثاني","desc":"بدءاً من Sol صعوداً، يتجه النصف العلوي من الأوكتاف نحو Do العالي (Sol → La → Ti → Do)."},{"syllable":"La","degree":"الدرجة السادسة (أساس الصغير النسبي)","semitones":9,"resolvePath":[9,11,12],"resolveDesc":"يصعد نحو القرار العلوي: La → Ti → Do","color":"lilac","character":"غنائي، رقيق، مشوب بحنين خفيف","desc":"La هو أيضاً النغمة الأساسية للسلم الصغير النسبي. وفي الاستماع الوظيفي للسلم الكبير، يصعد La عبر النغمة الحساسة Ti إلى Do العلوي المشرق."},{"syllable":"Ti","degree":"الدرجة السابعة (النغمة الحساسة)","semitones":11,"resolvePath":[11,12],"resolveDesc":"حلّ مباشر للنغمة الحساسة صعوداً: Ti → Do","color":"peach","character":"مغناطيسي، مُلحّ، يتوق إلى الصعود","desc":"يميل Ti بنصف نغمة واحدة فقط تحت Do العلوي. لا توجد نغمة أخرى في السلم تتوق إلى الحلّ بهذه الشدة مثل Ti → Do!"}];
const SOLFEGE_STEPS_MINOR_AR = [{"syllable":"Do","degree":"الدرجة الأولى (القرار)","semitones":0,"resolvePath":[0],"resolveDesc":"مستقرة أصلًا على القرار الصغير (يُعاد Do لتأكيد الثبات)","color":"sage","character":"بيت جاد، نقطة راحة داكنة","desc":"في السلم الصغير أيضًا يبقى Do هو القرار الذي يعود إليه كل شيء. يلوّن الكورد الصغير Do – Me – Sol هذا البيت بلون أغمق وأكثر جدية من السلم الكبير."},{"syllable":"Re","degree":"الدرجة الثانية","semitones":2,"resolvePath":[2,0],"resolveDesc":"حلّ هابط إلى القرار: Re → Do","color":"peach","character":"قلق، باحث، كالتنهيدة","desc":"تقع Re على بُعد درجة كاملة فوق Do. ولأن Me الأخفض تأتي فوقها مباشرة، تبدو Re في السلم الصغير أضيق وأكثر قلقًا – فتهبط عائدة إلى Do."},{"syllable":"Me","degree":"الدرجة الثالثة ♭ (ثالثة صغيرة)","semitones":3,"resolvePath":[3,2,0],"resolveDesc":"هبوط على السلم: Me → Re → Do","color":"lilac","character":"حزين، دافئ وداكن، متأمل","desc":"Me هي الثالثة الصغيرة التي تجعل المقام صغيرًا – أخفض بنصف درجة تمامًا من Mi في السلم الكبير. هذه النغمة وحدها تلوّن الصوت كله بالحزن أو التأمل."},{"syllable":"Fa","degree":"الدرجة الرابعة (تحت المسيطرة)","semitones":5,"resolvePath":[5,3,2,0],"resolveDesc":"حلّ هابط إلى القرار: Fa → Me → Re → Do","color":"peach","character":"ثقيل، شاكٍ، منجذب إلى الأسفل","desc":"في السلم الصغير تقع Fa على بُعد درجة كاملة فوق Me. تحمل تحت المسيطرة الصغيرة (iv) وتهبط عبر Me وRe عائدة إلى Do."},{"syllable":"Sol","degree":"الدرجة الخامسة (المسيطرة)","semitones":7,"resolvePath":[7,8,10,12],"resolveDesc":"صعود إلى القرار الأعلى: Sol → Le → Te → Do","color":"sage","character":"ثابت، منفتح، مرساة ثانية","desc":"الخامسة متماثلة في السلمين الكبير والصغير. من Sol يصعد الخط عبر النصف العلوي من السلم الصغير إلى Do العالية."},{"syllable":"Le","degree":"الدرجة السادسة ♭ (سادسة صغيرة)","semitones":8,"resolvePath":[8,10,12],"resolveDesc":"صعود إلى القرار الأعلى: Le → Te → Do","color":"lilac","character":"مشتاق، مؤلم، درامي","desc":"تقع Le على بُعد نصف درجة فقط فوق Sol، لذلك تشدّ بقوة إلى الأسفل (Le → Sol) – سمة الألحان الصغيرة الشاكية. هنا تسمع الطريق صعودًا عبر Te إلى Do العالية."},{"syllable":"Te","degree":"الدرجة السابعة ♭ (سابعة صغيرة)","semitones":10,"resolvePath":[10,12],"resolveDesc":"حلّ صاعد إلى القرار الأعلى: Te → Do","color":"peach","character":"ناعم، مقامي، بلا ضغط الحساسة","desc":"تقع Te على بُعد درجة كاملة تحت Do العالية، لذا تدفع أقل بكثير من Ti في السلم الكبير. ولختام قوي يرفع السلم الصغير الهارموني هذه الدرجة مجددًا إلى Ti – تسمعها في كورد V الكبير ضمن التتابع."}];
const KNOWLEDGE_ARTICLES_AR = [{"id":"art-why-ear-training","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 8.5a6 6 0 1 1 11.4 2.5c-.6 1.3-1.4 1.9-1.9 3.1-.4 1-.5 2.4-1.7 3.2A2.5 2.5 0 0 1 10 15\"/><path d=\"M10.5 8.5a2.2 2.2 0 0 1 4 1.2c0 .9-.6 1.4-1 2.2\"/><path d=\"M19.5 6.5a8 8 0 0 1 0 7\"/></svg>","badgeClass":"badge-sage","title":"لماذا تدرّب أذنك الموسيقية؟","subtitle":"ما تفتحه لك الأذن المدرَّبة، ولمن تكون أكثر فائدة، وكيف تبدأ","tag":"الأساسيات والتحفيز","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">لماذا تدريب الأذن؟</span>
        <h2>الجسر بين خيالك وموسيقاك</h2>
        <p class="article-lead">
          لا بد أنك مررت بهذا الشعور من قبل: تسمع لحناً جميلاً في رأسك أو تشغّل أغنية مفضلة، لكن حين تمسك بآلتك الموسيقية تتلمّس طريقك بحثاً عن النغمات الصحيحة. <strong>تدريب الأذن</strong> يربط بين هذين العالمين حتى تصبح الأنماط والتوتر الهارموني والإيقاع مفهومة فوراً بمجرد السماع.
        </p>

        <h3>ما المهارات العملية التي يمنحك إياها تدريب الأذن؟</h3>
        <ul class="article-steps-list">
          <li><strong>التقاط الألحان والأغاني بالسماع أسرع:</strong> بدلاً من التخمين بالتجربة والخطأ لكل نغمة على حدة، تتعرّف فوراً إلى القفزات (<em>«هذه خامسة تامة صاعدة!»</em>) والتتابعات المألوفة (<em>«هذا تتابع I–V–vi–IV!»</em>).</li>
          <li><strong>العزف بحرية أكبر، الارتجال والتأليف:</strong> ما إن تشعر بطبيعة تحت المسيطرة أو النغمة الحساسة أو السنكوب، حتى ينساب العزف الجماعي وتأليف الأغاني والتوزيع في برامج الإنتاج (DAW) مباشرةً من أفكارك.</li>
          <li><strong>ضبط أدق للطبقة وتناغم أعمق في العزف الجماعي:</strong> تلاحظ أسرع ما إذا كنت على الطبقة الصحيحة تماماً، وكيف يندمج صوتان معاً، وأين يستقر الإيقاع داخل الفرقة.</li>
          <li><strong>سماع النوتة وجداول التآلفات بصمت في ذهنك:</strong> لم تعد الأوراق الموسيقية مجرد حبر على ورق — بل تسمع ما سيأتي تالياً قبل أن تلمس أي مفتاح.</li>
        </ul>

        <h3>من يستفيد من هذا التدريب؟</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>المبتدئون والمستمعون الفضوليون (من عمر 8 سنوات فأكثر)</h5>
            <p>لست بحاجة إلى سنوات من الدروس الأكاديمية أو إتقان قراءة النوتة. تعلّم عبر الاستماع الفضولي والمقارنة المباشرة، وابنِ حدساً موسيقياً حقيقياً منذ اليوم الأول.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>العازفون والمغنّون</h5>
            <p>مثالي إذا كنت تعزف الجيتار أو البيانو أو آلات النفخ أو تغنّي، وتريد الاعتماد بدرجة أقل على النوتة مع اندماج أعمق في هارمونية الفرقة أو الجوقة.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>مؤلفو الأغاني وصنّاع الإيقاعات والمنتجون</h5>
            <p>يشحذ سير العمل في الـ DAW لاكتشاف دورات التآلفات وحركة الباس وإيقاعات الطبول وتوازن الترددات بين الكيك والسنير والإيقاعات.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>الموسيقيون المتقدمون والاستعداد للاختبارات</h5>
            <p>تدرّب وصولاً إلى استبدال الترايتون، وجميع المسافات الكروماتية، والأوزان الفردية، ونطاقات EQ الدقيقة بالضوضاء الوردية، وتغييرات السلم في الصولفيج.</p>
          </div>
        </div>

        <h3>أكبر خرافة: هل تحتاج إلى «الأذن المطلقة»؟</h3>
        <p>
          <strong>إطلاقاً!</strong> الأذن المطلقة (تسمية نغمة منفردة بلا أي سياق) نادرة — ونادراً ما نحتاجها في الممارسة الموسيقية اليومية. كل الموسيقى الحقيقية تقريباً تقوم على <strong>الأذن النسبية (الوظيفية)</strong>: كيف تتصرف النغمات والتآلفات <em>بالنسبة إلى بعضها البعض</em>.
        </p>

        <div class="article-highlight-box">
          <h4>دليل فوري: أذنك تسمع السياق بالفعل</h4>
          <p>سواء في دو الكبير أو فا الكبير، ما إن يتحدد السلم حتى تشعر أذنك تلقائياً باندفاع الدرجة المسيطرة (<strong>V</strong>) وراحة العودة إلى درجة القرار (<strong>I</strong>):</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ استمع للقفلة الأصيلة (I – IV – V7 – I)</button>
        </div>

        <h3>كيف تتطور بثبات (عادة الدقائق العشر)</h3>
        <ul class="article-steps-list">
          <li><strong>القصير والمتكرر ينتصر دائماً:</strong> 5 إلى 10 دقائق مركّزة أربع مرات أسبوعياً تتفوق دائماً على جلسة ماراثونية من ساعتين مرة واحدة في الأسبوع.</li>
          <li><strong>أشرِك جسدك:</strong> دندن النغمة المستهدفة بصوت خافت، وانقر النبضة بقدمك، وقارن <strong>اختيارك</strong> مع <strong>المطلوب</strong> بعد كل خطأ.</li>
          <li><strong>الفضول أهم من الضغط:</strong> كل إجابة خاطئة تعلّمك بقدر الإجابة الصحيحة تماماً — فالمقارنة جنباً إلى جنب هي ما يعيد تشكيل أذنك.</li>
        </ul>
      </div>
    `},{"id":"art-talking-about-music","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z\"/><path d=\"M9.5 10v3\"/><path d=\"M12.5 8.5v6\"/><path d=\"M15.5 10.5v2\"/></svg>","badgeClass":"badge-peach","title":"كيف نتحدث عن الموسيقى؟","subtitle":"مشاركة المشاعر والصور والانطباعات ببساطة — دون الحاجة لأي نظرية موسيقية","tag":"الاستماع والحوار","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">الإدراك والتعبير</span>
        <h2>الحديث عن الموسيقى بلا نوتات ولا تآلفات ولا مصطلحات معقدة</h2>
        <p class="article-lead">
          تُحرّك قطعة موسيقية مشاعرك، أو تشدّ أعصابك، أو ترسم مشهداً حياً في مخيلتك — لكن ما إن يسألك أحدهم: <em>«ما رأيك بها؟»</em>، حتى لا يخرج منك سوى <em>«جميلة نوعاً ما»</em> أو <em>«ليست ذوقي»</em>. لماذا يبدو تحويل التجربة الموسيقية إلى كلمات أمراً صعباً — وكيف نجعله سهلاً وطبيعياً؟
        </p>

        <p>
          يتردد كثيرون لأنهم يظنون أن الحديث عن الموسيقى يتطلب معرفة أسماء النغمات أو مصطلحات النظرية أو تفاصيل الآلات. هذا غير صحيح إطلاقاً. سواء كنت تتحدث مع أصدقاء أو في درس موسيقى أو في بروفة غنائية، فنادراً ما يحتاج الحوار الجيد إلى <strong>«لماذا»</strong> التقنية. ما يهم حقاً هو <strong>«ماذا»</strong>: ماذا يصل إلى أذنيك؟ وماذا يتغير في إحساسك؟ وكيف يتطور الصوت من البداية إلى النهاية؟
        </p>

        <div class="k-song-ref">
          <strong>جدير بالتذكر:</strong> حتى قادة الأوركسترا المخضرمون ومؤلفو الموسيقى التصويرية ومهندسو الصوت وقادة الجوقات يعتمدون يومياً على <em>الصور الحسية والتشبيهات الملموسة</em>. قولك <em>«البداية تبدو كضباب كثيف، ثم في المنتصف تُفتح نافذة فجأة»</em> يعبّر أكثر بكثير من المصطلحات الجافة.
        </div>

        <h3>1. التحوّل الذهبي: من إصدار الأحكام إلى وصف الإدراك</h3>
        <p>
          الأحكام العامة مثل <em>«مملّة»</em> أو <em>«غريبة»</em> أو <em>«رائعة»</em> تُغلق باب الحوار لأنها لا تُخبر الطرف الآخر بما وصل إليك فعلاً. أما مشاركة <strong>الإدراك</strong> فتفتح الحوار. وهذا الجسر البسيط من 3 خطوات ينجح في كل موقف:
        </p>
        <ul class="article-steps-list">
          <li><strong>أين في القطعة؟</strong> حدّد اللحظة زمنياً: <em>«في البداية تماماً»</em>، <em>«عندما تتصاعد في المنتصف»</em>، <em>«قبيل النهاية مباشرة»</em>، أو <em>«عند ذلك الهبوط المفاجئ»</em>.</li>
          <li><strong>ماذا يصلني هناك؟</strong> تحدّث بلطف من تجربتك الشخصية: <em>«أشعر هنا بأنها…»</em>، <em>«تلتقط أذني…»</em>، <em>«في تلك اللحظة أحسّ بشدّ…»</em></li>
          <li><strong>ما الصورة اليومية المناسبة؟</strong> استعِر كلمات عادية من المكان والضوء واللمس والحركة: <em>«ضيق»</em>، <em>«دافئ»</em>، <em>«متعجّل»</em>، <em>«كأنك تتنفس الصعداء أخيراً»</em>.</li>
        </ul>

        <h3>2. ستة أبعاد يومية للاستماع</h3>
        <p>
          لا تحتاج إلى معجم ضخم. كل ما تشعر به أثناء الاستماع يندرج بسلاسة تحت ستة مجالات حسية يفهمها الجميع بالفطرة:
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>أ. المزاج والظلال العاطفية</h5>
            <p>تجاوز ثنائية «سعيد ضد حزين»: هل تبدو <em>مطمئنة، حالمة، مشتاقة، فخورة، مرحة، قلقة، هشة، وقورة، ساخرة، راسخة، متصالحة</em> أم <em>حلوة ومُرّة</em>؟ تسمية المشاعر المختلطة فعّالة جداً: <em>«مشرقة في ظاهرها، لكنها متعبة في العمق.»</em></p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>ب. الفضاء والقرب والكثافة</h5>
            <p>كم تبدو اللحظة مزدحمة أو حميمية؟ مقابلات مفيدة: <em>ضيق، مكتظ، ثقيل، مزدحم، كثيف</em> مقابل <em>واسع، هوائي، شفاف، متباعد، رقيق</em> — أو <em>قريب كهمس عند أذنك</em> مقابل <em>بعيد يتردد صداه في قاعة فسيحة</em>.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>ج. اللون والحرارة والملمس</h5>
            <p>تخيّل أنك تلمس الصوت أو تراه: هل هو <em>دافئ، ذهبي، مخملي، مطفأ، ترابي، دخاني، ناعم</em> — أم <em>بارد، زجاجي، فضي، لامع، ساطع، حاد، خشن، هش، معدني</em>؟ والوزن يساعد أيضاً: <em>راسخ كالحجر</em> مقابل <em>خفيف كالريشة</em>.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>د. الحركة والطاقة والاندفاع</h5>
            <p>لاحظ كيف يريد جسدك أن يتفاعل: <em>مندفع للأمام، متوثّب، متثاقل، متعثر، متمايل، دائر، لاهث، مسترخٍ، متردد</em>. اسأل نفسك: <em>هل يدفعني للأمام، أم يهدهدني برفق، أم يوقف الزمن تماماً؟</em></p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>هـ. القوس الدرامي والتوتر والنفَس</h5>
            <p>تروي الموسيقى قصة صغيرة متطورة: <em>تجمع الزخم، الانتظار، نقطة التحول، الانفراج المفاجئ، التراجع، الصدى المتبقي، سؤال بلا إجابة، العودة إلى البيت</em>. عبارات مثل <em>«أحبس أنفاسي هنا»</em> أو <em>«يسقط الثقل فجأة»</em> تصل بوضوح دائماً.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>و. كيف تتفاعل الأصوات معاً</h5>
            <p>حتى دون تسمية الآلات، يمكنك وصف الأدوار: <em>«خط واحد يتقدم ليتحدث بينما تشكل البقية وسادة ناعمة»</em>، <em>«كأنهم يتقاذفون كرة ذهاباً وإياباً»</em>، <em>«تتحرك ككتلة واحدة متماسكة»</em>، أو <em>«يتحدث كل صوت في وادٍ مختلف»</em>.</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>اختبار سمعي: استمع للكلمات المتقابلة مباشرةً</h4>
          <p>تجاهل النظرية لعشر ثوانٍ — ولاحظ فقط أي <strong>إحساس يومي</strong> يقفز إلى ذهنك في كل ثنائي:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-dense">▶ ضيق ومزدحم</button>
            <button class="btn-tool" data-play-custom="talk-open">▶ واسع وهوائي</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-warm">▶ دافئ ومخملي</button>
            <button class="btn-tool" data-play-custom="talk-sharp">▶ ساطع وحاد</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-drive">▶ مندفع للأمام</button>
            <button class="btn-tool" data-play-custom="talk-float">▶ عائم وساكن</button>
          </div>
        </div>

        <h3>3. ما يساعد الحوار على الانسياب — وما يُغلقه</h3>
        <p>
          بعض العادات توقف الحوار الموسيقي بصمت أو تُحدث سوء فهم — خصوصاً بين مستمعين بخلفيات مختلفة.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>غير مفيد ومُغلق للحوار</h5>
            <p><strong>أحكام فارغة:</strong> «جيد / سيئ / رخيص / احترافي / غير موسيقي». إنها تصدر حكماً وتترك الآخرين يخمّنون ما الذي سمعته فعلاً.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>واضح وفاتح للحوار</h5>
            <p><strong>صِف التحوّل:</strong> «البداية الهادئة جذبتني فوراً، لكن في المنتصف شعرت بأنها أصبحت متعجّلة وحادة قليلاً على أذني.»</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>مصطلحات تخمينية</h5>
            <p>رمي كلمات مثل «نشاز» أو «غير مقامي» أو «تشويه» أو «ديناميكي زيادة» بينما تقصد فعلياً «يحتك بقسوة» أو «حاد جداً» أو «يفتقد الدفء» — فالمتخصصون يربطون تلك الكلمات بمعانٍ تقنية صارمة.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>صور يومية صادقة</h5>
            <p>ابقَ طبيعياً: «لا أعرف المصطلح الدقيق، لكن في تلك اللحظة أشعر كأن حافتين تحتكّان ببعضهما قبل أن تلين الأمور مجدداً.»</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>أحكام شخصية وقوالب جاهزة</h5>
            <p>«بلا أي إحساس» أو «مثل موسيقى المصاعد / تجاري بحت». إلصاق التسميات بالأشخاص أو الأنماط يقتل الفضول فوراً.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>تسمية الملمس والتباين</h5>
            <p>«بالنسبة لي ينساب المقطع بنعومة ورتابة شديدة لدرجة أنني أتمنى مفاجأة صغيرة أو حافة خشنة أتمسك بها.»</p>
          </div>
        </div>

        <h3>4. مترجم العبارات: من «يعني…» إلى وضوح حيّ</h3>
        <p>
          في كثير من الأحيان لا يفصلك عن تحويل انطباع غامض إلى فكرة يفهمها الجميع إلا صورة واحدة ملموسة:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>بدلاً من: «صوتها غريب / غير مضبوط نوعاً ما.»</strong>
              <span>جرّب: «هناك شيء يحتكّ بشكل غير مريح بالنسبة لي هنا — قلق، كأنك تفقد توازنك لثانية.»</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>بدلاً من: «مملّة للغاية.»</strong>
              <span>جرّب: «تبقى في الغرفة العاطفية نفسها لفترة طويلة؛ أظل أنتظر شرارة أو تغييراً.»</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>بدلاً من: «رائعة وبس!»</strong>
              <span>جرّب: «ذلك الانتقال ينفتح باتساع كبير حتى تشعر وكأنك خرجت أخيراً إلى الهواء الطلق.»</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>بدلاً من: «سريعة زيادة عن اللزوم.»</strong>
              <span>جرّب: «أشعر أن الأشياء تتزاحم فوق بعضها هنا — تبدو متعجلة حتى لو بقي الإيقاع ثابتاً.»</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>بدلاً من: «عالية جداً / مزعجة!»</strong>
              <span>جرّب: «في المقطع العالي يتكدس كل شيء معاً ويصبح ساطعاً وثاقباً على أذني.»</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>بدلاً من: «مجرد موسيقى حزينة.»</strong>
              <span>جرّب: «ليست مأساوية — بل هادئة وتأملية ومواسية برفق، مثل حلول الغسق.»</span>
            </div>
          </div>
        </div>

        <h3>5. نصائح يومية حسب الموقف</h3>
        <ul class="article-steps-list">
          <li><strong>بعد حفلة أو أثناء الاستماع مع أصدقاء:</strong> استبدل <em>«هل أعجبتك؟»</em> بأسئلة أدفأ مثل <em>«أي لحظة بقيت عالقة في ذهنك؟»</em>، أو <em>«أي طقس أو مشهد سينمائي يليق بهذه القطعة؟»</em>، أو <em>«أين خطفت انتباهك — وأين شرد ذهنك؟»</em></li>
          <li><strong>في الجوقة أو الفرقة أو الدرس:</strong> اذكر ما ينجح بالفعل قبل طلب التغيير (<em>«البداية تبدو هامسة وحميمية بشكل رائع — وعند العودة أتمنى مزيداً من الإشراق والانفتاح»</em>). وكمتعلّم، لا تتردد أبداً في قول <em>«أشعر بأنها ضيقة / ثقيلة / متعجلة هنا»</em> — فالمعلم الجيد يترجم تلك الإشارة الحسية مباشرة إلى خطوة عملية مفيدة.</li>
          <li><strong>عندما يسمع شخصان شيئين مختلفين تماماً:</strong> حيث تشعر أنت <em>بالسكينة</em>، قد يسمع غيرك <em>وحدةً</em>. الذكريات الشخصية والمزاج والخلفية تستمع دائماً إلى جانب آذاننا — ومقارنة تلك الانطباعات الصادقة هي ما يجعل الحديث عن الموسيقى غنياً.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>بطاقة الجيب السريعة (4 أسئلة سهلة في أي مكان)</h4>
          <p>كلما خانتك الكلمات، اختر <strong>عدسة واحدة فقط</strong> من هذه الأربع:</p>
          <ul class="article-steps-list">
            <li><strong>اللون والمزاج:</strong> دافئ وناعم وداكن — أم ساطع وبارد وحاد؟</li>
            <li><strong>الفضاء:</strong> ضيق وقريب — أم واسع ومنفتح وهوائي؟</li>
            <li><strong>الحركة:</strong> مندفع للأمام، متمايل، متعثر — أم عائم وساكن؟</li>
            <li><strong>نقطة التحوّل:</strong> ما اللحظة الواحدة التي تقلب إحساس القطعة؟</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-musical-form","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-melody",{size:24}):"","badgeClass":"badge-sage","title":"الشكل الموسيقي","subtitle":"تمييز الصيغة الثنائية والثلاثية والروندو والتنويعات بالسمع","tag":"استماع وتحليل","extraCopy":{"sentence":["الـ«Satz» يندفع إلى الأمام","يمكن للنغمات الثلاث نفسها أن تبدأ بناءً لحنيًا آخر، يُسمّى بالألمانية «Satz» وبالإنجليزية «sentence». تتكرّر الفكرة فورًا، وغالبًا على ارتفاع مختلف. ثم تقصر العناصر وتندفع نحو القفلة. الجملة الدورية تسأل وتجيب، أما الـ«Satz» فيمضي نحو هدف.","▶ استمع إلى الـ«Satz»"],"strophic":["الأغنية المقطعية","يحمل كل مقطع كلمات جديدة، لكن الموسيقى تبقى نفسها. بعد المقطع الأول يمكنك أن تشارك في الغناء. هكذا بُنيت أغانٍ شعبية كثيرة، وكذلك أغنية «Heidenröslein» لشوبرت."],"through":["التلحين المتواصل","هنا يحصل كل قسم على موسيقاه الخاصة. وهكذا تستطيع الأغنية أن تتبع قصتها خطوة خطوة، كما في «Erlkönig» لشوبرت. هناك يجمع البيانو كل شيء بنبضه المتواصل. أصغِ عند كل انتقال: هل يعود شيء مألوف؟"],"bar":["صيغة البار AAB","يقود قسمان متطابقان، يُسمّى كل منهما «Stollen»، إلى قسم ثالث جديد هو «Abgesang». هكذا بنى شعراء المينيسنغر الألمان مقاطعهم، ثم تبعتهم كورالات كثيرة، مثل «Wachet auf, ruft uns die Stimme». وخلافًا لصيغة AABA تنتهي الموسيقى هنا عند B."],"blues":["بلوز الاثنتي عشرة مازورة","تتبع مقاطع كثيرة من البلوز أيضًا مخطط AAB، وهي هنا ثلاثة أسطر في كل منها أربع مازورات. يتكرّر السطر الأول، ويجيب الثالث. وتحتها تتبدّل التآلفات على الدرجات الأولى والرابعة والخامسة: I وIV وV. استمع إلى بداية كل سطر. يبدأ الثاني بـ IV والثالث بـ V."],"aaba":["صيغة الأغنية AABA","تسير على هذا المخطط مقطوعات كثيرة من كلاسيكيات الجاز، وكذلك أغنية «Yesterday» لفرقة البيتلز. يُعزف اللحن A مرتين حتى يعلق في أذنك. ثم يأتي B، أي الجسر، بشيء جديد ويترك نهايته مفتوحة. دندن بما تتوقّعه قبل أن يعود A. كثيرًا ما يدوم كل قسم ثماني مازورات. أما هنا فمازورتان فقط."],"verseChorus":"تتناوب في أغاني البوب والروك غالبًا الكوبليه واللازمة. يحمل كل كوبليه كلمات جديدة، أما اللازمة فتعود بالكلمات نفسها. اقرأ هنا كيف تنضم إليهما المقدمة وما قبل اللازمة والجسر:","sonataKey":"إليك حركة كاملة مصغّرة. يرمز 1 إلى الموضوع الأول و2 إلى الموضوع الثاني، ويرمز السهم إلى المقطع الانتقالي. أما 1′ فهو الموضوع الأول بعد تحويله.","sonataCompare":"النغمة الطويلة في الموضوع الأول هي دو، النغمة الأساسية. شغّل العرض وإعادة العرض واحدًا بعد الآخر ودندن بهذه النغمة في نهاية كل منهما. في العرض ينتهي الموضوع الثاني على نغمة أخرى هي صول. وفي إعادة العرض تجد نغمة دو من جديد، أخفض بأوكتاف."},"render":() => renderMusicalFormArticle({
      heading: "متى تعود البداية؟",
      lead: "يصف الشكل الموسيقي كيف ترتبط أجزاء المقطوعة بعضها ببعض. دندن بالبداية ثم أصغِ إلى التكرار والتنويع والتباين. ما الذي يعود كما هو؟ ما الذي يتغيّر؟ وأين تسمع شيئًا جديدًا تمامًا؟",
      periodTitle: "من الخلية اللحنية إلى الجملة الدورية",
      period: "الخلية اللحنية فكرة قصيرة يسهل تمييزها. قد تكوّن عدة خلايا عبارة تستطيع غناءها في نفَس واحد. استمع إلى النغمات الثلاث التي يبدأ بها كل شطر من هذه الجملة الدورية. يترك الشطر الأول سؤالًا معلّقًا ويجيب الثاني بقفلة أكثر حسمًا.",
      periodPlay: "▶ استمع إلى السؤال والجواب",
      letters: "نرمز إلى الأقسام الكبيرة بالحروف. نسمّي القسم الأول A. إذا عاد دون تغيير نكتب A مجددًا. نرمز إلى صورته المعدّلة بالحرف A′ وإلى قسم جديد بالحرف B. يدوم كل قسم في هذه الأمثلة مازورتين.",
      binary: ["الصيغة الثنائية", "يصعد اللحن في A بقفزتين ثم يعود إلى نغمة البداية. يبدأ B من نغمة حادّة ويهبط في ثلاث نغمات أطول. هنا تنتهي المقطوعة عند B."],
      ternary: ["الصيغة الثلاثية", "البداية هي نفسها. حين يوشك B على الانتهاء، دندن بأول نغمات A. هذه المرة يعود القسم الأول كاملًا فيحيط بالقسم الأوسط من الجانبين."],
      rondo: ["الروندو", "يعود A مرارًا بوصفه اللازمة، وتفصل بين عوداته مقاطع مختلفة. هل تميّز C من تكرار نغمة غليظة واحدة ثلاث مرات متتالية بسرعة؟"],
      variations: ["اللحن وتنويعاته", "يمكنك تمييز اللحن الأساسي A في كل تنويع. في A′ يتغيّر الإيقاع وحده. وفي A″ تملأ نغمات إضافية الفراغ بين طرفي القفزات اللحنية. ركّز على النغمة الأولى والأخيرة."],
      sonataTitle: "صيغة السوناتا",
      sonata: "قد تتكوّن السوناتا من عدّة حركات. تصف صيغة السوناتا بنية حركة واحدة. استمع إلى السلم الذي يعود فيه لحن مألوف.",
      stages: [
        ["العرض", "يبدأ الموضوع الأول مثلًا في سلّم دو الكبير. يقودنا مقطع انتقالي إلى الموضوع الثاني، وهنا نسمعه في سلّم صول الكبير."],
        ["التفاعل", "تتنقّل خلية لحنية قصيرة بين سلّم وآخر. قد لا تتعرّف عليها إلا من إيقاعها."],
        ["إعادة العرض", "يعود الموضوع الأول. ونسمع الآن الموضوع الثاني أيضًا في السلّم الأساسي، دو الكبير. قد تنتهي الحركة بخاتمة تسمّى الكودا."]
      ],
      tipTitle: "ارسم مخططًا لما تسمع",
      tip: "اختر أغنية تحبها. حدّد عند الاستماع الأول مواضع السكتات والقفلات الواضحة. استمع مجددًا وتحقّق هل يبدأ لحن جديد بعد كل علامة، ثم اكتب الحروف بالترتيب. إذا تغيّرت الكلمات وحدها في المقطع التالي فاحتفظ بالحرف نفسه.",
      more: "اللحن وبنية الأغنية"
    })},{"id":"art-music-history","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("nav-knowledge",{size:24}):"","badgeClass":"badge-lilac","title":"تاريخ الموسيقى وعصورها","subtitle":"سبع محطات من العصور الوسطى إلى اليوم مع أمثلة وأعمال للاستماع","tag":"الاستماع والتعلّم","render":() => renderMusicHistoryArticle({
      heading: "كم صوتًا تسمع؟",
      lead: "استمع إلى المثالين الأولين تباعًا. اللحن واحد. ما الذي يتغيّر حين ينضمّ إليه صوت ثانٍ؟",
      examples: "التواريخ تقريبية وتخصّ الموسيقى الفنّية الغربية. تتداخل الأساليب بين العصور. تشغّل الأزرار أمثلة قصيرة أُلّفت لهذا المقال. أمّا الأعمال المذكورة فهي مقترحات للاستماع لاحقًا.",
      since: "منذ ١٩٤٥",
      listen: "استمع أيضًا إلى",
      medieval: ["العصور الوسطى", "ألّفت هيلدغارد فون بينغن تراتيل للصلوات في ديرها. حتى لو غنّى كثيرون اللحن نفسه معًا، تسمع خطًا لحنيًا واحدًا. هذا هو النسيج الأحادي. وفي العصور الوسطى تطوّر أيضًا تعدّد الأصوات.", "لحن واحد"],
      renaissance: ["عصر النهضة", "ساعدت طباعة النوتة الموسيقية على انتشار الأعمال في أماكن بعيدة. في موتيتات جوسكان دي بري تتناقل الأصوات الأفكار اللحنية. استمع إلى الصوت الغليظ وهو يعيد بداية الصوت الحادّ. هذا هو التقليد اللحني.", "صوتان"],
      baroque: ["الباروك", "افتُتحت في البندقية أولى دور الأوبرا العامة. من فيفالدي إلى باخ، اعتمد مؤلفون كثيرون على الباص المستمر. فوق خط الباص كان العازف يعزف تآلفات على الهاربسيكورد أو اللوت. هنا تتكرّر فوق الباص جملة قصيرة تهبط درجة في كل مرة. هذا تتابع لحني.", "تتابع لحني"],
      classical: ["كلاسيكية فيينا", "شكّل هايدن وموتسارت وبيتهوفن حياة الحفلات في فيينا. أصغِ إلى نغمات تآلفات المصاحبة وهي تُعزف تباعًا. يبدأ اللحن فوقها مرتين بالطريقة نفسها. أيّ النهايتين تبدو سؤالًا وأيّهما جوابًا؟", "سؤال وجواب"],
      romantic: ["الرومانسية", "في الصالونات وقاعات الحفلات جعل العازفون البيانو يغنّي. وقدّمت كلارا شومان وفريدريك شوبان حفلات على البيانو. تتبّع الصوت الأعلى. يهبط بأنصاف الدرجات ثم يصعد مجدّدًا في النهاية.", "خط كروماتي"],
      modern: ["الحداثة المبكرة", "في باريس جرّب المؤلفون ألوانًا صوتية وإيقاعات جديدة. في باليه «طقوس الربيع» لسترافينسكي تفاجئك مواضع النبر. عُدّ هنا ثماني نبضات متساوية. يقسّمها النبر إلى مجموعتين من ثلاث نبضات ثم مجموعة من نبضتين.", "مواضع النبر"],
      contemporary: ["منذ ما بعد الحرب إلى اليوم", "تتعايش الموسيقى الإلكترونية وموسيقى الحدّ الأدنى وأساليب كثيرة أخرى. يبني ستيف رايش موسيقاه على أنماط متكرّرة. وتجمع كارولاين شو في Partita for 8 Voices بين الغناء والكلام والهمس. هنا تُضاف نغمة في كل تكرار.", "نمط يتّسع"],
      tipTitle: "نادرًا ما تكفي إشارة واحدة",
      tip: "قارن بين الباروك وموسيقى الحدّ الأدنى. في المثالين تكرار. هل ينتقل اللحن إلى طبقة أخرى أم يزداد طولًا؟ صِف ما تسمعه أولًا ثم حاول تحديد العصر.",
      world: "الأنظمة الموسيقية في العالم"
    })},{"id":"art-musical-genres","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-ensembles",{size:24}):"","badgeClass":"badge-peach","title":"الأنواع الموسيقية","subtitle":"من السوناتا إلى القدّاس الجنائزي. من يعزف ولأيّ مناسبة؟","tag":"الاستماع والتعلّم","render":() => renderMusicalGenresArticle({
      heading: "ماذا تخبرك الآلات؟",
      lead: "يعزف الكمان والبيانو معًا. هل يعني ذلك أنّك تستمع إلى سوناتا؟ تعطيك الآلات إشارة أولى. وتساعدك المناسبة والنصّ والبنية أيضًا على تحديد نوع العمل الموسيقي.",
      exampleTitle: "عمل واحد وثلاثة أسئلة",
      example: "ما نوع خامسة بيتهوفن؟ إنها سيمفونية. كيف بُنيت الحركة الأولى؟ تتّبع صيغة السوناتا. إلى أيّ عصر ينتمي العمل؟ إلى عصر كلاسيكية فيينا.",
      demos: "تشغّل الأزرار أمثلة قصيرة أُلّفت لهذا المقال. ويمكنك الاستماع إلى الأعمال المقترحة كاملةً على حدة.",
      listen: "استمع أيضًا إلى",
      instruments: "من يتولّى اللحن؟",
      sonata: ["السوناتا", "تتألّف السوناتا غالبًا من عدّة حركات. وقد تُكتب لآلة واحدة أو لآلتين. هنا يردّ البيانو على الكمان، ثم يعزفان معًا في النهاية.", "الكمان والبيانو"],
      quartet: ["الرباعي الوتري", "يدلّ الاسم على الفرقة وعلى العمل المكتوب لها. تعزف آلتا كمان وفيولا وتشيلّو أربعة خطوط مستقلّة. عُدّ مرات الدخول من أغلظ الأصوات إلى أحدّها.", "أربعة مداخل"],
      symphony: ["السيمفونية", "السيمفونية عمل للأوركسترا يتألّف عادةً من عدّة حركات. قد تبرز آلة منفردة للحظات. استمع إلى آلات النفخ النحاسية وهي تتسلّم اللحن من الوتريات.", "الأوركسترا"],
      concerto: ["الكونشرتو لآلة منفردة", "تتحاور آلة منفردة مع الأوركسترا. البداية هي نفسها في مثال السيمفونية. هذه المرة يردّ البيانو بمقطع سريع ثم تعود الأوركسترا كاملة. عندما يعزف الجميع معًا يسمّى ذلك توتّي.", "المنفرد والمجموعة"],
      movement: "كيف تتحرّك الموسيقى؟",
      march: ["المارش", "يتميّز المارش بخطوات منتظمة، غالبًا في ميزان 2/4 أو 4/4. عُدّ واحد، اثنان طوال المثال. تقع نغمة الباص الغليظة على النبضة الأولى.", "ميزان ثنائي"],
      waltz: ["الفالس", "الفالس رقصة ثلاثية النبض. يستخدم اللحن هنا نغمات المارش نفسها. كم تآلفًا خفيفًا تسمع الآن بعد كل نغمة باص؟", "ميزان ثلاثي"],
      suite: ["المتتالية", "تجمع المتتالية عدّة قطع مستقلّة. في متتاليات الباروك تتعاقب غالبًا رقصات مثل الألمانْد والكورانت والساراباند والجيغ. ويمكن أيضًا تكوين متتالية من موسيقى باليه."],
      voices: "ماذا يروي الصوت؟",
      lied: ["الأغنية الفنّية", "في الليد الألماني غالبًا ما تُلحّن قصيدة للصوت والبيانو. قد يصوّر البيانو الأحداث أو يعلّق على الكلمات. هنا يعيد البيانو اللحن الذي يؤدّيه الصوت بلا كلمات.", "الصوت والبيانو"],
      opera: ["الأوبرا", "يجسّد المغنّون شخصيات القصة على المسرح. يتبع الإلقاء المنغّم غالبًا إيقاع الكلام. وفي الآريا قد تتأمّل الشخصية شعورًا واحدًا بتأنٍّ."],
      oratorio: ["الأوراتوريو", "يروي المنشدون المنفردون والجوقة والأوركسترا غالبًا قصة من الكتاب المقدّس، عادةً بلا تمثيل مسرحي. وفيه أيضًا آريات وإلقاء منغّم. لذا يصعب التمييز بين الأوبرا والأوراتوريو من آريا واحدة."],
      texts: "ما النصّ الذي لُحّن؟",
      cantata: ["الكانتاتا", "تجمع الكانتاتا غالبًا عدّة أقسام للأصوات والآلات. وقد تكون دينية أو دنيوية. كتب باخ كانتاتات كنسية كثيرة لآحاد وأعياد معيّنة."],
      mass: ["القدّاس", "يلحّن القدّاس نصوصًا طقسية مثل Kyrie وGloria وCredo وSanctus وAgnus Dei. استمع إلى أصوات الجوقة الأربعة وهي تنتقل بالإيقاع نفسه من تآلف إلى آخر.", "جوقة بأربعة أصوات"],
      requiem: ["القدّاس الجنائزي", "الريكويم في الأصل قدّاس للموتى. واسمه مأخوذ من كلماته الأولى «Requiem aeternam» أي الراحة الأبدية. لاحقًا ألّف الموسيقيون أيضًا أعمالًا تذكارية بنصوص اختاروها بحرّية."],
      tipTitle: "استمع مرّة أخرى",
      tip: "قارن السيمفونية بالكونشرتو. من يردّ على البداية نفسها؟ عند سماع عمل كامل لاحظ هل تتصدّر الآلة نفسها المشهد مرارًا. مقطع منفرد قصير لا يكفي وحده لتحديد الكونشرتو.",
      more: "الأوركسترا والفرق"
    })},{"id":"art-4chords","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>","badgeClass":"badge-peach","title":"ظاهرة التآلفات الأربعة","subtitle":"لماذا تعتمد مئات الأغاني الشهيرة على التآلفات الأربعة نفسها بالضبط","tag":"القفلات والبوب","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">الهارمونية في موسيقى البوب</span>
        <h2>لماذا تحرّك 4 تآلفات 1,000 أغنية عالمية ناجحة؟</h2>
        <p class="article-lead">
          من The Beatles (<em>Let It Be</em>) إلى Adele (<em>Someone Like You</em>) و Green Day و Taylor Swift — صيغة واحدة تظهر في كل مكان: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>استمع للصيغة مباشرةً (في دو الكبير: C – G – Am – F):</h4>
          <p>أصغِ كيف يتبدّل اللون العاطفي من مازورة إلى أخرى:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ تشغيل تتابع البوب (I – V – vi – IV)</button>
        </div>

        <h3>علم النفس داخل تلك الموازير الأربع</h3>
        <ul class="article-steps-list">
          <li>
            <strong>المازورة 1 – درجة القرار (I):</strong> يبدأ كل شيء واضحاً وراسخاً لا لبس فيه. نعرف فوراً أين يقع البيت.
          </li>
          <li>
            <strong>المازورة 2 – الدرجة المسيطرة (V):</strong> تفتح الأفق وتضيف اندفاعاً واضحاً إلى الأمام.
          </li>
          <li>
            <strong>المازورة 3 – الصغير النسبي (vi):</strong> هنا تأتي الانعطافة العاطفية! فبدلاً من العودة المباشرة إلى البيت، تنعطف الهارمونية عبر <em>قفلة مخادعة</em>، فتمزج حنيناً دافئاً في اللازمة.
          </li>
          <li>
            <strong>المازورة 4 – تحت المسيطرة (IV):</strong> بدلاً من إغلاق الباب، تبقى المازورة الرابعة مفتوحة كنفَس عميق — لتنطلق بسلاسة تامة من جديد نحو المازورة الأولى!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>تدوير نقطة البداية</h4>
          <p>
            يحتفظ كثير من المنتجين بالتآلفات الأربعة نفسها لكنهم يبدأون الدورة من التآلف الثالث (الصغير النسبي: <strong>vi – IV – I – V</strong>)، مثل Toto في لازمة <em>Africa</em>. وفوراً تصبح الدورة أغمق وأكثر شجناً ودرامية (تماماً مثل <em>Numb</em> لـ Linkin Park أو <em>Save Tonight</em> لـ Eagle-Eye Cherry):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ قارن الدورة البادئة بالصغير (vi – IV – I – V)</button>
        </div>
      </div>
    `},{"id":"art-gravity","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 4v7a6 6 0 0 0 12 0V4\"/><line x1=\"4\" y1=\"4\" x2=\"8\" y2=\"4\"/><line x1=\"16\" y1=\"4\" x2=\"20\" y2=\"4\"/><line x1=\"6\" y1=\"8\" x2=\"8\" y2=\"8\"/><line x1=\"16\" y1=\"8\" x2=\"18\" y2=\"8\"/></svg>","badgeClass":"badge-sage","title":"المغناطيسية الموسيقية: النغمة الحساسة والترايتون","subtitle":"كيف يجعل نصفا نغمة دماغك يتوق بشدة إلى الحلّ","tag":"التوتر والانفراج","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">الجاذبية الهارمونية</span>
        <h2>لماذا تجذبنا الموسيقى إلى البيت كالجاذبية؟</h2>
        <p class="article-lead">
          عندما نستمع إلى موسيقى نغمية، لا نسمع النغمات كنقاط معزولة — بل نشعر بقوى مغناطيسية بينها. وآليتان صغيرتان من أنصاف النغمات تقومان بمعظم هذا العمل السحري.
        </p>

        <h3>1. النغمة الحساسة (7 → 1)</h3>
        <p>
          في السلم الكبير، يفصل نصف نغمة واحد فقط الدرجة السابعة (<strong>B</strong> في دو الكبير) عن درجة القرار العلوية (<strong>C</strong>). اعزف سلماً من C صعوداً إلى B وتوقف هناك تماماً، وستجد أذنك تطالب بالنغمة الأخيرة بإلحاح:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ سلم يتوقف عند B (غير محلول!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ استمع للحلّ B → C</button>
        </div>

        <h3>2. انطباق الترايتون (V7 → I)</h3>
        <p>
          أضف السابعة الصغيرة (<strong>F</strong>) إلى تآلف الدرجة المسيطرة (صول كبير) لتكوّن <strong>G7</strong>، وفجأة تحتكّ نغمتان عبر مسافة <strong>ترايتون</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>B</strong> (الدرجة السابعة) تريد الصعود نصف خطوة إلى <strong>C</strong>.</li>
          <li><strong>F</strong> (الدرجة الرابعة) تريد الهبوط نصف خطوة إلى <strong>E</strong>.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>استمع للنغمتين الدليليتين وهما تنطبقان للداخل:</h4>
          <p>أولاً ترنّ F و B معاً في توتر حاد، ثم تنضغطان للداخل نحو E و C (انفراج نقي):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ استمع لانطباق الترايتون (F+B → E+C)</button>
        </div>
      </div>
    `},{"id":"art-minor-plagal","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z\"/></svg>","badgeClass":"badge-lilac","title":"حركة القشعريرة: الصغير iv → I","subtitle":"من The Beatles إلى Radiohead وديزني: حين تكتسي الهارمونية الكبيرة بشجن حلو ومُر","tag":"سرّ التأليف","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">اللون الهارموني</span>
        <h2>أكثر انتقال تآلفي مؤثّر في موسيقى البوب؟</h2>
        <p class="article-lead">
          تخيّل ظهيرة صيفية مشمسة (درجة القرار الكبيرة <strong>I</strong>)، تعبرها سحابة بيضاء مضيئة (تحت المسيطرة <strong>IV</strong>) — وللحظة شاعرية واحدة يتحول الضوء إلى ذهبي حالم ومليء بالحنين قبل أن تعود الشمس من جديد.
        </p>

        <h3>ماذا يحدث في IV → iv → I؟</h3>
        <p>
          في دو الكبير، تكون تحت المسيطرة هي <strong>تآلف فا الكبير الثلاثي (F – A – C)</strong>. اخفض نغمته الوسطى <strong>A</strong> نصف خطوة إلى <strong>Ab</strong> فيتحول إلى <strong>فا الصغير (iv)</strong>. هذه النغمة المستعارة <strong>Ab</strong> تأتي من دو الصغير الموازي وتنزلق بسلاسة للأسفل نحو <strong>G</strong> في دو الكبير (صانعةً خطاً كروماتياً مخملياً: <strong>A → Ab → G</strong>).
        </p>

        <div class="article-highlight-box">
          <h4>استمع للمقارنة جنباً إلى جنب:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ القياسي: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ حيلة الصغير: C – F – Fm – C</button>
          </div>
        </div>

        <h3>أغانٍ أيقونية بُنيت حول هذه الحركة</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles – «In My Life»</strong></li>
          <li><strong>Radiohead – «Creep»</strong> (دورة المقطع واللازمة بأكملها: G – B – C – Cm)</li>
          <li><strong>Oasis – «Don’t Look Back in Anger»</strong> (في ما قبل اللازمة)</li>
          <li><strong>Green Day – «Wake Me Up When September Ends»</strong></li>
          <li>عدد لا يُحصى من خاتمات <strong>ديزني وبيكسار</strong> الكلاسيكية</li>
        </ul>
      </div>
    `},{"id":"art-physics-waves","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 12c2.5-6 5.5-6 8 0s5.5 6 8 0 3.5-3 4-2\"/></svg>","badgeClass":"badge-sage","title":"الائتلاف والتنافر: رقص الموجات الصوتية","subtitle":"من بساطة النسب إلى عرض النطاق الحرج والسياق الموسيقي","tag":"الفيزياء والصوتيات","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">الفيزياء والصوتيات النفسية</span>
        <h2>التنافر ليس «خطأً» — بل هو الحركة إلى الأمام!</h2>
        <p class="article-lead">
          يعامل كثير من المبتدئين <strong>الائتلاف (Consonance)</strong> على أنه «جميل» و<strong>التنافر (Dissonance)</strong> على أنه «معيب». وفي الحقيقة، هما قطبا السرد الصوتي: الائتلاف يعني <em>السكون والوصول</em>، بينما التنافر هو <em>الاندفاع والبهار والرغبة</em>.
        </p>

        <div class="article-highlight-box">
          <h4>اختبار استماع سريع: التوتر يحتاج إلى انفراج</h4>
          <p>استمع أولاً إلى ائتلاف ثابت نقي — ثم استمع إلى احتكاك معلّق ينفرج بصفاء نحو القرار:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ ائتلاف نقي فقط (ثابت)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ احتكاك → انفراج</button>
          </div>
        </div>

        <h3>1. ليس أبيض وأسود: الطيف ذو المستويات الأربعة</h3>
        <p>
          اكتشف فيثاغورس على وتر مقسّم: كلما صغرت الأعداد الصحيحة في نسبة التردد، اندمجت النغمتان بسلاسة أكبر. وتصنّف النظرية المسافات في أربعة تدرجات واضحة:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. ائتلاف تام (اندماج كامل)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">الأوكتاف (2:1)، الخامسة التامة (3:2) والرابعة التامة (4:3): نقية ومتماسكة لدرجة أنك تكاد تسمع صوتاً واحداً مركباً — مثالية لتآلفات الباور والنغمات الممتدة والخاتمات الرنانة.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ أوكتاف (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ خامسة (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ رابعة (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. ائتلاف غير تام (دافئ وملوّن)</span>
              <span>5:4 · 6:5 · 5:3 · 8:5</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">الثالثات والسادسات الكبيرة والصغيرة: استقلالية كافية لتتألق بعاطفة الكبير أو الصغير الدافئة. معلومة طريفة: اعتبر منظّرو العصور الوسطى المبكرة الثالثات متنافرة قبل أن يجعلها عصر النهضة قلب الهارمونية!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ ثالثة كبيرة (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ ثالثة صغيرة (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ سادسة كبيرة (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. تنافر ناعم (حركة سلسة وروح)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">الثانية الكبيرة والسابعة الصغيرة تضيفان احتكاكاً لطيفاً متحركاً — لا غنى عنه في البلوز و R&amp;B وتآلفات الجاز السباعية الغنية.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ ثانية كبيرة (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ سابعة صغيرة (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. تنافر حاد (طاقة عالية وخشونة)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">الثانية الصغيرة والسابعة الكبيرة والترايتون تتصادم بتذبذب صوتي سريع — مثل قرش فيلم Jaws وهو يدور أو النغمة الحساسة وهي تميل بإلحاح نحو القرار.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ ترايتون (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ سابعة كبيرة (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ ثانية صغيرة (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. ماذا يحدث بيولوجياً داخل أذنك؟</h3>
        <ul class="article-steps-list">
          <li><strong>عرض النطاق الحرج (القوقعة):</strong> على طول الغشاء القاعدي في الأذن الداخلية، تصطف مستقبلات التردد جنباً إلى جنب. وعندما تتقارب نغمتان ضمن نحو 15–20% من بعضهما بالهرتز، تحفّزان الخلايا الشعرية نفسها في آنٍ واحد — مما يولّد إحساس «الخشونة».</li>
          <li><strong>فخ التكدّس في الطبقات المنخفضة (الحد الأدنى للمسافات):</strong> في الباس العميق، تكون الترددات أقرب بكثير بالهرتز الخام! بين <code>C2</code> (65 Hz) و <code>E2</code> (82 Hz) يوجد 17 Hz فقط — فتذوب الثالثة الكبيرة «العذبة» عادةً داخل النطاق الحرج نفسه وتبدو موحلة. اصعد إلى الطبقة الوسطى (<code>C4 + E4</code>، بفارق 68 Hz) وستتفتح بوضوح تام.</li>
          <li><strong>تصادم النغمات التوافقية العلوية:</strong> كل نغمة طبيعية تحمل توافقيات أخفت. في <code>C4 + B4</code> (سابعة كبيرة)، التوافقية الثانية لـ C4 هي <code>C5</code> — فتحتكّ بنصف نغمة واحد فقط فوق <code>B4</code>!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>ضيق وخشن (طبقة منخفضة)</h5>
            <p>تنضغط النغمتان داخل النطاق الحرج نفسه في الأذن الداخلية:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ ثالثة كبيرة في الباس (C2+E2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ ثانية صغيرة في الباس (C2+Db2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>منفتح وواضح (طبقة وسطى / توزيع واسع)</h5>
            <p>المسافة نفسها تنفصل بصفاء حين تُرفع أو تُباعد بين أصواتها:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ ثالثة كبيرة في الوسط (C4+E4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ مسافة مركّبة واسعة (C3+Db5)</button>
          </div>
        </div>

        <h3>3. سحر السياق: تحويل الاحتكاك إلى بريق</h3>
        <p>
          ما إذا كانت النغمة تبدو لاذعة أم فاتنة يعتمد على السياق الهارموني بقدر اعتماده على الفيزياء البحتة. اعزف نغمتين مجردتين، ثم اسمع المسافة نفسها محاطة بتآلف كامل:
        </p>

        <div class="article-highlight-box">
          <h4>تجربة: السابعة الكبيرة C + B (15 : 8)</h4>
          <p>بمفردها، تبدو <strong>C4 + B4</strong> لاذعة بحدة. أدخِل E4 و G4 بينهما (لتكوّن <strong>Cmaj7</strong>)، وستسمع أذنك دعماً توافقياً غنياً — يحوّل الحدة إلى دفء جازي ذهبي!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ منفردة: C4 + B4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ في السياق: Cmaj7 (C–E–G–B)</button>
          </div>
        </div>
      </div>
    `},{"id":"art-song-tricks","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"أفضل الأغاني الدليلية لتمييز المسافات","subtitle":"من لحن Jaws إلى Star Wars و The Simpsons","tag":"دليل التمرين","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">مرتكزات الذاكرة</span>
        <h2>تعرّف إلى المسافات فوراً عبر افتتاحيات شهيرة</h2>
        <p class="article-lead">
          أسرع اختصار ذهني لتحديد أي قفزة هو ربطها ببداية لحن لا يُنسى. في «Happy Birthday» و«Seven Nation Army» و«Twinkle, Twinkle, Little Star» تتكرر النغمة الأولى قبل القفزة. إليك بطاقتك السريعة للمسافات الصاعدة:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>ثانية صغيرة (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong>
              <span>لحن Jaws / Pink Panther</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ استمع</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>ثانية كبيرة (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong>
              <span>Happy Birthday / Frère Jacques</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ استمع</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>ثالثة صغيرة (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ استمع</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>ثالثة كبيرة (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong>
              <span>When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ استمع</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>رابعة تامة (P4)</strong>
              <span>Harry Potter / Here Comes the Bride</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ استمع</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>ترايتون (TT)</strong>
              <span>The Simpsons («The Simp-sons») / Maria</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ استمع</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>خامسة تامة (P5)</strong>
              <span>Star Wars / Twinkle, Twinkle, Little Star</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ استمع</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>سادسة كبيرة (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ استمع</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>أوكتاف تام (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ استمع</button>
          </div>
        </div>
      </div>
    `},{"id":"art-functional","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><polygon points=\"15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5\"/></svg>","badgeClass":"badge-lilac","title":"الأذن النسبية مقابل الأذن المطلقة","subtitle":"لماذا يتفوق سماع الوظيفة الهارمونية على تسمية النغمات المجردة كل يوم","tag":"المنهجية","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">فلسفة الاستماع</span>
        <h2>لماذا تهمّ العلاقات أكثر من الترددات الخام؟</h2>
        <p class="article-lead">
          يفترض الناس غالباً أن «الأذن الجيدة» تعني سماع رنين فنجان قهوة والصياح «فا دييز!» (ما يُعرف بـ <em>الأذن المطلقة</em>). لكن في الحياة الموسيقية الحقيقية، ينبع الإحساس من الوظيفة الهارمونية.
        </p>

        <h3>النغمة بلا سياق لا تحمل عاطفة</h3>
        <p>
          النغمة نفسها <strong>E</strong> تبدو دافئة ومشرقة وهادئة داخل <strong>دو الكبير</strong> (لأنها تؤدي هناك دور الثالثة الكبيرة المستقرة، <em>Mi</em>). لكن اعزف نغمة <strong>E</strong> نفسها بالضبط داخل <strong>فا الكبير</strong>، وستجدها فجأة تشتعل بتوق صاعد مُلحّ (لأنها أصبحت الآن النغمة الحساسة، <em>Ti</em>!).
        </p>

        <div class="article-highlight-box">
          <h4>تجربة «آها!»: نغمة E4 نفسها في دورين مختلفين</h4>
          <p>استمع إلى النغمة المستهدفة نفسها <strong>E4</strong> مرتين — مرة بعد تآلف دو الكبير (وصول هادئ) ومرة بعد تآلف فا الكبير (ميل قلق صاعد):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ E4 في دو الكبير (Mi مسترخٍ)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ E4 في فا الكبير (Ti مُلحّ)</button>
          </div>
        </div>

        <p>
          لهذا السبب يبني Lauscher <strong>الاستماع الوظيفي (النسبي)</strong>: ما إن تميّز أذنك <em>الدور</em> الذي تؤديه نغمة أو تآلف داخل سلم واحد، يمكنك نقل هذه الطلاقة فوراً إلى جميع السلالم الـ 12!
        </p>
      </div>
    `},{"id":"art-world-music-cultures","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"2\" y1=\"12\" x2=\"22\" y2=\"12\"/><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"/></svg>","badgeClass":"badge-lilac","title":"الأنظمة الموسيقية في العالم: 12 نغمة، الميكروتونالية والثقافة","subtitle":"لماذا يُعدّ البيانو الغربي مجرد واحد من عوالم الإنسان الصوتية","tag":"موسيقى العالم والصوتيات","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">الثقافات والدوزنة والميكروتونالية</span>
        <h2>شبكة الـ 12 نغمة اختراع بشري — وليست قانوناً للطبيعة</h2>
        <p class="article-lead">
          إذا نشأت محاطاً بالبيانو والجيتار والبوب الغربي، فقد تبدو أنصاف النغمات الـ 12 الثابتة في الأوكتاف وكأنها البنية الطبيعية لكل موسيقى. لكن ما إن تنظر عبر العالم حتى تكتشف مشهداً أغنى بكثير: تقاليد تقسّم الأوكتاف إلى 22 أو 53 درجة دقيقة، وتنحني بالنغمات في الفراغات الواقعة بين مفاتيح البيانو، وتدوزن آلات الأوركسترا في أزواج ذات تذبذب صوتي مقصود، أو تنسج دراما تمتد لساعة كاملة بلا تتابع تآلفات غربي واحد.
        </p>

        <h3>1. التسوية الغربية: لماذا «أخللنا» قليلاً بدوزنة البيانو؟</h3>
        <p>
          في الفيزياء البحتة، تهتز أنقى المسافات بنسب أعداد صحيحة بسيطة (<em>الدوزنة الطبيعية / Just Intonation</em>): فالخامسة النقية نسبتها <code>3:2</code> (نحو 701.96 سنت) والثالثة الكبيرة النقية <code>5:4</code> (386.31 سنت). لكن إذا ركّبت اثنتي عشرة خامسة نقية فوق بعضها، فلن تصل بدقة إلى سبعة أوكتافات أعلى — بل ستتجاوزها بنحو <strong>23.5 سنت</strong> (<em>فاصلة فيثاغورس</em>). وعلى آلة ذات مفاتيح ثابتة، فإن دوزنة سلم واحد بنسب نقية تماماً تجعل السلالم البعيدة تبدو نشازاً مؤلماً.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>الخيار الغربي (القرن 19 ← اليوم)</h5>
            <p>بعد قرون من الدوزنات <em>المعتدلة غير المتساوية</em> (كما في عصر باخ، حيث احتفظ كل سلم بشخصيته الخاصة)، اعتمد الغرب <strong>التعديل المتساوي ذو الـ 12 نغمة (12-TET)</strong>: كل نصف نغمة مضبوط رياضياً على <code>100 سنت</code>. تدفع الأذن ثمناً صوتياً طفيفاً — فكل ثالثة كبيرة أعلى بنحو <strong>+14 سنتاً</strong> وكل خامسة أضيق بـ <strong>−2 سنت</strong> — مقابل حرية غير محدودة للانتقال بين جميع السلالم الـ 12 وبناء هارمونية متعددة الأصوات (بنية <em>عمودية</em>).</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>مسار كثير من التقاليد العالمية</h5>
            <p>الموسيقى التي تركز على السرد اللحني المتقن (بنية <em>أفقية</em>) فوق نغمة مرجعية ممتدة (<em>نغمة القرار الممتدة / البوردون</em>) لا تحتاج أصلاً إلى تنقّل التآلفات عبر 12 سلماً. وبتجنب أنصاف النغمات المتساوية، تحافظ على توافقيات رنانة نقية، وتفتح ظلالاً دقيقة معبّرة بين النغمات الغربية، وتبني عوالم مقامية واسعة (<em>المقامات</em>، <em>الراغا</em>، <em>الدستكاه</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>مختبر الاستماع: تآلف ثلاثي طبيعي نقي مقابل دوزنة 12-TET الغربية</h4>
          <p>استمع أولاً إلى التآلف الثلاثي الكبير النقي صوتياً (<code>4:5:6</code> — خامسة <code>3:2</code> وثالثة كبيرة <code>5:4</code>)، ثم استمع فوراً إلى تآلف دو الكبير نفسه بالتعديل المتساوي (12-TET). لاحظ الارتعاش الخفيف داخل الثالثة الكبيرة في 12-TET!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ تآلف طبيعي نقي (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ التعديل المتساوي 12-TET</button>
          </div>
        </div>

        <h3>2. ماذا تعني «الميكروتونالية» فعلياً؟ (السنتات والكوما)</h3>
        <p>
          لقياس الطبقة الصوتية خارج شبكة البيانو الغربية، يقسّم علماء الصوتيات كل أوكتاف إلى <strong>1,200 سنت</strong> بالضبط. كل نصف نغمة قياسي على البيانو يساوي <code>100 سنت</code> — لكن بين تلك العلامات يمتد كون تعبيري واسع:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>ما تستطيع الأذن البشرية تمييزه</strong>
            في الطبقة الوسطى، يميّز المستمعون المدرَّبون بدقة انزياحات طبقة صغيرة تصل إلى <strong>3 إلى 6 سنتات</strong> — خصوصاً أمام نغمة ممتدة عبر التذبذب الطفيف أو تغيّر اللون.
          </div>
          <div class="physics-fact-item">
            <strong>أرباع النغمات والخطوات المحايدة</strong>
            <strong>ربع النغمة</strong> الحقيقي يساوي <code>50 سنتاً</code>، بينما تقع <strong>ثلاثة أرباع النغمة</strong> المحايدة عند <code>150 سنتاً</code> — أي في المنتصف تماماً بين نصف النغمة والنغمة الكاملة، فتمنح الألحان لوناً خاصاً بها.
          </div>
          <div class="physics-fact-item">
            <strong>الكوما (نحو 22–24 سنتاً)</strong>
            تقسّم نظرية المقام التركي النغمة الكاملة إلى <strong>9 كوما هولدرية</strong> (نحو 22.6 سنتاً لكل منها) — مشكّلةً شبكة فائقة الدقة من <strong>53 درجة في الأوكتاف</strong>!
          </div>
          <div class="physics-fact-item">
            <strong>الطبقة كحركة لا كنقطة ثابتة</strong>
            في معظم أنحاء العالم، ليست النغمة مجرد ضغطة مفتاح جامدة، بل إيماءة حيّة من الانزلاقات والاهتزازات والجاذبيات حول مركز نغمي محوري.
          </div>
        </div>

        <h3>3. التقاليد العربية والفارسية والتركية: المقام والماكام والدستكاه</h3>
        <p>
          من المغرب مروراً بالقاهرة وبغداد وطهران حتى إسطنبول، لا تعيش الموسيقى الكلاسيكية في تتابعات التآلفات، بل في مسارات لحنية بالغة التعبير: <strong>المقامات</strong> (العربية)، و<strong>الماكاملار</strong> (التركية)، و<strong>الدستكاه</strong> (الفارسية، بعلاماتها الميكروتونالية مثل <em>الكورون</em> و<em>السوري</em>). وبدلاً من التعامل مع سلم سباعي كمادة خام جامدة، يؤلف الموسيقيون من وحدات حميمية من 3 إلى 5 نغمات تُعرف باسم <strong>الجنس</strong> (وجمعها <em>أجناس</em>). ويحدد المقام دقائق الدوزنة ومسار اللحن المفضل (<em>السير</em> — أين تبدأ الجملة، وأين تنعطف، وأين تستقر) والطابع الوجداني في آنٍ واحد.
        </p>
        <p>
          وأبرز بصماته الصوتية هي <strong>المسافة المحايدة</strong> — ولا سيما <em>الثالثة المحايدة (السيكاه)</em> عند نحو <strong>350 سنتاً</strong> (في منتصف المسافة بين الثالثة الصغيرة 300 سنت والثالثة الكبيرة 400 سنت!). على البيانو الغربي لا توجد هذه الطبقة أصلاً؛ أما على <em>العود</em> الخالي من الدساتين أو على <em>الناي</em>، فتشع بدفء مضيء شجي يقع في قلب قرون من التراث الموسيقي.
        </p>

        <div class="article-highlight-box">
          <h4>مختبر الميكروتونالية: ثلاث ثالثات جنباً إلى جنب (مقام الراست والبياتي)</h4>
          <p>قارن النغمة الأساسية نفسها مع ثالثة كبيرة غربية (<code>400 ct</code>)، وثالثة عربية محايدة (<code>350 ct</code>)، وثالثة صغيرة غربية (<code>300 ct</code>) — ثم استكشف <strong>مقام الراست</strong> (بدرجتيه الثالثة والسابعة المحايدتين) والانعطافة المميزة لربع النغمة في <strong>مقام البياتي</strong>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ ثالثة كبيرة ضد محايدة ضد صغيرة</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ مقام الراست (350 و 1050 سنت)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ مقام البياتي (انعطافة 150 سنت)</button>
          </div>
        </div>

        <h3>4. جنوب آسيا (باكستان والهند): الراغا، الـ 22 شروتي، التانبورا والتالا</h3>
        <p>
          في التقاليد الكلاسيكية بشمال الهند وباكستان — الممتدة من غناء <em>الخيال</em> و<em>القوالي</em> الروحي إلى السيتار والسارانغي والبانسوري — تستند اللوحة الموسيقية بأكملها إلى مرجع واحد متصل مشبع بالتوافقيات: النغمة الممتدة المتلألئة لآلة <strong>التانبورا</strong> (عادةً القرار <code>Sa</code> والخامسة <code>Pa</code>). ولأن الهارمونية لا تقفز من أساس إلى آخر، لا يحتاج العازفون أبداً إلى تسويات التعديل المتساوي.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 شروتي (مرتكزات ميكروتونالية):</strong> بينما تستخدم <em>الراغا</em> 5 أو 6 أو 7 درجات رئيسية (<em>سفارا</em>)، تستمد الدوزنة دقتها من <strong>22 موضعاً ميكروتونالياً دقيقاً (شروتي)</strong> عبر الأوكتاف. فعلى سبيل المثال، تميل الدرجة الثانية المخفضة جداً <code>Ati-Komal Re</code> في راغا بهايراف نحو القرار <code>Sa</code> على بعد نحو 90 سنتاً فقط، أي أقرب قليلاً من الثانية الصغيرة على البيانو (100 سنت) — مما يفتح هيبتها الفجرية الوقورة.</li>
          <li><strong>الفضاء الحيّ بين النغمات (Meend و Andolan و Gamak):</strong> على السيتار أو في الغناء، تبدو النغمة الجامدة غير المزخرفة جرداء غالباً. يكمن الفن الحقيقي في <em>Meend</em> (منحنيات الانزلاق السلس بين النغمات)، و<em>Andolan</em> (التأرجح التأملي البطيء حول ميكروتون)، و<em>Gamak</em> (الأقواس الزخرفية القوية). فالموسيقى تعيش في الجسور المنحنية بين الطبقات بقدر ما تعيش في المحطات نفسها.</li>
          <li><strong>الراغا ووقت اليوم:</strong> الراغا شخصية لحنية كاملة تحددها قواعد الصعود (<em>Aroha</em>) والهبوط (<em>Avaroha</em>)، ونغمة رئيسية (<em>Vadi</em>)، وحتى ساعتها المثالية من اليوم (راغات الصباح مثل <em>Bhairav</em> مقابل راغات منتصف الليل مثل <em>Darbari Kanada</em>).</li>
          <li><strong>التالا (الزمن الدائري):</strong> بدلاً من السير الخطي عبر خطوط الموازير، يدور الإيقاع على <em>الطبلة الهندية</em> في دورات مغلقة — مثل 16 نبضة (<em>Teental</em>) أو 10 نبضات (<em>Jhaptal</em>) أو 7 نبضات (<em>Rupak</em>) — عائداً باستمرار إلى النبضة الأولى المغناطيسية <strong>Sam</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>مختبر الاستماع: راغا بهايراف فوق نغمة التانبورا الرنانة (Sa–Pa)</h4>
          <p>ركّز جيداً على الدرجة الثانية شديدة الانخفاض (<code>Ati-Komal Re</code>) والدرجة السادسة المخفضة (<code>Komal Dha</code>) قبل أن يستقر اللحن مجدداً في <code>Sa</code>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ راغا بهايراف (تانبورا + دوزنة 22 شروتي)</button>
          </div>
        </div>

        <h3>5. إندونيسيا (جاوة وبالي): الغاميلان، سليندرو، بيلوغ وأمواج المحيط</h3>
        <p>
          قليلة هي التقاليد التي تتحدى الافتراضات الغربية بجرأة أكبر من فرق <strong>الغاميلان</strong> البرونزية في جاوة وبالي. لا توجد طبقة مرجعية عالمية مثل <code>A = 440 Hz</code>: <strong>فكل أوركسترا غاميلان بارزة تمتلك دوزنتها الخاصة الفريدة والمصونة بعناية!</strong> ولا تستطيع فرقتان مختلفتان العزف معاً في العادة — تماماً كما تحتفظ كل فرقة بهوية صوتية حيّة خاصة بها.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>سليندرو (Sléndro): خمس خطوات شبه متساوية</h5>
            <p>يقسّم الأوكتاف لا إلى 12 شريحة، بل إلى نحو <strong>5 خطوات واسعة</strong> بمتوسط يقارب <code>240 سنتاً</code> لكل خطوة. والأهم أن سلم سليندرو المثالي لا يحتوي على ثالثة كبيرة غربية ولا على خامسة أو رابعة نقية — مما يدرّب الأذن على التحرر تماماً من عادات التآلفات الثلاثية الغربية.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>بيلوغ (Pélog) و أومباك («الموجة» المتلألئة)</h5>
            <p>يمتد <strong>بيلوغ</strong> على 7 درجات غير متماثلة (تمزج خطوات ضيقة بقفزات واسعة)، تُستخلص منها أنماط خماسية. وفي غاميلان بالي، تُدوزن الآلات المعدنية البرونزية في أزواج: واحدة <em>Pengumbang</em> (أخفض قليلاً) وتوأمها <em>Pengisep</em> (أعلى بنحو <strong>5–8 Hz</strong>). وعند قرعهما معاً تولّدان <strong>Ombak</strong> («موجة المحيط») — نبضاً صوتياً مقصوداً يُعدّ فيه التفاوت الطفيف روح الرنين الجماعي.</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ سلم سليندرو (~240 سنت متساوية)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ تذبذب أومباك البالي (~7 Hz)</button>
        </div>

        <h3>6. أفريقيا جنوب الصحراء وشرق آسيا: تعدد الإيقاعات، نغمات البلوز وفن الصمت</h3>
        <ul class="article-steps-list">
          <li><strong>أفريقيا جنوب الصحراء — الدورات المتشابكة وأنماط الخط الزمني:</strong> حيث تنسج السيمفونيات الأوروبية هارمونيات تآلفية عمودية، تبني فرق غرب ووسط أفريقيا التقليدية شبكات إيقاعية معمارية مذهلة. يدمج العازفون نبضات متقابلة في وقت واحد (<strong>3 ضد 4</strong> أو <strong>3 ضد 2</strong> — <em>تعدد إيقاعي</em> حقيقي)، ترتكز على دليل جرس حديدي غير متماثل يُعرف بـ <strong>الخط الزمني للجرس (Bell Timeline)</strong> (مثل نمط 12/8 الكلاسيكي <code>x . x . x x . x . x . x</code>). لا يطغى صوت واحد؛ بل يصنع التشابك الجماعي و<em>النداء والاستجابة</em> نبضاً حياً.</li>
          <li><strong>كيف غيّر غرب أفريقيا البلوز والجاز والبوب (نغمات البلوز!):</strong> حين التقى الموسيقيون الأفارقة المستعبَدون بالجيتار والبيانو وآلات النفخ الغربية في أمريكا الشمالية، رفضت ثالثاتهم وخامساتهم وسابعاتهم الغنائية المرنة المخفضة أن تنحصر في دساتين ومفاتيح التعديل المتساوي الصارمة. فأنجب ذلك اللقاء الثقافي <strong>نغمات البلوز (Blue Notes)</strong> الميكروتونالية — القلب النابض للبلوز والغوسبل والجاز والسول والروك اليوم.</li>
          <li><strong>شرق آسيا — الجرس الصوتي، انحناء الأصابع ومفهوم «ما»:</strong> تبني الموسيقى الصينية الكلاسيكية (آلة <em>الغوتشين / Guqin</em> بأكثر من 100 تقنية لمس وانزلاق) والموسيقى اليابانية (ناي الخيزران <em>شاكوهاتشي / Shakuhachi</em>) حول مرتكزات خماسية، وتصبّ دقة هائلة في انحناءات الطبقة وملمس النفَس وجمالية <strong>Ma (間)</strong> — ذلك الصمت المشحون <em>بين</em> النغمات الذي يحمل من الثقل التعبيري بقدر ما يحمله الصوت نفسه.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ خط جرس 12/8 + تعدد إيقاعي 4 ضد 3</button>
        </div>

        <h3>7. أربعة محاور عبر الثقافات — وماذا تمنح أذنيك</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. المادة النغمية والدوزنة</strong>
              <span>الغرب: 12 خطوة ثابتة بـ 100 سنت (12-TET). العالم: سليندرو خماسي (~240 سنت)، 22 شروتي، مقام بـ 53 كوما، أو مراكز نغمية غنائية مرنة.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. البنية العمودية مقابل الأفقية</strong>
              <span>الهارمونية الغربية تتحرك عبر تآلفات متراكبة. أما المقام والراغا فينسجان خطوطاً ميكروتونالية دقيقة فوق مرتكز نغمي متصل.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. المثل الأعلى للصوت</strong>
              <span>اندماج هارموني صافٍ مقابل تذبذبات <em>Ombak</em> البالية المتلألئة، أو توافقيات جسر السيتار (<em>Jawari</em>)، أو رنين الخيزران المليء بالنفَس.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. الإحساس بالزمن الموسيقي</strong>
              <span>موازير خطية 3/4 و 4/4 مقابل دورات <em>التالا</em> الدائرية، أو خطوط 12/8 غير المتماثلة، أو الصمت التأملي الرحب (<em>Ma</em>).</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>ماذا تجني أذنك من ذلك؟</strong> كل تقليد يدرّب قدرة موسيقية فريدة: الهارمونية الغربية تشحذ سماع وظائف التآلفات والتحويلات المقامية؛ والمقام والراغا يضبطان <strong>رادارك الميكروتونالي</strong> ودقة الغناء والوتريات؛ والغاميلان وتعدد الإيقاعات الأفريقي يحرّران الإحساس الإيقاعي من العدّ الصارم للموازير ويثبّتان الغروف في جسدك كله. وكلما درّبت المسافات في Lauscher، فأنت تستمع <em>للعلاقات لا للتسميات الجامدة</em> — وهذا الفضول يفتح لك كل الثقافات الموسيقية على وجه الأرض.
        </div>
      </div>
    `},{"id":"art-mnemonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/><path d=\"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1.1 2h5.8c.1-.8.5-1.5 1.1-2A7 7 0 0 0 12 2z\"/></svg>","badgeClass":"badge-peach","title":"وسائل الحفظ الموسيقية وحيل الذاكرة","subtitle":"عبارات حفظ كلاسيكية لدائرة الخامسات وقراءة المدرج والأوتار المفتوحة والمسافات والإيقاع","tag":"وسائل الحفظ والتمرين","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">وسائل الحفظ والتمرين</span>
        <h2>وسائل حفظ موسيقية تبقى في الذاكرة مدى الحياة</h2>
        <p class="article-lead">
          لماذا نتذكر جملة طريفة في عشر ثوانٍ بينما تتبخر قوائم الحروف المجردة خلال خمس دقائق؟ لأن الدماغ البشري مبرمج لحفظ <strong>الصور الحية والقصص والقوافي والإيقاع</strong>. إليك أشهر وسائل الحفظ الموسيقية في دليل واحد متكامل.
        </p>

        <h3>1. دائرة الخامسات وترتيب علامات الدييز والبيمول</h3>
        <p>
          تظهر علامات الدييز (<strong>♯</strong>) والبيمول (<strong>♭</strong>) دائماً بالترتيب نفسه تماماً على المدرج — والترتيبان هما ببساطة صورة معكوسة لبعضهما:
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>ترتيب الدييز (♯): F – C – G – D – A – E – B</h5>
            <p>
              <strong>«<u>F</u>ather <u>C</u>harles <u>G</u>oes <u>D</u>own <u>A</u>nd <u>E</u>nds <u>B</u>attle»</strong><br>
              <em>بالصولفيج العربي:</em> <strong>فا – دو – صول – ري – لا – مي – سي</strong> (تصعد كل مرة خامسة تامة!).<br>
              السلالم الكبيرة مع عقارب الساعة من C (0): <strong>G</strong> (1♯)، <strong>D</strong> (2♯)، <strong>A</strong> (3♯)، <strong>E</strong> (4♯)، <strong>B</strong> (5♯)، <strong>F♯</strong> (6♯).
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>ترتيب البيمول (♭): B – E – A – D – G – C – F</h5>
            <p>
              <strong>«<u>B</u>attle <u>E</u>nds <u>A</u>nd <u>D</u>own <u>G</u>oes <u>C</u>harles’ <u>F</u>ather»</strong><br>
              <em>اختصار سريع:</em> كلمة <strong><u>BEAD</u></strong> + <strong><u>GCF</u></strong> — وبالصولفيج: <strong>سي – مي – لا – ري – صول – دو – فا</strong> (عكس ترتيب الدييز تماماً!).<br>
              السلالم الكبيرة عكس عقارب الساعة: <strong>F</strong> (1♭)، <strong>B♭</strong> (2♭)، <strong>E♭</strong> (3♭)، <strong>A♭</strong> (4♭)، <strong>D♭</strong> (5♭)، <strong>G♭</strong> (6♭).
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>اختصاران فوريان لقراءة دليل المقام (Key Signature)</h4>
          <ul class="article-steps-list">
            <li><strong>لعلامات الدييز (♯):</strong> <em>آخر دييز على اليمين</em> هو دائماً <strong>النغمة الحساسة (Ti / الدرجة السابعة)</strong>. اصعد <strong>نصف خطوة</strong> لتعرف السلم الكبير! (مثال: آخر دييز هو <em>C♯</em> ← نصف خطوة للأعلى = <strong>ري الكبير / D Major</strong>).</li>
            <li><strong>لعلامات البيمول (♭):</strong> <em>البيمول قبل الأخير</em> يسمّي السلم الكبير مباشرةً! (مثال: 3 بيمولات = B♭، <strong>E♭</strong>، A♭ ← <strong>مي بيمول كبير / E♭ Major</strong>. فقط 1♭ = <strong>فا الكبير / F Major</strong> يُحفظ وحده).</li>
            <li><strong>السلم الصغير النسبي:</strong> اهبط <strong>3 أنصاف نغمات (ثالثة صغيرة)</strong> من أساس السلم الكبير (دو الكبير ← لا الصغير، صول الكبير ← مي الصغير).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ افتح دائرة الخامسات التفاعلية</button>
        </div>

        <h3>2. خطوط وفراغات المدرج الموسيقي (مفتاح صول، فا، وألتو)</h3>
        <p>
          اقرأ دائماً وسائل حفظ المدرج <strong>من الخط أو الفراغ السفلي صعوداً إلى العلوي</strong>:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>مفتاح صول • الفراغات الأربعة: F – A – C – E (فا – لا – دو – مي)</strong>
              <span>تكوّن كلمة <strong>«FACE»</strong> بالضبط داخل الفراغات («الوجه في الفراغ!»).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>مفتاح صول • الخطوط الخمسة: E – G – B – D – F (مي – صول – سي – ري – فا)</strong>
              <span><em>«<strong>E</strong>very <strong>G</strong>ood <strong>B</strong>oy <strong>D</strong>oes <strong>F</strong>ine»</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>مفتاح فا • الخطوط الخمسة: G – B – D – F – A (صول – سي – ري – فا – لا)</strong>
              <span><em>«<strong>G</strong>ood <strong>B</strong>oys <strong>D</strong>o <strong>F</strong>ine <strong>A</strong>lways»</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>مفتاح فا • الفراغات الأربعة: A – C – E – G (لا – دو – مي – صول)</strong>
              <span><em>«<strong>A</strong>ll <strong>C</strong>ows <strong>E</strong>at <strong>G</strong>rass»</em>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>معالم المفاتيح الثلاثة (G و F و C)</strong>
              <span>• <strong>مفتاح صول (G):</strong> يلتف حلزونه الداخلي حول الخط الثاني (<strong>G4</strong>).<br>• <strong>مفتاح فا (F):</strong> تحيط نقطتاه بالخط الرابع (<strong>F3</strong>).<br>• <strong>مفتاح ألتو (C):</strong> يشير مركزه مباشرةً إلى الخط الثالث = <strong>دو الوسطى (C4)</strong>!</span>
            </div>
          </div>
        </div>

        <h3>3. الأوتار المفتوحة للجيتار والباس والوتريات والأوكوليلي</h3>
        <p>
          تُقرأ جميع وسائل حفظ الأوتار <strong>من الوتر الأغلظ (الأخفض طبقة) إلى الوتر الأرفع (الأعلى طبقة)</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>الجيتار (6 أوتار: E – A – D – G – B – E):</strong> <em>«<strong>E</strong>ddy <strong>A</strong>te <strong>D</strong>ynamite, <strong>G</strong>ood <strong>B</strong>ye <strong>E</strong>ddy»</em> (مي – لا – ري – صول – سي – مي).</li>
          <li><strong>جيتار الباس والكونترباص (4 أوتار: E – A – D – G):</strong> <em>«<strong>E</strong>at <strong>A</strong>ll <strong>D</strong>ay <strong>G</strong>et (Big)»</em> — أخفض بأوكتاف من الأوتار الأربعة الغليظة في الجيتار، مدوزنة بمسافات رابعة تامة.</li>
          <li><strong>الكمان (4 أوتار: G – D – A – E):</strong> <em>«<strong>G</strong>ood <strong>D</strong>ogs <strong>A</strong>lways <strong>E</strong>at»</em> — مدوزنة بمسافات خامسة تامة صاعدة!</li>
          <li><strong>الفيولا والتشيلو (4 أوتار: C – G – D – A):</strong> <em>«<strong>C</strong>ats <strong>G</strong>o <strong>D</strong>own <strong>A</strong>lleys»</em> — خامسات تامة صاعدة بدءاً من C.</li>
          <li><strong>الأوكوليلي (G – C – E – A):</strong> <em>«<strong>G</strong>ood <strong>C</strong>ooks <strong>E</strong>at <strong>A</strong> Lot»</em> — وتُختبر تقليدياً بالأذن على لحن <em>«My Dog Has Fleas»</em>! وهو استثناء من القاعدة: وتر G مشدود على طبقة عالية، وأخفض الأوتار هو C.</li>
        </ul>

        <h3>4. أغانٍ دليلية للمسافات (مع صوت حيّ)</h3>
        <p>
          اربِط كل قفزة مسافة ببداية أغنية تحفظها عن ظهر قلب:
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>ثانية صغيرة (1 نصف نغمة) وثانية كبيرة (2)</strong>
              <span>• <strong>ثانية صغيرة:</strong> <em>Jaws (اللحن الرئيسي)</em> صعوداً / <em>Für Elise</em> هبوطاً.<br>• <strong>ثانية كبيرة:</strong> <em>Happy Birthday</em> (النغمتان 2←3) أو <em>Frère Jacques</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ m2</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>ثالثة صغيرة (3) وثالثة كبيرة (4)</strong>
              <span>• <strong>ثالثة صغيرة:</strong> <em>Greensleeves</em> صعوداً / <em>Hey Jude</em> هبوطاً.<br>• <strong>ثالثة كبيرة:</strong> <em>Oh When the Saints</em> صعوداً / <em>Summertime</em> هبوطاً.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ M3</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>رابعة تامة (5) وترايتون (6)</strong>
              <span>• <strong>رابعة تامة:</strong> <em>Here Comes the Bride</em> أو <em>Amazing Grace</em>.<br>• <strong>ترايتون (رابعة زائدة / خامسة ناقصة):</strong> <em>The Simpsons («The Simp-sons»)</em> أو <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ ترايتون</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>خامسة تامة (7)، سادسة كبيرة (9) وأوكتاف (12)</strong>
              <span>• <strong>خامسة تامة:</strong> <em>Star Wars (اللحن الرئيسي)</em> أو <em>Twinkle, Twinkle, Little Star</em> (من «twinkle» الأولى إلى الثانية).<br>• <strong>سادسة كبيرة:</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>أوكتاف:</strong> <em>Somewhere Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ P5</button>
          </div>
        </div>

        <h3>5. الأنماط والتآلفات الثلاثية ومقاطع الإيقاع اللفظية</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>الأنماط السبعة بالترتيب (المفاتيح البيضاء من C إلى B)</h5>
            <p>
              <strong><u>I</u>onian (أيوني) – <u>D</u>orian (دوري) – <u>P</u>hrygian (فريجي) – <u>L</u>ydian (ليدي) – <u>M</u>ixolydian (ميكسوليدي) – <u>A</u>eolian (إيولي) – <u>L</u>ocrian (لوكري)</strong><br>
              العبارة: <em>«<strong>I</strong> <strong>D</strong>on’t <strong>P</strong>articularly <strong>L</strong>ike <strong>M</strong>odes <strong>A</strong> <strong>L</strong>ot»</em>.<br>
              <strong>اختصارات الأذن للنغمة الملوِّنة:</strong><br>
              • كبير + <strong>⁦♯4⁩</strong> مشرقة = <strong>ليدي (Lydian)</strong><br>
              • كبير + <strong>⁦♭7⁩</strong> بلوزية = <strong>ميكسوليدي (Mixolydian)</strong><br>
              • صغير + <strong>⁦♮6⁩</strong> مشرقة = <strong>دوري (Dorian)</strong><br>
              • صغير + <strong>⁦♭2⁩</strong> غرائبية = <strong>فريجي (Phrygian)</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>كلمات تقسيم الإيقاع وصيغ التآلفات الثلاثية</h5>
            <p>
              <strong>انطق التقسيمات بصوت عالٍ:</strong><br>
              • نوار / ربع (♩): <em>«تا»</em> / <em>«توت»</em><br>
              • ثُمنان (♪♪): <em>«تي-تي»</em> / <em>«تُفّ-اح»</em><br>
              • ثلاثية ثُمنية (3 في النبضة): <em>«تري-بو-ليت»</em> / <em>«بُر-تُ-قال»</em><br>
              • أربعة أسداس عشر (4 في النبضة): <em>«تا-كا-دي-مي»</em> / <em>«بَط-طي-خَ-ةٌ»</em><br>
              <strong>وصفة التآلف الثلاثي بأنصاف النغمات:</strong><br>
              • <strong>كبير = 4 + 3</strong> • <strong>صغير = 3 + 4</strong><br>
              • <strong>ناقص = 3 + 3</strong> • <strong>زائد = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `},{"id":"art-nashville-number-system","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3.5\" width=\"18\" height=\"17\" rx=\"2.5\"/><line x1=\"3\" y1=\"12\" x2=\"21\" y2=\"12\" opacity=\"0.55\"/><line x1=\"12\" y1=\"3.5\" x2=\"12\" y2=\"20.5\" opacity=\"0.55\"/><text x=\"7.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">1</text><text x=\"16.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"7.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">5</text><text x=\"16.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"5.8\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">6-</text></svg>","badgeClass":"badge-peach","title":"نظام أرقام ناشفيل (Nashville Number System)","subtitle":"كيف تتيح أرقام درجات السلم لفرقة استوديو كاملة تغيير السلم في ثوانٍ","tag":"الاستوديو والتطبيق","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">ممارسة الاستوديو والهارمونية</span>
        <h2>نظام أرقام ناشفيل (NNS)</h2>
        <p class="article-lead">
          تخيّل جلسة تسجيل: يسمع خمسة موسيقيين أغنية لأول مرة في حياتهم، فيدوّنون صفحة واحدة من الأرقام مثل <strong>1 – 5 – 6- – 4</strong> خلال ثلاث دقائق — وحين يقول المغنّي <em>«لنخفضها درجة كاملة!»</em>، لا يغيّر أحد رقماً واحداً. هذا هو سحر <strong>نظام أرقام ناشفيل</strong>.
        </p>

        <h3>1. كيف بدأ؟</h3>
        <p>
          وُلد النظام في <strong>أواخر خمسينيات القرن العشرين في ناشفيل</strong> على طول شارع <em>Music Row</em> الشهير:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>نيل ماثيوز جونيور وفرقة The Jordanaires (أواخر الخمسينيات):</strong> مرافقة إلفيس بريسلي وعشرات نجوم الكانتري كانت تعني تكييف الهارمونيات الصوتية مع مغنّين مختلفين وتغييرات سلم مفاجئة كل يوم. فبدأ نيل ماثيوز بكتابة درجات التآلفات كأرقام سلم بسيطة بدلاً من أسماء الحروف الثابتة.
          </li>
          <li>
            <strong>تشارلي ماكوي وقسم إيقاع الاستوديو (الستينيات):</strong> التقط عازف الهارمونيكا المتعدد الآلات <strong>تشارلي ماكوي</strong> الفكرة وطوّرها إلى لغة خرائط كاملة لأقسام الإيقاع (الجيتار، الباس، البيانو، البيدال ستيل، الطبول). وفي جلسات مدتها 3 ساعات فقط، كان عازفو ناشفيل الأسطوريون (<em>Nashville A-Team</em>) يسجلون ثلاث أو أربع أغانٍ في الجلسة بلا أي نوتة مطبوعة.
          </li>
          <li>
            <strong>من اختصار استوديو إلى معيار عالمي:</strong> لأن ورقة واحدة تعمل فوراً في جميع السلالم الـ 12، انتشر النظام بعيداً عن الكانتري إلى البوب والروك والغوسبل وفرق الحفلات حول العالم.
          </li>
        </ul>

        <h3>2. كيف يعمل؟</h3>
        <p>
          بدلاً من كتابة حروف تآلفات ثابتة (مثل <em>G, C, D, Em</em>)، ترقّم <strong>درجات السلم الكبير السبع</strong> من <strong>1 إلى 7</strong>. ويُكتب السلم مرة واحدة فقط في أعلى الصفحة (مثلاً <strong>السلم: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 — التآلفات الكبيرة الثلاثة (القرار، تحت المسيطرة، المسيطرة)</strong>
              <span>تُكتب كأرقام عادية: في دو الكبير تعني <strong>C (1)</strong> و <strong>F (4)</strong> و <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- — التآلفات الصغيرة الثلاثة</strong>
              <span>علامة الناقص (<strong>-</strong>) أو <strong>m</strong> تشير إلى الصغير: في دو الكبير <strong>Dm (2-)</strong> و <strong>Em (3-)</strong> و <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° — الدرجة الناقصة (أو 5/7)</strong>
              <span>الدرجة السابعة ناقصة بطبيعتها (في دو الكبير: <strong>B°</strong>). وفي البوب والكانتري، تستخدم الاستوديوهات غالباً التآلف المقلوب الأول <strong>5/7</strong> (G/B) بدلاً منها.</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>الأرقام مقابل الأرقام الرومانية (I – V – vi – IV)</h4>
          <p>
            المعنى الهارموني متطابق تماماً: <strong>I – V – vi – IV</strong> و <strong>1 – 5 – 6- – 4</strong> تصفان التآلفات نفسها بالضبط. لكن الأرقام العربية (1، 2، 3…) تنتصر في وتيرة الاستوديو السريعة — فهي أسرع في الكتابة باليد ولا يُخطأ في قراءتها على حامل نوتة خافت الإضاءة (لا أحد يخلط بين <code>4</code> و <code>6-</code>، بينما تبدو <code>iv</code> و <code>vi</code> بخط اليد متشابهتين بشكل خطير).
          </p>
        </div>

        <h3>3. رموز الخرائط الأساسية (اختصارات الاستوديو)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">ناقص (أو m) = تآلف صغير</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">شرطة مائلة = تآلف فوق نغمة باس بديلة</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">تحته خط = تآلفان يتقاسمان مازورة واحدة</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">معيّن = ضربة واحدة وتركها ترنّ</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">دائرة = تآلف ثلاثي ناقص</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">دفع (Push) = استباق النبضة (سنكوب)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li>
            <strong>رقم واحد = مازورة كاملة:</strong> كتابة <code>1  4  5  1</code> تمنح كل تآلف مازورة كاملة (عادةً 4 نبضات).
          </li>
          <li>
            <strong>خط سفلي = مازورة مقسّمة:</strong> رقمان تحتهما خط مشترك (<u>4 &nbsp; 5</u>) يتقاسمان مازورة واحدة (نبضتان لكل منهما).
          </li>
          <li>
            <strong>الأغاني الصغيرة في نظام NNS:</strong> لا يزال كثير من عازفي ناشفيل يكتبون الأغاني ذات السلم الصغير نسبةً إلى <em>السلم الكبير القريب</em>. فأغنية في لا الصغير تُكتب غالباً تحت «السلم: C» هكذا: <strong>6- – 4 – 1 – 5</strong> لتبقى الأنماط البصرية المألوفة كما هي.
          </li>
        </ul>

        <h3>4. ألوان الاستوديو الشائعة وتآلفات الباس البديل (Slash Chords)</h3>
        <p>
          إلى جانب التآلفات الدياتونية السبعة، تظهر هذه الألوان الستة يومياً في خرائط الكانتري والبوب والغوسبل الحديثة (معروضة في <strong>دو الكبير</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1/3 (C/E) — مسيرة باس بالانقلاب الأول</strong>
              <span>يربط بسلاسة بين <strong>1 → 1/3 → 4</strong> (C → C/E → F) بخط باس لحني صاعد (C → E → F).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4/5 (F/G) — تعليق الغوسبل والبوب (9sus4)</strong>
              <span>توتر دافئ وعائم قبيل العودة إلى القرار — بصمة شهيرة في أغاني البوب والسول الهادئة.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>5/7 (G/B) — باس النغمة الحساسة نحو 1</strong>
              <span>يحلّ غالباً محل 7° الناقص في الفرق، ويقود مسيرات هابطة كلاسيكية مثل <strong>1 → 5/7 → 6-</strong>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>⁦♭7⁩ (B♭) — تآلف مستعار من الروك والكانتري الجنوبي</strong>
              <span>مستعار من النمط الميكسوليدي (<strong>1 – ⁦♭7⁩ – 4 – 1</strong>)، يمنح ثقة واندفاعاً فورياً.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4- (Fm) — تحت المسيطرة الصغير</strong>
              <span>الانتقال <strong>4 → 4- → 1</strong> (F → Fm → C) يمنح دفئاً سينمائياً حلواً ومُرّاً.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2 (ري كبير بدلاً من Dm) — دومينانت ثانوي ← 5</strong>
              <span>عندما يُكتب بلا علامة ناقص، يميل <strong>2</strong> الكبير بلهفة نحو تآلف <strong>5</strong> (D → G → C).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>استكشفه مباشرةً في المخطط التفاعلي</h4>
          <p>
            في <strong>أداة نظام أرقام ناشفيل</strong>، انقر أيّاً من السلالم الـ 12 واعزف كل درجة — واستخدم <strong>مترجم الكابو</strong> المستقل لتحويل السلم المسموع وموضع الكابو وأشكال التآلفات مباشرةً:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ فتح أداة مخطط ناشفيل</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ فتح مترجم الكابو</button>
        </div>
      </div>
    `},{"id":"art-review-mistakes","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 12a8.5 8.5 0 0 1 14.6-5.9L20.5 8.5\"/><path d=\"M20.5 3.5v5h-5\"/><path d=\"M20.5 12a8.5 8.5 0 0 1-14.6 5.9L3.5 15.5\"/><path d=\"M3.5 20.5v-5h5\"/><path d=\"M10 12.2l1.6 1.6 3-3.3\"/></svg>","badgeClass":"badge-sage","title":"لماذا تعود أخطائي؟","subtitle":"كيف يكرّر Lauscher ما تخلط بينه – ولماذا ينجح التعلّم الموزّع على فترات بهذا الشكل","tag":"التعلّم والمنهج","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">تعلّم منظّم</span>
        <h2>أخطاؤك هي خطة تمرينك الشخصية</h2>
        <p class="article-lead">
          ربما لاحظت ذلك: خلطتَ للتوّ بين السادسة الصغيرة والكبيرة، وبعد بضع مهام تظهر السادسة الصغيرة نفسها من جديد. هذا ليس صدفة. يتذكّر Lauscher ما تخلط بينه ويعيده حتى يترسّخ – بلا نقاط ولا عدّادات، بهدوء في الخلفية.
        </p>

        <h3>ما الذي يحدث في الخلفية</h3>
        <ul class="article-steps-list">
          <li><strong>أولاً استراحة قصيرة:</strong> لا يعود العنصر الذي خلطتَ فيه فوراً أبداً، بل بعد 2–3 مهام على الأقل. هكذا عليك أن تتعرّف عليه فعلاً، لا أن تتذكّر الإجابة الأخيرة فحسب.</li>
          <li><strong>ثم بفواصل متزايدة:</strong> بعد أول إجابة صحيحة ينتظر 5–8 مهام، ثم 8–11. كل فاصل أطول قليلاً – وهكذا بالضبط تنتقل المعرفة إلى الذاكرة طويلة المدى.</li>
          <li><strong>حتى يترسّخ فعلاً:</strong> لا يُعدّ العنصر متقناً إلا بعد إصابتين من المحاولة الأولى. وإن خلطتَ فيه عدة مرات، فثلاث إصابات.</li>
          <li><strong>والجانب الآخر أيضاً:</strong> الإجابة التي اخترتها خطأً تظهر مرة واحدة أيضاً. لكل خلط جانبان – وأنت تتمرّن على كليهما.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>هكذا قد يبدو الأمر في جلسة واحدة:</strong></div>
          <div>المهمة 4: تسمع السادسة الصغيرة على أنها <span class="k-nowrap">كبيرة. ✗</span></div>
          <div>المهمة 7: تعود السادسة الصغيرة – وهذه المرة <span class="k-nowrap">صحيح. ✓</span></div>
          <div>المهمة 8: للمقارنة تُعزف السادسة الكبيرة مرة واحدة.</div>
          <div>المهمة 14: السادسة الصغيرة مرة أخرى – صحيح <span class="k-nowrap">مجدداً. ✓ ترسّخت!</span></div>
        </div>

        <h3>عبر الأيام: أوزان نقاط ضعفك</h3>
        <p>
          ذاكرة الجلسة تعمل فقط ما دام التطبيق مفتوحاً. ولكي لا تضيع العناصر الصعبة بعد إعادة التشغيل، يحتفظ Lauscher أيضاً بـ<strong>أوزان صغيرة لنقاط الضعف</strong>: كل خطأ يزيد وزن العنصر، وكل إصابة من المحاولة الأولى تقلّله. وفي الاختيار العشوائي العادي تظهر العناصر الصعبة بذلك حتى أربع مرات أكثر.
        </p>
        <p>
          ولأن التقدّم حقيقي، تضعف الأوزان من تلقاء نفسها: بعد أربعة أيام لا يُحسب الخطأ القديم إلا بنصف قيمته. وما أتقنته في الأثناء يعود تلقائياً إلى المجموعة العادية.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>أين يعمل ذلك</h5>
            <p>في جميع التمارين ذات الإجابات الثابتة: المسافات، والأكوردات، ودرجات القفلات، والمقامات الكنسية (الأنماط)، والصولفيج، وقراءة النوتة، والموازين، ونطاقات التردد.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>أين لا يعمل عن قصد</h5>
            <p>تبقى الاختبارات عشوائية بإنصاف، ولا يُقيَّم وضع الاستماع فقط. تُحفظ الأوزان محلياً على جهازك فقط وتدخل في النسخة الاحتياطية للملف الشخصي.</p>
          </div>
        </div>

        <h3>لماذا ينجح ذلك بهذا الشكل</h3>
        <ul class="article-steps-list">
          <li><strong>التكرار المتباعد:</strong> وصف هيرمان إبنغهاوس منحنى النسيان منذ القرن التاسع عشر. ومنذ ذلك الحين تؤكّد أبحاث الذاكرة ذلك مراراً: ما تكرّره بفواصل متزايدة تتذكّره أطول بكثير مما تحفظه دفعة واحدة.</li>
          <li><strong>الاستدعاء بدل إعادة الاستماع:</strong> كل تكرار اختبار صغير. الاستدعاء النشط يقوّي أثر الذاكرة أكثر من مجرد إعادة الاستماع.</li>
          <li><strong>ثم مواصلة الاستماع في الخلفية:</strong> الأرجح أن الجمع بين الأمرين هو الأنجع. بعد التمرين فعّل «استماع فقط» ودع الأصوات نفسها تعمل بضع دقائق أخرى بينما تفعل شيئًا آخر.</li>
          <li><strong>التباين يشحذ الأذن:</strong> سماع أصوات متشابهة جنباً إلى جنب يعلّم أذنك بالضبط الفرق الذي يهمّ.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>اختبار سمعي: خلط شائع</h4>
          <p>الفرق بين السادسة الصغيرة والكبيرة نصف درجة فقط. استمع إليهما متتاليتين وانتبه إلى اللون: ناعم وحنين – أم منفتح ومشرق؟</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ السادسة الصغيرة</button>
            <button class="btn-tool" data-play-int-asc="9">▶ السادسة الكبيرة</button>
          </div>
        </div>

        <h3>كيف تستفيد من ذلك إلى أقصى حد</h3>
        <ul class="article-steps-list">
          <li><strong>لا تتجاوز الأخطاء:</strong> بعد إجابة خاطئة استخدم أزرار المقارنة A/B واستمع إلى الصوتين بوعي.</li>
          <li><strong>قصير ومتكرّر:</strong> بضع جلسات قصيرة موزّعة على الأسبوع تناسب الفواصل المتزايدة تماماً.</li>
          <li><strong>استمع بدل أن تخمّن:</strong> الخطأ الصادق يفيد أكثر من التخمين المحظوظ – فهو يبيّن بدقة أين ما زالت أذنك تحتاج إلى تمرين.</li>
        </ul>
      </div>
    `},{"id":"art-modes-colors","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 20h4v-3.5h4V13h4V9.5h4V6\"/><circle cx=\"19\" cy=\"4.5\" r=\"1.6\"/><path d=\"M3 20h18\"/></svg>","badgeClass":"badge-lilac","title":"لماذا يبدو النمط الدوري مثل سانتانا؟","subtitle":"نغمة واحدة تصنع الفرق: هكذا تتعرّف على الأنماط من نغمتها المميّزة","tag":"الأنماط ولون الصوت","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">الاستماع إلى الأنماط</span>
        <h2>سبعة ألوان من النغمات السبع نفسها</h2>
        <p class="article-lead">
          اعزف على البيانو المفاتيح البيضاء فقط – مرة من C إلى C، ومرة من D إلى D. إنها النغمات نفسها تماماً، ومع ذلك يبدو أحدهما كأغنية أطفال والآخر كـ<em>«Oye Como Va»</em> لسانتانا. السبب: عندما تنتقل القرار ينتقل «البيت» معه، وتقع أنصاف الدرجات في أماكن أخرى. هذا بالضبط ما يمنح كل نمط لونه.
        </p>

        <h3>الحيلة: قارن دائماً بالكبير أو الصغير</h3>
        <p>
          لا أحد يحفظ الأنماط السبعة بالأذن عن ظهر قلب. الأذن المدرّبة تطرح على نفسها سؤالين: <strong>هل يبدو الأكورد الأساسي كبيراً أم صغيراً؟</strong> ثم: <strong>ما النغمة الواحدة التي تختلف عن السلّم الكبير أو الصغير العادي؟</strong> هذه النغمة هي <strong>النغمة المميّزة</strong> – شخصية النمط بأكملها.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>الليدي = كبير مع ⁦♯4⁩</h5>
            <p>الرابعة الزائدة ترفع السلّم الكبير عن الأرض: محلّق، مسحور، سينمائي. نموذجي في موسيقى أفلام جون ويليامز، وشارة <em>عائلة سيمبسون</em>، وجو ساترياني.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ الانعطافة المميّزة</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ تأرجح I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>الميكسوليدي = كبير مع ⁦♭7⁩</h5>
            <p>السابعة الصغيرة تجعل السلّم الكبير ترابياً ومسترخياً وروكياً – بلا نغمة حسّاسة ملحّة. تسمعه في <em>«Sweet Home Alabama»</em> و<em>«Norwegian Wood»</em> وعدد لا يُحصى من مقاطع الروك والفولك.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ الانعطافة المميّزة</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ تأرجح ⁦I – ♭VII⁩</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>الدوري = صغير مع ⁦♮6⁩</h5>
            <p>السادسة الكبيرة تضيء السلّم الصغير: مسترخٍ، ذو إيقاع راقص، ومفعم ببعض الأمل. <em>«Oye Como Va»</em> و<em>«So What»</em> لمايلز ديفيس و<em>«Scarborough Fair»</em> تعيش به.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ الانعطافة المميّزة</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ تأرجح i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>الفريجي = صغير مع ⁦♭2⁩</h5>
            <p>الثانية الصغيرة فوق القرار مباشرة تبدو مظلمة وإسبانية ومهدِّدة – يحبّها الفلامنكو ومقاطع الميتال.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ الانعطافة المميّزة</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ تأرجح ⁦i – ♭II⁩</button>
            </div>
          </div>
        </div>

        <h3>جيران بفارق نغمة واحدة</h3>
        <p>يحدث معظم الخلط بين نمطين يختلفان في نغمة واحدة فقط. استمع إلى الأزواج متتالية، دائماً من C:</p>
        <p><strong>الأيوني ↔ الليدي:</strong> الرابعة فقط (F أو F#)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C أيوني</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ C ليدي</button>
        </div>
        <p><strong>الأيوني ↔ الميكسوليدي:</strong> السابعة فقط (B أو Bb)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C أيوني</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ C ميكسوليدي</button>
        </div>
        <p><strong>الإيولي ↔ الدوري:</strong> السادسة فقط (Ab أو A)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C إيولي</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ C دوري</button>
        </div>
        <p><strong>الإيولي ↔ الفريجي:</strong> الثانية فقط (D أو Db)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C إيولي</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ C فريجي</button>
        </div>

        <h3>من المشرق إلى المظلم</h3>
        <p>
          إذا رتّبت الأنماط السبعة حسب عدد النغمات المخفوضة مقارنة بالليدي، تنشأ سلّمة من أكثر الأصوات إشراقاً إلى أكثرها ظلمة: <strong>ليدي ← أيوني ← ميكسوليدي ← دوري ← إيولي ← فريجي ← لوكري</strong>. كل خطوة تخفض نغمة واحدة بالضبط. اللوكري في القاع: بسبب الخامسة الناقصة ليس له أكورد أساسي مستقر، ولا يظهر تقريباً إلا في الميتال والجاز.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">إلى دليل الأنماط →</button>
        </div>

        <div class="article-highlight-box">
          <h4>نصائح لتمرين الأنماط</h4>
          <ul class="article-steps-list">
            <li><strong>قرّر أولاً: كبير أم صغير:</strong> الثالثة فوق القرار تقسم الاختيار إلى نصفين فوراً.</li>
            <li><strong>شغّل نغمة القرار الممتدة:</strong> فوق قرار ممتد تسمع كل احتكاك للنغمة المميّزة بوضوح أكبر بكثير.</li>
            <li><strong>دندن القرار:</strong> انتبه إلى النغمة التي تبدو «غريبة لكن جميلة». إنها في الغالب النغمة المميّزة.</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-frequency-words","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 21v-6\"/><path d=\"M5 11V3\"/><path d=\"M12 21v-9\"/><path d=\"M12 8V3\"/><path d=\"M19 21v-4\"/><path d=\"M19 13V3\"/><path d=\"M2.5 15h5\"/><path d=\"M9.5 8h5\"/><path d=\"M16.5 17h5\"/></svg>","badgeClass":"badge-peach","title":"القلب والحدّة والهواء","subtitle":"كيف يتحدّث مهندسو الصوت عن الترددات – وما معنى النطاقات في تمارين الإنتاج","tag":"الإنتاج والمزج","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">الاستماع إلى الترددات</span>
        <h2>خريطة من 20 Hz إلى 20 kHz</h2>
        <p class="article-lead">
          في الاستوديو لا يكاد أحد يقول: «ارفع من فضلك 3 dB عند 2.5 kHz». بل يُقال: «الغيتار تنقصه الحدّة»، أو «المزج معكّر»، أو «أعطِ الصوت الغنائي بعض الهواء». وراء هذه الصور نطاقات ترددية محدّدة إلى حد بعيد. حين تعرفها تفهم نصائح المزج فوراً – وتتعرّف على النطاقات في تمارين الإنتاج أسرع.
        </p>

        <p>
          تسمع أذننا تقريباً من 20 Hz إلى 20 kHz، وينخفض الحد الأعلى مع التقدّم في العمر. ولأننا ندرك طبقة الصوت بالنسب لا خطياً، فكل مضاعفة للتردد أوكتاف: 63 ← 125 ← 250 ← 500 Hz تبدو للأذن خطوات متساوية، رغم أن الأرقام تقفز أبعد فأبعد.
        </p>

        <div class="article-highlight-box">
          <h4>اختبار سمعي: عبر الطيف كله</h4>
          <p>نغمة جيبية تسير بخطوات واسعة من 63 Hz إلى 12 kHz. لأعمق الجهير وأعلى الحدّة تحتاج سماعات جيدة – فمكبّرات الهاتف بالكاد تُخرجها. ابدأ بصوت منخفض!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ رحلة جيبية 63 Hz ← 12 kHz</button>
        </div>

        <h3>النطاقات وألقابها</h3>
        <p>كل زر يعزف ضجيجاً وردياً، أولاً مستوياً ثم مع رفع قوي في ذلك النطاق – تماماً كما في تمرين المعادل (EQ). انتبه إلى ما يتغيّر، وابحث له عن كلمتك الخاصة.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>الجهير: الأساس والضربة</h5>
            <p>هنا تعيش الطبلة الجهيرة والباص والنغمات الأساسية للآلات المنخفضة. الجهير العميق تشعر به بجسدك أكثر مما تسمعه. كثير منه: مدوٍّ. قليل منه: رفيع وبلا قوة.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>المتوسط المنخفض: دفء أو عكارة</h5>
            <p>لكل آلة تقريباً طاقة هنا، لذا يتراكم هذا النطاق بسرعة. القليل منه دافئ وممتلئ، والكثير معكّر أو «كرتوني». هنا يُقطع في المزج أكثر ما يُقطع.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>المتوسط: الجسم والقلب</h5>
            <p>مركز الغيتار والبيانو والصوت. الكثير منه يبدو أنفياً أو معدنياً أو كالهاتف، والقليل أجوف. هنا يتقرّر هل تبقى الآلة قابلة للتعرّف.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>الحضور: الحدّة والوضوح</h5>
            <p>هنا أذننا في أشدّ حساسيتها. رفع خفيف يقدّم الصوت الغنائي والغيتار إلى الأمام ويوضّح الحروف الساكنة. الكثير منه يصبح سريعاً قاسياً وعدوانياً ومتعباً.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>الحدّة العليا: اللمعان والهواء</h5>
            <p>حول 6–8 kHz تقع الأصوات الصفيرية والصنوج (الكثير: حادّ وصافر)، وفوقها اللمعان و«الهواء» الذي يجعل المزج منفتحاً وراقياً.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>لماذا الكلمات بدل الأرقام؟</h3>
        <p>
          الأرقام دقيقة، والكلمات تصف ما تسمعه. ثم إن كل قيمة تردد هي في الحقيقة منطقة: المعادل العريض (كما في المستوى 1 من تمرين المعادل) يؤثّر في أوكتاف تقريباً، والجراحي (المستوى 3) في شريط ضيّق فقط. لذا فكلمة مثل «الحدّة» تعني جواراً لا نقطة محدّدة.
        </p>
        <div class="k-song-ref">
          <strong>حيلة المحترفين «boost &amp; sweep»:</strong> يرفع مهندسو الصوت نطاقاً ضيّقاً بقوة ويحرّكونه ببطء عبر الطيف حتى تبرز المشكلة بوضوح. هناك بالضبط يقطعون. وتمرين المعادل يدرّب هذا الاستماع تحديداً.
        </div>

        <h3>احمِ سمعك</h3>
        <p>
          ينجح تمرين الترددات أفضل بمستوى صوت منخفض. عند الصوت العالي يبرز الجهير والحدّة أكثر، وتتعب الأذن بسرعة. اضبط الصوت بحيث يمكن الحديث بجانبك بشكل طبيعي، وخذ استراحة كل 20–30 دقيقة.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">إلى دليل الإنتاج →</button>
        </div>
      </div>
    `},{"id":"art-temperament","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.5 2.5v8a3.5 3.5 0 0 0 7 0v-8\"/><path d=\"M12 14v7.5\"/><path d=\"M9.5 21.5h5\"/><path d=\"M18.5 5.5c1 1.2 1 3 0 4.2\"/><path d=\"M20.8 3.8c2 2.2 2 5.4 0 7.6\"/></svg>","badgeClass":"badge-sage","title":"لماذا البيانو غير مضبوط عن قصد؟","subtitle":"الضبط النقي والمعدّل المتساوي، والكوما الفيثاغورية، وما معنى «Sweetened» في الموالف","tag":"الضبط والصوتيات","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">الضبط والصوتيات</span>
        <h2>تسوية تسمعها كل يوم</h2>
        <p class="article-lead">
          بدقّة، البيانو المضبوط حديثاً غير مضبوط قليلاً في جميع المسافات تقريباً – وذلك عن قصد تام. فبهذه الطريقة وحدها يمكن العزف على لوحة المفاتيح نفسها في جميع السلالم الكبيرة والصغيرة الأربعة والعشرين. وراء ذلك مسألة حسابية تشغل الموسيقيين منذ أكثر من 2000 عام.
        </p>

        <h3>المسافات النقية: نسب بسيطة</h3>
        <p>
          حين تبدو نغمتان معاً هادئتين بشكل خاص، تشكّل تردداتهما نسبة بسيطة: الأوكتاف <strong>2 : 1</strong>، والخامسة <strong>3 : 2</strong>، والثالثة الكبيرة <strong>5 : 4</strong>. عندها تتطابق توافقياتهما بالضبط ولا يرتجّ شيء.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">إلى مقال «التوافق والتنافر» →</button>
        </div>

        <h3>المشكلة: اثنتا عشرة خامسة لا تنغلق</h3>
        <p>
          ضع اثنتي عشرة خامسة نقية فوق بعضها (C – G – D – A – E – …)، فتصل مجدداً إلى C على بعد سبعة أوكتافات. نظرياً. أما في الواقع فبرج الخامسات أعلى قليلاً: ‎(3/2)¹²‎ يساوي نحو 129.75، بينما سبعة أوكتافات تساوي بالضبط ‎2⁷ = 128‎. هذا الفرق البالغ نحو 23.5 سنت – قرابة ربع نصف درجة – يُسمّى <strong>الكوما الفيثاغورية</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>اختبار سمعي: الكوما</h4>
          <p>أولاً C عادية، ثم الاثنتان معاً: الـC في نهاية اثنتي عشرة خامسة نقية (مُعادة إلى أوكتاف البداية) مع الأصلية. هذا الارتجاج هو الفرق الذي يجب أن يختفي في مكان ما من النظام.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ C الأصلية</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ C من الخامسات + C الأصلية</button>
          </div>
        </div>

        <h3>الحل: كل أنصاف الدرجات متساوية</h3>
        <p><strong>التعديل المتساوي</strong> يوزّع الكوما بالعدل على الخامسات الاثنتي عشرة كلها. كل نصف درجة بالحجم نفسه تماماً (100 سنت). النتائج:</p>
        <ul class="article-steps-list">
          <li><strong>الخامسات:</strong> أصغر بأقل قليلاً من 2 سنت – نقية عملياً. تسمع على الأكثر ارتجاجاً بطيئاً.</li>
          <li><strong>الثالثات الكبيرة:</strong> أكبر بنحو 14 سنت. إن استمعت بانتباه لاحظت ارتعاشاً سريعاً في الصوت.</li>
          <li><strong>في المقابل:</strong> كل سلّم يبدو جيداً بالقدر نفسه، والتحويل والنقل ممكنان بلا حدود.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>اختبار سمعي: نقي مقابل متساوٍ</h4>
          <p>انتبه إلى الرفرفة السريعة في الثالثة المعدّلة – أما في الثالثة النقية فيقف الصوت ساكناً. في الخامسات الفرق أصغر بكثير.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ ثالثة كبيرة نقية (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ ثالثة كبيرة معدّلة</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ خامسة نقية (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ خامسة معدّلة</button>
          </div>
        </div>

        <h3>نظرة سريعة على التاريخ</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>الفيثاغوري (العصور الوسطى)</h5>
            <p>خامسات نقية لكن ثالثات حادّة جداً – يناسب موسيقى تقوم أساساً على الخامسات والأوكتافات.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>متوسط النغمة (عصر النهضة وبداية الباروك)</h5>
            <p>ثالثات كبيرة نقية، لكن مع «خامسة ذئبية» غير صالحة للاستعمال. كانت السلالم البعيدة تبدو نشازاً وكان يُتجنّب العزف فيها.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>المعدّل جيداً والمتساوي</h5>
            <p>أثبت عمل باخ <em>Das Wohltemperierte Klavier</em> ‏(1722) أنه يمكن العزف في السلالم الأربعة والعشرين كلها – مع فروق لونية خفيفة بعد. وانتشر الضبط المتساوي تماماً في القرن التاسع عشر وهو اليوم المعيار.</p>
          </div>
        </div>

        <h3>ما علاقة الموالف بذلك</h3>
        <ul class="article-steps-list">
          <li><strong>متساوي التعديل:</strong> الإعداد الافتراضي. يُضبط كل وتر على طبقته في التعديل المتساوي.</li>
          <li><strong>مُحسَّن (Sweetened) (الغيتار، ضمن «الضبط الصوتي»):</strong> الدساتين موضوعة للضبط المتساوي، لكن عند الضغط يرفع شدّ الوتر وضغط الإصبع كثيراً من النغمات قليلاً. لذا يخفض Sweetened معظم الأوتار بين 0.5 وما يزيد قليلاً على 2 سنت، ويبقى وتر B مرجعاً. فتبدو الأكوردات المفتوحة في الوضع الأول أكثر امتلاءً.</li>
          <li><strong>Railsback (البيانو، ضمن «التوسيع الطبقي»):</strong> أوتار البيانو صلبة، لذا تكون توافقياتها أعلى قليلاً. فيوسّع المُوالفون الأوكتافات: الجهير أخفض والحدّة أعلى – حتى 30 سنت عند الأطراف. ويحمل المنحنى اسم الفيزيائي O. L. Railsback.</li>
          <li><strong>نغمة الضبط المرجعية:</strong> ‏440 Hz للنغمة A هي المعيار الدولي. كثير من الأوركسترات تضبط أعلى قليلاً على 442 أو 443 Hz، وفرق الباروك غالباً أخفض على 415 Hz. في الموالف تضبط ذلك بمنزلق A.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>افتح الموالف →</button>
        </div>
      </div>
    `},{"id":"art-jazz-voicings","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 19h18M3 12h18M3 5h18\"/><circle cx=\"7\" cy=\"19\" r=\"2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"currentColor\"/><circle cx=\"17\" cy=\"5\" r=\"2\" fill=\"currentColor\"/></svg>","badgeClass":"badge-peach","title":"سماع توزيعات الجاز","subtitle":"كيف تشكّل الثالثة والسابعة الصوت، ومتى تحسم الخامسة الفارق","tag":"هارمونية الجاز","render":() => `
      <div class="article-body">
        <h2>تآلف واحد، توزيعان</h2>
        <p class="article-lead">التوزيع (Voicing) هو الطريقة التي تتوزّع بها نغمات التآلف بين الأصوات. استمع إلى C7 مرتين. تبقى النغمة الأساسية C في الباص. أي نغمة تصعد إلى الأعلى؟</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 ضيّق</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ C7 واسع</button>
          <p>تقفز الثالثة E أوكتافًا إلى الأعلى. والآن تقع السابعة الصغيرة تحت الثالثة. تُسمّى هذه النغمة B♭ في التدوين الدولي وB في التدوين الألماني.</p>
        </div>
        <h3>ما يمكنك الاستغناء عنه</h3>
        <p>يستغني كلا المثالين عن الخامسة G. فوق C، تكفي الثالثة الكبيرة والسابعة الصغيرة لتمييز C7. ارفع السابعة نصف نغمة لتحصل على Cmaj7. وأضِف التاسعة الكبيرة D لتصنع Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 بدون الخامسة</button>
        <h3>عندما يحسم نصف نغمة الفارق</h3>
        <p>يشترك التآلفان التاليان في النغمة الأساسية نفسها والثالثة الصغيرة والسابعة الصغيرة. تتبّع الخامسة G بين النغمات الأخرى. في المثال الثاني تهبط بمقدار نصف نغمة.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>تلك الخامسة الناقصة هي ما يجعل التآلف نصف الناقص مسموعًا بوضوح.</p>
        </div>
        <p>وللمزيد من التمرّن على maj9 و⁦7♭9⁩ و⁦7♯9⁩، جرّب المستوى 4 في «التآلفات (متزامنة)».</p>
      </div>`},{"id":"art-jazz-progressions","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 8h4m3 4h4m3 4h4M3 14h4m3 4h4m3 4h4M3 2h4m3 4h4m3 4h4\"/></svg>","badgeClass":"badge-sage","title":"سماع تتابعات الجاز","subtitle":"من ii–V–I إلى التتابعات الختامية (turnarounds) واستبدال الترايتون","tag":"هارمونية الجاز","render":() => `
      <div class="article-body">
        <h2>طريقان إلى دو الكبير</h2>
        <p class="article-lead">تتبّع صوت الباس. هل يبدأ على D أم على F؟ كلا التتابعين يمرّ عبر G7 ليعود إلى درجة القرار Cmaj7. تبدأ هذه الأمثلة فوراً، أما في التمرين فتسمع درجة القرار أولاً لتحديد الاتجاه.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>يُبنى Dm7 على الدرجة الثانية. ونسمّي التتابع ii7–V7–Imaj7 اختصاراً ii–V–I. تبقى نغمة F من Dm7 حاضرة في G7 ثم تهبط نصف درجة إلى E. في المثال الثاني يبدأ الباس على الدرجة الرابعة.</p>
        </div>
        <h3>في الصغير</h3>
        <p>فوق D تسمع الآن F وA♭ وC. الخامسة الناقصة A♭ تحوّل Dm7 إلى تآلف نصف ناقص (iiø7). قارنه مع Fm7 (iv7). هنا يستقرّ G7 على ثلاثي دو الصغير البسيط.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>التتابع الختامي (turnaround) يعيدك إلى البداية</h3>
        <p>استمع إلى التتابع مرتين متتاليتين. النهاية المفتوحة على G7 تجذبك مجدداً نحو Cmaj7. في المثال الثاني ترتفع ثالثة Am7 من C إلى C♯، فيتحول vi7 إلى مسيطرة ثانوية A7 (VI7) تقود إلى Dm7.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>استبدال الترايتون</h3>
        <p>استبدل G7 بـ D♭7 (⁦♭II7⁩). يفصل بين أساسيْهما G وD♭ بُعد ترايتون. ولا تزال نغمتا التوجيه في G7، وهما B وF، مسموعتين في الصوت. في D♭7 نكتب B بصيغة C♭، وتتبادل الثالثة والسابعة أدوارهما. يهبط الباس نصفي درجة من D مروراً بـ D♭ إلى C.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – D♭7 – Cmaj7</button>
      </div>`},{"id":"art-jazz-phrasing","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V6l10-2v12\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"16\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"صياغة الجاز والسوينغ","subtitle":"نغمات الكورد، الاقتراب الكروماتي، التسنكُب، والثمانيات المستقيمة مقابل السوينغ","tag":"الجاز واللحن","render":() => `
      <div class="article-body">
        <h2>نغمات الكورد والنغمات الهدف</h2>
        <p class="article-lead">نادرًا ما يتجول اللحن الجازي عشوائيًا في السلم، بل يتجه نحو نقاط ارتكاز واضحة في الهارموني — خصوصًا الثالثة والسابعة. عندما يستقر موتيف فوق Cmaj7 على السابعة الكبيرة B، تسمع فورًا اللون الجازي المميز.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ موتيف فوق Cmaj7 (النغمة الهدف B)</button>
          <p>ثبّت سمعك على النغمة الأولى أولًا، ثم لاحظ على أي نغمة من الكورد تستقر العبارة.</p>
        </div>
        <h3>نغمات الاقتراب الكروماتي والتسنكُب</h3>
        <p>للوصول إلى النغمة الهدف بجاذبية أكبر، يُوضع قبلها غالبًا نصف بُعد خارج السلم — مثل F♯ قبل G أو E♭ قبل E. وفي الوقت نفسه تميل عبارات الجاز إلى إبراز الأجزاء الضعيفة وربطها عبر النبضة التالية، مما يمنح اللحن اندفاعًا إيقاعيًا.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ التسنكُب والاقتراب الكروماتي</button>
        <h3>الصياغة فوق ii–V–I</h3>
        <p>عبر التتابع Dm7 – G7 – Cmaj7 تتصل النغمات الدليلية بنصف بُعد: تنزل F (سابعة G7) مباشرة إلى E (ثالثة Cmaj7). متابعة تغيّر الكوردات أثناء الإملاء تجعل التقاط النغمات الهدف أسهل بكثير.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ عبارة مستقيمة فوق ii–V–I</button>
        <h3>الثمانيات المستقيمة مقابل السوينغ — تدوين واحد وأداء مختلف</h3>
        <p>في تدوين الجاز تُكتب ثمانيات السوينغ غالبًا كثُمانيات مستقيمة عادية، بينما يظهر إحساس طويل–قصير عند العزف داخل النبضة نفسها. أما السكتات والروابط وفواصل الموازير والمرافقة الهارمونية فتبقى ثابتة إيقاعيًا.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ العبارة نفسها: مستقيمة</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ العبارة نفسها: سوينغ</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ لحن السوينغ وحده</button>
          <p><strong>ملاحظة عملية:</strong> النسبة 2:1 المستخدمة هنا (مثل ثلاثية من سوداء وذات سن) هي صيغة تدريبية مبسّطة لتدريب الأذن. في موسيقى الجاز الحية ليس السوينغ قالبًا جامدًا؛ إذ يختلف باختلاف السرعة والأسلوب والتعبير. وفي الإملاء تكتب الثمانيات نفسها في الحالتين.</p>
        </div>
      </div>`},{"id":"art-enharmonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.5 5v14M9.5 4v14M3 10l9-2M3 15.5l9-2\"/><path d=\"M16 3.5V19c3-1.6 5-3.6 5-5.7 0-2.6-3.2-2.9-5-.6\"/></svg>","badgeClass":"badge-lilac","title":"الترادف الإنهارموني: هل F♯‎ هي نفسها G♭‎؟","subtitle":"مفتاح واحد واسمان: لماذا تكشف الكتابة إلى أين تتجه النغمة","tag":"الهارموني والتدوين","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">الهارموني والتدوين</span>
        <h2>مفتاح واحد واسمان</h2>
        <p class="article-lead">
          بين F وG على البيانو مفتاح أسود واحد فقط. يُسمّى أحياناً F♯‎ وأحياناً G♭‎. النغمات التي تبدو متطابقة في السمع لكنها تُكتب بشكل مختلف تُسمّى <strong>مترادفات إنهارمونية</strong>. أما استبدال أحد الاسمين بالآخر فيُسمّى <strong>التبديل الإنهارموني</strong>.
        </p>

        <h3>هذه النغمات تتشارك مفتاحاً واحداً</h3>
        <ul class="article-steps-list">
          <li><strong>المفاتيح السوداء:</strong> C♯‎ = D♭‎, D♯‎ = E♭‎, F♯‎ = G♭‎, G♯‎ = A♭‎, A♯‎ = B♭‎. وفي الألمانية تُسمّى B♭‎ ببساطة B.</li>
          <li><strong>المفاتيح البيضاء:</strong> E♯‎ = F, F♭‎ = E, B♯‎ = C, C♭‎ = B. إذن يمكن للمفاتيح البيضاء أيضاً أن تحمل علامة تحويل.</li>
          <li><strong>العلامات المزدوجة:</strong> F مع دييز مزدوج هي نفسها G، وB مع بيمول مزدوج هي نفسها A.</li>
        </ul>

        <h3>لماذا لا يكفي اسم واحد</h3>
        <p>
          تستخدم السلالم الكبيرة والصغيرة كل حرف مرة واحدة بالضبط. لذلك يُكتب سلم D الكبير هكذا: D – E – <strong>F♯‎</strong> – G – A – B – C♯‎. ولو كتبنا G♭‎ لكان في السلم نغمتا G مختلفتان ولا توجد F إطلاقاً. وفي D♭‎ الكبير يحدث العكس: D♭‎ – E♭‎ – F – <strong>G♭‎</strong> – A♭‎ – B♭‎ – C. هنا تُخلّ F♯‎ بالترتيب.
        </p>
        <p>
          ينطبق الأمر نفسه على التآلفات. تُبنى التآلفات الثلاثية من ثالثات، أي بأخذ حرف وترك الذي يليه. يُكتب C الصغير هكذا: C – E♭‎ – G. أما C – D♯‎ – G فيبدو مطابقاً في السمع على البيانو، لكنه لم يعد يشبه تآلفاً ثلاثياً.
        </p>

        <h3>الكتابة تُظهر الاتجاه</h3>
        <p>
          يشير الدييز غالباً إلى الأعلى والبيمول غالباً إلى الأسفل: تميل G♯‎ إلى A، وتميل A♭‎ إلى G. استمع أولاً إلى المفتاح وحده، ثم في سياقين مختلفين.
        </p>
        <div class="article-highlight-box">
          <h4>اختبار سمعي: G♯‎ أم A♭‎؟</h4>
          <p>يحتوي التآلف الأوسط في المرتين على المفتاح نفسه. في A الصغير هو ثالثة E7 ويصعد إلى A بوصفه النغمة الحساسة. وفي C الكبير هو ثالثة F الصغير ويهبط إلى G.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ النغمة وحدها</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ بوصفها G♯‎: Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ بوصفها A♭‎: C – Fm – C</button>
          </div>
        </div>
        <p>
          تتغيّر أسماء المسافات بالطريقة نفسها. F – A♭‎ هي <strong>ثالثة صغيرة</strong>، أما F – G♯‎ فهي <strong>ثانية زائدة</strong>. كلتاهما تضم ثلاثة أنصاف درجات. تقرّر الأذن بحسب السياق، ويثبّت التدوين هذا القرار.
        </p>

        <h3>ترايتون واحد ووجهتان</h3>
        <p>
          يصبح الأمر مشوّقاً جداً مع الترايتون. المفتاحان B وF جزء من G7، وإذا كُتبا C♭‎ وF فهما أيضاً جزء من D♭‎7. يتشارك التآلفان نواتهما الأشد توتراً، ومع ذلك ينحلّان إلى سلّمين مختلفين تماماً.
        </p>
        <div class="article-highlight-box">
          <h4>اختبار سمعي: التوتر نفسه وحلّان</h4>
          <p>B – F خامسة ناقصة تنغلق نحو C – E. وC♭‎ – F رابعة زائدة تنفتح نحو B♭‎ – G♭‎.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ الترايتون وحده</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ G7 → C</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ D♭‎7 → G♭‎</button>
          </div>
        </div>
        <p>
          يستغل المؤلفون هذا الالتباس للانتقال المفاجئ إلى سلالم بعيدة. يُسمّى ذلك <strong>التحويل الإنهارموني</strong>. وفي الجاز كثيراً ما يُستبدل G7 مباشرةً بـ D♭‎7، ويُعرف ذلك باسم <strong>استبدال الترايتون</strong>.
        </p>

        <h3>للسلالم أيضاً توائم</h3>
        <p>
          يستخدم F♯‎ الكبير ‎(6 ♯)‎ وG♭‎ الكبير ‎(6 ♭)‎ المفاتيح نفسها ويلتقيان في أسفل دائرة الخامسات. وفي الأزواج الأخرى تفوز عادةً الكتابة ذات العلامات الأقل: D♭‎ الكبير ‎(5 ♭)‎ بدلاً من C♯‎ الكبير ‎(7 ♯)‎، وB الكبير ‎(5 ♯)‎ بدلاً من C♭‎ الكبير ‎(7 ♭)‎.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">إلى دائرة الخامسات →</button>
        </div>

        <h3>هل تتطابق في السمع دائماً حقاً؟</h3>
        <p>
          على البيانو ولوحات المفاتيح نعم، لأن التعديل المتساوي يجعل كل أنصاف الدرجات بالحجم نفسه. أما في الضبط النقي فلا: اصعد من C ثالثتين كبيرتين نقيتين فتصل إلى G♯‎. وتقع A♭‎ تحت C العليا بثالثة كبيرة نقية، وهي أعلى بنحو 41 سنت، أي ما يقارب نصف نصف الدرجة.
        </p>
        <div class="article-highlight-box">
          <h4>اختبار سمعي: G♯‎ النقية مقابل A♭‎ النقية</h4>
          <p>قارن أولاً بين النغمتين منفردتين. معاً تتصادمان بوضوح.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ G♯‎ النقية</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ A♭‎ النقية</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ الاثنتان معاً</button>
          </div>
        </div>
        <p>
          لهذا كانت لبعض آلات الأرغن والهاربسيكورد في عصر النهضة والباروك مفاتيح سوداء مقسومة. وما زال المغنون وعازفو الآلات الوترية القوسية يكيّفون طبقة الصوت مع السياق حتى اليوم. وفي الألحان كثيراً ما تقترب نغمة حساسة مثل G♯‎ أكثر من هدفها فتصبح أعلى من A♭‎.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">إلى المقال عن الضبط →</button>
        </div>

        <h3>كيف تجد الكتابة الصحيحة</h3>
        <ul class="article-steps-list">
          <li><strong>تحقّق من السلم:</strong> إذا كانت النغمة من السلم فاستخدم علامة السلم نفسه.</li>
          <li><strong>تحقّق من التآلف:</strong> اكتب التآلفات الثلاثية وتآلفات السابعة بحيث تتراكب من ثالثات.</li>
          <li><strong>تحقّق من الاتجاه:</strong> تُكتب نغمات العبور الكروماتية عادةً بعلامة ♯‎ صعوداً ‎(F – F♯‎ – G)‎ وبعلامة ♭‎ هبوطاً ‎(G – G♭‎ – F)‎.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">شاهد علامات التحويل على المدرج →</button>
        </div>
      </div>
    `},{"id":"art-check-tabs","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 5h18M3 10h18M3 15h6M3 20h6\"/><path d=\"m12.5 17.5 3 3 5.5-6\"/></svg>","badgeClass":"badge-peach","title":"هل هذا التابلاتشر صحيح؟","subtitle":"خمس خطوات لتتحقق بأذنك من صحة الأرقام","tag":"تطبيق","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">تطبيق</span>
        <h2>هل هذا التابلاتشر صحيح؟</h2>
        <p class="article-lead">كثيرًا ما يكتب المعجبون التابلاتشر المنشور على الإنترنت اعتمادًا على السمع. بعضه دقيق جدًا، وفي بعضه أرقام خاطئة. بخمس خطوات تعرف هل يمكنك الوثوق به.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>مثالنا</h4>
          <p>هكذا كُتب اللحن في التابلاتشر. عند عزفه يختلف الصوت في موضع واحد. هل تجده قبل أن تكمل القراءة؟</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">المكتوب</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">المعزوف</span></button>
          </div>
        </div>

        <h3>1. تحقق من الدوزان والكابو</h3>
        <p>انظر أولًا إلى بداية التابلاتشر. هناك يُكتب عادةً الدوزان وحاجز الكابو. إذا كان <strong>كل شيء أعلى أو أخفض بالمقدار نفسه</strong>، فالأرقام صحيحة على الأرجح، وما ينقص هو الكابو أو الدوزان فقط.</p>
        <div class="article-highlight-box tab-example">
          <h4>المسكات نفسها، مع الكابو وبدونه</h4>
          <p>مع الكابو عند الحاجز 2 يرنّ اللحن كله أعلى ببُعد كامل.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">بدون كابو</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">الكابو عند الحاجز 2</span></button>
          </div>
        </div>

        <h3>2. قارن النغمة الأولى</h3>
        <p>اعزف النغمة الأولى فقط وغنّها. ثم استمع إلى بداية التسجيل. هل هي النغمة نفسها؟ لا فائدة من فحص الباقي إلا إذا كانت البداية صحيحة.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">النغمة الأولى</span></button>
        </div>

        <h3>3. تابع اللحن</h3>
        <p>دندن اللحن ومرّر إصبعك على التابلاتشر. إذا انتقل إصبعك إلى وتر أحدّ أو حاجز أعلى، فاللحن يصعد عادةً. انتبه عند تغيير الوتر: الحاجز 5 على وتر A يعطي صوت وتر D المفتوح نفسه.</p>

        <h3>4. انقر الإيقاع</h3>
        <p>كثير من التابلاتشر على الإنترنت يخلو من الإيقاع. انقره مع التسجيل وانطق الأرقام. هكذا تلاحظ أي النغمات قصيرة.</p>
        <div class="article-highlight-box tab-example">
          <h4>الأرقام نفسها، إيقاع مختلف</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">لحننا</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">إيقاع مختلف</span></button>
          </div>
        </div>

        <h3>5. افحص المواضع المشكوك فيها واحدًا واحدًا</h3>
        <p>إذا بدا شيء غير صحيح، فاعزف تلك النغمة والتي قبلها فقط. ثم جرّب حاجزًا أعلى وحاجزًا أخفض. غالبًا ما يكون الفرق حاجزًا واحدًا أو الوتر المجاور.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>الحل</h4>
          <p>النغمة الثالثة كانت خاطئة: كُتب في التابلاتشر الحاجز 2 على وتر A، بينما يُعزف الحاجز 3.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">المكتوب</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">المعزوف</span></button>
          </div>
        </div>

        <h3>قد يختلف موضع أصابعك أيضًا</h3>
        <p>كثيرًا ما توجد النغمة نفسها في أكثر من موضع. إذا عزف شخص في مقطع مصوّر في موضع غير المكتوب، فقد يكون كلاهما صحيحًا. المهم هو ما تسمعه.</p>

        <div class="article-highlight-box">
          <h4>التابلاتشر أقدم مما تظن</h4>
          <p>كان عازفو العود الأوروبي (اللوت) يكتبون بالتابلاتشر قبل أكثر من 500 عام. في عام 1507 صدرت في البندقية أول كتب مطبوعة لهذه الآلة، وهي لفرانشيسكو سبيناتشينو. في إيطاليا كان الوتر الأحدّ يُكتب آنذاك غالبًا <strong>في الأسفل</strong>. وفي فرنسا استُخدمت <strong>الحروف</strong> بدل الأرقام: a للوتر المفتوح، وb للحاجز 1. أما الإسباني لويس دي ميلان فكتب الأرقام عام 1536 ووضع الوتر الأحدّ في الأعلى، كما هو اليوم.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">النظرية: التابلاتشر →</button>
        </div>
      </div>
    `},{"id":"art-piano-comping","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M9 13v7M15 13v7\"/><path d=\"M7.5 4v9h3V4M13.5 4v9h3V4\"/></svg>","badgeClass":"badge-sage","title":"البيانو: من ورقة التآلفات إلى الأغنية","subtitle":"لماذا لا يبدو الباص باليسرى والتآلف باليمنى كالأغنية بعد","tag":"تطبيق على البيانو","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">تطبيق عملي</span>
        <h2>من ورقة التآلفات إلى الأغنية</h2>
        <p class="article-lead">أنت تعرف التآلفات. تعزف الباص باليسرى والتآلف الثلاثي باليمنى، ومع ذلك لا يبدو العزف كالأغنية. المشكلة ليست في وضع أصابعك. فمعظم ما تسمعه في التسجيل غير مكتوب على ورقة التآلفات.</p>
        <p>ما ينقص هو مسار الباص، وتوزيع النغمات، والإيقاع، والجمل القصيرة، وبناء الأغنية. هنا تُضاف واحدًا تلو الآخر، طبقة فوق طبقة، ودائمًا على التآلفات الأربعة نفسها.</p>
        <div class="article-highlight-box comping-example">
          <h4>في المرتين تقول الورقة ⁦C, G, Am, F⁩</h4>
          <p>استمع أولًا إلى النسختين. في الرسم يمثّل كل سطر مفتاحًا واحدًا، من الحاد إلى الغليظ، وتُظهر المربعات متى يصدر الصوت. المس تآلفًا لتسمع مازورته وحدها.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">كما في الورقة</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">كما في الأغنية</span></button>
          </div>
        </div>
        <h3>1. استمع أولًا: من يعزف ماذا؟</h3>
        <p>في التسجيل تعزف عادةً فرقة كاملة، أما أنت فلديك يدان. لذلك لا تقلّد كل شيء، بل انقل الأهم.</p>
        <ul class="article-steps-list">
          <li><strong>الباص والطبل الجهير</strong> يصبحان يدك اليسرى.</li>
          <li><strong>السنير أو التصفيق</strong> يصبحان نبرات في اليمنى، غالبًا على 2 و4.</li>
          <li><strong>الهاي-هات أو الغيتار</strong> يصبحان نغمات خافتة بين النبضات، وغالبًا بالإبهام.</li>
          <li><strong>الوتريات والخلفيات الممتدة</strong> تصبح نغمات طويلة ودواسة.</li>
          <li><strong>الريف الذي يعرفه الجميع</strong> يأتي في الأعلى في اليد اليمنى.</li>
          <li><strong>الغناء</strong> لا تعزفه. بل تترك له مساحة.</li>
        </ul>
        <p>استمع إلى اللازمة ثلاث مرات: مرة إلى الباص وحده، ومرة إلى الطبول وحدها، ومرة إلى ما قد تدندنه. اختر من ذلك <strong>خط باص واحدًا وإيقاعًا واحدًا وعلامة مميّزة واحدة</strong>. ونادرًا ما تحتاج إلى أكثر.</p>
        <h3>2. اليسرى: الباص ذاهب إلى مكان ما</h3>
        <p>إذا وضعت النغمة الأساسية وحدها على النبضة 1، حصلت على أربعة تآلفات منفصلة. أما في الأغنية فيعزف الباص خطًا يربط بينها. ولذلك ثلاث طرق:</p>
        <ul class="article-steps-list">
          <li><strong>خذ إيقاع الطبل الجهير.</strong> من أكثرها شيوعًا 1، ثم «2 و»، ثم 3.</li>
          <li><strong>امشِ خطوة خطوة بدل القفز.</strong> ضع B (سي) في الباص تحت تآلف G، فيسير الخط ⁦C, B, A⁩. ويُكتب ذلك على الورقة ⁦G/B⁩.</li>
          <li><strong>اعزف نغمة رابطة قبل التغيير مباشرة.</strong> هنا تقود G من A إلى F، ثم لاحقًا من F رجوعًا إلى C.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>من النغمة الأساسية إلى الخط</h4>
          <p>تبقى اليمنى كما هي. اليسرى وحدها تتغيّر.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">النغمات الأساسية فقط</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">خط الباص</span></button>
          </div>
        </div>
        <h3>3. اليمنى: لون بدل التآلف الثلاثي</h3>
        <p>في أغاني البوب تسمع التآلف الثلاثي المجرّد أقل مما توحي به الورقة. ثلاثة أشياء تصنع الفرق:</p>
        <ul class="article-steps-list">
          <li><strong>نغمة تبقى في مكانها.</strong> هنا تناسب G التآلفات الأربعة كلها. فيصبح Am هو Am7، ويبدو F من دون ثالثته A مفتوحًا وواسعًا (⁦Fsus2⁩).</li>
          <li><strong>تُحذف النغمات المكرّرة.</strong> إذا كانت B في الباص، فلا حاجة إلى تكرارها في اليمنى.</li>
          <li><strong>النغمة العليا هي الأهم.</strong> تُسمع كلحن صغير، وهو هنا ⁦C, D, C, C⁩. إذا تصادمت مع الغناء، فابحث عن وضع آخر.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>تآلف ثلاثي أم صوت مفتوح؟</h4>
          <p>خط الباص نفسه. وفي اليمنى لا يتحرّك إلا ما يجب أن يتحرّك.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">تآلفات ثلاثية</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">صوت مفتوح</span></button>
          </div>
        </div>
        <h3>4. اليدان تعزفان غروفًا واحدًا</h3>
        <p>هنا تظهر الصعوبة الكبرى غالبًا. يتدرّب كثيرون على اليمنى واليسرى منفصلتين ثم يجمعونهما. لكن الغروف لا ينشأ إلا <strong>بين</strong> اليدين. لذلك قسّم يدك اليمنى: النغمات العليا على النبضات، والإبهام يعزف بخفوت بينها. ومع الباص تحصل على نغمات متواصلة من ذوات السن، كما في الهاي-هات.</p>
        <p>انقره أولًا على الطاولة وقل: «معًا، إبهام، أعلى، معًا، معًا، إبهام، أعلى، إبهام». ولا تنتقل إلى المفاتيح إلا حين يجري ذلك بسلاسة.</p>
        <div class="article-highlight-box comping-example">
          <h4>ممتد أم بالغروف؟</h4>
          <p>النغمات نفسها، لكنها موزّعة بشكل مختلف على المازورة.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">تآلفات ممتدة</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">مع الغروف</span></button>
          </div>
        </div>
        <h3>5. التآلف يصل أبكر مما تظن</h3>
        <p>في كثير من أغاني البوب لا يتغيّر التآلف على 1، بل قبلها على «4 و». ومع ذلك يأتي الباص على 1. هذه الإزاحة الصغيرة تدفع الموسيقى إلى الأمام، ومن دونها قد تبدو الأغنية جامدة. في الرسم يدل الإطار المتقطّع على نغمة ما زالت ممتدة من المازورة السابقة.</p>
        <div class="article-highlight-box comping-example">
          <h4>على 1 أم أبكر؟</h4>
          <p>انتبه إلى الانتقال بين المازورتين. تدرّب على التغيير المبكّر في موضع واحد أولًا، مثلًا قبل F.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">التغيير على 1</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">تغيير مبكّر</span></button>
          </div>
        </div>
        <h3>6. اعزف في الفراغات</h3>
        <p>حين لا يغنّي أحد، يمكن للبيانو أن يجيب. تكفي ثلاث إلى خمس نغمات، والأخيرة تقود إلى التآلف التالي. في دو الكبير تناسب <strong>⁦C, D, E, G, A⁩</strong> التآلفات الأربعة كلها. وإن كان للأغنية ريف معروف، فاعزفه بدل جملة من عندك. فهو يكشف اسم الأغنية أسرع من أي تآلف جميل.</p>
        <div class="article-highlight-box comping-example">
          <h4>المازورة الرابعة تجيب</h4>
          <p>يُظهر الرسم المازورة التي فيها الجملة القصيرة.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">من دون جملة</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">مع جملة</span></button>
          </div>
        </div>
        <h3>7. المقطع واللازمة ليسا سواء</h3>
        <p>كثيرًا ما تتكرّر التآلفات القليلة نفسها طوال الأغنية. ومع ذلك تتطوّر الأغنية بفضل أربعة أمور: عدد النغمات، وارتفاعها، وقوة الصوت، وحركة الباص.</p>
        <ul class="article-steps-list">
          <li><strong>المقدمة:</strong> الريف، أو النغمات العليا وحدها.</li>
          <li><strong>المقطع:</strong> باص طويل، ونغمات قليلة، ومساحة واسعة للكلمات.</li>
          <li><strong>قبل اللازمة:</strong> يدخل الغروف ويعلو. أو تترك نبضة واحدة من الصمت.</li>
          <li><strong>اللازمة:</strong> أوكتافات في اليسرى (أو نغمات باص مفردة إن كانت يدك صغيرة)، وتآلفات ممتلئة في اليمنى، ونبرات على 2 و4.</li>
          <li><strong>المقطع الأخير أو الجسر:</strong> لا شيء تقريبًا مرة أخرى. وهكذا يكون للّازمة الأخيرة أثرها.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>أربع موازير للمقطع وأربع للّازمة</h4>
          <p>للجزأين التآلفات نفسها والسرعة نفسها.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">المقطع ثم اللازمة</span></button>
          </div>
        </div>
        <h3>8. من أي نوع أغنيتك؟</h3>
        <p>ليست كل أغنية تتأرجح بذوات السن. احتفظ بخط الباص وبالوضع، وغيّر الإيقاع فقط. الأغاني المذكورة تمثّل أسلوبًا في العزف. أما الأمثلة فهي أنماط صغيرة من عندنا.</p>
        <div class="article-highlight-box comping-example">
          <h4>ذوات السنّين مفكّكة</h4>
          <p>تسمع انسيابًا منتظمًا، كما في «Someone Like You» لأديل. تتنقّل اليمنى بين أسفل، أعلى، وسط، أعلى فوق باص طويل. وتقع النبرة على أول نغمة فقط من كل أربع.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">ذوات السنّين مفكّكة</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>ثلاث، ثلاث، اثنتان</h4>
          <p>تسمع نمطًا دائريًا يشدّ عكس النبضة، كما في «Clocks» لفرقة Coldplay. قسّم ثماني نغمات من ذوات السن إلى ⁦3 + 3 + 2⁩ وشدّد على النغمة العليا في كل مرة. وتواصل قدمك نقر علامات سوداء منتظمة.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">ثلاث، ثلاث، اثنتان</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>بالاد بميزان ⁦6/8⁩</h4>
          <p>يمكنك أن تعدّ «⁦1 2 3 4 5 6⁩» وتتمايل على 1 و4، كما في «Hallelujah» لليونارد كوهين. يأتي الباص على 1 و4، وتصعد اليمنى في التآلف ثم تهبط.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">بالاد بميزان ⁦6/8⁩</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>أغنية غيتار</h4>
          <p>في الأصل يعزف الغيتار أساسًا. انقل نمط ضرباته بدل أن تمدّ التآلفات. من أكثر الأنماط شيوعًا «أسفل، أسفل أعلى، أعلى أسفل أعلى»: اليمنى على 1، 2، «2 و»، «3 و»، 4، «4 و». ولا ضربة على 3، لذلك تدخل اليسرى هناك.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">أغنية غيتار</span></button>
          </div>
        </div>
        <h3>كيف تبدأ بأغنية جديدة</h3>
        <ol class="article-steps-list">
          <li><strong>الاستماع:</strong> اللازمة ثلاث مرات كما سبق. دوّن على الورقة أين يعزف الباص، وهل يتغيّر التآلف على 1 أم قبلها.</li>
          <li><strong>الباص:</strong> اعزف خط الباص وحده ودندن اللحن معه.</li>
          <li><strong>الوضع:</strong> ابحث عن النغمة التي يمكن أن تبقى في مكانها، واكتب النغمات العليا.</li>
          <li><strong>الغروف:</strong> كرّره على تآلفين فقط، ببطء، حتى تستطيع الكلام أثناء العزف.</li>
          <li><strong>الأغنية:</strong> اعزفها كاملة دون توقّف. ثم خفّف المقطع، وأضف الريف والجمل القصيرة في النهاية.</li>
        </ol>
        <h3>حين تتعثّر</h3>
        <ul class="article-steps-list">
          <li><strong>كثير دفعة واحدة:</strong> احذف الطبقات بهذا الترتيب: الجمل القصيرة، ثم التغيير المبكّر، ثم الإبهام. ويبقى الباص.</li>
          <li><strong>يتعثّر الغروف عند التغيير:</strong> تدرّب على نقطة الوصل فقط، أي آخر نبضة في المازورة وأول نبضة في التالية.</li>
          <li><strong>يبدو العزف جامدًا:</strong> راجع قوة الصوت. الباص والنغمات العليا تحمل الصوت، والإبهام يكاد لا يُسمع.</li>
          <li><strong>يبدو العزف عكرًا:</strong> ارفع الدواسة مع كل نغمة باص جديدة واضغطها من جديد بعدها مباشرة. وفي المنطقة الغليظة اعزف باليسرى نغمات مفردة أو خامسات أو أوكتافات بدل التآلفات الثلاثية المتقاربة.</li>
          <li><strong>ينهار كل شيء حين تغنّي:</strong> ارجع طبقة إلى الوراء حتى يسير الاثنان معًا.</li>
          <li><strong>لا أحد يغنّي:</strong> اعزف اللحن في الأعلى باليمنى، وتحته نغمة أو نغمتان من التآلف على النبضات. وتتولّى اليسرى النغمات التي بينها.</li>
          <li><strong>ما زال يبدو خاطئًا:</strong> ثق بأذنك أكثر من الورقة. فأوراق التآلفات على الإنترنت كثيرًا ما تُسقط نغمات الباص والتغييرات السريعة.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">الأداة: مرجع البيانو →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">النظرية: الغناء والعزف معًا →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">مقال: ظاهرة التآلفات الأربعة →</button>
        </div>
      </div>
    `},{"id":"art-earworms","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12a9 9 0 1 1-2.6-6.4\"/><polyline points=\"18.4 2.6 18.4 5.6 15.4 5.6\"/><circle cx=\"10.2\" cy=\"14.8\" r=\"2\"/><path d=\"M12.2 14.8V8.4l3.6 1.2\"/></svg>","badgeClass":"badge-lilac","title":"لماذا يعلق لحن في أذهاننا؟","subtitle":"كيف تجعل الإعادة والتوقّع والذاكرة الموسيقية لحنًا يدور في ذهنك بلا توقّف","tag":"الاستماع والذاكرة","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">الاستماع والذاكرة</span>
        <h2>حلقة متكررة يبنيها دماغك بنفسه</h2>
        <p class="article-lead">
          تسمع عابرًا بضع موازير من أغنية، وبعد ساعات ما يزال السطر نفسه يدور في ذهنك. يسمّي علم نفس الموسيقى هذه الظاهرة <strong>التخيّل الموسيقي اللاإرادي</strong>، وفي الحياة اليومية نقول إن <strong>اللحن علق في الرأس</strong>. بقاء اللحن بهذا الشكل ليس خللًا، بل هو تفاعل دقيق بين <strong>الإعادة</strong> و<strong>التوقّع</strong> و<strong>الذاكرة الموسيقية</strong>.
        </p>

        <h3>1. الإعادة: لماذا يحبّ دماغك الأنماط؟</h3>
        <p>
          نادرًا ما يعلق في ذهنك عمل كامل؛ بل يكون في الغالب مقطعًا قصيرًا – لازمة أو جملة صغيرة من مازورتين إلى أربع موازير. هذه القطع المدمجة تسعها الذاكرة العاملة بسهولة وتعيد تشغيلها من دون جهد:
        </p>
        <ul class="article-steps-list">
          <li><strong>خط قصير سهل الغناء:</strong> الألحان التي تلتصق بالذهن تتحرك غالبًا بمسافات صغيرة يسهل غناؤها (ثوانٍ وثوالث). فتتبعها أذنك بسلاسة كما تتبع جملة منطوقة.</li>
          <li><strong>خطّاف واحد مميّز:</strong> الخط السلس أكثر من اللازم يملّ سريعًا، وكثير القفزات يصعب حفظه. يرسخ اللحن بقوة حين يجمع بين خط هادئ متدرّج و<em>قفزة واحدة</em> لافتة أو إزاحة إيقاعية خفيفة.</li>
          <li><strong>إعادة مع التفاتة لطيفة:</strong> عندما يعود الدافع اللحني نفسه مباشرة – مزاحًا قليلًا أو منتهيًا على نغمة جديدة – يبدو مألوفًا فورًا ويبقى حيويًا في الوقت نفسه.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>استمع وقارن: أيّهما يعلق أسرع؟</h4>
          <p>يشترك المثالان في المقام نفسه والسرعة نفسها. الأول يعتمد على دافع متكرّر مع قفزة صاعدة واضحة؛ والثاني يتجوّل بقفزات واسعة من دون إعادة:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ حلقة جذّابة (دافع + خطّاف)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ مقابل: من دون إعادة</button>
          </div>
        </div>

        <h3>2. التوقّع: جاذبية الحلقة المفتوحة</h3>
        <p>
          لا يستمع دماغك للموسيقى باستسلام أبدًا، بل يتوقّع دائمًا الخطوة التالية. ينتظر النبضة القادمة، والدرجة التالية في السلم، وقبل كل شيء الحلّ الهارموني العائد إلى نغمة الاستقرار (<strong>درجة القرار</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>الناقص يبقى حاضرًا:</strong> إذا توقّفت جملة مألوفة على درجة متوترة – مثل المسيطرة أو النغمة الحساسة – تفتقد الأذن نقطة الاستقرار. وبشكل قريب من <strong>تأثير زيجارنيك</strong> للمهام غير المكتملة، يُبقي الدماغ الأفكار الموسيقية المفتوحة أكثر حضورًا من المنتهية تمامًا.</li>
          <li><strong>مصمّمة للعودة إلى البداية:</strong> كثير من لازمات البوب وتتابعات التآلفات الأربعة لا تستقر في نهايتها على قرار هادئ، بل تدفع الهارموني والإيقاع مباشرة نحو المازورة الأولى – حلقة معدّة لتدور بلا توقّف.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>اشعر بالشدّ: مفتوحة أم مستقرّة؟</h4>
          <p>استمع أولًا إلى النسخة المفتوحة: تتوقف على النغمة الحساسة <strong>B</strong> فوق المسيطرة، فيكاد ذهنك يكمّل نغمة <strong>C</strong> الناقصة من تلقاء نفسه. ثم استمع إلى الجملة نفسها وهي تصل إلى الاستقرار:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ نهاية مفتوحة (تشدّ للأمام)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ نهاية مغلقة (تستقر بهدوء)</button>
          </div>
        </div>

        <h3>3. الذاكرة الموسيقية: حلقة الاستماع الداخلية</h3>
        <p>
          قدرتك على سماع لحن داخل رأسك من دون سمّاعات تعود إلى <strong>الحلقة الفونولوجية</strong> في الذاكرة العاملة. إنها المفكرة الذهنية القصيرة نفسها التي تحفظ بها رقم هاتف عبر تكراره صامتًا – لكنها تحفظ هنا طبقة الصوت ولونه وإيقاعه.
        </p>
        <p>
          وفي هذه الحلقة يعمل السمع والحركة معًا: فمجرد الغناء الصامت في الذهن ينشّط المناطق الحركية للصوت والتنفس والنبض. وحين يرسخ لحن في الذاكرة طويلة المدى، يطفو بسهولة كلما خفّ انشغال انتباهك – عند تنظيف الأسنان أو المشي أو الاستحمام أو قبيل النوم.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>محفّزات يومية شائعة</h5>
            <p>كلمة عابرة من كلمات الأغنية، أو إيقاع مشابه مثل وقع الخطوات أو إشارة السيارة، أو مكان مألوف، أو روتين هادئ حين يرتاح الذهن.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>ميزتك في تدريب الأذن</h5>
            <p>هذه الحلقة الداخلية نفسها هي ما يتيح <strong>السمع الداخلي</strong> للمسافات والدرجات والألحان. أن يعلق لحن في ذهنك يعني أن ذاكرتك الموسيقية يقظة بالفعل.</p>
          </div>
        </div>

        <h3>4. استثمار اللحن العالق – والتخلّص منه</h3>
        <p>
          بدل الانزعاج من لحن عنيد، حوّله إلى تمرين استماع سريع: أيّ قفزة تصنع الخطّاف؟ هل تبقى الجملة معلّقة أم تهبط بهدوء إلى درجة القرار؟ غالبًا ما يكفي هذا الاستماع الفضولي لفكّ الحلقة.
        </p>
        <p>
          وإذا أصرّ اللحن على البقاء، فغالبًا ما تفيد أربع طرق بسيطة:
        </p>
        <ul class="article-steps-list">
          <li><strong>الاستماع حتى نهاية حقيقية:</strong> امنح دماغك الحلّ الذي ينتظره. سماع الأغنية وهي تُختتم بوضوح يغلق التوقّع المفتوح في كثير من الأحيان.</li>
          <li><strong>إشغال الذاكرة العاملة بمهمة أخرى:</strong> لغز كلمات قصير أو القراءة بصوت مسموع أو حساب ذهني بسيط يشغل الحلقة الداخلية نفسها ويزيح اللحن بلطف.</li>
          <li><strong>تشغيل لحن قصير ومختوم بوضوح:</strong> جملة بسيطة تنتهي بقفلة موسيقية واضحة يمكنها أن تحلّ محلّ المقطع العالق.</li>
          <li><strong>تجنّب طرده بالقوّة:</strong> إجبار نفسك على <em>عدم</em> التفكير في الأغنية يجعلك تتحقق باستمرار هل ما زالت هناك – فتعيد تشغيل الحلقة كل مرة.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">إلى مرجع اللحن ←</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">مقال: المغناطيسية الموسيقية ←</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">مقال: لماذا تعود أخطائي؟ ←</button>
        </div>
      </div>
    `},{"id":"art-major-mood","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-chords",{size:24}):"","badgeClass":"badge-lilac","title":"لماذا يبدو السلم الكبير حزينًا أحيانًا؟","subtitle":"أربعة تآلفات وثلاث نسخ. كيف تؤثر السرعة واللحن في إحساسك بالموسيقى؟","tag":"السلم الكبير والمشاعر","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">تجربة استماع</span>
        <h2>لقاء أم وداع؟</h2>
        <p class="article-lead">شخصان يلوّح كل منهما للآخر على رصيف المحطة. هل القطار قادم أم مغادر؟ استمع إلى النسختين. أيّهما تناسب كل مشهد في رأيك؟</p>

        <div class="article-highlight-box">
          <h3>ما الذي يتغيّر في المرة الثانية؟</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · بنشاط</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · ببطء</button>
          </div>
        </div>

        <p>في النسختين تسمع <strong>⁦C⁩ كبير، ثم ⁦F⁩ كبير، ثم ⁦G⁩ كبير، ثم ⁦C⁩ كبير من جديد</strong>. حتى النغمات الأعلى تصعد بالطريقة نفسها. لكن في النسخة ⁦B⁩ يستغرق الانتقال إلى التآلف التالي ضعفين ونصف ضعف الوقت. غنِّ أعلى نغمة في كل تآلف مع الموسيقى. عند التآلف الثالث، هل تشعر بطول انتظارك للنغمة الأخيرة؟</p>

        <h3>ماذا تعني كلمة «كبير»؟</h3>
        <p>اعزف النغمات ⁦C⁩ و⁦E⁩ و⁦G⁩ معًا لتسمع تآلف ⁦C⁩ الكبير الثلاثي. تفصل بين ⁦C⁩ و⁦E⁩ مسافة ثالثة كبيرة صعودًا. منها تعرف أن التآلف كبير. أما إحساسك بالفرح أو الهدوء أو الشجن فيعتمد أيضًا على <strong>حركة النغمات</strong>.</p>

        <div class="article-highlight-box">
          <h3>تتبّع الآن أعلى نغمة</h3>
          <p>قارن بين النسختين ⁦B⁩ و⁦C⁩. كلتاهما بالسرعة البطيئة نفسها. دندن مع اللحن الأول ثم مع الثاني.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · صعودًا</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · هبوطًا</button>
          </div>
        </div>

        <p>في النسخة ⁦B⁩ يصعد الصوت الأعلى خطوة خطوة إلى درجة القرار <strong>⁦(G ‑ A ‑ B ‑ C)⁩</strong>. وفي النسخة ⁦C⁩ يهبط <strong>⁦(C ‑ A ‑ G ‑ E)⁩</strong>. تبقى الأصوات الأخرى كما هي. قد يبدو هبوط اللحن كأنه تنهيدة. وربما تسمع فيها شيئًا من الارتياح.</p>
        <p>جرّب بصوتك. قل «إلى اللقاء» مرتين، أولًا بسرعة مع رفع نبرة صوتك، ثم ببطء مع خفضها. ربما تشعر في المرة الثانية بشيء من حزن الوداع. يمكننا أن نسمع في اللحن أيضًا هذه النبرات المألوفة من كلامنا.</p>
        <h3>عودة إلى رصيف المحطة</h3>
        <p>استمع مجددًا إلى النسخة ⁦C⁩ وتخيّل أن الشخص الذي تنتظره ينزل أخيرًا من القطار. ثم استمع إلى النسخة نفسها وتخيّل القطار يبتعد. هل تغيّر انطباعك؟ القصة التي تتخيّلها تؤثر هي أيضًا في مشاعرك.</p>
        <p><strong>في المرة القادمة التي تسمع فيها أغنية،</strong> صِف أولًا الجو الذي توحي به. ثم انتبه إلى السرعة وغنِّ مع اللحن. بعد ذلك فقط تحقّق مما إذا كان التآلف الأخير كبيرًا أم صغيرًا. هكذا تميّز بين نوع التآلف وإحساسك، حتى لو كان الوداع على سلم كبير.</p>
      </div>
    `},{"id":"art-missing-fundamental","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"النغمة التي لا وجود لها","subtitle":"ماذا تسمع عندما يحذف ⁦Lauschebär⁩ أغلظ نغمة؟","tag":"الصوتيات النفسية","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">تجربة استماع</span>
        <h2>هل تستطيع أن تواصل الدندنة على النغمة نفسها؟</h2>
        <p class="article-lead">مزج ⁦Lauschebär⁩ خمس نغمات نقية في صوت واحد. في المرة الثانية يحذف أغلظها. استمع بمستوى صوت معتدل. يمكنك استخدام سماعات الرأس إن شئت.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>استمع أولًا ثم دندن</h3>
          <p>استمع إلى الصوت 1 ودندن بالنغمة التي تبقى في أذنك. شغّل الآن الصوت 2. هل تحتاج إلى رفع طبقة صوتك؟</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ الصوت 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ الصوت 2</button>
          </div>
        </div>

        <p>قد يبدو الصوت الثاني أرقّ أو أكثر إشراقًا، ومع ذلك تستطيع مواصلة الدندنة على الطبقة نفسها. في هذه الحالة، أهم ما تغيّر في أذنك هو <strong>لون الصوت</strong>. إذا سمعت نغمات حادّة منفصلة، فاستمع إلى النغمة الغليظة وحدها ثم أعد المقارنة.</p>

        <h3>أيّ نغمة غابت؟</h3>
        <p>تهتز أغلظ نغمة في الصوت 1 بمعدّل 220 مرة في الثانية. هذه هي <strong>النغمة الأساسية</strong>، وهي نغمة ⁦A⁩ بتردد 220 هرتز. وفوقها أربع <strong>نغمات توافقية</strong> بترددات 440 و660 و880 و1100 هرتز. في الصوت 2 يعزف ⁦Lauschebär⁩ هذه النغمات الأربع فقط.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>استمع إلى مكوّنات الصوت 2</h3>
          <p>استمع أولًا إلى النغمة الغائبة. ثم لاحظ كم تبدو النغمات التوافقية الأربع حادّة حين تسمع كلًّا منها على حدة. هل تسمع نغمة ⁦A⁩ الغليظة من جديد حين تجتمع النغمات الأربع؟</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ 220 هرتز وحدها</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ التوافقيات واحدة تلو الأخرى</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ التوافقيات معًا</button>
          </div>
        </div>

        <h3>من أين تأتي نغمة ⁦A⁩ الغليظة؟</h3>
        <p>تخيّل أربع عجلات على حافة كل منها نقطة حمراء. تبدأ النقاط كلها من الأعلى. ريثما تُتمّ العجلة الأولى دورتين، تُتمّ الأخريات ثلاث دورات وأربعًا وخمسًا بالضبط. ها هي النقاط كلها في الأعلى من جديد.</p>
        <p>ترددات النغمات التوافقية الأربع تساوي ضعف تردد النغمة الأساسية الغائبة وثلاثة أضعافه وأربعة أضعافه وخمسة أضعافه. يتكرر النمط الذي تشكّله معًا <strong>220 مرة في الثانية</strong>. تستطيع أذنك إدراك طبقة صوت ترددها 220 هرتز رغم أن التطبيق لا يولّد موجة جيبية بهذا التردد. هذه ظاهرة <strong>النغمة الأساسية الغائبة</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>هل تبقى نغمة ⁦A⁩ بهذا الغِلَظ؟</h3>
          <p>قارن الصوت 2 بالصوت 3. ما زال أقل تردد يصدره التطبيق 440 هرتز. تبيّن الأرقام تحت الخطوط الترددات بالهرتز. يشير الخط المتقطع إلى نغمة غائبة.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ الصوت 2 · أربع نغمات توافقية
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ الصوت 3 · 440 و880 هرتز فقط
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>احذف نغمتَي 660 و1100 هرتز، فتبقى عجلتان فقط. عندما تُتمّ إحداهما دورة واحدة، تُتمّ الأخرى دورتين. تعود النقطتان إلى الأعلى في نصف الوقت. الآن يتكرر النمط 440 مرة في الثانية. إذا كنت تسمع نغمة ⁦A⁩ الغليظة من قبل، فقد تسمع الآن قفزة <strong>بمقدار أوكتاف إلى الأعلى</strong>.</p>
        <h3>الباص من مكبّر صوت الهاتف</h3>
        <p>ربما لاحظت هذا مع مكبّر صوت صغير. بالكاد يُسمع منه أغلظ نغمات خط الباص، ومع ذلك يمكنك أن تدندن معه. غالبًا ما تكفي التوافقيات لتتبع حركة الباص.</p>
      </div>
    `},{"id":"art-song-intervals","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"لماذا لا أتعرّف على المسافات في الأغاني؟","subtitle":"اعثر على ثالثة كبيرة في لحن وغنِّ النغمة الناقصة.","tag":"المسافات في الأغاني","render":() => `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">تجربة استماع</span>
        <h2>أين القفزة؟</h2>
        <p class="article-lead">نغمتان ولحظة للتفكير، وها أنت تعرف الإجابة. أما في الأغنية فيكون اللحن قد سبقك بثلاث نغمات وأنت لا تزال تفكر. جرّب هذه الطرق لتجد الموضع من جديد.</p>

        <div class="article-highlight-box">
          <h3>المسافة وحدها ثم وسط اللحن</h3>
          <p>استمع إلى نغمتَي الفلوت ثم دندن بهما. من ⁦C⁩ صعودًا إلى ⁦E⁩ أربعة أنصاف أبعاد، أي <strong>ثالثة كبيرة</strong>. شغّل الآن اللحن بمصاحبة البيانو. ارفع إصبعًا حين تسمع الفلوت يقفز القفزة نفسها.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ ⁦C⁩ و⁦E⁩ فقط</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ فلوت مع بيانو</button>
          </div>
        </div>

        <h3>لماذا يصعب الأمر؟</h3>
        <p>في التمرين تعرف مسبقًا أيّ نغمتين ستقارن. في الأغنية عليك أولًا أن <strong>تتابع صوتًا واحدًا</strong> ثم <strong>تختار نغمتين متتاليتين</strong> فيه. إذا انتقلت من نغمة غليظة في البيانو إلى الفلوت فستسمع مسافة مختلفة تمامًا.</p>
        <p>للإيقاع دور أيضًا. في البداية كان لديك وقت لتدندن بنغمة ⁦C⁩. في اللحن تأتي ⁦E⁩ بعد ⁦C⁩ بربع ثانية فقط. نغمة ⁦E⁩ الطويلة أوضح بكثير. ابدأ منها.</p>

        <div class="article-highlight-box">
          <h3>من النغمة الطويلة ارجع نغمة واحدة</h3>
          <p>استمع إلى الفلوت من دون البيانو. غنِّ معه نغمة ⁦E⁩ الطويلة في الوسط. استمع مرة أخرى وأضف النغمة القصيرة التي تسبقها مباشرة.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ الفلوت وحده</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">E</span><span data-pitch="D">D</span><span class="target" data-pitch="C">C</span><span class="target" data-pitch="E">E</span><span data-pitch="F">F</span><span data-pitch="D">D</span><span data-pitch="C">C</span>
          </div>
          <p>يعزف الفلوت ⁦E ‑ D ‑ <strong>C ‑ E</strong> ‑ F ‑ D ‑ C⁩. المسافة بين النغمتين الثالثة والرابعة هي الثالثة الكبيرة التي تبحث عنها.</p>
        </div>

        <h3>هل تسمع النغمة التالية في خيالك؟</h3>
        <p>هذه المرة يتوقف الفلوت بعد ⁦C⁩. تخيّل النغمة التالية وغنِّها على المقطع «لا». ثم شغّل الجملة كاملة وغنِّ مع الفلوت بمصاحبة البيانو.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ حتى نغمة ⁦C⁩</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ تحقّق مع البيانو</button>
        </div>

        <h3>كيف تساعدك أغنية مألوفة؟</h3>
        <p>قد تساعدك بداية أغنية تعرفها على تمييز مسافة الثالثة. لكنك قد لا تتعرّف على القفزة إلا إذا تطابق الإيقاع والنغمات التالية أيضًا مع الأغنية. غنِّ نغمتي القفزة فقط. توقّف بعد الثانية. غنِّهما بسرعة ثم ببطء ثم غيّر نغمة البداية وغنِّهما من جديد.</p>

        <div class="article-highlight-box">
          <h3>اختبار سمعي بنغمة بداية جديدة</h3>
          <p>يبدأ اللحنان بنغمة ⁦G⁩ ثم ⁦F⁩. استمع إلى القفزة من <strong>النغمة الثانية إلى الثالثة</strong>. في أيّ لحن يصعد الفلوت ثالثة كبيرة من ⁦F⁩؟</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ اللحن ⁦A⁩</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ اللحن ⁦B⁩</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>إجابة الاختبار السمعي</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>اللحن ⁦B⁩.</strong> من ⁦F⁩ إلى ⁦A⁩ أربعة أنصاف أبعاد، تمامًا كما من ⁦C⁩ إلى ⁦E⁩. في اللحن ⁦A⁩ يصعد الفلوت من ⁦F⁩ إلى ⁦A♭⁩ ثلاثة أنصاف أبعاد فقط. هذه ثالثة صغيرة. غنِّ نغمة ⁦F⁩ في المثالين ولاحظ كم عليك أن تصعد بعدها.</p>
            </div>
          </details>
        </div>

        <h3>مع الأغنية التالية</h3>
        <p>ابحث عن نغمة طويلة في اللازمة. ارجع بضع ثوانٍ إلى الوراء. غنِّ فقط النغمة التي تسبقها مباشرة ثم النغمة الطويلة نفسها. كرّر النغمتين على المقطع «لا» من دون الكلمات. هكذا صنعت من الأغنية تمرينك الخاص على المسافات.</p>
      </div>
    `},{"id":"art-downbeat","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-rhythm",{size:24}):"","badgeClass":"badge-sage","title":"أين النبضة الأولى؟","subtitle":"انضمّ إلى الإيقاع من منتصفه واعثر على بداية المازورة.","tag":"النبض والمازورة","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">تجربة استماع</span>
        <h2>قدمك تواكب الإيقاع. متى تقول «واحد»؟</h2>
        <p class="article-lead">تفتح المذياع والفرقة تعزف بالفعل. بعد ثوانٍ تبدأ بتحريك قدمك مع الإيقاع. جرّب الآن أن تقول «واحد» في اللحظة المناسبة. كيف تعرف متى تبدأ مازورة جديدة؟</p>
        <div class="article-highlight-box">
          <h3>ابدأ من منتصف المازورة</h3>
          <p>واكب بقدمك ضربات الهاي هات الحادّة والمنتظمة. واصل تحريك قدمك وانقر بيدك فقط حيث تظن أنّ النبضة الأولى تقع. لكل أربع ضربات بقدمك نقرة واحدة بيدك.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>الإيقاع ⁦A⁩</span><span class="demo-action">تشغيل</span></button>
          <p>هل يبدأ المقطع على النبضة الأولى أم الثانية أم الثالثة أم الرابعة؟ استمع مرة أخرى إن شئت قبل أن تتحقّق.</p>
        </div>

        <h3>ما الذي تخبرك به كل آلة؟</h3>
        <p>هنا يعطيك <strong>الهاي هات</strong> النبض. تفصل بين الضربات فترات متساوية. في <strong>ميزان ⁦4/4⁩</strong> تجمع كل أربع نبضات معًا. أول نبضة في كل مجموعة هي «واحد».</p>
        <p>يشبه صوت <strong>طبل السنير</strong> تصفيقة قوية. في هذا الإيقاع يقع على النبضتين الثانية والرابعة. قل «اثنان» و«أربعة» بالتناوب مع كل تصفيقة. حتى لو بدّلت ترتيبهما يبقى العدّ متوافقًا مع السنير.</p>
        <p>استمع الآن إلى الصوت الغليظ الصادر عن <strong>طبل الباص</strong>. تتناوب ضربة منفردة وضربتان متقاربتان. أيّهما يتزامن مع البيانو؟</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>تحقّق من الإيقاع ⁦A⁩ وعُدّ معه</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>تبدأ على <strong>النبضة الثانية</strong>. عُدّ «اثنان – ثلاثة وَ – أربعة – <strong>واحد</strong>». تقع الضربة الغليظة الثانية على «وَ». حافظ على سرعة ثابتة بقدمك. عند الضربة الرابعة بقدمك تسمع البيانو مع الضربة المنفردة لطبل الباص.</p>
            <p>الآن تسمع نقرة خشبية حادّة مع كل نبضة أولى. تبيّن الأرقام موقعك في المازورة.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>عُدّ مع الإيقاع ⁦A⁩</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">تشغيل</span></button>
          </div>
        </details>

        <h3>هل يجب أن تكون النبضة الأولى هي الأقوى؟</h3>
        <p>لا. النبضة الأولى موضع في المازورة. يمكن للفرقة أن تعزف بهدوء هناك أو حتى أن تترك سكتة. عُدّ بصوت عالٍ «واحد، اثنان، ثلاثة، أربعة». في المرة التالية قل «واحد» في سرّك وواصل بصوت عالٍ من «اثنان». تحفظ قدمك مكان النبضة الغائبة.</p>

        <div class="article-highlight-box">
          <h3>جرّب من دون طبل الباص على النبضة الأولى</h3>
          <p>يبدأ المقطع الثاني في موضع مختلف. الآن لا يعزف طبل الباص إلا الضربة المزدوجة. انقر بيدك مجددًا على النبضة الأولى. على أيّ نبضة يبدأ التسجيل؟</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>الإيقاع ⁦B⁩</span><span class="demo-action">تشغيل</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>تحقّق من الإيقاع ⁦B⁩ وعُدّ معه</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>تكشف الضربة المزدوجة عن <strong>النبضة الثالثة</strong>. عُدّ «ثلاثة وَ – أربعة – <strong>واحد</strong>». يدخل البيانو عند الضربة الثالثة بقدمك. هنا تبدأ المازورة الجديدة رغم صمت طبل الباص.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>عُدّ مع الإيقاع ⁦B⁩</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">تشغيل</span></button>
          </div>
        </details>

        <h3>وماذا عن أغنيتك التالية؟</h3>
        <p>واكب الإيقاع أولًا من دون عدّ. أصغِ إلى اللحظة التي تتكرّر فيها جملة الباص أو يتغيّر فيها التآلف. جرّب أن تقول «واحد» هناك وواصل العدّ لبضع موازير. هل ينسجم العدّ مع التكرار التالي؟ إذا لم تسمع سوى نبض منتظم فقد تناسبه عدّة طرق للعدّ. انتظر حتى ينضمّ صوت آخر.</p>
      </div>
    `},{"id":"art-finding-key","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-sage","title":"كيف تحدّد المقام بالسمع؟","subtitle":"دندن درجة القرار وميّز بين السلّم الكبير والصغير","tag":"تحديد المقام","render":() => `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">تجربة استماع</span>
        <h2>كيف تنهي اللحن؟</h2>
        <p class="article-lead">يتوقف الفلوت والبيانو قبل النهاية بقليل. دندن في الصمت النغمة التي تحب أن تنتهي بها المقطوعة. ستعرف اسمها بعد قليل.</p>

        <div class="article-highlight-box">
          <h3>قارن نغمتك</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ اللحن من دون خاتمة</button>
          </div>
          <p>واصل الدندنة واعزف هذه النغمات واحدة تلو الأخرى. أيّها يطابق نغمتك؟ لا بأس إن كنت تغنّي أعلى أو أخفض بأوكتاف.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ ⁦C⁩</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ ⁦D⁩</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ ⁦E⁩</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>عند أي نغمة تشعر بالاستقرار؟</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>يتوقف الفلوت عند ⁦E⁩. هل واصلت دندنة ⁦E⁩؟ جرّب أن تهبط بُعدًا كاملًا إلى <strong>⁦D⁩</strong>. استمع كيف يزول التوتر في عزف البيانو. هنا تكون ⁦D⁩ هي <strong>درجة القرار</strong> التي يدور حولها اللحن.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ تحقّق بسماع الخاتمة</button>
            </div>
          </details>
        </div>

        <h3>سلّم كبير أم صغير؟</h3>
        <p>دندن درجة القرار نفسها مع الخاتمتين. يصل الفلوت إلى ⁦D⁩ في المرتين. ركّز على أحدّ نغمة يعزفها البيانو في التآلف الأخير.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ ⁦D⁩ الكبير</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ ⁦D⁩ الصغير</button>
        </div>
        <p>تسمع ⁦F♯⁩ منذ البداية وتعود هذه النغمة في خاتمة <strong>⁦D⁩ الكبير</strong>. في الخاتمة الثانية تهبط ⁦F♯⁩ وحدها نصف بُعد لتصبح ⁦F⁩. هكذا تتحول الثالثة الكبيرة فوق ⁦D⁩ إلى ثالثة صغيرة. يتغيّر لون التآلف الأخير وأنت تدندن النغمة نفسها.</p>

        <div class="article-highlight-box">
          <h3>جرّب مرة أخرى من دون تلميحات</h3>
          <p>يبدأ الفلوت بنغمة ⁦E⁩. إلى أي نغمة تريد أن تصل؟ دندن نغمة الختام وابحث عنها على آلة موسيقية. استمع مجددًا إلى أول تآلف يعزفه البيانو. هل يبدو لك كبيرًا أم صغيرًا؟</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ اللحن الثاني</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>اكشف المقام</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>من آخر نغمة سمعتها على الفلوت، وهي ⁦G♯⁩، اصعد نصف بُعد إلى <strong>⁦A⁩</strong>. يعود البيانو إلى التآلف الأول. تكوّن النغمات ⁦A⁩ و⁦C⁩ و⁦E⁩ تآلف <strong>⁦A⁩ الصغير</strong>. للحصول على تآلف ⁦A⁩ الكبير ارفع ⁦C⁩ إلى ⁦C♯⁩.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ دندن نغمة ⁦A⁩ مع الفلوت</button>
            </div>
          </details>
        </div>

        <h3>جرّب مع أغنية</h3>
        <p>أوقف الأغنية قبل نهاية إحدى جمل اللازمة بقليل. دندن النغمة التي تودّ أن تختم بها الجملة. ابحث عنها على البيانو مفتاحًا تلو الآخر. لا تحتاج إلى سمع مطلق لهذا. اعزف على هذه النغمة تآلفًا ثلاثيًا كبيرًا وآخر صغيرًا وقارن كلًّا منهما بالموضع الذي يستقر فيه لحن اللازمة.</p>
        <p>جرّب في موضع آخر. قد ينتهي اللحن على الدرجة الثالثة أو الخامسة أيضًا. حتى لو عرفت جميع النغمات فقد يبقى لديك بعض الشك. يشترك سلّم ⁦C⁩ الكبير وسلّم ⁦A⁩ الصغير الطبيعي في النغمات السبع نفسها. إلى أيّهما تميل إلى العودة كل مرة، ⁦C⁩ أم ⁦A⁩؟</p>
        <p>هل يبدو الخياران ممكنين؟ بعض تتابعات التآلفات المتكرّرة تترك السؤال مفتوحًا. وإذا شعرت بالاستقرار عند نغمة مختلفة في المقطع عمّا في اللازمة، فربما تغيّر المقام.</p>
      </div>`},{"id":"art-hearing-the-band","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"لماذا لا أسمع دائمًا إلا اللحن؟","subtitle":"ميّز صوت الباص والطبول والبيانو حين تعزف الفرقة كلها.","tag":"الاستماع المركّز","render":() => `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">تجربة استماع</span>
        <h2>ماذا ستدندن؟</h2>
        <p class="article-lead">استمع إلى الفرقة مرة واحدة. حين يسود الصمت، دندن أو انقر بأصابعك أول ما علق في ذهنك.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>الفرقة كاملة</span><span class="demo-action">تشغيل</span></button>
        <p>هل كانت أربع نغمات حادة تزداد غلظًا واحدة تلو الأخرى؟ إذن كنت تتابع الوتريات. وربما لفتت انتباهك نغمات البيانو السريعة أو دقات الطبل الكبير العميقة.</p>

        <h3>صوت واحد بين أصوات كثيرة</h3>
        <p>تخيّل أنك تجلس مع أصدقائك حول مائدة مزدحمة. يتكلم الجميع في الوقت نفسه. فجأة تسمع اسمك فتستطيع متابعة الحديث عند الطرف الآخر من المائدة.</p>
        <p>يمكنك توجيه انتباهك عند سماع الموسيقى أيضًا. يسهل أن تسمع النغمات كخط واحد متصل إذا تشابه لونها الصوتي وبقيت على الارتفاع نفسه أو تحركت بخطوات صغيرة. وحين تبدأ بدندنة ذلك الخط في سرّك، غالبًا ما تواصل تتبّعه.</p>
        <p>فكيف تميّز الباص؟ أعطِ أذنك شيئًا تتعرّف إليه لاحقًا. سيطلب ⁦Lauschebär⁩ من بقية الفرقة التوقف قليلًا.</p>

        <div class="article-highlight-box">
          <h3>أولًا بمفردها ثم مع الفرقة</h3>
          <p>اختر آلة. بعد مازورتين تبدأ من جديد وتنضم إليها بقية الآلات. واصل تتبّع آلتك. غالبًا ما تسمع الباص بسماعات الرأس أوضح مما تسمعه عبر مكبّر الهاتف.</p>
          <p><strong>الباص</strong> · دندن مع النغمات الأربع الغليظة. في أي اتجاه تقفز النغمة الأخيرة؟</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>الباص ثم الفرقة</span><span class="demo-action">تشغيل</span></button>
          <p><strong>الطبول</strong> · اضرب بيدك على ركبتك مع الدقة العميقة وصفّق مع الدقة الأكثر حدة. هل تستطيع مواصلة التناوب حين تنضم الفرقة؟</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>الطبول ثم الفرقة</span><span class="demo-action">تشغيل</span></button>
          <p><strong>البيانو</strong> · حرّك أصابعك كأنها تمشي على المائدة مع النغمات الأربع الأولى. هل تسمع كيف تبدأ المجموعة التالية من نغمة أخفض من جديد؟</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>البيانو ثم الفرقة</span><span class="demo-action">تشغيل</span></button>
        </div>

        <h3>الآن من دون مقدمة منفردة</h3>
        <p>هذا هو المزيج نفسه الذي سمعته في البداية. تابع الباص حتى النهاية. هل يتحرك الباص والوتريات في الاتجاه نفسه عند الانتقال إلى النغمة الأخيرة؟</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>الفرقة مرة أخرى</span><span class="demo-action">تشغيل</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>قارن بين النغمتين الأخيرتين</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>يقفز الباص <strong>إلى أعلى</strong>. وبعده بلحظة تخطو الوتريات خطوة أخرى <strong>إلى أسفل</strong>. شغّل المقطع مرتين وارسم بيدك في الهواء الحركة الأولى ثم الثانية.</p>
          </div>
        </details>

        <h3>جرّب مع أغنيتك المفضلة</h3>
        <p>اختر لازمة تستطيع غناءها. في المرة الأولى انقر إيقاع الباص وحده. وفي الثانية غنِّ مع الأغنية. ماذا يفعل الباص وأنت تمدّ نغمة طويلة؟</p>
        <p>يساعدك اتجاه الصوت أيضًا على تمييز الآلة. في تمرين «<strong>المجال الستيريو والبانوراما</strong>» استخدم سماعات الرأس وحدّد موضع صوت الآلة بين اليسار واليمين.</p>
      </div>`},{"id":"art-shepard","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"السلم الموسيقي الذي لا ينتهي","subtitle":"استمع إلى سلّم شيبرد واكتشف كيف تشكّل ثلاثة أصوات درجًا لا نهاية له.","tag":"خداع سمعي","render":() => `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">تجربة استماع</span>
        <h2>إلى أي ارتفاع يصل السلّم؟</h2>
        <p class="article-lead">بنى ⁦Lauschebär⁩ درجًا من الأصوات. أغمض عينيك وحرّك يدك قليلًا مع كل درجة. أين تكون يدك حين تخفت النغمة الأخيرة؟</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>درج الأصوات</span><span class="demo-action">تشغيل</span></button>
        <p>بكم تبدو النغمة الأخيرة أعلى من الأولى؟ حاول تقدير المسافة. هل هي خطوة صغيرة أم أوكتاف واحد أم عدة أوكتافات؟</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>البداية والنهاية فقط</span><span class="demo-action">تشغيل</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>إلى أين وصلت؟</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>عدت إلى نقطة البداية. بعد اثنتي عشرة خطوة، كل منها نصف بُعد، تسمع الصوت نفسه الذي سمعته في البداية. أكملت في هذا المثال ثلاث دورات. إذا كانت يدك الآن عالية في الهواء فقد نجح الخداع السمعي.</p>
          </div>
        </details>

        <h3>أي صوت يتولّى الخطوة التالية؟</h3>
        <p>تخيّل ثلاثة أشخاص يغنّون اللحن نفسه. يغنّي الأول في طبقة منخفضة، والثاني أعلى منه بأوكتاف، والثالث أعلى من الثاني بأوكتاف آخر. تصعد الأصوات الثلاثة معًا بمقدار نصف بُعد في كل خطوة.</p>
        <p>يخفت الصوت الأكثر حدّة تدريجيًا. وفي الوقت نفسه يزداد وضوح صوت خافت يأتي من الطبقة المنخفضة. هكذا يمكنك تتبّع الصعود مع أن الأصوات مجتمعة تظل في النطاق نفسه. يُسمّى هذا الخداع السمعي <strong>سلّم شيبرد</strong>.</p>

        <div class="article-highlight-box">
          <h3>استمع إلى الطبقات الثلاث</h3>
          <p>يستخدم ⁦Lauschebär⁩ نغمات جيبية نقية. يمثّل كل عمود صوتًا واحدًا في الدورة، ويدلّ ارتفاعه على شدّة هذه الطبقة في المزيج. ابدأ بالطبقة العليا.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>العليا</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">تشغيل</span></button>
          <p>ترتفع النغمات وتتلاشى من دون أن تكاد تلاحظ ذلك. متى تتوقف عن سماعها؟</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>السفلى</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">تشغيل</span></button>
          <p>هنا تبدأ بالصمت. هل تسمع كيف تبرز النغمات المنخفضة شيئًا فشيئًا؟</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>الوسطى</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">تشغيل</span></button>
          <p>يبلغ هذا الصوت أقصى شدّته في منتصف الطريق. وهو يربط بين الصوتين الآخرين.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>دورة واحدة معًا</span><span class="demo-action">تشغيل</span></button>
          <p>في النهاية يصبح صوت الطبقة السفلى مساويًا لصوت الطبقة الوسطى في البداية من حيث الارتفاع والشدّة. ويأخذ صوت الطبقة الوسطى مكان صوت الطبقة العليا. الآن يمكن أن تبدأ الدورة التالية.</p>
        </div>

        <h3>هل يمكن النزول أيضًا؟</h3>
        <p>اسلك الدرج في الاتجاه المعاكس. عند أي طرف يجب أن يخفت أحد الأصوات هذه المرة كي يستمر النزول بلا نهاية؟</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>نزول الدرج</span><span class="demo-action">تشغيل</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>تحقّق من الاتجاه</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>هذه المرة يختفي الصوت الأغلظ ويظهر صوت جديد في الأعلى. إذا لاحظت التبدّل فحاول في المرة القادمة التركيز على المسافة بين كل صوتين متتاليين فقط.</p>
          </div>
        </details>

        <h3>في المرة القادمة التي تستمع فيها إلى الموسيقى</h3>
        <p>عندما تسمع صعودًا طويلًا قبل اللازمة، انتبه إلى الباص. هل يصعد مع اللحن أم يبقى على نغمة واحدة أم يبدأ من جديد في طبقة أخفض أثناء الصعود؟ استمع إلى المقطع مرتين وتابع صوتًا مختلفًا في كل مرة.</p>
        <p>في تدريب التردّدات يمكنك التدرّب على التمييز بين الطبقات المنخفضة والوسطى والعالية بالاستماع إلى نغمات جيبية منفردة.</p>
      </div>`},{"id":"art-matching-pitch","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("type-mic",{size:24}):"","badgeClass":"badge-sage","title":"لماذا أسمع النغمة ولا أصيبها حين أغنّي؟","subtitle":"احتفظ بنغمة في ذهنك ثم دندنها من دون ميكروفون","tag":"إصابة النغمة","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">تجربة استماع</span>
        <h2>هل ما زلت تسمع النغمة حين يعمّ الصمت؟</h2>
        <p class="article-lead">اختر نغمة يسهل عليك أن تدندنها. دع صوتها يتلاشى. استعدها في ذهنك مرة أخرى، ثم دندنها وفمك مغلق على صوت «ممم». لن تحتاج إلى ميكروفون في هذه التجربة.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ نغمة منخفضة</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ نغمة متوسطة</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ نغمة مرتفعة</button>
        </div>
        <p>واصل الدندنة واضغط على الزر نفسه مرة أخرى. هل طبقة صوتك أعلى من النغمة أم أخفض منها أم تطابقها تمامًا؟ إذا ترددت، ارفع طبقة صوتك قليلًا بالتدريج. إذا اتّسع الفارق، جرّب أن تخفضها.</p>

        <div class="article-highlight-box">
          <h3>هل النغمة الثانية أعلى أم أخفض؟</h3>
          <p>استمع إلى كل زوج من النغمات وحدّد إن كان اللحن يصعد أم يهبط. اكتفِ بالاستماع في البداية. ثم شغّل كل زوج مرة أخرى ودندن النغمة الثانية وحدها.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ الزوج ⁦A⁩</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ الزوج ⁦B⁩</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>إلى أين يصل كل زوج من النغمات؟</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>يصعد اللحن في الزوج <strong>⁦A⁩</strong> ويهبط في الزوج <strong>⁦B⁩</strong>. وينتهي الاثنان بالنغمة نفسها. واصل دندنة النغمة الثانية من الزوج ⁦A⁩ وأنت تستمع إلى الزوج ⁦B⁩. ستسمع النغمة الأولى من ⁦B⁩ أعلى من صوتك. وإذا حافظت على طبقة صوتك فستطابقها النغمة الثانية.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ قارن بالنغمة المطلوبة</button>
            </div>
          </details>
        </div>

        <h3>لماذا يسهل عليك سماع النغمة قبل أن تتمكّن من غنائها؟</h3>
        <p>لتقول إن النغمة أعلى، يكفي أن <strong>تقارن</strong> بين نغمتين. ولكي تغنّي نغمة سمعتها، عليك أيضًا أن <strong>تتخيّل</strong> طبقتها في الصمت. ثم على صوتك أن <strong>يبدأ</strong> من تلك الطبقة بالضبط منذ أول «ممم». قد تسمع فورًا أنك بدأت من طبقة أخفض مما ينبغي، ومع ذلك تحتاج إلى لحظة كي تصيب النغمة.</p>
        <p>جرّب مرة أخرى. هذه المرة دندن مع النغمة وهي لا تزال مسموعة. توقّف لحظة ثم ابدأ من جديد وسط الصمت. وحين يسهل عليك ذلك، انتظر بقدر نَفَس إضافي قبل أن تبدأ.</p>

        <h3>أعلى بقليل أم بأوكتاف كامل؟</h3>
        <p>يبدأ المثالان بالنغمة المنخفضة التي سمعتها في البداية. كم تحتاج إلى رفع طبقة صوتك في كل منهما؟</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ فارق صغير</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ أوكتاف واحد</button>
        </div>
        <p>في المثال الأول ترتفع النغمة الثانية عن الأولى بأقل من نصف بُعد. يكفي هنا تعديل بسيط. وفي المثال الثاني تسمع نغمة <strong>⁦D⁩</strong> مرتين. تتردّد نغمة ⁦D⁩ المرتفعة بضعف تردّد النغمة المنخفضة. وتنسجم النغمتان إلى حدّ أنك قد تغنّي مع إحداهما على طبقة أعلى بأوكتاف كامل من دون أن تنتبه في البداية.</p>
        <p>إذا كانت نغمة ⁦D⁩ المنخفضة أخفض مما يناسب صوتك، فجرّب أن تصيب نغمة ⁦D⁩ المرتفعة. وأنت الآن في طبقة مريحة، أصغِ لتعرف إن كنت تحتاج إلى رفع طبقة صوتك قليلًا أو خفضها.</p>

        <h3>دخولك في اللازمة</h3>
        <p>شغّل بداية لازمة أغنية تعرفها جيدًا وأوقف التسجيل مؤقتًا بعد النغمة الأولى مباشرة. ارجع بضع ثوانٍ إلى الوراء. دندن النغمة بهدوء قبل أن يبدأ الغناء. على أيّ نغمة تبدأ إذا حاولت مرة أخرى وغنّيت الكلمة الأولى مباشرة؟</p>
        <p>إذا أردت تقييم غنائك باستخدام الميكروفون، فجرّب تمرين «<strong>أصب الدرجات بصوتك</strong>».</p>
      </div>`},{"id":"art-kodaly-method","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-lilac","title":"منهج كوداي","subtitle":"بناء السمع الداخلي بالغناء والمقاطع الصوتية وإشارات اليد","tag":"منهج تعليمي","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">التربية الموسيقية وتدريب الأذن</span>
        <h2>الموسيقى ملك للجميع — والبداية من صوتك أنت</h2>
        <p class="article-lead">
          <em>«الموسيقى ملك للجميع»</em> — بهذه القناعة لخّص المؤلف والمربّي الموسيقي المجري <strong>زولتان كوداي (Zoltán Kodály)</strong> (1882–1967) رسالته في الحياة. لا يبدأ منهجه بآلة موسيقية ولا بقواعد جافة، بل بالآلة التي يحملها كل إنسان معه أينما ذهب: <strong>الصوت البشري</strong>. الغناء والاستماع أولاً، ثم التسمية والقراءة — هكذا ينمو <strong>السمع الداخلي</strong>.
        </p>

        <div class="article-highlight-box">
          <h3>تجربة استماع: من نداء ⁦So–Mi⁩ إلى السلم الكامل</h3>
          <p>
            لا يبدأ كوداي بالأنصاف الاثني عشر كلها. نقطة الانطلاق هي أكثر مسافة موسيقية طبيعية في أغاني الأطفال حول العالم: الثالثة الصغيرة الهابطة <strong>⁦So–Mi⁩</strong> (وتُسمّى في تمارين Lauscher <strong>⁦Sol–Mi⁩</strong>)، مثل نداء <em>«كوكو!»</em> المرح. بعد ذلك تأتي <strong>⁦La⁩</strong>، ثم <strong>⁦Do⁩</strong> و<strong>⁦Re⁩</strong> — فتكتمل <strong>الخماسية (Pentatonic)</strong> الخالية من أنصاف الأبعاد. وفقط حين تستقر هذه النغمات الخمس بسلاسة تدخل <strong>⁦Fa⁩</strong> و<strong>⁦Ti⁩</strong> بجاذبيتهما ذات نصف البُعد.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ ⁦So–Mi⁩ (ثالثة صغيرة)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ ⁦So–La–So–Mi⁩</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ خماسية (⁦Do–Re–Mi–So–La⁩)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ مع ⁦Fa⁩ و⁦Ti⁩ (السلم الكبير)</button>
          </div>
          <p>
            دندن <strong>⁦So–Mi⁩</strong> بصوت خافت أولاً. ثم استمع إلى مدى اتساع السلم الخماسي واستقراره — وكيف تُدخل <strong>⁦Fa⁩</strong> و<strong>⁦Ti⁩</strong> في المثال الرابع توتراً واضحاً ينجذب نحو ⁦Mi⁩ و⁦Do⁩.
          </p>
        </div>

        <h3>أربع أدوات يتكامل بعضها مع بعض</h3>
        <p>
          لم يخترع كوداي كل ركن في منهجه من الصفر. فقد جمع مع معلمي المجر وزملائه أفكاراً مجرّبة من أنحاء أوروبا، ونسجها في مسار واحد متماسك يمتد من الأغنية الأولى إلى القراءة الغنائية الفورية بثقة.
        </p>

        <h3>1. الصولفيج المتحرّك (⁦Do–Re–Mi–Fa–Sol–La–Ti⁩)</h3>
        <p>
          تعود الفكرة من <em>غيدو الأريتسي (Guido of Arezzo)</em> إلى نظام <em>Tonic Sol-fa</em> الإنجليزي (سارة غلوفر وجون كيروين): يظل <strong>⁦Do⁩</strong> دائماً هو درجة القرار (التونيك) في السلم الكبير — سواء أكانت القطعة في ⁦C⁩ كبير أم ⁦F⁩ كبير أم ⁦E♭⁩ كبير. هكذا تتعلّم أذنك <strong>دور</strong> كل نغمة داخل المقام بدلاً من أسماء الحروف المعزولة.
        </p>
        <div class="article-highlight-box">
          <h4>مقارنة استماع: مقام مختلف، والمقاطع نفسها</h4>
          <p>
            يعزف المثالان اللحن الصغير نفسه تماماً <strong>⁦Do–Mi–So–La–So–Mi–Do⁩</strong> — مرةً بجعل ⁦C⁩ هو ⁦Do⁩، ومرةً بجعل ⁦F⁩ هو ⁦Do⁩. ركّز على إحساس الدرجات لا على أسماء الحروف:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ اللحن في ⁦C⁩ كبير (⁦Do = C⁩)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ اللحن في ⁦F⁩ كبير (⁦Do = F⁩)</button>
          </div>
        </div>
        <p>
          <strong>ماذا عن السلم الصغير؟</strong> في تقليد كوداي المجري، يبدأ السلم الصغير الموازي على <strong>⁦La⁩</strong> (<em>⁦La–Ti–Do–Re–Mi–Fa–So⁩</em>)، فتبقى المقاطع متطابقة بين السلم الكبير والصغير الموازي له. أما في Lauscher، فيعتمد الصولفيج بالعربية والإنجليزية والألمانية افتراضياً على <strong>السلم الصغير المرتكز على ⁦Do⁩</strong> (<em>⁦Do–Re–Me–Fa–Sol–Le–Te⁩</em> مع ⁦♭3⁩ و⁦♭6⁩ و⁦♭7⁩)، بينما تستخدم المجرية واليابانية والكورية <strong>السلم الصغير المرتكز على ⁦La⁩</strong>. كلا الطريقين يدرّب السمع الوظيفي نفسه.
        </p>

        <h3>2. إشارات اليد لكيروين (Curwen)</h3>
        <p>
          طوّرها جون كيروين في القرن التاسع عشر واشتهرت عالمياً عبر تعليم كوداي: لكل مقطع شكل يد مميز على ارتفاع مناسب أمام الجسم. وهكذا ترى التوتر اللحني وتحسّ به جسدياً — عند <strong>⁦Fa⁩</strong> يشير الإبهام إلى الأسفل نحو ⁦Mi⁩، وعند <strong>⁦Ti⁩</strong> تشير السبابة إلى الأعلى نحو ⁦Do⁩ العليا.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">قبضة مغلقة عند مستوى الخصر — مرساة هادئة</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">كف مفرودة مائلة للأعلى — ارتفاع لطيف</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">كف مفرودة أفقياً — دافئة ومتزنة</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">الإبهام يشير للأسفل — انجذاب واضح نحو ⁦Mi⁩</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">راحة اليد نحو الجسم — مفتوحة ومشرقة</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">يد مقوّسة باسترخاء — ناعمة ومعلّقة</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">السبابة تشير للأعلى — تندفع نحو ⁦Do⁩ العليا</span>
          </div>
        </div>

        <h3>3. مقاطع الإيقاع (⁦Ta, Ti-ti, Tiri-tiri⁩)</h3>
        <p>
          استناداً إلى النظام الفرنسي لإيميه باريس وإيميل شيفّيه، تُعطى الإيقاعات مقاطع تُنطق باللسان قبل أي حسابات كسرية. لكل مدة زمنية إحساسها النطقي الخاص — في المدارس المجرية تُنطق النوار (الربع) <em>⁦tá⁩</em>، وتُمدّ البلانش (النصف) هكذا (<em>⁦ta-a⁩</em>)، وتُحسّ السكتة بـ<em>«ش»</em> خافتة أو بفتح اليدين في صمت.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>⁦Ta⁩ — نغمة الربع (نبضة واحدة)</strong>
              <span>خطوة واحدة هادئة وثابتة تقع تماماً على النبض.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ ⁦Ta⁩ (ربع)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>⁦Ti-ti⁩ — نغمتا ثُمن (ضربتان في النبضة)</strong>
              <span>مقطعان سريعان متساويان داخل نبضة واحدة.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ ⁦Ti-ti⁩ (أثمان)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>⁦Tiri-tiri⁩ — أربع نغمات سدس عشر (4 ضربات في النبضة)</strong>
              <span>أربعة مقاطع سريعة متساوية فوق نبضة أساسية واحدة.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ ⁦Tiri-tiri⁩ (أسداس عشر)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>النمط المدمج: ⁦Ta · Ti-ti · Tiri-tiri · Ta⁩</strong>
              <span>انطق المقاطع بصوت مسموع مرتين فوق النبض المستمر.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ تشغيل النمط</button>
          </div>
        </div>

        <h3>4. التجربة أولاً، ثم التدوين</h3>
        <p>
          يقوم جوهر منهج كوداي التربوي على ثلاث خطوات واضحة:
        </p>
        <ul class="article-steps-list">
          <li><strong>التحضير:</strong> تغنّي وتصفّق وتسمع العنصر الموسيقي الجديد داخل أغانٍ بسيطة قبل تسميته بوقت طويل.</li>
          <li><strong>التعريف:</strong> بعد أن تألف أذنك الصوت بالفعل، يأخذ اسمه وإشارة يده ورمزه المكتوب.</li>
          <li><strong>التدريب والتطبيق:</strong> تتعرّف إلى النمط نفسه في ألحان جديدة، وتقرأه وتغنّيه — غالباً بالبدء بـ<strong>التدوين العصوي (Stick Notation)</strong> (سيقان الإيقاع وتحتها الحروف الأولى للمقاطع فقط <code>d r m s l</code>) كجسرٍ نحو المدرج الخماسي الكامل.</li>
        </ul>

        <h3>الأغاني الشعبية والهدف الأسمى: السمع الداخلي</h3>
        <p>
          جمع كوداي برفقة <strong>بيلا بارتوك (Béla Bartók)</strong> آلاف الأغاني الشعبية. كان يؤمن بأن الألحان البسيطة المتوارثة عبر الأجيال تشكّل «لغةً أمّاً» موسيقية — الأساس الأكثر طبيعية للغناء الكورالي والموسيقى الفنية والهارمونية. كما أن تمارينه الثنائية الغناء من دون آلة مرافقة تدرّب الأذن على ضبط النغمة بدقة وصفاء دون الاتكاء على البيانو.
        </p>
        <p>
          كل ذلك يخدم هدفاً واحداً: <strong>السمع الداخلي</strong>. تنظر إلى جملة مكتوبة فتسمعها في ذهنك — وحين تسمع موسيقى، تتّضح أمامك فوراً درجاتها وإيقاعاتها.
        </p>

        <h3>كيف تستفيد من فكرة كوداي مباشرة في Lauscher</h3>
        <ul class="article-steps-list">
          <li><strong>الصولفيج وأصب الدرجات بصوتك:</strong> دندن النغمة المطلوبة أولاً بصوت خافت على مقطعها قبل أن تضغط على الإجابة.</li>
          <li><strong>عجلة الإيقاع بمقاطع كوداي:</strong> افتح مرجع <strong>الإيقاع والموازير</strong>، وحوّل <strong>عجلة الإيقاع</strong> إلى <strong>Kodály</strong>، وانطق <em>⁦Ta⁩</em> و<em>⁦Ti-ti⁩</em> وسائر الأشكال التسعة مع النبض الثابت.</li>
          <li><strong>غنِّ الجمل القصيرة كوحدة واحدة:</strong> في تمارين الألحان والإيقاع، التقط الجملة الصغيرة كاملةً — غنّها أو صفّقها داخلياً أولاً ثم أدخل النغمات.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">إلى مرجع الصولفيج →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">إلى عجلة الإيقاع (مقاطع كوداي) →</button>
        </div>
      </div>
    `}];
const PHYSICS_WAVE_EXPLANATIONS_AR = {"2,1":"<strong>الأوكتاف (2 : 1):</strong> موجتان خضراوان طويلتان للنغمة الأساسية تستوعبان بالضبط <strong>4 موجات برتقالية بنصف الطول</strong>. في المسار 3 يتكرر الشكل المدمج بتطابق تام عند كل علامة عمودية متقطعة — ولهذا يندمج الأوكتاف تقريباً في نغمة واحدة.","3,2":"<strong>الخامسة التامة (3 : 2):</strong> بينما تُكمل النغمة الأساسية موجتين خضراوين طويلتين، ترسم النغمة الأعلى بالضبط <strong>3 موجات برتقالية</strong>. وتلتقيان مجدداً بدقة كل دورتين — ثبات وانفتاح وقوة.","4,3":"<strong>الرابعة التامة (4 : 3):</strong> 3 دورات خضراء تصطف بدقة مع 4 دورات برتقالية، ثم يعود النمط بأكمله للبدء في تزامن تام.","5,4":"<strong>الثالثة الكبيرة (5 : 4):</strong> 4 دورات خضراء تلتقي مع 5 دورات برتقالية. يرسم المسار 3 موجة ناعمة متدحرجة — وهو الصوت الدافئ وراء التآلفات الكبيرة.","6,5":"<strong>الثالثة الصغيرة (6 : 5):</strong> 5 دورات خضراء مقابل 6 دورات برتقالية — تداخل أضيق قليلاً من الثالثة الكبيرة، يمنح الهارمونية الصغيرة لونها الشجي العميق.","5,3":"<strong>السادسة الكبيرة (5 : 3):</strong> نسبة 1.67 : 1 — انقلاب الثالثة الصغيرة. واسعة وغنائية ومستقرة بلطف.","45,32":"<strong>الترايتون (45 : 32):</strong> ترفض قمم الموجة البرتقالية الاصطفاف بانتظام مع الشبكة الخضراء — شاهِد كيف يتحول المسار 3 إلى شكل شائك وقلق مشحون بالتوتر!","16,15":"<strong>الثانية الصغيرة (16 : 15):</strong> تتحرك الموجتان بالسرعة نفسها تقريباً، فتخرجان وتدخلان في التزامن ببطء — مما يُحدث تلك الانتفاخات والتقلصات النابضة في المسار 3 (التذبذب الصوتي)."};
const PHYSICS_OVERTONES_AR = [{"num":1,"note":"C2","ratio":"1× · الأساسية","freq":65.41,"special":false},{"num":2,"note":"C3","ratio":"2× · أوكتاف","freq":130.82,"special":false},{"num":3,"note":"G3","ratio":"3× · خامسة تامة","freq":196.23,"special":false},{"num":4,"note":"C4","ratio":"4× · أوكتاف 2","freq":261.64,"special":false},{"num":5,"note":"E4","ratio":"5× · ثالثة كبيرة","freq":327.05,"special":false},{"num":6,"note":"G4","ratio":"6× · خامسة تامة","freq":392.46,"special":false},{"num":7,"note":"~Bb4*","ratio":"7× · سابعة طبيعية","freq":457.87,"special":true},{"num":8,"note":"C5","ratio":"8× · أوكتاف 3","freq":523.28,"special":false},{"num":9,"note":"D5","ratio":"9× · ثانية كبيرة","freq":588.69,"special":false},{"num":10,"note":"E5","ratio":"10× · ثالثة كبيرة","freq":654.1,"special":false},{"num":11,"note":"~F5/F#*","ratio":"11× · فا الألبورن","freq":719.51,"special":true},{"num":12,"note":"G5","ratio":"12× · خامسة تامة","freq":784.92,"special":false}];
const CATEGORY_HELP_GUIDES_AR = {"cadence":{"tagClass":"tag-sage","tag":"كيف يعمل • القفلات الموسيقية","title":"كيف يعمل تدريب القفلات الموسيقية","lead":"بدلاً من تخمين تآلفات معزولة، تسمع تتابعاً كاملاً من أربع موازير في سياقه — في كلٍّ من <strong>الكبير</strong> و<strong>الصغير</strong> — وتحدد الوظيفة الهارمونية الناقصة عند علامة الاستفهام. وتتدرّب أيضاً على أنواع القفلات والانتقال المقامي وتتابعات الجاز والإملاءات.","sections":"\n      <h3>إيجاد التآلف الناقص (كبير وصغير)</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>كبير • الهدف: المازورة 4</h5>\n          <p>تظهر الموازير 1–3 لترسيخ السلم الكبير. استمع للموازير الأربع واختر التآلف الناقص في <strong>المازورة 4</strong>.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>كبير • مازورة عشوائية (1–4)</h5>\n          <p>تنتقل علامة الاستفهام عشوائياً بين الموازير 1–4. وحتى عندما تكون المازورة 1 مخفية، تبقى درجة قرار (<strong>I</strong>) ظاهرة لترسيخ أذنك.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>صغير • الهدف: المازورة 4</h5>\n          <p>التدريبات السياقية نفسها في سلالم صغيرة حقيقية (مثل <code>i–iv–V</code>): استمع لثلاث موازير تمهيدية واختر التآلف الصغير الناقص في <strong>المازورة 4</strong>.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>صغير • مازورة عشوائية (1–4)</h5>\n          <p>تنتقل المازورة المخفية في أي موضع بين 1–4؛ وتبقى درجة قرار صغيرة (<strong>i</strong>) واحدة على الأقل ظاهرة على الشاشة للتوجيه الواضح.</p>\n        </div>\n      </div>\n\n      <h3>مستويات الصعوبة (كبير وصغير)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>المستوى 1 – الأساسيات (I–V / i–V):</strong> الركائز الأربع الأساسية: <code>I, IV, V, vi</code> في الكبير، أو <code>i, iv, V, VI</code> في الصغير.</li>\n        <li><strong>المستوى 2 – الدياتوني (ii–vi / ii°–VII):</strong> مزيد من تآلفات السلم (يضيف الكبير <code>ii</code> و <code>iii</code>؛ ويشمل الصغير <code>ii°, III, v, V, VII</code>).</li>\n        <li><strong>المستوى 3 – الموسّع (V/V / N6):</strong> يضيف الدومينانت السباعي (<code>V7</code>) والدومينانت الثانوي <code>V/V</code>، إضافةً إلى التآلف النابولي <code>N6</code> في الصغير.</li>\n        <li><strong>المستوى 4 – الجاز والترايتون (⁦♭II7 / iiø7⁩):</strong> اللوحة الهارمونية الكاملة وصولاً إلى استبدال الترايتون <code>♭II7</code> وتتابع <code>ii–V</code> الصغير (<code>iiø7</code>).</li>\n        <li><strong>المستوى 5 – الانقلابات (I⁶ وI⁶₄–V وV⁶₅ …):</strong> حدّد التآلف <em>و</em>وضعه: تآلفات السادسة (<code>I⁶</code>، <code>ii⁶</code>، <code>V⁶</code>)، وتآلفات الخامسة والسادسة (<code>ii⁶₅</code>، <code>V⁶₅</code>)، والسادسة والرابعة القفلية <code>I⁶₄</code> قبل المسيطر – بكتابة رباعية الأصوات مع خط باص متحرك (في الصغير: <code>i⁶</code>، <code>ii°⁶</code>، <code>iiø⁶₅</code> …).</li>\n      </ul>\n\n      <h3>تمييز أنواع القفلات</h3>\n      <p>هنا تكون المازورتان 3 و4 مخفيتين. تحدد <strong>كيف تنتهي الجملة</strong>. <strong>القفلة التامة</strong> (<code>V → I</code>، وصول)، <strong>نصف القفلة</strong> (<code>… → V</code>، مفتوحة)، <strong>القفلة الخادعة</strong> (<code>V → vi</code> أو <code>V → VI</code>، مفاجأة) و<strong>القفلة البلاغالية</strong> (<code>IV → I</code> أو <code>iv → i</code>، مثل «آمين»). يبدأ المستوى 1 بالتامة ونصف القفلة، ويمزج المستوى 4 الأربع مع الانقلابات والسادسة والرابعة القفلية. في السلم الصغير يُسمع دائمًا المسيطر الكبير مع الحساسة.</p>\n\n      <h3>تعرّف على الانتقال المقامي</h3>\n      <p>تحدّد التآلفات الأربعة الأولى السلم الأصلي، وتقود الأربعة التالية إلى سلم جديد. من دو الكبير تقود المسيطرة إلى صول الكبير، وتحت المسيطرة إلى فا الكبير، والسلم القريب هو لا الصغير. من لا الصغير تكون الوجهات مي الصغير وري الصغير ودو الكبير. يؤكد التآلفان الأخيران درجة الأساس الجديدة.</p>\n\n      <h3>تمارين أخرى</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>القفلات والتآلفات:</strong> تسمع القرار ثم القفلة. حدّد نوع القفلة أولاً، ثم التآلفات.</li>\n        <li><strong>أي تآلف يناسب؟</strong> استمع إلى لحن قصير واختر تآلفًا لكل مازورة. «تشغيل» يعزف تآلفاتك أيضًا. غالبًا ما يناسب أكثر من واحد، وبعد التحقّق يمكنك الاستماع إلى مرافقة أخرى.</li>\n        <li><strong>تتابعات الجاز:</strong> استمع إلى القرار ثم إلى التتابع. أكمل التآلفات الناقصة، من <code>ii–V–I</code> إلى استبدال التريتون.</li>\n        <li><strong>إملاء تتابعات الكوردات:</strong> دوّن تتابعات من أربعة أصوات. في البداية تكفي الرموز، ثم يُضاف الانقلاب والباص والصوت الأعلى.</li>\n      </ul>\n\n      <h3>درجات أم وظائف؟</h3>\n      <p>فوق قائمة المستويات (أو في الإعدادات تحت «تسمية التآلفات») تنتقل بين الأرقام الرومانية (<code>I – IV – V</code>) والرموز الوظيفية الألمانية (<code>T – S – D</code>، <code>Tp</code>، <code>DD</code>، <code>D⁷</code>، <code>S⁶₅</code>، وفي الصغير <code>t – s – D</code>). يدل الرقم السفلي على الباص (<code>T₃</code> = الثالثة في الباص). يبقى تقدمك كما هو.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>أدوات التحكم، الاستماع فقط والاختبار</h4>\n        <p>فوق المنصة، اضبط <strong>السلم</strong> و<strong>سرعة الإيقاع (BPM)</strong> في أي وقت. وفي الأسفل، يرسّخ <strong>القرار (I)</strong> / <strong>القرار (i)</strong> و<strong>إعادة التآلف</strong> أذنك؛ وفي القاع يكرر <strong>التكرار (Loop)</strong> باستمرار بينما يشغّل <strong>الاستماع فقط</strong> الحلول ويكشفها تلقائياً. وبعد الخطأ، يُسمعك <strong>اختيارك</strong> و<strong>المطلوب</strong> التآلفين للمقارنة، ويعزف <strong>سماع نغمة الباص</strong> الباص وحده. وفي <strong>اختبار الفئة</strong> لديك محاولة واحدة لكل سؤال.</p>\n      </div>\n    "},"interval":{"tagClass":"tag-peach","tag":"كيف يعمل • المسافات الموسيقية","title":"كيف يعمل تدريب المسافات الموسيقية","lead":"درّب أذنك على المسافات النقية بين نغمتين — لحنية صاعدة، لحنية هابطة، هارمونية متزامنة، ونغمات فوق وسادة وتريات ممتدة. تبدأ التمارين اللحنية أولاً دائماً من ⁦C⁩، ومع قليل من التدريب تتغير نغمة البداية. أما فوق النغمة الممتدة فتتغير في كل جولة، دائماً ضمن نطاق بيانو أوسط واضح. (هل تبحث عن التآلفات الكاملة والانقلابات؟ لها قسمها المخصص <strong>التآلفات</strong>!)","sections":"\n      <h3>سماع المسافات</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-peach\">\n          <h5>مسافات لحنية (صاعدة)</h5>\n          <p>تُعزف نغمتان الواحدة تلو الأخرى صعوداً: المازورة 1 تعطيك نغمة البداية (<code>F3–E4</code>)، والمازورة 2 تطلب منك تسمية القفزة الصاعدة.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>مسافات لحنية (هابطة)</h5>\n          <p>تهبط نغمتان الواحدة تلو الأخرى: تبدأ المازورة 1 من نغمة عليا (<code>F#4–F5</code>)، وتطلب المازورة 2 الهبوط — تحدٍّ كلاسيكي للأذن! يُقاس البعد من النغمة العليا. الكبير والصغير هنا يصفان حجم المسافات لا المقام: على بُعد ثالثة كبيرة تحت C تقع ⁦A♭⁩.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>مسافات هارمونية</h5>\n          <p>تُعزف النغمتان معاً في اللحظة نفسها. أصغِ إلى الاندماج مقابل التذبذب — وتعرض البطاقات المحلولة النغمتين معاً (مثلاً <code>C4 + G4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>مسافات فوق نغمة أساسية ممتدة (وتريات ➔ بيانو)</h5>\n          <p>تحافظ <strong>وسادة وتريات</strong> دافئة على النغمة الأساسية كأرضية هارمونية. وبعد برهة قصيرة، يعزف <strong>البيانو</strong> النغمة المستهدفة فوقها — مع منزلقين مخصصين لـ <strong>النغمة الأساسية الممتدة</strong> (افتراضياً 50%) و<strong>المسافة</strong> لموازنة الصوت في أي وقت.</p>\n        </div>\n      </div>\n\n      <h3>تمارين أخرى</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>دقة التنغيم:</strong> تُسمع نغمة ثانية فوق نغمة ممتدة. هل هي منخفضة أم مضبوطة أم مرتفعة؟</li>\n        <li><strong>قراءة المسافات:</strong> تظهر نغمتان على المدرج. اختر المسافة المناسبة.</li>\n        <li><strong>أصب الفواصل بصوتك:</strong> تُعزف نغمة البداية وتغني المسافة المعروضة. يستمع Lauscher عبر الميكروفون.</li>\n        <li><strong>اعزف الفواصل:</strong> اعزف المسافة المعروضة على لوحة مفاتيحك أو على لوحة المفاتيح على الشاشة.</li>\n      </ul>\n\n      <h3>المستويات: كبير، صغير، النطاق، كروماتي والوضع المخصص</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>المبتدئ (المستوى 1 في الكبير / الصغير 1):</strong> أربع مسافات ركيزة للتآلف الثلاثي: التطابق (<code>P1</code>)، الثالثة الكبيرة (<code>M3</code> في الكبير) أو الثالثة الصغيرة (<code>m3</code> في الصغير)، الخامسة التامة (<code>P5</code>)، والأوكتاف (<code>P8</code>).</li>\n        <li><strong>النصف السفلي 1–4 (المستوى 2 في الكبير / الصغير 2):</strong> التتراكورد السفلي (4 مسافات): التطابق (<code>P1</code>)، الثانية الكبيرة (<code>M2</code>)، الثالثة الكبيرة أو الصغيرة (<code>M3</code> / <code>m3</code>)، والرابعة التامة (<code>P4</code>).</li>\n        <li><strong>النصف العلوي 5–8 (المستوى 3 في الكبير / الصغير 3):</strong> التتراكورد العلوي (4 مسافات): الخامسة التامة (<code>P5</code>)، السادسة الكبيرة أو الصغيرة (<code>M6</code> / <code>m6</code>)، السابعة الكبيرة أو الصغيرة (<code>M7</code> / <code>m7</code>)، والأوكتاف (<code>P8</code>).</li>\n        <li><strong>جميع المسافات 1–8 (المستوى 4 في الكبير / الصغير 4):</strong> جميع المسافات الدياتونية الـ 8 من التطابق حتى الأوكتاف في الكبير أو الصغير الطبيعي.</li>\n        <li><strong>حسب النطاق:</strong> مجموعات ثابتة دون الأونيسون كما في كثير من الاختبارات: أولاً حتى الخامسة، ثم حتى الأوكتاف، وأخيراً مع التريتون.</li>\n        <li><strong>المستوى 5 – الكروماتي:</strong> جميع المسافات الـ 15 من التطابق حتى التاسعة الكبيرة (<code>M9</code>)، بما فيها كل المسافات الصغيرة والكبيرة والترايتون (<code>TT</code>).</li>\n        <li><strong>سلم وأنماط مخصصة (مدرّب المسافات المخصص):</strong> اختر <strong>نغمة أساس ثابتة</strong> (من <code>C</code> إلى <code>B</code>) أو <strong>عشوائية</strong>، وحدد أي <strong>سلم أو نمط كنسي</strong> (<em>كبير/أيوني</em>، <em>صغير طبيعي/هارموني/لحني</em>، <em>دوري</em>، <em>فريجي</em>، <em>ليدي</em>، <em>ميكسوليدي</em>، <em>لوكري</em>، <em>كروماتي</em>)، واختر <strong>النطاق</strong> (<em>مبتدئ</em>، <em>1–4</em>، <em>5–8</em>، <em>1–8</em>)، أو فعّل/عطّل كل مسافة على حدة — سواء في صفحة الفئة أو مباشرةً داخل التمرين عبر الشارة العلوية.</li>\n      </ul>\n\n      <h3>كيف تعمل رموز المسافات</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>الحرف = الصفة (تامة، كبيرة، صغيرة)، الرقم = مسافة السلم (<code>1</code>–<code>9</code>):</strong> يعدّ الرقم درجات السلم من نغمة البداية (<code>1</code> = تطابق، <code>2</code> = ثانية، <code>3</code> = ثالثة … حتى <code>9</code> = تاسعة)، بينما توضّح البادئة العرض الدقيق بأنصاف النغمات.</li>\n        <li><strong><code>P</code> = تام (Perfect):</strong> يُستخدم للتطابق (<code>P1</code>)، والرابعة (<code>P4</code>)، والخامسة (<code>P5</code>)، والأوكتاف (<code>P8</code>). المسافات التامة لا تنقسم إلى كبير/صغير — بل تنطبق بصفاء صوتي مفتوح.</li>\n        <li><strong><code>M</code> و <code>m</code> (دولي) أو <code>G</code> و <code>k</code> (ألماني):</strong> للثانيات (<code>2</code>)، والثالثات (<code>3</code>)، والسادسات (<code>6</code>)، والسابعات (<code>7</code>)، والتاسعات (<code>9</code>):<br>\n          – <strong>الحرف الكبير <code>M</code></strong> (<em>Major</em>، وبالألمانية <strong><code>G</code></strong> = <em>Groß</em>) يشير إلى النسخة الأوسع والأكثر إشراقاً (مثلاً <code>M3</code> / <code>G3</code> = ثالثة كبيرة، 4 أنصاف نغمات).<br>\n          – <strong>الحرف الصغير <code>m</code></strong> (<em>Minor</em>، وبالألمانية <strong><code>k</code></strong> = <em>klein</em>) يكون دائماً <strong>أضيق بنصف نغمة</strong>، أدفأ أو أكثر توتراً (مثلاً <code>m3</code> / <code>k3</code> = ثالثة صغيرة، 3 أنصاف نغمات). انتبه للفرق بين <code>m</code> و <code>M</code> — فهما صوتان مختلفان تماماً!</li>\n        <li><strong><code>TT</code> = ترايتون:</strong> نقطة المنتصف المكهربة ذات الـ 6 أنصاف نغمات التي تقسم الأوكتاف تماماً بين <code>P4</code> و <code>P5</code>.</li>\n      </ul>\n      <p><em>تبديل التدوين:</em> يمكنك التبديل بين <strong>الدولي (P / M / m)</strong> و<strong>الألماني (P / G / k)</strong> في أي وقت من <strong>إعدادات التطبيق ← التدوين الموسيقي ← تسمية المسافات</strong>.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>الغناء مع التمرين، المقارنة والاختبار</h4>\n        <p>شريحة <strong>غنِّ مع التمرين</strong> في الأعلى (مع وقفة دندنة اختيارية) تدعو صوتك للشعور بالمسافة. وفي الأسفل يعيد <strong>النغمة الأساسية</strong> نغمة البداية في أي وقت؛ وبعد الخطأ يعزف <strong>اختيارك</strong> و<strong>المطلوب</strong> المسافتين من نغمة البداية نفسها وفي الاتجاه نفسه. استخدم <strong>التكرار (Loop)</strong> للإعادة المستمرة (فعّل <strong>التالي تلقائياً</strong> في الإعدادات للانتقال المباشر عند الإصابة)، أو جرّب <strong>الاستماع فقط</strong> للمراجعة، أو خُض <strong>اختبار الفئة</strong> في الكبير أو الصغير أو كليهما معاً، أو الكروماتي، أو حسب النطاق، أو في مقامك المخصص.</p>\n      </div>\n    "},"chords":{"tagClass":"tag-sage","tag":"كيف يعمل • التآلفات","title":"كيف يعمل تدريب التآلفات","lead":"ابنِ تمييزاً فورياً لصفات التآلفات سواء عُزفت نغمةً بعد نغمة (أربيج صاعد أو هابط) أو معاً في وقت واحد — وتعلّم أيضاً تمييز أي نغمة من التآلف تستقر في الباس.","sections":"\n      <h3>التمارين</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>أربيج تآلف (صاعد ↗)</h5>\n          <p>تُعزف نغمات التآلف الواحدة تلو الأخرى من الأسفل إلى الأعلى لتتبع كل ثالثة وخامسة وسابعة بوضوح — وعند الحل يجمعها التطبيق في تآلف كامل متزامن.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>أربيج تآلف (هابط ↘)</h5>\n          <p>ينساب التآلف هابطاً من الأعلى إلى الأسفل. ممتاز لكسر عادات القراءة أحادية الاتجاه — وبعد الإجابة يُعزف التآلف الكامل المتزامن لكشف الهارمونية الموحّدة.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>تآلفات (متزامنة)</h5>\n          <p>تصدح ثلاث إلى خمس نغمات معاً كلون واحد. أصغِ إلى الإشراق العام أو التوتر — وتكشف البطاقات المحلولة أربيجاً صاعداً يعرض كل نغمة (مثلاً <code>C4 · E4 · G4 · B4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>انقلابات التآلفات</h5>\n          <p>ميّز أي نغمة من التآلف تشغل صوت الباس السفلي: <code>الباس: 1</code> (الوضع الأساسي)، <code>الباس: 3</code> (الانقلاب الأول)، <code>الباس: 5</code> (الانقلاب الثاني)، أو <code>الباس: 7</code> (الانقلاب الثالث). وتبقى طبقة الباس متمركزة في النطاق الأوسط لتحكم على توتر التوزيع لا على ارتفاع الصوت.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>نوع التآلف + الانقلاب</h5>\n          <p>حدّد الأمرين معًا: اضغط نوع التآلف والانقلاب بأي ترتيب – تُقيَّم الإجابة بمجرد اختيار الاثنين. الأزواج المستحيلة مثل ثلاثي في الانقلاب الثالث مقفلة؛ وبعد الخطأ يبقى الجزء الصحيح مختارًا.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>توزيعات الجاز</h5>\n          <p>أنصت إلى الثالثة والسابعة والنغمات المضافة في توزيعات متغيرة وحدّد نوع التآلف.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>اعزف الكوردات</h5>\n          <p>اعزف التآلف المعروض على لوحة مفاتيحك أو على لوحة المفاتيح على الشاشة، ولاحقاً مع الانقلابات والتآلفات السباعية أيضاً.</p>\n        </div>\n      </div>\n\n      <h3>صعوبة صفات التآلفات</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>المستوى التمهيدي – كبير أم صغير:</strong> هذان اللونان فقط، مشرق أو ناعم. مثالي قبل إضافة الناقص والزائد.</li>\n        <li><strong>المستوى 1 – التآلفات الثلاثية الأساسية:</strong> التآلفات الثلاثية الأربعة الجوهرية: الكبير (<code>maj</code>)، الصغير (<code>m</code>)، الناقص (<code>dim</code>)، والزائد (<code>aug</code>).</li>\n        <li><strong>المستوى 2 – السباعية والمعلّقة (Sus):</strong> يضيف المعلّق الرابع (<code>sus4</code>)، الدومينانت السباعي (<code>7</code>)، السابع الكبير (<code>maj7</code>)، والسابع الصغير (<code>m7</code>).</li>\n        <li><strong>المستوى 3 – السباعية الموسّعة:</strong> يضيف <code>sus2</code>، نصف الناقص (<code>m7♭5</code>)، الناقص الكامل (<code>°7</code>)، والصغير ذو السابعة الكبيرة (<code>m(maj7)</code>).</li>\n        <li><strong>المستوى 4 – الجاز والتوترات:</strong> جميع ألوان التآلفات الـ 15 بما فيها امتدادات الجاز الغنية مثل <code>maj9</code> و <code>7♭9</code> و <code>7♯9</code>.</li>\n        <li><strong>المستوى 5 – بأسلوب الامتحان، رباعي الأصوات:</strong> كبير، صغير، زائد، <code>7</code>، <code>maj7</code>، <code>m7</code>، <code>°7</code> وكذلك الكبير والصغير مع السادسة المضافة (<code>6</code>، <code>m6</code>) – في الوضع الأساسي، بأربعة أصوات في الوضع الضيق بين G3 وC6.</li>\n      </ul>\n\n      <h3>صعوبة الانقلابات</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>المستوى 1 – التآلف الثلاثي الكبير (3):</strong> الوضع الأساسي (<code>الباس: 1</code>)، الانقلاب الأول (<code>الباس: 3</code>)، والانقلاب الثاني (<code>الباس: 5</code>).</li>\n        <li><strong>المستوى 2 – الكبير والصغير (3):</strong> المواضع الثلاثة جميعها ممزوجة بين التآلفات الكبيرة المشرقة والصغيرة الدافئة.</li>\n        <li><strong>المستوى 3 – التآلفات السباعية (4):</strong> تآلفات سباعية من أربع نغمات (<code>7</code>، <code>maj7</code>، <code>m7</code>) تُدخل الانقلاب الثالث مع السابعة في الباس (<code>الباس: 7</code>).</li>\n        <li><strong>المستوى 4 – كبير وصغير وناقص (3):</strong> الآن مع الثلاثي الناقص أيضًا. الزائد مستبعد عمدًا: انقلاباته تبدو كتآلفات زائدة أخرى في الوضع الأساسي.</li>\n        <li><strong>المستوى 5 – رباعي الأصوات، الوضع الضيق:</strong> الباص مع ثلاثة أصوات عليا ضمن أوكتاف؛ وتُضاعف نغمة الباص.</li>\n        <li><strong>المستوى 6 – رباعي الأصوات، الوضع الواسع:</strong> تتوزع الأصوات العليا على أكثر من أوكتاف – كما في الكتابة الكورالية.</li>\n      </ul>\n\n      <h3>صعوبة نوع التآلف + الانقلاب</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>المستوى 1 – الثلاثيات:</strong> الكبير والصغير والناقص في الوضع الأساسي أو الانقلاب الأول أو الثاني.</li>\n        <li><strong>المستوى 2 – ثلاثيات رباعية الأصوات:</strong> التآلفات نفسها في الوضعين الضيق والواسع.</li>\n        <li><strong>المستوى 3 – التآلفات السباعية:</strong> <code>7</code> و<code>maj7</code> و<code>m7</code> و<code>ø7</code> مع الانقلاب الثالث.</li>\n        <li><strong>المستوى 4 – الثلاثيات والسباعيات:</strong> أنواع التآلفات السبعة كلها مختلطة، في الوضعين الضيق والواسع.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>نصائح للتمرين</h4>\n        <p>يعيد <strong>أساس التآلف</strong> نغمة الجذر في أي وقت؛ وبعد الخطأ يعزف <strong>اختيارك</strong> و<strong>المطلوب</strong> التآلفين على الأساس نفسه، وفي الانقلابات يعزل <strong>سماع نغمة الباس</strong> الصوت الأدنى بصفاء. يمكنك أيضاً تفعيل <strong>التكرار</strong> و<strong>الاستماع فقط</strong> و<strong>اختبار الفئة</strong>.</p>\n      </div>\n    "},"melody":{"tagClass":"tag-lilac","tag":"كيف يعمل • الألحان","title":"كيف يعمل تدريب الألحان","lead":"ادمج أذن الصولفيج مع الإحساس بالإيقاع مباشرةً على المدرج: بعد قفلة قصيرة ومازورة عدّ تسمع جملة وتحلّها نغمة بعد نغمة. وفي تمارين أخرى تقارن الجمل وتتبع صوتاً واحداً وتغني.","sections":"\n      <h3>حلّ الألحان بالسمع</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. القفلة، العدّ التمهيدي والمدرج الموسيقي:</strong> يرسّخ تتابع ثابت من 4 تآلفات (<code>I – vi – IV – V</code> في الكبير، <code>i – VI – iv – V</code> في الصغير) أذنك في السلم، تليه مازورة عدّ ثم جملة قصيرة تظهر مباشرةً على المدرج.</li>\n        <li><strong>2. أنماط قابلة للاختيار:</strong> في صفحة الفئة، اختر <strong>لحن إيقاعي</strong> (تظهر أزمنة النغمات مباشرةً على المدرج بينما تحلّ الطبقة)، أو <strong>إملاء مركّب</strong> (تحلّ الطبقة على لوحة المفاتيح <em>وكذلك</em> قيمة النغمة — <code>1/8</code>، <code>1/4</code>، <code>1/4.</code>، <code>1/2</code> — في الأسفل بأي ترتيب)، أو <strong>منتظم (أساسي)</strong> (أنصاف متساوية لبداية ميسّرة).</li>\n        <li><strong>3. اكتشاف المدرج خطوةً بخطوة:</strong> ما إن تُحلّ نغمة بالكامل، يظهر <strong>اسم الصولفيج</strong> (أو رقم الدرجة <code>1–7</code>) تحت المدرج وينتقل التركيز تلقائياً إلى علامة الاستفهام التالية.</li>\n        <li><strong>4. الإعادة والنقر المباشر على النغمات:</strong> انقر <strong>▶ تشغيل</strong> في أي وقت لإعادة سماع الجملة كاملة مع بقاء النغمات المحلولة ظاهرة. ويعزل <strong>إعادة النغمة</strong> (أو النقر على نغمة محلولة/حالية مباشرةً على المدرج) تلك النغمة وحدها مع مرجع نبضي قصير.</li>\n      </ul>\n\n      <h3>المستويات والسلالم وأدوات التحكم</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>المستوى 1 – Do–Fa:</strong> جمل قصيرة مأخوذة من التتراكورد السفلي (<code>Do, Re, Mi, Fa</code>).</li>\n        <li><strong>المستوى 2 – Sol–Do:</strong> جمل قصيرة مركّزة على فضاء التوتر العلوي (<code>Sol, La, Ti, Do</code>).</li>\n        <li><strong>المستوى 3 – السلم الكامل:</strong> جميع درجات الصولفيج السبع (من <code>Do</code> إلى <code>Do</code>).</li>\n        <li><strong>المستوى 4 – صغير هارموني:</strong> السلم الصغير مع رفع الدرجة السابعة لتصبح النغمة الحساسة (<code>Ti</code>).</li>\n        <li><strong>المستويان 5 و6 – جمل طويلة:</strong> نغمات أكثر وقفزات بين نغمات التآلف الثلاثي، أولاً في الكبير ثم في الصغير الهارموني.</li>\n        <li><strong>المقام والنطاق:</strong> فوق قائمة المستويات تختار <strong>C كبير / C صغير</strong> أو <strong>مقامات عشوائية</strong>، و<strong>أوكتاف واحد</strong> أو <strong>عدة أوكتافات</strong>. يُحسب التقدم لكل تركيبة على حدة. ويعرض «تدرّبت أيضاً على» عند كل مستوى التركيبات الأخرى التي تعرفها.</li>\n        <li><strong>المساعدات:</strong> فوق المدرج تتحكم في <strong>المقام</strong> و<strong>النبض: تشغيل/إيقاف</strong> و<strong>سرعة الإيقاع (BPM)</strong>؛ وتحته تجد <strong>القرار (Do)</strong> و<strong>التالي تلقائياً</strong> و<strong>الاستماع فقط</strong> و<strong>اختبار الفئة</strong>.</li>\n      </ul>\n\n      <h3>مقارنة الجمل والسمات الموسيقية</h3>\n      <p><strong>اكتشف التغيير:</strong> قارن بين A وB. في المستوى 3 تتكون كل مازورة من نبضتين. في المستوى 5 تسمع نسخة واحدة. عدّ من اليسار لتحديد النغمة الخاطئة في المدونة.</p>\n      <p><strong>السمات الموسيقية:</strong> هل يزداد الصوت أم يخفت؟ انتبه إلى الفواصل الصامتة لتمييز أسلوب الأداء وإلى الوقت بين بدايات النغمات لتحديد السرعة. تساعدك الثالثة فوق النغمة الأخيرة على تمييز السلم الكبير من الصغير.</p>\n\n      <h3>أصوات متعددة، جاز وغناء</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>تمييز الأصوات:</strong> تُسمع عدة أصوات معاً. اختر تدوين الصوت المطلوب.</li>\n        <li><strong>سؤالان عن المسموع:</strong> استمع إلى جملة وأجب عن السؤالين قبل التحقق.</li>\n        <li><strong>عبارات الجاز:</strong> موتيفات جاز قصيرة: تمييزها ثم إكمالها، وأخيراً إملاء السوينغ.</li>\n        <li><strong>أعد غناء صوت واحد:</strong> استمع إلى عدة أصوات، ثم غنِّ الصوت المطلوب دون مرافقة. يُحسب تتابع النغمات فقط.</li>\n        <li><strong>كرّر الألحان بصوتك:</strong> يعزف Lauscher لحناً قصيراً وتعيده غناءً. ويعطيك الميكروفون ملاحظة على كل نغمة.</li>\n      </ul>\n    "},"solfege":{"tagClass":"tag-sage","tag":"كيف يعمل • الصولفيج","title":"كيف يعمل الصولفيج الوظيفي","lead":"يبني الصولفيج المتحرك (Movable-Do) الأذن النسبية في كلٍّ من الكبير والصغير: تتعلّم تمييز كل درجة في السلم (Do–Ti، أو Do–Re–Me–Fa–Sol–Le–Te، أو أرقام الدرجات) من توترها الخاص وجاذبيتها داخل السلم.","sections":"\n      <h3>كيف تسير كل جولة</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. القفلة السياقية:</strong> يضبط تتابع مرجعي قصير أذنك بصفاء داخل السلم — <code>I – vi – IV – V</code> في الكبير أو <code>i – VI – iv – V</code> في الصغير.</li>\n        <li><strong>2. الدرجة المستهدفة:</strong> بعد وقفة وجيزة، تسمع درجة واحدة منفردة من نطاق السلم النشط.</li>\n        <li><strong>3. اعزفها على لوحة المفاتيح:</strong> تحمل المفاتيح النشطة وحدها التسميات (الكبير: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>، الصغير: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em>، أو <em>أرقام الدرجات</em> اختيارياً)، محاطة بمفتاح حدودي واحد على كل جانب؛ وتبقى المفاتيح غير النشطة خافتة.</li>\n        <li><strong>4. أخطاء صامتة وحلّ طبيعي:</strong> تُميَّز المفاتيح الخاطئة بصمت حتى تبقى ذاكرتك النغمية صافية. وعند إصابة المفتاح الصحيح، يضيء ويعزف حلّه الوظيفي عائداً إلى القرار (<code>Do–Fa</code> هبوطاً، و<code>Sol–Ti/Te</code> صعوداً).</li>\n      </ul>\n\n      <h3>أصب الدرجات بصوتك</h3>\n      <p>هنا تغني بنفسك: بعد القفلة تظهر درجة وتصيبها بصوتك. يستمع Lauscher عبر الميكروفون.</p>\n\n      <h3>الكبير والصغير والسلم المخصص (تدرّج المستويات)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>المستويان 1 و 2 – أنصاف السلم (4 نغمات لكل منهما):</strong> مرحلتا بداية سلسة بـ 4 مفاتيح نشطة فقط — أولاً النصف السفلي <code>Do–Fa</code>، ثم النصف العلوي <code>Sol–Do</code> في <code>دو الكبير</code> أو <code>دو الصغير</code> الثابت.</li>\n        <li><strong>المستويان 3 و 4 – السلم الكامل (أوكتاف واحد):</strong> جميع الدرجات الـ 7 في <code>دو الكبير</code> / <code>دو الصغير</code> الثابت (المستوى 3) أو سلم عشوائي ثابت طوال الجلسة (المستوى 4).</li>\n        <li><strong>المستويان 5 و 6 – متعدد الأوكتافات:</strong> تقفز الدرجات المستهدفة إلى أوكتافات أدنى أو أعلى — في <code>دو الكبير</code> / <code>دو الصغير</code> الثابت (المستوى 5) أو سلم عشوائي ثابت (المستوى 6).</li>\n        <li><strong>المستويان 7 و 8 – تحويلات السلم:</strong> كل سؤال محلول ينتقل إلى سلم جديد تماماً — أولاً ضمن أوكتاف واحد (المستوى 7)، ثم عبر أوكتافات متعددة (المستوى 8).</li>\n        <li><strong>تكافؤ كامل بين الكبير والصغير:</strong> جميع المستويات متاحة بتماثل تام لكلٍّ من الكبير والصغير الطبيعي.</li>\n        <li><strong>سلم مخصص (كبير وصغير):</strong> اختر بحرية بين الكبير والصغير، وأيّاً من السلالم الـ 12 (أو عشوائي)، ونطاق السلم (<code>Do–Fa</code>، <code>Sol–Do</code>، <code>السلم الكامل</code>)، ونطاق الأوكتاف — قبل البدء أو في أي وقت عبر الشارة القابلة للنقر أعلى التمرين.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>المساعدات، الغناء مع التمرين، التسميات والاختبار</h4>\n        <p>في الأعلى تدعوك شريحة <strong>غنِّ مع التمرين</strong> (مع وقفة دندنة اختيارية) للغناء عودةً إلى Do / 1، وبجانبها مباشرةً <strong>BPM</strong>. وفوق لوحة المفاتيح تجد <strong>شارة السلم</strong> (انقرها لسماع التآلف الثلاثي الكبير أو الصغير للقرار) و<strong>القرار (Do)</strong> و<strong>إعادة النغمة</strong>. وفي الأسفل يكرر زر <strong>التكرار (Loop)</strong> النغمة المستهدفة كل 3 ثوانٍ، ويكشف <strong>الاستماع فقط</strong> الحلّ ويحلّه تلقائياً. بدّل بين <strong>المقاطع</strong> و<strong>الأرقام</strong> (<code>1–7</code> / <code>♭3, ♭6, ♭7</code>) أو <strong>التالي تلقائياً</strong> في أي وقت من <strong>إعدادات التطبيق</strong> — وخُض <strong>اختبار الفئة</strong> في الكبير والصغير والأنصاف والمختلط أو سلمك المخصص.</p>\n      </div>\n    "},"rhythm":{"tagClass":"tag-sage","tag":"كيف يعمل • الإيقاع","title":"كيف يعمل تدريب الإيقاع","lead":"تدرّب على النبض والميزان، والإملاء الإيقاعي، والنقر بالسماع ومن النوتة، وتوقيت الغروف — على مدرج أحادي الخط وبالسرعة (BPM) التي تختارها.","sections":"\n      <h3>نظرة على التمارين</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>التعرّف على الوزن &amp; المقياس الإيقاعي:</strong> استمع لمازورتين من الإيقاع (مع نبضة <code>1</code> مُبرزة) وميّز بين <code>4/4</code> و <code>3/4</code> (المستوى 1)، و<code>2/4</code> و <code>6/8</code> (المستوى 2)، والأوزان الفردية <code>5/4</code> و <code>7/8</code> (المستوى 3). استخدم <strong>نبض الأرباع</strong> في أي وقت كمرجع محايد.</li>\n        <li><strong>إملاء إيقاعي:</strong> بعد مازورة عدّ واحدة يُعزف إيقاع على الكلافيس. حتى المستوى 4 تحلّ نمطاً واحداً نبضة بعد نبضة: من الأرباع والأثمان والسكتات، مروراً بالأوف بيت والثلاثيات، إلى أجزاء الستة عشر والسنكوب. ومن المستوى 5 تسمع عدة مازورات وتختار لكل منها التدوين المناسب. ويساعدك <strong>المترونوم (1–4)</strong> و<strong>إعادة النبضة</strong> أو <strong>أعد المازورة</strong> و<strong>التالي تلقائياً</strong>.</li>\n        <li><strong>النبض والصدى:</strong> انقر مع النبض حتى تمتلئ جميع الخانات. ولاحقاً تحدد الميزان أيضاً أو تعيد مازورتين.</li>\n        <li><strong>النقر الإيقاعي:</strong> يعدّ Lauscher ويعزف النمط، ثم تعيد الإيقاع على <strong>لوحة النقر</strong> (أو بمفتاح <code>المسافة</code>). ويساعدك <strong>النقر</strong> و<strong>سماع الإيقاع</strong>؛ وفي المستوى 4 (<em>إيقاع أعمى</em>) يصمت النقر أثناء دورك.</li>\n        <li><strong>نقر الإيقاع من النوتة:</strong> هنا لا يُعزف شيء مسبقاً. اقرأ الإيقاع مباشرةً من المدرج وانقره مع المترونوم بعد مازورة عدّ (المستوى 4: <em>دون مترونوم</em>).</li>\n        <li><strong>الخط الزمني:</strong> بعد النقر ترى لكل ضربة هل كانت <code>دقيق</code> أو <code>قريب</code> أو <code>فائت</code> أو <code>زائد</code>.</li>\n        <li><strong>الإيقاع، النبرات &amp; التوقيت الدقيق:</strong> يميّز المستوى 1 <em>أنماط الغروف</em> (مارش، باكبيت، سنكوب، سوينغ، 3 ضد 2)، ويجد المستوى 2 <em>نبرة الجرس المعاكسة</em> (<code>1</code>–<code>4+</code>)، ويدرّب المستوى 3 <em>التوقيت الدقيق (±55 ms)</em> والمستوى 4 <em>التوقيت الاحترافي (±28 ms)</em> (متعجّل، في قلب النبضة، أم متأخر قليلاً).</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>نصائح التمرين واختبار الفئة</h4>\n        <p>ابدأ <strong>النقر الإيقاعي</strong> مع تشغيل <strong>مساعد النقرة</strong> حول 80–95 BPM وفعّل <strong>التالي تلقائياً</strong> إذا رغبت. وما إن يرسخ إحساسك بالزمن، انتقل إلى <strong>الوضع الأعمى</strong> أو <strong>النقر من النوتة بلا مترونوم</strong> أو <strong>الاستماع فقط</strong> أو <strong>اختبار الفئة</strong>.</p>\n      </div>\n    "},"production":{"tagClass":"tag-lilac","tag":"كيف يعمل • الإنتاج والمكساج","title":"كيف يعمل تدريب الإنتاج والمكساج","lead":"درّب أذن الاستوديو لديك من الأساسيات وصولًا إلى مزيج الفرقة: موجات جيبية نقية ومعادل EQ في الضوضاء الوردية، إلى جانب توزيع البانوراما والمجال الستيريو، وتعزيز/خفض الـ EQ، وتوازن الصوت، وعمق الصدى، والضغط على إيقاعات حقيقية متعددة المسارات.","sections":"\n      <h3>التمارين</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>تمييز الترددات (موجة جيبية):</strong> اسمع نغمة جيبية متوازنة الشدة بين تحت-الباص (<code>63 Hz</code>) والهواء العالي (<code>12 kHz</code>) عبر <strong>5 نطاقات</strong> أو <strong>8 نطاقات أوكتاف</strong> أو <strong>12 نطاقًا</strong> وصنّفها. انقر <strong>«مرجع: 1 kHz»</strong> في أي وقت لإعادة معايرة أذنك.</li>\n        <li><strong>تعزيز EQ في الضوضاء الوردية:</strong> في <strong>التمرين الحر</strong>، تبدأ الضوضاء الوردية فورًا وبشكل متواصل مع معادل EQ الهدف المعزّز (المستوى 1: EQ عريض <code>+10 dB / Q 1.6</code>، المستوى 2: EQ أوكتاف <code>+8.5 dB / Q 2.6</code>، المستوى 3: دقيق <code>+7 dB / Q 4.2</code>). بدّل في أي وقت إلى الضوضاء المحايدة عبر بطاقة <strong>محايد</strong> العلوية أو زر <strong>«سماع المحايد»</strong>. وفي وضع <strong>الاستماع فقط</strong>، يشغّل التطبيق <em>الضوضاء المحايدة</em> بإيجاز أولًا، ثم <em>تعزيز الـ EQ</em> لفترة أطول قبل كشف النطاق تلقائيًا.</li>\n        <li><strong>المجال الستيريو والبانوراما:</strong> استمع لتوزيعات فرقة قصيرة متعددة المسارات (مثل <em>سول-فانك، بوب أكوستيك، جاز بوسا، تشامبر بوب</em>) وحدّد موقع الآلة المطلوبة بين اليسار واليمين: <strong>المستوى 1</strong> يسأل عن <strong>5 مناطق</strong> (<code>L 100 %</code> إلى <code>R 100 %</code>)، و<strong>المستوى 2</strong> يدقّق إلى <strong>7 درجات</strong>، و<strong>المستوى 3</strong> يستخدم <strong>منزلقًا متدرجًا</strong> (هامش <code>±15 %</code>)، و<strong>المستوى 4</strong> يتيح لك وضع <strong>3 آلات معًا</strong> على المسرح. يعمل <strong>التكرار (Loop)</strong> تلقائيًا؛ وبـ<strong>«اختبار L / R»</strong> تفحص جهتي السماعات، وبعد الحل يعرض <strong>المسرح نصف الدائري</strong> و<strong>«المزيج الكامل» / «منفرد (Solo)»</strong> المزيج بأكمله.</li>\n        <li><strong>EQ في مزيج الفرقة (Boost وCut):</strong> اسمع تدخلات الـ EQ البارامتري مباشرة على مجموع الفرقة أو على مسار منفرد — من <strong>5 نطاقات رئيسية (+Boost)</strong> عبر <strong>Boost وCut</strong> و<strong>7 نطاقات</strong> وصولًا إلى <strong>مسار منفرد في المزيج</strong> (مع تبديل A/B حيّ مقابل <strong>محايد</strong> ومقارنة <strong>منفرد (Solo)</strong> بعد الحل).</li>\n        <li><strong>توازن الصوت:</strong> قدّر انحرافات مستوى آلة ما في <strong>5 أو 7 مناطق dB</strong>، أو اسحب في <strong>المستويين 3 و4</strong> آلة أو اثنتين عبر <strong>منزلقات حية</strong> بدقة إلى توازن المرجع المتناسق (هامش <code>±1.5 dB</code>).</li>\n        <li><strong>عمق الصدى والفضاء:</strong> التقط البُعد الثالث في المزيج — مدى قرب الآلة أو عمقها في الفضاء (<strong>3 أو 4 طبقات عمق</strong>)، وميّز <strong>أحجام الغرف</strong> (<em>جاف · غرفة صغيرة · لوح (Plate) · قاعة كبيرة</em>)، ورتّب في <strong>المستوى 4</strong> <strong>3 آلات</strong> من الأمام إلى الخلف داخل الفضاء.</li>\n        <li><strong>الضغط والديناميكا:</strong> درّب سماع الديناميكا دون خدعة العلوّ (مع تعويض علوّ تلقائي): تعرّف في <strong>مقارنة A/B</strong> على المزيج المضغوط، وميّز <strong>مقدار الضغط</strong> و<strong>زمن الهجوم (Attack)</strong> (<em>سريع / ناعم</em> مقابل <em>بطيء / خاطف</em>) و<strong>طابع الديناميكا</strong> (<em>خاطف · سلس · نابض</em>) — مع منحنى الاستجابة ومؤشّر خفض الكسب (GR) الحيّ بعد الحل.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>السماعات، حماية السمع والاختبار</h4>\n        <p>لتمرين <strong>المجال الستيريو والبانوراما</strong> يُنصح باستخدام <strong>سماعات رأس</strong> مغلقة أو مفتوحة (أو سماعات استوديو مضبوطة جيدًا)؛ كما عُويرت تمارين مزيج الفرقة لتبقى واضحة أثناء التنقّل على الأجهزة المحمولة. ويحمي أذنيك محدّد أمان -14 dBFS وتعويض تساوي العلوّ حول 2–4 kHz وتلاشٍ ناعم لتجنّب القمم المرهقة. وبعد الإخفاقات تساعدك <strong>لماذا؟ (مع الإجابة)</strong> والمقارنة المباشرة مع <strong>محايد</strong>، وفي المجال الستيريو <strong>رفع التركيز</strong> اللطيف للآلة المطلوبة. وعندما تصبح واثقًا، اختبر نفسك في <strong>اختبار الفئة</strong> — وصولًا إلى اختبارات مكس الاستوديو في <strong>المستوى 5 (الـ EQ والتوازن)</strong> و<strong>المستوى 6 (الفضاء والديناميكا)</strong>.</p>\n      </div>\n    "},"modes":{"tagClass":"tag-peach","tag":"كيف يعمل • السلالم والأنماط","title":"كيف يعمل تدريب السلالم والأنماط","lead":"تجاوز الحفظ الجاف لأشكال الأصابع: اسمع كل نمط كنسي بلونه الموسيقي الحيّ — مرتكزاً على أساس واحد أو منقولاً عبر السلالم، مع وسادة وتريات اختيارية ممتدة في الأسفل.","sections":"\n      <h3>نظرة على التمارين</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>التعرّف على النمط / السلم:</strong> تصدح أولاً <strong>خامسة ارتكاز</strong> محايدة (الأساس + الخامسة، بلا ثالثة عن قصد)، يليها السلم الصاعد من 8 نغمات: يعلّم المستوى 1 أربعة أنماط أساسية (<code>الأيوني، الإيولي، الدوري، الميكسوليدي</code>)، ويغطي المستوى 2 جميع السبعة على <code>C</code>، بينما يغيّر المستوى 3 نغمات الأساس.</li>\n        <li><strong>النغمة المميِّزة &amp; اللون الصوتي:</strong> بعد خامسة الارتكاز، تبرز التفافة لحنية النغمة المميزة لكل نمط (<code>♯4</code> الليدي، <code>♭7</code> الميكسوليدي، <code>♮6</code> الدوري، <code>♭2</code> الفريجي، أو الحساسة <code>♮7</code> في <strong>الصغير الهارموني</strong>) عبر الأنماط الكبيرة (المستوى 1)، والأنماط الصغيرة (المستوى 2)، وجميع السبعة + الصغير الهارموني على أساسات عشوائية (المستوى 3).</li>\n        <li><strong>القفلات النمطية &amp; حلقات التآلفات:</strong> استمع لتتابعات قصيرة ومميزة من التآلفات (<code>i – IV</code> دوري، <code>I – ♭VII</code> ميكسوليدي، <code>I – II</code> ليدي، <code>i – ♭II</code> فريجي) — بدءاً من 4 دورات قياسية على <code>C</code> (المستوى 1) حتى جميع الدورات الست المنقولة (المستوى 2). دورة التآلفات هنا تتابع قصير من التآلفات يكشف لون النمط.</li>\n        <li><strong>عزف السلالم والمقامات:</strong> اعزف السلم المعروض خطوة خطوة صعوداً على لوحة مفاتيحك أو على لوحة المفاتيح على الشاشة. بعد الكبير والصغير تأتي المقامات الكنسية، ثم الصغير الهارموني واللحني والسلالم الخماسية.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>وسادة الأساس، خامسة الارتكاز والمقارنة</h4>\n        <p>فكّر بشكل متوازٍ لا نسبي: قارن الأنماط البادئة من <strong>الأساس نفسه</strong> (مثلاً <strong>دو الأيوني</strong> مقابل <strong>دو الميكسوليدي</strong>). فعّل <strong>«وسادة الأساس: تشغيل/إيقاف»</strong> أعلى المنصة لاستمرار نغمة وتريات دافئة تحت أي تمرين؛ وانقر <strong>«خامسة الارتكاز»</strong> (أو البطاقة الجانبية) في أي وقت، وبعد الخطأ استخدم <strong>اختيارك</strong> و<strong>المطلوب</strong> لسماع النمطين فوق الأساس نفسه تماماً. كما تتوفر <strong>التكرار</strong> و<strong>الاستماع فقط</strong> و<strong>اختبار الفئة</strong>.</p>\n      </div>\n    "},"warmup":{"tagClass":"tag-sage","tag":"كيف يعمل • الإحماء الصوتي","title":"كيف يعمل الإحماء الصوتي الموجَّه","lead":"مصمّم لبروفات الجوقات ودروس الغناء والتمرين المنزلي: اختر واحداً من 5 نطاقات صوتية (SATB) وابدأ أيّاً من 5 برامج منظّمة — مع كرة تنفّس إيقاعية ولوحة مفاتيح حيّة وتحكم فوري بالسلم.","sections":"\n      <h3>5 برامج قابلة للاختيار و 4 مراحل إحماء</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>5 برامج للاختيار بينها:</strong> اختر <strong>إحماء صوتي كامل (5 دقائق)</strong> (جميع المراحل الـ 4، 11 خطوة تشمل سلالم كبيرة وصغيرة)، أو <strong>إحماء مختصر (~3 دقائق)</strong> لافتتاح سريع للدرس، أو <strong>السلالم (كبير وصغير)</strong>، أو <strong>تمرين الأربيج والانتقال الطبقي</strong> للمرونة، أو <strong>تنفّس الجوقة وضبط الطبقة</strong>.</li>\n        <li><strong>المرحلة 1 – التنفّس والجسد:</strong> كرة تنفّس منتظمة على <code>ffff / ssss</code> ونبضات نطق إيقاعية لطيفة (<code>P – T – K</code>) توقظ دعم التنفّس دون أي ضغط على الحنجرة.</li>\n        <li><strong>المرحلة 2 – الرنين والتموضع:</strong> دندنة مريحة / اهتزاز الشفاه (<code>Mmm / Brrr</code>) وتنهيدات هابطة من خمس نغمات (<code>5–4–3–2–1</code>) تمزج رنين الصدر والرأس بلطف.</li>\n        <li><strong>المرحلتان 3 و 4 – السلالم والأربيج والاندماج الجوقي:</strong> سلالم أوكتاف كاملة في <strong>الكبير وكذلك الصغير الطبيعي والهارموني واللحني</strong> إضافةً إلى أربيج التآلفات والأوكتافات تنتقل تلقائياً بنصف نغمة ضمن نطاقك المختار (<strong>متوسط الجوقة، سوبرانو، ألتو، تينور، أو باس</strong>)، يليها تحوّل الحروف الصوتية (<code>Oo → Oh → Ah → Eh → Ee</code>) وتآلف ختامي متدرج SATB.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>أدوات التدريس الحية ولوحة المفاتيح</h4>\n        <p>استخدم الشرائح العلوية في أي وقت لتبديل <strong>النطاق الصوتي (SATB)</strong> و<strong>الصوت</strong> (بيانو، بيانو + صوت، أو صوت) و<strong>السرعة</strong>، أو اقفز مباشرةً بين الأقسام عبر <strong>أزرار المراحل</strong>. انقر <strong>«−1 / +1 نصف نغمة»</strong> و<strong>«إعادة»</strong> أثناء التمرين، أو اعزف نغمات مرجعية منفردة مباشرةً على <strong>لوحة المفاتيح الحية</strong> في الأسفل.</p>\n      </div>\n    "},"notation":{"tagClass":"tag-sage","tag":"كيف يعمل • التدوين وقراءة النوتة","title":"كيف يعمل تدريب قراءة النوتة الفورية","lead":"اقرأ النغمات والمسافات والتآلفات في مفاتيح مختلفة، واكتبها بنفسك، ودوّن ما تسمعه.","sections":"\n      <h3>قراءة النوتات</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>نغمات مفردة:</strong> في <strong>مفتاح صول</strong> و<strong>مفتاح فا</strong> و<strong>مفتاح ألتو</strong> و<strong>مفتاح التينور</strong> و<strong>مزيج المفاتيح</strong> (يتبدل كل 3 نغمات مع معاينة صغيرة للمفتاح) و<strong>المدرج المزدوج</strong> (صول + فا مرتبطين بقوس البيانو)، يحدد الشريط الأيسر النغمة المستهدفة. اعزفها على لوحة المفاتيح أدناه لسماع أوكتافها الحقيقي والتقدم في التدفق.</li>\n        <li><strong>قراءة التآلفات:</strong> تظهر تآلفات ثلاثية وسباعية متراكبة على المدرج. وبدلاً من المفاتيح الفردية، اختر <strong>بطاقات رموز التآلف</strong> المطابقة (مثل <code>E, Em, E7, Esus4</code>): المستوى 1 (ثلاثية في مفتاح صول)، المستوى 2 (ثلاثية في مفتاح فا)، المستوى 3 (انقلابات في المفتاحين)، والمستوى 4 (جميع الأنواع والسباعية).</li>\n        <li><strong>قراءة المسافات:</strong> تتجاور النغمتان في المسافة اللحنية وتتراكبان في المسافة الهارمونية. احسب النغمتين. بدءًا من المستوى الثالث حدّد نوع المسافة أيضًا. يتغير السلم العشوائي بعد كل ثمانية أزواج.</li>\n        <li><strong>قراءة المقامات:</strong> اقرأ جملاً كاملة مع دليل المقام في بداية المدرج.</li>\n        <li><strong>الغناء من النوتة:</strong> تسمع النغمة الأولى ثم تغني النوتات بسرعتك الخاصة. ويتحقق الميكروفون من طبقات النغمات.</li>\n        <li><strong>الأخطاء والتخطي:</strong> تُميَّز المفاتيح أو البطاقات الخاطئة كأخطاء وتوقف الصف مؤقتاً لتتفحص الموضع أو المفتاح أو الانقلاب بهدوء. انقر <strong>تخطّي</strong> لرؤية الإجابة والمتابعة.</li>\n      </ul>\n\n      <h3>الكتابة بنفسك</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>كتابة المسافات:</strong> ضع النغمة الثانية على المدرج، واختر علامة تحويلها ثم تحقق منها.</li>\n        <li><strong>كتابة التآلفات:</strong> أضف النغمات الناقصة فوق الباص في وضع متقارب. ولتغيير نغمة، حدّدها في الأسفل.</li>\n        <li><strong>كتابة السلالم:</strong> النغمات الثماني موجودة بالفعل. أضف علامات الدييز والبيمول الناقصة، واستمع إلى سلمك قبل التحقّق منه.</li>\n      </ul>\n\n      <h3>الإملاءات</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>فجوات اللحن:</strong> استمع إلى اللحن كاملاً، واختر فجوة وضع طبقة النغمة على المدرج. الإيقاع معطى.</li>\n        <li><strong>تدوين الإيقاع:</strong> اكتب كل مازورة بحرية على خط الإيقاع: القيم والسكتات والنقاط والأربطة والثلاثيات.</li>\n        <li><strong>إملاء لحني (حر):</strong> اختر قيمة النغمة وضع طبقتها على المدرج. هنا تكتب الإيقاع والنغمات بنفسك.</li>\n        <li><strong>إملاء بصوتين:</strong> يُسمع صوتان معاً. في البداية تدوّن أحدهما، ثم كليهما.</li>\n      </ul>\n\n      <h3>نظرية الموسيقى والتابلاتشر</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>تحديد السلم:</strong> حدّد السلم من دليل المقام. قد يدل الدليل نفسه على سلم كبير أو صغير.</li>\n        <li><strong>تمييز السلم:</strong> تكشف أنصاف الأبعاد النوع.</li>\n        <li><strong>قراءة الميزان:</strong> يشير كل قوس إلى نبضة واحدة. في ميزان 2/2 (ألا بريفي) نبضتان بقيمة نصف نغمة، وفي 4/4 أربع نبضات بقيمة ربع نغمة.</li>\n        <li><strong>الرموز وتعليمات الأداء:</strong> الديناميكية والسرعة والنطق الموسيقي والزخارف وعلامات المسار مثل <strong>Segno</strong> و<strong>Coda</strong>. للرجوع إليها افتح <strong>علامات الأداء والرموز</strong> في قسم المعرفة، مع أمثلة صوتية.</li>\n        <li><strong>تابلاتشر:</strong> اقرأ الأرقام والتآلفات للغيتار والباص، وضع الأصابع، ودوّن الجمل بالسمع. وللتابلاتشر إرشاداته الخاصة.</li>\n      </ul>\n\n      <h3>مستويات الصعوبة ودليل المقام</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>نغمات مفردة:</strong> المستوى 1 (5 خطوط و 4 فراغات)، المستوى 2 (<code>±2 خط إضافي</code>)، المستوى 3 (<code>±3 خطوط إضافية</code>)، والمستوى 4 مع علامات تحويل محلية (<code>♯</code>/<code>♭</code>) أو <strong>علامات البيكار الملغية (<code>♮</code>)</strong> عند تفعيل دليل المقام — بالتسمية الدولية (<code>B / B♭ / F♯</code>) أو الألمانية (<code>H / B / Fis</code>).</li>\n        <li><strong>دليل المقام (1–6 ♯/♭):</strong> اختر أي سلم فردي أو مجموعة متناوبة (سهل، متوسط، الكل 12) في صفحة التدوين أو عبر شريحة <strong>السلم</strong> الحية في الأعلى. وتظهر علامات الدييز والبيمول عند المفتاح فقط تماماً كالنوتة الحقيقية.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>التحكم بالصوت، الاستماع فقط والاختبار</h4>\n        <p>فوق منطقة الإدخال، يتيح لك <strong>صوت النغمات: تشغيل/إيقاف</strong> كتم التشغيل تماماً للتدرب الصامت على قراءة النوتة. وفي الأسفل، يمنح <strong>▶ سماع النغمة</strong> / <strong>▶ سماع التآلف</strong> تلميحاً صوتياً اختيارياً في التمرين الحر — بينما يتحول داخل <strong>اختبار الفئة</strong> إلى <strong>▶ نغمة الارتكاز</strong> (<code>G4</code> / <code>F3</code> / <code>C4</code>) حتى لا يكشف الإجابة. وعلى الجانب، يشغّل <strong>الاستماع فقط</strong> قراءة تلقائية بالسرعة التي تختارها (من <em>بطيء جداً</em> إلى <em>سريع جداً</em>).</p>\n      </div>\n    "},"tablature":{"tagClass":"tag-sage","tag":"كيف يعمل • التابلاتشر","title":"كيف يعمل تمرين «قراءة التابلاتشر»","lead":"يريك التابلاتشر أين تضع أصابعك. هنا تتعلّم تسمية الوتر والنغمة.","sections":"\n      <h3>كيف تسير الجولة</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. انظر إلى الرقم الأول:</strong> السؤال دائمًا عن الرقم الأول البارز. أما الأرقام الباهتة بعده فتأتي لاحقًا.</li>\n        <li><strong>2. أجب:</strong> في المستوى 1 تنقر على الوتر، وابتداءً من المستوى 2 على النغمة في لوحة المفاتيح. لا أهمية للأوكتاف.</li>\n        <li><strong>3. استمع:</strong> بعد الإجابة الصحيحة ترنّ النغمة ويتقدّم الصف. وبزر <strong>سماع النغمة</strong> تسمعها قبل أن تجيب.</li>\n        <li><strong>4. الأخطاء:</strong> تريك المنصة كيف تصل بالعدّ إلى الحل. ويعود الموضع نفسه لاحقًا.</li>\n      </ul>\n\n      <h3>المستويات الأربعة</h3>\n      <ul class=\"article-steps-list\">\n        <li data-tab-instrument=\"guitar\"><strong>المستوى 1، الخطوط والأوتار:</strong> في الأعلى وتر e الحاد، وفي الأسفل وتر E الغليظ. الوتر 1 هو الأكثر حدّة.</li>\n        <li data-tab-instrument=\"bass\"><strong>المستوى 1، الخطوط والأوتار:</strong> في الأعلى وتر G الحاد، وفي الأسفل وتر E الغليظ. الوتر 1 هو الأكثر حدّة.</li>\n        <li><strong>المستوى 2، النغمات حتى الحاجز 3:</strong> عُدّ صعودًا من الوتر المفتوح، فكل حاجز نصف نغمة.</li>\n        <li><strong>المستوى 3، الوضعية الأولى مع ♯ و♭:</strong> تنضم الآن كل النغمات حتى الحاجز 4.</li>\n        <li data-tab-instrument=\"guitar\"><strong>المستوى 4، الحواجز من 5 إلى 12:</strong> الحاجز 5 يعطي صوت الوتر المفتوح التالي الأكثر حدّة، وعلى وتر G يكون ذلك عند الحاجز 4. عند الحاجز 12 يعود اسم الوتر من جديد.</li>\n        <li data-tab-instrument=\"bass\"><strong>المستوى 4، الحواجز من 5 إلى 12:</strong> الحاجز 5 يعطي صوت الوتر المفتوح التالي الأكثر حدّة. عند الحاجز 12 يعود اسم الوتر من جديد.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>التمرّن بلا صوت</h4>\n        <p>بزر <strong>صوت النغمة: تشغيل/إيقاف</strong> فوق الإجابات توقف النغمة التي تلي الإجابة. أما <strong>الاستماع فقط</strong> فيعزف الأرقام واحدًا تلو الآخر ويخبرك بالحل.</p>\n      </div>\n    "},"tablature-ear":{"tagClass":"tag-sage","tag":"كيف يعمل • التابلاتشر","title":"كيف يعمل تمرين «التابلاتشر بالسمع»","lead":"تسمع جملة قصيرة وتتحقق أي تابلاتشر يطابقها. هكذا تلاحظ الرقم الخاطئ حتى في تابلاتشر من الإنترنت.","sections":"\n      <h3>كيف تسير الجولة</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. استمع:</strong> انقر على <strong>تشغيل</strong>. تبدأ التابلاتشر الثلاثة من الموضع نفسه. زر <strong>نغمة البداية</strong> يعزف النغمة الأولى فقط، وزر <strong>الجملة</strong> يعيد كل شيء.</li>\n        <li><strong>2. قارن:</strong> ابحث عن المواضع التي يختلف فيها التابلاتشر، وأنصت جيدًا عندها تمامًا.</li>\n        <li><strong>3. أجب:</strong> انقر على التابلاتشر المطابق. بعدها تُعزف الجملة مرة أخرى وتتحرك العلامة معها. وبنقرة واحدة تنتقل فورًا إلى التالي.</li>\n        <li><strong>4. الأخطاء:</strong> يظهر إطار حول الرقم المختلف. وبزرّي <strong>اختيارك</strong> و<strong>مطلوب</strong> تسمع الاثنين وتقارن بينهما. وتعود الجملة نفسها لاحقًا.</li>\n      </ul>\n\n      <h3>المستويات الأربعة</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>المستوى 1، صعود أم هبوط:</strong> ثلاث نغمات أو أربع. المهم أين يصعد اللحن وأين يهبط.</li>\n        <li><strong>المستوى 2، الحاجز بدقة:</strong> خمس نغمات. ينحرف رقم واحد بمقدار حاجز أو حاجزين، أو تتبادل نغمتان موضعيهما.</li>\n        <li><strong>المستوى 3، ألحان قصيرة مع الإيقاع:</strong> مازورة واحدة بعد أربع نقرات خافتة. تبيّن السيقان والروابط أي النغمات قصيرة.</li>\n        <li><strong>المستوى 4، العثور على الخطأ:</strong> الآن يوجد تابلاتشر واحد فقط، وفيه رقم خاطئ. اعثر على النغمة التي يختلف صوتها. النغمة الأولى صحيحة دائمًا. وبعد الخطأ تقارن بين <strong>المكتوب</strong> و<strong>المعزوف</strong>.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>سريع جدًا؟</h4>\n        <p>اخفض السرعة. الدندنة تساعدك: حين تغنّي نغمة، يسهل عليك أن تلاحظ إن كانت التالية أعلى أم أخفض.</p>\n      </div>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>سماع النغمات الغليظة جيدًا</h4>\n        <p>يفضّل ارتداء السماعات. فسماعة الهاتف لا تُخرج نغمات الباص الغليظة إلا بصوت خافت.</p>\n      </div>\n    "},"tablature-symbols":{"tagClass":"tag-lilac","tag":"كيف يعمل • التابلاتشر","title":"كيف يعمل تمرين «علامات العزف»","lead":"تخبرك الأرقام أين تضغط. وتخبرك العلامات كيف تُعزف النغمة. هنا تتعلّم الشكلين: المطبوع، وكما يظهر في تابلاتشر الإنترنت.","sections":"\n      <h3>كيف تسير الجولة</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. اقرأ:</strong> أحيانًا ترى علامة وتبحث عن معناها، وأحيانًا يكون العكس. <strong>تلميح</strong> يعطيك إرشادًا.</li>\n        <li><strong>2. أجب:</strong> بعد ذلك يظهر اسم العلامة على المنصة وتسمع صوتها. ولو حدث ذلك من قبل لانكشف الحل.</li>\n        <li><strong>3. الأخطاء:</strong> تعرف إلى أي علامة ينتمي اختيارك، ويمكنك المحاولة مرة أخرى. وستعود العلامتان لاحقًا.</li>\n      </ul>\n\n      <h3>المستوى 1: العلامات الأساسية</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>وتر مطلق</strong> <code>0</code>: تعزف الوتر دون الضغط عليه.</li>\n        <li><strong>نغمة مكتومة</strong> <code>x</code>: تلمس اليد التي على الرقبة الوتر فقط. تسمع نقرة دون نغمة واضحة.</li>\n        <li><strong>أرقام فوق بعضها:</strong> تُعزف كل النغمات في وقت واحد.</li>\n        <li><strong>Hammer-on</strong> <code>5h7</code>: تنقر النغمة الأولى فقط. وللثانية يطرق إصبع من اليد التي على الرقبة الوتر.</li>\n        <li><strong>Pull-off</strong> <code>7p5</code>: تسحب الإصبع عن الوتر فترنّ النغمة الأغلظ.</li>\n        <li><strong>Slide</strong> <code>5/7</code> و <code>7&#92;5</code>: ينزلق الإصبع على الوتر إلى الرقم التالي، صعودًا أو هبوطًا.</li>\n        <li><strong>Bend</strong> <code>7b8</code>: تدفع الوتر جانبًا حتى ترتفع النغمة.</li>\n        <li><strong>فيبراتو</strong> <code>7~</code>: يحرّك الإصبع الضاغط الوتر قليلًا فتتموّج النغمة.</li>\n      </ul>\n\n      <h3>المستوى 2: علامات أخرى</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Bend بنصف بُعد</strong> <code>7b8</code>: يحمل السهم ½. ترفع النغمة بنصف بُعد، أي بقدر حاجز واحد.</li>\n        <li><strong>Bend ببُعد كامل</strong> <code>7b9</code>: يحمل السهم «full». ترفع النغمة ببُعد كامل، أي بقدر حاجزين.</li>\n        <li><strong>Bend ثم release</strong> <code>7b9r7</code>: تدفع الوتر ثم تتركه يعود.</li>\n        <li><strong>Palm mute</strong> <code>PM---</code>: تستند حافة الكف بخفة على الأوتار قرب الجسر. يأتي الصوت قصيرًا ومكتومًا. ويبيّن الخط المتقطّع المدة.</li>\n        <li><strong>Let ring</strong> <code>let ring---</code>: تستمر النغمات في الرنين وتتداخل.</li>\n        <li><strong>هارمونيك طبيعي</strong> <code>&lt;12&gt;</code>: تلمس الوتر فوق الحاجز مباشرة دون أن تضغطه. تأتي النغمة صافية كالجرس.</li>\n        <li><strong>Tapping</strong> <code>12t</code>: يطرق إصبع من يد النقر على الحاجز.</li>\n        <li><strong>ترِلّ</strong> <code>5tr7</code>: تبدّل بسرعة بين نغمتين.</li>\n        <li><strong>ضربة إلى الأسفل</strong> <code>d</code>: تضرب الوتر نحو الأسفل، باتجاه الأرض. العلامة المطبوعة مربّعة ومفتوحة من الأسفل.</li>\n        <li><strong>ضربة إلى الأعلى</strong> <code>u</code>: تضرب الوتر نحو الأعلى. تشبه العلامة المطبوعة حرف V.</li>\n        <li><strong>رقم بين قوسين</strong> <code>(5)</code>: تستمر النغمة في الرنين فقط، أو تعزفها بخفوت. شرح العلامات يخبرك أيّهما المقصود.</li>\n      </ul>\n\n      <h3>المستوى 3: بالسمع</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>استمع:</strong> تبدأ كل الإجابات من العتبة نفسها. استمع جيدًا واختر العلامة المناسبة.</li>\n        <li><strong>صعودًا:</strong> في تقنية hammer-on تقفز النغمة الثانية إلى الأعلى من دون نقرة جديدة. وفي تقنية slide تنزلق من عتبة إلى أخرى، أما في تقنية bend فترتفع بسلاسة من دون درجات.</li>\n        <li><strong>هبوطًا:</strong> هل تسمع نقرة ثانية؟ إذن نُقرت كل نغمة على حدة. في تقنية pull-off تهبط النغمة مباشرة، وفي تقنية slide تسمع للحظة نغمة العتبة الواقعة بينهما.</li>\n        <li><strong>نغمة واحدة:</strong> هل تثبت أم تتموّج أم ترتفع بمقدار حاجز أو حاجزين؟</li>\n        <li><strong>قارن:</strong> بعد الخطأ يشغّل الزران <strong>اختيارك</strong> و<strong>مطلوب</strong> الصوتين.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>لا معيار ثابت</h4>\n        <p>التابلاتشر غير موحّد. قد تبدو العلامة نفسها مختلفة أو تعني شيئًا آخر. كثيرًا ما تجد شرحًا للعلامات في البداية أو النهاية، وهو المرجع.</p>\n      </div>\n    "},"tablature-chords":{"tagClass":"tag-lilac","tag":"كيف يعمل • التابلاتشر","title":"كيف يعمل تمرين «التآلفات في التابلاتشر»","lead":"في التابلاتشر يرسم التآلف شكلًا من الأرقام. هنا تتعلّم التعرّف على هذا الشكل بنظرة واحدة، بدل قراءة كل رقم وحده.","sections":"\n      <h3>كيف تسير الجولة</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. انظر:</strong> الأرقام التي فوق بعضها تُعزف معًا، والمتجاورة تُعزف واحدًا تلو الآخر. وعلى الخط الخالي من رقم لا يصدر الوتر صوتًا.</li>\n        <li><strong>2. استمع إن أردت:</strong> <strong>سماع التآلف</strong> يعزف التآلف. وهكذا تسمع أيضًا إن كان كبيرًا أم صغيرًا.</li>\n        <li><strong>3. أجب:</strong> المس الاسم المطابق. بعد ذلك تعرض المنصة نغمات التآلف.</li>\n        <li><strong>4. الأخطاء:</strong> تخبرك المنصة بما يميّز التآلف الذي اخترته. وباستخدام <strong>اختيارك</strong> و<strong>مطلوب</strong> تقارن صوت الاثنين.</li>\n      </ul>\n\n      <h3>المستويات الأربعة</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>المستوى 1، تآلفات مفتوحة:</strong> ثمانية تآلفات بأوتار مطلقة، معًا أولًا ثم نغمة تلو الأخرى.</li>\n        <li><strong>المستوى 2، تآلفات سباعية:</strong> ثمانية تآلفات مفتوحة مع السابعة التي تضيف توترًا إلى الصوت.</li>\n        <li><strong>المستوى 3، تآلفات مفرّقة:</strong> تآلفات المستويين 1 و2 بنقر الأوتار تباعًا. اجمع الأرقام في ذهنك من جديد في تآلف واحد.</li>\n        <li><strong>المستوى 4، الباريه والباور كورد:</strong> يمكنك نقل هذه الأشكال، ويتغيّر الاسم معها. لا يحتوي الباور كورد إلا على النغمة الأساسية والخامسة، لذلك ليس كبيرًا ولا صغيرًا.</li>\n      </ul>\n\n      <h3>ما الذي تنتبه إليه</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>الرقم الأسفل:</strong> في كل تآلفات هذا التمرين، أخفض نغمة هي النغمة الأساسية.</li>\n        <li><strong>الأرقام نفسها، أوتار مختلفة:</strong> للتآلفين E وAm الشكل نفسه تقريبًا. وفي Am يكون أعلى بخط واحد.</li>\n        <li><strong>كبير أم صغير:</strong> الفرق رقم واحد فقط، بفارق حاجز واحد.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>تآلف واحد، مواضع كثيرة</h4>\n        <p>يمكن عزف كل تآلف في أكثر من موضع. في المستويات من 1 إلى 3 ترى الموضع نفسه دائمًا، وفي المستوى 4 تظهر بعض التآلفات في موضعين. وستجد المزيد على رقبة الجيتار ضمن «الأدوات».</p>\n      </div>\n    "},"tablature-place":{"tagClass":"tag-lilac","tag":"كيف يعمل • التابلاتشر","title":"كيف يعمل تمرين «وضع الأصابع»","lead":"هنا تضع الأصابع بنفسك: تقرأ نغمة أو تآلفًا وتنقر على الوتر والحاجز على رقبة الجيتار.","sections":"\n      <h3>كيف تسير الجولة</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. اقرأ:</strong> تذكر المنصة نغمة أو تآلفًا. رقبة الجيتار مرتّبة كما في التابلاتشر، والوتر الحادّ في الأعلى.</li>\n        <li><strong>2. ضع:</strong> انقر على وتر وحاجز. كل نغمة تُسمع. في التآلفات تحوّل النقرة الثانية النغمة إلى <strong>X</strong>: هذا الوتر لا تعزفه. والنقرة الثالثة تُفرغ الموضع من جديد. والنقر على حاجز آخر من الوتر نفسه ينقل الإصبع.</li>\n        <li><strong>3. تحقّق:</strong> تُحتسب النغمات فورًا. أما في التآلفات فانقر على <strong>تحقّق</strong> عندما تصبح مسكتك جاهزة.</li>\n        <li><strong>4. الأخطاء:</strong> لا يُعلَّم إلا ما لا يناسب. وبزر <strong>مطلوب</strong> تسمع عندها كيف يجب أن يكون صوت التآلف. وبزر <strong>التالي</strong> يظهر لك الحل.</li>\n      </ul>\n\n      <h3>المستويات الخمسة</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>المستوى 1، نغمة واحدة:</strong> نغمات طبيعية حتى الحاجز 4. يكفي موضع صحيح واحد، ثم تُظهر الحلقات المواضع الأخرى.</li>\n        <li><strong>المستوى 2، كل المواضع:</strong> النغمات الاثنتا عشرة كلها، في مقاطع حتى الحاجز 12. هنا تبحث عن كل موضع توجد فيه النغمة.</li>\n        <li><strong>المستوى 3، تآلفات مفتوحة:</strong> ثمانية تآلفات بأوتار مطلقة.</li>\n        <li><strong>المستوى 4، تآلفات سباعية:</strong> ثمانية تآلفات مفتوحة مع السابعة.</li>\n        <li><strong>المستوى 5، الباريه والباور كورد:</strong> أشكال قابلة للنقل حتى الحاجز 9، دون أوتار مطلقة.</li>\n      </ul>\n      <p>المستويان 1 و2 متاحان للباص أيضًا، أما مستويات التآلفات فللجيتار فقط.</p>\n\n      <h3>متى تُحتسب المسكة</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>نغمات التآلف فقط:</strong> لا نغمة غريبة ولا نغمة ناقصة. في التآلفات السباعية يمكن أن تغيب الخامسة، كما في C7 المعتاد.</li>\n        <li><strong>النغمة الأساسية في الأسفل:</strong> أخفض نغمة هي النغمة الأساسية.</li>\n        <li><strong>قابلة للعزف:</strong> تكفي أربع أصابع. ليس من الضروري أن تكون المسكة الأشهر، وغالبًا ما تكفي ثلاثة أوتار.</li>\n        <li><strong>الأوتار الصامتة:</strong> الوتر الذي عليه X والوتر الذي لم تلمسه يُحتسبان بالطريقة نفسها، فكلاهما لا يُسمع. تساعدك علامة X على التفكير، لكنها ليست إلزامية. أما الوتر المطلق الذي يُسمع فيحمل الرقم 0.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>باستخدام لوحة المفاتيح</h4>\n        <p>تنقلك الأسهم على رقبة الجيتار، وينقر Enter أو مفتاح المسافة على الموضع المحدد، ويُفرغ Delete الوتر. وإذا كانت اختصارات لوحة المفاتيح مفعّلة، يضع الرقم الحاجز مباشرة على الوتر الحالي.</p>\n      </div>\n    "},"tablature-dictation":{"tagClass":"tag-lilac","tag":"كيف يعمل • التابلاتشر","title":"كيف يعمل تمرين «إملاء التابلاتشر»","lead":"تسمع جملة قصيرة وتكتبها في التابلاتشر نغمة نغمة. هذه هي المهارة التي تحتاجها لاستخراج الأغاني بالسمع.","sections":"\n      <h3>كيف تسير الجولة</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. استمع:</strong> تُعزف الجملة فورًا. وبزرّ <strong>سماع الجملة</strong> تسمعها كما تشاء. تتحرك علامة في التابلاتشر وتبيّن النغمة التي تُسمع الآن.</li>\n        <li><strong>2. اكتب:</strong> انقر على وتر وحاجز على رقبة الجيتار. تُسمع النغمة، ويظهر رقمها في الموضع المحدد من التابلاتشر، ثم يأتي دور الموضع التالي.</li>\n        <li><strong>3. قارن:</strong> زرّ <strong>ما كتبته</strong> يعزف ما كتبته حتى الآن. انقر على موضع في التابلاتشر لتسمعه وتغيّره. وزر الحذف يزيل نغمة.</li>\n        <li><strong>4. تحقّق:</strong> لا يُحتسب شيء قبل النقر على <strong>تحقّق</strong>. تحصل النغمات الصحيحة على علامة صح وتبقى مكانها. وعن أول نغمة خاطئة تعرف هل هي أعلى من اللازم أم أخفض.</li>\n      </ul>\n      <p><strong>التالي</strong> يحل التمرين ويعرض التابلاتشر كاملًا.</p>\n\n      <h3>المستويات الأربعة</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>المستوى 1، جملة قصيرة:</strong> ثلاث نغمات أو أربع. الأولى معطاة.</li>\n        <li><strong>المستوى 2، خمس نغمات:</strong> ألحان صغيرة. النغمة الأولى معطاة.</li>\n        <li><strong>المستوى 3، ألحان قصيرة مع الإيقاع:</strong> مازورة واحدة. الإيقاع مكتوب تحت الخطوط، وأنت تبحث عن النغمات. أربع نقرات خافتة تعدّ البداية.</li>\n        <li><strong>المستوى 4، بدون نغمة البداية:</strong> ألحان من المستويين 2 و3 تجد فيها النغمة الأولى أيضًا بنفسك.</li>\n      </ul>\n\n      <h3>متى تُحتسب النغمة</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>الصوت هو الحَكَم:</strong> توجد نغمات كثيرة على أكثر من وتر. كل موضع يعطي الارتفاع نفسه تمامًا صحيح.</li>\n        <li><strong>الجزء الظاهر يساعدك:</strong> كل نغمات الجملة تقع ضمن الحواجز الخمسة التي تراها.</li>\n        <li><strong>تُحتسب المحاولة الأولى:</strong> بعدها يمكنك التصحيح على مهل.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>للباص</h4>\n        <p>يفضّل ارتداء السماعات. فسماعة الهاتف لا تُخرج نغمات الباص الغليظة إلا بصوت خافت.</p>\n      </div>\n\n      <div class=\"article-highlight-box\">\n        <h4>باستخدام لوحة المفاتيح</h4>\n        <p>تنقلك الأسهم على رقبة الجيتار، ويكتب Enter أو مفتاح المسافة النغمة، ويحذفها Delete. وإذا كانت اختصارات لوحة المفاتيح مفعّلة، يكتب الرقم الحاجز مباشرة على الوتر الحالي.</p>\n      </div>\n    "}};
const RHYTHM_INSTRUMENTS_DATA_AR = [{"category":"drumset","tag":"طقم الدرامز • الأساس الجهير","tagClass":"tag-peach","name":"الطبل الجهير / كيك (Bass Drum / Kick)","role":"الثقل والضربة العميقة (~50–120 Hz)","earTip":"دفعة عميقة وجافة تُحَسّ في الصدر على النبضات القوية — تشكّل مع الباص الأساس الإيقاعي.","desc":"أكبر طبل في طقم الدرامز ويُعزف بدواسة القدم. يرسّخ النبضات الثقيلة (غالباً 1 و3، أو نبضاً متواصلاً على النبضات الأربع في موسيقى الرقص) ويتشابك بإحكام مع جيتار الباص.","rhythmKey":"inst-kick","btnLabel":"استمع لنبض الكيك"},{"category":"drumset","tag":"طقم الدرامز • ضربة الباكبيت","tagClass":"tag-peach","name":"طبل السنير (Snare Drum)","role":"نبرة حادة على النبضتين 2 و4","earTip":"فرقعة قصيرة وحادة بفضل أسلاكه السفلية في قلب الطيف الصوتي — تمنح معظم إيقاعات البوب والروك تماسكها.","desc":"تهتز الأسلاك المعدنية المشدودة تحت الجلد السفلي عند كل ضربة لتمنح موسيقى البوب والروك تلك اللسعة الحادة، والنغمات الخفية الرقيقة (ghost notes)، والدحرجات المتقنة.","rhythmKey":"inst-snare","btnLabel":"استمع للسنير والدحرجة"},{"category":"drumset","tag":"طقم الدرامز • التقسيمات الفرعية","tagClass":"tag-peach","name":"الهاي-هات والصنوج (Ride / Crash)","role":"دقة التوقيت وإشارات المقاطع","earTip":"هسهسة فضية ساطعة في أعلى الطيف — قصيرة وحاسمة عند إغلاقها، واسعة ومتدفقة عند فتحها.","desc":"صنجان يُتحكم بهما بالقدم (الهاي-هات) يقسّمان الإيقاع بسلاسة إلى أثمان أو أجزاء من ستة عشر. يحمل صنج الرايد الكبير تمايل الجاز (swing)، بينما تُشعل صنوج الكراش مداخل اللازمة.","rhythmKey":"inst-hat","btnLabel":"استمع لتقسيم الهاي-هات"},{"category":"drumset","tag":"طقم الدرامز • انتقالات لحنية","tagClass":"tag-peach","name":"طبول التوم (Rack & Floor Toms)","role":"الانتقالات والفواصل الإيقاعية (Fills)","earTip":"ضربات طبل مستديرة ومجوفة بلا خشخشة، تهبط متدرجة من الحاد إلى الجهير.","desc":"طبول مضبوطة الطبقات دون أسلاك سفلية. تُرتَّب من الحاد إلى الجهير فتتدحرج هبوطاً في الطبقة لتمهّد الانتقال من المقطع إلى اللازمة.","rhythmKey":"inst-toms","btnLabel":"استمع لفاصل التوم"},{"category":"world","tag":"إيقاع يدوي • متعدد الاستخدامات","tagClass":"tag-lilac","name":"الكاخون (Cajón)","role":"طقم درامز صوتي محمول","earTip":"تناوب بين خفقة باص خشبية دافئة في المنتصف وطقطقة سنير خشبية جافة عند الحافة العليا.","desc":"صندوق خشبي من بيرو يُعزف عليه جلوساً: الضرب في المنتصف يولّد صوتاً جهيراً شبيهاً بالكيك، بينما النقر على الحافة العليا يُصدر رنين أسلاك السنير الداخلية.","rhythmKey":"inst-cajon","btnLabel":"استمع لإيقاع الكاخون"},{"category":"world","tag":"إيقاع يدوي • لاتيني وبوب","tagClass":"tag-lilac","name":"الكونغا والبونغو (Congas & Bongos)","role":"إيقاعات متدفقة وزخارف حادة","earTip":"أزواج نغمية دافئة وواضحة من ضربات الكف — متدحرجة وعضوية بعيداً عن الطابع المعدني.","desc":"طبول يدوية أفرو-كوبية تُعزف في أزواج. تنسج الكونغا أنماط التومباو الدافئة والمتدفقة، بينما تتألق البونغو الأصغر حجماً بضرباتها الحادة في الطبقة العليا.","rhythmKey":"inst-conga","btnLabel":"استمع لتومباو الكونغا"},{"category":"world","tag":"إيقاع يدوي وأوركسترالي","tagClass":"tag-lilac","name":"الدجيمبي والدربكة والتيمباني","role":"تدرج ديناميكي من الهمس إلى الرعد","earTip":"صفعات عليا لاسعة إلى جانب دوي جهير غني؛ وفي التيمباني تسمع طبقةً موسيقية محددة بوضوح.","desc":"تجمع طبول الكأس كالدجيمبي الغرب-أفريقي والدربكة بين الباص العميق والصفعات الحادة. وفي الأوركسترا السيمفونية، تمنح طبول التيمباني المضبوطة بالدواسات طبقةً نغمية محددة للإيقاعات الرعدية.","rhythmKey":"inst-djembe-timpani","btnLabel":"استمع للدجيمبي والتيمباني"},{"category":"world","tag":"آلات المطارق • إيقاع لحني","tagClass":"tag-lilac","name":"الماريمبا والإكسيليفون والفيبرافون والغلوكنشبيل","role":"إيقاع بلحن وتآلفات كاملة","earTip":"صوت الماريمبا خشبي دافئ وقصير؛ أما الفيبرافون فيتلألأ بمعدنية ناعمة وتريمولو محرّك عائم.","desc":"ألواح خشبية أو معدنية مرتبة كلوحة مفاتيح البيانو، وتحتها غالباً أنابيب رنين (ما عدا الغلوكنشبيل). تُصنع <strong>الماريمبا</strong> (عميقة ودافئة) و<strong>الإكسيليفون</strong> (ساطع وجاف) من الخشب الصلب؛ بينما يُصنع <strong>الفيبرافون</strong> (بدواسة استدامة ومحرّك تريمولو، المحبوب في الجاز) و<strong>الغلوكنشبيل</strong> من المعدن.","demos":[{"label":"ماريمبا (أربيج خشبي)","style":"marimba","notes":"C4,E4,G4,B4,C5,G4,E4,C4","dur":0.55,"step":155,"articulation":"arpeggio"},{"label":"فيبرافون (بريق الجاز)","style":"vibraphone","notes":"F4,A4,C5,E5,G5","dur":1.55,"step":170,"articulation":"arpeggio"}]},{"category":"small","tag":"مرجع التوقيت • خشبي","tagClass":"tag-sage","name":"الكلافيس والوودبلوك (Claves & Woodblock)","role":"بوصلة إيقاعية فائقة الدقة","earTip":"نقرة خشبية عالية وجافة للغاية بلا صدى، تخترق حتى أقوى أقسام النفخ النحاسية.","desc":"عصوان من الخشب الصلب تُقرع إحداهما بالأخرى. رغم صغر حجمهما، يخترق صوتهما الحاد فرقة كبيرة كاملة ويشكّل العمود الفقري لنمط 3–2 سون كلافي في السالسا والموسيقى اللاتينية.","rhythmKey":"inst-clave","btnLabel":"استمع لنمط 3–2 سون كلافي"},{"category":"small","tag":"إيقاعات صغيرة • حركة","tagClass":"tag-sage","name":"الشيكر والماراكاس والدف (Tambourine)","role":"دفع للأمام وملمس خفيف","earTip":"حفيف ناعم ومتجانس في الترددات العليا — يُبقي النبض الإيقاعي متدفقاً بسلاسة.","desc":"تنسج آلات الشيكر المملوءة بالحبيبات تدفقاً متصلاً من نغمات السدس عشر يربط بين ضربات الكيك والسنير، ليمنح حتى الإيقاعات البطيئة اندفاعاً فورياً.","rhythmKey":"inst-shaker","btnLabel":"استمع لطبقة الشيكر"},{"category":"small","tag":"إيقاعات صغيرة • معدنية","tagClass":"tag-sage","name":"الكاوبيل والأغوغو والمثلث (Cowbell, Agogô & Triangle)","role":"نبضات بينية ثاقبة ونبرات لامعة","earTip":"قرعة معدنية ساطعة ومكتومة قليلاً بطابع فريد يسهل تمييزه فوراً وسط الفرقة.","desc":"أصوات معدنية حادة محبوبة في الفانك والديسكو والموسيقى الأفرو-لاتينية — مثل حوار النغمتين المتبادلتين في أجراس الأغوغو.","rhythmKey":"inst-cowbell","btnLabel":"استمع لنمط الكاوبيل"},{"category":"small","tag":"لا تستهن بها!","tagClass":"tag-sage","name":"جيتار الباص والكونتراباص وجيتار الإيقاع","role":"الجسر بين الإيقاع والهارموني","earTip":"تتطابق نغمات الباص العميقة بدقة مع الكيك، فيما تعمل تآلفات الجيتار القصيرة على 2 و4 كطبل سنير ثانٍ.","desc":"لا يقتصر الإيقاع (Groove) على عازف الدرامز وحده! يتحد الكيك وجيتار الباص كمحرك لقسم الإيقاع، بينما تعمل الضربات المكتومة على الجيتار أو الكلافينيت كإيقاع لحني حقيقي.","ensembleKey":"ens-rhythm-section","btnLabel":"استمع لقسم الإيقاع متكاملاً"}];
const INSTRUMENT_MODULES_DATA_AR = {"strings":{"title":"الوتريات القوسية","subtitle":"فيزياء القوس، عائلة الأوركسترا، المدى الصوتي وتقنيات العزف","intro":{"tag":"الفيزياء وصناعة الآلات","tagClass":"tag-peach","chip":"حركة هلمهولتز «الالتصاق والانزلاق»","heading":"كيف يجعل القوس الأوتار تغنّي؟","body":"يلتقط شعر الخيل الممسوح بـ<em>القلفونية (Rosin)</em> الوترَ ويطلقه مئات المرات في الثانية ضمن دورة دقيقة من الالتصاق والانزلاق. وينقل <em>الفرس (Bridge)</em> المنحوت من خشب القيقب هذه الاهتزازات إلى الصندوق الصوتي الأجوف من خشب التنوب، المدعوم من الداخل بعمود الصوت والعارضة الجهيرة. وبما أن الوتريات القوسية بلا دساتين، يمكن للعازفين ضبط كل نغمة بحرية وفق الضبط الطبيعي الصافي."},"items":[{"name":"الكمان (Violin)","tag":"سوبرانو الوتريات","tagClass":"tag-peach","range":"G3 – A7","tuning":"مضبوط على خامسات: G3 – D4 – A4 – E5","role":"اللحن الرئيسي، البريق والبراعة السريعة","earTip":"مشرق، غنائي ورشيق في أعلى منطقة للوتريات؛ وتستجيب الجمل السريعة بخفة فائقة.","desc":"أعلى وأرشق عضو في العائلة. تنقسم آلات الكمان في الأوركسترا إلى كمان أول (غالباً ما يحلّق بالألحان العالية) وكمان ثانٍ (الأصوات الداخلية والهارموني). وتستجيب أوتاره القصيرة والخفيفة فوراً لأسرع المقاطع.","demos":[{"label":"كمان بالقوس (Legato)","style":"violin","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":310,"articulation":"legato"},{"label":"كمان بالنقر بالإصبع (Pizzicato)","style":"pizzicato","notes":"G4,B4,D5,G5,D5,B4","dur":0.45,"step":210}]},{"name":"الفيولا (Viola)","tag":"ألتو الوتريات","tagClass":"tag-sage","range":"C3 – E6","tuning":"مضبوطة على خامسات: C3 – G3 – D4 – A4","role":"الدفء الهارموني الداخلي والألحان المضادة الدافئة","earTip":"أنعم وأكثر مخملية وداكنة الشجن قليلاً مقارنة بالكمان — حلقة الوصل الدافئة في الوسط.","desc":"أخفض من الكمان بخامسة تامة وتُكتب تقليدياً في <em>مفتاح الألتو (دو على الخط الثالث)</em>. حجم صندوقها أصغر قليلاً مما تقتضيه الفيزياء المثالية لمداها الجهير، وهو تحديداً ما يمنح الفيولا طابعها الداكن والمخملي العميق التعبير.","demos":[{"label":"فيولا (Legato مخملي)","style":"viola","notes":"C3,E3,G3,A3,G3,D4","dur":1,"step":350,"articulation":"legato"}]},{"name":"التشيلو (Violoncello)","tag":"تينور وباريتون","tagClass":"tag-lilac","range":"C2 – A5","tuning":"مضبوط على خامسات: C2 – G2 – D3 – A3","role":"الأساس العميق والألحان الغنائية الكبرى","earTip":"يقترب بشكل مذهل من الصوت البشري الغنائي — رخيم وجزِل في الجهير، دافئ ومفعم بالعاطفة في العالي.","desc":"أخفض بأوكتاف كامل من الفيولا، وقريب على نحو مدهش من مدى الصوت البشري. تمنح أوتاره الجهيرة دفئاً راسخاً، بينما يغني وتر A العلوي مقاطع منفردة مؤثرة تمتد من الباريتون إلى التينور.","demos":[{"label":"جملة غنائية للتشيلو (Legato)","style":"cello","notes":"C2,G2,E3,D3,C3,G3","dur":1.05,"step":370,"articulation":"legato"}]},{"name":"الكونتراباص (Double Bass)","tag":"أساس الترددات العميقة","tagClass":"tag-peach","range":"E1 (أو C1 بالتمديد) – G4","tuning":"مضبوط على رابعات: E1 – A1 – D2 – G2","role":"باص الأوركسترا والباص الماشي في الجاز (Walking Bass)","earTip":"هدير أرضي عميق بالقوس، أو نبض خشبي مستدير عند النقر في الباص الماشي للجاز.","desc":"يُضبط على مسافات <em>الرابعة</em> بدلاً من الخامسة لتبقى مسافات أصابع اليد اليسرى مريحة، ويُسمع <strong>أخفض بأوكتاف</strong> مما هو مكتوب. بالقوس يمنح الأوركسترا عمقاً مهيباً، وبالنقر (Pizzicato) يدفع موسيقى الجاز والسوِينغ للأمام.","demos":[{"label":"كونتراباص بالقوس (أوركسترالي)","style":"contrabass","notes":"E1,A1,D2,G2","dur":1.05,"step":420,"articulation":"legato"},{"label":"باص جاز ماشٍ (Pizzicato)","style":"pizzicato","notes":"C2,E2,G2,A2,Bb2,A2,G2,E2","dur":0.42,"step":270}]},{"name":"فيولا دا غامبا وكمان هاردانغر والكمان الكهربائي","tag":"تاريخي، فولكلوري وكهربائي","tagClass":"tag-sage","range":"A1 – A7 (حسب الطراز)","tuning":"غامبا: 6–7 أوتار بدساتين • الكمان الكهربائي: كالكمان","role":"الموسيقى القديمة، التراث الإسكندنافي، والروك/البوب المسرحي","earTip":"صوت الغامبا فضي وحميمي رقيق؛ أوتار الرنين في هاردانغر تنسج هالة متلألئة؛ والكمان الكهربائي يتفاعل مع المؤثرات كالجيتار الكهربائي.","desc":"قبل عائلة الكمان الحديثة سادت آلات <em>فيولا دا غامبا</em> ذات الأوتار الـ 6–7 والدساتين موسيقى النهضة والباروك. وفي النرويج تُثري <em>كمان هاردانغر</em> صوتها بأوتار رنين تعاطفية إضافية. أما <em>الكمان والتشيلو الكهربائيان</em> فيستغنيان عن الصندوق الصوتي لصالح اللاقطات والريفيرب والديلاي والتشويه.","demos":[{"label":"استمع للتوافقيات الأثيرية (Flageolet)","style":"strings-harmonics","notes":"E5,B5,E6","dur":1.25,"step":440,"articulation":"legato"}]}],"extraBox":{"heading":"أبرز تقنيات الوتريات في مقارنة سمعية مباشرة","facts":[{"title":"Arco مقابل Pizzicato","text":"يعني <em>Arco</em> العزف بالسحب المتصل للقوس لإنتاج خطوط غنائية ممتدة؛ بينما يعني <em>Pizzicato</em> نقر الوتر بالإصبع لإصدار نغمات قصيرة ودافئة وإيقاعية."},{"title":"Spiccato وMartelé","text":"في <em>Spiccato</em> يرتد القوس بخفة فوق الوتر ليمنح رشاقة متلألئة؛ أما <em>Martelé</em> فيضرب الوتر ببداية حادة وحاسمة."},{"title":"Tremolo وSul Ponticello","text":"تخلق حركة القوس السريعة ذهاباً وإياباً ارتعاشاً مشحوناً بالتوتر (كلاسيكية موسيقى الأفلام). والعزف ملاصقاً للفرس (<em>Sul Ponticello</em>) يحوّل الصوت إلى طابع زجاجي وشبحي."},{"title":"التوافقيات (Flageolet) وكاتم الصوت (Sordino)","text":"لمس الوتر بخفة عند نقاط العقد الاهتزازية يُخرج نغمات بلورية شبيهة بالفلوت. وتركيب كاتم الصوت (<em>Con Sordino</em>) على الفرس يغلف الطابع الصوتي بوشاح حريري."}],"demos":[{"label":"Arco (بالقوس)","style":"violin","notes":"D4,F#4,A4,D5","dur":0.9,"step":300,"articulation":"legato"},{"label":"Spiccato (قوس مرتد)","style":"violin","notes":"D4,F#4,A4,D5,A4,F#4","dur":0.4,"step":190,"articulation":"staccato"},{"label":"Tremolo (توتر درامي)","style":"strings","notes":"D4,F4,A4","dur":1.6,"step":0,"articulation":"tremolo"},{"label":"Con sordino (بكاتم الصوت)","style":"strings-sordino","notes":"D4,F#4,A4,D5","dur":0.95,"step":320,"articulation":"legato"}]}},"woodwinds":{"title":"آلات النفخ الخشبية","subtitle":"حافة النفخ، الريشة المفردة والمزدوجة، الألوان الصوتية وعائلة الساكسفون","intro":{"tag":"الأنابيب والريش","tagClass":"tag-sage","chip":"3 طرق لإنتاج الصوت","heading":"لماذا ينتمي الساكسفون المعدني إلى آلات النفخ الخشبية؟","body":"لا يحدد التصنيف اليوم نوع المعدن أو الخشب (فآلات الفلوت غالباً من الفضة أو الذهب، والساكسفون من النحاس)، بل <strong>آلية إنتاج الصوت وتغيير الطبقة عبر الثقوب</strong>: إما انشطار تيار الهواء على حافة حادة (الفلوت)، أو اهتزاز ريشة أو ريشتين من القصب داخل المبسم لتحريك عمود الهواء."},"items":[{"name":"الفلوت المستعرض والبيكولو (Flute & Piccolo)","tag":"نفخ على الحافة (بلا ريشة)","tagClass":"tag-peach","range":"C4 – D7 (البيكولو D5 – C8)","tuning":"بدرجة C (البيكولو +1 أوكتاف)","role":"خطوط فضية خفيفة، زخارف وتغريدات","earTip":"نغمة فضية نقية وهوائية بلمسة نفس ناعمة دون أي شوائب حادة — أصفى من أي آلة بريشة.","desc":"ينشطر النفس على حافة فتحة النفخ متذبذباً بسرعة إلى الداخل والخارج. المنطقة الجهيرة ناعمة وداكنة، بينما يخترق الأوكتاف الثالث الأوركسترا بأكملها ببريق فضي. وكثيراً ما يتوّج البيكولو الصغير قمة الصوت الأوركسترالي.","demos":[{"label":"فلوت مستعرض (Legato غنائي)","style":"flute","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":290,"articulation":"legato"}]},{"name":"الريكوردر والبان فلوت (Recorder & Pan Flute)","tag":"فلوت الشق الهوائي والأنابيب المتعددة","tagClass":"tag-sage","range":"F3 – D7 فعلياً (من الباص حتى السوبرانو)","tuning":"غالباً في C (سوبرانو/تينور) أو F (ألتو/باص)","role":"موسيقى حجرة الباروك، الفولكلور والبدايات التعليمية","earTip":"صوت مباشر وخشبي نقي ومستقيم بلا فيبراتو — أوضح من الفلوت المستعرض مع نفحة بداية خفيفة.","desc":"في آلة <em>الريكوردر</em> يوجّه كتلة خشبية داخل المبسم تيار الهواء مباشرة نحو الحافة القاطعة (اللابيوم)، وتمتد عائلتها من السوبرانينو الصغير حتى الساب-باص العملاق. أما في <em>البان فلوت</em> فلكل نغمة أنبوب خاص بطول مختلف.","demos":[{"label":"ريكوردر (صوت خشبي نقي)","style":"recorder","notes":"C5,D5,E5,G5,E5,C5","dur":0.85,"step":260,"articulation":"legato"}]},{"name":"الأوبوا والكورنو الإنجليزي (Oboe & English Horn)","tag":"ريشة مزدوجة (أنبوب مخروطي ضيق)","tagClass":"tag-lilac","range":"Bb3 – A6 (الكورنو الإنجليزي في F: فعلياً E3 – C6)","tuning":"الأوبوا بدرجة C • تعطي نغمة الضبط A4","role":"مرجع ضبط الأوركسترا والمقاطع المنفردة الشجية","earTip":"تُعرف فوراً من نواتها المركّزة والأنفيّة قليلاً والمفعمة بالشجن، التي تخترق الأوركسترا كلها بوضوح.","desc":"تهتز ريشتان رقيقتان من القصب ضد بعضهما داخل أنبوب مخروطي ضيق، لتنتجا صوتاً نافذاً وغنياً بالتوافقيات ومفعماً بالحنين. وبسبب ثبات طبقتها العالي، تضبط الأوركسترا كلها على <strong>نغمة A4 من الأوبوا</strong>. أما شقيقها الأكبر الكورنو الإنجليزي ذو الجرس الكمثري، فمثالي للمقاطع المنفردة الحزينة.","demos":[{"label":"أوبوا (Legato بالريشة المزدوجة)","style":"oboe","notes":"A4,C5,E5,D5,C5,A4","dur":0.95,"step":330,"articulation":"legato"}]},{"name":"الكلارينيت وباص كلارينيت (Clarinet & Bass Clarinet)","tag":"ريشة مفردة (أنبوب أسطواني)","tagClass":"tag-sage","range":"D3 – Bb6 فعلياً (الباص كلارينيت حتى Bb1)","tuning":"غالباً في Bb أو A (آلة ناقلة للطبقة)","role":"دفء مخملي جهير حتى تحليقات الجاز والكليزمر","earTip":"في الجهير مخملي ومجوف وخشبي (توافقيات فردية غالباً)، وفي العالي صافٍ ومستدير ورشيق.","desc":"تضرب ريشة واحدة على مبسم صلب متصل بأنبوب أسطواني. ميزته الصوتية الفريدة: يتصرف كأنبوب مغلق من أحد طرفيه! لذلك تبرز منطقته الجهيرة <em>الخالومو (Chalumeau)</em> التوافقيات الفردية فقط، وعند الانتقال للمنطقة العليا يقفز مسافة <strong>ثانية عشرة (أوكتاف + خامسة)</strong> بدلاً من أوكتاف.","demos":[{"label":"كلارينيت (خالومو ← ساطع)","style":"clarinet","notes":"D3,F3,A3,C4,E4,A4","dur":0.95,"step":300,"articulation":"legato"}]},{"name":"الباصون والكونتراباصون (Bassoon & Contrabassoon)","tag":"ريشة مزدوجة (باص)","tagClass":"tag-peach","range":"Bb1 – E5 (الكونتراباصون حتى Bb0)","tuning":"بدرجة C (أنبوب خشبي مطوي بشكل U)","role":"خطوط باص متقطعة حادة ومنطقة تينور غنائية","earTip":"في النقر القصير جاف وحاد ومرح؛ وفي العزف المتصل دافئ وخشبي كصوت باريتون حالم.","desc":"أنبوب خشبي مخروطي يبلغ طوله نحو 2.60 متر ومطوي على شكل حرف U. في الجهير يبدو مرحاً ورشيقاً بالعزف المتقطع (Staccato)، وفي المنطقة الوسطى بالعزف المتصل (Legato) يغني بدفء قريب من صوت الباريتون البشري. ويُسمع الكونتراباصون أخفض بأوكتاف مما هو مكتوب ويصل نزولاً حتى Bb0.","demos":[{"label":"باصون Staccato (جاف)","style":"bassoon","notes":"Bb1,F2,Bb2,D3,F3,D3","dur":0.5,"step":240,"articulation":"staccato"},{"label":"باصون Legato (تينور)","style":"bassoon","notes":"F2,A2,C3,D3,C3","dur":0.95,"step":340,"articulation":"legato"}]},{"name":"عائلة الساكسفون (سوبرانو، ألتو، تينور، باريتون)","tag":"جسر النفخ الخشبي الحديث","tagClass":"tag-lilac","range":"من Db2 إلى Eb6 فعلياً (حسب الحجم)","tuning":"بالتناوب Eb (ألتو/باريتون) وBb (سوبرانو/تينور)","role":"الجاز، البيغ باند، الفانك، السول ومقاطع البوب المنفردة","earTip":"أدفأ وأكثر امتلاءً من الكلارينيت، وأكثر استدارة من الأوبوا — بحضور غنائي لا يُخطئه السمع.","desc":"ابتكره أدولف ساكس قرابة عام 1840 كهجين عبقري يجمع ريشة الكلارينيت المفردة المرنة مع أنبوب نحاسي مخروطي واسع. يقفز بانتظام إلى الأوكتاف، ويقارب النحاسيات في قوته مع احتفاظه برشاقة الخشبيات من الهمس الناعم (Subtone) إلى الزمجرة الخشنة (Growl).","demos":[{"label":"ساكسفون ألتو / تينور (جملة بلوز)","style":"sax","notes":"C4,Eb4,F4,F#4,G4,Bb4","dur":0.95,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"مقارنة الألوان الصوتية وآلات النفخ الناقلة للطبقة","facts":[{"title":"النغمة نفسها A4، أربعة عوالم مختلفة","text":"استمع أدناه بالتتابع إلى النغمة نفسها <strong>A4 (440 Hz)</strong>: يبقى <em>الفلوت</em> هوائياً نقياً، و<em>الأوبوا</em> مركّزاً وأنفيّاً، و<em>الكلارينيت</em> مستديراً ومجوفاً، بينما يبرز <em>الساكسفون</em> دافئاً وحيوياً."},{"title":"لماذا تُكتب بعض آلات النفخ في Bb أو Eb أو F؟","text":"لكي يحتفظ عازف الساكسفون المنتقل بين الألتو والباريتون — أو عازف الكلارينيت بين أحجامه — بنفس مواضع الأصابع تماماً! فعزف نغمة <em>C</em> مكتوبة على ترومبيت Bb أو كلارينيت Bb يُصدر فعلياً نغمة <em>Bb</em> (أخفض ببُعد كامل)."},{"title":"فن مزج الألوان في الأوركسترا","text":"خلافاً للوتريات المتجانسة، لكل آلة نفخ خشبية بصمة طيفية واضحة يعشق الموزعون مزجها: الفلوت + الأوبوا يجمعان البريق مع النواة الصوتية، بينما يخلق الكلارينيت + الهورن مخملاً حريرياً دافئاً."}],"demos":[{"label":"الفلوت على A4","style":"flute","notes":"A4","dur":1.35,"step":0},{"label":"الأوبوا على A4 (نغمة الضبط)","style":"oboe","notes":"A4","dur":1.35,"step":0},{"label":"الكلارينيت على A4","style":"clarinet","notes":"A4","dur":1.35,"step":0},{"label":"الساكسفون على A4","style":"sax","notes":"A4","dur":1.35,"step":0}]}},"brass":{"title":"آلات النفخ النحاسية","subtitle":"سلسلة التوافقيات، الصمامات، المنزلقة ومقارنة كواتم الصوت","intro":{"tag":"اهتزاز الشفتين","tagClass":"tag-lilac","chip":"التوافقيات + طول الأنبوب","heading":"المعدن لا يهتز — بل شفتاك هما مصدر الاهتزاز!","body":"في الترومبيت والهورن والترومبون والتوبا، تعمل شفتا العازف كغشاء حي مضغوط على المبسم. ودون الضغط على أي صمام، تعزف الآلة النحاسية <strong>سلسلة التوافقيات الطبيعية</strong> لطول أنبوبها فقط (مثل البوق العسكري). وتضيف <strong>الصمامات</strong> أو <strong>المنزلقة</strong> فوراً أطوالاً دقيقة من الأنبوب لإتاحة جميع النغمات الكروماتية الاثنتي عشرة."},"items":[{"name":"الترومبيت والفلوغلهورن (Trumpet & Flugelhorn)","tag":"نحاسيات حادة (أسطواني مقابل مخروطي)","tagClass":"tag-peach","range":"E3 – C6 (الصوت الفعلي)","tuning":"غالباً في Bb أو C","role":"بريق الفانفار، قيادة البيغ باند، والألحان البطولية","earTip":"يشعّ الترومبيت بحدة ساطعة وإشارية؛ بينما يبدو الفلوغلهورن على النغمات نفسها أنعم وأكثر دكنة ومخملية.","desc":"يبقى نحو ثلثي أنبوب الترومبيت ضيقاً وأسطوانياً قبل الجرس، مما يجعل النغمات القوية لامعة وحادة ومكهربة. أما شقيقه <em>الفلوغلهورن</em> فيتسع بشكل مخروطي من البداية للنهاية، فيغلف نفس النغمات بمخمل داكن مثالي لمقطوعات الجاز الهادئة.","demos":[{"label":"فانفار ترومبيت (ساطع)","style":"trumpet","notes":"C4,G4,C5,E5","dur":0.95,"step":290,"articulation":"legato"},{"label":"فلوغلهورن (ناعم وداكن)","style":"flugelhorn","notes":"C4,G4,C5,E5","dur":1,"step":340,"articulation":"legato"}]},{"name":"الهورن الفرنسي (هورن مزدوج F / Bb)","tag":"مخروطي ضيق + اليد داخل الجرس","tagClass":"tag-sage","range":"B1 – F5 (الصوت الفعلي)","tuning":"هورن مزدوج F / Bb","role":"ألحان الأفلام الملحمية والرابط الطبيعي للأوركسترا","earTip":"واسع ونبيل ومستدير ببداية ناعمة — يلمع كجسر ذهبي بين الخشبيات والنحاسيات.","desc":"تطور من أبواق الصيد الطويلة الملفوفة (~3.7 متر من الأنبوب). ويمنحه العزف في المنطقة العليا من سلسلة التوافقيات استدارةً نبيلةً تدمج الخشبيات مع النحاسيات الجهيرة. كما أن إدخال اليد اليمنى في الجرس يعمّق اللون أو يطلق الحدة المعدنية للصوت <em>المكتوم (Stopped / Bouché)</em>.","demos":[{"label":"نداء الهورن (خامسة وثالثة)","style":"horn","notes":"F3,C4,F4,A4","dur":1.05,"step":380,"articulation":"legato"}]},{"name":"الترومبون (تينور وباص)","tag":"منزلقة متصلة (7 مواضع)","tagClass":"tag-lilac","range":"E2 – F5 (حتى C2 بصمام F، والترومبون الباص حتى B1)","tuning":"غير ناقل بدرجة C (الأساس Bb)","role":"بساط تآلفات غني، غليساندو سلس وطاقة الجاز","earTip":"منطقة وسطى-جهيرة قوية وواضحة — ويُعرف فوراً حين ينزلق الصوت بسلاسة في غليساندو متصل.","desc":"بدلاً من الصمامات، تطيل منزلقة تلسكوبية الأنبوب الأسطواني عبر 7 مواضع كروماتية. يضبط العازف كل نغمة بدقة متناهية عبر أذنه، ويؤدي انتقالات <strong>غليساندو (Glissando)</strong> متصلة لا تضاهى.","demos":[{"label":"ترومبون (المنطقة الوسطى الجهيرة)","style":"trombone","notes":"Bb2,F3,Bb3,D4","dur":1,"step":330,"articulation":"legato"},{"label":"غليساندو الترومبون (بالمنزلقة)","style":"trombone-gliss","notes":"F3,Bb3","dur":1.2,"step":520}]},{"name":"التوبا والإيوفونيوم (Tuba & Euphonium)","tag":"باص مخروطي واسع","tagClass":"tag-peach","range":"D1 – F4 (كونتراباص توبا حتى Bb0)","tuning":"في F أو Eb أو C أو Bb","role":"عمق مهيب وهارمونيات جهيرة حريرية","earTip":"غني ومستدير وعميق بلا خشونة معدنية — يحمل قسم النحاسيات كله كأساس مخملي ناعم.","desc":"من 3.7 إلى 5.5 متر من الأنبوب النحاسي المخروطي الواسع تنتج أساساً ناعماً ومستديراً وسخياً على نحو مدهش دون أي قسوة معدنية. وفي فرق النفخ، يشكل التوبا و<em>الإيوفونيوم</em> الغنائي قاعدة مخملية متينة.","demos":[{"label":"أساس التوبا (أوكتاف + خامسة)","style":"tuba","notes":"F1,C2,F2","dur":1.05,"step":420,"articulation":"legato"}]}],"extraBox":{"heading":"تحويل لون النحاسيات بكواتم الصوت (Mutes) في مقارنة سمعية","facts":[{"title":"الكاتم المستقيم (Straight Mute)","text":"مخروط من الألمنيوم أو الألياف: يقلل الترددات الجهيرة ويحول الترومبيت أو الترومبون إلى صوت نافذ ومعدني وحاد (الجاز وموسيقى الأفلام)."},{"title":"كاتم هارمون (Wah-Wah Mute)","text":"اشتهر به مايلز ديفيس: يغلق الجرس تاركاً أنبوباً رفيعاً في المنتصف، فيمنح صوتاً حميمياً وأنفيّاً، وتحريك اليد أمام الفتحة يخلق تأثير «واه-واه» الشهير. وكان مايلز ديفيس نفسه ينزع هذا الأنبوب."},{"title":"كاتم الكوب والمكبس (Cup & Plunger)","text":"ينعّم كاتم الكوب الحدة إلى مخمل خافت؛ وفي البيغ باند، يجعل العازفون الآلات النحاسية «تتكلم» بتحريك مكبس مطاطي (<em>Plunger</em>) أمام الجرس."}],"demos":[{"label":"ترومبيت مفتوح","style":"trumpet","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"كاتم مستقيم (حاد)","style":"brass-mute","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"كاتم هارمون / واه-واه","style":"brass-wah","notes":"G4,Bb4,C5,G4","dur":1.05,"step":340,"articulation":"legato"}]}},"keyboards":{"title":"الآلات ذات المفاتيح","subtitle":"المطارق، الريش الناتفة، أنابيب الأورغن، الكهروميكانيك والمنفاخ","intro":{"tag":"عمالقة تعدد الأصوات","tagClass":"tag-peach","chip":"واجهة الـ 12 مفتاحاً نفسها","heading":"لوحة مفاتيح واحدة — عوالم صوتية مختلفة كلياً","body":"ما يجمع البيانو والهاربسيكورد وأورغن الأنابيب وفندر رودز والأكورديون هو الواجهة وحدها: 12 مفتاحاً لكل أوكتاف (7 بيضاء و5 سوداء) تتيح لعازف واحد أداء الباص والتآلفات واللحن معاً. أما ما يحدث فيزيائياً خلف المفتاح فيختلف كاختلاف الليل والنهار."},"items":[{"name":"البيانو العمودي وبيانو الحفلات الكبير (Grand Piano)","tag":"أوتار مطروقة (آلية المطارق)","tagClass":"tag-peach","range":"A0 – C8 (88 مفتاحاً • 27.5 – 4186 Hz)","tuning":"تعديل متساوٍ ممتد (~230 وتراً)","role":"الركيزة العالمية للكلاسيك والجاز والبوب والتأليف","earTip":"طرقة مطرقة واضحة وديناميكية يتبعها تلاشي طبيعي طويل — متدرج بحرية من الهمس إلى القوة الكاملة.","desc":"<strong>تطرق</strong> مطارق مكسوة باللباد أوتاراً فولاذية عالية الشد (حتى 3 أوتار متطابقة لكل نغمة!) ثم ترتد فوراً لتتركها تهتز بحرية. وترفع <em>دواسة الاستدامة (Sustain)</em> جميع الكواتم معاً فتتناغم الأوتار غير المضروبة بالرنين التعاطفي.","demos":[{"label":"بيانو كبير (أربيج بالدواسة)","style":"piano","notes":"C3,G3,E4,G4,B4,D5","dur":1.25,"step":210,"articulation":"arpeggio"}]},{"name":"الهاربسيكورد (Harpsichord / Cembalo)","tag":"أوتار منتوفة (ريشة / مِضراب)","tagClass":"tag-sage","range":"F1 – F6","tuning":"غالباً أنظمة ضبط تاريخية (Werckmeister / Vallotti)","role":"الباص المتصل في الباروك وبداية فضية حادة","earTip":"نتفة فضية معدنية سريعة بتلاشٍ قصير وفارق ضئيل جداً في الشدة — طابع باروكي فوري.","desc":"بدلاً من المطارق، يقوم مِضراب صغير (قديماً من ريش الغراب واليوم من الديلرين) بـ<strong>نتف</strong> الوتر عند الضغط على المفتاح. ولا تكاد قوة الإصبع تغيّر شدة الصوت: بل تنشأ التباينات من السجلات (4'، 8'، الدمج) وكثافة الكتابة. غني جداً بالتوافقيات العليا.","demos":[{"label":"رنين الهاربسيكورد الفضي","style":"cembalo","notes":"D4,F4,A4,D5,C#5,D5","dur":0.72,"step":195,"articulation":"arpeggio"}]},{"name":"أورغن الأنابيب والهارمونيوم (Pipe Organ & Harmonium)","tag":"آلة هوائية (صندوق هواء وسجلات)","tagClass":"tag-lilac","range":"من دواسة 32' (C0 ≈ 16.4 Hz) حتى 1'","tuning":"أنابيب شفهية ولسانية حسب الطول بالقدم","role":"تعدد أصوات صرحي باستدامة لا متناهية","earTip":"لا يتلاشى الصوت بعد الضغط على المفتاح، بل يبقى ثابتاً وممتلئاً في الفضاء حتى ترفع إصبعك.","desc":"تفتح لوحات المفاتيح اليدوية ودواسات القدم صمامات تدفع الهواء المضغوط عبر مئات أو آلاف الأنابيب المعدنية والخشبية. تشبه <em>السجلات الشفهية</em> الفلوت العملاق، وتزأر <em>السجلات اللسانية</em> كالأبواق. وتستمر كل نغمة بكامل قوتها ما دام الإصبع ضاغطاً! أما <strong>الهارمونيوم</strong> فيصدر صوته عبر ألسنة معدنية حرة الاهتزاز، كقريبه الأكورديون والهارمونيكا.","demos":[{"label":"أورغن الأنابيب (صوت كامل)","style":"organ","notes":"C3,G3,C4,E4,G4","dur":2,"step":0}]},{"name":"فندر رودز وبيانو المسرح (Fender Rhodes & Stage Piano)","tag":"قضبان رنانة كهروميكانيكية","tagClass":"tag-peach","range":"73 إلى 88 مفتاحاً (E1 – E7)","tuning":"قضبان معدنية (Tines) فوق لاقطات مغناطيسية","role":"الجاز، النيو-سول، بالادات البوب واللو-فاي","earTip":"بداية جرسية دافئة (كرنين معدني لطيف) فوق أساس ناعم، غالباً مع تريمولو عائم هادئ.","desc":"يطرق <strong>Fender Rhodes</strong> الأسطوري قضباناً معدنية حقيقية (<em>Tines</em>) بمطارق من اللباد والمطاط، وتلتقطها لاقطات مغناطيسية مثل الجيتار الكهربائي. في العزف الهادئ يكون مخملياً وبلورياً، ومع الضرب القوي يظهر طابعه الدافئ اللاذع (Bark). وتحاكي أجهزة Stage Piano الحديثة صوت رودز وورليتزر والبيانو الكبير للمسرح.","demos":[{"label":"فندر رودز (توزيع نيو-سول)","style":"rhodes","notes":"F3,A3,C4,E4,G4","dur":1.75,"step":110,"articulation":"arpeggio"}]},{"name":"هاموند B3 وكلافينيت (Hammond B3 & Clavinet)","tag":"عجلات نغمية، منزلقات وأيقونة الفانك","tagClass":"tag-sage","range":"لوحتا مفاتيح + دواسة باص (C2 – C7)","tuning":"9 منزلقات توافقية (Drawbars) + مكبر Leslie","role":"الغوسبل، السول، ثلاثي الجاز، الفانك والروك الكلاسيكي","earTip":"نقرة مفتاح إيقاعية قصيرة عند البدء، وتوافقيات أورغن كريمية وبريق مكبر Leslie الدوّار.","desc":"يمزج أورغن <strong>Hammond B3</strong> عبر 9 <em>منزلقات توافقية (Drawbars)</em> موجات جيبية تولّدها عجلات نغمية دوّارة، ثم يمررها عبر مكبر <em>Leslie</em> الدوّار. أما <strong>Clavinet</strong> الكهروميكانيكي فينقر أوتاراً حقيقية بمطارق مطاطية — وهو الصوت الفانكي اللاذع الذي خلدته أعمال ستيفي وندر.","demos":[{"label":"منزلقات هاموند (توزيع جاز)","style":"hammond","notes":"G3,B3,D4,F4,A4","dur":1.65,"step":0}]},{"name":"الأكورديون والباندونيون (Accordion & Bandoneon)","tag":"ألسنة معدنية حرة + منفاخ","tagClass":"tag-lilac","range":"F3 – A6 (اللوحة اليمنى؛ الباص أخفض)","tuning":"صفوف ألسنة (غالباً بتموج ميوزيت خفيف)","role":"التانغو، الشانسون، الموسيقى العالمية والفولكلور","earTip":"صوت منفاخ دافئ ومتنفس بتموج دقيق (تريمولو) ينشأ بين صفوف الألسنة المضبوطة بفارق ضئيل.","desc":"بسحب <em>المنفاخ</em> ودفعه يمر الهواء عبر عشرات الألسنة المعدنية الدقيقة. ومثل الوتريات، يستطيع العازف تضخيم النغمة أثناء استمرارها (كريشندو على نغمة ممدودة!). ويحمل <em>الباندونيون</em>، الذي اختُرع في ألمانيا، صوت التانغو المليء بالحنين.","demos":[{"label":"أكورديون (لحن ميوزيت)","style":"accordion","notes":"A3,C4,E4,A4,G4,E4","dur":0.9,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"مفتاح واحد، أربعة عوالم فيزيائية في مقارنة مباشرة","facts":[{"title":"غلاف الصوت يصنع الفارق","text":"استمع إلى تآلف دو الكبير (C Major) نفسه على الآلات الأربع أدناه: <em>البيانو</em> يطرق ويتلاشى ببطء، <em>الهاربسيكورد</em> ينتف ببريق قصير، <em>الأورغن</em> يمتد بلا نهاية، و<em>رودز</em> يغني بنعومة جرسية."},{"title":"الديناميك عبر الأصابع مقابل الهواء","text":"في البيانو ورودز تحدد سرعة الضغط شدة الصوت؛ وفي الهاربسيكورد وأورغن الأنابيب تغيّر السجلات امتلاء الصوت، بينما يتحكم ضغط المنفاخ في الأكورديون."}],"demos":[{"label":"بيانو (دو كبير)","style":"piano","notes":"C4,E4,G4","dur":1.5,"step":0},{"label":"هاربسيكورد (دو كبير)","style":"cembalo","notes":"C4,E4,G4","dur":1.2,"step":0},{"label":"أورغن (دو كبير)","style":"organ","notes":"C4,E4,G4","dur":1.6,"step":0},{"label":"رودز (دو كبير)","style":"rhodes","notes":"C4,E4,G4","dur":1.6,"step":0}]}},"plucked":{"title":"الوتريات النقرية والجيتارات","subtitle":"النايلون، الفولاذ، اللاقطات، جيتار الباص، الهارب والوتريات العالمية","intro":{"tag":"نبضة الوتر المنتوف","tagClass":"tag-sage","chip":"بداية واضحة وتلاشٍ طبيعي","heading":"موضع نقرك للوتر يشكّل اللون الصوتي فوراً","body":"يُنتج نقر الوتر بأطراف الأصابع أو الأظافر أو الريشة بدايةً حادةً تتلاشى بعدها التوافقيات العليا أسرع من النغمة الأساسية. اعزف <strong>قرب الفرس</strong> (<em>Sul Ponticello</em>) لطابع معدني حاد، أو <strong>فوق لوحة الأصابع</strong> (<em>Sul Tasto</em>) لدفء مستدير يشبه الهارب."},"items":[{"name":"الجيتار الكلاسيكي (نايلون) والجيتار الأكوستيك (فولاذ)","tag":"صناديق رنين صوتية","tagClass":"tag-peach","range":"E2 – B5 (فعلياً • يُكتب +1 أوكتاف)","tuning":"الضبط القياسي: E2 – A2 – D3 – G3 – B3 – E4","role":"المرافقة الإيقاعية، العزف بالأصابع، الفلامنكو، وكتابة الأغاني","earTip":"النايلون دافئ ومستدير وخشبي؛ أما أوتار الفولاذ فتلتمع بإشراق أطول وحضور معدني واضح.","desc":"تأسر <em>الجيتارات الكلاسيكية ذات أوتار النايلون</em> بنعومة ملمس الأصابع ووضوح تعدد الأصوات. أما <em>الجيتارات الأكوستيك ذات الأوتار الفولاذية</em> فتتميز بشدٍّ أعلى وتآلفات لامعة غنية بالترددات العليا تخترق الميكس بسهولة.","demos":[{"label":"جيتار كلاسيكي (نايلون دافئ)","style":"nylon","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"},{"label":"جيتار أكوستيك (فولاذ ساطع)","style":"guitar","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"}]},{"name":"الجيتار الكهربائي وسلسلة المؤثرات","tag":"لاقطات مغناطيسية + مضخم","tagClass":"tag-lilac","range":"E2 – E6 (فعلياً • يُكتب +1 أوكتاف؛ مع ثني الأوتار والتوافقيات)","tuning":"E – A – D – G – B – E (وضبطات منخفضة)","role":"ريفات الفانك، التآلفات الصافية، ريفات الروك والصولوهات الغنائية","earTip":"في الصوت الصافي (Clean) يتلألأ بوضوح بلوري مباشر؛ ومع Overdrive تتكاثف التوافقيات إلى ريفات روك ممتدة.","desc":"لا يكاد الجيتار الكهربائي ذو الجسم المصمت يصدر صوتاً أكوستيكياً بمفرده: إذ تحوّل الملفات (<em>اللاقطات / Pickups</em>) اهتزاز الأوتار الفولاذية إلى إشارة كهربائية. تمنح لاقطات <strong>Single-Coil</strong> صوتاً لامعاً وحاداً، بينما تلغي لاقطات <strong>Humbucker</strong> المزدوجة الطنين وتضخ وسطاً كريمياً دسماً — ثم يُشكَّل الصوت عبر المضخم والتشويه (Overdrive) والمؤثرات.","demos":[{"label":"جيتار كهربائي Clean (تآلف رابعات)","style":"eguitar-clean","notes":"A2,D3,G3,C4,E4","dur":1.35,"step":120,"articulation":"arpeggio"},{"label":"جيتار كهربائي Overdrive (ريف روك)","style":"eguitar-overdrive","notes":"E2,G2,A2,E2,G2,B2,A2","dur":0.55,"step":220,"articulation":"legato"}]},{"name":"جيتار الباص (4 و5 أوتار وعديم الدساتين)","tag":"الرابط بين الكيك والهارموني","tagClass":"tag-sage","range":"E1 (أو B0 في ذي 5 أوتار) – G4 (فعلياً • يُكتب +1 أوكتاف)","tuning":"E1 – A1 – D2 – G2","role":"أساس الإيقاع مع الدرامز والركيزة الهارمونية الشاملة","earTip":"نقرة جهيرة ثابتة ومحددة أخفض بأوكتاف من الجيتار — تربط الإيقاع بجذور التآلفات.","desc":"يُضبط أخفض بأوكتاف من الجيتار تماماً كالكونتراباص، لكنه مزود بدساتين لضبط فوري دقيق. بالعزف بالأصابع يكون مستديراً وعميقاً، وبالريشة يخترق ميكسات الروك، وبأسلوب <strong>Slap &amp; Pop</strong> يشعل الفانك، وفي النسخة عديمة الدساتين (<em>Fretless</em>) ينزلق بفيبراتو سائل شبيه بالصوت البشري.","demos":[{"label":"إيقاع جيتار باص (أوكتاف وخامسة)","style":"ebass","notes":"E1,E1,G1,A1,B1,E2","dur":0.65,"step":260,"articulation":"legato"}]},{"name":"الهارب الكونسرتي (ذو الدواسات المزدوجة)","tag":"47 وتراً و7 دواسات مزدوجة","tagClass":"tag-peach","range":"Cb1 – Gb7 (أكثر من 6.5 أوكتاف)","tuning":"سلم دياتوني (أحمر = C، أزرق/أسود = F)","role":"غليساندو متلألئ، أربيجات وبريق أوركسترالي","earTip":"تدفق خفيف كالأجراس برنين طويل — لا مثيل له عند انزلاق الأصابع في غليساندو الهارب السريع.","desc":"يحمل كل وتر من أوتار الهارب الـ 47 درجة سلمية دياتونية خاصة. وتغيّر سبع دواسات قدم ذات ثلاث وضعيات (♭، ♮، ♯) ضبط جميع أوكتافات النغمة نفسها في لحظة، مما يسمح بعزف غليساندو متلألئ عبر كل الأوتار ضمن تآلف واحد محدد.","demos":[{"label":"غليساندو الهارب (سلم خماسي)","style":"harp","notes":"C3,D3,E3,G3,A3,C4,D4,E4,G4","dur":1.15,"step":115,"articulation":"arpeggio"}]},{"name":"اليوكوليلي والماندولين والبانجو","tag":"ألوان فولكلورية وأكوستيكية مدمجة","tagClass":"tag-sage","range":"D3 – A6 (البانجو من D3، المندولين من G3، اليوكوليلي من C4)","tuning":"اليوكوليلي: G4–C4–E4–A4 • الماندولين: كالكمان","role":"مرافقة مشرقة، البلوغراس، الفولك والإندي بوب","earTip":"اليوكوليلي خفيف وحاد ومشرق؛ الماندولين فضي بتريمولو الأوتار المزدوجة؛ والبانجو حاد وإيقاعي بفضل جلده المشدود.","desc":"يعتمد <strong>اليوكوليلي</strong> من هاواي على 4 أوتار نايلون ناعمة بضبط راجع (حيث يُضبط الوتر الأعلى بدرجة حادة!). ويضم <strong>الماندولين</strong> أربعة أزواج من الأوتار الفولاذية كالكمان. أما في <strong>البانجو</strong> فينقل الفرس الاهتزاز إلى جلد طبل مشدود يمنحه رنينه الساطع الحاد.","demos":[{"label":"يوكوليلي (نقر مشرق)","style":"ukulele","notes":"G4,C4,E4,A4,G4,C5","dur":0.85,"step":150,"articulation":"arpeggio"},{"label":"بانجو (رنين حاد ومباشر)","style":"banjo","notes":"G4,D3,G3,B3,D4,B3","dur":0.55,"step":155,"articulation":"arpeggio"}]},{"name":"وتريات نقرية عالمية: العود والسيتار والكوتو","tag":"تقاليد وترية عالمية","tagClass":"tag-lilac","range":"نحو D2 – G5 (حسب الثقافة الموسيقية)","tuning":"العود: بلا دساتين (مقامات) • السيتار: أوتار رنين","role":"الموسيقى العربية المقامية، الراغا الهندية والكلاسيك الياباني","earTip":"العود دافئ ومستدير وخشبي بلا دساتين؛ أما السيتار فيرنّ بثراء توافقي فوق أوتار تعاطفية مهتزة.","desc":"<strong>العود</strong> العربي عديم الدساتين هو الأصل التاريخي للّيوت الأوروبي، ويتيح زنده الأملس عزف أرباع الأصوات والثالثات المتوسطة بدقة فائقة. ويملك <strong>السيتار</strong> الهندي حتى 13 وتراً تعاطفياً تنسج بساطاً توافقياً متلألئاً، بينما تُنقر أوتار <strong>الكوتو</strong> الياباني الـ 13 فوق فَرَسات متحركة.","demos":[{"label":"عود (جملة مقامية دافئة)","style":"oud","notes":"D3,Eb3,F#3,G3,A3,G3,F#3,D3","dur":0.85,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"اسمع أثر موضع النقر مباشرة: Sul tasto مقابل Sul ponticello","facts":[{"title":"Sul tasto (فوق لوحة الأصابع)","text":"عند نقر الوتر قرب منتصفه تطغى النغمة الأساسية والتوافقيات الدافئة المنخفضة — فيغدو الصوت مستديراً وناعماً وجرسياً."},{"title":"Sul ponticello (ملاصقاً للفرس)","text":"قرب الفرس تنشط التوافقيات العليا أساساً — فتصبح النغمة نفسها فجأة ساطعة ومعدنية ورشيقة ونافذة."}],"demos":[{"label":"Sul tasto (ناعم فوق لوحة الأصابع)","style":"sul-tasto","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"},{"label":"Sul ponticello (ساطع قرب الفرس)","style":"sul-ponticello","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"}]}},"electronic":{"title":"الآلات الإلكترونية والاستوديو","subtitle":"مكونات السنثسايزر، FM، السامبلر، المؤثرات والـ DAW","intro":{"tag":"تصميم الصوت والإنتاج","tagClass":"tag-sage","chip":"آلات إلكترونية ورقمية","heading":"من الرنين الفيزيائي إلى نحت الموجات الصوتية مباشرة","body":"تستمد الآلات الأكوستيكية طابعها من الخشب أو النحاس أو الجلد المشدود. أما الآلات الإلكترونية فتبدأ من موجات كهربائية أو رقمية خام، مما يتيح لك تشكيل ثراء التوافقيات، وسرعة البداية، وتطور الطابع الصوتي عبر الزمن بدقة تامة."},"items":[{"name":"السنثسايزر الطرحي (التناظري والافتراضي)","tag":"مذبذب + مرشح + غلاف (ADSR)","tagClass":"tag-sage","range":"الطيف السمعي الكامل (من 20 Hz حتى أعلى الترددات)","tuning":"فولت/أوكتاف أو MIDI (بما في ذلك الميكروتونال)","role":"خطوط باص ضخمة، ألحان ليد حادة، وبادات تناظرية مخملية","earTip":"صوت أساسي غني بالتوافقيات يتحول بسلاسة من داكن مكتوم إلى مشرق متوهج مع فتح وإغلاق مرشح الرنين.","desc":"البنية الكلاسيكية التي اشتهر بها Minimoog: يولّد <strong>1. المذبذب (VCO)</strong> موجات خام غنية مثل <em>سن المنشار</em> (كل التوافقيات: عريض وشبيه بالوتريات)، أو <em>الموجة المربعة</em> (المربعة توافقيات فردية فقط، والنبضية الضيقة تضيف الزوجية: من المجوف إلى الأنفي)، أو <em>المثلث/الجيب</em> (نقي/ساب). وينحت <strong>2. المرشح (VCF)</strong> البريق عبر <em>التردد القاطع (Cutoff)</em> و<em>الرنين (Resonance)</em>! ويشكّل <strong>3. الغلاف (ADSR)</strong> البداية، الهبوط، الاستدامة، والتلاشي.","demos":[{"label":"ليد سن المنشار (Legato)","style":"synth-saw","notes":"C3,E3,G3,B3,C4","dur":0.85,"step":240,"articulation":"legato"},{"label":"حركة المرشح (Cutoff + رنين)","style":"synth-filter","notes":"C2,G2,C3,E3","dur":2.2,"step":0},{"label":"باد تناظري دافئ","style":"synth-pad","notes":"C3,G3,B3,D4,E4","dur":2.2,"step":0}]},{"name":"التوليف الترددي (FM) والموجات المجدولة (Wavetable) والحبيبي (Granular)","tag":"عوالم صوتية رقمية","tagClass":"tag-lilac","range":"من النغمات البلورية إلى الملامس السينمائية المتحركة","tuning":"دقيق على مستوى العينة / قابل للضبط الميكروتوني","role":"أجراس زجاجية وبيانو كهربائي من الثمانينيات، باص حديث وبادات","earTip":"توافقيات بلورية جرسية أو معدنية متلألئة تتبدل بسرعة خاطفة في لحظة انطلاق الصوت.","desc":"يعدّل <strong>توليف FM</strong> (الأسطوري في Yamaha DX7) تردد موجة بأخرى بسرعة سمعية، مولّداً أجراساً معدنية باردة وبيانو ثمانينيات وباصاً قوياً دون مرشح. وتنزلق أجهزة <strong>Wavetable</strong> بسلاسة بين أشكال موجية متحولة، بينما يقطّع <strong>التوليف الحبيبي</strong> التسجيلات إلى ذرات (10–50 ms) لينسج سحباً صوتية ساحرة.","demos":[{"label":"أجراس FM / طابع DX7","style":"fm-bell","notes":"C5,G4,E5,B4,C5","dur":1.25,"step":260,"articulation":"arpeggio"},{"label":"باد عائم غني بالتوافقيات","style":"synth-pad","notes":"A2,E3,G3,B3,D4","dur":2.2,"step":0}]},{"name":"السامبلر والميلوترون وآلات الإيقاع (808 / 909 / MPC)","tag":"أخذ العينات ومنظم الخطوات","tagClass":"tag-peach","range":"مدى كروماتي كامل عبر إعادة المعاينة","tuning":"قابل للعزف الكروماتي عبر المفاتيح والبادات","role":"إيقاعات الهيب هوب والهاوس والتكنو والبوب والنماذج الأوركسترالية","earTip":"تسمع خط ساب-باص 808 كضغط جيبي عميق ومستدير تسبقه دفعة كيك قصيرة في البداية.","desc":"يلتقط <strong>السامبلر</strong> أي صوت واقعي (كورالات، مقاطع فينيل، أصوات يومية) ويوزعه على لوحة المفاتيح (وسبقه <em>الميلوترون</em> ذو الأشرطة المغناطيسية!). ومنحتنا آلات إيقاع أيقونية مثل Roland <em>TR-808</em> سنير وتصفيقاً وكاوبيل صناعية، وإطالة نغمة الكيك الجيبية فيها ولّدت خطوط الساب-باص الشهيرة في الهيب هوب والتراب.","demos":[{"label":"استمع لخط ساب-باص 808","style":"sub-808","notes":"C2,C2,Eb2,G2,C2","dur":0.72,"step":310,"articulation":"legato"}]},{"name":"المؤثرات وتشكيل الصوت (Reverb وDelay وChorus وDrive)","tag":"الفضاء والحركة والتشبع","tagClass":"tag-lilac","range":"خلف أي إشارة — أكوستيكية كانت أو إلكترونية","tuning":"نسبة المزج بين الجاف والمعالَج (Dry / Wet)","role":"العمق المكاني، الأصداء الإيقاعية وهوية الصوت","earTip":"يحيط الريفيرب الصوت بذيل مكاني ناعم؛ بينما يكرره الديلاي بوضوح كصدى إيقاعي منتظم.","desc":"أصبحت المؤثرات آلات قائمة بذاتها: يحاكي <strong>الريفيرب (Reverb)</strong> فضاءات حقيقية من الغرفة الصغيرة إلى الكاتدرائية. ويصنع <strong>الديلاي (Delay)</strong> تكرارات إيقاعية. ويضيف <strong>Chorus وPhaser</strong> حركة عائمة عبر إزاحات زمنية وطورية دقيقة، بينما يمنح <strong>Saturation / Overdrive</strong> دفئاً وتوافقيات إضافية.","demos":[{"label":"صوت جاف (Dry)","style":"fx-dry","notes":"A3,C4,E4,A4","dur":1,"step":140,"articulation":"arpeggio"},{"label":"+ ريفيرب (Reverb)","style":"fx-reverb","notes":"A3,C4,E4,A4","dur":1.1,"step":140,"articulation":"arpeggio"},{"label":"+ صدى (Delay)","style":"fx-delay","notes":"A3,C4,E4,A4","dur":0.9,"step":160,"articulation":"arpeggio"}]},{"name":"محطة العمل الصوتية (DAW)، الآلات الافتراضية وميكس الاستوديو","tag":"ورشة الاستوديو الحديث","tagClass":"tag-sage","range":"بيئة موسيقية حاسوبية متكاملة","tuning":"ضبط طبقة وأتمتة بالزمن الحقيقي","role":"التأليف، التوزيع، الميكس، والماسترينغ","earTip":"يبدو الميكس المتقن منظماً لأن المعادل والضاغط والتوزيع المجسم يمنح كل صوت مكانه الواضح.","desc":"تجمع <em>محطة العمل الصوتية الرقمية (DAW)</em> أجهزة التسجيل ورفوف المعالجات وأوركسترات افتراضية كاملة في شاشة واحدة. عبر <strong>MIDI</strong> تقود أجهزة السنث البرمجية ومكتبات العينات، وتنحت المساحة بـ<strong>المعادل (EQ)</strong>، وتضبط القوة بـ<strong>الضاغط (Compressor)</strong>، وتبقي الأغنية حية بـ<strong>الأتمتة (Automation)</strong>.","demos":[{"label":"استمع لطبقة سنث دافئة","style":"synth-pad","notes":"F2,C3,A3,E4","dur":1.9,"step":0}]}],"extraBox":{"heading":"المكوّنات الأربعة الأساسية لكل سنثسايزر","facts":[{"title":"1. المذبذب (OSC)","text":"يولّد الموجة الخام (جيبية، مثلثة، سن منشار، مربعة) ويحدد طبقة الصوت ومحتواه التوافقي الأولي."},{"title":"2. المرشح (VCF)","text":"ينحت إشراق الصوت كالنحات: يقص مرشح التمرير المنخفض الترددات العليا، بينما يبرز <em>الرنين</em> نقطة القطع."},{"title":"3. الغلاف (ADSR)","text":"يرسم تطور الصوت عبر الزمن: <em>Attack</em> (البداية)، <em>Decay</em> (الهبوط)، <em>Sustain</em> (الثبات)، و<em>Release</em> (التلاشي)."},{"title":"4. المذبذب البطيء (LFO)","text":"مذبذب بطيء غير مسموع (0.1–10 Hz) يحرك الطبقة (فيبراتو) أو الشدة (تريمولو) أو المرشح بنبض إيقاعي منتظم."}]}},"ensembles":{"title":"الأوركسترا والفرق والمجموعات الموسيقية","subtitle":"لماذا تبدو عشرات الآلات واضحة معاً بدلاً من أن تتداخل وتتشوش؟","intro":{"tag":"التوزيع ومساحة الترددات","tagClass":"tag-peach","chip":"توزيع المهام الصوتية","heading":"سر التوزيع الأوركسترالي الناجح: التردد + الدور","body":"عندما يعزف 80 موسيقياً في سيمفونية أو 5 أعضاء في فرقة روك معاً، يجب أن تشغل كل آلة <strong>نطاقها الترددي</strong> الخاص (جهير، وسط، حاد) وأن تؤدي <strong>وظيفة إيقاعية أو هارمونية</strong> واضحة. وقد نشأت كل تشكيلة موسيقية كلاسيكية لحل هذه المعادلة بالذات."},"items":[{"name":"الأوركسترا السيمفونية (~70–100 موسيقي)","tag":"4 عائلات كبرى","tagClass":"tag-peach","range":"من ساب-باص الكونتراباص إلى بريق البيكولو (~29 Hz – > 4 kHz)","tuning":"نغمة الحفل A4 = 440–443 Hz","role":"مدى ديناميكي هائل ولوحة ألوان أوركسترالية كاملة","earTip":"بساط عريض ومتواصل من الوتريات كأساس، تعلوه ألوان الخشبيات المنتقاة وذروات النحاسيات الساطعة.","desc":"لماذا يوجد أكثر من 50 عازف وتريات مقابل 2–4 آلات نفخ خشبية أو نحاسية؟ لأن ترومبيت واحداً يطغى على عشر آلات كمان! ينسج قسم الوتريات الكبير <em>البساط</em> الصوتي المتصل، وترسم الخشبيات المنفردة خطوطاً رشيقة، وتبني النحاسيات الذروات البطولية، بينما تضخ التيمباني والإيقاعات النفس الدرامي.","demos":[{"label":"بساط وتريات + فانفار نحاسية","ensembleKey":"ens-orchestra"}]},{"name":"موسيقى الحجرة (الرباعي الوتري والخماسي النفخي)","tag":"شفافية فردية","tagClass":"tag-sage","range":"4 أو 5 أصوات متكافئة في حوار متصل","tuning":"ضبط طبيعي متناغم داخل المجموعة","role":"تفاعل حميمي شبيه بكورال SATB الرباعي","earTip":"يبقى كل صوت منفرداً واضحاً كالبلور — كحوار حي بين أربعة متحدثين متكافئين.","desc":"يعكس <strong>الرباعي الوتري</strong> الكلاسيكي (كمانان، فيولا، تشيلو) الكورال رباعي الأصوات بدقة: لون متجانس، وضوح جراحي، وكونترابنط مرن. أما <strong>الخماسي النفخي</strong> (فلوت، أوبوا، كلارينيت، باصون + هورن!) فيخوض التحدي المعاكس: خمسة ألوان متباينة يصهرها دفء الهورن.","demos":[{"label":"رباعي وتري (تراكم الأصوات الأربعة)","ensembleKey":"ens-quartet"}]},{"name":"البيغ باند وفرقة الجاز (Big Band & Jazz Combo)","tag":"قسم الإيقاع مقابل قسم النفخ","tagClass":"tag-lilac","range":"كتابة تآلفات متقاربة (Block Voicings)","tuning":"تعبير السوينغ والسؤال والجواب","role":"باص ماشٍ ودرامز دافعان تحت طبقات النحاسيات","earTip":"نبض سوينغ متواصل من الصنوج والباص الماشي تحت مداخلات متقطعة دقيقة من قسم النفخ.","desc":"يقوم البيغ باند على قطبين: <strong>قسم الإيقاع</strong> (درامز، كونتراباص/باص، بيانو، جيتار) الذي يؤمّن السوينغ والهارموني المتواصلين؛ و<strong>قسم النفخ</strong> (5 ساكسفونات، 4 ترومبونات، 4 ترومبيتات) الذي يتبادل توزيعات غنية (مثل <em>Drop-2</em>) في حوار حيوي من النداء والاستجابة.","demos":[{"label":"بيغ باند (باص ماشٍ + قسم النفخ)","ensembleKey":"ens-bigband"}]},{"name":"فرقة البوب والروك والفانك الحديثة","tag":"مسارات ترددية مفصولة بوضوح","tagClass":"tag-peach","range":"من أرضية الساب-باص إلى هواء حضور الصوت الغنائي","tuning":"تلاحم محكم بين الكيك وجيتار الباص","role":"إيقاع متماسك، لوازِم لا تُنسى وصوت غنائي بارز","earTip":"يلتحم الكيك وجيتار الباص في القاع، ويؤكد السنير النبضتين 2 و4، وتملأ المفاتيح والجيتارات الوسط مع ترك مساحة للغناء.","desc":"يحكم <strong>الكيك + جيتار الباص (أو 808)</strong> القاعدة الجهيرة (40–250 Hz). وينحت <strong>السنير والهاي-هات</strong> الإطار الإيقاعي. وتملأ <strong>الجيتارات والمفاتيح أو السنث</strong> المنطقة الوسطى (300 Hz – 3 kHz) مع تراجع لطيف في المقاطع ليتنفس <strong>الصوت الغنائي الرئيسي</strong> (1–4 kHz) بوضوح.","demos":[{"label":"إيقاع الفرقة (درامز + باص + بيانو)","ensembleKey":"ens-rockband"}]},{"name":"الكورال والمجموعة الغنائية (SATB)","tag":"الأصوات كآلة موسيقية","tagClass":"tag-lilac","range":"من الباص E2 إلى السوبرانو C6 (SATB)","tuning":"ضبط طبيعي مرن بلا مفاتيح ثابتة","role":"اندماج تآلفات صافٍ، الكلمة، والدفء الإنساني","earTip":"اندماج سلس بين السوبرانو والألتو والتينور والباص — وغالباً ما يبدو الغناء الجماعي بلا آلات أصفى وأكثر إشراقاً من الآلات ذات المفاتيح.","desc":"ينقسم الكورال المختلط مثل الرباعي الوتري إلى أربع طبقات (<strong>سوبرانو، ألتو، تينور، باص</strong>). ولأن الأصوات البشرية تضبط الطبقة بسلاسة فائقة، تستقر الثالثات والخامسات النقية دون اهتزاز ترددي — وهو أثر يبرز بوضوح في غناء الأ كابيلا والباربرشوب.","demos":[{"label":"كورال SATB (الباص ← السوبرانو)","ensembleKey":"ens-choir"}]}],"extraBox":{"heading":"القواعد الذهبية لتوزيع جماعي شفاف ومتوازن","facts":[{"title":"لكل آلة طابقها الترددي","text":"إذا عزف الباص واليد اليسرى للبيانو والترومبون تآلفات كثيفة تحت 150 Hz في آن واحد، يتشوّش الصوت فوراً. التوزيع الجيد يوزّع الجهير والوسط والحاد بنقاء."},{"title":"السؤال والجواب (Call & Response)","text":"بدلاً من عزف الجميع معاً طوال الوقت، تتناوب المجموعات: حين يغني اللحن تهدأ آلات النفخ، وفي وقفة الغناء يجيب الريف."},{"title":"توزيع المسرح والستيريو","text":"في قاعة الحفلات تجلس الوتريات الهادئة في المقدمة والنحاسيات والإيقاعات القوية في الخلف؛ وفي الاستوديو يوزّع الستيريو الآلات يساراً ووسطاً ويميناً."}]}}};
const MODES_ENCYCLOPEDIA_AR = [{"id":"lydian","name":"ليدي (Lydian)","family":"major","familyLabel":"عائلة الكبير","brightness":"1 / 7 • مشرق ومحلّق","badgeClass":"badge-peach","rootLabel":"C","stammton":"النمط الرابع للسلم الكبير (مثل C كبير بدءاً من F)","formula":"1 · 2 · 3 · ♯4 · 5 · 6 · 7","steps":"W – W – W – H – W – W – H","charNote":"رابعة زائدة (⁦♯4⁩، مثل F♯ فوق C)","vamp":"I – II (C – D)","desc":"أكثر الأنماط الدياتونية السبعة إشراقاً. رفع الدرجة الرابعة إلى ⁦♯4⁩ يزيل الاحتكاك بنصف البُعد مع الثالثة الكبيرة، فيمنح النمط الليدي خفته الحالمة والطافية والسينمائية.","usage":"<strong>الاستخدام الموسيقي:</strong> مفضل بشدة في موسيقى الأفلام للدهشة والخيال العلمي (جون ويليامز <em>E.T.</em>، شارة <em>The Simpsons</em>، داني إلفمان)، وفي روك الجيتار التعبيري (جو ساترياني، ستيف فاي)، وفي تآلفات الجاز المعلقة Maj7(♯11).","notes":"C4,D4,E4,F#4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["D3","F#4","A4"]]},{"id":"ionian","name":"أيوني (السلم الكبير)","family":"major","familyLabel":"عائلة الكبير","brightness":"2 / 7 • متوازن وصافٍ","badgeClass":"badge-sage","rootLabel":"C","stammton":"النمط الأول: السلم الكبير الطبيعي (C كبير)","formula":"1 · 2 · 3 · 4 · 5 · 6 · 7","steps":"W – W – H – W – W – W – H","charNote":"رابعة تامة (4) + نغمة حساسة حادة (7 → 1)","vamp":"I – IV – V – I","desc":"النمط الكبير الكلاسيكي. ينحلّ الترايتون بين الدرجتين 4 و7 بوضوح نحو درجة القرار والثالثة، مولّداً شعوراً راسخاً بالاستقرار والصفاء والانحلال.","usage":"<strong>الاستخدام الموسيقي:</strong> العمود الفقري للهارموني الوظيفي الغربي، والسيمفونيات الكلاسيكية، ولوازم البوب المبهجة، والأغاني الشعبية حين يسود الفرح والوضوح.","notes":"C4,D4,E4,F4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["F3","A4","C5"],["G3","B4","D5"],["C3","E4","G4"]]},{"id":"mixolydian","name":"ميكسوليدي (Mixolydian)","family":"major","familyLabel":"عائلة الكبير","brightness":"3 / 7 • دافئ ومندفع","badgeClass":"badge-peach","rootLabel":"C","stammton":"النمط الخامس للسلم الكبير (مثل C كبير بدءاً من G)","formula":"1 · 2 · 3 · 4 · 5 · 6 · ♭7","steps":"W – W – H – W – W – H – W","charNote":"سابعة صغيرة (⁦♭7⁩، مثل Bb فوق C)","vamp":"I – ♭VII (C – Bb)","desc":"نمط كبير يستبدل النغمة الحساسة الكلاسيكية بسابعة صغيرة مريحة (⁦♭7⁩)، فتضفي عليه فوراً روح البلوز والروك الواثق.","usage":"<strong>الاستخدام الموسيقي:</strong> ملك الروك الكلاسيكي والفانك والفولك الكلتي والريغي (البيتلز <em>Norwegian Wood</em>، AC/DC، ديب بيربل)، والسلم المفضل في الجاز فوق تآلفات المسيطرة السباعية (V7).","notes":"C4,D4,E4,F4,G4,A4,Bb4,C5","vampChords":[["C3","E4","G4"],["Bb3","D4","F4"]]},{"id":"dorian","name":"دوري (Dorian)","family":"minor","familyLabel":"عائلة الصغير","brightness":"4 / 7 • مخملي وإيقاعي","badgeClass":"badge-lilac","rootLabel":"C","stammton":"النمط الثاني للسلم الكبير (مثل C كبير بدءاً من D)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · ♭7","steps":"W – H – W – W – W – H – W","charNote":"سادسة كبيرة طبيعية داخل الصغير (⁦♮6⁩، مثل A فوق C)","vamp":"i – IV (Cm – F)","desc":"في منتصف طيف الإشراق تماماً: ثالثة صغيرة وسابعة صغيرة تضيئهما سادسة كبيرة مفعمة بالروح (⁦♮6⁩). أنيق ومتدفق دون مأساوية مفرطة: حركة خالصة للأمام.","usage":"<strong>الاستخدام الموسيقي:</strong> البطل بلا منازع للفانك والسول والجاز المقامي والروك (مايلز ديفيس <em>So What</em>، سانتانا <em>Oye Cómo Va</em>، دافت بانك <em>Get Lucky</em>، بينك فلويد) إضافة إلى الألحان الكلتية.","notes":"C4,D4,Eb4,F4,G4,A4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["F3","A4","C5"]]},{"id":"aeolian","name":"إيولي (الصغير الطبيعي)","family":"minor","familyLabel":"عائلة الصغير","brightness":"5 / 7 • عميق وشجي","badgeClass":"badge-sage","rootLabel":"C","stammton":"النمط السادس للسلم الكبير (مثل C كبير بدءاً من A)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"W – H – W – W – H – W – W","charNote":"سادسة صغيرة (⁦♭6⁩، مثل Ab) + سابعة صغيرة (⁦♭7⁩)","vamp":"i – ♭VI – ♭VII (Cm – Ab – Bb)","desc":"السلم الصغير الطبيعي. خفض الدرجة السادسة إلى ⁦♭6⁩ فوق الخامسة بنصف بُعد يولّد كثافة عاطفية ونفساً درامياً وحنيناً رقيقاً.","usage":"<strong>الاستخدام الموسيقي:</strong> حاضر في كل مكان في بالادات الروك وأغاني البوب الصغيرة (أديل، <em>All Along the Watchtower</em>) والـ R&amp;B ومقاطع الأفلام الملحمية. بخلاف ⁦♮6⁩ المشرقة في الدوري، تتنهد ⁦♭6⁩ برقة نحو الخامسة.","notes":"C4,D4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Ab3","C4","Eb4"],["Bb3","D4","F4"]]},{"id":"phrygian","name":"فريجي (Phrygian)","family":"minor","familyLabel":"عائلة الصغير","brightness":"6 / 7 • داكن وساحر","badgeClass":"badge-lilac","rootLabel":"C","stammton":"النمط الثالث للسلم الكبير (مثل C كبير بدءاً من E)","formula":"1 · ♭2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"H – W – W – W – H – W – W","charNote":"ثانية صغيرة فوق القرار مباشرة (⁦♭2⁩، مثل Db → C)","vamp":"i – ♭II (Cm – Db)","desc":"وضع احتكاك نصف بُعد مباشرة فوق درجة القرار يخلق فوراً غموضاً ونكهة إسبانية-شرقية. وتميل تلك الـ ⁦♭2⁩ بقوة لا تقاوم للهبوط نحو النغمة الأساسية.","usage":"<strong>الاستخدام الموسيقي:</strong> روح الفلامنكو الإسباني (غالباً مع ثالثة كبيرة كـ<em>فريجي مسيطر / حجاز</em>)، والميتال (ميتاليكا)، والتراب الداكن، وموسيقى التشويق والتوتر.","notes":"C4,Db4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Db3","F4","Ab4"]]},{"id":"locrian","name":"لوكري (Locrian)","family":"minor","familyLabel":"عائلة الصغير","brightness":"7 / 7 • ناقص وغير مستقر","badgeClass":"badge-lilac","rootLabel":"C","stammton":"النمط السابع للسلم الكبير (مثل C كبير بدءاً من B)","formula":"1 · ♭2 · ♭3 · 4 · ♭5 · ♭6 · ♭7","steps":"H – W – W – H – W – W – W","charNote":"خامسة ناقصة (⁦♭5⁩، مثل Gb) + ⁦♭2⁩","vamp":"iø7 – ♭II (Cm7♭5 – Db)","desc":"النمط الدياتوني الوحيد الذي يفتقر إلى خامسة تامة مستقرة فوق نغمته الأساسية. بدلاً من ذلك يكون تآلف القرار نفسه ناقصاً أو نصف ناقص (m7♭5) ومشحوناً بالقلق.","usage":"<strong>الاستخدام الموسيقي:</strong> نادر كمقام رئيسي لمقطوعة كاملة (مثل بيورك <em>Army of Me</em> والبروغريسيف ميتال)، لكنه لا غنى عنه في الجاز فوق التآلفات نصف الناقصة (iiø7 في تتابع ii–V–i الصغير) ومشاهد التوتر.","notes":"C4,Db4,Eb4,F4,Gb4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","Gb4","Bb4"],["Db3","F4","Ab4"]]},{"id":"harmonic-minor","name":"الصغير الهارموني (تنويع إضافي)","family":"variant","familyLabel":"تنويع الصغير","brightness":"درامي • كلاسيكي، نيوكلاسيكي وشرقي","badgeClass":"badge-peach","rootLabel":"C","stammton":"صغير طبيعي مع رفع الدرجة السابعة إلى نغمة حساسة (⁦♭7 → 7⁩)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · 7","steps":"W – H – W – W – H – 1½ – H","charNote":"نغمة حساسة (سابعة كبيرة، 7) + قفزة ثانية زائدة (⁦♭6 → 7⁩، 3 أنصاف أبعاد!)","vamp":"i – V7 (Cm – G7)","desc":"يجمع بين ⁦♭6⁩ الداكنة في الإيولي والنغمة الحساسة الكبيرة اللامعة (7). وتفتح بينهما قفزة تعبيرية من 3 أنصاف أبعاد تستحضر فوراً دراما الباروك والتانغو والزخارف الشرقية.","usage":"<strong>الاستخدام الموسيقي:</strong> يمنح السلالم الصغيرة مسيطرة كبيرة حقيقية V7 (باخ، موزارت، الفلامنكو، والميتال النيوكلاسيكي مثل يانغوي مالمستين). وينتج نمطه الخامس <em>الفريجي المسيطر</em> (روح مقام الحجاز).","notes":"C4,D4,Eb4,F4,G4,Ab4,B4,C5","vampChords":[["C3","Eb4","G4"],["G3","B4","D5","F5"]]},{"id":"melodic-minor","name":"الصغير اللحني (صغير الجاز)","family":"variant","familyLabel":"تنويع الصغير","brightness":"أنيق • أفلام النوار، الجاز الحديث والفيوجن","badgeClass":"badge-sage","rootLabel":"C","stammton":"مطابق للسلم الكبير مع خفض الثالثة فقط (⁦♭3⁩)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · 7","steps":"W – H – W – W – W – W – H","charNote":"⁦♭3⁩ مقترنة بسادسة كبيرة طبيعية (⁦♮6⁩) ونغمة حساسة (7)","vamp":"imMaj7 – IV7 (CmMaj7 – F7)","desc":"استُخدم في الأصل صعوداً لتليين القفزة الواسعة في الصغير الهارموني (مع العودة للصغير الطبيعي هبوطاً). أما الجاز الحديث فيحتفظ بهذه الصيغة المرفوعة في الاتجاهين كعالم هارموني مستقل.","usage":"<strong>الاستخدام الموسيقي:</strong> يمنح ذلك اللون الغامض لأفلام النوار (mMaj7)، وهو السلم الأم لألوان الجاز الأساسية مثل الليدي المسيطر (النمط الرابع) والسلم المعدّل Altered (النمط السابع).","notes":"C4,D4,Eb4,F4,G4,A4,B4,C5","vampChords":[["C3","Eb4","G4","B4"],["F3","A4","C5","Eb5"]]}];
const KEYS_CIRCLE_DATA_AR = [{"id":"key-0","group":"neutral","sigBadge":"0 علامات تحويل","majorName":"C كبير","minorName":"A صغير","rootMidi":60,"minorMidi":57,"accidentalList":"بلا دييز أو بيمول (المفاتيح البيضاء فقط)","chords":"I C · ii Dm · iii Em · IV F · V G · vi Am · vii° B°","instrumentTip":"نقطة البداية الكلاسيكية على البيانو والريكوردر وإحماء الصوت"},{"id":"key-1s","group":"sharp","sigBadge":"1 ♯","majorName":"G كبير","minorName":"E صغير","rootMidi":55,"minorMidi":52,"accidentalList":"1♯: F♯ (النغمة الحساسة نحو G)","chords":"I G · ii Am · iii Bm · IV C · V D · vi Em · vii° F♯°","instrumentTip":"محبوب جداً للوتريات القوسية (الأوتار المطلقة G/D/A/E) والجيتار الأكوستيك"},{"id":"key-2s","group":"sharp","sigBadge":"2 ♯","majorName":"D كبير","minorName":"B صغير","rootMidi":62,"minorMidi":59,"accidentalList":"2♯: F♯, C♯","chords":"I D · ii Em · iii F♯m · IV G · V A · vi Bm · vii° C♯°","instrumentTip":"مقام أوركسترالي مشرق واحتفالي (أبواق الباروك، الكمان، التشيلو)"},{"id":"key-3s","group":"sharp","sigBadge":"3 ♯","majorName":"A كبير","minorName":"F♯ صغير","rootMidi":57,"minorMidi":54,"accidentalList":"3♯: F♯, C♯, G♯","chords":"I A · ii Bm · iii C♯m · IV D · V E · vi F♯m · vii° G♯°","instrumentTip":"مفتوح ومشرق وسلس على الجيتار والوتريات معاً"},{"id":"key-4s","group":"sharp","sigBadge":"4 ♯","majorName":"E كبير","minorName":"C♯ صغير","rootMidi":64,"minorMidi":61,"accidentalList":"4♯: F♯, C♯, G♯, D♯","chords":"I E · ii F♯m · iii G♯m · IV A · V B · vi C♯m · vii° D♯°","instrumentTip":"البصمة الأبرز للجيتار الكهربائي والبلوز والروك الكلاسيكي (وتر E الجهير المطلق)"},{"id":"key-5s","group":"sharp","sigBadge":"5 ♯ / 7 ♭","majorName":"B كبير (= Cb كبير)","minorName":"G♯ صغير (= Ab صغير)","rootMidi":59,"minorMidi":56,"accidentalList":"5♯: F♯, C♯, G♯, D♯, A♯ (المرادف الإنهارموني لـ Cb كبير ذي 7♭)","chords":"I B · ii C♯m · iii D♯m · IV E · V F♯ · vi G♯m · vii° A♯°","instrumentTip":"مريح على نحو مفاجئ على البيانو لأن المفاتيح السوداء الخمسة توافق شكل اليد الطبيعي"},{"id":"key-6","group":"sharp","sigBadge":"6 ♯ / 6 ♭","majorName":"F♯ كبير / Gb كبير","minorName":"D♯ صغير / Eb صغير","rootMidi":54,"minorMidi":51,"accidentalList":"6♯ (F♯, C♯, G♯, D♯, A♯, E♯) أو 6♭ (Bb, Eb, Ab, Db, Gb, Cb)","chords":"I F♯/Gb · ii G♯m/Abm · iii A♯m/Bbm · IV B/Cb · V C♯/Db · vi D♯m/Ebm · vii° E♯°/F°","instrumentTip":"مقابل C كبير تماماً في الدائرة (قطب الترايتون!). ملتقى الترادف الإنهارموني"},{"id":"key-5f","group":"flat","sigBadge":"5 ♭ / 7 ♯","majorName":"Db كبير (= C♯ كبير)","minorName":"Bb صغير (= A♯ صغير)","rootMidi":61,"minorMidi":58,"accidentalList":"5♭: Bb, Eb, Ab, Db, Gb (المرادف الإنهارموني لـ C♯ كبير ذي 7♯)","chords":"I Db · ii Ebm · iii Fm · IV Gb · V Ab · vi Bbm · vii° C°","instrumentTip":"مفضل جداً في البيانو الرومانسي والسول وبالادات الجاز (مخملي تحت المفاتيح السوداء)"},{"id":"key-4f","group":"flat","sigBadge":"4 ♭","majorName":"Ab كبير","minorName":"F صغير","rootMidi":56,"minorMidi":53,"accidentalList":"4♭: Bb, Eb, Ab, Db","chords":"I Ab · ii Bbm · iii Cm · IV Db · V Eb · vi Fm · vii° G°","instrumentTip":"نجم معايير الجاز وفرق النفخ وبالادات الـ R&B والبوب"},{"id":"key-3f","group":"flat","sigBadge":"3 ♭","majorName":"Eb كبير","minorName":"C صغير","rootMidi":63,"minorMidi":60,"accidentalList":"3♭: Bb, Eb, Ab","chords":"I Eb · ii Fm · iii Gm · IV Ab · V Bb · vi Cm · vii° D°","instrumentTip":"مقام سيمفوني بطولي (سيمفونية بيتهوفن «إيرويكا»)؛ مثالي للألتو ساكسفون والنحاسيات"},{"id":"key-2f","group":"flat","sigBadge":"2 ♭","majorName":"Bb كبير","minorName":"G صغير","rootMidi":58,"minorMidi":55,"accidentalList":"2♭: Bb, Eb","chords":"I Bb · ii Cm · iii Dm · IV Eb · V F · vi Gm · vii° A°","instrumentTip":"المقام الملكي للجاز والبيغ باند وفرق النفخ وآلات الترومبيت والكلارينيت في Bb"},{"id":"key-1f","group":"flat","sigBadge":"1 ♭","majorName":"F كبير","minorName":"D صغير","rootMidi":53,"minorMidi":62,"accidentalList":"1♭: Bb (خفض B الطبيعية إلى Bb)","chords":"I F · ii Gm · iii Am · IV Bb · V C · vi Dm · vii° E°","instrumentTip":"طابع دافئ وريفي؛ مدى طبيعي ومريح للهورن والفلوت والكورالات"}];
const CIRCLE_OF_FIFTHS_AR_DATA = {"C":{"sig":"0 علامات تحويل","major":"C كبير","minor":"A صغير","enharmonic":"","acc":"بلا دييز أو بيمول (المفاتيح البيضاء للبيانو فقط)","trick":"نقطة الصفر عند الساعة 12 في الدائرة: جميع النغمات الطبيعية تمثل المرجع.","vibe":"مفتوح ومحايد: مثالي للبداية والكورال وقراءة النوتة."},"G":{"sig":"1 دييز (♯)","major":"G كبير","minor":"E صغير","enharmonic":"","acc":"1♯: F♯ (النغمة الحساسة نحو G)","trick":"آخر دييز (F♯) + نصف بُعد للأعلى = G كبير.","vibe":"مفتوح ورنان على الجيتار الأكوستيك والوتريات وفي الفولك والبوب."},"D":{"sig":"2 دييز (♯)","major":"D كبير","minor":"B صغير","enharmonic":"","acc":"2♯: F♯, C♯","trick":"آخر دييز = C♯ ← نصف بُعد للأعلى = D كبير.","vibe":"مقام مشرق للوتريات والروك والأوركسترا."},"A":{"sig":"3 دييز (♯)","major":"A كبير","minor":"F♯ صغير","enharmonic":"","acc":"3♯: F♯, C♯, G♯","trick":"آخر دييز = G♯ ← نصف بُعد للأعلى = A كبير.","vibe":"دافئ ومشرق على الجيتار والكمان وفي الغناء."},"E":{"sig":"4 دييز (♯)","major":"E كبير","minor":"C♯ صغير","enharmonic":"","acc":"4♯: F♯, C♯, G♯, D♯","trick":"آخر دييز = D♯ ← نصف بُعد للأعلى = E كبير.","vibe":"مملكة الجيتار الكهربائي والبلوز والروك الكلاسيكي."},"B":{"sig":"5 دييز (♯) / 7♭","major":"B كبير","minor":"G♯ صغير","enharmonic":"ترادف إنهارموني: Cb كبير (7♭) / Ab صغير","acc":"5♯: F♯, C♯, G♯, D♯, A♯","trick":"آخر دييز = A♯ ← نصف بُعد للأعلى = B كبير.","vibe":"يستقر تحت الأصابع على البيانو بسلاسة مدهشة (يستخدم المفاتيح السوداء الخمسة كلها)."},"F#":{"sig":"6 دييز / 6 بيمول","major":"F♯ كبير","minor":"D♯ / Eb صغير","enharmonic":"الجسر الإنهارموني عند الساعة 6: يطابق F♯ كبير (6♯) تماماً Gb كبير (6♭: Gb–Ab–Bb–Cb–Db–Eb–F).","acc":"6♯: F♯, C♯, G♯, D♯, A♯, E♯  (أو 6♭: Bb, Eb, Ab, Db, Gb, Cb)","trick":"مقابل C كبير تماماً (قطب الترايتون!): بعد هذه النقطة غالباً ما تكون قراءة البيمولات أريح.","vibe":"لون غني ومتألق محبوب جداً في الغوسبل والـ R&B والموسيقى الانطباعية."},"Db":{"sig":"5 بيمول (♭) / 7♯","major":"Db كبير","minor":"Bb صغير","enharmonic":"ترادف إنهارموني: C♯ كبير (7♯) / A♯ صغير","acc":"5♭: Bb, Eb, Ab, Db, Gb","trick":"البيمول قبل الأخير هو Db ← Db كبير!","vibe":"طابع مخملي رومانسي يعشقه عازفو بيانو الجاز والبالادات."},"Ab":{"sig":"4 بيمول (♭)","major":"Ab كبير","minor":"F صغير","enharmonic":"","acc":"4♭: Bb, Eb, Ab, Db","trick":"البيمول قبل الأخير = Ab ← Ab كبير.","vibe":"ناعم وواسع: كلاسيكي في معايير الجاز والسول وفرق النفخ."},"Eb":{"sig":"3 بيمول (♭)","major":"Eb كبير","minor":"C صغير","enharmonic":"","acc":"3♭: Bb, Eb, Ab","trick":"البيمول قبل الأخير = Eb ← Eb كبير.","vibe":"مقام نبيل وبطولي للنحاسيات والألتو ساكسفون والسيمفونية."},"Bb":{"sig":"2 بيمول (♭)","major":"Bb كبير","minor":"G صغير","enharmonic":"","acc":"2♭: Bb, Eb","trick":"البيمول قبل الأخير = Bb ← Bb كبير.","vibe":"المقام الملكي للبيغ باند والترومبيت والكلارينيت والجاز الحديث."},"F":{"sig":"1 بيمول (♭)","major":"F كبير","minor":"D صغير","enharmonic":"","acc":"1♭: Bb (خفض B الطبيعية إلى Bb)","trick":"المقام الوحيد الذي يُحفظ مباشرة: بيمول واحد في الدليل يعني دائماً F كبير.","vibe":"مقام دافئ وريفي تحبه الكورالات والهورن وبالادات الفولك."}};
const CIRCLE_ROLES_AR = {"major":{"I":"القرار (التونيك)","ii":"فوق القرار","iii":"الوسيطة","IV":"تحت المسيطرة","V":"المسيطرة","V7":"مسيطرة 7","vi":"الصغير القريب","vii°":"حساسة ناقصة"},"minor":{"i":"قرار صغير","ii°":"ناقصة","III":"الكبير القريب","iv":"تحت مسيطرة ص.","v":"مسيطرة طبيعية","V7":"مسيطرة هارم. 7","VI":"فوق المسيطرة","VII":"تحت القرار"}};
registerKnowledgeBundle("ar",{"data":{"intervalEncyclopedia":INTERVAL_ENCYCLOPEDIA_AR,"cadenceEncyclopedia":CADENCE_ENCYCLOPEDIA_AR,"cadencesReferenceCopy":CADENCES_REFERENCE_COPY_AR,"chordsEncyclopedia":CHORDS_ENCYCLOPEDIA_AR,"chordsReferenceCopy":CHORDS_REFERENCE_COPY_AR,"productionReferenceCopy":PRODUCTION_REFERENCE_COPY_AR,"melodyReferenceCopy":MELODY_REFERENCE_COPY_AR,"counterpointReferenceCopy":COUNTERPOINT_REFERENCE_COPY_AR,"intonationReferenceCopy":INTONATION_REFERENCE_COPY_AR,"tablatureReferenceCopy":TABLATURE_REFERENCE_COPY_AR,"solfegeSteps":SOLFEGE_STEPS_AR,"solfegeStepsMinor":SOLFEGE_STEPS_MINOR_AR,"knowledgeArticles":KNOWLEDGE_ARTICLES_AR,"physicsWaveExplanations":PHYSICS_WAVE_EXPLANATIONS_AR,"physicsOvertones":PHYSICS_OVERTONES_AR,"categoryHelpGuides":CATEGORY_HELP_GUIDES_AR,"rhythmInstruments":RHYTHM_INSTRUMENTS_DATA_AR,"instrumentModules":INSTRUMENT_MODULES_DATA_AR,"modesEncyclopedia":MODES_ENCYCLOPEDIA_AR,"keysCircleData":KEYS_CIRCLE_DATA_AR},"renderers":{"arranging":renderArrangingReferenceHTML_AR,"circleOfFifthsTheory":renderCircleOfFifthsTheoryHTML_AR,"instrumentModule":renderInstrumentModuleHTML_AR,"intervalNamingGuide":getIntervalNamingGuideHTML_AR,"keys":renderKeysReferenceHTML_AR,"modes":renderModesReferenceHTML_AR,"notation":renderNotationReferenceHTML_AR,"physics":renderPhysicsReferenceHTML_AR,"rhythmInstruments":renderRhythmInstrumentsHTML_AR,"rhythm":renderRhythmReferenceHTML_AR,"singAndPlay":renderSingAndPlayReferenceHTML_AR,"vocals":renderVocalsReferenceHTML_AR},"circleData":CIRCLE_OF_FIFTHS_AR_DATA,"circleRoles":CIRCLE_ROLES_AR});
