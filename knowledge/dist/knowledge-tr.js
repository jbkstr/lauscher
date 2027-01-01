// Lauscher • Wissen (tr) – erzeugt von scripts/build-knowledge.py
// Quelle: knowledge/ – nie von Hand bearbeiten!
"use strict";
function renderArrangingReferenceHTML_TR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Düzenleme (aranjman) nedir?</span>
        <span class="k-ratio-chip">Taslak → tam parça</span>
      </div>
      <h4>Bir müzik fikrini yaşayan bir ses evrenine dönüştürme sanatı</h4>
      <p>
        <strong>Besteleme</strong> bir şarkının taslağıysa (melodi, temel akorlar ve sözler), <strong>düzenleme (aranjman)</strong> onun tüm mimarisi, ışıklandırması ve renk paletidir: <em>Kim, neyi, ne zaman, hangi oktavda, hangi ritimle, hangi dinamikle ve hangi tınıyla çalacak?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Çalgılama &amp; tınılar</strong>
          Melodiyi, bası, armonik halıyı ve ritmi hangi çalgıların veya seslerin taşıyacağını ve tınılarının nasıl kaynaşacağını seçmek.
        </div>
        <div class="physics-fact-item">
          <strong>Form &amp; dramatik akış</strong>
          Samimi bir girişten nakarata, köprüye ve finale kadar duygusal yayı kurmak.
        </div>
        <div class="physics-fact-item">
          <strong>Ses bölgeleri &amp; voicing</strong>
          Her çalgının birbirini boğmadan nefes alabilmesi için notaları derin pesten kristal tizlere dağıtmak.
        </div>
        <div class="physics-fact-item">
          <strong>Diyalog, doku &amp; suslar</strong>
          Herkesin ne zaman birlikte çalacağına (<em>tutti</em>), vokal boşluklarında hangi çalgının yanıt vereceğine ve sessizliğin nerede tüyleri ürperteceğine karar vermek.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. İşlev &amp; kullanım alanları</span>
        <span class="k-ratio-chip">Neden aranjman yapılır?</span>
      </div>
      <h4>Bir düzenleme ne işe yarar ve nerede kullanılır?</h4>
      <p>
        Aynı dört akorlu aynı şarkı, <strong>samimi bir piyano baladı</strong>, <strong>coşkulu bir funk parçası</strong>, <strong>dört sesli a cappella koro</strong> ya da <strong>sinematik bir orkestra tablosu</strong> haline gelebilir:
      </p>
      <ul class="article-steps-list">
        <li><strong>1. Kulağın dikkatini yönlendirmek:</strong> İnsan kulağı aynı anda bilinçli olarak yalnızca <strong>2 veya 3 ses katmanını</strong> takip edebilir. İyi bir düzenleme orta bölgeyi vokal veya ana melodi için açık bırakır.</li>
        <li><strong>2. Duyguyu ve stili yansıtmak:</strong> Yaylı halıları sıcaklık ve genişlik katar, kısa bakır vuruşları vuruculuk verir, akustik gitar ise samimiyet yaratır.</li>
        <li><strong>3. Dinleme yorgunluğunu önlemek:</strong> Tüm çalgılar ilk ölçüden itibaren çalarsa kulak çabucak doyar. Katman ekleyip çıkarmak her kıtayı ve nakaratı canlı tutar.</li>
        <li><strong>4. Müziği gerçek bir kadroya uyarlamak:</strong> Grup, yaylı dörtlüsü, SATB koro, big band veya solo piyano: düzenleme yazıyı eldeki çalgıların ve müzisyenlerin aralığına göre şekillendirir.</li>
        <li><strong>5. Geçişleri özenle işlemek:</strong> Davul geçişleri, bas inişleri, kreşendolar ve keskin duruşlar (<em>break</em>) bölümleri akıcıca birbirine bağlar.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. 4 ses katmanı</span>
        <span class="k-ratio-chip">Rol paylaşımı</span>
      </div>
      <h4>Berrak bir düzenlemenin 4 temel katmanı</h4>
      <ul class="k-physics-list">
        <li><strong>1. Ön plan (lead / melodi):</strong> Ana hikâyeyi anlatan vokal veya solo çalgı.</li>
        <li><strong>2. Temel (bas &amp; groove):</strong> Bas gitar/kontrbas armonik kökü kurarken bateri ve vurmalılar nabzı sabitler.</li>
        <li><strong>3. Armonik halı (pad &amp; eşlik):</strong> Spektrumun ortasında uzayan yaylılar, korolar, org veya ritmik gitar/piyano akorları.</li>
        <li><strong>4. Karşı ezgi &amp; süslemeler (fill):</strong> Tam ana melodi nefes aldığında araya giren küçük melodik yanıtlar.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Yalın taslak (melodi &amp; bas)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. 4 katmanlı tam düzenleme</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Ses bölgeleri &amp; voicing</span>
        <span class="k-ratio-chip">Berraklık vs. bulanık yığılma</span>
      </div>
      <h4>Bazı düzenlemeler neden berrak, bazıları çamurlu duyulur?</h4>
      <ul class="k-physics-list">
        <li><strong>Doğuşkanlar yasası (altta geniş, üstte sıkı):</strong> <code>Do3 (C3)</code> altında dar üçlüler pes bölgeyi bulandırır (<em>Low-Interval Limit</em>). Pesleri kök seslere, beşlilere ve oktavlara ayır; üçlüleri, yedilileri ve uzantıları orta ve tiz bölgeye yerleştir.</li>
        <li><strong>Kapalı konum vs. açık konum (drop-2):</strong> Sıkı bir akorun üstten ikinci notasını bir oktav aşağı indirmek ses alanını anında ferahlatır.</li>
        <li><strong>Ritmik tamamlayıcılık:</strong> Maskelemeyi önlemek için uzun değerleri (pad) kısa, net motiflerle eşleştir.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Bulanık: peste dar üçlüler</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Berrak: dengeli açık voicing</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Dinamik &amp; diyalog</span>
        <span class="k-ratio-chip">Çağrı-yanıt • drop</span>
      </div>
      <h4>İlgiyi baştan sona canlı tutmak</h4>
      <ul class="article-steps-list">
        <li><strong>Çağrı &amp; yanıt (Call &amp; response):</strong> Eşlik, ana sesin boşluklarında yanıt verir.</li>
        <li><strong>Ters hareket &amp; karşı ezgi:</strong> İkinci bir melodik çizgi ana melodi yükselirken iner ya da uzun tutulan bir nota sırasında hareket eder.</li>
        <li><strong>Eksiltmenin gücü («drop»):</strong> Bir ölçülüğüne neredeyse tüm çalgıları aniden çekmek çoğu zaman yeni bir şey eklemekten daha büyük etki yaratır.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Çağrı &amp; yanıt (soru / cevap)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Ters hareketli kontrpuan</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Yeniden armonize etme &amp; kontrol listesi</span>
        <span class="k-ratio-chip">Aynı notalar, başka renk</span>
      </div>
      <h4>Melodinin tek notasına dokunmadan tüm duyguyu değiştirmek</h4>
      <p>
        <strong>Yeniden armonize etme (reharmonizasyon)</strong>, alttaki akorları değiştirirken melodiyi aynen korur (ör. basit bir <code>Do – Sol – Do</code> yerine <code>Fmaj7 – Fm6 – Am9</code>).
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Basit akorlar üzerinde melodi (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ Sinematik yeniden armonize edilmiş aynı melodi</button>
      </div>
      <div class="k-meta-box">
        <div><strong>Düzenlemelerin için 5 kilit soru:</strong></div>
        <div>1. <strong>Söz kimde?</strong> Aynı anda ön planda yalnızca tek bir ana öğe olsun.</div>
        <div>2. <strong>Nefes boşlukları nerede?</strong> Yanıtları vokalin durduğu anlara yerleştir.</div>
        <div>3. <strong>Pes bölge temiz mi?</strong> <code>Do3 (C3)</code> altında dar üçlü olmasın.</div>
        <div>4. <strong>Kıta ile nakarat gerçekten ayrışıyor mu?</strong> Oktav genişliği ve yoğunlukla oyna.</div>
        <div>5. <strong>Mute (susturma) tuşu testi:</strong> Bir kanalı susturduğunda parça hiçbir şey kaybetmiyorsa ona gerçek bir rol ver ya da çıkar!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">Orkestralar &amp; Topluluklara git →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">Kadanslar &amp; Armoniye git →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">Fizik &amp; Doğuşkanlara git →</button>
      </div>
    </article>
  `;
}
function renderCircleOfFifthsTheoryHTML_TR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Ana fikir</span>
        <span class="k-ratio-chip">3:2 • 12 tonalite</span>
      </div>
      <h4>Beşliler Çemberi nedir ve neden bir dairedir?</h4>
      <p>
        Oktavdan (<code>2:1</code>) hemen sonra <strong>tam beşli (3:2)</strong> müzikteki en güçlü akustik bağdır. <strong>Do</strong>'dan başlayarak beşli beşli yukarı çık (<code>Do → Sol → Re → La → Mi → Si → Fa♯…</code>): her adım bir sonraki yeden sesi oluşturmak için tek bir notayı yükseltir ve saat yönünde <strong>bir diyez (♯)</strong> ekler. Beşli beşli aşağı in (yani <strong>dörtlü</strong> çık: <code>Do → Fa → Si♭ → Mi♭ → La♭ → Re♭ → Sol♭</code>): her adımda renk yumuşar ve saat yönünün tersinde <strong>bir bemol (♭)</strong> eklenir.
      </p>
      <p>
        Her iki yönde 6 adımdan sonra diyez ve bemol tarafları <strong>saat 6 konumunda (Fa♯ / Sol♭)</strong> buluşur; eşit tampere sistemde 6 diyez ve 6 bemol piyanoda birebir aynı tuşlara düşer. 12 beşliden sonra yeniden Do'ya dönersin (<strong>anarmoni</strong>). 12 ayrı diziyi ezberlemek yerine tek bir müzikal pusulan olur!
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Saat yönü (+1 ♯) • çıkıcı beşliler</h5>
          <p><code>Do → Sol → Re → La → Mi → Si → Fa♯</code><br>Parlaklık adım adım artar. Diyez sırası: <code>Fa♯ – Do♯ – Sol♯ – Re♯ – La♯ – Mi♯</code> (<em>Fa – Do – Sol – Re – La – Mi – Si</em>).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Saat yönünün tersi (+1 ♭) • çıkıcı dörtlüler</h5>
          <p><code>Do → Fa → Si♭ → Mi♭ → La♭ → Re♭ → Sol♭</code><br>Renk ısınır ve yumuşar. Bemollerin ters sırası: <code>Si♭ – Mi♭ – La♭ – Re♭ – Sol♭ – Do♭</code> (<em>Si – Mi – La – Re – Sol – Do – Fa</em>).</p>
        </div>
      </div>
    </article>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-peach">2. Kullanım rehberi</span>
            <span class="k-ratio-chip">Saat mantığı</span>
          </div>
          <h4>Çarkı 20 saniyede okumak ve kullanmak</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>Dış halka = majör, iç halka = ilgili minör:</strong> Her dilim bir majör tonu hemen altındaki <strong>ilgili minörüyle</strong> eşleştirir (<code>Do / Lam</code>, <code>Sol / Mim</code>, <code>Re / Sim</code>…). İkisi birebir <em>aynı 7 notayı ve aynı donanımı</em> paylaşır: minör yalnızca merkezi 3 yarım ton aşağı (6. derece / <em>La</em>) taşır.</li>
          <li><strong>Diyezler için hızlı ipucu:</strong> Donanımdaki <em>son diyeze</em> bak ve <strong>bir yarım ton</strong> yukarı çık: işte majör toniğin! (ör. 2 diyez <code>Fa♯, Do♯</code> → <code>Do♯</code>'in bir yarım ton üstü = <strong>Re majör</strong>).</li>
          <li><strong>Bemoller için hızlı ipucu:</strong> Donanımdaki <em>sondan bir önceki bemol</em> doğrudan majör tonun adını verir! (ör. 3 bemol <code>Si♭, Mi♭, La♭</code> → sondan bir önceki <strong>Mi♭ majör</strong>; sadece <code>1♭ = Fa majör</code> doğrudan akılda tutulur).</li>
          <li><strong>Sol, orta ve sağı pusula gibi oku:</strong> Seçilen her dilim <code>I</code> (tonik) olur. Sol komşusu her zaman <strong>subdominant (IV)</strong>, sağ komşusu ise her zaman <strong>dominant (V)</strong>'tir!</li>
        </ul>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-lilac">3. Müzikal bir süper güç</span>
            <span class="k-ratio-chip">Somut uygulamalar</span>
          </div>
          <h4>Çembere hâkim olduğunda neler değişir?</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>1. Bir tonun anlık akor haritası</strong>
            Yukarıdaki 3 aydınlatılmış dilime bak: tonik ve iki yakın komşusu tonun <strong>6 ana diyatonik akorunu</strong> bir araya getirir (dışta <code>IV – I – V</code> + içte <code>ii – vi – iii</code>)! Binlerce pop, rock ve folk şarkısı yalnızca bu pasta diliminin içinde yaşar.
          </div>
          <div class="physics-fact-item">
            <strong>2. Zihinden hesap yapmadan transpoze etmek</strong>
            Söylemek için fazla mı tiz? Bu 3 dilimlik bloğu kadran boyunca çevir: tüm ilişkiler aynı kalır (Do'daki <code>I–V–vi–IV</code> bir adımda <code>Sol–Re–Mim–Do</code> veya sola dönünce <code>Fa–Do–Rem–Si♭</code> olur).
          </div>
          <div class="physics-fact-item">
            <strong>3. Yumuşak modülasyonlar &amp; sürpriz dönüşler</strong>
            İki komşu dilim yalnızca <strong>tek bir notada</strong> farklıdır (7 notanın 6'sı ortak!), bu da kıta ile nakarat arasında ipeksi geçişler sağlar. Çemberin tam karşı yakasına geçmek (6 adım / triton) ise en yüksek dramatik etki için neredeyse tüm notaları yeniler.
          </div>
          <div class="physics-fact-item">
            <strong>4. Daha hızlı armonik kulak &amp; okuma</strong>
            Ünlü caz ve pop yürüyüşlerinde (<code>iii – vi – ii – V – I</code>) kök seslerin çark üzerinde adım adım <em>saat yönünün tersinde</em> ilerlediğine dikkat et (<code>Mi → La → Re → Sol → Do</code>)! Kulağın bir sonraki kök sesi geometrik olarak önceden sezer.
          </div>
        </div>
      </div>
    </details>

    <details class="knowledge-card k-accordion">
      <summary class="k-accordion-summary">
        <div class="k-accordion-head">
          <div class="k-card-top-row">
            <span class="k-card-tag tag-sage">4. Pratik alıştırmalar</span>
            <span class="k-ratio-chip">Çalmak &amp; dinlemek</span>
          </div>
          <h4>Çemberle çalışmanın 4 somut yolu</h4>
        </div>
        <span class="k-accordion-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="k-accordion-body">
        <ul class="k-physics-list">
          <li><strong>«Do &amp; Sol» ikilisinden kurtul:</strong> Herhangi bir cümleyi, diziyi veya yürüyüşü al ve her gün saat yönünde bir adım (<code>Do → Sol → Re → La</code>) ya da üflemeli tonları boyunca (<code>Fa → Si♭ → Mi♭ → La♭</code>) kaydır. 12 günde tüm klavyeyi veya gitar sapını keşfetmiş olursun.</li>
          <li><strong>Beşli yürüyüşlerini dinle (<code>vi–ii–V–I</code>):</strong> Saat 12'ye doğru adım adım geri gel: her akor bir sonraki dilime çekilen küçük bir dominant gibi davranır! Do majördeki bu manyetik çekimi duymak için aşağıdaki düğmeye bas.</li>
          <li><strong>Komşu bir renk ödünç al (ikincil dominantlar):</strong> Do majörde <code>Sol (V)</code> öncesinde daha fazla itiş mi istiyorsun? Sağ komşudan <code>Fa♯</code> ödünç alarak minör <code>ii (Rem)</code> akorunu doğrudan Sol'e bakan parlak bir <strong>Re7 (V/V)</strong> akoruna dönüştür.</li>
          <li><strong>Sıcaklık ile parlak ivmeyi karşılaştır:</strong> Çarkta sola dönmek (<code>I → IV → ♭VII</code>) ayakları yere basan soul bir temel verir; sağa tırmanmak (<code>I → V → V/V</code>) ise enerji ve parlaklık katar.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-progression="vi,ii,V7,I">▶ Çember çekimini dinle (Lam–Rem–Sol7–Do)</button>
          <button class="btn-tool" data-play-progression="I,V/V,V,I">▶ Saat yönü ivmesini dinle (Do–Re (V/V)–Sol–Do)</button>
        </div>
      </div>
    </details>
  `;
}
function renderInstrumentModuleHTML_TR(refKey) {
  const mod = INSTRUMENT_MODULES_DATA_TR[refKey];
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
        <span class="inst-meta-pill">Ses aralığı: ${item.range}</span>
        <span class="inst-meta-pill">${item.tuning}</span>
      </div>
      <p><strong>İşlev:</strong> ${item.role}</p>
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
        <span class="k-card-tag tag-lilac">Teknik &amp; dinleme ipuçları</span>
        <span class="k-ratio-chip">Derinleşmek için</span>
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
function getIntervalNamingGuideHTML_TR() {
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
}
function renderKeysReferenceHTML_TR(circleFilter = "all") {
  const list = KEYS_CIRCLE_DATA_TR.filter(k => circleFilter === "all" || k.group === circleFilter);

  const theoryIntro = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Temel kavram</span>
        <span class="k-ratio-chip">Tonaliteler &amp; donanımlar</span>
      </div>
      <h4>Dizi vs. tonalite: Bir tonalite gerçekte ne yapar?</h4>
      <p>
        Bir <strong>dizi (gam)</strong> yalnızca sıralı bir nota listesidir (ör. Do–Re–Mi–Fa–Sol–La–Si–Do). Bir <strong>tonalite (ton)</strong> ise bir merkez etrafındaki tüm <em>manyetik çekim sistemini</em> tanımlar: dinginlik noktasını (<strong>tonik / kök ses</strong>), rengi (parlak <strong>majör</strong> vs. derin <strong>minör</strong>) ve <strong>donanım</strong> (♯ veya ♭) aracılığıyla kalıcı değiştiricileri belirler.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Donanımlar neden vardır?</strong>
          Her majör dizi birebir aynı aralık kalıbını gerektirir: <code>T – T – Y – T – T – T – Y</code> (yarım tonlar 3–4 ve 7–8 arasında). Do yerine <code>Sol</code>'den başlarsan 7. derece (<code>Fa</code>) fazla pes kalır: yeden sesi geri kazanmak için onu <code>Fa♯</code>'e yükseltmek gerekir!
        </div>
        <div class="physics-fact-item">
          <strong>Donanım vs. geçici değiştirici</strong>
          Anahtarın hemen yanına konan <strong>donanım</strong> tüm parça boyunca geçerlidir. Ölçü ortasındaki bir <strong>geçici değiştirici</strong> ise yalnızca o ölçü çizgisine kadar geçici bir renk katar.
        </div>
      </div>
    </article>

    <div class="k-sibling-bar">
      <span><strong>Gözünle &amp; kulağınla keşfet:</strong> Canlı akorlar ve modülasyonlarla etkileşimli Beşliler Çemberi çarkını aç.</span>
      <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Beşliler Çemberini aç →</button>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Beşliler Çemberinin mantığı</span>
        <span class="k-ratio-chip">3:2 → 12 tonalite</span>
      </div>
      <h4>12 tonalite neden kusursuz bir saat kadranı oluşturur?</h4>
      <p>
        Oktavdan (2:1) hemen sonra <strong>tam beşli (3:2)</strong> müzikteki en güçlü armonik bağdır. Saat yönünde çıkıcı beşlilerle ilerle (<code>Do → Sol → Re → La → Mi → Si → Fa♯</code>): her adım yeni bir <strong>diyez (♯)</strong> ekler. Saat yönünün tersinde çıkıcı dörtlülerle ilerle (<code>Do → Fa → Si♭ → Mi♭ → La♭ → Re♭ → Sol♭</code>): her adım yeni bir <strong>bemol (♭)</strong> ekler.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Saat yönü: Diyezli tonaliteler (♯)</h5>
          <p><strong>Ton sırası:</strong> <em>Sol, Re, La, Mi, Si, Fa♯</em>.<br><strong>Diyez sırası:</strong> <code>Fa♯ – Do♯ – Sol♯ – Re♯ – La♯ – Mi♯</code> (<em>Fa Do Sol Re La Mi Si</em>: son diyez her zaman toniğin bir yarım ton altındaki yeden sestir!).</p>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Saat yönünün tersi: Bemollü tonaliteler (♭)</h5>
          <p><strong>Ton sırası:</strong> <em>Fa, Si♭, Mi♭, La♭, Re♭, Sol♭</em>.<br><strong>Bemol sırası:</strong> <code>Si♭ – Mi♭ – La♭ – Re♭ – Sol♭ – Do♭</code> (<em>Si Mi La Re Sol Do Fa</em>). İpucu: <strong>sondan bir önceki bemol</strong> majör tonun adını verir!</p>
        </div>
      </div>
      <p class="k-tip"><strong>Pisagor koması &amp; anarmoni:</strong> 12 saf 3:2 beşliyi üst üste koymak 7 oktavı yaklaşık 23,5 sent aşar (<em>Pisagor koması</em>). Modern <strong>eşit tampere sistem</strong> bu minik farkı 12 beşliye dağıtır; böylece <code>Fa♯ majör</code> (6♯) ve <code>Sol♭ majör</code> (6♭) piyanoda birebir aynı tuşlara düşer.</p>
    </article>

    <div class="section-heading-row">
      <h2 class="section-heading">3. 12 tonalitenin tam atlası</h2>
    </div>

    <div class="k-filter-row" aria-label="Tonaliteleri donanıma göre filtrele">
      <button class="k-filter-pill ${circleFilter === "all" ? "active" : ""}" aria-pressed="${circleFilter === "all"}" data-kfilter="all">12 tonalitenin tümü</button>
      <button class="k-filter-pill ${circleFilter === "neutral" ? "active" : ""}" aria-pressed="${circleFilter === "neutral"}" data-kfilter="neutral">Do / Lam (0 değ.)</button>
      <button class="k-filter-pill ${circleFilter === "sharp" ? "active" : ""}" aria-pressed="${circleFilter === "sharp"}" data-kfilter="sharp">Diyezler (♯)</button>
      <button class="k-filter-pill ${circleFilter === "flat" ? "active" : ""}" aria-pressed="${circleFilter === "flat"}" data-kfilter="flat">Bemoller (♭)</button>
    </div>
  `;

  const keyCards = list.map(k => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${k.group === "neutral" ? "tag-sage" : k.group === "sharp" ? "tag-peach" : "tag-lilac"}">${k.sigBadge}</span>
        <span class="k-ratio-chip">${k.majorName} / ${k.minorName}</span>
      </div>
      <h4>${k.majorName} &amp; ilgili ${k.minorName}</h4>
      <p><strong>Donanım:</strong> ${k.accidentalList}</p>
      <p><strong>Diyatonik akorlar:</strong> <code>${k.chords}</code></p>
      <p class="k-tip">${k.instrumentTip}</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-key-cadence="${k.rootMidi}" data-key-mode="major">▶ ${k.majorName.split(" ")[0]} majör kadansı</button>
        <button class="btn-tool" data-play-key-cadence="${k.minorMidi}" data-key-mode="minor">▶ ${k.minorName}</button>
      </div>
    </article>
  `).join("");

  const extraSections = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Minörün 3 yüzü</span>
        <span class="k-ratio-chip">Neden 3 minör dizi var?</span>
      </div>
      <h4>Doğal, armonik &amp; melodik minör (La minörde)</h4>
      <p>
        Majör tek bir biçimde kalırken, minör müzik üç tamamlayıcı varyant kullanır; çünkü doğal minörde toniğin bir yarım ton altında bir yeden ses yoktur (<code>Sol → La</code> bir tam tondur, <code>Sol♯ → La</code> kadar keskin değildir):
      </p>
      <ul class="k-physics-list">
        <li><strong>Doğal minör (eolyen):</strong> İlgili majörünün donanımını birebir alır (<code>La–Si–Do–Re–Mi–Fa–Sol–La</code>). Folk, yalın ve akıcı.</li>
        <li><strong>Armonik minör:</strong> V. derece gerçek bir <strong>majör dominant (Mi7)</strong> olsun diye 7. dereceyi yükseltir (<code>Sol → Sol♯</code>). <code>Fa</code> ile <code>Sol♯</code> arasında ifadeli 3 yarım tonluk bir aralık doğurur.</li>
        <li><strong>Melodik minör:</strong> Şarkıcılar için o atlayışı yumuşatmak adına çıkışta 6. dereceyi de yükseltir (<code>Fa → Fa♯, Sol → Sol♯</code>); klasik müzik inişte genellikle doğal minöre dönerken caz her iki yönde de yükseltilmiş biçimi korur.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G4,A4" data-dur="0.45" data-step="320">▶ Doğal La minör</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F4,G#4,A4" data-dur="0.45" data-step="320">▶ Armonik La minör</button>
        <button class="btn-tool" data-play-inst="true" data-style="piano" data-notes="A3,B3,C4,D4,E4,F#4,G#4,A4" data-dur="0.45" data-step="320">▶ Melodik La minör</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Tonalite ilişkileri &amp; modülasyonlar</span>
        <span class="k-ratio-chip">Ton değiştirmek</span>
      </div>
      <h4>Tonaliteler nasıl iletişim kurar &amp; nasıl doğalca modüle olur?</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>İlgili minör / majör (3 yarım ton aralık)</strong>
          Birebir aynı notaları ve donanımı paylaşırlar: <code>Do majör ↔ La minör</code>, <code>Sol majör ↔ Mi minör</code>. Bir merkezden diğerine geçmek doğal ve pürüzsüz duyulur.
        </div>
        <div class="physics-fact-item">
          <strong>Paralel / adaş majör / minör (aynı tonik)</strong>
          Aynı toniği korur ama majör ve minörü değiştirirler: <code>Do majör ↔ Do minör</code> (3 bemol fark!). Ünlü «Pikardi üçlüsü» gibi teatral dönüşler sunar.
        </div>
        <div class="physics-fact-item">
          <strong>Yakın tonaliteler (çemberde komşu)</strong>
          Saat yönünde veya tersinde bir adım uzaktaki komşular (<code>Do majör ↔ Sol</code> veya <code>Fa</code>) yalnızca tek bir notada farklılaşır. Ortak (pivot) akorlar (<code>Lam</code> gibi) fark edilmeyen geçişler sağlar.
        </div>
        <div class="physics-fact-item">
          <strong>Kromatik mediyantlar &amp; tam ton modülasyonu</strong>
          Bir üçlü kaymak (<code>Do → La♭</code> veya <code>Mi</code>) birden fazla değiştiriciyi anında değiştirerek sinematik bir etki yaratır; son nakaratta yarım veya tam ton yukarı çıkmak ise enerjiyi katlar.
        </div>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-custom="key-variant">▶ Adaş Do ↔ Dom</button>
        <button class="btn-tool" data-play-custom="key-mediant">▶ Mediyant Do → La♭ → Do</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">6. Transpoze çalgılar &amp; tonalite rengi</span>
        <span class="k-ratio-chip">Topluluk pratiği</span>
      </div>
      <h4>Üflemeliler neden piyanoyla aynı donanımı okumaz?</h4>
      <p>
        Piyano, yaylılar ve flüt <strong>Do (gerçek ses)</strong> okurken, pek çok transpoze üflemeli çalgı boyutlar arası aynı parmak düzenini korumak için şöyle tasarlanmıştır:
      </p>
      <ul class="k-physics-list">
        <li><strong>Si♭ çalgıları (trompet, klarnet, tenor saksafon):</strong> Yazılı bir <code>Do</code> gerçekte <code>Si♭</code> (trompet ve klarnette bir büyük ikili, tenor saksafonda bir oktav daha, yani büyük dokuzlu pes) tınlar. Grup <code>Si♭ majör (2♭)</code> çalarken trompet rahatça <code>Do majör (0 değiştirici)</code> okur!</li>
        <li><strong>Mi♭ çalgıları (alto saksafon, bariton saksafon):</strong> Yazılı bir <code>Do</code> gerçekte <code>Mi♭</code> (alto saksafonda bir büyük altılı, bariton saksafonda bir oktav daha pes) tınlar. Topluluk <code>Mi♭ majör (3♭)</code> çalarken alto saksafon <code>Do majör</code> okur.</li>
        <li><strong>Fa çalgıları (korno, korangle):</strong> Yazılı bir <code>Do</code> bir tam beşli pes, yani gerçek <code>Fa</code> tınlar.</li>
      </ul>
      <p class="k-tip"><strong>Tonalite «karakteri»:</strong> Eşit tampere sistemden önce akort eşitsizlikleri her tona ayrı bir tat veriyordu (kadifemsi <em>Re♭</em>, parlak <em>Re</em>). Bugün 12 ton aynı matematiksel oranları paylaşsa da gerçek çalgılar boş telleri, boru rezonansları ve ses aralıklarıyla her tonu hâlâ farklı renklendirir.</p>
    </article>
  `;

  return theoryIntro + `<div class="knowledge-list">${keyCards}</div>` + extraSections;
}
function renderModesReferenceHTML_TR(familyFilter = "all") {
  const list = MODES_ENCYCLOPEDIA_TR.filter(m => familyFilter === "all" || m.family === familyFilter);

  const introHeader = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Temel ilke</span>
        <span class="k-ratio-chip">İlgili vs. paralel</span>
      </div>
      <h4>Mod tam olarak nedir?</h4>
      <p>
        Bir <strong>mod</strong>, birebir aynı notaları kullanıp başka bir notayı <strong>dinginlik merkezi (tonik)</strong> seçtiğinde doğar. Sadece piyanonun beyaz tuşlarında kal (Do majör notaları); her başlangıç noktası yeni bir tam-yarım ton dizilimi çizer: <code>Re</code>'den başla <em>doryen</em>, <code>Mi</code>'den <em>frigyen</em>, <code>Fa</code>'dan <em>lidyen</em>, <code>Sol</code>'dan <em>miksolidyen</em>, <code>La</code>'dan <em>eolyen</em> veya <code>Si</code>'den <em>lokriyen</em> elde edersin.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>1. İlgili yaklaşım (aynı tuşlar)</h5>
          <p>Klavyede pratiktir: «Re doryen, Do majörle aynı tuşları kullanır.» Başlangıçta kulağı biraz yanıltabilir çünkü Do hâlâ çekim uygular.</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>2. Paralel yaklaşım (aynı kök ses!)</h5>
          <p><strong>Dinlemenin anahtarı:</strong> 7 modun tamamını <code>Do</code>'dan başlayarak çal! Tek bir ayırt edici nota modun rengini anında ele verir (ör. <code>Do → Fa♯</code> = lidyen, <code>Do → Si♭</code> = miksolidyen).</p>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Modal parlaklık spektrumu</span>
        <span class="k-ratio-chip">Açık → koyu</span>
      </div>
      <h4>En parlaktan en koyuya sıralama (beşliler çemberine göre)</h4>
      <p>
        7 kilise modunu 1–7 derecelerine göre değil en ışıltılıdan en karanlığa doğru sırala: her adımda <strong>yalnızca tek bir nota bir yarım ton iner</strong>, tam olarak beşliler çemberi sırasıyla:
      </p>
      <div class="mode-spectrum-strip">
        <span class="mode-spec-chip is-bright">1. Lidyen (♯4)</span>
        <span class="mode-spec-chip">2. İyonik</span>
        <span class="mode-spec-chip">3. Miksolidyen (♭7)</span>
        <span class="mode-spec-chip">4. Doryen (♭3, ♭7)</span>
        <span class="mode-spec-chip">5. Eolyen (+♭6)</span>
        <span class="mode-spec-chip">6. Frigyen (+♭2)</span>
        <span class="mode-spec-chip is-dark">7. Lokriyen (+♭5)</span>
      </div>
    </article>

    <div class="k-filter-row" aria-label="Modları filtrele">
      <button class="k-filter-pill ${familyFilter === "all" ? "active" : ""}" aria-pressed="${familyFilter === "all"}" data-mfilter="all">Tümü (9)</button>
      <button class="k-filter-pill ${familyFilter === "major" ? "active" : ""}" aria-pressed="${familyFilter === "major"}" data-mfilter="major">Majör ailesi (3)</button>
      <button class="k-filter-pill ${familyFilter === "minor" ? "active" : ""}" aria-pressed="${familyFilter === "minor"}" data-mfilter="minor">Minör ailesi (4)</button>
      <button class="k-filter-pill ${familyFilter === "variant" ? "active" : ""}" aria-pressed="${familyFilter === "variant"}" data-mfilter="variant">Minör varyantları (2)</button>
    </div>
  `;

  const cards = list.map(m => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${m.family === "major" ? "tag-peach" : m.family === "minor" ? "tag-lilac" : "tag-sage"}">${m.familyLabel} • ${m.brightness}</span>
        <span class="k-ratio-chip">${m.formula}</span>
      </div>
      <h4>${m.name} (${m.rootLabel} örneği)</h4>
      <p class="k-char">${m.stammton}</p>
      <p><strong>Karakteristik nota:</strong> ${m.charNote}</p>
          <p class="k-step-row"><strong>Yapı:</strong><code class="k-step-formula" dir="ltr">${m.steps}</code></p>
      <p>${m.desc}</p>
      <p>${m.usage}</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-mode-scale="${m.id}">▶ Dizi (${m.rootLabel})</button>
        <button class="btn-tool" data-play-mode-vamp="${m.id}">▶ Döngü: ${m.vamp}</button>
      </div>
    </article>
  `).join("");

  const tipsCard = `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Bestecilik &amp; modal armoni</span>
        <span class="k-ratio-chip">Modal merkezi korumak</span>
      </div>
      <h4>İstemeden majöre kaymadan modal yazmak</h4>
      <ul class="k-physics-list">
        <li><strong>Ana dizinin tritonundan kaçın:</strong> Do majör notalarında <code>Fa</code> ve <code>Si</code>, kulağı hemen Do'ya çeken Sol7 tritonunu kurar. Re doryen veya Sol miksolidyen mi besteliyorsun? Modun merkezini korumak için Sol7 → Do üzerinde ısrar etmekten kaçın.</li>
        <li><strong>İki akorlu döngülere yaslan:</strong> Uzun işlevsel kadanslar yerine parçayı tonik ile <strong>karakteristik notayı</strong> içeren komşu akor arasında nefes aldır (ör. Do doryende <code>Dom – Fa</code>, parlak <code>La</code>'yı parlatır).</li>
        <li><strong>Parçayı bir dem sesiyle (pedal) sabitle:</strong> Basta boş bir beşli tutmak modal merkezi anında kilitler: her karakteristik aralık bunun üzerinde hemen öne çıkar.</li>
      </ul>
    </article>
  `;

  return introHeader + `<div class="knowledge-list">${cards}</div>` + tipsCard;
}
function renderNotationReferenceHTML_TR() {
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
        <span class="k-card-tag tag-peach">1. 5 çizgili dizek (porte)</span>
        <span class="k-ratio-chip">Çizgiler &amp; aralıklar</span>
      </div>
      <h4>Müzik kâğıt üzerinde nasıl okunur hale gelir?</h4>
      <p>
        Nota yazısı bir koordinat sistemi gibi çalışır: <strong>dikey eksen</strong> perdeyi (daha yukarı = daha tiz, daha aşağı = daha pes), <strong>yatay eksen</strong> ise soldan sağa akan zamanı temsil eder.
      </p>
      <ul class="k-physics-list">
        <li><strong>Her zaman alttan üste say:</strong> Bir dizekte <strong>5 çizgi</strong> (en alttaki 1.'den en üstteki 5.'ye) ve aralarında <strong>4 aralık</strong> bulunur.</li>
        <li><strong>Çizgi – aralık dönüşümü:</strong> Bir çizgiden bitişiğindeki aralığa geçmek her zaman <strong>tek bir diyatonik basamak</strong> çıkmak ya da inmektir (<code>C → D → E → F → G → A → B</code> / Do'dan Si'ye).</li>
        <li><strong>Anahtar neden şarttır:</strong> Anahtar olmadan çizgiler sessizdir: çizgilerden birine <em>kesin bir referans notası</em> sabitleyen şey anahtardır.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Nota adları &amp; oktavlar</span>
        <span class="k-ratio-chip" dir="ltr">C3 • C4 • C5</span>
      </div>
      <h4>Hangi do? Oktav numaraları &amp; orta do</h4>
      <p>
        Yedi nota <code>do re mi fa sol la si</code> (<code>C D E F G A B</code>) klavyenin tamamında tekrar eder. Bu yüzden ad tek başına desendeki <em>hangi</em> tuşun kastedildiğini söyler, ama <em>nerede</em> olduğunu söylemez. Oktav numarasıyla tek bir tuş belirlenir: <code>C4</code> herhangi bir do değil, piyanonun orta do’sudur.
      </p>
      <ul class="k-physics-list">
        <li><strong>Her oktav do’dan başlar:</strong> her oktav numarası <code>do</code>’dan <code>si</code>’ye kadar gider ve ancak bir sonraki do’da değişir. Bu yüzden <code>C4</code>’ün hemen <em>altındaki</em> si <code>B3</code>’tür.</li>
        <li><strong>Bilimsel (uluslararası) gösterim:</strong> orta do <code>C4</code>, akort la’sı <code>A4</code> = 440 Hz. Bir oktav yukarısı <code>C5</code>, bir oktav aşağısı <code>C3</code>. Piyano <code>A0</code>’dan <code>C8</code>’e kadar uzanır.</li>
        <li><strong>Alman gösterimi (Helmholtz):</strong> büyük ve küçük harfler ile kesme işaretleri. <code>C</code> (büyük oktav) = C2, <code>c</code> (küçük oktav) = C3, <code>c'</code> = C4, <code>c''</code> = C5, <code>c'''</code> = C6. Daha aşağıda <code>C₁</code> (kontra oktav, = C1) ve <code>C₂</code> (= C0) gelir.</li>
        <li><strong>Neden büyük ve küçük harf?</strong> Bu adlar eski Alman org tablatüründen gelir: pes sesler büyük, daha tiz sesler küçük harfle yazılır, her yeni oktav için harfin üstüne bir çizgi çekilirdi. Küçük harfler için pratik kural: işaret sayısı + 3 = oktav numarası.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>Fa anahtarı: C2, C3, C4</h5>
          <p>Oktav aralıklı üç do: alttaki 2. ek çizgide <code>C2</code>, 2. aralıkta <code>C3</code> ve üstteki 1. ek çizgide <code>C4</code>.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C2</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ C3</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>Sol anahtarı: C4, C5, C6</h5>
          <p>Sol anahtarında devam eder: alttaki 1. ek çizgide <code>C4</code>, 3. aralıkta <code>C5</code> ve üstteki 2. ek çizgide <code>C6</code>.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ C5</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ C6</button>
          </div>
        </div>
      </div>
      <p><strong>Piyanonun tüm oktavları bir bakışta:</strong></p>
      <ul class="k-physics-list">
        <li><strong>Oktav 0</strong> (<code>C₂ – B₂</code>): yalnızca piyanonun en pes üç tuşu, <code>A0</code>’dan (27,5 Hz) itibaren.</li>
        <li><strong>Oktav 1</strong> (kontra oktav, <code>C₁ – B₁</code>): en derin bas sesler, ör. kontrbas ve bas gitarın pes <code>E1</code>’i (41 Hz).</li>
        <li><strong>Oktav 2</strong> (büyük oktav, <code>C – B</code>): ör. çellonun do teli ve gitarın pes mi’si (<code>E2</code>).</li>
        <li><strong>Oktav 3</strong> (küçük oktav, <code>c – b</code>): erkek seslerinin ana bölgesi; kemanın en pes notası <code>G3</code>’tür.</li>
        <li><strong>Oktav 4</strong> (<code>c' – b'</code>): orta do ve akort la’sı <code>A4</code> = 440 Hz.</li>
        <li><strong>Oktav 5</strong> (<code>c'' – b''</code>): tiz kadın sesleri, flüt ve keman.</li>
        <li><strong>Oktav 6</strong> (<code>c''' – b'''</code>): pikolo ve sopranın en tiz notaları – Gece Kraliçesi <code>F6</code>’ya kadar çıkar.</li>
        <li><strong>Oktav 7</strong> (<code>c'''' – b''''</code>); üstünde yalnızca piyanonun en tiz tuşu olan <code>C8</code> kalır.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>Bu uygulamada:</strong> notaların altındaki adlar, uygulama ayarlarındaki “Nota Adlandırma” ayarına göre değişir: “Uluslararası” <code>C4</code>, <code>F♯5</code>, <code>B2</code>; “Alman Sistemi” <code>c'</code>, <code>fis''</code>, <code>H</code> gösterir.</div>
        <div><strong>Klavye &amp; DAW’larda dikkat:</strong> bazı programlar ve çalgılar (ör. Ableton Live veya Yamaha klavyeler) orta do’yu <code>C4</code> yerine <code>C3</code> olarak adlandırır. MIDI numarası her zaman nettir: orta do daima 60 numaralı notadır.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. 3 ana anahtar (ve özel anahtarlar)</span>
        <span class="k-ratio-chip">Sol • Fa • Do (3. çizgi)</span>
      </div>
      <h4>Aynı klavyeye üç farklı bakış</h4>
      <p>
        Turuncuyla vurgulanan çizgi her anahtarın tam <strong>dayanak noktasını</strong> gösterir. Komşu tüm notaları bir anda çıkarmak için o tek referansı aklında tut.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>Sol anahtarı (G)</h5>
          <p>Ortadaki kıvrımı <strong>2. çizgiyi = Sol4 (G4)</strong> sarar. Şan (soprano/alto), keman, flüt, trompet, gitar ve piyanonun sağ eli için standarttır.</p>
          <p><strong>Referanslar (alttan üste):</strong> çizgiler <em>Mi – Sol – Si – Re – Fa</em>; aralıklar <em>Fa – La – Do – Mi</em>.</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Sol4 (G4) dayanağını dinle</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>Fa anahtarı (F)</h5>
          <p>İki noktası <strong>4. çizgiyi = Fa3 (F3)</strong> çerçeveler. Piyanonun sol eli, çello, kontrbas, bas gitar, trombon ve pes sesler için vazgeçilmezdir.</p>
          <p><strong>Referanslar (alttan üste):</strong> çizgiler <em>Sol – Si – Re – Fa – La</em>; aralıklar <em>La – Do – Mi – Sol</em>.</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Fa3 (F3) dayanağını dinle</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Alto / Do anahtarı (3. çizgi)</h5>
          <p>Tam merkezi <strong>3. (orta) çizgiyi = orta Do (C4)</strong> işaret eder. Orkestrada viyolanın ve pek çok çoksesli partisyonun doğal anahtarıdır.</p>
          <p><strong>Simetri ipucu:</strong> Ortadaki <code>C4</code>'ün üstüne <em>Mi</em> (4.) ve <em>Sol</em> (5.), hemen altına ise <em>La</em> (2.) ve <em>Fa</em> (1.) yerleşir.</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Do4 (C4) dayanağını dinle</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>Aynı orta Do (C4) üç anahtarı birbirine bağlar:</strong> <strong>Sol anahtarında</strong> <em>alttaki</em> 1. ek çizgide; <strong>Alto anahtarında</strong> tam <em>ortada (3. çizgi)</em>; <strong>Fa anahtarında</strong> ise <em>üstteki</em> 1. ek çizgide durur.</div>
        <div><strong>Özel anahtarlar (önizleme):</strong> <strong>Tenor anahtarı (4. çizgi Do)</strong> çello, fagot veya trombonun tiz pasajları için orta Do'yu 4. çizgiye koyar; oktavlı anahtarlar (altında veya üstünde küçük 8 olan sol anahtarı) ise gitar veya pikoloda ek çizgi kalabalığını önler.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. 3 ek çizgiye kadar</span>
        <span class="k-ratio-chip">±3 ek çizgi</span>
      </div>
      <h4>Çizgi çizgi saymadan üstte ve altta okumak</h4>
      <p>
        Melodi 5 çizginin dışına taştığında <strong>ek çizgi</strong> denen kısa çizgiler dizeği yerel olarak uzatır. Burada <strong>altta ve üstte 3 ek çizgiye kadar</strong> — orkestra ve piyano partisyonlarının gerçek aralığında — çalışırsın.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>Sol anahtarı: ±3 ek çizgi</h5>
          <p>Solda: altta 3., 2. ve 1. ek çizgi (<code>F3 – A3 – C4</code>); ortada: <code>B4</code>; sağda: üstte 1., 2. ve 3. ek çizgi (<code>A5 – C6 – E6</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>Fa anahtarı: derin pesler &amp; melodik tiz bölge</h5>
          <p>Aşağıda: 3 ek çizgi <code>A1</code>'e kadar iner; yukarıda: orta Do (<code>C4</code>), <code>E4</code> ve <code>G4</code>'e doğru açılır.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Dizek dışında 2 dayanak noktası ezberle:</strong> 1. ve 2. ek çizgiyi sabitle (ör. Sol anahtarının altında <code>C4</code> ve <code>A3</code>, üstünde <code>A5</code> ve <code>C6</code>); böylece komşu her dereceyi anında tanırsın.</li>
        <li><strong>Üçlü atlayışlarını fark et:</strong> Bir ek çizgiden doğrudan bir sonrakine geçmek her zaman bir <strong>üçlü</strong> atlar (üst üste dizili akorlarla aynı ilke).</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Değiştiriciler &amp; adlandırma sistemleri</span>
        <span class="k-ratio-chip">♯ • ♭ • B vs H</span>
      </div>
      <h4>Siyah tuşlar, anarmoni &amp; Almanca farkı</h4>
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
            <li><strong>Diyez (<code>♯</code>):</strong> Notayı <strong>1 yarım ton</strong> yükseltir (sağdaki tuş). <code>F</code> → <code>F♯</code> olur.</li>
            <li><strong>Bemol (<code>♭</code>):</strong> Notayı <strong>1 yarım ton</strong> alçaltır (soldaki tuş). <code>G</code> → <code>G♭</code> olur.</li>
            <li><strong>Anarmoni:</strong> Klavyede <code>F♯</code> ve <code>G♭</code> birebir aynı siyah tuştur: yalnızca armonik işleve göre yazılış değişir.</li>
            <li><strong>Almanca gösterime dikkat:</strong> Almanca notasyonda beyaz <em>Si (B)</em> tuşu <strong>H</strong>, <em>Si♭ (B♭)</em> ise <strong>B</strong> olarak yazılır! <em>Uygulama Ayarları</em>'ndan sistemler arasında rahatça geçiş yapabilirsin.</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Donanımlar &amp; deşifre okuma</span>
        <span class="k-ratio-chip">Donanım ♯/♭ + ♮</span>
      </div>
      <h4>Değiştiriciler tüm dizek boyunca geçerli olduğunda</h4>
      <p>
        Her notanın önüne tekrar tekrar <code>♯</code> veya <code>♭</code> yazmak yerine, <strong>anahtarın hemen yanına</strong> konan donanım bir natürel (<code>♮</code>) işareti çıkana kadar o dereceleri <strong>tüm oktavlarda</strong> otomatik olarak değiştirir.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Diyezli tonlar (sıra: Fa – Do – Sol – Re – La – Mi)</h5>
          <p><strong>Re majörde (2♯)</strong> her <code>Fa</code> → <code>Fa♯</code> ve her <code>Do</code> → <code>Do♯</code> olur; yalnızca 3. notanın önündeki natürel (<code>♮</code>) doğal Fa'yı geri getirir.</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>Bemollü tonlar (sıra: Si – Mi – La – Re – Sol – Do)</h5>
          <p><strong>Mi♭ majörde (3♭)</strong> <code>Si♭</code>, <code>Mi♭</code> ve <code>La♭</code> olası bir natürele (<code>♮</code>) kadar baştan itibaren tüm dizeği yönetir.</p>
        </div>
      </div>
    </article>
  `;
}
function renderPhysicsReferenceHTML_TR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Ses nasıl doğar?</span>
        <span class="k-ratio-chip">yaklaşık 343 m/s</span>
      </div>
      <h4>Titreşen havadan sinüs eğrisine</h4>
      <p>
        Bir gitar teline dokun ya da bir nota mırıldan: bir şey çok hızlı biçimde ileri geri titreşir. Bu titreme yakındaki hava moleküllerini iter ve saniyede yaklaşık <strong>343 metre</strong> (saatte 1200 km'nin üzerinde!) hızla bir basınç dalgası gönderir. Kulağına ulaştığında kulak zarın aynı ritimde titreşir ve beynin bunu müziğe çevirir.
      </p>
      <p>
        Hiç sarsılmadan ileri geri sallanan bir salıncak hayal et: bu düzenli hareketi zaman içinde çizersen bir <strong>sinüs dalgası</strong> elde edersin. Sesin en temel yapı taşıdır: <strong>çevresinde başka hiçbir şey olmayan saf bir tek frekans</strong>. Gerçek çalgılar ise aynı anda birden fazla titreşimi karıştırdığı için çok daha girintili çıkıntılı dalgalar çizer.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Saf sinüs dalgası (1 frekans)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Keskin köşesiz, yuvarlak S eğrisi: bir diyapazon ya da yumuşak bir ıslık gibi pürüzsüz ve nötr duyulur.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Gerçek ses (kök ses + doğuşkanlar)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Birden çok sinüs dalgası üst üste eklenir. O tepeler ve çukurlar her çalgıya kendi kişiliğini verir.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Hertz (Hz) = hız</strong>
          <span><code>65 Hz</code> (pes <code>Do2</code>) saniyede 65 kez titreşir: odada <strong>5,24 metre</strong> uzunluğunda bir dalga! <code>440 Hz</code> (<code>La4</code>) ise yalnızca <strong>78 cm</strong>'dir.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Oktav = iki kat hız</strong>
          <span>Kulağın oranlarla düşünür: <code>220 → 440 Hz</code> (+220 Hz) ve <code>440 → 880 Hz</code> (+440 Hz) atlayışları birebir aynı hissi verir: 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Genlik = ses şiddeti</strong>
          <span>Hareketin genişliği (desibel, dB cinsinden) sesi daha yüksek ya da daha alçak yapar, ama notanın perdesini asla değiştirmez.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Dalga biçimi = tını</strong>
          <span>Pürüzsüz dalga = flüt gibi yumuşak ses. Testere dişli dalga = trompet ya da distorsiyonlu gitar gibi keskin ses.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>Dene: Do4 (261,6 Hz) üzerinde oktav atlayışları &amp; dalga biçimleri:</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Saf sinüs</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Üçgen (daha yumuşak)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Testere dişi (keskin)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Frekans spektrumu</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>Sesin parmak izi: Bir notanın içinde neler saklı?</h4>
      <p>
        Bir piyano ile bir gitar birebir aynı <code>Do4</code> notasını çaldığında, temel frekansları aynı olmasına rağmen ikisini anında ayırt edersin! Sır <strong>frekans spektrumunda</strong> yatar: her gerçek ses aslında birlikte tınlayan bir sinüs dalgaları ekibidir.
      </p>
      <p>
        Bir spektrum (EQ analizörü gibi), röntgen misali hangi frekansların ne kadar yüksek çaldığını gösterir: en solda kök ses (<code>1×</code>), sağa doğru ise daha hızlı doğuşkanları (<code>2×</code>'ten <code>10×</code>'a kadar) yer alır. Tarifini görmek ve duymak için bir ses seç:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Saf sinüs:</strong> 1× üzerinde tek bir çubuk, sıfır doğuşkan. Rengini değiştiren tiz frekanslar olmadan çok pürüzsüz, neredeyse nötr bir ses.">▶ Sinüs (Do4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Piyano (örnek):</strong> Güçlü kök ses ve yukarı doğru yumuşakça sönen dolgun ilk doğuşkanlar: o sıcak yuvarlaklık buradan gelir.">▶ Piyano (Do4 örneği)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Gitar (örnek):</strong> Çekilen tel spektrumun orta ve üst-orta bölgesine çok daha fazla enerji yükler: atağa keskinlik ve parlaklık veren budur.">▶ Gitar (Do4 örneği)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Yaylılar (örnek):</strong> Yay tiz doğuşkanları da (6×–10×) kesintisiz besler ve mikste kolayca öne çıkan o ipeksi dokuyu kazandırır.">▶ Yaylılar (Do4 örneği)</button>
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
          <strong>Saf sinüs:</strong> 1× üzerinde tek bir çubuk, sıfır doğuşkan. Rengini değiştiren tiz frekanslar olmadan çok pürüzsüz, neredeyse nötr bir ses.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Sub-bas &amp; bas (20 – 250 Hz)</strong>
          <span>Kick, bas gitar, temel yapı. Çoğu zaman ayırt etmeden önce göğsünde hissettiğin kadar uzun dalgalar.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Orta &amp; gövde (250 Hz – 2 kHz)</strong>
          <span>Vokal, piyano gövdesi, gitar akorları. Burada fazla enerji birikirse ses hemen «boğuk» duyulur.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Varlık &amp; atak (2 – 6 kHz)</strong>
          <span>Ünsüzler («T», «K»), pena vuruşu ve netlik. Kulağın en hassas olduğu bölge.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Hava &amp; parlaklık (6 – 20 kHz)</strong>
          <span>Zillerin ışıltısı, ince nefes dokusu ve insan işitme sınırına kadar uzanan ipeksi ayrıntılar.</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Etkileşimli dalga laboratuvarı</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Duraklat</button>
      </div>
      <h4>İki dalganın nasıl kaynaştığını canlı izle</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        Kesikli çizgiler <strong>kök sesin (yeşil) 1 tam döngüsünü</strong> işaretler. Altında <strong>2. nota (turuncu)</strong> titreşir; en alttaki 3. iz ise kulak zarına gerçekten ulaşan <strong>bileşik dalgayı</strong> gösterir.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_TR["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Oktav (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">Beşli (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">Dörtlü (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">Büyük 3'lü (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">Küçük 3'lü (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">Büyük 6'lı (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Triton (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">Küçük 2'li (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Doğanın gizli dizisi</span>
        <span class="k-ratio-chip">Kök sesin 1× – 12× katı</span>
      </div>
      <h4>Duran dalgalar &amp; doğuşkanlar serisi (1.–12.)</h4>
      <p>
        İki ucundan sabitlenmiş bir teli çek: uçlar sabit kaldığı için tel hem bir bütün olarak titreşir HEM DE aynı anda yarıya (2× hızlı), üçte bire (3×), dörtte bire (4×) bölünür… Tek bir nota doğası gereği gizli bir doğuşkanlar dizisini içinde taşır!
      </p>
      <p>
        Kutucuklara dokun! Morla işaretli <strong>7</strong> ve <strong>11</strong> («Alp kornosu Fa'sı») iki piyano tuşunun <em>arasına</em> düşer: saf doğal doğuşkanlar.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_TR.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">Doğ. #${ot.num}</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Majörün neden bu kadar doğal duyulduğu:</strong> <strong>4 : 5 : 6</strong> doğuşkanları tabana çok yakın bir yerde hemen parlak bir majör üçlü akor oluşturur. Saf minör akor ise çok daha yukarıda, <strong>10 : 12 : 15</strong> civarında gizlenir!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_TR.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Tüm seri (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Majör akor (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Minör akor (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Akustik vurular</span>
        <span class="k-ratio-chip">Hz farkı = vuru/sn</span>
      </div>
      <h4>Dalgalar «attığında»: kulaktan akort etmek</h4>
      <p>
        Neredeyse ünison iki teli birlikte çal: tepeleri bir anlığına toplanır (iki kat genlik, yani daha güçlü), sonra birbirini söndürür (kısa bir çöküş). Bu gidip gelmeye («va-va-va») <strong>vuru (beat)</strong> denir. Saniyedeki atım sayısı tam olarak <strong>hertz farkını</strong> verir: teller kusursuz akortlandığında o titreme tamamen kaybolur!
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · sabit)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2 vuru/sn)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · parıltı)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · sürtünme)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Akort &amp; piyano uzlaşması</span>
        <span class="k-ratio-chip">+23,5 sent fark</span>
      </div>
      <h4>Dünyadaki hiçbir piyano neden «%100 saf» akortlu değildir?</h4>
      <p>
        Matematiğin ilginç bir şakası: 12 saf beşliyi (3:2) art arda üst üste koyduğunda 7 tam oktavı yaklaşık <strong>23,5 sent</strong> aşarsın! Bir akortçu piyanoyu Do majörde kusursuz saf akortlasaydı, Fa♯ majör gibi uzak tonlar korkunç derecede bozuk tınlardı.
      </p>
      <p>
        Modern müziğin çözümü <strong>eşit tampere sistemdir</strong>: oktav birbirine kesinlikle eşit 12 küçük adıma bölünür. Her parça 12 tonun tamamında çalışır; bunun bedeli ise piyanoda büyük üçlünün (Do–Mi) yaklaşık <strong>14 sent</strong> daha tiz olmasıdır. Saf entonasyonu gerçek piyano örnekleriyle karşılaştır:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Saf entonasyon (5:4)</h5>
          <p>Sıfır vuru: pürüzsüz kaynaşma, ama tüm tonlarda kullanılamaz:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ Saf üçlü (5:4 · pürüzsüz)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Saf Do majör üçlü akor</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Piyano / eşit tampere (+14 ct)</h5>
          <p>Gerçek stüdyo piyano örnekleri: hafif dalgalı parıltı, 12 tonun hepsinde çalınabilir:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ Piyano üçlüsü (Do4 + Mi4 örneği)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ Piyano Do majör (örnek)</button>
        </div>
      </div>
    </article>
  `;
}
function renderRhythmInstrumentsHTML_TR(filterCat = "all") {
  const ensembleCard = `
    <div class="article-highlight-box" style="margin-bottom:0.2rem;">
      <h4>Vurmalılar aynı groove'u nasıl paylaşır (frekans dağılımı):</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-dark); line-height:1.4;">
        Groove'u berrak tutmak için her çalgı kendi ses bandında yer alır: en altta <strong>bas davul</strong>, ortada patlayan <strong>trampet</strong>, en üstte parlayan <strong>hi-hat &amp; shaker</strong>.
      </p>
      <div class="k-btn-row" style="margin-top:0.35rem;">
        <button class="btn-tool" data-play-rhythm="band-groove">▶ Toplu groove (kick + snare + hi-hat + shaker)</button>
      </div>
    </div>
  `;

  const items = RHYTHM_INSTRUMENTS_DATA_TR.filter(item => filterCat === "all" || item.category === filterCat);
  return (filterCat === "all" ? ensembleCard : "") + items.map(item => `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag ${item.tagClass}">${item.tag}</span>
        <span class="k-ratio-chip">${item.role.split("(")[0].trim()}</span>
      </div>
      <h4>${item.name}</h4>
      <p><strong>İşlev:</strong> ${item.role}</p>
      <p>${item.desc}</p>
      ${item.rhythmKey ? `
        <div class="k-btn-row">
          <button class="btn-tool" data-play-rhythm="${item.rhythmKey}">▶ ${item.btnLabel}</button>
        </div>
      ` : ""}
    </article>
  `).join("");
}
function renderRhythmReferenceHTML_TR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Nabız &amp; ölçüler</span>
        <span class="k-ratio-chip">Ölçü birimi</span>
      </div>
      <h4>Her parçayı zamanda yapılandıran şey</h4>
      <p>
        Neredeyse tüm müzik, <strong>nabız (veya vuruş)</strong> adı verilen düzenli bir atım sayesinde nefes alır. Hızı <strong>BPM</strong> (<em>dakikadaki vuruş sayısı</em>) ile ölçülür. <strong>Ölçü</strong>, bu vuruşları düzenli döngüler halinde gruplar ve özellikle <strong>birinci vuruşta (güçlü zaman)</strong> belirgin biçimde hissedilir.
      </p>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>4/4 ölçü (dört dörtlük)</strong>
          <span>Her ölçüde dört dörtlük nota (<strong>1</strong>–2–3–4). Pop, rock, hip-hop ve funk müziğin neredeyse tamamının omurgası.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>3/4 ölçü (vals)</strong>
          <span>Her ölçüde üç dörtlük nota (<strong>1</strong>–2–3). Dairesel bir salınım (<em>Mavi Tuna</em>, <em>İyi ki Doğdun</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>6/8 ölçü (bileşik ikili)</strong>
          <span>İki büyük üçlü vuruş halinde gruplanmış altı sekizlik (<strong>1</strong>-2-3-<strong>4</strong>-5-6): baladların o dalgalı akışı (<em>Nothing Else Matters</em>).</span>
        </div>
        <div class="physics-fact-chip">
          <strong>5/4 ölçü (aksak ölçü)</strong>
          <span>Dave Brubeck'in <em>Take Five</em>'ı veya <em>Mission: Impossible</em> temasıyla ünlenen asimetrik 3 + 2 (veya 2 + 3) gruplaması.</span>
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="meter-4-4">▶ 4/4 standart</button>
        <button class="btn-tool" data-play-rhythm="meter-3-4">▶ 3/4 vals</button>
        <button class="btn-tool" data-play-rhythm="meter-6-8">▶ 6/8 bileşik</button>
        <button class="btn-tool" data-play-rhythm="meter-5-4">▶ 5/4 aksak (3+2)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. Nota değerleri &amp; alt bölümler</span>
        <span class="k-ratio-chip">1 · 2 · 3 · 4</span>
      </div>
      <h4>Her vuruş nasıl bölünür?</h4>
      <p>
        Bas davul ana nabzı sabitlerken müzisyenler her vuruşu daha ince parçalara (<strong>alt bölümlere</strong>) böler. Bir notanın yanına <strong>uzatma noktası</strong> koymak süresini yarısı kadar uzatır ve o tipik «uzun-kısa» ivmesini doğurur.
      </p>
      <ul class="k-physics-list">
        <li><strong>Birlik &amp; ikilik notalar:</strong> Sırasıyla 4 vuruş veya 2 vuruş süren uzun notalar.</li>
        <li><strong>Dörtlük notalar:</strong> Tam olarak her ana vuruşta bir darbe (<em>1 – 2 – 3 – 4</em>).</li>
        <li><strong>Sekizlik notalar:</strong> Vuruş başına iki eşit darbe (<em>1-ve – 2-ve</em>).</li>
        <li><strong>Üçlemeler (triole):</strong> Tek bir vuruş içine sığan üç düzenli nota (<em>An-ka-ra</em> / <em>1-2-3 – 2-2-3</em>).</li>
        <li><strong>Onaltılık notalar:</strong> Vuruş başına dört sıkı darbe (<em>Ge-li-bo-lu</em>): funk groove'larının ve trap hi-hat'lerinin motoru.</li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="sub-quarter">▶ Dörtlük (1×)</button>
        <button class="btn-tool" data-play-rhythm="sub-eighth">▶ Sekizlik (2×)</button>
        <button class="btn-tool" data-play-rhythm="sub-triplet">▶ Üçleme (3×)</button>
        <button class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Onaltılık (4×)</button>
      </div>
    </article>

    <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Ritim Çarkı</span>
        <span class="k-ratio-chip">9 kalıp · 1 vuruş</span>
      </div>
      <h4>Tüm alt bölümleri aynı sabit nabız üzerinde duy</h4>
      <p>
        Ortadaki dörtlük nota sabit nabzı tutar. Bir sonraki vuruşta kesintisiz geçmek için dıştaki herhangi bir kalıba dokun – ya da saat yönünde <strong>Oto Tur</strong>u aç.
      </p>
      <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Groove, backbeat &amp; swing</span>
        <span class="k-ratio-chip">Güçlü vs. zayıf zaman</span>
      </div>
      <h4>Aynı 4/4 ölçü neden bambaşka bir ruha bürünür?</h4>
      <p>
        Bir ritmin yürüyüş marşı gibi mi yoksa farkında olmadan başını sallatacak gibi mi hissettireceği tamamen vurguların nereye düştüğüne bağlıdır:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach">
          <h5>Marş vs. backbeat (2 &amp; 4)</h5>
          <p><strong>1 &amp; 3</strong>. vuruşları vurgulamak bando yürüyüşü gibi duyulur. Trampeti <strong>2 &amp; 4</strong>. vuruşlara (<em>backbeat</em>) kaydır — anında pop, rock ve soul doğar!</p>
          <button class="btn-tool" data-play-rhythm="beat-march">▶ Marş (1 &amp; 3)</button>
          <button class="btn-tool" data-play-rhythm="beat-backbeat">▶ Backbeat (2 &amp; 4)</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Senkop &amp; swing / shuffle</h5>
          <p><strong>Senkop</strong>, vurguyu zayıf ara vuruşlara («ve») kaydırır. <strong>Swing</strong>'de ise sekizlikler düz 1:1 yerine üçleme hissiyle eşitsiz (yaklaşık 2:1) sıçrar.</p>
          <button class="btn-tool" data-play-rhythm="beat-syncopation">▶ Senkoplu groove</button>
          <button class="btn-tool" data-play-rhythm="beat-swing">▶ Swing hissi</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Poliritim &amp; referans şarkılar</span>
        <span class="k-ratio-chip">3'e karşı 2</span>
      </div>
      <h4>Aynı anda çalışan iki saat + unutulmaz referans parçalar</h4>
      <p>
        <strong>Poliritim</strong>, iki zıt ritmik ızgarayı aynı anda üst üste bindirir; en ünlüsü <strong>3'e karşı 2</strong>'dir (woodblock ölçüyü 3'e bölerken bas davul aynı sürede 2 düzenli vuruş yapar). Fizik &amp; Ses bölümünü hatırla: perdede bu aynı <code>3:2</code> oranı tam beşliyi üretir.
      </p>
      <div class="k-meta-box">
        <strong>Ölçüleri unutulmaz parçalarla eşleştir:</strong>
        <ul class="k-physics-list" style="margin-top:0.25rem;">
          <li><strong>4/4:</strong> «We Will Rock You» (Queen) • «Billie Jean» (Michael Jackson)</li>
          <li><strong>3/4:</strong> «Piano Man» (Billy Joel) • klasik Viyana valsi</li>
          <li><strong>6/8:</strong> «Nothing Else Matters» (Metallica) • «We Are the Champions» (Queen)</li>
          <li><strong>5/4:</strong> «Take Five» (Dave Brubeck) • «Mission: Impossible»</li>
        </ul>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-rhythm="poly-3-2">▶ «3'e karşı 2» poliritmini dinle</button>
      </div>
    </article>
  `;
}
function renderSingAndPlayReferenceHTML_TR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">1. Koordinasyon başta neden takılır?</span>
        <span class="k-ratio-chip">Otopilot &amp; odak</span>
      </div>
      <h4>Çalarken söylemek başlangıçta neden bu kadar zor gelir?</h4>
      <p>
        Aynı anda hem çalıp hem söylediğinde tamamen bağımsız iki sistem aynı zamanı paylaşır: <strong>ellerin</strong> (kas hafızası, akor basışları, ritim vuruşu) ve <strong>sesin</strong> (nefes, entonasyon, şarkı sözleri). Çalışma belleği aynı saniyede iki yeni şeyi birden büyüteç altında yönetemez.
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>En az bir tarafı otopilota al</strong>
          Ses ve eller birbirine dolandığı sürece beynin hâlâ ikisini de aktif olarak yönetiyordur. Çözüm: eşliği (veya vokal çizgisini) merdiven çıkmak gibi kendiliğinden akana kadar tekrarla.
        </div>
        <div class="physics-fact-item">
          <strong>Notalardan önce ritmi güvenceye al</strong>
          Takılmaların çoğu melodik değil, ritmiktir! Bir hece iki vuruş arasına düştüğünde, iki ritim netçe hizalanana kadar eller donup kalır.
        </div>
        <div class="physics-fact-item">
          <strong>Önce «La» veya «Du» ile mırıldan</strong>
          Sözleri hatırlamak devasa bir zihinsel enerji harcar. Melodiyi tek bir nötr heceyle mırıldanmak entonasyon ve groove için anında yer açar.
        </div>
        <div class="physics-fact-item">
          <strong>Tek bir ortak iç nabız</strong>
          Hafif bir ayak vuruşu veya metronom komuta etsin: ses elleri kovalamaz, eller de sesi beklemez; <em>ikisi birden</em> aynı vuruşa yanıt verir.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">2. 5 adımda yöntemli çalışma</span>
        <span class="k-ratio-chip">Adım adım yöntem</span>
      </div>
      <h4>Herhangi bir şarkı için kanıtlanmış 5 adımlık rutin</h4>
      <p>
        Sürekli 1. ölçüden başlayıp aynı yerde tökezlemek yerine, koordinasyonu kısaca beş somut adıma ayır:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Sohbet testi (elleri otomatikleştirmek):</strong> 20'ye kadar yüksek sesle sayarken ya da rahatça sohbet ederken çalabilene kadar eşliği 1–2 dakika döngüye al. Konuşurken eller duruyorsa kendine yalnızca çalgıyla 5 dakika daha ver.
        </li>
        <li>
          <strong>2. Sözleri ritimde okumak:</strong> Akorlarını çalarken <strong>sözleri normal konuşma sesinde kesinlikle tempoda oku</strong>. Melodiyi çıkarmak hangi hecelerin vuruşlara, hangilerinin vuruş aralarına düştüğünü anında gösterir.
        </li>
        <li>
          <strong>3. Fiziksel buluşma noktalarını işaretlemek:</strong> Net dayanaklar belirle: <em>«Başparmak “gece” kelimesinde bası vuruyor»</em> veya <em>«“özgür” kelimesi 2 ile 3 arasındaki yukarı vuruşa düşüyor»</em>. Beyin somut çapalara zahmetsizce kenetlenir!
        </li>
        <li>
          <strong>4. Akorları sadeleştir &amp; 1–2 ölçüyü döngüye al:</strong> Üzerinde özgürce söylerken kelimenin tam anlamıyla <strong>yalnızca 1. vuruşta tutulan tek bir akorla</strong> başla. Oturduğunda 3. vuruşu ekle, sonra tam ritmi geri getir — her zaman 1–2 ölçülük küçük döngülerle!
        </li>
        <li>
          <strong>5. Ağır çekim (%60) &amp; «hayalet şan»:</strong> Tempoyu neredeyse yarıya düşür. Zor girişlerde bir eşlik turu boyunca melodiyi sessizce dudaklarınla söyle ya da içinden duy, sonraki turda mırıldan, ardından güvenle söyle.
        </li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">3. Günlük bağımsızlık egzersizleri</span>
        <span class="k-ratio-chip">Hemen dene</span>
      </div>
      <h4>6 somut koordinasyon &amp; bağımsızlık alıştırması</h4>
      <p>
        Repertuvarından önce bunlardan bir ya da ikisiyle yapılan beş-sekiz dakika, zorla tekrar yapmaktan çok daha hızlı bağımsızlık kazandırır:
      </p>
      <ul class="k-physics-list">
        <li>
          <strong>Alıştırma 1 – Konuşma &amp; sayma testi:</strong> Kısa bir metni yüksek sesle okurken veya 20'den 1'e geri sayarken düzenli bir groove ile akıcı dört akorlu bir yürüyüş (<code>I – V – vi – IV</code>) çal. Kural: groove milim şaşmamalı.
        </li>
        <li>
          <strong>Alıştırma 2 – 1. vuruşta birlik akorlar:</strong> Her akoru 1. vuruşta yalnızca bir kez (birlik nota gibi tutarak) çal ve o açık tını üzerinde tüm kıtayı söyle. Cümlelemeyi, nefes yönetimini ve telaşsız akor geçişlerini geliştirir.
        </li>
        <li>
          <strong>Alıştırma 3 – Sabit beşli demi:</strong> Çalgında basit bir kök + beşli demi (<code>Do3 + Sol3</code>) tutarken üzerinde melodiler veya aralıklar söyle. Sol eli yormadan kulağı eğitir.
        </li>
        <li>
          <strong>Alıştırma 4 – Erken girişler &amp; «4-ve» tuzağı:</strong> Pop ve soul'da vokal çoğu zaman yarım vuruş <em>erken</em> (<code>4-ve</code> ara vuruşunda) girerken gitar veya piyano temizce 1. vuruşta değişir. Vokal tam «ve»de girerken düzenli dörtlükler vur.
        </li>
        <li>
          <strong>Alıştırma 5 – Hareketli bas vs. sabit tutulan vokal notası:</strong> Sesin ortak bir notayı (<code>Sol</code>) sabit tutarken basit bir bas çizgisi yürüt (ör. <code>Do – Fa – Sol – Do</code>), ya da tam tersi: sabit bir akor tutarken dizi söyle.
        </li>
        <li>
          <strong>Alıştırma 6 – Telefonla 20 saniyelik kontrol:</strong> Telefonla kısa bir döngü kaydet ve hemen dinle. Kendini dışarıdan duymak kaçırılan vuruşları ya da hızlanmaları anında ortaya çıkarır.
        </li>
      </ul>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Al. 1: Üzerinde konuşmalık groove</button>
        <button class="btn-tool" data-play-custom="sp-drone">▶ Al. 3: Dem sesi + melodi</button>
        <button class="btn-tool" data-play-custom="sp-syncopation">▶ Al. 4: Güçlü zaman vs. erken giriş</button>
        <button class="btn-tool" data-play-custom="sp-poly">▶ Al. 5: Hareketli bas, sabit nota</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Çalgıya özel ipuçları &amp; sık hatalar</span>
        <span class="k-ratio-chip">Gitar, piyano &amp; vokal</span>
      </div>
      <h4>Sana haftalar kazandıracak pratik öneriler</h4>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Gitar: sarkacı hiç durdurma</strong>
          Sağ ön kolun kesintisiz bir metronomdur (<em>aşağı – yukarı – aşağı – yukarı</em>). Vokal suslarında veya senkoplarda bile kolunu asla durdurma: tellere dokunmadan üzerinden boş geç.
        </div>
        <div class="physics-fact-item">
          <strong>Piyano: ritimleri tek tek ekle</strong>
          Yalnızca <em>1. vuruşta sol elde kök sesler + şan</em> ile başla. Sonra 1 ve 3'te sağ ele sakin akorlar ekle. Yoğun arpejler veya karşı ezgiler en sona kalır.
        </div>
        <div class="physics-fact-item">
          <strong>Rahat ses aralığına transpoze et</strong>
          Zorlayıcı tizlerde sıkışmak el koordinasyonunu anında bozar. Sesinin doğalca akması için bir <strong>kapo</strong> kullanmaktan veya ±2 yarım ton transpoze etmekten asla çekinme.
        </div>
        <div class="physics-fact-item">
          <strong>Nefesleri nota gibi planla</strong>
          Tökezlemeler neredeyse her zaman ölçü ortasında değil, iki cümle arasında olur! Çalgı sakince akarken nakarattan önce bilinçli olarak bir dörtlük nefes payı ayır.
        </div>
      </div>
      <p class="k-tip"><strong>Lauscher'dan ekstra ipucu:</strong> Lauscher'ın <strong>Solfej</strong> ve <strong>Melodiler</strong> modüllerinde aranan notayı tuşa basmadan <em>önce</em> yüksek sesle söylemeyi dene: böylece kulak, ses ve parmakları tek bir reflekste birleştirirsin.</p>
    </article>
  `;
}
function renderVocalsReferenceHTML_TR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">İnsan sesi</span>
        <span class="k-ratio-chip">İlk çalgı</span>
      </div>
      <h4>İnsan sesi nasıl ses üretir?</h4>
      <p>Sesin, üç eksiksiz akustik sistemi tek bir yaşayan çalgıda birleştirir. Bir gitar ya da flütten farklı olarak «rezonans kutusu» birkaç milisaniye içinde şekil değiştirerek perdeyi, gücü, doğuşkanları, ünlüleri ve ünsüzleri aynı anda yontar.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>1. Enerji kaynağı (nefes &amp; diyafram desteği)</strong>
          Nefes alırken <em>diyafram</em> aşağı inerek akciğerleri genişletir. Şarkı söylerken karın ve kaburga kasları gırtlağı hiç sıkmadan sabit bir <em>subglottik basınç</em> («nefes desteği») sağlar.
        </div>
        <div class="physics-fact-item">
          <strong>2. Titreştirici (gırtlak &amp; ses telleri)</strong>
          Gırtlakta iki esnek <em>ses kıvrımı (ses teli)</em> gerilidir. Hava akımı onları <em>Bernoulli etkisiyle</em> düzenli biçimde birbirine çekip ayırır (saniyede 100 ile 1000 kez) ve doğuşkanlarca zengin ham bir ses üretir.
        </div>
        <div class="physics-fact-item">
          <strong>3. Rezonatör (ses yolu &amp; formantlar)</strong>
          Boğaz, ağız ve burun boşlukları bu ham sesi süzer. Dil, çene, dudaklar ve yumuşak damağın hareketi <em>formant</em> denen rezonans tepelerini kaydırır ve yuvarlak bir «U»yu parlak bir «İ»ye dönüştürür.
        </div>
        <div class="physics-fact-item">
          <strong>4. Şarkıcı formantı (~3000 Hz)</strong>
          Alt yutağı genişleten opera sanatçıları enerjiyi 2,8–3,2 kHz civarında — tam da orkestra spektrumunun boşluk bıraktığı yerde — yoğunlaştırır. Böylece mikrofonsuz tek bir ses 80 çalgının üstüne çıkabilir!
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">▶ Koro akorunu dinle</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">Register'lar &amp; teknikler</span>
        <span class="k-ratio-chip">Ses renkleri</span>
      </div>
      <h4>Ses bölgeleri (register) &amp; şan teknikleri</h4>
      <p>Hangi gırtlak kaslarının devreye girdiğine ve ses tellerinin tüm kalınlığıyla mı yoksa yalnızca ince kenarlarıyla mı titreştiğine bağlı olarak sesin karakteri kökten değişir:</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Göğüs sesi (modal register, M1)</strong>
          Ses tellerinin tüm kas kütlesi birlikte titreşir. Sıcak, sağlam ve dolgun bir tını sunar: doğal konuşma sesimiz ile pes ve orta bölgedeki güç temelidir.
        </div>
        <div class="physics-fact-item">
          <strong>Kafa sesi &amp; falsetto (M2)</strong>
          Ses telleri uzayıp incelir ve yalnızca dış kenarından titreşir. Hafif, flütümsü ve ferah bir renk verir (homojen lirik kafa sesi veya buğulu <em>falsetto</em>).
        </div>
        <div class="physics-fact-item">
          <strong>Karışık ses (Mix voice)</strong>
          Register geçişi (<em>passaggio</em>) boyunca akıcı bir köprü kurar. Hassas kas dengesi, ani kırılmalar olmadan pesten tize kesintisiz bir tını sağlar.
        </div>
        <div class="physics-fact-item">
          <strong>Belting (pop, müzikal, gospel)</strong>
          Sağlam nefes desteği ve açık ünlülerle göğüs sesinin dolgunluğunu tizlere taşır: kadınlarda genellikle Re5–Fa5, erkeklerde La4–Do5 civarına kadar doğrudan ve güçlü bir sahne varlığı.
        </div>
        <div class="physics-fact-item">
          <strong>Vibrato</strong>
          5–7 Hz civarında doğal, esnek ve düzenli bir perde-şiddet salınımı. Uzun notalara sıcaklık katar ve solo sesin koro üzerinde parlamasına yardımcı olur.
        </div>
        <div class="physics-fact-item">
          <strong>Scat &amp; doğuşkan (höömey) şarkıcılığı</strong>
          Cazda <em>scat</em>, ritmik hecelerle («shoo-be-doo») üflemeli sololarını taklit eder. <em>Doğuşkan şarkıcılığında</em> ise dilin hassas konumu bir dem sesi üzerinde dar bir doğuşkanı öne çıkarır — aynı anda iki nota duyulur!
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">Koro yazımı (SATB)</span>
        <span class="k-ratio-chip">Partiler &amp; ses aralıkları</span>
      </div>
      <h4>Koronun kalbinde: SATB partileri &amp; ses aralıkları</h4>
      <p>Dünyadaki karma korolar, tizden pese dört büyük ses grubuna göre adlandırılan <strong>SATB</strong> düzenini izler. Büyük senfonik korolar çoğu zaman her partiyi I ve II olarak ikiye bölüp sekiz sesli <em>SSAATTBB</em> yapısını kurar.</p>

      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Soprano (S) • Tipik aralık Do4–Do6 (C4–C6)</strong>
          En tiz kadın veya çocuk sesi. Genellikle ana melodiyi, üst armonileri ve kristal parlaklığı taşır.
        </div>
        <div class="physics-fact-item">
          <strong>Alto / Kontralto (A) • Tipik aralık Fa3–Mi5 (F3–E5)</strong>
          Pes kadın sesi (veya kontrtenor). Melodinin hemen altında armoninin iç sıcaklığını (üçlüler, yedililer, ifadeli gecikmeler) besler.
        </div>
        <div class="physics-fact-item">
          <strong>Tenor (T) • Tipik aralık Do3–La4 (C3–A4)</strong>
          Tiz erkek sesi (çoğunlukla bir oktav pes duyulan oktavlı Sol anahtarında yazılır!). Lirik karşı ezgiler veya parlak tizlerle üst ve alt yarıyı bağlar.
        </div>
        <div class="physics-fact-item">
          <strong>Bas (B) • Tipik aralık Mi2–Mi4 (E2–E4)</strong>
          En pes erkek partisi ve koronun akustik temeli. Baslar kök sesi sabitler: onlar kusursuz entonasyonda olduğunda tüm akor bir anda yerine oturur.
        </div>
        <div class="physics-fact-item">
          <strong>Mezzosoprano, bariton &amp; kontrtenor</strong>
          Üç temel ara ses: <em>mezzosoprano</em> (La3–La5, soprano ile alto arasında zengin köprü), <em>bariton</em> (Sol2–Sol4, en yaygın erkek ses aralığı) ve <em>kontrtenor</em> (eğitimli kafa sesiyle alto aralığında söyleyen erkek sesi).
        </div>
        <div class="physics-fact-item">
          <strong>Diğer vokal toplulukları</strong>
          <em>Kadın koroları (SSAA)</em> ve <em>erkek koroları (TTBB / barbershop)</em> doğuşkanları parlatmak için akorları sıkı tutar. Modern <em>a cappella</em> grupları ise bateri yerine beatbox ekler.
        </div>
      </div>

      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G4,B4,D5,G5" data-dur="0.95" data-step="320">▶ Soprano aralığı</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="G3,Bb3,D4,F4" data-dur="0.95" data-step="320">▶ Alto aralığı</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,E3,G3,B3" data-dur="0.95" data-step="320">▶ Tenor aralığı</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="E2,G2,B2,E3" data-dur="1.05" data-step="340">▶ Bas temeli</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">Entonasyon &amp; dinleme</span>
        <span class="k-ratio-chip">Saf entonasyon</span>
      </div>
      <h4>Bir a cappella koro neden bazen piyanodan daha saf tınlar?</h4>
      <p>Piyanolar <strong>12 eşit tampere</strong> sistemle akortlanır: 12 tonun hepsi çalınabilsin diye büyük üçlüleri yaklaşık 14 sent daha tizdir. Şarkıcılar ise sabit tuşlara ya da çekiçlere bağlı değildir.</p>
      <p>Eşliksiz söylediklerinde iyi koristler aralıklarını içgüdüsel olarak <strong>saf entonasyonun temiz oranlarına</strong> (2:1 oktav, 3:2 beşli, 5:4 büyük üçlü) göre ayarlar. Büyük üçlü hiç vuru olmadan yerine oturduğu anda ortak doğuşkanlar birbirini güçlendirir ve tüm akor şaşırtıcı bir ışıltıyla açılır (ünlü «barbershop ring» etkisi).</p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">▶ Ses ses üst üste ekle (bas → sop.)</button>
        <button class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="2.4" data-step="0">▶ Tam SATB koro akoru</button>
        <button class="btn-tool" data-open-warmup="true">▶ 5 dakikalık ses ısıtmayı aç</button>
      </div>
    </article>
  `;
}
const INTERVAL_ENCYCLOPEDIA_TR = [{"key":"P1","symbol":"P1","name":"Tam birli (Ünison)","semitones":0,"ratio":"1 : 1","ratioExplain":"1 : 1 oranı, iki sesin tam olarak aynı hızda titreştiği anlamına gelir. 1. ses bir döngüyü tamamlarken 2. ses de tam bir döngüyü tamamlar: ikisi birebir aynı perdedir.","category":"pure","mood":"Tam kaynaşma, dinginlik, özdeşlik","physics":"İki ses tam olarak aynı frekansı paylaşır (ör. 261,6 Hz ve 261,6 Hz). Ses dalgaları kusursuz bir ünison içinde üst üste biner.","songsAsc":"«One Note Samba» (tek nota üzerinde giden kıta melodisi), «Thank You for the Music» (ABBA, ilk iki hece)","songsDesc":"Ritmik bir motifte tekrarlanan herhangi bir nota (ör. Lady Gaga – «Poker Face» girişi)"},{"key":"m2","symbol":"m2","name":"Küçük ikili","semitones":1,"ratio":"16 : 15","ratioExplain":"16 : 15 oranı, tiz sesin pes sesten çok az daha hızlı titreştiğini gösterir. İki dalganın tepeleri ancak her 16 döngüde bir (pes seste 15) çakışır; bu da iki ses arasında belirgin bir vuru (dalgalanma) oluşturur.","category":"tension","mood":"Sinsi, gergin, gizemli, itici güç (yeden ses!)","physics":"Dalgaların yeniden hizalanması 16 döngü sürer. İki perde iç kulakta birbirine çok yakın düştüğünden belirgin bir akustik sertlik hissedilir.","songsAsc":"«Jaws» film müziği teması, «Pembe Panter» (kromatik adım), «Für Elise» (Mi–Re♯–Mi)","songsDesc":"«Für Elise» (Beethoven, ilk iki nota Mi → Re♯), «Joy to the World» (ilk inici adım)"},{"key":"M2","symbol":"M2","name":"Büyük ikili","semitones":2,"ratio":"9 : 8","ratioExplain":"9 : 8 oranı, pes sesin 8 titreşiminin tiz sesin 9 titreşimine denk gelmesi demektir. Birbirine bağlı kalacak kadar yakın, ama net bir melodik adım oluşturacak kadar da ayrıktır.","category":"major","mood":"Doğal adım, anlatıcı, açık, melodi başlangıcı","physics":"9:8 oranı, iki tam beşliyi üst üste koyup bir oktav inerek doğal olarak elde edilir. Evden dışarı atılan ilk adım gibi tınlar.","songsAsc":"«Frère Jacques» / «Ali Baba'nın Çiftliği» başı (Do → Re), «İyi ki Doğdun» (Happy Birthday), «Silent Night»","songsDesc":"«Yesterday» (The Beatles, «Yes-ter-day»), «Mary Had a Little Lamb»"},{"key":"m3","symbol":"m3","name":"Küçük üçlü","semitones":3,"ratio":"6 : 5","ratioExplain":"6 : 5 oranı, pes ses 5 kez titreşirken tiz sesin 6 kez titreştiğini gösterir. Sıcak, yumuşak ve derin bir ifade taşıyan dengeli, kararlı bir orandır.","category":"minor","mood":"Samimi, sıcak, melankolik, içe dönük ve duygusal","physics":"6:5 oranı oldukça yumuşak (uyumlu) kalır ama büyük üçlüye göre daha dardır: her minör akorun duygusal kalbidir.","songsAsc":"«Seven Nation Army» (The White Stripes, riff'in ilk atlayışı), «Greensleeves», «Smoke on the Water» (ilk adım)","songsDesc":"«Hey Jude» (The Beatles, «Hey Jude»), guguk kuşu ötüşü, «So Long, Farewell»"},{"key":"M3","symbol":"M3","name":"Büyük üçlü","semitones":4,"ratio":"5 : 4","ratioExplain":"5 : 4 oranı, tiz sesin 5 döngüsünün kök sesin 4 döngüsüne tam olarak sığması demektir. 5 ve 4 küçük tam sayılar olduğu için iki ses parlak bir majör renkte kaynaşır.","category":"major","mood":"Parlak, içten, açık, özgüvenli (majör üçlü akorun kalbi)","physics":"5:4 oranı, herhangi bir insan sesinin veya çekilen telin doğuşkanlar (armonikler) serisinde çok erken (5. doğuşkan olarak) kendiliğinden ortaya çıkar.","songsAsc":"«When the Saints Go Marching In», «Morning Has Broken» (Cat Stevens), «Kumbaya»","songsDesc":"«Summertime» (Gershwin), «Swing Low, Sweet Chariot», Beethoven'ın 5. Senfonisinin açılış motifi"},{"key":"P4","symbol":"P4","name":"Tam dörtlü","semitones":5,"ratio":"4 : 3","ratioExplain":"4 : 3 oranı, pes ses 3 kez titreşirken tiz sesin 4 kez titreştiğini gösterir. Her 3 dalgada bir iki tepe yeniden kusursuz biçimde hizalanır!","category":"pure","mood":"Çağrı, görkemli, fanfar, geniş açık alan","physics":"Oktav içinde tam beşlinin çevrimi olan dörtlünün net bir 4:3 oranı vardır. Tek başına çok kararlıdır; bir bas sesinin üzerinde çoğu zaman üçlüye inmeyi ister.","songsAsc":"«La Marseillaise» («Al-lons en-FANTS»), «Düğün Marşı» (Wagner), «Harry Potter» teması (Hedwig)","songsDesc":"«Eine kleine Nachtmusik» (Mozart, ilk aralık), «Adeste Fideles»"},{"key":"TT","symbol":"TT","name":"Triton (Artık 4'lü / Eksik 5'li)","semitones":6,"ratio":"yaklaşık 45 : 32","ratioExplain":"45 : 32 oranı, iki dalganın ortak bir nokta bulmakta zorlandığını gösterir: ancak 32 ve 45 döngü sonra yeniden hizalanırlar. Kulak bu sürekli kesişmeyi elektrikli bir gerilim olarak algılar!","category":"tension","mood":"Askıda, gizemli, elektrikli, çözülmemiş","physics":"Piyanoda oktavı tam ortadan ikiye böler (6 yarım ton). Basit bir ortak katı olmadığı için kendine özgü bir armonik sürtünme yaratır: dominant (V7) akorunun iç motorudur.","songsAsc":"«The Simpsons» jeneriği («The Simp-sons»), «Maria» (West Side Story)","songsDesc":"«Black Sabbath» (açılış riff'i), «YYZ» (Rush)"},{"key":"P5","symbol":"P5","name":"Tam beşli","semitones":7,"ratio":"3 : 2","ratioExplain":"3 : 2 oranı, tiz sesin kök sesten tam bir buçuk kat (1,5×) daha hızlı titreştiğini gösterir. İki uzun dalga, üç kısa dalgayı hiç dalgalanma olmadan sarar: saf kararlılık!","category":"pure","mood":"Kahramanca, güçlü, sağlam, berrak (power chord'ların iskeleti)","physics":"Oktavdan hemen sonra 3:2, müzikteki en basit frekans oranıdır. Bu yüzden yoğun distorsiyonlu bir elektro gitarda bile beşliler tertemiz ve net duyulur.","songsAsc":"«Star Wars» ana teması, «Daha Dün Annemizin» / «Twinkle, Twinkle, Little Star», «Also sprach Zarathustra» (2001)","songsDesc":"«Taş Devri» (The Flintstones) jeneriği, «Game of Thrones» jeneriği (ilk inici atlayış)"},{"key":"m6","symbol":"m6","name":"Küçük altılı","semitones":8,"ratio":"8 : 5","ratioExplain":"8 : 5 oranı, kök sesin 5 döngüsünün tiz sesin 8 döngüsüne karşılık geldiğini gösterir. Hareket geniş, lirik ve tatlı bir nostaljiyle örtülü duyulur.","category":"minor","mood":"Nostaljik, dramatik, tatlı-acı, sinematik","physics":"Büyük üçlünün çevrimidir (8:5). Geniş bir melodik açılımı minörün yumuşaklığıyla birleştirir.","songsAsc":"«The Entertainer» (Scott Joplin, çıkış notasından sonra), «In My Life» (The Beatles, gitar girişi)","songsDesc":"«Love Story» film müziği (Where Do I Begin)"},{"key":"M6","symbol":"M6","name":"Büyük altılı","semitones":9,"ratio":"5 : 3","ratioExplain":"5 : 3 oranı, kök ses 3 kez titreşirken tiz sesin 5 kez titreştiğini gösterir. Bu küçük tam sayılar, bu geniş atlayışa sıcak ve çok şarkısal bir karakter kazandırır.","category":"major","mood":"Işıltılı, cömert, pastoral, kucaklayıcı","physics":"Küçük üçlüyle (çevrimi) yakından akraba olan 5:3 oranı akıcı, lirik ve söylemesi son derece doğaldır.","songsAsc":"«My Bonnie Lies Over the Ocean», «Jingle Bells» (kıta), NBC jenerik sesi","songsDesc":"«The Music of the Night» (Operadaki Hayalet), «Man in the Mirror» (Michael Jackson, «I'm gonna make a change»)"},{"key":"m7","symbol":"m7","name":"Küçük yedili","semitones":10,"ratio":"16 : 9","ratioExplain":"16 : 9 (veya doğal doğuşkanlar serisinde 7 : 4) oktavın iki katına (2:1) bir adım kala durur. Bu küçük fark blues, soul ve funk'a o rahat, çekici havasını verir.","category":"tension","mood":"Blues'vari, rahat, soul, yumuşakça aşağı çekilen","physics":"7. doğuşkan (7:4) olarak doğal biçimde ortaya çıkar. Sert duyulmak yerine katılığı yumuşatır ve dominant yedili akorları ileriye doğru iter.","songsAsc":"«The Winner Takes It All» (ABBA), «Somewhere» (West Side Story, «There's a place for us»), orijinal «Star Trek» teması","songsDesc":"«Watermelon Man» (Herbie Hancock)"},{"key":"M7","symbol":"M7","name":"Büyük yedili","semitones":11,"ratio":"15 : 8","ratioExplain":"15 : 8, 16 : 8'e (yani 2:1 oktava!) yalnızca bir yarım ton uzaklıktadır. İki ses oktavda tam birleşmeden birbirine sürtündüğü için aralık ince ve zarif bir gerilimle parıldar.","category":"tension","mood":"Düşsel ve kadifemsi (Maj7 akorunda) ya da keskin ve gergin (tek başına)","physics":"Oktavın bir yarım ton altındadır (15:8). Basa karşı çıplak çalındığında canlı bir sürtünme yaratır; ama majör üçlü akorla sarıldığında (Cmaj7) saf bir caz zarafetine dönüşür.","songsAsc":"«Take On Me» (a-ha, nakarat başı), «Don't Know Why» (Norah Jones), «Superman» teması (köprü)","songsDesc":"«I Love You» (Cole Porter)"},{"key":"P8","symbol":"P8","name":"Tam sekizli (Oktav)","semitones":12,"ratio":"2 : 1","ratioExplain":"2 : 1 oranı, tiz sesin pes sesten tam iki kat daha hızlı titreştiği (dalga boyunun yarıya indiği) anlamına gelir. Her uzun dalga iki kısa dalgayı tertemiz içine alır: neredeyse tek bir ses gibi kaynaşırlar!","category":"pure","mood":"Genişlik, berraklık, dolgunluk: aynı notanın bir üst katı","physics":"Frekansın tam iki katına çıkmasıdır (2:1). Erkekler «aynı» melodiyi kadınlarla ya da çocuklarla birlikte söylediğinde bunu kendiliğinden bir oktav arayla söylerler.","songsAsc":"«Somewhere Over the Rainbow» (Oz Büyücüsü), «Singin' in the Rain»","songsDesc":"«Willow Weep for Me»"},{"key":"m9","symbol":"m9","name":"Küçük dokuzlu","semitones":13,"ratio":"32 : 15","ratioExplain":"32 : 15 oranı, tiz sesin kök sesin iki katından biraz daha hızlı titreştiğini gösterir (oktav + küçük ikili). Bu gergin oran yoğun ve yakıcı bir armonik keskinlik yaratır.","category":"tension","mood":"Egzotik, dramatik, yüksek gerilimli (flamenko ve altere caz)","physics":"Bir oktav artı bir yarım ton. Oktav mesafesi küçük ikilinin yakın sertliğini bir miktar yumuşatır ama o keskin karakterini aynen korur.","songsAsc":"Cazda altere dominant akorları (V7♭9) ve flamenko gitar pasajları","songsDesc":"Film müziklerindeki dramatik vurgular"},{"key":"M9","symbol":"M9","name":"Büyük dokuzlu","semitones":14,"ratio":"9 : 4","ratioExplain":"9 : 4 oranı, kök ses 4 kez titreşirken tiz sesin 9 döngü tamamlaması (iki kattan fazla) demektir. Bu geniş açıklık ferah, parlak ve modern bir renk kazandırır.","category":"major","mood":"Ferah, modern, havada süzülen ve ipeksi (pop ve neo-soul)","physics":"Bir oktav artı bir büyük ikili (veya üst üste iki beşli: Do → Sol → Re). add9 ve maj9 akorlarına ışıltılı bir genişlik verir.","songsAsc":"«Every Breath You Take» (The Police: o ünlü gitar arpeji doğrudan 9'luya tırmanır!)","songsDesc":"Çağdaş pop ve R&B piyano akor dizilimleri (voicing)"}];
const CADENCE_ENCYCLOPEDIA_TR = [{"id":"authentic","category":"classic","name":"Klasik tam (otantik) kadans","formula":"I – IV – V – I","tag":"Temel & ev","tagClass":"tag-sage","bars":["I","IV","V","I"],"whyItWorks":"Dört ölçüde eksiksiz bir hikâye anlatır: **I (tonik)** evi kurar. **IV (subdominant)** kapıyı açıp keşfe çıkar. **V (dominant)** yeden sesi sayesinde en yüksek gerilimi oluşturur ve **I** her şeyi yeniden huzura kavuşturur.","songs":["«Twist and Shout» – The Beatles (I – IV – V)","«La Bamba» – Ritchie Valens","«Three Little Birds» – Bob Marley","Sayısız halk şarkısı ve zamansız klasik"]},{"id":"plagal-amen","category":"classic","name":"Plagal («Amin») kadansı","formula":"I – IV – I","tag":"Yumuşak & vakur","tagClass":"tag-sage","bars":["I","IV","I"],"whyItWorks":"Gergin dominantın (**V**) aksine **IV** akorunda toniği sertçe talep eden bir yeden ses bulunmaz. Bu yüzden **IV → I** vurmaz; ilahilerdeki ünlü «Amin» kapanışı gibi sıcak ve yumuşak bir biçimde yerine oturur.","songs":["«Hey Jude» – The Beatles (♭VII–IV–I üzerine uzun «Na-na-na» bitişi)","«Let It Be» – The Beatles (F–C ara geçişi)","Geleneksel gospel ve koro kapanışları («Amin»)"]},{"id":"half-cadence","category":"classic","name":"Yarım kadans (açık soru)","formula":"I – IV – ii – V","tag":"Askıda gerilim","tagClass":"tag-peach","bars":["I","IV","ii","V"],"whyItWorks":"Cümlenin ortasında **dominant (V)** üzerinde durmak müzikteki iki nokta üst üste gibidir: «dikkat, şimdi asıl kısım geliyor!». Kıta veya nakarat öncesi köprüde bu bekleyiş, **I** üzerinde patlayan nakaratı çok daha güçlü kılar.","songs":["Klasik sonat temaları (Mozart, Haydn)","Nakarat patlamadan hemen önceki neredeyse tüm pop köprüleri","«Neşeye Övgü» – Ludwig van Beethoven (ilk dizenin sonu)"]},{"id":"pachelbel","category":"classic","name":"Pachelbel yürüyüşü","formula":"I – V – vi – iii – IV – I – IV – V","tag":"Baroktan popa","tagClass":"tag-lilac","bars":["I","V","vi","iii","IV","I","IV","V"],"stepMs":1500,"chordDur":1.38,"whyItWorks":"1700'ler civarından kalma dahiyane bir bas yürüyüşü: bas çizgisi son derece doğal bir akışla iner ve atlar (**Do → Sol → La → Mi → Fa → Do → Fa → Sol**). Her halka zahmetsizce birbirine geçerek hem dingin hem sürükleyici sekiz akorluk bir döngü kurar.","songs":["«Re Majör Kanon» – Johann Pachelbel","«Basket Case» – Green Day","«Memories» – Maroon 5","«Go West» – Village People / Pet Shop Boys"]},{"id":"pop4","category":"pop","name":"Popun «4 sihirli akoru»","formula":"I – V – vi – IV","tag":"Pop klasiği","tagClass":"tag-peach","bars":["I","V","vi","IV"],"whyItWorks":"Muhtemelen son 50 yılın en başarılı akor yürüyüşü! Sırrı şu: tam ortasında kalbe dokunan bir **kırık kadans (V → vi)** gizlidir. **IV** ile bitmek ise nakaratı sonsuz döngüde tekrar etmeye açık kapı bırakır.","songs":["«Let It Be» – The Beatles (kıta)","«Someone Like You» – Adele (nakarat)","«With or Without You» – U2","«No Woman, No Cry» – Bob Marley","«Don't Stop Believin'» – Journey"]},{"id":"doowop","category":"pop","name":"50'ler / Doo-wop yürüyüşü","formula":"I – vi – IV – V","tag":"Soul & retro","tagClass":"tag-lilac","bars":["I","vi","IV","V"],"whyItWorks":"Parlak tonikten (**I**) armoni yumuşakça kendi **ilgili minörüne (vi)** kayar; ikisinin iki ortak sesi vardır! Oradan **IV** ve **V**, ilk ölçüye doğru karşı konulmaz nostaljik bir ivme yaratır.","songs":["«Stand By Me» – Ben E. King","«Every Breath You Take» – The Police","«Unchained Melody» – The Righteous Brothers","«Happiness Is a Warm Gun» – The Beatles (bitiş)"]},{"id":"sad-pop","category":"pop","name":"Duygusal minör pop döngüsü","formula":"vi – IV – I – V","tag":"Melankoli & ivme","tagClass":"tag-lilac","bars":["vi","IV","I","V"],"whyItWorks":"Dahiyane numara: «I – V – vi – IV» ile birebir aynı dört akor, sadece **ilgili minörden (vi)** başlayacak şekilde kaydırılmış! Minörle başlamak güneşli havayı dokunaklı bir yoğunluğa dönüştürürken **I** ve **V**'in tüm enerjisini korur.","songs":["«Zombie» – The Cranberries (Em – C – G – D)","«Save Tonight» – Eagle-Eye Cherry","«Numb» – Linkin Park","«Despacito» – Luis Fonsi"]},{"id":"minor-plagal","category":"pop","name":"Minör subdominant (tatlı-acı)","formula":"I – IV – iv – I","tag":"Sinema & nostalji","tagClass":"tag-peach","bars":["I","IV","iv","I"],"whyItWorks":"Armoninin en dokunaklı hareketlerinden biri: coşkuyla **IV (Fa majör)** akoruna açılırız, ardından aynı akor Do minörden *modal ödünçleme* yoluyla **iv (Fa minör)** içinde erir. İç seste **La** yarım ton inerek **La♭** olur ve I üzerinde **Sol**'e kayar.","songs":["«In My Life» – The Beatles","«Don't Look Back in Anger» – Oasis (nakarat öncesi F → Fm → C)","«Wake Me Up When September Ends» – Green Day","Klasik Disney baladları ve altın çağ film finalleri"]},{"id":"creep-chromatic","category":"pop","name":"Çıkıcı kromatik çizgi («Creep»)","formula":"I – III7 – IV – iv","tag":"İç burkan klasik","tagClass":"tag-lilac","bars":["I","III7","IV","iv"],"whyItWorks":"Gizli iç sese kulak ver: **C (I)** **Sol** sesini tutar; beklenmedik majör **E7 (III7)** akoru onu **Sol♯**'e yükseltir; **F (IV)** **La**'ya çıkar; **Fm (iv)** ise hüzünle **La♭**'e geri iner. Bu kromatik iplik (**Sol → Sol♯ → La → La♭**) tüm yürüyüşü bir arada tutar.","songs":["«Creep» – Radiohead","«The Air That I Breathe» – The Hollies","«Get Free» – Lana Del Rey"]},{"id":"royal-road","category":"pop","name":"«Kral Yolu» (Ōdō Shinkō)","formula":"IV – V – iii – vi","tag":"J-pop & anime marşı","tagClass":"tag-sage","bars":["IV","V","iii","vi"],"whyItWorks":"Japonya'da kraliyet yürüyüşü olarak ünlüdür: doğrudan **IV** üzerinde hızla başlar, **V**'ten son sürat geçer, sonra **I**'i teğet geçerek **iii** üzerinden **vi**'ya kayar. Tam çözümden kaçınmak o bitmeyen sinematik akışı yaratır.","songs":["«Kimi wa Rock o Kikanai» – Aimyon (J-pop, nakarat)","«Never Gonna Give You Up» – Rick Astley (nakarat)","Sayısız anime açılışı ve Nintendo teması (Mario Kart / Zelda)"]},{"id":"sus4-resolve","category":"pop","name":"Askılı dominant çözümü (sus4)","formula":"I – IV – Vsus4 – V – I","tag":"Zarif askı","tagClass":"tag-sage","bars":["I","IV","Vsus4","V","I"],"whyItWorks":"**Vsus4** içinde dominantın büyük üçlüsü (Sol akorundaki **Si**) bekletilir ve yerine dörtlü (**Do**) gelir. Bu parlak askı sonra bir yarım ton kayarak (**Do → Si**) saf **V** akoruna çözülür ve **I**'e iner.","songs":["«Crazy Little Thing Called Love» – Queen","«Pinball Wizard» – The Who"]},{"id":"deceptive","category":"epic","name":"Kırık (aldatıcı) kadans","formula":"I – IV – V – vi","tag":"Sürpriz dönüş","tagClass":"tag-lilac","bars":["I","IV","V","vi"],"whyItWorks":"**I – IV – V**'ten sonra beynin kesinlikle zafer dolu bir majör **I** bekler. Yeden ses gerçekten Do'ya çıkar ama alttaki bas Do yerine **La**'ya düşer (**La minör** oluşur). Tüyleri diken diken eden sürpriz garantili!","songs":["«Hallelujah» – Leonard Cohen («the minor fall, the major lift…» kısmında)","«Livin' on a Prayer» – Bon Jovi","Büyük film müziği dorukları (Hans Zimmer, John Williams)"]},{"id":"mario-cadence","category":"epic","name":"«Mario» kadansı (zafer fanfarı)","formula":"I – ♭VI – ♭VII – I","tag":"Oyun fanfarı","tagClass":"tag-peach","bars":["I","bVI","bVII","I"],"whyItWorks":"Paralel minörden ödünç alınan iki majör akor, **♭VI (La♭ majör)** ve **♭VII (Si♭ majör)**, iki tam ton basamakla tırmanarak (**La♭ → Si♭ → Do**) anında macera ve bölüm geçme hissi uyandırır.","songs":["«Super Mario Bros.» – Bölüm sonu fanfarı (Nintendo)","«With a Little Help from My Friends» – The Beatles / Joe Cocker (final)","«P.S. I Love You» – The Beatles ve görkemli rock finalleri"]},{"id":"mixolydian-rock","category":"epic","name":"Stadyum rock kadansı (miksolidyen)","formula":"I – ♭VII – IV – I","tag":"Rock & enerji","tagClass":"tag-sage","bars":["I","bVII","IV","I"],"whyItWorks":"Akademik yeden ses yok: V yerine **♭VII (Do tonunda Si♭ majör)** kullanmak toniğe ayakları yere basan, asi bir miksolidyen rock yürüyüşü verir. **I**'den **♭VII**'ye bir tam ton inilir ve **IV** üzerinden güçlüce **I**'e yuvarlanılır.","songs":["«Sweet Child o' Mine» – Guns N' Roses","«Sympathy for the Devil» – The Rolling Stones","«Hey Jude» – The Beatles (nakarat vamp'i)","«Royals» – Lorde"]},{"id":"andalusian","category":"epic","name":"Endülüs kadansı","formula":"vi – V – IV – III7","tag":"Flamenko & drama","tagClass":"tag-peach","bars":["vi","V","IV","III7"],"whyItWorks":"Dört akorda yüzyıllık tutku: bas çizgisi adım adım kararlıca iner (**La → Sol → Fa → Mi**) ve ardından majör dominant **E7 (III7)** ile alevlenerek döngüyü karşı konulmaz biçimde yeniden başlatır.","songs":["«Hit the Road Jack» – Ray Charles","«Smooth Criminal» – Michael Jackson","«Sultans of Swing» – Dire Straits (kıta)"]},{"id":"jazz251","category":"jazz","name":"II–V–I (cazın kraliçe kadansı)","formula":"ii – V7 – I – I","tag":"Caz & soul","tagClass":"tag-sage","bars":["ii","V7","I","I"],"whyItWorks":"Caz ve soul'da minör üst-tonik (**ii**, Do tonunda Dm) IV'ün yerini alır. **ii → V7 → I** bağlantısı her akorda bası tam beşli aşağı indirir (Re → Sol → Do): Batı müziğindeki en doğal armonik harekettir.","songs":["«Sunday Morning» – Maroon 5 (neredeyse tüm parça ii – V7 – I üzerine kurulu!)","«Autumn Leaves» (Les Feuilles mortes) – caz standardı","«Fly Me to the Moon» – Frank Sinatra"]},{"id":"jazz1625","category":"jazz","name":"Swing yürüyüşü (I–vi–ii–V)","formula":"Imaj7 – vi – ii – V7 – Imaj7","tag":"Swing & standartlar","tagClass":"tag-lilac","bars":["Imaj7","vi","ii","V7","Imaj7"],"whyItWorks":"Doo-wop yürüyüşünün yetişkin ve cazlı kuzeni: **Imaj7 (Cmaj7)** akoruna büyük yedili eklemek evi kadifemsi bir parıltıyla sarar; ardından **vi → ii → V7** beşliler çemberi boyunca akıcıca döner.","songs":["«I Got Rhythm» – George Gershwin (Rhythm Changes)","«Blue Moon» – Richard Rodgers","«Heart and Soul» – Hoagy Carmichael"]},{"id":"tritonesub","category":"jazz","name":"Triton ikamesi","formula":"ii – ♭II7 – I – I","tag":"Cazın gizli silahı","tagClass":"tag-peach","bars":["ii","bII7","I","I"],"whyItWorks":"Do majörde **D♭7 (♭II7)** nasıl olur da **G7 (V7)** yerine geçebilir? Çünkü ikisi de birebir aynı yönlendirici **tritonu** (**Fa ve Si/Do♭**) paylaşır! Bu sırada bas eve kromatik olarak kayar: **Re → Re♭ → Do**.","songs":["«The Girl from Ipanema» – Antônio Carlos Jobim","Lo-fi hip-hop, neo-soul ve gospel'in karakteristik kadansları"]},{"id":"blues12","category":"jazz","name":"Dominantlı blues yürüyüşü","formula":"I7 – IV7 – I7 – V7 – IV7 – I7","tag":"Blues & rock and roll","tagClass":"tag-peach","bars":["I7","IV7","I7","V7","IV7","I7"],"whyItWorks":"Klasik armoni dominant yedili akorunu yalnızca V. dereceye saklar. Blues bu kuralı pencereden atar ve her ana dereceyi (**I7, IV7, V7**) büyük üçlü ile küçük yedili arasındaki o pürüzlü sürtünmeyle giydirir: katıksız blues.","songs":["«Johnny B. Goode» – Chuck Berry","«Hound Dog» – Elvis Presley","«Sweet Home Chicago» – Robert Johnson / The Blues Brothers"]}];
const CADENCES_REFERENCE_COPY_TR = {"sec1Tag":"1. Rest & Tension","sec1Chip":"Four Endings","sec1Title":"Why Chord Progressions Have a Goal","sec1Lead":"In a key, chords take on three roles: the <strong>tonic</strong> (I) rests, the <strong>subdominant</strong> (IV) leads away, the <strong>dominant</strong> (V) pushes back. The last step decides most of all how a phrase feels.","sec1Aria":"Ending","sec1Captions":{"authentic":"<strong>V → I: arrived.</strong> The leading tone of the dominant rises to the root, and the tension resolves completely.","half":"<strong>… → V: open.</strong> The phrase stops on the tension, like a sentence stopping on a colon. The resolution (dashed) only comes afterward.","deceptive":"<strong>V → vi: redirected.</strong> The ear expects I (dashed). The leading tone does resolve, but the bass moves to the root of the relative minor.","plagal":"<strong>IV → I: gently home.</strong> IV has no leading tone. That is why this ending sounds calm and solemn, known as the “Amen”."},"sec2Tag":"2. Cadence Library","sec2Chip":"{n} Progressions to Hear","sec2Title":"Famous Progressions and What Is Inside Them","sec2Lead":"Tap a progression: you hear it in C major and see where each voice goes. Wide bands are notes that stay in place.","sec2GroupAria":"Style","sec2Aria":"Chord progression","sec2Line":"Bold line:","sec2Bass":"bass","sec2Inner":"inner voice","sec2Top":"top voice","sec3Tag":"3. Loops","sec3Chip":"Same Chords, New Start","sec3Title":"The First Chord Sets the Mood","sec3Lead":"Many pop songs circle through the same four chords. Shift the start of the loop and compare.","sec3Aria":"Start of the loop","sec3Major":"Start in Major","sec3Minor":"Start in Minor","sec3MajorCaption":"<strong>Bright and open</strong>, as in “Let It Be” or “With or Without You”. The loop ends on IV instead of I, never quite settles and wants to start again.","sec3MinorCaption":"<strong>Thoughtful and yearning</strong>, as in “Zombie” or “Numb”. The same chords, but the relative minor vi sets the mood. Energy builds up again through I and V."};
const CHORDS_ENCYCLOPEDIA_TR = [{"id":"maj","family":"triad","tagClass":"tag-peach","badge":"Üçlü Akor • Seviye 1","formula":"1 – 3 – 5","name":"Majör Üçlü Akor (C / Cmaj)","notesC":"C · E · G (Do · Mi · Sol)","structure":"büyük 3’lü (4 YT) + küçük 3’lü (3 YT)","character":"Parlak, dengeli, açık ve huzurlu. Kök sesin ilk doğal doğuşkanlarını (4:5:6) yansıttığı için akustik olarak en kararlı üçlü akordur.","usage":"Neredeyse tüm majör eserlerin ana ve kapanış akoru (Tonik I), coşkulu nakaratlar, marşlar ve halk ezgileri.","offsets":[0,4,7],"bassMidi":48},{"id":"min","family":"triad","tagClass":"tag-peach","badge":"Üçlü Akor • Seviye 1","formula":"1 – ♭3 – 5","name":"Minör Üçlü Akor (Cm / Cmin)","notesC":"C · E♭ · G (Do · Mi♭ · Sol)","structure":"küçük 3’lü (3 YT) + büyük 3’lü (4 YT)","character":"Sıcak, düşünceli, yumuşak hüzünlü veya ciddi. Ortadaki sesi yalnızca bir yarım ton indirmek tüm duyguyu değiştirir.","usage":"Minör tonların toniği (i) ve sayısız pop baladın duygusal ilgili minör derecesi (vi).","offsets":[0,3,7],"bassMidi":48},{"id":"dim","family":"triad","tagClass":"tag-peach","badge":"Üçlü Akor • Seviye 1","formula":"1 – ♭3 – ♭5","name":"Eksik Üçlü Akor (C° / Cdim)","notesC":"C · E♭ · G♭","structure":"küçük 3’lü (3 YT) + küçük 3’lü (3 YT)","character":"Sıkışık, gergin, huzursuz ve gizemli. Kök ile ♭5 arasındaki triton (6 YT) acil bir çözülme ister.","usage":"Majör dizide 7. derece (vii°) ve minör dizide 2. derece (ii°) akoru ile dramatik geçiş akorları.","offsets":[0,3,6],"bassMidi":48},{"id":"aug","family":"triad","tagClass":"tag-peach","badge":"Üçlü Akor • Seviye 1","formula":"1 – 3 – ♯5","name":"Artık Üçlü Akor (C+ / Caug)","notesC":"C · E · G♯","structure":"büyük 3’lü (4 YT) + büyük 3’lü (4 YT)","character":"Süzülen, düşsel, gerçeküstü ve hafif tekinsiz. İki aralık eşit olduğu (oktavı 3 eşit parçaya böldüğü) için kulak kısa süreliğine zemini kaybeder.","usage":"Kromatik yükselen hatlar (örn. C → C+ → C6 → C7), Beatles baladları (“Oh! Darling”), film müzikleri ve rüya sahneleri.","offsets":[0,4,8],"bassMidi":48},{"id":"sus4","family":"sus","tagClass":"tag-sage","badge":"Askıda • Seviye 2","formula":"1 – 4 – 5","name":"Askıda 4’lü Akor (Csus4 / Csus)","notesC":"C · F · G","structure":"tam 4’lü (5 YT) + büyük 2’li (2 YT)","character":"Açık, beklentili ve askıda — 3’lü yerine 4’lü geldiği için ne majör ne de minördür.","usage":"Klasik olarak büyük 3’lüye çözülür (Csus4 → C). Rock riffleri (The Who “Pinball Wizard”), folk ve görkemli bitişlerde çok yaygındır.","offsets":[0,5,7],"bassMidi":48},{"id":"sus2","family":"sus","tagClass":"tag-sage","badge":"Askıda • Seviye 3","formula":"1 – 2 – 5","name":"Askıda 2’li Akor (Csus2)","notesC":"C · D · G","structure":"büyük 2’li (2 YT) + tam 4’lü (5 YT)","character":"Ferah, geniş, berrak ve modern — sus4’ten bile daha açık ve yumuşaktır, vokal için geniş alan bırakır.","usage":"Akustik pop, indie, ambient ve gitar arpejleri (The Police, Coldplay, Tom Petty “Free Fallin’”).","offsets":[0,2,7],"bassMidi":48},{"id":"5","family":"sus","tagClass":"tag-sage","badge":"Pratik Renk • İkili","formula":"1 – 5 (– 8)","name":"Power Chord / Beşli Akor (C5)","notesC":"C · G (· C)","structure":"tam 5’li (7 YT), bilinçli olarak 3’lüsüz","character":"Vurucu, ham, doğrudan ve tarafsız. 3’lü olmadığı için yüksek gitar distortion’ında bile doğuşkanlar bulanıklaşmadan kaynaşır.","usage":"Rock, punk ve metalin omurgası — tüm klavye boyunca kaydırılabilen tek bir kalıp.","offsets":[0,7,12],"bassMidi":48},{"id":"6","family":"sus","tagClass":"tag-sage","badge":"Pratik Renk • 4 Ses","formula":"1 – 3 – 5 – 6","name":"Majör 6’lı Akor (C6)","notesC":"C · E · G · A","structure":"majör üçlü + büyük 6’lı (9 YT)","character":"Güneşli, sevimli, nostaljik ve sıcak — 7’linin sürtünmesi olmadan. (Am7 ile birebir aynı notaları içerir!)","usage":"Swing, Beatles kapanışları (“She Loves You”), Hawaii gitarı ve tonikte maj7’ye yumuşak bir alternatif.","offsets":[0,4,7,9],"bassMidi":48},{"id":"m6","family":"sus","tagClass":"tag-sage","badge":"Pratik Renk • 4 Ses","formula":"1 – ♭3 – 5 – 6","name":"Minör 6’lı Akor (Cm6)","notesC":"C · E♭ · G · A (Do · Mi♭ · Sol · La)","structure":"minör üçlü + büyük 6’lı (9 YT)","character":"Buruk, zarif ve biraz gizemli: büyük 6’lı minör rengi aydınlatır, küçük 3’lü ile 6’lı arasında bir triton vardır. (Aø7 ile birebir aynı notaları içerir!)","usage":"Dominanttan önce eklenmiş altılılı minör subdominant olarak, caz ve bossa novada minör tonik olarak, film ve polisiye müziklerinde.","offsets":[0,3,7,9],"bassMidi":48},{"id":"add9","family":"sus","tagClass":"tag-sage","badge":"Pratik Renk • 4 Ses","formula":"1 – 3 – 5 – 9","name":"Add9 Akoru (Cadd9)","notesC":"C · E · G · D","structure":"majör üçlü + büyük 9’lu (14 YT), 7’lisiz","character":"Parıltılı, taze, duygusal ve modern. sus2’nin aksine sıcak majör 3’lüyü korur; maj9’un aksine caz 7’lisini içermez.","usage":"Pop ve söz yazarı müziğinin en sevilen akorlarından biri (Oasis “Wonderwall”, Green Day, akustik baladlar).","offsets":[0,4,7,14],"bassMidi":48},{"id":"7","family":"seventh","tagClass":"tag-lilac","badge":"7’li Akor • Seviye 2","formula":"1 – 3 – 5 – ♭7","name":"Dominant 7’li Akor (C7)","notesC":"C · E · G · B♭","structure":"majör üçlü + küçük 7’li (10 YT)","character":"Enerjik, blues tınılı ve ileri iten. Büyük 3’lü (E) ile küçük 7’li (B♭) arasındaki triton, toniğe (F) doğru mıknatıs gibi çeker.","usage":"Batı armonisinin V. derecedeki motoru (V7 → I) ve blues’ta her üç derecenin de temel rengi (I7, IV7, V7).","offsets":[0,4,7,10],"bassMidi":48},{"id":"maj7","family":"seventh","tagClass":"tag-lilac","badge":"7’li Akor • Seviye 2","formula":"1 – 3 – 5 – 7","name":"Majör 7’li Akor (Cmaj7 / CΔ7)","notesC":"C · E · G · B","structure":"majör üçlü + büyük 7’li (11 YT)","character":"İpeksi, düşsel, zarif, sıcak ve süzülen. Büyük 7’li ile oktav arasındaki ince ışıltı majör akora anında derinlik katar.","usage":"Bossa nova, neo-soul, lo-fi, caz baladları ve incelikli tonik veya subdominant akorları (Imaj7, IVmaj7).","offsets":[0,4,7,11],"bassMidi":48},{"id":"m7","family":"seventh","tagClass":"tag-lilac","badge":"7’li Akor • Seviye 2","formula":"1 – ♭3 – 5 – ♭7","name":"Minör 7’li Akor (Cm7 / Cmin7)","notesC":"C · E♭ · G · B♭","structure":"minör üçlü + küçük 7’li (10 YT)","character":"Kadifemsi, rahat, yumuşak ve yuvarlak. Küçük 7’li, yalın minörün ağırlığını yumuşatarak akıcı hale getirir.","usage":"Funk, R&amp;B, soul, lo-fi müzikte ve klasik caz kadansı ii7 – V7 – Imaj7’nin başlangıcında her yerdedir.","offsets":[0,3,7,10],"bassMidi":48},{"id":"m7b5","family":"seventh","tagClass":"tag-lilac","badge":"7’li Akor • Seviye 3","formula":"1 – ♭3 – ♭5 – ♭7","name":"Yarı Eksik 7’li (Cm7♭5 / Cø7)","notesC":"C · E♭ · G♭ · B♭","structure":"eksik üçlü + küçük 7’li (10 YT)","character":"Buruk, özlemli, düşünceli ve zarifçe karanlık. Tam eksik 7’liden daha az keskin, sonbahar gibi sıcak bir gerilim taşır.","usage":"Her minör kadansın kilit II. derecesi (iiø7 – V7 – i) — “Autumn Leaves” ve film baladlarıyla meşhurdur.","offsets":[0,3,6,10],"bassMidi":48},{"id":"dim7","family":"seventh","tagClass":"tag-lilac","badge":"7’li Akor • Seviye 3","formula":"1 – ♭3 – ♭5 – ♭♭7","name":"Tam Eksik 7’li (C°7 / Cdim7)","notesC":"C · E♭ · G♭ · B♭♭ (A)","structure":"üst üste 3 küçük 3’lü (3 + 3 + 3 YT)","character":"Son derece dramatik ve teatral — iç içe geçmiş iki triton barındırır. Tam simetriktir: 4 notasından her biri kök ses olabilir!","usage":"Klasik müzik ve sessiz filmlerde gerilim artırma, kromatik geçiş (C → C♯°7 → Dm7) ve modülasyon jokeri.","offsets":[0,3,6,9],"bassMidi":48},{"id":"mMaj7","family":"seventh","tagClass":"tag-lilac","badge":"7’li Akor • Seviye 3","formula":"1 – ♭3 – 5 – 7","name":"Minör-Majör 7’li (Cm(maj7))","notesC":"C · E♭ · G · B","structure":"minör üçlü + büyük 7’li (11 YT)","character":"Gizemli, sinematik ve gerilimli. Üstteki üç notası (E♭–G–B) içinde bir artık üçlü akor gizlidir!","usage":"Meşhur “James Bond” ve kara film final akoru ile kromatik minör hatlar (“Stairway to Heaven”, “My Funny Valentine”).","offsets":[0,3,7,11],"bassMidi":48},{"id":"maj9","family":"extended","tagClass":"tag-peach","badge":"Caz &amp; Uzantı • Seviye 4","formula":"1 – 3 – 5 – 7 – 9","name":"Majör 9’lu Akor (Cmaj9)","notesC":"C · E · G · B · D","structure":"maj7 akoru + büyük 9’lu (14 YT)","character":"Zengin, parıltılı, hafif ve lüks. Sıcak C temelinin üzerinde tam bir G majör üçlüsü (G–B–D) süzülür.","usage":"Neo-soul, fusion, smooth jazz, R&amp;B ve modern düzenlemelerin parlak bitiş akorları.","offsets":[0,4,7,11,14],"bassMidi":48},{"id":"7b9","family":"extended","tagClass":"tag-peach","badge":"Caz &amp; Uzantı • Seviye 4","formula":"1 – 3 – 5 – ♭7 – ♭9","name":"Dominant 7♭9 (C7♭9)","notesC":"C · E · G · B♭ · D♭","structure":"dominant 7’li + küçük 9’lu (13 YT)","character":"Ateşli, dramatik, baharatlı ve çözülmeye son derece istekli. C kök sesinin üzerinde eksiksiz bir eksik 7’li akor (E–G–B♭–D♭) yer alır!","usage":"Minör akora bağlanan klasik caz ve flamenko dominantı (V7♭9 → i) — karşı konulmaz bir çekim yaratır.","offsets":[0,4,7,10,13],"bassMidi":48},{"id":"7s9","family":"extended","tagClass":"tag-peach","badge":"Caz &amp; Uzantı • Seviye 4","formula":"1 – 3 – 5 – ♭7 – ♯9","name":"Dominant 7♯9 • “Hendrix Akoru” (C7♯9)","notesC":"C · E · G · B♭ · D♯","structure":"dominant 7’li + artık 9’lu (15 YT)","character":"Sert, funk, ısırgan ve elektrikli! Altta büyük 3’lü (E) ile üstte küçük 3’lü gibi tınlayan ♯9 (D♯/E♭) çarpıştığı için hem majör hem minör duyulur.","usage":"Jimi Hendrix (“Purple Haze”) ile ölümsüzleşen funk, blues-rock, soul ve modern caz dominantı.","offsets":[0,4,7,10,15],"bassMidi":48}];
const CHORDS_REFERENCE_COPY_TR = {"sec1Tag":"1. Temel İlke","sec1Chip":"Üçlü Dizilim","sec1Title":"Akor nedir ve nasıl kurulur?","sec1Lead":"<strong>Akor</strong> en az <strong>üç farklı sesten</strong> oluşur. Bu sesler birlikte veya hızla art arda (<em>arpej</em>) tınlar. Klasik yöntem <strong>üçlüleri</strong> üst üste koymaktır: gamdan bir ses al, sonrakini atla, ondan sonrakini ekle.","sec1Captions":{"maj":"<strong>Altta büyük üçlü, üstte küçük üçlü.</strong> Dıştaki sesler 7 yarım tonluk (YT) bir tam beşli oluşturur: parlak, net ve dengeli.","min":"<strong>Altta küçük üçlü, üstte büyük üçlü.</strong> Yalnızca ortadaki ses majördekinden yarım ton aşağıdadır. Beşli tam kalır, ama tını sıcak ve düşünceli olur.","dim":"<strong>İki küçük üçlü.</strong> Dıştaki sesler arasında yalnızca 6 yarım ton, yani bir triton vardır: dar, gergin ve huzursuz.","aug":"<strong>İki büyük üçlü.</strong> Beşli 8 yarım tona genişler. İki aralık da eşittir, bu yüzden tını sağlam bir zemin olmadan süzülür."},"sec1After":"Üste bir üçlü daha eklenince üçlü akor <strong>yedili akora</strong> dönüşür (<code>7</code>).","sec1BtnBuild":"▶ Ses ses","sec1BtnCompare":"▶ Karşılaştır: Majör ↔ Minör","lexTag":"2. Akor Sözlüğü","lexChip":"Dinlenebilir 19 Tür","lexTitle":"Tüm temel akor türleri bir arada","lexIntro":"Bir simgeye dokun: akoru duyar, <code>C</code> üzerinde hangi seslere ihtiyaç duyduğunu görürsün.","filterTriad":"Üçlüler","filterSus":"Sus & Renk","filterSeventh":"7’li Akorlar","filterExtended":"Caz & Uzantılar","lblStructure":"Yapı:","lblCharacter":"Karakter:","lblUsage":"Kullanım & kulak ipucu:","btnBlock":"▶ Tam Akor","btnArpUp":"▶ Arpej ↗","btnArpDown":"▶ Arpej ↘","sec3Tag":"3. Çevrimler & Slash Akorlar","sec3Chip":"Bas: 1 • 3 • 5 • 7","sec3Title":"En pest nota akorun hissini neden değiştirir?","sec3Lead":"Sesleri yer değiştirse de akorun adı aynı kalır. Ne kadar dengeli duyulduğunu <strong>en pes ses</strong> belirler.","sec3Captions":["<strong>Kök ses basta.</strong> En dengeli durumdur, başlangıç ve bitiş için idealdir.","<strong>Üçlü basta</strong> (şifreli bas <code>6</code>). Kök ses yukarı taşınmıştır. Daha hafif ve akıcıdır, komşu akorları yumuşakça bağlar.","<strong>Beşli basta</strong> (şifreli bas <code>6/4</code>). Askıda ve bekleyiş içindedir: dominanttan önce çoğu zaman bitiş kadansını hazırlar.","<strong>Yedili basta</strong>, yalnızca yedili akorlarda mümkündür (şifreli bas <code>2</code>). Bir derece aşağıya, hedef akorun üçlüsüne çekilir: <code>G7/F → C/E</code>."],"sec3WalkTitle":"Çevrimler bası bir ezgi çizgisine dönüştürür","sec3Slash":"<strong>Eğik çizgili akorları okumak:</strong> çizginin solunda akor, sağında en pes ses yazar. <code>C/E</code> bir çevrimdir. <code>F/G</code> içindeki bas sesi akora ait değildir ve böylece popun askıda duran <code>G9sus4</code> tınısı doğar.","sec3BtnWalkdown":"▶ İnen Bas Hattı (C – G/B – Am – C/G – F)","sec4Tag":"4. Diyatonik Derece Akorları","sec4Chip":"Dizi → Akorlar","sec4Title":"Bir tonun içinde doğal olarak hangi akorlar bulunur?","sec4Lead":"Bir gamın her derecesine <em>yalnızca kendi sesleriyle</em> iki üçlü eklersen sabit bir düzen ortaya çıkar. Bu düzen <strong>bütün majör tonlarda aynıdır</strong>, bütün doğal minör tonlarda da kendi içinde aynıdır. Büyük harfli rakamlar majörü, küçük harfliler minörü, ° ise eksik akoru gösterir.","sec4KeyMajor":"Do majör","sec4KeyMinor":"La minör (doğal)","sec4Quality":{"major":"majör üçlü akor,","minor":"minör üçlü akor,","dim":"eksik üçlü akor,"},"sec4Seventh":"yedilisiyle","sec4MajorNote":"Gamın iki yerinde adım yalnızca yarım tondur: E–F (Mi–Fa) ve B–C (Si–Do). Bu yüzden alttaki üçlü bazen büyük, bazen küçüktür.","sec4MinorNote":"Do majördeki tuşların aynısı, ama vi. dereceden başlar. Minörde v yerine çoğu zaman Mi majör veya E7 kullanılır: içindeki Sol♯, yeden ses olarak kök sese geri götürür.","sec4MajorDegrees":[{"roman":"I","name":"C","sub":"Cmaj7 • Maj","cls":"is-major","seq":"48:60,64,67"},{"roman":"ii","name":"Dm","sub":"Dm7 • Min","cls":"is-minor","seq":"50:62,65,69"},{"roman":"iii","name":"Em","sub":"Em7 • Min","cls":"is-minor","seq":"52:64,67,71"},{"roman":"IV","name":"F","sub":"Fmaj7 • Maj","cls":"is-major","seq":"53:65,69,72"},{"roman":"V","name":"G","sub":"G7 • Maj","cls":"is-major","seq":"55:67,71,74"},{"roman":"vi","name":"Am","sub":"Am7 • Min","cls":"is-minor","seq":"57:69,72,76"},{"roman":"vii°","name":"B°","sub":"Bm7♭5 • Eksik","cls":"is-dim","seq":"59:71,74,77"}],"sec4MinorDegrees":[{"roman":"i","name":"Am","sub":"Am7 • Min","cls":"is-minor","seq":"45:57,60,64"},{"roman":"ii°","name":"B°","sub":"Bm7♭5 • Eksik","cls":"is-dim","seq":"47:59,62,65"},{"roman":"III","name":"C","sub":"Cmaj7 • Maj","cls":"is-major","seq":"48:60,64,67"},{"roman":"iv","name":"Dm","sub":"Dm7 • Min","cls":"is-minor","seq":"50:62,65,69"},{"roman":"v","name":"Em","sub":"Em7 (veya E7)","cls":"is-minor","seq":"52:64,67,71"},{"roman":"VI","name":"F","sub":"Fmaj7 • Maj","cls":"is-major","seq":"53:65,69,72"},{"roman":"VII","name":"G","sub":"G7 • Maj","cls":"is-major","seq":"55:67,71,74"}],"sec4BtnMajScale":"▶ Do Majör’de 7 Dereceyi Dinle (I → vii° → I)","sec4BtnMinScale":"▶ La Minör’de 7 Dereceyi Dinle (i → VII → i)","sec5Tag":"5. Uzantılar, Voicing & Ses Yürüyüşü","sec5Chip":"9 • 11 • 13 & Voice Leading","sec5Title":"Temel basıştan profesyonel armoniye","sec5ExtTitle":"9, 11 ve 13: oktavdan sonra saymaya devam","sec5ExtText":"Oktavdan (<code>8</code>) sonra saymaya devam edersen 2, 4 ve 6 ile bu kez <strong>dokuzlu</strong>, <strong>on birli</strong> ve <strong>on üçlü</strong> olarak karşılaşırsın. Yukarıda kök sesle neredeyse hiç çatışmaz, tınıya renk katarlar.","sec5ExtLow":"altta","sec5ExtHigh":"üstte","sec5MixTitle":"sus2, add9, 9 mu, maj9 mu?","sec5MixText":"<code>sus2</code> üçlünün yerini alır, <code>add9</code> üçlüyü korur. Yedili varsa onun büyüklüğü belirler: <code>C9</code> küçük yediliyi, <code>Cmaj9</code> büyük yediliyi taşır. Duymak için bir simgeye dokun.","sec5Guide":"<strong>Kılavuz sesler:</strong> üçlü ve yedili, yedili akorun neredeyse bütün karakterini belirler. Dolgun voicing’lerde tam beşli atlanabilir, çünkü kök sesin doğuşkanlarında zaten tınlar.","sec5VoiceTitle":"Ses yürüyüşü: sıçrama yerine kısa adımlar","sec5VoiceAria":"Ses yürüyüşü","sec5VoiceJumpy":"Yalnızca kök durum","sec5VoiceSmooth":"Kısa adımlar","sec5JumpyCaption":"Bütün el sıçrar: üç ses birlikte {n} yarım ton yol alır.","sec5SmoothCaption":"Aynı akorlar: <strong>ortak sesler yerinde kalır</strong> (kalın çizgiler), diğerleri en yakın sese gider. Toplamı yalnızca {n} yarım tondur ve akor dizisi sakin, şarkı söyler gibi tınlar.","sec6Tag":"6. Akor Sembolü Kopya Kâğıdı","sec6Chip":"Sembolleri Okumak","sec6Title":"Her yerde akor sembollerini güvenle oku","sec6Intro":"Aynı akor çoğu zaman birkaç biçimde yazılır. En yaygın olanlar şunlar:","sec6Rows":[{"code":"C","meaning":"Majör üçlü (1–3–5)"},{"code":"Cm · Cmin · C-","meaning":"Minör üçlü (1–♭3–5)"},{"code":"C7","meaning":"Dominant 7’li (majör + küçük 7: 1–3–5–♭7)"},{"code":"Cmaj7 · CΔ · CΔ7 · CM7","meaning":"Majör 7’li (majör + büyük 7: 1–3–5–7)"},{"code":"Cm7 · C-7","meaning":"Minör 7’li (minör + küçük 7: 1–♭3–5–♭7)"},{"code":"C° · Cdim / C°7","meaning":"Eksik üçlü / Tam eksik 7’li"},{"code":"Cø7 · Cm7♭5","meaning":"Yarı eksik 7’li (1–♭3–♭5–♭7)"},{"code":"C+ · Caug · C(♯5)","meaning":"Artık üçlü (1–3–♯5)"},{"code":"Csus4 (Csus) · Csus2","meaning":"Askıda: 3’lü yerine 4’lü veya 2’li"},{"code":"Cadd9 · C6 · C/E","meaning":"Eklenen 9’lu (7’siz) · 6’lı · Bas E"}],"sec6Note":"<strong>Büyük M mi, küçük m mi?</strong> <code>CM7</code> <em>majör 7</em>, <code>Cm7</code> ise <em>minör 7</em> demektir. Alman ve Orta Avrupa notalarında uluslararası <code>B</code> genellikle <code>H</code>, <code>B♭</code> ise <code>B</code> diye yazılır. Yazım biçimini Ayarlar’dan seç.","sec7Tag":"7. Kulak Eğitimi Pusulası","sec7Chip":"4 Adımlı Yöntem","sec7Title":"Akorları kulaktan güvenle nasıl tanırsın?","sec7Steps":["<strong>1. Ana renk:</strong> akor parlak mı (majör), sıcak mı (minör), açık mı (sus2/sus4), yoksa gergin mi (eksik/artık)?","<strong>2. Beşli:</strong> sağlam mı (tam), dar mı (♭5: eksik, yarı eksik), yoksa gerilmiş mi (♯5: artık)?","<strong>3. Yedili:</strong> ince bir ışıltı mı (<code>maj7</code>), ileriye doğru bir çekiş mi (<code>7</code>), yoksa yumuşak, yuvarlak bir tını mı (<code>m7</code>) duyuyorsun?","<strong>4. Çevrim:</strong> en pes sesi mırıldan. Sağlam bir zemin gibi mi (<code>1</code>), hafif bir üçlü gibi mi (<code>3</code>), yoksa süzülen bir beşli gibi mi (<code>5</code>) geliyor?"],"sec7JumpIntervals":"Aralıklara Git →","sec7JumpCadences":"Kadanslar & Armoni →","sec7JumpCircle":"Beşliler Çemberi →","sec7JumpArranging":"Aranjmana Git →"};
const PRODUCTION_REFERENCE_COPY_TR = {"sec1Tag":"1. Frekans Haritası","sec1Chip":"63 Hz → 12 kHz","sec1Title":"Frekans Spektrumu: Her Enstrümanın Yaşadığı Yer","sec1Lead":"İnsan kulağı yaklaşık <strong>20 Hz ile 20 kHz</strong> arasını duyar ve frekansları <strong>oktavlar halinde logaritmik</strong> algılar: her iki katına çıkış (örn. <code>125 Hz → 250 Hz → 500 Hz → 1 kHz</code>) eşit bir adım gibi duyulur. EQ egzersizlerinin <strong>pembe gürültü (pink noise)</strong> kullanma nedeni budur; her oktava eşit enerji dağıtır. Her banda dokunup EQ A/B veya saf referans tonu dinle:","btnEqAb":"▶ EQ A/B","btnTone":"▶ Ton","bands":[{"hz":63,"title":"63 Hz • Sub-Bas","range":"20 – 80 Hz","desc":"Duyulmaktan çok hissedilir: derin kick temeli, 808 sub ve sinematik ağırlık. Fazlası headroom’u hızla tüketir ve küçük hoparlörlerde uğultu yapar."},{"hz":125,"title":"125 Hz • Bas & Güç","range":"80 – 180 Hz","desc":"Bas gitar, kick gövdesi ve pes vokallerin sıcaklığı ve fiziksel vuruşu. Temelin sıkı mı yoksa şişkin mi olacağını belirler."},{"hz":250,"title":"250 Hz • Dolgunluk / Çamur","range":"180 – 350 Hz","desc":"Gitar, piyano ve vokal gövdesi — ancak çok kanal burada birikirse klasik <strong>çamur bölgesi</strong> olur. Hafif bir kesim miksi hemen açar."},{"hz":500,"title":"500 Hz • Ahşap & Karton","range":"350 – 750 Hz","desc":"Akustik enstrümanların ahşap sıcaklığı; abartıldığında miks boş veya «karton kutu gibi» tınlar."},{"hz":1000,"title":"1 kHz • Çekirdek & Geniz","range":"750 Hz – 1,5 kHz","desc":"Neredeyse her melodinin merkez çıpası — minik telefon hoparlörlerinde bile duyulur. Fazlası genizden gelir."},{"hz":2000,"title":"2 kHz • Parlaklık & Atak","range":"1,5 – 3 kHz","desc":"Konuşma anlaşılırlığı, pena vuruşu ve trampet çıtırtısı. İnsan kulağı bu bölgede özellikle hassastır."},{"hz":4000,"title":"4 kHz • Keskinlik & Yakınlık","range":"3 – 5,5 kHz","desc":"Ünsüz harfler, gitar ısırığı ve ön planda netlik. Dikkatli kullanılmalıdır; fazlası kulak yorgunluğu yapar."},{"hz":8000,"title":"8 kHz • Işıltı & Parıltı","range":"6 – 10 kHz","desc":"Sert S sesleri (6–7 kHz sibilans), zil parıltısı ve akustik gitar ile vokalde taze stüdyo parlaklığı."},{"hz":12000,"title":"12 kHz • Hava (Air)","range":"10 – 16 kHz","desc":"Tüm miksin üzerinde ipeksi, açık «hava» parıltısı — sertlik eklemeden pencere açmak gibi."}],"sec2Tag":"2. Ekolayzeri (EQ) Anlamak","sec2Chip":"Filtreler • Q Faktörü • Kesme vs Yükseltme","sec2Title":"4 Filtre Şekli ve «Önce Temizle, Sonra Renklendir» Kuralı","sec2Lead":"<strong>Ekolayzer</strong>, belirli frekans bölgeleri için hassas bir ses seviyesi kontrolüdür. Dört temel şekli bilince her dokunuşu anında duyarsın:","sec2Items":["<strong>Low-Cut (Yüksek Geçiren / High-Pass):</strong> Belirli bir frekansın altındaki her şeyi keser. Miksin 1 numaralı temizlik aracıdır — vokal, gitar, yaylı ve zillerdeki gereksiz gürültüyü temizler.","<strong>High-Cut (Alçak Geçiren / Low-Pass):</strong> Belirli bir frekansın üstünü yumuşatır. Sert kanalları ehlileştirir veya arka plan pad’lerini geriye iter.","<strong>Çan Filtre (Bell) &amp; Q Faktörü:</strong> Seçilen bir frekans çevresini yükseltir veya indirir. <em>Düşük Q</em> (örn. <code>0,7</code>) geniş ve müzikal şekillendirir; <em>yüksek Q</em> (örn. <code>4–6</code>) dar ve cerrahi olarak tek bir rezonansı hedefler.","<strong>Raf Filtresi (Low / High Shelf):</strong> Tüm bas veya tiz ucunu bir plato gibi dengeli biçimde yükseltir ya da indirir (örn. 10 kHz üstüne +2 dB «hava»).","<strong>Önce Kes (Cut before Boost) &amp; Maskeleme:</strong> İki enstrüman aynı bölge için yarışıyorsa (örn. 80–120 Hz’de kick ve bas), yardımcı kanalı hafifçe <em>kesmek</em>, ana kanalı sürekli yükseltmekten neredeyse her zaman daha temiz duyulur."],"sec2BtnLowcut":"▶ A/B: Low-Cut (380 Hz)","sec2BtnHighcut":"▶ A/B: High-Cut (1,15 kHz)","sec2BtnWideQ":"▶ A/B: Geniş Q (0,75)","sec2BtnNarrowQ":"▶ A/B: Dar Q (4,6)","sec2BtnCutMid":"▶ A/B: Orta Kesim (500 Hz’de −11 dB)","sec3Tag":"3. Stereo Alan & Panlama","sec3Chip":"Sol • Merkez • Sağ","sec3Title":"Dengeyi Bozmadan Genişlik Yaratmak","sec3Lead":"<strong>Panlama (Panorama)</strong> ile enstrümanları en soldan (<code>L %100</code>) merkeze (<code>C %0</code>) ve en sağa (<code>R %100</code>) yerleştiririz. Farkı en iyi kulaklık veya iki hoparlörle duyarsın:","sec3LeftTitle":"Merkezde Kalması Gerekenler","sec3LeftText":"<strong>Kick, bas, trampet ve ana vokal</strong> ortadaki sağlam omurgayı kurar. Pes frekanslar yüksek enerji taşır; tek yana itildiklerinde denge bozulur ve mono sistemlerde güç kaybederler.","sec3RightTitle":"Sola &amp; Sağa Açılabilecekler","sec3RightText":"<strong>Ritim gitarlar, piyano/klavyeler, geri vokaller, perküsyon ve karşı melodiler</strong> vokale nefes alanı açar. Karşılıklı eşleştirme (örn. gitar sol, piyano sağ) dengeyi korur.","sec3Note":"<strong>Mono uyumluluğunu kontrol et:</strong> Kulüp sistemleri, Bluetooth hoparlörler ve telefonlar sol ile sağı sıkça <em>mono</em> olarak birleştirir. Aşırı geniş bir efekt monoda boş veya cılız çıkıyorsa faz iptali yaşanıyordur.","sec3BtnMono":"▶ 1. Dar Mono Miks (her şey merkezde)","sec3BtnStereo":"▶ 2. Geniş Stereo Miks (Gitar Sol · Piyano Sağ)","sec3BtnPanSweep":"▶ 3. Panorama Gezintisi (Sol → Merkez → Sağ)","sec4Tag":"4. Derinlik (Yakın & Uzak)","sec4Chip":"Reverb • Delay • Doğrudan Ses","sec4Title":"Üçüncü Boyut: Ön Planda mı, Arka Planda mı?","sec4Lead":"Canlı bir miksin üç ekseni vardır: <strong>yükseklik</strong> (frekanslar), <strong>genişlik</strong> (panlama) ve <strong>derinlik</strong> (ön ↔ arka). Beynimiz mesafeyi üç basit ipucuyla ölçer:","sec4Steps":["<strong>1. Kuru vs Yankılı (Dry/Wet):</strong> Doğrudan gelen kuru ses ne kadar fazlaysa müzisyen o kadar yakın hissedilir. Yoğun <em>reverb</em> sesi hemen odanın gerisine iter.","<strong>2. Parlaklık (Tiz kaybı):</strong> Hava mesafe arttıkça tizleri emer. Parlak bir ses yakın, hafif koyulaştırılmış (high-cut) bir ses uzak algılanır.","<strong>3. Pre-Delay &amp; Delay:</strong> Yankı kuyruğundan önce kısa bir <em>pre-delay</em> (20–50 ms) vokali önde tutar. Ritmik <em>delay</em> (eko) çoğu zaman büyük yankılardan daha temiz bir derinlik sağlar."],"sec4BtnDry":"▶ Yakın & doğrudan (kuru, önde)","sec4BtnWet":"▶ Uzak & yumuşak (daha kısık, bol yankı)","sec5Tag":"5. Dinamik, Kompresör & Headroom","sec5Chip":"Threshold • Ratio • Attack • Release","sec5Title":"Müziği Ezmeden Seviyeleri Dengelemek","sec5Lead":"<strong>Dinamik</strong>, en kısık ve en yüksek anlar arasındaki farktır. <strong>Kompresör</strong>, yüksek tepe noktalarını yumuşakça yakalayan çok hızlı bir otomatik ses düğmesi gibidir; böylece kısık ayrıntılar duyulur kalır:","sec5Facts":[{"title":"Threshold (Eşik)","text":"Kompresörün devreye girdiği seviye (örn. −18 dBFS). Bunun altındaki seslere dokunulmaz."},{"title":"Ratio (Oran)","text":"Eşik üstünün ne kadar sıkıştırılacağı: <code>2:1</code> yumuşak, <code>4:1</code> sıkı, <code>10:1</code> ve üzeri limiter gibi davranır."},{"title":"Attack (Saldırı)","text":"Tepki hızı: <em>hızlı</em> (1–5 ms) sert zirveleri törpüler; <em>yavaş</em> (20–40 ms) ilk vuruşu (punch) geçirir."},{"title":"Release (Bırakma)","text":"Seviyenin normale dönüş hızı — şarkının ritmiyle nefes aldığında en müzikal sonucu verir."}],"sec5Headroom":"<strong>Headroom &amp; Dijital Clipping (<code>0 dBFS</code>):</strong> Dijital seste <code>0 dBFS</code> kesin tavandır; üstü sert bozulma (clipping) yaratır. Miks sırasında ana çıkışta yaklaşık <code>6 dB</code> boşluk bırak, son ses yüksekliğini temiz bir <strong>limiter</strong> ile yükselt.","sec6Tag":"6. Dinleme Pratiği & Kulak Sağlığı","sec6Chip":"Fletcher-Munson & Molalar","sec6Title":"Kısık Sesle Dinlemek Hem Kulaklarını Hem Miksini Nasıl Korur?","sec6Steps":["<strong>Ses Yüksekliği Tuzağı (Fletcher-Munson Eğrisi):</strong> Ses açıldıkça insan kulağı bas ve tizleri otomatik olarak daha güçlü algılar. Bu yüzden «+1 dB daha yüksek» her zaman daha iyi sanılır — A/B karşılaştırmalarında seviyeyi mutlaka eşitle!","<strong>Kısık Seste Kontrol Et:</strong> Miksi sohbet seviyesine indir. Vokal, trampet ve ana melodi hâlâ netse dengen oturmuş demektir.","<strong>Kulak Sağlığı &amp; Molalar:</strong> 30–45 dakikalık yoğun dinlemeden sonra kulaklar sert tizlere veya fazla basa alışır. Sadece 5 dakikalık gerçek sessizlik algını sıfırlar ve işitmeni ömür boyu korur."],"sec6JumpArticle":"Makale: Gövde, Keskinlik & Hava →","sec6JumpPhysics":"Fizik & Ses’e Git →","sec6JumpArranging":"Aranjmana Git →"};
const MELODY_REFERENCE_COPY_TR = {"sec1Tag":"1. Adım, Atlayış & Kontur","sec1Chip":"Melodiler Neden Akılda Kalır?","sec1Title":"Unutulmaz Bir Melodiyi Ne Yaratır?","sec1Lead":"Singable melodies keep a simple balance: many <strong>steps</strong> to the neighboring note and a few well-placed <strong>leaps</strong>. In the picture, height shows pitch and length shows duration. Leaps of a fourth or more are drawn bold.","sec1Aria":"Type of melody","sec1Options":{"steps":"Steps + One Leap","leaps":"Leaps Only"},"sec1Captions":{"steps":"<strong>Steps carry the line, the leap marks the peak.</strong> The ear follows stepwise motion like natural speech. The upward leap opens the space, then steps in the opposite direction balance it.","leaps":"<strong>Every move is a leap.</strong> The line sounds restless and is hard to remember."},"sec1ShapeTitle":"Four Classic Contours","sec1ShapeAria":"Contour","sec1ShapeOptions":{"arch":"Arch","wave":"Wave","rise":"Ascent","fall":"Descent"},"sec1ShapeCaptions":{"arch":"<strong>Arch:</strong> rises to a peak and settles calmly. The timeless classic.","wave":"<strong>Wave:</strong> moves gently up and down.","rise":"<strong>Ascent:</strong> builds energy, for example into a chorus.","fall":"<strong>Descent:</strong> sounds like a sigh and releases tension."},"sec2Tag":"2. Motif, Varyasyon & Sekans","sec2Chip":"3 Notadan Bir Şarkı Doğar","sec2Title":"Küçük Değişimle Tekrar: Akılda Kalan Ezgilerin Sırrı","sec2Lead":"A <strong>motif</strong> is the smallest recognizable musical idea, often just 3 to 5 notes with a catchy rhythm like the <em>da-da-da-daaa</em> of Beethoven’s Fifth. Good melodies do not keep adding new ideas, they <strong>develop one</strong>.","sec2Aria":"What happens to the motif","sec2Options":{"repeat":"Repetition","sequence":"Sequence","rhythm":"New Rhythm","climax":"Climax"},"sec2Captions":{"repeat":"<strong>Exact repetition:</strong> The ear loves recognition. Hearing the motif a second time already locks it into memory.","sequence":"<strong>Sequence:</strong> The same motif moves up one scale step each time, and it works downward just as well. This creates forward drive and stays familiar.","rhythm":"<strong>Rhythmic variation:</strong> The same pitches, first dotted, then syncopated with a rest. It sounds fresh and stays related.","climax":"<strong>Climax:</strong> On the third pass the melody breaks out of the pattern and reaches its highest note."},"sec3Tag":"3. Cümleleme & Soru–Cevap","sec3Chip":"Ön Cümle • Art Cümle • Nefes","sec3Title":"Müziğin Noktalama İşaretleri: Suslar Notalar Kadar Önemlidir","sec3Lead":"Without rests, a melody sounds like a text with no periods or commas. Usually 2 or 4 bars form a <strong>phrase</strong>. Two phrases often behave like a <strong>question (antecedent)</strong> and an <strong>answer (consequent)</strong>.","sec3BtnQuestion":"▶ Question","sec3BtnAnswer":"▶ Answer","sec3BtnPeriod":"▶ Question and Answer","sec3Question":"Question","sec3Answer":"Answer","sec3Caption":"<strong>Both begin the same way, only the ending differs.</strong> The question stays suspended on a note of the dominant (V), often Re or Ti: a half cadence. The rest lets it sink in, gives the voice air and leaves room for a short fill. The answer lands on the root over I: an authentic cadence.","sec4Tag":"4. Akor Sesleri vs Gerilim Sesleri","sec4Chip":"Melodi Armoniyle Buluşur","sec4Title":"Melodi Notaları Alttaki Akorlarla Nasıl Sürtüşür ve Çözülür?","sec4Lead":"Over every chord, the notes of the scale play different roles. The colored lanes show the notes of C major: <code>1</code>, <code>3</code> and <code>5</code>. Outlined notes do not belong to the chord.","sec4Aria":"Melody notes over C major","sec4Options":{"chord":"Chord Tones Only","passing":"Passing Tone","leaning":"Appoggiatura"},"sec4Captions":{"chord":"<strong>Chord tones are stable anchors.</strong> When the melody lands on them, especially on strong beats, it sounds clear and grounded, but also plain.","passing":"<strong>Passing and neighbor tones:</strong> D connects C and E. F only steps away briefly and returns to E. Both usually fall on weak beats.","leaning":"<strong>Appoggiatura (leaning tone):</strong> A lands right on the strong beat outside the chord and only then resolves one step down to G. That brief friction creates longing."},"sec5Tag":"5. Şarkı Formları & Dramatik Yay","sec5Chip":"Intro • Kıta • Nakarat • Köprü","sec5Title":"Bütün Şarkıların Mimarisi","sec5Lead":"A song joins contrasting sections into one arc. Tap a building block to see where it appears. The taller the block, the more tension, as a rough outline.","sec5Parts":[{"name":"Intro","role":"Açılış & Atmosfer","desc":"Tempoyu, tonu ve tını dünyasını tanıtır — çoğu zaman vokal girmeden ana riff veya akor döngüsüyle."},{"name":"Kıta (Verse)","role":"Hikâye & Kurulum","desc":"Sözleri daha sakin ve pest bir bölgede anlatır; ileride yükselmek için yer bırakır."},{"name":"Pre-Chorus","role":"Gerilim Rampası","desc":"2–4 ölçülük kısa geçiş; armoniyi ve melodiyi sıkıştırarak nakarata beklenti yaratır."},{"name":"Nakarat (Chorus)","role":"Doruk & Hook","desc":"Şarkının duygusal kalbi: en akılda kalıcı melodi, daha tiz alan ve en dolgun düzenleme."},{"name":"Köprü (Bridge)","role":"Kontrast & Dönüşüm","desc":"2. nakarattan sonra kalıbı bilinçli kırar (yeni akorlar, yeni kontur) ki final nakaratı yeniden parlasın."},{"name":"Outro","role":"Kapanış","desc":"Enerjiyi sakince indirir, ana motifi tekrarlar veya unutulmaz bir final akoruyla bitirir."}],"sec5FormLink":"Müzik biçimleri","sec5Note":"Modern songs mostly follow the <strong>verse–chorus form</strong> shown above. Jazz standards, musicals and many Beatles songs (like “Yesterday”) use <strong>AABA form</strong>: the main theme twice, a contrasting middle section (bridge), then back.","sec5Aria":"Song section","sec5AabaTitle":"AABA: The Other Classic Form","sec6Tag":"6. Melodi Diktesi İçin Kulak Pusulası","sec6Chip":"4 Adımlı Yöntem","sec6Title":"Egzersizlerde Melodileri Güvenle Nasıl Hatırlarsın?","sec6Steps":["<strong>1. Contour first:</strong> Where does the line rise, fall or leap? Single notes come later.","<strong>2. Start and goal:</strong> After the reference cadence, on which degree (<code>Do, Mi, Sol …</code>) does the phrase begin, and where does it land?","<strong>3. Separate rhythm from pitch:</strong> Tap or speak the pattern first, then fill in the pitches.","<strong>4. Sing it silently:</strong> What you can sing back in your head is stored. Now you can check every note calmly."],"sec6JumpSolfege":"Solfej & Derecelere Git →","sec6JumpIntervals":"Aralıklara Git →","sec6JumpRhythm":"Ritim & Ölçülere Git →","sec6JumpArranging":"Aranjmana Git →"};
const COUNTERPOINT_REFERENCE_COPY_TR = {"sec1Tag":"1. Kontrpuan nedir?","sec1Chip":"Punctus contra punctum","sec1Title":"İki melodi eşit bir sohbete girdiğinde","sec1Lead":"<strong>Counterpoint</strong> comes from the Latin <em>punctus contra punctum</em>, “point against point” (point = note). Instead of one tune with accompaniment, <strong>two or more independent lines</strong> interweave. Each stays singable on its own, and together they form coherent harmony.","sec1Aria":"Texture","sec1Options":{"homo":"Homophony","poly":"Counterpoint"},"sec1Captions":{"homo":"<strong>One line leads (vertical thinking).</strong> The other parts sit underneath as chords. Ideal when the lyrics take center stage.","poly":"<strong>Two equal lines (horizontal thinking, polyphony).</strong> Each has its own contour and rhythm. The ear can follow one voice or both together."},"sec2Tag":"2. 4 ses hareketi türü","sec2Chip":"Ses yürüyüşünün ABC’si","sec2Title":"İki ses birbirine göre nasıl hareket edebilir?","sec2Lead":"When two voices move to the next note, there are <strong>four types of motion</strong>. They decide whether the voices fuse or stay independent. The numbers below name the interval: 3 is a third, 8 an octave.","sec2Aria":"Type of motion","sec2Options":{"contrary":"Contrary","oblique":"Oblique","parallel":"Parallel","similar":"Similar"},"sec2Captions":{"contrary":"<strong>One rises, the other falls</strong> (<em>motus contrarius</em>). The heart of counterpoint: the greatest independence and space.","oblique":"<strong>One holds, the other moves</strong> (<em>motus obliquus</em>). This brings calm and orientation and is the basis for suspensions.","parallel":"<strong>Same direction, same interval</strong> (<em>motus parallelus</em>). In thirds and sixths this sounds warm and full, in fifths and octaves the voices fuse too strongly.","similar":"<strong>Same direction, different interval</strong> (<em>motus rectus</em>), here alternating thirds and sixths. Used sparingly, it keeps the balance."},"sec3Tag":"3. Uyum ve paralel beşli yasağı","sec3Chip":"Acoustics, Not Bureaucracy","sec3Title":"Kontrpuanda paralel beşli ve oktavlardan neden kaçınılır?","sec3Lead":"The rules of counterpoint have one goal: <strong>every voice should stay clearly audible and independent.</strong> Compare two upper voices over the same lower voice.","sec3Aria":"Upper voice","sec3Options":{"fifths":"Parallel Fifths","contrary":"Contrary Motion"},"sec3Captions":{"fifths":"<strong>Always 5: the upper voice becomes a copy.</strong> The ear briefly fuses both lines into a single, hollow-sounding voice. Polyphony collapses.","contrary":"<strong>Each line keeps its own profile.</strong> One reaches its highest note while the other is at its lowest. Rhythm can separate them too: when one voice rests on a long note, the other may bloom."},"sec3OvertoneTitle":"Why Fifths Fuse","sec3OvertoneText":"Every note carries a series of overtones. The simpler the frequency ratio of two notes, the more of them coincide. Linked overtones coincide, shown in just intonation above C.","sec3Groups":{"perfect":"Perfect consonance","imperfect":"Imperfect consonance","dissonant":"Dissonance"},"sec3OvertoneLabel":"Overtones of {a} and {b}: {n} of the first {max} partials of {a} coincide with {b}","sec3OvertoneCaptions":{"perfect":"Many overtones coincide, so the notes fuse. That is why voices lose their independence when they move in parallel.","imperfect":"Only a little overlaps. Thirds and sixths sound warm and colorful while both voices stay distinct. They are the backbone of counterpoint, minor thirds and sixths included.","dissonant":"Nothing overlaps in this range. The friction brings life and forward pull. In strict style it is prepared, as a passing tone or a tied suspension, and resolves by step.","fourth":"A special case: acoustically, the fourth is a consonance. Above the lowest voice, strict style still treats it as a dissonance."},"sec4Tag":"4. Fux’un 5 türü","sec4Chip":"Gradus ad Parnassum (1725)","sec4Title":"Adım adım özgür kontrpuana","sec4Lead":"Johann Joseph Fux created a training method that Haydn, Mozart and Beethoven all studied. Over a calm given melody, the <strong>cantus firmus</strong>, the second voice becomes more agile in five levels (<em>species</em>). Circled numbers are dissonances.","sec4Species":[{"name":"1. Tür","role":"1 : 1 • Notaya karşı nota","desc":"Cantus firmustaki her notaya tek bir konsonant nota. Ters hareket ve temiz aralık seçimini keskinleştirir."},{"name":"2. Tür","role":"2 : 1 • Bire karşı iki","desc":"Her temel notaya iki ikilik nota. Akıcı ritim ve zayıf vuruşta geçit disonansları ilk kez devreye girer."},{"name":"3. Tür","role":"4 : 1 • Bire karşı dört","desc":"Her temel notaya dört dörtlük nota. Geçit ve işleme notalarıyla canlı melodik yaylar doğar."},{"name":"4. Tür","role":"Senkop ve geciktirmeler","desc":"Ölçü çizgisini aşan bağlı bir konsonans kısa bir disonans sürtünmesi yaratır (örn. 7–6 veya 4–3) ve yumuşakça aşağı çözülür."},{"name":"5. Tür","role":"Floridus • Çiçekli üslup","desc":"Önceki dört türü özgürce birleştirerek akıcı, etkileyici bir karşı melodi kurar — gerçek müzik!"}],"sec4Aria":"Species","sec4Hint":"Listen for the brief friction on each new bass note: 7, then 6. This <strong>suspension</strong> effect gives chills from Palestrina and Bach to film scores.","sec5Tag":"5. Taklit, Kanon ve Füg","sec5Chip":"Tek fikir, çok ses","sec5Title":"Sesler birbirini taklit edip aynaladığında","sec5Lead":"Counterpoint becomes especially dense when the voices pass on <strong>the same theme</strong>. When voice 2 picks up the motif shortly after voice 1, this is called <strong>imitation</strong>, often at the same pitch, an octave lower or a fifth higher.","sec5Aria":"Form of imitation","sec5Options":{"canon":"Canon","fugue":"Fugue"},"sec5Theme":"Theme","sec5Countersubject":"Countersubject","sec5Captions":{"canon":"<strong>Canon: the same melody, only later.</strong> The strictest form of imitation, kept up through the whole piece, as in “Frère Jacques”. In Pachelbel’s Canon, three violins form the canon over a repeating bass.","fugue":"<strong>Fugue: answer on the fifth.</strong> One voice introduces the theme (<em>dux</em>) alone. The next answers a fifth higher (<em>comes</em>) while the first spins its own countermelody (<em>countersubject</em>). Perfected by Johann Sebastian Bach."},"sec5TransformTitle":"Transforming a Theme","sec5TransformAria":"Transformation","sec5TransformOptions":{"inversion":"Inversion","retrograde":"Retrograde","augmentation":"Augmentation"},"sec5TransformCaptions":{"inversion":"<strong>Turned upside down:</strong> Every move up becomes the same move down, mirrored at the dashed line.","retrograde":"<strong>Played backwards:</strong> The last note comes first.","augmentation":"<strong>In slow motion:</strong> Every note lasts twice as long."},"sec6Tag":"6. Bugün kontrpuan ve dinleme pusulası","sec6Chip":"Bach’tan pop ve sinemaya","sec6Title":"Kontrpuanla her gün nerede karşılaşırsın — ve onu nasıl dinlersin?","sec6Lead":"A <strong>walking bass</strong> in jazz, Paul McCartney’s bass lines with the Beatles, two answering guitars in rock, countermelodies in pop choruses or film music: the same principles apply everywhere.","sec6Steps":["<strong>1. Track one voice at a time:</strong> Silently sing the top line on the first listen, only the bass on the second.","<strong>2. Opening and closing:</strong> When the top line rises and the bass falls, you hear contrary motion bloom.","<strong>3. Feel suspensions:</strong> brief tension on strong beats that relaxes one step lower.","<strong>4. Use it yourself:</strong> Keep one voice calm when the melody is busy, and let it answer in the breathing gaps."],"sec6JumpMelody":"Melodi ve Forma Git →","sec6JumpIntervals":"Aralıklara Git →","sec6JumpChords":"Akorlara Git →","sec6JumpArranging":"Aranjmana Git →"};
const INTONATION_REFERENCE_COPY_TR = {"sec1Tag":"1. Entonasyon Nedir?","sec1Chip":"Cent ve ince ayar","sec1Title":"“Doğru ya da yanlış”tan fazlası — notayı tam yerinden yakalama sanatı","sec1Lead":"<strong>Entonasyon</strong>, bir notayı tek başına değil müzikal bağlam içinde — temel sese, akora veya topluluğa göre — tertemiz tutturmak demektir. İnce perde sapmaları <strong>cent</strong> ile ölçülür: 100 cent bir yarım sese, 1.200 cent bir oktava eşittir.","sec1LeftTitle":"Pes (alçak, − cent)","sec1LeftText":"Mat, ağır ya da “sarkık” duyulur. Koro, yaylılar ve nefeslilerde genellikle nefes desteği düştüğünde veya inen cümlelerde ortaya çıkar.","sec1RightTitle":"Tiz (yüksek, + cent)","sec1RightText":"Sıkışık, gergin ya da keskin duyulur. Çoğunlukla fazla baskı, hava veya kas gerginliğinden kaynaklanır — özellikle tiz bölgede ve yüksek seslerde.","sec1BtnFlat":"▶ Pes (−25 ct)","sec1BtnClean":"▶ Temiz (0 ct)","sec1BtnSharp":"▶ Tiz (+25 ct)","sec2Tag":"2. Vurumları (Dalgalanmayı) Duymak","sec2Chip":"Akustik pusula","sec2Title":"Kulak akortsuzluğu neden “dalgalanma” olarak hisseder?","sec2Lead":"İki ses birbirine göre azıcık akortsuz olduğunda ses dalgaları sırayla birbirini güçlendirir ve zayıflatır; buna <strong>vurum (beating)</strong> denir. Sapma büyüdükçe titreşim hızlanır. Nota temiz noktaya yaklaştıkça dalgalanma yavaşlar ve dingin bir parıltıda kaybolur. Hız perdeye de bağlıdır: La4'te (440 Hz) 30 sent saniyede yaklaşık 8, 10 sent yaklaşık 2,5 vurum verir; bir oktav peste bunun yarısı.","sec2Facts":[{"name":"±30–35 ct (belirgin)","desc":"Hızlı ve huzursuz titreme — duyması kolaydır, başlangıç için idealdir."},{"name":"±15–20 ct (orta)","desc":"Sesin üzerinde yumuşak bir tremolo gibi net biçimde duyulan nabız."},{"name":"±5–10 ct (ince)","desc":"Yavaş, sakin dalgalanma — koro, orkestra ve stüdyo için hassas bölge."},{"name":"0 ct (oturmuş)","desc":"Sakin parlaklık ve açık rezonans — ses adeta “yerine oturur”."}],"sec2BtnFast":"▶ Hızlı vurum (+30 ct)","sec2BtnSlow":"▶ Yavaş dalgalanma (+10 ct)","sec2BtnLocked":"▶ Yerine oturmuş (0 ct)","sec3Tag":"3. Doğal Akort vs. Eşit Tampereman","sec3Chip":"5 : 4 neden oturur?","sec3Title":"Akorda “temiz” tınlamak piyanodan farklıdır","sec3Lead":"Piyano, 24 tonun tamamının eşit çalışması için <strong>eşit tampereman</strong> kullanır (her yarım ses tam 100 cent). İnsan sesi, yaylılar ve nefesliler her notayı anlık ayarlayabilir; akorları doğuşkanların vurumsuz örtüştüğü <strong>doğal (saf) entonasyonla</strong> tınlatır:","sec3Ratios":[{"name":"Oktav (2 : 1)","offset":"0 ct","desc":"İki sistemde de birebir aynı — tamamen sakin, açık ve sürtünmesiz."},{"name":"Tam Beşli (3 : 2)","offset":"+2 ct","desc":"Piyanodan yalnızca 2 cent daha geniş — her topluluğun sağlam omurgası."},{"name":"Büyük Üçlü (5 : 4)","offset":"−14 ct","desc":"Piyanodan hissedilir derecede daha pes! Majör akorda o sıcak, ışıklı oturma hissini bu yaratır."},{"name":"Küçük Üçlü (6 : 5)","offset":"+16 ct","desc":"Piyanodan hissedilir derecede daha tiz — minör akorlara boğukluk yerine berrak dinginlik verir."}],"sec3Note":"<strong>Alıştırma için önemli:</strong> Entonasyon Çalıştırıcısı’nda dem sesine veya akora göre <em>doğal akort</em> “temiz” sayılır — tıpkı koroların, yaylıların ve nefeslilerin gerçekte yaptığı gibi.","sec3BtnThirdEt":"▶ Eşit tampereman büyük 3’lü (+14 ct)","sec3BtnThirdJust":"▶ Doğal büyük 3’lü (5 : 4)","sec3BtnChordCompare":"▶ Majör akor: eşit → doğal","sec4Tag":"4. Bağlama Göre Entonasyon","sec4Chip":"Armoni ve melodi","sec4Title":"Aynı nota görevine göre farklı ince ayar ister","sec4Lead":"İyi entonasyon katı değildir; müzisyenler sürekli <strong>dikey</strong> (akor) ve <strong>yatay</strong> (melodi) dinleme arasında denge kurar:","sec4Items":["<strong>Akor üçlüleri (dikey):</strong> Uzun majör akorlarda büyük üçlüyü hafifçe gevşet (−14 ct), minör akorlarda küçük üçlüyü nazikçe yükselt (+16 ct); dalgalanma kaybolana kadar dinle.","<strong>Yeden sesler (yatay):</strong> Melodi içinde yeden ses (ör. Do’ya giden Si) çoğu zaman hedef sese doğru hafifçe yukarı çekilir — bu melodik çekimi güçlendirir.","<strong>Temel ses ve beşli çapa gibidir:</strong> Bas ve beşli zemini taşır. Onlar sabit durduğunda üçlüler ve altılılar neredeyse kendiliğinden yerleşir.","<strong>Gürlük ve bölge:</strong> Ses yükseldikçe veya tizlere çıkıldıkça tizleşme eğilimi artar — rahat kal ve aşağıya, basa doğru dinle."],"sec4BtnChordSharp":"▶ Majör akor: 3’lü tiz (saf üçlüye göre +18 ct)","sec4BtnChordJust":"▶ Majör akor: doğal akort","sec4BtnMinorJust":"▶ Minör akor: doğal akort","sec5Tag":"5. Pratikteki Tipik Tuzaklar","sec5Chip":"Ses, yaylılar, nefesliler","sec5Title":"Farklı çalgıların özellikle dikkat ettiği noktalar","sec5Lead":"Her çalgının kendine özgü entonasyon eğilimleri vardır; bunları bilmek kulakla anında düzeltme yapmayı kolaylaştırır:","sec5Tips":[{"name":"Şan ve Koro","desc":"İnen ezgiler ve uzun tutulan notalar pesleşmeye yatkındır; bitiş akorundaki büyük üçlüyü ise yukarı itmek yerine rahat bırakmak gerekir."},{"name":"Yaylılar (Keman, Çello …)","desc":"Boş telleri saf beşli referansı olarak kullan ve pozisyon değiştirirken hedef sesi basmadan önce içinden duy."},{"name":"Nefesliler (Tahta ve Bakır)","desc":"Ağızlık, hava akışı ve oda sıcaklığı belirli notaları kaydırır — dem sesiyle çalışmak otomatik dengeleme refleksi kazandırır."},{"name":"Gitar ve Perdeler","desc":"Fazla bastırmak veya teli yana çekmek sesi tizleştirir; parmağı perde demirinin hemen arkasına hafif baskıyla koy."}],"sec6Tag":"6. İnce Kulaklar İçin Çalışma Pusulası","sec6Chip":"Pratik strateji","sec6Title":"4 Adımda Güvenli Entonasyon","sec6Lead":"İnce entonasyon doğuştan gelen bir mucize değil, düzenli alışkanlıktır — sabit bir referans ses üzerinde günde birkaç dakika kulağı belirgin biçimde keskinleştirir:","sec6Steps":["<strong>1. Önce zeminin oturmasını bekle:</strong> Karar vermeden önce dem sesini veya akoru bir an içine al — tekil bir perde değil, sakin “yerine oturma”yı ara.","<strong>2. Hafifçe mırıldan:</strong> Emin olamadığında önce referansı, sonra hedef sesi mırıldan — beden çoğu zaman sesin yukarı mı aşağı mı gitmek istediğini hemen hisseder.","<strong>3. Kulaklık ve orta ses seviyesi:</strong> Özellikle ±5–15 cent aralığında ince vurumlar kulaklıkla telefon hoparlöründen çok daha net duyulur.","<strong>4. Dem Sesi + Çalıştırıcıyı birleştir:</strong> <em>Dem Sesi ve Referans Ton</em> aracıyla yavaş gamlar çal veya söyle, ardından <em>Entonasyon Çalıştırıcısı</em>’nda Seviye 1’den 5’e kulağını incelt."],"sec6JumpIntervals":"Aralıklara Git →","sec6JumpVocals":"Ses ve Şan’a Git →","sec6JumpPhysics":"Fizik ve Ses’e Git →","sec6JumpTemperament":"Makale: Tampereman ve Koma →"};
const TABLATURE_REFERENCE_COPY_TR = {"sec1Tag":"1. Altı Çizgi, Altı Tel","sec1Chip":"İnce tel üstte","sec1Title":"Gitar Klavyesinin Resmi","sec1Lead":"<strong>Tablatür</strong>, kısaca <strong>tab</strong>, gitarda parmaklarını nereye koyacağını gösterir. Her çizgi bir teldir: en üstte ince ve tiz <strong>e teli</strong>, en altta kalın ve pes <strong>E teli</strong>.","sec1Memory":"<strong>Aklında kalsın:</strong> Gitarı teller tavana bakacak şekilde kucağına yatır. Senin baktığın yerden tiz e teli artık en uzakta, yani üstte; tıpkı tabdaki gibi.","sec1FigTitle":"Do majör akoru: önce tek tek, sonra birlikte","sec1FigText":"Soldan: A teli 3. perde, D teli 2. perde, G teli boş, {h} teli 1. perde, tiz e teli boş. En sağda beşi aynı anda tınlar.","sec1BtnSeq":"Tek tek","sec1BtnAll":"Birlikte","sec1Points":["Soldaki harfler tellerin adlarıdır: E Mi, A La, D Re, G Sol, B Si demektir. Birçok tab bunları yazmaz.","Baştaki “TAB” yalnızca şunu söyler: Bu bir tablatür, porte değil."],"sec2Tag":"2. Sayıları Okumak","sec2Chip":"Perde, parmak değil","sec2Title":"Her Sayı Bir Perdedir","sec2Lead":"Sayı, tele hangi <strong>perdede</strong> basacağını söyler. Perdeler, saptaki metal çubukların arasındaki alanlardır. Gitarın başından itibaren sayılır.","sec2Points":["<strong>3</strong> şu demektir: 3. perdeye bas. Hangi parmağı kullanacağın yazmaz.","<strong>0</strong> boş tel demektir: basmadan çek.","<strong>x</strong> susturulmuş demektir: Tele yalnızca dokunursun, tık sesi çıkar.","<strong>Yan yana</strong> sırayla demektir, soldan sağa. <strong>Üst üste</strong> aynı anda demektir.","Bir çizgide sayı yoksa o teli çalmazsın."],"sec2FigTitle":"Takip etmek için kısa bir riff","sec2FigText":"Şöyle başlar: A teli iki kez boş, A teli 3. perde, D teli boş. Sonunda iki tel aynı anda tınlar. İşaret, nerede olduğunu gösterir.","sec2Btn":"Riffi dinle","sec3Tag":"3. Tab mı, Akor Şeması mı, Nota mı?","sec3Chip":"Üç yazım biçimi","sec3Title":"Üç Kez Aynı La Minör Akoru","sec3Lead":"Burada tab ve notalar akoru ses ses gösterir. Akor şeması ise hepsini bir arada gösterir.","sec3Btn":"Dinle","sec3TabTitle":"Tab","sec3TabText":"<strong>Gösterir:</strong> tel, perde ve sıra. <strong>Eksik olan:</strong> nota adları ve çoğu zaman ritim.","sec3GripTitle":"Akor şeması","sec3GripLabel":"La minör akor şeması, pes E telinden başlayarak: çalma, boş, 2. perde, 2. perde, 1. perde, boş","sec3GripText":"<strong>Gösterir:</strong> akorun tamamı. Teller dikey durur, pes E teli soldadır, x çalma demektir. <strong>Eksik olan:</strong> sıra ve ritim.","sec3NotesTitle":"Notalar","sec3NotesText":"<strong>Gösterir:</strong> her çalgı için ses yüksekliği ve süre. <strong>Eksik olan:</strong> sesi hangi telde çalacağın.","sec3Tool":"Gitar klavyesinde her akoru tab olarak da görebilirsin. Orada “Tab olarak” düğmesine dokun.","sec4Tag":"4. Tabda Ritim","sec4Chip":"Bazen var, bazen yok","sec4Title":"Aynı Sayılar, Başka Ritim","sec4Lead":"Sayılar neyi çalacağını söyler ama ne kadar süreceğini söylemez. Bunun için üç çözüm görürsün:","sec4Points":["<strong>Ritim yok:</strong> İnternetteki birçok tab böyledir. Sayıların aralığı olsa olsa bir ipucudur.","<strong>Tabda nota sapları:</strong> Çizgiler ve kirişler sayıların hemen yanında ya da çizgilerin altındadır.","<strong>Üstte notalar:</strong> Porte ritmi, tab ise nereye basacağını gösterir."],"sec4LegendTitle":"Lauscher böyle yazar","sec4LegendText":"Soldan: saplı <strong>dörtlük</strong>, kirişli iki <strong>sekizlik</strong>, daireli ve saplı <strong>ikilik</strong>, daireli ve sapsız <strong>birlik</strong>. Kesin bir kural yoktur, başka kitaplar farklı yazar.","sec4ATitle":"Ritim A","sec4AText":"İki dörtlük, iki sekizlik, bir dörtlük.","sec4ABtn":"Ritim A’yı dinle","sec4BTitle":"Ritim B","sec4BText":"Dört sekizlik, sonra bir ikilik.","sec4BBtn":"Ritim B’yi dinle","sec4Tip":"<strong>İpucu:</strong> Önce dinle, sonra çal. Tını kulağına yerleşince tabın sana yalnızca yerini göstermesi yeter.","sec4Article":"Makale: Bu Tab Doğru mu? →","sec5Tag":"5. Çalış İşaretleri","sec5Chip":"Basılı ve internette","sec5Title":"Bir Ses Nasıl Çalınır","sec5Lead":"Sayıların yanındaki işaretler çalış tekniğini gösterir. Resimde basılı işareti, adın yanında ise internet tablarındaki yazımı görürsün.","sec5Hammer":"Yalnızca ilk sesi çek. İkincisi için bir parmağını tele vur.","sec5Pull":"Yalnızca ilk sesi çek. Sonra parmağını telden çekerek kaldır, daha pes ses tınlar.","sec5Slide":"Parmak tel üzerinde sonraki sayıya kayar, yukarı ya da aşağı.","sec5Bend":"Ses tizleşene kadar teli yana doğru it. ½ şu demektir: yarım ses daha tiz.","sec5Vibrato":"Basan parmak teli hafifçe oynatır, ses dalgalanır.","sec5Palm":"Elinin kenarı köprünün yanında tellere hafifçe dayanır. Ses kısa ve boğuk çıkar.","sec5MuteName":"Susturulmuş ses","sec5Mute":"Saptaki el tele yalnızca dokunur. Net bir ses değil, tık sesi duyulur.","sec5Note":"İnternet tabları tek tip değildir. Çoğu zaman başta ya da sonda bir işaret açıklaması bulunur.","sec6Tag":"6. Akort ve Kapo","sec6Chip":"Genellikle başta yazar","sec6Title":"Önce Akort, Sonra Çalma","sec6Lead":"Bir şey yazmıyorsa <strong>standart akort</strong> geçerlidir, pesten tize: E A D G {h} e. Farklı bir akort ya da kapo genellikle tabın başında yazar.","sec6FigTitle":"Drop D","sec6FigText":"Pes E teli bir tam ses aşağıya, D’ye (Re) akort edilir. Böylece en pes üç telde güçlü akorları tek parmakla çalarsın.","sec6Points":["<strong>Kapo varsa</strong> sayılar kapodan itibaren sayılır: 0 kapoda başlayan teldir, 2 kapodan sonraki ikinci perdedir.","Kapo 2. perdedeyse her şey iki yarım ses daha tiz tınlar. Sayılar aynı kalır."],"sec7Tag":"7. Bas ve Diğer Çalgılar","sec7Chip":"Çizgi = tel","sec7Title":"Dört Tel, Dört Çizgi","sec7Lead":"Birçok telli çalgı için tab vardır, genellikle her tele bir çizgi düşer. <strong>Bas</strong> gitarda dört çizgi vardır: üstte tiz G teli, altta pes E teli.","sec7FigTitle":"Do majör bas yürüyüşü","sec7FigText":"Telefonda pes sesleri kulaklıkla daha iyi duyarsın.","sec7Btn":"Bas yürüyüşünü dinle","sec7Points":["<strong>Ukulele:</strong> onda da dört çizgi var, alttan G C E A. G genellikle tiz akort edilir; o zaman en alttaki çizgi en pes tel değildir.","<strong>Bir oktav pes:</strong> Gitar ve bas, yazılı notalarından bir oktav daha pes tınlar. Tab için bu fark etmez, çünkü o nereye basacağını gösterir."],"linkTitle":"Gitar ve Bas için Tablar","linkText":"Notaların yanında tablatür de vardır: Çizgiler telleri, sayılar perdeleri gösterir.","linkBtn":"Bilgi: Tablatür →"};
const SOLFEGE_STEPS_TR = [{"syllable":"Do","degree":"1. derece (tonik)","semitones":0,"resolvePath":[0],"resolveDesc":"Zaten evde, tonik üzerinde dinleniyor (Do'yu tekrarlamak kararlılığı pekiştirir)","color":"sage","character":"Sağlam, huzurlu, eve varış","desc":"Diğer her derece gerilimini yalnızca Do ile olan ilişkisinden alır. Bir melodi Do'ya konduğunda kulağın sonunda derin bir nefes alır."},{"syllable":"Re","degree":"2. derece (üst-tonik)","semitones":2,"resolvePath":[2,0],"resolveDesc":"Aşağıya, toniğe çözülür: Re → Do","color":"peach","character":"Havada, meraklı, yola çıkmış","desc":"Re, Do ile Mi arasına yerleşir. Bir cümleyi Re'de bitirmek açık ve soru sorar gibi duyulur: doğal olarak Do'ya doğru eğilir."},{"syllable":"Mi","degree":"3. derece (büyük üçlü)","semitones":4,"resolvePath":[4,2,0],"resolveDesc":"Dizi boyunca sakince aşağı iner: Mi → Re → Do","color":"sage","character":"Sıcak, parlak, güven verici, dengeli","desc":"Mi, tonun majör karakterini belirler. Eve dönmek için Re üzerinden sakince süzülerek tonik Do'ya ulaşır."},{"syllable":"Fa","degree":"4. derece (subdominant)","semitones":5,"resolvePath":[5,4,2,0],"resolveDesc":"Aşağıya, toniğe çözülür: Fa → Mi → Re → Do","color":"peach","character":"Ağırbaşlı, yaslanan, aşağı çekilen","desc":"Fa, Mi'nin yalnızca bir yarım ton üzerindedir! Bu dar adım güçlü bir aşağı çekim yaratır: Fa önce Mi'ye düşer, sonra Re üzerinden Do'ya iner."},{"syllable":"Sol","degree":"5. derece (dominant)","semitones":7,"resolvePath":[7,9,11,12],"resolveDesc":"Üst toniğe doğru tırmanır: Sol → La → Ti → Do","color":"sage","character":"Işıltılı, açık, sağlam, ikinci dayanak","desc":"Sol'den itibaren oktavın üst yarısı tiz Do'ya doğru ivmelenir (Sol → La → Ti → Do)."},{"syllable":"La","degree":"6. derece (ilgili minör)","semitones":9,"resolvePath":[9,11,12],"resolveDesc":"Üst toniğe doğru tırmanır: La → Ti → Do","color":"lilac","character":"Lirik, yumuşak, hafifçe tatlı-acı","desc":"La aynı zamanda ilgili minör dizinin kök sesidir. Majör tonal işitmede La, tiz Do'ya ulaşmak için yeden ses Ti (Si) üzerinden geçer."},{"syllable":"Ti","degree":"7. derece (yeden ses)","semitones":11,"resolvePath":[11,12],"resolveDesc":"Yeden sesin doğrudan mıknatıslı çözümü: Ti → Do","color":"peach","character":"Mıknatıslı, acil, yukarıya gerilmiş","desc":"Ti (Si), tiz Do'nun yalnızca bir yarım ton altında durur. Dizideki hiçbir nota, Ti → Do kadar şiddetle çözülmeyi istemez!"}];
const SOLFEGE_STEPS_MINOR_TR = [{"syllable":"Do","degree":"1. derece (Tonik)","semitones":0,"resolvePath":[0],"resolveDesc":"Zaten minör toniğin üzerinde duruyor (Do, sağlamlığı doğrulamak için tekrar çalınır)","color":"sage","character":"Ciddi bir yuva, karanlık dinlenme noktası","desc":"Minörde de Do her şeyin geri döndüğü tonik olarak kalır. Do – Me – Sol minör akoru bu yuvayı majöre göre daha koyu ve ciddi renklendirir."},{"syllable":"Re","degree":"2. derece (Süpertonik)","semitones":2,"resolvePath":[2,0],"resolveDesc":"Toniğe aşağı doğru çözülür: Re → Do","color":"peach","character":"Huzursuz, arayan, bir iç çekiş gibi","desc":"Re, Do’nun bir tam ses üstündedir. Hemen üstünde daha pes Me geldiği için minörde Re daha dar ve huzursuz duyulur – yeniden Do’ya iner."},{"syllable":"Me","degree":"♭3. derece (minör üçlü)","semitones":3,"resolvePath":[3,2,0],"resolveDesc":"Gam boyunca iner: Me → Re → Do","color":"lilac","character":"Melankolik, sıcak ve koyu, düşünceli","desc":"Me, tonu minör yapan küçük üçlüdür – majördeki Mi’den tam yarım ses pes. Bu tek nota bütün sesi hüzünlü ya da düşünceli renklendirir."},{"syllable":"Fa","degree":"4. derece (Alt dominant)","semitones":5,"resolvePath":[5,3,2,0],"resolveDesc":"Toniğe aşağı doğru çözülür: Fa → Me → Re → Do","color":"peach","character":"Ağır, yakınan, aşağı çekilen","desc":"Minörde Fa, Me’nin bir tam ses üstündedir. Minör alt dominantı (iv) taşır ve Me ile Re üzerinden Do’ya iner."},{"syllable":"Sol","degree":"5. derece (Dominant)","semitones":7,"resolvePath":[7,8,10,12],"resolveDesc":"Üst toniğe doğru çıkar: Sol → Le → Te → Do","color":"sage","character":"Sağlam, açık, ikinci çapa","desc":"Beşli majörde ve minörde aynıdır. Sol’den itibaren çizgi minör gamın üst yarısından tiz Do’ya çıkar."},{"syllable":"Le","degree":"♭6. derece (minör altılı)","semitones":8,"resolvePath":[8,10,12],"resolveDesc":"Üst toniğe doğru çıkar: Le → Te → Do","color":"lilac","character":"Özlem dolu, acılı, dramatik","desc":"Le, Sol’ün yalnızca yarım ses üstündedir, bu yüzden güçlü biçimde aşağı çeker (Le → Sol) – yakınan minör melodilerin tipik özelliği. Burada Te üzerinden tiz Do’ya giden yolu duyarsın."},{"syllable":"Te","degree":"♭7. derece (minör yedili)","semitones":10,"resolvePath":[10,12],"resolveDesc":"Üst toniğe yukarı doğru çözülür: Te → Do","color":"peach","character":"Yumuşak, modal, yeden baskısı yok","desc":"Te, tiz Do’nun bir tam ses altındadır ve bu yüzden majördeki Ti’den çok daha az iter. Güçlü bir bitiş için armonik minör bu dereceyi yeniden Ti’ye yükseltir – onu kadanstaki majör V akorunda duyarsın."}];
const KNOWLEDGE_ARTICLES_TR = [{"id":"art-why-ear-training","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 8.5a6 6 0 1 1 11.4 2.5c-.6 1.3-1.4 1.9-1.9 3.1-.4 1-.5 2.4-1.7 3.2A2.5 2.5 0 0 1 10 15\"/><path d=\"M10.5 8.5a2.2 2.2 0 0 1 4 1.2c0 .9-.6 1.4-1 2.2\"/><path d=\"M19.5 6.5a8 8 0 0 1 0 7\"/></svg>","badgeClass":"badge-sage","title":"Neden kulak eğitimi?","subtitle":"Eğitilmiş bir kulak neleri mümkün kılar, kimin işine yarar ve nasıl başlanır?","tag":"Temeller & motivasyon","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Neden kulak eğitimi?</span>
        <h2>Hayal gücünle çalgın arasındaki köprü</h2>
        <p class="article-lead">
          Başına mutlaka gelmiştir: zihninde harika bir melodi dönüyor ya da sevdiğin bir şarkıyı dinliyorsun, ama çalgının başına geçince doğru notaları deneme yanılmayla arıyorsun. <strong>Kulak eğitimi (işitme eğitimi)</strong> bu iki dünyayı birleştirir; motifleri, armonik gerilimleri ve ritmik yapıları duyduğun anda berraklaştırır.
        </p>

        <h3>Sana hangi somut becerileri kazandırır?</h3>
        <ul class="article-steps-list">
          <li><strong>Melodileri ve şarkıları daha hızlı çıkarmak:</strong> Her notayı rastgele aramak yerine atlayışları anında tanırsın (<em>«Bu çıkıcı bir tam beşli!»</em>) ve tanıdık yürüyüşleri hemen yakalarsın (<em>«Bu I–V–vi–IV!»</em>).</li>
          <li><strong>Daha özgür çalmak, doğaçlama yapmak ve bestelemek:</strong> Bir subdominantın, yeden sesin ya da senkopun etkisini duyduğun anda grupla çalmak, şarkı yazmak ve DAW'da düzenleme yapmak kendiliğinden akar.</li>
          <li><strong>Daha iyi entonasyon ve birlikte çalma uyumu:</strong> Sesinin ya da telinin tam tınıda olup olmadığını, iki tınının nasıl kaynaştığını ve grubun «groove» merkezini çok daha erken fark edersin.</li>
          <li><strong>Notaları ve akor yürüyüşlerini içinden duymak:</strong> Bir akor dizisi artık kâğıttaki mürekkepten ibaret kalmaz; parmaklarını koymadan önce onu zihninde duyarsın.</li>
        </ul>

        <h3>Bu çalışma kimler için faydalıdır?</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Yeni başlayanlar &amp; meraklılar (8 yaşından itibaren)</h5>
            <p>Akademik solfej ya da uzun yıllar eğitim gerekmez. Merakla dinleyip doğrudan karşılaştırarak öğrenir, ilk günden gerçek bir müzik sezgisi geliştirirsin.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Çalgıcılar &amp; şarkıcılar</h5>
            <p>Gitar, piyano ya da üflemeli çalgılarda notaya bağımlı kalmadan özgürleşmek, koroda veya grupta armonik duyuşu keskinleştirmek için idealdir.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Besteciler, beatmaker'lar &amp; prodüktörler</h5>
            <p>Stüdyoda akor yürüyüşlerini, bas çizgilerini, davul groove'larını ve miksteki frekans dengelerini yakalamayı ciddi biçimde hızlandırır.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>İleri düzey müzisyenler &amp; sınavlar</h5>
            <p>Triton ikameleri, 15 kromatik aralık, aksak ölçüler, hassas EQ farkları ve solfejde modülasyonlara kadar ilerleyebilirsin.</p>
          </div>
        </div>

        <h3>Büyük efsane: «Mutlak kulak» şart mı?</h3>
        <p>
          <strong>Kesinlikle hayır!</strong> Mutlak kulak (hiçbir referans olmadan tek bir notanın adını söylemek) nadirdir ve günlük müzik pratiğinde nadiren gerekir. Canlı müziğin neredeyse tamamı <strong>göreceli (işlevsel) kulağa</strong> dayanır: seslerin ve akorların <em>birbirleriyle</em> nasıl ilişki kurduğuna.
        </p>

        <div class="article-highlight-box">
          <h4>Hemen dene: Kulağın bağlamı zaten hissediyor</h4>
          <p>İster Do majör ister Fa majör olsun, bir tonalite kurulduğu anda dominantın (<strong>V</strong>) çekimini ve toniğe (<strong>I</strong>) dönmenin verdiği rahatlamayı doğal olarak hissedersin:</p>
          <button class="btn-tool" data-play-progression="I,IV,V7,I">▶ Tam kadansı dinle (I – IV – V7 – I)</button>
        </div>

        <h3>Düzenli ilerlemek (10 dakikalık rutin)</h3>
        <ul class="article-steps-list">
          <li><strong>Kısa ve sık çalışma her zaman kazanır:</strong> Haftada dört kez odaklanarak yapılan 5–10 dakika, pazar günü yapılan iki saatlik maratondan çok daha etkilidir.</li>
          <li><strong>Bedenini dahil et:</strong> Hedef notayı hafifçe mırıldan, ayağınla vuruşu tut ve bir hatadan sonra <strong>Senin seçimin</strong> ile <strong>Aranan</strong> düğmelerini karşılaştır.</li>
          <li><strong>Baskı yerine merak:</strong> Her hata en az doğru cevap kadar öğreticidir; kulağı şekillendiren şey iki sesi yan yana doğrudan karşılaştırmaktır.</li>
        </ul>
      </div>
    `},{"id":"art-talking-about-music","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z\"/><path d=\"M9.5 10v3\"/><path d=\"M12.5 8.5v6\"/><path d=\"M15.5 10.5v2\"/></svg>","badgeClass":"badge-peach","title":"Müzik hakkında nasıl konuşulur?","subtitle":"Teori jargonu olmadan duyguları, imgeleri ve izlenimleri rahatça paylaşmak","tag":"Dinleme & sohbet","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Algı &amp; ifade</span>
        <h2>Notalar, akorlar ve teknik terimler olmadan müzikten konuşmak</h2>
        <p class="article-lead">
          Bir parça seni derinden etkiliyor, diken üstünde tutuyor ya da zihninde koca bir manzara çiziyor; ama biri <em>«Eee, nasıl buldun?»</em> diye sorduğunda ağzından sadece <em>«Fena değil»</em> ya da <em>«Bana göre değil»</em> çıkıveriyor. Dinlediğimizi kelimelere dökmek neden bu kadar zor ve bunu nasıl doğal biçimde başarabiliriz?
        </p>

        <p>
          Pek çok kişi teknik terimleri ya da solfeji bilmediği için geri durur. Oysa arkadaşlar arasında, derste veya provada güzel bir müzik sohbetinin teknik <strong>neden</strong>'e neredeyse hiç ihtiyacı yoktur. Önemli olan <strong>ne</strong> olduğudur: Kulağına ne ulaşıyor? İçinde ne kıpırdıyor? Ses baştan sona nasıl dönüşüyor?
        </p>

        <div class="k-song-ref">
          <strong>Bilmekte fayda var:</strong> Büyük orkestra şefleri, film müziği bestecileri, ses mühendisleri ve koro şefleri bile her gün <em>duyusal imgeler</em> kullanır. <em>«Başlangıç yoğun bir sis gibi, sonra ortada birden bir pencere açılıyor»</em> demek, kuru birkaç teknik terimden çoğu zaman çok daha fazlasını anlatır.
        </div>

        <h3>1. Altın kural: Yargıdan algıya geçmek</h3>
        <p>
          <em>«Sıkıcı»</em>, <em>«tuhaf»</em> ya da <em>«harika»</em> gibi kestirme yargılar sohbeti kapatır çünkü gerçekte ne duyduğunu anlatmaz. Oysa bir <strong>algıyı</strong> paylaşmak, 3 basit dayanakla sohbeti hemen açar:
        </p>
        <ul class="article-steps-list">
          <li><strong>Parçanın neresinde?</strong> Anı işaret et: <em>«En başta»</em>, <em>«Ortada yükselirken»</em>, <em>«Finalden hemen önce»</em> ya da <em>«O ani duraksamada.»</em></li>
          <li><strong>Orada ne hissediyorum?</strong> Kendi deneyiminle konuş: <em>«Bana … gibi geliyor»</em>, <em>«Sanki … hissi uyandırıyor»</em>, <em>«Orada bir çekim duyuyorum…»</em></li>
          <li><strong>Hangi günlük imge tam oturuyor?</strong> Mekân, ışık, dokunma veya hareketten kelimeler ödünç al: <em>«dar»</em>, <em>«sıcak»</em>, <em>«soluksuz»</em>, <em>«sonunda derin bir nefes vermek gibi.»</em></li>
        </ul>

        <h3>2. Dinlediklerini tarif etmek için altı günlük boyut</h3>
        <p>
          Akademik bir sözlüğe gerek yok: dinlerken hissettiğin neredeyse her şey herkesin anladığı bu altı duyusal alana girer:
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>A. Atmosfer &amp; duygu nüansları</h5>
            <p>«Neşeli / hüzünlü» kalıbının bir adım ötesine geç: <em>dingin, nostaljik, mağrur, oyuncu, tedirgin, kırılgan, vakur, ironik, ayakları yere basan</em> ya da <em>tatlı-acı</em> mı? Zıtlıklar harika işler: <em>«Dışı parlak ama içi yorgun.»</em></p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>B. Mekân, yakınlık &amp; yoğunluk</h5>
            <p>Pasaj dar mı yoksa geniş mi hissettiriyor? Faydalı çiftler: <em>sıkışık, ağır, yüklü, yoğun</em> karşısında <em>geniş, ferah, şeffaf, açık</em>; ya da <em>kulağın dibinde fısıldanan</em> karşısında <em>büyük bir salonda uzaklardan yankılanan</em>.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>C. Renk, sıcaklık &amp; doku</h5>
            <p>Sese dokunduğunu ya da onu gördüğünü hayal et: <em>sıcak, altın rengi, kadifemsi, mat, topraksı, dumanlı, yumuşak</em> mı; yoksa <em>serin, kristal, gümüşi, göz alıcı, keskin, pürüzlü, gevrek, metalik</em> mi? Ağırlığı da düşün: <em>taş gibi ağır</em> vs. <em>tüy gibi hafif</em>.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>D. Hareket, ivme &amp; denge</h5>
            <p>Bedeninin nasıl tepki verdiğini izle: <em>ileri iten, sıçrayan, sürüklenen, tereddütlü, sallanan, döngüsel, nefes nefese, sağlam basan</em>. Kendine sor: <em>İleri mi itiyor, yumuşakça sallıyor mu yoksa zamanı mı donduruyor?</em></p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>E. Akış eğrisi, gerilim &amp; nefes</h5>
            <p>Müzik küçük bir hikâye anlatır: <em>hızlanma, bekleyiş, dönüm noktası, ani rahatlama, geri çekilme, sönen yankı, havada kalan soru, dinginliğe dönüş</em>. <em>«Burada nefesimi tutuyorum»</em> dediğinde herkes anlar.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>F. Sesler arası diyalog</h5>
            <p>Çalgıların adını bilmeden de rollerini anlatabilirsin: <em>«Bir ses öne çıkıp konuşurken diğerleri yumuşak bir halı dokuyor»</em>, <em>«birbirlerine top atar gibi»</em>, <em>«tek bir blok halinde»</em> ya da <em>«herkes kendi telinden çalıyor.»</em></p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Ses deneyi: Teori olmadan zıtlıkları dinle</h4>
          <p>On saniyeliğine teoriyi unut ve her çiftte hangi <strong>somut hissin</strong> ortaya çıktığına dikkat et:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-dense">▶ Sıkı &amp; yoğun</button>
            <button class="btn-tool" data-play-custom="talk-open">▶ Geniş &amp; ferah</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-warm">▶ Sıcak &amp; kadifemsi</button>
            <button class="btn-tool" data-play-custom="talk-sharp">▶ Parlak &amp; keskin</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="talk-drive">▶ İleri iten</button>
            <button class="btn-tool" data-play-custom="talk-float">▶ Süzülen &amp; askıda</button>
          </div>
        </div>

        <h3>3. Sohbeti kolaylaştıranlar ve tıkayanlar</h3>
        <p>
          Bazı alışkanlıklar, özellikle farklı müzik geçmişine sahip dinleyiciler arasında, sohbeti farkında olmadan tıkar ya da yanlış anlaşılmalara yol açar.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Tıkayıcı &amp; belirsiz</h5>
            <p><strong>Boş etiketler:</strong> «Güzel / kötü / ucuz / profesyonel / müzik dışı.» Bunlar karşındakini gerçekte ne duyduğunu tahmin etmeye zorlayan yargılardır.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Açık &amp; net</h5>
            <p><strong>Gelişimi tarif etmek:</strong> «Yumuşak başlangıç beni hemen içine çekti ama ortada biraz fazla acele ediyor gibi geldi ve kulağıma sertleşti.»</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Yanıltıcı teknik terimler</h5>
            <p>«Sürtünüyor» ya da «yumuşaklık eksik» demek isterken «detone», «atonal», «patlıyor» veya «fazla dinamik» gibi kelimeler kullanmak: profesyoneller bu terimlere çok kesin anlamlar yükler.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Samimi günlük imgeler</h5>
            <p>Yalın kal: «Teknik adını bilmiyorum ama bu noktada iki keskin kenar yumuşamadan önce birbirine sürtünüyor gibi hissediyorum.»</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Kişilere veya türlere yargı</h5>
            <p>«Sıfır duygu» ya da «tam asansör müziği / ticari». Kişileri veya türleri yaftalamak merakı anında söndürür.</p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Dokuyu &amp; zıtlığı adlandırmak</h5>
            <p>«Bu bölüm bana o kadar pürüzsüz ve tekdüze akıyor ki dikkatimi yakalayacak küçük bir sürpriz ya da çıkıntı arıyorum.»</p>
          </div>
        </div>

        <h3>4. Fikir çevirmeni: Belirsizden canlı berraklığa</h3>
        <p>
          Çoğu zaman tek bir somut imge, bulanık bir hissi herkes için kristal netliğine kavuşturmaya yeter:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Bunun yerine: «Biraz tuhaf tınlıyor.»</strong>
              <span>Şöyle de: «Burada bir şey dengesizce sürtünüyor, sanki bir anlığına denge kayboluyor gibi.»</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Bunun yerine: «Çok sıkıcı.»</strong>
              <span>Şöyle de: «Uzun süre aynı duygusal odada kalıyor; bir kıvılcım ya da dönüm noktası bekliyorum.»</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Bunun yerine: «Müthiş!»</strong>
              <span>Şöyle de: «Bu geçiş o kadar aniden açılıyor ki sonunda açık havaya çıkmış gibi hissettiriyor.»</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Bunun yerine: «Çok hızlı.»</strong>
              <span>Şöyle de: «Burada öğeler üst üste biniyor gibi; tempo değişmese bile acele ediyormuş hissi veriyor.»</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Bunun yerine: «Çok yüksek / rahatsız edici!»</strong>
              <span>Şöyle de: «Güçlü bölümde her şey üst üste yığılıyor ve kulağıma çok delici geliyor.»</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Bunun yerine: «Sadece üzgün.»</strong>
              <span>Şöyle de: «Trajik değil; daha çok sakin, içe dönük ve gün batımı gibi tatlı bir teselli veriyor.»</span>
            </div>
          </div>
        </div>

        <h3>5. Duruma göre pratik ipuçları</h3>
        <ul class="article-steps-list">
          <li><strong>Konser sonrası veya arkadaşlarla dinlerken:</strong> <em>«Beğendin mi?»</em> yerine sıcak sorular sor: <em>«Hangi an aklında kaldı?»</em>, <em>«Bu parçayı hangi atmosfere ya da film sahnesine yakıştırırdın?»</em> veya <em>«Seni nerede içine çekti, nerede koptun?»</em></li>
          <li><strong>Koroda, grupta veya derste:</strong> Önce zaten iyi işleyen şeyi vurgula (<em>«Girişin harika bir samimiyeti var; dönüşte biraz daha parlak bir açılım isterim»</em>). Öğrenciysen <em>«Burayı ağır / gergin / aceleci hissediyorum»</em> demekten çekinme: iyi bir öğretmen o duyusal ipucunu hemen somut bir araca çevirir.</li>
          <li><strong>İki kişi tam tersini hissettiğinde:</strong> Senin <em>huzur</em> duyduğun yerde bir başkası <em>yalnızlık</em> hissedebilir. Anılarımız ve ruh halimiz her zaman bizimle birlikte dinler: bu içten hisleri karşılaştırmak müzik sohbetlerini büyüleyici kılar.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Cep rehberi (her ortam için 4 basit soru)</h4>
          <p>Kelimeler yetmediğinde bu dört ipucundan sadece <strong>birini</strong> seç:</p>
          <ul class="article-steps-list">
            <li><strong>Renk &amp; hava:</strong> Sıcak, yumuşak ve koyu mu; yoksa parlak, serin ve keskin mi?</li>
            <li><strong>Mekân:</strong> Dar ve dip dibe mi; yoksa geniş, açık ve ferah mı?</li>
            <li><strong>Hareket:</strong> İlerliyor mu, sallanıyor mu, tökezliyor mu yoksa hareketsiz askıda mı kalıyor?</li>
            <li><strong>Kilit an:</strong> Atmosfer tam olarak hangi anda değişiyor?</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-musical-form","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-melody",{size:24}):"","badgeClass":"badge-sage","title":"Müzik biçimleri","subtitle":"İki ve üç bölmeli biçimleri, rondoyu ve çeşitlemeleri kulaktan tanı","tag":"Dinleme ve çözümleme","extraCopy":{"sentence":["“Satz” hız alır","Aynı üç ses başka bir ezgi yapısını da başlatabilir. Buna Almancada “Satz”, İngilizcede “sentence” denir. Fikir hemen, çoğu zaman başka bir ses yüksekliğinde tekrarlanır. Sonra parçalar kısalır ve bitişe doğru iter. Dönem sorar ve yanıtlar, “Satz” ise bir hedefe doğru ilerler.","▶ “Satz” örneğini dinle"],"strophic":["Kıtalı şarkı","Her kıta yeni sözler getirir ama müzik aynı kalır. İlk kıtadan sonra sen de eşlik edebilirsin. Birçok halk şarkısı böyledir, Schubert’in “Heidenröslein” şarkısı da öyle."],"through":["Baştan sona yeni müzik","Burada her bölmenin kendi müziği vardır. Böylece şarkı, hikâyesini adım adım izleyebilir, Schubert’in “Erlkönig” şarkısındaki gibi. Orada her şeyi piyanonun ısrarla vuran sesleri bir arada tutar. Her bölme geçişinde dinle: Tanıdık bir şey geri geliyor mu?"],"bar":["Bar biçimi AAB","“Stollen” denen iki eş bölme, “Abgesang” denen yeni bir üçüncü bölmeye götürür. Alman Minnesänger ozanları kıtalarını böyle kurardı, sonradan birçok koral de böyle yazıldı, örneğin “Wachet auf, ruft uns die Stimme”. AABA’dan farklı olarak müzik burada B ile biter."],"blues":["On iki ölçülük blues","Birçok blues kıtası da AAB düzenini izler, burada dörder ölçülük üç dize olarak. İlk dize tekrarlanır, üçüncüsü yanıt verir. Altta akorlar birinci, dördüncü ve beşinci derece arasında değişir: I, IV ve V. Her dizenin başını dinle. İkincisi IV ile, üçüncüsü V ile başlar."],"aaba":["AABA şarkı biçimi","Birçok caz standardı bu planı izler, Beatles’ın “Yesterday” şarkısı da öyle. A teması kulağına yerleşsin diye iki kez duyulur. Ardından B, yani köprü, yeni bir şey getirir ve sonunu açık bırakır. A dönmeden önce devamını mırıldan. Her bölme çoğu zaman sekiz ölçü sürer. Burada yalnızca iki ölçü."],"verseChorus":"Pop ve rock şarkılarında çoğunlukla kıta ile nakarat dönüşümlü gelir. Her kıta yeni sözler getirir, nakarat ise aynı sözlerle döner. Intro, pre-chorus ve köprünün bunlara nasıl eklendiğini buradan okuyabilirsin:","sonataKey":"Burada koca bir bölümü minyatür hâlinde dinliyorsun. 1 ana temayı, 2 ikinci temayı, ok ise köprüyü gösterir. 1′ ana temanın değişmiş hâlidir.","sonataCompare":"Ana temadaki uzun ses Do’dur, yani ana ses. Sergiyi ve yeniden sergiyi art arda çal ve her birinin sonunda bu sesi mırıldan. Sergide ikinci tema başka bir seste, Sol’de biter. Yeniden sergide Do’nu bir oktav aşağıda yeniden bulursun."},"render":() => renderMusicalFormArticle({
      heading: "Başlangıç ne zaman geri dönüyor?",
      lead: "Bir parçanın biçimi, bölmelerinin nasıl bir araya geldiğini gösterir. Başlangıcı mırıldan, sonra tekrarlara, çeşitlemelere ve karşıtlıklara kulak ver. Neler aynı kalıyor? Neler değişiyor? Nerede yeni bir ezgi duyuyorsun?",
      periodTitle: "Motiften döneme",
      period: "Motif, kolayca tanınan kısa bir müzik fikridir. Birkaç motif, tek nefeste söyleyebileceğin bir cümle oluşturabilir. Bu dönemin iki yarısını da başlatan üç sese dikkat et. Öncül cümle bir soru gibi açıkta kalır. Soncul cümle daha kesin bir bitişle yanıt verir.",
      periodPlay: "▶ Soruyu ve yanıtı dinle",
      letters: "Büyük bölmeleri harflerle gösteririz. İlki A’dır. Aynen dönerse yine A yazarız. Değişmiş hâline A′, yeni bir bölmeye B deriz. Bu kısa örneklerde her bölme iki ölçü sürer.",
      binary: ["İki bölmeli şarkı biçimi", "A iki sıçrayışla yükselip ilk sese döner. B tizden başlar ve daha uzun üç sesle aşağı iner. Parça burada B ile biter."],
      ternary: ["Üç bölmeli şarkı biçimi", "Başlangıç aynı. B biterken A’nın ilk seslerini mırıldan. Bu kez ilk bölme bütünüyle geri gelir ve orta bölmeyi iki yandan çevreler."],
      rondo: ["Rondo", "A, nakarat olarak tekrar tekrar döner. Araya farklı bölmeler girer. C’yi aynı pes sesin üç kez hızla tekrarlanmasından tanıyabiliyor musun?"],
      variations: ["Tema ve çeşitlemeler", "Her çeşitlemede A temasını tanıyabilirsin. A′ bölümünde yalnızca ritim değişir. A″ bölümünde ezginin sıçradığı yerleri ek sesler doldurur. İlk ve son sese dikkat et."],
      sonataTitle: "Sonat biçimi",
      sonata: "Bir sonat birkaç bölümden oluşabilir. Sonat biçimi tek bir bölümün yapısını anlatır. Tanıdık bir temanın hangi tonda geri döndüğünü dinle.",
      stages: [
        ["Sergi", "Ana tema örneğin Do majörde başlar. Bir köprü ikinci temaya götürür. Bu örnekte ikinci tema Sol majördedir."],
        ["Gelişme", "Kısa bir motif çeşitli tonlarda dolaşır. Belki de onu yalnızca ritminden tanırsın."],
        ["Yeniden sergi", "Ana tema geri gelir. İkinci tema da artık ana ton olan Do majörde duyulur. Bölüm bir kodayla sona erebilir."]
      ],
      tipTitle: "Dinleyerek biçimi çıkar",
      tip: "Sevdiğin bir şarkıyı seç. İlk dinleyişte duraklamaları ve belirgin bitişleri işaretle. İkinci dinleyişte her işaretten sonra yeni bir şey başlayıp başlamadığına bak ve harfleri sırayla yaz. Sonraki kıtada yalnızca sözler değişiyorsa aynı harfi kullan.",
      more: "Melodi ve şarkı biçimi"
    })},{"id":"art-music-history","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("nav-knowledge",{size:24}):"","badgeClass":"badge-lilac","title":"Müzik tarihi ve dönemler","subtitle":"Orta Çağ’dan bugüne yedi dönemi örneklerle dinle, yeni eserler keşfet","tag":"Dinleme ve öğrenme","render":() => renderMusicHistoryArticle({
      heading: "Kaç ses duyuyorsun?",
      lead: "İlk iki örneği art arda dinle. Ezgi aynı kalıyor. İkinci bir ses katılınca ne değişiyor?",
      examples: "Tarihler Batı sanat müziğindeki dönemleri yaklaşık olarak gösterir. Üsluplar iç içe geçer. Düğmeler bu yazı için bestelenmiş kısa örnekleri çalar. Adı geçen eserleri daha sonra dinleyebilirsin.",
      since: "1945’ten beri",
      listen: "Dinleme önerisi",
      medieval: ["Orta Çağ", "Bingenli Hildegard, manastırında ayinler için ilahiler besteledi. Birçok kişi aynı ezgiyi birlikte söylese de tek bir ezgi çizgisi duyarsın. Buna tek seslilik denir. Orta Çağ’da çok seslilik de gelişti.", "Tek ezgi"],
      renaissance: ["Rönesans", "Nota basımı eserlerin uzaklara ulaşmasını sağladı. Josquin des Prez’nin motetlerinde sesler birbirinin fikirlerini devralır. Pes sesin, tiz sesin başlangıcını nasıl tekrarladığına dikkat et. Buna taklit denir.", "İki ses"],
      baroque: ["Barok", "Halka açık ilk opera tiyatroları Venedik’te açıldı. Vivaldi’den Bach’a pek çok besteci sürekli bas kullandı. Klavsen ya da lavta bas çizgisi üzerine akorlar çalardı. Burada basın üstündeki kısa motif basamak basamak iniyor. Buna sekvens denir.", "Sekvens"],
      classical: ["Viyana Klasikleri", "Haydn, Mozart ve Beethoven Viyana’nın konser yaşamına yön verdi. Eşlikteki kırık akorları dinle. Üstteki ezgi iki kez aynı şekilde başlıyor. Hangi bitiş soru, hangisi yanıt gibi geliyor?", "Soru ve yanıt"],
      romantic: ["Romantik dönem", "Evlerdeki müzik toplantılarında ve konser salonlarında piyanoya âdeta şarkı söyletilirdi. Clara Schumann ve Frédéric Chopin piyanist olarak sahneye çıktılar. Üst sesi izle. Yarım seslerle iniyor ve sonunda yeniden yükseliyor.", "Kromatik çizgi"],
      modern: ["Erken modernizm", "Paris’te besteciler tını ve ritimle deneyler yaptılar. Stravinski’nin Bahar Ayini balesinde vurgular şaşırtıcıdır. Burada sekiz eşit vuruş say. Vurgular bunları üçer vuruşluk iki gruba ve iki vuruşluk bir gruba ayırıyor.", "Vurgular 3 + 3 + 2"],
      contemporary: ["Savaş sonrasından bugüne", "Elektronik müzik, minimalizm ve birçok başka akım bir arada yaşar. Steve Reich yinelenen kalıplarla çalışır. Caroline Shaw, Partita for 8 Voices adlı eserinde şarkıyı, konuşmayı ve fısıltıyı birleştirir. Burada her tekrarda bir ses ekleniyor.", "Uzayan kalıp"],
      tipTitle: "Tek bir ipucu çoğu zaman yetmez",
      tip: "Barok ve minimalist örnekleri karşılaştır. İkisinde de tekrar var. Motifin ses yüksekliği mi değişiyor, yoksa motif mi uzuyor? Önce duyduğunu anlat, sonra dönemi belirlemeye çalış.",
      world: "Dünyanın müzik sistemleri"
    })},{"id":"art-musical-genres","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-ensembles",{size:24}):"","badgeClass":"badge-peach","title":"Müzik türleri","subtitle":"Sonattan rekiyeme. Kim çalıyor, hangi amaçla?","tag":"Dinleme ve öğrenme","render":() => renderMusicalGenresArticle({
      heading: "Çalgılar bize ne anlatır?",
      lead: "Keman ve piyano birlikte çalıyor. Bu bir sonat mı? Çalgılar ilk ipucunu verir. Eserin türünü anlamak için hangi amaçla yazıldığına, metnine ve yapısına da bakarız.",
      exampleTitle: "Bir eser, üç soru",
      example: "Beethoven’ın Beşinci’si hangi türdedir? Bir senfonidir. İlk bölüm nasıl kurulmuştur? Sonat biçimindedir. Hangi döneme aittir? Viyana Klasikleri dönemine.",
      demos: "Düğmeler bu yazı için bestelenmiş kısa örnekleri çalar. Önerilen eserleri ayrıca baştan sona dinleyebilirsin.",
      listen: "Dinleme önerisi",
      instruments: "Ezgiyi kim çalıyor?",
      sonata: ["Sonat", "Sonat çoğu zaman birkaç bölümden oluşur. Tek çalgı ya da iki çalgı için yazılabilir. Burada piyano kemana yanıt veriyor. Sonunda birlikte çalıyorlar.", "Keman ve piyano"],
      quartet: ["Yaylı çalgılar dörtlüsü", "Bu ad hem topluluğu hem de onun için yazılan eseri belirtir. İki keman, bir viyola ve bir viyolonsel ayrı partiler çalar. En pes sesten en tiz sese doğru girişleri say.", "Dört giriş"],
      symphony: ["Senfoni", "Senfoni genellikle birkaç bölümlü bir orkestra eseridir. Bazı çalgılar kısa süreliğine öne çıkabilir. Bakır üflemelilerin ezgiyi yaylılardan nasıl devraldığını dinle.", "Orkestra"],
      concerto: ["Solo konçerto", "Solo çalgı orkestrayla diyalog kurar. Başlangıç senfoni örneğiyle aynı. Bu kez piyano hızlı bir pasajla yanıt veriyor, sonra tüm orkestra geri geliyor. Herkesin birlikte çalmasına tutti denir.", "Solo ve tutti"],
      movement: "Müzik nasıl hareket ediyor?",
      march: ["Marş", "Marşta adımlar düzenlidir. Ölçü çoğu zaman 2/4 ya da 4/4 olur. Örnek boyunca bir, iki diye say. Pes bas sesi bire denk gelir.", "İki zamanlı ölçü"],
      waltz: ["Vals", "Vals üç zamanlı bir danstır. Buradaki ezgi marştakiyle aynı seslerden oluşuyor. Şimdi her bas sesinden sonra kaç hafif akor duyuyorsun?", "Üç zamanlı ölçü"],
      suite: ["Süit", "Süit birkaç bağımsız parçayı bir araya getirir. Barok süitte allemande, courante, sarabande ve gigue gibi danslar sıkça art arda gelir. Bir balenin müziğinden de süit oluşturulabilir."],
      voices: "İnsan sesi ne anlatıyor?",
      lied: ["Sanat şarkısı", "Lied türünde çoğu kez bir şiir ses ve piyano için bestelenir. Piyano olayları canlandırabilir veya sözleri yorumlayabilir. Burada sözsüz söylenen ezgiyi piyano tekrarlıyor.", "Ses ve piyano"],
      opera: ["Opera", "Şarkıcılar sahnede bir öykünün kişilerini canlandırır. Resitatif çoğu zaman konuşma ritmini izler. Bir karakter aryada bir duygu üzerinde uzun uzun durabilir."],
      oratorio: ["Oratoryo", "Solistler, koro ve orkestra çoğu zaman kutsal metinlerden bir öyküyü sahnelemeden anlatır. Burada da aryalar ve resitatifler vardır. Tek bir aryadan opera mı oratoryo mu dinlediğini anlamak zordur."],
      texts: "Hangi metin besteleniyor?",
      cantata: ["Kantat", "Kantat genellikle sesler ve çalgılar için birkaç bölümü birleştirir. Dinî ya da din dışı olabilir. Bach belirli pazar günleri ve bayramlar için çok sayıda kilise kantatı yazdı."],
      mass: ["Missa", "Missa, Kyrie, Gloria, Credo, Sanctus ve Agnus Dei gibi ayin metinlerini müziğe aktarır. Koronun dört partisinin aynı ritimle akordan akora geçişini dinle.", "Dört sesli koro"],
      requiem: ["Rekiyem", "Rekiyem başlangıçta ölüler için düzenlenen bir ayindir. Adı, sonsuz huzur anlamındaki ilk sözlerden, “Requiem aeternam”dan gelir. Sonraları besteciler kendi seçtikleri metinlerle de ölenleri anan eserler yazdılar."],
      tipTitle: "Bir daha dinle",
      tip: "Senfoniyle solo konçertoyu karşılaştır. Aynı başlangıca kim yanıt veriyor? Eserin tamamında bu çalgının tekrar tekrar öne çıkıp çıkmadığını dinle. Kısa bir solo tek başına konçertoyu tanımaya yetmez.",
      more: "Orkestralar ve topluluklar"
    })},{"id":"art-4chords","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"4\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/></svg>","badgeClass":"badge-peach","title":"4 akor fenomeni","subtitle":"Yüzlerce dünya hitinin neden aynı akor yürüyüşüne dayandığı","tag":"Kadanslar & pop","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Popta armoni</span>
        <h2>Neden 4 akor 1000 dünya hitini sırtlıyor?</h2>
        <p class="article-lead">
          The Beatles'tan (<em>Let It Be</em>) Adele'e (<em>Someone Like You</em>), Green Day'den Taylor Swift'e kadar tek bir formül her yerde karşımıza çıkar: <strong>I – V – vi – IV</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Formülü hemen dinle (Do majörde: C – G – Am – F):</h4>
          <p>Duygu renginin ölçü ölçü nasıl değiştiğine dikkat et:</p>
          <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ Popun 4 akorunu dinle (I – V – vi – IV)</button>
        </div>

        <h3>Bu dört ölçüde gizlenen psikoloji</h3>
        <ul class="article-steps-list">
          <li>
            <strong>1. Ölçü – Tonik (I):</strong> Her şey berrak, sağlam ve net başlar. Evin neresi olduğunu anında biliriz.
          </li>
          <li>
            <strong>2. Ölçü – Dominant (V):</strong> Ufku açar ve güçlü bir ileri ivme başlatır.
          </li>
          <li>
            <strong>3. Ölçü – İlgili minör (vi):</strong> İşte duygusal dönüm noktası! Armoni uslu uslu eve dönmek yerine bir <em>kırık kadansla</em> yön değiştirir ve nakaratın tam kalbine tatlı-acı bir dokunuş katar.
          </li>
          <li>
            <strong>4. Ölçü – Subdominant (IV):</strong> Kapıyı kapatmak yerine 4. ölçü derin bir nefes gibi açık kalır ve 1. ölçüyü sonsuz kez yeniden başlatmaya hazır bekler!
          </li>
        </ul>

        <div class="article-highlight-box">
          <h4>Başlangıç noktasını kaydırmak</h4>
          <p>
            Pek çok prodüktör birebir aynı dört akoru korur ama döngüyü 3. akordan (ilgili minörden: <strong>vi – IV – I – V</strong>) başlatır; Toto da <em>Africa</em>'nın nakaratında böyle yapar. Yürüyüş bir anda daha koyu, melankolik ve yoğun bir hale bürünür (Linkin Park – <em>Numb</em> veya <em>Save Tonight</em> gibi):
          </p>
          <button class="btn-tool" data-play-progression="vi,IV,I,V">▶ Minör başlangıçla karşılaştır (vi – IV – I – V)</button>
        </div>
      </div>
    `},{"id":"art-gravity","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 4v7a6 6 0 0 0 12 0V4\"/><line x1=\"4\" y1=\"4\" x2=\"8\" y2=\"4\"/><line x1=\"16\" y1=\"4\" x2=\"20\" y2=\"4\"/><line x1=\"6\" y1=\"8\" x2=\"8\" y2=\"8\"/><line x1=\"16\" y1=\"8\" x2=\"18\" y2=\"8\"/></svg>","badgeClass":"badge-sage","title":"Müzikal mıknatıs: yeden ses ve triton","subtitle":"İki yarım tonun beynimizde nasıl güçlü bir çözülme isteği yarattığı","tag":"Gerilim & çözülme","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Armonik yerçekimi</span>
        <h2>Müzik bizi neden bir mıknatıs gibi toniğe çeker?</h2>
        <p class="article-lead">
          Tonal müzik dinlerken tek tek noktalar değil, gerçek çekim kuvvetleri duyarız. İki minik yarım ton mekanizması neredeyse her şeyi açıklar.
        </p>

        <h3>1. Yeden ses (7 → 1)</h3>
        <p>
          Majör dizide 7. dereceyi (Do majörde <strong>Si</strong>) üst tonikten (<strong>Do</strong>) yalnızca tek bir yarım ton ayırır. Do dizisini Si'ye kadar çal ve orada dur: kulağın son notayı resmen talep eder:
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="scale-unresolved">▶ Si'de duran dizi (çözülmemiş!)</button>
          <button class="btn-tool" data-play-custom="leading-tone">▶ Si → Do çözümünü dinle</button>
        </div>

        <h3>2. Triton kıskacı (V7 → I)</h3>
        <p>
          Dominant akoruna (Sol majör) küçük yediliyi (<strong>Fa</strong>) ekleyip <strong>G7</strong> elde ettiğinde birdenbire iki nota aralarında <strong>triton</strong> mesafesiyle karşı karşıya gelir:
        </p>
        <ul class="article-steps-list">
          <li><strong>Si</strong> (7. derece) bir yarım ton yükselerek <strong>Do</strong>'ya çıkmak ister.</li>
          <li><strong>Fa</strong> (4. derece) bir yarım ton inerek <strong>Mi</strong>'ye düşmek ister.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>İki yönlendirici sesin içe doğru nasıl kapandığını dinle:</h4>
          <p>Önce Fa ve Si canlı bir gerilimle birlikte titreşir, ardından Mi ve Do üzerinde kapanır (saf rahatlama):</p>
          <button class="btn-tool" data-play-custom="tritone-collapse">▶ Triton çözümü (Fa+Si → Mi+Do)</button>
        </div>
      </div>
    `},{"id":"art-minor-plagal","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z\"/></svg>","badgeClass":"badge-lilac","title":"Tüyleri diken diken eden etki: minör subdominant iv → I","subtitle":"Beatles'tan Radiohead'e ve Disney'e: majör tatlı-acıya dönüştüğünde","tag":"Beste sırrı","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Armonik renk</span>
        <h2>Pop müziğin en dokunaklı akor değişimi mi?</h2>
        <p class="article-lead">
          Güneşli bir yaz öğleden sonrasını (majör tonik <strong>I</strong>), geçip giden açık bir bulutu (subdominant <strong>IV</strong>) ve hemen ardından gökyüzü yeniden açılmadan önceki o altın, nostaljik ışığı hayal et.
        </p>

        <h3>IV → iv → I içinde ne olur?</h3>
        <p>
          Do majörde subdominant akoru <strong>Fa majördür (Fa – La – Do)</strong>. Üçlüsü olan <strong>La</strong>'yı bir yarım ton indirip <strong>La♭</strong> yaptığında akor <strong>Fa minör (iv)</strong> olur. Do minör modundan ödünç alınan bu <strong>La♭</strong>, ardından tonik üzerindeki <strong>Sol</strong>'e doğalca kayar ve ipeksi bir kromatik çizgi oluşturur: <strong>La → La♭ → Sol</strong>.
        </p>

        <div class="article-highlight-box">
          <h4>Doğrudan karşılaştırmayı dinle:</h4>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="plagal-major">▶ Klasik: C – F – C</button>
            <button class="btn-tool" data-play-custom="plagal-minor">▶ Minör dokunuş: C – F – Fm – C</button>
          </div>
        </div>

        <h3>Bu armonik dönüş üzerine kurulu kült parçalar</h3>
        <ul class="article-steps-list">
          <li><strong>The Beatles – «In My Life»</strong></li>
          <li><strong>Radiohead – «Creep»</strong> (tüm parçanın döngüsü: G – B – C – Cm)</li>
          <li><strong>Oasis – «Don't Look Back in Anger»</strong> (nakarat öncesi köprüde)</li>
          <li><strong>Green Day – «Wake Me Up When September Ends»</strong></li>
          <li><strong>Disney &amp; Pixar</strong> altın çağının sayısız film finali</li>
        </ul>
      </div>
    `},{"id":"art-physics-waves","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 12c2.5-6 5.5-6 8 0s5.5 6 8 0 3.5-3 4-2\"/></svg>","badgeClass":"badge-sage","title":"Konsonans ve disonans: dalgaların dansı","subtitle":"Basit sayı oranlarından iç kulaktaki kritik bantlara","tag":"Fizik & akustik","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Fizik &amp; psikoakustik</span>
        <h2>Disonans «yanlış» değildir: ileriye doğru harekettir!</h2>
        <p class="article-lead">
          Yeni başlayanların çoğu <strong>konsonansın</strong> «güzel», <strong>disonansın</strong> ise «bozuk» demek olduğunu sanır. Gerçekte bunlar müzikal anlatının yin ve yang'ıdır: konsonans <em>dinginlik ve varış</em>; disonans ise <em>itici güç, baharat ve özlem</em> demektir.
        </p>

        <div class="article-highlight-box">
          <h4>Hızlı test: Gerilim çözüm ister</h4>
          <p>Önce durağan bir konsonansı, ardından eve çözülen askılı bir sürtünmeyi dinle:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="I,I,I">▶ Yalnızca saf konsonans (durağan)</button>
            <button class="btn-tool" data-play-progression="I,IV,Vsus4,V7,I">▶ Sürtünme → çözülme</button>
          </div>
        </div>

        <h3>1. Her şey siyah-beyaz değil: 4 basamaklı spektrum</h3>
        <p>
          Pisagor bunu gergin bir tel üzerinde çoktan ölçmüştü: frekans oranındaki tam sayılar ne kadar küçükse iki ses o kadar yumuşak kaynaşır. Teori, aralıkları dört basamakta sınıflandırır:
        </p>

        <div class="spectrum-list">
          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>1. Tam konsonans (tam kaynaşma)</span>
              <span>1:1 · 2:1 · 3:2 · 4:3</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill sage" style="width:96%"></div></div>
            <div class="spectrum-sub">Oktav (2:1), tam beşli (3:2) ve tam dörtlü (4:3): tek bir ses gibi duyulacak kadar saf ve kenetli; power chord'lar, dem sesleri ve final kadansları için biçilmiş kaftan.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="P8">▶ Oktav (2:1)</button>
              <button class="btn-tool" data-play-interval-harm="P5">▶ Beşli (3:2)</button>
              <button class="btn-tool" data-play-interval-harm="P4">▶ Dörtlü (4:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>2. Eksik (renkli) konsonans (sıcak &amp; duygusal)</span>
              <span>5:4 · 6:5 · 5:3 · 8:5</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill lilac" style="width:74%"></div></div>
            <div class="spectrum-sub">Büyük ve küçük üçlüler ile altılılar: majör veya minör bir duygu yayacak kadar ayrık. İlginç bilgi: Orta Çağ'da üçlüler hâlâ disonans sayılıyordu; Rönesans onları armoninin kalbine yerleştirdi!</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M3">▶ Büyük 3'lü (5:4)</button>
              <button class="btn-tool" data-play-interval-harm="m3">▶ Küçük 3'lü (6:5)</button>
              <button class="btn-tool" data-play-interval-harm="M6">▶ Büyük 6'lı (5:3)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>3. Yumuşak disonans (esneklik &amp; soul)</span>
              <span>9:8 · 16:9</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill peach" style="width:45%"></div></div>
            <div class="spectrum-sub">Büyük ikili ve küçük yedili esnek, hareketli bir sürtünme sunar: blues, soul R&amp;B ve cazın yedili akorlarında vazgeçilmezdir.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="M2">▶ Büyük 2'li (9:8)</button>
              <button class="btn-tool" data-play-interval-harm="m7">▶ Küçük 7'li (16:9)</button>
            </div>
          </div>

          <div class="spectrum-row">
            <div class="spectrum-head">
              <span>4. Keskin disonans (yüksek gerilim &amp; sertlik)</span>
              <span>16:15 · 15:8 · 45:32</span>
            </div>
            <div class="spectrum-bar-track"><div class="spectrum-bar-fill red" style="width:20%"></div></div>
            <div class="spectrum-sub">Küçük ikili, büyük yedili ve triton hızlı vurularla çarpışır: «Jaws» filmindeki köpekbalığı ya da toniğe doğru gerilmiş bir yeden ses gibi.</div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-interval-harm="TT">▶ Triton (45:32)</button>
              <button class="btn-tool" data-play-interval-harm="M7">▶ Büyük 7'li (15:8)</button>
              <button class="btn-tool" data-play-interval-harm="m2">▶ Küçük 2'li (16:15)</button>
            </div>
          </div>
        </div>

        <h3>2. Kulağının içinde biyolojik olarak neler oluyor?</h3>
        <ul class="article-steps-list">
          <li><strong>Kritik bant (koklea):</strong> İç kulaktaki baziler zar üzerinde frekans algılayıcıları sırayla dizilidir. İki ses Hz cinsinden yaklaşık %15–20'den daha fazla yaklaştığında aynı tüy hücrelerini eşzamanlı uyarır ve bir «pürüzlülük / sertlik» hissi doğar.</li>
          <li><strong>Pes bölge tuzağı (Lower Interval Limit):</strong> Düşük frekanslarda hertz değerleri birbirine çok yakındır! <code>Do2</code> (65 Hz) ile <code>Mi2</code> (82 Hz) arasında sadece 17 Hz vardır: normalde «yumuşak» olan büyük üçlü aynı kritik bandı doldurur ve çamurlu duyulur. Onu orta bölgeye taşı (<code>Do4 + Mi4</code>, 68 Hz fark) — anında açılır!</li>
          <li><strong>Sürtünen doğuşkanlar:</strong> Her doğal nota kendinden daha tiz doğuşkanlar taşır. <code>Do4 + Si4</code> (büyük 7'li) içinde Do4'ün 2. doğuşkanı <code>Do5</code>'tir: yani <code>Si4</code>'ün yalnızca bir yarım ton üstünde!</li>
        </ul>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Dar &amp; bulanık (pes bölge)</h5>
            <p>İki perde kulağın aynı kritik bandına sıkışır:</p>
            <button class="btn-tool" data-play-freqs="65.41,82.41" data-osc="triangle" data-dur="1.8">▶ Pes büyük 3'lü (Do2+Mi2)</button>
            <button class="btn-tool" data-play-freqs="65.41,69.30" data-osc="triangle" data-dur="1.8">▶ Pes küçük 2'li (Do2+Re♭2)</button>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Açık &amp; berrak (orta bölge / geniş)</h5>
            <p>Aynı aralık yukarı taşındığında ya da açıldığında kristal gibi netleşir:</p>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="triangle" data-dur="1.8">▶ Orta büyük 3'lü (Do4+Mi4)</button>
            <button class="btn-tool" data-play-freqs="130.81,554.37" data-osc="triangle" data-dur="1.8">▶ Geniş bileşik aralık (Do3+Re♭5)</button>
          </div>
        </div>

        <h3>3. Bağlamın büyüsü: sürtünmeyi ihtişama dönüştürmek</h3>
        <p>
          Bir sesin sert mi yoksa görkemli mi duyulacağı saf fizik kadar armonik çevresine de bağlıdır. Önce çıplak iki notayı, sonra aynı aralığı bir akorun içinde dinle:
        </p>

        <div class="article-highlight-box">
          <h4>Deney: Büyük yedili Do + Si (15 : 8)</h4>
          <p>Çıplak halde <strong>Do4 + Si4</strong> sertçe sürtünür. Araya Mi4 ve Sol4 eklediğinde (<strong>Cmaj7</strong>) kulağın doğuşkan desteğini algılar ve sürtünme altın gibi bir caz yumuşaklığına dönüşür.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="isol-maj7">▶ Tek başına: Do4 + Si4</button>
            <button class="btn-tool" data-play-custom="chord-maj7">▶ Bağlamda: Cmaj7 (Do–Mi–Sol–Si)</button>
          </div>
        </div>
      </div>
    `},{"id":"art-song-tricks","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"Aralıklar için en iyi referans şarkılar","subtitle":"«Jaws»tan Star Wars'a, «Daha Dün Annemizin» ve The Simpsons'a","tag":"Pratik yöntem","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Melodik çapalar</span>
        <h2>Ünlü başlangıçlarla aralıkları tanımak</h2>
        <p class="article-lead">
          Bir atlayışı tanımanın en hızlı zihinsel yolu, onu unutulmaz bir temanın başlangıcıyla eşleştirmektir. «İyi ki Doğdun», «Seven Nation Army», «La Marseillaise» ve «Daha Dün Annemizin» önce ilk notayı tekrarlar, atlayış sonra gelir. İşte çıkıcı aralıklar için cep rehberin:
        </p>

        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Küçük ikili (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m2") : "m2"})</strong>
              <span>Jaws / Pembe Panter</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m2">▶ Dinle</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Büyük ikili (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M2") : "M2"})</strong>
              <span>Frère Jacques / İyi ki Doğdun (Happy Birthday)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M2">▶ Dinle</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Küçük üçlü (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("m3") : "m3"})</strong>
              <span>Seven Nation Army / Greensleeves</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="m3">▶ Dinle</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Büyük üçlü (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M3") : "M3"})</strong>
              <span>When the Saints / Morning Has Broken</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M3">▶ Dinle</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tam dörtlü (P4)</strong>
              <span>La Marseillaise / Harry Potter / Düğün Marşı (Wagner)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P4">▶ Dinle</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Triton (TT)</strong>
              <span>The Simpsons («The Simp-sons») / Maria</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="TT">▶ Dinle</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tam beşli (P5)</strong>
              <span>Star Wars / Daha Dün Annemizin (Twinkle, Twinkle)</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P5">▶ Dinle</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Büyük altılı (${typeof formatIntervalSymbol === "function" ? formatIntervalSymbol("M6") : "M6"})</strong>
              <span>My Bonnie Lies Over the Ocean</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="M6">▶ Dinle</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tam sekizli / Oktav (P8)</strong>
              <span>Somewhere Over the Rainbow</span>
            </div>
            <button class="btn-tool" data-play-interval-mel="P8">▶ Dinle</button>
          </div>
        </div>
      </div>
    `},{"id":"art-functional","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><polygon points=\"15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5\"/></svg>","badgeClass":"badge-lilac","title":"Göreceli kulak vs. mutlak kulak","subtitle":"Armonik işlevleri duymak neden tek tek nota adı bilmekten daha değerlidir?","tag":"Yöntem","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Dinleme felsefesi</span>
        <h2>İlişkiler neden mutlak frekanslardan daha önemlidir?</h2>
        <p class="article-lead">
          Çoğu zaman «müzik kulağı» denince bir fincanın çınlamasını duyup «Fa♯!» demek (<em>mutlak kulak</em>) akla gelir. Oysa canlı müzikte duyguyu doğuran şey armonik işlevdir.
        </p>

        <h3>Tek başına bir notanın duygusu yoktur</h3>
        <p>
          Aynı <strong>Mi</strong> notası <strong>Do majörde</strong> parlak, sıcak ve dingin tınlar (çünkü orada rahat bir büyük üçlü, yani <em>Mi</em> rolündedir). Birebir aynı <strong>Mi</strong> notasını <strong>Fa majör</strong> tonunda çal: bir anda yukarıya doğru yakıcı bir gerilim kazanır (çünkü artık yeden ses, yani <em>Ti</em> olmuştur!).
        </p>

        <div class="article-highlight-box">
          <h4>Anahtar deney: İki farklı rolde aynı Mi4</h4>
          <p>Aynı hedef <strong>Mi4</strong> notasını iki kez dinle: önce Do majör akorunun ardından (sakin dinginlik), sonra Fa majör akorunun ardından (acil çekim):</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="context-c">▶ Do majörde Mi4 (rahat Mi)</button>
            <button class="btn-tool" data-play-custom="context-f">▶ Fa majörde Mi4 (yeden ses Ti)</button>
          </div>
        </div>

        <p>
          İşte bu yüzden Lauscher <strong>işlevsel (göreceli) işitmeyi</strong> geliştirir: kulağın bir notanın ya da akorun ton içindeki <em>rolünü</em> tanıdığı anda bu güveni 12 tonun tamamına anında aktarabilirsin!
        </p>
      </div>
    `},{"id":"art-world-music-cultures","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"2\" y1=\"12\" x2=\"22\" y2=\"12\"/><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"/></svg>","badgeClass":"badge-lilac","title":"Dünyanın müzik sistemleri: 12 nota, mikrotonalite ve kültür","subtitle":"Batı piyanosu neden sayısız ses evreninden yalnızca biridir?","tag":"Dünya müzikleri & akustik","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Kültürler, akort &amp; mikrotonalite</span>
        <h2>12 yarım tonluk ızgara bir doğa yasası değil, bir buluştur</h2>
        <p class="article-lead">
          Piyano, gitar ya da Batı popuyla büyüdüysen oktav başına 12 sabit yarım ton sana çok doğal gelir. Oysa sesli bir dünya turu bambaşka bir tablo gösterir: kimi kültürler oktavı 22 veya 53 ince basamağa böler, piyano tuşlarının arasına basar, koca orkestraları bilinçli bir dalgalanmayla akort eder ya da tek bir Batı akor yürüyüşü olmadan koskoca dramalar kurar.
        </p>

        <h3>1. Batı uzlaşması: Piyano neden «hafifçe akortsuz»dur?</h3>
        <p>
          Akustikte en saf aralıklar basit tam sayı oranlarıyla titreşir (<em>doğal / saf entonasyon</em>): saf beşli <code>3:2</code> (~701,96 sent), saf büyük üçlü ise <code>5:4</code> (386,31 sent) değerindedir. Ancak on iki saf beşliyi üst üste koyduğunda tam yedi oktav yukarıya ulaşmazsın: yaklaşık <strong>23,5 sentlik</strong> küçük bir fazlalık kalır (<em>Pisagor koması</em>). Sabit perdeli bir klavyede tek bir tonu kusursuz akort edersen uzak tonlar acı verici derecede bozuk tınlar.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Batı çözümü (19. yy → günümüz)</h5>
            <p><em>İyi tampere</em> sistemlerden sonra (Bach'ta olduğu gibi her tonun kendi rengini koruduğu dönem) Batı, <strong>12 eşit tampere sistemi (12-TET)</strong> benimsedi: her yarım ton tam <code>100 sent</code>'tir. Kulak küçük bir bedel öder (her büyük üçlü yaklaşık <strong>+14 sent</strong> tiz, her beşli <strong>−2 sent</strong> dardır), ama karşılığında 12 tonun hepsine özgürce geçilebilir ve karmaşık orkestral çokseslilik (<em>dikey</em> mimari) kurulabilir.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pek çok başka kültürün yolu</h5>
            <p>Sabit bir dem sesi (<em>drone</em>) üzerinde ustaca örülmüş ezgi çizgisine (<em>yatay</em> mimari) odaklanan geleneklerin akorları beşliler çemberinde gezdirmeye ihtiyacı yoktur. Bu yüzden kristal gibi saf doğuşkanları korur, piyano tuşlarının arasındaki ince nüansları keşfeder ve devasa modal evrenler (<em>Makam</em>, <em>Raga</em>, <em>Destgâh</em>) kurarlar.</p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Ses karşılaştırması: Saf akor vs. eşit tampere sistem (12-TET)</h4>
          <p>Önce akustik olarak saf majör üçlü akoru (<code>4:5:6</code>: beşli <code>3:2</code>, üçlü <code>5:4</code>), hemen ardından eşit tampere sistemdeki (12-TET) aynı Do majör akorunu dinle. Tampere üçlüdeki hafif titreşimi fark et!</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.0">▶ Saf akor (4:5:6)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63,392.00" data-osc="sawtooth" data-dur="2.0">▶ Eşit tampere 12-TET</button>
          </div>
        </div>

        <h3>2. «Mikrotonalite» gerçekte ne demektir? (sent &amp; koma)</h3>
        <p>
          Batı klavyesinin ötesindeki perdeleri ölçmek için akustik her oktavı tam <strong>1200 sent</strong>'e böler. Piyanodaki her yarım ton <code>100 sent</code>'tir, ama aradaki alan nüanslarla doludur:
        </p>

        <div class="physics-fact-grid">
          <div class="physics-fact-item">
            <strong>Kulağın hâlâ ayırt edebildiği fark</strong>
            Orta bölgede eğitilmiş bir kulak, özellikle uzun tutulan seslerde vurular veya tını değişimleri sayesinde <strong>3–6 sent</strong> kadar küçük farkları bile algılayabilir.
          </div>
          <div class="physics-fact-item">
            <strong>Çeyrek ses &amp; üç çeyrek ses</strong>
            Gerçek bir <strong>çeyrek ses</strong> <code>50 sent</code>, nötr bir <strong>üç çeyrek ses</strong> aralığı ise <code>150 sent</code>'tir: yarım ses ile tam sesin tam ortasında, kendine özgü ışığında askıdadır.
          </div>
          <div class="physics-fact-item">
            <strong>Koma (~22–24 sent)</strong>
            Türk makam teorisi bir tam sesi <strong>9 Holder komasına</strong> (her biri ~22,6 sent) böler ve oktav başına <strong>53 komalık</strong> son derece hassas bir perde sistemi kurar!
          </div>
          <div class="physics-fact-item">
            <strong>Bir nokta değil, hareket olarak nota</strong>
            Pek çok kültürde bir ses sabit bir tuşa basmak değil; bir perde merkezi etrafında çarpmalar, kaydırmalar ve salınımlarla yaşayan bir eğridir.
          </div>
        </div>

        <h3>3. Türk, Arap ve İran dünyaları: makam, maqâm &amp; destgâh</h3>
        <p>
          Mağrip'ten Kahire'ye, Bağdat ve Tahran'dan İstanbul'a uzanan klasik gelenek akor zincirleriyle değil, incelikli ezgi yollarıyla ilerler: <strong>Makamlar</strong> (Türk), <strong>Maqâmât</strong> (Arap) veya <strong>Destgâhlar</strong> (İran, <em>Koron</em> ve <em>Sori</em> değiştiricileriyle). Sabit 7 notalı bir dizi yerine müzisyen 3–5 seslik küçük çekirdekleri — <strong>dörtlü/beşli (cins)</strong> — bir araya getirir. Her makam hem ince perde entonasyonunu, hem ezgi akışını (<em>seyir</em>: nereden başlar, nerede soluklanır, nerede karar verir) hem de içsel bir ruh halini belirler.
        </p>
        <p>
          En ünlü ses imzası <strong>nötr aralıktır</strong>; özellikle yaklaşık <strong>350 sentlik</strong> <em>nötr üçlü</em> (300 sentlik küçük üçlü ile 400 sentlik büyük üçlünün tam ortası!). Batı piyanosunda bulunmayan bu sıcak ve ışıltılı renk, <em>ud</em> ve <em>ney</em> repertuvarının kalbidir.
        </p>

        <div class="article-highlight-box">
          <h4>Mikrotonal laboratuvar: üç üçlü karşılaştırması (Rast &amp; Bayatî)</h4>
          <p>Aynı karar sesi üzerinde Batı büyük üçlüsünü (<code>400 ct</code>), nötr üçlüyü (<code>350 ct</code>) ve küçük üçlüyü (<code>300 ct</code>) karşılaştır; ardından <strong>Rast</strong> seyri ve <strong>Bayatî</strong> çeşnisini dinle:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-maqam-contrast">▶ Majör vs. nötr vs. minör</button>
            <button class="btn-tool" data-play-custom="culture-maqam-rast">▶ Rast (350 &amp; 1050 ct)</button>
            <button class="btn-tool" data-play-custom="culture-maqam-bayati">▶ Bayatî (150 ct perdesi)</button>
          </div>
        </div>

        <h3>4. Güney Asya (Hindistan &amp; Pakistan): raga, 22 şruti, tanpura &amp; tala</h3>
        <p>
          Kuzey Hindistan ve Pakistan'da paylaşılan Hindustani klasik müziğinde (<em>khyal</em> vokalinden mistik <em>kavvali</em>'ye, sitar, sarangi ve bansuri'ye kadar) tüm yapı doğuşkanlarca zengin kesintisiz bir dem halısına yaslanır: <strong>tanpura</strong> demi (genellikle karar <code>Sa</code> ve beşli <code>Pa</code>). Armoni hiç ton değiştirmediği için tampere uzlaşmasına da gerek kalmaz.
        </p>
        <ul class="article-steps-list">
          <li><strong>22 şruti (mikrotonal referans):</strong> Bir <em>raga</em> 5, 6 veya 7 ana perde (<em>svara</em>) seçse de bunların ince ayarı <strong>22 mikrotonal konumdan (şruti)</strong> alınır. Bhairav ragasındaki çok pes <code>Ati-Komal Re</code>, karara yaklaşık 90 sent uzaklıktadır, yani tampere küçük ikiliden (100 sent) biraz daha yakındır ve şafak vaktinin ağırbaşlı derinliğini yaratır.</li>
          <li><strong>Notalar arasındaki sanat (meend, andolan &amp; gamak):</strong> Sitar ve şanda süslemesiz düz bir nota çıplak kalır. Güzellik <em>meend</em> (iki perdeyi bağlayan esnek kaydırma), <em>andolan</em> (bir mikroton çevresinde yavaş salınım) ve <em>gamak</em> (güçlü süsleme vurguları) ile doğar. Notalar arasındaki yay, notaların kendisi kadar önemlidir.</li>
          <li><strong>Raga ve günün saati:</strong> Her raganın eksiksiz bir kişiliği vardır: çıkıcı (<em>aroha</em>) ve inici (<em>avaroha</em>) yürüyüşü, eksen sesi (<em>vadi</em>) ve tercih edilen vakti (<em>Bhairav</em> için şafak, <em>Darbari Kanada</em> için gece yarısı).</li>
          <li><strong>Tala (döngüsel zaman):</strong> Çizgisel ölçüler yerine <em>tabla</em> 16 vuruşluk (<em>teental</em>), 10 vuruşluk (<em>jhaptal</em>) veya 7 vuruşluk (<em>rupak</em>) kapalı döngülerde döner ve her seferinde mıknatıs gibi çeken ilk vuruşta, <strong>sam</strong>'da buluşur.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Dinleme örneği: Tanpura demi (Sa–Pa) üzerinde Raga Bhairav</h4>
          <p>Çok pes ikinci dereceye (<code>Ati-Komal Re</code>) ve sonunda <code>Sa</code> üzerindeki dinginliğe doğru gevşemeye dikkat et:</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-custom="culture-raga-bhairav">▶ Raga Bhairav (tanpura + 22 şruti entonasyonu)</button>
          </div>
        </div>

        <h3>5. Endonezya (Cava &amp; Bali): gamelan, sléndro, pélog &amp; ombak dalgası</h3>
        <p>
          Çok az gelenek Batı alışkanlıklarımızı Cava ve Bali'nin büyük bronz <strong>gamelan</strong> orkestraları kadar sarsar. Burada evrensel bir <code>La = 440 Hz</code> standardı yoktur: <strong>her gamelan topluluğunun kendine özgü, özenle korunan bir akordu vardır</strong>; bu yüzden iki farklı topluluk genellikle birlikte çalamaz.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Sléndro: neredeyse eşit aralıklı 5 basamak</h5>
            <p>Oktavı 12 yarım tona değil, yaklaşık <code>240 sent</code> genişliğinde <strong>5 benzer aralığa</strong> böler. Saf bir sléndro'da ne Batı büyük üçlüsü ne de tam beşli/dörtlü bulunur; kulak üçlü akor reflekslerini bırakmaya zorlanır.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Pélog &amp; ombak («deniz dalgası»)</h5>
            <p><strong>Pélog</strong>, zengin zıtlıklı pentatonik modların türetildiği 7 asimetrik basamak sunar. Bali'de metalofonlar çiftler halinde çalışır: biri hafifçe pes (<em>pengumbang</em>), ikizi ise yaklaşık <strong>5–8 Hz</strong> daha tiz (<em>pengisep</em>). Birlikte vurulduğunda <strong>ombak</strong> («dalga») doğar: orkestranın akustik ruhu olarak özellikle aranan, nefes alan parıltılı bir vuru.</p>
          </div>
        </div>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-gamelan-slendro">▶ Sléndro dizisi (~240 ct eşit aralıklı)</button>
          <button class="btn-tool" data-play-custom="culture-gamelan-ombak">▶ Bali ombak parıltısı (~7 Hz)</button>
        </div>

        <h3>6. Sahra Altı Afrika &amp; Doğu Asya: poliritim, blue notes ve sessizlik</h3>
        <ul class="article-steps-list">
          <li><strong>Sahra Altı Afrika: iç içe döngüler &amp; asimetri:</strong> Avrupa dikey armoniyi keşfederken Batı ve Orta Afrika baş döndürücü ritmik mimariler örer. Birden çok ses karşıt vuruşları üst üste bindirir (<strong>3'e karşı 4</strong> veya <strong>3'e karşı 2</strong>: gerçek <em>poliritim</em>) ve bunları <strong>bell timeline</strong> denen asimetrik bir kılavuz çan bir arada tutar (12/8'lik standart kalıp <code>x . x . x x . x . x . x</code> gibi). Kimse tek başına parlamaz; her şey kolektif kenetlenmeden ve <em>çağrı-yanıt (call and response)</em> diyaloğundan doğar.</li>
          <li><strong>Batı Afrika'dan blues, caz &amp; soul'a (blue notes!):</strong> Kuzey Amerika'ya zorla götürülen Afrikalı müzisyenler Batı gitarları, piyanoları ve üflemelileriyle karşılaştığında, aşağı doğru bükülen üçlü, beşli ve yedili vokal perdeleri 12-TET'in sabit kutularına sığmadı. Bu yaratıcı karşılaşma ünlü mikrotonal <strong>blue notes</strong>'u doğurdu: modern blues, gospel, caz ve rock'ın ifade kalbi.</li>
          <li><strong>Doğu Asya: tını, parmak basıncı &amp; «Ma» sanatı:</strong> Çin (yüzlerce çekiş ve kaydırma tekniğiyle <em>guqin</em> zither'i) ve Japon (<em>shakuhachi</em> flütü) klasik müzikleri çoğu zaman pentatonik yapılara yaslanır; ancak asıl sonsuz evreni mikrotonal bükülmelerde, nefesin dokusunda ve <strong>Ma (間)</strong> zaman kavramında kurar: iki ses arasındaki, notanın kendisi kadar anlamlı, titreşen sessizlik.</li>
        </ul>

        <div class="k-btn-row">
          <button class="btn-tool" data-play-custom="culture-westafrica-poly">▶ 12/8 çan kalıbı + 4'e karşı 3 poliritim</button>
        </div>

        <h3>7. Dört küresel karşılaştırma ekseni — ve kulağının kazancı</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1. Dizi &amp; akort</strong>
              <span>Batı: 100 sentlik 12 sabit adım (12-TET). Dünya: 5 sesli sléndro (~240 ct), 22 şruti, 53 komalı makam veya akışkan vokal merkezleri.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2. Dikey vs. yatay</strong>
              <span>Batı, akor yürüyüşleriyle hikâye anlatır. Makam ve raga ise sabit bir merkez üzerinde ince mikrotonal çizgiler yontar.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>3. Ses ideali</strong>
              <span>Pürüzsüz kaynaşma karşısında okyanus dalgalanması (<em>ombak</em>), sitar köprüsünün vızıltılı zenginliği (<em>jawari</em>) veya bambunun nefesli tınısı.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>4. Zaman algısı</strong>
              <span>3/4 veya 4/4'lük çizgisel ölçüler karşısında kapalı döngüler (<em>tala</em>), asimetrik 12/8 çan kalıpları veya sessizliğin nefesi (<em>Ma</em>).</span>
            </div>
          </div>
        </div>

        <div class="k-song-ref">
          <strong>Dinleyişinin kazancı:</strong> Her kültür farklı bir işitsel süper güç geliştirir. Batı armonisi akor işlevlerini keskinleştirir; makam ve raga <strong>mikrotonal radarını</strong> ve şanda ya da perdesiz çalgılarda entonasyonunu inceltir; gamelan ve Afrika poliritmi seni katı saymadan kurtarıp ritmi tüm bedenine yerleştirir. Lauscher'da aralık çalışmak, <em>etiket ezberlemek yerine yaşayan ilişkileri duymak</em> demektir: tüm dünya müziklerinin evrensel anahtarı.
        </div>
      </div>
    `},{"id":"art-mnemonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/><path d=\"M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1.1 2h5.8c.1-.8.5-1.5 1.1-2A7 7 0 0 0 12 2z\"/></svg>","badgeClass":"badge-peach","title":"Müzikte hafıza ipuçları","subtitle":"Donanım, anahtarlar, boş teller, aralıklar ve ritim için klasik kolaylaştırıcılar","tag":"İpuçları & hafıza","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">İpuçları &amp; hafıza</span>
        <h2>Hafıza ipuçları: müzik teorisini zorlanmadan akılda tutmak</h2>
        <p class="article-lead">
          Neden bir tekerlemeyi ya da komik bir imgeyi on saniyede hatırlarız da soyut bir liste beş dakikada uçup gider? Hafızamız <strong>kelime ritmini, hikâyeleri ve görsel dayanakları</strong> sever. İşte Türkçede solfej ve müzik teorisinin temel hafıza ipuçları.
        </p>

        <h3>1. Diyez ve bemol sırası ile donanımı anında okumak</h3>
        <p>
          Solfejde yedi diyezin ve yedi bemolün sırası birbirinin tam ayna görüntüsü olan iki ritmik kalıp gibi öğrenilir:
        </p>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>7 diyezin (♯) sırası: Fa – Do – Sol – Re – La – Mi – Si</h5>
            <p>
              İki ritmik grup halinde ezberlenir:<br>
              <strong>«Fa – Do – Sol / Re – La – Mi – Si»</strong><br>
              Do'dan (0) başlayarak saat yönünde majör tonlar: <strong>Sol</strong> (1♯), <strong>Re</strong> (2♯), <strong>La</strong> (3♯), <strong>Mi</strong> (4♯), <strong>Si</strong> (5♯), <strong>Fa♯</strong> (6♯).
            </p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>7 bemolün (♭) sırası: Si – Mi – La – Re – Sol – Do – Fa</h5>
            <p>
              Diyez sırasının <strong>tam tersidir</strong>:<br>
              <strong>«Si – Mi – La – Re / Sol – Do – Fa»</strong><br>
              (İpucu: <em>«<strong>Fa</strong>, <strong>Do</strong>, <strong>Sol</strong>, <strong>Re</strong>…»</em> sırasını tersten oku).<br>
              Majör tonlar: <strong>Fa</strong> (1♭), <strong>Si♭</strong> (2♭), <strong>Mi♭</strong> (3♭), <strong>La♭</strong> (4♭), <strong>Re♭</strong> (5♭), <strong>Sol♭</strong> (6♭).
            </p>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Donanımdan majör tonu bulmanın iki şaşmaz yolu</h4>
          <ul class="article-steps-list">
            <li><strong>Diyezlerde (♯):</strong> <em>Son diyez</em> her zaman <strong>yeden sestir (7. derece)</strong>. Sadece <strong>bir yarım ton</strong> yukarı çık, majör tonu buldun! (Örnek: son diyez = <em>Do♯</em> → bir yarım ton üstü = <strong>Re majör</strong>).</li>
            <li><strong>Bemollerde (♭):</strong> <em>Sondan bir önceki bemol</em> doğrudan majör tonun adını verir! (Örnek: 3 bemol = Si♭, <strong>Mi♭</strong>, La♭ → <strong>Mi♭ majör</strong>. Sadece 1♭ = <strong>Fa majör</strong> ayrıca akılda tutulur).</li>
            <li><strong>İlgili minörü bulmak:</strong> Majör tonikten <strong>bir küçük üçlü (3 yarım ton)</strong> aşağı in (Do majör → La minör, Sol majör → Mi minör).</li>
          </ul>
          <button class="btn-tool" data-jump-ref="circle-of-fifths">→ Etkileşimli Beşliler Çemberini aç</button>
        </div>

        <h3>2. Dizek üzerindeki dayanak noktaları: Sol, Fa ve Do anahtarları</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Sol anahtarı (2. çizgi) • Aralıklar ve çizgiler</strong>
              <span>• Anahtarın ortasındaki kıvrım 2. çizgiyi sarar: <strong>Sol4</strong>.<br>• Alttan üste 4 aralık: <strong>Fa – La – Do – Mi</strong> (uluslararası harflerle <strong>«FACE»</strong>: F–A–C–E).<br>• Alttan üste 5 çizgi (üçlüler halinde): <strong>Mi – Sol – Si – Re – Fa</strong>.</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Fa anahtarı (4. çizgi) • Üçlü kaydırma kısayolu</strong>
              <span>• İki nokta 4. çizgiyi çerçeveler: <strong>Fa3</strong>.<br>• <strong>Okuma kısayolu:</strong> Fa anahtarındaki her nota, Sol anahtarındaki aynı konumdan <strong>iki nota adı (bir üçlü) yukarıda</strong> okunur (ör. Sol anahtarında <em>Do</em> duran yer, Fa anahtarında <em>Mi</em> olur).</span>
            </div>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Alto / Do anahtarı (3. çizgi) • Ortadaki Do</strong>
              <span>Anahtarın tam orta ucu 3. (en orta) çizgiyi işaret eder = <strong>Do4 (orta Do)</strong>.</span>
            </div>
          </div>
        </div>

        <h3>3. Boş teller: gitar, bas, keman, viyola, çello &amp; ukulele</h3>
        <p>
          En pes (kalın) telden en tiz (ince) tele doğru:
        </p>
        <ul class="article-steps-list">
          <li><strong>Gitar (6 tel: Mi – La – Re – Sol – Si – Mi / E – A – D – G – B – E):</strong> <em>«<strong>M</strong>avi <strong>L</strong>aleler <strong>R</strong>üzgârda <strong>S</strong>allanır <strong>S</strong>essiz <strong>M</strong>evsimde»</em> (ya da uluslararası harflerle: <em>«<strong>E</strong>ddie <strong>A</strong>te <strong>D</strong>ynamite, <strong>G</strong>ood <strong>B</strong>ye <strong>E</strong>ddie»</em>).</li>
          <li><strong>Bas gitar &amp; kontrbas (4 tel: Mi – La – Re – Sol):</strong> Gitarın en pes dört telinin bir oktav altı, tam dörtlü aralıklarla akortlu.</li>
          <li><strong>Keman (4 tel: Sol – Re – La – Mi):</strong> Çıkıcı dört tam beşli (Fa ve Do'dan sonraki diyez sırası gibi!).</li>
          <li><strong>Viyola &amp; çello (4 tel: Do – Sol – Re – La):</strong> Do'dan başlayarak çıkıcı dört tam beşli.</li>
          <li><strong>Ukulele (Sol – Do – Mi – La / G – C – E – A):</strong> 4. teli (Sol) tiz olan standart Do akordu.</li>
        </ul>

        <h3>4. Aralıkları kulaktan tanımak için referans şarkılar</h3>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Küçük ikili (1 yt) &amp; büyük ikili (2 yt)</strong>
              <span>• <strong>Küçük 2'li:</strong> Çıkıcı <em>Jaws</em> / inici <em>Für Elise</em>.<br>• <strong>Büyük 2'li:</strong> <em>Frère Jacques</em> (ilk iki nota: Do–Re) veya <em>İyi ki Doğdun</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="1">▶ Küçük 2'li</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Küçük üçlü (3 yt) &amp; büyük üçlü (4 yt)</strong>
              <span>• <strong>Küçük 3'lü:</strong> Çıkıcı <em>Greensleeves</em> veya <em>Brahms Ninnisi</em> / inici <em>Guguk kuşu</em> veya <em>Hey Jude</em>.<br>• <strong>Büyük 3'lü:</strong> Çıkıcı <em>Oh When the Saints</em> / inici <em>Summertime</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="4">▶ Büyük 3'lü</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tam dörtlü (5 yt) &amp; triton (6 yt)</strong>
              <span>• <strong>Tam 4'lü:</strong> <em>La Marseillaise</em> veya <em>Düğün Marşı</em> (Wagner).<br>• <strong>Triton (Artık 4'lü / Eksik 5'li):</strong> <em>The Simpsons</em> veya <em>Maria (West Side Story)</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="6">▶ Triton</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tam beşli (7 yt), büyük altılı (9 yt) &amp; oktav (12 yt)</strong>
              <span>• <strong>Tam 5'li:</strong> <em>Star Wars</em> veya <em>Daha Dün Annemizin (Do → Sol)</em>.<br>• <strong>Büyük 6'lı:</strong> <em>My Bonnie Lies Over the Ocean</em>.<br>• <strong>Oktav:</strong> <em>Somewhere Over the Rainbow</em>.</span>
            </div>
            <button class="btn-tool" data-play-int-asc="7">▶ Beşli</button>
          </div>
        </div>

        <h3>5. Modlar, üçlü akorlar &amp; ritim heceleri</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-lilac">
            <h5>7 mod ve karakteristik notaları</h5>
            <p>
              <strong>Do'dan Si'ye</strong> beyaz tuşlar üzerinde:<br>
              <strong>İyonik (Do) – Doryen (Re) – Frigyen (Mi) – Lidyen (Fa) – Miksolidyen (Sol) – Eolyen (La) – Lokriyen (Si)</strong>.<br>
              <strong>Anında işitsel ipuçları:</strong><br>
              • Majör + parlak <strong>♯4</strong> = <strong>Lidyen</strong><br>
              • Majör + blues/rock <strong>♭7</strong> = <strong>Miksolidyen</strong><br>
              • Minör + açık <strong>♮6</strong> = <strong>Doryen</strong><br>
              • Minör + flamenko <strong>♭2</strong> = <strong>Frigyen</strong>
            </p>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Ritim kelimeleri &amp; akor formülleri</h5>
            <p>
              <strong>Saymadan önce ritmi söyle:</strong><br>
              • Dörtlük (♩): <em>«Van»</em> / <em>«Ta»</em><br>
              • İki sekizlik (♪♪): <em>«İz-mir»</em> / <em>«Ti-ti»</em><br>
              • Üçleme (vuruşta 3): <em>«An-ka-ra»</em> / <em>«Tri-o-la»</em><br>
              • Dört onaltılık (vuruşta 4): <em>«Ge-li-bo-lu»</em><br>
              <strong>Üçlü akor tarifi (yarım ton):</strong><br>
              • <strong>Majör = 4 + 3</strong> • <strong>Minör = 3 + 4</strong><br>
              • <strong>Eksik = 3 + 3</strong> • <strong>Artık = 4 + 4</strong>
            </p>
          </div>
        </div>
      </div>
    `},{"id":"art-nashville-number-system","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3.5\" width=\"18\" height=\"17\" rx=\"2.5\"/><line x1=\"3\" y1=\"12\" x2=\"21\" y2=\"12\" opacity=\"0.55\"/><line x1=\"12\" y1=\"3.5\" x2=\"12\" y2=\"20.5\" opacity=\"0.55\"/><text x=\"7.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">1</text><text x=\"16.5\" y=\"10\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">4</text><text x=\"7.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"6.4\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">5</text><text x=\"16.5\" y=\"18.2\" text-anchor=\"middle\" font-family=\"'Lauscher Sans', sans-serif\" font-size=\"5.8\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">6-</text></svg>","badgeClass":"badge-peach","title":"Nashville Sayı Sistemi","subtitle":"Akor adları yerine rakamlar kullanarak saniyeler içinde transpoze etmek","tag":"Stüdyo & pratik","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Stüdyo pratiği ve armoni</span>
        <h2>Nashville Sayı Sistemi (NNS)</h2>
        <p class="article-lead">
          Bir kayıt seansı hayal et: beş müzisyen bir şarkıyı ilk kez dinliyor, üç dakikada kâğıda <strong>1 – 5 – 6- – 4</strong> gibi rakamlar karalıyor ve solist <em>«Bir tam ton aşağı alalım!»</em> dediğinde kimse tek bir rakamı bile değiştirmiyor. İşte <strong>Nashville Sayı Sistemi</strong> tam bunun için doğdu.
        </p>

        <h3>1. Bu sistem nasıl doğdu?</h3>
        <p>
          Kökleri <strong>1950'lerin sonundaki Nashville'e</strong>, efsanevi <em>Music Row</em> stüdyolarına uzanır:
        </p>
        <ul class="article-steps-list">
          <li>
            <strong>Neal Matthews Jr. ve The Jordanaires (50'lerin sonu):</strong> Elvis Presley ve country yıldızlarının vokal grubu olarak her gün vokal düzenlemelerini farklı şarkıcılara ve tonlara uyarlıyorlardı. Neal Matthews sabit harfler yerine akorları dizi derecelerinin rakamlarıyla not etmeye başladı.
          </li>
          <li>
            <strong>Charlie McCoy ve stüdyolar (60'lar):</strong> Çok enstrümanlı müzisyen <strong>Charlie McCoy</strong> bu fikri alıp tüm ritim bölümüne (gitar, bas, piyano, davul) uyarladı. Efsanevi <em>Nashville A-Team</em> 3 saatlik seanslarda önceden yazılmış nota olmadan art arda üç dört parça kaydediyordu.
          </li>
          <li>
            <strong>Stüdyo şifresinden dünya standardına:</strong> 12 tonun hepsinde anında çalıştığı için bugün tüm dünyada pop, rock, gospel ve canlı sahne gruplarında kullanılıyor.
          </li>
        </ul>

        <h3>2. Nasıl çalışır?</h3>
        <p>
          Sabit akor adları yerine <strong>majör dizinin 7 derecesini</strong> <strong>1'den 7'ye</strong> kadar numaralandırır ve tonu sayfanın tepesine tek bir kez yazarsın (örneğin <strong>Key: G</strong>):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>1 · 4 · 5 — Üç majör akor (Tonik, Subdominant, Dominant)</strong>
              <span>Ek sembol gerekmez: Do majörde bunlar <strong>C (1)</strong>, <strong>F (4)</strong> ve <strong>G (5)</strong>'tir.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,IV,I,V">▶ 1 – 4 – 1 – 5</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>2- · 3- · 6- — Üç minör akor</strong>
              <span>Bir tire (<strong>-</strong>) veya <strong>m</strong> minör gösterir: Do majörde <strong>Dm (2-)</strong>, <strong>Em (3-)</strong> ve <strong>Am (6-)</strong>.</span>
            </div>
            <button class="btn-tool" data-play-progression="I,V,vi,IV">▶ 1 – 5 – 6- – 4</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>7° — Eksik derece (veya 5/7)</strong>
              <span>7. derece eksiktir (Do tonunda <strong>B°</strong>), ama pop ve country'de çoğu zaman <strong>5/7</strong> (G/B) çevrimiyle değiştirilir.</span>
            </div>
          </div>
        </div>

        <div class="article-highlight-box">
          <h4>Roma rakamlarından farkı (I – V – vi – IV)</h4>
          <p>
            Armonik olarak birebir aynı anlama gelirler. Arap rakamlarını elle yazmak daha hızlıdır ve loş sahne ışığında nota sehpasından hatasız okunur (kimse <code>4</code> ile <code>6-</code>'yı karıştırmaz, oysa <code>iv</code> ile <code>vi</code> birbirine çok benzer).
          </p>
        </div>

        <h3>3. Bir chart'ın temel sembolleri (stüdyo kısaltmaları)</h3>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">2- / 6-</span>
            <span class="nns-legend-desc">Tire (veya m) = minör akor</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1/3</span>
            <span class="nns-legend-desc">Eğik çizgi = başka bas üzerinde akor</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym nns-legend-underline">4 &nbsp; 5</span>
            <span class="nns-legend-desc">Altı çizili = tek ölçüde 2 akor (Split Bar)</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">1◇</span>
            <span class="nns-legend-desc">Baklava = tek kez vur ve tınlamaya bırak</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">7°</span>
            <span class="nns-legend-desc">Küçük daire = eksik üçlü akor</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">^ / &lt;</span>
            <span class="nns-legend-desc">Push = erken giriş (senkop)</span>
          </div>
        </div>
        <ul class="article-steps-list">
          <li><strong>1 rakam = 1 tam ölçü:</strong> Her rakam genellikle 4 vuruş sürer.</li>
          <li><strong>Minör parçalar:</strong> Pek çok stüdyo müzisyeni aynı kalıpları korumak için bunları ilgili majörden (<strong>6-</strong> ile başlayarak) yazar.</li>
        </ul>

        <h3>4. Stüdyo renkleri ve eğik çizgili (Slash) akorlar</h3>
        <p>
          7 diyatonik derecenin ötesinde bu altı çözüm stüdyoda her gün karşımıza çıkar (<strong>Do majör</strong> örnekleri):
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row"><div><strong>1/3 (C/E) — Birinci çevrim</strong><span>Yükselen bir bas çizgisiyle <strong>1 → 1/3 → 4</strong> (C → C/E → F) akışını pürüzsüzce bağlar.</span></div></div>
          <div class="song-cheat-row"><div><strong>4/5 (F/G) — Gospel / pop askısı</strong><span><strong>1</strong>'e çözülmeden önce sıcak, askıda bir gerilim yaratır.</span></div></div>
          <div class="song-cheat-row"><div><strong>5/7 (G/B) — 1'e giden yeden bas</strong><span><strong>1 → 5/7 → 6-</strong> gibi klasik inişlerde çoğu zaman 7° yerine kullanılır.</span></div></div>
          <div class="song-cheat-row"><div><strong>♭7 (B♭) — Rock ve country rengi</strong><span>Klasik miksolidyen ödünçleme (<strong>1 – ♭7 – 4 – 1</strong>).</span></div></div>
          <div class="song-cheat-row"><div><strong>4- (Fm) — Minör subdominant</strong><span><strong>4 → 4- → 1</strong> geçişi anında melankolik bir nüans katar.</span></div></div>
          <div class="song-cheat-row"><div><strong>2 (D majör) — İkincil dominant → 5</strong><span>Tiresiz majör 2, doğrudan <strong>5</strong>'e doğru iter (D → G → C).</span></div></div>
        </div>

        <div class="article-highlight-box">
          <h4>Etkileşimli şemada canlı dene</h4>
          <p>
            12 tonun hepsini keşfetmek ve her dereceyi dinlemek için <strong>Nashville Sayı Sistemi aracını</strong> aç; ya da gerçek ton, perde ve akor şekillerini dönüştürmek için özel <strong>Kapo Çeviriciyi</strong> kullan:
          </p>
          <button class="btn-tool" type="button" data-open-nashville-tool="1">▶ Nashville aracını aç</button>
          <button class="btn-tool" type="button" data-open-capo-tool="1">▶ Kapo çeviriciyi aç</button>
        </div>
      </div>
    `},{"id":"art-review-mistakes","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 12a8.5 8.5 0 0 1 14.6-5.9L20.5 8.5\"/><path d=\"M20.5 3.5v5h-5\"/><path d=\"M20.5 12a8.5 8.5 0 0 1-14.6 5.9L3.5 15.5\"/><path d=\"M3.5 20.5v-5h5\"/><path d=\"M10 12.2l1.6 1.6 3-3.3\"/></svg>","badgeClass":"badge-sage","title":"Hatalarım neden geri geliyor?","subtitle":"Lauscher karıştırdıklarını nasıl tekrar ettiriyor – ve aralıklı öğrenme neden bu kadar iyi işliyor","tag":"Öğrenme ve yöntem","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Sistemli öğrenme</span>
        <h2>Hataların, kişisel çalışma planındır</h2>
        <p class="article-lead">
          Belki fark etmişsindir: küçük altılıyı büyük altılıyla karıştırdın ve birkaç soru sonra aynı küçük altılı yeniden karşına çıkıyor. Bu tesadüf değil. Lauscher neleri karıştırdığını aklında tutar ve oturana kadar geri getirir – puan yok, sayaç yok, sessizce arka planda.
        </p>

        <h3>Arka planda neler oluyor</h3>
        <ul class="article-steps-list">
          <li><strong>Önce kısa bir mola:</strong> Karıştırılan öğe hiçbir zaman hemen geri gelmez, en erken 2–3 soru sonra gelir. Böylece son cevabı hatırlamakla yetinmez, onu gerçekten tanımak zorunda kalırsın.</li>
          <li><strong>Sonra giderek artan aralıklarla:</strong> İlk doğru cevaptan sonra 5–8 soru, ardından 8–11 soru bekler. Her aralık biraz daha uzundur – bilgi tam da böyle uzun süreli belleğe geçer.</li>
          <li><strong>Gerçekten oturana kadar:</strong> Bir öğe ancak ilk denemede 2 kez doğru bilindiğinde tamam sayılır. Birkaç kez karıştırdıysan 3 kez gerekir.</li>
          <li><strong>Diğer taraf da:</strong> Yanlışlıkla seçtiğin cevap da bir kez gelir. Her karıştırmanın iki tarafı vardır – ikisini de çalışırsın.</li>
        </ul>

        <div class="k-meta-box">
          <div><strong>Bir oturumda şöyle görünebilir:</strong></div>
          <div>Soru 4: Küçük altılıyı büyük altılı sanıyorsun. ✗</div>
          <div>Soru 7: Küçük altılı geri geliyor – bu kez doğru. ✓</div>
          <div>Soru 8: Karşılaştırma için bir kez büyük altılı çalıyor.</div>
          <div>Soru 14: Küçük altılı bir kez daha – yine doğru. ✓ Oturdu!</div>
        </div>

        <h3>Günler boyunca: zayıf nokta ağırlıkların</h3>
        <p>
          Oturum belleği yalnızca uygulama açıkken çalışır. Zor öğelerin yeniden başlatmadan sonra kaybolmaması için Lauscher ayrıca küçük <strong>zayıf nokta ağırlıkları</strong> tutar: her hata bir öğenin ağırlığını artırır, ilk denemedeki her doğru cevap azaltır. Normal rastgele seçimde zor öğeler böylece dört kata kadar daha sık çıkar.
        </p>
        <p>
          İlerleme gerçek olduğu için ağırlıklar kendiliğinden zayıflar: dört gün sonra eski bir hata yalnızca yarı değerindedir. Bu arada öğrendiklerin kendiliğinden normal havuza döner.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Nerede etkili</h5>
            <p>Sabit cevap seçenekli tüm alıştırmalarda: aralıklar, akorlar, kadans dereceleri, modlar, solfej, nota okuma, ölçüler ve frekans bantları.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Bilerek nerede değil</h5>
            <p>Sınavlar adil biçimde rastgele kalır, Yalnızca dinle modu değerlendirilmez. Ağırlıklar yalnızca cihazında yerel olarak saklanır ve profil yedeğine dahil edilir.</p>
          </div>
        </div>

        <h3>Neden bu kadar iyi işliyor</h3>
        <ul class="article-steps-list">
          <li><strong>Aralıklı tekrar:</strong> Hermann Ebbinghaus unutma eğrisini daha 19. yüzyılda tanımladı. Bellek araştırmaları o zamandan beri bunu defalarca doğruluyor: giderek artan aralıklarla tekrarlanan şey, tek seferde çalışılandan çok daha uzun süre akılda kalır.</li>
          <li><strong>Yeniden dinlemek yerine hatırlamak:</strong> Her tekrar küçük bir sınavdır. Aktif olarak hatırlamak, bellekteki izi yalnızca yeniden dinlemekten daha çok güçlendirir.</li>
          <li><strong>Ardından arka planda dinlemeye devam etmek:</strong> İkisi birlikte muhtemelen en iyi sonucu verir. Çalıştıktan sonra “Sadece Dinle”yi aç ve sen başka bir şey yaparken aynı sesler birkaç dakika daha çalsın.</li>
          <li><strong>Karşıtlık kulağı keskinleştirir:</strong> Benzer sesleri yan yana duymak, kulağına tam da önemli olan farkı öğretir.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Dinleme testi: klasik bir karıştırma</h4>
          <p>Küçük ve büyük altılı arasında yalnızca yarım ses fark vardır. İkisini art arda dinle ve renge dikkat et: yumuşak ve özlemli mi – yoksa açık ve parlak mı?</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="8">▶ Küçük altılı</button>
            <button class="btn-tool" data-play-int-asc="9">▶ Büyük altılı</button>
          </div>
        </div>

        <h3>En iyi nasıl yararlanırsın</h3>
        <ul class="article-steps-list">
          <li><strong>Hataları geçiştirme:</strong> Yanlış cevaptan sonra A/B karşılaştırma düğmelerini kullan ve iki sesi bilinçli olarak dinle.</li>
          <li><strong>Kısa ve sık:</strong> Haftaya yayılmış birkaç kısa oturum, artan aralıklara mükemmel uyar.</li>
          <li><strong>Tahmin etme, dinle:</strong> Dürüst bir hata, şanslı bir tahminden daha çok işe yarar – kulağının hâlâ nerede beslenmeye ihtiyacı olduğunu tam olarak gösterir.</li>
        </ul>
      </div>
    `},{"id":"art-modes-colors","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 20h4v-3.5h4V13h4V9.5h4V6\"/><circle cx=\"19\" cy=\"4.5\" r=\"1.6\"/><path d=\"M3 20h18\"/></svg>","badgeClass":"badge-lilac","title":"Doryen mod neden Santana gibi tınlıyor?","subtitle":"Tek bir nota farkı yaratır: modları karakteristik notalarından böyle tanırsın","tag":"Modlar ve ses rengi","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Modları duymak</span>
        <h2>Aynı yedi notadan yedi renk</h2>
        <p class="article-lead">
          Piyanoda yalnızca beyaz tuşları çal – bir kez Do'dan Do'ya, bir kez Re'den Re'ye. Bunlar tamamen aynı notalar, ama biri çocuk şarkısı gibi, diğeri Santana'nın <em>„Oye Como Va”</em>sı gibi tınlar. Nedeni: ana ses kayınca „ev” de kayar ve yarım sesler başka yerlere düşer. Her moda rengini veren tam olarak budur.
        </p>

        <h3>Hile: her zaman majör ya da minörle karşılaştır</h3>
        <p>
          Kimse yedi modu kulaktan ezberlemez. Eğitimli kulaklar kendilerine iki soru sorar: <strong>temel akor majör mü yoksa minör mü tınlıyor?</strong> Sonra: <strong>hangi tek nota normal majör ya da minörden farklı?</strong> Bu nota <strong>karakteristik notadır</strong> – modun tüm kişiliği.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-peach">
            <h5>Lidyen = ♯4'lü majör</h5>
            <p>Artık dörtlü majörü yerden kaldırır: süzülen, büyülenmiş, sinematik. John Williams'ın film müziklerinde, <em>Simpsonlar</em>'ın jeneriğinde ve Joe Satriani'de tipiktir.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="lydian">▶ Karakteristik dönüş</button>
              <button class="btn-tool" data-play-mode-vamp="lydian">▶ Sarkaç I – II</button>
            </div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Miksolidyen = ♭7'li majör</h5>
            <p>Küçük yedili majörü topraksı, rahat ve rock'çı yapar – acele eden yeden ses olmadan. <em>„Sweet Home Alabama”</em>, <em>„Norwegian Wood”</em> ve sayısız rock ve folk riffinde duyarsın.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="mixolydian">▶ Karakteristik dönüş</button>
              <button class="btn-tool" data-play-mode-vamp="mixolydian">▶ Sarkaç I – ♭VII</button>
            </div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Doryen = ♮6'lı minör</h5>
            <p>Büyük altılı minörü aydınlatır: rahat, groovy, biraz umutlu. <em>„Oye Como Va”</em>, Miles Davis'in <em>„So What”</em>ı ve <em>„Scarborough Fair”</em> onunla yaşar.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="dorian">▶ Karakteristik dönüş</button>
              <button class="btn-tool" data-play-mode-vamp="dorian">▶ Sarkaç i – IV</button>
            </div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Frigyen = ♭2'li minör</h5>
            <p>Ana sesin hemen üstündeki küçük ikili karanlık, İspanyol ve tehditkâr tınlar – flamenko ve metal riffleri onu sever.</p>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-mode-turn="phrygian">▶ Karakteristik dönüş</button>
              <button class="btn-tool" data-play-mode-vamp="phrygian">▶ Sarkaç i – ♭II</button>
            </div>
          </div>
        </div>

        <h3>Tek nota farkla komşular</h3>
        <p>En çok karıştırma, yalnızca bir notası farklı olan iki mod arasında olur. Çiftleri art arda dinle, hep Do'dan:</p>
        <p><strong>İyonik ↔ Lidyen:</strong> yalnızca dörtlü (Fa ya da Fa diyez)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ Do İyonik</button>
          <button class="btn-tool" data-play-mode-scale="lydian">▶ Do Lidyen</button>
        </div>
        <p><strong>İyonik ↔ Miksolidyen:</strong> yalnızca yedili (Si ya da Si bemol)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="ionian">▶ Do İyonik</button>
          <button class="btn-tool" data-play-mode-scale="mixolydian">▶ Do Miksolidyen</button>
        </div>
        <p><strong>Eolyen ↔ Doryen:</strong> yalnızca altılı (La bemol ya da La)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ Do Eolyen</button>
          <button class="btn-tool" data-play-mode-scale="dorian">▶ Do Doryen</button>
        </div>
        <p><strong>Eolyen ↔ Frigyen:</strong> yalnızca ikili (Re ya da Re bemol)</p>
        <div class="k-btn-row">
          <button class="btn-tool" data-play-mode-scale="aeolian">▶ Do Eolyen</button>
          <button class="btn-tool" data-play-mode-scale="phrygian">▶ Do Frigyen</button>
        </div>

        <h3>Aydınlıktan karanlığa</h3>
        <p>
          Yedi modu Lidyen'e göre kaç notanın pesleştiğine göre sıralarsan, en aydınlıktan en karanlığa bir merdiven çıkar: <strong>Lidyen → İyonik → Miksolidyen → Doryen → Eolyen → Frigyen → Lokriyen</strong>. Her adım tam olarak bir notayı pesleştirir. Lokriyen en alttadır: eksik beşlisi yüzünden kararlı bir temel akoru yoktur ve neredeyse yalnızca metal ve cazda görülür.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="modes">Modlar rehberine →</button>
        </div>

        <div class="article-highlight-box">
          <h4>Mod alıştırması için ipuçları</h4>
          <ul class="article-steps-list">
            <li><strong>Önce majör mü minör mü karar ver:</strong> Ana sesin üstündeki üçlü seçimi hemen ikiye böler.</li>
            <li><strong>Ana ses bordonunu aç:</strong> Tutulan bir ana sesin üstünde karakteristik notanın her sürtünmesini çok daha net duyarsın.</li>
            <li><strong>Ana sesi mırıldan:</strong> Hangi notanın „yabancı ama güzel” geldiğine dikkat et. Neredeyse her zaman karakteristik notadır.</li>
          </ul>
        </div>
      </div>
    `},{"id":"art-frequency-words","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 21v-6\"/><path d=\"M5 11V3\"/><path d=\"M12 21v-9\"/><path d=\"M12 8V3\"/><path d=\"M19 21v-4\"/><path d=\"M19 13V3\"/><path d=\"M2.5 15h5\"/><path d=\"M9.5 8h5\"/><path d=\"M16.5 17h5\"/></svg>","badgeClass":"badge-peach","title":"Gövde, keskinlik ve hava","subtitle":"Ses mühendisleri frekanslar hakkında nasıl konuşur – ve prodüksiyon alıştırmalarındaki bantlar ne anlama gelir","tag":"Prodüksiyon ve miks","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Frekansları duymak</span>
        <h2>20 Hz'den 20 kHz'e bir harita</h2>
        <p class="article-lead">
          Stüdyoda neredeyse kimse „Lütfen 2,5 kHz'de 3 dB artır” demez. Daha çok „Gitarda keskinlik eksik”, „Miks bulanık” ya da „Vokale biraz hava ver” denir. Bu imgelerin arkasında oldukça belirli frekans aralıkları vardır. Onları bildiğinde miks ipuçlarını hemen anlarsın – ve prodüksiyon alıştırmalarında bantları daha hızlı eşleştirirsin.
        </p>

        <p>
          Kulağımız aşağı yukarı 20 Hz ile 20 kHz arasını duyar, üst sınır yaşla birlikte düşer. Perdeyi doğrusal değil oranlarla algıladığımız için her frekans ikiye katlanışı bir oktavdır: 63 → 125 → 250 → 500 Hz kulağa eşit adımlar gibi gelir, sayılar giderek daha büyük atlasa da.
        </p>

        <div class="article-highlight-box">
          <h4>Dinleme testi: tüm spektrum boyunca</h4>
          <p>Bir sinüs sesi 63 Hz'den 12 kHz'e büyük adımlarla ilerler. En derin bas ve en tiz için iyi kulaklık gerekir – telefon hoparlörleri bunları zar zor verir. Kısık sesle başla!</p>
          <button class="btn-tool" data-play-freqs="63,125,250,500,1000,2000,4000,8000,12000" data-osc="sine" data-dur="0.75" data-seq-step="800">▶ Sinüs yolculuğu 63 Hz → 12 kHz</button>
        </div>

        <h3>Bantlar ve lakapları</h3>
        <p>Her düğme pembe gürültü çalar, önce düz, sonra o bantta güçlü bir artışla – tıpkı EQ alıştırmasındaki gibi. Neyin değiştiğine dikkat et ve onun için kendi kelimeni bul.</p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Baslar: temel ve vuruş</h5>
            <p>Bas davul, bas gitar ve pes çalgıların temel sesleri burada yaşar. Alt bası duymaktan çok bedeninle hissedersin. Fazlası: gümbürtülü. Azı: ince ve güçsüz.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("63")}${renderKnowledgeEqChip("125")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Alt orta: sıcaklık ya da bulanıklık</h5>
            <p>Neredeyse her çalgının burada enerjisi vardır, bu yüzden bu bölge hızla birikir. Biraz sıcak ve dolgun, fazlası bulanık ya da „karton gibi” tınlar. Mikste en sık burada kesilir.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("250")}${renderKnowledgeEqChip("500")}</div>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>Orta: gövde ve çekirdek</h5>
            <p>Gitarın, piyanonun ve sesin merkezi. Fazlası genizden, teneke gibi ya da telefon gibi, azı içi boş tınlar. Bir çalgının tanınır kalıp kalmayacağı burada belirlenir.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("800")}${renderKnowledgeEqChip("1000")}${renderKnowledgeEqChip("1600")}</div>
          </div>
          <div class="k-compare-box is-sage">
            <h5>Varlık: keskinlik ve anlaşılırlık</h5>
            <p>Kulağımız en hassas burada. Hafif bir artış vokali ve gitarı öne çıkarır ve ünsüzleri netleştirir. Fazlası çabucak sert, saldırgan ve yorucu olur.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("2000")}${renderKnowledgeEqChip("2500")}${renderKnowledgeEqChip("4000")}</div>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Tizler: parlaklık ve hava</h5>
            <p>6–8 kHz civarında ıslıklı sesler ve ziller oturur (fazlası: keskin ve tıslayan), daha yukarıda ise miksi açık ve kaliteli gösteren parlaklık ve „hava”.</p>
            <div class="k-btn-row">${renderKnowledgeEqChip("6300")}${renderKnowledgeEqChip("8000")}${renderKnowledgeEqChip("12000")}</div>
          </div>
        </div>

        <h3>Neden sayı yerine kelime?</h3>
        <p>
          Sayılar kesindir, kelimeler ise duyduğunu anlatır. Üstelik her frekans değeri aslında bir bölgedir: geniş bir EQ (EQ alıştırmasının 1. seviyesindeki gibi) neredeyse bir oktavı etkiler, cerrahi bir EQ (3. seviye) yalnızca dar bir şeridi. „Keskinlik” gibi bir kelime bu yüzden tam bir noktayı değil, bir çevreyi anlatır.
        </p>
        <div class="k-song-ref">
          <strong>Profesyonel hile „boost &amp; sweep”:</strong> Ses mühendisleri dar bir bandı güçlü biçimde artırır ve sorun açıkça öne çıkana kadar yavaşça spektrumda gezdirir. Tam orada keserler. EQ alıştırması tam olarak bu dinlemeyi çalıştırır.
        </div>

        <h3>Kulaklarını koru</h3>
        <p>
          Frekans çalışması en iyi düşük seste yapılır. Yüksek seste baslar ve tizler daha çok öne çıkar ve kulak çabuk yorulur. Sesi yanında hâlâ normal konuşulabilecek şekilde ayarla ve 20–30 dakikada bir mola ver.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-jump-ref="production">Prodüksiyon rehberine →</button>
        </div>
      </div>
    `},{"id":"art-temperament","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.5 2.5v8a3.5 3.5 0 0 0 7 0v-8\"/><path d=\"M12 14v7.5\"/><path d=\"M9.5 21.5h5\"/><path d=\"M18.5 5.5c1 1.2 1 3 0 4.2\"/><path d=\"M20.8 3.8c2 2.2 2 5.4 0 7.6\"/></svg>","badgeClass":"badge-sage","title":"Piyano neden bilerek akortsuz?","subtitle":"Saf ve eşit tamperaman, Pisagor koması ve akort cihazındaki „Sweetened”ın anlamı","tag":"Akort ve akustik","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Akort ve akustik</span>
        <h2>Her gün duyduğun bir uzlaşma</h2>
        <p class="article-lead">
          Kesin konuşmak gerekirse, yeni akort edilmiş bir piyano neredeyse tüm aralıklarda hafifçe akortsuzdur – ve bu tamamen bilerek yapılır. Ancak böylece aynı klavyede 24 majör ve minör tonun hepsinde çalınabilir. Arkasında müzisyenleri 2000 yılı aşkın süredir uğraştıran bir hesap sorunu yatar.
        </p>

        <h3>Saf aralıklar: basit oranlar</h3>
        <p>
          İki ses birlikte özellikle sakin tınladığında frekansları basit bir oran oluşturur: oktav <strong>2 : 1</strong>, beşli <strong>3 : 2</strong>, büyük üçlü <strong>5 : 4</strong>. Armonikleri o zaman tam olarak çakışır ve hiçbir şey dalgalanmaz.
        </p>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-article-link="art-physics-waves">„Konsonans ve disonans” makalesine →</button>
        </div>

        <h3>Sorun: on iki beşli kapanmıyor</h3>
        <p>
          On iki saf beşliyi üst üste koy (Do – Sol – Re – La – Mi – …), yedi oktav yukarıda yeniden Do'ya varırsın. Teoride. Gerçekte beşliler kulesi biraz fazla yüksektir: (3/2)¹² yaklaşık 129,75 eder, yedi oktav ise tam olarak 2⁷ = 128'dir. Yaklaşık 23,5 sentlik bu fark – neredeyse çeyrek yarım ses – <strong>Pisagor koması</strong> olarak adlandırılır.
        </p>
        <div class="article-highlight-box">
          <h4>Dinleme testi: koma</h4>
          <p>Önce normal Do, sonra ikisi birlikte: on iki saf beşlinin sonundaki Do (başlangıç oktavına indirilmiş) asıl Do ile birlikte. Bu dalgalanma, sistemde bir yerde kaybolması gereken farktır.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.6">▶ Asıl Do</button>
            <button class="btn-tool" data-play-freqs="261.63,265.20" data-osc="triangle" data-dur="3.2">▶ Beşlilerden Do + asıl Do</button>
          </div>
        </div>

        <h3>Çözüm: tüm yarım sesler eşit</h3>
        <p><strong>Eşit tamperaman</strong> komayı on iki beşliye adilce dağıtır. Her yarım ses tam olarak aynı büyüklüktedir (100 sent). Sonuçları:</p>
        <ul class="article-steps-list">
          <li><strong>Beşliler:</strong> 2 sentten biraz az küçük – pratikte saf. En fazla yavaş bir dalgalanma duyarsın.</li>
          <li><strong>Büyük üçlüler:</strong> yaklaşık 14 sent büyük. Dikkatle dinlersen tınıda hızlı bir titreşim fark edersin.</li>
          <li><strong>Karşılığında:</strong> her ton eşit derecede iyi tınlar, modülasyon ve transpozisyon sınırsız mümkündür.</li>
        </ul>
        <div class="article-highlight-box">
          <h4>Dinleme testi: saf ve eşit</h4>
          <p>Tamperanlı üçlüdeki hızlı çırpıntıya dikkat et – saf üçlüde tını yerinde durur. Beşlilerde fark çok daha küçüktür.</p>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,327.03" data-osc="sawtooth" data-dur="3">▶ Saf büyük üçlü (5 : 4)</button>
            <button class="btn-tool" data-play-freqs="261.63,329.63" data-osc="sawtooth" data-dur="3">▶ Tamperanlı büyük üçlü</button>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-freqs="261.63,392.44" data-osc="sawtooth" data-dur="3">▶ Saf beşli (3 : 2)</button>
            <button class="btn-tool" data-play-freqs="261.63,392.00" data-osc="sawtooth" data-dur="3">▶ Tamperanlı beşli</button>
          </div>
        </div>

        <h3>Tarihe kısa bir bakış</h3>
        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Pisagor (Orta Çağ)</h5>
            <p>Saf beşliler, ama çok sert üçlüler – çoğunlukla beşli ve oktavlara dayanan müziğe uygun.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Orta ton (Rönesans ve erken Barok)</h5>
            <p>Saf büyük üçlüler, ama kullanılamaz bir „kurt beşlisi”. Uzak tonlar akortsuz tınlardı ve onlardan kaçınılırdı.</p>
          </div>
          <div class="k-compare-box is-lilac">
            <h5>İyi tamperanlı ve eşit</h5>
            <p>Bach'ın <em>Das Wohltemperierte Klavier</em>'i (1722) 24 tonun hepsinde çalınabileceğini gösterdi – hâlâ hafif renk farklarıyla. Tamamen eşit akort 19. yüzyılda yaygınlaştı ve bugün standarttır.</p>
          </div>
        </div>

        <h3>Akort cihazıyla ilgisi</h3>
        <ul class="article-steps-list">
          <li><strong>Eşit tampere:</strong> varsayılan ayar. Her tel eşit tamperamandaki perdesine akort edilir.</li>
          <li><strong>Sweetened (gitar, „Entonasyon” altında):</strong> Perdeler eşit akorda göre yerleştirilmiştir, ama basarken tel gerginliği ve parmak baskısı birçok notayı hafifçe tizleştirir. Sweetened bu yüzden tellerin çoğunu 0,5 ile 2 senti biraz aşan bir miktar pes akort eder, Si teli referans kalır. Birinci pozisyondaki açık akorlar böylece daha dolgun tınlar.</li>
          <li><strong>Railsback (piyano, „Genişletme” altında):</strong> Piyano telleri serttir, bu yüzden armonikleri biraz fazla tizdir. Akortçular bu yüzden oktavları genişletir: baslar daha pes, tizler daha tiz – uçlarda 30 sente kadar. Eğri, adını fizikçi O. L. Railsback'ten alır.</li>
          <li><strong>Diyapazon:</strong> La için 440 Hz uluslararası standarttır. Birçok orkestra biraz daha yüksek, 442 ya da 443 Hz'e, Barok topluluklar çoğu zaman daha düşük, 415 Hz'e akort eder. Akort cihazında bunu La sürgüsüyle ayarlarsın.</li>
        </ul>
        <div class="k-btn-row">
          <button class="btn-tool" data-open-tuner>Akort cihazını aç →</button>
        </div>
      </div>
    `},{"id":"art-jazz-voicings","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 19h18M3 12h18M3 5h18\"/><circle cx=\"7\" cy=\"19\" r=\"2\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"currentColor\"/><circle cx=\"17\" cy=\"5\" r=\"2\" fill=\"currentColor\"/></svg>","badgeClass":"badge-peach","title":"Caz voicinglerini duymak","subtitle":"Üçlü ve yedilinin tınıyı nasıl şekillendirdiği ve beşlinin ne zaman belirleyici olduğu","tag":"Caz armonisi","render":() => `
      <div class="article-body">
        <h2>Bir akor, iki voicing</h2>
        <p class="article-lead">Voicing, akor seslerinin partiler arasında nasıl dağıtıldığıdır. C7’yi iki kez dinle. Kök ses C basta kalır. Hangi nota yukarı çıkar?</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,4,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Dar C7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,10,16" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Geniş C7</button>
          <p>Üçlü olan E, bir oktav yukarı sıçrar. Şimdi küçük yedili, üçlünün altında yer alır. Bu nota uluslararası yazımda B♭, Alman yazımında ise B olarak adlandırılır.</p>
        </div>
        <h3>Neleri çıkarabilirsin</h3>
        <p>Her iki örnekte de beşli olan G kullanılmaz. C üzerinde büyük üçlü ve küçük yedili, bunun C7 olduğunu anlamak için şimdiden yeterlidir. Yediliyi yarım ses tizleştirirsen Cmaj7 elde edersin. Büyük dokuzlu olan D’yi eklersen Cmaj9 olur.</p>
        <button type="button" class="btn-tool" data-play-chord-offsets="0,4,11,14" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Beşlisiz Cmaj9</button>
        <h3>Bir yarım sesin belirleyici olduğu an</h3>
        <p>Sonraki iki akor aynı kök sese, küçük üçlüye ve küçük yediliye sahiptir. Diğer sesler arasında beşli G’yi takip et. İkinci örnekte bir yarım ses pestleşir.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,7,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7</button>
          <button type="button" class="btn-tool" data-play-chord-offsets="0,3,6,10" data-chord-root="48" data-chord-bass="48" data-chord-play-mode="exact">▶ Cm7♭5</button>
          <p>Yarı eksik akoru duyulur kılan da işte bu eksik beşlidir.</p>
        </div>
        <p>maj9, 7♭9 ve 7♯9 ile daha fazla alıştırma yapmak için “Akorlar (Eşzamanlı)” modunun 4. seviyesini dene.</p>
      </div>`},{"id":"art-jazz-progressions","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M3 8h4m3 4h4m3 4h4M3 14h4m3 4h4m3 4h4M3 2h4m3 4h4m3 4h4\"/></svg>","badgeClass":"badge-sage","title":"Caz akor yürüyüşlerini duymak","subtitle":"ii–V–I'dan turnaround'lara ve triton ikamesine","tag":"Caz armonisi","render":() => `
      <div class="article-body">
        <h2>Do majöre giden iki yol</h2>
        <p class="article-lead">Bas çizgisini takip et. D ile mi başlıyor yoksa F ile mi? Her iki yürüyüş de G7 üzerinden tonik Cmaj7'ye geri döner. Buradaki örnekler doğrudan başlar. Alıştırmada ise yönünü bulman için önce tonik duyulur.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-progression="major-two">▶ Dm7 – G7 – Cmaj7</button>
          <button type="button" class="btn-tool" data-play-jazz-progression="major-four">▶ Fmaj7 – G7 – Cmaj7</button>
          <p>Dm7 ikinci derece üzerinde kurulur. ii7–V7–Imaj7 bağlantısına kısaca ii–V–I deriz. Dm7 içindeki F sesi G7'de de kalır ve ardından yarım ses inerek E'ye gider. İkinci örnekte bas dördüncü dereceden başlar.</p>
        </div>
        <h3>Minörde</h3>
        <p>D üzerinde artık F, A♭ ve C duyarsın. Eksik beşli A♭, Dm7'yi yarı eksiltilmiş akora (iiø7) dönüştürür. Onu Fm7 (iv7) ile karşılaştır. Burada G7 sade bir Do minör üçlüsüne çözülür.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-two">▶ Dm7♭5 – G7 – Cm</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="minor-four">▶ Fm7 – G7 – Cm</button>
        <h3>Turnaround başa geri götürür</h3>
        <p>Akor yürüyüşünü arka arkaya iki kez dinle. G7 üzerindeki açık bitiş yeniden Cmaj7'ye çeker. İkinci örnekte Am7'nin üçlüsü C'den C♯'e yükselir. Böylece vi7, Dm7'ye yönelen ikincil dominant A7'ye (VI7) dönüşür.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-minor">▶ Cmaj7 – Am7 – Dm7 – G7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="turn-dominant">▶ Cmaj7 – A7 – Dm7 – G7</button>
        <h3>Triton ikamesi</h3>
        <p>G7 yerine D♭7 (♭II7) kullan. Kök sesleri G ve D♭ birbirinden bir triton uzaklıktadır. G7'nin her iki kılavuz sesi olan B ve F tınlamaya devam eder. D♭7 içinde B sesini C♭ olarak yazarız. Üçlü ve yedili rollerini değişir. Bas D'den D♭ üzerinden iki yarım ses inerek C'ye ulaşır.</p>
        <button type="button" class="btn-tool" data-play-jazz-progression="fifth">▶ Dm7 – G7 – Cmaj7</button>
        <button type="button" class="btn-tool" data-play-jazz-progression="substitute">▶ Dm7 – D♭7 – Cmaj7</button>
      </div>`},{"id":"art-jazz-phrasing","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 18V6l10-2v12\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"16\" cy=\"16\" r=\"3\"/></svg>","badgeClass":"badge-peach","title":"Caz cümleleme ve swing","subtitle":"Akor sesleri, kromatik yaklaşımlar, senkop ve düz ile swing sekizlikler","tag":"Caz ve melodi","render":() => `
      <div class="article-body">
        <h2>Akor sesleri ve hedef sesler</h2>
        <p class="article-lead">Bir caz melodisi gam içinde nadiren rastgele dolaşır. Armonideki duyulur dayanak noktalarına — özellikle üçlü ve yediliye — yönelir. Cmaj7 üzerindeki bir motif büyük yedili B sesinde durduğunda karakteristik caz rengini hemen duyarsın.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="chord-target:straight">▶ Cmaj7 üzerinde motif (hedef ses B)</button>
          <p>Önce başlangıç sesine odaklan, ardından cümlenin hangi akor sesinde durduğunu dinle.</p>
        </div>
        <h3>Kromatik yaklaşım sesleri ve senkoplar</h3>
        <p>Hedef sese daha güçlü bir çekimle ulaşmak için önüne sıkça gam dışı bir yarım ses konur — örneğin G’den önce F♯ veya E’den önce E♭ gibi. Aynı zamanda caz cümleleri zayıf zamanları vurgulayarak bir sonraki vuruşa bağlamayı sever. Bu senkoplar melodiye ileri doğru bir ivme kazandırır.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="chromatic-sync:straight">▶ Senkop ve kromatik yaklaşım</button>
        <h3>ii–V–I üzerinde cümleleme</h3>
        <p>Dm7 – G7 – Cmaj7 yürüyüşünde kılavuz sesler yarım sesle bağlanır: G7’nin yedilisi F doğrudan Cmaj7’nin üçlüsü E’ye çözülür. Dikte sırasında akor değişimlerini izlemek hedef sesleri duymayı çok kolaylaştırır.</p>
        <button type="button" class="btn-tool" data-play-jazz-phrase="iivi-straight:straight">▶ ii–V–I üzerinde düz cümle</button>
        <h3>Düz sekizlikler ve swing — aynı yazı, farklı yorum</h3>
        <p>Caz notasyonunda swing sekizlikler neredeyse her zaman sıradan düz sekizlik olarak yazılır. Tipik uzun–kısa hissi her vuruşun içinde çalarken oluşur; suslar, bağlar, ölçü çizgileri ve armonik eşlik ise metrik yerlerini korur.</p>
        <div class="article-highlight-box">
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:straight">▶ Aynı cümle: düz</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing">▶ Aynı cümle: swing</button>
          <button type="button" class="btn-tool" data-play-jazz-phrase="swing-compare:swing:solo">▶ Yalnızca swing melodi</button>
          <p><strong>Pratik notu:</strong> Burada kullanılan 2:1 oranı (üçleme dörtlük + sekizlik gibi) kulak eğitimi için basitleştirilmiş bir çalışma modelidir. Gerçek caz müziğinde swing asla katı bir ızgara değildir; tempo, stil ve ifadeye göre daha hafif, daha derin ya da daha düz duyulabilir. Diktede her iki durumda da aynı sekizlikleri yazarsın.</p>
        </div>
      </div>`},{"id":"art-enharmonics","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5.5 5v14M9.5 4v14M3 10l9-2M3 15.5l9-2\"/><path d=\"M16 3.5V19c3-1.6 5-3.6 5-5.7 0-2.6-3.2-2.9-5-.6\"/></svg>","badgeClass":"badge-lilac","title":"Anarmoni: Fa♯ ile Sol♭ aynı mı?","subtitle":"Tek tuş, iki ad: yazılış bir sesin nereye gitmek istediğini neden gösterir","tag":"Armoni ve notasyon","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Armoni ve notasyon</span>
        <h2>Tek tuş, iki ad</h2>
        <p class="article-lead">
          Piyanoda Fa ile Sol arasında tek bir siyah tuş vardır. Bazen adı Fa♯, bazen Sol♭ olur. Aynı tınlayan ama farklı yazılan seslere <strong>anarmonik sesler</strong> denir. Bir adın yerine ötekini koymaya ise <strong>anarmonik değişim</strong> denir.
        </p>

        <h3>Bu sesler aynı tuşu paylaşır</h3>
        <ul class="article-steps-list">
          <li><strong>Siyah tuşlar:</strong> Do♯ = Re♭, Re♯ = Mi♭, Fa♯ = Sol♭, Sol♯ = La♭, La♯ = Si♭. Almancada Si♭ kısaca B diye adlandırılır.</li>
          <li><strong>Beyaz tuşlar:</strong> Mi♯ = Fa, Fa♭ = Mi, Si♯ = Do, Do♭ = Si. Yani beyaz tuşlar da değiştirme işareti alabilir.</li>
          <li><strong>Çift işaretler:</strong> Fa çift diyez = Sol, Si çift bemol = La.</li>
        </ul>

        <h3>Neden tek ad yetmez</h3>
        <p>
          Majör ve minör diziler her nota adını tam bir kez kullanır. Bu yüzden Re majör şöyle yazılır: Re – Mi – <strong>Fa♯</strong> – Sol – La – Si – Do♯. Sol♭ yazılsaydı dizide iki farklı Sol olur, hiç Fa olmazdı. Re♭ majörde durum tersidir: Re♭ – Mi♭ – Fa – <strong>Sol♭</strong> – La♭ – Si♭ – Do. Burada düzeni Fa♯ bozardı.
        </p>
        <p>
          Aynısı akorlar için de geçerlidir. Üç sesli akorlar üçlülerden, yani birer atlanan nota adlarından kurulur. Do minör Do – Mi♭ – Sol diye yazılır. Do – Re♯ – Sol piyanoda aynı tınlar, ama artık üç sesli bir akor gibi görünmez.
        </p>

        <h3>Yazılış yönü gösterir</h3>
        <p>
          Diyez çoğu zaman yukarıyı, bemol çoğu zaman aşağıyı gösterir: Sol♯ La'ya, La♭ Sol'e yönelir. Önce tuşu tek başına, sonra iki farklı ortamda dinle.
        </p>
        <div class="article-highlight-box">
          <h4>Dinleme testi: Sol♯ mi, La♭ mi?</h4>
          <p>Ortadaki akor iki seferde de aynı tuşu içerir. La minörde bu ses Mi7 akorunun üçlüsüdür ve yeden olarak La'ya çıkar. Do majörde ise Fa minör akorunun üçlüsüdür ve Sol'e iner.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="G#4">▶ Yalnızca ses</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="45:60,64,69|40:62,64,68|45:60,64,69" data-step-ms="1100">▶ Sol♯ olarak: Lam – Mi7 – Lam</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:60,64,67|41:60,65,68|48:60,64,67" data-step-ms="1100">▶ La♭ olarak: Do – Fam – Do</button>
          </div>
        </div>
        <p>
          Aralıkların adı da böyle değişir. Fa – La♭ bir <strong>küçük üçlü</strong>, Fa – Sol♯ ise bir <strong>artık ikili</strong> aralığıdır. İkisi de üç yarım ses genişliğindedir. Kulağın bağlama göre karar verir, nota yazısı da bu kararı kayda geçirir.
        </p>

        <h3>Tek triton, iki hedef</h3>
        <p>
          Triton işi özellikle ilginç kılar. Si ve Fa tuşları Sol7 akorunda yer alır; Do♭ ve Fa diye yazıldıklarında Re♭7 akorunda da bulunurlar. İki akor en gergin çekirdeğini paylaşır, yine de bambaşka tonlara çözülür.
        </p>
        <div class="article-highlight-box">
          <h4>Dinleme testi: aynı gerilim, iki çözüm</h4>
          <p>Si – Fa eksik beşlidir ve Do – Mi aralığına doğru kapanır. Do♭ – Fa artık dörtlüdür ve Si♭ – Sol♭ aralığına doğru açılır.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="246.94,349.23" data-osc="triangle" data-dur="1.8">▶ Yalnızca triton</button>
          </div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="43:59,62,65,67|48:60,64,67" data-step-ms="1200">▶ Sol7 → Do</button>
            <button type="button" class="btn-tool" data-play-chord-seq="49:59,61,65,68|42:58,61,66" data-step-ms="1200">▶ Re♭7 → Sol♭</button>
          </div>
        </div>
        <p>
          Besteciler bu belirsizlikten yararlanarak uzak tonlara şaşırtıcı biçimde geçer. Buna <strong>anarmonik modülasyon</strong> denir. Cazda Sol7 yerine çoğu zaman doğrudan Re♭7 çalınır. Bunun adı <strong>triton ikamesi</strong>.
        </p>

        <h3>Tonların da ikizi var</h3>
        <p>
          Fa♯ majör (6 ♯) ile Sol♭ majör (6 ♭) aynı tuşları kullanır ve beşliler çemberinin en altında buluşur. Diğer çiftlerde genellikle daha az işaretli yazılış kazanır: Do♯ majör (7 ♯) yerine Re♭ majör (5 ♭), Do♭ majör (7 ♭) yerine Si majör (5 ♯).
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">Beşliler çemberine git →</button>
        </div>

        <h3>Gerçekten her zaman aynı mı tınlar?</h3>
        <p>
          Piyanoda ve klavyede evet, çünkü eşit tamperaman bütün yarım sesleri aynı büyüklükte yapar. Saf akortta ise hayır: Do'dan iki saf büyük üçlü yukarı çıkarsan bir Sol♯ sesine varırsın. La♭ ise üstteki Do'nun bir saf büyük üçlü altındadır ve yaklaşık 41 sent daha tizdir, yani neredeyse yarım sesin yarısı kadar.
        </p>
        <div class="article-highlight-box">
          <h4>Dinleme testi: saf Sol♯ ve saf La♭</h4>
          <p>Önce sesleri tek tek karşılaştır. Birlikte belirgin biçimde sürtüşürler.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="408.79" data-osc="triangle" data-dur="1.6">▶ Saf Sol♯</button>
            <button type="button" class="btn-tool" data-play-freqs="418.60" data-osc="triangle" data-dur="1.6">▶ Saf La♭</button>
            <button type="button" class="btn-tool" data-play-freqs="408.79,418.60" data-osc="triangle" data-dur="2.6">▶ İkisi birlikte</button>
          </div>
        </div>
        <p>
          Bu yüzden Rönesans ve Barok döneminin bazı org ve klavsenlerinde bölünmüş siyah tuşlar vardı. Şarkı söyleyenler ve yaylı çalgı çalanlar bugün de ses yüksekliğini bağlama göre ayarlar. Ezgilerde Sol♯ gibi bir yeden çoğu zaman hedefine daha da yaklaşır ve La♭ sesinden daha tiz olur.
        </p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-article-link="art-temperament">Akort makalesine git →</button>
        </div>

        <h3>Doğru yazılış nasıl bulunur</h3>
        <ul class="article-steps-list">
          <li><strong>Tonu kontrol et:</strong> Ses diziye aitse dizinin işaretini kullan.</li>
          <li><strong>Akoru kontrol et:</strong> Üç sesli akorları ve yedili akorları üçlüler üst üste gelecek şekilde yaz.</li>
          <li><strong>Yönü kontrol et:</strong> Kromatik geçiş sesleri genellikle çıkarken ♯ ile (Fa – Fa♯ – Sol), inerken ♭ ile (Sol – Sol♭ – Fa) yazılır.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="notation">Değiştirme işaretlerini portede gör →</button>
        </div>
      </div>
    `},{"id":"art-check-tabs","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 5h18M3 10h18M3 15h6M3 20h6\"/><path d=\"m12.5 17.5 3 3 5.5-6\"/></svg>","badgeClass":"badge-peach","title":"Bu Tab Doğru mu?","subtitle":"Sayıların doğru olup olmadığını kulakla kontrol etmek için beş adım","tag":"Pratik","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Pratik</span>
        <h2>Bu Tab Doğru mu?</h2>
        <p class="article-lead">İnternetteki tabları çoğu zaman hayranlar kulaktan yazar. Bazıları çok doğrudur, bazılarında yanlış sayılar vardır. Beş adımda bir taba güvenip güvenemeyeceğini anlarsın.</p>

        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkWritten"></div>
          <h4>Örneğimiz</h4>
          <p>Riff tabda böyle yazıyor. Çalındığında bir yerde farklı tınlıyor. Okumaya devam etmeden önce orayı bulabilir misin?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Yazılan</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Çalınan</span></button>
          </div>
        </div>

        <h3>1. Akordu ve kapoyu kontrol et</h3>
        <p>Önce tabın başına bak. Akort ve kapo perdesi genellikle orada yazar. <strong>Her şey aynı ölçüde</strong> fazla tiz ya da fazla pes tınlıyorsa sayılar büyük olasılıkla doğrudur, yalnızca kapo ya da akort bilgisi eksiktir.</p>
        <div class="article-highlight-box tab-example">
          <h4>Aynı basışlar, kapolu ve kaposuz</h4>
          <p>Kapo 2. perdedeyken riffin tamamı bir tam ses daha tiz tınlar.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Kaposuz</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkCapo">▶ <span class="demo-action">Kapo 2. perdede</span></button>
          </div>
        </div>

        <h3>2. İlk sesi karşılaştır</h3>
        <p>Yalnızca ilk sesi çal ve sesinle tekrarla. Sonra kaydın başını dinle. Aynı ses mi? Geri kalanını kontrol etmek ancak başlangıç doğruysa işe yarar.</p>
        <div class="k-btn-row tab-example">
          <button type="button" class="btn-tool" data-play-tab="checkStart">▶ <span class="demo-action">İlk ses</span></button>
        </div>

        <h3>3. Ezgiyi takip et</h3>
        <p>Ezgiyi mırıldan ve parmağınla tabı izle. Parmağın daha tiz bir tele ya da daha yüksek bir perdeye geçiyorsa ezgi genellikle yükselir. Tel değişirken dikkat et: A telinin 5. perdesi, boş D teliyle aynı tınlar.</p>

        <h3>4. Ritmi vur</h3>
        <p>İnternetteki birçok tabda ritim yazmaz. Kayıtla birlikte ritmi vur ve sayıları söyle. Böylece hangi seslerin kısa olduğunu fark edersin.</p>
        <div class="article-highlight-box tab-example">
          <h4>Aynı sayılar, farklı ritim</h4>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Bizim riff</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkRhythm">▶ <span class="demo-action">Farklı ritim</span></button>
          </div>
        </div>

        <h3>5. Şüpheli yerleri tek tek kontrol et</h3>
        <p>Bir şey yanlış tınlıyorsa yalnızca o sesi ve bir öncekini çal. Sonra bir perde yukarısını ve bir perde aşağısını dene. Çoğu zaman fark yalnızca bir perde ya da komşu teldir.</p>
        <div class="article-highlight-box tab-example">
          <div data-tab-figure="checkPlayed"></div>
          <h4>Cevap</h4>
          <p>Üçüncü ses yanlıştı: Tabda A telinin 2. perdesi yazıyordu, çalınan ise 3. perde.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-tab="checkWritten">▶ <span class="demo-action">Yazılan</span></button>
            <button type="button" class="btn-tool" data-play-tab="checkPlayed">▶ <span class="demo-action">Çalınan</span></button>
          </div>
        </div>

        <h3>Senin basışın da farklı olabilir</h3>
        <p>Aynı ses çoğu zaman birkaç yerde bulunur. Videodaki kişi tabdan farklı bir yerde çalıyorsa ikisi de doğru olabilir. Önemli olan ne duyduğundur.</p>

        <div class="article-highlight-box">
          <h4>Tablar sandığından daha eski</h4>
          <p>Lavtacılar 500 yıldan uzun süre önce de tablatür yazıyordu. 1507’de Venedik’te ilk basılı lavta kitapları yayımlandı; bunlar Francesco Spinacino’nundu. İtalya’da en tiz tel o zamanlar genellikle <strong>alttaydı</strong>. Fransa’da sayı yerine <strong>harf</strong> kullanılırdı: a boş tel, b 1. perde demekti. İspanyol Luis de Milán 1536’da sayılarla yazdı ve en tiz teli bugünkü gibi en üste koydu.</p>
        </div>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="tablature">Teori: Tablatür →</button>
        </div>
      </div>
    `},{"id":"art-piano-comping","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M9 13v7M15 13v7\"/><path d=\"M7.5 4v9h3V4M13.5 4v9h3V4\"/></svg>","badgeClass":"badge-sage","title":"Piyano: akor kâğıdından şarkıya","subtitle":"Solda bas ve sağda üçlü akor neden henüz şarkı gibi duyulmaz?","tag":"Piyano uygulaması","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-peach">Uygulama</span>
        <h2>Akor kâğıdından şarkıya</h2>
        <p class="article-lead">Akorları biliyorsun. Solda bası, sağda üçlü akoru çalıyorsun ama yine de şarkı gibi duyulmuyor. Sorun akor tutuşlarında değil. Kayıtta duyduklarının çoğu akor kâğıdında yazmaz.</p>
        <p>Eksik olanlar basın gittiği yol, seslerin dizilişi, ritim, dolgular ve şarkının kuruluşu. Burada hepsi sırayla, katman katman ekleniyor, hep aynı dört akorun üzerinde.</p>
        <div class="article-highlight-box comping-example">
          <h4>İki seferinde de kâğıtta C, G, Am, F yazıyor</h4>
          <p>Önce iki sürümü de dinle. Şemada her satır bir tuştur, tizden pese doğru sıralanır. Kutular tuşun ne zaman duyulduğunu gösterir. Yalnızca o ölçüyü duymak için bir akora dokun.</p>
          <div data-comping-figure="sheet"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Kâğıttaki gibi</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Şarkıdaki gibi</span></button>
          </div>
        </div>
        <h3>1. Önce dinle: Kim ne çalıyor?</h3>
        <p>Kayıtta çoğunlukla koca bir grup çalar, senin ise iki elin var. Bu yüzden her şeyi taklit etme, en önemli olanı aktar.</p>
        <ul class="article-steps-list">
          <li><strong>Bas ve bas davul</strong> sol eline geçer.</li>
          <li><strong>Trampet veya alkış</strong> sağ elde vurguya dönüşür, genellikle 2 ve 4’te.</li>
          <li><strong>Hi-hat veya gitar</strong> aradaki hafif seslere dönüşür, çoğu zaman başparmakla çalınır.</li>
          <li><strong>Yaylılar ve ped sesleri</strong> uzun seslere ve pedala dönüşür.</li>
          <li><strong>Herkesin tanıdığı riff</strong> sağ elde en üste gelir.</li>
          <li><strong>Vokali</strong> sen çalmazsın. Ona yer bırakırsın.</li>
        </ul>
        <p>Nakaratı üç kez dinle: bir kez yalnızca bası, bir kez yalnızca davulu, bir kez de mırıldanacağın şeyi. Bunlardan <strong>bir bas çizgisi, bir ritim ve bir tanıtıcı öge</strong> seç. Daha fazlası nadiren gerekir.</p>
        <h3>2. Sol el: Bas bir yere gidiyor</h3>
        <p>Kök sesi yalnızca 1’e koyarsan ortaya dört ayrı akor çıkar. Şarkıda ise bas, onları birbirine bağlayan bir çizgi çalar. Bunun üç yolu var:</p>
        <ul class="article-steps-list">
          <li><strong>Bas davulun ritmini al.</strong> Çok yaygın olanı 1, “2 ve”, 3’tür.</li>
          <li><strong>Atlamak yerine adım adım yürü.</strong> G akorunda basa B (Si) sesini koy, çizgi C, B, A diye iner. Akor kâğıdında bu G/B diye yazılır.</li>
          <li><strong>Değişimden hemen önce bağlayıcı bir ses çal.</strong> Burada G sesi A’dan F’ye, daha sonra da F’den C’ye götürür.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Kök sesten çizgiye</h4>
          <p>Sağ el aynı kalır. Yalnızca sol el değişir.</p>
          <div data-comping-figure="bass" data-comping-start="2"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="sheet">▶ <span class="demo-action">Yalnızca kök sesler</span></button>
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Bas çizgisi</span></button>
          </div>
        </div>
        <h3>3. Sağ el: Üçlü akor yerine tını</h3>
        <p>Pop şarkılarında yalın üçlü akoru, kâğıdın düşündürdüğünden daha az duyarsın. Farkı üç şey yaratır:</p>
        <ul class="article-steps-list">
          <li><strong>Bir ses yerinde kalır.</strong> Burada G sesi dört akorun hepsine uyar. Am’yi Am7 yapar, F ise üçlüsü A olmadan açık ve geniş duyulur (Fsus2).</li>
          <li><strong>Çift sesler çıkar.</strong> B zaten bastaysa sağ elde tekrar çalman gerekmez.</li>
          <li><strong>En üstteki ses en önemlisidir.</strong> Küçük bir melodi gibi duyulur, burada C, D, C, C. Vokalle çakışıyorsa başka bir konum ara.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Üçlü akor mu, açık tını mı?</h4>
          <p>Bas çizgisi aynı. Sağ elde yalnızca hareket etmesi gereken sesler hareket eder.</p>
          <div data-comping-figure="voicing"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="bass">▶ <span class="demo-action">Üçlü akorlar</span></button>
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Açık tını</span></button>
          </div>
        </div>
        <h3>4. İki el tek bir groove çalar</h3>
        <p>Genellikle en çok burada takılınır. Birçok kişi sağ ve sol eli ayrı ayrı çalışır, sonra birleştirir. Oysa groove ancak ellerin <strong>arasında</strong> doğar. Bu yüzden sağ elini böl: Üst sesler vuruşlara gelir, başparmak aralarda hafifçe çalar. Bas ile birlikte bu, hi-hat gibi kesintisiz sekizlikler verir.</p>
        <p>Önce masaya vurarak çalış ve şöyle say: “birlikte, başparmak, üst, birlikte, birlikte, başparmak, üst, başparmak”. Tuşları ancak bu akıcı hâle gelince ekle.</p>
        <div class="article-highlight-box comping-example">
          <h4>Uzun mu, groove’lu mu?</h4>
          <p>Sesler aynı, yalnızca ölçüye farklı dağılmış.</p>
          <div data-comping-figure="groove"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="voicing">▶ <span class="demo-action">Uzun akorlar</span></button>
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">Groove ile</span></button>
          </div>
        </div>
        <h3>5. Akor sandığından erken gelir</h3>
        <p>Birçok pop şarkısında akor 1’de değil, daha “4 ve”de değişir. Bas ise yine 1’de gelir. Bu küçük kayma müziği ileri iter, onsuz bir şarkı kolayca katı duyulabilir. Şemadaki kesik çizgili çerçeve, önceki ölçüden hâlâ süren bir sesi gösterir.</p>
        <div class="article-highlight-box comping-example">
          <h4>1’de mi, erken mi?</h4>
          <p>Ölçüler arasındaki geçişe kulak ver. Erken değişimi önce tek bir yerde çalış, örneğin F’den önce.</p>
          <div data-comping-figure="push" data-comping-start="1"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="groove">▶ <span class="demo-action">1’de değişim</span></button>
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Erken değişim</span></button>
          </div>
        </div>
        <h3>6. Boşluklara çal</h3>
        <p>Kimse şarkı söylemiyorsa piyano yanıt verebilir. Üç ila beş ses yeter, sonuncusu da bir sonraki akora götürür. Do majörde <strong>C, D, E, G ve A</strong> dört akorun hepsine uyar. Şarkının bilinen bir riff’i varsa kendi dolgun yerine onu çal. Hangi şarkı olduğunu en güzel akordan bile daha çabuk belli eder.</p>
        <div class="article-highlight-box comping-example">
          <h4>Dördüncü ölçü yanıt verir</h4>
          <p>Şema, dolgunun olduğu ölçüyü gösterir.</p>
          <div data-comping-figure="song" data-comping-start="3"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="push">▶ <span class="demo-action">Dolgusuz</span></button>
            <button type="button" class="btn-tool" data-play-comping="song">▶ <span class="demo-action">Dolgulu</span></button>
          </div>
        </div>
        <h3>7. Kıta ve nakarat aynı değildir</h3>
        <p>Çoğu zaman şarkı boyunca aynı birkaç akor döner. Yine de bir şeylerin gelişmesi dört ayara bağlıdır: kaç ses çaldığın, ne kadar tiz ve ne kadar güçlü çaldığın, basın ne kadar hareketli olduğu.</p>
        <ul class="article-steps-list">
          <li><strong>Giriş:</strong> riff ya da yalnızca üst sesler.</li>
          <li><strong>Kıta:</strong> uzun bas, az ses, sözler için bolca yer.</li>
          <li><strong>Nakarattan önce:</strong> groove başlar ve güçlenir. Ya da bir vuruş sessizlik bırakırsın.</li>
          <li><strong>Nakarat:</strong> solda oktavlar (elin küçükse tek bas sesleri), sağda dolu akorlar, 2 ve 4’te vurgu.</li>
          <li><strong>Son kıta veya köprü:</strong> bir kez daha neredeyse hiçbir şey. Böylece son nakarat etkisini gösterir.</li>
        </ul>
        <div class="article-highlight-box comping-example">
          <h4>Dört ölçü kıta, dört ölçü nakarat</h4>
          <p>İki bölümün akorları ve temposu aynı.</p>
          <div data-comping-figure="verse"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="verse,chorus">▶ <span class="demo-action">Önce kıta, sonra nakarat</span></button>
          </div>
        </div>
        <h3>8. Senin şarkın hangi türden?</h3>
        <p>Her şarkı sekizliklerle salınmaz. Bas çizgisini ve konumu koru, yalnızca ritmi değiştir. Adı geçen şarkılar bir çalış biçimini temsil eder. Örnekler ise bize ait küçük kalıplardır.</p>
        <div class="article-highlight-box comping-example">
          <h4>Kırık onaltılıklar</h4>
          <p>Adele’in “Someone Like You” şarkısındaki gibi eşit bir akış duyarsın. Sağ el, uzun bir basın üzerinde alt, üst, orta, üst diye gidip gelir. Her dörtlü grubun yalnızca ilk sesi vurgulanır.</p>
          <div data-comping-figure="broken"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="broken">▶ <span class="demo-action">Kırık onaltılıklar</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Üç, üç, iki</h4>
          <p>Coldplay’in “Clocks” şarkısındaki gibi dönüp duran ve vuruşa karşı çeken bir kalıp duyarsın. Sekiz sekizliği 3 + 3 + 2 diye böl ve her seferinde en üst sesi vurgula. Ayağın bu sırada eşit dörtlükler vurmaya devam eder.</p>
          <div data-comping-figure="tresillo"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="tresillo">▶ <span class="demo-action">Üç, üç, iki</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Altı sekizlik balad</h4>
          <p>“1 2 3 4 5 6” diye sayabilir, 1 ve 4’te salınırsın, Leonard Cohen’in “Hallelujah” şarkısındaki gibi. Bas 1 ve 4’te gelir, sağ el akoru yukarı çıkıp tekrar iner.</p>
          <div data-comping-figure="six"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="six">▶ <span class="demo-action">Altı sekizlik balad</span></button>
          </div>
        </div>
        <div class="article-highlight-box comping-example">
          <h4>Gitar şarkısı</h4>
          <p>Orijinalde ağırlıklı olarak bir gitar çalar. Üçlü akorları uzatmak yerine gitarın vuruş kalıbını aktar. Çok yaygın bir kalıp “aşağı, aşağı yukarı, yukarı aşağı yukarı”dır: sağ el 1, 2, “2 ve”, “3 ve”, 4, “4 ve”de çalar. 3’te vuruş yoktur, oraya sol el girer.</p>
          <div data-comping-figure="strum"></div>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-comping="strum">▶ <span class="demo-action">Gitar şarkısı</span></button>
          </div>
        </div>
        <h3>Yeni bir şarkıya nasıl başlarsın?</h3>
        <ol class="article-steps-list">
          <li><strong>Dinle:</strong> yukarıdaki gibi nakaratı üç kez. Basın nerede çaldığını ve akorun 1’de mi, daha erken mi değiştiğini kâğıda işaretle.</li>
          <li><strong>Bas:</strong> yalnızca bas çizgisini çal ve melodiyi mırıldan.</li>
          <li><strong>Konum:</strong> yerinde kalabilecek sesi bul ve en üst sesleri yaz.</li>
          <li><strong>Groove:</strong> yalnızca iki akorla, yavaşça döndür, ta ki çalarken konuşabilene kadar.</li>
          <li><strong>Şarkı:</strong> baştan sona durmadan çal. Sonra kıtayı sadeleştir, en son riff’i ve dolguları ekle.</li>
        </ol>
        <h3>Takıldığında</h3>
        <ul class="article-steps-list">
          <li><strong>Hepsi birden çok geliyor:</strong> katmanları şu sırayla çıkar: dolgular, erken değişimler, başparmak. Bas kalır.</li>
          <li><strong>Groove değişimde tökezliyor:</strong> yalnızca birleşme yerini çalış, yani bir ölçünün son vuruşunu ve sonrakinin ilk vuruşunu.</li>
          <li><strong>Katı duyuluyor:</strong> ses düzeylerini kontrol et. Tınıyı bas ve üst sesler taşır, başparmak zar zor duyulur.</li>
          <li><strong>Bulanık duyuluyor:</strong> her yeni bas sesinde pedalı kısaca kaldır ve hemen ardından yeniden bas. Sol elde pes bölgede sıkışık üçlü akorlar yerine tek sesler, beşliler veya oktavlar çal.</li>
          <li><strong>Şarkı söyleyince her şey dağılıyor:</strong> ikisi birlikte yürüyene kadar bir katman geri dön.</li>
          <li><strong>Kimse şarkı söylemiyor:</strong> melodiyi sağ elde en üstte çal, altına vuruşlarda bir iki akor sesi koy. Aradaki sesleri sol el üstlenir.</li>
          <li><strong>Her şeye rağmen yanlış duyuluyor:</strong> kâğıttan çok kulağına güven. İnternetteki akor kâğıtlarında bas sesleri ve hızlı değişimler çoğu zaman eksiktir.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-open-tool="piano-guide">Araç: Klavye Rehberi →</button>
          <button type="button" class="btn-tool" data-jump-ref="sing-and-play">Teori: Çal ve Söyle →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-4chords">Makale: 4 akor fenomeni →</button>
        </div>
      </div>
    `},{"id":"art-earworms","icon":"<svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12a9 9 0 1 1-2.6-6.4\"/><polyline points=\"18.4 2.6 18.4 5.6 15.4 5.6\"/><circle cx=\"10.2\" cy=\"14.8\" r=\"2\"/><path d=\"M12.2 14.8V8.4l3.6 1.2\"/></svg>","badgeClass":"badge-lilac","title":"Bir melodi neden aklımıza takılır?","subtitle":"Tekrar, beklenti ve müzikal hafızanın bir melodiyi zihinde nasıl döndürdüğü","tag":"Dinleme ve hafıza","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Dinleme ve hafıza</span>
        <h2>Beyninin kendi kendine kurduğu sonsuz döngü</h2>
        <p class="article-lead">
          Yoldan geçerken bir şarkının yalnızca birkaç ölçüsünü duyarsın – saatler sonra bile o satır hâlâ zihninde dönüp durur. Müzik psikolojisinde buna <strong>istemsiz müzikal imgeleme</strong>, günlük dilde ise <strong>dilime dolanan melodi</strong> denir. Bir melodinin bu kadar inatçı kalması bir hata değil; <strong>tekrar</strong>, <strong>beklenti</strong> ve <strong>müzikal hafızanın</strong> birlikte çalışmasının sonucudur.
        </p>

        <h3>1. Tekrar: Beynin kalıpları neden sever?</h3>
        <p>
          Aklına takılan şey neredeyse hiçbir zaman bütün bir şarkı değildir; genellikle iki ila dört ölçülük kısa bir nakarat ya da küçük bir motiftir. Bu boyuttaki parçalar çalışma belleğine kolayca sığar ve zahmetsizce tekrarlanır:
        </p>
        <ul class="article-steps-list">
          <li><strong>Kısa ve söylenmesi kolay hat:</strong> Akılda kalan melodiler çoğunlukla küçük, rahatça mırıldanılabilen aralıklarla (ikililer ve üçlülerle) ilerler. Kulağın bu çizgiyi konuşma cümlesi gibi kolayca takip eder.</li>
          <li><strong>Tek bir çarpıcı kanca:</strong> Fazla düz bir çizgi çabuk sıkar, fazla sıçramalı bir çizgi ise zor hatırlanır. Sakin adım adım giden bir hatta <em>tek</em> belirgin bir sıçrama ya da küçük bir ritmik kayma eklendiğinde melodi hemen iz bırakır.</li>
          <li><strong>Küçük bir dönüşle tekrar:</strong> Aynı motif hemen ardından biraz kaydırılarak ya da farklı bir hedef seste biterek döndüğünde hem tanıdık hem de canlı duyulur.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Dinle ve karşılaştır: Hangisi daha kolay akılda kalır?</h4>
          <p>İki örnek de aynı tonda ve aynı tempodadır. İlki tekrarlanan bir motif ve net bir yukarı sıçrama üzerine kuruludur; ikincisi tekrarsız geniş sıçramalarla dolaşır:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-hook">▶ Akılda kalan döngü (motif + kanca)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-wandering">▶ Karşıtlık: tekrarsız çizgi</button>
          </div>
        </div>

        <h3>2. Beklenti: Açık kalan döngünün çekimi</h3>
        <p>
          Beynin müziği hiçbir zaman yalnızca pasif biçimde dinlemez; sürekli bir adım sonrasını tahmin eder. Sıradaki nabzı, bir sonraki dereceyi ve özellikle kök sese (<strong>toniğe</strong>) doğru armonik çözülmeyi bekler.
        </p>
        <ul class="article-steps-list">
          <li><strong>Yarım kalan şey daha canlı kalır:</strong> Tanıdık bir cümle gerilimli bir derecede – örneğin dominant ya da yeden seste – durduğunda kulağın eksik kalan durağı hemen hisseder. Yarım bırakılan işlerdeki <strong>Zeigarnik etkisine</strong> benzer biçimde beyin, açık kalan müzikal düşünceleri kapanmış olanlardan daha uzun süre canlı tutar.</li>
          <li><strong>Başa dönmek için kurulmuştur:</strong> Pek çok pop nakaratı ve 4 akorlu döngü sonda huzurlu bir tonikte durmaz; armonik ve ritmik olarak doğrudan ilk ölçüye geri iter. Bitiş, başlangıcı hazırlar.</li>
        </ul>

        <div class="article-highlight-box">
          <h4>Çekimi hisset: Açık mı, çözülmüş mü?</h4>
          <p>Önce açık sürümü dinle: Dominant üzerindeki yeden ses <strong>Si</strong>’de durur ve zihnin eksik kalan <strong>Do</strong> sesini neredeyse kendiliğinden tamamlar. Ardından aynı cümlenin sakin bitişini dinle:</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-open-loop">▶ Açık bitiş (ileri çeker)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="earworm-closed">▶ Kapalı bitiş (dinlenir)</button>
          </div>
        </div>

        <h3>3. Müzikal hafıza: İçsel dinleme döngüsü</h3>
        <p>
          Hoparlör olmadan bir melodiyi zihninde duyabilmeni sağlayan şey çalışma belleğindeki <strong>fonolojik döngüdür</strong>. Bir telefon numarasını içinden sessizce tekrar ederek aklında tuttuğun kısa bellek alanı, burada ses yüksekliklerini, tınıyı ve ritmi taşır.
        </p>
        <p>
          Dinleme ve hareket bu döngüde iç içe çalışır: Sadece içinden mırıldanırken bile ses, nefes ve nabızla ilgili motor alanlar harekete geçer. Bir melodi uzun süreli belleğe yerleştikten sonra, dikkatin boş kaldığı anlarda kolayca yüzeye çıkar – diş fırçalarken, yürürken, duşta ya da uykuya dalarken.
        </p>

        <div class="k-compare-grid">
          <div class="k-compare-box is-sage">
            <h5>Günlük tetikleyiciler</h5>
            <p>Şarkı sözünden tek bir kelime, adım ya da sinyal sesi gibi benzer bir ritim, tanıdık bir mekân ya da zihnin serbest kaldığı sakin bir rutin.</p>
          </div>
          <div class="k-compare-box is-peach">
            <h5>Kulak eğitimindeki avantajın</h5>
            <p>Aynı içsel döngü <strong>iç işitme (audiation)</strong> becerisini mümkün kılar: aralıkları, dereceleri ve melodileri zihninde önceden duymak. Melodilerin aklına takılması, müzikal hafızanın şimdiden çok uyanık olduğunu gösterir.</p>
          </div>
        </div>

        <h3>4. Takılan melodiyi kullanmak – ve bırakmak</h3>
        <p>
          İnatçı bir melodiye kızmak yerine onu kısa bir dinleme alıştırmasına dönüştürebilirsin: Kancayı hangi aralık oluşturuyor? Cümle havada mı kalıyor, yoksa sakin bir biçimde toniğe mi iniyor? Çoğu zaman yalnızca bu meraklı dinleme bile döngüyü çözer.
        </p>
        <p>
          Melodi yine de zihninden gitmiyorsa dört basit yol genellikle işe yarar:
        </p>
        <ul class="article-steps-list">
          <li><strong>Gerçek bir sona kadar dinle:</strong> Beynine aradığı çözülmeyi ver. Şarkının net biçimde bittiğini duymak çoğu zaman açık beklentiyi kapatır.</li>
          <li><strong>Çalışma belleğine başka iş ver:</strong> Kısa bir kelime bulmacası, sesli okumak ya da basit zihinden hesaplar aynı iç döngüyü kullanır ve melodiyi usulca kenara iter.</li>
          <li><strong>Kısa ve net biten başka bir melodi çal:</strong> Açık bir kadansla kapanan sade bir motif, takılı kalan parçanın yerini alabilir.</li>
          <li><strong>Zorla kovmaya çalışma:</strong> Bir şarkıyı <em>düşünmemeye</em> zorlandığında hâlâ orada mı diye sürekli kontrol edersin – ve döngüyü her seferinde yeniden başlatırsın.</li>
        </ul>

        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="melody">Melodi rehberine →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-gravity">Makale: Müzikal mıknatıs →</button>
          <button type="button" class="btn-tool" data-open-article-link="art-review-mistakes">Makale: Hatalarım neden geri geliyor? →</button>
        </div>
      </div>
    `},{"id":"art-major-mood","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-chords",{size:24}):"","badgeClass":"badge-lilac","title":"Majör bazen neden hüzünlü gelir?","subtitle":"Dört akor, üç yorum. Tempo ve melodi müziğin havasını nasıl değiştirir?","tag":"Majör ve duygular","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Dinleme deneyi</span>
        <h2>Kavuşma mı, veda mı?</h2>
        <p class="article-lead">Peronda iki kişi birbirine el sallıyor. Tren istasyona mı giriyor, yoksa kalkıyor mu? İki yorumu da dinle. Sence hangisi hangi sahneye yakışıyor?</p>

        <div class="article-highlight-box">
          <h3>İkinci dinleyişte ne değişiyor?</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="500">▶ A · Canlı</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Yavaş</button>
          </div>
        </div>

        <p>Her iki yorumda da <strong>Do majör, Fa majör, Sol majör ve yine Do majör</strong> duyuyorsun. En üstteki sesler bile aynı şekilde yükseliyor. Ama B’de bir sonraki akora kadar geçen süre iki buçuk katına çıkıyor. Her akorun en tiz sesine eşlik et. Üçüncü akorda son sesi ne kadar beklediğini hissediyor musun?</p>

        <h3>“Majör” sözcüğü sana ne anlatır?</h3>
        <p>Do, Mi ve Sol seslerini birlikte çalınca Do majör akorunu duyarsın. Mi, Do’nun bir büyük üçlü üzerindedir. Bu akorun majör olduğunu buradan anlarsın. Müziğin sana neşeli, sakin ya da hüzünlü gelmesinde <strong>seslerin nasıl hareket ettiği</strong> de rol oynar.</p>

        <div class="article-highlight-box">
          <h3>Şimdi en tiz sesi takip et</h3>
          <p>B ile C’yi karşılaştır. İkisi de aynı yavaşlıkta. Önce birini, sonra diğerini mırıldan.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,67|53:60,65,69|43:59,62,71|48:52,55,72" data-step-ms="1250">▶ B · Çıkıcı</button>
            <button type="button" class="btn-tool" data-play-chord-seq="48:55,64,72|53:60,65,69|43:59,62,67|48:52,55,64" data-step-ms="1250">▶ C · İnici</button>
          </div>
        </div>

        <p>B’de en üst ses adım adım toniğe çıkar <strong>(Sol – La – Si – Do)</strong>. C’de ise iner <strong>(Do – La – Sol – Mi)</strong>. Diğer sesler aynı kalır. İnen melodi bir iç çekiş gibi gelebilir. Belki bir rahatlama da duyarsın.</p>
        <p>Kendi sesinle dene. İki kez “Görüşürüz” de. İlkinde hızlı söyle ve sesini tizleştir, ikincisinde yavaş söyle ve sesini pesleştir. İkincisinde biraz veda hüznü duyabilirsin. Konuşmadan tanıdığımız bu tonlamaları melodilerde de duyabiliriz.</p>
        <h3>Yeniden peronda</h3>
        <p>C’yi tekrar dinlerken beklediğin kişinin sonunda trenden indiğini hayal et. Sonra aynı yorumu bir de trenin uzaklaştığını düşünerek dinle. Hislerin değişti mi? Aklındaki hikâye de ne hissettiğini etkiler.</p>
        <p><strong>Bir dahaki sefere bir şarkı dinlerken</strong> önce şarkının havasını tarif et. Sonra tempoya kulak ver ve melodiye eşlik et. Ancak bundan sonra son akorun majör mü minör mü olduğuna bak. Böylece veda majör tonda olsa bile ikisini ayırt edebilirsin.</p>
      </div>
    `},{"id":"art-missing-fundamental","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"Aslında orada olmayan ses","subtitle":"Lauschebär en pes sesi çıkarınca ne duyuyorsun?","tag":"Psikoakustik","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Dinleme deneyi</span>
        <h2>Aynı sesi mırıldanmaya devam edebilir misin?</h2>
        <p class="article-lead">Lauschebär beş saf tonu birleştirip tek bir ses oluşturdu. İkinci seferde en pes tonu çıkarıyor. Ses düzeyini orta seviyede tut. İstersen kulaklık kullan.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>Önce dinle, sonra mırıldan</h3>
          <p>İlk sesi dinle ve kulağında kalan notayı mırıldan. Şimdi ikinci sesi dinle. Daha tiz bir nota söylemen gerekiyor mu?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220,440,660,880,1100">▶ 1. ses</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ 2. ses</button>
          </div>
        </div>

        <p>İkinci ses sana daha ince ya da parlak gelebilir. Yine de aynı yükseklikte mırıldanmaya devam edebiliyorsan senin için asıl değişen şey <strong>tını</strong> demektir. Tiz sesleri ayrı ayrı duyuyorsan önce pes sesi tek başına dinle, sonra iki sesi yeniden karşılaştır.</p>

        <h3>Hangi ses eksik?</h3>
        <p>İlk sesteki en pes ton saniyede 220 kez titreşir. Bu, 220 Hz frekansındaki La, yani <strong>temel ses</strong>. Üstünde dört <strong>doğuşkan</strong> var. Frekansları 440, 660, 880 ve 1100 Hz. İkinci seste Lauschebär yalnızca bu dördünü çalıyor.</p>
        <div class="article-highlight-box fundamental-demo">
          <h3>İkinci sesi parçalarına ayır</h3>
          <p>Önce eksik olan sesi dinle. Ardından dört doğuşkanın tek tek ne kadar tiz duyulduğuna dikkat et. Dördü birlikte çalınca pes La sesini yeniden duyabiliyor musun?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="220">▶ Yalnızca 220 Hz</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100" data-seq-step="850" data-dur="0.5">▶ Doğuşkanlar tek tek</button>
            <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ Doğuşkanlar birlikte</button>
          </div>
        </div>

        <h3>Pes La nereden geliyor?</h3>
        <p>Her birinin kenarında kırmızı bir nokta olan dört tekerlek düşün. Başlangıçta tüm noktalar en üstte. İlk tekerlek iki tur atarken diğerleri tam üç, dört ve beş tur atıyor. Şimdi bütün noktalar yine en üstte.</p>
        <p>Dört doğuşkan, eksik olan temel sesin frekansının iki, üç, dört ve beş katında titreşir. Birlikte oluşturdukları dalga biçimi <strong>saniyede 220 kez</strong> tekrarlanır. Uygulama bu frekansta bir sinüs dalgası üretmese de kulağın 220 Hz’lik bir ses algılayabilir. Bu olaya <strong>eksik temel ses</strong> denir.</p>

        <div class="article-highlight-box fundamental-demo">
          <h3>La yine bu kadar pes mi?</h3>
          <p>İkinci ve üçüncü sesi karşılaştır. Çalınan en pes ton hâlâ 440 Hz. Çubukların altındaki sayılar frekansı hertz cinsinden gösterir. Kesik çizgiler eksik sesleri belirtir.</p>
          <button type="button" class="btn-tool" data-play-freqs="440,660,880,1100">▶ 2. ses · Dört doğuşkan
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span>660</span><span>880</span><span>1100</span></span>
          </button>
          <button type="button" class="btn-tool" data-play-freqs="440,880">▶ 3. ses · Yalnızca 440 ve 880 Hz
            <span class="partial-strip" dir="ltr" aria-hidden="true"><span class="absent">–</span><span>440</span><span class="absent">–</span><span>880</span><span class="absent">–</span></span>
          </button>
        </div>

        <p>660 ve 1100 Hz’lik sesleri çıkarınca geriye iki tekerlek kalır. Biri bir tur atarken diğeri iki tur atar. Noktalar yarı sürede yeniden en üste gelir. Dalga biçimi artık saniyede 440 kez tekrarlanır. Daha önce pes La sesini duyduysan şimdi sesin <strong>bir oktav tizleştiğini</strong> duyabilirsin.</p>
        <h3>Telefonun hoparlöründen gelen bas</h3>
        <p>Belki küçük bir hoparlörde fark etmişsindir. Bas çizgisinin en pes notalarını zar zor verir, ama sen yine de bası mırıldanabilirsin. Basın nereye gittiğini duymak için çoğu zaman doğuşkanlar yeter.</p>
      </div>
    `},{"id":"art-song-intervals","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Şarkılarda aralıkları neden tanıyamıyorum?","subtitle":"Melodideki büyük üçlüyü bul ve eksik notayı söyle.","tag":"Şarkılarda aralıklar","render":() => `
      <div class="article-body song-intervals">
        <span class="k-card-tag tag-sage">Dinleme deneyi</span>
        <h2>Sıçrama nerede?</h2>
        <p class="article-lead">İki nota, düşünmek için kısa bir an ve cevabı buldun. Şarkıda ise sen daha düşünürken melodi üç nota ilerlemiş oluyor. O bölümü yeniden bulmak için birkaç yol dene.</p>

        <div class="article-highlight-box">
          <h3>Önce tek başına, sonra melodinin içinde</h3>
          <p>Flütün çaldığı iki notayı dinle ve mırıldan. Do’dan Mi’ye çıkarken dört yarım ton, yani bir <strong>büyük üçlü</strong> duyarsın. Şimdi melodiyi piyano eşliğinde dinle. Flütte aynı sıçramayı duyduğun anda bir parmağını kaldır.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-pair">▶ Yalnızca Do ve Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Piyano eşliğinde flüt</button>
          </div>
        </div>

        <h3>Neden daha zor?</h3>
        <p>Alıştırmada hangi iki notayı karşılaştıracağın belli. Şarkıda önce <strong>tek bir partiyi takip etmen</strong> ve o partide <strong>art arda gelen iki notayı seçmen</strong> gerekiyor. Piyanonun pes bir notasından flüte geçersen bambaşka bir aralık duyarsın.</p>
        <p>Ritmin de etkisi var. İlk örnekte Do’yu mırıldanmak için zamanın vardı. Melodide ise Do’dan yalnızca çeyrek saniye sonra Mi geliyor. Uzun Mi çok daha belirgin. Oradan başlayabilirsin.</p>

        <div class="article-highlight-box">
          <h3>Uzun notadan bir nota geriye git</h3>
          <p>Flütü piyanosuz dinle. Ortadaki uzun Mi’ye eşlik et. Bir daha dinle ve hemen öncesindeki kısa notayı da söyle.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-solo">▶ Yalnız flüt</button>
          </div>
          <div class="interval-contour" dir="ltr" aria-hidden="true">
            <span data-pitch="E">Mi</span><span data-pitch="D">Re</span><span class="target" data-pitch="C">Do</span><span class="target" data-pitch="E">Mi</span><span data-pitch="F">Fa</span><span data-pitch="D">Re</span><span data-pitch="C">Do</span>
          </div>
          <p>Flütün çaldığı notalar Mi – Re – <strong>Do – Mi</strong> – Fa – Re – Do. Aradığın büyük üçlüyü üçüncü ve dördüncü notalar oluşturuyor.</p>
        </div>

        <h3>Sıradaki notayı şimdiden duyabiliyor musun?</h3>
        <p>Bu kez flüt Do’dan sonra susuyor. Sonraki notayı zihninde canlandır ve “la” hecesiyle söyle. Sonra müzik cümlesinin tamamını çal ve piyano eşliğinde flütle birlikte söyle.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-prompt">▶ Do’ya kadar</button>
          <button type="button" class="btn-tool" data-play-melody-demo="song-interval-song">▶ Piyanoyla kontrol et</button>
        </div>

        <h3>Bildiğin bir şarkı nasıl yardımcı olur?</h3>
        <p>Bildiğin bir şarkının başlangıcı üçlüyü tanımana yardımcı olabilir. Ama belki de sıçramayı yalnızca ritim ve sonraki notalar da şarkıyla örtüştüğünde tanıyorsun. Sadece sıçramayı oluşturan iki notayı söyle. İkinciden sonra dur. İki notayı önce hızlı, sonra yavaş, en son da başka bir başlangıç sesinden söyle.</p>

        <div class="article-highlight-box">
          <h3>Yeni bir başlangıç sesiyle dinleme testi</h3>
          <p>İki melodi de Sol ve Fa ile başlıyor. <strong>İkinci notadan üçüncüye</strong> sıçramayı dinle. Hangi melodide flüt Fa’dan bir büyük üçlü yukarı çıkıyor?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-a">▶ A melodisi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="song-interval-b">▶ B melodisi</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Dinleme testinin cevabı</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>B melodisi.</strong> Fa’dan La’ya dört yarım ton var, tıpkı Do’dan Mi’ye olduğu gibi. A melodisinde flüt Fa’dan La♭’e yalnızca üç yarım ton çıkıyor. Bu bir küçük üçlü. İki örnekte de Fa’ya eşlik et ve ardından ne kadar tizleşmen gerektiğine dikkat et.</p>
            </div>
          </details>
        </div>

        <h3>Bir sonraki şarkıda dene</h3>
        <p>Nakaratta uzun bir nota bul. Birkaç saniye geri sar. Sadece uzun notanın hemen öncesindeki notayı ve ardından uzun notayı söyle. Sözleri bırakıp iki notayı “la” hecesiyle tekrarla. Böylece şarkıdan kendi aralık alıştırmanı oluşturdun.</p>
      </div>
    `},{"id":"art-downbeat","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-rhythm",{size:24}):"","badgeClass":"badge-sage","title":"Bir nerede?","subtitle":"Groove’a ortasından katıl ve ölçünün başını bul.","tag":"Nabız ve ölçü","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Dinleme deneyi</span>
        <h2>Ayağın tempoyu tutuyor. Peki ne zaman “bir” dersin?</h2>
        <p class="article-lead">Radyoyu açıyorsun. Grup çoktan çalmaya başlamış, birkaç saniye içinde sen de ayağınla tempo tutuyorsun. Şimdi tam zamanında “bir” demeyi dene. Yeni bir ölçünün başladığını nereden anlıyorsun?</p>
        <div class="article-highlight-box">
          <h3>Ölçünün ortasından başla</h3>
          <p>Hi-hat’in ince ve düzenli vuruşlarına ayağınla eşlik et. Ayağınla devam ederken elinle yalnızca “bir” olduğunu düşündüğün yerde vur. Ayağınla her dört vuruşta elinle bir kez vur.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a"><span>Groove A</span><span class="demo-action">Çal</span></button>
          <p>Kayıt birinci, ikinci, üçüncü yoksa dördüncü vuruşta mı başlıyor? Cevaba bakmadan önce istersen bir kez daha dinle.</p>
        </div>

        <h3>Çalgıların verdiği ipuçları</h3>
        <p>Burada <strong>hi-hat</strong> sana nabzı veriyor. Vuruşların arası eşit. <strong>4/4’lük ölçüde</strong> vuruşları dörderli gruplarsın. Her grubun ilk vuruşu “bir”dir.</p>
        <p>Duyduğun <strong>trampet</strong> sesi güçlü bir el çırpmasına benziyor. Bu groove’da trampet iki ve dörtte çalıyor. Her el çırpışında sırayla “iki” ve “dört” de. Yerlerini değiştirsen bile trampete uyar.</p>
        <p>Şimdi <strong>bas davulun</strong> pes sesini dinle. Bir tek vuruş, ardından birbirine yakın iki vuruş duyuyorsun. Hangisi piyanoyla aynı anda geliyor?</p>

        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Groove A’yı kontrol et ve say</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Kayda <strong>ikinci vuruşta</strong> katılıyorsun. “İki – üç ve – dört – <strong>bir</strong>” diye say. İkinci pes vuruş “ve”ye denk geliyor. Ayağınla aynı tempoyu koru. Piyanoyu bas davulun tek vuruşuyla birlikte ilk kez ayağının dördüncü vuruşunda duyarsın.</p>
            <p>Şimdi her “bir”de ince bir tahta sesi duyacaksın. Sayılar ölçünün neresinde olduğunu gösteriyor.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-a" data-counted><span>Groove A ile say</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Çal</span></button>
          </div>
        </details>

        <h3>İlk vuruş en gür ses olmak zorunda mı?</h3>
        <p>Hayır. “Bir” ölçüde bir yeri belirtir. Grup orada hafifçe çalabilir, hatta susabilir. Yüksek sesle “bir, iki, üç, dört” diye say. İkinci turda “bir”i içinden söyle, “iki”de yeniden sesli saymaya başla. Ayağın “bir”in yerini tutar.</p>

        <div class="article-highlight-box">
          <h3>İlk vuruşta bas davul olmadan dene</h3>
          <p>İkinci kayıt başka bir yerden başlıyor. Bas davul artık sadece çift vuruşu çalıyor. Yine “bir”de elinle vur. Kayıt kaçıncı vuruşta başlıyor?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b"><span>Groove B</span><span class="demo-action">Çal</span></button>
        </div>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Groove B’yi kontrol et ve say</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Çift vuruş <strong>üçüncü vuruşu</strong> ele veriyor. “Üç ve – dört – <strong>bir</strong>” diye say. Piyano ayağının üçüncü vuruşunda giriyor. Bas davul sussa da yeni ölçü orada başlıyor.</p>
            <button type="button" class="btn-tool form-demo" data-play-melody-demo="downbeat-b" data-counted><span>Groove B ile say</span><span dir="ltr" class="form-parts" aria-hidden="true"><span class="form-part tag-peach">1</span><span class="form-part tag-sage">2</span><span class="form-part tag-sage">3</span><span class="form-part tag-sage">4</span></span><span class="demo-action">Çal</span></button>
          </div>
        </details>

        <h3>Sıradaki şarkıda dene</h3>
        <p>Önce saymadan tempo tut. Bas kalıbının yeniden başladığı ya da akorun değiştiği yeri dinle. Orada “bir” demeyi dene ve birkaç ölçü daha say. Sonraki turda da uyuyor mu? Yalnızca düzenli bir nabız duyuyorsan birkaç farklı sayma biçimi uyabilir. Başka bir sesin katılmasını bekle.</p>
      </div>
    `},{"id":"art-finding-key","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-sage","title":"Bir parçanın tonu kulaktan nasıl bulunur?","subtitle":"Tonik sesi mırıldan ve majörle minörü ayırt et","tag":"Tonu bulma","render":() => `
      <div class="article-body finding-key">
        <span class="k-card-tag tag-sage">Dinleme deneyi</span>
        <h2>Melodiyi nasıl bitirirdin?</h2>
        <p class="article-lead">Flüt ve piyano tam sona gelmeden susuyor. Sessizlikte, parçayı bitirmek istediğin sesi mırıldan. Birazdan bu sesin adını bulabilirsin.</p>

        <div class="article-highlight-box">
          <h3>Sesini karşılaştır</h3>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-open">▶ Sonu eksik melodi</button>
          </div>
          <p>Mırıldanmaya devam et ve bu notaları tek tek çal. Hangisi söylediğin sesle aynı? Bir oktav yukarıdan ya da aşağıdan söylemen de olur.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Do</button>
            <button type="button" class="btn-tool" data-play-solo-note="D4">▶ Re</button>
            <button type="button" class="btn-tool" data-play-solo-note="E4">▶ Mi</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Hangi seste rahatlıyorsun?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Flüt Mi’de duruyor. Sen de Mi’yi uzattın mı? Bir tam ses aşağı inip <strong>Re</strong> sesine ulaşmayı dene. Piyanodaki gerilimin nasıl çözüldüğünü dinle. Burada Re, parçanın <strong>tonik</strong> sesi.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Sonunu dinleyip kontrol et</button>
            </div>
          </details>
        </div>

        <h3>Majör mü, minör mü?</h3>
        <p>İki bitişte de aynı tonik sesi mırıldan. Flüt her iki seferde de Re’de bitiriyor. Son akorda piyanonun çaldığı en ince sese dikkat et.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-major">▶ Re majör</button>
          <button type="button" class="btn-tool" data-play-melody-demo="finding-key-first-minor">▶ Re minör</button>
        </div>
        <p>Başta duyduğun Fa♯, <strong>Re majör</strong> bitişte geri geliyor. İkinci bitişte yalnızca Fa♯ yarım ton aşağı inerek Fa oluyor. Re’nin üzerindeki büyük üçlü küçük üçlüye dönüşüyor. Sen aynı sesi mırıldanırken son akorun rengi değişiyor.</p>

        <div class="article-highlight-box">
          <h3>Şimdi ipucu olmadan dene</h3>
          <p>Flüt Mi ile başlıyor. Hangi seste bitirmek istiyorsun? O sesi mırıldan ve bir çalgıda bul. Piyanonun ilk akorunu tekrar dinle. Kulağına majör mü geliyor, minör mü?</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-open">▶ İkinci melodi</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>Tonu göster</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p>Flütün son sesi Sol♯ sesinden yarım ton yukarı çıkıp <strong>La</strong> sesine ulaş. Piyano ilk akora dönüyor. La, Do ve Mi sesleri <strong>La minör</strong> akorunu oluşturuyor. La majör için Do’yu Do♯ sesine yükseltmen gerekir.</p>
              <button type="button" class="btn-tool" data-play-melody-demo="finding-key-second-minor">▶ La sesini birlikte mırıldan</button>
            </div>
          </details>
        </div>

        <h3>Bir şarkıyla dene</h3>
        <p>Nakaratta bir dize bitmeden hemen önce şarkıyı durdur. Dizeyi bitirmek istediğin sesi mırıldan. Piyanoda tuşları tek tek deneyerek bu sesi bul. Bunun için mutlak kulağa ihtiyacın yok. Bu ses üzerine bir majör, bir de minör üçlü akor kur. İkisini de nakaratta gerilimin çözüldüğü yerle karşılaştır.</p>
        <p>Şarkının başka bir yerinde de dene. Melodi tonik akorun üçlüsünde ya da beşlisinde de bitebilir. Bazen bütün notaları bilmek bile yetmez. Do majör ve doğal La minör aynı yedi sesi kullanır. Sürekli hangisine dönmek istiyorsun, Do’ya mı, La’ya mı?</p>
        <p>İkisi de uyuyor mu? Bazı akor döngüleri bu soruyu açık bırakır. Kıtada ve nakaratta farklı seslerde rahatlıyorsan parçanın tonu değişmiş olabilir.</p>
      </div>`},{"id":"art-hearing-the-band","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-intervals",{size:24}):"","badgeClass":"badge-sage","title":"Neden hep sadece melodiyi duyuyorum?","subtitle":"Tüm grup çalarken bası, davulu ve piyanoyu ayırt et.","tag":"Odaklanarak dinleme","render":() => `
      <div class="article-body hearing-the-band">
        <span class="k-card-tag tag-sage">Dinleme deneyi</span>
        <h2>Aklında ne kalacak?</h2>
        <p class="article-lead">Grubu bir kez dinle. Ses kesilince aklında kalan ilk şeyi mırıldan ya da ritmini parmaklarınla vur.</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Tüm grup</span><span class="demo-action">Çal</span></button>
        <p>Giderek pesleşen dört ince ses mi duydun? Öyleyse yaylıları takip ettin. Belki de piyanonun hızlı notaları ya da bas davulun gümbürtüsü dikkatini çekti.</p>

        <h3>Birçok ses arasından biri</h3>
        <p>Arkadaşlarınla kalabalık bir masada oturduğunu düşün. Herkes aynı anda konuşuyor. Birden adını duyuyorsun ve masanın öbür ucundaki konuşmayı takip etmeye başlıyorsun.</p>
        <p>Müzik dinlerken de dikkatini yönlendirebilirsin. Tınıları birbirine benzeyen ve aynı perdede kalan ya da küçük adımlarla ilerleyen sesleri tek bir çizgi olarak algılamak kolaydır. İçinden eşlik etmeye başlayınca genellikle o çizgiyi takip etmeyi sürdürürsün.</p>
        <p>Peki bası nasıl bulacaksın? Kulağına tanıyabileceği bir ipucu ver. Lauschebär grubun geri kalanından biraz ara vermesini istiyor.</p>

        <div class="article-highlight-box">
          <h3>Önce tek başına, sonra birlikte</h3>
          <p>Bir çalgı seç. İki ölçü sonra başa dönecek ve diğerleri de ona katılacak. Seçtiğin çalgıyı takip etmeye devam et. Bası kulaklıkla duymak çoğu zaman telefonun hoparlöründen duymaktan daha kolaydır.</p>
          <p><strong>Bas</strong> · Dört pes sesi mırıldan. Son ses hangi yöne sıçrıyor?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-bass"><span>Önce bas, sonra grup</span><span class="demo-action">Çal</span></button>
          <p><strong>Davul</strong> · Derin sesi duyunca dizine vur, daha parlak sesi duyunca ellerini çırp. Grup katılınca da sırayı koruyabiliyor musun?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-drums"><span>Önce davul, sonra grup</span><span class="demo-action">Çal</span></button>
          <p><strong>Piyano</strong> · İlk dört notayla birlikte parmaklarını masada yürüt. Sonraki nota grubunun yine daha pesten başladığını duyuyor musun?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-piano"><span>Önce piyano, sonra grup</span><span class="demo-action">Çal</span></button>
        </div>

        <h3>Şimdi doğrudan grupla</h3>
        <p>Başta dinlediğin miksin aynısı. Bası sonuna kadar takip et. Son notaya geçerken bas ve yaylılar aynı yöne mi gidiyor?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="band-mix"><span>Grubu tekrar dinle</span><span class="demo-action">Çal</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Son iki notayı karşılaştır</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Bas <strong>yukarı</strong> sıçrıyor. Hemen ardından yaylılar <strong>aşağı</strong> doğru bir adım daha atıyor. Bu bölümü iki kez dinle. Elinle havada önce bir hareketi, sonra diğerini çiz.</p>
          </div>
        </details>

        <h3>En sevdiğin şarkıyla dene</h3>
        <p>Eşlik edebildiğin bir nakarat seç. İlk dinleyişte sadece basın ritmini vur. İkinci seferde sen de söyle. Sen uzun bir sesi tutarken bas ne yapıyor?</p>
        <p>Sesin geldiği yön de çalgıyı bulmana yardımcı olur. <strong>Ses Sahnesi ve Panorama</strong> alıştırmasında kulaklıkla dinleyerek çalgının soldan sağa nerede olduğunu bul.</p>
      </div>`},{"id":"art-shepard","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("inst-electronic",{size:24}):"","badgeClass":"badge-sage","title":"Hiç bitmeyen gam","subtitle":"Shepard gamını dinle ve üç sesin nasıl sonsuz bir merdiven oluşturduğunu keşfet.","tag":"İşitsel yanılsama","render":() => `
      <div class="article-body shepard">
        <span class="k-card-tag tag-sage">Dinleme deneyi</span>
        <h2>Gam ne kadar yükseliyor?</h2>
        <p class="article-lead">Lauschebär seslerden bir merdiven yaptı. Gözlerini kapat ve her basamakta elini biraz hareket ettir. Son ses söndüğünde elin nerede?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-up"><span>Ses merdiveni</span><span class="demo-action">Çal</span></button>
        <p>Son ses ilkinden ne kadar tiz geliyor? Aradaki mesafeyi tahmin et. Küçük bir adım mı, bir oktav mı, yoksa birkaç oktav mı?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-ends"><span>Yalnızca ilk ve son ses</span><span class="demo-action">Çal</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Ne kadar ilerledin?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Başladığın yere döndün. On iki yarım ton sonra başlangıçtaki sesin aynısını duyuyorsun. Bu örnekte üç tur attın. Elin şimdi havadaysa yanılsama işe yaradı.</p>
          </div>
        </details>

        <h3>Sıradaki basamağı kim devralıyor?</h3>
        <p>Üç kişinin aynı melodiyi söylediğini düşün. Biri pes bir sesle söylüyor, ikincisi ondan bir oktav, üçüncüsü de ikinciden bir oktav daha tiz söylüyor. Üçü de her adımda yarım ton yükseliyor.</p>
        <p>En tiz ses giderek hafifliyor. Aynı anda aşağıdan gelen hafif bir ses gittikçe daha belirgin hâle geliyor. Böylece seslerin bütünü aynı bölgede kalsa da yükselişi takip edebiliyorsun. Bu işitsel yanılsamaya <strong>Shepard gamı</strong> denir.</p>

        <div class="article-highlight-box">
          <h3>Üç katmanı dinle</h3>
          <p>Lauschebär saf sinüs tonları kullanıyor. Her çubuk turdaki bir adımı gösteriyor. Çubuğun yüksekliği o katmanın miksteki ses düzeyini belirtiyor. En üstten başla.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-high"><span>Üst</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Çal</span></button>
          <p>Sesler yükselirken neredeyse fark ettirmeden kayboluyor. Hangi noktadan sonra onları duyamıyorsun?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-low"><span>Alt</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Çal</span></button>
          <p>Burada önce sessizlik var. Pes seslerin yavaş yavaş öne çıktığını duyuyor musun?</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-middle"><span>Orta</span><span class="shepard-levels" dir="ltr" aria-hidden="true"></span><span class="demo-action">Çal</span></button>
          <p>Bu ses tam ortada en güçlü hâline ulaşıyor. Diğer ikisini birbirine bağlıyor.</p>
          <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-round"><span>Bir tur hep birlikte</span><span class="demo-action">Çal</span></button>
          <p>Turun sonunda alt ses, orta sesin başlangıçtaki perdesine ve ses düzeyine ulaşıyor. Orta ses de üst sesin yerini alıyor. Artık yeni tur başlayabilir.</p>
        </div>

        <h3>Peki ya aşağı inerken?</h3>
        <p>Merdiveni ters yönde kullan. İnişin sürüp gidebilmesi için bu kez hangi uçtaki sesin hafiflemesi gerekiyor?</p>
        <button type="button" class="btn-tool form-demo" data-play-melody-demo="shepard-down"><span>Merdivenden aşağı</span><span class="demo-action">Çal</span></button>
        <details class="knowledge-card k-accordion">
          <summary class="k-accordion-summary"><strong>Yönü kontrol et</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
          <div class="k-accordion-body">
            <p>Bu kez en pes ses kayboluyor. Yukarıdan yeni bir ses katılıyor. Değişimi duyarsan bir sonraki dinleyişte yalnızca art arda gelen iki ses arasındaki mesafeye odaklan.</p>
          </div>
        </details>

        <h3>Bir dahaki sefere müzik dinlerken</h3>
        <p>Nakarattan önce uzun bir yükseliş duyduğunda basa dikkat et. Bas melodiyle birlikte mi yükseliyor, aynı notada mı kalıyor, yoksa bir noktada daha pesten mi başlıyor? O bölümü iki kez dinle ve her seferinde farklı bir sesi takip et.</p>
        <p>Frekans alıştırmasında tek tek sinüs tonlarını dinleyerek pes, orta ve tiz ses bölgelerini ayırt etme pratiği yapabilirsin.</p>
      </div>`},{"id":"art-matching-pitch","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("type-mic",{size:24}):"","badgeClass":"badge-sage","title":"Notayı duyuyorum da söylerken neden tutturamıyorum?","subtitle":"Bir sesi aklında tut ve mikrofona gerek kalmadan mırıldan","tag":"Sesi tutturmak","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-sage">Dinleme deneyi</span>
        <h2>Ortalık sessizleşince sesi hâlâ duyabiliyor musun?</h2>
        <p class="article-lead">Rahatça mırıldanabileceğin bir ses seç. Sesin tamamen sönmesini bekle. Önce içinden bir kez daha duy, sonra “mmm” diye mırıldan. Bu deney için mikrofona ihtiyacın yok.</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83" data-osc="triangle">▶ Pes ses</button>
          <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Ortadaki ses</button>
          <button type="button" class="btn-tool" data-play-freqs="293.66" data-osc="triangle">▶ Tiz ses</button>
        </div>
        <p>Mırıldanmaya devam ederken aynı düğmeye bir daha dokun. Sesin duyduğun sesten daha mı tiz, daha mı pes, yoksa tam aynı yükseklikte mi? Emin değilsen sesini hafifçe tize doğru kaydır. Aradaki fark büyürse bu kez pese doğru kaydırmayı dene.</p>

        <div class="article-highlight-box">
          <h3>İkinci ses daha mı tiz, daha mı pes?</h3>
          <p>İki ses çiftini de dinle. Her birinde sesin tize mi yoksa pese mi gittiğine karar ver. Şimdilik sadece dinle. Sonra her çifti yeniden çal ve yalnızca ikinci sesi mırıldan.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-freqs="196,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ A çifti</button>
            <button type="button" class="btn-tool" data-play-freqs="246.94,220" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ B çifti</button>
          </div>
          <details class="knowledge-card k-accordion">
            <summary class="k-accordion-summary"><strong>İki çift hangi seste bitiyor?</strong><span class="k-accordion-chevron" aria-hidden="true">⌄</span></summary>
            <div class="k-accordion-body">
              <p><strong>A</strong> çiftinde ses tize, <strong>B</strong> çiftinde ise pese gidiyor. İkisi de aynı seste bitiyor. A’nın ikinci sesini mırıldanmayı sürdürürken B’yi çal. B’nin ilk sesi seninkinden daha tiz. Sesinin yüksekliğini koruduysan ikinci ses seninkiyle örtüşür.</p>
              <button type="button" class="btn-tool" data-play-freqs="220" data-osc="triangle">▶ Hedef sesle karşılaştır</button>
            </div>
          </details>
        </div>

        <h3>Neden bir sesi duymak onu söylemekten daha kolay?</h3>
        <p>“Daha tiz” demek için iki sesi <strong>karşılaştırman</strong> yeterli. Duyduğun sesi söylemek için sessizlikte o sesin yüksekliğini zihninde <strong>canlandırman</strong> da gerekiyor. Sonra daha ilk “mmm” derken tam o yükseklikten <strong>başlamalısın</strong>. Fazla pesten başladığını hemen fark etsen bile sesi tutturman biraz zaman alabilir.</p>
        <p>Bir daha dene. Bu kez ses hâlâ çalarken ona mırıldanarak eşlik et. Kısa bir ara verip sessizlikte yeniden başla. Bunu rahatça yapabildiğinde başlamadan önce bir nefes daha bekle.</p>

        <h3>Biraz mı tiz, bir oktav mı yukarıda?</h3>
        <p>İki örnek de baştaki pes sesle başlıyor. Her birinde sesini ne kadar tize kaydırman gerekir?</p>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-play-freqs="146.83,149.83" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Küçük fark</button>
          <button type="button" class="btn-tool" data-play-freqs="146.83,293.66" data-osc="triangle" data-dur="0.85" data-seq-step="1150">▶ Bir oktav</button>
        </div>
        <p>İlk örnekte ikinci ses biraz daha tiz. Aradaki fark yarım tondan az. Küçük bir düzeltme yeterli. İkinci örnekte iki kez <strong>Re</strong> duyuyorsun. Tiz Re iki kat hızlı titreşiyor. İki ses birbirine o kadar uyumlu geliyor ki farkına bile varmadan bir oktav yukarıdan eşlik edebilirsin.</p>
        <p>Pes Re sana fazla pes geliyorsa hedef olarak tiz Re’yi seç. Böylece sesinin rahat ettiği bir bölgede biraz daha tize mi yoksa pese mi gitmen gerektiğini duyabilirsin.</p>

        <h3>Nakarata girerken</h3>
        <p>İyi bildiğin bir nakaratın başını çal ve ilk notadan hemen sonra durdur. Birkaç saniye geri sar. Şarkıcı söze girmeden önce o notayı hafifçe mırıldan. Bir daha deneyip bu kez doğrudan ilk kelimeyi söylediğinde hangi sesten başlıyorsun?</p>
        <p>Mikrofonla geri bildirim almak istersen “<strong>Dereceleri tuttur</strong>” alıştırmasını dene.</p>
      </div>`},{"id":"art-kodaly-method","icon":typeof getLauscherIconSVG==="function"?getLauscherIconSVG("cat-degrees",{size:24}):"","badgeClass":"badge-lilac","title":"Kodály Yöntemi","subtitle":"Şarkı söyleme, heceler ve el işaretleriyle içsel duyumu geliştirme","tag":"Yöntem","render":() => `
      <div class="article-body">
        <span class="k-card-tag tag-lilac">Müzik Pedagojisi ve Kulak Eğitimi</span>
        <h2>Müzik herkesindir — kendi sesinle başlayarak</h2>
        <p class="article-lead">
          <em>“Müzik herkesindir”</em> — Macar besteci ve eğitimci <strong>Zoltán Kodály</strong>’ın (1882–1967) yaşam boyu benimsediği ilke buydu. Yaklaşımı bir çalgı ya da kuru teori kurallarıyla değil, herkesin yanında taşıdığı enstrümanla başlar: <strong>insan sesi</strong>. Önce söyle ve duy, sonra adlandır ve oku — <strong>içsel duyum</strong> böyle gelişir.
        </p>

        <div class="article-highlight-box">
          <h3>Dinleme deneyi: So–Mi seslenişinden tam diziye</h3>
          <p>
            Kodály on iki yarım tonun tamamıyla başlamaz. Başlangıç noktası, dünya genelindeki çocuk şarkılarının en doğal aralığıdır: inen küçük üçlü <strong>So–Mi</strong> (Lauscher alıştırmalarında <strong>Sol–Mi</strong> olarak da adlandırılır) — tıpkı neşeli bir <em>“guguk!”</em> seslenişi gibi. Ardından <strong>La</strong>, sonra <strong>Do</strong> ve <strong>Re</strong> gelir; böylece yarım tonsuz <strong>pentatonik dizi</strong> ortaya çıkar. Ancak bu beş ses zahmetsizce oturduktan sonra <strong>Fa</strong> ve <strong>Ti</strong> yarım ton çekimleriyle devreye girer.
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-somi">▶ So–Mi (küçük üçlü)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-solasomi">▶ So–La–So–Mi</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-pentatonic">▶ Pentatonik (Do–Re–Mi–So–La)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-major">▶ Fa ve Ti ile (majör dizi)</button>
          </div>
          <p>
            Önce <strong>So–Mi</strong>’yi alçak sesle mırıldan. Sonra pentatonik dizinin ne kadar açık ve dingin tınladığını — dördüncü örnekte ise <strong>Fa</strong> ve <strong>Ti</strong>’nin Mi ile Do’ya doğru nasıl güçlü bir çekim getirdiğini dinle.
          </p>
        </div>

        <h3>Birbirini güçlendiren dört araç</h3>
        <p>
          Kodály yönteminin her parçasını sıfırdan icat etmedi. Macar öğretmenler ve meslektaşlarıyla birlikte Avrupa’nın dört bir yanından kendini kanıtlamış fikirleri derledi ve bunları ilk şarkılardan akıcı deşifre şarkı söylemeye uzanan tutarlı bir yolda birleştirdi.
        </p>

        <h3>1. Göreceli solfej (Do–Re–Mi–Fa–So–La–Ti)</h3>
        <p>
          Kökleri <em>Arezzolu Guido</em>’ya ve İngiliz <em>Tonic Sol-fa</em> sistemine (Sarah Glover ve John Curwen) uzanan göreceli solfej, <strong>Do</strong> hecesini her zaman majör tonalitenin toniğine yerleştirir — parça ister Do majör, ister Fa majör, ister Mi♭ majör olsun. Kulağın, tekil nota harfleri yerine her sesin tonalitedeki <strong>işlevini</strong> öğrenir.
        </p>
        <div class="article-highlight-box">
          <h4>Dinleme karşılaştırması: Farklı tonalite, aynı heceler</h4>
          <p>
            Her iki örnek de birebir aynı <strong>Do–Mi–So–La–So–Mi–Do</strong> motifini çalar — önce Do sesi olarak C ile, sonra Do sesi olarak F ile. Nota harflerinden çok dizi derecelerinin hissiyatına odaklan:
          </p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-c">▶ Do majörde motif (Do = C)</button>
            <button type="button" class="btn-tool" data-play-melody-demo="kodaly-rel-f">▶ Fa majörde motif (Do = F)</button>
          </div>
        </div>
        <p>
          <strong>Peki minör tonalitelerde nasıl işler?</strong> Macar Kodály geleneğinde ilgili minör <strong>La</strong> ile başlar (<em>La–Ti–Do–Re–Mi–Fa–So</em>); böylece ilgili majör ve minör arasında heceler aynı kalır. Lauscher’da İngilizce, Almanca ve Türkçe solfej varsayılan olarak <strong>Do tabanlı minör</strong> (♭3, ♭6, ♭7 ile <em>Do–Re–Me–Fa–Sol–Le–Te</em>) kullanırken; Macarca, Japonca ve Korece <strong>La tabanlı minör</strong> kullanır. Her iki yol da aynı işlevsel kulağı eğitir.
        </p>

        <h3>2. Curwen el işaretleri</h3>
        <p>
          19. yüzyılda John Curwen tarafından geliştirilen ve Kodály eğitimiyle dünyaya yayılan el işaretleri, her heceyi bedenin önünde uygun yükseklikteki belirgin bir el şekliyle eşleştirir. Ezgisel çekimi kelimenin tam anlamıyla görür ve hissedersin: <strong>Fa</strong>’da başparmak aşağıya, Mi’ye doğru uzanır; <strong>Ti</strong>’de ise işaret parmağı yukarıdaki Do’ya yönelir.
        </p>
        <div class="nns-legend-grid">
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Do</span>
            <span class="nns-legend-desc">Bel hizasında kapalı yumruk — sakin dayanak</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Re</span>
            <span class="nns-legend-desc">Yukarı açılı düz el — hafif yükseliş</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Mi</span>
            <span class="nns-legend-desc">Yatay düz el — sıcak ve dengeli</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Fa</span>
            <span class="nns-legend-desc">Aşağı bakan başparmak — Mi’ye net çekim</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">So</span>
            <span class="nns-legend-desc">İçe dönük avuç — açık ve parlak</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">La</span>
            <span class="nns-legend-desc">Yumuşakça kavisli el — nazik ve süzülen</span>
          </div>
          <div class="nns-legend-item">
            <span class="nns-legend-sym">Ti</span>
            <span class="nns-legend-desc">Yukarı bakan işaret parmağı — tiz Do’ya yöneltir</span>
          </div>
        </div>

        <h3>3. Ritim heceleri (Ta, Ti-ti, Tiri-tiri)</h3>
        <p>
          Aimé Paris ve Émile Chevé’nin Fransız sisteminden uyarlanan ritim heceleri, kesir hesabına girmeden önce ritimleri sesli söylemeni sağlar. Her nota değerinin kendine özgü bir telaffuz hissi vardır — Macar sınıflarında dörtlük nota <em>tá</em> diye söylenir, ikilik nota uzatılır (<em>ta-a</em>), sus ise hafif bir <em>ş</em> ya da elleri açma hareketiyle hissedilir.
        </p>
        <div class="song-cheat-grid">
          <div class="song-cheat-row">
            <div>
              <strong>Ta — Dörtlük nota (1 vuruş)</strong>
              <span>Tam nabız üzerinde atılan tek ve dengeli bir adım.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-quarter">▶ Ta (dörtlük)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Ti-ti — İki sekizlik nota (vuruş başına 2)</strong>
              <span>Tek bir vuruşa sığan iki net ve eşit hece.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-eighth">▶ Ti-ti (sekizlik)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Tiri-tiri — Dört onaltılık nota (vuruş başına 4)</strong>
              <span>Tek nabız vuruşuna yayılan dört hızlı ve eşit hece.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="sub-sixteenth">▶ Tiri-tiri (onaltılık)</button>
          </div>
          <div class="song-cheat-row">
            <div>
              <strong>Birleşik kalıp: Ta · Ti-ti · Tiri-tiri · Ta</strong>
              <span>Sabit nabız üzerinde heceleri iki kez yüksek sesle söyle.</span>
            </div>
            <button type="button" class="btn-tool" data-play-rhythm="kodaly-phrase">▶ Kalıbı çal</button>
          </div>
        </div>

        <h3>4. Önce deneyim, sonra nota yazısı</h3>
        <p>
          Kodály pedagojisinin merkezinde üç adımlı bir sıra yer alır:
        </p>
        <ul class="article-steps-list">
          <li><strong>Hazırlama:</strong> Yeni bir müzik ögesini adlandırmadan çok önce basit şarkıların içinde söyler, alkışlar ve duyarsın.</li>
          <li><strong>Sunma:</strong> Kulağın sesi zaten tanıdığında, o öge adını, el işaretini ve yazılı simgesini alır.</li>
          <li><strong>Pekiştirme:</strong> Kalıbı yeni ezgilerde tanır, okur ve söylersin — tam beş çizgili dizeğe geçmeden önce köprü olarak çoğu zaman <strong>çubuk notasyon</strong> (altında yalnızca hece baş harfleri <code>d r m s l</code> bulunan ritim sapları) ile başlarsın.</li>
        </ul>

        <h3>Halk şarkıları ve amaç: içsel duyum</h3>
        <p>
          <strong>Béla Bartók</strong> ile birlikte Kodály binlerce halk şarkısı derledi. Kuşaklar boyunca şekillenmiş yalın ezgilerin müzikal bir “ana dil” oluşturduğuna inanıyordu — koro şarkıcılığı, sanat müziği ve armoni için en doğal temel. Eşliksiz iki sesli şan alıştırmaları da piyanoya yaslanmadan temiz ve dikkatli entonasyonu geliştirir.
        </p>
        <p>
          Her adım tek bir amaca hizmet eder: <strong>içsel duyuma</strong>. Yazılı bir cümleye bakıp onu zihninde duyarsın — müzik duyduğunda da dereceleri ve ritimleri hemen zihninde şekillenir.
        </p>

        <h3>Lauscher’da Kodály yaklaşımını nasıl kullanırsın</h3>
        <ul class="article-steps-list">
          <li><strong>Solfej ve Dereceleri tuttur:</strong> Yanıtına dokunmadan önce notayı kendi hecesiyle alçak sesle mırıldan.</li>
          <li><strong>Kodály heceli Ritim Çarkı:</strong> <strong>Ritim ve Ölçüler</strong> rehberini aç, <strong>Ritim Çarkı</strong>’nı <strong>Kodály</strong> moduna geçir ve sabit vuruşla birlikte <em>Ta</em>, <em>Ti-ti</em> ve dokuz kalıbın tamamını seslendir.</li>
          <li><strong>Kısa cümleleri bütün olarak söyle:</strong> Ezgi ve ritim alıştırmalarında küçük cümleyi bir bütün olarak algıla — notaları girmeden önce içinden söyle veya alkışla.</li>
        </ul>
        <div class="k-btn-row">
          <button type="button" class="btn-tool" data-jump-ref="solfege">Solfej başvuru rehberine git →</button>
          <button type="button" class="btn-tool" data-jump-ref="rhythm">Ritim Çarkı’na git (Kodály heceleri) →</button>
        </div>
      </div>
    `}];
const PHYSICS_WAVE_EXPLANATIONS_TR = {"2,1":"<strong>Oktav (2 : 1):</strong> 2 uzun yeşil dalganın içine tam olarak <strong>yarı uzunlukta 4 turuncu dalga</strong> sığar. 3. izde bileşik desen her kesikli çizgide birebir tekrarlanır: oktavın neredeyse tek bir ses gibi kaynaşmasının sebebi budur.","3,2":"<strong>Tam beşli (3 : 2):</strong> Kök ses 2 uzun yeşil dalga çizerken tiz ses tam olarak <strong>3 turuncu dalga</strong> çizer. Her 2 dalgada bir tertemiz çakışırlar: kararlı, açık ve güçlü.","4,3":"<strong>Tam dörtlü (4 : 3):</strong> 3 yeşil dalga tam olarak 4 turuncu dalgayla buluşur, ardından tüm desen sıfırdan eşzamanlı olarak yeniden başlar.","5,4":"<strong>Büyük üçlü (5 : 4):</strong> 4 yeşil döngü 5 turuncu döngüyle kesişir. 3. izde yumuşak ve yuvarlak bir eğri oluşur: majör akorların sıcaklığı buradan gelir.","6,5":"<strong>Küçük üçlü (6 : 5):</strong> 5 yeşil dalgaya karşılık 6 turuncu dalga: büyük üçlüden biraz daha sıkıdır; bu hafif dalga hareketi minöre duygusal rengini verir.","5,3":"<strong>Büyük altılı (5 : 3):</strong> 1,67 : 1 oranı, küçük üçlünün çevrimi. Geniş, şarkısal ve hoşça dingin.","45,32":"<strong>Triton (45 : 32):</strong> Turuncu tepeler yeşil ızgarayla hizalanmayı reddeder. 3. ize bak: gerilim yüklü testere dişi gibi bir eğri!","16,15":"<strong>Küçük ikili (16 : 15):</strong> İki dalga neredeyse aynı hızdadır ama yavaşça fazdan çıkarak 3. izde bir şişip bir incelen o kabarmaları (vuruyu) oluşturur."};
const PHYSICS_OVERTONES_TR = [{"num":1,"note":"Do2","ratio":"1× · Kök ses","freq":65.41,"special":false},{"num":2,"note":"Do3","ratio":"2× · Oktav","freq":130.82,"special":false},{"num":3,"note":"Sol3","ratio":"3× · Tam beşli","freq":196.23,"special":false},{"num":4,"note":"Do4","ratio":"4× · 2. oktav","freq":261.64,"special":false},{"num":5,"note":"Mi4","ratio":"5× · Büyük 3'lü","freq":327.05,"special":false},{"num":6,"note":"Sol4","ratio":"6× · Tam beşli","freq":392.46,"special":false},{"num":7,"note":"~Si♭4*","ratio":"7× · Doğal 7'li","freq":457.87,"special":true},{"num":8,"note":"Do5","ratio":"8× · 3. oktav","freq":523.28,"special":false},{"num":9,"note":"Re5","ratio":"9× · Büyük 2'li","freq":588.69,"special":false},{"num":10,"note":"Mi5","ratio":"10× · Büyük 3'lü","freq":654.1,"special":false},{"num":11,"note":"~Fa5/Fa♯*","ratio":"11× · Alp Fa'sı","freq":719.51,"special":true},{"num":12,"note":"Sol5","ratio":"12× · Tam beşli","freq":784.92,"special":false}];
const CATEGORY_HELP_GUIDES_TR = {"cadence":{"tagClass":"tag-sage","tag":"Rehber • Kadanslar","title":"Kadans çalışması nasıl işler?","lead":"Akorları bağlamından kopuk tahmin etmek yerine, hem <strong>majör</strong> hem <strong>minör</strong> tonlarda dört ölçülük tam bir yürüyüş dinler ve soru işareti olan yerdeki eksik işlevi tanırsın. Kadans türlerini, modülasyonları, caz yürüyüşlerini ve dikteleri de çalışırsın.","sections":"\n      <h3>Eksik akoru bul (majör &amp; minör)</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Majör • Hedef: 4. ölçü</h5>\n          <p>1'den 3'e kadar olan ölçüler majör tonu kurar. Dört akoru dinle ve <strong>4. ölçüdeki</strong> eksik armoniyi seç.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Majör • Rastgele ölçü (1–4)</h5>\n          <p>Soru işareti 1. ile 4. ölçü arasında gezer. 1. ölçü gizlense bile ekranda bir tonik (<strong>I</strong>) referansı görünür kalır.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Minör • Hedef: 4. ölçü</h5>\n          <p>Aynı çalışma gerçek minör tonlarda (ör. <code>i–iv–V</code>): üç ölçülük bağlamı dinle ve 4. işlevi belirle.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Minör • Rastgele ölçü (1–4)</h5>\n          <p>Gizli ölçü 1'den 4'e kadar değişir; kulağına yön vermesi için en az bir minör tonik (<strong>i</strong>) ekranda görünür kalır.</p>\n        </div>\n      </div>\n\n      <h3>Zorluk seviyeleri (majör &amp; minör)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Seviye 1 – Temeller (I–V / i–V):</strong> Dört temel dayanak: majörde <code>I, IV, V, vi</code> veya minörde <code>i, iv, V, VI</code>.</li>\n        <li><strong>Seviye 2 – Diyatonik (ii–vi / ii°–VII):</strong> Tonalitenin diğer akorları (majörde <code>ii</code> &amp; <code>iii</code>; minörde <code>ii°, III, v, V, VII</code>).</li>\n        <li><strong>Seviye 3 – Genişletilmiş (V/V / N6):</strong> <code>V7</code>, ikincil dominant <code>V/V</code> ve minörde Napoliten akor <code>N6</code> eklenir.</li>\n        <li><strong>Seviye 4 – Caz &amp; triton (♭II7 / iiø7):</strong> Triton ikamesi <code>♭II7</code> ve minör <code>ii–V</code> (<code>iiø7</code>) dahil tam sözlük.</li>\n        <li><strong>Seviye 5 – Çevrimler (I⁶, I⁶₄–V, V⁶₅ …):</strong> Akoru <em>ve</em> pozisyonunu bul: altılı akorlar (<code>I⁶</code>, <code>ii⁶</code>, <code>V⁶</code>), beşli-altılı akorlar (<code>ii⁶₅</code>, <code>V⁶₅</code>) ve dominanttan önce kadans altı-dörtlüsü <code>I⁶₄</code> – yönlendirilmiş bas hattıyla dört sesli yazı (minör: <code>i⁶</code>, <code>ii°⁶</code>, <code>iiø⁶₅</code> …).</li>\n      </ul>\n\n      <h3>Kadans türlerini tanımak</h3>\n      <p>Burada 3. ve 4. ölçü gizlidir. <strong>cümlenin nasıl bittiğini</strong> belirlersin. <strong>Tam kadans</strong> (<code>V → I</code>, vardı), <strong>yarım kadans</strong> (<code>… → V</code>, açık), <strong>aldatıcı kadans</strong> (<code>V → vi</code> ya da <code>V → VI</code>, sürpriz) ve <strong>plagal kadans</strong> (<code>IV → I</code> ya da <code>iv → i</code>, bir “Amin” gibi). Seviye 1 tam ve yarım kadansla başlar, seviye 4 dördünü çevrimler ve kadans altı-dörtlüsüyle karıştırır. Minörde her zaman yedenli majör dominant duyulur.</p>\n\n      <h3>Modülasyonu tanı</h3>\n      <p>İlk dört akor başlangıç tonunu belirler. Sonraki dört akor yeni tona götürür. Do majörde dominant Sol majöre, subdominant Fa majöre, ilgili minör ise La minöre götürür. La minörden hedefler Mi minör, Re minör ve Do majördür. Son iki akor yeni toniği doğrular.</p>\n\n      <h3>Diğer alıştırmalar</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Kadanslar ve akorlar:</strong> Önce toniği, sonra kadansı duyarsın. Önce kadans türünü, sonra akorları seç.</li>\n        <li><strong>Hangi akor uyar?</strong> Kısa bir melodi dinle ve her ölçüye bir akor seç. “Çal”, seçtiğin akorları da çalar. Çoğu zaman birkaçı uyar, kontrol ettikten sonra başka bir eşlik dinleyebilirsin.</li>\n        <li><strong>Caz yürüyüşleri:</strong> Önce toniği, sonra yürüyüşü dinle. <code>ii–V–I</code>’den triton ikamesine kadar eksik akorları tamamla.</li>\n        <li><strong>Akor dizisi diktesi:</strong> Dört sesli akor dizilerini yaz. Başta semboller yeterlidir, sonra çevrim, bas ve üst ses eklenir.</li>\n      </ul>\n\n      <h3>Dereceler mi, işlevler mi?</h3>\n      <p>Seviye listesinin üstünde (ya da Ayarlar’da “Akor Gösterimi” altında) Roma rakamları (<code>I – IV – V</code>) ile Alman işlev sembolleri (<code>T – S – D</code>, <code>Tp</code>, <code>DD</code>, <code>D⁷</code>, <code>S⁶₅</code>, minörde <code>t – s – D</code>) arasında geçiş yaparsın. Alt simge sayı bas sesini gösterir (<code>T₃</code> = basta üçlü). İlerlemen aynı kalır.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Kontroller, yalnızca dinleme &amp; sınav</h4>\n        <p>Ekranın üstünde <strong>Ton</strong> ve <strong>Tempo (BPM)</strong> ayarlarını yapabilirsin. Altta <strong>Tonik (I)</strong> / <strong>Tonik (i)</strong> ve <strong>Akoru tekrar çal</strong> kulağını sabitler; <strong>Döngü</strong> kesintisiz tekrarlar, <strong>Yalnızca Dinle</strong> ise çözümleri otomatik göstererek ilerler. Bir hatadan sonra <strong>Senin seçimin</strong> ve <strong>Aranan</strong> iki akoru da çalar, <strong>Bas sesini dinle</strong> ise yalnızca bası çalar. <strong>Kategori Sınavı</strong>’nda her soru için tek hakkın vardır.</p>\n      </div>\n    "},"interval":{"tagClass":"tag-peach","tag":"Rehber • Aralıklar","title":"Aralık çalışması nasıl işler?","lead":"Kulağını saf iki sesli uzaklıklar üzerinde keskinleştir: çıkıcı melodik, inici melodik, eşzamanlı armonik ve yaylı dem sesi üzerinde. Melodik aralıklar önce hep Do’dan başlar, biraz alıştırmayla başlangıç notası değişir. Dem sesi üzerinde ise her soruda berrak bir orta bölgede değişir. (Akorlar ve çevrimler için <strong>Akorlar</strong> modülüne geç!)","sections":"\n      <h3>Aralıkları duymak</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-peach\">\n          <h5>Melodik aralıklar (çıkıcı)</h5>\n          <p>İki ses tize doğru art arda gelir: 1. ölçü başlangıç notasını (<code>Fa3–Mi4</code>) verir, 2. ölçü çıkıcı atlayışı adlandırmanı ister.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Melodik aralıklar (inici)</h5>\n          <p>İki ses art arda aşağı iner: 1. ölçü tiz bir notadan (<code>Fa♯4–Fa5</code>) başlar, 2. ölçü inici atlayışı sorar — kulak eğitiminin vazgeçilmez klasiği! Ölçüm üst sesten yapılır. Majör ve minör burada tonu değil, aralıkların büyüklüğünü anlatır: Do’nun bir büyük üçlü altında La♭ bulunur.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Armonik aralıklar</h5>\n          <p>İki nota aynı anda tınlar. Kaynaşmayı ya da vuruları dinle; çözüldüğünde kartlar her iki perdeyi de gösterir (ör. <code>Do4 + Sol4</code> / <code>C4 + G4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Kök ses demi üzerinde aralıklar (yaylılar ➔ piyano)</h5>\n          <p>Sıcak bir <strong>yaylı demi</strong> kök sesi kesintisiz tutar. Kısa bir aradan sonra <strong>piyano</strong> hedef notayı bunun üzerinde çalar; <strong>Kök ses demi</strong> (varsayılan %50) ve <strong>Aralık</strong> için ayrı kontroller bulunur.</p>\n        </div>\n      </div>\n\n      <h3>Diğer alıştırmalar</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Entonasyon:</strong> Uzayan bir sesin üzerinde ikinci bir ses duyulur. Pes mi, temiz mi, tiz mi?</li>\n        <li><strong>Aralık okuma:</strong> Dizekte iki nota görünür. Uygun aralığı seç.</li>\n        <li><strong>Aralıkları tuttur:</strong> Başlangıç notası çalar, sen gösterilen aralığı söylersin. Lauscher mikrofondan dinler.</li>\n        <li><strong>Aralıkları çal:</strong> Gösterilen aralığı kendi klavyende veya ekrandaki klavyede çal.</li>\n      </ul>\n\n      <h3>Seviyeler: Majör, Minör, Genişlik, Kromatik &amp; Serbest Mod</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Başlangıç (Majör Seviye 1 / Minör 1):</strong> Üçlü akorun dört dayanak noktası: ünison (<code>P1</code>), büyük üçlü (<code>M3</code>) veya küçük üçlü (<code>m3</code>), tam beşli (<code>P5</code>) ve oktav (<code>P8</code>).</li>\n        <li><strong>Alt yarı 1–4 (Majör Seviye 2 / Minör 2):</strong> Alt dörtlü (4 aralık): ünison (<code>P1</code>), büyük ikili (<code>M2</code>), büyük veya küçük üçlü (<code>M3</code> / <code>m3</code>) ve tam dörtlü (<code>P4</code>).</li>\n        <li><strong>Üst yarı 5–8 (Majör Seviye 3 / Minör 3):</strong> Üst dörtlü (4 aralık): tam beşli (<code>P5</code>), büyük veya küçük altılı (<code>M6</code> / <code>m6</code>), büyük veya küçük yedili (<code>M7</code> / <code>m7</code>) ve oktav (<code>P8</code>).</li>\n        <li><strong>Tüm aralıklar 1–8 (Majör Seviye 4 / Minör 4):</strong> Majör veya doğal minörde ünisondan oktava kadar tüm 8 diyatonik aralık.</li>\n        <li><strong>Genişliğe göre:</strong> Birçok sınavdaki gibi ünisonsuz sabit gruplar: önce beşliye, sonra oktava kadar, en sonunda tritonla.</li>\n        <li><strong>Seviye 5 – Kromatik:</strong> Tüm küçük aralıklar ve triton (<code>TT</code>) dahil ünisondan büyük dokuzluya (<code>M9</code>) kadar 15 aralığın tamamı.</li>\n        <li><strong>Serbest ton &amp; modlar (Özel çalışma):</strong> Sabit bir <strong>Tonik</strong> (<code>Do</code>'dan <code>Si</code>'ye) veya <strong>Rastgele</strong>, bir <strong>Dizi veya mod</strong> (<em>Majör/İyonik</em>, <em>Doğal/Armonik/Melodik minör</em>, <em>Doryen</em>, <em>Frigyen</em>, <em>Lidyen</em>, <em>Miksolidyen</em>, <em>Lokriyen</em>, <em>Kromatik</em>), <strong>Aralık kapsamı</strong> (<em>Başlangıç</em>, <em>1–4</em>, <em>5–8</em>, <em>1–8</em>) seç ya da her aralığı tek tek açıp kapat — hem kategori sayfasında hem alıştırma sırasında sağ üst rozetten.</li>\n      </ul>\n\n      <h3>Kısaltılmış aralık gösterimini anlamak</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Harf = nitelik (tam, büyük, küçük), rakam = derece (<code>1</code>–<code>9</code>):</strong> Rakam başlangıçtan itibaren nota adlarını sayar (<code>1</code> = birli, <code>2</code> = ikili, <code>3</code> = üçlü … <code>9</code> = dokuzlu), harf ise tam yarım ton sayısını belirler.</li>\n        <li><strong><code>P</code> = tam (<em>Perfect</em>):</strong> Birli (<code>P1</code>), dörtlü (<code>P4</code>), beşli (<code>P5</code>) ve sekizli (<code>P8</code>) için geçerlidir. Bunların büyük/küçük biçimi yoktur; yalnızca «tam» biçimleri vardır.</li>\n        <li><strong><code>M</code> &amp; <code>m</code> (uluslararası) veya <code>G</code> &amp; <code>k</code> (Almanca):</strong> 2'li (<code>2</code>), 3'lü (<code>3</code>), 6'lı (<code>6</code>), 7'li (<code>7</code>) ve 9'lu (<code>9</code>) için kullanılır:<br>\n          – <strong>Büyük <code>M</code></strong> (<em>Major</em>, Almanca <strong><code>G</code></strong> = <em>Groß</em>) daha geniş ve parlak büyük aralığı gösterir (ör. <code>M3</code> / <code>G3</code> = büyük üçlü, 4 yarım ton).<br>\n          – <strong>Küçük <code>m</code></strong> (<em>minor</em>, Almanca <strong><code>k</code></strong> = <em>klein</em>) her zaman <strong>bir yarım ton daha dardır</strong>, daha samimi ya da gergindir (ör. <code>m3</code> / <code>k3</code> = küçük üçlü, 3 yarım ton). <code>m</code> ile <code>M</code> arasındaki büyük/küçük harf farkına dikkat: çok farklı tınlarlar!</li>\n        <li><strong><code>TT</code> = triton:</strong> Tam olarak <code>P4</code> ile <code>P5</code> arasında duran 6 yarım tonluk elektrikli orta nokta.</li>\n      </ul>\n      <p><em>Kısaltmaları değiştirme:</em> <strong>Ayarlar → Müzik Notasyonu → Aralık Adları</strong> altından istediğin zaman <strong>Uluslararası (P / M / m)</strong> ile <strong>Almanca (P / G / k)</strong> arasında geçiş yapabilirsin.</p>\n\n      <div class=\"article-highlight-box\">\n        <h4>Söyleme, karşılaştırma &amp; sınav</h4>\n        <p>Üstteki <strong>Söyle</strong> düğmesi (isteğe bağlı <em>mırıldanma arasıyla</em>) sesinin mesafeyi hissetmesine yardımcı olur. Altta <strong>Başlangıç notası</strong> ilk sesi tekrarlar; bir hatadan sonra <strong>Senin seçimin</strong> ve <strong>Aranan</strong> iki aralığı da aynı başlangıç notasından ve aynı yönde çalar. Kesintisiz tekrar için <strong>Döngü</strong>'yü (veya Ayarlar'dan <strong>Otomatik İleri</strong>'yi), pasif tekrar için <strong>Yalnızca Dinle</strong>'yi kullan ve majör, minör, ikisi karışık, kromatik, genişliğe göre veya kendi tonunda <strong>Kategori Sınavı</strong>'na gir.</p>\n      </div>\n    "},"chords":{"tagClass":"tag-sage","tag":"Rehber • Akorlar","title":"Akor çalışması nasıl işler?","lead":"İster nota nota açılsın (çıkıcı veya inici arpejler) ister blok halinde çalınsın, akor renklerini anında tanıma becerisi kazan — ve çevrimlerde bas sesinde hangi akor notasının durduğunu yakala.","sections":"\n      <h3>Alıştırmalar</h3>\n      <div class=\"k-compare-grid\">\n        <div class=\"k-compare-box is-sage\">\n          <h5>Akor arpeji (çıkıcı ↗)</h5>\n          <p>Akor sesleri pesten tize doğru çalar; böylece her üçlüyü, beşliyi ve yediliyi netçe izlersin. Doğru bildiğinde uygulama sesleri tam eşzamanlı bir akorda birleştirir.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Akor arpeji (inici ↘)</h5>\n          <p>Akor en tiz sesten aşağı doğru açılır. Alışılmış dinleme yönüne bağımlı kalmamak için idealdir; cevaptan sonra eşzamanlı akor tam armoniyi ortaya çıkarır.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Akorlar (eşzamanlı)</h5>\n          <p>Üç ila beş nota aynı anda tınlar. Genel berraklığı veya gerilimi dinle; çözülen kart çıkıcı arpejle açılır ve tüm notalarını gösterir (ör. <code>Do4 · Mi4 · Sol4 · Si4</code>).</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Akor çevrimleri</h5>\n          <p>En alttaki bas sesinde hangi derecenin yer aldığını belirle: <code>Bas: 1</code> (kök durum), <code>Bas: 3</code> (1. çevrim), <code>Bas: 5</code> (2. çevrim) veya <code>Bas: 7</code> (3. çevrim). Bas kararlı bir orta bölgede tutulur; böylece mutlak perdeyi değil dizilim rengini duyarsın.</p>\n        </div>\n        <div class=\"k-compare-box is-peach\">\n          <h5>Akor türü + çevrim</h5>\n          <p>İkisini birden belirle: Akor türüne ve çevrime istediğin sırayla dokun – ikisi de seçilince değerlendirilir. 3. çevrimde üçlü akor gibi imkânsız eşleşmeler kilitlidir; bir hatadan sonra doğru kısım seçili kalır.</p>\n        </div>\n        <div class=\"k-compare-box is-lilac\">\n          <h5>Caz voicingleri</h5>\n          <p>Değişen dizilişlerde üçlüyü, yediliyi ve gerilim seslerini dinle ve akor türünü bul.</p>\n        </div>\n        <div class=\"k-compare-box is-sage\">\n          <h5>Akorları çal</h5>\n          <p>Gösterilen akoru kendi klavyende veya ekrandaki klavyede çal; ileride çevrimler ve yedili akorlar da gelir.</p>\n        </div>\n      </div>\n\n      <h3>Zorluk – akor türleri</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Giriş seviyesi – Majör veya minör:</strong> Yalnızca bu iki renk, parlak veya yumuşak. Eksik ve artık akorlar eklenmeden önce idealdir.</li>\n        <li><strong>Seviye 1 – Temel üçlüler:</strong> Dört temel üçlü akor: majör (<code>maj</code>), minör (<code>m</code>), eksik (<code>dim</code>) ve artık (<code>aug</code>).</li>\n        <li><strong>Seviye 2 – Yedililer &amp; sus:</strong> Askılı dörtlü (<code>sus4</code>), dominant yedili (<code>7</code>), majör yedili (<code>maj7</code>) ve minör yedili (<code>m7</code>) eklenir.</li>\n        <li><strong>Seviye 3 – Genişletilmiş yedililer:</strong> <code>sus2</code>, yarı eksik (<code>m7♭5</code>), tam eksik yedili (<code>°7</code>) ve minör-majör yedili (<code>m(maj7)</code>) eklenir.</li>\n        <li><strong>Seviye 4 – Caz &amp; gerilimler:</strong> <code>maj9</code>, <code>7♭9</code> ve <code>7♯9</code> gibi caz uzantıları dahil 15 akor renginin tamamı.</li>\n        <li><strong>Seviye 5 – Sınav tarzı, dört sesli:</strong> Majör, minör, artık, <code>7</code>, <code>maj7</code>, <code>m7</code>, <code>°7</code> ile eklenmiş altılılı majör ve minör (<code>6</code>, <code>m6</code>) – kök durumda, G3 ile C6 arasında dar pozisyonda dört sesli.</li>\n      </ul>\n\n      <h3>Zorluk – çevrimler</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Seviye 1 – Majör üçlü akor (3):</strong> Kök durum (<code>Bas: 1</code>), 1. çevrim (<code>Bas: 3</code>) ve 2. çevrim (<code>Bas: 5</code>).</li>\n        <li><strong>Seviye 2 – Majör &amp; minör (3):</strong> Parlak majör ve derin minör üçlü akorlarda üç konum karışık.</li>\n        <li><strong>Seviye 3 – Yedili akorlar (4):</strong> Dört sesli akorlar (<code>7</code>, <code>maj7</code>, <code>m7</code>) ile yedilinin basta olduğu 3. çevrim (<code>Bas: 7</code>) devreye girer.</li>\n        <li><strong>Seviye 4 – Majör, minör &amp; eksik (3):</strong> Artık eksik üçlü akor da var. Artık akor bilerek dışarıda: Çevrimleri, kök durumdaki başka artık akorlar gibi duyulur.</li>\n        <li><strong>Seviye 5 – Dört sesli, dar pozisyon:</strong> Bas ve bir oktav içinde üç üst ses; bas sesi katlanır.</li>\n        <li><strong>Seviye 6 – Dört sesli, geniş pozisyon:</strong> Üst sesler bir oktavdan geniş yayılır – koro yazısındaki gibi.</li>\n      </ul>\n\n      <h3>Zorluk – akor türü + çevrim</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Seviye 1 – Üçlü akorlar:</strong> Kök durum, 1. veya 2. çevrimde majör, minör ve eksik.</li>\n        <li><strong>Seviye 2 – Dört sesli üçlü akorlar:</strong> Aynı akorlar dar ve geniş pozisyonda.</li>\n        <li><strong>Seviye 3 – Yedili akorlar:</strong> 3. çevrim dahil <code>7</code>, <code>maj7</code>, <code>m7</code> ve <code>ø7</code>.</li>\n        <li><strong>Seviye 4 – Üçlü &amp; dörtlü akorlar:</strong> Yedi akor türünün hepsi karışık, dar ve geniş pozisyonda.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Çalışma ipuçları</h4>\n        <p><strong>Kök ses</strong> istediğin an akorun kökünü tekrarlar; bir hatadan sonra <strong>Senin seçimin</strong> ve <strong>Aranan</strong> iki akoru da aynı kök üzerinde çalar; çevrimlerde ise <strong>Bası dinle</strong> en pes notayı yalıtır. <strong>Döngü</strong>, <strong>Yalnızca Dinle</strong> ve <strong>Sınav</strong> modlarını da deneyebilirsin.</p>\n      </div>\n    "},"melody":{"tagClass":"tag-lilac","tag":"Rehber • Melodiler","title":"Melodi çalışması nasıl işler?","lead":"Solfej kulağını ritim duygunla doğrudan dizekte birleştir: kısa bir kadans ve bir ölçülük ön sayımdan sonra bir cümle duyar ve onu nota nota çözersin. Diğer alıştırmalarda karşılaştırır, tek sesleri takip eder ve şarkı söylersin.","sections":"\n      <h3>Melodileri kulaktan çözmek</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Kadans, ön sayım &amp; gerçek dizek:</strong> Bir sabitleme yürüyüşü (majörde <code>I – vi – IV – V</code>, minörde <code>i – VI – iv – V</code>) tonu kurar; ardından bir ölçülük ön sayım ve doğrudan dizekte görünen kısa bir cümle gelir.</li>\n        <li><strong>2. Stil seçenekleri:</strong> Seçim sayfasında <strong>Ritmik melodi</strong> (perdelere odaklanman için süreler dizekte hazırdır), <strong>Birleşik dikte</strong> (klavyeden perdeyi <em>ve</em> alttan ritim değerini <code>1/8</code>, <code>1/4</code>, <code>1/4.</code>, <code>1/2</code> istediğin sırayla bul) veya <strong>Düzenli (temel)</strong> (başlangıç için eşit ikilik notalar) arasında seçim yap.</li>\n        <li><strong>3. Dizekte adım adım çözüm:</strong> Bir nota doğrulandığı anda adı (<code>Do–Ti</code> veya derece numarası <code>1–7</code>) dizeğin altında belirir ve imleç bir sonraki soru işaretine geçer.</li>\n        <li><strong>4. Tekrar dinleme &amp; notalara doğrudan dokunma:</strong> İlerlemeni kaybetmeden tüm cümleyi yeniden dinlemek için <strong>▶ Dinle</strong>'ye dokun. <strong>Tekrarla</strong> (veya dizekte çözülmüş ya da aktif bir notaya doğrudan dokunmak) o tek notayı kısa bir ritmik referansla yalıtır.</li>\n      </ul>\n\n      <h3>Seviyeler, tonlar &amp; kontroller</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Seviye 1 – Do–Fa:</strong> Alt dörtlüden (<code>Do, Re, Mi, Fa</code>) kısa cümleler.</li>\n        <li><strong>Seviye 2 – Sol–Do:</strong> Üst yarıdan (<code>Sol, La, Ti, Do</code>) kısa cümleler.</li>\n        <li><strong>Seviye 3 – Tam ton:</strong> Yedi derecenin tamamı (<code>Do</code>'dan <code>Do</code>'ya).</li>\n        <li><strong>Seviye 4 – Armonik Minör:</strong> Yükseltilen 7. derecesi yeden sese (<code>Ti</code>) dönüşen minör dizi.</li>\n        <li><strong>Seviye 5 &amp; 6 – Uzun cümleler:</strong> Daha çok nota ve üçlü akor atlamaları, önce majörde, sonra armonik minörde.</li>\n        <li><strong>Ton ve genişlik:</strong> Seviye listesinin üstünde <strong>Do Majör / Do Minör</strong> veya <strong>Rastgele tonlar</strong> ile <strong>1 Oktav</strong> veya <strong>Birden fazla oktav</strong> seçersin. İlerleme her birleşim için ayrı sayılır. “Çalışılan diğerleri” her seviyede daha önce çalıştığın diğer birleşimleri gösterir.</li>\n        <li><strong>Yardımcılar:</strong> Üstte <strong>Ton</strong>, <strong>Vuruş: açık/kapalı</strong> ve <strong>Tempo (BPM)</strong> ayarlanır; altta <strong>Tonik (Do)</strong>, <strong>Otomatik İleri</strong> (solda), <strong>Yalnızca Dinle</strong> ve <strong>Kategori Sınavı</strong> yer alır.</li>\n      </ul>\n\n      <h3>Karşılaştırma ve müzikal özellikler</h3>\n      <p><strong>Değişikliği bul:</strong> A ile B’yi karşılaştır. 3. seviyede her ölçü iki vuruştur. 5. seviyede tek bir yorum dinlersin. Yanlış notayı bulmak için soldan say.</p>\n      <p><strong>Müzikal özellikler:</strong> Ses gürleşiyor mu, hafifliyor mu? Artikülasyon için boşlukları, tempo için ses başlangıçları arasındaki süreyi dinle. Son sesin üzerindeki üçlü, majör ve minörü ayırt etmene yardımcı olur.</p>\n\n      <h3>Çok seslilik, caz ve şarkı söyleme</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Sesleri ayırt et:</strong> Birkaç ses birlikte duyulur. Sorulan sesin notasını seç.</li>\n        <li><strong>İki dinleme sorusu:</strong> Bir cümle dinle ve kontrol etmeden önce iki soruyu da cevapla.</li>\n        <li><strong>Caz cümleleri:</strong> Kısa caz motifleri: tanıma, tamamlama ve en sonunda swing diktesi.</li>\n        <li><strong>Bir partiyi tekrarla:</strong> Birkaç sesi dinle, sonra sorulan sesi eşliksiz söyle. Yalnızca ses sırası sayılır.</li>\n        <li><strong>Melodiyi tekrarla:</strong> Lauscher kısa bir melodi çalar, sen de söyleyerek tekrarlarsın. Mikrofon her nota için geri bildirim verir.</li>\n      </ul>\n    "},"solfege":{"tagClass":"tag-sage","tag":"Rehber • Solfej","title":"Göreceli solfej (Hareketli Do) nasıl işler?","lead":"Göreceli solfej (Hareketli Do), majör ve minörde göreceli kulağı inşa eder: her dereceyi (Do–Ti, Do–Re–Me–Fa–Sol–Le–Te veya rakamlar) ton içindeki karakteristik geriliminden tanımayı öğrenirsin.","sections":"\n      <h3>Her turun akışı</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Bağlam kadansı:</strong> Kısa bir yürüyüş kulağını ton merkezine ayarlar: majörde <code>I – vi – IV – V</code> veya minörde <code>i – VI – iv – V</code>.</li>\n        <li><strong>2. Hedef nota:</strong> Kısa bir an sonra aktif aralıktan tek bir derece yalıtılmış olarak çalar.</li>\n        <li><strong>3. Klavyede yanıtlama:</strong> Yalnızca aktif tuşlar etiketini gösterir (majör: <em>Do–Re–Mi–Fa–Sol–La–Ti–Do</em>, minör: <em>Do–Re–Me–Fa–Sol–Le–Te–Do</em> veya isteğe bağlı <em>rakamlar</em>), kenarlarda birer pay tuşu bırakılır; geri kalanı soluk kalır.</li>\n        <li><strong>4. Sessiz hatalar &amp; doğal çözüm:</strong> Yanlış tuş tonal hafızanı bozmamak için sessizce yanıp söner. Doğru tuş aydınlanır ve toniğe doğal çözümünü çalar (<code>Do–Fa</code> aşağı, <code>Sol–Ti/Te</code> yukarı).</li>\n      </ul>\n\n      <h3>Dereceleri tuttur</h3>\n      <p>Burada sen söylersin: kadanstan sonra bir derece görünür ve onu sesinle tutturursun. Lauscher mikrofondan dinler.</p>\n\n      <h3>Majör, Minör &amp; Serbest Ton (ilerleme)</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Seviye 1 &amp; 2 – Dizi yarıları (4 nota):</strong> Yalnızca 4 aktif tuşla yumuşak başlangıç: sabit <code>Do majör</code> veya <code>Do minör</code> içinde önce alt yarı <code>Do–Fa</code>, sonra üst yarı <code>Sol–Do</code>.</li>\n        <li><strong>Seviye 3 &amp; 4 – Tam dizi (1 oktav):</strong> Sabit <code>Do majör</code> / <code>Do minör</code> (seviye 3) veya oturum boyunca sabit rastgele bir tonda (seviye 4) 7 derecenin tamamı.</li>\n        <li><strong>Seviye 5 &amp; 6 – Çoklu oktav:</strong> Dereceler sabit <code>Do majör</code> / <code>Do minör</code> (seviye 5) veya sabit rastgele bir tonda (seviye 6) pes ya da tiz oktavlara atlar.</li>\n        <li><strong>Seviye 7 &amp; 8 – Modülasyonlar:</strong> Her doğru cevapta ton değişir: önce 1 oktavda (seviye 7), ardından çoklu oktavda (seviye 8).</li>\n        <li><strong>Tam Majör ve Minör:</strong> Tüm seviyeler hem majör hem doğal minör için simetrik olarak mevcuttur.</li>\n        <li><strong>Serbest Ton (Majör &amp; Minör):</strong> Başlamadan önce veya alıştırma sırasında sağ üst rozetten modu (majör/minör), 12 tondan herhangi birini (veya rastgele), kapsamı (<code>Do–Fa</code>, <code>Sol–Do</code>, <code>Tam dizi</code>) ve oktavı seç.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Yardımcılar, söyleme, etiketler &amp; sınav</h4>\n        <p>Üstte <strong>Tempo (BPM)</strong> ayarının yanında <strong>Söyle</strong> (isteğe bağlı <em>mırıldanma arasıyla</em>) seni Do / 1'e kadar söylemeye davet eder. Klavyenin üstünde <strong>ton rozeti</strong> (majör veya minör tonik akorunu çalar), <strong>Tonik (Do)</strong> ve <strong>Tekrarla</strong> bulunur. Altta <strong>Döngü</strong> düğmesi notayı her 3 saniyede bir tekrarlar ve <strong>Yalnızca Dinle</strong> otomatik çözer. <strong>Ayarlar</strong>'dan <strong>Heceler</strong> ile <strong>Rakamlar</strong> (<code>1–7</code> / <code>♭3, ♭6, ♭7</code>) veya <strong>Otomatik İleri</strong> arasında geçiş yap ve <strong>Kategori Sınavı</strong>'na gir.</p>\n      </div>\n    "},"rhythm":{"tagClass":"tag-sage","tag":"Rehber • Ritim","title":"Ritim çalışması nasıl işler?","lead":"Nabzı ve ölçüyü, ritim diktesini, kulaktan ve notadan ritim çalmayı ve groove zamanlamasını çalış — tek çizgili dizekte ve seçtiğin tempoda (BPM).","sections":"\n      <h3>Alıştırmalara genel bakış</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Ölçü Birimi &amp; Tartım Tanı:</strong> İki ölçülük vurmalı kalıp dinle (<code>1.</code> vuruş vurgulu) ve <code>4/4</code> &amp; <code>3/4</code> (seviye 1), <code>2/4</code> &amp; <code>6/8</code> (seviye 2) ile aksak <code>5/4</code> &amp; <code>7/8</code> (seviye 3) ölçülerini ayırt et. <strong>Dörtlük vuruş</strong> istediğin an nötr referans sunar.</li>\n        <li><strong>Ritim Diktesi:</strong> Bir ölçülük ön sayımdan sonra klaveyle bir ritim çalınır. 4. seviyeye kadar tek bir kalıbı vuruş vuruş çözersin: dörtlük, sekizlik ve suslardan offbeat ve üçlemelere, oradan on altılık ve senkoplara. 5. seviyeden itibaren birkaç ölçü duyar ve her biri için doğru notayı seçersin. <strong>Metronom (1–4)</strong>, <strong>Vuruşu tekrar çal</strong> veya <strong>Ölçüyü tekrarla</strong> ve <strong>Otomatik İleri</strong> sana yardımcı olur.</li>\n        <li><strong>Nabız ve yankı:</strong> Tüm kutular dolana kadar vuruşla birlikte dokun. İleride ölçüyü de bulur veya iki ölçüyü tekrarlarsın.</li>\n        <li><strong>Ritim tekrarı:</strong> Lauscher ön sayımı ve kalıbı çalar, sen de ritmi <strong>Tap Pedi</strong> üzerinde (veya <code>Boşluk</code> tuşuyla) tekrarlarsın. <strong>Tık</strong> ve <strong>Ritmi dinle</strong> sana yardımcı olur; 4. seviyede (<em>Kör Uçuş</em>) sıra sendeyken tık susar.</li>\n        <li><strong>Ritmi notadan çal:</strong> Burada önceden bir şey çalınmaz. Ritmi doğrudan dizekten okur ve bir ölçülük ön sayımdan sonra metronomla vurursun (seviye 4: <em>metronomsuz</em>).</li>\n        <li><strong>Zaman çizelgesi:</strong> Vurduktan sonra her vuruşun <code>tam</code>, <code>yakın</code>, <code>kaçırıldı</code> veya <code>fazla</code> olduğunu görürsün.</li>\n        <li><strong>Groove, Vurgular &amp; Mikro Zamanlama:</strong> Seviye 1: <em>groove stilleri</em> (marş, backbeat, senkop, swing, 3'e karşı 2); seviye 2: aksak vuruşta <em>çan vurgusu</em> (<code>1</code>–<code>4+</code>); seviye 3: <em>mikrozamanlama (±55 ms)</em> ve seviye 4: <em>pro mikrozamanlama (±28 ms)</em> (erken, tam vuruşta veya geriden / laid-back).</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>İpuçları &amp; kategori sınavı</h4>\n        <p><strong>Ritim tekrarı</strong> alıştırmasına 80–95 BPM civarında <strong>tık açık</strong> başla ve istersen sol alttan <strong>Otomatik İleri</strong>'yi aç. Nabzın oturduğunda <strong>kör mod</strong>, <strong>metronomsuz ritim deşifresi</strong>, <strong>Yalnızca Dinle</strong> veya <strong>Kategori Sınavı</strong>'nı dene.</p>\n      </div>\n    "},"production":{"tagClass":"tag-lilac","tag":"Rehber • Prodüksiyon & Miks","title":"Prodüksiyon & Miks çalışması nasıl işler?","lead":"Stüdyo kulağını temellerden doğrudan grup miksine kadar eğit: yalın sinüs tonları ve pembe gürültü EQ'sunun yanı sıra gerçek çok kanallı groove'larda ses sahnesi panoraması, EQ Boost/Cut, ses seviyesi dengesi, yankı derinliği ve kompresyon.","sections":"\n      <h3>Alıştırmalar</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Frekansları tanıma (Sinüs tonu):</strong> Sub-bas (<code>63 Hz</code>) ile Air tizler (<code>12 kHz</code>) arasında seviyesi dengelenmiş bir sinüs tonunu <strong>5 bant</strong>, <strong>8 oktav bandı</strong> veya <strong>12 bant</strong> üzerinden dinle ve eşleştir. İstediğin an <strong>“Ref: 1 kHz”</strong> ile kulağını yeniden kalibre et.</li>\n        <li><strong>Pembe Gürültüde EQ Boost:</strong> <strong>Serbest alıştırmada</strong> sürekli pembe gürültü doğrudan etkin hedef EQ yükseltmesiyle başlar (Seviye 1: Geniş EQ <code>+10 dB / Q 1,6</code>, Seviye 2: Oktav EQ <code>+8,5 dB / Q 2,6</code>, Seviye 3: Hassas <code>+7 dB / Q 4,2</code>). Üstteki <strong>Nötr</strong> kartı veya <strong>“Nötrü dinle”</strong> düğmesiyle istediğin an nötr gürültüye geçebilirsin. <strong>Sadece Dinle</strong> kipinde uygulama önce kısaca <em>nötr gürültü</em>, ardından daha uzun <em>EQ Boost</em> çalar ve kısa bir düşünme payından sonra bandı otomatik gösterir.</li>\n        <li><strong>Ses Sahnesi ve Panorama:</strong> Kısa çok kanallı grup düzenlemelerini dinle (ör. <em>Soul-Funk, Akustik Pop, Caz Bossa, Oda Popu</em>) ve aranan enstrümanı Sol ile Sağ arasında konumlandır: <strong>Seviye 1</strong> <strong>5 bölge</strong> (<code>L 100 %</code> – <code>R 100 %</code>) sorar, <strong>Seviye 2</strong> <strong>7 nüansa</strong> inceltir, <strong>Seviye 3</strong> <strong>kademesiz bir sürgü</strong> (<code>±15 %</code> tolerans) sunar ve <strong>Seviye 4</strong> sahneye <strong>aynı anda 3 enstrüman</strong> yerleştirmeni ister. <strong>Sonsuz döngü (Loop)</strong> otomatik açıktır; <strong>“L / R Testi”</strong> ile kulaklık yönünü kontrol edersin ve çözümden sonra <strong>yarım daire sahne</strong> ile <strong>“Tam Miks” / “Solo”</strong> tüm miksi gösterir.</li>\n        <li><strong>Grup Miksinde EQ (Boost &amp; Cut):</strong> Parametrik EQ müdahalelerini doğrudan grup toplamında veya tek bir kanalda duy – <strong>5 ana bant (+Boost)</strong> ile başlayıp <strong>Boost &amp; Cut</strong>, <strong>7 bant</strong> ve <strong>Mikste Tek Kanal</strong> seviyesine uzanır (<strong>Nötr</strong> karşısında canlı A/B anahtarı ve çözümden sonra solo karşılaştırması ile).</li>\n        <li><strong>Ses Seviyesi Dengesi:</strong> Bir enstrümanın seviye sapmalarını <strong>5 veya 7 dB bölgesinde</strong> tahmin et ya da <strong>Seviye 3 ve 4</strong>'te bir veya iki enstrümanı <strong>canlı fader'larla</strong> tam dengeli referans miksine getir (<code>±1,5 dB</code> tolerans).</li>\n        <li><strong>Yankı Derinliği ve Alan:</strong> Miksteki üçüncü boyutu duy – bir enstrümanın alanda ne kadar yakında veya derinde durduğunu (<strong>3 veya 4 derinlik katmanı</strong>) yakala, <strong>oda boyutlarını</strong> (<em>Kuru · Küçük Oda · Plate · Büyük Salon</em>) ayırt et ve <strong>Seviye 4</strong>'te <strong>3 enstrümanı</strong> önden arkaya yerleştir.</li>\n        <li><strong>Kompresyon ve Dinamik:</strong> Ses yüksekliği hilesi olmadan dinamik dinlemeyi çalış (otomatik seviye telafisiyle): <strong>A/B karşılaştırmada</strong> sıkıştırılmış miksi bul, <strong>kompresyon yoğunluğunu</strong>, <strong>attack süresini</strong> (<em>Hızlı / yumuşak</em> vs. <em>Yavaş / keskin</em>) ve <strong>dinamik karakterini</strong> (<em>Punchy · Yumuşak · Pompalayan</em>) ayırt et – çözümden sonra aktarım eğrisi ve canlı Gain-Reduction göstergesiyle.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Kulaklık, İşitme Koruması ve Sınav</h4>\n        <p><strong>Ses Sahnesi ve Panorama</strong> için kapalı veya açık <strong>kulaklık</strong> (ya da dengeli stüdyo monitörleri) önerilir; grup miksi alıştırmaları ayrıca mobil cihazlarda da farkların net duyulacağı biçimde kalibre edilmiştir. Yerleşik -14 dBFS koruma limiter'ı, 2–4 kHz çevresinde eşit gürlük dengelemesi ve yumuşak geçişler kulak yorgunluğunu önler. Hatalı denemelerden sonra <strong>Neden? (yanıtlı)</strong>, canlı <strong>Nötr</strong> karşılaştırması ve ses sahnesinde aranan enstrüman için hafif <strong>odak yükseltmesi</strong> kulağını oturtmana yardımcı olur. Kendini hazır hissettiğinde <strong>Kategori Sınavı</strong>nda kendini dene – <strong>Seviye 5 (EQ ve Denge)</strong> ile <strong>Seviye 6 (Alan ve Dinamik)</strong> stüdyo miksi sınavlarına kadar.</p>\n      </div>\n    "},"modes":{"tagClass":"tag-peach","tag":"Rehber • Diziler & Modlar","title":"Dizi & mod çalışması nasıl işler?","lead":"Soyut ezberi unut: her modu tüm müzikal rengiyle — aynı kök ses üzerinde ya da başka tonlara transpoze edilmiş olarak — isteğe bağlı yaylı kök ses demi eşliğinde dinle.","sections":"\n      <h3>Alıştırmalara genel bakış</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Mod / Gam tanı:</strong> Önce üçlüsüz nötr bir <strong>dayanak beşlisi</strong> çalar, ardından 8 notalık çıkıcı dizi gelir: seviye 1'de 4 temel mod (<code>iyonik, eolyen, doryen, miksolidyen</code>), seviye 2'de <code>Do</code> üzerinde 7 modun tamamı ve seviye 3'te transpoze edilmiş 7 modun tamamı.</li>\n        <li><strong>Karakter sesi &amp; tını:</strong> Dayanak beşlisinin ardından kısa bir dönüş ayırt edici dereceyi öne çıkarır (lidyen <code>♯4</code>, miksolidyen <code>♭7</code>, doryen <code>♮6</code>, frigyen <code>♭2</code> veya <strong>armonik minörün</strong> yeden sesi <code>♮7</code>): seviye 1 majör modlar, seviye 2 minör modlar, seviye 3 çeşitli kök seslerde tümü + armonik minör.</li>\n        <li><strong>Modal kadanslar &amp; akor salınımları:</strong> Karakteristik iki ya da üç akorlu yürüyüşler (doryen <code>i – IV</code>, miksolidyen <code>I – ♭VII</code>, lidyen <code>I – II</code>, frigyen <code>i – ♭II</code>): seviye 1'de <code>Do</code> üzerinde 4 standart döngü, seviye 2'de transpoze edilmiş 6 modal döngünün tamamı. Buradaki akor döngüsü, modun rengini duyulur kılan kısa bir akor dizisidir.</li>\n        <li><strong>Gam ve modları çal:</strong> Gösterilen diziyi kendi klavyende veya ekrandaki klavyede adım adım yukarı doğru çal. Majör ve minörden sonra kilise modları, ardından armonik ve melodik minör ile pentatonik diziler gelir.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Kök ses demi, dayanak beşlisi &amp; karşılaştırma</h4>\n        <p>İlgili değil paralel düşün: her modu <strong>aynı kök ses</strong> üzerinde karşılaştır. <strong>«Kök ses demi: açık/kapalı»</strong> düğmesi modun altına kesintisiz bir yaylı demi ekler; istediğin an <strong>«Dayanak beşlisi»</strong>'ne (veya soldaki karta) dokun ve bir hatadan sonra <strong>Senin seçimin</strong> ve <strong>Aranan</strong> ile iki rengi kıyasla. <strong>Döngü</strong>, <strong>Yalnızca Dinle</strong> ve <strong>Sınav</strong> dahildir.</p>\n      </div>\n    "},"warmup":{"tagClass":"tag-sage","tag":"Rehber • Ses Isıtma","title":"Rehberli ses ısıtma nasıl işler?","lead":"Koro provaları, şan dersleri ve günlük rutinler için tasarlandı: 5 ses grubundan (SATB) birini seç ve nefes küresi, etkileşimli klavye ve anında transpozisyon ile 5 rehberli programdan birini başlat.","sections":"\n      <h3>5 program seçeneği &amp; 4 aşama</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>5 hedefli program:</strong> Vaktine göre <strong>Tam Isınma (5 dk)</strong> (majör ve minör dizilerle 4 aşama, 11 egzersiz), <strong>Hızlı Isınma (~3 dk)</strong>, <strong>Diziler (Majör &amp; Minör)</strong>, <strong>Arpejler &amp; register geçişi</strong> veya <strong>Koro nefesi &amp; entonasyon</strong> programını başlat.</li>\n        <li><strong>Aşama 1 – Nefes &amp; beden:</strong> <code>ffff / ssss</code> üzerinde nefes küresi ve yumuşak itişler (<code>P – T – K</code>) gırtlağı sıkmadan diyafram desteğini uyandırır.</li>\n        <li><strong>Aşama 2 – Rezonans &amp; tını yerleşimi:</strong> Kapalı ağız mırıldanma / dudak trili (<code>Mmm / Brrr</code>) ve inici beşli iç çekişleri (<code>5–4–3–2–1</code>) ses bölgelerini yumuşakça bağlar.</li>\n        <li><strong>Aşama 3 &amp; 4 – Diziler, arpejler &amp; koro:</strong> <strong>Orta koro, soprano, alto, tenor veya bas</strong> aralığına uyarlanmış, yarım tonlarla yükselen <strong>majör ile doğal, armonik ve melodik minör</strong> tam oktav dizileri ve arpejler; ardından ünlü akışı (<code>U → O → A → E → İ</code>) ve üst üste kurulan bir SATB akoru.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Canlı kontroller &amp; klavye</h4>\n        <p>Üstten istediğin an <strong>Ses grubu (SATB)</strong>, <strong>Eşlik sesi</strong> (piyano, piyano + vokal veya vokal) ve <strong>Tempo</strong> ayarını değiştir ya da <strong>aşama haplarıyla</strong> adımlar arasında geç. Alttan <strong>«−1 / +1 yarım ton»</strong> ve <strong>«Tekrarla»</strong> ile ince ayar yap veya <strong>etkileşimli klavyede</strong> doğrudan referans sesler çal.</p>\n      </div>\n    "},"notation":{"tagClass":"tag-sage","tag":"Rehber • Notasyon & Nota Okuma","title":"Nota okuma çalışması nasıl işler?","lead":"Farklı anahtarlarda nota, aralık ve akor oku, bunları kendin yaz ve duyduklarını notaya dök.","sections":"\n      <h3>Nota okuma</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Tek notalar:</strong> <strong>Sol</strong>, <strong>Fa</strong>, <strong>Alto</strong> ve <strong>Tenor</strong> anahtarında, <strong>karışık anahtarda</strong> (uyarıyla her 3 notada bir değişir) veya <strong>çift dizekte</strong> (akoladla birleşik Sol + Fa), soldaki renkli şerit diziyi ilerletmek için klavyede basman gereken notayı işaretler.</li>\n        <li><strong>Akor okuma:</strong> Dizekte üst üste dizilmiş üçlü ve yedili akorlar görünür. Doğru <strong>sembol kartını</strong> (ör. <code>E, Em, E7, Esus4</code>) seç: seviye 1 (Sol anahtarında üçlüler), seviye 2 (Fa anahtarında üçlüler), seviye 3 (her iki anahtarda çevrimler) ve seviye 4 (tüm türler &amp; yedililer).</li>\n        <li><strong>Aralık okuma:</strong> Melodik aralıkta notalar yan yana, armonik aralıkta üst üstedir. İki notayı da say. 3. seviyeden itibaren aralığın niteliğini de belirt. Rastgele ton her sekiz çiftten sonra değişir.</li>\n        <li><strong>Tonlarla deşifre:</strong> Donanımı dizeğin başında verilen cümleleri baştan sona oku.</li>\n        <li><strong>Deşifre söyleme:</strong> İlk notayı duyar ve kendi temponda söylersin. Mikrofon ses yüksekliklerini kontrol eder.</li>\n        <li><strong>Hatalar &amp; Atla:</strong> Yanlış tuş veya kart yanlış olarak işaretlenir ve konumu, anahtarı ya da çevrimi sakince kontrol edebilmen için akışı duraklatır. Cevabı görüp devam etmek için <strong>Atla</strong>'ya dokun.</li>\n      </ul>\n\n      <h3>Kendin yazmak</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Aralık kurma:</strong> İkinci notayı dizeğe yerleştir, değiştirici işaretini seç ve kontrol et.</li>\n        <li><strong>Akor kurma:</strong> Eksik sesleri basın üzerine dar konumda ekle. Bir notayı değiştirmek için onu altta seç.</li>\n        <li><strong>Gam kurma:</strong> Sekiz nota zaten yazılı. Eksik diyez ve bemolleri ekle, kontrol etmeden önce gamını dinle.</li>\n      </ul>\n\n      <h3>Dikteler</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Melodi boşlukları:</strong> Melodinin tamamını dinle, bir boşluk seç ve ses yüksekliğini dizeğe yerleştir. Ritim verilmiştir.</li>\n        <li><strong>Ritim yazımı:</strong> Her ölçüyü ritim çizgisine serbestçe yaz: nota değerleri, suslar, noktalar, bağlar ve üçlemeler.</li>\n        <li><strong>Melodi diktesi (serbest):</strong> Nota değerini seç ve ses yüksekliğini dizeğe yerleştir. Burada hem ritmi hem notaları kendin yazarsın.</li>\n        <li><strong>İki sesli dikte:</strong> İki ses birlikte duyulur. Başta birini, sonra ikisini de yazarsın.</li>\n      </ul>\n\n      <h3>Müzik teorisi ve tablatür</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Tonu bul:</strong> Tonu donanımdan oku. Aynı donanım majör veya minör olabilir.</li>\n        <li><strong>Diziyi bul:</strong> Türü yarım sesler ele verir.</li>\n        <li><strong>Ölçüyü oku:</strong> Her ayraç bir vuruşu gösterir. 2/2 (alla breve) iki ikilik, 4/4 ise dört dörtlük vuruştan oluşur.</li>\n        <li><strong>Semboller ve çalım yönergeleri:</strong> Dinamikler, tempo, artikülasyon, süslemeler ve <strong>Segno</strong> ile <strong>Coda</strong> gibi akış işaretleri. Bakmak için Bilgi bölümünde ses örnekli <strong>İfade işaretleri ve semboller</strong> sayfasını aç.</li>\n        <li><strong>Tablatür:</strong> Gitar ve bas için sayıları ve akorları oku, parmakları yerleştir ve cümleleri kulaktan yaz. Tablatürün kendi rehberleri vardır.</li>\n      </ul>\n\n      <h3>Seviyeler &amp; donanımlar</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Tek notalar:</strong> Seviye 1 (5 çizgi &amp; 4 aralık), seviye 2 (<code>±2 ek çizgi</code>), seviye 3 (<code>±3 ek çizgi</code>) ve seviye 4 diyez/bemollerle (<code>♯</code>/<code>♭</code>) ya da donanım aktifken <strong>natürel (<code>♮</code>)</strong> işaretleriyle, uluslararası veya Almanca gösterimde.</li>\n        <li><strong>Donanımlar (1–6 ♯/♭):</strong> Notasyon sayfasından veya alıştırma sırasında <strong>Ton</strong> seçeneğinden belirli bir tonu ya da dönüşümlü bir grubu (kolay, orta, tümü) seç.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Ses kontrolleri, yalnızca dinleme &amp; sınav</h4>\n        <p>Yanıtların üstündeki <strong>Nota sesi: açık/kapalı</strong> sessiz deşifre için sesi tamamen kapatır. Altta <strong>▶ Notayı dinle</strong> / <strong>▶ Akoru dinle</strong> serbest çalışmada isteğe bağlı referans sunar; <strong>Kategori Sınavı</strong>'nda ise çözümü ele vermemek için düğme <strong>▶ Referans</strong>'a (<code>Sol4</code> / <code>Fa3</code> / <code>Do4</code>) dönüşür. Sağda <strong>Yalnızca Dinle</strong> seçilen <strong>Tempo</strong>'ya göre (<em>çok yavaş</em>tan <em>çok hızlı</em>ya) otomatik ilerler.</p>\n      </div>\n    "},"tablature":{"tagClass":"tag-sage","tag":"Rehber • Tablatür","title":"“Tab okuma” nasıl işler?","lead":"Tab, parmaklarını nereye koyacağını gösterir. Burada teli ve notayı söylemeyi öğrenirsin.","sections":"\n      <h3>Bir tur nasıl ilerler?</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. İlk sayıya bak:</strong> Soru her zaman ilk, belirgin sayıyla ilgilidir. Arkasındaki soluk sayılar sonra gelir.</li>\n        <li><strong>2. Cevapla:</strong> 1. seviyede tele, 2. seviyeden itibaren klavyedeki notaya dokunursun. Oktav önemli değildir.</li>\n        <li><strong>3. Dinle:</strong> Doğru cevaptan sonra nota çalar ve sıra ilerler. <strong>Sesi dinle</strong> ile notayı önceden duyabilirsin.</li>\n        <li><strong>4. Hatalar:</strong> Sahne, cevaba nasıl sayacağını gösterir. Aynı yer daha sonra yeniden gelir.</li>\n      </ul>\n\n      <h3>Dört seviye</h3>\n      <ul class=\"article-steps-list\">\n        <li data-tab-instrument=\"guitar\"><strong>Seviye 1, çizgiler ve teller:</strong> Üstte tiz e teli, altta pes E teli vardır. 1. tel en tizidir.</li>\n        <li data-tab-instrument=\"bass\"><strong>Seviye 1, çizgiler ve teller:</strong> Üstte tiz G teli, altta pes E teli vardır. 1. tel en tizidir.</li>\n        <li><strong>Seviye 2, 3. perdeye kadar notalar:</strong> Boş telden yukarı say, her perde bir yarım tondur.</li>\n        <li><strong>Seviye 3, ♯ ve ♭ ile birinci pozisyon:</strong> Artık 4. perdeye kadar tüm notalar eklenir.</li>\n        <li data-tab-instrument=\"guitar\"><strong>Seviye 4, 5–12. perdeler:</strong> 5. perde bir sonraki daha tiz boş tel gibi tınlar, G telinde ise 4. perde. 12. perdede telin adı yeniden gelir.</li>\n        <li data-tab-instrument=\"bass\"><strong>Seviye 4, 5–12. perdeler:</strong> 5. perde bir sonraki daha tiz boş tel gibi tınlar. 12. perdede telin adı yeniden gelir.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Sessiz çalışmak</h4>\n        <p>Cevapların üstündeki <strong>Nota sesi: Açık/Kapalı</strong> ile cevaptan sonraki sesi kapatırsın. <strong>Sadece Dinle</strong> sayıları sırayla çalar ve cevabı söyler.</p>\n      </div>\n    "},"tablature-ear":{"tagClass":"tag-sage","tag":"Rehber • Tablatür","title":"“Kulaktan tab” nasıl işler?","lead":"Kısa bir cümle duyar ve hangi tabın ona uyduğunu bulursun. Böylece internetteki tablarda da yanlış bir sayıyı fark edersin.","sections":"\n      <h3>Bir tur nasıl ilerler?</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Dinle:</strong> <strong>Çal</strong> düğmesine dokun. Üç tab da aynı yerde başlar. <strong>Başlangıç sesi</strong> yalnızca ilk sesi, <strong>Cümle</strong> ise her şeyi yeniden çalar.</li>\n        <li><strong>2. Karşılaştır:</strong> Tabların farklı olduğu yerleri bul ve tam orada dikkatle dinle.</li>\n        <li><strong>3. Cevapla:</strong> Uyan taba dokun. Ardından cümle bir kez daha çalar ve işaret onunla birlikte ilerler. Bir dokunuşla hemen devam edersin.</li>\n        <li><strong>4. Hatalar:</strong> Farklı olan sayı çerçevelenir. <strong>Seçimin</strong> ve <strong>Aranan</strong> ile ikisini karşılaştırarak dinlersin. Aynı cümle daha sonra yeniden gelir.</li>\n      </ul>\n\n      <h3>Dört seviye</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Seviye 1, yukarı mı, aşağı mı:</strong> Üç veya dört ses. Önemli olan, melodinin nerede yükselip nerede alçaldığıdır.</li>\n        <li><strong>Seviye 2, tam doğru perde:</strong> Beş ses. Bir sayı bir veya iki perde kaymıştır ya da iki sesin yeri değişmiştir.</li>\n        <li><strong>Seviye 3, ritimli riffler:</strong> Dört hafif vuruştan sonra bir ölçü. Saplar ve kirişler hangi seslerin kısa olduğunu gösterir.</li>\n        <li><strong>Seviye 4, hatayı bulma:</strong> Artık tek bir tab var ve içindeki bir sayı yanlış. Farklı duyulan sesi bul. İlk ses her zaman doğrudur. Bir hatadan sonra <strong>Yazılan</strong> ile <strong>Çalınan</strong> seçeneklerini karşılaştırırsın.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Çok mu hızlı?</h4>\n        <p>Tempoyu düşür. Mırıldanmak yardımcı olur: Bir sesi söylersen, sonrakinin daha tiz mi daha pes mi olduğunu kolayca fark edersin.</p>\n      </div>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>Pes sesleri iyi duymak</h4>\n        <p>En iyisi kulaklık tak. Telefon hoparlörü pes bas seslerini yalnızca kısık verir.</p>\n      </div>\n    "},"tablature-symbols":{"tagClass":"tag-lilac","tag":"Rehber • Tablatür","title":"“Çalış İşaretleri” nasıl işler?","lead":"Sayılar nereye basacağını söyler. İşaretler sesin nasıl çalınacağını söyler. Burada iki biçimi de öğrenirsin: basılı olanı ve internet tablarındaki yazımı.","sections":"\n      <h3>Bir tur nasıl ilerler?</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Oku:</strong> Bazen bir işaret görür ve anlamını ararsın, bazen de tam tersi olur. <strong>İpucu</strong> sana yardımcı olur.</li>\n        <li><strong>2. Cevapla:</strong> Ardından işaretin adı sahnede görünür ve nasıl duyulduğunu işitirsin. Daha önce ikisi de cevabı ele verirdi.</li>\n        <li><strong>3. Hatalar:</strong> Seçiminin hangi işarete ait olduğunu öğrenirsin ve yeniden deneyebilirsin. İkisi de daha sonra yeniden gelir.</li>\n      </ul>\n\n      <h3>Seviye 1: Temel işaretler</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Boş tel</strong> <code>0</code>: Teli, üzerine basmadan çalarsın.</li>\n        <li><strong>Susturulmuş ses</strong> <code>x</code>: Saptaki el tele yalnızca dokunur. Net bir ses değil, tık sesi duyulur.</li>\n        <li><strong>Üst üste sayılar:</strong> Bütün sesler aynı anda çalınır.</li>\n        <li><strong>Hammer-on</strong> <code>5h7</code>: Yalnızca ilk sesi çalarsın. İkincisi için saptaki elin bir parmağı tele vurur.</li>\n        <li><strong>Pull-off</strong> <code>7p5</code>: Parmağını çekip kaldırırsın ve daha pes ses tınlar.</li>\n        <li><strong>Slide</strong> <code>5/7</code> ve <code>7&#92;5</code>: Parmak tel üzerinde sonraki sayıya kayar, yukarı ya da aşağı.</li>\n        <li><strong>Bend</strong> <code>7b8</code>: Ses tizleşene kadar teli yana doğru itersin.</li>\n        <li><strong>Vibrato</strong> <code>7~</code>: Basan parmak teli hafifçe oynatır, ses dalgalanır.</li>\n      </ul>\n\n      <h3>Seviye 2: Diğer işaretler</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Yarım ses bend</strong> <code>7b8</code>: Okun üstünde ½ yazar. Yarım ses yukarı itersin, yani bir perde kadar.</li>\n        <li><strong>Tam ses bend</strong> <code>7b9</code>: Okun üstünde “full” yazar. Tam ses yukarı itersin, yani iki perde kadar.</li>\n        <li><strong>Bend ve release</strong> <code>7b9r7</code>: Teli iter ve yeniden geri bırakırsın.</li>\n        <li><strong>Palm mute</strong> <code>PM---</code>: Elinin kenarı köprünün yanında tellere hafifçe dayanır. Ses kısa ve boğuk çıkar. Kesik çizgi ne kadar sürdüğünü gösterir.</li>\n        <li><strong>Let ring</strong> <code>let ring---</code>: Sesler tınlamaya devam eder ve üst üste biner.</li>\n        <li><strong>Doğal flajöle</strong> <code>&lt;12&gt;</code>: Tele tam perde telinin üstünde dokunur, aşağı bastırmazsın. Ses çan gibi parlak çıkar.</li>\n        <li><strong>Tapping</strong> <code>12t</code>: Vuran elin bir parmağı perdeye vurur.</li>\n        <li><strong>Tril</strong> <code>5tr7</code>: İki ses arasında hızla gidip gelirsin.</li>\n        <li><strong>Aşağı vuruş</strong> <code>d</code>: Tele aşağı, yere doğru vurursun. Basılı işaret köşelidir ve altı açıktır.</li>\n        <li><strong>Yukarı vuruş</strong> <code>u</code>: Tele yukarı doğru vurursun. Basılı işaret V harfine benzer.</li>\n        <li><strong>Parantez içinde sayı</strong> <code>(5)</code>: Ses yalnızca tınlamaya devam eder ya da onu hafif çalarsın. Hangisinin geçerli olduğunu işaret açıklaması söyler.</li>\n      </ul>\n\n      <h3>Seviye 3: Kulaktan</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Dinle:</strong> Tüm seçenekler aynı perdede başlar. Dikkatle dinle ve uygun işareti seç.</li>\n        <li><strong>Çıkarken:</strong> Hammer-on’da ikinci ses yeni bir vuruş olmadan yukarı sıçrar. Slide’da perde perde kayar. Bend’de kesintisiz yükselir.</li>\n        <li><strong>İnerken:</strong> İkinci bir vuruş duyuyor musun? O zaman iki ses için de tele ayrı ayrı vuruluyor. Pull-off’ta ses doğrudan aşağı sıçrar. Slide’da aradaki perdenin sesini kısa süre duyarsın.</li>\n        <li><strong>Tek ses:</strong> Sabit mi kalıyor, dalgalanıyor mu, yoksa bir ya da iki perde yükseliyor mu?</li>\n        <li><strong>Karşılaştır:</strong> Bir hatadan sonra <strong>Seçimin</strong> ve <strong>Aranan</strong> iki sesi de çalar.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Kesin bir kural yok</h4>\n        <p>Tablar tek tip değildir. Aynı işaret farklı görünebilir ya da başka bir anlama gelebilir. Çoğu zaman başta ya da sonda bir işaret açıklaması bulunur ve geçerli olan odur.</p>\n      </div>\n    "},"tablature-chords":{"tagClass":"tag-lilac","tag":"Rehber • Tablatür","title":"“Tabda akorlar” nasıl işler?","lead":"Tabda bir akor, sayılardan oluşan bir şekildir. Burada her sayıyı tek tek okumak yerine bu şekli bir bakışta tanımayı öğrenirsin.","sections":"\n      <h3>Bir tur nasıl ilerler?</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Bak:</strong> Üst üste duran sayıları birlikte, yan yana duranları sırayla çalarsın. Sayısı olmayan çizgide tel ses vermez.</li>\n        <li><strong>2. İstersen dinle:</strong> <strong>Akoru dinle</strong> akoru çalar. Böylece majör mü minör mü olduğunu da duyarsın.</li>\n        <li><strong>3. Yanıtla:</strong> Uyan ada dokun. Ardından sahne akorun seslerini gösterir.</li>\n        <li><strong>4. Hatalar:</strong> Sahne, seçtiğin akoru neyinden tanıyacağını söyler. <strong>Seçimin</strong> ve <strong>Aranan</strong> ile ikisini dinleyip karşılaştırırsın.</li>\n      </ul>\n\n      <h3>Dört seviye</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Seviye 1, açık akorlar:</strong> Boş telli sekiz akor, önce birlikte, sonra ses ses.</li>\n        <li><strong>Seviye 2, yedili akorlar:</strong> Yedilisi olan sekiz açık akor. Yedili, tınıya gerilim katar.</li>\n        <li><strong>Seviye 3, kırık akorlar:</strong> Seviye 1 ve 2’deki akorlar arpej olarak. Sayıları zihninde yeniden tek bir akorda birleştir.</li>\n        <li><strong>Seviye 4, bare ve power akorlar:</strong> Bu şekilleri kaydırabilirsin, adı da onlarla birlikte değişir. Power akorda yalnızca kök ses ve beşli vardır, bu yüzden ne majör ne minördür.</li>\n      </ul>\n\n      <h3>Nelere dikkat etmelisin?</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>En alttaki sayı:</strong> Bu alıştırmadaki bütün akorlarda en pes ses kök sestir.</li>\n        <li><strong>Aynı sayılar, farklı teller:</strong> E ile Am neredeyse aynı şekle sahiptir. Am’de şekil bir çizgi yukarıdadır.</li>\n        <li><strong>Majör mü minör mü:</strong> Fark tek bir sayıdır, bir perde kadar.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Bir akor, birçok basış</h4>\n        <p>Her akor birden fazla yerde çalınabilir. 1–3. seviyelerde hep aynı basışı görürsün, 4. seviyede bazı akorlar iki yerde çıkar. Daha fazlasını “Araçlar” altındaki gitar klavyesinde bulursun.</p>\n      </div>\n    "},"tablature-place":{"tagClass":"tag-lilac","tag":"Rehber • Tablatür","title":"“Parmak yerleştirme” nasıl işler?","lead":"Burada yerleştiren sensin: Bir ses ya da akor okur, klavyede tele ve perdeye dokunursun.","sections":"\n      <h3>Bir tur nasıl ilerler?</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Oku:</strong> Sahne bir ses ya da akor söyler. Klavye tabdaki gibi durur, tiz tel üsttedir.</li>\n        <li><strong>2. Yerleştir:</strong> Bir tele ve perdeye dokun. Her nota ses verir. Akorlarda ikinci dokunuş notayı <strong>X</strong> yapar: Bu teli çalmazsın. Üçüncü dokunuş yeri yeniden boşaltır. Aynı telde başka bir perde parmağı kaydırır.</li>\n        <li><strong>3. Kontrol et:</strong> Tek sesler hemen sayılır. Akorlarda basışın hazır olunca <strong>Kontrol et</strong> düğmesine dokun.</li>\n        <li><strong>4. Hatalar:</strong> Yalnızca uymayan işaretlenir. <strong>Aranan</strong> ile akorun nasıl duyulması gerektiğini dinlersin. <strong>İleri</strong> sana çözümü gösterir.</li>\n      </ul>\n\n      <h3>Beş seviye</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Seviye 1, tek ses:</strong> 4. perdeye kadar doğal notalar. Doğru tek yer yeter, ardından halkalar diğerlerini gösterir.</li>\n        <li><strong>Seviye 2, tüm yerler:</strong> On iki notanın hepsi, bölümler hâlinde 12. perdeye kadar. Burada sesin bulunduğu her yeri ararsın.</li>\n        <li><strong>Seviye 3, açık akorlar:</strong> Boş telli sekiz akor.</li>\n        <li><strong>Seviye 4, yedili akorlar:</strong> Yedilisi olan sekiz açık akor.</li>\n        <li><strong>Seviye 5, bare ve power akorlar:</strong> 9. perdeye kadar kaydırılabilen şekiller, boş tel olmadan.</li>\n      </ul>\n      <p>Seviye 1 ve 2 bas için de vardır, akor seviyeleri yalnızca gitar içindir.</p>\n\n      <h3>Bir basış ne zaman geçerlidir?</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Yalnızca akor sesleri:</strong> Yabancı ses yoktur ve hiçbiri eksik değildir. Yedili akorlarda beşli eksik olabilir, alışılmış C7’deki gibi.</li>\n        <li><strong>Kök ses altta:</strong> En pes ses kök sestir.</li>\n        <li><strong>Çalınabilir:</strong> Dört parmak yeter. En bilinen basış olması gerekmez ve çoğu zaman üç tel yeter.</li>\n        <li><strong>Sessiz teller:</strong> X’li tel ile dokunulmayan tel aynı sayılır, ikisi de ses vermez. X düşünmene yardım eder ama zorunlu değildir. Ses veren boş telde 0 yazar.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\">\n        <h4>Bilgisayar klavyesiyle</h4>\n        <p>Ok tuşları seni gitar klavyesinde gezdirir, Enter veya boşluk tuşu seçili yere dokunur, Delete teli boşaltır. Klavye kısayolları açıksa bir rakam, o perdeyi doğrudan geçerli tele yerleştirir.</p>\n      </div>\n    "},"tablature-dictation":{"tagClass":"tag-lilac","tag":"Rehber • Tablatür","title":"“Tab diktesi” nasıl işler?","lead":"Kısa bir cümle duyar ve onu ses ses tab olarak yazarsın. Böylece şarkıları kulaktan çıkarmak için gereken beceriyi çalışırsın.","sections":"\n      <h3>Bir tur nasıl ilerler?</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>1. Dinle:</strong> Cümle hemen çalar. <strong>Cümleyi dinle</strong> ile onu istediğin kadar duyarsın. Bir işaret tab üzerinde ilerler ve o anda hangi sesin çaldığını gösterir.</li>\n        <li><strong>2. Yaz:</strong> Klavyede bir tele ve perdeye dokun. Ses duyulur, sayısı tabdaki işaretli yere yazılır ve sıra bir sonraki yere geçer.</li>\n        <li><strong>3. Karşılaştır:</strong> <strong>Benim tabım</strong> şimdiye kadar yazdıklarını çalar. Tabda bir yere dokunarak onu dinler ve değiştirirsin. Silme tuşu bir sesi kaldırır.</li>\n        <li><strong>4. Kontrol et:</strong> <strong>Kontrol et</strong> düğmesine dokunana kadar hiçbir şey sayılmaz. Doğru sesler onay işareti alır ve yerinde kalır. İlk yanlış sesin fazla tiz mi, fazla pes mi olduğunu öğrenirsin.</li>\n      </ul>\n      <p><strong>İleri</strong> alıştırmayı çözer ve tabın tamamını gösterir.</p>\n\n      <h3>Dört seviye</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Seviye 1, kısa cümle:</strong> Üç veya dört ses. İlki verilmiştir.</li>\n        <li><strong>Seviye 2, beş ses:</strong> Küçük melodiler. İlk ses verilmiştir.</li>\n        <li><strong>Seviye 3, riffler:</strong> Bir ölçü. Ritim çizgilerin altında yazılıdır, sesleri sen bulursun. Dört hafif vuruş girişi sayar.</li>\n        <li><strong>Seviye 4, başlangıç sesi yok:</strong> İlk sesini de kendin bulduğun melodiler ve riffler.</li>\n      </ul>\n\n      <h3>Bir ses ne zaman sayılır?</h3>\n      <ul class=\"article-steps-list\">\n        <li><strong>Tını belirler:</strong> Birçok ses birkaç telde bulunur. Tam olarak aynı yükseklikte duyulan her yer doğrudur.</li>\n        <li><strong>Bölüm yardımcı olur:</strong> Cümlenin bütün sesleri gördüğün beş perdededir.</li>\n        <li><strong>İlk deneme sayılır:</strong> Sonrasında rahatça düzeltebilirsin.</li>\n      </ul>\n\n      <div class=\"article-highlight-box\" data-tab-instrument=\"bass\">\n        <h4>Bas için</h4>\n        <p>En iyisi kulaklık tak. Telefon hoparlörü pes bas seslerini yalnızca kısık verir.</p>\n      </div>\n\n      <div class=\"article-highlight-box\">\n        <h4>Bilgisayar klavyesiyle</h4>\n        <p>Ok tuşları seni gitar klavyesinde gezdirir, Enter veya boşluk tuşu sesi yazar, Delete siler. Klavye kısayolları açıksa bir rakam, o perdeyi doğrudan geçerli tele yazar.</p>\n      </div>\n    "}};
const RHYTHM_INSTRUMENTS_DATA_TR = [{"category":"drumset","icon":"inst-kick","tag":"Bateri • Pes temel","tagClass":"tag-peach","name":"Bas davul / kick","role":"Peslerde ağırlık ve darbe (~50–120 Hz)","earTip":"Güçlü vuruşlarda göğüste hissedilen derin, kuru darbe — bas gitarla birlikte parçanın temelini kurar.","desc":"Baterinin pedalla ayakla çalınan en büyük davulu. Ağır vuruşları (çoğunlukla 1 ve 3, ya da elektronik müzikte dört vuruşun hepsini) sabitler ve bas gitarla kenetlenir.","rhythmKey":"inst-kick","btnLabel":"Bas davulu dinle"},{"category":"drumset","icon":"inst-snare","tag":"Bateri • Backbeat vuruşu","tagClass":"tag-peach","name":"Trampet (snare)","role":"2 ve 4. vuruşlarda keskin vurgu","earTip":"Frekans alanının tam ortasında kısa, kamçı gibi tel patlaması — neredeyse her pop ve rock ritmine omurga verir.","desc":"Alt derinin altına gerili metal teller her vuruşta titreşerek pop/rock'ın keskin tokadını, ince hayalet notaları (ghost notes) ve sıkı trilleri üretir.","rhythmKey":"inst-snare","btnLabel":"Trampet ve trili dinle"},{"category":"drumset","icon":"inst-cymbals","tag":"Bateri • Alt bölümler","tagClass":"tag-peach","name":"Hi-hat & ziller (ride / crash)","role":"Akış hassasiyeti ve form vurguları","earTip":"Ses alanının en üstünde gümüşi, parlak tıslama — kapalıyken kısa ve net, açıkken genişçe hışırdar.","desc":"Pedalla kontrol edilen iki zil (hi-hat) sekizlikleri veya onaltılıkları akıcıca böler. Büyük ride zili caz swing'ini taşır; crash zilleri ise nakarat girişlerini vurgular.","rhythmKey":"inst-hat","btnLabel":"Hi-hat alt bölümünü dinle"},{"category":"drumset","icon":"inst-toms","tag":"Bateri • Melodik geçişler","tagClass":"tag-peach","name":"Tomlar (üst tomlar & floor tom)","role":"Geçişler, fill'ler ve inişler","earTip":"Tel hışırtısı olmadan tizden pese basamak basamak inen yuvarlak, tok davul vuruşları.","desc":"Altında metal tel bulunmayan akortlu davullar. Tizden pese sıralanarak nakaratın gelişini haber veren geçişleri oluştururlar.","rhythmKey":"inst-toms","btnLabel":"Tom geçişini dinle"},{"category":"world","icon":"inst-cajon","tag":"El perküsyonu • Çok yönlü","tagClass":"tag-lilac","name":"Cajón (Peru kahonu)","role":"Taşınabilir akustik mini bateri","earTip":"Ortadaki sıcak, ahşap bas vuruşu ile üst kenardaki kuru trampet şaklamasının karşılıklı değişimi.","desc":"Peru kökenli, üzerine oturularak çalınan bu ahşap kutu ortasında derin bir bas, üst kenarının içindeki gergin teller sayesinde ise trampet tınısı verir.","rhythmKey":"inst-cajon","btnLabel":"Cajón groove'unu dinle"},{"category":"world","icon":"inst-congas","tag":"El perküsyonu • Latin & pop","tagClass":"tag-lilac","name":"Konga & bongo","role":"Şarkısal groove'lar ve kıvrak süslemeler","earTip":"Avuç içinden gelen sıcak, net seçilebilen perde çiftleri — metalik değil, yuvarlanan ve organik bir tını.","desc":"Çiftler halinde çalınan Afro-Küba davulları. Kongalar sıcak ve şarkısal tumbao kalıpları örerken, küçük bongolar keskin vuruşlarıyla üstte parlar.","rhythmKey":"inst-conga","btnLabel":"Konga tumbao'sunu dinle"},{"category":"world","icon":"inst-timpani","tag":"Eller & senfoni orkestrası","tagClass":"tag-lilac","name":"Djembe, darbuka & orkestra timpanisi","role":"Fısıltıdan gök gürültüsüne dinamik","earTip":"Dolgun bir bas gümbürtüsünün yanında kamçı gibi keskin tizler; timpanide üstelik belirgin bir müzik perdesi duyarsın.","desc":"Batı Afrika djembe'si ve darbuka gibi kadeh davullar dolgun basları keskin slap vuruşlarıyla birleştirir. Senfoni orkestrasında pedalla akortlanan timpaniler gök gürültüsüne kesin bir perde kazandırır.","rhythmKey":"inst-djembe-timpani","btnLabel":"Djembe & timpaniyi dinle"},{"category":"world","icon":"inst-mallet","tag":"Çubuklu vurmalılar • Melodik perküsyon","tagClass":"tag-lilac","name":"Marimba, ksilofon, vibrafon & glockenspiel","role":"Eksiksiz melodi ve akorlarla ritim","earTip":"Marimba sıcak, ahşap ve kısa tınlar; vibrafon ise motorlu tremolosuyla yumuşak ve metalik bir parıltı yayar.","desc":"Piyano klavyesi gibi dizilmiş ahşap veya metal plakalar; çoğunun altında rezonans boruları bulunur (glockenspiel’de yoktur). <strong>Marimba</strong> (pes, sıcak) ve <strong>ksilofon</strong> (parlak, kuru) sert ağaçtan; <strong>vibrafon</strong> (uzatma pedallı ve motor tremololu, cazın gözdesi) ve <strong>glockenspiel</strong> ise metalden yapılır.","demos":[{"label":"Marimba (ahşap arpej)","style":"marimba","notes":"C4,E4,G4,B4,C5,G4,E4,C4","dur":0.55,"step":155,"articulation":"arpeggio"},{"label":"Vibrafon (caz parıltısı)","style":"vibraphone","notes":"F4,A4,C5,E5,G5","dur":1.55,"step":170,"articulation":"arpeggio"}]},{"category":"small","icon":"inst-claves","tag":"Zaman referansı • Ahşap","tagClass":"tag-sage","name":"Klaves & woodblock","role":"Cerrahi hassasiyette ritmik pusula","earTip":"Yankısız, son derece kuru ve tiz ahşap tıklaması — en gür üflemeli grubunun içinden bile sıyrılır.","desc":"Birbirine vurulan iki sert ağaç çubuk. Bir avuca sığsalar da keskin atakları koca bir big band'i yarar ve salsa ile Latin müziğindeki 3–2 son clave'inin omurgasını kurar.","rhythmKey":"inst-clave","btnLabel":"3–2 son clave'ini dinle"},{"category":"small","icon":"inst-shaker","tag":"Küçük perküsyon • Hareket","tagClass":"tag-sage","name":"Shaker, marakas & tef","role":"İleri itiş ve ferah doku","earTip":"Tiz frekanslarda düzenli, ince taneli bir hışırtı — nabzı zahmetsizce hareket halinde tutar.","desc":"İçi tanecik dolu shaker'lar bas davulla trampeti birbirine bağlayan kesintisiz bir onaltılık akışı örer ve yavaş tempolara bile anında hareket katar.","rhythmKey":"inst-shaker","btnLabel":"Shaker dokusunu dinle"},{"category":"small","icon":"inst-cowbell","tag":"Küçük perküsyon • Metal","tagClass":"tag-sage","name":"Cowbell (çan), agogô & üçgen","role":"Keskin ara vuruşlar ve parlak vurgular","earTip":"Karakteristik tınılı, parlak ve hafif boğuk metal vuruşu — miks içinde hemen seçilir.","desc":"Funk, disko ve Afro-Latin müziğinde çok sevilen delici metalik sesler — örneğin iki perdeli agogô çanlarının karşılıklı konuşması.","rhythmKey":"inst-cowbell","btnLabel":"Cowbell riff'ini dinle"},{"category":"small","icon":"inst-rhythm-section","tag":"Asla hafife alma!","tagClass":"tag-sage","name":"Bas gitar, kontrbas & ritim gitar","role":"Ritim ile armoni arasındaki köprü","earTip":"Pes bas notaları tam bas davulun üzerine kilitlenir; 2 ve 4'teki kısa gitar akorları ise ikinci bir trampet gibi çalışır.","desc":"Groove yalnızca davulcuya bağlı değildir! Bas davul ve bas gitar ritim bölümünün motorunu oluştururken, susturmalı gitar veya Clavinet vuruşları gerçek bir melodik perküsyon gibi çalışır.","ensembleKey":"ens-rhythm-section","btnLabel":"Ritim bölümünü birlikte dinle"}];
const INSTRUMENT_MODULES_DATA_TR = {"strings":{"title":"Yaylılar","subtitle":"Yay fiziği, orkestra yaylıları ailesi, ses aralıkları ve çalma teknikleri","intro":{"tag":"Fizik & lutiyelik","tagClass":"tag-peach","chip":"Helmholtz «tut-bırak» hareketi","heading":"Yay telleri nasıl şarkı söyler hale getirir?","body":"<em>Reçine</em> sürülmüş at kılları, saniyede yüzlerce kez keskin bir tutunma ve kayma döngüsüyle teli yakalayıp bırakır. Akçaağaçtan yontulmuş bir <em>köprü</em> bu titreşimleri içi boş ladin ses tahtasına iletir; içeride can direği ve bas balkonu bu yapıyı destekler. Perdesiz oldukları için yaylılar her notayı özgürce ve saf entonasyonla çalabilir."},"items":[{"name":"Keman","tag":"Yaylıların sopranosu","tagClass":"tag-peach","range":"Sol3 – La7 (G3 – A7)","tuning":"Beşlilerle akortlu: Sol3 – Re4 – La4 – Mi5","role":"Ana melodi, parlaklık ve kıvrak virtüözite","earTip":"En tiz yaylı bölgesinde parlak, şarkısal ve kıvrak; hızlı pasajlar tüy gibi hafif tepki verir.","desc":"Ailenin en tiz ve en çevik üyesi. Orkestrada kemanlar I. kemanlar (çoğunlukla tiz bölgede uçan) ve II. kemanlar (iç sesler ve armoni) olarak ikiye ayrılır. Kısa ve hafif telleri en hızlı pasajlara anında yanıt verir.","demos":[{"label":"Yaylı keman (legato)","style":"violin","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":310,"articulation":"legato"},{"label":"Parmakla çekilen keman (pizzicato)","style":"pizzicato","notes":"G4,B4,D5,G5,D5,B4","dur":0.45,"step":210}]},{"name":"Viyola","tag":"Yaylıların altosu","tagClass":"tag-sage","range":"Do3 – Mi6 (C3 – E6)","tuning":"Beşlilerle akortlu: Do3 – Sol3 – Re4 – La4","role":"İç armonik sıcaklık ve buğulu karşı ezgiler","earTip":"Kemana göre daha yumuşak, kadifemsi ve hafif buğulu-melankolik — ortadaki sıcak bağlayıcı ses.","desc":"Kemandan bir beşli pesten akortlanır ve geleneksel olarak <em>alto anahtarında (3. çizgi Do)</em> yazılır. Gövdesi pes ses aralığı için fiziğin gerektirdiğinden biraz daha küçüktür: viyolaya koyu, kadifemsi ve derinden duygusal tınısını veren de tam budur.","demos":[{"label":"Viyola (kadifemsi legato)","style":"viola","notes":"C3,E3,G3,A3,G3,D4","dur":1,"step":350,"articulation":"legato"}]},{"name":"Viyolonsel (Çello)","tag":"Tenor & bariton","tagClass":"tag-lilac","range":"Do2 – La5 (C2 – A5)","tuning":"Beşlilerle akortlu: Do2 – Sol2 – Re3 – La3","role":"Derin temel ve büyük lirik melodiler","earTip":"İnsan sesine şaşırtıcı derecede yakın — peste tok ve gür, tizde sıcak ve tutkulu.","desc":"Viyoladan tam bir oktav pes ve insan sesine olağanüstü yakındır. Pes telleri sıcak bir temel sunarken, La teli baritondan tenora uzanan yoğun sololar söyler.","demos":[{"label":"Çello kantileni (legato)","style":"cello","notes":"C2,G2,E3,D3,C3,G3","dur":1.05,"step":370,"articulation":"legato"}]},{"name":"Kontrbas","tag":"Sub-pes temel","tagClass":"tag-peach","range":"Mi1 (uzatmayla Do1) – Sol4","tuning":"Dörtlülerle akortlu: Mi1 – La1 – Re2 – Sol2","role":"Orkestra bası ve caz yürüyen bas (walking bass)","earTip":"Yayla derin ve topraksı bir uğultu; cazdaki pizzicato walking bass'ta ise yuvarlak, ahşap bir nabız.","desc":"Sol el mesafelerini rahat tutmak için beşli yerine <em>dörtlü</em> aralıklarla akortlanır ve yazıldığından <strong>bir oktav pes</strong> tınlar. Yayla görkemli bir derinlik sunar; pizzicato ile caz ve swing'i ileri iter.","demos":[{"label":"Yaylı kontrbas (orkestral)","style":"contrabass","notes":"E1,A1,D2,G2","dur":1.05,"step":420,"articulation":"legato"},{"label":"Caz walking bass (pizzicato)","style":"pizzicato","notes":"C2,E2,G2,A2,Bb2,A2,G2,E2","dur":0.42,"step":270}]},{"name":"Viola da gamba, Hardanger kemanı & elektro keman","tag":"Tarihsel, folk & elektrikli","tagClass":"tag-sage","range":"La1 – La7 (modele göre)","tuning":"Gamba: perdeli 6–7 tel • Elektro: kemanla aynı","role":"Erken dönem müziği, İskandinav halk geleneği ve sahne rock/pop","earTip":"Gamba gümüşi, samimi ve narindir; Hardanger'in rezonans telleri parıltılı bir yankı bulutu yaratır; elektro keman elektro gitar gibi efekt taşır.","desc":"Modern keman ailesinden önce Rönesans ve Barok müziğe perdeli, 6–7 bağırsak telli <em>viola da gamba</em>'lar hâkimdi. Norveç'te <em>Hardanger kemanı</em> birlikte titreşen rezonans telleriyle tınıyı zenginleştirir. Modern <em>elektro keman</em> ve <em>elektro çellolar</em> ise gövde yerine manyetik alıcılarla reverb, delay veya overdrive kullanır.","demos":[{"label":"Büyülü flajole (doğuşkan) dinle","style":"strings-harmonics","notes":"E5,B5,E6","dur":1.25,"step":440,"articulation":"legato"}]}],"extraBox":{"heading":"Kulaktan karşılaştırmalı başlıca yaylı teknikleri","facts":[{"title":"Arco vs. pizzicato","text":"<em>Arco</em> uzun ve şarkısal çizgiler için yayla çalmayı; <em>pizzicato</em> kısa, sıcak ve vurmalı sesler için teli parmakla çekmeyi ifade eder."},{"title":"Spiccato & martelé","text":"<em>Spiccato</em> parıltılı bir çeviklik için yayı tel üzerinde hafifçe sektirir; <em>martelé</em> ise keskin ve net bir atakla vurur."},{"title":"Tremolo & sul ponticello","text":"Yayın hızla ileri geri hareketi gerilim ürpertisi yaratır (sinema klasiği). Köprüye çok yakın çalmak (<em>sul ponticello</em>) tınıyı camsı ve hayaletimsi yapar."},{"title":"Doğuşkanlar (flajole) & sordino","text":"Tele titreşim düğüm noktalarında hafifçe dokunmak flütümsü, kristal sesler çıkarır. Köprüye susturucu (<em>con sordino</em>) takmak tınıyı ipeksi bir tülle örter."}],"demos":[{"label":"Arco (yaylı)","style":"violin","notes":"D4,F#4,A4,D5","dur":0.9,"step":300,"articulation":"legato"},{"label":"Spiccato (seken yay)","style":"violin","notes":"D4,F#4,A4,D5,A4,F#4","dur":0.4,"step":190,"articulation":"staccato"},{"label":"Tremolo (gerilim)","style":"strings","notes":"D4,F4,A4","dur":1.6,"step":0,"articulation":"tremolo"},{"label":"Con sordino (susturuculu)","style":"strings-sordino","notes":"D4,F#4,A4,D5","dur":0.95,"step":320,"articulation":"legato"}]}},"woodwinds":{"title":"Tahta üflemeliler","subtitle":"Serbest ağızlık, tek kamış, çift kamış, tını renkleri ve saksafon","intro":{"tag":"Hava sütunu akustiği","tagClass":"tag-sage","chip":"3 ses üretim yöntemi","heading":"Metal saksafon neden tahta üflemelilere girer?","body":"Bir çalgının tahta üflemeli sayılmasını belirleyen şey gövde malzemesi (yan flütler gümüş/altın, saksafonlar pirinçtir) değil, <strong>ses üretme biçimi ve perde delikleridir</strong>: hava akımı keskin bir kenarda kırılır (flütler) ya da bir veya iki esnek kamış içerideki hava sütununu titreştirir."},"items":[{"name":"Yan flüt & pikolo","tag":"Kenar üflemeli (kamışsız)","tagClass":"tag-peach","range":"Do4 – Re7 (pikolo Re5 – Do8)","tuning":"Do tonunda (pikolo +1 oktav)","role":"Gümüşi, ferah çizgiler, triller ve kuş sesleri","earTip":"Hafif nefes buğusu taşıyan, sert yan seslerden arınmış, saf ve gümüşi tını — tüm kamışlılardan daha berrak.","desc":"Nefes, ağızlık kenarında kırılarak hızla içe ve dışa salınır. Pes bölgesi yumuşak ve koyudur; üçüncü oktav ise gümüşi bir parlaklıkla tüm orkestrayı yarar. Küçük pikolo çoğu zaman tüm orkestranın zirvesini taçlandırır.","demos":[{"label":"Yan flüt (lirik legato)","style":"flute","notes":"G4,A4,B4,D5,E5,G5","dur":0.95,"step":290,"articulation":"legato"}]},{"name":"Blokflüt & pan flüt","tag":"Düdük ağızlıklı & borulu flütler","tagClass":"tag-sage","range":"Gerçek seste Fa3 – Re7 (bas blokflütten sopranoya)","tuning":"Genellikle Do (soprano/tenor) veya Fa (alto/bas)","role":"Barok oda müziği, folk ve müziğe erken başlangıç","earTip":"Vibratosuz, doğrudan, saf ahşap tını — yan flütten daha net ve başında hafif bir üfleme dokunuşuyla.","desc":"<em>Blokflüt</em>te ağızlıktaki sabit ahşap blok havayı doğrudan keskin kenara (labium) yönlendirir. Aile minik sopraninodan insan boyundaki subbas blokflüte kadar uzanır. <em>Pan flüt</em>te ise her notanın kendi uzunluğunda ayrı bir borusu vardır.","demos":[{"label":"Blokflüt (berrak ahşap tını)","style":"recorder","notes":"C5,D5,E5,G5,E5,C5","dur":0.85,"step":260,"articulation":"legato"}]},{"name":"Obua & korangle (İngiliz kornosu)","tag":"Çift kamış (dar konik boru)","tagClass":"tag-lilac","range":"Si♭3 – La6 (Fa tonunda korangle: gerçek seste Mi3 – Do6)","tuning":"Do tonunda obua • akort La4'ünü verir","role":"Orkestranın akort referansı ve dokunaklı sololar","earTip":"Tüm orkestrayı incecik kesip geçen odaklı, hafif genizden ve dokunaklı çekirdeğiyle anında tanınır.","desc":"Birbirine bağlı iki çok ince kamış dar konik bir boruda titreşerek delici, doğuşkanlarca zengin ve nostaljik bir tını üretir. Entonasyonu çok kararlı olduğundan tüm orkestra <strong>obuanın La4 sesine</strong> göre akortlanır. Büyük kardeşi korangle, armut biçimli kalak yapısıyla melankolik sololar için biçilmiş kaftandır.","demos":[{"label":"Obua (çift kamış legato)","style":"oboe","notes":"A4,C5,E5,D5,C5,A4","dur":0.95,"step":330,"articulation":"legato"}]},{"name":"Klarnet & bas klarnet","tag":"Tek kamış (silindirik boru)","tagClass":"tag-sage","range":"Gerçek seste Re3 – Si♭6 (bas klarnet Si♭1'e kadar)","tuning":"Genellikle Si♭ veya La (transpoze çalgı)","role":"Kadifemsi sıcaklık, pesten caz ve klezmer uçuşlarına","earTip":"Peste kadifemsi, oyuk ve ahşap (neredeyse yalnız tek sayılı doğuşkanlar); tizde berrak, yuvarlak ve çok çevik.","desc":"Tek bir kamış silindirik bir boru üzerindeki sert ağızlığa çarpar. Akustik özelliği: bir ucu kapalı boru gibi davranır! Pes bölgesi olan <em>chalumeau</em> tek sayılı doğuşkanları öne çıkarır ve register değiştirirken oktava değil <strong>onikiliye (oktav + beşli)</strong> atlar.","demos":[{"label":"Klarnet (chalumeau → tiz)","style":"clarinet","notes":"D3,F3,A3,C4,E4,A4","dur":0.95,"step":300,"articulation":"legato"}]},{"name":"Fagot & kontrfagot","tag":"Çift kamış (bas)","tagClass":"tag-peach","range":"Si♭1 – Mi5 (kontrfagot Si♭0'a kadar)","tuning":"Do tonunda (U biçiminde katlı ahşap boru)","role":"Keskin staccato baslar ve şarkısal tenor bölgesi","earTip":"Kısa çalındığında kuru, kıvrak ve muzip; bağlı çalındığında melankolik bir bariton gibi sıcak ve ahşap.","desc":"U biçiminde katlanmış 2,60 m'yi aşan konik ahşap boru. Peste kuru staccato'da nüktedan ve çevik; orta bölgede legato çalındığında insan baritonuna yakın bir sıcaklıkla şarkı söyler. Kontrfagot yazıldığından bir oktav pes tınlar ve Si♭0'a kadar iner.","demos":[{"label":"Fagot staccato (kuru)","style":"bassoon","notes":"Bb1,F2,Bb2,D3,F3,D3","dur":0.5,"step":240,"articulation":"staccato"},{"label":"Fagot legato (tenor)","style":"bassoon","notes":"F2,A2,C3,D3,C3","dur":0.95,"step":340,"articulation":"legato"}]},{"name":"Saksafon ailesi (soprano, alto, tenor, bariton)","tag":"Modern tahta üflemeli köprüsü","tagClass":"tag-lilac","range":"Gerçek seste Re♭2 – Mi♭6 (boyuta göre)","tuning":"Dönüşümlü Mi♭ (alto/bariton) & Si♭ (soprano/tenor)","role":"Caz, big band, funk, soul ve pop soloları","earTip":"Klarnetten daha sıcak ve dolgulu, obuadan daha yuvarlak — kendine özgü şarkısal bir ısırıkla.","desc":"1840 civarında Adolphe Sax tarafından dahiyane bir melez olarak icat edildi: klarnetin esnek tek kamışı, geniş konik pirinç bir boruyla birleşir. Düzenli olarak oktava atlar, neredeyse bir bakır üflemeli kadar güçlü ses verir ama fısıltılı subtone'dan pürüzlü growl'a kadar tahta üflemeli çevikliğini korur.","demos":[{"label":"Alto / tenor saksafon (blues cümlesi)","style":"sax","notes":"C4,Eb4,F4,F#4,G4,Bb4","dur":0.95,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Tını karşılaştırması & transpoze üflemeliler","facts":[{"title":"Aynı La4 notası, dört farklı dünya","text":"Aşağıda aynı <strong>La4 (440 Hz)</strong> notasını art arda dinle: <em>flüt</em> ferah ve saf kalır, <em>obua</em> odaklı ve genizden, <em>klarnet</em> yuvarlak ve oyuk, <em>saksafon</em> ise sıcak ve dolgun tınlar."},{"title":"Bazı üflemeliler neden Si♭, Mi♭ veya Fa okur?","text":"Böylece altodan baritona geçen bir saksafoncu ya da boyut değiştiren bir klarnetçi birebir aynı parmak düzenini kullanır! Si♭ bir çalgıda yazılı <em>Do</em> çalmak gerçekte <em>Si♭</em> (bir tam ton pes) üretir."},{"title":"Orkestrada tını karıştırma sanatı","text":"Homojen yaylıların aksine her tahta üflemelinin keskin bir spektral profili vardır ve orkestratörler bunları harmanlamayı sever: flüt + obua parlaklık ile çekirdeği; klarnet + korno ise ipeksi bir kadifeyi birleştirir."}],"demos":[{"label":"La4'te flüt","style":"flute","notes":"A4","dur":1.35,"step":0},{"label":"La4'te obua (akort sesi)","style":"oboe","notes":"A4","dur":1.35,"step":0},{"label":"La4'te klarnet","style":"clarinet","notes":"A4","dur":1.35,"step":0},{"label":"La4'te saksafon","style":"sax","notes":"A4","dur":1.35,"step":0}]}},"brass":{"title":"Bakır üflemeliler","subtitle":"Doğuşkanlar serisi, pistonlar, kulis ve karşılaştırmalı susturucular","intro":{"tag":"Dudak titreşimi","tagClass":"tag-lilac","chip":"Doğuşkanlar + boru uzunluğu","heading":"Titreşen metal değil, dudaklarındır!","body":"Trompet, korno, trombon veya tubada çalıcının dudakları ağızlığa karşı canlı bir zar gibi çalışır. Hiçbir pistona basmadan bir bakır üflemeli yalnızca borusunun <strong>doğal doğuşkanlarını</strong> (borazan gibi) çalar. <strong>Pistonlar, valfler</strong> veya <strong>kulis</strong>, 12 kromatik notanın tamamını elde etmek için anında hassas boru parçaları ekler."},"items":[{"name":"Trompet & flügelhorn","tag":"Tiz bakırlar (silindirik vs. konik)","tagClass":"tag-peach","range":"Mi3 – Do6 (gerçek ses)","tuning":"Çoğunlukla Si♭ veya Do","role":"Fanfar ihtişamı, big band liderliği ve kahramanlık temaları","earTip":"Trompet parlak, keskin ve işaret verir gibi çınlar; flügelhorn aynı notalarda belirgin biçimde daha yumuşak, koyu ve kadifemsidir.","desc":"Trompet borusunun yaklaşık üçte ikisi kalaktan önce dar ve silindiriktir; bu da forte sesleri parlak, keskin ve elektrikli kılar. Kuzeni <em>flügelhorn</em> baştan sona konik olarak genişler ve aynı notaları caz baladları için ideal koyu bir kadifeye sarar.","demos":[{"label":"Trompet fanfarı (parlak)","style":"trumpet","notes":"C4,G4,C5,E5","dur":0.95,"step":290,"articulation":"legato"},{"label":"Flügelhorn (yumuşak & koyu)","style":"flugelhorn","notes":"C4,G4,C5,E5","dur":1,"step":340,"articulation":"legato"}]},{"name":"Korno (Fa / Si♭ çift korno)","tag":"Dar konik + kalakta el","tagClass":"tag-sage","range":"Si1 – Fa5 (gerçek ses)","tuning":"Çift korno Fa / Si♭","role":"Epik film temaları ve orkestranın doğal tutkalı","earTip":"Yumuşak başlangıçlı, geniş, asil ve yuvarlak — tahta ve bakır üflemeliler arasında altın bir parıltı gibi durur.","desc":"Sarmal sarılmış uzun av kornolarından (~3,7 m boru) türemiştir. Doğuşkan serisinin üst bölgesinde gezinmesi ona tahta üflemelilerle pes bakırları kaynaştıran asil bir yuvarlaklık verir. Sağ eli kalağa sokmak tınıyı koyulaştırır veya <em>kapalı (bouché)</em> seslerin metalik keskinliğini doğurur.","demos":[{"label":"Korno çağrısı (beşli & üçlü)","style":"horn","notes":"F3,C4,F4,A4","dur":1.05,"step":380,"articulation":"legato"}]},{"name":"Trombon (tenor & bas)","tag":"Sürekli kulis (7 pozisyon)","tagClass":"tag-lilac","range":"Mi2 – Fa5 (Fa valfiyle Do2'ye, bas trombonla Si1'e kadar)","tuning":"Transpoze değil, Do (kök ses Si♭)","role":"Dolgun akor halıları, akıcı glissandolar ve caz enerjisi","earTip":"Güçlü ve net orta-pesler — kulis bir notadan diğerine kesintisiz kaydığı anda hiç şaşılmaz.","desc":"Pistonlar yerine teleskopik bir kulis silindirik boruyu 7 kromatik pozisyonda uzatır. Çalıcı her entonasyonu kulaktan incelikle ayarlar ve benzersiz kesintisiz <strong>glissandolar</strong> yapar.","demos":[{"label":"Trombon (orta-pesler)","style":"trombone","notes":"Bb2,F3,Bb3,D4","dur":1,"step":330,"articulation":"legato"},{"label":"Trombon glissandosu (kulis)","style":"trombone-gliss","notes":"F3,Bb3","dur":1.2,"step":520}]},{"name":"Tuba & öfonyum","tag":"Geniş konik pesler","tagClass":"tag-peach","range":"Re1 – Fa4 (kontrbas tuba Si♭0'a kadar)","tuning":"Fa, Mi♭, Do veya Si♭","role":"Görkemli derinlik ve ipeksi armonik baslar","earTip":"Sert cızırtı olmadan dolgun, yuvarlak ve kadifemsi derinlik — tüm bakır grubunu yumuşak bir temel gibi taşır.","desc":"3,7 m (Fa tuba) ile 5,5 m (Si♭ tuba) arası geniş konik pirinç boru, hiçbir metalik sertlik olmadan şaşırtıcı derecede yumuşak, yuvarlak ve cömert bir temel üretir. Bandoda tuba ve şarkısal <em>öfonyum</em> kadifemsi bir taban kurar.","demos":[{"label":"Tuba temeli (oktav + beşli)","style":"tuba","notes":"F1,C2,F2","dur":1.05,"step":420,"articulation":"legato"}]}],"extraBox":{"heading":"Susturucularla (sordino) tını dönüşümü — karşılaştırmalı dinle","facts":[{"title":"Düz susturucu (straight mute)","text":"Alüminyum veya fiber koni: pesleri kurutur; trompet veya trombonu delici, metalik ve keskin hale getirir (caz ve film müziği)."},{"title":"Harmon susturucu (wah-wah)","text":"Miles Davis ile efsaneleşti: kalağı kapatıp ortada yalnızca ince bir boru bırakarak samimi ve genizden bir ses verir; borunun önünde eli açıp kapatmak ünlü «wah-wah» efektini yaratır. Miles Davis ise bu boruyu çıkararak çalardı."},{"title":"Cup & plunger susturucu","text":"Cup susturucu parlaklığı boğuk bir kadifeye yumuşatır; big band'de ise kalağın önünde lastik bir pompa (<em>plunger</em>) sallayarak bakırlar adeta «konuşturulur»."}],"demos":[{"label":"Açık trompet","style":"trumpet","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Straight mute (keskin)","style":"brass-mute","notes":"G4,C5,E5,G5","dur":0.95,"step":280,"articulation":"legato"},{"label":"Harmon / wah-wah mute","style":"brass-wah","notes":"G4,Bb4,C5,G4","dur":1.05,"step":340,"articulation":"legato"}]}},"keyboards":{"title":"Tuşlu çalgılar","subtitle":"Çekiçler, mızraplar, org boruları, elektromekanik ve körük","intro":{"tag":"Çoksesli devler","tagClass":"tag-peach","chip":"Aynı 12 tuşlu arayüz","heading":"Tek klavye, bambaşka ses dünyaları","body":"Piyano, klavsen, borulu org, Fender Rhodes ve akordeon aynı sezgisel 12 tuşlu (7 beyaz, 5 siyah) geometriyi paylaşır; bu sayede iki el aynı anda bas, akor ve melodi çalabilir. Ancak tuşun arkasında olup bitenler birbirinden tamamen farklı fiziksel mekanizmalara dayanır."},"items":[{"name":"Duvar piyanosu & konser kuyruklu piyano","tag":"Vurmalı teller (çekiç mekanizması)","tagClass":"tag-peach","range":"La0 – Do8 (88 tuş • 27,5 – 4186 Hz)","tuning":"Esnetilmiş eşit tampere (~230 tel)","role":"Klasik, caz, pop ve besteciliğin evrensel dayanağı","earTip":"Net ve dinamik çekiç vuruşunun ardından gelen uzun, doğal sönüm — fısıltıdan güçlü forteye son derece esnek.","desc":"Keçe kaplı çekiçler yüksek gerilimli çelik tellere (nota başına 3 ünison tele kadar!) <strong>vurur</strong> ve serbestçe titreşmeleri için hemen geri seker. <em>Sustain (uzatma) pedalı</em> tüm susturucuları aynı anda kaldırarak vurulmayan tellerin de sempatik titreşimle tınlamasını sağlar.","demos":[{"label":"Kuyruklu piyano (pedallı arpej)","style":"piano","notes":"C3,G3,E4,G4,B4,D5","dur":1.25,"step":210,"articulation":"arpeggio"}]},{"name":"Klavsen","tag":"Çekmeli teller (mızrap / tüy)","tagClass":"tag-sage","range":"Fa1 – Fa6","tuning":"Çoğunlukla tarihsel akortlar (Werckmeister / Vallotti)","role":"Barok sürekli bas ve gümüşi, keskin atak","earTip":"Kısa sönümlü, neredeyse sabit ses şiddetinde hızlı, metalik ve gümüşi tel çekişi — anında Barok havası.","desc":"Çekiç yerine minik bir mızrap (eskiden kuzgun tüyü, bugün Delrin) tuşa bastığında teli <strong>çeker</strong>. Parmak gücü ses şiddetini neredeyse hiç değiştirmez: zıtlıklar register'lardan (4', 8', birleştirme) ve yazım yoğunluğundan doğar. Tiz doğuşkanlarca çok zengindir.","demos":[{"label":"Klavsenin gümüşi tınısı","style":"cembalo","notes":"D4,F4,A4,D5,C#5,D5","dur":0.72,"step":195,"articulation":"arpeggio"}]},{"name":"Borulu org & armonyum","tag":"Aerofon (rüzgâr sandığı & register'lar)","tagClass":"tag-lilac","range":"Pedalda 32' (Do0 ≈ 16,4 Hz), registerler 1' boyuna kadar","tuning":"Ayak boyuna göre dudaklı ve dilli borular","role":"Sonsuz uzayan anıtsal çokseslilik","earTip":"Ses vuruştan sonra sönmez; tuş bırakılana kadar mekânda aynı dolgunlukla dimdik durur.","desc":"El klavyeleri ve ayak pedalları, basınçlı havayı yüzlerce veya binlerce kalay ve ahşap boruya gönderen valfleri açar. <em>Dudaklı register'lar</em> dev flütler gibi, <em>dilli register'lar</em> trompetler gibi tınlar. Parmak basılı kaldığı sürece her nota tam güçle sürer! <strong>Armonyum</strong> ise akordeon ve mızıkadaki gibi serbest titreşen metal dillerle ses verir.","demos":[{"label":"Borulu org (dolgun plenum)","style":"organ","notes":"C3,G3,C4,E4,G4","dur":2,"step":0}]},{"name":"Fender Rhodes & sahne piyanosu (stage piano)","tag":"Elektromekanik metal çubuklar","tagClass":"tag-peach","range":"73–88 tuş (Mi1 – Mi7)","tuning":"Manyetik alıcılar üzerinde metal çubuklar (tines)","role":"Caz, neo-soul, pop baladları ve lo-fi","earTip":"Yumuşak bir kök ses üzerinde çansı, sıcak bir atak (ince metal tınlaması gibi), çoğu zaman tatlı bir tremolo eşliğinde.","desc":"Efsanevi <strong>Fender Rhodes</strong>, elektro gitardaki gibi manyetik alıcılarla toplanan gerçek metal çubuklara (<em>tines</em>) keçe/kauçuk çekiçlerle vurur. Yumuşak çalındığında kristal ve kadifemsi, sert basıldığında ise sıcak «bark» ısırığını verir. Modern sahne piyanoları Rhodes, Wurlitzer ve kuyruklu piyanoyu sahneye taşır.","demos":[{"label":"Fender Rhodes (neo-soul akoru)","style":"rhodes","notes":"F3,A3,C4,E4,G4","dur":1.75,"step":110,"articulation":"arpeggio"}]},{"name":"Hammond B3 & Clavinet","tag":"Ton tekerlekleri, drawbar & funk efsanesi","tagClass":"tag-sage","range":"2 klavye + bas pedalı (Do2 – Do7)","tuning":"9 drawbar + Leslie döner hoparlör","role":"Gospel, soul, caz üçlüsü, funk ve klasik rock","earTip":"Tuşa basarken duyulan kısa vurmalı tık sesi, kremsi org doğuşkanları ve dönen Leslie parıltısı.","desc":"<strong>Hammond B3</strong>, dönen ton tekerleklerinden elde edilen sinüs dalgalarını 9 <em>drawbar</em> ile karıştırıp döner bir <em>Leslie hoparlöründen</em> geçirir. Yine elektromekanik olan <strong>Clavinet</strong> ise gerçek tellere kauçuk uçlarla vurarak Stevie Wonder ile özdeşleşen keskin funk tınısını yaratır.","demos":[{"label":"Hammond drawbar (caz akoru)","style":"hammond","notes":"G3,B3,D4,F4,A4","dur":1.65,"step":0}]},{"name":"Akordeon & bandoneon","tag":"Serbest diller + körük","tagClass":"tag-lilac","range":"Fa3 – La6 (sağ el; baslar daha pes)","tuning":"Metal dil koroları (çoğunlukla musette salınımlı)","role":"Tango, şanson, dünya müziği, folk ve çağdaş müzik","earTip":"Hafifçe farklı akortlu dillerin tatlı dalgalanmasıyla (tremolo) sıcak, nefes alan bir körük tınısı.","desc":"<em>Körüğü</em> açıp kapatmak havayı onlarca ince metal dilden geçirir. Yaylılar gibi, tutulan tek bir nota üzerinde sesi büyütmek (crescendo) mümkündür! Almanya'da icat edilen <em>bandoneon</em>, tangonun hasret dolu ruhunu taşır.","demos":[{"label":"Akordeon (musette ezgisi)","style":"accordion","notes":"A3,C4,E4,A4,G4,E4","dur":0.9,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Tek tuş, dört farklı fizik dünyası doğrudan karşılaştırmada","facts":[{"title":"Farkı yaratan şey zarf (envelope)","text":"Aşağıdaki dört çalgıda aynı Do majör akorunu dinle: <em>piyano</em> vurup yavaşça söner, <em>klavsen</em> parlak ve kısa çeker, <em>org</em> sonsuza dek gür tutar, <em>Rhodes</em> ise çansı ve yumuşak şarkı söyler."},{"title":"Parmak hızına karşı hava basıncı","text":"Piyano ve Rhodes'ta ses şiddetini tuşa basma hızı belirler. Klavsen ve borulu orgda dolgunluğu register'lar, akordeonda ise körük basıncı değiştirir."}],"demos":[{"label":"Piyano (Do majör)","style":"piano","notes":"C4,E4,G4","dur":1.5,"step":0},{"label":"Klavsen (Do majör)","style":"cembalo","notes":"C4,E4,G4","dur":1.2,"step":0},{"label":"Org (Do majör)","style":"organ","notes":"C4,E4,G4","dur":1.6,"step":0},{"label":"Rhodes (Do majör)","style":"rhodes","notes":"C4,E4,G4","dur":1.6,"step":0}]}},"plucked":{"title":"Mızraplılar & gitarlar","subtitle":"Naylon, çelik, manyetik alıcılar, bas gitar, arp ve dünya mızraplıları","intro":{"tag":"Çekilen tel darbesi","tagClass":"tag-sage","chip":"Net atak ve doğal sönüm","heading":"Teli nereden çektiğin tınıyı anında şekillendirir","body":"Bir teli parmak ucu, tırnak veya penayla çekmek, tiz doğuşkanların kök sesten önce söndüğü net bir atak yaratır. Metalik ve keskin bir tını için <strong>köprüye yakın</strong> (<em>sul ponticello</em>) çal; arpa yakın yuvarlak bir sıcaklık için <strong>klavye üzerinden</strong> (<em>sul tasto</em>) çek."},"items":[{"name":"Klasik gitar (naylon) & akustik gitar (çelik)","tag":"Akustik rezonans gövdeleri","tagClass":"tag-peach","range":"Mi2 – Si5 (gerçek ses • +1 oktav yazılır)","tuning":"Standart akort: Mi2 – La2 – Re3 – Sol3 – Si3 – Mi4","role":"Ritim eşliği, fingerpicking, flamenko ve şarkı eşliği","earTip":"Naylon yumuşak, yuvarlak ve ahşap tınlar; çelik teller ise çok daha parlak, uzun ve metalik bir ışıltı yayar.","desc":"<em>Naylon telli klasik gitarlar</em> parmak dokunuşunun sıcak yumuşaklığı ve çoksesli berraklığıyla büyüler. <em>Çelik telli akustik gitarlar</em> daha yüksek gerilime sahiptir ve parlak, tizce zengin akorlarla miksin içinden kolayca sıyrılır.","demos":[{"label":"Klasik gitar (naylon, sıcak)","style":"nylon","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"},{"label":"Akustik gitar (çelik, parlak)","style":"guitar","notes":"E2,B2,E3,G#3,B3,E4","dur":1.3,"step":165,"articulation":"arpeggio"}]},{"name":"Elektro gitar & sinyal zinciri","tag":"Manyetik alıcılar + amfi","tagClass":"tag-lilac","range":"Mi2 – Mi6 (gerçek ses • +1 oktav yazılır; bending ve doğuşkanlarla)","tuning":"Mi – La – Re – Sol – Si – Mi (ve düşürülmüş akortlar)","role":"Funk riff'leri, kristal temiz arpejler, crunch ve şarkısal sololar","earTip":"Clean tonda cam gibi berrak ve doğrudandır; overdrive/distortion ile doğuşkanlar yoğunlaşıp güçlü rock riff'lerine dönüşür.","desc":"Masif gövdeli bir elektro gitar tek başına çok az akustik ses çıkarır: bobinler (<em>manyetikler / pickup</em>) çelik tellerin titreşimini elektrik sinyaline dönüştürür. <strong>Single-coil</strong> manyetikler (Strat/Tele) parlak ve keskindir; çift bobinli <strong>humbucker</strong>'lar dip gürültüsünü kesip kremsi orta frekanslar verir — ardından lambalı amfi, overdrive, delay ve reverb ile şekillenir.","demos":[{"label":"Elektro gitar clean (dörtlü akor)","style":"eguitar-clean","notes":"A2,D3,G3,C4,E4","dur":1.35,"step":120,"articulation":"arpeggio"},{"label":"Elektro gitar overdrive (rock riff)","style":"eguitar-overdrive","notes":"E2,G2,A2,E2,G2,B2,A2","dur":0.55,"step":220,"articulation":"legato"}]},{"name":"Bas gitar (4, 5 telli & perdesiz)","tag":"Bas davul ile armoni arasındaki bağ","tagClass":"tag-sage","range":"Mi1 (5 tellide Si0) – Sol4 (gerçek ses • +1 oktav yazılır)","tuning":"Mi1 – La1 – Re2 – Sol2","role":"Bateriyle groove temeli, evrensel armonik dayanak","earTip":"Gitarın bir oktav altında sağlam, net pes vuruş — ritimle akor kök seslerini birbirine bağlar.","desc":"Kontrbas gibi gitarın bir oktav pesinden akortlanır ama anında temiz entonasyon için perdelidir. Parmakla çalındığında yuvarlak ve derin; penayla rock mikslerini yarar; <strong>slap &amp; pop</strong> (başparmak vuruşu + tel çekişi) ile funk'ı ateşler; perdesiz (<em>fretless</em>) halde akışkan, vokal benzeri bir vibratoyla kayar.","demos":[{"label":"Bas gitar groove'u (oktav & beşli)","style":"ebass","notes":"E1,E1,G1,A1,B1,E2","dur":0.65,"step":260,"articulation":"legato"}]},{"name":"Konser arpı (çift pedallı arp)","tag":"47 tel & 7 çift pedal","tagClass":"tag-peach","range":"Do♭1 – Sol♭7 (6,5 oktavdan fazla)","tuning":"Diyatonik (kırmızı = Do, mavi/siyah = Fa)","role":"Parıltılı glissandolar, arpejler ve orkestral ışıltı","earTip":"Uzun tınlayan, ağırlıksız ve çansı inci gibi akış — hızlı arp glissandolarında benzersiz.","desc":"Konser arpının 47 telinden her biri kendi diyatonik notasını taşır. Her biri üç konumlu (♭, ♮, ♯) yedi ayak pedalı aynı nota adının tüm oktavlarını anında yeniden akortlar; böylece arp tüm teller boyunca tek bir akor içinde parıltılı glissando çalabilir.","demos":[{"label":"Arp glissandosu (pentatonik)","style":"harp","notes":"C3,D3,E3,G3,A3,C4,D4,E4,G4","dur":1.15,"step":115,"articulation":"arpeggio"}]},{"name":"Ukulele, mandolin & banjo","tag":"Kompakt folk & akustik renkler","tagClass":"tag-sage","range":"Re3 – La6 (banjo Re3'ten, mandolin Sol3'ten, ukulele Do4'ten)","tuning":"Ukulele: Sol4–Do4–Mi4–La4 • Mandolin: kemanla aynı","role":"Güneşli eşlikler, bluegrass, folk ve indie pop","earTip":"Ukulele hafif, tiz ve neşeli; mandolin çift telli gümüşi tremolosuyla; banjo ise davul derisi sayesinde keskin ve vurmalı.","desc":"Hawaii <strong>ukulele</strong>'si ters akortlu 4 yumuşak naylon tel kullanır (en üst tel tiz akortludur!). <strong>Mandolin</strong> keman gibi akortlu dört çift çelik tele sahiptir. <strong>Banjo</strong>'da köprü titreşimi gergin bir davul derisine iletir — keskin, parlak «twang» tınısı buradan gelir.","demos":[{"label":"Ukulele (güneşli arpej)","style":"ukulele","notes":"G4,C4,E4,A4,G4,C5","dur":0.85,"step":150,"articulation":"arpeggio"},{"label":"Banjo (keskin twang)","style":"banjo","notes":"G4,D3,G3,B3,D4,B3","dur":0.55,"step":155,"articulation":"arpeggio"}]},{"name":"Dünya mızraplıları: Ud, sitar & koto","tag":"Küresel telli gelenekler","tagClass":"tag-lilac","range":"Yaklaşık Re2 – Sol5 (geleneğe göre)","tuning":"Ud: perdesiz (makam) • Sitar: rezonans telleri","role":"Makam müziği, Hint ragaları ve Japon klasiği","earTip":"Ud perdesiz klavyesiyle sıcak, yuvarlak ve ahşap tınlar; sitar ise birlikte titreşen teller üzerinde doğuşkanlarla uğuldar.","desc":"Perdesiz <strong>ud</strong>, Avrupa lavtasının tarihsel atasıdır ve düz klavyesiyle komalar ile mikrotonal makam aralıklarını özgürce çalar. Hint <strong>sitar</strong>'ı 13'e kadar ek rezonans teliyle parıltılı bir doğuşkan halısı örer; Japon <strong>koto</strong>'su ise hareketli köprüler üzerinde 13 uzun teli çeker.","demos":[{"label":"Ud (sıcak makam cümlesi)","style":"oud","notes":"D3,Eb3,F#3,G3,A3,G3,F#3,D3","dur":0.85,"step":270,"articulation":"legato"}]}],"extraBox":{"heading":"Tel çekme noktasını duy: sul tasto vs. sul ponticello","facts":[{"title":"Sul tasto (klavye üzerinde)","text":"Telin ortasına yakın çektiğinde kök ses ve sıcak pes doğuşkanlar öne çıkar — ses yuvarlak, çansı ve yumuşak olur."},{"title":"Sul ponticello (köprüye yakın)","text":"Köprünün hemen yanında özellikle tiz doğuşkanlar uyarılır — aynı nota bir anda parlak, metalik, ince ve delici tınlar."}],"demos":[{"label":"Sul tasto (klavye üstü yumuşak)","style":"sul-tasto","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"},{"label":"Sul ponticello (köprüde parlak)","style":"sul-ponticello","notes":"E3,G3,B3,E4","dur":1.2,"step":170,"articulation":"arpeggio"}]}},"electronic":{"title":"Elektronik & stüdyo","subtitle":"Synthesizer bileşenleri, FM, sampler, efektler ve DAW","intro":{"tag":"Ses tasarımı & prodüksiyon","tagClass":"tag-sage","chip":"Elektrofonlar & dijital","heading":"Fiziksel rezonanstan dalga biçimlerini doğrudan yontmaya","body":"Akustik çalgılar tınılarını ahşaptan, pirinçten ya da gergin deriden alır. Elektronik çalgılar ise ham elektrik veya dijital dalgalarla başlar; böylece doğuşkan zenginliğini, atak hızını ve tınının zaman içindeki evrimini hassasça şekillendirebilirsin."},"items":[{"name":"Çıkarımsal synthesizer'lar (analog & sanal)","tag":"Osilatör + filtre + zarf (ADSR)","tagClass":"tag-sage","range":"Tüm işitilebilir spektrum (20 Hz sub-bastan tizlere)","tuning":"Volt/oktav veya MIDI (mikroaralıklar dahil)","role":"Güçlü baslar, keskin lead'ler, kadifemsi analog pad'ler","earTip":"Rezonanslı filtre açılıp kapandıkça boğuktan parlaklığa akıcı biçimde dönüşen dolgun, doğuşkanlı temel tını.","desc":"Minimoog ile ünlenen klasik mimari: <strong>1. Osilatör (VCO)</strong> <em>testere dişi</em> (tüm doğuşkanlar: geniş ve yaylıya yakın), <em>kare/darbe dalgası</em> (kare yalnızca tek, dar darbe çift doğuşkanları da içerir: oyuktan genizsiye) veya <em>üçgen/sinüs</em> (saf/sub) gibi zengin dalgalar üretir. <strong>2. Filtre (VCF)</strong> <em>cutoff</em> ve <em>rezonans</em> ile parlaklığı yontar! <strong>3. Zarf (ADSR)</strong> atak, düşüş, sürdürme ve bırakmayı şekillendirir.","demos":[{"label":"Testere dişi lead (legato)","style":"synth-saw","notes":"C3,E3,G3,B3,C4","dur":0.85,"step":240,"articulation":"legato"},{"label":"Filtre taraması (cutoff + rezonans)","style":"synth-filter","notes":"C2,G2,C3,E3","dur":2.2,"step":0},{"label":"Sıcak analog pad","style":"synth-pad","notes":"C3,G3,B3,D4,E4","dur":2.2,"step":0}]},{"name":"FM, wavetable & granüler sentez","tag":"Dijital ses evrenleri","tagClass":"tag-lilac","range":"Kristal seslerden hareketli sinematik dokulara","tuning":"Örnek düzeyinde hassas / mikrotonal","role":"Camsı çanlar ve 80'ler elektrik piyanoları, modern baslar ve pad'ler","earTip":"Tam atak anında yıldırım hızıyla değişen, cam gibi berrak, çansı veya metalik parıltılı doğuşkanlar.","desc":"<strong>FM sentezi</strong> (Yamaha DX7'de efsaneleşen) bir dalganın frekansını ses hızında başka bir dalgayla modüle ederek filtresiz buz gibi metalik çanlar, 80'ler elektrik piyanoları ve sert baslar üretir. <strong>Wavetable</strong> synth'ler değişen dalga biçimleri arasında kayar; <strong>granüler sentez</strong> ise kayıtları 10–50 ms'lik taneciklere bölüp ses bulutları örer.","demos":[{"label":"FM çanları / DX7 karakteri","style":"fm-bell","notes":"C5,G4,E5,B4,C5","dur":1.25,"step":260,"articulation":"arpeggio"},{"label":"Doğuşkanlarca zengin süzülen pad","style":"synth-pad","notes":"A2,E3,G3,B3,D4","dur":2.2,"step":0}]},{"name":"Sampler, Mellotron & drum machine (808 / 909 / MPC)","tag":"Örnekleme & adım sıralayıcı","tagClass":"tag-peach","range":"Yeniden örneklemeyle tam kromatik aralık","tuning":"Klavye ve pad'lerde kromatik çalınabilir","role":"Hip-hop, house, tekno, pop beat'leri ve orkestral taslaklar","earTip":"808 sub-bas çizgisi, en başındaki kısa kick darbesinin ardından gelen yuvarlak, derin sinüs basıncıyla tanınır.","desc":"Bir <strong>sampler</strong> her türlü gerçek sesi (korolar, plak döngüleri, günlük sesler) yakalayıp tüm klavyeye yayar (manyetik bantlı <em>Mellotron</em> bunun öncüsüdür!). Roland <em>TR-808</em> gibi kült drum machine'ler sentetik trampetler, el çırpmaları ve cowbell'ler kazandırdı; sinüs bas davulunu uzatmak ise hip-hop ve trap'in ünlü sub-bas çizgilerini doğurdu.","demos":[{"label":"808 sub-bas çizgisini dinle","style":"sub-808","notes":"C2,C2,Eb2,G2,C2","dur":0.72,"step":310,"articulation":"legato"}]},{"name":"Efektler & ses şekillendirme (reverb, delay, chorus, drive)","tag":"Mekân, hareket & doygunluk","tagClass":"tag-lilac","range":"Akustik veya elektronik her sinyalin ardından","tuning":"Dry / wet karışım oranı","role":"Mekânsal derinlik, ritmik yankılar ve tını karakteri","earTip":"Reverb notanın etrafına yumuşak bir oda kuyruğu sarar; delay ise onu net bir ritmik yankı olarak tekrarlar.","desc":"Efektler artık başlı başına birer enstrümandır: <strong>Reverb (yankı)</strong> küçük odadan katedrale gerçek mekânları canlandırır; <strong>delay</strong> ritmik tekrarlar üretir; <strong>chorus &amp; phaser</strong> mikro zaman/faz kaymalarıyla hareket katar; <strong>doygunluk / overdrive</strong> ise sıcak doğuşkanlar ekler.","demos":[{"label":"Kuru (dry)","style":"fx-dry","notes":"A3,C4,E4,A4","dur":1,"step":140,"articulation":"arpeggio"},{"label":"+ Yankı (reverb)","style":"fx-reverb","notes":"A3,C4,E4,A4","dur":1.1,"step":140,"articulation":"arpeggio"},{"label":"+ Eko (delay)","style":"fx-delay","notes":"A3,C4,E4,A4","dur":0.9,"step":160,"articulation":"arpeggio"}]},{"name":"DAW, sanal çalgılar & stüdyo miksi","tag":"Modern stüdyonun atölyesi","tagClass":"tag-sage","range":"Eksiksiz bilgisayar tabanlı müzik ortamı","tuning":"Gerçek zamanlı perde ve otomasyon","role":"Besteleme, düzenleme, miks ve mastering","earTip":"İyi miksler derli toplu duyulur; çünkü EQ, kompresör ve panorama her sese kendi net yerini açar.","desc":"Bir <em>Digital Audio Workstation (DAW)</em> kayıt cihazlarını, işlemci raflarını ve sanal orkestraları tek ekranda toplar. <strong>MIDI</strong> ile yazılım synth'lerini ve örnek kütüphanelerini yönetir; mikste <strong>ekolayzerler (EQ)</strong> frekans alanlarını oyar, <strong>kompresörler</strong> dinamik sıçramaları dengeler ve <strong>otomasyon</strong> şarkıyı canlı tutar.","demos":[{"label":"Sıcak synth katmanını dinle","style":"synth-pad","notes":"F2,C3,A3,E4","dur":1.9,"step":0}]}],"extraBox":{"heading":"Her synthesizer'ın 4 temel yapı taşı","facts":[{"title":"1. Osilatör (OSC)","text":"Ham dalga biçimini (sinüs, üçgen, testere dişi, kare) üretir; perdeyi ve başlangıçtaki doğuşkan zenginliğini belirler."},{"title":"2. Filtre (VCF)","text":"Bir heykeltıraş gibi parlaklığı yontar: alçak geçiren filtre tizleri keser, <em>rezonans</em> ise kesim frekansını vurgular."},{"title":"3. Zarf (ADSR)","text":"Sesin zaman içindeki seyrini çizer: <em>Attack</em> (yükseliş), <em>Decay</em> (düşüş), <em>Sustain</em> (tutma seviyesi) ve <em>Release</em> (sönüm)."},{"title":"4. LFO (modülasyon)","text":"Duyulmayacak kadar yavaş bir osilatör (0,1–10 Hz); perdeyi (vibrato), ses şiddetini (tremolo) veya filtreyi ritmik olarak hareket ettirir."}]}},"ensembles":{"title":"Orkestralar, gruplar & topluluklar","subtitle":"Onlarca çalgı neden birbirine karışmak yerine berrak tınlar?","intro":{"tag":"Düzenleme & frekans alanı","tagClass":"tag-peach","chip":"Akustik görev paylaşımı","heading":"İyi bir orkestrasyonun sırrı: frekans + işlev","body":"80 senfoni müzisyeni ya da 5 kişilik bir rock grubu birlikte çaldığında her çalgının kendi <strong>frekans bandını</strong> (bas, orta, tiz) doldurması ve net bir <strong>ritmik veya armonik işlev</strong> üstlenmesi gerekir. Her klasik topluluk düzeni tam da bu denklemi çözmek için doğmuştur."},"items":[{"name":"Senfoni orkestrası (~70–100 müzisyen)","tag":"4 büyük aile","tagClass":"tag-peach","range":"Kontrbasın sub-pesinden pikolonun parıltısına (~29 Hz – > 4 kHz)","tuning":"Konser La4 = 440–443 Hz","role":"Devasa dinamik aralık ve eksiksiz orkestral palet","earTip":"Tabanda geniş ve taşıyıcı yaylı halısı, üzerinde seçkin tahta üflemeli renkleri ve görkemli bakır zirveleri.","desc":"Neden 2–4 tahta veya bakır üflemeliye karşılık 50'den fazla yaylı vardır? Çünkü tek bir trompet on kemanı bastırır! Büyük yaylı grubu kesintisiz <em>halıyı</em> dokur, solo tahta üflemeliler çevik çizgiler çizer, bakırlar kahramanca zirveler kurar, timpani ve vurmalılar ise dramatik nefesi üfler.","demos":[{"label":"Yaylı halısı + bakır fanfarı","ensembleKey":"ens-orchestra"}]},{"name":"Oda müziği (yaylı dörtlüsü & üflemeli beşlisi)","tag":"Solo şeffaflığı","tagClass":"tag-sage","range":"Diyalog halindeki 4 veya 5 eşit ses","tuning":"Topluluk içi uyumlu saf entonasyon","role":"SATB vokal dörtlüsüne benzer samimi birlikte çalma","earTip":"Her tekil ses cam gibi net takip edilir — dört eşit kişinin sohbeti gibi.","desc":"Klasik <strong>yaylı dörtlüsü</strong> (2 keman, viyola, çello) dört sesli bir koroyu mükemmel biçimde yansıtır: bütünlüklü tını, cerrahi netlik ve esnek kontrpuan. <strong>Üflemeli beşlisi</strong> (flüt, obua, klarnet, fagot + korno!) ise tam tersi meydan okumayı üstlenir: kornonun sıcaklığı sayesinde kaynaşan beş zıt renk.","demos":[{"label":"Yaylı dörtlüsü (4 ses katmanlanır)","ensembleKey":"ens-quartet"}]},{"name":"Big band & caz topluluğu","tag":"Ritim bölümü vs. üflemeli grupları","tagClass":"tag-lilac","range":"Sıkı blok akor yazımı (block voicings)","tuning":"Swing cümleleme ve soru-cevap","role":"Üst üste bakırların altında itici walking bass ve bateri","earTip":"Keskin ve senkoplu üflemeli girişlerinin altında ziller ve walking bass'ın kesintisiz swing nabzı.","desc":"Big band iki kutup üzerinde yükselir: <strong>ritim bölümü</strong> (bateri, kontrbas/bas, piyano, gitar) kesintisiz swing ve armoni sağlar; <strong>üflemeliler</strong> (5 saksafon, 4 trombon, 4 trompet) ise canlı bir çağrı-yanıt içinde dolgun akorlar (<em>drop-2</em> gibi) paslaşır.","demos":[{"label":"Big band (walking bass + üflemeli grubu)","ensembleKey":"ens-bigband"}]},{"name":"Modern pop, rock & funk grubu","tag":"Net ayrılmış frekans şeritleri","tagClass":"tag-peach","range":"Sub-bas temelinden vokal varlığının havasına","tuning":"Bas davul ile bas gitar arasında sıkı pocket","role":"Sağlam groove, akılda kalıcı nakaratlar ve öne çıkan vokal","earTip":"Bas davul ve bas tabanı kilitler, trampet 2 ve 4'ü işaretler, tuşlular ve gitarlar vokale yer bırakarak orta bölgeyi doldurur.","desc":"<strong>Bas davul + bas gitar (veya 808)</strong> pes temeli (40–250 Hz) mühürler. <strong>Trampet &amp; hi-hat</strong> ritmik çerçeveyi yontar. <strong>Gitarlar, tuşlular veya synth'ler</strong> orta bölgeyi (300 Hz – 3 kHz) doldurur ve <strong>ana vokalin</strong> (1–4 kHz) nefes alması için kıtalarda hafifçe geri çekilir.","demos":[{"label":"Grup groove'u (bateri + bas + piyano)","ensembleKey":"ens-rockband"}]},{"name":"Koro & vokal topluluğu (SATB)","tag":"Enstrüman olarak insan sesi","tagClass":"tag-lilac","range":"Bas Mi2'den soprano Do6'ya (SATB)","tuning":"Sabit tuşlar olmadan esnek saf entonasyon","role":"Saf akor kaynaşması, söz ve insani sıcaklık","earTip":"Soprano, alto, tenor ve basın kusursuz kaynaşması — a cappella akorlar çoğu zaman tuşlu çalgılardan daha saf ve parlak tınlar.","desc":"Karma bir koro tıpkı yaylı dörtlüsü gibi dört ses grubuna ayrılır (<strong>soprano, alto, tenor, bas</strong>). İnsan sesi perdeyi kademesiz ayarlayabildiği için saf üçlüler ve beşliler vurmasız biçimde kilitlenir — özellikle a cappella ve barbershop müziğinde hemen duyulan bir etki.","demos":[{"label":"SATB koro (bastan sopranoya)","ensembleKey":"ens-choir"}]}],"extraBox":{"heading":"Şeffaf toplu çalma için altın kurallar","facts":[{"title":"Herkesin kendi frekans katı vardır","text":"Bas, piyanonun sol eli ve trombon 150 Hz altında aynı anda yoğun akorlar çalarsa ses hemen çamurlaşır. İyi bir düzenleme pes, orta ve tiz katmanları temizce ayırır."},{"title":"Soru ve cevap (call & response)","text":"Herkes aynı anda çalmak yerine gruplar sırayla öne çıkar: vokal melodiyi söylerken üflemeliler susar, nefes boşluğunda riff yanıt verir."},{"title":"Sahne dizilimi & stereo panorama","text":"Konser salonunda daha yumuşak yaylılar önde, gür bakır ve vurmalılar arkada oturur; stüdyoda ise stereo panorama çalgıları sol, orta ve sağa dağıtır."}]}}};
const MODES_ENCYCLOPEDIA_TR = [{"id":"lydian","name":"Lidyen","family":"major","familyLabel":"Majör ailesi","brightness":"1 / 7 • Işıltılı & ferah","badgeClass":"badge-peach","rootLabel":"Do","stammton":"Majör dizinin 4. modu (Fa'dan başlayan Do majör gibi)","formula":"1 · 2 · 3 · ♯4 · 5 · 6 · 7","steps":"T – T – T – ½T – T – T – ½T","charNote":"Artık dörtlü (♯4, ör. Do üzerinde Fa♯)","vamp":"I – II (Do – Re)","desc":"Yedi diyatonik modun en parlağı. 4. dereceyi ♯4'e yükseltmek büyük üçlüyle yarım tonluk sürtünmeyi ortadan kaldırır; lidyene o düşsel, süzülen ve sinematik hafifliğini verir.","usage":"<strong>Müzikal kullanım:</strong> Sinemada hayranlık ve bilimkurgu için çok sevilir (John Williams <em>E.T.</em>, <em>The Simpsons</em> jeneriği, Danny Elfman), enstrümantal rock'ta (Joe Satriani, Steve Vai) ve cazdaki askılı Maj7(♯11) akorlarında.","notes":"C4,D4,E4,F#4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["D3","F#4","A4"]]},{"id":"ionian","name":"İyonik (majör)","family":"major","familyLabel":"Majör ailesi","brightness":"2 / 7 • Dengeli & berrak","badgeClass":"badge-sage","rootLabel":"Do","stammton":"1. mod: doğal majör dizimiz (Do majör)","formula":"1 · 2 · 3 · 4 · 5 · 6 · 7","steps":"T – T – ½T – T – T – T – ½T","charNote":"Tam dörtlü (4) + keskin yeden ses (7 → 1)","vamp":"I – IV – V – I","desc":"Klasik majör mod. 4. ve 7. dereceler arasındaki triton, tonik ve üçlüye netçe çözülerek kararlılık, berraklık ve evrensel bir dinginlik hissi yaratır.","usage":"<strong>Müzikal kullanım:</strong> Batı tonal armonisinin, klasik senfonilerin, parlak pop nakaratlarının ve neşe ile açıklığın egemen olduğu halk şarkılarının temel direği.","notes":"C4,D4,E4,F4,G4,A4,B4,C5","vampChords":[["C3","E4","G4"],["F3","A4","C5"],["G3","B4","D5"],["C3","E4","G4"]]},{"id":"mixolydian","name":"Miksolidyen","family":"major","familyLabel":"Majör ailesi","brightness":"3 / 7 • Topraksı & rahat","badgeClass":"badge-peach","rootLabel":"Do","stammton":"Majör dizinin 5. modu (Sol'den başlayan Do majör gibi)","formula":"1 · 2 · 3 · 4 · 5 · 6 · ♭7","steps":"T – T – ½T – T – T – ½T – T","charNote":"Küçük yedili (♭7, ör. Do üzerinde Si♭)","vamp":"I – ♭VII (Do – Si♭)","desc":"Klasik yeden sesi rahat bir ♭7 ile değiştiren majör mod; bu dokunuş ona anında blues, rock ve özgüvenli bir hava kazandırır.","usage":"<strong>Müzikal kullanım:</strong> Klasik rock, funk, Kelt folk'u ve reggae'nin kralı (The Beatles <em>Norwegian Wood</em>, AC/DC, Deep Purple) ve cazda dominant yedili (V7) akorlarının gözde dizisi.","notes":"C4,D4,E4,F4,G4,A4,Bb4,C5","vampChords":[["C3","E4","G4"],["Bb3","D4","F4"]]},{"id":"dorian","name":"Doryen","family":"minor","familyLabel":"Minör ailesi","brightness":"4 / 7 • Kadifemsi & groovy","badgeClass":"badge-lilac","rootLabel":"Do","stammton":"Majör dizinin 2. modu (Re'den başlayan Do majör gibi)","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · ♭7","steps":"T – ½T – T – T – T – ½T – T","charNote":"Minörde doğal büyük altılı (♮6, ör. Do üzerinde La)","vamp":"i – IV (Dom – Fa)","desc":"Parlaklık spektrumunun tam ortasında: ruh dolu bir büyük altılıyla (♮6) aydınlanan küçük üçlü ve küçük yedili. Zarif, akıcı, asla ağlak değil: saf hareket.","usage":"<strong>Müzikal kullanım:</strong> Funk, soul, modal caz ve rock'ın tartışmasız şampiyonu (Miles Davis <em>So What</em>, Santana <em>Oye Cómo Va</em>, Daft Punk <em>Get Lucky</em>, Pink Floyd) ve Kelt ezgileri.","notes":"C4,D4,Eb4,F4,G4,A4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["F3","A4","C5"]]},{"id":"aeolian","name":"Eolyen (doğal minör)","family":"minor","familyLabel":"Minör ailesi","brightness":"5 / 7 • Derin & melankolik","badgeClass":"badge-sage","rootLabel":"Do","stammton":"Majör dizinin 6. modu (La'dan başlayan Do majör gibi)","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"T – ½T – T – T – ½T – T – T","charNote":"Küçük altılı (♭6, ör. La♭) + küçük yedili (♭7)","vamp":"i – ♭VI – ♭VII (Dom – La♭ – Si♭)","desc":"Doğal minör. 6. dereceyi beşlinin bir yarım ton üstüne indirmek (♭6) duygu yoğunluğu, dramatik nefes ve yumuşak bir nostalji uyandırır.","usage":"<strong>Müzikal kullanım:</strong> Rock baladlarında, minör popta (Adele, <em>All Along the Watchtower</em>), R&amp;B'de ve epik fragmanlarda her yerde. Doryen ♮6'nın aksine ♭6 yumuşakça beşliye doğru iç çeker.","notes":"C4,D4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Ab3","C4","Eb4"],["Bb3","D4","F4"]]},{"id":"phrygian","name":"Frigyen","family":"minor","familyLabel":"Minör ailesi","brightness":"6 / 7 • Koyu & hipnotik","badgeClass":"badge-lilac","rootLabel":"Do","stammton":"Majör dizinin 3. modu (Mi'den başlayan Do majör gibi)","formula":"1 · ♭2 · ♭3 · 4 · 5 · ♭6 · ♭7","steps":"½T – T – T – T – ½T – T – T","charNote":"Toniğin hemen üstündeki küçük ikili (♭2, ör. Re♭ → Do)","vamp":"i – ♭II (Dom – Re♭)","desc":"Toniğin hemen bir yarım ton üstüne sürtünme koymak anında gizem ve İspanyol-Doğu esintisi yaratır. O ♭2 karşı konulmaz biçimde kök sese doğru eğilir.","usage":"<strong>Müzikal kullanım:</strong> Flamenkonun ruhu (çoğunlukla büyük üçlüyle <em>frigyen dominant</em> halinde), metal ve djent'in (Metallica), karanlık trap'in ve yüksek gerilimli filmlerin vazgeçilmezi.","notes":"C4,Db4,Eb4,F4,G4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","G4"],["Db3","F4","Ab4"]]},{"id":"locrian","name":"Lokriyen","family":"minor","familyLabel":"Minör ailesi","brightness":"7 / 7 • Eksik & dengesiz","badgeClass":"badge-lilac","rootLabel":"Do","stammton":"Majör dizinin 7. modu (Si'den başlayan Do majör gibi)","formula":"1 · ♭2 · ♭3 · 4 · ♭5 · ♭6 · ♭7","steps":"½T – T – T – ½T – T – T – T","charNote":"Eksik beşli (♭5, ör. Sol♭) + ♭2","vamp":"iø7 – ♭II (Dom7♭5 – Re♭)","desc":"Kendi kök sesi üzerinde kararlı bir tam beşlisi bulunmayan tek diyatonik mod. Bunun yerine tonik akorunun kendisi eksik / yarı eksiktir (m7♭5) ve tedirginlikle yüklüdür.","usage":"<strong>Müzikal kullanım:</strong> Tüm bir parçanın tonu olarak nadirdir (ör. Björk <em>Army of Me</em>, progresif metal), ama cazda yarı eksik akorlar (minör ii–V–i'deki iiø7) ve gerilim sahnelerinde vazgeçilmezdir.","notes":"C4,Db4,Eb4,F4,Gb4,Ab4,Bb4,C5","vampChords":[["C3","Eb4","Gb4","Bb4"],["Db3","F4","Ab4"]]},{"id":"harmonic-minor","name":"Armonik minör (ek varyant)","family":"variant","familyLabel":"Minör varyantı","brightness":"Dramatik • klasik, neoklasik & doğu ezgisi","badgeClass":"badge-peach","rootLabel":"Do","stammton":"7. derecesi yeden sese yükseltilmiş (♭7 → 7) doğal minör","formula":"1 · 2 · ♭3 · 4 · 5 · ♭6 · 7","steps":"T – ½T – T – T – ½T – 1½ – ½T","charNote":"Yeden ses (büyük yedili, 7) + artık ikili atlayışı (♭6 → 7, 3 yarım ton!)","vamp":"i – V7 (Dom – Sol7)","desc":"Eolyenin karanlık ♭6'sını parlak bir büyük yeden sesle (7) birleştirir. İkisi arasında açılan 3 yarım tonluk ifadeli atlayış anında barok dramı, tangoyu veya Doğu süslemelerini çağrıştırır.","usage":"<strong>Müzikal kullanım:</strong> Minör tonlara gerçek bir majör dominant V7 verir (Bach, Mozart, flamenko, Yngwie Malmsteen tarzı neoklasik metal). 5. modu <em>frigyen dominant</em>'ı (Hicaz rengi) üretir.","notes":"C4,D4,Eb4,F4,G4,Ab4,B4,C5","vampChords":[["C3","Eb4","G4"],["G3","B4","D5","F5"]]},{"id":"melodic-minor","name":"Melodik minör (caz minörü)","family":"variant","familyLabel":"Minör varyantı","brightness":"Zarif • kara film, modern caz & fusion","badgeClass":"badge-sage","rootLabel":"Do","stammton":"Yalnızca üçlüsü indirilmiş (♭3) majör diziyle aynı","formula":"1 · 2 · ♭3 · 4 · 5 · 6 · 7","steps":"T – ½T – T – T – T – T – ½T","charNote":"Büyük altılı (♮6) ve yeden sesle (7) birleşen ♭3","vamp":"imMaj7 – IV7 (DomMaj7 – Fa7)","desc":"Kökeninde armonik minörün geniş atlayışını yumuşatmak için çıkışta kullanılır (inişte doğal minöre dönülürdü). Modern caz ise bu yükseltilmiş biçimi bağımsız bir armoni evreni olarak her iki yönde de korur.","usage":"<strong>Müzikal kullanım:</strong> O gizemli kara film rengi (mMaj7) ile lidyen dominant (4. mod) ve altere dizi (7. mod) gibi temel caz renklerinin ana dizisi.","notes":"C4,D4,Eb4,F4,G4,A4,B4,C5","vampChords":[["C3","Eb4","G4","B4"],["F3","A4","C5","Eb5"]]}];
const KEYS_CIRCLE_DATA_TR = [{"id":"key-0","group":"neutral","sigBadge":"0 değiştirici","majorName":"Do majör","minorName":"La minör","rootMidi":60,"minorMidi":57,"accidentalList":"Diyez veya bemol yok (yalnızca beyaz tuşlar)","chords":"I Do · ii Rem · iii Mim · IV Fa · V Sol · vi Lam · vii° Si°","instrumentTip":"Piyanoda, blok flütte ve ses ısıtmada klasik başlangıç noktası"},{"id":"key-1s","group":"sharp","sigBadge":"1 ♯","majorName":"Sol majör","minorName":"Mi minör","rootMidi":55,"minorMidi":52,"accidentalList":"1♯: Fa♯ (Sol'e giden yeden ses)","chords":"I Sol · ii Lam · iii Sim · IV Do · V Re · vi Mim · vii° Fa♯°","instrumentTip":"Yaylılar (boş teller Sol/Re/La/Mi) ve akustik gitar tarafından çok sevilir"},{"id":"key-2s","group":"sharp","sigBadge":"2 ♯","majorName":"Re majör","minorName":"Si minör","rootMidi":62,"minorMidi":59,"accidentalList":"2♯: Fa♯, Do♯","chords":"I Re · ii Mim · iii Fa♯m · IV Sol · V La · vi Sim · vii° Do♯°","instrumentTip":"Parlak ve şenlikli orkestra tonu (barok trompetler, keman, çello)"},{"id":"key-3s","group":"sharp","sigBadge":"3 ♯","majorName":"La majör","minorName":"Fa♯ minör","rootMidi":57,"minorMidi":54,"accidentalList":"3♯: Fa♯, Do♯, Sol♯","chords":"I La · ii Sim · iii Do♯m · IV Re · V Mi · vi Fa♯m · vii° Sol♯°","instrumentTip":"Hem gitarda hem yaylılarda açık, ışıltılı ve akıcı"},{"id":"key-4s","group":"sharp","sigBadge":"4 ♯","majorName":"Mi majör","minorName":"Do♯ minör","rootMidi":64,"minorMidi":61,"accidentalList":"4♯: Fa♯, Do♯, Sol♯, Re♯","chords":"I Mi · ii Fa♯m · iii Sol♯m · IV La · V Si · vi Do♯m · vii° Re♯°","instrumentTip":"Elektro gitar, blues ve rock'ın şaşmaz imzası (boş kalın Mi teli)"},{"id":"key-5s","group":"sharp","sigBadge":"5 ♯ / 7 ♭","majorName":"Si majör (= Do♭ majör)","minorName":"Sol♯ minör (= La♭ minör)","rootMidi":59,"minorMidi":56,"accidentalList":"5♯: Fa♯, Do♯, Sol♯, Re♯, La♯ (7♭'li Do♭ majörün anarmoniği)","chords":"I Si · ii Do♯m · iii Re♯m · IV Mi · V Fa♯ · vi Sol♯m · vii° La♯°","instrumentTip":"5 siyah tuşun hepsi elin doğal şekline uyduğu için piyanoda şaşırtıcı biçimde rahattır"},{"id":"key-6","group":"sharp","sigBadge":"6 ♯ / 6 ♭","majorName":"Fa♯ majör / Sol♭ majör","minorName":"Re♯ minör / Mi♭ minör","rootMidi":54,"minorMidi":51,"accidentalList":"6♯ (Fa♯, Do♯, Sol♯, Re♯, La♯, Mi♯) veya 6♭ (Si♭, Mi♭, La♭, Re♭, Sol♭, Do♭)","chords":"I Fa♯/Sol♭ · ii Sol♯m/La♭m · iii La♯m/Si♭m · IV Si/Do♭ · V Do♯/Re♭ · vi Re♯m/Mi♭m · vii° Mi♯°/Fa°","instrumentTip":"Çemberde Do majörün tam karşısında (triton kutbu!). Anarmonik kavşak"},{"id":"key-5f","group":"flat","sigBadge":"5 ♭ / 7 ♯","majorName":"Re♭ majör (= Do♯ majör)","minorName":"Si♭ minör (= La♯ minör)","rootMidi":61,"minorMidi":58,"accidentalList":"5♭: Si♭, Mi♭, La♭, Re♭, Sol♭ (7♯'li Do♯ majörün anarmoniği)","chords":"I Re♭ · ii Mi♭m · iii Fam · IV Sol♭ · V La♭ · vi Si♭m · vii° Do°","instrumentTip":"Romantik piyanoda, soul ve caz baladlarında çok sevilir (siyah tuşlar altında kadifemsi)"},{"id":"key-4f","group":"flat","sigBadge":"4 ♭","majorName":"La♭ majör","minorName":"Fa minör","rootMidi":56,"minorMidi":53,"accidentalList":"4♭: Si♭, Mi♭, La♭, Re♭","chords":"I La♭ · ii Si♭m · iii Dom · IV Re♭ · V Mi♭ · vi Fam · vii° Sol°","instrumentTip":"Caz standartlarının, üflemeli armonilerinin ve R&B/pop baladlarının büyük yıldızı"},{"id":"key-3f","group":"flat","sigBadge":"3 ♭","majorName":"Mi♭ majör","minorName":"Do minör","rootMidi":63,"minorMidi":60,"accidentalList":"3♭: Si♭, Mi♭, La♭","chords":"I Mi♭ · ii Fam · iii Solm · IV La♭ · V Si♭ · vi Dom · vii° Re°","instrumentTip":"Kahramanca senfonik ton (Beethoven'ın Eroica'sı); alto saksafon ve bakırlar için ideal"},{"id":"key-2f","group":"flat","sigBadge":"2 ♭","majorName":"Si♭ majör","minorName":"Sol minör","rootMidi":58,"minorMidi":55,"accidentalList":"2♭: Si♭, Mi♭","chords":"I Si♭ · ii Dom · iii Rem · IV Mi♭ · V Fa · vi Solm · vii° La°","instrumentTip":"Cazın, big band'lerin, bandoların ve Si♭ trompet ile klarnetlerin kraliçe tonu"},{"id":"key-1f","group":"flat","sigBadge":"1 ♭","majorName":"Fa majör","minorName":"Re minör","rootMidi":53,"minorMidi":62,"accidentalList":"1♭: Si♭ (natürel Si, Si♭'e iner)","chords":"I Fa · ii Solm · iii Lam · IV Si♭ · V Do · vi Rem · vii° Mi°","instrumentTip":"Yumuşak ve pastoral tını; kornolar, flütler ve korolar için doğal ve rahat ses aralığı"}];
const CIRCLE_OF_FIFTHS_TR_DATA = {"C":{"sig":"0 değiştirici","major":"Do majör","minor":"La minör","enharmonic":"","acc":"Diyez veya bemol yok (yalnızca piyanonun beyaz tuşları)","trick":"Çemberin saat 12 sıfır noktası: tüm doğal notalar referans oluşturur.","vibe":"Açık ve nötr: başlangıç, koro ve nota okuma için ideal."},"G":{"sig":"1 diyez (♯)","major":"Sol majör","minor":"Mi minör","enharmonic":"","acc":"1♯: Fa♯ (Sol'e giden yeden ses)","trick":"Son diyez (Fa♯) + 1 yarım ton yukarı = Sol majör.","vibe":"Akustik gitar, yaylılar ve folk/pop'ta açık ve tınlayıcı."},"D":{"sig":"2 diyez (♯)","major":"Re majör","minor":"Si minör","enharmonic":"","acc":"2♯: Fa♯, Do♯","trick":"Son diyez = Do♯ → bir yarım ton üstü = Re majör.","vibe":"Yaylılar, rock ve orkestra için parlak bir tonalite."},"A":{"sig":"3 diyez (♯)","major":"La majör","minor":"Fa♯ minör","enharmonic":"","acc":"3♯: Fa♯, Do♯, Sol♯","trick":"Son diyez = Sol♯ → bir yarım ton üstü = La majör.","vibe":"Gitar, keman ve vokalde sıcak ve ışıltılı."},"E":{"sig":"4 diyez (♯)","major":"Mi majör","minor":"Do♯ minör","enharmonic":"","acc":"4♯: Fa♯, Do♯, Sol♯, Re♯","trick":"Son diyez = Re♯ → bir yarım ton üstü = Mi majör.","vibe":"Elektro gitar, blues ve klasik rock'ın krallığı."},"B":{"sig":"5 diyez (♯) / 7♭","major":"Si majör","minor":"Sol♯ minör","enharmonic":"Anarmonik: Do♭ majör (7♭) / La♭ minör","acc":"5♯: Fa♯, Do♯, Sol♯, Re♯, La♯","trick":"Son diyez = La♯ → bir yarım ton üstü = Si majör.","vibe":"Piyanoda parmakların altına son derece doğal oturur (5 siyah tuşun tümünü kullanır)."},"F#":{"sig":"6 diyez / 6 bemol","major":"Fa♯ majör","minor":"Re♯ / Mi♭ minör","enharmonic":"Saat 6 anarmonik köprüsü: Fa♯ majör (6♯) birebir Sol♭ majör (6♭: Sol♭–La♭–Si♭–Do♭–Re♭–Mi♭–Fa) ile aynı tınlar.","acc":"6♯: Fa♯, Do♯, Sol♯, Re♯, La♯, Mi♯  (veya 6♭: Si♭, Mi♭, La♭, Re♭, Sol♭, Do♭)","trick":"Do majörün tam karşısında (triton kutbu!): buradan sonra bemolleri okumak çoğu zaman daha rahattır.","vibe":"Gospel, R&B ve izlenimci müzikte çok sevilen zengin ve parıltılı renk."},"Db":{"sig":"5 bemol (♭) / 7♯","major":"Re♭ majör","minor":"Si♭ minör","enharmonic":"Anarmonik: Do♯ majör (7♯) / La♯ minör","acc":"5♭: Si♭, Mi♭, La♭, Re♭, Sol♭","trick":"Sondan bir önceki bemol Re♭ → Re♭ majör!","vibe":"Caz piyanistlerinin ve baladların bayıldığı kadifemsi, romantik tını."},"Ab":{"sig":"4 bemol (♭)","major":"La♭ majör","minor":"Fa minör","enharmonic":"","acc":"4♭: Si♭, Mi♭, La♭, Re♭","trick":"Sondan bir önceki bemol = La♭ → La♭ majör.","vibe":"Yumuşak ve geniş: caz standartlarının, soul'un ve üflemeli armonilerinin klasiği."},"Eb":{"sig":"3 bemol (♭)","major":"Mi♭ majör","minor":"Do minör","enharmonic":"","acc":"3♭: Si♭, Mi♭, La♭","trick":"Sondan bir önceki bemol = Mi♭ → Mi♭ majör.","vibe":"Bakır üflemeliler, alto saksafon ve senfoni için asil, kahramanca ton."},"Bb":{"sig":"2 bemol (♭)","major":"Si♭ majör","minor":"Sol minör","enharmonic":"","acc":"2♭: Si♭, Mi♭","trick":"Sondan bir önceki bemol = Si♭ → Si♭ majör.","vibe":"Big band, trompet, klarnet ve modern cazın kraliçe tonu."},"F":{"sig":"1 bemol (♭)","major":"Fa majör","minor":"Re minör","enharmonic":"","acc":"1♭: Si♭ (natürel Si, Si♭'e iner)","trick":"Doğrudan akılda tutulacak tek ton: donanımda tek bemol her zaman Fa majördür.","vibe":"Korolar, kornolar ve folk baladlarınca sevilen sıcak, pastoral tonalite."}};
const CIRCLE_ROLES_TR = {"major":{"I":"Tonik","ii":"Üst-tonik","iii":"Mediyant","IV":"Subdom.","V":"Dominant","V7":"Dom. 7'li","vi":"İlgili min.","vii°":"Eksik yeden"},"minor":{"i":"Min. tonik","ii°":"Eksik","III":"İlgili maj.","iv":"Min. subdom.","v":"Doğal dom.","V7":"Arm. dom. 7","VI":"Üst-dom.","VII":"Alt-tonik"}};
registerKnowledgeBundle("tr",{"data":{"intervalEncyclopedia":INTERVAL_ENCYCLOPEDIA_TR,"cadenceEncyclopedia":CADENCE_ENCYCLOPEDIA_TR,"cadencesReferenceCopy":CADENCES_REFERENCE_COPY_TR,"chordsEncyclopedia":CHORDS_ENCYCLOPEDIA_TR,"chordsReferenceCopy":CHORDS_REFERENCE_COPY_TR,"productionReferenceCopy":PRODUCTION_REFERENCE_COPY_TR,"melodyReferenceCopy":MELODY_REFERENCE_COPY_TR,"counterpointReferenceCopy":COUNTERPOINT_REFERENCE_COPY_TR,"intonationReferenceCopy":INTONATION_REFERENCE_COPY_TR,"tablatureReferenceCopy":TABLATURE_REFERENCE_COPY_TR,"solfegeSteps":SOLFEGE_STEPS_TR,"solfegeStepsMinor":SOLFEGE_STEPS_MINOR_TR,"knowledgeArticles":KNOWLEDGE_ARTICLES_TR,"physicsWaveExplanations":PHYSICS_WAVE_EXPLANATIONS_TR,"physicsOvertones":PHYSICS_OVERTONES_TR,"categoryHelpGuides":CATEGORY_HELP_GUIDES_TR,"rhythmInstruments":RHYTHM_INSTRUMENTS_DATA_TR,"instrumentModules":INSTRUMENT_MODULES_DATA_TR,"modesEncyclopedia":MODES_ENCYCLOPEDIA_TR,"keysCircleData":KEYS_CIRCLE_DATA_TR},"renderers":{"arranging":renderArrangingReferenceHTML_TR,"circleOfFifthsTheory":renderCircleOfFifthsTheoryHTML_TR,"instrumentModule":renderInstrumentModuleHTML_TR,"intervalNamingGuide":getIntervalNamingGuideHTML_TR,"keys":renderKeysReferenceHTML_TR,"modes":renderModesReferenceHTML_TR,"notation":renderNotationReferenceHTML_TR,"physics":renderPhysicsReferenceHTML_TR,"rhythmInstruments":renderRhythmInstrumentsHTML_TR,"rhythm":renderRhythmReferenceHTML_TR,"singAndPlay":renderSingAndPlayReferenceHTML_TR,"vocals":renderVocalsReferenceHTML_TR},"circleData":CIRCLE_OF_FIFTHS_TR_DATA,"circleRoles":CIRCLE_ROLES_TR});
