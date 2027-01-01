// Lauscher • Wissen (uk) – erzeugt von scripts/build-knowledge.py
// Quelle: knowledge/ – nie von Hand bearbeiten!
"use strict";
function renderArrangingReferenceHTML_UK() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Що таке аранжування?</span>
        <span class="k-ratio-chip">Ескіз → Повне звучання</span>
      </div>
      <h4>Мистецтво перетворювати музичну ідею на живий звуковий простір</h4>
      <p>
        Якщо <strong>композиція</strong> — це креслення пісні (мелодія, базові акорди й текст), то <strong>аранжування</strong> — це вся архітектура, освітлення та палітра барв: <em>Хто, що й коли грає, у якій октаві, з яким ритмом, динамікою та тембром?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Інструментовка й тембри</strong>
          Вибір інструментів або голосів для мелодії, баса, гармонічної подушки й ритму та поєднання їхніх барв.
        </div>
        <div class="physics-fact-item">
          <strong>Форма і драматургія</strong>
          Побудова емоційної дуги від камерного вступу через куплет до кульмінації у приспіві та фіналу.
        </div>
        <div class="physics-fact-item">
          <strong>Регістри й войсинг</strong>
          Розподіл нот від глибокого баса до прозорих верхів, щоб кожен інструмент мав власний простір без гудіння.
        </div>
        <div class="physics-fact-item">
          <strong>Діалог, фактура і паузи</strong>
          Коли звучать усі разом (<em>tutti</em>), коли один інструмент відповідає в паузах вокалу, а коли тиша викликає мурашки.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Призначення та сфери застосування</span>
        <span class="k-ratio-chip">Навіщо аранжувати?</span>
      </div>
      <h4>Для чого потрібне аранжування і де воно використовується?</h4>
      <p>
        Одна й та сама пісня з тими самими чотирма акордами може прозвучати як <strong>ніжна фортепіанна балада</strong>, <strong>драйвовий фанк</strong>, <strong>чотириголосний хор a cappella</strong> або <strong>епічний саундтрек</strong>:
      </p>
      <ul class="article-steps-list">
        <li><strong>1. Керування увагою слухача:</strong> Вухо людини свідомо відстежує щонайбільше <strong>2–3 одночасні музичні плани</strong>. Гарне аранжування звільняє середній регістр для головної мелодії чи голосу.</li>
        <li><strong>2. Передача емоцій і стилю:</strong> Струнні педи дають тепло й простір, короткі духові акценти (<em>brass stabs</em>) — енергію, а акустична гітара — камерну близькість.</li>
        <li><strong>3. Захист від втоми вуха:</strong> Якщо всі інструменти грають без зупинки з першого такту, слух швидко втомлюється. Пошарове додавання і зняття партій тримає інтерес до останньої ноти.</li>
        <li><strong>4. Адаптація під реальний склад:</strong> Шкільний гурт, струнний квартет, хор SATB, біг-бенд чи соло-фортепіано — аранжування підлаштовує твір під конкретних виконавців та їхні діапазони.</li>
        <li><strong>5. Музичний «клей» і переходи:</strong> Затакти, барабанні брейки, басові ходи та наростання органічно з’єднують частини пісні.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Модель 4 шарів</span>
        <span class="k-ratio-chip">Розподіл ролей</span>
      </div>
      <h4>4 будівельні блоки прозорого аранжування</h4>
      <ul class="k-physics-list">
        <li><strong>1. Передній план (Lead / Мелодія):</strong> Вокал або сольний інструмент, що веде головну лінію.</li>
        <li><strong>2. Фундамент (Бас і Грув):</strong> Бас задає основний тон гармонії, а ударні тримають ритмічну пульсацію.</li>
        <li><strong>3. Гармонічна подушка (Pad &amp; Comping):</strong> Струнні, хор, орган або ритмічний акомпанемент гітари/клавішних у середині спектра.</li>
        <li><strong>4. Контрапункт і підголоски (Fills / Ear Candy):</strong> Короткі мелодійні відповіді саме там, де головна мелодія бере подих.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Простий ескіз (лише мелодія і бас)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. Повне 4-шарове аранжування</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Регістри та войсинг</span>
        <span class="k-ratio-chip">Прозорість замість каші</span>
      </div>
      <h4>Чому одні аранжування звучать кришталево чисто, а інші — «кашоподібно»</h4>
      <ul class="k-physics-list">
        <li><strong>Правило обертонів (Унизу широко, угорі щільно):</strong> Нижче <code>C3</code> тісні терції звучать глухо й важко (<em>Low-Interval Limit</em>). Залишайте в басу основні тони, квінти й октави, а терції, септими й надбудови розміщуйте вище.</li>
        <li><strong>Тісне vs широке розташування (Drop-2):</strong> Перенесення другого зверху звука акорду на октаву вниз миттєво відкриває широкий кінематографічний простір.</li>
        <li><strong>Ритмічний розподіл:</strong> Інструменти в сусідніх регістрах мають доповнювати один одного ритмічно (довгі педи + короткі шістнадцяті).</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Каша: Тісні терції низько в басу</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Чисто: Відкритий студійний войсинг</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Динаміка і діалог</span>
        <span class="k-ratio-chip">Call &amp; Response • Drop</span>
      </div>
      <h4>Як втримати увагу слухача протягом усього твору</h4>
      <ul class="article-steps-list">
        <li><strong>Call &amp; Response (Поклик і відповідь):</strong> Інструмент відповідає у паузі після вокальної фрази.</li>
        <li><strong>Протилежний рух і контрамелодія:</strong> Другий голос рухається назустріч мелодії або оживає, поки мелодія тримає довгу ноту.</li>
        <li><strong>Сила віднімання («The Drop»):</strong> Раптове розрідження фактури на один-два такти часто створює сильніший ефект, ніж додавання нових доріжок.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Call &amp; Response (діалог у паузі)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Контрапункт у протилежному русі</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Регармонізація та чек-лист</span>
        <span class="k-ratio-chip">Ті самі ноти, нове світло</span>
      </div>
      <h4>Та сама мелодія в абсолютно новому гармонічному вбранні</h4>
      <p>
        <strong>Регармонізація</strong> залишає мелодію незмінною, але оновлює акорди під нею (наприклад, <code>Fmaj7 – Fm6 – Am9</code> замість простого <code>C – G – C</code>).
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Мелодія на простих тризвуках (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ Та сама мелодія з кінематографічною гармонією</button>
      </div>
      <div class="k-meta-box">
        <div><strong>5 контрольних запитань для власного аранжування:</strong></div>
        <div>1. <strong>Хто зараз головний?</strong> У кожен момент часу лише один елемент має бути у центрі уваги.</div>
        <div>2. <strong>Де місця для подиху?</strong> Розміщуйте підголоски в паузах головної мелодії.</div>
        <div>3. <strong>Чи чистий низький регістр?</strong> Уникайте тісних терцій нижче <code>C3</code>.</div>
        <div>4. <strong>Чи відчувається контраст між куплетом і приспівом?</strong> Змінюйте ширину регістру та щільність ритму.</div>
        <div>5. <strong>Тест кнопки Mute:</strong> Якщо після вимкнення доріжки пісня нічого не втратила — дайте їй чітку роль або сміливо приберіть!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">До Оркестрів і Гуртів →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">До Каденцій і Гармонії →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">До Фізики й Обертонів →</button>
      </div>
    </article>
  `;
}
function renderCircleOfFifthsTheoryHTML_UK() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Головна ідея</span>
        <span class="k-ratio-chip">Квінта 3:2 • 12 тональностей</span>
      </div>
      <h4>Що таке Кварто-квінтове коло — і чому воно замикається?</h4>
      <p>
        Одразу після октави (<code>2:1</code>) <strong>чиста квінта (3:2)</strong> — найміцніший акустичний зв’язок у музиці. Якщо підніматися квінтами від <strong>C</strong> (<code>C → G → D → A → E → B → F♯…</code>), на кожному кроці підвищується рівно одна нота для нового ввідного тону — за годинниковою стрілкою додається по <strong>одному дієзу (♯)</strong>. А рух проти стрілки (квінти вниз або <strong>кварти вгору</strong>: <code>C → F → B♭ → E♭ → A♭ → D♭ → G♭</code>) м’яко знімає яскравість і додає по <strong>одному бемолю (♭)</strong>.
      </p>
      <p>
        Через 6 кроків у кожен бік дієзна й бемольна сторони зустрічаються в точці <strong>6 годин (F♯ / G♭)</strong>, де в рівномірній темперації 6 дієзів і 6 бемолів звучать на абсолютно тих самих клавішах. Через 12 квінт ти знову в C (<strong>енгармонізм</strong>). Замість зубріння 12 розрізнених гам ти отримуєш єдиний музичний компас!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>За стрілкою (+1 ♯) • Квінти вгору</h5>
          <p><code>C → G → D → A → E → B → F♯</code><br>Звучання крок за кроком світлішає. Порядок дієзів: <code>Фа♯ – До♯ – Соль♯ – Ре♯ – Ля♯ – Мі♯</code>.</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Проти стрілки (+1 ♭) • Кварти вгору</h5>
          <p><code>C → F → B♭ → E♭ → A♭ → D♭ → G♭</code><br>Барва теплішає і пом’якшується. Порядок бемолів іде рівно навпаки: <code>Сі♭ – Мі♭ – Ля♭ – Ре♭ – Соль♭ – До♭</code>.</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. Як користуватися</span>
            <span class="k-ratio-chip">Логіка циферблата</span>
          </div>
          <h4>Як читати Кварто-квінтове коло за 20 секунд</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Зовнішнє кільце = Мажор, Внутрішнє кільце = Паралельний мінор:</strong> Кожен сектор поєднує мажорну тональність із її <strong>паралельним мінором</strong> прямо під нею (<code>C / Am</code>, <code>G / Em</code>, <code>D / Bm</code>…). Вони ділять <em>точно ті самі 7 нот і ключові знаки</em> — мінор просто спирається на VI ступінь (3 півтони нижче).</li>
          <li><strong>Трюк на 1 секунду для дієзів:</strong> Подивись на <em>останній дієз</em> при ключі й піднімися на <strong>півтон угору</strong> — це й буде мажорна тоніка! (напр., 2 дієзи <code>F♯, C♯</code> → півтон вище <code>C♯</code> = <strong>Ре мажор / D</strong>).</li>
          <li><strong>Трюк на 1 секунду для бемолів:</strong> <em>Передостанній бемоль</em> при ключі прямо називає мажорну тональність! (напр., 3 бемолі <code>B♭, E♭, A♭</code> → передостанній = <strong>Мі♭ мажор / Eb</strong>; лише <code>1♭ = Фа мажор / F</code> запам’ятовується окремо).</li>
          <li><strong>Читай Ліво – Центр – Право як дорожню карту:</strong> Обраний сектор — це дім <code>I</code>. Сусід ліворуч — завжди <strong>Субдомінанта (IV)</strong>, а сусід праворуч — завжди <strong>Домінанта (V)</strong>!</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. Чому це суперсила</span>
            <span class="k-ratio-chip">Реальна користь у грі</span>
          </div>
          <h4>Що миттєво покращується, коли знаєш Коло?</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. Готова карта акордів для джемів і пісень</strong>
            Поглянь на підсвічений 3-секторний клин угорі: твоя тоніка плюс лівий і правий сусіди дають <strong>шість найважливіших діатонічних акордів</strong> тональності (<code>IV – I – V</code> зовні + <code>ii – vi – iii</code> всередині)! Тисячі поп-, рок- та фолк-хітів тримаються виключно в цьому секторі.
          </div>
          <div class="physics-fact-item">
            <strong>2. Миттєве транспонування й каподастр</strong>
            Зависоко співати? Просто посунь увесь блок із 3 секторів за чи проти стрілки кола — усі пропорції лишаться незмінними (<code>I–V–vi–IV</code> у C переїжджає в <code>G–D–Em–C</code> або <code>F–C–Dm–B♭</code>).
          </div>
          <div class="physics-fact-item">
            <strong>3. Плавні й драматичні модуляції</strong>
            Сусідні сектори відрізняються <strong>усього однією нотою</strong> (6 спільних із 7!), тому зміна тональності в бріджі звучить природно. Стрибок через усе коло (6 кроків / тритоновий полюс) змінює майже всі звуки — ідеально для кіноконтрасту.
          </div>
          <div class="physics-fact-item">
            <strong>4. Швидше підбирання на слух і читання</strong>
            Зверни увагу: основні тони відомої джазової й поп-секвенції (<code>iii – vi – ii – V – I</code>) крокують по колу <em>проти годинникової стрілки</em> сектор за сектором (<code>E → A → D → G → C</code>)! Твоє вухо починає передбачати рух баса геометрично, а не навмання.
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. Практика</span>
            <span class="k-ratio-chip">Грай і слухай</span>
          </div>
          <h4>4 дієві способи тренуватися з Колом</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Вийди за межі «лише C і G»:</strong> Візьми будь-який новий риф, гаму або каданс і рухайся щодня на один сектор за стрілкою (<code>C → G → D → A</code>) або проти стрілки крізь духові бемолі (<code>F → B♭ → E♭ → A♭</code>). За 12 днів опануєш весь гриф або клавіатуру.</li>
          <li><strong>Слухай секвенції по колу (<code>vi–ii–V–I</code>):</strong> Рахуй назад до 12 години: кожен акорд стає маленькою домінантою, що тягне в наступний сектор! Натисни нижче, щоб відчути цю гравітацію в до мажорі.</li>
          <li><strong>Позичай сусідню барву (побічні домінанти):</strong> Граючи в C і бажаючи яскравішого підйому перед <code>G (V)</code>, загляни на крок за стрілкою по <code>F♯</code> і перетвори мінорний <code>ii (Dm)</code> на сяючий <strong>D7 (V/V)</strong> просто в G!</li>
          <li><strong>Контраст теплих і яскравих зсувів:</strong> Крок ліворуч (<code>I → IV → ♭VII</code>) дає теплий, соуловий, розслаблений ґрув; крок праворуч (<code>I → V → V/V</code>) заряджає драйвом і світлом.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ Тяжіння колом (Am–Dm–G7–C)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ Підйом за стрілкою (C–D (V/V)–G–C)</button>
        </div>
      </div>
    </details>
  `;
}
function renderInstrumentModuleHTML_UK(refKey) {
  const mod = INSTRUMENT_MODULES_UK[refKey];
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
        <span class="inst-meta-pill">Діапазон: ${item.range}</span>
        <span class="inst-meta-pill">${item.tuning}</span>
      </div>
      <p><strong>Роль:</strong> ${item.role}</p>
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
        <span class="k-card-tag tag-lilac">Практика й звукові тонкощі</span>
        <span class="k-ratio-chip">Поглиблення</span>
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
function getIntervalNamingGuideHTML_UK() {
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
}
function renderKeysReferenceHTML_UK(circleFilter = "all") {
  const list = circleFilter === "all"
    ? KEYS_CIRCLE_DATA_UK
    : KEYS_CIRCLE_DATA_UK.filter(k => k.group === circleFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Головна ідея</span>
        <span class="k-ratio-chip">Тональність і знаки при ключі</span>
      </div>
      <h4>Гама vs. тональність: що насправді творить тональність?</h4>
      <p>
        <strong>Гама</strong> — це просто звуки по порядку висоти (напр. C–D–E–F–G–A–B–C). <strong>Тональність</strong> описує всю <em>систему магнітного тяжіння</em> довкола головного тону: вона визначає центр спокою (<strong>Тоніку</strong>), нахил (ясний <strong>мажор</strong> або глибокий <strong>мінор</strong>) і те, які звуки постійно підвищені (♯) чи понижені (♭) за допомогою <strong>ключових знаків</strong>.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Навіщо потрібні ключові знаки?</strong>
          Кожен мажор вимагає однакової формули кроків: <code>Т – Т – П – Т – Т – Т – П</code> (півтони між III–IV і VII–VIII). Перенеси гаму з До в <code>Соль (G)</code> — і VII ступінь (<code>F</code>) опиниться занизько, тож його підіймають до <code>F#</code> заради правильного ввідного тону.
        </div>
        <div class="physics-fact-item">
          <strong>Ключові знаки проти випадкових</strong>
          <strong>Ключові знаки</strong> стоять одразу біля ключа й діють на весь твір (у всіх октавах). <strong>Випадковий знак</strong> (біля окремої ноти в такті) діє лише до найближчої тактової риски для тимчасової барви.
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>Досліджуй візуально й на слух:</strong> Відкрий інтерактивне Кварто-квінтове коло з живими акордами та модуляціями.</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Відкрити Кварто-квінтове коло →</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Логіка кварто-квінтового кола</span>
        <span class="k-ratio-chip">3:2 → 12 центрів</span>
      </div>
      <h4>Чому всі 12 тональностей складаються в чіткий циферблат</h4>
      <p>
        Одразу після октави (2:1) найтіснішою спорідненістю є <strong>чиста квінта (3:2)</strong>. Рухайся за годинниковою стрілкою вгору по квінтах (<code>C → G → D → A → E → B → F#</code>) — кожен крок додає один <strong>дієз (♯)</strong>. Рухайся проти стрілки вгору по квартах (<code>C → F → Bb → Eb → Ab → Db → Gb</code>) — щокроку додається <strong>бемоль (♭)</strong>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>За стрілкою: дієзні тональності (♯)</h5>
          <p><strong>Мажорні:</strong> <em>G, D, A, E, B, F#</em>.<br><strong>Порядок дієзів:</strong> <code>Фа♯ – До♯ – Соль♯ – Ре♯ – Ля♯ – Мі♯</code> (кожен новий дієз — це завжди VII ввідний ступінь нової тональності!).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Проти стрілки: бемольні тональності (♭)</h5>
          <p><strong>Мажорні:</strong> <em>F, Bb, Eb, Ab, Db, Gb</em>.<br><strong>Порядок бемолів:</strong> <code>Сі♭ – Мі♭ – Ля♭ – Ре♭ – Соль♭ – До♭</code> (дзеркально назад!). Лайфхак: <strong>передостанній бемоль</strong> називає мажорну тоніку.</p>
        </div>
      </div>
      <p class="k-tip"><strong>Піфагорова кома та енгармонізм:</strong> 12 чистих квінт 3:2 перевищують 7 октав на ~23,5 цента (<em>піфагорова кома</em>). Сучасна <strong>рівномірна темперація</strong> рівно ділить цю різницю між усіма 12 квінтами, тож <code>Фа♯ мажор</code> (6♯) та <code>Соль♭ мажор</code> (6♭) сходяться на абсолютно тих самих клавішах.</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. Повний атлас 12 тональностей</h2>
    </div>

    <div class="k-filter-row" aria-label="Фільтрувати тональності за знаками">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">Усі 12 тональностей</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">C / Am (0 знаків)</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">Дієзи (♯)</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">Бемолі (♭)</button>
    </div>

    <div class="knowledge-list">
      ${list.map(k => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${k.group === "sharp" ? "tag-peach" : k.group === "flat" ? "tag-lilac" : "tag-sage"}">${k.sigBadge}</span>
            <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
          </div>
          <h4>${k.majorName} і паралельний ${k.minorName}</h4>
          <p><strong>Знаки при ключі:</strong> ${k.accidentalList}</p>
          <p><strong>Діатонічні тризвуки:</strong> <code>${k.chords}</code></p>
          <p class="k-tip">${k.instrumentTip}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ Каданс ${k.majorName}</button>
            <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName}</button>
          </div>
        </article>
      `).join("")}
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Три види мінору</span>
        <span class="k-ratio-chip">Чому в мінору 3 гами</span>
      </div>
      <h4>Натуральний, гармонічний і мелодичний мінор (на прикладі ля мінору)</h4>
      <p>
        Мажор обходиться однією формою, а мінор використовує аж три, бо в натуральному мінорі немає гострого півтонового ввідного тону до тоніки (<code>G → A</code> — цілий тон, тяжіє м’яко, а не як півтон <code>G# → A</code>):
      </p>
      <ul class="k-physics-list">
        <li><strong>Натуральний мінор (еолійський):</strong> Бере рівно ті самі знаки, що й паралельний мажор (<code>A–B–C–D–E–F–G–A</code>). Природний, народний, прозорий.</li>
        <li><strong>Гармонічний мінор:</strong> Підвищує VII ступінь (<code>G → G#</code>), щоб акорд V став виразною <strong>мажорною домінантою (E7)</strong>. Водночас між <code>F</code> і <code>G#</code> виникає екзотичний стрибок у 3 півтони.</li>
        <li><strong>Мелодичний мінор:</strong> Згладжує цей стрибок для плавного співу й басових ліній, підвищуючи в русі вгору також і VI ступінь (<code>F → F#, G → G#</code>); у класиці при спуску повертається до натурального, а в джазі звучить незмінно вгору й униз.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ Натуральний ля мінор</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ Гармонічний ля мінор</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ Мелодичний ля мінор</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Спорідненість тональностей і модуляції</span>
        <span class="k-ratio-chip">Зміна центру</span>
      </div>
      <h4>Як тональності поєднуються й плавно переходять одна в одну</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Паралельні тональності (різниця в малу терцію)</strong>
          Мають абсолютно спільний набір звуків і знаків: <code>До мажор ↔ Ля мінор</code>, <code>Соль мажор ↔ Мі мінор</code>. Зміна опори звучить природно й непомітно.
        </div>
        <div class="physics-fact-item">
          <strong>Однойменні тональності (спільна тоніка)</strong>
          Тримають той самий основний тон, змінюючи мажор на мінор чи навпаки: <code>До мажор ↔ До мінор</code> (різниця в 3 бемолі!). Дають потужні контрасти на кшталт світлої «пікардійської терції».
        </div>
        <div class="physics-fact-item">
          <strong>Близьке споріднення (сусіди по колу)</strong>
          Сусіди на один крок ліворуч чи праворуч (<code>C ↔ G</code> або <code>F</code>) різняться всього одним звуком. Спільні акорди (як <code>Am</code>) стають плавним містком модуляції.
        </div>
        <div class="physics-fact-item">
          <strong>Медіанти та зсув на півтон/тон</strong>
          Стрибок на терцію (<code>C → Ab</code> або <code>E</code>) миттєво оновлює фарби для кінематографічного ефекту — а прямий підйом на півтон чи тон у фінальному приспіві додає вибуху енергії.
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ Однойменні C ↔ Cm</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ Медіантний зсув C → Ab → C</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. Транспонуючі інструменти й характер</span>
        <span class="k-ratio-chip">Практика в оркестрі</span>
      </div>
      <h4>Чому в духових у партитурі інші ключові знаки, ніж у фортепіано</h4>
      <p>
        Поки фортепіано, струнні та флейта читають ноти в <strong>незмінному строї (у C)</strong>, багато духових інструментів транспонуються, щоб аплікатура пальців лишалася однаковою на великих і малих різновидах інструмента:
      </p>
      <ul class="k-physics-list">
        <li><strong>Інструменти в Bb (труба, кларнет, тенор-саксофон):</strong> Написана <code>C</code> реально звучить як <code>Bb</code> (у труби й кларнета на велику секунду нижче, у тенор-саксофона ще на октаву нижче – на велику нону). Коли гурт грає в <code>Bb мажорі (2♭)</code>, труба читає чистий <code>До мажор (0 знаків)</code>!</li>
        <li><strong>Інструменти в Eb (альт-саксофон, баритон-саксофон):</strong> Написана <code>C</code> звучить як <code>Eb</code> (в альт-саксофона на велику сексту нижче, у баритон-саксофона ще на октаву нижче). Коли ансамбль у <code>Eb мажорі (3♭)</code>, альт-сакс вільно грає по білих нотах <code>C</code>.</li>
        <li><strong>Інструменти в F (валторна, англійський ріжок):</strong> Написана <code>C</code> звучить на чисту квінту нижче, як <code>F</code>.</li>
      </ul>
      <p class="k-tip"><strong>«Характер» тональності:</strong> До появи рівномірної темперації нерівні інтервали дарували кожній тональності унікальний присмак (м’який <em>Ре♭</em>, святковий <em>Ре</em>). Сьогодні математика в усіх 12 однакова — та живі інструменти все одно забарвлюють кожну тональність відкритими струнами, акустикою розтрубів і вокальною теситурою.</p>
    </article>
  `;
}
function renderModesReferenceHTML_UK(familyFilter = "all") {
  const list = familyFilter === "all"
    ? MODES_ENCYCLOPEDIA_UK
    : MODES_ENCYCLOPEDIA_UK.filter(m => m.family === familyFilter);

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Головний принцип</span>
        <span class="k-ratio-chip">Два способи порівняння</span>
      </div>
      <h4>Що таке лади (церковні модуси)?</h4>
      <p>
        <strong>Лад</strong> виникає, коли ти береш точно той самий набір нот, але призначаєш центром тяжіння (<strong>тонікою</strong>) інший звук. На самих лише білих клавішах (нотах до мажору) кожна нова стартова клавіша дає інший візерунок тонів і півтонів: почни від <code>D</code> — вийде <em>дорійський</em>, від <code>E</code> — <em>фригійський</em>, від <code>F</code> — <em>лідійський</em>, від <code>G</code> — <em>міксолідійський</em>, від <code>A</code> — <em>еолійський</em>, від <code>B</code> — <em>локрійський</em>.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. Ті самі клавіші (споріднені лади)</h5>
          <p>Зручно для орієнтації на клавіатурі: «Ре дорійський має ті самі білі клавіші, що й До мажор». Проте на слух спершу підступно, бо вухо ще тягне до До як до дому.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. Спільна тоніка (однойменні лади)</h5>
          <p><strong>Ключ для розвитку слуху:</strong> грай усі 7 ладів від ноти <code>C</code>! Тоді єдина характерна нота миттєво видає настрій (напр. <code>C → F#</code> = лідійський, <code>C → Bb</code> = міксолідійський).</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Спектр яскравості ладів</span>
        <span class="k-ratio-chip">Світлий → темний</span>
      </div>
      <h4>Упорядковано за світлом (удовж кварто-квінтового кола)</h4>
      <p>
        Розташуй 7 ладів від найсяйнішого до найтемнішого замість порядку ступенів 1–7 — і кожен крок опускатиме рівно <strong>одну ноту на півтон</strong>, точно повторюючи рух кварто-квінтовим колом:
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. Лідійський (♯4)</span>
        <span class="mode-spec-chip">2. Іонійський</span>
        <span class="mode-spec-chip">3. Міксолідійський (♭7)</span>
        <span class="mode-spec-chip">4. Дорійський (♭3, ♭7)</span>
        <span class="mode-spec-chip">5. Еолійський (+♭6)</span>
        <span class="mode-spec-chip">6. Фригійський (+♭2)</span>
        <span class="mode-spec-chip is-dark">7. Локрійський (+♭5)</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="Фільтрувати лади">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">Усі (9)</button>
      <button class="k-filter-pill ${familyFilter === "major" ? "active" : ""}" aria-pressed="${familyFilter === "major"}" data-mfilter="major">Мажорні (3)</button>
      <button class="k-filter-pill ${familyFilter === "minor" ? "active" : ""}" aria-pressed="${familyFilter === "minor"}" data-mfilter="minor">Мінорні (4)</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">Варіанти мінору (2)</button>
    </div>

    <div class="knowledge-list">
      ${list.map(m => `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${m.family === "major" ? "tag-peach" : m.family === "variant" ? "tag-sage" : "tag-lilac"}">${m.familyLabel} • ${m.brightness}</span>
            <span class="k-ratio-chip">${m.formula}</span>
          </div>
          <h4>${m.name} (приклад від ${m.rootLabel})</h4>
          <p class="k-char">${m.stammton}</p>
          <p><strong>Барвиста нота:</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>Будова тонів (Т/П):</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
          <p>${m.desc}</p>
          <p>${m.usage}</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-mode-scale="${m.id}">▶ Гама (${m.rootLabel})</button>
            <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ Зворот: ${m.vamp}</button>
          </div>
        </article>
      `).join("")}
    </div>
  `;
}
function renderNotationReferenceHTML_UK() {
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
        <span class="k-card-tag tag-peach">1. П’ятилінійний нотний стан</span>
        <span class="k-ratio-chip">Лінійки й проміжки</span>
      </div>
      <h4>Як музика перетворюється на координати</h4>
      <p>
        Нотний запис працює як точний графік: <strong>вертикальна вісь</strong> задає висоту звука (вище = вищий тон, нижче = басовитіший), а <strong>горизонтальна вісь</strong> рухає час зліва направо.
      </p>
      <ul class="k-physics-list">
        <li><strong>Завжди рахуй знизу вгору:</strong> Нотний стан має <strong>5 лінійок</strong> (1-ша внизу, 5-та вгорі) та <strong>4 проміжки</strong> між ними.</li>
        <li><strong>Чергування «лінійка – проміжок»:</strong> Перехід із лінійки на сусідній проміжок (чи навпаки) завжди дорівнює рівно <strong>одному діатонічному кроку</strong> (<code>C → D → E → F → G → A → B</code>).</li>
        <li><strong>Навіщо потрібен ключ:</strong> Без ключа лінійки безіменні — саме ключ закріплює <em>один точний орієнтир</em> на певній лінійці.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Назви нот &amp; октави</span>
        <span class="k-ratio-chip" dir="ltr">C3 • C4 • C5</span>
      </div>
      <h4>Яке саме до? Октави, до першої октави &amp; c'</h4>
      <p>
        Сім основних звуків <code>до ре мі фа соль ля сі</code> (<code>C D E F G A B</code>) повторюються по всій клавіатурі. Тому сама назва вказує лише, <em>яка</em> клавіша у візерунку мається на увазі, але не <em>де</em> вона. Лише назва з октавою визначає одну конкретну клавішу: <code>C4</code> – це не будь-яке до, а до першої октави, середнє до фортепіано.
      </p>
      <ul class="k-physics-list">
        <li><strong>Октава завжди починається з до:</strong> кожна октава охоплює звуки від <code>до</code> до <code>сі</code>, а назва змінюється лише на наступному до. Тому сі одразу <em>під</em> <code>C4</code> – це <code>B3</code> (сі малої октави).</li>
        <li><strong>Назви октав:</strong> знизу вгору – субконтроктава, контроктава, велика, мала, перша, друга, третя, четверта і п’ята октава. До першої октави = <code>C4</code>, до другої = <code>C5</code>, до малої = <code>C3</code>, до великої = <code>C2</code>.</li>
        <li><strong>Наукова (міжнародна) нотація:</strong> рахує октави цифрами, які теж змінюються на до. Ля першої октави = <code>A4</code> = 440 Hz. Фортепіано звучить від <code>A0</code> до <code>C8</code>.</li>
        <li><strong>Німецька нотація (Гельмгольц):</strong> великі й малі літери з рисками. <code>C</code> (велика октава) = C2, <code>c</code> (мала) = C3, <code>c'</code> (перша) = C4, <code>c''</code> (друга) = C5, <code>c'''</code> (третя) = C6, нижче – <code>C₁</code> (контроктава) і <code>C₂</code> (субконтроктава). Назви походять від давньої німецької органної табулатури, де над літерами справді ставили риски.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>Басовий ключ: C2, C3, C4</h5>
          <p>Три до на відстані октави: <code>C2</code> на 2-й додатковій лінійці знизу, <code>C3</code> у 2-му проміжку і <code>C4</code> на 1-й додатковій лінійці зверху.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C2</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ C3</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>Скрипковий ключ: C4, C5, C6</h5>
          <p>Скрипковий ключ продовжує: <code>C4</code> на 1-й додатковій лінійці знизу, <code>C5</code> у 3-му проміжку і <code>C6</code> на 2-й додатковій лінійці зверху.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ C5</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ C6</button>
          </div>
        </div>
      </div>
      <p><strong>Усі октави фортепіано одним поглядом:</strong></p>
      <ul class="k-physics-list">
        <li><strong>Субконтроктава</strong> (<code>C0 – B0</code>, <code>C₂ – H₂</code>): лише три найнижчі клавіші фортепіано, від <code>A0</code> (27,5 Hz).</li>
        <li><strong>Контроктава</strong> (<code>C1 – B1</code>, <code>C₁ – H₁</code>): найглибші басові звуки, напр. низьке <code>E1</code> контрабаса й бас-гітари (41 Hz).</li>
        <li><strong>Велика октава</strong> (<code>C2 – B2</code>, <code>C – H</code>): напр. струна до віолончелі та низьке мі (<code>E2</code>) гітари.</li>
        <li><strong>Мала октава</strong> (<code>C3 – B3</code>, <code>c – h</code>): основний діапазон чоловічих голосів; найнижчий звук скрипки – <code>G3</code>.</li>
        <li><strong>Перша октава</strong> (<code>C4 – B4</code>, <code>c' – h'</code>): середнє до і камертонне ля <code>A4</code> = 440 Hz.</li>
        <li><strong>Друга октава</strong> (<code>C5 – B5</code>, <code>c'' – h''</code>): високі жіночі голоси, флейта і скрипка.</li>
        <li><strong>Третя октава</strong> (<code>C6 – B6</code>, <code>c''' – h'''</code>): флейта-піколо і найвищі ноти сопрано – Цариця ночі співає аж до <code>F6</code>.</li>
        <li><strong>Четверта октава</strong> (<code>C7 – B7</code>), а над нею лише <code>C8</code> – до п’ятої октави, найвища клавіша фортепіано.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>У цьому застосунку:</strong> підписи під нотами залежать від налаштування «Позначення висот» у налаштуваннях застосунку: «Міжнародна» показує <code>C4</code>, <code>F♯5</code>, <code>B2</code>; «Німецька» – <code>c'</code>, <code>fis''</code>, <code>H</code>.</div>
        <div><strong>Увага з клавішними &amp; DAW:</strong> деякі програми та інструменти (напр. Ableton Live або клавішні Yamaha) називають середнє до не <code>C4</code>, а <code>C3</code>. Однозначним є номер MIDI: середнє до – завжди нота 60.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. 3 головні ключі (і спецключі)</span>
        <span class="k-ratio-chip">Скрипковий • Басовий • Альтовий</span>
      </div>
      <h4>Три погляди на ту саму клавіатуру</h4>
      <p>
        Помаранчева лінійка підсвічує <strong>опорну ноту</strong> кожного ключа. Варто запам’ятати цей один маяк, щоб миттєво зчитувати сусідні ступені.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>Скрипковий ключ (ключ Соль)</h5>
          <p>Завиток центру охоплює <strong>2-гу лінійку знизу = Соль першої октави (G4)</strong>. Стандарт для вокалу (сопрано/альт), скрипки, флейти, труби, гітари й правої руки фортепіано.</p>
          <p><strong>Орієнтири (знизу → вгору):</strong> лінійки <em>Мі – Соль – Сі – Ре – Фа</em>; проміжки <em>Фа – Ля – До – Мі</em> (FACE).</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Почути орієнтир G4</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>Басовий ключ (ключ Фа)</h5>
          <p>Дві крапки обрамлюють <strong>4-ту лінійку знизу = Фа малої октави (F3)</strong>. Основа для лівої руки фортепіано, віолончелі, контрабаса, бас-гітари, тромбона, фагота й чоловічих басів.</p>
          <p><strong>Орієнтири (знизу → вгору):</strong> лінійки <em>Соль – Сі – Ре – Фа – Ля</em>; проміжки <em>Ля – До – Мі – Соль</em>.</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Почути орієнтир F3</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Альтовий ключ (ключ До на 3-й лінійці)</h5>
          <p>Центр знака вказує точно на <strong>3-тю (середню) лінійку = До першої октави (C4)</strong>. Основний ключ альта в оркестрі та класичної хорової поліфонії.</p>
          <p><strong>Симетрія ключа До:</strong> Оскільки <code>C4</code> стоїть точно посередині, угору на 4-й і 5-й лінійках лежать <em>Мі</em> та <em>Соль</em>, а вниз на 2-й і 1-й — <em>Ля</em> та <em>Фа</em>.</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Почути орієнтир C4</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>Та сама середня До (C4) з’єднує всі три ключі:</strong> у <strong>скрипковому</strong> вона лежить на 1-й додатковій лінійці <em>знизу</em>, в <strong>альтовому</strong> — точно в <em>центрі (3-тя лінійка)</em>, а в <strong>басовому</strong> — на 1-й додатковій лінійці <em>зверху</em>!</div>
        <div><strong>Спеціальні ключі (огляд):</strong> <strong>Теноровий ключ</strong> піднімає той самий ключ До на 4-ту лінійку (для високих партій віолончелі, фагота чи тромбона), а октавні ключі (скрипковий ключ із маленькою 8 знизу чи згори) зміщують нотацію гітари чи флейти-піколо без зайвих додаткових лінійок.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. До 3 додаткових лінійок</span>
        <span class="k-ratio-chip">±3 додаткові лінійки</span>
      </div>
      <h4>Читаємо високо й низько без повільного перерахунку</h4>
      <p>
        Коли мелодія піднімається вище 5-ї або спускається нижче 1-ї лінійки, тільки під цією нотою малюють короткі <strong>додаткові лінійки</strong>. У тренажері охоплено до <strong>3 додаткових лінійок в обидва боки</strong> — саме той обсяг, що щодня трапляється в нотах для ансамблю й фортепіано.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>Скрипковий ключ: ±3 додаткові лінійки</h5>
          <p>Ліворуч: 3-тя, 2-га і 1-ша лінійки знизу (<code>F3 – A3 – C4</code>); у центрі: <code>B4</code>; праворуч: 1-ша, 2-га і 3-тя лінійки зверху (<code>A5 – C6 – E6</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>Басовий ключ: глибокий бас і верхній регістр</h5>
          <p>Униз 3 лінійки сягають через <code>E2 – C2</code> до субконтр/контр-Ля (<code>A1</code>), а вгору через середню <code>C4</code> відкривають <code>E4</code> і <code>G4</code>.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Запам’ятай по 2 «буйки» за межами стану:</strong> Зафіксуй 1-шу та 2-гу додаткову лінійку (напр., <code>C4</code> і <code>A3</code> під скрипковим або <code>A5</code> і <code>C6</code> над ним) та зчитуй сусідів у проміжках миттєво.</li>
        <li><strong>Бач кроки через лінійку:</strong> Стрибок із додаткової лінійки на наступну додаткову лінійку завжди дорівнює <strong>терції</strong> — так само, як будуються тризвуки!</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Знаки альтерації та нотації</span>
        <span class="k-ratio-chip">♯ • ♭ • B vs H</span>
      </div>
      <h4>Чорні клавіші, енгармонізм і німецька система H / B</h4>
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
            <li><strong>Дієз (<code>♯</code>):</strong> Підвищує ноту рівно на <strong>1 півтон</strong> (на сусідню клавішу праворуч). Із <code>F</code> утворюється <code>F♯</code>.</li>
            <li><strong>Бемоль (<code>♭</code>):</strong> Знижує ноту рівно на <strong>1 півтон</strong> (ліворуч). Із <code>G</code> утворюється <code>G♭</code>.</li>
            <li><strong>Енгармонійна рівність:</strong> На клавіатурі <code>F♯</code> і <code>G♭</code> — та сама фізична клавіша, але в нотах написання показує гармонічну функцію.</li>
            <li><strong>Німецька vs міжнародна нотація:</strong> У німецькій традиції чиста біла нота <em>Сі (B)</em> позначається літерою <strong>H</strong>, а <em>Сі-бемоль (B♭)</em> — літерою <strong>B</strong>! Обидва варіанти можна перемикати в <em>Налаштуваннях застосунку</em>.</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Тональності та ключові знаки</span>
        <span class="k-ratio-chip">Читання з ♮</span>
      </div>
      <h4>Коли знаки альтерації діють на весь нотний стан</h4>
      <p>
        Замість того щоб ставити <code>♯</code> чи <code>♭</code> перед кожною нотою, ключові знаки стоять <strong>одразу після ключа</strong> і автоматично змінюють відповідні ступені у <strong>всіх октавах</strong>, доки їх не скасує бекар (<code>♮</code>).
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Дієзні тональності (Порядок: Фа – До – Соль – Ре – Ля – Мі)</h5>
          <p>У <strong>Ре мажорі (2♯)</strong> кожна <code>Fa</code> стає <code>F♯</code>, а <code>Do</code> стає <code>C♯</code> — і лише бекар (<code>♮</code>) перед третьою нотою повертає білу <code>F</code>.</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>Бемольні тональності (Порядок: Сі – Мі – Ля – Ре – Соль – До)</h5>
          <p>У <strong>Мі♭ мажорі (3♭)</strong> знаки <code>B♭</code>, <code>E♭</code> і <code>A♭</code> діють від самого початку стану, доки не з’явиться знак відміни <code>♮</code>.</p>
        </div>
      </div>
    </article>
  `;
}
function renderPhysicsReferenceHTML_UK() {
  const waveBanner = typeof currentWaveExplainKey !== "undefined"
    ? (PHYSICS_WAVE_EXPLANATIONS_UK[currentWaveExplainKey] || PHYSICS_WAVE_EXPLANATIONS_UK["2,1"])
    : PHYSICS_WAVE_EXPLANATIONS_UK["2,1"];

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Як народжується звук і хвиля</span>
        <span class="k-ratio-chip">прибл. 343 м/с</span>
      </div>
      <h4>Від тремтіння повітря до синусоїди</h4>
      <p>
        Коли ти смикаєш гітарну струну або починаєш мугикати, щось дуже швидко тремтить туди-сюди. Це тремтіння штовхає сусідні молекули повітря — наче кола по воді, кімнатою біжить хвиля тиску зі швидкістю близько <strong>343 метрів за секунду</strong> (понад 1200 км/год!). Коли вона долітає до вуха, барабанна перетинка вібрує в тому ж ритмі, а мозок перетворює це на музику.
      </p>
      <p>
        Уяви гойдалку, що плавно рухається вперед-назад без жодних ривків: якщо намалювати цей рух у часі, вийде <strong>синусоїда</strong> (<em>синусна крива</em>). Це найчистіша цеглинка звуку — лише <strong>одна-єдина частота</strong> без жодних домішок. Живі інструменти коливаються куди «горбистіше», бо змішують багато хвиль одразу.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Чиста синусоїда (1 частота)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Гладенька S-крива без гострих кутів — звучить рівно й нейтрально, як камертон або тихий свист.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Живий звук (Основа + Обертони)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Кілька синусоїд накладаються разом. Саме ці зубці й вигини надають кожному інструменту власний голос.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Герци (Гц) = Темп коливань</strong>
          <span><code>65 Гц</code> (низьке <code>C2</code>) коливається 65 разів за секунду — це хвиля завдовжки <strong>5,24 метра</strong> в кімнаті! <code>440 Гц</code> (<code>A4</code>) має вже лише <strong>78 см</strong>.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Октава = Подвійний темп</strong>
          <span>Вухо мислить пропорціями: стрибки <code>220 → 440 Гц</code> (+220 Гц) і <code>440 → 880 Гц</code> (+440 Гц) здаються абсолютно однаковим кроком — 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Амплітуда = Гучність</strong>
          <span>Розмах хвилі (у децибелах, дБ) робить звук голоснішим або тихішим, але ніколи не змінює висоту тону.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Форма хвилі = Тембр</strong>
          <span>Плавна хвиля = м’яка, як флейта. Гостра й зубчаста = пробивна, як труба чи перевантажена електрогітара.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>Послухай сам — стрибок на октаву та форми хвиль на C4 (261,6 Гц):</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Гц</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Чиста синусоїда</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Трикутник (м’якший)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Пила (кусача)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Частотний спектр</span>
        <span class="k-ratio-chip">20 Гц – 20 кГц</span>
      </div>
      <h4>Звуковий відбиток пальця: що ховається всередині ноти?</h4>
      <p>
        Якщо фортепіано й гітара зіграють одну й ту саму ноту <code>C4</code>, ти миттєво їх розрізниш — хоча головна частота однакова! Секрет криється у <strong>частотному спектрі</strong>: кожен реальний звук — це ціла команда синусоїд, що звучать разом.
      </p>
      <p>
        Спектр (як стовпчики в еквалайзері плеєра) працює немов рентген звуку: зліва стоїть основний тон (<code>1×</code>), а праворуч світяться його швидші обертони (<code>2×</code> до <code>10×</code>). Обери тембр і послухай різницю:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Чистий синус:</strong> Лише один стовпчик на 1× — нуль обертонів. Звучить гладко й стерильно, бо немає вищих частот для забарвлення.">▶ Синусоїда (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Фортепіано (Семпл):</strong> Сильний основний тон і теплі нижні обертони, що плавно згасають угору — саме тому рояль звучить об’ємно.">▶ Семпл фортепіано (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Гітара (Семпл):</strong> Щипок струни додає набагато більше енергії в середні й верхні стовпчики — звідси виразна атака та яскравість.">▶ Семпл гітари (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Струнні (Семпл):</strong> Смичок постійно підживлює навіть високі обертони (6×–10×). Тому струнні шовковисто мерехтять і прорізають мікс.">▶ Семпл струнних (C4)</button>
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
          <strong>Чистий синус:</strong> Лише один стовпчик на 1× — нуль обертонів. Звучить гладко й стерильно, бо немає вищих частот для забарвлення.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Саб і Бас (20 – 250 Гц)</strong>
          <span>Бочка, бас-гітара, опора. Довгі хвилі, які часто відчуваєш грудьми ще до того, як розбереш ноту.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Середина і Тіло (250 Гц – 2 кГц)</strong>
          <span>Вокал, корпус піаніно, акорди гітари. Надлишок тут швидко звучить глухо і «коробково».</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Присутність і Чіткість (2 – 6 кГц)</strong>
          <span>Приголосні («Т», «К»), клацання медіатора. У цій зоні людське вухо найчутливіше.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Повітря і Блиск (6 – 20 кГц)</strong>
          <span>Дзвін тарілок, подих і шовковий верхній пил обертонів аж до межі слуху.</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Інтерактивна лабораторія хвиль</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Пауза хвилі</button>
      </div>
      <h4>Спостерігай наживо, як зливаються дві хвилі</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        Пунктир позначає <strong>1 повний цикл основного тону (зелений)</strong>. Під ним біжить <strong>2-й тон (оранжевий)</strong>, а найнижче 3-тя доріжка малює справжню <strong>змішану хвилю</strong>, що доходить до барабанної перетинки.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${waveBanner}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Октава (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">Квінта (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">Кварта (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">Вел. 3 (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">Мал. 3 (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">Вел. 6 (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Тритон (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">Мал. 2 (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Вбудований звукоряд природи</span>
        <span class="k-ratio-chip">1× до 12× Основа</span>
      </div>
      <h4>Стоячі хвилі та натуральний звукоряд обертонів (1–12)</h4>
      <p>
        Затисни струну з обох кінців і смикни: краї стоять нерухомо, тож струна вібрує цілком І водночас ділиться навпіл (2× швидше), на третини (3×), чверті (4×)… Тому одна нота приховує цілу драбину обертонів!
      </p>
      <p>
        Натискай на плитки! Бузкові тони <strong>7</strong> і <strong>11</strong> («альпійське фа») лягають <em>між</em> клавішами рояля — це чиста природа без підлаштування.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_UK.map(o => `
          <button class="overtone-btn ${o.special ? "is-blue" : ""}" data-play-freqs="${o.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">Тон #${o.num}</span>
            <span class="overtone-note">${o.note}</span>
            <span class="overtone-ratio">${o.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Чому мажор звучить так природно:</strong> Обертони <strong>4 : 5 : 6</strong> самі по собі дають яскравий мажорний акорд внизу, а чистий мінор ховається значно вище на <strong>10 : 12 : 15</strong>!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="65.41,130.82,196.23,261.64,327.05,392.46,457.87,523.28,588.69,654.1,719.51,784.92" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Весь звукоряд (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Мажорне ядро (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Мінорне ядро (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Акустичне биття</span>
        <span class="k-ratio-chip">Різниця Гц = Пульс/с</span>
      </div>
      <h4>Коли хвилі «качають»: налаштування на слух</h4>
      <p>
        Зіграй дві майже однакові струни — їхні гребені то збігаються (подвійна амплітуда, тож голосніше), то гасять одне одного (короткий спад). Це «вау-вау-вау» називають <strong>биттям</strong>. Число пульсацій на секунду дорівнює <strong>різниці в Гц</strong> — коли стрій ідеальний, хвилювання повністю стихає!
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Гц (440+440 · ідеально рівно)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Гц (440+442 · 2 пульс./с)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Гц (440+446 · швидке тремтіння)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Гц (440+466 · шорстке тертя)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Стрій та компроміс фортепіано</span>
        <span class="k-ratio-chip">Розрив +23,5 цента</span>
      </div>
      <h4>Чому жодне фортепіано у світі не настроєне «на 100% чисто»</h4>
      <p>
        Дивний жарт математики: склади 12 ідеальних квінт (3:2) одна за одною — і вийде трошки вище за 7 чистих октав, приблизно на <strong>23,5 цента</strong>! Якби майстер настроїв рояль абсолютно чисто під до мажор, далекі тональності на кшталт Фа♯ мажору різали б вухо.
      </p>
      <p>
        Мудрий компроміс сучасної музики — <strong>рівномірна темперація</strong>: октаву просто ділять на 12 однакових міні-кроків. Тепер кожна пісня звучить вільно в усіх тональностях — зате велика терція (C–E) на фортепіано на <strong>14 центів вища</strong> за чисту природу. Порівняй чистий стрій і справжні семпли фортепіано:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Чистий стрій (5:4)</h5>
          <p>Нуль биття — гладке злиття, але працює не в усіх тональностях:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ Чиста терція (5:4 · гладко)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Чистий тризвук C</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Фортепіано / Рівномірна (+14 ц.)</h5>
          <p>Справжні студійні семпли фортепіано: легке мерехтіння — грай у всіх 12 тональностях:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ Фортепіанна терція (Семпл C4 + E4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ C-мажор фортепіано (Семпл)</button>
        </div>
      </div>
    </article>
  `;
}
function renderRhythmInstrumentsHTML_UK(filterCat = "all") {
  const list = filterCat === "all"
    ? RHYTHM_INSTRUMENTS_DATA_UK
    : RHYTHM_INSTRUMENTS_DATA_UK.filter(i => i.category === filterCat);

  const ensembleCard = filterCat === "all" ? `
    <div class="article-highlight-box" style="margin-bottom:0.2rem;">
      <h4>Як перкусія ділить один ґрув (частотний розподіл праці):</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-dark); line-height:1.4;">
        Кожен інструмент займає власний поверх частот, щоб у міксі не було каші: <strong>Бочка</strong> тримає низ, <strong>Малий барабан</strong> б’є в пробивній середині, а <strong>Хай-хет і Шейкер</strong> іскряться вгорі.
      </p>
      <div class="k-btn-row" style="margin-top:0.35rem;">
        <button class="btn-tool" data-play-rhythm="band-groove">▶ Ґрув гурту (Бочка + Малий + Хет + Шейкер)</button>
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
      <p><strong>Роль:</strong> ${item.role}</p>
      <p>${item.desc}</p>
      ${item.rhythmKey ? `
        <div class="k-btn-row">
          <button class="btn-tool" data-play-rhythm="${item.rhythmKey}">▶ ${item.btnLabel}</button>
        </div>
      ` : ""}
    </article>
  `).join("");
}
function renderRhythmReferenceHTML_UK() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Пульс і музичні розміри</span>
        <span class="k-ratio-chip">Метр</span>
      </div>
      <h4>Що тримає кожен твір у часі</h4>
      <p>
        Майже вся музика дихає рівномірним серцебиттям — це <strong>пульс (доля)</strong>. Швидкість пульсу вимірюють у <strong>BPM</strong> (<em>ударів за хвилину</em>). <strong>Музичний розмір</strong> групує долі у повторювані такти, де найсильнішою опорою стає перша — <strong>сильна доля (раз)</strong>.
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>4/4 (Чотири чверті)</strong>
          <span>Чотири чвертні долі в такті (<strong>1</strong>–2–3–4). Хребет майже всього попу, року, хіп-хопу й фанку.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>3/4 (Вальсовий розмір)</strong>
          <span>Три чвертні долі в такті (<strong>1</strong>–2–3). Плавне кружляння (<em>Блакитний Дунай</em>, <em>Piano Man</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>6/8 (Складений дводольний)</strong>
          <span>Шість восьмих, зібраних у два котисті триольні хвилі (<strong>1</strong>-2-3-<strong>4</strong>-5-6): фірмовий розмір епічних балад (<em>Nothing Else Matters</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>5/4 (Непарний / мішаний метр)</strong>
          <span>Асиметричне групування 3 + 2 (або 2 + 3), знамените завдяки джазовому шедевру Дейва Брубека <em>Take Five</em> та темі <em>Місія нездійсненна</em>.</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4 Класичний</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4 Вальс</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8 Розлогий</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4 Непарний (3+2)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Тривалості та поділи долі</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>Як ділиться одне серцебиття</h4>
      <p>
        Поки бас-бочка тримає основний пульс, музиканти дроблять кожну долю на дрібніші хвилі (<strong>субдівізія</strong>). <strong>Крапка</strong> біля ноти подовжує її рівно на половину — створюючи характерні пружні «довго-короткі» стрибки.
      </p>
      <ul class="k-physics-list">
        <li><strong>Ціла та половинна ноти:</strong> Довге тягнення на 4 або 2 долі відповідно.</li>
        <li><strong>Чвертні ноти:</strong> Точно в кожен удар пульсу (<em>1 – 2 – 3 – 4</em>).</li>
        <li><strong>Восьмі ноти:</strong> Два рівні удари на долю (<em>раз-і – два-і</em>).</li>
        <li><strong>Тріолі:</strong> Три однакові ноти, рівномірно вміщені в одну долю (<em>раз-та-та – два-та-та</em>).</li>
        <li><strong>Шістнадцяті ноти:</strong> Чотири гострі удари на долю (<em>1-е-і-а</em>) — двигун фанкового ґруву й хай-хетів у трепі.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ Чверті (1×)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ Восьмі (2×)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ Тріолі (3×)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Шістнадцяті (4×)</button>
      </div>
    </article>

    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Ритмічне колесо</span>
        <span class="k-ratio-chip">9 фігур · 1 доля</span>
      </div>
      <h4>Почуй усі поділи на одному сталому пульсі</h4>
      <p>
        Чвертна нота в центрі тримає незмінний пульс. Торкнися будь-якої фігури по колу, щоб плавно перейти на наступній долі — або ввімкни <strong>Авто-тур</strong> за годинниковою стрілкою.
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Ґрув, бекбіт і свінг</span>
        <span class="k-ratio-chip">Онбіт vs. офбіт</span>
      </div>
      <h4>Чому той самий такт 4/4 може качати зовсім по-різному</h4>
      <p>
        Чи буде ритм сухо крокувати, чи змусить хитати головою в такт — усе залежить від того, на які долі падають акценти:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Марш проти бекбіту (2 і 4)</h5>
          <p>Акцент на <strong>1 і 3</strong> звучить як духовий марш. Перекинь клацання малого барабана на <strong>2 і 4</strong> (<em>бекбіт</em>) — і народжуються поп, рок і соул!</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ Марш (1 і 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ Бекбіт (2 і 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Синкопа та свінг / шафл</h5>
          <p><strong>Синкопа</strong> переносить акцент на слабке «і» між долями. У <strong>свінгу</strong> восьмі колишуться нерівномірно (приблизно 2:1 із тріольним відскоком замість рівних 1:1).</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ Синкопований ґрув</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ Відчуття свінгу</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Поліритмія й пісенні орієнтири</span>
        <span class="k-ratio-chip">3 проти 2</span>
      </div>
      <h4>Два годинники одночасно + впізнавані хіти</h4>
      <p>
        <strong>Поліритмія</strong> накладає дві різні метричні сітки одночасно — найвідоміша пара <strong>3 проти 2</strong> (дерев’яна коробочка ділить такт на 3, поки бочка робить 2 рівні удари за той самий час). Пам’ятаєш Фізику й звук? Це саме відношення <code>3:2</code> у висоті звуків — чиста квінта!
      </p>
      <div class="k-meta-box">
        <strong>Прив’яжи розміри до відомих пісень:</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>Розмір 4/4:</strong> «We Will Rock You» (Queen) • «Billie Jean» (Майкл Джексон)</li>
          <li><strong>Розмір 3/4:</strong> «Piano Man» (Біллі Джоел) • класичний Віденський вальс</li>
          <li><strong>Розмір 6/8:</strong> «Nothing Else Matters» (Metallica) • «We Are the Champions» (Queen)</li>
          <li><strong>Розмір 5/4:</strong> «Take Five» (Дейв Брубек) • «Mission: Impossible»</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ Послухати поліритмію «3 проти 2»</button>
      </div>
    </article>
  `;
}
function renderSingAndPlayReferenceHTML_UK() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. Чому збивається координація</span>
        <span class="k-ratio-chip">Автопілот і фокус</span>
      </div>
      <h4>Чому грати й співати одночасно спершу так непросто</h4>
      <p>
        Щойно ти граєш і співаєш водночас, дві абсолютно різні системи ділять той самий час: <strong>руки</strong> (моторна пам’ять, аплікатури, бій) і <strong>голос</strong> (дихання, інтонація, текст). Оперативна пам’ять просто не може в ручному режимі керувати двома <em>новими</em> завданнями одночасно.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Постав бодай руки на автопілот</strong>
          Коли голос і руки заважають одне одному, мозок усе ще контролює обидва процеси вручну. Рішення: доведи акомпанемент (або вокал) до автоматизму, як підйом сходами.
        </div>
        <div class="physics-fact-item">
          <strong>Закріпи ритм раніше за ноти</strong>
          Більшість затисків стаються через ритм, а не через фальшиві ноти! Коли склад тексту падає між ударами чи натисканням клавіш, рука зупиняється — доки обидва ритми не зв’язані чітко.
        </div>
        <div class="physics-fact-item">
          <strong>Мугикай на «Ла» або «Ду» спершу</strong>
          Згадування слів забирає величезну частку уваги. Наспівавши мелодію на один нейтральний склад, ти звільняєш мозок для точного строю й ґруву.
        </div>
        <div class="physics-fact-item">
          <strong>Один спільний внутрішній метроном</strong>
          Дозволь легкому притупуванню ногою бути головним — голос не наздоганяє руку, а рука не чекає на голос: <em>обидва</em> прив’язані до спільного пульсу.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Ефективний план у 5 кроків</span>
        <span class="k-ratio-chip">Покроковий метод</span>
      </div>
      <h4>Перевірена рутина з 5 кроків для будь-якої пісні</h4>
      <p>
        Замість того щоб щоразу починати спочатку й збиватися на тому самому куплеті, розділи координацію на п’ять прицільних етапів:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Розмовний тест (автоматизуй руки):</strong> Зацикли акорди чи ритмічний бій на 1–2 хвилини й спробуй одночасно рахувати вголос до 20 або вільно підтримувати розмову. Якщо руки спотикаються — приділи інструменту ще 5 хвилин соло.
        </li>
        <li>
          <strong>2. Промовляй текст суворо в ритм:</strong> Грай акомпанемент і <strong>чітко проговорюй слова в ритмі</strong> пісні без мелодії (на одній зручній ноті). Без мелодії ти миттєво відчуєш, які склади падають у долю, а які між ударами.
        </li>
        <li>
          <strong>3. Розстав фізичні якорі:</strong> Познач точні точки зустрічі: <em>«Бас у лівій руці вдаряє рівно на слово “ніч”»</em> або <em>«“вітер” заходить на рух медіатором угору між 2 і 3»</em>. Мозок блискавично координується довкола конкретних точок!
        </li>
        <li>
          <strong>4. Спрости акомпанемент і зацикли 1–2 такти:</strong> Спершу бери рівно <strong>один удар на раз</strong> і спокійно співай поверх. Потім додай третю долю, і лише згодом повертай повний бій чи перебір — завжди у коротких петлях по 1–2 такти!
        </li>
        <li>
          <strong>5. Сповільнення (60%) і «уявний спів»:</strong> Зменш темп майже вдвічі. На хитрих вступах із затакту проспівай мелодію подумки беззвучно під акомпанемент, потім тихо промугикай, і вже тоді співай повним голосом.
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. Щоденні вправи на незалежність</span>
        <span class="k-ratio-chip">Спробуй просто зараз</span>
      </div>
      <h4>6 прицільних вправ на координацію голосу й рук</h4>
      <p>
        Усього 5–8 хвилин на одну-дві з цих вправ перед розбором пісень дають свободу в рази швидше за механічне повторення:
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>Вправа 1 — Перевірка розмовою й рахунком:</strong> Грай рівну послідовність із чотирьох акордів (<code>I – V – vi – IV</code>) ритмічним боєм або на піано й водночас читай абзац уголос чи рахуй назад від 20 до 1. Правило: ґрув не має здригнутися ні на міліметр.
        </li>
        <li>
          <strong>Вправа 2 — Якір на сильну долю:</strong> Бери кожен акорд один раз на першу долю такту (тягнучи цілу ноту) й співай увесь куплет над відкритим дзвоном. Тренує фразування, дихання й чисту зміну акордів без метушні.
        </li>
        <li>
          <strong>Вправа 3 — Інтонування над педальним бурдоном:</strong> Тримай на інструменті відкриту квінту-основу (<code>C3 + G3</code>) й співай над нею мелодії або інтервали. Ідеально відокремлює слух і голос від зайвої метушні лівої руки.
        </li>
        <li>
          <strong>Вправа 4 — Синкопи й пастка «4-і»:</strong> У поп- і соул-вокалі фраза часто починається на півдолі <em>раніше</em> (на <code>4-і</code>), поки гітара чи піано переходить на акорд чітко на 1-шу долю. Відстукуй рівні чверті, запускаючи вокал на «і».
        </li>
        <li>
          <strong>Вправа 5 — Рухомий бас проти тягнучої ноти:</strong> Веди просту басову лінію (напр. <code>C – F – G – C</code>), поки голос тримає одну ноту (<code>G</code>, над F вона на мить стає ноною) — або навпаки: тримай один статичний акорд і плавно проспівуй гами вгору й униз.
        </li>
        <li>
          <strong>Вправа 6 — 20-секундний запис на телефон:</strong> Запиши один короткий уривок на диктофон і одразу прослухай. Погляд збоку миттєво покаже непомітні випадіння долей чи прискорення.
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Вправа 1: Ґрув для розмови</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ Вправа 3: Бурдон + мелодія</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ Вправа 4: Пульс проти затакту</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ Вправа 5: Рухомий бас, нерухомий тон</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Поради для інструментів і типові пастки</span>
        <span class="k-ratio-chip">Гітара, фортепіано й голос</span>
      </div>
      <h4>Секрети, що заощаджують тижні зайвих спроб</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Гітара: не зупиняй маятник правої руки</strong>
          Твоя права рука — неперервний метроном (<em>Вниз – Угору – Вниз – Угору</em>). Навіть на паузах і синкопованому вокалі не гальмуй рух — просто проводь рукою над струнами в повітрі.
        </div>
        <div class="physics-fact-item">
          <strong>Фортепіано: додавай ритми по шарах</strong>
          Почни виключно з <em>баса лівою рукою на раз + спів</em>. Потім додай спокійні тризвуки правою на 1 і 3. Рухливі восьмі чи підголоски включаються лише наприкінці.
        </div>
        <div class="physics-fact-item">
          <strong>Сміливо транспонуй під голос</strong>
          Напруження на незручних верхніх нотах миттєво руйнує координацію рук. Не вагайся поставити <strong>каподастр</strong> або змістити тональність на ±2 півтони, щоб голос лився легко.
        </div>
        <div class="physics-fact-item">
          <strong>Плануй вдихи як ноти в такті</strong>
          Збої найчастіше трапляються не посеред фрази, а на переході між рядками! Забронюй одну чвертну паузу для спокійного вдиху перед приспівом, доки інструмент рівно веде вперед.
        </div>
      </div>
      <p class="k-tip"><strong>Бонус-порада від Lauscher:</strong> У модулях <strong>Сольфеджіо</strong> та <strong>Мелодії</strong> спробуй спершу тихо проспівати цільову ноту вголос <em>перед тим</em>, як натиснути клавішу — це з’єднує слух, голос і пальці в єдиний рефлекс.</p>
    </article>
  `;
}
function renderVocalsReferenceHTML_UK() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Людський голос</span>
        <span class="k-ratio-chip">Перший інструмент</span>
      </div>
      <h4>Як людський голос утворює звук</h4>
      <p>Твій голос поєднує три акустичні системи в одному живому інструменті. На відміну від гітари чи флейти, його «корпус» змінює форму за мілісекунди — миттєво керуючи висотою, гучністю, блиском і кожною голосною чи приголосною.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. Джерело енергії (Дихання та опора)</strong>
          На вдиху <em>діафрагма</em> плавно опускається, наповнюючи легені. Під час співу м’язи преса й міжребер’я тримають рівний <em>підскладковий тиск</em> («опора»), не затискаючи горло.
        </div>
        <div class="physics-fact-item">
          <strong>2. Вібратор (Гортань і голосові складки)</strong>
          У гортані натягнуті дві еластичні <em>голосові зв’язки</em>. Потік повітря присмоктує і пульсує їх 100–1000 разів на секунду (<em>ефект Бернуллі</em>), народжуючи первинний тон, багатий на обертони.
        </div>
        <div class="physics-fact-item">
          <strong>3. Резонатор (Надставна трубка і форманти)</strong>
          Глотка, ротова порожнина й носоглотка працюють живим фільтром. Рухи язика, щелепи, губ і м’якого піднебіння переміщують піки резонансу — <em>форманти</em>, перетворюючи тепле «У» на яскраве «І».
        </div>
        <div class="physics-fact-item">
          <strong>4. Співоча форманта (~3000 Гц)</strong>
          Розширюючи нижню частину глотки, академічні вокалісти фокусують додаткову енергію близько 2,8–3,2 кГц — саме там, де оркестр звучить тихіше, тому один непідсилений голос перекриває 80 інструментів!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Послухати хоровий акорд</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Регістри та техніки</span>
        <span class="k-ratio-chip">Вокальні барви</span>
      </div>
      <h4>Вокальні регістри та манери співу</h4>
      <p>Залежно від того, які м’язи гортані працюють і чи вібрує вся товща зв’язок, чи лише їхній тонкий край, голос докорінно змінює забарвлення:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Грудний голос (Модальний регістр, M1)</strong>
          Коливається вся м’язова маса зв’язок. Дає соковитий, теплий, насичений обертонами звук — наш природний розмовний тембр і міцна база низу й середини.
        </div>
        <div class="physics-fact-item">
          <strong>Головний голос і фальцет (M2)</strong>
          Зв’язки видовжуються й тоншають, тож вібрують переважно їхні ніжні краї. Звучання стає легким, польотним і флейтовим (зв’язний академічний головний регістр або повітряний <em>фальцет</em>).
        </div>
        <div class="physics-fact-item">
          <strong>Мікст (Mixed Voice / Voix mixte)</strong>
          Плавний місток через перехідні ноти (<em>пассаджо</em>). Збалансована координація м’язів поєднує силу грудного голосу з легкістю верхів без різкого зламу.
        </div>
        <div class="physics-fact-item">
          <strong>Белтинг (Поп, мюзикл, госпел)</strong>
          Піднімає щільну грудну опору високо вгору завдяки потужному диханню та яскравим голосним — сміливий, прямий звук, зазвичай приблизно до D5–F5 (жінки) або A4–C5 (чоловіки).
        </div>
        <div class="physics-fact-item">
          <strong>Вібрато</strong>
          Природна розслаблена періодична пульсація висоти й гучності близько 5–7 Гц. Додає тепла тягнучим нотам і виділяє сольний голос над ансамблем.
        </div>
        <div class="physics-fact-item">
          <strong>Скет і обертоновий спів</strong>
          Джазовий <em>скет</em> імітує духові соло ритмічними складами. А в <em>горловому / обертоновому співі</em> точне положення язика підсилює окремий обертон над бурдоном, і один співак видобуває два звуки водночас!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Хоровий склад (SATB)</span>
        <span class="k-ratio-chip">Партії й діапазони</span>
      </div>
      <h4>Всередині хору: чотири партії SATB і діапазони</h4>
      <p>Мішані хори всього світу будуються за схемою <strong>SATB</strong> — зверху донизу за назвами чотирьох партій. Великі симфонічні хори часто ділять кожну партію на перші (вищі) й другі (нижчі) голоси: <em>SSAATTBB</em>.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Сопрано (S) • Діапазон C4–C6</strong>
          Найвищий жіночий або дискантовий голос. Зазвичай веде головну мелодію, верхні підголоски та кришталеве сяйво акорду.
        </div>
        <div class="physics-fact-item">
          <strong>Альт (A) • Діапазон F3–E5</strong>
          Низький жіночий голос (або партія контратенора). Наповнює внутрішнє тепло гармонії — терції, септими й м’які підголоски одразу під мелодією.
        </div>
        <div class="physics-fact-item">
          <strong>Тенор (T) • Діапазон C3–A4</strong>
          Високий чоловічий голос (у нотах зазвичай записується в скрипковому ключі на октаву вище реального звучання!). Поєднує верх і низ ліричними лініями.
        </div>
        <div class="physics-fact-item">
          <strong>Бас (B) • Діапазон E2–E4</strong>
          Найглибший чоловічий голос і акустичний якір хору. Нота баса задає фундамент гармонії — коли баси тримають чистий стрій, увесь акорд стає як влитий.
        </div>
        <div class="physics-fact-item">
          <strong>Мецо-сопрано, баритон і контратенор</strong>
          Три важливі проміжні голоси: <em>Мецо</em> (A3–A5, теплий міст між сопрано й альтом), <em>Баритон</em> (G2–G4, найпоширеніший чоловічий тембр) та <em>Контратенор</em> (чоловічий альт у розвиненому головному резонансі).
        </div>
        <div class="physics-fact-item">
          <strong>Інші хорові склади</strong>
          <em>Однорідні жіночі/дитячі хори (SSAA)</em> та <em>чоловічі ансамблі (TTBB / барбершоп)</em> творять тісні переливчасті співзвуччя. Сучасні <em>акапельні</em> гурти додають вокальну перкусію (бітбокс) замість ударних.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Діапазон сопрано</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Діапазон альта</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Діапазон тенора</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Фундамент баса</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Інтонація й слух</span>
        <span class="k-ratio-chip">Чистий стрій</span>
      </div>
      <h4>Чому хор a cappella може звучати чистіше за рояль</h4>
      <p>Фортепіано настроєне у <strong>12-ступеневій рівномірній темперації</strong>: його велика терція звучить на 14 центів вище за ідеал, щоб можна було вільно грати в усіх 12 тональностях. Вокалісти не скуті фіксованими ладами чи молоточками.</p>
      <p>Співаючи без супроводу, добрий хор інстинктивно підлаштовується в абсолютно чисті <strong>натуральні пропорції частот</strong> (2:1 октава, 3:2 квінта, 5:4 велика терція). Щойно велика терція сходиться без жодного биття, спільні обертони підсилюються — і акорд раптом розквітає дзвінкіше й об’ємніше (ефект «барбершоп-обертону»).</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ Побудувати по голосах (Бас → Сопрано)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Повний акорд хору SATB</button>
        <button class="btn-tool" data-open-warmup="true">▶ Відкрити 5-хв розспівку</button>
      </div>
    </article>
  `;
}
const INTERVAL_ENCYCLOPEDIA_UK = [{"key":"P1","symbol":"P1","name":"Чиста прима","semitones":0,"ratio":"1 : 1","ratioExplain":"1 : 1 означає, що обидва звуки коливаються з абсолютно однаковою частотою. Поки перший звук робить одне коливання, другий робить рівно одне — це та сама висота тону.","category":"pure","mood":"Повне злиття, точка спокою, тотожність","physics":"Обидва тони мають ідентичну частоту (наприклад, 261,6 Гц і 261,6 Гц). Їхні звукові хвилі накладаються ідеально в унісон.","songsAsc":"«One Note Samba» (мелодія куплету на одному тоні), початок «Thank You for the Music» (ABBA — перші два склади)","songsDesc":"Будь-яка повторювана нота в ритмічних рифах (наприклад, вступ «Poker Face» Lady Gaga)"},{"key":"m2","symbol":"m2","name":"Мала секунда","semitones":1,"ratio":"16 : 15","ratioExplain":"16 : 15 означає, що верхній звук коливається лише трохи швидше за нижній. Їхні гребені сходяться лише раз на 16 циклів (або 15 нижнього тону) — між ними виникає різке акустичне биття.","category":"tension","mood":"Напружена, тривожна, таємнича, гостро-тяжіюча (ввідний тон!)","physics":"Хвилям потрібно 16 циклів для повторного збігу. Оскільки обидва тони лежать дуже близько на базилярній мембрані внутрішнього вуха, виникає відчутна шорсткість.","songsAsc":"Головна тема «Щелепи / Jaws» (ду-дум…), початок «Рожевої пантери», мотив E–D#–E з «До Елізи»","songsDesc":"«До Елізи» Бетховена (перші два звуки E → D#), «Joy to the World» (перший крок униз)"},{"key":"M2","symbol":"M2","name":"Велика секунда","semitones":2,"ratio":"9 : 8","ratioExplain":"9 : 8 означає, що 8 коливань нижнього звуку відповідають 9 коливанням верхнього. Достатньо близько для зв’язності, але вже достатньо широко для чіткого мелодичного кроку.","category":"major","mood":"Природна хода, оповідність, відкритість, початок мелодії","physics":"Співвідношення 9:8 природно виникає, якщо скласти дві чисті квінти й опуститися на октаву. Звучить як упевнений перший крок від дому.","songsAsc":"«Happy Birthday» («Hap-py BIRTH-day»), «Тиха ніч», «Frère Jacques» (перші два звуки C → D)","songsDesc":"«Yesterday» (The Beatles — «Yes-ter-day»), «Mary Had a Little Lamb»"},{"key":"m3","symbol":"m3","name":"Мала терція","semitones":3,"ratio":"6 : 5","ratioExplain":"6 : 5 означає, що поки нижній звук коливається 5 разів, верхній встигає 6 разів. Компактне, стійке співвідношення, що звучить тепло, м’яко й виразно.","category":"minor","mood":"Задумлива, тепла, лірична, меланхолійна та близька","physics":"Пропорція 6:5 ще дуже злагоджена (консонантна), проте звучить темніше й нижче за велику терцію — саме вона утворює емоційне серце кожного мінорного акорду.","songsAsc":"«Seven Nation Army» (The White Stripes — перший стрибок рифу), «Greensleeves», «Smoke on the Water» (перший хід)","songsDesc":"«Hey Jude» (The Beatles — «Hey Jude»), класичний спів зозулі в лісі"},{"key":"M3","symbol":"M3","name":"Велика терція","semitones":4,"ratio":"5 : 4","ratioExplain":"5 : 4 означає, що 5 коливань верхнього тону точно вміщуються у 4 коливання основного тону. Оскільки 5 і 4 — малі цілі числа, звуки зливаються у світле мажорне сяйво.","category":"major","mood":"Ясна, дружня, сонячна, впевнена (серце кожного мажорного тризвука)","physics":"Пропорція 5:4 природно звучить прямо біля основи натурального звукоряду (5-й обертон) у кожному співаному чи струнному звуці.","songsAsc":"«When the Saints Go Marching In», «Morning Has Broken» (Cat Stevens), «Kumbaya»","songsDesc":"«Summertime» (Дж. Гершвін), початок 5-ї симфонії Бетховена («Так доля стукає у двері»)"},{"key":"P4","symbol":"P4","name":"Чиста кварта","semitones":5,"ratio":"4 : 3","ratioExplain":"4 : 3 означає, що поки нижній звук коливається 3 рази, верхній робить 4 коливання. На кожному 3-му циклі обидві хвилі знову сходяться точка в точку!","category":"pure","mood":"Заклична, урочиста, фанфарна, простора","physics":"Як обернення чистої квінти в межах октави, кварта тримає чітку пропорцію 4:3. Сама по собі звучить міцно, але над басом нерідко проситься на півтон униз до терції.","songsAsc":"«Весільний марш» Вагнера, «Гаррі Поттер» (тема Гедвіґи), «Amazing Grace»","songsDesc":"«Маленька нічна серенада» Моцарта (перший інтервал), «O Come, All Ye Faithful»"},{"key":"TT","symbol":"TT","name":"Тритон (збільшена 4 / зменшена 5)","semitones":6,"ratio":"прибл. 45 : 32","ratioExplain":"45 : 32 означає, що дві хвилі довго не знаходять спільної точки опори — вони збігаються лише через 32 і 45 циклів. Вухо сприймає це перехрестя як наелектризоване тяжіння!","category":"tension","mood":"Невагомий, таємничий, гострий, незавершений","physics":"На фортепіано ділить октаву рівно навпіл (6 півтонів). Через відсутність простого спільного кратного створює виразне тертя — головний двигун домінантсептакордів (V7).","songsAsc":"Заставка «Сімпсони» («The Simp-sons»), «Maria» з «Вестсайдської історії»","songsDesc":"Риф «Black Sabbath», «YYZ» (Rush)"},{"key":"P5","symbol":"P5","name":"Чиста квінта","semitones":7,"ratio":"3 : 2","ratioExplain":"3 : 2 означає, що верхній звук коливається рівно в півтора раза (1,5×) швидше за нижній. Дві довгі хвилі основи бездоганно вміщують три верхні хвилі — абсолютна стійкість!","category":"pure","mood":"Героїчна, могутня, опорна, кришталево чиста (основа квінтакордів / power chords)","physics":"Одразу після октави 3:2 є найпростішим частотним відношенням у музиці. Саме тому навіть сильно перевантажені рок-гітари на квінтах звучать зібрано й чисто.","songsAsc":"«Зоряні війни» (головна тема), «Twinkle, Twinkle, Little Star», «Так казав Заратустра» Р. Штрауса","songsDesc":"Тема «Флінтстоунів», головна тема «Гри престолів» (перший стрибок униз)"},{"key":"m6","symbol":"m6","name":"Мала секста","semitones":8,"ratio":"8 : 5","ratioExplain":"8 : 5 означає, що 5 коливань основного тону збігаються з 8 коливаннями верхнього. Звук широкий, польотний і сповнений тонкого щему.","category":"minor","mood":"Щемлива, драматична, гірко-солодка, кінематографічно-романтична","physics":"Обернення великої терції (8:5). Поєднує широкий мелодичний розмах із м’яким мінорним забарвленням.","songsAsc":"«The Entertainer» Скотта Джопліна (після затакту), «In My Life» (The Beatles — гітарний вступ)","songsDesc":"Тема «Love Story» (Where Do I Begin)"},{"key":"M6","symbol":"M6","name":"Велика секста","semitones":9,"ratio":"5 : 3","ratioExplain":"5 : 3 означає, що поки нижній тон робить 3 коливання, верхній робить 5. Малі цілі числа дарують цьому широкому стрибку особливо тепле, співоче сяйво.","category":"major","mood":"Піднесена, сердечна, пасторальна, відкрита","physics":"Тісно споріднена з малою терцією (своїм оберненням), пропорція 5:3 звучить співуче, природно й легко для голосу.","songsAsc":"«My Bonnie Lies Over the Ocean», «Jingle Bells» («Dash-ing through the snow»), позивні NBC","songsDesc":"«The Music of the Night» («Привид опери»), «Man in the Mirror» Майкла Джексона («I’m gonna make a change»)"},{"key":"m7","symbol":"m7","name":"Мала септима","semitones":10,"ratio":"16 : 9","ratioExplain":"16 : 9 (або 7 : 4 у натуральному обертоновому ряді) трохи не дотягує до октавної швидкості 2:1. Саме ця легка недостача дає блюзу, соулу й фанку невимушене тяжіння до розв’язання.","category":"tension","mood":"Блюзова, розслаблена, соулова, з м’яким тяжінням донизу","physics":"З’являється природно як 7-й обертон (7:4). Замість різкості пом’якшує сувору гармонію та живить ґрув домінантсептакордів.","songsAsc":"«The Winner Takes It All» (ABBA), «Somewhere» («Вестсайдська історія» — «There’s a place for us»), класична тема «Star Trek»","songsDesc":"«Watermelon Man» Гербі Генкока"},{"key":"M7","symbol":"M7","name":"Велика септима","semitones":11,"ratio":"15 : 8","ratioExplain":"15 : 8 — лише на один крихітний півтон нижче за 16 : 8 (октаву 2:1!). Оскільки звуки майже, але не до кінця сходяться в октаву, вони іскряться гострою напругою.","category":"tension","mood":"Мрійлива й розкішна (у складі Maj7) або колюча й загострена (ізольовано)","physics":"За крок — один півтон — до октави (15:8). Наодинці різко треться об основу, але всередині мажорного тризвука (Cmaj7) перетворюється на витончене джазове тепло.","songsAsc":"«Take On Me» (a-ha — початок приспіву), «Don’t Know Why» Нори Джонс","songsDesc":"«I Love You» Коула Портера"},{"key":"P8","symbol":"P8","name":"Чиста октава","semitones":12,"ratio":"2 : 1","ratioExplain":"2 : 1 означає, що верхній звук коливається рівно вдвічі швидше за нижній (удвічі коротша хвиля). Кожна довга хвиля чітко обрамляє дві короткі — вони зливаються майже в один тон!","category":"pure","mood":"Простір, ясність, завершеність — той самий звук на вищому рівні","physics":"Точне подвоєння частоти (2:1). Коли чоловіки, жінки й діти співають «ту саму» мелодію разом, вони інстинктивно співають в октаву.","songsAsc":"«Somewhere Over the Rainbow» («Чарівник країни Оз»), «Singin’ in the Rain»","songsDesc":"«Willow Weep for Me»"},{"key":"m9","symbol":"m9","name":"Мала нона","semitones":13,"ratio":"32 : 15","ratioExplain":"32 : 15 означає, що верхній тон коливається трохи швидше за подвоєну частоту основи (октава + мала секунда). Складне співвідношення створює пекучу драматичну гостроту.","category":"tension","mood":"Екзотична, драматична, високої напруги (фламенко та альтерований джаз)","physics":"Октава плюс один півтон. Ширша відстань трохи пом’якшує зіткнення в критичній смузі порівняно з малою секундою, але зберігає темну колючість.","songsAsc":"Альтеровані домінант-войсинги в джазі (V7♭9) та іспанські пасажі фламенко","songsDesc":"Драматичні оркестрові акценти в кіномузиці"},{"key":"M9","symbol":"M9","name":"Велика нона","semitones":14,"ratio":"9 : 4","ratioExplain":"9 : 4 означає, що поки глибока основа робить 4 коливання, верхній звук встигає 9 (більш ніж удвічі швидше). Широкий інтервал звучить легко, сяюче й сучасно.","category":"major","mood":"Повітряна, сучасна, невагома та об’ємна (фарба поп-балад і нео-соулу)","physics":"Октава плюс велика секунда (або дві складені квінти: C → G → D). Надає кришталевої широти акордам add9 та maj9.","songsAsc":"«Every Breath You Take» (The Police — фірмовий гітарний риф тягнеться прямо до нони!)","songsDesc":"Сучасні фортепіанні поп- та R&B-войсинги"}];
const CADENCE_ENCYCLOPEDIA_UK = [{"id":"authentic","category":"classic","name":"Класичний автентичний каданс","formula":"I – IV – V – I","tag":"Основа й дім","tagClass":"tag-sage","bars":["I","IV","V","I"],"whyItWorks":"Розповідає завершену чотиритактову історію: **I (Тоніка)** позначає дім. **IV (Субдомінанта)** відчиняє двері у подорож. **V (Домінанта)** створює максимальне тяжіння своїм ввідним тоном, а **I** упевнено повертає спокій.","songs":["«Twist and Shout» — The Beatles (I – IV – V)","«La Bamba» — Річі Валенс","«Three Little Birds» — Боб Марлі","Сотні народних пісень та класичної музики"]},{"id":"plagal-amen","category":"classic","name":"Плагальний каданс («Амінь»-завершення)","formula":"I – IV – I","tag":"Теплий і врочистий","tagClass":"tag-sage","bars":["I","IV","I"],"whyItWorks":"На відміну від напруженої Домінанти (**V**), акорд **IV** не має гострого ввідного тону, що рветься до прими. Тому хід **IV → I** не вривається драматично, а тихо й світло опускається додому — класичне хорове «Амінь».","songs":["«Hey Jude» — The Beatles (довге «На-на-на» ♭VII–IV–I)","«Let It Be» — The Beatles (інтерлюдія F–C)","Церковні гімни та госпел-фінали («Amen»)"]},{"id":"half-cadence","category":"classic","name":"Половинний каданс (Відкрите запитання)","formula":"I – IV – ii – V","tag":"Підвішена напруга","tagClass":"tag-peach","bars":["I","IV","ii","V"],"whyItWorks":"Зупинка посеред фрази просто на **Домінанті (V)** працює як двокрапка в тексті: «…⁠зачекай, зараз почнеться найголовніше!» Перед приспівом таке зависання робить повернення **I** неймовірно вибуховим.","songs":["Класичні сонатні теми (Моцарт, Гайдн)","Майже кожен поп-брідж перед вступом приспіву","«Ода до радості» — Людвіг ван Бетховен (кінець першого рядка)"]},{"id":"pachelbel","category":"classic","name":"Секвенція Пахельбеля","formula":"I – V – vi – iii – IV – I – IV – V","tag":"Від бароко до поп-хітів","tagClass":"tag-lilac","bars":["I","V","vi","iii","IV","I","IV","V"],"stepMs":1500,"chordDur":1.38,"whyItWorks":"Геніальна басова лінія приблизно 1700 року: бас крокує і перекидається чіткими сходинками (**C → G → A → E → F → C → F → G**). Кожна ланка плавно підхоплює попередню, утворюючи безкінечно плавне коло з восьми акордів.","songs":["«Канон ре мажор» — Йоганн Пахельбель","«Basket Case» — Green Day","«Memories» — Maroon 5","«Go West» — Village People / Pet Shop Boys"]},{"id":"pop4","category":"pop","name":"Поп-формула з 4 акордів","formula":"I – V – vi – IV","tag":"Класика поп-музики","tagClass":"tag-peach","bars":["I","V","vi","IV"],"whyItWorks":"Ймовірно, найуспішніший зворот останніх 50 років! Його таємниця: усередині схований **перерваний зворот (V → vi)**, який миттєво додає теплого щему. А відкрита **IV** наприкінці дозволяє приспіву кружляти без кінця.","songs":["«Let It Be» — The Beatles (куплет)","«Someone Like You» — Адель (приспів)","«With or Without You» — U2","«No Woman, No Cry» — Боб Марлі","«Don’t Stop Believin’» — Journey"]},{"id":"doowop","category":"pop","name":"Послідовність 50-х / Ду-воп","formula":"I – vi – IV – V","tag":"Соул і ретро","tagClass":"tag-lilac","bars":["I","vi","IV","V"],"whyItWorks":"Із ясної Тоніки (**I**) гармонія м’яко зісковзує у **паралельний мінор (vi)** — адже в них аж два спільні звуки! Звідти **IV** і **V** створюють теплу ностальгійну хвилю назад у перший такт.","songs":["«Stand By Me» — Бен І. Кінг","«Every Breath You Take» — The Police","«Unchained Melody» — The Righteous Brothers","«Happiness Is a Warm Gun» — The Beatles (фінал)"]},{"id":"sad-pop","category":"pop","name":"Емоційна петля з мінору","formula":"vi – IV – I – V","tag":"Меланхолія і драйв","tagClass":"tag-lilac","bars":["vi","IV","I","V"],"whyItWorks":"Ось хитрий фокус: це ті самі чотири акорди, що й у «I – V – vi – IV» — просто цикл починається з **паралельного мінору (vi)**! Старт із мінору миттєво перетворює сонячний настрій на драму, зберігаючи потужний підйом через **I** і **V**.","songs":["«Zombie» — The Cranberries (Em – C – G – D)","«Save Tonight» — Eagle-Eye Cherry","«Numb» — Linkin Park","«Despacito» — Луїс Фонсі"]},{"id":"minor-plagal","category":"pop","name":"Гірко-солодка мінорна субдомінанта","formula":"I – IV – iv – I","tag":"Кіно й ностальгія","tagClass":"tag-peach","bars":["I","IV","iv","I"],"whyItWorks":"Один із найзворушливіших прийомів гармонії: спершу ми впевнено крокуємо на **IV (фа мажор)**, а потім цей самий акорд тане в **iv (фа мінор)** — запозичення з однойменного мінору. Усередині голосів **A** плавно опускається до **Ab** і далі в **G** на тоніці.","songs":["«In My Life» — The Beatles","«Don’t Look Back in Anger» — Oasis (перехід F → Fm → C)","«Wake Me Up When September Ends» — Green Day","Золота класика балад Disney та кіномузики"]},{"id":"creep-chromatic","category":"pop","name":"Хроматичний хід («Creep»)","formula":"I – III7 – IV – iv","tag":"Класика туги","tagClass":"tag-lilac","bars":["I","III7","IV","iv"],"whyItWorks":"Прислухайся до внутрішнього голосу: **C (I)** тримає ноту **G**; несподіваний мажорний **E7 (III7)** піднімає її до **G#**; **F (IV)** веде ще вище до **A**; а **Fm (iv)** опускає до щемливої **Ab**. Ця нитка (**G → G# → A → Ab**) тримає всю магію.","songs":["«Creep» — Radiohead","«The Air That I Breathe» — The Hollies","«Get Free» — Лана Дель Рей"]},{"id":"royal-road","category":"pop","name":"«Королівська дорога» (Ōdō Shinkō)","formula":"IV – V – iii – vi","tag":"J-Pop і саундтрек аніме","tagClass":"tag-sage","bars":["IV","V","iii","vi"],"whyItWorks":"Улюблений японський зворот: музика стартує вже в русі з **IV**, розганяється через **V**, але оминає **I**, ковзаючи через **iii** у **vi**. Відмова від прямої зупинки створює безперервний окрилений політ.","songs":["«Kimi wa Rock o Kikanai» — Aimyon (J-pop, приспів)","«Never Gonna Give You Up» — Рік Естлі (приспів)","Сотні саундтреків аніме та ігор Nintendo"]},{"id":"sus4-resolve","category":"pop","name":"Затримання на домінанті (sus4)","formula":"I – IV – Vsus4 – V – I","tag":"Шляхетне затримання","tagClass":"tag-sage","bars":["I","IV","Vsus4","V","I"],"whyItWorks":"В акорді **Vsus4** велику терцію домінанти (**B** в акорді G) тимчасово замінює чиста кварта (**C**). Це прозоре, дзвінке зависання чисто опускається на півтон (**C → B**) у справжню **V**, а далі розв’язується в **I**.","songs":["«Crazy Little Thing Called Love» — Queen","«Pinball Wizard» — The Who"]},{"id":"deceptive","category":"epic","name":"Перерваний каданс","formula":"I – IV – V – vi","tag":"Емоційний поворот","tagClass":"tag-lilac","bars":["I","IV","V","vi"],"whyItWorks":"Після **I – IV – V** мозок на 100% чекає урочистого **I**. Ввідний тон справді доходить до C — але бас унизу підставляє **A** замість C (виходить **ля мінор**). Миттєвий сюрприз із мурашками!","songs":["«Hallelujah» — Леонард Коен (на словах «the minor fall, the major lift…»)","«Livin’ on a Prayer» — Bon Jovi","Кульмінації симфонічних кіносаундтреків (Ганс Циммер, Джон Вільямс)"]},{"id":"mario-cadence","category":"epic","name":"«Каданс Маріо» (Фанфара перемоги)","formula":"I – ♭VI – ♭VII – I","tag":"Відеоігрова фанфара","tagClass":"tag-peach","bars":["I","bVI","bVII","I"],"whyItWorks":"Два яскраві мажорні тризвуки з однойменного мінору — **♭VI (ля♭ мажор)** і **♭VII (сі♭ мажор)** — впевнено крокують цілими тонами вгору (**Ab → Bb → C**), даруючи чистий тріумф і завершення рівня!","songs":["«Super Mario Bros.» — фанфара завершення рівня (Nintendo)","«With a Little Help from My Friends» — The Beatles / Джо Кокер (фінал)","«P.S. I Love You» — The Beatles та стадіонні рок-коди"]},{"id":"mixolydian-rock","category":"epic","name":"Міксолідійський рок-каданс","formula":"I – ♭VII – IV – I","tag":"Роковий драйв","tagClass":"tag-sage","bars":["I","bVII","IV","I"],"whyItWorks":"Жодного книжного ввідного тону: заміна V на **♭VII (Bb у тональності C)** надає тоніці земної міксолідійської зухвалості. Від **I** легко падаєш на тон нижче до **♭VII** і могутньо повертаєшся крізь **IV**.","songs":["«Sweet Child o’ Mine» — Guns N’ Roses","«Sympathy for the Devil» — The Rolling Stones","«Hey Jude» — The Beatles (фінал)","«Royals» — Lorde"]},{"id":"andalusian","category":"epic","name":"Андалузький каданс","formula":"vi – V – IV – III7","tag":"Фламенко й драма","tagClass":"tag-peach","bars":["vi","V","IV","III7"],"whyItWorks":"Століття пристрасті в чотирьох акордах: бас невпинно спускається сходинками (**A → G → F → E**), перш ніж спалахнути вогняним мажорним домінантсептакордом **E7 (III7)**, що приковує увагу перед новим колом.","songs":["«Hit the Road Jack» — Рей Чарльз","«Smooth Criminal» — Майкл Джексон","«Sultans of Swing» — Dire Straits (куплет)"]},{"id":"jazz251","category":"jazz","name":"Джазовий зворот ii–V–I","formula":"ii – V7 – I – I","tag":"Джаз і соул","tagClass":"tag-sage","bars":["ii","V7","I","I"],"whyItWorks":"У джазі й соулі м’який мінорний II ступінь (**ii**, Dm у до мажорі) замінює IV. У русі **ii → V7 → I** бас щоразу падає на чисту квінту (D → G → C) — найпотужніший природний рух основ у гармонії.","songs":["«Sunday Morning» — Maroon 5 (майже вся пісня на ii – V7 – I!)","«Autumn Leaves» — джазовий стандарт","«Fly Me to the Moon» — Френк Сінатра"]},{"id":"jazz1625","category":"jazz","name":"Свінговий стандарт (I–vi–ii–V)","formula":"Imaj7 – vi – ii – V7 – Imaj7","tag":"Свінг і стандарти","tagClass":"tag-lilac","bars":["Imaj7","vi","ii","V7","Imaj7"],"whyItWorks":"Старший джазовий брат ду-вопу: додавання великої септими до **Imaj7 (Cmaj7)** надає дому оксамитового полиску, перед тим як **vi → ii → V7** плавно прокотиться кварто-квінтовим колом.","songs":["«I Got Rhythm» — Джордж Гершвін (Rhythm Changes)","«Blue Moon» — Річард Роджерс","«Heart and Soul» — Хоґі Кармайкл"]},{"id":"tritonesub","category":"jazz","name":"Тритонова заміна","formula":"ii – ♭II7 – I – I","tag":"Таємна зброя джазу","tagClass":"tag-peach","bars":["ii","bII7","I","I"],"whyItWorks":"Чому **Db7 (♭II7)** легко підміняє **G7 (V7)** у до мажорі? Тому що обидва септакорди містять точно той самий **тритон** напрямних звуків (**F і B/Cb**)! Водночас бас спускається бездоганною хроматичною лінією: **D → Db → C**.","songs":["«The Girl from Ipanema» — Антоніу Карлус Жобім","Фірмові кадансові кінцівки в lo-fi hip-hop, нео-соулі та госпелі"]},{"id":"blues12","category":"jazz","name":"Домінантний блюзовий каданс","formula":"I7 – IV7 – I7 – V7 – IV7 – I7","tag":"Блюз і рок-н-рол","tagClass":"tag-peach","bars":["I7","IV7","I7","V7","IV7","I7"],"whyItWorks":"Класична теорія берегла септакорд лише для V ступеня. Блюз порушив це правило й приправив кожен головний акорд (**I7, IV7, V7**) пряним тертям великої терції та малої септими — чистий характер блюзу.","songs":["«Johnny B. Goode» — Чак Беррі","«Hound Dog» — Елвіс Преслі","«Sweet Home Chicago» — Роберт Джонсон / The Blues Brothers"]}];
const CADENCES_REFERENCE_COPY_UK = {"sec1Tag":"1. Rest & Tension","sec1Chip":"Four Endings","sec1Title":"Why Chord Progressions Have a Goal","sec1Lead":"In a key, chords take on three roles: the <strong>tonic</strong> (I) rests, the <strong>subdominant</strong> (IV) leads away, the <strong>dominant</strong> (V) pushes back. The last step decides most of all how a phrase feels.","sec1Aria":"Ending","sec1Captions":{"authentic":"<strong>V → I: arrived.</strong> The leading tone of the dominant rises to the root, and the tension resolves completely.","half":"<strong>… → V: open.</strong> The phrase stops on the tension, like a sentence stopping on a colon. The resolution (dashed) only comes afterward.","deceptive":"<strong>V → vi: redirected.</strong> The ear expects I (dashed). The leading tone does resolve, but the bass moves to the root of the relative minor.","plagal":"<strong>IV → I: gently home.</strong> IV has no leading tone. That is why this ending sounds calm and solemn, known as the “Amen”."},"sec2Tag":"2. Cadence Library","sec2Chip":"{n} Progressions to Hear","sec2Title":"Famous Progressions and What Is Inside Them","sec2Lead":"Tap a progression: you hear it in C major and see where each voice goes. Wide bands are notes that stay in place.","sec2GroupAria":"Style","sec2Aria":"Chord progression","sec2Line":"Bold line:","sec2Bass":"bass","sec2Inner":"inner voice","sec2Top":"top voice","sec3Tag":"3. Loops","sec3Chip":"Same Chords, New Start","sec3Title":"The First Chord Sets the Mood","sec3Lead":"Many pop songs circle through the same four chords. Shift the start of the loop and compare.","sec3Aria":"Start of the loop","sec3Major":"Start in Major","sec3Minor":"Start in Minor","sec3MajorCaption":"<strong>Bright and open</strong>, as in “Let It Be” or “With or Without You”. The loop ends on IV instead of I, never quite settles and wants to start again.","sec3MinorCaption":"<strong>Thoughtful and yearning</strong>, as in “Zombie” or “Numb”. The same chords, but the relative minor vi sets the mood. Energy builds up again through I and V."};
const CHORDS_ENCYCLOPEDIA_UK = [{"id":"maj","family":"triad","tagClass":"tag-peach","badge":"Тризвук • Рівень 1","formula":"1 – 3 – 5","name":"Мажорний тризвук (C / Cmaj)","notesC":"C · E · G (До · Мі · Соль)","structure":"велика терція (4 ПТ) + мала терція (3 ПТ)","character":"Світлий, стійкий, відкритий і спокійний. Акустично найбільш урівноважений тризвук, бо його звуки відповідають першим обертонам (4:5:6) основного тону.","usage":"Тонічний причал і завершення майже всіх мажорних творів (Тоніка I), яскраві приспіви, гімни та народні пісні.","offsets":[0,4,7],"bassMidi":48},{"id":"min","family":"triad","tagClass":"tag-peach","badge":"Тризвук • Рівень 1","formula":"1 – ♭3 – 5","name":"Мінорний тризвук (Cm / Cmin)","notesC":"C · E♭ · G (До · Мі♭ · Соль)","structure":"мала терція (3 ПТ) + велика терція (4 ПТ)","character":"Теплий, задумливий, м’яко меланхолійний або серйозний. Пониження терції лише на один півтон повністю змінює емоційне забарвлення.","usage":"Тоніка мінорних тональностей (i) та чуттєвий паралельний ступінь (vi) у безлічі поп-балад.","offsets":[0,3,7],"bassMidi":48},{"id":"dim","family":"triad","tagClass":"tag-peach","badge":"Тризвук • Рівень 1","formula":"1 – ♭3 – ♭5","name":"Зменшений тризвук (C° / Cdim)","notesC":"C · E♭ · G♭","structure":"мала терція (3 ПТ) + мала терція (3 ПТ)","character":"Тісний, напружений, неспокійний і загадковий. Між основним тоном і ♭5 виникає гострий тритон (6 ПТ), який прагне розв’язання.","usage":"Акорд ввідного тону на VII ступені мажору (vii°) та II ступені мінору (ii°), а також драматичний прохідний акорд.","offsets":[0,3,6],"bassMidi":48},{"id":"aug","family":"triad","tagClass":"tag-peach","badge":"Тризвук • Рівень 1","formula":"1 – 3 – ♯5","name":"Збільшений тризвук (C+ / Caug)","notesC":"C · E · G♯","structure":"велика терція (4 ПТ) + велика терція (4 ПТ)","character":"Невагомий, мрійливий, сюрреалістичний і трохи таємничий. Через симетричний поділ октави на 3 рівні частини слух на мить втрачає опору.","usage":"Хроматичні висхідні лінії (напр. C → C+ → C6 → C7), балади The Beatles («Oh! Darling»), кіномузика та сцени снів.","offsets":[0,4,8],"bassMidi":48},{"id":"sus4","family":"sus","tagClass":"tag-sage","badge":"Затримання • Рівень 2","formula":"1 – 4 – 5","name":"Акорд із затриманням 4 (Csus4 / Csus)","notesC":"C · F · G","structure":"чиста кварта (5 ПТ) + велика секунда (2 ПТ)","character":"Відкритий, очікувальний і підвішений — ні мажор, ні мінор, бо терцію тимчасово замінює кварта.","usage":"Класично розв’язується вниз у велику терцію (Csus4 → C). Знаменитий у рок-рифах (The Who «Pinball Wizard»), фолку та урочистих фіналах.","offsets":[0,5,7],"bassMidi":48},{"id":"sus2","family":"sus","tagClass":"tag-sage","badge":"Затримання • Рівень 3","formula":"1 – 2 – 5","name":"Акорд із затриманням 2 (Csus2)","notesC":"C · D · G","structure":"велика секунда (2 ПТ) + чиста кварта (5 ПТ)","character":"Повітряний, широкий, прозорий і сучасний — ще відкритіший і спокійніший за sus4, залишає багато простору для вокалу.","usage":"Акустичний поп, інді, ембієнт та гітарні арпеджіо (The Police, Coldplay, Tom Petty «Free Fallin’»).","offsets":[0,2,7],"bassMidi":48},{"id":"5","family":"sus","tagClass":"tag-sage","badge":"Практична барва • Двозвук","formula":"1 – 5 (– 8)","name":"Пауер-акорд / Квінтакорд (C5)","notesC":"C · G (· C)","structure":"чиста квінта (7 ПТ), навмисно без терції","character":"Потужний, сирий, прямий і нейтральний. Без терції обертони зливаються чисто навіть за сильного гітарного перевантаження.","usage":"Фундамент року, панку й металу — одна аплікатура легко пересувається вздовж усього грифа.","offsets":[0,7,12],"bassMidi":48},{"id":"6","family":"sus","tagClass":"tag-sage","badge":"Практична барва • 4 звуки","formula":"1 – 3 – 5 – 6","name":"Мажорний секстакорд (C6)","notesC":"C · E · G · A","structure":"мажорний тризвук + велика секста (9 ПТ)","character":"Сонячний, чарівний, ностальгійний і затишний — без тертя септими. (Містить ті самі звуки, що й Am7!)","usage":"Свінг, фінали The Beatles («She Loves You»), гавайська гітара та м’яка альтернатива maj7 на тоніці.","offsets":[0,4,7,9],"bassMidi":48},{"id":"m6","family":"sus","tagClass":"tag-sage","badge":"Практична барва • 4 звуки","formula":"1 – ♭3 – 5 – 6","name":"Мінорний акорд із секстою (Cm6)","notesC":"C · E♭ · G · A (До · Мі♭ · Соль · Ля)","structure":"мінорний тризвук + велика секста (9 ПТ)","character":"Терпко-ніжний, елегантний і трохи таємничий: велика секста освітлює мінор, а між малою терцією та секстою лежить тритон. (Містить ті самі звуки, що й Aø7!)","usage":"Як мінорна субдомінанта з доданою секстою перед домінантою, як мінорна тоніка в джазі й босанові, у музиці до фільмів і детективів.","offsets":[0,3,7,9],"bassMidi":48},{"id":"add9","family":"sus","tagClass":"tag-sage","badge":"Практична барва • 4 звуки","formula":"1 – 3 – 5 – 9","name":"Акорд add9 (Cadd9)","notesC":"C · E · G · D","structure":"мажорний тризвук + велика нона (14 ПТ), без 7","character":"Сяючий, свіжий, емоційний і сучасний. На відміну від sus2 зберігає мажорну терцію; на відміну від maj9 не має джазової септими.","usage":"Один із найулюбленіших акордів поп-музики та авторів-виконавців (Oasis «Wonderwall», Green Day, акустичні балади).","offsets":[0,4,7,14],"bassMidi":48},{"id":"7","family":"seventh","tagClass":"tag-lilac","badge":"Септакорд • Рівень 2","formula":"1 – 3 – 5 – ♭7","name":"Домінантсептакорд (C7)","notesC":"C · E · G · B♭","structure":"мажорний тризвук + мала септима (10 ПТ)","character":"Енергійний, блюзовий і спрямований уперед. Між великою терцією (E) та малою септимою (B♭) звучить тритон, що магнітом тягне до тоніки (F).","usage":"Двигун західної гармонії на V ступені (V7 → I), а в блюзі — соковитий основний колір усіх трьох ступенів (I7, IV7, V7).","offsets":[0,4,7,10],"bassMidi":48},{"id":"maj7","family":"seventh","tagClass":"tag-lilac","badge":"Септакорд • Рівень 2","formula":"1 – 3 – 5 – 7","name":"Великий мажорний септакорд (Cmaj7 / CΔ7)","notesC":"C · E · G · B","structure":"мажорний тризвук + велика септима (11 ПТ)","character":"Шовковистий, мрійливий, шляхетний, теплий і летючий. Делікатне мерехтіння між великою септимою та октавою одразу додає глибини.","usage":"Босанова, нео-соул, лоу-фай, джазові балади та витончені акорди тоніки чи субдомінанти (Imaj7, IVmaj7).","offsets":[0,4,7,11],"bassMidi":48},{"id":"m7","family":"seventh","tagClass":"tag-lilac","badge":"Септакорд • Рівень 2","formula":"1 – ♭3 – 5 – ♭7","name":"Малий мінорний септакорд (Cm7 / Cmin7)","notesC":"C · E♭ · G · B♭","structure":"мінорний тризвук + мала септима (10 ПТ)","character":"Оксамитовий, розслаблений, м’який і округлий. Мала септима знімає суворість чистого мінору й робить його гнучким.","usage":"Скрізь у фанку, R&amp;B, соулі, лоу-фай та як стартовий акорд класичної джазової каденції ii7 – V7 – Imaj7.","offsets":[0,3,7,10],"bassMidi":48},{"id":"m7b5","family":"seventh","tagClass":"tag-lilac","badge":"Септакорд • Рівень 3","formula":"1 – ♭3 – ♭5 – ♭7","name":"Напівзменшений септакорд (Cm7♭5 / Cø7)","notesC":"C · E♭ · G♭ · B♭","structure":"зменшений тризвук + мала септима (10 ПТ)","character":"Гірко-солодкий, тужливий, задумливий і шляхетно темний. Менш гострий за повністю зменшений, сповнений осінньої напруги.","usage":"Ключовий II ступінь кожної мінорної каденції (iiø7 – V7 – i), знаменитий з «Autumn Leaves» і кінобалад.","offsets":[0,3,6,10],"bassMidi":48},{"id":"dim7","family":"seventh","tagClass":"tag-lilac","badge":"Септакорд • Рівень 3","formula":"1 – ♭3 – ♭5 – ♭♭7","name":"Зменшений септакорд (C°7 / Cdim7)","notesC":"C · E♭ · G♭ · B♭♭ (A)","structure":"3 малі терції підряд (3 + 3 + 3 ПТ)","character":"Вкрай драматичний і театральний — містить одразу два переплетені тритони. Повністю симетричний: будь-яка з 4 нот може бути основним тоном!","usage":"Нагнітання напруги в класиці й німому кіно, хроматичні переходи (C → C♯°7 → Dm7) та універсальний джокер для модуляцій.","offsets":[0,3,6,9],"bassMidi":48},{"id":"mMaj7","family":"seventh","tagClass":"tag-lilac","badge":"Септакорд • Рівень 3","formula":"1 – ♭3 – 5 – 7","name":"Великий мінорний септакорд (Cm(maj7))","notesC":"C · E♭ · G · B","structure":"мінорний тризвук + велика септима (11 ПТ)","character":"Загадковий, кінематографічний і напружений. У трьох верхніх звуках (E♭–G–B) ховається збільшений тризвук!","usage":"Знаменитий фінальний акорд «Джеймса Бонда» та фільмів нуар, а також хроматичні мінорні лінії («Stairway to Heaven», «My Funny Valentine»).","offsets":[0,3,7,11],"bassMidi":48},{"id":"maj9","family":"extended","tagClass":"tag-peach","badge":"Джаз і надбудови • Рівень 4","formula":"1 – 3 – 5 – 7 – 9","name":"Мажорний нонакорд (Cmaj9)","notesC":"C · E · G · B · D","structure":"акорд maj7 + велика нона (14 ПТ)","character":"Пишний, мерехтливий, легкий і розкішний. Над теплою основою C угорі ширяє цілий тризвук G-мажор (G–B–D).","usage":"Нео-соул, ф’южн, смуз-джаз, R&amp;B і сяючі фінальні акорди сучасних аранжувань.","offsets":[0,4,7,11,14],"bassMidi":48},{"id":"7b9","family":"extended","tagClass":"tag-peach","badge":"Джаз і надбудови • Рівень 4","formula":"1 – 3 – 5 – ♭7 – ♭9","name":"Домінанта 7♭9 (C7♭9)","notesC":"C · E · G · B♭ · D♭","structure":"домінантсептакорд + мала нона (13 ПТ)","character":"Палкий, драматичний, пряний і вкрай спраглий розв’язання. Над басом C розташований повний зменшений септакорд (E–G–B♭–D♭)!","usage":"Класична джазова й фламенко-домінанта перед мінорним акордом (V7♭9 → i) — непереборне тяжіння до мети.","offsets":[0,4,7,10,13],"bassMidi":48},{"id":"7s9","family":"extended","tagClass":"tag-peach","badge":"Джаз і надбудови • Рівень 4","formula":"1 – 3 – 5 – ♭7 – ♯9","name":"Домінанта 7♯9 • «Акорд Гендрікса» (C7♯9)","notesC":"C · E · G · B♭ · D♯","structure":"домінантсептакорд + збільшена нона (15 ПТ)","character":"Терпкий, фанковий, гострий і електризуючий! Звучить одночасно як мажор і мінор, бо велика терція (E) знизу зіштовхується з ♯9 (звучить як E♭) угорі.","usage":"Увічнений Джимі Гендріксом («Purple Haze»), фанк, блюз-рок, соул і сучасні джазові домінанти.","offsets":[0,4,7,10,15],"bassMidi":48}];
const CHORDS_REFERENCE_COPY_UK = {"sec1Tag":"1. Базовий принцип","sec1Chip":"Терцова будова","sec1Title":"Що таке акорд і як його побудувати?","sec1Lead":"A <strong>chord</strong> needs at least <strong>three different notes</strong>, sounding together or in quick succession (<em>arpeggio</em>). The classic recipe is to stack <strong>thirds</strong>: take a note of the scale, skip the next one, add the one after that.","sec1Captions":{"maj":"<strong>Major 3rd below, minor 3rd above.</strong> The outer notes form a perfect 5th of 7 semitones (ST): bright, clear and stable.","min":"<strong>Minor 3rd below, major 3rd above.</strong> Only the middle note sits one semitone lower than in major. The 5th stays perfect, yet the sound turns warm and reflective.","dim":"<strong>Two minor 3rds.</strong> The outer notes are only 6 semitones apart, a tritone: tight, tense and restless.","aug":"<strong>Two major 3rds.</strong> The 5th grows to 8 semitones. Both steps are the same size, so the sound floats without firm ground."},"sec1After":"One more third on top turns the triad into a <strong>seventh chord</strong> (<code>7</code>).","sec1BtnBuild":"▶ Note by Note","sec1BtnCompare":"▶ Порівняння: Мажор ↔ Мінор","lexTag":"2. Довідник акордів","lexChip":"19 типів зі звуком","lexTitle":"Усі головні типи акордів в одному місці","lexIntro":"Tap a symbol to hear the chord and see which notes it needs above <code>C</code>.","filterTriad":"Тризвуки","filterSus":"Sus і барви","filterSeventh":"Септакорди","filterExtended":"Джаз і надбудови","lblStructure":"Будова:","lblCharacter":"Характер:","lblUsage":"Практика й слуховий орієнтир:","btnBlock":"▶ Повний акорд","btnArpUp":"▶ Арпеджіо ↗","btnArpDown":"▶ Арпеджіо ↘","sec3Tag":"3. Обернення та Slash-акорди","sec3Chip":"Бас: 1 • 3 • 5 • 7","sec3Title":"Чому найнижчий звук змінює характер акорду","sec3Lead":"A chord keeps its name even when its notes trade places. How settled it feels depends on the <strong>lowest note</strong>.","sec3Captions":["<strong>Root in the bass.</strong> As stable and grounded as it gets, ideal for openings and endings.","<strong>3rd in the bass</strong> (figured bass <code>6</code>). The root has moved to the top. Lighter and more fluid, it links neighboring chords smoothly.","<strong>5th in the bass</strong> (figured bass <code>6/4</code>). Suspended and expectant, before the dominant it often sets up the final cadence.","<strong>7th in the bass</strong>, possible only with seventh chords (figured bass <code>2</code>). It pulls one step down into the 3rd of the target chord: <code>G7/F → C/E</code>."],"sec3WalkTitle":"Inversions turn the bass into a line","sec3Slash":"<strong>Reading slash chords:</strong> the chord is left of the slash, the lowest note right of it. <code>C/E</code> is an inversion. In <code>F/G</code> the bass is not part of the chord, which creates the floating pop sound <code>G9sus4</code>.","sec3BtnWalkdown":"▶ Спадний бас (C – G/B – Am – C/G – F)","sec4Tag":"4. Діатонічні акорди ступенів","sec4Chip":"Гама → Акорди","sec4Title":"Які акорди природно живуть у тональності","sec4Lead":"Stack two thirds on every degree of a scale using <em>only its own notes</em> and a fixed pattern appears. It is <strong>the same in every major key</strong>, and likewise in every natural minor key. Uppercase numerals mean major, lowercase minor, ° diminished.","sec4KeyMajor":"C major","sec4KeyMinor":"A minor (natural)","sec4Quality":{"major":"major triad,","minor":"minor triad,","dim":"diminished triad,"},"sec4Seventh":"with the 7th","sec4MajorNote":"Two steps of the scale are only a semitone wide: E–F and B–C. That is why the lower third is sometimes major, sometimes minor.","sec4MinorNote":"The same keys as C major, starting from degree vi. In minor, v is often replaced by E major or E7: its G♯ leads back to the root as the leading tone.","sec4MajorDegrees":[{"roman":"I","name":"C","sub":"Cmaj7 • Маж","cls":"is-major","seq":"48:60,64,67"},{"roman":"ii","name":"Dm","sub":"Dm7 • Мін","cls":"is-minor","seq":"50:62,65,69"},{"roman":"iii","name":"Em","sub":"Em7 • Мін","cls":"is-minor","seq":"52:64,67,71"},{"roman":"IV","name":"F","sub":"Fmaj7 • Маж","cls":"is-major","seq":"53:65,69,72"},{"roman":"V","name":"G","sub":"G7 • Маж","cls":"is-major","seq":"55:67,71,74"},{"roman":"vi","name":"Am","sub":"Am7 • Мін","cls":"is-minor","seq":"57:69,72,76"},{"roman":"vii°","name":"B°","sub":"Bm7♭5 • Зм.","cls":"is-dim","seq":"59:71,74,77"}],"sec4MinorDegrees":[{"roman":"i","name":"Am","sub":"Am7 • Мін","cls":"is-minor","seq":"45:57,60,64"},{"roman":"ii°","name":"B°","sub":"Bm7♭5 • Зм.","cls":"is-dim","seq":"47:59,62,65"},{"roman":"III","name":"C","sub":"Cmaj7 • Маж","cls":"is-major","seq":"48:60,64,67"},{"roman":"iv","name":"Dm","sub":"Dm7 • Мін","cls":"is-minor","seq":"50:62,65,69"},{"roman":"v","name":"Em","sub":"Em7 (або E7)","cls":"is-minor","seq":"52:64,67,71"},{"roman":"VI","name":"F","sub":"Fmaj7 • Маж","cls":"is-major","seq":"53:65,69,72"},{"roman":"VII","name":"G","sub":"G7 • Маж","cls":"is-major","seq":"55:67,71,74"}],"sec4BtnMajScale":"▶ Прослухати всі 7 ступенів До мажору (I → vii° → I)","sec4BtnMinScale":"▶ Прослухати всі 7 ступенів Ля мінору (i → VII → i)","sec5Tag":"5. Надбудови, Войсінги та Голосоведення","sec5Chip":"9 • 11 • 13 і Voice Leading","sec5Title":"Від базового розташування до вишуканого звучання","sec5ExtTitle":"9, 11 and 13: counting past the octave","sec5ExtText":"Keep counting past the octave (<code>8</code>) and you meet 2, 4 and 6 again as the <strong>9th</strong>, <strong>11th</strong> and <strong>13th</strong>. Up there they hardly clash with the root and add color instead.","sec5ExtLow":"low","sec5ExtHigh":"above","sec5MixTitle":"sus2, add9, 9 or maj9?","sec5MixText":"<code>sus2</code> replaces the 3rd, <code>add9</code> keeps it. With a 7th, its size decides: <code>C9</code> has the minor one, <code>Cmaj9</code> the major one. Tap a symbol to hear it.","sec5Guide":"<strong>Guide tones:</strong> the 3rd and 7th define almost the entire character of a seventh chord. Full voicings can leave out the perfect 5th, because it already rings in the overtones of the root.","sec5VoiceTitle":"Voice leading: short steps instead of leaps","sec5VoiceAria":"Voice leading","sec5VoiceJumpy":"Root positions only","sec5VoiceSmooth":"Short steps","sec5JumpyCaption":"The whole hand jumps: together the three voices travel {n} semitones.","sec5SmoothCaption":"The same chords: <strong>shared notes stay put</strong> (wide lines) and the others move to the nearest note. Together that is only {n} semitones, and the progression sounds calm and singable.","sec6Tag":"6. Шпаргалка з літерного запису","sec6Chip":"Читання символів","sec6Title":"Як упевнено читати акордові позначення","sec6Intro":"The same chord is often written in several ways. The most common ones at a glance:","sec6Rows":[{"code":"C","meaning":"Мажорний тризвук (1–3–5)"},{"code":"Cm · Cmin · C-","meaning":"Мінорний тризвук (1–♭3–5)"},{"code":"C7","meaning":"Домінантсептакорд (1–3–5–♭7)"},{"code":"Cmaj7 · CΔ · CΔ7 · CM7","meaning":"Великий мажорний септакорд (1–3–5–7)"},{"code":"Cm7 · C-7","meaning":"Малий мінорний септакорд (1–♭3–5–♭7)"},{"code":"C° · Cdim / C°7","meaning":"Зменшений тризвук / Зменшений 7"},{"code":"Cø7 · Cm7♭5","meaning":"Напівзменшений септакорд (1–♭3–♭5–♭7)"},{"code":"C+ · Caug · C(♯5)","meaning":"Збільшений тризвук (1–3–♯5)"},{"code":"Csus4 (Csus) · Csus2","meaning":"Затримання: терція замінена на 4 або 2"},{"code":"Cadd9 · C6 · C/E","meaning":"Додана 9 (без 7) · Тризвук із великою секстою · Бас E"}],"sec6Note":"<strong>Capital or lowercase M?</strong> <code>CM7</code> means <em>Major 7</em>, <code>Cm7</code> means <em>Minor 7</em>. In German and Central European charts, international <code>B</code> is usually written <code>H</code>, and <code>B♭</code> is written <code>B</code>. Choose your naming style in Settings.","sec7Tag":"7. Слуховий компас","sec7Chip":"Метод 4 кроків","sec7Title":"Як упевнено розпізнавати акорди на слух","sec7Steps":["<strong>1. Core color:</strong> Does the chord sound bright (major), warm (minor), open (sus2/sus4) or tense (diminished/augmented)?","<strong>2. Fifth:</strong> Is it sturdy (perfect), narrow (♭5: diminished, half-diminished) or stretched (♯5: augmented)?","<strong>3. Seventh:</strong> Do you hear a fine shimmer (<code>maj7</code>), a forward pull (<code>7</code>) or a soft, round sound (<code>m7</code>)?","<strong>4. Inversion:</strong> Hum the lowest note. Does it feel like solid ground (<code>1</code>), a light 3rd (<code>3</code>) or a floating 5th (<code>5</code>)?"],"sec7JumpIntervals":"До Інтервалів →","sec7JumpCadences":"До Кадансів і Гармонії →","sec7JumpCircle":"До Квінтового кола →","sec7JumpArranging":"До Аранжування →"};
const PRODUCTION_REFERENCE_COPY_UK = {"sec1Tag":"1. Карта частот","sec1Chip":"63 Hz → 12 kHz","sec1Title":"Частотний спектр: де живе кожен інструмент","sec1Lead":"Людський слух охоплює приблизно <strong>20 Гц – 20 кГц</strong>, але ми сприймаємо частоти <strong>логарифмічно по октавах</strong>: кожне подвоєння (напр. <code>125 Hz → 250 Hz → 500 Hz → 1 kHz</code>) звучить як рівний крок угору. Саме тому тренажери EQ використовують <strong>рожевий шум</strong> — він дає однакову енергію на кожну октаву. Натисніть на смугу, щоб почути EQ A/B або чистий тон:","btnEqAb":"▶ EQ A/B","btnTone":"▶ Тон","bands":[{"hz":63,"title":"63 Гц • Саб-бас","range":"20 – 80 Hz","desc":"Більше відчувається тілом, ніж чується: глибока основа бочки, 808-саб і кіношний тиск. Надлишок швидко з’їдає хедрум і гуде на малих колонках."},{"hz":125,"title":"125 Гц • Бас і Щільність","range":"80 – 180 Hz","desc":"Тепло й фізичний удар бас-гітари, корпусу бочки та низького голосу. Вирішує, чи звучить фундамент зібрано чи розмито."},{"hz":250,"title":"250 Гц • Тіло / Каламуть","range":"180 – 350 Hz","desc":"Повнота гітар, фортепіано та вокалу — але й класична <strong>зона бруду</strong>, коли тут скупчується забагато доріжок. Легке прибирання миттєво очищує мікс."},{"hz":500,"title":"500 Гц • Дерево й Картон","range":"350 – 750 Hz","desc":"Дерев’яна теплота акустичних інструментів; у надлишку мікс звучить порожньо або «як із картонної коробки»."},{"hz":1000,"title":"1 кГц • Ядро й Гнусавість","range":"750 Hz – 1.5 kHz","desc":"Центральна опора майже кожної мелодії — читається навіть на динаміку смартфона. Надлишок звучить гнусаво."},{"hz":2000,"title":"2 кГц • Присутність і Атака","range":"1.5 – 3 kHz","desc":"Розбірливість тексту, удар медіатора й клацання малого барабана. Людське вухо особливо чутливе саме тут."},{"hz":4000,"title":"4 кГц • Різкість і Близькість","range":"3 – 5.5 kHz","desc":"Приголосні, гострота гітар і відчуття близькості на передньому плані. Дозуйте обережно, щоб не втомлювати слух."},{"hz":8000,"title":"8 кГц • Блиск і Свіжість","range":"6 – 10 kHz","desc":"Сибілянти («С» біля 6–7 кГц), мерехтіння тарілок і студійний блиск акустичної гітари та вокалу."},{"hz":12000,"title":"12 кГц • Повітря (Air)","range":"10 – 16 kHz","desc":"Шовковистий відкритий «повітряний» простір над усім міксом — ніби прочинити вікно без зайвої різкості."}],"sec2Tag":"2. Як працює еквалайзер (EQ)","sec2Chip":"Фільтри • Добротність Q • Виріз vs Підйом","sec2Title":"4 форми фільтрів і правило «Спершу прибери, потім підфарбуй»","sec2Lead":"<strong>Еквалайзер</strong> — це точний регулятор гучності для окремих частотних ділянок. Знаючи чотири базові форми, ви одразу розпізнаєте будь-яку корекцію:","sec2Items":["<strong>Low-Cut (Фільтр високих частот):</strong> Відрізає все нижче заданої частоти. Головний інструмент очищення — прибирає гул і зайвий низ із вокалу, гітар, струнних і тарілок.","<strong>High-Cut (Фільтр низьких частот):</strong> Приглушує все вище межі. Пом’якшує різкі партії або відсуває фонові педи на задній план.","<strong>Дзвоноподібний фільтр (Bell) і Q-фактор:</strong> Піднімає або опускає область навколо обраної частоти. <em>Низьке Q</em> (напр. <code>0.7</code>) формує широко й музично; <em>високе Q</em> (напр. <code>4–6</code>) працює вузько й хірургічно проти окремих резонансів.","<strong>Шельф (Low / High Shelf):</strong> Плавно піднімає або опускає весь низ чи верх спектра (напр. +2 dB «повітря» від 10 кГц).","<strong>Спершу вирізай і Маскування:</strong> Якщо два інструменти борються за одну зону (напр. бочка й бас на 80–120 Гц), м’яке <em>послаблення</em> другорядної партії майже завжди звучить чистіше за нескінченне підкручування головної."],"sec2BtnLowcut":"▶ A/B: Low-Cut (380 Hz)","sec2BtnHighcut":"▶ A/B: High-Cut (1.15 kHz)","sec2BtnWideQ":"▶ A/B: Широке Q (0.75)","sec2BtnNarrowQ":"▶ A/B: Вузьке Q (4.6)","sec2BtnCutMid":"▶ A/B: Виріз середини (−11 dB на 500 Hz)","sec3Tag":"3. Стереообраз і Панорама","sec3Chip":"Ліво • Центр • Право","sec3Title":"Як створити ширину, не втративши опори","sec3Lead":"За допомогою <strong>панорами</strong> ми розставляємо інструменти між лівим краєм (<code>L 100%</code>), центром (<code>C 0%</code>) та правим краєм (<code>R 100%</code>). Найкраще слухати в навушниках або на двох колонках:","sec3LeftTitle":"Що належить у центр","sec3LeftText":"<strong>Бочка, бас, малий барабан і головний вокал</strong> утворюють міцну вісь по центру. Низькі частоти несуть багато енергії — зміщені вбік, вони порушують баланс і слабшають у моно.","sec3RightTitle":"Що можна розвести вліво й управо","sec3RightText":"<strong>Ритм-гітари, фортепіано/клавішні, бек-вокал, перкусія й підголоски</strong> відкривають простір для вокалу. Дзеркальні пари (напр. гітара ліворуч, піаніно праворуч) тримають рівновагу.","sec3Note":"<strong>Перевіряйте моносумісність:</strong> Клубні системи, Bluetooth-колонки й телефони часто зводять L+R у <em>моно</em>. Якщо надширокий ефект у моно раптом стає порожнім або тонким, виникає фазове гасіння.","sec3BtnMono":"▶ 1. Вузький моно-мікс (усе в центрі)","sec3BtnStereo":"▶ 2. Широкий стерео-мікс (Гітара Л · Піаніно П)","sec3BtnPanSweep":"▶ 3. Рух панорами (Ліво → Центр → Право)","sec4Tag":"4. Глибина сцени (Близько й Далеко)","sec4Chip":"Реверб • Ділей • Прямий звук","sec4Title":"Третій вимір: на передньому плані чи в глибині залу","sec4Lead":"Живий мікс має три осі: <strong>висоту</strong> (частоти), <strong>ширину</strong> (панораму) і <strong>глибину</strong> (спереду ↔ позаду). Мозок оцінює відстань за трьома ознаками:","sec4Steps":["<strong>1. Сухий vs Реверберація (Dry/Wet):</strong> Що більше прямого сухого сигналу, то ближчим здається музикант. Велика кількість <em>реверберації</em> миттєво відсуває звук углиб простору.","<strong>2. Яскравість (затухання верхів):</strong> Повітря поглинає високі частоти на відстані. Яскравий звук здається близьким, а трохи притемнений (high-cut) — дальшим.","<strong>3. Pre-Delay і Ділей замість зайвого ревербу:</strong> Короткий <em>pre-delay</em> (20–50 мс перед хвостом) лишає вокал попереду. Ритмічний <em>ділей</em> часто дає чистішу глибину з меншим замулюванням."],"sec4BtnDry":"▶ Близько й прямо (сухо, попереду)","sec4BtnWet":"▶ Далеко й м’яко (тихіше, багато ревербу)","sec5Tag":"5. Динаміка, Компресор і Хедрум","sec5Chip":"Threshold • Ratio • Attack • Release","sec5Title":"Приборкати гучність, не розплющуючи музику","sec5Lead":"<strong>Динаміка</strong> — різниця між найтихішими й найгучнішими моментами. <strong>Компресор</strong> діє як блискавичний автоматичний фейдер, що м’яко стримує піки, аби тихі деталі лишалися чутними:","sec5Facts":[{"title":"Threshold (Поріг)","text":"Рівень (напр. −18 dBFS), з якого компресор починає працювати. Усе тихіше проходить без змін."},{"title":"Ratio (Співвідношення)","text":"Наскільки сильно стискаються піки над порогом: <code>2:1</code> м’яко, <code>4:1</code> щільно, від <code>10:1</code> діє як лімітер."},{"title":"Attack (Атака)","text":"Швидкість спрацювання: <em>швидка</em> (1–5 мс) згладжує різкі піки; <em>повільна</em> (20–40 мс) пропускає перший удар (панч)."},{"title":"Release (Відновлення)","text":"Як швидко рівень повертається до норми — наймузикальніше в ритмі пісні."}],"sec5Headroom":"<strong>Хедрум і цифровий кліпінг (<code>0 dBFS</code>):</strong> У цифрі <code>0 dBFS</code> — жорстка стеля, вище якої виникають різкі спотворення. Залишай близько <code>6 dB</code> запасу під час зведення й підіймай фінальну гучність чистим <strong>лімітером</strong>.","sec6Tag":"6. Практика прослуховування й Захист слуху","sec6Chip":"Флетчер–Менсон і Перерви","sec6Title":"Чому помірна гучність береже вуха й покращує мікси","sec6Steps":["<strong>Пастка гучності (криві Флетчера–Менсона):</strong> На більшій гучності вухо автоматично чує більше басу й верхів. Тому «+1 dB голосніше» майже завжди здається кращим — завжди вирівнюйте рівень у A/B-тестах!","<strong>Перевірка на малій гучності:</strong> Зробіть мікс тихим, як спокійна розмова. Якщо вокал, малий барабан і мелодія лишаються чіткими, баланс правильний.","<strong>Перерви й здоров’я слуху:</strong> Через 30–45 хвилин зосередженої роботи вуха звикають до різких верхів чи надміру басу. 5 хвилин справжньої тиші оновлюють сприйняття й зберігають слух на роки."],"sec6JumpArticle":"Стаття: Основа, Гострота й Повітря →","sec6JumpPhysics":"До Фізики й Звуку →","sec6JumpArranging":"До Аранжування →"};
const MELODY_REFERENCE_COPY_UK = {"sec1Tag":"1. Крок, Стрибок і Контур","sec1Chip":"Чому мелодії запам’ятовуються","sec1Title":"Що робить мелодію незабутньою","sec1Lead":"Singable melodies keep a simple balance: many <strong>steps</strong> to the neighboring note and a few well-placed <strong>leaps</strong>. In the picture, height shows pitch and length shows duration. Leaps of a fourth or more are drawn bold.","sec1Aria":"Type of melody","sec1Options":{"steps":"Steps + One Leap","leaps":"Leaps Only"},"sec1Captions":{"steps":"<strong>Steps carry the line, the leap marks the peak.</strong> The ear follows stepwise motion like natural speech. The upward leap opens the space, then steps in the opposite direction balance it.","leaps":"<strong>Every move is a leap.</strong> The line sounds restless and is hard to remember."},"sec1ShapeTitle":"Four Classic Contours","sec1ShapeAria":"Contour","sec1ShapeOptions":{"arch":"Arch","wave":"Wave","rise":"Ascent","fall":"Descent"},"sec1ShapeCaptions":{"arch":"<strong>Arch:</strong> rises to a peak and settles calmly. The timeless classic.","wave":"<strong>Wave:</strong> moves gently up and down.","rise":"<strong>Ascent:</strong> builds energy, for example into a chorus.","fall":"<strong>Descent:</strong> sounds like a sigh and releases tension."},"sec2Tag":"2. Мотив, Варіація та Секвенція","sec2Chip":"Із 3 нот народжується пісня","sec2Title":"Повтор із маленькою зміною: секрет мелодій, які крутяться в голові","sec2Lead":"A <strong>motif</strong> is the smallest recognizable musical idea, often just 3 to 5 notes with a catchy rhythm like the <em>da-da-da-daaa</em> of Beethoven’s Fifth. Good melodies do not keep adding new ideas, they <strong>develop one</strong>.","sec2Aria":"What happens to the motif","sec2Options":{"repeat":"Repetition","sequence":"Sequence","rhythm":"New Rhythm","climax":"Climax"},"sec2Captions":{"repeat":"<strong>Exact repetition:</strong> The ear loves recognition. Hearing the motif a second time already locks it into memory.","sequence":"<strong>Sequence:</strong> The same motif moves up one scale step each time, and it works downward just as well. This creates forward drive and stays familiar.","rhythm":"<strong>Rhythmic variation:</strong> The same pitches, first dotted, then syncopated with a rest. It sounds fresh and stays related.","climax":"<strong>Climax:</strong> On the third pass the melody breaks out of the pattern and reaches its highest note."},"sec3Tag":"3. Фразування й Питання–Відповідь","sec3Chip":"Антецедент • Консеквент • Дихання","sec3Title":"Розділові знаки музики: чому паузи такі ж важливі, як і ноти","sec3Lead":"Without rests, a melody sounds like a text with no periods or commas. Usually 2 or 4 bars form a <strong>phrase</strong>. Two phrases often behave like a <strong>question (antecedent)</strong> and an <strong>answer (consequent)</strong>.","sec3BtnQuestion":"▶ Question","sec3BtnAnswer":"▶ Answer","sec3BtnPeriod":"▶ Question and Answer","sec3Question":"Question","sec3Answer":"Answer","sec3Caption":"<strong>Both begin the same way, only the ending differs.</strong> The question stays suspended on a note of the dominant (V), often Re or Ti: a half cadence. The rest lets it sink in, gives the voice air and leaves room for a short fill. The answer lands on the root over I: an authentic cadence.","sec4Tag":"4. Акордові та Напружені тони","sec4Chip":"Мелодія зустрічає гармонію","sec4Title":"Як звуки мелодії труться об акорди знизу й розв’язуються","sec4Lead":"Over every chord, the notes of the scale play different roles. The colored lanes show the notes of C major: <code>1</code>, <code>3</code> and <code>5</code>. Outlined notes do not belong to the chord.","sec4Aria":"Melody notes over C major","sec4Options":{"chord":"Chord Tones Only","passing":"Passing Tone","leaning":"Appoggiatura"},"sec4Captions":{"chord":"<strong>Chord tones are stable anchors.</strong> When the melody lands on them, especially on strong beats, it sounds clear and grounded, but also plain.","passing":"<strong>Passing and neighbor tones:</strong> D connects C and E. F only steps away briefly and returns to E. Both usually fall on weak beats.","leaning":"<strong>Appoggiatura (leaning tone):</strong> A lands right on the strong beat outside the chord and only then resolves one step down to G. That brief friction creates longing."},"sec5Tag":"5. Пісенні форми й Драматургія","sec5Chip":"Intro • Куплет • Приспів • Бридж","sec5Title":"Архітектура цілих пісень","sec5Lead":"A song joins contrasting sections into one arc. Tap a building block to see where it appears. The taller the block, the more tension, as a rough outline.","sec5Parts":[{"name":"Intro (Вступ)","role":"Відкриття й атмосфера","desc":"Знайомить із темпом, тональністю та тембром — часто головним рифом чи акордовим малюнком, ще без вокалу."},{"name":"Куплет (Verse)","role":"Історія та розвиток","desc":"Розповідає сюжет тексту й зазвичай тримається в спокійнішому, нижчому регістрі, щоб далі лишився простір для підйому."},{"name":"Пре-приспів (Pre-Chorus)","role":"Трамплін напруги","desc":"Короткий перехідний розділ (2–4 такти), що гармонічно й мелодично підіймає градус очікування перед приспівом."},{"name":"Приспів (Chorus)","role":"Кульмінація й хук","desc":"Емоційний центр пісні: найяскравіша мелодія, зазвичай вищий регістр, виразний ритм і повніше аранжування."},{"name":"Бридж (Bridge / C)","role":"Контраст і поворот","desc":"Після другого приспіву навмисно ламає звичний хід (нові акорди, новий контур), щоб фінальний приспів зазвучав із новою силою."},{"name":"Outro (Кода)","role":"Згасання й фінал","desc":"Спокійно знижує енергію, повторює головний хук або ставить несподіваний фінальний акорд."}],"sec5FormLink":"Музична форма","sec5Note":"Modern songs mostly follow the <strong>verse–chorus form</strong> shown above. Jazz standards, musicals and many Beatles songs (like “Yesterday”) use <strong>AABA form</strong>: the main theme twice, a contrasting middle section (bridge), then back.","sec5Aria":"Song section","sec5AabaTitle":"AABA: The Other Classic Form","sec6Tag":"6. Компас слуху для мелодичного диктанту","sec6Chip":"Метод 4 кроків","sec6Title":"Як упевнено запам’ятовувати й розпізнавати мелодії на тренуваннях","sec6Steps":["<strong>1. Contour first:</strong> Where does the line rise, fall or leap? Single notes come later.","<strong>2. Start and goal:</strong> After the reference cadence, on which degree (<code>Do, Mi, Sol …</code>) does the phrase begin, and where does it land?","<strong>3. Separate rhythm from pitch:</strong> Tap or speak the pattern first, then fill in the pitches.","<strong>4. Sing it silently:</strong> What you can sing back in your head is stored. Now you can check every note calmly."],"sec6JumpSolfege":"До Сольфеджіо й Щаблів →","sec6JumpIntervals":"До Інтервалів →","sec6JumpRhythm":"До Ритму й Розмірів →","sec6JumpArranging":"До Аранжування →"};
const COUNTERPOINT_REFERENCE_COPY_UK = {"sec1Tag":"1. Що таке контрапункт?","sec1Chip":"Punctus contra punctum","sec1Title":"Коли дві мелодії ведуть рівноправний діалог","sec1Lead":"<strong>Counterpoint</strong> comes from the Latin <em>punctus contra punctum</em>, “point against point” (point = note). Instead of one tune with accompaniment, <strong>two or more independent lines</strong> interweave. Each stays singable on its own, and together they form coherent harmony.","sec1Aria":"Texture","sec1Options":{"homo":"Homophony","poly":"Counterpoint"},"sec1Captions":{"homo":"<strong>One line leads (vertical thinking).</strong> The other parts sit underneath as chords. Ideal when the lyrics take center stage.","poly":"<strong>Two equal lines (horizontal thinking, polyphony).</strong> Each has its own contour and rhythm. The ear can follow one voice or both together."},"sec2Tag":"2. 4 види руху голосів","sec2Chip":"Абетка голосоведення","sec2Title":"Як два голоси можуть рухатися відносно один одного","sec2Lead":"When two voices move to the next note, there are <strong>four types of motion</strong>. They decide whether the voices fuse or stay independent. The numbers below name the interval: 3 is a third, 8 an octave.","sec2Aria":"Type of motion","sec2Options":{"contrary":"Contrary","oblique":"Oblique","parallel":"Parallel","similar":"Similar"},"sec2Captions":{"contrary":"<strong>One rises, the other falls</strong> (<em>motus contrarius</em>). The heart of counterpoint: the greatest independence and space.","oblique":"<strong>One holds, the other moves</strong> (<em>motus obliquus</em>). This brings calm and orientation and is the basis for suspensions.","parallel":"<strong>Same direction, same interval</strong> (<em>motus parallelus</em>). In thirds and sixths this sounds warm and full, in fifths and octaves the voices fuse too strongly.","similar":"<strong>Same direction, different interval</strong> (<em>motus rectus</em>), here alternating thirds and sixths. Used sparingly, it keeps the balance."},"sec3Tag":"3. Консонанс і заборона паралелей","sec3Chip":"Acoustics, Not Bureaucracy","sec3Title":"Чому в контрапункті уникають паралельних квінт і октав","sec3Lead":"The rules of counterpoint have one goal: <strong>every voice should stay clearly audible and independent.</strong> Compare two upper voices over the same lower voice.","sec3Aria":"Upper voice","sec3Options":{"fifths":"Parallel Fifths","contrary":"Contrary Motion"},"sec3Captions":{"fifths":"<strong>Always 5: the upper voice becomes a copy.</strong> The ear briefly fuses both lines into a single, hollow-sounding voice. Polyphony collapses.","contrary":"<strong>Each line keeps its own profile.</strong> One reaches its highest note while the other is at its lowest. Rhythm can separate them too: when one voice rests on a long note, the other may bloom."},"sec3OvertoneTitle":"Why Fifths Fuse","sec3OvertoneText":"Every note carries a series of overtones. The simpler the frequency ratio of two notes, the more of them coincide. Linked overtones coincide, shown in just intonation above C.","sec3Groups":{"perfect":"Perfect consonance","imperfect":"Imperfect consonance","dissonant":"Dissonance"},"sec3OvertoneLabel":"Overtones of {a} and {b}: {n} of the first {max} partials of {a} coincide with {b}","sec3OvertoneCaptions":{"perfect":"Many overtones coincide, so the notes fuse. That is why voices lose their independence when they move in parallel.","imperfect":"Only a little overlaps. Thirds and sixths sound warm and colorful while both voices stay distinct. They are the backbone of counterpoint, minor thirds and sixths included.","dissonant":"Nothing overlaps in this range. The friction brings life and forward pull. In strict style it is prepared, as a passing tone or a tied suspension, and resolves by step.","fourth":"A special case: acoustically, the fourth is a consonance. Above the lowest voice, strict style still treats it as a dissonance."},"sec4Tag":"4. 5 видів контрапункту за Фуксом","sec4Chip":"Gradus ad Parnassum (1725)","sec4Title":"Крок за кроком до вільного контрапункту","sec4Lead":"Johann Joseph Fux created a training method that Haydn, Mozart and Beethoven all studied. Over a calm given melody, the <strong>cantus firmus</strong>, the second voice becomes more agile in five levels (<em>species</em>). Circled numbers are dissonances.","sec4Species":[{"name":"1-й вид","role":"1 : 1 • Нота проти ноти","desc":"Одна консонантна нота на кожен звук cantus firmus. Тренує відчуття протилежного руху й чистих інтервалів."},{"name":"2-й вид","role":"2 : 1 • Дві проти однієї","desc":"Дві половинні на кожен базовий тон. Уперше з’являються плавний ритм і слабкі прохідні дисонанси."},{"name":"3-й вид","role":"4 : 1 • Чотири проти однієї","desc":"Чотири чверті на базовий тон. Формуються жваві мелодичні дуги з прохідними й допоміжними звуками."},{"name":"4-й вид","role":"Синкопи й затримання","desc":"Залигований консонанс переходить через тактову риску, створює коротке тертя (напр., 7–6 або 4–3) і м’яко розв’язується вниз."},{"name":"5-й вид","role":"Floridus • Квітучий","desc":"Вільно поєднує всі чотири види у виразну, гнучку контрмелодію — справжню музику!"}],"sec4Aria":"Species","sec4Hint":"Listen for the brief friction on each new bass note: 7, then 6. This <strong>suspension</strong> effect gives chills from Palestrina and Bach to film scores.","sec5Tag":"5. Імітація, Канон і Фуга","sec5Chip":"Одна ідея — багато голосів","sec5Title":"Коли голоси перегукуються й віддзеркалюють один одного","sec5Lead":"Counterpoint becomes especially dense when the voices pass on <strong>the same theme</strong>. When voice 2 picks up the motif shortly after voice 1, this is called <strong>imitation</strong>, often at the same pitch, an octave lower or a fifth higher.","sec5Aria":"Form of imitation","sec5Options":{"canon":"Canon","fugue":"Fugue"},"sec5Theme":"Theme","sec5Countersubject":"Countersubject","sec5Captions":{"canon":"<strong>Canon: the same melody, only later.</strong> The strictest form of imitation, kept up through the whole piece, as in “Frère Jacques”. In Pachelbel’s Canon, three violins form the canon over a repeating bass.","fugue":"<strong>Fugue: answer on the fifth.</strong> One voice introduces the theme (<em>dux</em>) alone. The next answers a fifth higher (<em>comes</em>) while the first spins its own countermelody (<em>countersubject</em>). Perfected by Johann Sebastian Bach."},"sec5TransformTitle":"Transforming a Theme","sec5TransformAria":"Transformation","sec5TransformOptions":{"inversion":"Inversion","retrograde":"Retrograde","augmentation":"Augmentation"},"sec5TransformCaptions":{"inversion":"<strong>Turned upside down:</strong> Every move up becomes the same move down, mirrored at the dashed line.","retrograde":"<strong>Played backwards:</strong> The last note comes first.","augmentation":"<strong>In slow motion:</strong> Every note lasts twice as long."},"sec6Tag":"6. Контрапункт сьогодні й слуховий компас","sec6Chip":"Від Баха до попу й кіно","sec6Title":"Де ти чуєш контрапункт щодня — і як його відстежувати","sec6Lead":"A <strong>walking bass</strong> in jazz, Paul McCartney’s bass lines with the Beatles, two answering guitars in rock, countermelodies in pop choruses or film music: the same principles apply everywhere.","sec6Steps":["<strong>1. Track one voice at a time:</strong> Silently sing the top line on the first listen, only the bass on the second.","<strong>2. Opening and closing:</strong> When the top line rises and the bass falls, you hear contrary motion bloom.","<strong>3. Feel suspensions:</strong> brief tension on strong beats that relaxes one step lower.","<strong>4. Use it yourself:</strong> Keep one voice calm when the melody is busy, and let it answer in the breathing gaps."],"sec6JumpMelody":"До Мелодії та Форми →","sec6JumpIntervals":"До Інтервалів →","sec6JumpChords":"До Акордів →","sec6JumpArranging":"До Аранжування →"};
const INTONATION_REFERENCE_COPY_UK = {"sec1Tag":"1. Що таке інтонація?","sec1Chip":"Центи й точність висоти","sec1Title":"Більше ніж «правильно чи неправильно» — мистецтво чистого звучання","sec1Lead":"<strong>Інтонація</strong> — це точне потрапляння у висоту звука в музичному контексті: відносно тоніки, акорду чи ансамблю, а не ізольовано. Мікровідхилення музиканти вимірюють у <strong>центах</strong>: 100 центів дорівнюють одному півтону, а 1 200 центів — октаві.","sec1LeftTitle":"Нижче (занижено, − центи)","sec1LeftText":"Звучить тьмяно, важко або «просідає». У хорі, струнних і духових це часто трапляється при ослабленні опори чи у низхідних лініях.","sec1RightTitle":"Вище (завищено, + центи)","sec1RightText":"Звучить затиснуто, напружено або різко. Часто виникає через надмірний тиск, напругу чи подачу повітря — особливо у високому регістрі та на форте.","sec1BtnFlat":"▶ Нижче (−25 ct)","sec1BtnClean":"▶ Чисто (0 ct)","sec1BtnSharp":"▶ Вище (+25 ct)","sec2Tag":"2. Слухаємо биття","sec2Chip":"Акустичний компас","sec2Title":"Чому вухо відчуває неточність як «коливання»","sec2Lead":"Коли два звуки трохи розстроєні один відносно одного, їхні хвилі почергово підсилюються і гасять одна одну — виникає ритмічна пульсація, яку називають <strong>биттям</strong>. Чим більше відхилення, тим швидше мерехтіння. Коли звук стає на чисте місце, хвилі сповільнюються і зникають у спокійному резонансі. Швидкість залежить і від висоти: на A4 (440 Гц) 30 центів дають близько 8 биттів за секунду, 10 центів – близько 2,5, а октавою нижче – удвічі менше.","sec2Facts":[{"name":"±30–35 ct (помітно)","desc":"Швидке, неспокійне мерехтіння — легко розпізнати й ідеально для початку."},{"name":"±15–20 ct (середньо)","desc":"Чітка пульсація, схожа на м’яке тремоло поверх звучання."},{"name":"±5–10 ct (тонко)","desc":"Повільне, плавне коливання — зона точності для хору, оркестру й студії."},{"name":"0 ct (влучно)","desc":"Спокійне сяйво й відкритий резонанс — звук «стає на місце»."}],"sec2BtnFast":"▶ Швидке биття (+30 ct)","sec2BtnSlow":"▶ Повільне коливання (+10 ct)","sec2BtnLocked":"▶ Чисто на місці (0 ct)","sec3Tag":"3. Чистий стрій vs. рівномірна темперація","sec3Chip":"Чому 5 : 4 «клацає»","sec3Title":"В акорді «чисто» звучить інакше, ніж на фортепіано","sec3Lead":"Фортепіано використовує <strong>рівномірно темперований стрій</strong> (кожний півтон рівно 100 центів), щоб усі 24 тональності звучали однаково. Голоси, струнні й духові можуть гнучко підлаштовувати кожен звук і будують акорди в <strong>чистому строї</strong>, де обертони збігаються без биття:","sec3Ratios":[{"name":"Октава (2 : 1)","offset":"0 ct","desc":"Однакова в обох системах — абсолютно спокійна, відкрита й без тертя."},{"name":"Чиста квінта (3 : 2)","offset":"+2 ct","desc":"Лише на 2 центи ширша, ніж на фортепіано — міцний хребет ансамблю."},{"name":"Велика терція (5 : 4)","offset":"−14 ct","desc":"Відчутно нижча, ніж на фортепіано! У мажорному акорді саме це дає тепле, прозоре злиття."},{"name":"Мала терція (6 : 5)","offset":"+16 ct","desc":"Відчутно вища, ніж на фортепіано — дарує мінорним акордам ясний спокій замість глухої напруги."}],"sec3Note":"<strong>Важливо для тренування:</strong> У Тренажері інтонації «чистим» вважається саме <em>чистий стрій</em> відносно бурдону або акорду — так, як інтонують хори, струнні й духові на практиці.","sec3BtnThirdEt":"▶ Велика терція темперована (+14 ct)","sec3BtnThirdJust":"▶ Велика терція чиста (5 : 4)","sec3BtnChordCompare":"▶ Мажорний акорд: темперований → чистий","sec4Tag":"4. Інтонація у співзвуччі","sec4Chip":"Гармонія і мелодія","sec4Title":"Одна й та сама нота потребує різного підлаштування залежно від ролі","sec4Lead":"Добра інтонація ніколи не є жорсткою — музиканти постійно балансують між <strong>вертикальним</strong> (акордовим) і <strong>горизонтальним</strong> (мелодичним) слухом:","sec4Items":["<strong>Акордові терції (вертикально):</strong> У витриманих мажорних акордах злегка розслабляй велику терцію (−14 ct), а в мінорних м’яко піднімай малу (+16 ct), доки не зникне биття.","<strong>Ввідні тони (горизонтально):</strong> У мелодії ввідний тон (наприклад, Сі перед До) часто тяжіє трохи вгору до цільового звука — це підсилює мелодичну напругу.","<strong>Тоніка й квінта як якорі:</strong> Бас і квінта тримають фундамент. Коли вони стабільні, терції й сексти знаходять своє місце майже самі.","<strong>Гучність і регістр:</strong> На крещендо або у високих нотах голоси й інструменти легко завищують — залишайся вільним і слухай униз, до басу."],"sec4BtnChordSharp":"▶ Мажорний акорд: терція завищена (+18 ct від чистої)","sec4BtnChordJust":"▶ Мажорний акорд: чистий стрій","sec4BtnMinorJust":"▶ Мінорний акорд: чистий стрій","sec5Tag":"5. Типові пастки на практиці","sec5Chip":"Голос, струнні, духові","sec5Title":"На що особливо звертають увагу різні інструменти","sec5Lead":"Кожен інструмент має власні інтонаційні звички — знаючи їх, можна миттєво виправляти висоту на слух:","sec5Tips":[{"name":"Голос і хор","desc":"Низхідні лінії та довгі ноти часто сповзають донизу; натомість велику терцію у фінальному акорді краще тримати вільною й не тиснути вгору."},{"name":"Струнні (скрипка, віолончель …)","desc":"Використовуй відкриті струни як чисті квінти-орієнтири й при зміні позиції спершу почуй цільовий звук внутрішньо, а тоді став палець."},{"name":"Духові (дерев’яні й мідні)","desc":"Амбушюр, повітряний стовп і температура зміщують окремі ноти — заняття з бурдоном формують автоматичну корекцію."},{"name":"Гітара й лади","desc":"Надмірний натиск або зміщення струни вбік завищують ноту; притискай струну прямо біля поріжка легким рухом."}],"sec6Tag":"6. Компас для тренування тонкого слуху","sec6Chip":"Стратегія занять","sec6Title":"4 кроки до впевненої інтонації","sec6Lead":"Точна інтонація — не вроджений дар, а натренована звичка: кілька хвилин щодня над спокійним опорним тоном помітно загострюють слух:","sec6Steps":["<strong>1. Спочатку відчуй фундамент:</strong> Дай бурдону чи акорду мить розкритися, перш ніж оцінювати — шукай спокійне «злиття», а не окрему висоту.","<strong>2. Тихо підспівай:</strong> Якщо сумніваєшся, промугикай спочатку опорний звук, а потім цільовий — тіло часто одразу підкаже, куди звук проситься.","<strong>3. Навушники й помірна гучність:</strong> Особливо в межах ±5–15 центів тонке биття в навушниках чути значно виразніше, ніж із динаміка телефону.","<strong>4. Поєднуй Бурдон і Тренажер:</strong> Грай або співай повільні гами з інструментом <em>Бурдон і еталонний тон</em>, а потім відточуй слух від рівня 1 до 5 у <em>Тренажері інтонації</em>."],"sec6JumpIntervals":"До Інтервалів →","sec6JumpVocals":"До Голосу і співу →","sec6JumpPhysics":"До Фізики й звуку →","sec6JumpTemperament":"Стаття: Стрій і кома →"};
const TABLATURE_REFERENCE_COPY_UK = {"sec1Tag":"1. Шість ліній, шість струн","sec1Chip":"Висока струна вгорі","sec1Title":"Зображення грифа","sec1Lead":"<strong>Табулатура</strong>, скорочено <strong>таб</strong>, показує, де притискати струни на гітарі. Кожна лінія — це струна: угорі тонка, висока <strong>струна e</strong>, унизу товста, низька <strong>струна E</strong>.","sec1Memory":"<strong>Як запам’ятати:</strong> Поклади гітару на коліна струнами до стелі. З твого боку висока струна e тепер найдалі, тобто вгорі, точно як у табулатурі.","sec1FigTitle":"Акорд До мажор: спершу по одному звуку, потім разом","sec1FigText":"Зліва направо: струна A на 3-му ладу, струна D на 2-му ладу, відкрита струна G, струна {h} на 1-му ладу, відкрита висока струна e. Праворуч усі п’ять звучать одночасно.","sec1BtnSeq":"По черзі","sec1BtnAll":"Разом","sec1Points":["Літери ліворуч — це назви струн: E — Мі, A — Ля, D — Ре, G — Соль, B або H — Сі. У багатьох табулатурах їх немає.","«TAB» на початку означає лише одне: це табулатура, а не нотний стан."],"sec2Tag":"2. Як читати цифри","sec2Chip":"Лад, а не палець","sec2Title":"Кожна цифра — це лад","sec2Lead":"Цифра показує, на якому <strong>ладу</strong> притиснути струну. Лади — це проміжки між металевими поріжками на грифі. Їх рахують від головки гітари.","sec2Points":["<strong>3</strong> означає: притиснути на 3-му ладу. Яким пальцем, не вказано.","<strong>0</strong> означає відкриту струну: щипнути, не притискаючи.","<strong>x</strong> означає приглушену струну: ти лише торкаєшся її, і чути клацання.","<strong>Поруч</strong> означає по черзі, зліва направо. <strong>Одна над одною</strong> означає одночасно.","Якщо на лінії немає цифри, цю струну не грають."],"sec2FigTitle":"Короткий риф, щоб стежити","sec2FigText":"Він починається так: двічі відкрита струна A, струна A на 3-му ладу, відкрита струна D. Наприкінці дві струни звучать одночасно. Позначка показує, де ти зараз.","sec2Btn":"Слухати риф","sec3Tag":"3. Табулатура, схема чи ноти?","sec3Chip":"Три способи запису","sec3Title":"Тричі той самий акорд Ля мінор","sec3Lead":"Табулатура й ноти тут показують акорд звук за звуком. Схема показує його одразу цілим.","sec3Btn":"Слухати","sec3TabTitle":"Табулатура","sec3TabText":"<strong>Показує</strong> струну, лад і порядок. <strong>Бракує</strong> назв звуків і часто ритму.","sec3GripTitle":"Схема акорду","sec3GripLabel":"Схема Ля мінору, від низької струни E: не грати, відкрита, 2-й лад, 2-й лад, 1-й лад, відкрита","sec3GripText":"<strong>Показує</strong> весь акорд на грифі. Струни йдуть вертикально, низька струна E ліворуч, x означає не грати. <strong>Бракує</strong> порядку й ритму.","sec3NotesTitle":"Ноти","sec3NotesText":"<strong>Показують</strong> висоту й тривалість для будь-якого інструмента. <strong>Бракує</strong> вказівки, на якій струні грати звук.","sec3Tool":"На грифі кожен акорд можна побачити і як табулатуру. Торкнися там «Табулатура».","sec4Tag":"4. Ритм у табулатурі","sec4Chip":"Іноді є, іноді ні","sec4Title":"Ті самі цифри, інший ритм","sec4Lead":"Цифри кажуть, що грати, але не як довго це звучить. Для цього є три рішення:","sec4Points":["<strong>Без ритму:</strong> Так виглядає багато табулатур в інтернеті. Відстань між цифрами — щонайбільше підказка.","<strong>Штилі в табулатурі:</strong> Риски та ребра стоять біля цифр або під лініями.","<strong>Ноти зверху:</strong> Нотний стан показує ритм, табулатура — де притискати."],"sec4LegendTitle":"Так пише Lauscher","sec4LegendText":"Зліва направо: <strong>чвертна</strong> зі штилем, дві <strong>восьмі</strong> з ребром, <strong>половинна</strong> з колом і штилем, <strong>ціла</strong> з колом без штиля. Сталого правила немає, в інших збірках пишуть інакше.","sec4ATitle":"Ритм A","sec4AText":"Дві чвертні, дві восьмі, одна чвертна.","sec4ABtn":"Слухати ритм A","sec4BTitle":"Ритм B","sec4BText":"Чотири восьмі, потім половинна.","sec4BBtn":"Слухати ритм B","sec4Tip":"<strong>Порада:</strong> Спершу слухай, потім грай. Коли звучання вже у вусі, табулатурі лишається тільки показати, де його знайти.","sec4Article":"Стаття: Чи правильна ця табулатура? →","sec5Tag":"5. Знаки виконання","sec5Chip":"У друці та в інтернеті","sec5Title":"Як зіграти звук","sec5Lead":"Знаки біля цифр показують прийом гри. На малюнку — друкований знак, а поруч із назвою — запис в інтернет-табулатурах.","sec5Hammer":"Щипни лише перший звук. Для другого вдар пальцем по струні на грифі.","sec5Pull":"Щипни лише перший звук. Потім зірви палець, і зазвучить нижчий.","sec5Slide":"Палець ковзає струною до наступної цифри, вгору або вниз.","sec5Bend":"Відтягни струну вбік, доки звук не стане вищим. ½ означає: на півтон вище.","sec5Vibrato":"Палець на грифі злегка рухає струну, і звук коливається.","sec5Palm":"Ребро долоні злегка лежить на струнах біля підставки. Звук короткий і глухий.","sec5MuteName":"Приглушений звук","sec5Mute":"Рука на грифі лише торкається струни. Чути клацання без чіткого звуку.","sec5Note":"Табулатури в інтернеті не мають єдиного стандарту. На початку або в кінці часто є пояснення знаків.","sec6Tag":"6. Стрій і каподастр","sec6Chip":"Зазвичай на початку","sec6Title":"Спершу настрой, потім грай","sec6Lead":"Якщо нічого не вказано, діє <strong>стандартний стрій</strong>, від низької до високої: E A D G {h} e. Інший стрій або каподастр зазвичай вказано на початку табулатури.","sec6FigTitle":"Drop D","sec6FigText":"Низьку струну E опускають на цілий тон, до D (Ре). Так потужні акорди на трьох низьких струнах можна грати одним пальцем.","sec6Points":["<strong>З каподастром</strong> лади рахують від нього: 0 — це струна, що починається біля каподастра, 2 — другий лад після нього.","Якщо каподастр на 2-му ладу, все звучить на два півтони вище. Цифри лишаються ті самі."],"sec7Tag":"7. Бас та інші інструменти","sec7Chip":"Лінії = струни","sec7Title":"Чотири струни, чотири лінії","sec7Lead":"Табулатури є для багатьох щипкових інструментів, зазвичай одна лінія на струну. Для <strong>баса</strong> їх чотири: угорі висока струна G, унизу низька струна E.","sec7FigTitle":"Басова лінія в До мажорі","sec7FigText":"На телефоні низькі звуки краще чути в навушниках.","sec7Btn":"Слухати басову лінію","sec7Points":["<strong>Укулеле:</strong> теж чотири лінії, знизу G C E A. Зазвичай G настроюють високо, тоді найнижча лінія не є найнижчою струною.","<strong>На октаву нижче:</strong> Гітара й бас звучать на октаву нижче, ніж записано в нотах. Для табулатури це неважливо, бо вона показує, де притискати."],"linkTitle":"Табулатури для гітари та баса","linkText":"Крім нот, є табулатура: лінії — це струни, а цифри — лади.","linkBtn":"Знання: табулатура →"};
const SOLFEGE_STEPS_UK = [{"syllable":"Do","degree":"I ступінь (основний тон тоніки)","semitones":0,"resolvePath":[0],"resolveDesc":"Вже вдома у тоніці (Do повторюється для підтвердження спокою)","color":"sage","character":"Монолітна опора, спокій, прибуття додому","desc":"Усі інші ступені ладу черпають свою напругу виключно зі зв’язку з Do. Коли мелодія приходить у Do, вухо видихає з полегшенням."},{"syllable":"Re","degree":"II ступінь (супертоніка)","semitones":2,"resolvePath":[2,0],"resolveDesc":"Розв’язується вниз до тоніки: Re → Do","color":"peach","character":"Легка невагомість, запитання, крок уперед","desc":"Re м’яко зависає між Do та Mi. Зупинка фрази на Re звучить відкрито й питально — звук природно прагне зійти на сходинку вниз у Do."},{"syllable":"Mi","degree":"III ступінь (медіанта / велика терція)","semitones":4,"resolvePath":[4,2,0],"resolveDesc":"Спокійно спускається гамою вниз: Mi → Re → Do","color":"sage","character":"Тепла, промениста, лагідна, світло-стійка","desc":"Mi дарує всьому ладу мажорну ясність. Повертаючись додому, вона спокійно йде через Re до тоніки Do."},{"syllable":"Fa","degree":"IV ступінь (субдомінанта)","semitones":5,"resolvePath":[5,4,2,0],"resolveDesc":"Тяжіє сходинкою вниз до тоніки: Fa → Mi → Re → Do","color":"peach","character":"Вагома, серйозна, спрямована донизу","desc":"Fa стоїть усього на один півтон вище від Mi! Ця тісна півтонова відстань створює виразне тяжіння вниз: спочатку Fa впадає в Mi, а далі через Re сходить до Do."},{"syllable":"Sol","degree":"V ступінь (домінанта)","semitones":7,"resolvePath":[7,9,11,12],"resolveDesc":"Піднімається вгору до верхньої тоніки: Sol → La → Ti → Do","color":"sage","character":"Сяюча, відкрита, сильна, друга опора ладу","desc":"Починаючи з Sol, верхня половина октави прагне піднятися до високого Do (Sol → La → Ti → Do)."},{"syllable":"La","degree":"VI ступінь (субмедіанта / паралельний мінор)","semitones":9,"resolvePath":[9,11,12],"resolveDesc":"Веде вгору до верхньої тоніки: La → Ti → Do","color":"lilac","character":"Лірична, ніжна, з легким смутком","desc":"La також є тонікою паралельного мінору. У мажорному функціональному ладі La піднімається крізь ввідний тон Ti у світлу верхню Do."},{"syllable":"Ti","degree":"VII ступінь (ввідний тон)","semitones":11,"resolvePath":[11,12],"resolveDesc":"Пряме тяжіння ввідного тону вгору: Ti → Do","color":"peach","character":"Магнітна, нестримна, гостро рветься вгору","desc":"Ti стоїть усього на півтон нижче за верхню Do. Жоден інший звук ладу не прагне розв’язання так пристрасно, як Ti → Do!"}];
const SOLFEGE_STEPS_MINOR_UK = [{"syllable":"Do","degree":"1-й ступінь (тоніка)","semitones":0,"resolvePath":[0],"resolveDesc":"Уже спочиває на мінорній тоніці (Do повторюється для підтвердження)","color":"sage","character":"Серйозний дім, темна точка спокою","desc":"І в мінорі Do лишається тонікою, до якої все повертається. Мінорний акорд Do – Me – Sol забарвлює цей дім темніше й серйозніше, ніж у мажорі."},{"syllable":"Re","degree":"2-й ступінь (супертоніка)","semitones":2,"resolvePath":[2,0],"resolveDesc":"Розв’язання вниз до тоніки: Re → Do","color":"peach","character":"Неспокійний, шукаючий, мов зітхання","desc":"Re лежить на цілий тон вище за Do. Оскільки одразу над ним іде нижчий Me, у мінорі Re звучить тісніше й неспокійніше – він опускається назад до Do."},{"syllable":"Me","degree":"♭3-й ступінь (мала терція)","semitones":3,"resolvePath":[3,2,0],"resolveDesc":"Спускається гамою: Me → Re → Do","color":"lilac","character":"Меланхолійний, тепло-темний, задумливий","desc":"Me — це мала терція, що робить тональність мінорною, рівно на півтон нижче за Mi у мажорі. Цей один звук забарвлює все звучання сумом чи задумою."},{"syllable":"Fa","degree":"4-й ступінь (субдомінанта)","semitones":5,"resolvePath":[5,3,2,0],"resolveDesc":"Розв’язання вниз до тоніки: Fa → Me → Re → Do","color":"peach","character":"Важкий, жалібний, тягне вниз","desc":"У мінорі Fa лежить на цілий тон вище за Me. Він несе мінорну субдомінанту (iv) і спускається через Me та Re назад до Do."},{"syllable":"Sol","degree":"5-й ступінь (домінанта)","semitones":7,"resolvePath":[7,8,10,12],"resolveDesc":"Підіймається до верхньої тоніки: Sol → Le → Te → Do","color":"sage","character":"Стабільний, відкритий, друга опора","desc":"Квінта однакова в мажорі й мінорі. Від Sol лінія підіймається верхньою половиною мінорної гами до високого Do."},{"syllable":"Le","degree":"♭6-й ступінь (мала секста)","semitones":8,"resolvePath":[8,10,12],"resolveDesc":"Підіймається до верхньої тоніки: Le → Te → Do","color":"lilac","character":"Тужливий, болісний, драматичний","desc":"Le лежить лише на півтон вище за Sol, тож сильно тягне назад униз (Le → Sol) — типово для жалібних мінорних мелодій. Тут ти чуєш шлях угору через Te до високого Do."},{"syllable":"Te","degree":"♭7-й ступінь (мала септима)","semitones":10,"resolvePath":[10,12],"resolveDesc":"Розв’язання вгору до верхньої тоніки: Te → Do","color":"peach","character":"М’який, модальний, без тиску ввідного тону","desc":"Te лежить на цілий тон нижче за верхнє Do, тому тягне значно слабше, ніж Ti у мажорі. Для сильного завершення гармонічний мінор знову підвищує цей ступінь до Ti — його чути в мажорному акорді V каденції."}];
const KNOWLEDGE_ARTICLES_UK = [{"id":"art-why-ear-training","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 8.5a6 6 0 1 1 11.4 2.5c-.6 1.3-1.4 1.9-1.9 3.1-.4 1-.5 2.4-1.7 3.2A2.5 2.5 0 0 1 10 15\"/><path d=\"M10.5 8.5a2.2 2.2 0 0 1 4 1.2c0 .9-.6 1.4-1 2.2\"/><path d=\"M19.5 6.5a8 8 0 0 1 0 7\"/></svg>","badgeClass":"badge-sage","title":"Навіщо розвивати музичний слух?","subtitle":"Що відкриває натренований слух, кому це корисно й з чого почати","tag":"Основи й мотивація","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Навіщо розвивати слух?</span>
        <h2>Міст між уявою в голові та реальною музикою</h2>
        <p class="article-lead">
          Тобі напевно знайоме це відчуття: у голові крутиться мелодія або грає улюблена пісня, а на інструменті доводиться навпомацки шукати правильні ноти. <strong>Розвиток слуху</strong> з’єднує обидва світи так, що гармонія, стрибки й ґрув стають миттєво зрозумілими на слух.
        </p>

        <h3>Що саме дають заняття слухом?</h3>
        <ul class="article-steps-list">
          <li><strong>Швидше підбирати мелодії та пісні на слух:</strong> Замість гадання нота за нотою ти одразу впізнаєш стрибки (<em>«Оце ж чиста квінта вгору!»</em>) та знайомі звороти (<em>«Та це I–V–vi–IV!»</em>).</li>
          <li><strong>Вільніше грати, імпровізувати й писати музику:</strong> Коли знаєш на дотик, як звучать субдомінанта, ввідний тон чи синкопа, джеми, сонграйтинг і робота в DAW ідуть просто за твоїми ідеями.</li>
          <li><strong>Чистіша інтонація та точніша гра в ансамблі:</strong> Ти швидше помічаєш, чи точно звучить унісон або інтервал, як зливаються голоси й де тримається ґрув у гурті.</li>
          <li><strong>Чути ноти й акорди у думках без інструмента:</strong> Цифровки й партитури перестають бути просто чорнилом на папері — ти чуєш розвиток музики ще до натискання клавіші.</li>
        </ul>

        <h3>Кому підходять такі тренування?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Початківцям і допитливим слухачам (від 8 років)</h5>
            <p>Не потрібні роки академічного сольфеджіо чи швидке читання з листа. Ти навчаєшся через уважне слухання й пряме порівняння, будуючи живу музичну інтуїцію з першого дня.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Інструменталістам і вокалістам</h5>
            <p>Ідеально, якщо ти граєш на гітарі, фортепіано, духових чи співаєш і хочеш менше залежати від табулатур і нот та впевненіше тримати партію в хорі й гурті.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Сонграйтерам, бітмейкерам і продюсерам</h5>
            <p>Загострює слух у DAW для швидкого розпізнавання акордових петель, басового руху, ударного ґруву й частотного балансу між бочкою, малим і перкусією.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Просунутим музикантам і підготовці до іспитів</h5>
            <p>Просувайся до тритонових замін, усіх хроматичних інтервалів, складних розмірів, точних смуг еквалайзера на рожевому шумі й модуляцій у сольфеджіо.</p>
          </div>
        </div>

        <h3>Найбільший міф: чи потрібен «абсолютний слух»?</h3>
        <p>
          <strong>Зовсім ні!</strong> Абсолютний слух (уміння назвати випадковий звук без опори) — велика рідкість і майже не потрібен у повсякденній музиці. Майже вся жива музика тримається на <strong>відносному (функціональному) слусі</strong> — на тому, як звуки й акорди поводяться <em>у зв’язку одне з одним</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Миттєвий доказ: твоє вухо вже чує контекст</h4>
          <p>Незалежно від того, до мажор це чи фа мажор, щойно задано тональність, слух природно відчуває напругу домінанти (<strong>V</strong>) і полегшення повернення в тоніку (<strong>I</strong>):</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Послухати автентичний каданс (I – IV – V7 – I)</button>
        </div>

        <h3>Як стабільно прогресувати (правило 10 хвилин)</h3>
        <ul class="article-steps-list">
          <li><strong>Коротко й регулярно:</strong> 5–10 зосереджених хвилин 4 рази на тиждень приносять набагато більше користі, ніж двогодинний недільний марафон.</li>
          <li><strong>Підключай голос і тіло:</strong> Тихо підспівуй цільовий тон, відстукуй пульс ногою й після помилки порівнюй <strong>Твій вибір</strong> і <strong>Шукане</strong>.</li>
          <li><strong>Цікавість важливіша за тиск:</strong> Кожна помилка тренує слух не гірше за влучне вгадування — саме порівняння поруч переналаштовує сприйняття.</li>
        </ul>
      </div>
    `},{"id":"art-talking-about-music","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z\"/><path d=\"M9.5 10v3\"/><path d=\"M12.5 8.5v6\"/><path d=\"M15.5 10.5v2\"/></svg>","badgeClass":"badge-peach","title":"Як говорити про музику?","subtitle":"Як просто ділитися почуттями, образами та враженнями — без жодної нотної теорії","tag":"Слухання і діалог","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Сприйняття і вираження</span>
        <h2>Розповідати про музику без нот, акордів і термінів</h2>
        <p class="article-lead">
          Композиція глибоко тебе чіпляє, тримає в напрузі чи малює яскравий образ — але варто комусь запитати: <em>«Ну як тобі?»</em>, і з уст виривається лише безпорадне <em>«Нормально»</em> або <em>«Якось не зайшло»</em>. Чому описувати музичне переживання словами так непросто — і як навчитися робити це легко?
        </p>

        <p>
          Багато хто мовчить, бо вважає, ніби для розмови треба знати назви тональностей, акорди чи склад оркестру. Зовсім ні. У дружній розмові, на уроці чи репетиції добрий діалог майже ніколи не потребує технічного <strong>«чому»</strong>. Важливе живе <strong>«що»</strong>: що долинає до твого вуха? Що змінюється в тілі й настрої? Як рухається звучання від початку до фіналу?
        </p>

        <div class="k-song-ref">
          <strong>Варто пам’ятати:</strong> Навіть досвідчені диригенти, кінокомпозитори, звукорежисери й хормейстери щодня говорять <em>чуттєвими образами та фізичними метафорами</em>. Фраза <em>«Вступ звучить як густий ранковий туман, а в середині наче раптом відчиняється вікно»</em> каже набагато більше за суху таблицю термінів.
        </div>

        <h3>1. Золотий перехід: від оцінки до спостереження</h3>
        <p>
          Різкі ярлики на кшталт <em>«нудно»</em>, <em>«дивно»</em> чи <em>«геніально»</em> обривають розмову, бо співрозмовник так і не розуміє, що саме ти почув. А от опис <strong>власного сприйняття</strong> миттєво відчиняє двері діалогу. Працює простий трикроковий місток:
        </p>
        <ul class="article-steps-list">
          <li><strong>Де саме у творі?</strong> Прив’яжи враження до моменту в часі: <em>«На самому початку»</em>, <em>«Коли в середині все наростає»</em>, <em>«Перед самим фіналом»</em> або <em>«На тому різкому зламі»</em>.</li>
          <li><strong>Що відбувається зі мною?</strong> Говори від першої особи й м’яко: <em>«Мені здається…»</em>, <em>«Я одразу відчуваю…»</em>, <em>«Ось тут виникає тяжіння…»</em></li>
          <li><strong>Який повсякденний образ пасує?</strong> Позичай звичні слова з простору, світла, дотику чи руху: <em>«тісно»</em>, <em>«тепло»</em>, <em>«поквапливо»</em>, <em>«наче нарешті видихнув»</em>.</li>
        </ul>

        <h3>2. Шість простих вимірів слухання</h3>
        <p>
          Тобі не потрібен товстий словник. Майже все, що ти переживаєш під час слухання, впевнено лягає у шість зрозумілих кожному площин:
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>A. Настрій і відтінки почуттів</h5>
            <p>Копни трохи глибше за «весело / сумно»: чи звучить це <em>затишно, щемливо, тужливо, гордо, грайливо, тривожно, крихко, врочисто, іронічно, спокійно, примирливо</em> чи <em>гірко-солодко</em>? Складні поєднання звучать найточніше: <em>«Нагорі світло, але внизу відчутна втома»</em>.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>B. Простір, близькість і щільність</h5>
            <p>Наскільки насичено чи просторо відчувається момент? Допоможуть контрасти: <em>тісно, важко, густо, натовп</em> проти <em>широко, повітряно, прозоро, крихко, розріджено</em> — або <em>пошепки біля самого вуха</em> проти <em>відлуння десь далеко у великій залі</em>.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>C. Барва, температура і фактура</h5>
            <p>Уяви, що звук можна побачити чи торкнутися рукою: він <em>теплий, золотистий, оксамитовий, матовий, землистий, димчастий, м’який</em> — чи <em>прохолодний, скляний, сріблястий, сліпучий, колючий, зернистий, металевий</em>? Вага теж допомагає: <em>важкий як камінь</em> чи <em>невагомий як пір’їнка</em>.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>D. Рух, енергія та порив</h5>
            <p>Прислухайся, як реагує тіло: <em>мчить уперед, підстрибує, тягнеться, спотикається, гойдається, кружляє, задихається, розслаблено пливе, вагається</em>. Запитай себе: <em>музика підштовхує вперед, лагідно заколисує чи зупиняє час?</em></p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>E. Драматургія, напруга й подих</h5>
            <p>Кожен трек розповідає історію: <em>накопичення сил, очікування, точка зламу, несподівана розрядка, відступ, тривале відлуння, відкрите питання, повернення додому</em>. Фрази <em>«Тут перехоплює подих»</em> чи <em>«Тут нарешті спадає вантаж»</em> завжди зрозумілі миттєво.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>F. Взаємодія голосів</h5>
            <p>Навіть не називаючи інструментів, легко описати ролі: <em>«Один голос виходить уперед і веде розмову, а решта стелять м’яку подушку»</em>, <em>«наче перекидаються м’ячем»</em>, <em>«рухаються суцільною стіною»</em> чи <em>«перебивають одне одного»</em>.</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Звукова перевірка: почуй контрастні слова наживо</h4>
          <p>Забудь про теорію на десять секунд — просто поміть, яке <strong>життєве відчуття</strong> одразу спадає на думку в кожній парі:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-dense">▶ Тісно й густо</button>
            <button class="btn-tool" data-play-custom="talk-open">▶ Широко й повітряно</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-warm">▶ Тепло й м’яко</button>
            <button class="btn-tool" data-play-custom="talk-sharp">▶ Яскраво й загострено</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-drive">▶ Пружно вперед</button>
            <button class="btn-tool" data-play-custom="talk-float">▶ Невагомо й спокійно</button>
          </div>
        </div>

        <h3>3. Що допомагає розмові — а що її блокує</h3>
        <p>
          Деякі звички непомітно гальмують музичний діалог або створюють непорозуміння — особливо між слухачами з різним досвідом.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Глухий кут і ярлики</h5>
            <p><strong>Порожні оцінки:</strong> «Гарно / погано / дешево / професійно / немузично». Вони ставлять штамп, не пояснюючи, що саме ти почув.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Чітко й відкрито</h5>
            <p><strong>Опиши зміну:</strong> «Тихий вступ мене одразу затягнув, але десь посередині звучання стало занадто поквапливим і різким для мого вуха».</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Терміни навмання</h5>
            <p>Кидати слова «фальш», «атонально», «кліпує» чи «забагато динаміки», маючи на увазі «різко треться», «занадто колюче» або «бракує тепла» — професіонали вкладають у ці слова зовсім інший технічний зміст.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Чесний життєвий образ</h5>
            <p>Залишайся природним: «Не знаю точного терміна, але ось тут відчуття, ніби дві шорсткі грані труться одна об одну, а потім знову м’якшають».</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Напади на смаки й стереотипи</h5>
            <p>«Тут зовсім немає душі» чи «Це суцільна музика для ліфта / чиста комерція». Знецінення жанрів і виконавців одразу вбиває цікавість.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Назви фактуру й контраст</h5>
            <p>«Для мене цей фрагмент тече настільки рівно й гладко, що аж кортить дочекатися якоїсь несподіванки чи гострої грані».</p>
          </div>
        </div>

        <h3>4. Перекладач фраз: від «ну якось так» до точності</h3>
        <p>
          Часто не вистачає лише одного конкретного образу, щоб перетворити розмите передчуття на думку, яку всі зрозуміють з пів слова:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Замість: «Звучить якось криво / дивно».</strong>
              <span>Спробуй: «Мені тут щось неспокійно треться — наче на мить втрачаєш рівновагу».</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Замість: «Нудота неймовірна».</strong>
              <span>Спробуй: «Музика довго стоїть в одній емоційній кімнаті — весь час чекаю якоїсь іскри чи повороту».</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Замість: «Просто пушка!»</strong>
              <span>Спробуй: «Цей перехід так широко розкривається, ніби нарешті виходиш на свіже повітря».</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Замість: «Воно якось надто швидко».</strong>
              <span>Спробуй: «Тут звуки наче набігають один на одного — відчувається поспіх, хоч сам біт і не прискорюється».</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Замість: «Надто гучно й бісить!»</strong>
              <span>Спробуй: «У кульмінації все збивається в одну щільну купу і б’є по вухах занадто колючим верхом».</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Замість: «Просто сумна пісня».</strong>
              <span>Спробуй: «Не трагічна — радше тиха, замислена й по-домашньому затишна, як вечірні сутінки».</span>
            </div>
          </div>
        </div>

        <h3>5. Корисні поради для різних ситуацій</h3>
        <ul class="article-steps-list">
          <li><strong>Після концерту або під час прослуховування з друзями:</strong> Замість сухого <em>«Сподобалося?»</em> запитай тепліше: <em>«Який момент запам’ятався найбільше?»</em>, <em>«Яка погода чи сцена з фільму пасує цій музиці?»</em> або <em>«Де тебе впіймало, а де увага відпливла?»</em></li>
          <li><strong>У хорі, гурті чи на заняттях:</strong> Спочатку підтримай те, що вже працює (<em>«Початок звучить надзвичайно камерно й інтимно — у повторі хотілося б ще більше світла й підйому»</em>). А якщо ти навчаєшся, сміливо кажи <em>«Мені тут тісно / важко / метушливо»</em> — досвідчений викладач миттєво перекладе твоє відчуття в технічну підказку.</li>
          <li><strong>Коли двоє чують зовсім різне:</strong> Там, де ти відчуваєш <em>спокій</em>, інший почує <em>самотність</em>. Особиста пам’ять, настрій і досвід завжди слухають разом із нами — саме обмін живими враженнями робить розмови про музику справжніми.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Кишенькова шпаргалка (4 прості запитання будь-де)</h4>
          <p>Якщо раптом забракло слів, обери всього <strong>один</strong> із цих чотирьох фокусів:</p>
          <ul class="article-steps-list">
            <li><strong>Барва й настрій:</strong> Теплий, м’який і темний — чи світлий, прохолодний і чіткий?</li>
            <li><strong>Простір:</strong> Щільний і крупним планом — чи широкий, відкритий і прозорий?</li>
            <li><strong>Рух:</strong> Підштовхує вперед, гойдає, спотикається — чи застигає в невагомості?</li>
            <li><strong>Точка зламу:</strong> Який один момент змінює відчуття від усього твору?</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-musical-form","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-melody",{size:24}):"","badgeClass":"badge-sage","title":"Музична форма","subtitle":"Як розпізнати двочастинну й тричастинну форми, рондо та варіації","tag":"Слухання й аналіз","extraCopy":{"sentence":["«Satz» набирає розгону","Тими самими трьома звуками може починатися й інша побудова мелодії. Німецькою вона зветься «Satz», англійською — «sentence». Думка одразу повторюється, часто на іншій висоті. Потім елементи коротшають і ведуть до каденції. Період запитує й відповідає, а «Satz» прямує до мети.","▶ Послухати «Satz»"],"strophic":["Куплетна пісня","Кожен куплет приносить новий текст, але музика лишається тією самою. Уже після першого можна підспівувати. Так побудовано багато народних пісень, а також «Heidenröslein» Шуберта."],"through":["Наскрізна форма","Тут кожна частина має власну музику. Так пісня може крок за кроком іти за своєю історією, як в «Erlkönig» Шуберта. Там усе тримається на невпинному пульсі фортепіано. Прислухайся на межі частин: чи повертається щось знайоме?"],"bar":["Форма бар AAB","Дві однакові частини, «Stollen», ведуть до нової третьої, «Abgesang». Так будували свої строфи ще німецькі мінезингери, а згодом і багато хоралів, наприклад «Wachet auf, ruft uns die Stimme». На відміну від AABA, музика тут закінчується на B."],"blues":["Дванадцятитактовий блюз","Багато блюзових куплетів теж мають будову AAB, тут це три рядки по чотири такти. Перший повторюється, третій відповідає. Під ними змінюються акорди на першому, четвертому й п’ятому ступенях: I, IV і V. Слухай початок кожного рядка. Другий починається з IV, третій — з V."],"aaba":["Пісенна форма AABA","За таким планом побудовано багато джазових стандартів, а також «Yesterday» гурту The Beatles. Тема A звучить двічі, щоб добре запам’ятатися. Потім B, тобто бридж, приносить щось нове й лишає кінець відкритим. Наспівай продовження, перш ніж повернеться A. Часто кожна частина триває вісім тактів. Тут їх лише два."],"verseChorus":"У поп- і рок-піснях здебільшого чергуються куплет і приспів. Кожен куплет має новий текст, а приспів повертається з тими самими словами. Як до них додаються вступ, пре-приспів і бридж, читай тут:","sonataKey":"Ось ціла частина сонати в мініатюрі. 1 — це головна партія, 2 — побічна, а стрілка позначає сполучну. 1′ — це змінена головна партія.","sonataCompare":"Довгий звук у головній партії — це до, тоніка. Увімкни експозицію й репризу одну за одною і наприкінці кожної наспівай цей звук. В експозиції побічна партія закінчується на іншому звуці, соль. У репризі ти знову знайдеш своє до, але на октаву нижче."},"render":() => renderMusicalFormArticle({
      heading: "Коли повертається початок?",
      lead: "Музична форма показує, як пов’язані частини твору. Наспівай початок, а потім прислухайся до повторів, змін і контрастів. Що повертається без змін? Що звучить трохи інакше? А що зовсім нове?",
      periodTitle: "Від мотиву до періоду",
      period: "Мотив — коротка й виразна музична думка. Кілька мотивів можуть утворити фразу, яку можна проспівати на одному диханні. Послухай три звуки, з яких починаються обидві половини цього періоду. Перше речення звучить як запитання, а друге відповідає переконливішою каденцією.",
      periodPlay: "▶ Послухати запитання й відповідь",
      letters: "Великі частини позначаємо літерами. Перша — A. Якщо вона повертається без змін, знову пишемо A. Змінений варіант позначаємо A′, а нову частину — B. У цих мініатюрах кожна частина триває два такти.",
      binary: ["Двочастинна форма", "У частині A мелодія здіймається двома стрибками й повертається до першого звука. Частина B починається високо й спускається трьома довшими звуками. Тут твір закінчується на B."],
      ternary: ["Тричастинна форма", "Початок той самий. Наприкінці B наспівай перші звуки A. Цього разу перша частина повертається повністю й обрамляє середину."],
      rondo: ["Рондо", "Частина A знову й знову повертається як рефрен. З ним чергуються різні епізоди. Чи впізнаєш C за трьома швидкими повторами низького звука?"],
      variations: ["Тема з варіаціями", "У кожній варіації можна впізнати тему A. В A′ змінюється лише ритм. В A″ додаткові звуки заповнюють стрибки мелодії. Зверни увагу на перший та останній звуки."],
      sonataTitle: "Сонатна форма",
      sonata: "Соната може мати кілька частин. Сонатна форма описує будову однієї частини. Послухай, у якій тональності повертається знайома тема.",
      stages: [
        ["Експозиція", "Головна партія починається, наприклад, у до мажорі. Сполучна партія веде до побічної, у нашому прикладі в соль мажорі."],
        ["Розробка", "Короткий мотив проходить через різні тональності. Можливо, ти впізнаєш його лише за ритмом."],
        ["Реприза", "Головна партія повертається. Тепер і побічна звучить в основній тональності до мажор. Завершувати частину може кода."]
      ],
      tipTitle: "Склади схему на слух",
      tip: "Вибери улюблену пісню. Спершу познач паузи й виразні закінчення. Послухай ще раз, перевір, чи після кожної позначки починається щось нове, і запиши літери по черзі. Якщо в наступному куплеті змінюються лише слова, залиш ту саму літеру.",
      more: "Мелодія та форма пісні"
    })},{"id":"art-music-history","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("nav-knowledge",{size:24}):"","badgeClass":"badge-lilac","title":"Історія музики та епохи","subtitle":"Сім етапів від Середньовіччя до сьогодення з прикладами й творами для слухання","tag":"Слух і навчання","render":() => renderMusicHistoryArticle({
      heading: "Скільки голосів ти чуєш?",
      lead: "Послухай два перші приклади поспіль. Мелодія та сама. Що змінюється, коли вступає другий голос?",
      examples: "Дати дають приблизне уявлення про епохи західної академічної музики. Стилі перетинаються. Кнопки відтворюють короткі приклади, написані для цієї статті. Згадані твори можна послухати окремо.",
      since: "Від 1945 року",
      listen: "Послухай також",
      medieval: ["Середньовіччя", "У монастирі Гільдеґарда Бінгенська писала піснеспіви для богослужінь. Навіть якщо багато людей разом співають ту саму мелодію, ти чуєш одну лінію. Це одноголосся. У Середньовіччі розвивалося й багатоголосся.", "Одна мелодія"],
      renaissance: ["Ренесанс", "Завдяки нотодрукуванню твори поширювалися на великі відстані. У мотетах Жоскена Депре голоси підхоплюють думки один одного. Послухай, як нижній голос повторює початок верхнього. Це імітація.", "Два голоси"],
      baroque: ["Бароко", "У Венеції відкрилися перші публічні оперні театри. Від Вівальді до Баха композитори часто використовували генерал-бас. Клавесин або лютня грали акорди над басовою лінією. Тут над басом мотив поступово спускається вниз. Це секвенція.", "Секвенція"],
      classical: ["Віденський класицизм", "Гайдн, Моцарт і Бетховен формували концертне життя Відня. Послухай розкладені акорди супроводу. Мелодія над ними двічі починається однаково. Яке закінчення звучить як запитання, а яке як відповідь?", "Запитання й відповідь"],
      romantic: ["Романтизм", "У салонах і концертних залах фортепіано співало. Клара Шуман і Фридерик Шопен виступали як піаністи. Простеж за верхнім голосом. Він спускається півтонами, а наприкінці знову підіймається.", "Хроматична лінія"],
      modern: ["Ранній модернізм", "У Парижі композитори експериментували з тембром і ритмом. У балеті Стравінського «Весна священна» дивують несподівані акценти. Полічи тут вісім рівномірних ударів. Акценти ділять їх на дві групи по три й одну з двох.", "Акценти 3 + 3 + 2"],
      contemporary: ["Від повоєнних років до сьогодні", "Електронна музика, мінімалізм і багато інших напрямів співіснують. Стів Райх працює з повторюваними фігурами. У Partita for 8 Voices Керолайн Шоу поєднує спів, мовлення й шепіт. У прикладі з кожним повтором додається один звук.", "Фігура зростає"],
      tipTitle: "Однієї підказки зазвичай замало",
      tip: "Порівняй бароко й мінімалізм. В обох прикладах є повторення. Мотив змінює висоту чи стає довшим? Спочатку опиши почуте, а потім спробуй визначити епоху.",
      world: "Музичні системи світу"
    })},{"id":"art-musical-genres","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-ensembles",{size:24}):"","badgeClass":"badge-peach","title":"Музичні жанри","subtitle":"Від сонати до реквієму. Хто виконує музику і з якої нагоди?","tag":"Слух і навчання","render":() => renderMusicalGenresArticle({
      heading: "Що підказує склад виконавців?",
      lead: "Скрипка й фортепіано грають разом. Чи це вже соната? Склад виконавців дає першу підказку. Визначити жанр твору допомагають також нагода, текст і будова.",
      exampleTitle: "Один твір, три запитання",
      example: "Що таке П’ята Бетховена? Симфонія, це її жанр. Як побудовано першу частину? Вона має сонатну форму. До якої епохи належить твір? До віденського класицизму.",
      demos: "Кнопки відтворюють короткі приклади, написані для цієї статті. Рекомендовані твори можна окремо послухати повністю.",
      listen: "Послухай також",
      instruments: "Хто веде мелодію?",
      sonata: ["Соната", "Соната часто має кілька частин. Її можна написати для одного або двох інструментів. Тут фортепіано відповідає скрипці. Наприкінці вони грають разом.", "Скрипка й фортепіано"],
      quartet: ["Струнний квартет", "Назва означає і ансамбль, і твір для нього. Дві скрипки, альт і віолончель грають кожен свою партію. Полічи вступи від найнижчого голосу до найвищого.", "Чотири вступи"],
      symphony: ["Симфонія", "Симфонія — оркестровий твір, зазвичай із кількох частин. Окремі інструменти можуть на мить вийти на перший план. Послухай, як мідні духові підхоплюють мелодію струнних.", "Оркестр"],
      concerto: ["Сольний концерт", "Сольний інструмент веде діалог з оркестром. Початок такий самий, як у прикладі симфонії. Цього разу фортепіано відповідає швидким пасажем, потім повертається весь оркестр. Спільну гру всіх називають туті.", "Соло й туті"],
      movement: "Як рухається музика?",
      march: ["Марш", "Марш має рівний крок, часто в розмірі 2/4 або 4/4. Лічи раз, два впродовж усього прикладу. Низький басовий звук припадає на раз.", "Дводольний розмір"],
      waltz: ["Вальс", "Вальс — танець на три долі. Тут мелодія має ті самі звуки, що й марш. Скільки легких акордів тепер звучить після кожного басового звука?", "Тридольний розмір"],
      suite: ["Сюїта", "Сюїта об’єднує кілька самостійних п’єс. У бароковій сюїті часто йдуть один за одним такі танці, як алеманда, куранта, сарабанда й жига. Сюїту можна скласти й із музики балету."],
      voices: "Що розповідає голос?",
      lied: ["Камерна пісня", "У жанрі Lied часто кладуть вірш на музику для голосу й фортепіано. Фортепіано може змальовувати події або коментувати слова. Тут воно підхоплює мелодію голосу, який співає без слів.", "Голос і фортепіано"],
      opera: ["Опера", "На сцені співаки втілюють персонажів твору. Речитатив часто наслідує ритм мовлення. В арії персонаж може зосередитися на одному почутті."],
      oratorio: ["Ораторія", "Солісти, хор та оркестр часто розповідають біблійну історію, здебільшого без сценічної дії. Тут теж є арії та речитативи. За однією арією рідко можна відрізнити оперу від ораторії."],
      texts: "Який текст покладено на музику?",
      cantata: ["Кантата", "Кантата часто об’єднує кілька частин для голосів та інструментів. Вона буває духовною або світською. Бах написав багато церковних кантат для певних неділь і свят."],
      mass: ["Меса", "Меса покладає на музику літургійні тексти, зокрема Kyrie, Gloria, Credo, Sanctus і Agnus Dei. Послухай, як чотири голоси хору в одному ритмі переходять від акорду до акорду.", "Чотири голоси хору"],
      requiem: ["Реквієм", "Спершу реквієм був заупокійною месою. Назва походить від перших слів «Requiem aeternam», тобто «вічний спокій». Згодом композитори створювали й твори пам’яті померлих на вільно обрані тексти."],
      tipTitle: "Послухай ще раз",
      tip: "Порівняй симфонію та сольний концерт. Хто відповідає на той самий початок? У цілому творі простеж, чи цей інструмент знову й знову веде мелодію. Короткого соло замало, щоб розпізнати концерт.",
      more: "Оркестри й ансамблі"
    })},{"id":"art-4chords","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>","badgeClass":"badge-peach","title":"Феномен 4 акордів","subtitle":"Чому сотні світових хітів тримаються на одній і тій самій послідовності","tag":"Каданси й поп-музика","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Гармонія в поп-музиці</span>
        <h2>Чому 4 акорди живлять 1000 світових хітів?</h2>
        <p class="article-lead">
          Від The Beatles (<em>Let It Be</em>) до Адель (<em>Someone Like You</em>), Green Day та Тейлор Свіфт — одна й та сама формула знову й знову очолює чарти: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Почуй формулу просто зараз (у до мажорі: C – G – Am – F):</h4>
          <p>Прислухайся, як від такту до такту змінюється емоційний відтінок:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Послухати поп-формулу (I – V – vi – IV)</button>
        </div>

        <h3>Психологія всередині цих чотирьох тактів</h3>
        <ul class="article-steps-list">
          <li>
            <strong>Такт 1 — Тоніка (I):</strong> Усе починається ясно, стійко й зрозуміло. Вухо миттєво фіксує, де наш дім.
          </li>
          <li>
            <strong>Такт 2 — Домінанта (V):</strong> Відкриває обрій і додає пружного руху вперед.
          </li>
          <li>
            <strong>Такт 3 — Паралельний мінор (vi):</strong> Ось і головний емоційний поворот! Замість прямого повернення додому гармонія звертає вбік через <em>перерваний каданс</em>, вплітаючи нотку теплого суму.
          </li>
          <li>
            <strong>Такт 4 — Субдомінанта (IV):</strong> Замість фінальної крапки четвертий такт лишає двері прочиненими, немов глибокий вдих — ідеально, щоб безшовно повернутися на початок кола!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>Зсув точки відліку</h4>
          <p>
            Багато продюсерів беруть ті самі чотири акорди, але запускають петлю з третього такту (з паралельного мінору: <strong>vi – IV – I – V</strong>), як Toto у приспіві <em>Africa</em>. Миттєво атмосфера стає похмурішою й драматичнішою (як у <em>Numb</em> гурту Linkin Park або <em>Save Tonight</em> Eagle-Eye Cherry):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Порівняти мінорний старт (vi – IV – I – V)</button>
        </div>
      </div>
    `},{"id":"art-gravity","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 4v7a6 6 0 0 0 12 0V4\"/><line x1=\"4\" y1=\"4\" x2=\"8\" y2=\"4\"/><line x1=\"16\" y1=\"4\" x2=\"20\" y2=\"4\"/><line x1=\"6\" y1=\"8\" x2=\"8\" y2=\"8\"/><line x1=\"16\" y1=\"8\" x2=\"18\" y2=\"8\"/></svg>","badgeClass":"badge-sage","title":"Музичний магнетизм: ввідний тон і тритон","subtitle":"Як два кроки на півтон змушують мозок жадати розв’язання","tag":"Напруга й розв’язання","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Гармонічна гравітація</span>
        <h2>Чому музика тягне нас додому, немов магніт?</h2>
        <p class="article-lead">
          Слухаючи тональну музику, ми сприймаємо звуки не як поодинокі крапки, а відчуваємо сили тяжіння між ними. Головну роботу виконують два крихітні півтонові механізми.
        </p>

        <h3>1. Ввідний тон (VII → I)</h3>
        <p>
          У мажорній гамі між VII ступенем (<strong>Сі / B</strong> у до мажорі) та верхньою тонікою (<strong>До / C</strong>) лежить усього один півтон. Зіграй гаму від C до B і зупинись — слух буквально вимагатиме останнього кроку:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Гама з зупинкою на B (незавершено!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Послухати розв’язання B → C</button>
        </div>

        <h3>2. Розв’язання тритона (V7 → I)</h3>
        <p>
          Додай малу септиму (<strong>F</strong>) до домінанти (соль мажор) — утвориться <strong>G7</strong>, де два звуки стикаються в напруженому <strong>тритоні</strong>:
        </p>
        <ul class="article-steps-list">
          <li><strong>B</strong> (VII ступінь) рветься на півтон угору до <strong>C</strong>.</li>
          <li><strong>F</strong> (IV ступінь) плавно опускається на півтон униз до <strong>E</strong>.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Почуй, як обидва тяжіючі звуки сходяться всередину:</h4>
          <p>Спершу F і B дзвенять разом у гострій напрузі, а потім неминуче сходяться в E та C (чистий спокій):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Послухати стягування тритона (F+B → E+C)</button>
        </div>
      </div>
    `},{"id":"art-minor-plagal","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z\"/></svg>","badgeClass":"badge-lilac","title":"Хід до мурашок: мінорна iv → I","subtitle":"Від The Beatles до Radiohead і Disney: як мажор раптом набуває солодкої ностальгії","tag":"Секрет сонграйтингу","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Барва гармонії</span>
        <h2>Найзворушливіший акордовий поворот поп-музики?</h2>
        <p class="article-lead">
          Уяви сонячний літній день (мажорна тоніка <strong>I</strong>), легку хмаринку в небі (субдомінанта <strong>IV</strong>) — і раптом на мить світло стає золотистим та ностальгійним, перед тим як знову засяє сонце.
        </p>

        <h3>Що відбувається у звороті IV → iv → I?</h3>
        <p>
          У до мажорі субдомінанта — це <strong>фа мажор (F – A – C)</strong>. Опусти її середній звук <strong>A</strong> усього на півтон до <strong>Ab</strong> — і мажор перетвориться на <strong>фа мінор (iv)</strong>. Ця запозичена нота <strong>Ab</strong> (з однойменного до мінору) м’яко стікає на <strong>G</strong> у до мажорі, утворюючи оксамитову хроматичну лінію: <strong>A → Ab → G</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Порівняй обидва варіанти поруч:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Звичайний: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ Мінорний трюк: C – F – Fm – C</button>
          </div>
        </div>

        <h3>Культові пісні з цим прийомом</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles — «In My Life»</strong></li>
          <li><strong>Radiohead — «Creep»</strong> (уся гармонійна основа куплету й приспіву: G – B – C – Cm)</li>
          <li><strong>Oasis — «Don’t Look Back in Anger»</strong> (у передприспіві)</li>
          <li><strong>Green Day — «Wake Me Up When September Ends»</strong></li>
          <li>Безліч класичних фіналів <strong>Disney та Pixar</strong></li>
        </ul>
      </div>
    `},{"id":"art-physics-waves","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 12c2.5-6 5.5-6 8 0s5.5 6 8 0 3.5-3 4-2\"/></svg>","badgeClass":"badge-sage","title":"Консонанс і дисонанс: танець звукових хвиль","subtitle":"Від простих числових відношень до критичної смуги слуху та контексту","tag":"Фізика й акустика","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Фізика та психоакустика</span>
        <h2>Дисонанс — це не «помилка», а енергія руху!</h2>
        <p class="article-lead">
          Початківці часто вважають <strong>консонанс</strong> «гарним», а <strong>дисонанс</strong> «неправильним». Насправді ж це два полюси музичної розповіді: консонанс означає <em>спокій і прибуття</em>, а дисонанс — <em>поштовх уперед, пряність і жагу змін</em>.
        </p>

        <div class="article-highlight-box">
          <h4>Швидкий слуховий тест: напруга шукає розрядки</h4>
          <p>Спочатку почуй суцільний статичний консонанс — а потім відчуй, як гостре затримання чисто вливається в дім:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Тільки консонанс (статика)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ Тертя → Розв’язання</button>
          </div>
        </div>

        <h3>1. Не чорно-білий поділ: 4 рівні спектра</h3>
        <p>
          Ще Піфагор довів на монохорді: що менші цілі числа утворюють частотне відношення двох звуків, то гладше зливаються їхні хвилі. Акустика виділяє чотири яскраві відтінки:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Досконалий консонанс (Повне злиття)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Октава (2:1), квінта (3:2) та кварта (4:3): настільки чисті й спаяні, що звучать майже як єдиний звук — ідеальні для квінтакордів, бурдонів і монументальних фіналів.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Октава (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ Квінта (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ Кварта (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Недосконалий консонанс (Теплий і барвистий)</span>
              <span>5:4 · 6:5 · 5:3 · 8:5</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Великі й малі терції та сексти: достатньо самостійності, щоб випромінювати теплий мажор або мінор. Цікавий факт: у ранньому Середньовіччі терції навіть уважали дисонансами, аж поки Ренесанс не зробив їх основою гармонії!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ Вел. терція (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ Мал. терція (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ Вел. секста (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. М’який дисонанс (Плинність і соул)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">Велика секунда й мала септима вносять лагідне рухливе тертя — невіддільні від блюзу, соулу та теплих джазових септакордів.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ Вел. секунда (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ Мал. септима (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Гострий дисонанс (Висока енергія й шорсткість)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">Мала секунда, велика септима й тритон стикаються зі швидким биттям хвиль — напруга, мов хижак у «Щелепах» або гострий ввідний тон перед тонікою.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Тритон (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ Вел. септима (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ Мал. секунда (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. Що відбувається всередині твого вуха?</h3>
        <ul class="article-steps-list">
          <li><strong>Критична смуга слуху (завитка):</strong> Уздовж базилярної мембрани внутрішнього вуха рецептори частот лежать поруч. Якщо два звуки наближаються ближче ніж на 15–20% у герцах, вони збуджують ті самі волоскові клітини — мозок чує «шорсткість».</li>
          <li><strong>Пастка низького баса (Lower Interval Limit):</strong> У глибокому басу частоти стоять значно тісніше в абсолютних герцах! Між <code>C2</code> (65 Гц) і <code>E2</code> (82 Гц) усього 17 Гц — тож навіть «солодка» велика терція в басу каламутиться. Підніми її в середній регістр (<code>C4 + E4</code>, 68 Гц різниці) — і вона зазвучить чисто й прозоро.</li>
          <li><strong>Зіткнення обертонів:</strong> Кожен природний звук несе тихі обертони. У <code>C4 + B4</code> (велика септима) перший обертон C4 — це <code>C5</code>, який треться всього за півтон над <code>B4</code>!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Тісно й каламутно (низький регістр)</h5>
            <p>Два звуки тиснуться в одну критичну смугу внутрішнього вуха:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ Вел. терція в басу (C2+E2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ Мал. секунда в басу (C2+Db2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Прозоро й широко (середина / широке розташування)</h5>
            <p>Той самий інтервал миттєво розкривається, варто його підняти чи розвести:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ Вел. терція в середині (C4+E4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Широкий інтервал (C3+Db5)</button>
          </div>
        </div>

        <h3>3. Магія контексту: як тертя перетворюється на сяйво</h3>
        <p>
          Чи сприймається співзвуччя різким, чи розкішним, залежить не лише від фізики, а й від гармонійного оточення. Почуй дві ноти голими, а потім — в обрамленні повного акорду:
        </p>

        <div class="article-highlight-box">
          <h4>Експеримент: велика септима C + B (15 : 8)</h4>
          <p>Сама по собі пара <strong>C4 + B4</strong> звучить колюче. Підклади всередину E4 і G4 (утворивши <strong>Cmaj7</strong>) — і слух почує гармонійну підтримку обертонів: гострота миттєво стане золотим джазовим оксамитом!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ Ізольовано: C4 + B4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ У контексті: Cmaj7 (C–E–G–B)</button>
          </div>
        </div>
      </div>
    `},{"id":"art-song-tricks","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"Шпаргалка мелодій для інтервалів","subtitle":"Від «Щелеп» до «Зоряних воєн» і «Сімпсонів»","tag":"Пам’ятки","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Слухові якорі</span>
        <h2>Миттєво впізнавай інтервали за знайомими мотивами</h2>
        <p class="article-lead">
          Найшвидший спосіб запам’ятати будь-який стрибок — прив’язати його до початку незабутньої мелодії. У «Happy Birthday», «Seven Nation Army» і «Twinkle, Twinkle, Little Star» перша нота спершу повторюється, а вже потім іде стрибок. Ось твоя шпаргалка для висхідних інтервалів:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Мала секунда (m2)</strong>
              <span>Тема «Щелепи» (Jaws) / «Рожева пантера»</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Слухати</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Велика секунда (M2)</strong>
              <span>Happy Birthday / Frère Jacques</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Слухати</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Мала терція (m3)</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Слухати</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Велика терція (M3)</strong>
              <span>When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Слухати</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Чиста кварта (P4)</strong>
              <span>Гаррі Поттер / Весільний марш Вагнера</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Слухати</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Тритон (TT)</strong>
              <span>Сімпсони («The Simp-sons») / Maria</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Слухати</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Чиста квінта (P5)</strong>
              <span>Зоряні війни / Twinkle, Twinkle, Little Star</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Слухати</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Велика секста (M6)</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Слухати</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Чиста октава (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Слухати</button>
          </div>
        </div>
      </div>
    `},{"id":"art-functional","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><polygon points=\"15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5\"/></svg>","badgeClass":"badge-lilac","title":"Відносний і абсолютний слух","subtitle":"Чому відчуття функціональної ролі щодня перемагає сухе називання нот","tag":"Методика","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Філософія слуху</span>
        <h2>Чому зв’язки важать більше за голі частоти</h2>
        <p class="article-lead">
          Часто люди думають, ніби «гарний слух» — це коли ти чуєш дзенькіт кавової чашки й одразу вигукуєш: «Фа♯!» (так званий <em>абсолютний слух</em>). Проте в реальній музиці емоцію народжує саме гармонійна функція.
        </p>

        <h3>Сам по собі звук не має емоції</h3>
        <p>
          Та сама нота <strong>E (Мі)</strong> звучить тепло, світло й урівноважено всередині <strong>до мажору</strong> (адже там вона — спокійна велика терція, <em>Mi</em>). Та зіграй ту саму <strong>E</strong> у <strong>фа мажорі</strong> — і вона миттєво спалахне неспокійним поривом угору (бо тепер це гострий ввідний тон, <em>Ti</em>!).
        </p>

        <div class="article-highlight-box">
          <h4>Експеримент «Еврика»: та сама нота E4 у двох ролях</h4>
          <p>Почуй абсолютно однаковий цільовий звук <strong>E4</strong> двічі — спершу після тризвука до мажору (теплий спокій), а потім після фа мажору (неспокійне тяжіння):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ E4 у до мажорі (спокійна Mi)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ E4 у фа мажорі (напружена Ti)</button>
          </div>
        </div>

        <p>
          Саме тому Lauscher розвиває <strong>функціональний (відносний) слух</strong>: щойно твоє вухо починає впізнавати <em>роль</em> кожного звуку чи акорду всередині ладу, ти зможеш миттєво переносити це відчуття в усі 12 тональностей!
        </p>
      </div>
    `},{"id":"art-world-music-cultures","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"2\" y1=\"12\" x2=\"22\" y2=\"12\"/><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"/></svg>","badgeClass":"badge-lilac","title":"Музичні системи світу: 12 тонів, мікротональність і культура","subtitle":"Чому західне фортепіано — лише один із багатьох звукових всесвітів","tag":"Музика світу й акустика","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Культури, стрій &amp; мікротональність</span>
        <h2>12-півтонова сітка — це винахід, а не закон природи</h2>
        <p class="article-lead">
          Коли зростаєш поруч із фортепіано, гітарою чи західною попмузикою, 12 фіксованих півтонів в октаві здаються природною будовою будь-якої музики. Та варто озирнутися на світ — і відкривається геть інша картина: культури, що ділять октаву на 22 або 53 тонкі щаблі, плавно вигинають висоту звуку між клавішами, навмисно налаштовують оркестри з мерехтливим биттям чи творять багатогодинні драми без жодної західної акордової послідовності.
        </p>

        <h3>1. Західний компроміс: чому ми злегка «розладнали» фортепіано</h3>
        <p>
          У природній фізиці найчистіші інтервали коливаються у простих цілих співвідношеннях (<em>чистий стрій</em>): чиста квінта має пропорцію <code>3:2</code> (~701,96 цента), а чиста велика терція — <code>5:4</code> (386,31 цента). Та якщо відкласти дванадцять чистих квінт поспіль, ми не потрапимо точно на сім октав вище — залишиться надлишок близько <strong>23,5 цента</strong> (<em>піфагорова кома</em>). На клавішному інструменті ідеальний стрій однієї тональності робить далекі тональності болісно фальшивими.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Західне рішення (XIX ст. → сьогодення)</h5>
            <p>Після доби <em>добре темперованих строїв</em> (як у Баха, де кожна тональність зберігала власний характер) Захід закріпив <strong>12-ступеневу рівномірну темперацію (12-TET)</strong>: кожен півтон математично дорівнює <code>100 центам</code>. За це слух платить тонку ціну — кожна велика терція завищена приблизно на <strong>+14 центів</strong>, а квінта вужча на <strong>−2 центи</strong> — натомість можна вільно модулювати в усі 12 тональностей і будувати величну багатоголосну гармонію (<em>вертикальна</em> логіка).</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Шлях багатьох музичних культур</h5>
            <p>Традиції, зосереджені на витонченій мелодичній лінії (<em>горизонтальна</em> логіка) над незмінним опорним тоном (<em>бурдоном / дроном</em>), не потребують переходів між 12 тональностями. Відмовившись від рівних півтонів, вони зберігають кришталеву чистоту обертонів і розкривають тонкі барви поміж клавішами (<em>Макам</em>, <em>Рага</em>, <em>Дастгах</em>).</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Порівняння на слух: Чистий натуральний тризвук vs. темперація 12-TET</h4>
          <p>Спершу послухай акустично чистий мажорний тризвук (<code>4:5:6</code> — квінта <code>3:2</code>, терція <code>5:4</code>), а одразу після нього той самий до-мажор у рівномірній темперації 12-TET. Зверни увагу на легке тремтіння темперованої терції!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Чистий тризвук (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Рівномірна темперація 12-TET</button>
          </div>
        </div>

        <h3>2. Що насправді означає «мікротональність»? (Центи й коми)</h3>
        <p>
          Щоб вимірювати висоту поза межами фортепіанної сітки, акустики ділять кожну октаву рівно на <strong>1 200 центів</strong>. Звичний західний півтон дорівнює <code>100 центам</code> — та простір усередині приховує цілий космос:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>Межа чутливості людського вуха</strong>
            У середньому регістрі тренований слух упевнено вловлює зсув усього на <strong>3–6 центів</strong> — особливо на тлі тяглої опори через тонке биття або зміну тембру.
          </div>
          <div class="physics-fact-item">
            <strong>Чвертьтон і нейтральні кроки</strong>
            Справжній <strong>чвертьтон</strong> становить <code>50 центів</code>, а нейтральний <strong>тричверті-тон</strong> — <code>150 центів</code>: він лежить рівно посередині між півтоном і цілим тоном і відкриває зовсім інший вимір.
          </div>
          <div class="physics-fact-item">
            <strong>Кома (~22–24 центи)</strong>
            Турецька теорія Макам ділить цілий тон на <strong>9 голдріанових ком</strong> (~22,6 цента кожна) — утворюючи надточну сітку з <strong>53 щаблів в октаві</strong>!
          </div>
          <div class="physics-fact-item">
            <strong>Тон як рух, а не точка</strong>
            У багатьох культурах звук — не статичне натискання клавіші, а жива траєкторія з під’їздів, вібрато й коливань довкола висотного центру.
          </div>
        </div>

        <h3>3. Арабська, перська й турецька традиції: Maqam, Makam &amp; Dastgāh</h3>
        <p>
          Від Атлантики через Каїр, Багдад і Тегеран до Стамбула серце класичного мистецтва б’ється не в акордових змінах, а в тонко вивірених мелодичних маршрутах: арабських <strong>Maqamat</strong>, турецьких <strong>Makamlar</strong> і перських <strong>Dastgāh</strong> (зі знаками <em>Корон</em> і <em>Сорі</em>). Замість готової семизвучної гами музиканти поєднують малі 3–5-тонові ланки <strong>Jins</strong> (мн. <em>Ajnas</em>). Кожен макам задає і мікротональні відтінки, і траєкторію фрази (<em>Sayr</em>), і емоційний стан.
        </p>
        <p>
          Головна візитівка цієї звукової культури — <strong>нейтральні інтервали</strong>, передусім <em>нейтральна терція</em> близько <strong>350 центів</strong> (рівно посередині між західною малою терцією 300 ct та великою 400 ct!). На західному роялі такого звуку не існує, зате на безладовому <em>Уді</em> або тростинній флейті <em>Ней</em> він становить осяйне осердя багатовікового репертуару.
        </p>

        <div class="article-highlight-box">
          <h4>Мікротональна лабораторія: Три терції поруч (Maqam Rast &amp; Bayati)</h4>
          <p>Порівняй над одним опорним тоном західну велику терцію (<code>400 ct</code>), арабську нейтральну терцію (<code>350 ct</code>) та малу терцію (<code>300 ct</code>) — а потім почуй <strong>Maqam Rast</strong> і характерний чвертьтоновий зворот <strong>Maqam Bayati</strong>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ Велика vs Нейтральна vs Мала терція</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Maqam Rast (350 &amp; 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Maqam Bayati (ступінь 150 ct)</button>
          </div>
        </div>

        <h3>4. Південна Азія (Пакистан та Індія): Раґа, 22 Шруті, Танпура й Тала</h3>
        <p>
          У північноіндійській і пакистанській класичній музиці — від вокального мистецтва <em>Х’ял</em> та духовного <em>Каввалі</em> до ситара, саранґі й бансурі — уся звукова картина спирається на безперервний, багатий обертонами килим <strong>Танпури</strong> (переважно тоніка <code>Sa</code> і квінта <code>Pa</code>). Оскільки гармонія не змінює тональний центр, виконавцям не потрібні темперовані компроміси.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 Шруті (мікротональні орієнтири):</strong> Хоча <em>Раґа</em> зазвичай використовує 5, 6 або 7 основних ступенів (<em>Свара</em>), інтонація обирається серед <strong>22 тонких мікропозицій (Шруті)</strong> в октаві. Надзвичайно низький ступінь <code>Ati-Komal Re</code> у Разі Бхайрав лежить приблизно на 90 центів вище <code>Sa</code> – трохи ближче за фортепіанну малу секунду (100 центів) — народжуючи урочистий настрій світанку.</li>
          <li><strong>Простір між нотами (Мінд, Андолан &amp; Гамак):</strong> На ситарі чи в голосі рівний нерухомий звук здається голим. Справжня краса живе в <em>Мінд</em> (плавному ковзанні між нотами), <em>Андолан</em> (ніжному похитуванні навколо мікротону) та <em>Гамак</em> (енергійних орнаментальних дугах).</li>
          <li><strong>Раґа і час доби:</strong> Раґа є цілісним музичним характером зі своїм правилом підйому (<em>Ароха</em>) та спуску (<em>Авароха</em>), головним тоном (<em>Ваді</em>) і навіть часом виконання (світанковий <em>Бхайрав</em> vs нічна <em>Дарбарі Канада</em>).</li>
          <li><strong>Тала (циклічний час):</strong> Замість лінійних тактів барабани <em>Табла</em> обертаються у замкнених циклах по 16 (<em>Тінтал</em>), 10 (<em>Джаптал</em>) або 7 ударів (<em>Рупак</em>), щоразу повертаючись до першої долі-магніту — <strong>Сам</strong>.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Приклад для слухання: Раґа Бхайрав над бурдоном Танпури (Sa–Pa)</h4>
          <p>Зверни увагу на наднизький другий ступінь (<code>Ati-Komal Re</code>) та знижений шостий ступінь (<code>Komal Dha</code>), з якого мелодія повертається до заспокійливого <code>Sa</code>:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ Раґа Бхайрав (Танпура + 22-Шруті інтонація)</button>
          </div>
        </div>

        <h3>5. Індонезія (Ява й Балі): Гамелан, Слендро, Пелоґ і морська хвиля Омбак</h3>
        <p>
          Мало яка традиція кидає сміливіший виклик західним уявленням, ніж бронзові оркестри <strong>Гамелан</strong> із Яви та Балі. Тут не існує єдиного стандарту на кшталт <code>Ля = 440 Гц</code>: <strong>кожен видатний оркестр Гамелан має свій власний, неповторний стрій!</strong> Тому два окремі оркестри зазвичай навіть не можуть грати разом — кожен береже власний живий голос.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Слендро: 5 майже рівних кроків</h5>
            <p>Ділить октаву не на 12 півтонів, а приблизно на <strong>5 близьких за шириною кроків</strong> близько <code>240 центів</code>. У досконалому Слендро немає ні західної великої терції, ні точної квінти чи кварти — слух просто відпускає звичку до тризвуків!</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Пелоґ і Омбак («Морська хвиля»)</h5>
            <p><strong>Пелоґ</strong> пропонує 7 асиметричних щаблів, з яких формують п’ятитонові лади. На Балі металофони налаштовують парами: один інструмент (<em>Пенґумбанґ</em>) трохи нижчий, а його пара (<em>Пенґісеп</em>) приблизно на <strong>5–8 Гц вища</strong>. Коли вони звучать разом, народжується <strong>Омбак</strong> («хвиля») — свідоме мерехтливе пульсування, що вважається душею ансамблю.</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ Звукоряд Слендро (~240 ct рівномірно)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ Балійське мерехтіння Омбак (~7 Гц)</button>
        </div>

        <h3>6. Субсахарська Африка й Східна Азія: поліритмія, Blue Notes і мистецтво тиші</h3>
        <ul class="article-steps-list">
          <li><strong>Субсахарська Африка — Переплетені цикли й асиметрія:</strong> Там, де європейська музика будує багатоярусні акорди, традиції Західної та Центральної Африки плетуть дивовижну ритмічну архітектуру. Кілька партій одночасно тримають різні пульси (<strong>3 проти 4</strong> або <strong>3 проти 2</strong> — справжня <em>поліритмія</em>), об’єднані асиметричним малюнком дзвіночка <strong>Bell Timeline</strong> (наприклад, відомий цикл 12/8: <code>x . x . x x . x . x . x</code>). Жоден голос не панує сам — усе виникає зі сплетіння й діалогу <em>Заспів–Відповідь</em>.</li>
          <li><strong>Від Західної Африки до Блюзу, Джазу й Попу (Blue Notes!):</strong> Коли поневолені африканські музиканти в Північній Америці зустрілися з гітарою, фортепіано й духовими, їхні вокально занижені терції, квінти й септими не вміщувалися в жорсткі лади 12-TET. Із цього зіткнення народилися мікротональні <strong>Blue Notes</strong> — найчуттєвіший «простір поміж клавіш» у блюзі, госпелі, джазі й соулі.</li>
          <li><strong>Східна Азія — Тембр, натиск пальця й естетика «Ма»:</strong> Класична китайська музика (цитра <em>Гуцінь</em> із понад сотнею технік дотику й ковзання) або японська флейта <em>Сякухаті</em> часто спираються на пентатоніку, проте спрямовують майстерність у мікротональні підтяжки, фактуру дихання і філософію часу <strong>Ма (間)</strong> — промовисту тишу між звуками, що важить не менше за саму ноту.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ Дзвіночок 12/8 Timeline + поліритмія 4-на-3</button>
        </div>

        <h3>7. Чотири осі світового порівняння — і користь для твого слуху</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. Звукоряд і стрій</strong>
              <span>Захід: 12 фіксованих кроків по 100 центів (12-TET). Світ: 5-тоновий Слендро (~240 ct), 22 Шруті, 53-комова система Макам або текучі вокальні центри.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. Вертикаль vs. Горизонталь</strong>
              <span>Західна музика розповідає рухом акордів. Макам і Раґа тчуть витончені мікротональні лінії та орнаментику над сталим устоєм.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. Ідеал звучання</strong>
              <span>Гладке злиття голосів vs балійське тремтіння <em>Омбак</em>, дзижчання підставки ситара (<em>Джаварі</em>) чи повітряна фактура флейти.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. Відчуття часу</strong>
              <span>Лінійні такти 3/4 і 4/4 vs колові цикли (<em>Тала</em>), асиметричні 12/8-лінії чи дихаюча естетика пауз (<em>Ма</em>).</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>Що це дає твоєму слуху?</strong> Кожна традиція гартує власну суперсилу сприйняття: західна система тренує чуття функцій акордів і модуляцій; Макам і Раґа налагоджують твій <strong>мікротональний радар</strong> та точність інтонації у співі чи на струнних; Гамелан і африканська поліритмія звільняють від сухого підрахунку тактів і заземлюють ритм у тілі. Слухаючи інтервали в Lauscher, ти вчишся чути <em>живі зв’язки замість жорстких ярликів</em> — а ця цікавість відчиняє двері до будь-якої музичної культури світу.
        </div>
      </div>
    `},{"id":"art-mnemonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/><path d=\"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1.1 2h5.8c.1-.8.5-1.5 1.1-2A7 7 0 0 0 12 2z\"/></svg>","badgeClass":"badge-peach","title":"Музичні мнемоніки та підказки","subtitle":"Улюблені віршики й правила для квінтового кола, ключів, струн, інтервалів і ритму","tag":"Мнемоніки & Практика","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Мнемоніки &amp; Практика</span>
        <h2>Музичні мнемоніки: правила, що запам’ятовуються з першого разу</h2>
        <p class="article-lead">
          Чому кумедний віршик про кішку на таксі ми запам’ятовуємо за десять секунд, а сухий перелік знаків забуваємо за п’ять хвилин? Наш мозок обожнює <strong>образи, риму, асоціації та ритм</strong>. Тут зібрані найвідоміші мнемонічні підказки української музичної школи.
        </p>

        <h3>1. Квінтове коло та порядок дієзів і бемолів при ключі</h3>
        <p>
          Порядок появи семи дієзів (<strong>♯</strong>) і семи бемолів (<strong>♭</strong>) при ключі легко вивчити одним ритмічним віршиком, який читається вперед для дієзів і у зворотному напрямку для бемолів:
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Порядок 7 дієзів (♯): Фа – До – Соль – Ре – Ля – Мі – Сі</h5>
            <p>
              Класична рима з уроків сольфеджіо:<br>
              <strong>«<u>Фа</u> – <u>До</u> – <u>Соль</u> – <u>Ре</u> – <u>Ля</u> – <u>Мі</u> – <u>Сі</u> — сіла кішка на таксі!»</strong><br>
              Мажорні тональності за годинниковою стрілкою від До (0): <strong>Соль</strong> (1♯), <strong>Ре</strong> (2♯), <strong>Ля</strong> (3♯), <strong>Мі</strong> (4♯), <strong>Сі</strong> (5♯), <strong>Фа♯</strong> (6♯).
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Порядок 7 бемолів (♭): Сі – Мі – Ля – Ре – Соль – До – Фа</h5>
            <p>
              Той самий ряд, прочитаний <strong>навпаки</strong>:<br>
              <strong>«<u>Сі</u> – <u>Мі</u> – <u>Ля</u> – <u>Ре</u> – <u>Соль</u> – <u>До</u> – <u>Фа</u> — їде кішка з таксі назад!»</strong><br>
              Мажорні тональності проти годинникової стрілки: <strong>Фа</strong> (1♭), <strong>Сі♭</strong> (2♭), <strong>Мі♭</strong> (3♭), <strong>Ля♭</strong> (4♭), <strong>Ре♭</strong> (5♭), <strong>Соль♭</strong> (6♭).
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Два миттєві секрети визначення тональності за знаками при ключі</h4>
          <ul class="article-steps-list">
            <li><strong>Для дієзів (♯):</strong> <em>Останній дієз праворуч</em> — це завжди <strong>VII ступінь (увідний тон)</strong>. Піднімися від нього лише на <strong>півтону вгору</strong> — і отримаєш тоніку мажору! (Приклад: останній дієз <em>До♯</em> → півтону вище = <strong>Ре мажор</strong>).</li>
            <li><strong>Для бемолів (♭):</strong> <em>Передостанній бемоль</em> прямо називає мажорну тональність! (Приклад: 3 бемолі = Сі♭, <strong>Мі♭</strong>, Ля♭ → <strong>Мі♭ мажор</strong>. Лише 1♭ = <strong>Фа мажор</strong> запам’ятовується окремо).</li>
            <li><strong>Паралельний мінор:</strong> Відрахуй <strong>3 півтони (малу терцію) вниз</strong> від мажорної тоніки (До мажор → ля мінор, Соль мажор → мі мінор).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Відкрити інтерактивне квінтове коло</button>
        </div>

        <h3>2. Орієнтири на нотному стані: скрипковий, басовий та альтовий ключі</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Скрипковий ключ (ключ Соль) • Лінійки та проміжки</strong>
              <span>• Внутрішній завиток обіймає 2-гу лінійку: <strong>Соль першої октави (G4)</strong>.<br>• 4 проміжки між лінійками знизу вгору: <strong>Фа – Ля – До – Мі</strong> (у літерній нотації F–A–C–E це англійське слово <strong>«FACE»</strong> — обличчя!).<br>• 5 лінійок знизу вгору по терціях: <strong>Мі – Соль – Сі – Ре – Фа</strong>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Басовий ключ (ключ Фа) • Секрет зсуву на терцію</strong>
              <span>• Дві крапки охоплюють 4-ту лінійку: <strong>Фа малої октави (F3)</strong>.<br>• <strong>Швидке читання:</strong> Кожна нота в басовому ключі читається <strong>на дві сходинки (терцію) вище за назвою</strong>, ніж якби вона стояла на тому ж місці у скрипковому ключі!</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Альтовий ключ (ключ До) • Центральне До посередині</strong>
              <span>Середня стрілка ключа вказує точно на 3-тю (середню) лінійку = <strong>До першої октави (C4)</strong>.</span>
            </div>
          </div>
        </div>

        <h3>3. Відкриті струни: Гітара, Бас, Скрипка, Альт, Віолончель та Укулеле</h3>
        <p>
          Від найнижчої (найтовстішої) до найвищої (найтоншої) струни:
        </p>
        <ul class="article-steps-list">
          <li><strong>Гітара (6 струн: Мі – Ля – Ре – Соль – Сі – Мі / E – A – D – G – B – E):</strong> Всі сусідні струни налаштовані по <strong>чистих квартах</strong>, і лише між 3-ю (Соль) та 2-ю (Сі) струнами звучить <strong>велика терція</strong>!</li>
          <li><strong>Бас-гітара та Контрабас (4 струни: Мі – Ля – Ре – Соль / E – A – D – G):</strong> Чотири нижні струни гітари на октаву нижче (суцільні чисті кварти вгору).</li>
          <li><strong>Скрипка (4 струни: Соль – Ре – Ля – Мі / G – D – A – E):</strong> Чотири чисті квінти вгору (повторюють дієзний ряд після Фа й До!).</li>
          <li><strong>Альт і Віолончель (4 струни: До – Соль – Ре – Ля / C – G – D – A):</strong> Чотири чисті квінти вгору від ноти До.</li>
          <li><strong>Укулеле (Соль – До – Мі – Ля / G – C – E – A):</strong> Класичний стрій у До мажорі з високою 4-ю струною Соль.</li>
        </ul>

        <h3>4. Пісні-підказки для впізнавання інтервалів на слух</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Мала секунда (1 півтон) &amp; Велика секунда (2 півтони)</strong>
              <span>• <strong>Мала секунда:</strong> <em>Щелепи (Jaws)</em> вгору / <em>До Елізи</em> вниз.<br>• <strong>Велика секунда:</strong> <em>Happy Birthday</em> (після повтору першого тону) або початок мажорної гами.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ м2</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Мала терція (3 півтони) &amp; Велика терція (4 півтони)</strong>
              <span>• <strong>Мала терція:</strong> <em>Greensleeves</em> вгору / кування зозулі або <em>Hey Jude</em> вниз.<br>• <strong>Велика терція:</strong> <em>Oh When the Saints</em> вгору / <em>Summertime</em> вниз.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ в3</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Чиста кварта (5 півтонів) &amp; Тритон (6 півтонів)</strong>
              <span>• <strong>Чиста кварта:</strong> <em>Весільний марш («Here Comes the Bride»)</em> або <em>Amazing Grace</em>.<br>• <strong>Тритон (зб. 4 / зм. 5):</strong> <em>Сімпсони («The Simp-sons»)</em> або <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Тритон</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Чиста квінта (7 півтонів), Велика секста (9) &amp; Октава (12)</strong>
              <span>• <strong>Чиста квінта:</strong> <em>Зоряні війни (Star Wars)</em> або <em>Twinkle, Twinkle, Little Star</em> (від першого «twinkle» до другого).<br>• <strong>Велика секста:</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Октава:</strong> <em>Somewhere Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ ч5</button>
          </div>
        </div>

        <h3>5. Сім ладів, тризвуки та ритмічні слова</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>7 ладів за їхнім характерним ступенем</h5>
            <p>
              Від білих клавіш <strong>До – Ре – Мі – Фа – Соль – Ля – Сі</strong>:<br>
              <strong>Іонійський – Дорійський – Фригійський – Лідійський – Міксолідійський – Еолійський – Локрійський</strong>.<br>
              <strong>Як упізнати лад за одну секунду:</strong><br>
              • Мажор + висока <strong>♯4</strong> = <strong>Лідійський</strong><br>
              • Мажор + низька <strong>♭7</strong> = <strong>Міксолідійський</strong><br>
              • Мінор + світла <strong>♮6</strong> = <strong>Дорійський</strong><br>
              • Мінор + темна <strong>♭2</strong> = <strong>Фригійський</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Ритмічні слова &amp; формула тризвуків</h5>
            <p>
              <strong>Промовляй ритм складами замість рахунку:</strong><br>
              • Чверть (♩): <em>«Крок»</em> / <em>«Чай»</em><br>
              • Пара восьмих (♪♪): <em>«Ка-ва»</em> / <em>«Біг-ти»</em><br>
              • Тріоль (3 на долю): <em>«А-на-нас»</em><br>
              • Чотири шістнадцяті (4 на долю): <em>«Шо-ко-лад-ка»</em><br>
              <strong>Формула тризвуків (у півтонах):</strong><br>
              • <strong>Мажор = 4 + 3</strong> • <strong>Мінор = 3 + 4</strong><br>
              • <strong>Зменшений = 3 + 3</strong> • <strong>Збільшений = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `},{"id":"art-nashville-number-system","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3.5\" width=\"18\" height=\"17\" rx=\"2.5\"/><line x1=\"3\" y1=\"12\" x2=\"21\" y2=\"12\" opacity=\"0.55\"/><line x1=\"12\" y1=\"3.5\" x2=\"12\" y2=\"20.5\" opacity=\"0.55\"/><text x=\"7.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">1</text><text x=\"16.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"7.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">5</text><text x=\"16.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"5.8\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">6-</text></svg>","badgeClass":"badge-peach","title":"Система цифр Нешвілла","subtitle":"Як цифри замість назв акордів дозволяють гурту миттєво транспонувати пісню","tag":"Студія та практика","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Студійна практика й гармонія</span>
        <h2>Система цифр Нешвілла (Nashville Number System)</h2>
        <p class="article-lead">
          Уявіть студійну сесію: п’ятеро музикантів уперше чують пісню, за три хвилини записують аркуш із цифрами на кшталт <strong>1 – 5 – 6- – 4</strong>, і коли вокаліст каже <em>«Спробуймо на тон нижче!»</em>, ніхто не виправляє жодної цифри. Саме для цього виникла <strong>Nashville Number System</strong>.
        </p>

        <h3>1. Як з’явилася ця система?</h3>
        <p>
          Її коріння — у <strong>Нешвіллі кінця 1950-х</strong>, на легендарній <em>Music Row</em>:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Ніл Метьюз-молодший і The Jordanaires (кінець 1950-х):</strong> Бек-вокалісти Елвіса Преслі та зірок кантрі щодня підлаштовували вокальні партії під раптові зміни тональностей. Ніл Метьюз почав позначати гармонію простими цифрами ступенів гами.
          </li>
          <li>
            <strong>Чарлі Маккой і студійні ритм-секції (1960-ті):</strong> Мультиінструменталіст <strong>Чарлі Маккой</strong> поширив цей запис на всю ритм-секцію (гітара, бас, фортепіано, ударні). Під час 3-годинних сесій легендарної <em>Nashville A-Team</em> записували по 3–4 пісні без готових нот.
          </li>
          <li>
            <strong>Від студійного коду до світового стандарту:</strong> Один аркуш одразу працює в усіх 12 тональностях, тому система поширилася в попі, році, госпелі та живих виступах у всьому світі.
          </li>
        </ul>

        <h3>2. Як вона працює?</h3>
        <p>
          Замість фіксованих назв акордів ви нумеруєте <strong>7 ступенів мажорної гами</strong> від <strong>1 до 7</strong>, а тональність зазначаєте один раз угорі (наприклад, <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 — Три мажорні акорди (Тоніка, Субдомінанта, Домінанта)</strong>
              <span>Без додаткових знаків: у До мажорі це <strong>C (1)</strong>, <strong>F (4)</strong> і <strong>G (5)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- — Три мінорні акорди</strong>
              <span>Мінус (<strong>-</strong>) або <strong>m</strong> означає мінор: у До мажорі це <strong>Dm (2-)</strong>, <strong>Em (3-)</strong> і <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° — Зменшений ступінь (або 5/7)</strong>
              <span>7-й ступінь є зменшеним (у До: <strong>B°</strong>), але в попі й кантрі дуже часто використовують обернення <strong>5/7</strong> (G/B).</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Арабські цифри проти римських (I – V – vi – IV)</h4>
          <p>
            Гармонійний зміст однаковий, але в студії арабські цифри швидше писати від руки й легше читати з відстані (ніхто не сплутає <code>4</code> і <code>6-</code>, тоді як <code>iv</code> та <code>vi</code> легко переплутати).
          </p>
        </div>

        <h3>3. Головні символи в чартах (студійні позначення)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">Мінус (або m) = мінорний акорд</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">Слеш = акорд на іншому басі</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">Підкреслення = 2 акорди в одному такті (Split Bar)</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">Ромб = один удар і вільне звучання</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">Кружечок = зменшений тризвук</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">Push = випереджальний вступ (синкопа)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li><strong>1 цифра = 1 повний такт:</strong> Зазвичай 4 долі.</li>
          <li><strong>Мінорні пісні:</strong> У студіях їх часто записують відносно паралельного мажору (починаючи з <strong>6-</strong>).</li>
        </ul>

        <h3>4. Типові студійні барви й слеш-акорди</h3>
        <p>
          Крім 7 основних ступенів, у студійних чартах постійно трапляються ці шість прийомів (приклад у <strong>До мажорі</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row"><div><strong>1/3 (C/E) — Перше обернення</strong><span>Плавно поєднує <strong>1 → 1/3 → 4</strong> (C → C/E → F) висхідною басовою лінією.</span></div></div>
          <div class="song-cheat-row"><div><strong>4/5 (F/G) — Госпел-/поп-затримання</strong><span>Тепле «зависле» звучання перед розв’язанням у <strong>1</strong>.</span></div></div>
          <div class="song-cheat-row"><div><strong>5/7 (G/B) — Ввідний бас до 1</strong><span>Часто замінює 7° у спадному ході <strong>1 → 5/7 → 6-</strong>.</span></div></div>
          <div class="song-cheat-row"><div><strong>♭7 (B♭) — Рок- і кантрі-барва</strong><span>Міксолідійське запозичення (<strong>1 – ♭7 – 4 – 1</strong>).</span></div></div>
          <div class="song-cheat-row"><div><strong>4- (Fm) — Мінорна субдомінанта</strong><span>Перехід <strong>4 → 4- → 1</strong> миттєво додає теплої меланхолії.</span></div></div>
          <div class="song-cheat-row"><div><strong>2 (D мажор) — Подвійна домінанта → 5</strong><span>Без мінуса мажорна «2» енергійно тягне в <strong>5</strong> (D → G → C).</span></div></div>
        </div>

        <div class="article-highlight-box">
          <h4>Спробуйте наживо в інтерактивній діаграмі</h4>
          <p>
            Відкрийте <strong>інструмент Nashville Number System</strong>, щоб перемикати 12 тональностей і слухати ступені, або окремий <strong>Перекладач каподастра</strong> для перерахунку звучання, ладу й аплікатур:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Відкрити інструмент Nashville</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Відкрити перекладач каподастра</button>
        </div>
      </div>
    `},{"id":"art-review-mistakes","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 12a8.5 8.5 0 0 1 14.6-5.9L20.5 8.5\"/><path d=\"M20.5 3.5v5h-5\"/><path d=\"M20.5 12a8.5 8.5 0 0 1-14.6 5.9L3.5 15.5\"/><path d=\"M3.5 20.5v-5h5\"/><path d=\"M10 12.2l1.6 1.6 3-3.3\"/></svg>","badgeClass":"badge-sage","title":"Чому мої помилки повертаються?","subtitle":"Як Lauscher повторює те, що ти плутаєш, – і чому розподілене в часі навчання так добре працює","tag":"Навчання й метод","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Навчання з системою</span>
        <h2>Твої помилки – це твій особистий план занять</h2>
        <p class="article-lead">
          Можливо, ти вже помітив: щойно ти сплутав малу сексту з великою, а через кілька завдань та сама мала секста з’являється знову. Це не випадковість. Lauscher запам’ятовує, що ти плутаєш, і повертає це, доки воно не закріпиться, – без балів, без лічильників, тихо у фоні.
        </p>

        <h3>Що відбувається у фоні</h3>
        <ul class="article-steps-list">
          <li><strong>Спершу коротка пауза:</strong> Сплутаний елемент ніколи не повертається одразу, а щонайменше через 2–3 завдання. Так тобі доводиться справді його впізнати, а не просто пригадати останню відповідь.</li>
          <li><strong>Потім із дедалі більшими інтервалами:</strong> Після першої правильної відповіді минає 5–8 завдань, потім 8–11. Кожен проміжок трохи довший – саме так знання переходить у довготривалу пам’ять.</li>
          <li><strong>Доки справді не закріпиться:</strong> Елемент вважається засвоєним лише після 2 влучань з першої спроби. Якщо ти плутав його кілька разів, потрібно 3.</li>
          <li><strong>І з іншого боку:</strong> Відповідь, яку ти обрав помилково, теж з’явиться один раз. Кожна плутанина має дві сторони – ти тренуєш обидві.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>Так це може виглядати за одне заняття:</strong></div>
          <div>Завдання 4: ти чуєш малу сексту як велику. ✗</div>
          <div>Завдання 7: мала секста повертається – цього разу правильно. ✓</div>
          <div>Завдання 8: для порівняння один раз звучить велика секста.</div>
          <div>Завдання 14: ще раз мала секста – знову правильно. ✓ Засвоєно!</div>
        </div>

        <h3>Протягом днів: твої ваги слабких місць</h3>
        <p>
          Пам’ять заняття працює лише, поки застосунок відкритий. Щоб складні елементи не губилися після перезапуску, Lauscher також веде невеликі <strong>ваги слабких місць</strong>: кожна помилка збільшує вагу елемента, кожне влучання з першої спроби зменшує її. Під час звичайного випадкового вибору складні елементи таким чином випадають аж учетверо частіше.
        </p>
        <p>
          А оскільки прогрес справжній, ваги слабшають самі: через чотири дні стара помилка важить лише наполовину. Те, що ти тим часом засвоїв, саме повертається до звичайного набору.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Де це діє</h5>
            <p>У всіх вправах із фіксованими варіантами відповіді: інтервали, акорди, ступені каденцій, лади, сольфеджіо, читання нот, розміри й частотні смуги.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Де свідомо ні</h5>
            <p>Іспити залишаються чесно випадковими, а режим «Лише слухати» не оцінюється. Ваги зберігаються лише локально на твоєму пристрої і входять до резервної копії профілю.</p>
          </div>
        </div>

        <h3>Чому це так добре працює</h3>
        <ul class="article-steps-list">
          <li><strong>Інтервальне повторення:</strong> Герман Еббінгауз описав криву забування ще в XIX столітті. Відтоді дослідження пам’яті знову й знову це підтверджують: те, що повторюєш із дедалі більшими проміжками, пам’ятаєш набагато довше, ніж вивчене за один раз.</li>
          <li><strong>Пригадувати замість переслуховувати:</strong> Кожне повторення – маленький тест. Активне пригадування зміцнює слід у пам’яті сильніше, ніж просте переслуховування.</li>
          <li><strong>Потім слухати далі у фоні:</strong> Найкраще, мабуть, діє поєднання обох способів. Після вправ увімкни «Лише слухати», і нехай ті самі звуки лунають ще кілька хвилин, поки ти робиш щось інше.</li>
          <li><strong>Контраст загострює слух:</strong> Схожі звуки, почуті поруч, навчають твоє вухо саме тієї різниці, яка має значення.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Тест на слух: класична плутанина</h4>
          <p>Мала й велика секста відрізняються лише на півтон. Прослухай обидві поспіль і зверни увагу на забарвлення: м’яке й тужливе – чи відкрите й світле?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Мала секста</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Велика секста</button>
          </div>
        </div>

        <h3>Як отримати з цього максимум</h3>
        <ul class="article-steps-list">
          <li><strong>Не проскакуй помилки:</strong> Після неправильної відповіді скористайся кнопками порівняння A/B і свідомо прослухай обидва звуки.</li>
          <li><strong>Коротко й часто:</strong> Кілька коротких занять, розподілених на тиждень, ідеально пасують до зростаючих інтервалів.</li>
          <li><strong>Слухай, а не вгадуй:</strong> Чесна помилка допомагає більше, ніж щасливе влучання, – вона точно показує, де твоєму вуху ще потрібна практика.</li>
        </ul>
      </div>
    `},{"id":"art-modes-colors","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 20h4v-3.5h4V13h4V9.5h4V6\"/><circle cx=\"19\" cy=\"4.5\" r=\"1.6\"/><path d=\"M3 20h18\"/></svg>","badgeClass":"badge-lilac","title":"Чому дорійський лад звучить як Сантана?","subtitle":"Одна нота робить різницю: так ти впізнаєш лади за їхнім характерним звуком","tag":"Лади й звукове забарвлення","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Слухати лади</span>
        <h2>Сім барв із тих самих семи нот</h2>
        <p class="article-lead">
          Зіграй на фортепіано лише білі клавіші – раз від C до C, раз від D до D. Це абсолютно ті самі ноти, але одне звучить як дитяча пісенька, а друге – як <em>«Oye Como Va»</em> Сантани. Причина: коли зсувається тоніка, зсувається й «дім», а півтони потрапляють на інші місця. Саме це надає кожному ладу його барву.
        </p>

        <h3>Хитрість: завжди порівнюй із мажором чи мінором</h3>
        <p>
          Ніхто не вчить сім ладів на слух напам’ять. Тренований слух ставить собі два запитання: <strong>основний акорд звучить мажорно чи мінорно?</strong> А потім: <strong>яка одна нота відрізняється від звичайного мажору чи мінору?</strong> Ця нота – <strong>характерний звук</strong>, уся особистість ладу.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Лідійський = мажор із ♯4</h5>
            <p>Збільшена кварта відриває мажор від землі: ширяючий, зачарований, кінематографічний. Типовий для кіномузики Джона Вільямса, заставки <em>«Сімпсонів»</em> і Джо Сатріані.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ Характерний зворот</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ Маятник I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Міксолідійський = мажор із ♭7</h5>
            <p>Мала септима робить мажор земним, невимушеним і роковим – без нетерплячого ввідного тону. Його чути в <em>«Sweet Home Alabama»</em>, <em>«Norwegian Wood»</em> і незліченних рок- і фолк-рифах.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ Характерний зворот</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ Маятник I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Дорійський = мінор із ♮6</h5>
            <p>Велика секста освітлює мінор: невимушений, грувовий, трохи сповнений надії. <em>«Oye Como Va»</em>, <em>«So What»</em> Майлза Девіса й <em>«Scarborough Fair»</em> живуть ним.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ Характерний зворот</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ Маятник i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Фригійський = мінор із ♭2</h5>
            <p>Мала секунда одразу над тонікою звучить темно, по-іспанськи й загрозливо – її люблять фламенко й метал-рифи.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ Характерний зворот</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ Маятник i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>Сусіди з різницею в одну ноту</h3>
        <p>Найбільше плутанини виникає між двома ладами, що відрізняються лише однією нотою. Прослухай пари поспіль, завжди від C:</p>
        <p><strong>Іонійський ↔ Лідійський:</strong> лише кварта (F або F#)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C іонійський</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ C лідійський</button>
        </div>
        <p><strong>Іонійський ↔ Міксолідійський:</strong> лише септима (B або Bb)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ C іонійський</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ C міксолідійський</button>
        </div>
        <p><strong>Еолійський ↔ Дорійський:</strong> лише секста (Ab або A)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C еолійський</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ C дорійський</button>
        </div>
        <p><strong>Еолійський ↔ Фригійський:</strong> лише секунда (D або Db)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ C еолійський</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ C фригійський</button>
        </div>

        <h3>Від світлого до темного</h3>
        <p>
          Якщо впорядкувати сім ладів за кількістю знижених нот порівняно з лідійським, вийде драбина від найсвітлішого до найтемнішого звучання: <strong>Лідійський → Іонійський → Міксолідійський → Дорійський → Еолійський → Фригійський → Локрійський</strong>. Кожен крок праворуч знижує рівно одну ноту. Локрійський стоїть у самому низу: через зменшену квінту він не має стійкого основного акорду й трапляється майже лише в металі та джазі.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">До путівника ладами →</button>
        </div>

        <div class="article-highlight-box">
          <h4>Поради для тренування ладів</h4>
          <ul class="article-steps-list">
            <li><strong>Спершу виріши: мажор чи мінор:</strong> Терція над тонікою одразу ділить вибір навпіл.</li>
            <li><strong>Увімкни бурдон тоніки:</strong> Над витриманою тонікою ти значно чіткіше чуєш кожне тертя характерного звуку.</li>
            <li><strong>Наспівуй тоніку:</strong> Зверни увагу, яка нота здається «чужою, але гарною». Майже завжди це характерний звук.</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-frequency-words","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 21v-6\"/><path d=\"M5 11V3\"/><path d=\"M12 21v-9\"/><path d=\"M12 8V3\"/><path d=\"M19 21v-4\"/><path d=\"M19 13V3\"/><path d=\"M2.5 15h5\"/><path d=\"M9.5 8h5\"/><path d=\"M16.5 17h5\"/></svg>","badgeClass":"badge-peach","title":"Середина, гострота й повітря","subtitle":"Як звукорежисери говорять про частоти – і що означають смуги у вправах із продюсування","tag":"Продюсування й зведення","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Слухати частоти</span>
        <h2>Карта від 20 Гц до 20 кГц</h2>
        <p class="article-lead">
          У студії майже ніхто не каже: «Підніми, будь ласка, на 3 дБ на 2,5 кГц». Радше кажуть: «Гітарі бракує гостроти», «Мікс каламутний» або «Дай вокалу трохи повітря». За цими образами стоять досить точні частотні діапазони. Знаючи їх, ти одразу розумієш поради щодо зведення – і швидше розпізнаєш смуги у вправах із продюсування.
        </p>

        <p>
          Наше вухо чує приблизно від 20 Гц до 20 кГц, а верхня межа з віком знижується. Оскільки висоту звуку ми сприймаємо у співвідношеннях, а не лінійно, кожне подвоєння частоти – це октава: 63 → 125 → 250 → 500 Гц для вуха звучать як рівні кроки, хоча числа стрибають дедалі далі.
        </p>

        <div class="article-highlight-box">
          <h4>Тест на слух: крізь увесь спектр</h4>
          <p>Синусоїдальний тон рухається великими кроками від 63 Гц до 12 кГц. Для найглибших басів і найвищих верхів потрібні хороші навушники – динаміки телефону ледве їх відтворюють. Починай тихо!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Мандрівка синуса 63 Гц → 12 кГц</button>
        </div>

        <h3>Смуги та їхні прізвиська</h3>
        <p>Кожна кнопка відтворює рожевий шум – спершу рівний, потім із сильним підйомом у цій смузі, точнісінько як у вправі з еквалайзером. Зверни увагу, що змінюється, і знайди для цього власне слово.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Баси: фундамент і удар</h5>
            <p>Тут живуть бочка, бас і основні тони низьких інструментів. Суббас ти радше відчуваєш тілом, ніж чуєш. Забагато: гуде. Замало: тонко й без сили.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Нижня середина: тепло чи каламуть</h5>
            <p>Майже кожен інструмент має тут енергію, тож ця зона швидко накопичується. Трохи – тепло й повно, забагато – каламутно або «картонно». Саме тут у міксі найчастіше зрізають.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Середина: тіло й серцевина</h5>
            <p>Центр гітари, фортепіано й голосу. Забагато звучить гнусаво, бляшано або як телефон, замало – порожньо. Тут вирішується, чи залишиться інструмент упізнаваним.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Присутність: гострота й розбірливість</h5>
            <p>Тут наше вухо найчутливіше. Легкий підйом висуває вокал і гітару вперед і робить приголосні чіткішими. Забагато швидко стає жорстким, агресивним і втомливим.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Верхи: блиск і повітря</h5>
            <p>Близько 6–8 кГц сидять шиплячі й тарілки (забагато: різко й шипляче), вище – блиск і «повітря», завдяки яким мікс звучить відкрито й вишукано.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Чому слова замість чисел?</h3>
        <p>
          Числа точні, а слова описують те, що ти чуєш. До того ж кожне значення частоти насправді є областю: широкий еквалайзер (як на рівні 1 вправи з еквалайзером) впливає майже на октаву, хірургічний (рівень 3) – лише на вузьку смужку. Слово на кшталт «гострота» означає тому околицю, а не точну точку.
        </p>
        <div class="k-song-ref">
          <strong>Професійний трюк «boost &amp; sweep»:</strong> Звукорежисери сильно піднімають вузьку смугу й повільно ведуть її спектром, доки проблема чітко не вистрибне. Саме там вони зрізають. Вправа з еквалайзером тренує саме таке слухання.
        </div>

        <h3>Бережи слух</h3>
        <p>
          Частотний тренінг найкраще вдається на малій гучності. На великій гучності баси й верхи виступають сильніше, а вухо швидко втомлюється. Став гучність так, щоб поруч ще можна було нормально розмовляти, і роби перерву кожні 20–30 хвилин.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">До путівника з продюсування →</button>
        </div>
      </div>
    `},{"id":"art-temperament","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.5 2.5v8a3.5 3.5 0 0 0 7 0v-8\"/><path d=\"M12 14v7.5\"/><path d=\"M9.5 21.5h5\"/><path d=\"M18.5 5.5c1 1.2 1 3 0 4.2\"/><path d=\"M20.8 3.8c2 2.2 2 5.4 0 7.6\"/></svg>","badgeClass":"badge-sage","title":"Чому фортепіано навмисно розстроєне?","subtitle":"Чистий і рівномірно темперований стрій, піфагорова кома і що означає «Sweetened» у тюнері","tag":"Стрій та акустика","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Стрій та акустика</span>
        <h2>Компроміс, який ти чуєш щодня</h2>
        <p class="article-lead">
          Строго кажучи, щойно налаштоване фортепіано трохи розстроєне майже в усіх інтервалах – і це повністю навмисно. Лише так на одній клавіатурі можна грати в усіх 24 мажорних і мінорних тональностях. За цим стоїть математична задача, що займає музикантів понад 2000 років.
        </p>

        <h3>Чисті інтервали: прості співвідношення</h3>
        <p>
          Коли два звуки разом звучать особливо спокійно, їхні частоти утворюють просте співвідношення: октава <strong>2 : 1</strong>, квінта <strong>3 : 2</strong>, велика терція <strong>5 : 4</strong>. Їхні обертони тоді точно збігаються, і нічого не б’ється.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">До статті «Консонанс і дисонанс» →</button>
        </div>

        <h3>Проблема: дванадцять квінт не замикаються</h3>
        <p>
          Склади дванадцять чистих квінт одна на одну (C – G – D – A – E – …), і ти знову дійдеш до C, на сім октав вище. Теоретично. Насправді вежа з квінт трохи зависока: (3/2)¹² дає приблизно 129,75, а сім октав – рівно 2⁷ = 128. Ця різниця приблизно в 23,5 цента – майже чверть півтону – називається <strong>піфагоровою комою</strong>.
        </p>
        <div class="article-highlight-box">
          <h4>Тест на слух: кома</h4>
          <p>Спершу звичайне C, потім обидва разом: C наприкінці дванадцяти чистих квінт (перенесене у вихідну октаву) разом з оригіналом. Це биття – різниця, яка має десь зникнути в системі.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Оригінальне C</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ C із квінт + оригінальне C</button>
          </div>
        </div>

        <h3>Рішення: усі півтони однакові</h3>
        <p><strong>Рівномірна темперація</strong> справедливо розподіляє кому між усіма дванадцятьма квінтами. Кожен півтон має однаковий розмір (100 центів). Наслідки:</p>
        <ul class="article-steps-list">
          <li><strong>Квінти:</strong> трохи менш ніж на 2 центи замалі – практично чисті. Ти чуєш щонайбільше повільне биття.</li>
          <li><strong>Великі терції:</strong> приблизно на 14 центів завеликі. Уважно слухаючи, помітиш у звучанні швидке тремтіння.</li>
          <li><strong>Натомість:</strong> кожна тональність звучить однаково добре, а модуляція й транспонування можливі без обмежень.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Тест на слух: чисто чи рівномірно</h4>
          <p>Зверни увагу на швидке тріпотіння в темперованій терції – у чистій терції звучання стоїть на місці. У квінт різниця значно менша.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Чиста велика терція (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Темперована велика терція</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Чиста квінта (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Темперована квінта</button>
          </div>
        </div>

        <h3>Короткий погляд в історію</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Піфагорів (Середньовіччя)</h5>
            <p>Чисті квінти, але дуже різкі терції – пасує до музики, що спирається переважно на квінти й октави.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Середньотоновий (Ренесанс і ранній бароко)</h5>
            <p>Чисті великі терції, але непридатна «вовча квінта». Далекі тональності звучали фальшиво, і їх уникали.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Добре темперований і рівномірний</h5>
            <p><em>Das Wohltemperierte Klavier</em> Баха (1722) показав, що грати можна в усіх 24 тональностях – ще з легкими відмінностями забарвлення. Повністю рівномірний стрій поширився в XIX столітті й сьогодні є стандартом.</p>
          </div>
        </div>

        <h3>До чого тут тюнер</h3>
        <ul class="article-steps-list">
          <li><strong>Рівномірний:</strong> стандартне налаштування. Кожна струна налаштовується на свою висоту в рівномірній темперації.</li>
          <li><strong>Sweetened (гітара, в «Інтонація»):</strong> Лади розміщені для рівномірного строю, але під час притискання натяг струни й тиск пальця трохи підвищують багато нот. Тому Sweetened опускає більшість струн на 0,5 – трохи більше ніж 2 центи, а струна B залишається еталоном. Відкриті акорди в першій позиції так звучать повніше.</li>
          <li><strong>Railsback (фортепіано, в «Розтягнення»):</strong> Струни фортепіано жорсткі, тож їхні обертони трохи зависокі. Тому настроювачі розтягують октави: баси нижче, верхи вище – на краях аж до 30 центів. Крива названа на честь фізика О. Л. Рейлсбека (O. L. Railsback).</li>
          <li><strong>Камертон:</strong> 440 Гц для A – міжнародний стандарт. Багато оркестрів налаштовуються трохи вище, на 442 чи 443 Гц, барокові ансамблі часто нижче, на 415 Гц. У тюнері ти встановлюєш це повзунком A.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Відкрити тюнер →</button>
        </div>
      </div>
    `},{"id":"art-jazz-voicings","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 19h18M3 12h18M3 5h18\"/><circle cx=\"7\" cy=\"19\" r=\"2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"currentColor\"/><circle cx=\"17\" cy=\"5\" r=\"2\" fill=\"currentColor\"/></svg>","badgeClass":"badge-peach","title":"Слухати джазові войсінги","subtitle":"Як терція і септима формують звучання та коли вирішальною є квінта","tag":"Джазова гармонія","render":() => `
      <div class="article-body">
        <h2>Один акорд, два войсінги</h2>
        <p class="article-lead">Войсінг — це спосіб розподілу тонів акорду між голосами. Послухай C7 двічі. Основний тон C залишається в басу. Яка нота переміщується вгору?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Тісний C7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Широкий C7</button>
          <p>Терція E стрибає на октаву вгору. Тепер мала септима опиняється під терцією. У міжнародній системі запису ця нота називається B♭, а в німецькій — B.</p>
        </div>
        <h3>Що можна опустити</h3>
        <p>Обидва приклади обходяться без квінти G. Над C велика терція та мала септима вже самі по собі дають почути C7. Підвищ септиму на півтон — і вийде Cmaj7. Додай D, велику нону, щоб отримати Cmaj9.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cmaj9 без квінти</button>
        <h3>Коли вирішує один півтон</h3>
        <p>Наступні два акорди мають однакові основний тон, малу терцію та малу септиму. Простеж за квінтою G серед інших нот. У другому прикладі вона знижується на півтон.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>Саме ця зменшена квінта робить напівзменшений акорд виразно чутним.</p>
        </div>
        <p>Щоб більше потренувати maj9, 7♭9 і 7♯9, спробуй рівень 4 у режимі «Акорди (Одночасні)».</p>
      </div>`},{"id":"art-jazz-progressions","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 8h4m3 4h4m3 4h4M3 14h4m3 4h4m3 4h4M3 2h4m3 4h4m3 4h4\"/></svg>","badgeClass":"badge-sage","title":"Слухання джазових послідовностей","subtitle":"Від ii–V–I до зворотів turnaround і тритонової заміни","tag":"Джазова гармонія","render":() => `
      <div class="article-body">
        <h2>Два шляхи до до мажору</h2>
        <p class="article-lead">Стеж за басом. Він починається з D чи з F? Обидві послідовності через G7 повертаються до тоніки Cmaj7. Ці приклади звучать одразу. У вправі ти спершу почуєш тоніку для орієнтації.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 будується на другому ступені. Послідовність ii7–V7–Imaj7 скорочено називають ii–V–I. Нота F із Dm7 лишається в G7, а потім опускається на півтон до E. У другому прикладі бас стартує з четвертого ступеня.</p>
        </div>
        <h3>У мінорі</h3>
        <p>Над D ти тепер чуєш F, A♭ і C. Зменшена квінта A♭ перетворює Dm7 на напівзменшений акорд (iiø7). Порівняй його з Fm7 (iv7). Тут G7 розв'язується у простий тризвук до мінору.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>Зворот turnaround веде назад до початку</h3>
        <p>Послухай послідовність двічі поспіль. Відкрите завершення на G7 знову тягне до Cmaj7. У другому прикладі терція акорду Am7 підіймається з C до C♯. Так vi7 стає побічною домінантою A7 (VI7), що веде до Dm7.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Тритонова заміна</h3>
        <p>Заміни G7 на D♭7 (♭II7). Їхні основні тони G і D♭ розташовані на відстані тритону. Терція й септима G7 — B і F — продовжують звучати. У D♭7 звук B записують як C♭. Терція та септима міняються ролями. Бас спускається на два півтони від D через D♭ до C.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – D♭7 – Cmaj7</button>
      </div>`},{"id":"art-jazz-phrasing","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V6l10-2v12\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"16\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"Джазове фразування та свінг","subtitle":"Акордові звуки, хроматичні підходи, синкопи та рівні й свінгові восьмі","tag":"Джаз і мелодія","render":() => `
      <div class="article-body">
        <h2>Акордові та цільові звуки</h2>
        <p class="article-lead">Джазова мелодія рідко блукає гамою навмання. Вона прямує до виразних опорних тонів гармонії — насамперед терції та септими. Коли мотив над Cmaj7 зупиняється на великій септимі B, одразу відчувається впізнаване джазове забарвлення.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Мотив над Cmaj7 (цільовий тон B)</button>
          <p>Спершу зафіксуй початковий тон, а потім прислухайся, на якому акордовому звуці завершується фраза.</p>
        </div>
        <h3>Хроматичні підходи й синкопи</h3>
        <p>Щоб надати руху до цільового тону більшого тяжіння, перед ним часто ставлять позагамовий півтон — наприклад, F♯ перед G або E♭ перед E. Водночас джазові фрази охоче акцентують слабкі долі та лігують їх через наступну долю. Такі синкопи надають лінії руху вперед.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Синкопа та хроматичний підхід</button>
        <h3>Фразування над ii–V–I</h3>
        <p>У послідовності Dm7 – G7 – Cmaj7 провідні звуки з’єднуються півтоном: F (септима G7) плавно розв’язується в E (терцію Cmaj7). Якщо під час диктанту спершу стежити за акордами, цільові звуки чути значно легше.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ Рівна фраза над ii–V–I</button>
        <h3>Рівні восьмі та свінг — один запис, інше виконання</h3>
        <p>У джазовій нотації свінгові восьмі майже завжди записують як звичайні рівні восьмі. Характерне відчуття «довга–коротка» виникає під час виконання всередині долі, тоді як паузи, ліги, тактові риски й акомпанемент залишаються метрично сталими.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Та сама фраза: рівно</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Та сама фраза: свінг</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Лише свінгова мелодія</button>
          <p><strong>Практична примітка:</strong> використане тут співвідношення 2:1 (як тріоль із чвертки й восьмої) — це спрощена навчальна модель для розвитку слуху. У живій джазовій музиці свінг ніколи не є жорсткою сіткою: залежно від темпу, стилю й виразності він може бути м’якшим, глибшим або рівнішим. У диктанті в обох випадках записуються ті самі восьмі.</p>
        </div>
      </div>`},{"id":"art-enharmonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.5 5v14M9.5 4v14M3 10l9-2M3 15.5l9-2\"/><path d=\"M16 3.5V19c3-1.6 5-3.6 5-5.7 0-2.6-3.2-2.9-5-.6\"/></svg>","badgeClass":"badge-lilac","title":"Енгармонізм: чи F♯ — це те саме, що G♭?","subtitle":"Одна клавіша, дві назви: чому запис показує, куди прагне звук","tag":"Гармонія та нотація","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Гармонія та нотація</span>
        <h2>Одна клавіша, дві назви</h2>
        <p class="article-lead">
          Між F і G на фортепіано є лише одна чорна клавіша. Іноді вона зветься F♯, іноді G♭. Звуки, які звучать однаково, але записуються по-різному, називають <strong>енгармонічно рівними</strong>. Заміну однієї назви іншою називають <strong>енгармонічною заміною</strong>.
        </p>

        <h3>Ці звуки ділять одну клавішу</h3>
        <ul class="article-steps-list">
          <li><strong>Чорні клавіші:</strong> C♯ = D♭, D♯ = E♭, F♯ = G♭, G♯ = A♭, A♯ = B♭. У німецькій традиції B♭ називають просто B.</li>
          <li><strong>Білі клавіші:</strong> E♯ = F, F♭ = E, B♯ = C, C♭ = B. Отже, білі клавіші теж можуть мати знак альтерації.</li>
          <li><strong>Подвійні знаки:</strong> F із дубль-дієзом = G, B із дубль-бемолем = A.</li>
        </ul>

        <h3>Чому однієї назви замало</h3>
        <p>
          Мажорні й мінорні гами використовують кожну назву ноти рівно один раз. Тому ре мажор записують D – E – <strong>F♯</strong> – G – A – B – C♯. Із G♭ у гамі було б дві різні G і жодної F. У ре-бемоль мажорі навпаки: D♭ – E♭ – F – <strong>G♭</strong> – A♭ – B♭ – C. Тут порядок порушила б F♯.
        </p>
        <p>
          Те саме стосується акордів. Тризвуки будують із терцій, тобто беруть назви нот через одну. До мінор записують C – E♭ – G. C – D♯ – G звучить на фортепіано так само, але вже не схоже на тризвук.
        </p>

        <h3>Запис показує напрямок</h3>
        <p>
          Дієз часто вказує вгору, бемоль часто вниз: G♯ прагне до A, A♭ до G. Послухай спершу саму клавішу, а потім у двох контекстах.
        </p>
        <div class="article-highlight-box">
          <h4>Тест на слух: G♯ чи A♭?</h4>
          <p>Середній акорд обидва рази містить ту саму клавішу. У ля мінорі це терція акорду E7, і як ввідний тон вона тягнеться вгору до A. У до мажорі це терція фа мінору, і вона сходить униз до G.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ Лише звук</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ Як G♯: Am – E7 – Am</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ Як A♭: C – Fm – C</button>
          </div>
        </div>
        <p>
          Так само змінюються й назви інтервалів. F – A♭ — це <strong>мала терція</strong>, F – G♯ — це <strong>збільшена секунда</strong>. Обидва інтервали охоплюють три півтони. Слух вирішує за контекстом, а ноти фіксують це рішення.
        </p>

        <h3>Один тритон, дві цілі</h3>
        <p>
          З тритоном стає особливо цікаво. Клавіші B і F входять до G7, а записані як C♭ і F — також до D♭7. Обидва акорди мають спільне найнапруженіше ядро, але розв’язуються в зовсім різні тональності.
        </p>
        <div class="article-highlight-box">
          <h4>Тест на слух: та сама напруга, два розв’язання</h4>
          <p>B – F — це зменшена квінта, вона стискається до C – E. C♭ – F — це збільшена кварта, вона розширюється до B♭ – G♭.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ Лише тритон</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ G7 → C</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ D♭7 → G♭</button>
          </div>
        </div>
        <p>
          Композитори використовують цю двозначність, щоб несподівано перейти в далекі тональності. Це називається <strong>енгармонічна модуляція</strong>. У джазі G7 часто замінюють одразу на D♭7. Це <strong>тритонова заміна</strong>.
        </p>

        <h3>Тональності теж мають двійників</h3>
        <p>
          Фа-дієз мажор (6 ♯) і соль-бемоль мажор (6 ♭) лежать на тих самих клавішах і зустрічаються внизу квінтового кола. В інших парах зазвичай перемагає запис із меншою кількістю знаків: ре-бемоль мажор (5 ♭) замість до-дієз мажору (7 ♯), сі мажор (5 ♯) замість до-бемоль мажору (7 ♭).
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">До квінтового кола →</button>
        </div>

        <h3>Чи справді вони завжди звучать однаково?</h3>
        <p>
          На фортепіано й клавішних так, бо рівномірна темперація робить усі півтони однаковими. У чистому строї ні: піднімись від C на дві чисті великі терції, і ти дійдеш до G♯. A♭ лежить на чисту велику терцію нижче від верхнього C і звучить приблизно на 41 цент вище, тобто майже на пів півтону.
        </p>
        <div class="article-highlight-box">
          <h4>Тест на слух: чистий G♯ проти чистого A♭</h4>
          <p>Спершу порівняй окремі звуки. Разом вони виразно труться один об одного.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ Чистий G♯</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ Чистий A♭</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ Обидва разом</button>
          </div>
        </div>
        <p>
          Тому деякі органи й клавесини епохи Відродження та бароко мали розділені чорні клавіші. Ті, хто співає або грає на смичкових, і сьогодні пристосовують висоту звуку до контексту. У мелодіях ввідний тон, як-от G♯, часто ще ближче підходить до своєї цілі й стає вищим за A♭.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">До статті про стрій →</button>
        </div>

        <h3>Як знайти правильний запис</h3>
        <ul class="article-steps-list">
          <li><strong>Перевір тональність:</strong> Якщо звук належить до гами, використовуй знак цієї гами.</li>
          <li><strong>Перевір акорд:</strong> Записуй тризвуки й септакорди так, щоб вони складалися з терцій.</li>
          <li><strong>Перевір напрямок:</strong> Хроматичні прохідні звуки вгору зазвичай пишуть із ♯ (F – F♯ – G), а вниз із ♭ (G – G♭ – F).</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">Переглянути знаки альтерації на нотному стані →</button>
        </div>
      </div>
    `},{"id":"art-check-tabs","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 5h18M3 10h18M3 15h6M3 20h6\"/><path d=\"m12.5 17.5 3 3 5.5-6\"/></svg>","badgeClass":"badge-peach","title":"Чи правильна ця табулатура?","subtitle":"П’ять кроків, щоб перевірити на слух, чи правильні цифри","tag":"Практика","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Практика</span>
        <h2>Чи правильна ця табулатура?</h2>
        <p class="article-lead">Табулатури в інтернеті часто записують фанати на слух. Деякі дуже точні, а в інших є неправильні цифри. За п’ять кроків ти дізнаєшся, чи можна довіряти табулатурі.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Наш приклад</h4>
          <p>Так риф записано в табулатурі. Коли його грають, в одному місці він звучить інакше. Чи знайдеш його, перш ніж читати далі?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Записано</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Зіграно</span></button>
          </div>
        </div>

        <h3>1. З’ясуй стрій і каподастр</h3>
        <p>Спершу подивися на початок табулатури. Там зазвичай вказано стрій і лад каподастра. Якщо <strong>все звучить однаково зависоко або занизько</strong>, цифри, мабуть, правильні, а бракує лише каподастра або строю.</p>
        <div class="article-highlight-box tab-example">
          <h4>Ті самі позиції, з каподастром і без</h4>
          <p>З каподастром на 2-му ладу весь риф звучить на цілий тон вище.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Без каподастра</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Каподастр на 2-му ладу</span></button>
          </div>
        </div>

        <h3>2. Порівняй перший звук</h3>
        <p>Зіграй лише перший звук і проспівай його. Потім послухай початок запису. Це той самий звук? Решту варто перевіряти лише тоді, коли початок правильний.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">Перший звук</span></button>
        </div>

        <h3>3. Стеж за мелодією</h3>
        <p>Наспівуй мелодію й веди пальцем по табулатурі. Коли палець переходить на вищу струну або вищий лад, мелодія зазвичай іде вгору. Увага, коли змінюється струна: 5-й лад струни A звучить так само, як відкрита струна D.</p>

        <h3>4. Простукай ритм</h3>
        <p>У багатьох табулатурах з інтернету немає ритму. Простукуй його разом із записом і промовляй цифри. Так ти помітиш, які звуки короткі.</p>
        <div class="article-highlight-box tab-example">
          <h4>Ті самі цифри, інший ритм</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Наш риф</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Інший ритм</span></button>
          </div>
        </div>

        <h3>5. Перевір підозрілі місця по одному</h3>
        <p>Якщо щось звучить не так, зіграй лише цей звук і попередній. Потім спробуй на один лад вище й на один нижче. Часто йдеться лише про один лад або сусідню струну.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>Відповідь</h4>
          <p>Третій звук був неправильний: у табулатурі стояв 2-й лад струни A, а грають 3-й лад.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Записано</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Зіграно</span></button>
          </div>
        </div>

        <h3>Твоя позиція теж може бути іншою</h3>
        <p>Той самий звук часто можна зіграти в кількох місцях. Якщо хтось у відео грає не там, де вказано в табулатурі, обидва варіанти можуть бути правильними. Головне — те, що ти чуєш.</p>

        <div class="article-highlight-box">
          <h4>Табулатури давніші, ніж ти думаєш</h4>
          <p>Лютністи писали табулатурою ще понад 500 років тому. У 1507 році у Венеції вийшли перші друковані лютневі книги Франческо Спіначіно. В Італії найвища струна тоді зазвичай була <strong>внизу</strong>. У Франції замість цифр писали <strong>літери</strong>: a — відкрита струна, b — 1-й лад. Іспанець Луїс де Мілан у 1536 році писав цифри й розмістив найвищу струну вгорі, як сьогодні.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Теорія: Табулатура →</button>
        </div>
      </div>
    `},{"id":"art-piano-comping","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M9 13v7M15 13v7\"/><path d=\"M7.5 4v9h3V4M13.5 4v9h3V4\"/></svg>","badgeClass":"badge-sage","title":"Фортепіано: від аркуша з акордами до пісні","subtitle":"Чому бас у лівій і тризвук у правій ще не звучать як пісня","tag":"Фортепіанна практика","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Практика</span>
        <h2>Від аркуша з акордами до пісні</h2>
        <p class="article-lead">Акорди ти знаєш. Лівою граєш бас, правою тризвук, а все одно звучить не як пісня. Справа не в твоїх акордах. На аркуші з акордами бракує більшості того, що ти чуєш у записі.</p>
        <p>Бракує руху баса, розташування звуків, ритму, вставок і розвитку. Тут вони додаються одне за одним, шар за шаром, завжди на тих самих чотирьох акордах.</p>
        <div class="article-highlight-box comping-example">
          <h4>Обидва рази на аркуші стоїть C, G, Am, F</h4>
          <p>Спершу послухай обидві версії. На схемі кожен рядок — це одна клавіша, від високої до низької, а поля показують, коли вона звучить. Торкнися акорду, щоб почути лише цей такт.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Як на аркуші</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Як у пісні</span></button>
          </div>
        </div>
        <h3>1. Спершу слухай: хто що грає?</h3>
        <p>У записі зазвичай грає цілий гурт, а в тебе дві руки. Тож не відтворюй усе, а перенеси найважливіше.</p>
        <ul class="article-steps-list">
          <li><strong>Бас і бочка</strong> переходять до лівої руки.</li>
          <li><strong>Малий барабан або плескання</strong> стають акцентами в правій, зазвичай на 2 і 4.</li>
          <li><strong>Хай-хет або гітара</strong> стають тихими звуками між долями, часто великим пальцем.</li>
          <li><strong>Струнні та педи</strong> стають витриманими звуками й педаллю.</li>
          <li><strong>Риф, який усі впізнають,</strong> іде нагору в праву руку.</li>
          <li><strong>Спів</strong> ти не граєш. Ти залишаєш йому місце.</li>
        </ul>
        <p>Послухай приспів тричі: раз лише бас, раз лише ударні й раз те, що хочеться наспівувати. Вибери з цього <strong>одну басову лінію, один ритм і одну впізнавану деталь</strong>. Більше потрібно рідко.</p>
        <h3>2. Ліва рука: бас кудись прямує</h3>
        <p>Якщо ставити на 1 лише основний тон, виходять чотири окремі акорди. У пісні бас грає лінію, яка їх поєднує. Для цього є три способи:</p>
        <ul class="article-steps-list">
          <li><strong>Взяти ритм бочки.</strong> Дуже поширений — 1, «2 і», 3.</li>
          <li><strong>Іти кроками, а не стрибати.</strong> В акорді G візьми в басу B (сі), і лінія піде C, B, A. На аркуші це записують як G/B.</li>
          <li><strong>Зіграти з’єднувальний звук просто перед зміною.</strong> Тут G веде від A до F, а потім від F назад до C.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Від основного тону до лінії</h4>
          <p>Права рука не змінюється. Змінюється лише ліва.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Лише основні тони</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Басова лінія</span></button>
          </div>
        </div>
        <h3>3. Права рука: барва замість тризвуку</h3>
        <p>У поппіснях простий тризвук чути рідше, ніж здається з аркуша. Різницю роблять три речі:</p>
        <ul class="article-steps-list">
          <li><strong>Один звук лишається на місці.</strong> Тут G пасує до всіх чотирьох акордів. Am стає Am7, а F без своєї терції A звучить відкрито й широко (Fsus2).</li>
          <li><strong>Подвоєні звуки зникають.</strong> Якщо B уже в басу, у правій руці він не потрібен.</li>
          <li><strong>Найвищий звук важить найбільше.</strong> Його чути як маленьку мелодію, тут C, D, C, C. Якщо він сперечається зі співом, пошукай інше розташування.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Тризвук чи відкрите звучання?</h4>
          <p>Басова лінія та сама. У правій руці рухається лише те, що мусить рухатися.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Тризвуки</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Відкрите звучання</span></button>
          </div>
        </div>
        <h3>4. Обидві руки грають один ґрув</h3>
        <p>Саме тут найчастіше виникають труднощі. Багато хто вчить праву й ліву окремо, а потім поєднує. Але ґрув народжується лише <strong>між</strong> руками. Тому розділи праву руку: верхні звуки припадають на долі, а великий палець тихо грає між ними. Разом із басом це дає рівні вісімки, як на хай-хеті.</p>
        <p>Спершу простукай це на столі й промовляй: «разом, палець, верх, разом, разом, палець, верх, палець». Клавіші додавай лише тоді, коли все йде плавно.</p>
        <div class="article-highlight-box comping-example">
          <h4>Витримано чи з ґрувом?</h4>
          <p>Ті самі звуки, лише інакше розподілені в такті.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Витримані акорди</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">З ґрувом</span></button>
          </div>
        </div>
        <h3>5. Акорд приходить раніше, ніж здається</h3>
        <p>У багатьох поппіснях акорд змінюється не на 1, а вже на «4 і». Бас усе одно вступає на 1. Цей маленький зсув додає руху, а без нього пісня може звучати скуто. Пунктирна рамка на схемі позначає звук, який ще тягнеться з попереднього такту.</p>
        <div class="article-highlight-box comping-example">
          <h4>На 1 чи раніше?</h4>
          <p>Прислухайся до переходу між тактами. Ранню зміну спершу вчи лише в одному місці, наприклад перед F.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Зміна на 1</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Раніше</span></button>
          </div>
        </div>
        <h3>6. Грай у паузах</h3>
        <p>Коли ніхто не співає, фортепіано може відповісти. Достатньо трьох-п’яти звуків, і останній веде до наступного акорду. У до мажорі <strong>C, D, E, G і A</strong> пасують до всіх чотирьох акордів. Якщо в пісні є відомий риф, грай його замість власної вставки. Він швидше за будь-який гарний акорд підкаже, що це за пісня.</p>
        <div class="article-highlight-box comping-example">
          <h4>Четвертий такт відповідає</h4>
          <p>На схемі показано такт зі вставкою.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Без вставки</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Зі вставкою</span></button>
          </div>
        </div>
        <h3>7. Куплет і приспів — не одне й те саме</h3>
        <p>Часто всю пісню повертаються ті самі кілька акордів. Розвиток тримається на чотирьох речах: скільки звуків, як високо, як гучно й наскільки рухливий бас.</p>
        <ul class="article-steps-list">
          <li><strong>Вступ:</strong> риф або лише верхні звуки.</li>
          <li><strong>Куплет:</strong> довгий бас, мало звуків, багато місця для тексту.</li>
          <li><strong>Перед приспівом:</strong> вступає ґрув і стає гучнішим. Або ти залишаєш одну долю тиші.</li>
          <li><strong>Приспів:</strong> октави в лівій (якщо рука мала, окремі басові звуки), повні акорди в правій, акценти на 2 і 4.</li>
          <li><strong>Останній куплет або бридж:</strong> ще раз майже нічого. Тоді останній приспів справить враження.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Чотири такти куплету, чотири такти приспіву</h4>
          <p>В обох частинах ті самі акорди й той самий темп.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Куплет, потім приспів</span></button>
          </div>
        </div>
        <h3>8. Якого типу твоя пісня?</h3>
        <p>Не кожна пісня гойдається вісімками. Басову лінію й розташування залишай, змінюй лише ритм. Названі пісні показують манеру гри. Приклади — це наші власні маленькі малюнки.</p>
        <div class="article-highlight-box comping-example">
          <h4>Розкладені шістнадцяті</h4>
          <p>Ти чуєш рівне перебирання, як у «Someone Like You» Адель. Права рука чергує низ, верх, середину, верх над довгим басом. Акцент падає лише на перший звук кожної четвірки.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Розкладені шістнадцяті</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Три, три, два</h4>
          <p>Ти чуєш малюнок, що кружляє і тягне проти долі, як у «Clocks» гурту Coldplay. Поділи вісім вісімок на 3 + 3 + 2 і щоразу акцентуй найвищий звук. Нога при цьому рівно відбиває чверті.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Три, три, два</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Балада на шість восьмих</h4>
          <p>Можна рахувати «1 2 3 4 5 6» і погойдуватися на 1 і 4, як у «Hallelujah» Леонарда Коена. Бас вступає на 1 і 4, а права рука йде акордом угору й назад униз.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Балада на шість восьмих</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Гітарна пісня</h4>
          <p>В оригіналі звучить переважно гітара. Перенеси її бій, а не тримай тризвуки. Дуже поширений — «вниз, вниз вгору, вгору вниз вгору»: права на 1, 2, «2 і», «3 і», 4, «4 і». На 3 удару немає, тому там вступає ліва рука.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Гітарна пісня</span></button>
          </div>
        </div>
        <h3>Як братися за нову пісню</h3>
        <ol class="article-steps-list">
          <li><strong>Слухати:</strong> приспів тричі, як вище. Познач на аркуші, де грає бас і чи змінюється акорд на 1, чи раніше.</li>
          <li><strong>Бас:</strong> грай лише басову лінію й наспівуй мелодію.</li>
          <li><strong>Розташування:</strong> знайди звук, який може лишатися на місці, і запиши найвищі звуки.</li>
          <li><strong>Ґрув:</strong> повторюй його по колу лише на двох акордах, повільно, доки зможеш при цьому розмовляти.</li>
          <li><strong>Пісня:</strong> зіграй усе від початку до кінця. Потім розрідь куплет, а риф і вставки додай наостанок.</li>
        </ol>
        <h3>Коли не виходить</h3>
        <ul class="article-steps-list">
          <li><strong>Забагато всього одразу:</strong> прибирай шари в такому порядку: вставки, ранні зміни, великий палець. Бас залишається.</li>
          <li><strong>Ґрув спотикається на зміні:</strong> вчи лише стик, тобто останню долю такту й першу наступного.</li>
          <li><strong>Звучить скуто:</strong> перевір гучність. Звук тримають бас і верхні звуки, а великий палець ледь чути.</li>
          <li><strong>Звучить каламутно:</strong> на кожному новому басовому звуці піднімай педаль і одразу натискай знову. А внизу лівою рукою грай окремі звуки, квінти чи октави замість тісних тризвуків.</li>
          <li><strong>Під час співу все розсипається:</strong> повернися на шар назад, доки одне й друге піде разом.</li>
          <li><strong>Ніхто не співає:</strong> грай мелодію вгорі правою рукою, а під нею на долях один чи два звуки акорду. Звуки між ними бере на себе ліва рука.</li>
          <li><strong>Усе одно звучить неправильно:</strong> довіряй вуху більше, ніж аркушу. В акордах з інтернету часто бракує басових звуків і швидких змін.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Інструмент: Клавіатура →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Теорія: Співай і грай →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Стаття: Феномен 4 акордів →</button>
        </div>
      </div>
    `},{"id":"art-earworms","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12a9 9 0 1 1-2.6-6.4\"/><polyline points=\"18.4 2.6 18.4 5.6 15.4 5.6\"/><circle cx=\"10.2\" cy=\"14.8\" r=\"2\"/><path d=\"M12.2 14.8V8.4l3.6 1.2\"/></svg>","badgeClass":"badge-lilac","title":"Чому мелодія застрягає в голові?","subtitle":"Як повторення, очікування та музична пам’ять крутять мелодію в голові по колу","tag":"Слух і пам’ять","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Слух і пам’ять</span>
        <h2>Нескінченна петля, яку мозок будує сам</h2>
        <p class="article-lead">
          Ти мимохідь чуєш кілька тактів пісні – і через кілька годин саме цей рядок досі крутиться в голові. У музичній психології це називають <strong>мимовільними музичними образами</strong>, а в побуті кажуть, що <strong>мелодія причепилася</strong>. Це не збій системи, а злагоджена робота <strong>повторення</strong>, <strong>очікування</strong> та <strong>музичної пам’яті</strong>.
        </p>

        <h3>1. Повторення: чому мозок любить візерунки</h3>
        <p>
          У голові майже ніколи не звучить уся пісня цілком – зазвичай це короткий фрагмент, приспів або мотив на два-чотири такти. Такі компактні блоки легко вміщуються в робочій пам’яті й без зусиль повторюються:
        </p>
        <ul class="article-steps-list">
          <li><strong>Короткий, співучий контур:</strong> нав’язливі мелодії здебільшого рухаються невеликими, зручними для співу кроками й стрибками (секундами й терціями). Вухо стежить за такою лінією так само легко, як за звичайною фразою.</li>
          <li><strong>Один яскравий гачок:</strong> надто рівна лінія швидко набридає, а надто стрибкоподібна погано запам’ятовується. Найкраще тримається в голові спокійна поступенева мелодія з <em>одним</em> виразним стрибком або невеликим ритмічним зсувом.</li>
          <li><strong>Повторення з легким поворотом:</strong> коли той самий мотив одразу повертається – трохи зміщений або з іншим кінцевим звуком –, він здається знайомим і водночас живим.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Послухай і порівняй: що запам’ятається швидше?</h4>
          <p>Обидва приклади звучать в одній тональності й одному темпі. Перший побудований на повторюваному мотиві з чітким стрибком угору; другий блукає широкими стрибками без повторів:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Чіпка петля (мотив + гачок)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Контраст: без повторення</button>
          </div>
        </div>

        <h3>2. Очікування: тяжіння відкритої петлі</h3>
        <p>
          Твій мозок ніколи не слухає музику пасивно – він щомиті передбачає наступний крок. Він чекає на наступний удар пульсу, наступний ступінь гами, а передусім на гармонічне розв’язання до опорного тону (<strong>тоніки</strong>).
        </p>
        <ul class="article-steps-list">
          <li><strong>Незавершене тримається довше:</strong> якщо знайома фраза зупиняється на напруженому ступені – наприклад, на домінанті або ввідному тоні –, слух відчуває брак спокою. Подібно до <strong>ефекту Зейгарнік</strong> для незавершених справ, мозок довше тримає напоготові відкриті музичні думки, ніж завершені.</li>
          <li><strong>Створена для повернення:</strong> багато поп-приспівів і чотиритактових послідовностей наприкінці не зупиняються на спокійній тоніці, а гармонічно й ритмічно підштовхують просто в перший такт. Кінець одразу готує початок.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Відчуй тяжіння: відкрито чи завершено?</h4>
          <p>Спершу послухай відкритий варіант: він зупиняється на ввідному тоні <strong>Сі</strong> над домінантою, тож думка майже сама додає відсутнє <strong>До</strong>. А потім послухай ту саму фразу зі спокійним завершенням:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Відкритий фінал (тягне далі)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Закритий фінал (приходить до спокою)</button>
          </div>
        </div>

        <h3>3. Музична пам’ять: внутрішня слухова петля</h3>
        <p>
          Здатність чути мелодію в голові без динаміків забезпечує <strong>фонологічна петля</strong> в робочій пам’яті. Це той самий короткий уявний блокнот, яким ти утримуєш номер телефону, подумки повторюючи його – тільки тут зберігаються висота звуку, тембр і ритм.
        </p>
        <p>
          Слух і рух працюють у ній разом: навіть тихий спів подумки активує рухові зони голосу, дихання та пульсу. Коли мелодія добре закріпилася в довготривалій пам’яті, вона легко спливає щойно увага стає вільною – під час чищення зубів, прогулянки, душу чи перед сном.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Типові щоденні поштовхи</h5>
            <p>Окреме слово з тексту пісні, схожий ритм кроків або поворотника, знайоме місце чи просто спокійна рутина, коли думки відпочивають.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Твоя перевага в тренуванні слуху</h5>
            <p>Саме ця внутрішня петля робить можливою <strong>аудіацію</strong> – внутрішнє передчуття інтервалів, ступенів і мелодій. Якщо мелодії легко причіплюються, твоя музична пам’ять уже дуже жвава.</p>
          </div>
        </div>

        <h3>4. Як використати нав’язливу мелодію – і як її відпустити</h3>
        <p>
          Замість дратуватися через упертий мотив, перетвори його на коротку вправу для слуху: який стрибок створює гачок? Фраза зависає в повітрі чи спокійно спускається на тоніку? Часто вже саме це уважне слухання розриває петлю.
        </p>
        <p>
          Якщо мелодія все ж не відступає, зазвичай допомагають чотири прості кроки:
        </p>
        <ul class="article-steps-list">
          <li><strong>Дослухай до справжнього фіналу:</strong> дай мозку розв’язання, якого він чекає. Чітке завершення пісні часто закриває відкрите очікування.</li>
          <li><strong>Займи робочу пам’ять чимось іншим:</strong> коротка словесна головоломка, читання вголос або простий усний рахунок задіюють ту саму внутрішню петлю й м’яко витісняють мелодію.</li>
          <li><strong>Увімкни іншу коротку завершену мелодію:</strong> простий мотив із чітким заключним кадансом здатен перезаписати фрагмент, що застряг.</li>
          <li><strong>Не виганяй її силоміць:</strong> коли змушуєш себе <em>не</em> думати про пісню, ти постійно перевіряєш, чи вона ще там – і щоразу запускаєш петлю знову.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">До довідника з мелодії →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Стаття: Музичний магнетизм →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Стаття: Чому мої помилки повертаються? →</button>
        </div>
      </div>
    `},{"id":"art-major-mood","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-chords",{size:24}):"","badgeClass":"badge-lilac","title":"Чому мажор іноді звучить сумно?","subtitle":"Чотири акорди, три версії. Як темп і мелодія змінюють настрій?","tag":"Мажор і почуття","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Слуховий експеримент</span>
        <h2>Зустріч чи прощання?</h2>
        <p class="article-lead">Двоє людей махають одне одному на пероні. Потяг прибуває чи від’їжджає? Послухай обидві версії. Яка, на твою думку, пасує до кожної сцени?</p>

        <div class="article-highlight-box">
          <h3>Що змінюється вдруге?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Жваво</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Повільно</button>
          </div>
        </div>

        <p>В обох версіях звучать <strong>До мажор, Фа мажор, Соль мажор і знову До мажор</strong>. Навіть найвищі звуки піднімаються однаково. Але у версії B на наступний акорд доводиться чекати у два з половиною рази довше. Підспівуй найвищий звук кожного акорду. Відчуваєш на третьому акорді, як довго ти чекаєш на останній звук?</p>

        <h3>Про що говорить слово «мажор»?</h3>
        <p>Зіграй одночасно До, Мі й Соль, і ти почуєш тризвук До мажор. Мі на велику терцію вище за До. Саме за цією терцією ти впізнаєш мажорний тризвук. А чи здається тобі музика радісною, спокійною або тужливою, залежить і від того, <strong>як рухаються голоси</strong>.</p>

        <div class="article-highlight-box">
          <h3>Простеж за найвищим звуком</h3>
          <p>Порівняй B і C. Обидві версії однаково повільні. Наспівай спочатку одну мелодію, потім іншу.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Вгору</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · Вниз</button>
          </div>
        </div>

        <p>У версії B верхній голос крок за кроком піднімається до тоніки <strong>(Соль – Ля – Сі – До)</strong>. У версії C він спускається <strong>(До – Ля – Соль – Мі)</strong>. Інші голоси не змінюються. Низхідна мелодія може нагадувати зітхання. Можливо, ти чуєш у ньому й полегшення.</p>
        <p>Спробуй це власним голосом. Двічі скажи «До зустрічі», спершу швидко й підвищуючи тон, потім повільно й знижуючи його. Вдруге, можливо, вже відчуєш легкий смуток прощання. Такі знайомі мовні інтонації можна почути й у мелодії.</p>
        <h3>Знову на пероні</h3>
        <p>Ще раз увімкни C й уяви, що людина, на яку ти чекаєш, нарешті виходить із потяга. Потім послухай ту саму версію й уяви, як потяг віддаляється. Чи змінилося твоє враження? Історія, яку ти уявляєш, теж впливає на твої почуття.</p>
        <p><strong>Коли наступного разу почуєш пісню,</strong> спочатку опиши її настрій. Потім прислухайся до темпу й наспівай мелодію. Лише тоді перевір, який останній акорд, мажорний чи мінорний. Так ти зможеш розрізняти ці дві речі, навіть коли прощання звучить у мажорі.</p>
      </div>
    `},{"id":"art-missing-fundamental","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"Звук, якого немає","subtitle":"Що ти чуєш, коли Lauschebär прибирає найнижчий тон?","tag":"Психоакустика","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Слуховий експеримент</span>
        <h2>Чи можеш ти й далі наспівувати ту саму ноту?</h2>
        <p class="article-lead">Lauschebär поєднав п’ять чистих тонів в один звук. Удруге він прибирає найнижчий тон. Слухай на помірній гучності. Якщо хочеш, скористайся навушниками.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Спочатку послухай, потім наспівай</h3>
          <p>Послухай звук 1 і наспівай ноту, що залишилася у вухах. Тепер увімкни звук 2. Чи треба співати вище?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ Звук 1</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Звук 2</button>
          </div>
        </div>

        <p>Можливо, другий звук здається тоншим або яскравішим, а ти й далі можеш співати на тій самій висоті. Тоді для тебе змінився передусім <strong>тембр</strong>. Якщо чуєш окремі високі тони, послухай низький тон окремо й порівняй звуки ще раз.</p>

        <h3>Якого тону бракує?</h3>
        <p>Найнижчий тон у звуці 1 здійснює 220 коливань за секунду. Це <strong>основний тон</strong>, нота Ля з частотою 220 Гц. Вище звучать чотири <strong>обертони</strong> з частотами 440, 660, 880 і 1100 Гц. У звуці 2 Lauschebär грає лише ці чотири тони.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Розбери звук 2 на складові</h3>
          <p>Спершу послухай тон, якого бракує. Зверни увагу, як високо звучить кожен із чотирьох обертонів окремо. Коли всі чотири звучать разом, чи знову чуєш низьке Ля?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ Лише 220 Гц</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Обертони по черзі</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Обертони разом</button>
          </div>
        </div>

        <h3>Звідки береться низьке Ля?</h3>
        <p>Уяви чотири колеса з червоною цяткою на ободі кожного. Спочатку всі цятки вгорі. Поки перше колесо робить два оберти, інші роблять рівно три, чотири й п’ять обертів. Тепер усі цятки знову вгорі.</p>
        <p>Частоти чотирьох обертонів у два, три, чотири й п’ять разів вищі за частоту відсутнього основного тону. Спільний малюнок коливань повторюється <strong>220 разів за секунду</strong>. Ти можеш чути звук висотою 220 Гц, хоча застосунок не відтворює синусоїду такої частоти. Це явище <strong>відсутнього основного тону</strong>.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>Чи й тепер Ля таке низьке?</h3>
          <p>Порівняй звуки 2 і 3. Найнижчий відтворюваний тон і далі має частоту 440 Гц. Числа під рисками позначають частоти в герцах. Пунктир показує, де бракує тону.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Звук 2 · Чотири обертони
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ Звук 3 · Лише 440 і 880 Гц
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>Якщо прибрати 660 і 1100 Гц, залишиться два колеса. Поки одне робить один оберт, друге робить два. Цятки повертаються нагору вдвічі швидше. Тепер малюнок повторюється 440 разів за секунду. Якщо раніше тобі було чутно низьке Ля, тепер можеш почути стрибок <strong>на октаву вгору</strong>.</p>
        <h3>Бас із динаміка телефона</h3>
        <p>Можливо, тобі знайоме це звучання маленького динаміка. Він ледь відтворює найнижчі ноти басової лінії, а ти все одно можеш її наспівувати. Часто самих обертонів досить, щоб стежити за рухом баса.</p>
      </div>
    `},{"id":"art-song-intervals","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Чому я не впізнаю інтервали в піснях?","subtitle":"Знайди в мелодії велику терцію й заспівай пропущену ноту.","tag":"Інтервали в піснях","render":() => `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Слуховий експеримент</span>
        <h2>Де ховається стрибок?</h2>
        <p class="article-lead">Дві ноти, мить на роздуми — і ти знаєш відповідь. А в пісні, поки ти думаєш, мелодія вже на три ноти попереду. Спробуй кілька способів знову знайти це місце.</p>

        <div class="article-highlight-box">
          <h3>Спочатку окремо, потім у мелодії</h3>
          <p>Послухай дві ноти флейти й наспівай їх. Від До вгору до Мі чотири півтони, тобто <strong>велика терція</strong>. Тепер послухай мелодію з фортепіано. Підніми палець, щойно почуєш такий самий стрибок у партії флейти.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ Лише До й Мі</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Флейта з фортепіано</button>
          </div>
        </div>

        <h3>Чому так складніше?</h3>
        <p>У вправі ти вже знаєш, які дві ноти порівнювати. У пісні спершу треба <strong>стежити за одним голосом</strong> і <strong>вибрати в ньому дві ноти, що йдуть одна за одною</strong>. Якщо переключишся з низької ноти фортепіано на флейту, почуєш зовсім інший інтервал.</p>
        <p>Ритм теж має значення. У першому прикладі був час наспівати До. У мелодії Мі звучить уже за чверть секунди після До. Це довге Мі набагато помітніше. Почни з нього.</p>

        <div class="article-highlight-box">
          <h3>Повернися на одну ноту назад від довгої</h3>
          <p>Послухай флейту без фортепіано. Підспівай довге Мі посередині. Послухай іще раз і додай коротку ноту перед ним.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Лише флейта</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">Мі</span><span data-pitch="D">Ре</span><span class="target" data-pitch="C">До</span><span class="target" data-pitch="E">Мі</span><span data-pitch="F">Фа</span><span data-pitch="D">Ре</span><span data-pitch="C">До</span>
          </div>
          <p>Флейта грає Мі – Ре – <strong>До – Мі</strong> – Фа – Ре – До. Третя й четверта ноти утворюють велику терцію, яку ти шукаєш.</p>
        </div>

        <h3>Уже чуєш наступну ноту?</h3>
        <p>Цього разу флейта замовкає після До. Уяви наступну ноту й заспівай її на склад «ла». Потім увімкни всю фразу й підспівуй флейті під акомпанемент фортепіано.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ До ноти До включно</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Перевірити з фортепіано</button>
        </div>

        <h3>Як допомагає знайома пісня?</h3>
        <p>Початок знайомої пісні може підказати, що ти чуєш терцію. Але, можливо, ти впізнаєш стрибок, лише коли ритм і наступні ноти теж збігаються з піснею. Заспівай тільки дві ноти, між якими є стрибок. Зупинися після другої. Заспівай обидві швидко, потім повільно й нарешті від іншого початкового тону.</p>

        <div class="article-highlight-box">
          <h3>Слуховий тест із новим початковим тоном</h3>
          <p>Обидві мелодії починаються з нот Соль і Фа. Прислухайся до стрибка від <strong>другої ноти до третьої</strong>. У якій мелодії флейта піднімається від Фа на велику терцію?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ Мелодія A</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ Мелодія B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Відповідь до слухового тесту</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>Мелодія B.</strong> Від Фа до Ля чотири півтони, як і від До до Мі. У мелодії A флейта піднімається від Фа до Ля♭ лише на три півтони. Це мала терція. Підспівай Фа в обох прикладах і зверни увагу, наскільки вище треба співати далі.</p>
            </div>
          </details>
        </div>

        <h3>Коли слухатимеш наступну пісню</h3>
        <p>Знайди довгу ноту в приспіві. Відмотай запис на кілька секунд назад. Заспівай лише ноту перед довгою, а потім саму довгу ноту. Повтори ці дві ноти без слів на склад «ла». Ось і твоя власна вправа на інтервали з пісні.</p>
      </div>
    `},{"id":"art-downbeat","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-rhythm",{size:24}):"","badgeClass":"badge-sage","title":"Де «раз»?","subtitle":"Долучися посеред груву й знайди початок такту.","tag":"Пульс і такт","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Слуховий експеримент</span>
        <h2>Нога вже відбиває пульс. А коли сказати «раз»?</h2>
        <p class="article-lead">Вмикаєш радіо. Гурт уже грає, і за кілька секунд ти відбиваєш ритм ногою. Спробуй сказати «раз» саме вчасно. Що підказує тобі, де починається новий такт?</p>
        <div class="article-highlight-box">
          <h3>Почни посеред такту</h3>
          <p>Відбивай ногою дзвінкі рівномірні удари хай-хета. Продовжуй рухати ногою, а рукою стукай лише там, де, на твою думку, припадає «раз». На чотири удари ногою припадає один удар рукою.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Грув A</span><span class="demo-action">Грати</span></button>
          <p>Уривок починається на раз, два, три чи чотири? Можеш послухати ще раз, перш ніж перевіряти.</p>
        </div>

        <h3>Що підказує кожен інструмент</h3>
        <p>Тут <strong>хай-хет</strong> задає пульс. Удари звучать через рівні проміжки часу. У <strong>розмірі 4/4</strong> ти групуєш долі по чотири. Перша доля кожної групи — це «раз».</p>
        <p>Звук <strong>малого барабана</strong> нагадує гучний плескіт у долоні. У цьому груві він звучить на два й чотири. На кожен удар кажи по черзі «два» й «чотири». Навіть якщо поміняєш їх місцями, вони й далі збігатимуться з ударами малого барабана.</p>
        <p>Тепер послухай низький звук <strong>басового барабана</strong>. Поодинокий удар чергується з двома швидкими ударами поспіль. Що збігається зі вступом фортепіано?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Перевір грув A й рахуй разом</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Ти починаєш із <strong>другої долі</strong>. Рахуй «два – три і – чотири – <strong>раз</strong>». Другий низький удар припадає на «і». Ногою тримай той самий темп. Лише на четвертий удар ногою ти почуєш фортепіано разом з одиночним ударом басового барабана.</p>
            <p>Тепер кожну першу долю позначає дзвінкий стукіт дерев’яного бруска. Цифри показують, де ти в такті.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Рахуй із грувом A</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Грати</span></button>
          </div>
        </details>

        <h3>Чи обов’язково «раз» звучить найгучніше?</h3>
        <p>Ні. «Раз» — це місце в такті. Гурт може грати там тихо або й зробити паузу. Порахуй уголос «раз, два, три, чотири». Наступного разу скажи «раз» подумки й продовж уголос із «два». Нога позначить місце пропущеної долі.</p>

        <div class="article-highlight-box">
          <h3>Спробуй без басового барабана на «раз»</h3>
          <p>Другий уривок починається в іншому місці. Басовий барабан тепер грає тільки подвійний удар. Знову стукай рукою на «раз». З якої долі починається запис?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Грув B</span><span class="demo-action">Грати</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Перевір грув B й рахуй разом</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Подвійний удар видає <strong>третю долю</strong>. Рахуй «три і – чотири – <strong>раз</strong>». Фортепіано вступає вже на третій удар ногою. Саме тут починається новий такт, хоча басовий барабан мовчить.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Рахуй із грувом B</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Грати</span></button>
          </div>
        </details>

        <h3>А в наступній пісні?</h3>
        <p>Спершу відбивай пульс без лічби. Прислухайся, де повторюється басова фігура чи змінюється акорд. Спробуй сказати там «раз» і порахуй ще кілька тактів. Чи збігається наступного разу? Якщо чути тільки рівномірний пульс, може підійти кілька способів лічби. Зачекай, доки долучиться ще один голос.</p>
      </div>
    `},{"id":"art-finding-key","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-sage","title":"Як визначити тональність на слух?","subtitle":"Наспівай тоніку й розрізни мажор і мінор","tag":"Визначення тональності","render":() => `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Слуховий експеримент</span>
        <h2>Як тобі хочеться завершити мелодію?</h2>
        <p class="article-lead">Флейта й фортепіано замовкають перед самим кінцем. У тиші наспівай звук, на якому тобі хочеться завершити твір. За мить ти дізнаєшся його назву.</p>

        <div class="article-highlight-box">
          <h3>Порівняй свій звук</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Мелодія без закінчення</button>
          </div>
          <p>Продовжуй наспівувати й зіграй ці ноти по черзі. Яка збігається з твоєю? На октаву вище чи нижче теж підходить.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ До</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ Ре</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ Мі</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Який звук дає відчуття спокою?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Флейта зупиняється на Мі. Ти й далі співаєш Мі? Спробуй спуститися на цілий тон до <strong>Ре</strong>. Послухай, як зникає напруження в партії фортепіано. Ре тут є <strong>тонікою</strong>, головним звуком тональності.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Перевірити із закінченням</button>
            </div>
          </details>
        </div>

        <h3>Мажор чи мінор?</h3>
        <p>В обох варіантах наспівуй ту саму тоніку. Флейта щоразу завершує мелодію на Ре. Прислухайся до найвищого звука фортепіано в останньому акорді.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Ре мажор</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ Ре мінор</button>
        </div>
        <p>На початку вже звучить Фа♯. У закінченні в <strong>Ре мажорі</strong> цей звук повертається. У другому варіанті лише Фа♯ опускається на півтон до Фа. Велика терція від Ре стає малою. Барва останнього акорду змінюється, а ти наспівуєш той самий звук.</p>

        <div class="article-highlight-box">
          <h3>Ще раз без підказок</h3>
          <p>Флейта починає з Мі. На якій ноті хочеться закінчити? Наспівай її та знайди на інструменті. Ще раз послухай перший акорд фортепіано. Він мажорний чи мінорний?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ Друга мелодія</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Показати тональність</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Від останньої ноти флейти Соль♯ піднімися на півтон до <strong>Ля</strong>. Фортепіано повертається до першого акорду. Ля, До й Мі утворюють тризвук <strong>Ля мінор</strong>. Щоб отримати Ля мажор, треба підвищити До до До♯.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ Наспівуй Ля разом із флейтою</button>
            </div>
          </details>
        </div>

        <h3>Спробуй на прикладі пісні</h3>
        <p>Зупини запис перед кінцем одного з рядків приспіву. Наспівай звук, яким хочеш завершити рядок. Знайди його на фортепіано, перебираючи клавішу за клавішею. Абсолютний слух для цього не потрібен. Побудуй від цього звука мажорний і мінорний тризвуки. Порівняй їх із тим місцем приспіву, де спадає напруження.</p>
        <p>Спробуй в іншому місці. Мелодія може закінчитися й на терції або квінті тонічного тризвуку. Навіть усі ноти разом не завжди дають відповідь. До мажор і натуральний Ля мінор мають ті самі сім звуків. До якого з них постійно хочеться повертатися, до До чи до Ля?</p>
        <p>Підходять обидва? Деякі послідовності акордів, що повторюються по колу, залишають це питання відкритим. А якщо в куплеті відчуття спокою дає інший звук, ніж у приспіві, можливо, змінилася тональність.</p>
      </div>`},{"id":"art-hearing-the-band","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Чому я завжди чую лише мелодію?","subtitle":"Розрізни бас, ударні й фортепіано, коли грає весь гурт.","tag":"Вибіркове слухання","render":() => `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Слуховий експеримент</span>
        <h2>Що ти наспіваєш?</h2>
        <p class="article-lead">Послухай гурт один раз. Коли западе тиша, наспівай або вистукай перше, що запам’яталося.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Весь гурт</span><span class="demo-action">Грати</span></button>
        <p>Чотири високі звуки, кожен нижчий за попередній? Тоді ти стежиш за струнними. А може, твою увагу привернули швидкі ноти фортепіано чи гупання великого барабана.</p>

        <h3>Один голос серед багатьох</h3>
        <p>Уяви, що ти сидиш із друзями за великим столом. Усі говорять одночасно. Раптом ти чуєш своє ім’я й уже можеш стежити за розмовою на іншому кінці столу.</p>
        <p>Коли слухаєш музику, теж можна спрямовувати увагу. Звуки зі схожим тембром, які лишаються на одній висоті або рухаються малими кроками, легко сприйняти як одну лінію. Коли подумки підспівуєш, то зазвичай і далі стежиш за цією лінією.</p>
        <p>Як же почути бас? Дай вуху щось знайоме, що можна буде впізнати. Lauschebär попросить решту гурту трохи перепочити.</p>

        <div class="article-highlight-box">
          <h3>Спочатку соло, потім разом</h3>
          <p>Вибери інструмент. За два такти він почне спочатку, а інші приєднаються. Стеж далі за своїм інструментом. У навушниках бас часто чути краще, ніж через динамік телефона.</p>
          <p><strong>Бас</strong> · Наспівай чотири низькі звуки. Куди стрибає останній?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Бас, потім гурт</span><span class="demo-action">Грати</span></button>
          <p><strong>Ударні</strong> · На глухий удар плесни по коліну, а на дзвінкіший — у долоні. Чи вдається чергувати їх, коли долучається гурт?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Ударні, потім гурт</span><span class="demo-action">Грати</span></button>
          <p><strong>Фортепіано</strong> · Пройдися пальцями по столу в ритмі перших чотирьох нот. Чуєш, як наступна група знову починається нижче?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Фортепіано, потім гурт</span><span class="demo-action">Грати</span></button>
        </div>

        <h3>А тепер одразу з гуртом</h3>
        <p>Звучить той самий мікс, що й на початку. Стеж за басом до кінця. Чи рухаються бас і струнні в одному напрямку, коли переходять до останньої ноти?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Ще раз увесь гурт</span><span class="demo-action">Грати</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Порівняй дві останні ноти</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Бас стрибає <strong>вгору</strong>. За мить струнні роблять іще один крок <strong>униз</strong>. Прослухай уривок двічі й намалюй рукою в повітрі спочатку один рух, потім інший.</p>
          </div>
        </details>

        <h3>Спробуй з улюбленою піснею</h3>
        <p>Вибери приспів, який можеш підспівувати. Першого разу вистукай лише ритм баса. Другого разу підспівуй. Що робить бас, поки ти тягнеш довгу ноту?</p>
        <p>Напрямок звуку теж допомагає знайти інструмент. У вправі «<strong>Стереопанорама</strong>» у навушниках визнач, де між лівим і правим краєм панорами він звучить.</p>
      </div>`},{"id":"art-shepard","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"Гама, що ніколи не закінчується","subtitle":"Послухай гаму Шепарда й дізнайся, як три голоси утворюють нескінченні сходи.","tag":"Слухова ілюзія","render":() => `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Слуховий експеримент</span>
        <h2>Як високо піднімається гама?</h2>
        <p class="article-lead">Lauschebär побудував сходи зі звуків. Заплющ очі й на кожній сходинці трохи пересувай руку. Де твоя рука, коли стихає останній звук?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>Звукові сходи</span><span class="demo-action">Грати</span></button>
        <p>Наскільки вищим за перший здається тобі останній звук? Спробуй оцінити відстань. Невеликий крок, октава чи навіть кілька октав?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Лише початок і кінець</span><span class="demo-action">Грати</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Як далеко вдалося піднятися?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Ти знову на початку. Через дванадцять півтонів чуєш те саме звучання, що й на старті. У цьому прикладі було три кола. Якщо твоя рука зараз високо вгорі, ілюзія спрацювала.</p>
          </div>
        </details>

        <h3>Хто підхоплює наступну ноту?</h3>
        <p>Уяви, що троє людей співають ту саму мелодію. Перший голос звучить низько, другий на октаву вище, а третій ще на октаву вище. Усі три голоси разом піднімаються на півтон за крок.</p>
        <p>Найвищий голос поступово стихає. Водночас знизу дедалі виразніше чути тихий голос. Так ти можеш стежити за рухом угору, хоча загальне звучання залишається в тому самому регістрі. Ця ілюзія має назву «<strong>гама Шепарда</strong>».</p>

        <div class="article-highlight-box">
          <h3>Послухай три шари</h3>
          <p>Lauschebär використовує чисті синусоїдальні тони. Кожен стовпчик відповідає одному кроку в колі. Його висота показує гучність цього шару в міксі. Почни з верхнього.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Верхній</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Грати</span></button>
          <p>Звуки піднімаються й майже непомітно зникають. Коли ти перестаєш їх чути?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Нижній</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Грати</span></button>
          <p>Тут спочатку тиша. Чуєш, як низькі звуки поступово виходять на передній план?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Середній</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Грати</span></button>
          <p>Цей голос найгучніший на півдорозі. Він поєднує два інші.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Одне коло разом</span><span class="demo-action">Грати</span></button>
          <p>Наприкінці нижній голос має таку саму висоту й гучність, як середній на початку. Середній зайняв місце верхнього. Можна починати наступне коло.</p>
        </div>

        <h3>А можна й униз?</h3>
        <p>Пройди сходами у зворотному напрямку. З якого краю тепер має стихати голос, щоб спуск міг тривати без кінця?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>Сходами вниз</span><span class="demo-action">Грати</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Перевір напрямок</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Цього разу зникає найнижчий голос. Угорі з’являється новий. Якщо чуєш зміну, наступного разу зосередься лише на відстані між двома сусідніми співзвуччями.</p>
          </div>
        </details>

        <h3>Коли знову слухатимеш музику</h3>
        <p>Коли почуєш довгий підйом перед приспівом, зверни увагу на бас. Він піднімається разом із мелодією, тримає одну ноту чи в якийсь момент знову починає нижче? Послухай уривок двічі й щоразу стеж за іншим голосом.</p>
        <p>У вправі на розпізнавання частот можна вчитися розрізняти низький, середній і високий регістри за окремими синусоїдальними тонами.</p>
      </div>`},{"id":"art-matching-pitch","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("type-mic",{size:24}):"","badgeClass":"badge-sage","title":"Чому я чую ноту, але не влучаю в неї, коли співаю?","subtitle":"Запам’ятай звук і наспівай його без мікрофона","tag":"Як влучити в ноту","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Слуховий дослід</span>
        <h2>Чи чуєш ти ноту, коли навколо вже тихо?</h2>
        <p class="article-lead">Вибери ноту, яку тобі зручно наспівувати. Дай звуку стихнути. Ще раз подумки відтвори його й лише тоді проспівай на «м-м-м». Для цього досліду мікрофон не потрібен.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Низька нота</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Середня нота</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Висока нота</button>
        </div>
        <p>Продовжуй наспівувати й натисни ту саму кнопку ще раз. Твій голос звучить вище, нижче чи на тій самій висоті? Якщо вагаєшся, плавно поведи голос трохи вгору. Якщо відстань зростає, спробуй опуститися нижче.</p>

        <div class="article-highlight-box">
          <h3>Друга нота вища чи нижча?</h3>
          <p>Послухай обидві пари нот і визнач, куди рухається звук у кожній з них — угору чи вниз. Поки що тільки слухай. Потім увімкни кожну пару ще раз і наспівай лише другу ноту.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Пара A</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Пара B</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>На якій ноті закінчується кожна пара?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>У парі <strong>A</strong> звук іде вгору, а в парі <strong>B</strong> — униз. Обидві пари закінчуються на тій самій ноті. Продовжуй тягнути другу ноту пари A й увімкни пару B. Перша нота пари B прозвучить вище за твій голос. Якщо ти втримаєш висоту, друга збігатиметься з твоїм голосом.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Порівняй із цільовою нотою</button>
            </div>
          </details>
        </div>

        <h3>Чому почути ноту легше, ніж проспівати її?</h3>
        <p>Щоб сказати «вище», достатньо <strong>порівняти</strong> дві ноти. Щоб повторити ноту голосом, треба ще й <strong>уявити</strong> її висоту в тиші. А тоді голос має <strong>вступити</strong> саме на цій висоті з першого ж «м-м-м». Ти можеш одразу почути, що починаєш занизько, і все одно потребувати трохи часу, щоб влучити в ноту.</p>
        <p>Спробуй ще раз. Цього разу почни підспівувати, поки нота ще звучить. На мить зупинись і знову вступи в тиші. Коли це вдаватиметься легко, перед наступним вступом зроби ще один вдих.</p>

        <h3>Трохи зависоко чи на цілу октаву вище?</h3>
        <p>Обидва приклади починаються з тієї самої низької ноти, що й на початку досліду. На скільки потрібно підняти голос у кожному з них?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Мала різниця</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Одна октава</button>
        </div>
        <p>У першому прикладі друга нота вища менш ніж на півтон. Досить трохи скоригувати висоту. У другому ти двічі чуєш <strong>Ре</strong>. Високе Ре коливається вдвічі швидше. Ці звуки так добре поєднуються, що можна підспівувати на цілу октаву вище й не одразу це помітити.</p>
        <p>Якщо низьке Ре для тебе занизьке, спробуй влучити у високе Ре. Тепер у зручному для голосу регістрі прислухайся, чи потрібно ще трохи підняти або опустити голос.</p>

        <h3>Твій вступ у приспіві</h3>
        <p>Увімкни початок знайомого приспіву й постав запис на паузу одразу після першої ноти. Повернися на кілька секунд назад. Тихенько наспівай ноту, перш ніж почуєш спів. На яку ноту ти потрапиш, якщо спробуєш ще раз і відразу заспіваєш перше слово?</p>
        <p>Якщо хочеш отримати відгук за допомогою мікрофона, спробуй вправу «<strong>Влучай у ступені</strong>».</p>
      </div>`},{"id":"art-kodaly-method","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-lilac","title":"Метод Кодая","subtitle":"Голосом, складами та ручними знаками до внутрішнього слуху","tag":"Метод","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Музична педагогіка та розвиток слуху</span>
        <h2>Музика належить усім — почни з власного голосу</h2>
        <p class="article-lead">
          <em>«Музика належить усім»</em> — це переконання вело угорського композитора й педагога <strong>Золтана Кодая</strong> (1882–1967). Замість починати з інструмента чи сухих правил теорії, його підхід відштовхується від інструмента, який завжди з тобою: <strong>людського голосу</strong>. Спочатку співай і слухай, а вже потім називай і читай — так виростає <strong>внутрішній слух</strong>.
        </p>

        <div class="article-highlight-box">
          <h3>Слуховий експеримент: від поклику So–Mi до повної гами</h3>
          <p>
            Кодай не починає з усіх дванадцяти півтонів. Відправна точка — найприродніший інтервал у дитячих піснях по всьому світу: низхідна мала терція <strong>So–Mi</strong> (у вправах Lauscher також називається <strong>Sol–Mi</strong>), немов грайливий поклик <em>«ку-ку!»</em>. Далі приходить <strong>La</strong>, потім <strong>Do</strong> і <strong>Re</strong> — і ти отримуєш безпівтонову <strong>пентатоніку</strong>. Лише коли ці п’ять звуків звучать вільно, входять <strong>Fa</strong> і <strong>Ti</strong> зі своїм півтоновим тяжінням.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ So–Mi (мала терція)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ So–La–So–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Пентатоніка (Do–Re–Mi–So–La)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ Із Fa і Ti (мажорна гама)</button>
          </div>
          <p>
            Спершу тихенько проспівай <strong>So–Mi</strong>. Потім послухай, наскільки відкрито та спокійно звучить пентатоніка — і як у четвертому прикладі <strong>Fa</strong> та <strong>Ti</strong> раптом створюють напругу, що тягне до Mi й Do.
          </p>
        </div>

        <h3>Чотири інструменти, які підсилюють один одного</h3>
        <p>
          Кодай не вигадував кожну деталь свого методу з нуля. Разом з угорськими вчителями й колегами він зібрав перевірені ідеї з усієї Європи та поєднав їх в один цілісний шлях від перших пісень до впевненого співу з аркуша.
        </p>

        <h3>1. Відносне сольфеджіо (Do–Re–Mi–Fa–So–La–Ti)</h3>
        <p>
          Беручи початок від <em>Гвідо д’Ареццо</em> й англійської системи <em>Tonic Sol-fa</em> (Сари Ґловер та Джона Кервена), відносне сольфеджіо завжди ставить <strong>Do</strong> на тоніку мажорної тональності — незалежно від того, звучить твір у До мажорі, Фа мажорі чи Мі♭ мажорі. Твій слух вивчає <strong>роль</strong> кожного звука в тональності замість окремих буквених назв.
        </p>
        <div class="article-highlight-box">
          <h4>Слухове порівняння: інша тональність, ті самі склади</h4>
          <p>
            Обидва приклади грають точно той самий мотив <strong>Do–Mi–So–La–So–Mi–Do</strong> — спершу з До як Do, а потім із Фа як Do. Зосередься на відчутті ступенів гами, а не на назвах нот:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Мотив у До мажор (Do = C)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Мотив у Фа мажор (Do = F)</button>
          </div>
        </div>
        <p>
          <strong>А що з мінором?</strong> В угорській традиції Кодая паралельний мінор починається з <strong>La</strong> (<em>La–Ti–Do–Re–Mi–Fa–So</em>), зберігаючи однакові склади для паралельних мажору й мінору. У Lauscher для англійської, німецької та української мов сольфеджіо за замовчуванням використовує <strong>мінор на основі Do</strong> (<em>Do–Re–Me–Fa–Sol–Le–Te</em> з ♭3, ♭6, ♭7), тоді як угорська, японська та корейська послуговуються <strong>мінором на основі La</strong>. Обидва підходи тренують той самий функціональний слух.
        </p>

        <h3>2. Ручні знаки Кервена</h3>
        <p>
          Розроблені Джоном Кервеном у XIX столітті й популяризовані у світі через навчання за Кодаєм, ручні знаки поєднують кожен склад з окремою формою руки на відповідній висоті перед корпусом. Ти буквально бачиш і відчуваєш мелодичне тяжіння: у <strong>Fa</strong> великий палець показує вниз до Mi, а в <strong>Ti</strong> вказівний палець спрямований угору до високого Do.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">Стиснутий кулак на рівні пояса — спокійна опора</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">Рівна долоня під кутом угору — м’який підйом</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Горизонтальна плоска долоня — тепло й рівновага</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">Великий палець вниз — виразне тяжіння до Mi</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">Долоня повернена до себе — відкрито і ясно</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">М’яко заокруглена кисть — ніжно й невагомо</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Вказівний палець угору — веде до високого Do</span>
          </div>
        </div>

        <h3>3. Ритмічні склади (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          Адаптовані з французької системи Еме Парі та Еміля Шеве, ритмічні склади дозволяють промовляти ритми вголос ще до будь-якої арифметики з дробами. Кожна тривалість має власне відчуття у вимові — на угорських уроках чверть промовляють як <em>tá</em>, половинну тягнуть (<em>ta-a</em>), а паузу відчувають тихим <em>ш</em> або розведенням долонь.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — Чвертна нота (1 доля)</strong>
              <span>Один рівний, упевнений крок точно на пульсі.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (чверть)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — Дві восьмі (2 на долю)</strong>
              <span>Два чіткі, рівні склади, що вкладаються в одну долю.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (восьмі)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Чотири шістнадцяті (4 на долю)</strong>
              <span>Чотири швидкі, рівні склади на один удар пульсу.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (шістнадцяті)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Комбінований малюнок: Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>Промов склади вголос двічі поверх рівного пульсу.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Відтворити малюнок</button>
          </div>
        </div>

        <h3>4. Спочатку досвід, потім нотація</h3>
        <p>
          В основі педагогіки Кодая лежить трикрокова послідовність:
        </p>
        <ul class="article-steps-list">
          <li><strong>Підготовка:</strong> Ти співаєш, плескаєш і чуєш новий музичний елемент у простих піснях задовго до того, як назвати його.</li>
          <li><strong>Усвідомлення:</strong> Коли твій слух уже знає це звучання, воно отримує назву, ручний знак і письмовий символ.</li>
          <li><strong>Практика:</strong> Ти впізнаєш, читаєш і співаєш цей зворот у нових мелодіях — часто починаючи зі <strong>штильової нотації</strong> (ритмічні штилі з першими літерами складів <code>d r m s l</code> під ними) як містка до повного п’ятилінійного нотного стану.</li>
        </ul>

        <h3>Народні пісні та мета: внутрішній слух</h3>
        <p>
          Разом із <strong>Белою Бартоком</strong> Кодай зібрав тисячі народних пісень. Він вірив, що прості мелодії, відшліфовані поколіннями, утворюють музичну «рідну мову» — найприроднішу основу для хорового співу, академічної музики й багатоголосся. Його двоголосі вокальні вправи без супроводу також тренують чисту, уважну інтонацію без опори на фортепіано.
        </p>
        <p>
          Кожен крок служить одній меті: <strong>внутрішньому слуху</strong>. Ти дивишся на записану фразу й чуєш її подумки — а коли чуєш музику, її ступені та ритми одразу складаються в уяві.
        </p>

        <h3>Як застосувати підхід Кодая в Lauscher</h3>
        <ul class="article-steps-list">
          <li><strong>Сольфеджіо та Влучай у ступені:</strong> Тихенько проспівай ноту її складом, перш ніж торкнутися відповіді.</li>
          <li><strong>Ритмічне колесо зі складами Кодая:</strong> Відкрий довідник <strong>Ритм і розмір</strong>, перемкни <strong>Ритмічне колесо</strong> на режим <strong>Kodály</strong> і промовляй <em>Ta</em>, <em>Ti-ti</em> та всі дев’ять фігур разом зі сталим пульсом.</li>
          <li><strong>Співай короткі фрази цілком:</strong> У мелодичних і ритмічних вправах охоплюй невелику фразу повністю — проспівай або проплескай її подумки перед введенням нот.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">До довідника Сольфеджіо →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">До Ритмічного колеса (склади Кодая) →</button>
        </div>
      </div>
    `}];
const PHYSICS_WAVE_EXPLANATIONS_UK = {"2,1":"<strong>Октава (2 : 1):</strong> На 2 довгі зелені хвилі основного тону лягають рівно <strong>4 вдвічі коротші оранжеві хвилі</strong>. На 3-й доріжці загальний малюнок повторюється один в один на кожному пунктирі — тому обидва тони майже зливаються в один.","3,2":"<strong>Чиста квінта (3 : 2):</strong> Поки основний тон робить 2 довгі зелені хвилі, верхній звук описує рівно <strong>3 оранжеві хвилі</strong>. Кожні два цикли вони чисто сходяться — стабільно, відкрито і потужно.","4,3":"<strong>Чиста кварта (4 : 3):</strong> 3 зелені хвилі точно сходяться з 4 оранжевими, і далі весь візерунок стартує синхронно з нуля.","5,4":"<strong>Велика терція (5 : 4):</strong> 4 зелені на 5 оранжевих циклів. На 3-й доріжці виходить м’яка, плавна хвиля — саме так звучать теплі мажорні акорди.","6,5":"<strong>Мала терція (6 : 5):</strong> 5 зелених хвиль проти 6 оранжевих: трохи щільніше перекриття, ніж у великій терції — саме цей рух надає мінору його чуттєвого відтінку.","5,3":"<strong>Велика секста (5 : 3):</strong> Співвідношення 1,67 : 1 — обернення малої терції. Широка, співуча й приємно врівноважена.","45,32":"<strong>Тритон (45 : 32):</strong> Оранжеві гребені майже ніде не потрапляють у зелену сітку — подивись на 3-тю доріжку: хвиля стає колючою і напруженою!","16,15":"<strong>Мала секунда (16 : 15):</strong> Обидві хвилі майже однаково швидкі, але крок за кроком розходяться — так на 3-й доріжці з’являються товсті й тонкі «животики» (биття)."};
const PHYSICS_OVERTONES_UK = [{"num":1,"note":"C2","ratio":"1× · Основа","freq":65.41,"special":false},{"num":2,"note":"C3","ratio":"2× · Октава","freq":130.82,"special":false},{"num":3,"note":"G3","ratio":"3× · Квінта","freq":196.23,"special":false},{"num":4,"note":"C4","ratio":"4× · 2-га окт.","freq":261.64,"special":false},{"num":5,"note":"E4","ratio":"5× · Вел. терц.","freq":327.05,"special":false},{"num":6,"note":"G4","ratio":"6× · Квінта","freq":392.46,"special":false},{"num":7,"note":"~Bb4*","ratio":"7× · Нат. 7","freq":457.87,"special":true},{"num":8,"note":"C5","ratio":"8× · 3-тя окт.","freq":523.28,"special":false},{"num":9,"note":"D5","ratio":"9× · Вел. сек.","freq":588.69,"special":false},{"num":10,"note":"E5","ratio":"10× · Вел. терц.","freq":654.1,"special":false},{"num":11,"note":"~F5/F#*","ratio":"11× · Альп. фа","freq":719.51,"special":true},{"num":12,"note":"G5","ratio":"12× · Квінта","freq":784.92,"special":false}];
const CATEGORY_HELP_GUIDES_UK = {"cadence":{"tagClass":"tag-sage","tag":"Як це працює • Каданси","title":"Як влаштовані вправи на каданси","lead":"Замість вгадування ізольованих акордів ти чуєш цілий чотиритактовий зворот у контексті — в <strong>мажорі</strong> та <strong>мінорі</strong> — і визначаєш функцію під знаком питання. Також вправляєш види кадансів, модуляції, джазові послідовності й диктанти.","sections":"\n      <h3>Знайти пропущений акорд (мажор і мінор)</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Мажор • Ціль: такт 4</h5>\n          <p>Такти 1–3 відкриті й задають мажорну тональність. Послухай усі чотири такти й обери гармонію для <strong>4-го такту</strong>.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Мажор • Випадковий такт (1–4)</h5>\n          <p>Знак питання рухається тактами 1–4. Навіть коли приховано 1-й такт, на екрані лишається видимий орієнтир Тоніки (<strong>I</strong>).</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Мінор • Ціль: такт 4</h5>\n          <p>Ті самі вправи в мінорних тональностях (напр. <code>i–iv–V</code>): прослухай три такти контексту й обери функцію для <strong>4-го такту</strong>.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Мінор • Випадковий такт (1–4)</h5>\n          <p>Прихований такт переміщується в межах 1–4; принаймні одна видима мінорна Тоніка (<strong>i</strong>) завжди тримає ладовий орієнтир.</p>\n        </div>\n      </div>\n\n      <h3>Рівні складності (мажор і мінор)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Рівень 1 — Основа (I–V / i–V):</strong> Чотири головні опори: у мажорі <code>I, IV, V, vi</code>, у мінорі <code>i, iv, V, VI</code>.</li>\n        <li><strong>Рівень 2 — Діатоніка (ii–vi / ii°–VII):</strong> Інші акорди тональності (у мажорі також <code>ii</code> та <code>iii</code>; у мінорі <code>ii°, III, v, V, VII</code>).</li>\n        <li><strong>Рівень 3 — Розширені (V/V / N6):</strong> Додаються <code>V7</code>, побічна домінанта <code>V/V</code> та неаполітанський акорд <code>N6</code> у мінорі.</li>\n        <li><strong>Рівень 4 — Джаз і тритонова заміна (♭II7 / iiø7):</strong> Повний арсенал до тритонової заміни <code>♭II7</code> і мінорного <code>ii–V</code> (<code>iiø7</code>).</li>\n        <li><strong>Рівень 5 — Обернення (I⁶, I⁶₄–V, V⁶₅ …):</strong> визнач акорд <em>і</em> його обернення: секстакорди (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), квінтсекстакорди (<code>ii⁶₅</code>, <code>V⁶₅</code>) і кадансовий квартсекстакорд <code>I⁶₄</code> перед домінантою – чотириголосно з ведучою басовою лінією (мінор: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>\n      </ul>\n\n      <h3>Розпізнавання кадансів</h3>\n      <p>Тут такти 3 і 4 приховані. Ти визначаєш, <strong>як закінчується фраза</strong>. <strong>Повний каданс</strong> (<code>V → I</code>, прибули), <strong>половинний каданс</strong> (<code>… → V</code>, відкрито), <strong>перерваний каданс</strong> (<code>V → vi</code> або <code>V → VI</code>, несподіванка) і <strong>плагальний каданс</strong> (<code>IV → I</code> або <code>iv → i</code>, як «Амінь»). Рівень 1 починається з повного й половинного, рівень 4 поєднує всі чотири з оберненнями та кадансовим квартсекстакордом. У мінорі завжди звучить мажорна домінанта зі ввідним тоном.</p>\n\n      <h3>Розпізнай модуляцію</h3>\n      <p>Перші чотири акорди утверджують початкову тональність, наступні чотири ведуть до нової. З до мажору домінанта веде в соль мажор, субдомінанта — у фа мажор, а паралельна тональність — ля мінор. З ля мінору цілі — мі мінор, ре мінор і до мажор. Останні два акорди підтверджують нову тоніку.</p>\n\n      <h3>Інші вправи</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Каданси й акорди:</strong> Ти чуєш тоніку, а потім каданс. Спершу вибери вид кадансу, потім акорди.</li>\n        <li><strong>Який акорд пасує?</strong> Послухай коротку мелодію і вибери акорд до кожного такту. «Слухати» відтворює і твої акорди. Часто пасує кілька, а після перевірки можна послухати інший супровід.</li>\n        <li><strong>Джазові послідовності:</strong> Послухай тоніку, а потім послідовність. Доповни пропущені акорди, від <code>ii–V–I</code> до тритонової заміни.</li>\n        <li><strong>Диктант акордових послідовностей:</strong> Записуй чотириголосі послідовності. Спочатку досить символів, згодом додаються обернення, бас і верхній голос.</li>\n      </ul>\n\n      <h3>Ступені чи функції?</h3>\n      <p>Над списком рівнів (або в налаштуваннях у пункті «Позначення акордів») ти перемикаєшся між римськими цифрами (<code>I – IV – V</code>) і німецькими функційними символами (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, у мінорі <code>t – s – D</code>). Нижній індекс показує бас (<code>T₃</code> = терція в басу). Твій поступ не змінюється.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Керування, Режим слухання та Іспит</h4>\n        <p>Над сценою обирай <strong>Тональність</strong> і <strong>Темп (BPM)</strong>. Унизу <strong>Тоніка (I)</strong> / <strong>Тоніка (i)</strong> та <strong>Ще раз акорд</strong> тримають опору; <strong>Повтор по колу</strong> зациклює зворот, а <strong>Лише слухати</strong> веде пасивний прогін із підказкою. Після помилки <strong>Твій вибір</strong> і <strong>Шукане</strong> відтворюють обидва акорди, а <strong>Почути басову ноту</strong> грає лише бас. В <strong>Іспиті категорії</strong> маєш одну спробу на запитання.</p>\n      </div>\n    "},"interval":{"tagClass":"tag-peach","tag":"Як це працює • Інтервали","title":"Як працюють вправи на інтервали","lead":"Тренуй розпізнавання чистих двозвуків — мелодичних висхідних, низхідних, гармонічних та інтервалів над підкладкою струнних. Мелодичні вправи спершу завжди починаються з До, а після невеликої практики стартова нота змінюється. З підкладкою вона змінюється щоразу, завжди у зручному середньому регістрі. (Акорди й обернення тепер в окремому модулі <strong>Акорди</strong>!)","sections":"\n      <h3>Інтервали на слух</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-peach\">\n          <h5>Мелодичні інтервали (вгору)</h5>\n          <p>Два звуки лунають послідовно вгору: у 1-му такті звучить стартова нота (<code>F3–E4</code>), у 2-му ти визначаєш стрибок угору.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Мелодичні інтервали (вниз)</h5>\n          <p>Два звуки спускаються послідовно вниз: старт із верхнього тону (<code>F#4–F5</code>) — класична перевірка для уважного вуха! Відлік іде від верхнього тону. Мажор і мінор тут означають величину інтервалів, а не тональність: на велику терцію нижче від До лежить Ля♭.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Гармонічні інтервали</h5>\n          <p>Обидва звуки звучать одночасно. Слухай чистоту злиття або акустичне тертя — після відповіді картка показує обидві ноти (напр. <code>C4 + G4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Інтервали над підкладкою основного тону (Струнні ➔ Фортепіано)</h5>\n          <p>Тепла <strong>струнна підкладка</strong> тримає основний тон як гармонічний килим. Після паузи <strong>фортепіано</strong> грає шуканий інтервал поверх неї — повзунки <strong>Тонічна педаль</strong> (стандартно 50%) та <strong>Інтервал</strong> дозволяють гнучко налаштувати баланс.</p>\n        </div>\n      </div>\n\n      <h3>Інші вправи</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Інтонація:</strong> Над витриманим звуком лунає другий. Він занизький, чистий чи зависокий?</li>\n        <li><strong>Читання інтервалів:</strong> На нотному стані є дві ноти. Вибери відповідний інтервал.</li>\n        <li><strong>Влучай в інтервали:</strong> Лунає вихідний тон, а ти співаєш указаний інтервал. Lauscher слухає через мікрофон.</li>\n        <li><strong>Грай інтервали:</strong> Зіграй указаний інтервал на своїй клавіатурі або на екранній.</li>\n      </ul>\n\n      <h3>Рівні: Мажор, Мінор, Діапазон, Хроматика та Власний вибір</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Початковий (Рівень 1 у мажорі / Мінор 1):</strong> Чотири опорні інтервали тризвуку: чиста прима (<code>P1</code>), велика терція (<code>M3</code> у мажорі) або мала терція (<code>m3</code> у мінорі), чиста квінта (<code>P5</code>) та октава (<code>P8</code>).</li>\n        <li><strong>Нижня половина 1–4 (Рівень 2 у мажорі / Мінор 2):</strong> Нижній тетрахорд (4 інтервали): прима (<code>P1</code>), велика секунда (<code>M2</code>), велика або мала терція (<code>M3</code> / <code>m3</code>) і чиста кварта (<code>P4</code>).</li>\n        <li><strong>Верхня половина 5–8 (Рівень 3 у мажорі / Мінор 3):</strong> Верхній тетрахорд (4 інтервали): чиста квінта (<code>P5</code>), велика або мала секста (<code>M6</code> / <code>m6</code>), велика або мала септима (<code>M7</code> / <code>m7</code>) та октава (<code>P8</code>).</li>\n        <li><strong>Усі інтервали 1–8 (Рівень 4 у мажорі / Мінор 4):</strong> Усі 8 діатонічних інтервалів від прими до октави в мажорі або натуральному мінорі.</li>\n        <li><strong>За діапазоном:</strong> Сталі набори без прими, як на багатьох іспитах: спершу до квінти, потім до октави, наприкінці з тритоном.</li>\n        <li><strong>Рівень 5 — Хроматика:</strong> Усі 15 інтервалів від прими до великої нони (<code>M9</code>), включно з малими інтервалами й тритоном (<code>TT</code>).</li>\n        <li><strong>Вільна тональність і лади (Власне тренування інтервалів):</strong> Обирай фіксовану <strong>Тоніку</strong> (<code>C</code>–<code>H</code>) або <strong>Випадково</strong>, будь-яку <strong>Гаму чи лад</strong> (<em>Мажор/Іонійський</em>, <em>Натуральний/Гармонічний/Мелодичний мінор</em>, <em>Дорійський</em>, <em>Фригійський</em>, <em>Лідійський</em>, <em>Міксолідійський</em>, <em>Локрійський</em>, <em>Хроматична</em>), <strong>Діапазон</strong> (<em>Початківець</em>, <em>1–4</em>, <em>5–8</em>, <em>1–8</em>) або вмикай окремі інтервали — на сторінці категорії та безпосередньо під час вправи через бейдж угорі праворуч.</li>\n      </ul>\n\n      <h3>Як читати скорочення інтервалів</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Літера = якість (чиста, велика, мала), цифра = щабель (<code>1</code>–<code>9</code>):</strong> Цифра рахує кроки гамою від нижньої ноти (<code>1</code> = прима, <code>2</code> = секунда, <code>3</code> = терція … до <code>9</code> = нона), а літера перед нею уточнює точну ширину в півтонах.</li>\n        <li><strong><code>P</code> = Чистий (<em>Perfect</em>):</strong> Стосується прими (<code>P1</code>), кварти (<code>P4</code>), квінти (<code>P5</code>) й октави (<code>P8</code>). Вони не діляться на великі й малі — звучать максимально відкрито й прозоро.</li>\n        <li><strong><code>M</code> і <code>m</code> (Міжнародні) або <code>G</code> і <code>k</code> (Німецькі):</strong> Використовуються для секунд (<code>2</code>), терцій (<code>3</code>), секст (<code>6</code>), септим (<code>7</code>) і нон (<code>9</code>):<br>\n          – <strong>Велика літера <code>M</code></strong> (<em>Major</em>, нім. <strong><code>G</code></strong> = <em>Groß</em>) позначає ширший, світліший варіант (напр. <code>M3</code> / <code>G3</code> = велика терція, 4 півтони).<br>\n          – <strong>Мала літера <code>m</code></strong> (<em>minor</em>, нім. <strong><code>k</code></strong> = <em>klein</em>) завжди на <strong>1 півтон вужча</strong>, тепліша або напруженіша (напр. <code>m3</code> / <code>k3</code> = мала терція, 3 півтони). Звертай увагу на регістр літери <code>m</code> проти <code>M</code> — це різні звуки!</li>\n        <li><strong><code>TT</code> = Тритон:</strong> Електрична середина октави на відстані 6 півтонів між <code>P4</code> і <code>P5</code>.</li>\n      </ul>\n      <p><em>Зміна нотації:</em> Будь-коли перемикайся між <strong>Міжнародними (P / M / m)</strong> та <strong>Німецькими (P / G / k)</strong> у меню <strong>Налаштування → Мова та нотація → Музична нотація → Назви інтервалів</strong>.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Спів, порівняння та Іспит</h4>\n        <p>Плашка <strong>Співай</strong> угорі (з опціональною <em>Паузою для наспівування</em>) допомагає відчути відстань голосом. Унизу <strong>Вихідний тон</strong> нагадує стартову ноту; після помилки <strong>Твій вибір</strong> і <strong>Шукане</strong> відтворюють обидва інтервали від тієї самої ноти й у тому самому напрямку. Кнопка <strong>Повтор по колу</strong> повторює завдання по колу (а <strong>Авто-перехід</strong> вмикається в Налаштуваннях), <strong>Лише слухати</strong> дає пасивний повтор, а <strong>Іспит категорії</strong> перевіряє мажор, мінор, обидва разом, хроматику, інтервали за діапазоном або твою власну тональність.</p>\n      </div>\n    "},"chords":{"tagClass":"tag-sage","tag":"Як це працює • Акорди","title":"Як працюють вправи на акорди","lead":"Навчися миттєво впізнавати будову акорду як у розкладеному вигляді (арпеджіо вгору чи вниз), так і в одночасному співзвуччі — а також чути, який саме тон тримає бас.","sections":"\n      <h3>Вправи</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Акорди арпеджіо (вгору ↗)</h5>\n          <p>Ноти акорду звучать одна за одною знизу вгору, щоб ти міг виразно простежити кожну терцію, квінту й септиму — після правильної відповіді акорд збирається у щільний акорд.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Акорди арпеджіо (вниз ↘)</h5>\n          <p>Акорд розгортається згори донизу. Чудово ламає звичку слухати лише знизу вгору — після відповіді звучить повний одночасний акорд.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Акорди (одночасно)</h5>\n          <p>Три–п’ять нот звучать єдиною барвою. Спирайся на загальне світло чи напругу — відкрита картка одразу програє висхідне арпеджіо (напр. <code>C4 · E4 · G4 · B4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Обернення акордів</h5>\n          <p>Визнач, який тон лежить у басу: <code>Бас: 1</code> (основний вид), <code>Бас: 3</code> (секстакорд), <code>Бас: 5</code> (квартсекстакорд) або <code>Бас: 7</code> (терцквартакорд). Басова лінія лишається в середині діапазону, щоб тренувати темброве розташування, а не абсолютну висоту.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Тип акорду + обернення</h5>\n          <p>Визнач обидва одночасно: торкнись типу акорду й обернення в будь-якому порядку – відповідь перевіряється, щойно обрано обидва. Неможливі пари, як-от тризвук у 3-му оберненні, заблоковано; після помилки правильна частина лишається вибраною.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Джазові войсінги</h5>\n          <p>Вслухайся в терцію, септиму й надбудови в різних розташуваннях і визнач тип акорду.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Грай акорди</h5>\n          <p>Зіграй указаний акорд на своїй клавіатурі або на екранній, згодом також з оберненнями та септакордами.</p>\n        </div>\n      </div>\n\n      <h3>Складність типів акордів</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Вступний рівень — Мажор чи мінор:</strong> Лише ці дві барви, світла або м’яка. Ідеально, перш ніж додадуться зменшені та збільшені акорди.</li>\n        <li><strong>Рівень 1 — Основні тризвуки:</strong> Чотири фундаменти: мажорний (<code>maj</code>), мінорний (<code>m</code>), зменшений (<code>dim</code>) і збільшений (<code>aug</code>).</li>\n        <li><strong>Рівень 2 — Септакорди й Sus:</strong> Додаються затриманий <code>sus4</code>, домінантсептакорд (<code>7</code>), великий мажорний (<code>maj7</code>) і малий мінорний (<code>m7</code>).</li>\n        <li><strong>Рівень 3 — Розширені септакорди:</strong> Додаються <code>sus2</code>, напівзменшений (<code>m7♭5</code>), зменшений (<code>°7</code>) і мінорно-великий (<code>m(maj7)</code>).</li>\n        <li><strong>Рівень 4 — Джаз і надбудови:</strong> Усі 15 акордових барв включно з насиченими джазовими <code>maj9</code>, <code>7♭9</code> та <code>7♯9</code>.</li>\n        <li><strong>Рівень 5 – Як на іспиті, чотириголосно:</strong> мажор, мінор, збільшений, <code>7</code>, <code>maj7</code>, <code>m7</code>, <code>°7</code>, а також мажор і мінор із доданою секстою (<code>6</code>, <code>m6</code>) – в основному виді, чотириголосно в тісному розташуванні між g і c³.</li>\n      </ul>\n\n      <h3>Складність обернень</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Рівень 1 — Мажорні тризвуки (3):</strong> Основний вид (<code>Бас: 1</code>), 1-ше обернення (<code>Бас: 3</code>) та 2-ге обернення (<code>Бас: 5</code>).</li>\n        <li><strong>Рівень 2 — Мажор і мінор (3):</strong> Усі три положення у змішаному режимі для світлого мажору й теплого мінору.</li>\n        <li><strong>Рівень 3 — Септакорди (4):</strong> Чотиризвуки (<code>7</code>, <code>maj7</code>, <code>m7</code>), що додають 3-тє обернення з септимою в басу (<code>Бас: 7</code>).</li>\n        <li><strong>Рівень 4 – Мажор, мінор і зменшений (3):</strong> тепер і зменшений тризвук. Збільшений свідомо пропущено: його обернення звучать як інші збільшені тризвуки в основному виді.</li>\n        <li><strong>Рівень 5 – Чотириголосно, тісне розташування:</strong> бас і три верхні голоси в межах октави; подвоюється басовий тон.</li>\n        <li><strong>Рівень 6 – Чотириголосно, широке розташування:</strong> верхні голоси розставлені ширше за октаву – як у хоровому викладі.</li>\n      </ul>\n\n      <h3>Складність «Тип акорду + обернення»</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Рівень 1 – Тризвуки:</strong> мажор, мінор і зменшений в основному виді, 1-му або 2-му оберненні.</li>\n        <li><strong>Рівень 2 – Тризвуки чотириголосно:</strong> ті самі акорди в тісному й широкому розташуванні.</li>\n        <li><strong>Рівень 3 – Септакорди:</strong> <code>7</code>, <code>maj7</code>, <code>m7</code> і <code>ø7</code> включно з 3-м оберненням.</li>\n        <li><strong>Рівень 4 – Тризвуки й септакорди:</strong> усі сім типів акордів упереміш, у тісному й широкому розташуванні.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Поради для практики</h4>\n        <p>Кнопка <strong>Основний тон</strong> завжди програє приму акорду; після помилки <strong>Твій вибір</strong> і <strong>Шукане</strong> відтворюють обидва акорди на тій самій основі, а в оберненнях <strong>Почути басову ноту</strong> ізолює найнижчий голос. Також доступні <strong>Повтор по колу</strong>, <strong>Лише слухати</strong> та <strong>Іспит за категорією</strong>.</p>\n      </div>\n    "},"melody":{"tagClass":"tag-lilac","tag":"Як це працює • Мелодії","title":"Як працює мелодичне тренування","lead":"Поєднай ладовий слух із ритмом просто на нотному стані: після короткого кадансу й такту відліку ти чуєш фразу та розв’язуєш її нота за нотою. Інші вправи вчать порівнювати, стежити за окремими голосами й співати.","sections":"\n      <h3>Мелодії на слух</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Каданс, відлік і справжній нотний стан:</strong> Послідовність (<code>I – vi – IV – V</code> у мажорі, <code>i – VI – iv – V</code> у мінорі) фіксує тональність, далі йде 1 такт відліку, а потім коротка фраза, яку видно на нотному стані.</li>\n        <li><strong>2. Стилі мелодій на вибір:</strong> На сторінці категорії обирай <strong>Ритмічна мелодія</strong> (тривалості вже показано на стані, фокус на висоті), <strong>Комбо-диктант</strong> (визначаєш висоту на клавіатурі <em>і</em> тривалість <code>1/8</code>, <code>1/4</code>, <code>1/4.</code>, <code>1/2</code> унизу в будь-якому порядку) або <strong>Рівномірно (База)</strong> (рівні половинні ноти для старту).</li>\n        <li><strong>3. Послідовне розкриття на нотоносці:</strong> Щойно нота розгадана, її назва (<code>Do–Ti</code> або цифра ступеня <code>1–7</code>) з’являється під нотним станом, а фокус іде до наступного знака питання.</li>\n        <li><strong>4. Повтор і натискання на ноти:</strong> Натискай <strong>▶ Слухати</strong>, щоб почути всю фразу без втрати прогресу. <strong>Ще раз ноту</strong> (або клік по вже розгаданій чи поточній ноті на стані) програє окремо цей звук із коротким пульсом.</li>\n      </ul>\n\n      <h3>Рівні, тональності та керування</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Рівень 1 — Do–Fa:</strong> Короткі фрази в нижньому тетрахорді (<code>Do, Re, Mi, Fa</code>).</li>\n        <li><strong>Рівень 2 — Sol–Do:</strong> Короткі фрази у верхньому діапазоні (<code>Sol, La, Ti, Do</code>).</li>\n        <li><strong>Рівень 3 — Уся тональність:</strong> Усі сім ступенів (від <code>Do</code> до <code>Do</code>).</li>\n        <li><strong>Рівень 4 — Гармонічний мінор:</strong> Мінорна гама з підвищеним VII ступенем як ввідним тоном (<code>Ti</code>).</li>\n        <li><strong>Рівні 5 і 6 — Довгі фрази:</strong> Більше нот і стрибки по тризвуку, спершу в мажорі, потім у гармонічному мінорі.</li>\n        <li><strong>Тональність і діапазон:</strong> Над списком рівнів вибираєш <strong>До мажор / До мінор</strong> або <strong>Випадкові тональності</strong>, а також <strong>1 октава</strong> або <strong>Кілька октав</strong>. Поступ рахується окремо для кожної комбінації. «Також опрацьовано» показує біля кожного рівня інші комбінації, які ти вже знаєш.</li>\n        <li><strong>Помічники:</strong> Угорі керуй <strong>Тональністю</strong>, <strong>Пульсом</strong> і <strong>Темпом (BPM)</strong>; унизу є <strong>Тоніка (Do)</strong>, <strong>Авто-перехід</strong> (ліворуч), <strong>Лише слухати</strong> та <strong>Іспит категорії</strong>.</li>\n      </ul>\n\n      <h3>Порівняння фраз і музичні ознаки</h3>\n      <p><strong>Знайди зміну:</strong> Порівняй A і B. На рівні 3 у кожному такті дві долі. На рівні 5 звучить один варіант. Рахуй зліва, щоб знайти хибну ноту в записі.</p>\n      <p><strong>Музичні ознаки:</strong> Гучність зростає чи спадає? Для артикуляції слухай паузи, для темпу — час між початками звуків. Терція над останнім звуком допомагає розрізнити мажор і мінор.</p>\n\n      <h3>Кілька голосів, джаз і спів</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Вирізняй голоси:</strong> Кілька голосів звучать разом. Вибери нотний запис голосу, про який запитують.</li>\n        <li><strong>Два запитання на слух:</strong> Послухай фразу й дай відповідь на обидва запитання, перш ніж перевіряти.</li>\n        <li><strong>Джазові фрази:</strong> Короткі джазові мотиви: спершу розпізнати, потім доповнити, а наприкінці записати свінговий диктант.</li>\n        <li><strong>Проспівай один голос:</strong> Послухай кілька голосів, а потім проспівай потрібний без супроводу. Важлива лише послідовність звуків.</li>\n        <li><strong>Повторюй мелодії:</strong> Lauscher грає коротку мелодію, а ти повторюєш її голосом. Мікрофон оцінює кожен звук.</li>\n      </ul>\n    "},"solfege":{"tagClass":"tag-sage","tag":"Як це працює • Сольфеджіо","title":"Як працює функціональне сольфеджіо","lead":"Релятивне сольфеджіо (рухоме Do) формує відносний слух у мажорі та мінорі: ти вчишся впізнавати кожен ступінь ладу (Do–Ti, Do–Re–Me–Fa–Sol–Le–Te або цифри) за його унікальним тяжінням у тональності.","sections":"\n      <h3>Як проходить кожен раунд</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Контекстний каданс:</strong> Коротка послідовність надійно фіксує тональний центр — <code>I – vi – IV – V</code> у мажорі або <code>i – VI – iv – V</code> у мінорі.</li>\n        <li><strong>2. Цільовий ступінь:</strong> Після паузи звучить одна ізольована нота з активного діапазону.</li>\n        <li><strong>3. Натисни на клавіатурі:</strong> Підписані (мажор: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, мінор: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em> або опціонально <em>цифри ступенів</em>) лише активні клавіші в зручній рамці; інші приглушено.</li>\n        <li><strong>4. Тихі помилки й природне розв’язання:</strong> Помилкове натискання позначається як помилка без звуку, щоб не збивати ладову пам’ять. Правильна клавіша загоряється і програє розв’язання до тоніки (<code>Do–Fa</code> униз, <code>Sol–Ti/Te</code> угору).</li>\n      </ul>\n\n      <h3>Влучай у ступені</h3>\n      <p>Тут співаєш ти: після кадансу з’являється ступінь, і ти влучаєш у нього голосом. Lauscher слухає через мікрофон.</p>\n\n      <h3>Мажор, Мінор і Власна тональність (рівні)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Рівні 1 і 2 – Половини гами (по 4 ноти):</strong> М’який старт лише з 4 активними клавішами: нижня половина <code>Do–Fa</code>, потім верхня <code>Sol–Do</code> у фіксованому <code>до мажорі</code> чи <code>до мінорі</code>.</li>\n        <li><strong>Рівні 3 і 4 – Повна гама (1 октава):</strong> Усі 7 ступенів у <code>до мажорі</code> / <code>до мінорі</code> (рівень 3) або в одній випадковій тональності на всю сесію (рівень 4).</li>\n        <li><strong>Рівні 5 і 6 – Кілька октав:</strong> Цільові ноти стрибають у нижчу чи вищу октаву — у фіксованій <code>C</code> (рівень 5) або випадковій сталій тональності (рівень 6).</li>\n        <li><strong>Рівні 7 і 8 – Модуляції:</strong> Кожне розгадане завдання переносить слух у нову тональність — спершу в 1 октаві (рівень 7), потім у кількох октавах (рівень 8).</li>\n        <li><strong>Повний набір для Мажору й Мінору:</strong> Усі рівні симетрично доступні для мажору та натурального мінору.</li>\n        <li><strong>Власна тональність (Мажор і Мінор):</strong> Обирай лад (мажор/мінор), будь-яку з 12 тональностей (або випадково), діапазон (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>Повна гама</code>) та октаву — перед стартом або будь-коли через клікабельний бейдж угорі праворуч у вправі.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Підказки, Спів, Позначення та Іспит</h4>\n        <p>Угорі <strong>Співай</strong> (із <em>Паузою для наспівування</em> за бажанням) пропонує проспівати ступінь до Do / 1, поруч регулюється <strong>Темп (BPM)</strong>. Над клавіатурою розташовані <strong>бейдж тональності</strong> (грає мажорний або мінорний тонічний тризвук), <strong>Тоніка (Do)</strong> і <strong>Ще раз ноту</strong>. <strong>Повтор по колу</strong> повторює звук кожні 3 секунди, а <strong>Лише слухати</strong> розв’язує автоматично. Перемикай <strong>Склади</strong> vs. <strong>Цифри</strong> (<code>1–7</code> / <code>♭3, ♭6, ♭7</code>) та <strong>Авто-перехід</strong> у <strong>Налаштуваннях</strong> — а <strong>Іспит категорії</strong> перевіряє Мажор, Мінор, Половини, Мажор і Мінор по черзі та Власну тональність.</p>\n      </div>\n    "},"rhythm":{"tagClass":"tag-sage","tag":"Як це працює • Ритм","title":"Як працюють ритмічні тренування","lead":"Тренуй пульс і метр, ритмічний диктант, повторення ритмів на слух і з нот та відчуття ґруву — на однолінійному стані й у зручному темпі (BPM).","sections":"\n      <h3>Огляд вправ</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Розпізнавання розміру та метра:</strong> Слухай два такти перкусії (з акцентом на <code>1</code>) і розрізняй <code>4/4</code> &amp; <code>3/4</code> (Рівень 1), <code>2/4</code> &amp; <code>6/8</code> (Рівень 2) і непарні розміри <code>5/4</code> &amp; <code>7/8</code> (Рівень 3). <strong>Чвертний пульс</strong> завжди дає базовий метр.</li>\n        <li><strong>Ритмічний диктант:</strong> Після одного такту відліку звучить ритм на клаве. До рівня 4 ти розв’язуєш один візерунок доля за долею: від чвертей, восьмих і пауз через офбіти й тріолі до шістнадцятих і синкоп. Від рівня 5 чуєш кілька тактів і для кожного вибираєш відповідний запис. Допомагають <strong>Метроном (1–4)</strong>, <strong>Повторити долю</strong> або <strong>Повторити такт</strong> і <strong>Авто-перехід</strong>.</li>\n        <li><strong>Пульс і відлуння:</strong> Тапай у пульсі, доки не заповняться всі поля. Згодом ти також визначаєш розмір або повторюєш два такти.</li>\n        <li><strong>Повторити ритм:</strong> Lauscher дає відлік і грає зразок, а ти повторюєш ритм на <strong>Tap-педі</strong> (або <code>Пробілом</code>). Допомагають <strong>Клік</strong> і <strong>Послухати ритм</strong>; на рівні 4 (<em>Сліпий режим</em>) клік замовкає під час твоєї черги.</li>\n        <li><strong>Вистукуй ритми з нот:</strong> Тут нічого не грають наперед. Читаєш ритм просто з нотного стану й вистукуєш його під метроном після такту відліку (рівень 4: <em>без метронома</em>).</li>\n        <li><strong>Часова шкала:</strong> Після вистукування бачиш для кожного удару, чи він був <code>точно</code>, <code>майже</code>, <code>пропущено</code> чи <code>зайве</code>.</li>\n        <li><strong>Ґрув, акценти та мікротаймінг:</strong> Рівень 1 — <em>Стилі ґруву</em> (марш, бекбіт, синкопа, свінг, 3 проти 2); Рівень 2 — <em>Акцент ковбела</em> на слабкій долі (<code>1</code>–<code>4+</code>); Рівень 3 — <em>Мікротаймінг (±55 мс)</em> і Рівень 4 — <em>Профі (±28 мс)</em> (поспіх, точно «в кишеню» або відтяжка).</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Порада та Іспит категорії</h4>\n        <p>Починай <strong>Повторити ритм</strong> з увімкненим <strong>кліком</strong> близько 80–95 BPM і за бажанням увімкни <strong>Авто-перехід</strong> ліворуч знизу. Коли відчуєш впевнений пульс, переходь у <strong>Сліпий режим</strong>, <strong>читання з нот без метронома</strong>, режим <strong>Лише слухати</strong> або <strong>Іспит категорії</strong>.</p>\n      </div>\n    "},"production":{"tagClass":"tag-lilac","tag":"Як це працює • Продакшн і зведення","title":"Як працюють вправи з продакшну й зведення","lead":"Тренуй студійний слух від основ до міксу гурту: чисті синусоїди та EQ у рожевому шумі, а також стереопанораму, Boost/Cut EQ, баланс гучності, глибину реверберації та компресію на справжніх багатодоріжкових ґрувах.","sections":"\n      <h3>Вправи</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Розпізнати частоти (чистий синусоїдальний тон):</strong> Почуй вирівняний за гучністю синус від саб-басу (<code>63 Гц</code>) до повітряних верхів (<code>12 кГц</code>) у наборах <strong>5 смуг</strong>, <strong>8 октавних смуг</strong> або <strong>12 смуг</strong>. Натискай <strong>«Опора: 1 кГц»</strong> будь-коли, щоб знову відкалібрувати слух.</li>\n        <li><strong>Підсилення EQ у рожевому шумі:</strong> У <strong>вільному тренуванні</strong> рожевий шум одразу звучить безперервно з увімкненим цільовим підсиленням EQ (Рівень 1: Широкий EQ <code>+10 дБ / Q 1,6</code>, Рівень 2: Октавний <code>+8,5 дБ / Q 2,6</code>, Рівень 3: Хірургічний <code>+7 дБ / Q 4,2</code>). Плавно перемикайся на чистий шум через верхню картку <strong>Нейтральний</strong> або кнопку <strong>«Слухати нейтральний»</strong>. У режимі <strong>Лише слухати</strong> застосунок спершу коротко вмикає <em>нейтральний шум</em>, далі довше — <em>підсилення EQ</em>, і після короткої паузи автоматично показує смугу.</li>\n        <li><strong>Стереопанорама:</strong> Слухай короткі багатодоріжкові аранжування (наприклад, <em>Soul-Funk, Акустичний поп, Джаз-боса, Камерний поп</em>) і визначай місце потрібного інструмента між лівим і правим каналами: <strong>Рівень 1</strong> — <strong>5 зон</strong> (<code>L 100 %</code> до <code>R 100 %</code>), <strong>Рівень 2</strong> — <strong>7 нюансів</strong>, <strong>Рівень 3</strong> — <strong>плавний повзунок</strong> (допуск <code>±15 %</code>), а <strong>Рівень 4</strong> пропонує розмістити <strong>3 інструменти одночасно</strong> на сцені. <strong>Петля (Loop)</strong> вмикається автоматично, <strong>«Тест L / R»</strong> перевіряє навушники, а після відповіді <strong>півкругла сцена</strong> та <strong>«Повний мікс» / «Сольний»</strong> показують увесь мікс.</li>\n        <li><strong>EQ у міксі гурту (Boost і Cut):</strong> Почуй параметричну еквалізацію безпосередньо на шині гурту або окремій доріжці — від <strong>5 основних смуг (+Boost)</strong> через <strong>Boost і Cut</strong> та <strong>7 смуг</strong> до <strong>Окрема доріжка в міксі</strong> (з живим A/B-перемикачем проти <strong>Нейтральний</strong> і порівнянням <strong>Сольний</strong> після розв’язання).</li>\n        <li><strong>Баланс гучності:</strong> Оцінюй відхилення гучності інструмента в <strong>5 або 7 зонах дБ</strong> чи на <strong>Рівнях 3 і 4</strong> підводь одну або дві доріжки <strong>живими фейдерами</strong> точно до збалансованого референсного міксу (допуск <code>±1,5 дБ</code>).</li>\n        <li><strong>Глибина реверберації та простір:</strong> Розпізнавай третій вимір у міксі — наскільки близько чи далеко в просторі звучить інструмент (<strong>3 або 4 плани глибини</strong>), розрізняй <strong>розміри приміщення</strong> (<em>Сухий · Мала кімната · Плита · Велика зала</em>), а на <strong>Рівні 4</strong> розстав <strong>3 інструменти</strong> від переднього плану вглиб.</li>\n        <li><strong>Компресія та динаміка:</strong> Тренуй слух до динаміки без обману гучністю (з автоматичним вирівнюванням гучності): визначай скомпресований мікс у <strong>порівнянні A/B</strong>, розрізняй <strong>силу компресії</strong>, <strong>час атаки</strong> (<em>Швидка / м’яка</em> vs. <em>Повільна / хльостка</em>) та <strong>характер динаміки</strong> (<em>Punchy · М’який · Пампінг</em>) — після відповіді з графіком передатної характеристики та живим індикатором Gain Reduction.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Навушники, безпека слуху та Іспит</h4>\n        <p>Для вправи <strong>Стереопанорама</strong> радимо закриті або відкриті <strong>навушники</strong> (або правильно розташовані студійні монітори); вправи з міксом гурту також відкалібровані так, щоб різниця залишалася чіткою навіть у дорозі на мобільних пристроях. Захисний лімітер на -14 dBFS, вирівнювання гучності навколо 2–4 кГц і плавні переходи бережуть слух. Після помилки допомагають <strong>Чому? (з відповіддю)</strong>, пряме порівняння з <strong>Нейтральний</strong>, а також м’яке <strong>виділення фокусу</strong> потрібного інструмента на стереосцені. Коли відчуєш упевненість, перевір себе в <strong>Іспиті категорії</strong> — аж до іспитів студійного зведення <strong>Рівень 5 (EQ і баланс)</strong> та <strong>Рівень 6 (Простір і динаміка)</strong>.</p>\n      </div>\n    "},"modes":{"tagClass":"tag-peach","tag":"Як це працює • Лади й гами","title":"Як працює тренування ладів і гам","lead":"Забудь сухе зубріння: почуй кожен лад у живій музичній барві — від однієї спільної ноти чи в транспозиціях, з опцією підкласти суцільну струнну педаль основного тону.","sections":"\n      <h3>Огляд вправ</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Розпізнавання ладу / гами:</strong> Спочатку звучить нейтральна <strong>Опорна квінта</strong> (без терції), а потім висхідна 8-нотна гама: Рівень 1 — 4 базові лади (<code>Іонійський, Еолійський, Дорійський, Міксолідійський</code>), Рівень 2 — усі 7 у <code>C</code>, Рівень 3 — усі 7 зі зміною тоніки.</li>\n        <li><strong>Характерний ступінь і барва:</strong> Після опорної квінти короткий зворот виділяє ключовий тон (<code>♯4</code> лідійський, <code>♭7</code> міксолідійський, <code>♮6</code> дорійський, <code>♭2</code> фригійський або <code>♮7</code> у <strong>гармонічному мінорі</strong>) — поділено на мажорні лади (Рівень 1), мінорні (Рівень 2) та Усі + гармонічний мінор від різних звуків (Рівень 3).</li>\n        <li><strong>Модальні каданси та звороти:</strong> Короткі послідовності акордів (<code>i – IV</code> дорійський, <code>I – ♭VII</code> міксолідійський, <code>I – II</code> лідійський, <code>i – ♭II</code> фригійський): 4 базові вампи в <code>C</code> (Рівень 1) та всі 6 у різних тональностях (Рівень 2).</li>\n        <li><strong>Грай гами та лади:</strong> Зіграй указану гаму крок за кроком угору на своїй клавіатурі або на екранній. Після мажору й мінору йдуть церковні лади, далі гармонічний і мелодичний мінор та пентатоніка.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Підкладка основного тону, Опорна квінта й порівняння</h4>\n        <p>Спершу порівнюй лади від <strong>тієї самої тоніки</strong> (напр. <strong>До іонійський</strong> проти <strong>До міксолідійського</strong>). Кнопка <strong>«Підкладка основного тону: увімк./вимк.»</strong> підкладає теплі струнні під кожне завдання; натискай <strong>«Опорна квінта»</strong> (або ліву картку) будь-коли, а після помилки порівнюй лади кнопками <strong>Твій вибір</strong> і <strong>Шукане</strong>. Також доступні <strong>Повтор</strong>, <strong>Лише слухати</strong> та <strong>Іспит</strong>.</p>\n      </div>\n    "},"warmup":{"tagClass":"tag-sage","tag":"Як це працює • Вокальна розспівка","title":"Як проходить керована розспівка","lead":"Створено для хорових репетицій, уроків вокалу та занять удома: обери один із 5 діапазонів (SATB) і запусти будь-яку з 5 програм — із дихальною сферою, живою клавіатурою та півтоновою модуляцією.","sections":"\n      <h3>5 програм на вибір і 4 фази</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>5 готових програм:</strong> Обирай за часом <strong>Повну 5-хвилинну розспівку</strong> (усі 4 фази, 11 вправ із мажорною та мінорною гамами), <strong>Експрес-розспівку (прибл. 3 хв)</strong>, <strong>Гами (мажор і мінор)</strong>, <strong>Арпеджіо та перехід між регістрами</strong> або <strong>Хорове дихання й інтонування</strong>.</li>\n        <li><strong>Фаза 1 — Дихання й тіло:</strong> Дихальна сфера на <code>ffff / ssss</code> та легкі артикуляційні імпульси (<code>P – T – K</code>) будять опору без затиску горла.</li>\n        <li><strong>Фаза 2 — Резонанс і позиція:</strong> М’яке мугикання / вібрація губ (<code>Ммм / Бррр</code>) та низхідні зітхання по квінті (<code>5–4–3–2–1</code>) з’єднують регістри.</li>\n        <li><strong>Фази 3 і 4 — Гами, арпеджіо та хор:</strong> Повні октавні гами в <strong>мажорі, натуральному, гармонічному й мелодичному мінорі</strong>, а також тризвукові й октавні арпеджіо модулюють по півтонах для <strong>Хору, Сопрано, Альта, Тенора чи Басу</strong>, за ними йдуть голосні (<code>У → О → А → Е → І</code>) та акорд SATB.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Живе керування і клавіатура</h4>\n        <p>Плашки вгорі перемикають <strong>Діапазон (SATB)</strong>, <strong>Тембр супроводу</strong> (Фортепіано, Фортепіано + голос або Голос) і <strong>Темп</strong>, а <strong>пілюлі фаз</strong> дозволяють перестрибнути на будь-яку частину. Унизу кнопки <strong>«−1 / +1 півтон»</strong> і <strong>«Повторити»</strong> миттєво коригують висоту, а <strong>жива клавіатура</strong> дає змогу підіграти окремі тони.</p>\n      </div>\n    "},"notation":{"tagClass":"tag-sage","tag":"Як це працює • Нотна грамота","title":"Як працює тренування читання з листа","lead":"Читай ноти, інтервали й акорди в різних ключах, записуй їх самостійно й нотуй те, що чуєш.","sections":"\n      <h3>Читання нот</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Окремі ноти:</strong> У <strong>скрипковому</strong>, <strong>басовому</strong>, <strong>альтовому</strong> і <strong>теноровому</strong> ключах, у <strong>Міксі ключів</strong> (зміна кожні 3 ноти з підказкою) і на <strong>Подвійному нотному стані</strong> (скрипковий + басовий з фігурною дужкою) крайня ліва підсвічена нота грається на клавіатурі внизу.</li>\n        <li><strong>Читання акордів:</strong> Тризвуки й септакорди записані вертикально на стані. Замість клавіш ти обираєш відповідну <strong>картку символу</strong> (напр. <code>E, Em, E7, Esus4</code>): Рівень 1 (тризвуки у скрипковому), Рівень 2 (тризвуки в басовому), Рівень 3 (обернення в обох ключах) і Рівень 4 (усі типи й септакорди).</li>\n        <li><strong>Читання інтервалів:</strong> У мелодичному інтервалі ноти стоять поруч, у гармонічному — одна над одною. Рахуй обидві ноти. З рівня 3 визначай і якість інтервалу. Випадкова тональність змінюється кожні вісім пар.</li>\n        <li><strong>Читання з ключовими знаками:</strong> Читай цілі фрази з ключовими знаками на початку стану.</li>\n        <li><strong>Спів з аркуша:</strong> Ти чуєш перший звук і співаєш ноти у власному темпі. Мікрофон перевіряє висоту.</li>\n        <li><strong>Помилки та «Пропустити»:</strong> Хибна клавіша чи картка позначається як помилка і ставить стрічку на паузу, щоб спокійно перевірити розташування, ключ чи обернення. Кнопка <strong>Пропустити</strong> показує відповідь і рухає далі.</li>\n      </ul>\n\n      <h3>Пиши самостійно</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Побудова інтервалів:</strong> Постав другу ноту на стан, вибери її знак і перевір.</li>\n        <li><strong>Побудова акордів:</strong> Додай пропущені звуки над басом у тісному розташуванні. Щоб змінити ноту, вибери її внизу.</li>\n        <li><strong>Побудова гам:</strong> Вісім нот уже записані. Додай дієзи та бемолі, яких бракує, і послухай свою гаму, перш ніж перевірити її.</li>\n      </ul>\n\n      <h3>Диктанти</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Пропуски в мелодії:</strong> Послухай усю мелодію, вибери пропуск і постав висоту на стан. Ритм уже дано.</li>\n        <li><strong>Запис ритму:</strong> Вільно записуй кожен такт на ритмічній лінії: тривалості, паузи, крапки, ліги й тріолі.</li>\n        <li><strong>Мелодичний диктант (вільний):</strong> Вибери тривалість і постав висоту на стан. Тут ти самостійно записуєш і ритм, і ноти.</li>\n        <li><strong>Двоголосий диктант:</strong> Два голоси звучать разом. Спочатку записуєш один із них, згодом обидва.</li>\n      </ul>\n\n      <h3>Теорія музики й табулатура</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Визнач тональність:</strong> Визнач тональність за ключовими знаками. Однакові знаки можуть означати мажор або мінор.</li>\n        <li><strong>Визнач гаму:</strong> Тип видають півтони.</li>\n        <li><strong>Прочитай розмір:</strong> Кожна дужка позначає одну долю. У розмірі 2/2 (alla breve) дві половинні долі, а в 4/4 чотири чвертні.</li>\n        <li><strong>Символи й позначення:</strong> Динаміка, темп, артикуляція, прикраси та знаки порядку виконання, як-от <strong>Segno</strong> і <strong>Coda</strong>. Довідник зі звуковими прикладами є в розділі «Знання»: <strong>Символи й позначення</strong>.</li>\n        <li><strong>Табулатура:</strong> Читай цифри й акорди для гітари та баса, став аплікатури й записуй фрази на слух. Табулатура має власні інструкції.</li>\n      </ul>\n\n      <h3>Рівні та ключові знаки</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Окремі ноти:</strong> Рівень 1 (5 лінійок і 4 проміжки), Рівень 2 (<code>±2 додаткові</code>), Рівень 3 (<code>±3 додаткові</code>) та Рівень 4 з випадковими знаками (<code>♯</code>/<code>♭</code>) чи <strong>бекарами (<code>♮</code>)</strong> за активної тональності — у міжнародній або німецькій нотації.</li>\n        <li><strong>Ключові знаки (1–6 ♯/♭):</strong> Обери конкретну тональність або змінну добірку (Легкі, Середні, Усі 12) на сторінці нотації чи кнопкою <strong>Тональність</strong> угорі вправи.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Керування звуком, Лише слухати та Іспит</h4>\n        <p>Над відповідями кнопка <strong>Звук ноти: Так/Ні</strong> вимикає звук для абсолютно тихого читання з листа. Унизу <strong>▶ Послухати ноту</strong> / <strong>▶ Послухати акорд</strong> дає опціональну аудіопідказку у вільному режимі — а в <strong>Іспиті категорії</strong> перетворюється на <strong>▶ Опорний звук</strong> (<code>G4</code> / <code>F3</code> / <code>C4</code>), щоб не підказувати відповідь. Праворуч <strong>Лише слухати</strong> запускає автоматичний потік у вибраному <strong>Темпі</strong> (від <em>Дуже повільно</em> до <em>Дуже швидко</em>).</p>\n      </div>\n    "},"tablature":{"tagClass":"tag-sage","tag":"Як це працює • Табулатура","title":"Як працює «Читання табулатури»","lead":"Табулатура показує, де притискати струни. Тут ти вчишся називати струну й ноту.","sections":"\n      <h3>Як проходить раунд</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Поглянь на першу цифру:</strong> Питання завжди про першу, чітку цифру. Бліді цифри за нею йдуть далі.</li>\n        <li><strong>2. Відповідай:</strong> На рівні 1 ти натискаєш струну, з рівня 2 — ноту на клавіатурі. Октава не має значення.</li>\n        <li><strong>3. Слухай:</strong> Після правильної відповіді звучить нота, і ряд зсувається. Кнопка <strong>Послухати ноту</strong> зіграє її заздалегідь.</li>\n        <li><strong>4. Помилки:</strong> Сцена показує, як дорахувати до відповіді. Те саме місце повернеться пізніше.</li>\n      </ul>\n\n      <h3>Чотири рівні</h3>\n      <ul class=\"article-steps-list\">\n        <li data-tab-instrument=\"guitar\"><strong>Рівень 1, лінії та струни:</strong> Угорі висока струна e, унизу низька струна E. Струна 1 — найвища.</li>\n        <li data-tab-instrument=\"bass\"><strong>Рівень 1, лінії та струни:</strong> Угорі висока струна G, унизу низька струна E. Струна 1 — найвища.</li>\n        <li><strong>Рівень 2, ноти до 3-го ладу:</strong> Рахуй угору від відкритої струни, кожен лад — це півтон.</li>\n        <li><strong>Рівень 3, перша позиція з ♯ і ♭:</strong> Тепер додаються всі ноти до 4-го ладу.</li>\n        <li data-tab-instrument=\"guitar\"><strong>Рівень 4, лади з 5 по 12:</strong> 5-й лад звучить як наступна, вища відкрита струна, а на струні G — уже 4-й лад. На 12-му ладу назва струни повторюється.</li>\n        <li data-tab-instrument=\"bass\"><strong>Рівень 4, лади з 5 по 12:</strong> 5-й лад звучить як наступна, вища відкрита струна. На 12-му ладу назва струни повторюється.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Вправлятися без звуку</h4>\n        <p>Кнопкою <strong>Звук ноти: Так/Ні</strong> над відповідями ти вимикаєш ноту після відповіді. <strong>Лише слухати</strong> грає цифри одну за одною й називає відповідь.</p>\n      </div>\n    "},"tablature-ear":{"tagClass":"tag-sage","tag":"Як це працює • Табулатура","title":"Як працює «Табулатура на слух»","lead":"Ти чуєш коротку фразу й перевіряєш, яка табулатура їй відповідає. Так ти помітиш хибну цифру і в табулатурах з інтернету.","sections":"\n      <h3>Як проходить раунд</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Слухай:</strong> Натисни <strong>Слухати</strong>. Усі три табулатури починаються з того самого місця. <strong>Початковий звук</strong> грає лише першу ноту, <strong>Фраза</strong> — усе ще раз.</li>\n        <li><strong>2. Порівнюй:</strong> Знайди місця, де табулатури відрізняються, і уважно слухай саме там.</li>\n        <li><strong>3. Відповідай:</strong> Натисни відповідну табулатуру. Після цього фраза прозвучить ще раз, а позначка рухатиметься разом із нею. Дотик одразу веде далі.</li>\n        <li><strong>4. Помилки:</strong> Цифра, що відрізняється, отримує рамку. Кнопки <strong>Твій вибір</strong> і <strong>Шукаємо</strong> дають порівняти обидва варіанти на слух. Та сама фраза повернеться пізніше.</li>\n      </ul>\n\n      <h3>Чотири рівні</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Рівень 1, угору чи вниз:</strong> Три або чотири ноти. Головне — де мелодія підіймається, а де опускається.</li>\n        <li><strong>Рівень 2, точно до ладу:</strong> П’ять нот. Одна цифра відхиляється на один-два лади, або дві ноти поміняно місцями.</li>\n        <li><strong>Рівень 3, рифи з ритмом:</strong> Один такт після чотирьох тихих ударів. Штилі та ребра показують, які ноти короткі.</li>\n        <li><strong>Рівень 4, пошук помилки:</strong> Тепер є лише одна табулатура, і одна цифра в ній хибна. Знайди ноту, яка звучить інакше. Перша завжди правильна. Після помилки порівняй <strong>Записано</strong> і <strong>Зіграно</strong>.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Зашвидко?</h4>\n        <p>Зменш темп. Допомагає наспівування: коли співаєш ноту, легше помітити, чи наступна вища, чи нижча.</p>\n      </div>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>Як добре чути низькі ноти</h4>\n        <p>Найкраще вдягнути навушники. Динамік телефону відтворює низькі ноти баса лише тихо.</p>\n      </div>\n    "},"tablature-symbols":{"tagClass":"tag-lilac","tag":"Як це працює • Табулатура","title":"Як працюють «Знаки виконання»","lead":"Цифри кажуть, де притискати струну. Знаки кажуть, як зіграти звук. Тут ти вивчиш обидві форми: друковану й таку, як в інтернет-табулатурах.","sections":"\n      <h3>Як проходить раунд</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Читай:</strong> Іноді ти бачиш знак і шукаєш його значення, а іноді навпаки. <strong>Підказка</strong> дає пораду.</li>\n        <li><strong>2. Відповідай:</strong> Після цього на сцені з’являється назва знака, і ти чуєш, як він звучить. Раніше і те, і те видало б відповідь.</li>\n        <li><strong>3. Помилки:</strong> Ти дізнаєшся, якому знаку відповідає твій вибір, і можеш спробувати ще раз. Обидва повернуться пізніше.</li>\n      </ul>\n\n      <h3>Рівень 1: основні знаки</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Відкрита струна</strong> <code>0</code>: Ти граєш струну, не притискаючи її.</li>\n        <li><strong>Приглушений звук</strong> <code>x</code>: Рука на грифі лише торкається струни. Чути клацання без чіткого звуку.</li>\n        <li><strong>Цифри одна над одною:</strong> Усі звуки граються одночасно.</li>\n        <li><strong>Hammer-on</strong> <code>5h7</code>: Ти щипаєш лише перший звук. Для другого палець на грифі вдаряє по струні.</li>\n        <li><strong>Pull-off</strong> <code>7p5</code>: Ти зриваєш палець, і звучить нижчий звук.</li>\n        <li><strong>Slide</strong> <code>5/7</code> і <code>7&#92;5</code>: Палець ковзає струною до наступної цифри, вгору або вниз.</li>\n        <li><strong>Бенд</strong> <code>7b8</code>: Ти відтягуєш струну вбік, доки звук не стане вищим.</li>\n        <li><strong>Вібрато</strong> <code>7~</code>: Палець на грифі злегка рухає струну, і звук коливається.</li>\n      </ul>\n\n      <h3>Рівень 2: інші знаки</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Бенд на півтон</strong> <code>7b8</code>: Біля стрілки стоїть ½. Ти підтягуєш на півтон, тобто на один лад.</li>\n        <li><strong>Бенд на цілий тон</strong> <code>7b9</code>: Біля стрілки стоїть «full». Ти підтягуєш на цілий тон, тобто на два лади.</li>\n        <li><strong>Бенд із release</strong> <code>7b9r7</code>: Ти підтягуєш струну й відпускаєш її назад.</li>\n        <li><strong>Palm mute</strong> <code>PM---</code>: Ребро долоні злегка лежить на струнах біля підставки. Звук короткий і глухий. Пунктир показує, як довго.</li>\n        <li><strong>Let ring</strong> <code>let ring---</code>: Звуки тривають далі й накладаються один на одного.</li>\n        <li><strong>Натуральний флажолет</strong> <code>&lt;12&gt;</code>: Ти торкаєшся струни точно над порожком і не притискаєш її. Звук ясний, наче дзвіночок.</li>\n        <li><strong>Теппінг</strong> <code>12t</code>: Палець руки, що б’є по струнах, ударяє по ладу.</li>\n        <li><strong>Трель</strong> <code>5tr7</code>: Ти швидко чергуєш два звуки.</li>\n        <li><strong>Удар униз</strong> <code>d</code>: Ти вдаряєш по струні вниз, у бік підлоги. У друці знак квадратний і відкритий знизу.</li>\n        <li><strong>Удар угору</strong> <code>u</code>: Ти вдаряєш по струні вгору. У друці знак схожий на V.</li>\n        <li><strong>Цифра в дужках</strong> <code>(5)</code>: Звук лише триває далі, або ти граєш його тихо. Що саме мається на увазі, каже пояснення знаків.</li>\n      </ul>\n\n      <h3>Рівень 3: на слух</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Слухай:</strong> Усі варіанти починаються на тому самому ладу. Уважно послухай і вибери відповідний знак.</li>\n        <li><strong>Угору:</strong> Під час hammer-on другий звук стрибає вгору без нового щипка. Під час слайду він ковзає лад за ладом, а під час бенду підвищується плавно, без сходинок.</li>\n        <li><strong>Униз:</strong> Чуєш другий щипок? Отже, струну защипнули двічі. Під час pull-off звук одразу стрибає вниз. Під час слайду на мить чути звук проміжного ладу.</li>\n        <li><strong>Один звук:</strong> Він стоїть на місці, коливається чи підвищується на один або два лади?</li>\n        <li><strong>Порівнюй:</strong> Після помилки <strong>Твій вибір</strong> і <strong>Шукаємо</strong> відтворюють обидва звучання.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Єдиного стандарту немає</h4>\n        <p>Табулатури не мають єдиного стандарту. Той самий знак може виглядати інакше або означати щось інше. На початку або в кінці часто є пояснення знаків, і діє саме воно.</p>\n      </div>\n    "},"tablature-chords":{"tagClass":"tag-lilac","tag":"Як це працює • Табулатура","title":"Як працюють «Акорди в табулатурі»","lead":"У табулатурі акорд утворює малюнок із цифр. Тут ти вчишся впізнавати його з першого погляду, а не читати кожну цифру окремо.","sections":"\n      <h3>Як проходить раунд</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Дивись:</strong> Цифри одна над одною грають разом, цифри поруч грають по черзі. На лінії без цифри струна не звучить.</li>\n        <li><strong>2. Слухай, якщо хочеш:</strong> <strong>Послухати акорд</strong> програє акорд. Так ти почуєш і те, мажорний він чи мінорний.</li>\n        <li><strong>3. Відповідай:</strong> Торкнися правильної назви. Після цього сцена покаже звуки акорду.</li>\n        <li><strong>4. Помилки:</strong> Сцена підкаже, за чим можна впізнати обраний тобою акорд. Кнопки <strong>Твій вибір</strong> і <strong>Шукаємо</strong> дають порівняти їхнє звучання.</li>\n      </ul>\n\n      <h3>Чотири рівні</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Рівень 1, відкриті акорди:</strong> Вісім акордів із відкритими струнами, спершу разом, потім звук за звуком.</li>\n        <li><strong>Рівень 2, септакорди:</strong> Вісім відкритих акордів із септимою, яка додає звучанню напруги.</li>\n        <li><strong>Рівень 3, перебором:</strong> Акорди з рівнів 1 і 2 перебором. Подумки збери цифри назад в один акорд.</li>\n        <li><strong>Рівень 4, баре та пауер-акорди:</strong> Ці форми можна пересувати, і назва змінюється разом із ними. Пауер-акорд має лише основний тон і квінту, тому він ні мажорний, ні мінорний.</li>\n      </ul>\n\n      <h3>На що звертати увагу</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Нижня цифра:</strong> В усіх акордах цієї вправи найнижчий звук є основним тоном.</li>\n        <li><strong>Ті самі цифри, інші струни:</strong> E та Am мають майже однаковий малюнок. В Am він на лінію вище.</li>\n        <li><strong>Мажор чи мінор:</strong> Різниця лише в одній цифрі, на один лад.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Один акорд, багато позицій</h4>\n        <p>Кожен акорд можна зіграти в кількох місцях. На рівнях 1–3 ти завжди бачиш ту саму позицію, а на рівні 4 деякі акорди трапляються у двох місцях. Більше знайдеш на грифі в розділі «Інструменти».</p>\n      </div>\n    "},"tablature-place":{"tagClass":"tag-lilac","tag":"Як це працює • Табулатура","title":"Як працює «Пошук ладів»","lead":"Тут ти ставиш усе самостійно: читаєш ноту або акорд і торкаєшся струни та ладу на грифі.","sections":"\n      <h3>Як проходить раунд</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Читай:</strong> Сцена називає ноту або акорд. Гриф розташований як у табулатурі, висока струна вгорі.</li>\n        <li><strong>2. Став:</strong> Торкнися струни й ладу. Кожна нота звучить. В акордах другий дотик перетворює ноту на <strong>X</strong>: на цій струні ти не граєш. Третій дотик знову очищає поле. Інший лад на тій самій струні пересуває палець.</li>\n        <li><strong>3. Перевіряй:</strong> Ноти зараховуються одразу. В акордах натисни <strong>Перевірити</strong>, щойно позиція готова.</li>\n        <li><strong>4. Помилки:</strong> Позначається лише те, що не підходить. Кнопка <strong>Шукаємо</strong> тоді дає почути, як має звучати акорд. Кнопка <strong>Далі</strong> показує розв’язок.</li>\n      </ul>\n\n      <h3>П’ять рівнів</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Рівень 1, одна нота:</strong> Натуральні ноти до 4-го ладу. Досить одного правильного місця, а кільця потім покажуть решту.</li>\n        <li><strong>Рівень 2, усі місця:</strong> Усі дванадцять нот, ділянками до 12-го ладу. Тут ти шукаєш кожне місце, де є ця нота.</li>\n        <li><strong>Рівень 3, відкриті акорди:</strong> Вісім акордів із відкритими струнами.</li>\n        <li><strong>Рівень 4, септакорди:</strong> Вісім відкритих акордів із септимою.</li>\n        <li><strong>Рівень 5, баре та пауер-акорди:</strong> Рухомі форми до 9-го ладу, без відкритих струн.</li>\n      </ul>\n      <p>Рівні 1 і 2 є також для баса, рівні з акордами — лише для гітари.</p>\n\n      <h3>Коли позиція зараховується</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Лише звуки акорду:</strong> Немає зайвих звуків, і жодного не бракує. У септакордах може бракувати квінти, як у звичному C7.</li>\n        <li><strong>Основний тон унизу:</strong> Найнижчий звук є основним тоном.</li>\n        <li><strong>Можна зіграти:</strong> Досить чотирьох пальців. Це не мусить бути найвідоміша позиція, і часто досить трьох струн.</li>\n        <li><strong>Німі струни:</strong> Струна з X і незачеплена струна рахуються однаково, обидві не звучать. X допомагає міркувати, але він не обов’язковий. Відкрита струна, що звучить, має 0.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>З клавіатурою</h4>\n        <p>Стрілки пересувають тебе по грифу, Enter або пробіл торкається вибраного поля, Delete очищає струну. Якщо клавіатурні скорочення ввімкнено, цифра одразу ставить цей лад на поточній струні.</p>\n      </div>\n    "},"tablature-dictation":{"tagClass":"tag-lilac","tag":"Як це працює • Табулатура","title":"Як працює «Табулатурний диктант»","lead":"Ти чуєш коротку фразу й записуєш її табулатурою нота за нотою. Саме це вміння потрібне, щоб підбирати пісні на слух.","sections":"\n      <h3>Як проходить раунд</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Слухай:</strong> Фраза звучить одразу. Кнопка <strong>Послухати фразу</strong> грає її скільки завгодно разів. Позначка рухається табулатурою й показує, яка нота зараз звучить.</li>\n        <li><strong>2. Записуй:</strong> Торкнися струни й ладу на грифі. Нота звучить, її цифра з’являється в позначеному місці табулатури, і настає черга наступного місця.</li>\n        <li><strong>3. Порівнюй:</strong> <strong>Мій запис</strong> грає те, що вже записано. Торкнися місця в табулатурі, щоб почути його й змінити. Кнопка видалення прибирає ноту.</li>\n        <li><strong>4. Перевіряй:</strong> Оцінюється лише після <strong>Перевірити</strong>. Правильні ноти отримують галочку й залишаються. Про першу хибну ноту дізнаєшся, зависока вона чи занизька.</li>\n      </ul>\n      <p><strong>Далі</strong> розв’язує завдання й показує всю табулатуру.</p>\n\n      <h3>Чотири рівні</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Рівень 1, коротка фраза:</strong> Три або чотири ноти. Перша вже є.</li>\n        <li><strong>Рівень 2, п’ять нот:</strong> Невеликі мелодії. Перша нота вже є.</li>\n        <li><strong>Рівень 3, рифи:</strong> Один такт. Ритм записано під лініями, а ноти шукаєш ти. Чотири тихі чверті відлічують початок.</li>\n        <li><strong>Рівень 4, без початкового звуку:</strong> Мелодії та рифи, у яких і першу ноту ти знаходиш самостійно.</li>\n      </ul>\n\n      <h3>Коли нота зараховується</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Вирішує звучання:</strong> Багато нот є на кількох струнах. Кожне місце, що звучить точно на тій самій висоті, правильне.</li>\n        <li><strong>Ділянка допомагає:</strong> Усі ноти фрази лежать у п’яти ладах, які ти бачиш.</li>\n        <li><strong>Рахується перша спроба:</strong> Після неї можна спокійно виправляти.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>Для баса</h4>\n        <p>Найкраще вдягнути навушники. Динамік телефону відтворює низькі ноти баса лише тихо.</p>\n      </div>\n\n      <div class=\"article-highlight-box\">\n        <h4>З клавіатурою</h4>\n        <p>Стрілки пересувають тебе по грифу, Enter або пробіл записує ноту, Delete видаляє її. Якщо клавіатурні скорочення ввімкнено, цифра одразу записує цей лад на поточній струні.</p>\n      </div>\n    "}};
const RHYTHM_INSTRUMENTS_DATA_UK = [{"category":"drumset","tag":"Ударна установка • Низька опора","tagClass":"tag-peach","name":"Бочка (Bass Drum / Kick)","role":"Вага та грудний поштовх (низи ~50–120 Гц)","earTip":"Глибокий, сухий поштовх у грудях на сильних долях — разом із басом утворює фундамент.","desc":"Найбільший барабан установки, на якому грають педаллю. Тримає важкі долі (зазвичай 1 і 3, або рівний «прямий біт» у танцювальній музиці) та зливається в одне ціле з бас-гітарою.","rhythmKey":"inst-kick","btnLabel":"Послухати пульс бочки"},{"category":"drumset","tag":"Ударна установка • Бекбіт-хльост","tagClass":"tag-peach","name":"Малий барабан (Snare Drum)","role":"Хльосткий акцент на 2 та 4","earTip":"Короткий, хльосткий тріск підструнника в центрі міксу — задає опору майже кожному поп- і рок-біту.","desc":"Металеві струни-пружини під нижнім пластиком тріскотять від удару, народжуючи фірмовий пробивний «хлопок» попу й року, делікатні гост-ноти й щільні дроби.","rhythmKey":"inst-snare","btnLabel":"Послухати малий і збивку"},{"category":"drumset","tag":"Ударна установка • Дрібні поділи","tagClass":"tag-peach","name":"Хай-хет і тарілки (Ride / Crash)","role":"Точний пульс і акценти частин","earTip":"Сріблясте, світле шипіння у самому верху спектра — закритий короткий і чіткий, відкритий широкий і розсипчастий.","desc":"Дві педальні тарілки (хай-хет) відлічують рівні восьмі чи шістнадцяті. Великий райд веде іскристий джазовий свінг, а креш підкреслює вибух приспіву.","rhythmKey":"inst-hat","btnLabel":"Послухати хай-хет"},{"category":"drumset","tag":"Ударна установка • Мелодичні брейки","tagClass":"tag-peach","name":"Томи (підвісні та підлоговий)","role":"Переходи, брейки й перекати","earTip":"Округлі, гулкі барабанні удари без тріску пружин, що сходинками спадають від високого до низького.","desc":"Градуйовані барабани без пружин. Настроєні від високого до низького, вони ефектно скочуються збиванням від куплету до приспіву.","rhythmKey":"inst-toms","btnLabel":"Послухати брейк на томах"},{"category":"world","tag":"Ручна перкусія • Універсал","tagClass":"tag-lilac","name":"Кахон (Cajón)","role":"Портативна акустична міні-установка","earTip":"Чергування теплого дерев’яного басового стуку по центру й сухого снейр-клацання біля верхнього краю.","desc":"Перуанський дерев’яний ящик, на якому сидять верхи: удар ближче до центру дає глибокий бас бочки, а ляпас по верхньому краю змушує дзвеніти струни малого барабана.","rhythmKey":"inst-cajon","btnLabel":"Послухати ґрув кахона"},{"category":"world","tag":"Ручна перкусія • Латина й поп","tagClass":"tag-lilac","name":"Конги та бонги","role":"Хвилясті ґруви й яскраві акценти","earTip":"Теплі, виразні пари висот від долоні — плинні й органічні, без металевого призвуку.","desc":"Парні афрокубинські ручні барабани. Конги ведуть співочий рухливий ритм тумбао, а маленькі бонги іскряться зверху гострими вигуками.","rhythmKey":"inst-conga","btnLabel":"Послухати тумбао на конгах"},{"category":"world","tag":"Етнічна й оркестрова","tagClass":"tag-lilac","name":"Джембе, дарбука й литаври","role":"Динаміка від шепоту до грому","earTip":"Хльосткі верхи поруч із насиченим глибоким басом; у литавр виразно чути точну музичну висоту тону.","desc":"Барабани-кубки на кшталт західноафриканського джембе поєднують густий суб-бас із дзвінкими слепами. У симфонічному оркестрі педальні литаври додають громовим ритмам точну висоту тону.","rhythmKey":"inst-djembe-timpani","btnLabel":"Послухати джембе й литаври"},{"category":"world","tag":"Пластинкові • Мелодійна перкусія","tagClass":"tag-lilac","name":"Маримба, ксилофон, вібрафон і дзвіночки (Glockenspiel)","role":"Ритм із повноцінною мелодією та акордами","earTip":"Маримба звучить тепло-дерев’яно й коротко; вібрафон мерехтить м’яким металом із плинним моторним тремоло.","desc":"Дерев’яні або металеві пластини, розташовані як клавіатура фортепіано, здебільшого з трубками-резонаторами під ними (дзвіночки обходяться без них). <strong>Маримба</strong> (глибока, тепла) й <strong>ксилофон</strong> (яскравий, сухий) виготовлені з твердого дерева; <strong>вібрафон</strong> (із педаллю сустейну й моторним тремоло, улюбленець джазу) та <strong>оркестрові дзвіночки</strong> — з металу.","demos":[{"label":"Маримба (дерев’яне арпеджіо)","style":"marimba","notes":"C4,E4,G4,B4,C5,G4,E4,C4","dur":0.55,"step":155,"articulation":"arpeggio"},{"label":"Вібрафон (джазове мерехтіння)","style":"vibraphone","notes":"F4,A4,C5,E5,G5","dur":1.55,"step":170,"articulation":"arpeggio"}]},{"category":"small","tag":"Часовий компас • Дерево","tagClass":"tag-sage","name":"Клавес і вудблок","role":"Лазерно точний орієнтир часу","earTip":"Надзвичайно сухий, високий дерев’яний клік без післязвучання, що прорізає навіть гучні духові.","desc":"Дві дзвінкі палички твердого дерева. Хоч поміщаються в одній руці, їхній гострий клік прорізає весь біг-бенд — утворюючи 3–2 сон-клаве, серце сальси та латини.","rhythmKey":"inst-clave","btnLabel":"Послухати 3–2 клаве"},{"category":"small","tag":"Мала перкусія • Потік","tagClass":"tag-sage","name":"Шейкер, маракаси й тамбурин","role":"Рух уперед і повітряний шурхіт","earTip":"Рівномірний дрібнозернистий шурхіт у високих частотах — легко тримає пульс у русі.","desc":"Шейкери із зерном або бісером тчуть неперервні хвилі шістнадцятих, заповнюючи прогалини між бочкою і малим та заряджаючи рухом навіть повільну баладу.","rhythmKey":"inst-shaker","btnLabel":"Послухати шар шейкера"},{"category":"small","tag":"Мала перкусія • Метал","tagClass":"tag-sage","name":"Ковбел, аґоґо й трикутник","role":"Чіткі офбіти й дзвінкі іскри","earTip":"Яскравий, злегка приглушений металевий удар із характерним власним тоном — миттєво впізнається в міксі.","desc":"Дзвінкі металеві голоси, улюблені у фанку, диско та латино — зокрема двотонова перекличка дзвоників аґоґо.","rhythmKey":"inst-cowbell","btnLabel":"Послухати риф ковбела"},{"category":"small","tag":"Не проґав їх!","tagClass":"tag-sage","name":"Бас-гітара, контрабас і ритм-гітара","role":"Міст між ритмом і гармонією","earTip":"Низькі басові ноти точно змикаються з бочкою, а короткі акорди гітари на 2 й 4 працюють як другий малий барабан.","desc":"Ґрув роблять не лише барабанщики! Бочка й бас зчіплюються в єдиний мотор ритм-секції, а чіткий приглушений чіпкий бій ритм-гітари чи клавінету працює як мелодійна перкусія.","ensembleKey":"ens-rhythm-section","btnLabel":"Послухати ритм-секцію разом"}];
const INSTRUMENT_MODULES_UK = {"strings":{"title":"Смичкові струнні","subtitle":"Фізика смичка, оркестрова родина, діапазони та штрихи","intro":{"tag":"Фізика й майстерність","tagClass":"tag-peach","chip":"Ковзання й зчеплення Гельмгольца","heading":"Як смичок змушує струни співати","body":"Кінський волос, натертий липкою <em>каніфоллю</em>, сотні разів на секунду підхоплює й відпускає струну в чіткому циклі зчеплення-зісковзування. Різьблена кленова <em>підставка (кобилка)</em> передає ці коливання на порожнисту ялинову деку, яку всередині підсилюють душка й пружина. Без ладів струнники вільно підлаштовують кожен тон у чистий стрій."},"items":[{"name":"Скрипка","tag":"Сопрано серед струнних","tagClass":"tag-peach","range":"G3 – A7","tuning":"Стрій по квінтах: G3 – D4 – A4 – E5","role":"Головна мелодія, блиск і рухлива віртуозність","earTip":"Сяючий, співучий і рухливий звук у найвищому регістрі струнних; швидкі пасажі відгукуються легко й миттєво.","desc":"Найвищий і найрухливіший голос родини. В оркестрі поділяється на перші (часто літають у високій мелодії) та другі (внутрішні голоси й гармонія). Короткі легкі струни миттєво відгукуються на стрімкі пасажі.","demos":[{"label":"Скрипка смичком (Legato)","style":"violin","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":310,"articulation":"legato"},{"label":"Скрипка щипком (Pizzicato)","style":"pizzicato","notes":"G4,B4,D5,G5,D5,B4","dur":0.45,"step":210}]},{"name":"Альт","tag":"Альт серед струнних","tagClass":"tag-sage","range":"C3 – E6","tuning":"Стрій по квінтах: C3 – G3 – D4 – A4","role":"Внутрішнє тепло гармонії та оксамитові підголоски","earTip":"М’якший, оксамитовіший і трохи приглушено-меланхолійний порівняно зі скрипкою — тепла зв’язка в середині.","desc":"На квінту нижчий за скрипку й традиційно пишеться в <em>альтовому ключі</em>. Корпус трохи менший, ніж того вимагала б ідеальна акустика для його низького діапазону — саме це дарує альту фірмовий матовий, густий і співучий тембр.","demos":[{"label":"Альт (оксамитове Legato)","style":"viola","notes":"C3,E3,G3,A3,G3,D4","dur":1,"step":350,"articulation":"legato"}]},{"name":"Віолончель","tag":"Тенор і баритон","tagClass":"tag-lilac","range":"C2 – A5","tuning":"Стрій по квінтах: C2 – G2 – D3 – A3","role":"Оксамитовий фундамент і ліричні соло","earTip":"Напрочуд близька до людського голосу — внизу сонорна й густа, угорі тепла та пристрасна.","desc":"На цілу октаву нижча за альт і дивовижно близька до діапазону людського голосу. Нижні струни дають глибоке тепло, а верхня струна Ля співає проникливі тенорові й баритональні соло.","demos":[{"label":"Кантилена віолончелі (Legato)","style":"cello","notes":"C2,G2,E3,D3,C3,G3","dur":1.05,"step":370,"articulation":"legato"}]},{"name":"Контрабас","tag":"Суб-фундамент","tagClass":"tag-peach","range":"E1 (або C1 з екстендером) – G4","tuning":"Стрій по квартах: E1 – A1 – D2 – G2","role":"Оркестровий бас і джазовий «крокуючий бас»","earTip":"Глибокий, землистий гул зі смичком або округлий дерев’яний пульс у щипковому джазовому Walking Bass.","desc":"Настроєний <em>по квартах</em> замість квінт, щоб зручніше було дотягуватися пальцями; звучить на <strong>октаву нижче</strong> написаного в нотах. Повільним смичком надає оркестру монументальної глибини, а щипком піцикато качає джаз і свінг.","demos":[{"label":"Контрабас смичком (Оркестр)","style":"contrabass","notes":"E1,A1,D2,G2","dur":1.05,"step":420,"articulation":"legato"},{"label":"Джазовий Walking Bass (Pizzicato)","style":"pizzicato","notes":"C2,E2,G2,A2,Bb2,A2,G2,E2","dur":0.42,"step":270}]},{"name":"Віола да ґамба, хардангерфеле й електроскрипка","tag":"Історичні, фолк та електричні","tagClass":"tag-sage","range":"A1 – A7 (залежно від моделі)","tuning":"Ґамба: 6–7 струн із ладами • Електроскрипка: як скрипка","role":"Старовинна музика, північний фолк та сценічний рок/поп","earTip":"Ґамби звучать сріблясто-камерно й делікатно; резонансні струни хардангерфеле творять мерехтливий шлейф; електроскрипки працюють з ефектами, як електрогітара.","desc":"До появи сучасної скрипкової родини в музиці Ренесансу й бароко панували <em>віоли да ґамба</em> із 6–7 жильними струнами й ладами. У Норвегії <em>хардангерфеле</em> збагачує звук завдяки додатковим резонансним струнам. Сучасні <em>електроскрипки</em> й <em>електровіолончелі</em> не мають резонансного корпусу й поєднують звукознімачі з ревером, ділеєм або овердрайвом.","demos":[{"label":"Почути ефірний флажолет","style":"strings-harmonics","notes":"E5,B5,E6","dur":1.25,"step":440,"articulation":"legato"}]}],"extraBox":{"heading":"Головні штрихи струнних у слуховому порівнянні","facts":[{"title":"Arco проти Pizzicato","text":"<em>Arco</em> — гра смичком для плавних тягнучих ліній; <em>pizzicato</em> — щипок пальцем для короткого, теплого перкусійного звуку."},{"title":"Spiccato і Martelé","text":"<em>Spiccato</em> — легке підстрибування смичка від струни для іскристої жвавості; <em>martelé</em> — різкий акцентований удар із чіткою атакою."},{"title":"Tremolo і Sul Ponticello","text":"Швидкий рух смичком туди-сюди створює тремтливу тривогу (улюблений кіноефект). Гра біля самої підставки (<em>sul ponticello</em>) дає скляний, примарний тембр."},{"title":"Флажолети й Con Sordino","text":"Легкий дотик у вузлах струни видобуває кришталеві обертони. Судінка на підставці (<em>con sordino</em>) вкриває звук ніжною шовковою вуаллю."}],"demos":[{"label":"Arco (смичком)","style":"violin","notes":"D4,F#4,A4,D5","dur":0.9,"step":300,"articulation":"legato"},{"label":"Spiccato (підстрибуючи)","style":"violin","notes":"D4,F#4,A4,D5,A4,F#4","dur":0.4,"step":190,"articulation":"staccato"},{"label":"Tremolo (напруга)","style":"strings","notes":"D4,F4,A4","dur":1.6,"step":0,"articulation":"tremolo"},{"label":"Con sordino (із судінкою)","style":"strings-sordino","notes":"D4,F#4,A4,D5","dur":0.95,"step":320,"articulation":"legato"}]}},"woodwinds":{"title":"Дерев’яні духові","subtitle":"Повітряний струмінь, одинарна й подвійна тростини, тембри та саксофон","intro":{"tag":"Акустика повітряного стовпа","tagClass":"tag-sage","chip":"3 способи збудження","heading":"Чому металевий саксофон належить до дерев’яних духових","body":"Належність до родини визначає не матеріал корпусу (сучасні флейти срібні чи золоті, а саксофони з латуні), а <strong>спосіб видобування звуку й клапанні отвори</strong>: повітря або розсікається об гострий край (флейти), або одна чи дві пружні очеретяні тростини вібрують у мундштуці."},"items":[{"name":"Флейта й піколо","tag":"Повітряний край (без тростини)","tagClass":"tag-peach","range":"C4 – D7 (Піколо D5 – C8)","tuning":"Стрій у До C (Піколо +1 октава)","role":"Сріблястий верх, трелі й пташина легкість","earTip":"Повітряно-чистий, сріблястий тон із м’яким подихом і майже без гострих призвуків — прозоріший за будь-яку тростину.","desc":"Видих б’є об край отвору голівки флейти й швидко коливається всередину та назовні. Нижні ноти звучать оксамитово й темно, а третя октава дзвенить сріблястим променем. Мініатюрна піколо перекрикує навіть повне оркестрове фортісимо.","demos":[{"label":"Флейта (ліричне Legato)","style":"flute","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":290,"articulation":"legato"}]},{"name":"Блокфлейта й флейта Пана","tag":"Свисткові й багатоствольні флейти","tagClass":"tag-sage","range":"F3 – D7 (реальне звучання, від басової до сопранової блокфлейти)","tuning":"Зазвичай у C (сопрано/тенор) або F (альт/бас)","role":"Барокова камерна музика, фолк і легкий старт","earTip":"Прямий, чисто-дерев’яний і рівний тон без вібрато — прозоріший за поперечну флейту, з легким призвуком вдування.","desc":"У <em>блокфлейті</em> фіксована дерев’яна вставка в мундштуці спрямовує струмінь повітря точно на гострий край (лабіум). Повна родина блокфлейт сягає від крихітної сопраніно до двометрової суббасової. У <em>флейти Пана</em> кожна висота має власну трубку відповідної довжини.","demos":[{"label":"Блокфлейта (чистий дерев’яний тон)","style":"recorder","notes":"C5,D5,E5,G5,E5,C5","dur":0.85,"step":260,"articulation":"legato"}]},{"name":"Гобой та англійський ріжок","tag":"Подвійна тростина (вузький конус)","tagClass":"tag-lilac","range":"Bb3 – A6 (англійський ріжок у F: реально E3 – C6)","tuning":"Гобой у До • Задає концертне Ля (A4)","role":"Оркестровий камертон і щемливі соло","earTip":"Миттєво впізнається за сфокусованим, злегка гугнявим і проникливо-душевним ядром, що тонко прорізає весь оркестр.","desc":"Дві тонкі з’єднані пластинки очерету б’ються одна об одну у вузькому конічному каналі, даючи насичений обертонами, проникливо-пісенний тон. Оскільки висота гобоя дуже стабільна, увесь симфонічний оркестр настроюється саме за <strong>його нотою A4</strong>. Альт-брат — англійський ріжок із грушоподібним розтрубом — звучить особливо елегійно.","demos":[{"label":"Гобой (Legato подвійної тростини)","style":"oboe","notes":"A4,C5,E5,D5,C5,A4","dur":0.95,"step":330,"articulation":"legato"}]},{"name":"Кларнет і бас-кларнет","tag":"Одинарна тростина (циліндр)","tagClass":"tag-sage","range":"D3 – Bb6, реально (бас-кларнет до Bb1)","tuning":"Зазвичай у Bb або A (транспонуючий)","role":"Від теплого низу до джазу й клезмера","earTip":"Унизу оксамитово-порожнистий і дерев’янистий (майже самі непарні гармоніки), угорі чистий, округлий і рухливий.","desc":"Одна тростина вібрує об жорсткий мундштук на циліндричній трубці. Акустичний фокус: труба поводиться як закрита з одного боку! Тому глибокий регістр <em>шалюмо</em> звучить переважно непарними гармоніками, а при передуванні інструмент стрибає не на октаву, а на <strong>дуодециму (октава + квінта)</strong>.","demos":[{"label":"Кларнет (шалюмо → світлий верх)","style":"clarinet","notes":"D3,F3,A3,C4,E4,A4","dur":0.95,"step":300,"articulation":"legato"}]},{"name":"Фагот і контрафагот","tag":"Подвійна тростина (бас)","tagClass":"tag-peach","range":"Bb1 – E5 (Контра до Bb0)","tuning":"Стрій у До C (складена U-труба)","role":"Сухе стакато в басу й співучий тенор","earTip":"На короткому штриху сухий, хрусткий і пустотливий; на зв’язному легато — тепло-дерев’яний, мов меланхолійний баритон.","desc":"Майже 2,60 м конічної дерев’яної трубки, складеної петлею навпіл. На короткому стакато внизу фагот звучить лукаво й виразно, а на кантиленному легато в середині співає тепло, немов баритон. Контрафагот звучить на октаву нижче написаного й спускається аж до субконтр-Сі♭ (Bb0).","demos":[{"label":"Фагот стакато (сухий бас)","style":"bassoon","notes":"Bb1,F2,Bb2,D3,F3,D3","dur":0.5,"step":240,"articulation":"staccato"},{"label":"Фагот легато (тенор)","style":"bassoon","notes":"F2,A2,C3,D3,C3","dur":0.95,"step":340,"articulation":"legato"}]},{"name":"Родина саксофонів (сопрано, альт, тенор, баритон)","tag":"Сучасний гібрид","tagClass":"tag-lilac","range":"Db2 – Eb6 (реальне звучання)","tuning":"Чергування Eb (Альт/Баритон) і Bb (Сопрано/Тенор)","role":"Джаз, біг-бенд, фанк, соул і поп-соло","earTip":"Тепліший і щільніший за кларнет, округліший за гобой — із неповторною співочою гостротою.","desc":"Винайдений близько 1840 року Адольфом Саксом як акустичний міст: легка одинарна тростина кларнета + широкий конічний корпус із латуні. Передувається звично на октаву, поєднує рухливість дерев’яних із міццю міді та легко змінює тембр від інтимного сабтону до хрипкого драйву.","demos":[{"label":"Альт-/тенор-саксофон (блюзова фраза)","style":"sax","notes":"C4,Eb4,F4,F#4,G4,Bb4","dur":0.95,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Порівняння тембрів і транспонуючі духові","facts":[{"title":"Та сама нота A4 — чотири різні світи","text":"Послухай нижче поспіль одну й ту саму ноту <strong>A4 (440 Гц)</strong>: <em>флейта</em> лишається повітряно-чистою, <em>гобой</em> — сфокусовано-гугнявим, <em>кларнет</em> — округло-порожнистим, а <em>саксофон</em> — тепло-щільним."},{"title":"Навіщо духові пишуть у Bb, Eb чи F?","text":"Щоб саксофоніст при переході з альта на баритон — чи кларнетист на іншому кларнеті — зберігав ту саму аплікатуру пальців! Натискаєш написане <em>До</em> на трубі чи кларнеті Bb, а реально звучить <em>Сі♭</em> (на велику секунду нижче)."},{"title":"Оркестрове змішування барв","text":"На відміну від однорідних струнних, кожен дерев’яний дух має яскраве обличчя — оркестровники обожнюють мікси: Флейта + Гобой поєднують срібло зі стрижнем; Кларнет + Валторна створюють плинний оксамит."}],"demos":[{"label":"Флейта на A4","style":"flute","notes":"A4","dur":1.35,"step":0},{"label":"Гобой на A4 (камертон)","style":"oboe","notes":"A4","dur":1.35,"step":0},{"label":"Кларнет на A4","style":"clarinet","notes":"A4","dur":1.35,"step":0},{"label":"Саксофон на A4","style":"sax","notes":"A4","dur":1.35,"step":0}]}},"brass":{"title":"Мідні духові","subtitle":"Натуральні обертони, вентилі, куліса та сурдини у порівнянні","intro":{"tag":"Вібрація губ","tagClass":"tag-lilac","chip":"Обертони + довжина трубки","heading":"Звучить не метал — вібрують твої губи!","body":"На трубі, валторні, тромбоні чи тубі саме напружені губи музиканта працюють живою мембраною в мундштуці. Без натиснутих вентилів мідний інструмент бере лише натуральний <strong>обертоновий звукоряд</strong> своєї трубки (як мисливський ріг). <strong>Вентилі</strong> або висувна <strong>куліса</strong> миттєво додають відрізки труби, відкриваючи всі 12 хроматичних нот."},"items":[{"name":"Труба і флюгельгорн","tag":"Висока мідь (циліндр vs. конус)","tagClass":"tag-peach","range":"E3 – C6 (реальне звучання)","tuning":"Найчастіше в Bb або C","role":"Блиск фанфар, лід у біг-бенді та яскраві мелодії","earTip":"Труба сяє яскраво, гостро й сигнально; флюгельгорн на тих самих нотах звучить помітно м’якше, темніше й оксамитовіше.","desc":"Майже дві третини трубки у труби вузькі й циліндричні перед розтрубом — тому форте звучить сліпуче, гостро й електрично. Близнюк <em>флюгельгорн</em> плавно розширюється конусом від початку до кінця, огортаючи ті самі ноти теплим джазовим оксамитом.","demos":[{"label":"Фанфара труби (сяюча)","style":"trumpet","notes":"C4,G4,C5,E5","dur":0.95,"step":290,"articulation":"legato"},{"label":"Флюгельгорн (м’який і темний)","style":"flugelhorn","notes":"C4,G4,C5,E5","dur":1,"step":340,"articulation":"legato"}]},{"name":"Валторна (подвійна F / Bb)","tag":"Вузький конус + рука в розтрубі","tagClass":"tag-sage","range":"B1 – F5 (реальне звучання)","tuning":"Подвійна валторна F / Bb","role":"Епічні кінотеми й благородний клей оркестру","earTip":"Широкий, шляхетний і округлий звук із м’якою атакою — немов золотий місток між дерев’яними й мідними.","desc":"Походить від закрученого 3,7 м мисливського рога. Гра високо в обертоновому ряді надає валторні шляхетної округлості, що безшовно з’єднує дерев’яні та важку мідь. Права долоня в розтрубі затемнює тембр або при сильному закритті (<em>cuivré</em>) народжує мідний рик.","demos":[{"label":"Заклик валторни (квінта й терція)","style":"horn","notes":"F3,C4,F4,A4","dur":1.05,"step":380,"articulation":"legato"}]},{"name":"Тромбон (тенор і бас)","tag":"Безступенева куліса (7 позицій)","tagClass":"tag-lilac","range":"E2 – F5 (до C2 з квартвентилем, бас-тромбон до B1)","tuning":"Нетранспонуючий стрій у C (основа Bb)","role":"Насичені педали, плавне глісандо й джазова міць","earTip":"Потужна, чітка низька середина — і безпомилкова впізнаваність, щойно куліса плавно ковзає в глісандо.","desc":"Замість вентилів U-подібна куліса подовжує трубку на 7 півтонових позицій. Музикант мікроскопічно підправляє інтонацію просто на слух і виконує фірмове неперервне <strong>глісандо</strong>.","demos":[{"label":"Тромбон (низька середина)","style":"trombone","notes":"Bb2,F3,Bb3,D4","dur":1,"step":330,"articulation":"legato"},{"label":"Глісандо тромбона (куліса)","style":"trombone-gliss","notes":"F3,Bb3","dur":1.2,"step":520}]},{"name":"Туба та еуфоніум","tag":"Широкий конічний бас","tagClass":"tag-peach","range":"D1 – F4 (контрабас-туба до Bb0)","tuning":"Строї в F, Eb, C або Bb","role":"Величний суб-бас і м’яка опора гармонії","earTip":"Соковитий, округлий і оксамитово-глибокий тон без різкого брязкоту — м’яко підтримує всю мідну групу.","desc":"Від 3,7 м (туба in F) до 5,5 м (туба in B♭) широкої конічної латуні дарують напрочуд круглий, теплий і плюшевий бас без різкого металевого брязкоту. У духових оркестрах туба й співучий <em>еуфоніум</em> будують глибоке дно.","demos":[{"label":"Фундамент туби (октава + квінта)","style":"tuba","notes":"F1,C2,F2","dur":1.05,"step":420,"articulation":"legato"}]}],"extraBox":{"heading":"Як змінюють тембр сурдини (у слуховому порівнянні)","facts":[{"title":"Straight Mute (пряма сурдина)","text":"Конусна алюмінієва чи фіброва насадка: підрізає низи й робить трубу чи тромбон яскравими, металевими й колючими (джаз і кіномузика)."},{"title":"Harmon (Wah-Wah) Mute","text":"Уславлена Майлзом Девісом: щільно закриває розтруб, лишаючи вузьку центральну трубочку — звук камерний, дзижчастий, а прикриття рукою дає знамените вокальне «вау-вау». Сам Майлз Девіс виймав цю трубочку."},{"title":"Cup Mute та Plunger","text":"Чашкова сурдина (cup) пом’якшує блиск у димчасте тепло; у біг-бендах музиканти буквально змушують мідь «говорити», відкриваючи розтруб гумовим <em>вантузом (plunger)</em>."}],"demos":[{"label":"Відкрита труба","style":"trumpet","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Straight Mute (колюча)","style":"brass-mute","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Harmon / Wah-Wah Mute","style":"brass-wah","notes":"G4,Bb4,C5,G4","dur":1.05,"step":340,"articulation":"legato"}]}},"keyboards":{"title":"Клавішні інструменти","subtitle":"Молоточки, плектри, органні труби, електромеханіка та міх","intro":{"tag":"Поліфонічні велетні","tagClass":"tag-peach","chip":"Спільна клавіатура","heading":"Одна клавіатура — абсолютно різні звукові світи","body":"Фортепіано, клавесин, орган, Fender Rhodes і акордеон об’єднує лише інтерфейс: 12 клавіш в октаві (7 білих, 5 чорних) дозволяють одній людині одночасно вести бас, акорди й мелодію. Але фізично за клавішею відбуваються геть різні процеси."},"items":[{"name":"Акустичне піаніно й концертний рояль","tag":"Удар по струнах (молоточкова механіка)","tagClass":"tag-peach","range":"A0 – C8 (88 клавіш • 27,5 – 4186 Гц)","tuning":"12-TET із розтягнутим строєм (~230 струн)","role":"Універсал класики, джазу, попу й композиції","earTip":"Чітка, динамічна атака молоточка з природним довгим згасанням — від ледь чутного піанісимо до могутнього форте.","desc":"Фільцові молоточки <strong>б’ють</strong> по сильно натягнутих сталевих струнах (до 3 струн на ноту!) й миттєво відскакують, щоб струна вільно дзвеніла. Права <em>педаль сустейну</em> піднімає всі демпфери одразу — і вільні струни починають м’яко резонувати у відповідь.","demos":[{"label":"Рояль (арпеджіо з педаллю)","style":"piano","notes":"C3,G3,E4,G4,B4,D5","dur":1.25,"step":210,"articulation":"arpeggio"}]},{"name":"Клавесин","tag":"Щипок струн (плектр / перо)","tagClass":"tag-sage","range":"F1 – F6","tuning":"Часто історичні темперації (Веркмейстер / Валлотті)","role":"Бароковий basso continuo й срібляста атака","earTip":"Металево-сріблястий, різкий щипок із коротким згасанням і майже однаковою гучністю — одразу впізнаване бароко.","desc":"Замість молоточків крихітний плектр (колись із воронячого пера, нині з делрину) <strong>щипає</strong> струну при натисканні. Сила удару пальця майже не міняє гучності — динаміка твориться зміною регістрів (4′, 8′, копула) і щільністю фактури. Дуже багатий на яскраві обертони.","demos":[{"label":"Сріблястий щипок клавесина","style":"cembalo","notes":"D4,F4,A4,D5,C#5,D5","dur":0.72,"step":195,"articulation":"arpeggio"}]},{"name":"Духовий орган і фісгармонія","tag":"Аерофон (віндлада й регістри)","tagClass":"tag-lilac","range":"Педаль до 32′ (C0 ≈ 16,4 Гц), регістри до 1′","tuning":"Лабіальні та язичкові труби за футажем","role":"Монументальна поліфонія з нескінченним сустейном","earTip":"Звук не згасає після натискання, а рівномірно й повно стоїть у просторі, доки не відпустиш клавішу.","desc":"Клавіші й педалі відкривають клапани, подаючи стиснене повітря до сотень чи тисяч металевих і дерев’яних труб. <em>Лабіальні труби</em> свистять подібно до флейт, а <em>язичкові</em> гарчать, як мідні духові. Звук тримається на повній силі рівно до миті, поки не відпустиш клавішу! <strong>Фісгармонія</strong> ж звучить завдяки металевим язичкам, що вільно коливаються, – як акордеон і губна гармоніка.","demos":[{"label":"Орган (потужна регістрація)","style":"organ","notes":"C3,G3,C4,E4,G4","dur":2,"step":0}]},{"name":"Fender Rhodes і сценічне піано","tag":"Електромеханічні камертони","tagClass":"tag-peach","range":"73–88 клавіш (E1 – E7)","tuning":"Металеві штифти (tines) над звукознімачами","role":"Джаз, нео-соул, поп-балади та лоу-фай","earTip":"Дзвіночково-тепла атака поверх м’якого основного тону, часто з делікатним плавним тремоло.","desc":"Легендарний <strong>Fender Rhodes</strong> б’є фільцово-гумовими молоточками по металевих камертонах-штифтах (<em>tines</em>), звук яких знімають електромагнітні датчики, як в електрогітарі. Тихо він звучить кришталево-оксамитово, а сильний удар додає характерного теплого «гарчання». Сучасні сценічні піано відтворюють Rhodes, Wurlitzer і концертний рояль у портативному корпусі.","demos":[{"label":"Fender Rhodes (войсинг нео-соул)","style":"rhodes","notes":"F3,A3,C4,E4,G4","dur":1.75,"step":110,"articulation":"arpeggio"}]},{"name":"Hammond B3 і клавінет","tag":"Тонові колеса, регістри й фанк-культ","tagClass":"tag-sage","range":"2 мануали + басова педаль (C2 – C7)","tuning":"9 регістрів (drawbars) + кабінет Leslie","role":"Госпел, соул, джаз-тріо, фанк і класичний рок","earTip":"Короткий перкусійний клік клавіші на старті, кремові органні обертони й вихрове мерехтіння Leslie.","desc":"<strong>Hammond B3</strong> змішує за допомогою 9 <em>регістрів-повзунків (drawbars)</em> синусоїдальні обертони від обертових електромагнітних коліс і пропускає їх крізь обертовий гучномовець <em>Leslie</em>. Електромеханічний <strong>Clavinet</strong> б’є по справжніх струнах гумовими подушечками — це фірмовий гострий фанковий звук Стіві Вандера.","demos":[{"label":"Регістри Hammond (джазовий войсинг)","style":"hammond","notes":"G3,B3,D4,F4,A4","dur":1.65,"step":0}]},{"name":"Акордеон і бандонеон","tag":"Язичкові голоси + міх","tagClass":"tag-lilac","range":"F3 – A6 (права клавіатура; баси звучать нижче)","tuning":"Язичкові хори (часто з розливом / мюзет)","role":"Танго, шансон, фолк, етно та сучасна музика","earTip":"Теплий, «дихаючий» тембр міха з тонким биттям (тремоло) між злегка розстроєними язичковими хорами.","desc":"Розтягуючи й стискаючи <em>міх</em>, музикант спрямовує повітря повз десятки тонких металевих язичків. Як і на струнних, гучність можна посилювати просто під час тягнутої ноти (крещендо на одному звуці!). Винайдений у Німеччині <em>бандонеон</em> дарує танго його щемливий голос.","demos":[{"label":"Акордеон (мелодія мюзет)","style":"accordion","notes":"A3,C4,E4,A4,G4,E4","dur":0.9,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Одна клавіша — чотири фізичні світи в прямому порівнянні","facts":[{"title":"Огинаюча вирішує все","text":"Послухай той самий акорд До мажор на чотирьох інструментах нижче: <em>рояль</em> б’є й повільно згасає, <em>клавесин</em> дзвінко й коротко щипає, <em>орган</em> тягне нескінченно, а <em>Rhodes</em> м’яко дзвенить, мов дзвіночок."},{"title":"Динаміка пальців проти повітря","text":"На фортепіано й Rhodes гучність залежить від швидкості натискання. На клавесині й духовому органі насиченість змінюють регістри, а на акордеоні — тиск міха."}],"demos":[{"label":"Фортепіано (До мажор)","style":"piano","notes":"C4,E4,G4","dur":1.5,"step":0},{"label":"Клавесин (До мажор)","style":"cembalo","notes":"C4,E4,G4","dur":1.2,"step":0},{"label":"Орган (До мажор)","style":"organ","notes":"C4,E4,G4","dur":1.6,"step":0},{"label":"Rhodes (До мажор)","style":"rhodes","notes":"C4,E4,G4","dur":1.6,"step":0}]}},"plucked":{"title":"Щипкові й гітари","subtitle":"Нейлон, сталь, звукознімачі, бас-гітара, арфа й щипкові світу","intro":{"tag":"Щипковий імпульс","tagClass":"tag-sage","chip":"Чітка атака й природне згасання","heading":"Місце щипка докорінно змінює тембр","body":"Щипок струни пучкою пальця, нігтем чи медіатором дає пружну атаку, після якої верхні обертони згасають швидше за основний тон. Зачепи струну біля самої <strong>підставки</strong> (<em>sul ponticello</em>) — і зазвучить гострий металевий твенг; щипни над <strong>грифом</strong> (<em>sul tasto</em>) — отримаєш кругле тепло арфи."},"items":[{"name":"Класична (нейлон) і вестерн-акустика (сталь)","tag":"Акустичні резонансні корпуси","tagClass":"tag-peach","range":"E2 – B5 (реально • у нотах на октаву вище)","tuning":"Стандарт: E2 – A2 – D3 – G3 – B3 – E4","role":"Бій, фінгерпікінг, фламенко й авторська пісня","earTip":"Нейлон звучить м’яко, округло й дерев’яно; сталеві струни іскряться помітно яскравіше, довше й дзвінкіше.","desc":"<em>Класичні гітари</em> з нейлоновими струнами зачаровують м’яким теплом, роздільною поліфонією й чутливою нюансировкою. <em>Стальні акустики</em> мають вищий натяг, прорізають щільний мікс іскристим дзвоном акордів.","demos":[{"label":"Класична гітара (нейлон, тепло)","style":"nylon","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"},{"label":"Вестерн-гітара (сталь, яскраво)","style":"guitar","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"}]},{"name":"Електрогітара та ланцюг ефектів","tag":"Магнітні датчики + підсилювач","tagClass":"tag-lilac","range":"E2 – E6 (реально • у нотах на октаву вище; плюс бенди й флажолети)","tuning":"E – A – D – G – B – E (та понижені строї)","role":"Фанкові рифи, кришталевий клін, рок-рифи й співучі соло","earTip":"У чистому звуці вона переливається кришталево й прозоро; з овердрайвом обертони згущуються в щільний роковий риф.","desc":"Цільнокорпусна електрогітара сама по собі майже не звучить у кімнаті: котушки дроту (<em>звукознімачі</em>) перетворюють коливання сталевих струн на електричний струм. <strong>Сингли</strong> (Strat/Tele) звучать прозоро й дзвінко; двійні <strong>хамбакери</strong> (Les Paul) прибирають фон і дають кремову середину — оживаючи крізь ламповий підсилювач, овердрайв, ділей і ревер.","demos":[{"label":"Електрогітара Clean (квартовий войсинг)","style":"eguitar-clean","notes":"A2,D3,G3,C4,E4","dur":1.35,"step":120,"articulation":"arpeggio"},{"label":"Електрогітара Overdrive (рок-риф)","style":"eguitar-overdrive","notes":"E2,G2,A2,E2,G2,B2,A2","dur":0.55,"step":220,"articulation":"legato"}]},{"name":"Бас-гітара (4-, 5-струнна й безладова)","tag":"Міст між бочкою та гармонією","tagClass":"tag-sage","range":"E1 (або B0 на 5-струнній) – G4 (реально • у нотах на октаву вище)","tuning":"E1 – A1 – D2 – G2","role":"Основа ґруву з ударними, гармонійний низ у всіх жанрах","earTip":"Щільна, чітка низька атака на октаву нижче за гітару — пов’язує ритм із басовими тонами акордів.","desc":"Звучить на октаву нижче за гітару і має стрій контрабаса, але лади забезпечують миттєву точну інтонацію. Пальцями звучить тепло й об’ємно; медіатором пробиває роковий мікс; <strong>слеп і поп</strong> (удар великого пальця + клацання струни) запалює фанк, а <em>безладовий (fretless)</em> бас співає текучим вокальним вібрато.","demos":[{"label":"Ґрув бас-гітари (октава і квінта)","style":"ebass","notes":"E1,E1,G1,A1,B1,E2","dur":0.65,"step":260,"articulation":"legato"}]},{"name":"Концертна арфа (подвійна педальна)","tag":"47 струн і 7 подвійних педалей","tagClass":"tag-peach","range":"Cb1 – Gb7 (понад 6,5 октави)","tuning":"Діатонічний стрій (червоні = C, сині/чорні = F)","role":"Сяючі глісандо, арпеджіо та оркестровий блиск","earTip":"Невагомі, дзвіночково-плинні переливи з довгим післязвучанням — ні з чим не сплутати у стрімких глісандо.","desc":"Кожна з 47 струн концертної арфи відповідає власному діатонічному ступеню. Сім педалей із трьома фіксаціями (♭, ♮, ♯) миттєво перестроюють усі октави однойменної ноти. Завдяки цьому арфа здатна провести осяйне глісандо через усі струни в межах одного акорду.","demos":[{"label":"Глісандо арфи (пентатоніка)","style":"harp","notes":"C3,D3,E3,G3,A3,C4,D4,E4,G4","dur":1.15,"step":115,"articulation":"arpeggio"}]},{"name":"Укулеле, мандоліна й банджо","tag":"Компактні фолк- та акустичні барви","tagClass":"tag-sage","range":"D3 – A6 (банджо від D3, мандоліна від G3, укулеле від C4)","tuning":"Укулеле: G4–C4–E4–A4 • Мандоліна: як скрипка","role":"Сонячний акомпанемент, блюграс, фолк та інді-поп","earTip":"Укулеле легке, високе й сонячне; мандоліна срібляста з тремоло подвійних струн; банджо різко-перкусійне завдяки барабанній мембрані.","desc":"Гавайське <strong>укулеле</strong> має 4 м’які нейлонові струни з високим строєм верхньої струни. <strong>Мандоліна</strong> налічує чотири пари подвійних сталевих струн, як у скрипки. У <strong>банджо</strong> підставка передає коливання на натягнуту барабанну мембрану — звідси його надзвичайно прямий, яскравий твенг.","demos":[{"label":"Укулеле (сонячний щипок)","style":"ukulele","notes":"G4,C4,E4,A4,G4,C5","dur":0.85,"step":150,"articulation":"arpeggio"},{"label":"Банджо (пружний твенг)","style":"banjo","notes":"G4,D3,G3,B3,D4,B3","dur":0.55,"step":155,"articulation":"arpeggio"}]},{"name":"Щипкові світу: уд, ситар і кото","tag":"Світові струнні традиції","tagClass":"tag-lilac","range":"Прибл. D2 – G5 (залежно від традиції)","tuning":"Уд: без ладів (макам) • Ситар: резонансні струни","role":"Арабський макам, індійські раґи та японська класика","earTip":"Уд звучить тепло, округло й дерев’яно без ладів; ситар дзижчить багатими обертонами поверх резонансних струн.","desc":"Безладовий арабський <strong>уд</strong> — історичний предок європейської лютні: його гладкий гриф дає змогу брати чвертьтони й нейтральні терції. Індійський <strong>ситар</strong> має до 13 додаткових резонансних струн, що створюють мерехтливий обертоновий килим, а японське <strong>кото</strong> звучить 13 довгими шовковими чи нейлоновими струнами на рухомих підставках.","demos":[{"label":"Уд (тепла фраза в макамі)","style":"oud","notes":"D3,Eb3,F#3,G3,A3,G3,F#3,D3","dur":0.85,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Почути місце щипка: Sul tasto проти Sul ponticello","facts":[{"title":"Sul tasto (над грифом)","text":"Якщо щипати струну ближче до її середини, переважають основний тон і теплі нижні обертони — звук стає округлим, м’яким і дзвониковим."},{"title":"Sul ponticello (біля підставки)","text":"Біля самої підставки активніше збуджуються високі обертони — та сама нота раптом звучить яскраво, металево, сухо й пробивно."}],"demos":[{"label":"Sul tasto (м’яко над грифом)","style":"sul-tasto","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"},{"label":"Sul ponticello (яскраво біля підставки)","style":"sul-ponticello","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"}]}},"electronic":{"title":"Електроніка і студія","subtitle":"Модулі синтезаторів, FM, семплери, ефекти та DAW","intro":{"tag":"Саунд-дизайн і продакшн","tagClass":"tag-sage","chip":"Електрофонія й цифра","heading":"Від фізичного резонансу до прямого ліплення звукових хвиль","body":"Акустичні інструменти отримують тембр від дерева, міді чи шкіри. Електронні інструменти стартують із чистої напруги або цифрової хвилі — дозволяючи тобі точно ліпити кількість обертонів, швидкість атаки та розвиток звуку в часі."},"items":[{"name":"Субтрактивні синтезатори (аналогові та віртуальні)","tag":"Осцилятор + Фільтр + Огинаюча","tagClass":"tag-sage","range":"Весь чутний спектр (від 20 Гц саб-басу до ультраверху)","tuning":"Volt/Octave або MIDI (до мікротоніки)","role":"Могутні баси, лід-синти й теплі аналогові педи","earTip":"Насичений обертонами базовий тембр, який при відкриванні й закриванні резонансного фільтра плавно змінюється від глухого до сяючого.","desc":"Класична архітектура Minimoog: <strong>1. Осцилятор (VCO)</strong> генерує багаті на обертони форми — <em>пилу</em> (усі гармоніки: жирно й по-струнному), <em>меандр/квадрат</em> (непарні: порожнисто й дерев’янисто) чи <em>трикутник/синус</em> (чисто). <strong>2. Фільтр (VCF)</strong> вирізає яскравість через <em>Cutoff</em> і <em>Resonance</em>! <strong>3. Огинаюча (ADSR)</strong> формує Attack, Decay, Sustain і Release.","demos":[{"label":"Пилоподібний лід (Legato)","style":"synth-saw","notes":"C3,E3,G3,B3,C4","dur":0.85,"step":240,"articulation":"legato"},{"label":"Розгортка фільтра (Cutoff + резонанс)","style":"synth-filter","notes":"C2,G2,C3,E3","dur":2.2,"step":0},{"label":"Теплий аналоговий пед","style":"synth-pad","notes":"C3,G3,B3,D4,E4","dur":2.2,"step":0}]},{"name":"FM-, таблично-хвильовий та гранулярний синтез","tag":"Цифрові звукові світи","tagClass":"tag-lilac","range":"Від скляних дзвонів до живих кінематографічних текстур","tuning":"Посемплова точність / мікроналаштування","role":"Дзвонові електропіано 80-х, сучасний бас і ембієнт","earTip":"Кришталеві, дзвонові або металево-мерехтливі обертони, що миттєво змінюються в момент атаки.","desc":"<strong>FM-синтез</strong> (легендарний Yamaha DX7) модулює швидкість однієї хвилі іншою на аудіочастотах — народжуючи крижані металеві дзвони, чіткі електропіано 80-х і пружні слеп-баси навіть без фільтра. <strong>Wavetable-синти</strong> плавно морфують між кадрами хвиль, а <strong>Гранулярний синтез</strong> ріже запис на 10–50 мс зерна й тче мерехтливі хмари.","demos":[{"label":"FM-дзвони / характер DX7","style":"fm-bell","notes":"C5,G4,E5,B4,C5","dur":1.25,"step":260,"articulation":"arpeggio"},{"label":"Об’ємний невагомий пед","style":"synth-pad","notes":"A2,E3,G3,B3,D4","dur":2.2,"step":0}]},{"name":"Семплери, Меллотрон і драм-машини (808 / 909 / MPC)","tag":"Семплінг і покроковий секвенсер","tagClass":"tag-peach","range":"Весь висотний діапазон через ресемплінг","tuning":"Хроматична гра на клавішах і педах","role":"Хіп-хоп, хаус, техно, поп-біти й оркестрові макети","earTip":"Лінія саб-басу 808 відчувається як округлий, глибокий синусоїдальний тиск із коротким поштовхом бочки на старті.","desc":"<strong>Семплер</strong> записує будь-який звук світу — хор, вініловий брейк, кроки — і розкладає на клавіші (прадідом був плівковий <em>Mellotron</em>!). Класичні драм-машини на кшталт Roland <em>TR-808</em> подарували культові снейри, клепи й ковбели — а подовжений синусний кік 808 став саб-бас мелодіями хіп-хопу й трепу!","demos":[{"label":"Почути лінію саб-басу 808","style":"sub-808","notes":"C2,C2,Eb2,G2,C2","dur":0.72,"step":310,"articulation":"legato"}]},{"name":"Ефекти й формування звуку (Reverb, Delay, Chorus, Drive)","tag":"Простір, рух і насичення","tagClass":"tag-lilac","range":"Після будь-якого сигналу — акустичного чи електронного","tuning":"Баланс сухого й обробленого (Dry / Wet)","role":"Просторова глибина, ритмічна луна й характер тембру","earTip":"Реверберація огортає звук м’яким просторовим шлейфом; ділей виразно повторює його як ритмічну луну.","desc":"Ефекти давно стали повноцінними інструментами: <strong>Reverb (реверберація)</strong> відтворює реальні простори від кімнати до собору. <strong>Delay (луна)</strong> створює ритмічні повтори. <strong>Chorus і Phaser</strong> додають плинного руху за рахунок мікрозатримок і зсувів фази, а <strong>Saturation / Overdrive</strong> збагачує звук теплими обертонами.","demos":[{"label":"Сухий звук (Dry)","style":"fx-dry","notes":"A3,C4,E4,A4","dur":1,"step":140,"articulation":"arpeggio"},{"label":"+ Ревер (Reverb)","style":"fx-reverb","notes":"A3,C4,E4,A4","dur":1.1,"step":140,"articulation":"arpeggio"},{"label":"+ Луна (Delay)","style":"fx-delay","notes":"A3,C4,E4,A4","dur":0.9,"step":160,"articulation":"arpeggio"}]},{"name":"DAW, віртуальні інструменти та студійне зведення","tag":"Сучасна студія в комп’ютері","tagClass":"tag-sage","range":"Повне цифрове середовище продакшну","tuning":"Корекція висоти й автоматизація в реальному часі","role":"Композиція, аранжування, зведення й мастеринг","earTip":"Якісний мікс звучить охайно, бо еквалайзер, компресія й панорама відводять кожному інструменту чітке місце.","desc":"Сучасна <em>Digital Audio Workstation (DAW)</em> вміщує магнітофони, стійки приладів і цілі віртуальні оркестри на одному екрані. По <strong>MIDI</strong> ти керуєш програмними синтами чи гігабайтними бібліотеками, а у зведенні чистиш простір <strong>Еквалайзером (EQ)</strong>, приборкуєш перепади гучності <strong>Компресором</strong> і оживляєш трек <strong>автоматизацією</strong>.","demos":[{"label":"Почути теплий шар синтезатора","style":"synth-pad","notes":"F2,C3,A3,E4","dur":1.9,"step":0}]}],"extraBox":{"heading":"4 базові блоки кожного синтезатора","facts":[{"title":"1. Осцилятор (OSC)","text":"Генерує сиру вихідну хвилю (синус, трикутник, пила, прямокутник) і визначає висоту та початковий набір обертонів."},{"title":"2. Фільтр (VCF)","text":"Ліпить яскравість, мов скульптор: фільтр низьких частот прибирає верхи, а <em>резонанс</em> підкреслює частоту зрізу."},{"title":"3. Огинаюча (ADSR)","text":"Задає розвиток звуку в часі: <em>Attack</em> (наростання), <em>Decay</em> (спад), <em>Sustain</em> (рівень утримання), <em>Release</em> (згасання)."},{"title":"4. LFO (модуляція)","text":"Нечутно повільний осцилятор (0,1–10 Гц), що ритмічно розгойдує висоту (вібрато), гучність (тремоло) або зріз фільтра."}]}},"ensembles":{"title":"Оркестри та гурти","subtitle":"Чому десятки інструментів разом звучать чисто, а не перетворюються на кашу","intro":{"tag":"Аранжування і частотний простір","tagClass":"tag-peach","chip":"Звуковий поділ праці","heading":"Секрет вдалої оркестровки: частота + роль","body":"Коли 80 оркестрантів або 5 учасників рок-гурту грають одночасно, кожен інструмент має зайняти свою <strong>частотну смугу</strong> (низи, середина, верхи) та чітку <strong>ритмічну чи гармонійну роль</strong>. Кожен класичний склад викристалізувався саме як вирішення цієї задачі."},"items":[{"name":"Симфонічний оркестр (~70–100 музикантів)","tag":"4 класичні групи","tagClass":"tag-peach","range":"Від субнизу контрабасів до блиску піколо (~29 Гц – > 4 кГц)","tuning":"Концертне Ля A4 = 440–443 Гц","role":"Максимальний динамічний розмах і палітра тембрів","earTip":"Широкий, суцільний килим струнних як основа, поверх якого звучать точкові барви дерев’яних і сяючі кульмінації міді.","desc":"Чому навпроти 50+ струнників сидять усього 2–4 духовики? Бо одна труба перекриє десять скрипок! Великі групи струнних тчуть теплу тягучу <em>тканину</em>, солістичні дерев’яні вимальовують гнучкі мелодії, мідь будує величні кульмінації, а литаври й перкусія тримають драматургію.","demos":[{"label":"Килим струнних + фанфара міді","ensembleKey":"ens-orchestra"}]},{"name":"Камерна музика (струнний квартет і духовий квінтет)","tag":"Сольна прозорість","tagClass":"tag-sage","range":"4–5 рівноправних співрозмовників","tuning":"Жива адаптивна інтонація в ансамблі","role":"Тонка перекличка голосів на кшталт хору SATB","earTip":"Кожен окремий голос залишається кришталево чітким — наче жива розмова чотирьох рівноправних співрозмовників.","desc":"Класичний <strong>струнний квартет</strong> (2 скрипки, альт, віолончель) точно дзеркалить чотириголосний хор: єдиний тембр, бритвена чистота й жвавий контрапункт. <strong>Духовий квінтет</strong> (флейта, гобой, кларнет, фагот + валторна!) бере зворотний шлях — п’ять контрастних тембрів, які м’яко зшиває тепла валторна.","demos":[{"label":"Струнний квартет (4 голоси вибудовуються)","ensembleKey":"ens-quartet"}]},{"name":"Біг-бенд і джаз-комбо","tag":"Ритм-секція vs. Духова секція","tagClass":"tag-lilac","range":"Щільне джазове аранжування (block voicings)","tuning":"Свінгове фразування й питання-відповідь","role":"Пружний walking bass і барабани під духовими пачками","earTip":"Неперервний свінговий пульс тарілок і walking bass під точними синкопованими вкиданнями духових.","desc":"Біг-бенд ділиться навпіл: <strong>ритм-секція</strong> (ударні, контрабас/бас, рояль, гітара) безупинно тримає свінг і гармонію, а <strong>духові секції</strong> (5 саксофонів, 4 тромбони, 4 труби) перекидаються соковитими джазовими пачками (на кшталт <em>Drop-2 войсингів</em>) в енергійному діалозі.","demos":[{"label":"Біг-бенд (Walking Bass + духова секція)","ensembleKey":"ens-bigband"}]},{"name":"Сучасний поп-, рок- та фанк-гурт","tag":"Сфокусовані звукові доріжки","tagClass":"tag-peach","range":"Від саб-низового фундаменту до вокального повітря","tuning":"Замкнена кишеня між бочкою й басом","role":"Щільний ґрув, чіпкі хуки та простір для вокалу","earTip":"Бочка й бас-гітара зварюють низ, малий тримає 2 і 4, а клавішні з гітарами заповнюють середину, залишаючи простір для вокалу.","desc":"<strong>Бочка + бас-гітара (або 808)</strong> зчіплюються в низькій «кишені» (40–250 Гц). <strong>Малий і хай-хет</strong> тримають ритмічну рамку. <strong>Гітари, клавішні й синти</strong> заповнюють середину (300 Гц – 3 кГц), тактовно поступаючись місцем у куплетах <strong>головному вокалу</strong> (1–4 кГц).","demos":[{"label":"Ґрув гурту (ударні + бас + піаніно)","ensembleKey":"ens-rockband"}]},{"name":"Хор і вокальний ансамбль (SATB)","tag":"Голоси як інструмент","tagClass":"tag-lilac","range":"Від баса E2 до сопрано C6 (SATB)","tuning":"Гнучка чиста інтонація без фіксованих клавіш","role":"Чисте злиття акордів, слово та людське тепло","earTip":"Безшовне злиття сопрано, альта, тенора й баса — в a cappella акорди часто звучать чистіше й осяйніше за клавішні.","desc":"Мішаний хор, як і струнний квартет, поділяється на чотири голоси (<strong>сопрано, альт, тенор, бас</strong>). Оскільки людський голос може плавно підлаштовувати висоту, чисті терції та квінти сходяться без биття — цей ефект особливо відчутний у барбершоп- і a cappella співі.","demos":[{"label":"Хор SATB (бас → сопрано)","ensembleKey":"ens-choir"}]}],"extraBox":{"heading":"Золоті правила прозорого ансамблевого звучання","facts":[{"title":"Кожному — свій частотний поверх","text":"Якщо бас, ліва рука піаніно й тромбон одночасно грають щільні акорди нижче 150 Гц, одразу виникає гул. Хороше аранжування чітко розділяє низи, середину й верхи."},{"title":"Питання й відповідь (Call & Response)","text":"Замість того щоб усі грали безперервно, групи чергуються: коли звучить вокал, духові відпочивають — а в паузі вокалу відповідає риф."},{"title":"Сценічне й стерео-розташування","text":"У концертному залі тихіші струнні сидять попереду, а гучна мідь і ударні — позаду; у студії стереопанорама розводить інструменти ліворуч, по центру й праворуч."}]}}};
const MODES_ENCYCLOPEDIA_UK = [{"id":"lydian","name":"Лідійський","family":"major","familyLabel":"Родина мажору","brightness":"1 / 7 • Сяючий і невагомий","badgeClass":"badge-peach","rootLabel":"C","stammton":"4-й лад мажорної гами (як До мажор, якщо почати від Фа)","formula":"1 · 2 · 3 · ♯4 · 5 · 6 · 7","steps":"Т – Т – Т – П – Т – Т – П","charNote":"Підвищена (збільшена) кварта (♯4, напр. F# від C)","vamp":"I – II (C – D)","desc":"Найсвітліший із усіх семи діатонічних ладів. Підвищення 4-го ступеня до ♯4 знімає класичне півтонове зіткнення з великою терцією — даруючи лідійському ладу крилате, мрійливе, космічне ширяння.","usage":"<strong>У музиці:</strong> Обожнюють кінокомпозитори для атмосфери дива й фантастики (Джон Вільямс <em>E.T.</em>, тема <em>Сімпсонів</em>, Денні Ельфман), гітаристи-віртуози (Джо Сатріані, Стів Вай) та джазмени над акордами Maj7(♯11).","notes":"C4,D4,E4,F#4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["D3","F#4","A4"]]},{"id":"ionian","name":"Іонійський (Натуральний мажор)","family":"major","familyLabel":"Родина мажору","brightness":"2 / 7 • Рівновага і ясність","badgeClass":"badge-sage","rootLabel":"C","stammton":"1-й лад — звична нам мажорна гама (До мажор)","formula":"1 · 2 · 3 · 4 · 5 · 6 · 7","steps":"Т – Т – П – Т – Т – Т – П","charNote":"Чиста кварта (4) + гострий ввідний тон (7 → 1)","vamp":"I – IV – V – I","desc":"Класичний мажор. Тритон між IV та VII ступенями чисто стягується в приму й терцію — створюючи безпомилкову стійкість, ясність і завершеність.","usage":"<strong>У музиці:</strong> Опора західної функціональної гармонії, класичних симфоній, життєствердних поп-приспівів і народних пісень усюди, де панують ясність і радість.","notes":"C4,D4,E4,F4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["F3","A4","C5"],["G3","B4","D5"],["C3","E4","G4"]]},{"id":"mixolydian","name":"Міксолідійський","family":"major","familyLabel":"Родина мажору","brightness":"3 / 7 • Земний і драйвовий","badgeClass":"badge-peach","rootLabel":"C","stammton":"5-й лад мажорної гами (як До мажор, якщо почати від Соль)","formula":"1 · 2 · 3 · 4 · 5 · 6 · ♭7","steps":"Т – Т – П – Т – Т – П – Т","charNote":"Низька (мала) септима (♭7, напр. Bb від C)","vamp":"I – ♭VII (C – Bb)","desc":"Мажорний лад, який проміняв строгий класичний ввідний тон на розслаблену ♭7 — миттєво додавши блюзового, зухвалого рокового качу.","usage":"<strong>У музиці:</strong> Король класичного року, фанку, кельтського фолку й реґі (The Beatles <em>Norwegian Wood</em>, AC/DC, Deep Purple) та головний джазовий лад для домінантсептакордів (V7).","notes":"C4,D4,E4,F4,G4,A4,Bb4,C5","vampChords":[["C3","E4","G4"],["Bb3","D4","F4"]]},{"id":"dorian","name":"Дорійський","family":"minor","familyLabel":"Родина мінору","brightness":"4 / 7 • Оксамитовий і ґрувовий","badgeClass":"badge-lilac","rootLabel":"C","stammton":"2-й лад мажорної гами (як До мажор, якщо почати від Ре)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · ♭7","steps":"Т – П – Т – Т – Т – П – Т","charNote":"Підвищений великий VI ступінь у мінорі (♮6, напр. A від C)","vamp":"i – IV (Cm – F)","desc":"Рівно посередині шкали яскравості: мала терція й низька септима, осяяні теплою великою секстою (♮6). Стильний, прохолодний, без зайвого трагізму — чистий рух уперед.","usage":"<strong>У музиці:</strong> Безперечний чемпіон фанку, соулу, модального джазу, прогресив-року й українських та кельтських фолк-мелодій (Майлз Девіс <em>So What</em>, Сантана <em>Oye Como Va</em>, Daft Punk <em>Get Lucky</em>, Pink Floyd).","notes":"C4,D4,Eb4,F4,G4,A4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["F3","A4","C5"]]},{"id":"aeolian","name":"Еолійський (Натуральний мінор)","family":"minor","familyLabel":"Родина мінору","brightness":"5 / 7 • Глибокий і ліричний","badgeClass":"badge-sage","rootLabel":"C","stammton":"6-й лад мажорної гами (як До мажор, якщо почати від Ля)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"Т – П – Т – Т – П – Т – Т","charNote":"Мала секста (♭6, напр. Ab) + мала септима (♭7)","vamp":"i – ♭VI – ♭VII (Cm – Ab – Bb)","desc":"Природний мінор. Пониження VI ступеня до ♭6 усього на півтон над квінтою народжує благородний пафос, драматизм і щиру ліричну тугу.","usage":"<strong>У музиці:</strong> Скрізь у рок-баладах, поп-хітах (Адель, <em>All Along the Watchtower</em>), R&B та епічних трейлерах. На відміну від ясної дорійської ♮6, мінорна ♭6 ніжно зітхає вниз у квінту.","notes":"C4,D4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Ab3","C4","Eb4"],["Bb3","D4","F4"]]},{"id":"phrygian","name":"Фригійський","family":"minor","familyLabel":"Родина мінору","brightness":"6 / 7 • Темний і екзотичний","badgeClass":"badge-lilac","rootLabel":"C","stammton":"3-й лад мажорної гами (як До мажор, якщо почати від Мі)","formula":"1 · ♭2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"П – Т – Т – Т – П – Т – Т","charNote":"Мала секунда одразу над тонікою (♭2, напр. Db → C)","vamp":"i – ♭II (Cm – Db)","desc":"Гострий півтон одразу над основним тоном миттєво дає атмосферу таємниці та іспансько-близькосхідного колориту. Ця ♭2 наче магнітом тягне назад у тоніку.","usage":"<strong>У музиці:</strong> Душа іспанського фламенко (із мажорною терцією дає <em>фригійську домінанту</em>), важкий метал і джент (Metallica), темні треп-біти й напружені трилери.","notes":"C4,Db4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Db3","F4","Ab4"]]},{"id":"locrian","name":"Локрійський","family":"minor","familyLabel":"Родина мінору","brightness":"7 / 7 • Зменшений і нестійкий","badgeClass":"badge-lilac","rootLabel":"C","stammton":"7-й лад мажорної гами (як До мажор, якщо почати від Сі)","formula":"1 · ♭2 · ♭3 · 4 · ♭5 · ♭6 · ♭7","steps":"П – Т – Т – П – Т – Т – Т","charNote":"Зменшена квінта (♭5, напр. Gb) + ♭2","vamp":"iø7 – ♭II (Cm7♭5 – Db)","desc":"Єдиний діатонічний лад без стійкої чистої квінти над тонікою. Сам тонічний акорд виходить зменшеним або напівзменшеним (m7♭5), сповненим тривожної невагомості.","usage":"<strong>У музиці:</strong> Рідкісний як тональність цілої пісні (як настрій <em>Army of Me</em> Бйорк або прог-метал), зате незамінний у джазі над напівзменшеними акордами (iiø7 у мінорному ii–V–i) і в саспенс-кіно.","notes":"C4,Db4,Eb4,F4,Gb4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","Gb4","Bb4"],["Db3","F4","Ab4"]]},{"id":"harmonic-minor","name":"Гармонічний мінор (Бонус-варіант)","family":"variant","familyLabel":"Варіант мінору","brightness":"Драматичний • Класика, неокласика й Схід","badgeClass":"badge-peach","rootLabel":"C","stammton":"Натуральний мінор із підвищеним VII ввідним ступенем (♭7 → 7)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · 7","steps":"Т – П – Т – Т – П – 1½ – П","charNote":"Ввідний тон (велика септима, 7) + збільшена секунда (♭6 → 7, 3 півтони!)","vamp":"i – V7 (Cm – G7)","desc":"Поєднує тужливий ♭6 еолійського ладу з гострим ввідним тоном (7). Між ними відкривається виразний стрибок на півтора тона (♭6 → 7), що миттєво навіює драму бароко, танго або східні орнаменти.","usage":"<strong>У музиці:</strong> Подарував мінору справжню мажорну домінанту V7 (Бах, Моцарт, фламенко, неокласичний метал на кшталт Інгві Мальмстіна). Його 5-й лад утворює знану <em>фригійську домінанту</em>.","notes":"C4,D4,Eb4,F4,G4,Ab4,B4,C5","vampChords":[["C3","Eb4","G4"],["G3","B4","D5","F5"]]},{"id":"melodic-minor","name":"Мелодичний мінор (Джазовий мінор)","family":"variant","familyLabel":"Варіант мінору","brightness":"Гладкий • Фільм-нуар, модерн-джаз і ф’южн","badgeClass":"badge-sage","rootLabel":"C","stammton":"Майже як мажор, лише з низькою терцією (♭3)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · 7","steps":"Т – П – Т – Т – Т – Т – П","charNote":"Низька терція ♭3 у поєднанні з високими ♮6 і ввідним 7","vamp":"imMaj7 – IV7 (CmMaj7 – F7)","desc":"Спершу з’явився у висхідному русі, щоб згладити широкий стрибок гармонічного мінору (у класиці при спуску часто повертається до натурального). Сучасний джаз бере цей підвищений звукоряд в обидва боки як самостійний лад.","usage":"<strong>У музиці:</strong> Загадковий звук детективного фільму-нуар (mMaj7) і материнська гама таких зіркових джазових ладів, як лідійсько-домінантний (4-й лад) та альтерована гама (7-й лад).","notes":"C4,D4,Eb4,F4,G4,A4,B4,C5","vampChords":[["C3","Eb4","G4","B4"],["F3","A4","C5","Eb5"]]}];
const KEYS_CIRCLE_DATA_UK = [{"id":"key-0","group":"neutral","sigBadge":"0 знаків","majorName":"До мажор","minorName":"Ля мінор","rootMidi":60,"minorMidi":57,"accidentalList":"Без дієзів і бемолів (лише білі клавіші)","chords":"I C · ii Dm · iii Em · IV F · V G · vi Am · vii° B°","instrumentTip":"Класична точка старту на фортепіано, блокфлейті й розспівках"},{"id":"key-1s","group":"sharp","sigBadge":"1 ♯","majorName":"Соль мажор","minorName":"Мі мінор","rootMidi":55,"minorMidi":52,"accidentalList":"1♯: Фа# (F# — ввідний тон до Соль)","chords":"I G · ii Am · iii Bm · IV C · V D · vi Em · vii° F#°","instrumentTip":"Улюблена тональність струнних (відкриті G/D/A/E) і акустичної гітари"},{"id":"key-2s","group":"sharp","sigBadge":"2 ♯","majorName":"Ре мажор","minorName":"Сі мінор","rootMidi":62,"minorMidi":59,"accidentalList":"2♯: Фа#, До# (F#, C#)","chords":"I D · ii Em · iii F#m · IV G · V A · vi Bm · vii° C#°","instrumentTip":"Сяюча урочиста оркестрова тональність (барокові труби, скрипка, віолончель)"},{"id":"key-3s","group":"sharp","sigBadge":"3 ♯","majorName":"Ля мажор","minorName":"Фа♯ мінор","rootMidi":57,"minorMidi":54,"accidentalList":"3♯: Фа#, До#, Соль# (F#, C#, G#)","chords":"I A · ii Bm · iii C#m · IV D · V E · vi F#m · vii° G#°","instrumentTip":"Відкрита, дзвінка й зручна на гітарі та смичкових"},{"id":"key-4s","group":"sharp","sigBadge":"4 ♯","majorName":"Мі мажор","minorName":"До♯ мінор","rootMidi":64,"minorMidi":61,"accidentalList":"4♯: Фа#, До#, Соль#, Ре# (F#, C#, G#, D#)","chords":"I E · ii F#m · iii G#m · IV A · V B · vi C#m · vii° D#°","instrumentTip":"Фірмова тональність електрогітари, блюзу й класичного року (відкрита нижня Мі)"},{"id":"key-5s","group":"sharp","sigBadge":"5 ♯ / 7 ♭","majorName":"Сі мажор (= До♭ мажор)","minorName":"Соль♯ мінор (= Ля♭ мінор)","rootMidi":59,"minorMidi":56,"accidentalList":"5♯: Фа#, До#, Соль#, Ре#, Ля# (енгармонічно До♭ мажор із 7♭)","chords":"I B · ii C#m · iii D#m · IV E · V F# · vi G#m · vii° A#°","instrumentTip":"Несподівано ергономічна під пальцями на фортепіано, бо задіяні всі 5 чорних клавіш"},{"id":"key-6","group":"sharp","sigBadge":"6 ♯ / 6 ♭","majorName":"Фа♯ мажор / Соль♭ мажор","minorName":"Ре♯ мінор / Мі♭ мінор","rootMidi":54,"minorMidi":51,"accidentalList":"6♯ (F#, C#, G#, D#, A#, E#) або 6♭ (Bb, Eb, Ab, Db, Gb, Cb)","chords":"I F#/Gb · ii G#m/Abm · iii A#m/Bbm · IV B/Cb · V C#/Db · vi D#m/Ebm · vii° E#°/F°","instrumentTip":"Навпроти До мажору в колі (тритоновий полюс!). Енгармонічне перехрестя"},{"id":"key-5f","group":"flat","sigBadge":"5 ♭ / 7 ♯","majorName":"Ре♭ мажор (= До♯ мажор)","minorName":"Сі♭ мінор (= Ля♯ мінор)","rootMidi":61,"minorMidi":58,"accidentalList":"5♭: Сі♭, Мі♭, Ля♭, Ре♭, Соль♭ (енгармонічно До♯ мажор із 7♯)","chords":"I Db · ii Ebm · iii Fm · IV Gb · V Ab · vi Bbm · vii° C°","instrumentTip":"Улюблена тональність романтичного рояля, соулу та джазових балад"},{"id":"key-4f","group":"flat","sigBadge":"4 ♭","majorName":"Ля♭ мажор","minorName":"Фа мінор","rootMidi":56,"minorMidi":53,"accidentalList":"4♭: Сі♭, Мі♭, Ля♭, Ре♭ (Bb, Eb, Ab, Db)","chords":"I Ab · ii Bbm · iii Cm · IV Db · V Eb · vi Fm · vii° G°","instrumentTip":"Дуже популярна для джазових стандартів, духових оркестрів та R&B"},{"id":"key-3f","group":"flat","sigBadge":"3 ♭","majorName":"Мі♭ мажор","minorName":"До мінор","rootMidi":63,"minorMidi":60,"accidentalList":"3♭: Сі♭, Мі♭, Ля♭ (Bb, Eb, Ab)","chords":"I Eb · ii Fm · iii Gm · IV Ab · V Bb · vi Cm · vii° D°","instrumentTip":"Героїчна симфонічна тональність («Героїчна» Бетховена); улюблена для альт-сакса і міді"},{"id":"key-2f","group":"flat","sigBadge":"2 ♭","majorName":"Сі♭ мажор","minorName":"Соль мінор","rootMidi":58,"minorMidi":55,"accidentalList":"2♭: Сі♭, Мі♭ (Bb, Eb)","chords":"I Bb · ii Cm · iii Dm · IV Eb · V F · vi Gm · vii° A°","instrumentTip":"Робоча тональність для джазу, біг-бендів, труб і кларнетів у строї Bb"},{"id":"key-1f","group":"flat","sigBadge":"1 ♭","majorName":"Фа мажор","minorName":"Ре мінор","rootMidi":53,"minorMidi":62,"accidentalList":"1♭: Сі♭ (чисте Сі знижується до Bb)","chords":"I F · ii Gm · iii Am · IV Bb · V C · vi Dm · vii° E°","instrumentTip":"Теплий пасторальний тембр; комфортний для валторн, флейт і хорів"}];
const CIRCLE_OF_FIFTHS_UK_DATA = {"C":{"sig":"0 знаків","major":"До мажор","minor":"Ля мінор","enharmonic":"","acc":"Жодного дієза чи бемоля (тільки білі клавіші фортепіано)","trick":"Нульова точка на 12-й годині кола: чисті натуральні ноти без знаків альтерації слугують орієнтиром для всіх інших.","vibe":"Відкрита, нейтральна тональність — ідеальна для старту, хору й читки з листа."},"G":{"sig":"1 дієз (♯)","major":"Соль мажор","minor":"Мі мінор","enharmonic":"","acc":"1♯: Фа♯ (ввідний тон до Соль)","trick":"Останній дієз (Фа♯) + півтон угору = Соль мажор (G).","vibe":"Світла й дзвінка на акустичній гітарі, смичкових та в фолку й попі."},"D":{"sig":"2 дієзи (♯)","major":"Ре мажор","minor":"Сі мінор","enharmonic":"","acc":"2♯: Фа♯, До♯","trick":"Останній дієз = До♯ → півтон угору = Ре мажор (D).","vibe":"Сяюча, врочиста тональність для оркестрових струнних і року."},"A":{"sig":"3 дієзи (♯)","major":"Ля мажор","minor":"Фа♯ мінор","enharmonic":"","acc":"3♯: Фа♯, До♯, Соль♯","trick":"Останній дієз = Соль♯ → півтон угору = Ля мажор (A).","vibe":"Відкрита, тепла й сяюча на гітарі, скрипці й у вокалі."},"E":{"sig":"4 дієзи (♯)","major":"Мі мажор","minor":"До♯ мінор","enharmonic":"","acc":"4♯: Фа♯, До♯, Соль♯, Ре♯","trick":"Останній дієз = Ре♯ → півтон угору = Мі мажор (E).","vibe":"Рідна стихія електрогітари, блюзу й класичного року."},"B":{"sig":"5 дієзів (♯) / 7♭","major":"Сі мажор","minor":"Соль♯ мінор","enharmonic":"Енгармонічно: До♭ мажор (7♭) / Ля♭ мінор","acc":"5♯: Фа♯, До♯, Соль♯, Ре♯, Ля♯","trick":"Останній дієз = Ля♯ → півтон угору = Сі мажор (B).","vibe":"Природно й зручно лягає під пальці на роялі завдяки всім 5 чорним клавішам."},"F#":{"sig":"6 дієзів / 6 бемолів","major":"Фа♯ мажор","minor":"Ре♯ / Мі♭ мінор","enharmonic":"Енгармонічний міст на 6-й годині: Фа♯ мажор (6♯) звучить абсолютно так само, як Соль♭ мажор (6♭: Соль♭–Ля♭–Сі♭–До♭–Ре♭–Мі♭–Фа).","acc":"6♯: Фа♯, До♯, Соль♯, Ре♯, Ля♯, Мі♯  (або 6♭: Сі♭, Мі♭, Ля♭, Ре♭, Соль♭, До♭)","trick":"Рівно навпроти До мажору (тритоновий полюс!): далі зазвичай зручніше читати бемольний запис.","vibe":"Переливчастий, розкішний тембр — улюблений у госпелі, R&B та імпресіонізмі."},"Db":{"sig":"5 бемолів (♭) / 7♯","major":"Ре♭ мажор","minor":"Сі♭ мінор","enharmonic":"Енгармонічно: До♯ мажор (7♯) / Ля♯ мінор","acc":"5♭: Сі♭, Мі♭, Ля♭, Ре♭, Соль♭","trick":"Передостанній бемоль — Ре♭ → отже, це Ре♭ мажор (Db)!","vibe":"Оксамитове, романтичне звучання для джазових піаністів і соул-балад."},"Ab":{"sig":"4 бемолі (♭)","major":"Ля♭ мажор","minor":"Фа мінор","enharmonic":"","acc":"4♭: Сі♭, Мі♭, Ля♭, Ре♭","trick":"Передостанній бемоль = Ля♭ → Ля♭ мажор (Ab).","vibe":"М’яка й глибока — класика джазових стандартів, соулу та духових бендів."},"Eb":{"sig":"3 бемолі (♭)","major":"Мі♭ мажор","minor":"До мінор","enharmonic":"","acc":"3♭: Сі♭, Мі♭, Ля♭","trick":"Передостанній бемоль = Мі♭ → Мі♭ мажор (Eb).","vibe":"Шляхетна й героїчна тональність для мідних духових, альт-саксофона та симфоній."},"Bb":{"sig":"2 бемолі (♭)","major":"Сі♭ мажор","minor":"Соль мінор","enharmonic":"","acc":"2♭: Сі♭, Мі♭","trick":"Передостанній бемоль = Сі♭ → Сі♭ мажор (Bb).","vibe":"Головна тональність біг-бендів, труб, кларнетів і модерн-джазу."},"F":{"sig":"1 бемоль (♭)","major":"Фа мажор","minor":"Ре мінор","enharmonic":"","acc":"1♭: Сі♭ (чиста Сі знижується до Сі♭)","trick":"Єдина тональність, яку варто запам’ятати окремо: один бемоль при ключі завжди дає Фа мажор (F).","vibe":"Тепла, пасторальна барва, яку обожнюють хори, валторни й фолк-балади."}};
const CIRCLE_ROLES_UK = {"major":{"I":"Тоніка","ii":"Субд. II ст.","iii":"Медіанта","IV":"Субдомінанта","V":"Домінанта","V7":"Домінантсепт.","vi":"Парал. мінор","vii°":"Ввідний зм."},"minor":{"i":"Мін. тоніка","ii°":"Зменшений","III":"Парал. мажор","iv":"Мін. субдом.","v":"Натур. дом.","V7":"Гарм. дом.7","VI":"Субмедіанта","VII":"Субтоніка"}};
registerKnowledgeBundle("uk",{"data":{"intervalEncyclopedia":INTERVAL_ENCYCLOPEDIA_UK,"cadenceEncyclopedia":CADENCE_ENCYCLOPEDIA_UK,"cadencesReferenceCopy":CADENCES_REFERENCE_COPY_UK,"chordsEncyclopedia":CHORDS_ENCYCLOPEDIA_UK,"chordsReferenceCopy":CHORDS_REFERENCE_COPY_UK,"productionReferenceCopy":PRODUCTION_REFERENCE_COPY_UK,"melodyReferenceCopy":MELODY_REFERENCE_COPY_UK,"counterpointReferenceCopy":COUNTERPOINT_REFERENCE_COPY_UK,"intonationReferenceCopy":INTONATION_REFERENCE_COPY_UK,"tablatureReferenceCopy":TABLATURE_REFERENCE_COPY_UK,"solfegeSteps":SOLFEGE_STEPS_UK,"solfegeStepsMinor":SOLFEGE_STEPS_MINOR_UK,"knowledgeArticles":KNOWLEDGE_ARTICLES_UK,"physicsWaveExplanations":PHYSICS_WAVE_EXPLANATIONS_UK,"physicsOvertones":PHYSICS_OVERTONES_UK,"categoryHelpGuides":CATEGORY_HELP_GUIDES_UK,"rhythmInstruments":RHYTHM_INSTRUMENTS_DATA_UK,"instrumentModules":INSTRUMENT_MODULES_UK,"modesEncyclopedia":MODES_ENCYCLOPEDIA_UK,"keysCircleData":KEYS_CIRCLE_DATA_UK},"renderers":{"arranging":renderArrangingReferenceHTML_UK,"circleOfFifthsTheory":renderCircleOfFifthsTheoryHTML_UK,"instrumentModule":renderInstrumentModuleHTML_UK,"intervalNamingGuide":getIntervalNamingGuideHTML_UK,"keys":renderKeysReferenceHTML_UK,"modes":renderModesReferenceHTML_UK,"notation":renderNotationReferenceHTML_UK,"physics":renderPhysicsReferenceHTML_UK,"rhythmInstruments":renderRhythmInstrumentsHTML_UK,"rhythm":renderRhythmReferenceHTML_UK,"singAndPlay":renderSingAndPlayReferenceHTML_UK,"vocals":renderVocalsReferenceHTML_UK},"circleData":CIRCLE_OF_FIFTHS_UK_DATA,"circleRoles":CIRCLE_ROLES_UK});
