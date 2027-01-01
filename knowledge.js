/**
 * Lauscher • Wissens-Datenbank, Interaktive Referenzseiten & Artikel
 * Kombiniert Musiktheorie, Popmusik-Referenzen, Akustik/Physik und direkte Hörbeispiele.
 */
"use strict";

const LOCALIZED_KNOWLEDGE_BY_LANG = {};

function registerKnowledgeBundle(langCode, bundle) {
  if (!langCode || !bundle || typeof bundle !== "object") return;
  const prev = LOCALIZED_KNOWLEDGE_BY_LANG[langCode] || {};
  LOCALIZED_KNOWLEDGE_BY_LANG[langCode] = {
    data: { ...(prev.data || {}), ...(bundle.data || {}) },
    renderers: { ...(prev.renderers || {}), ...(bundle.renderers || {}) },
    circleData: bundle.circleData ? { ...(prev.circleData || {}), ...bundle.circleData } : prev.circleData,
    circleRoles: bundle.circleRoles ? { ...(prev.circleRoles || {}), ...bundle.circleRoles } : prev.circleRoles
  };
}

// Nachladen der Wissens-Sprachen (alle Sprachen inkl. DE/EN). index.html führt sie als
// Platzhalter auf (type="text/plain" mit data-lazy-lang und data-lazy-src); im Mobile-Bundle sind sie
// bereits eingebettet (dann gibt es keine solchen Platzhalter und hier passiert nichts).
// knowledge-de.js enthält neben den deutschen Texten die gemeinsamen Struktur-Kataloge (Artikel-Reihenfolge,
// Quintenzirkel-Rad, Rhythmus-Muster, Instrumenten-Grunddaten) und wird deshalb bei Bedarf immer mitgeladen.
const _knowledgeLazyLoads = {};

function isKnowledgeBaseLoaded() {
  return Boolean(LOCALIZED_KNOWLEDGE_BY_LANG.de);
}

function isKnowledgeLanguageLoaded(lang) {
  const code = typeof normalizeAppLanguage === "function" ? normalizeAppLanguage(lang) : (lang || "de");
  return Boolean(LOCALIZED_KNOWLEDGE_BY_LANG[code]);
}

function loadSingleKnowledgeLangScript(lang, onLoaded) {
  if (LOCALIZED_KNOWLEDGE_BY_LANG[lang]) return false;
  if (typeof document === "undefined" || !document.querySelector) return false;
  const placeholder = document.querySelector(`script[data-lazy-lang="${lang}"][data-lazy-src]`);
  if (!placeholder) return false;
  const entry = _knowledgeLazyLoads[lang];
  if (entry?.done) return false;
  if (!entry) {
    const record = { done: false, callbacks: [] };
    _knowledgeLazyLoads[lang] = record;
    const script = document.createElement("script");
    script.src = placeholder.getAttribute("data-lazy-src");
    script.async = true;
    script.onload = () => {
      record.done = true;
      record.callbacks.splice(0).forEach(fn => {
        try { fn(lang); } catch (err) { console.warn("Wissens-Ansicht nach Nachladen:", err); }
      });
    };
    script.onerror = () => {
      // Beim nächsten Sprachwechsel bzw. Start erneut versuchen (z. B. offline ohne Cache)
      delete _knowledgeLazyLoads[lang];
      script.remove?.();
    };
    document.head.appendChild(script);
  }
  if (typeof onLoaded === "function") _knowledgeLazyLoads[lang].callbacks.push(onLoaded);
  return true;
}

/**
 * Lädt die Wissenstexte einer Sprache (und bei Bedarf zuerst die Basis-Struktur aus DE) nach.
 * Ruft onLoaded auf, sobald alle benötigten Pakete geladen sind.
 */
function ensureKnowledgeLanguageLoaded(lang, onLoaded) {
  if (typeof document === "undefined" || !document.querySelector) return false;
  const code = typeof normalizeAppLanguage === "function" ? normalizeAppLanguage(lang) : (lang || "de");
  const needBase = !isKnowledgeBaseLoaded() && Boolean(document.querySelector('script[data-lazy-lang="de"][data-lazy-src]'));
  const needLang = code !== "de" && !isKnowledgeLanguageLoaded(code) && Boolean(document.querySelector(`script[data-lazy-lang="${code}"][data-lazy-src]`));
  if (!needBase && !needLang) return false;

  if (needBase && needLang) {
    let remaining = 2;
    const stepDone = () => {
      remaining -= 1;
      if (remaining === 0 && typeof onLoaded === "function") {
        try { onLoaded(code); } catch (err) { console.warn("Wissens-Ansicht nach Nachladen:", err); }
      }
    };
    const startedBase = loadSingleKnowledgeLangScript("de", stepDone);
    if (!startedBase) remaining -= 1;
    const startedLang = loadSingleKnowledgeLangScript(code, stepDone);
    if (!startedLang) remaining -= 1;
    if (remaining === 0 && typeof onLoaded === "function") {
      try { onLoaded(code); } catch (err) { console.warn("Wissens-Ansicht nach Nachladen:", err); }
    }
    return startedBase || startedLang;
  }

  const target = needBase ? "de" : code;
  return loadSingleKnowledgeLangScript(target, () => {
    if (typeof onLoaded === "function") {
      try { onLoaded(code); } catch (err) { console.warn("Wissens-Ansicht nach Nachladen:", err); }
    }
  });
}

// Wissenstexte in der Typografie der Sprache, z. B. Französisch mit geschützten Leerzeichen vor : ; ! ? » (LANGUAGE_TYPOGRAPHY in i18n.js)
function knowledgeTypography(value, lang) {
  return typeof applyLanguageTypographyDeep === "function" ? applyLanguageTypographyDeep(value, lang) : value;
}

function pickLocalizedKnowledgeData(dataKey) {
  const lang = typeof getAppLanguage === "function" ? getAppLanguage() : "de";
  const value = LOCALIZED_KNOWLEDGE_BY_LANG[lang]?.data?.[dataKey];
  if (value != null) return knowledgeTypography(value, lang);
  const fallback = LOCALIZED_KNOWLEDGE_BY_LANG.en?.data?.[dataKey] ?? LOCALIZED_KNOWLEDGE_BY_LANG.de?.data?.[dataKey];
  return fallback !== undefined ? fallback : null;
}

function resolveLocalizedKnowledgeRender(renderKey, ...args) {
  const lang = typeof getAppLanguage === "function" ? getAppLanguage() : "de";
  const render = LOCALIZED_KNOWLEDGE_BY_LANG[lang]?.renderers?.[renderKey];
  if (render) return knowledgeTypography(render(...args), lang);
  const fallback = LOCALIZED_KNOWLEDGE_BY_LANG.en?.renderers?.[renderKey] || LOCALIZED_KNOWLEDGE_BY_LANG.de?.renderers?.[renderKey];
  return typeof fallback === "function" ? fallback(...args) : "";
}

function renderRelatedArticleLink(id) {
  const article = getLocalizedKnowledgeArticles().find(item => item.id === id);
  return article
    ? `<button type="button" class="btn-tool" data-open-article-link="${escapeHtml(id)}">${escapeHtml(article.title)} →</button>`
    : "";
}

function renderMusicalFormDemo(key, parts) {
  const chips = parts.map(part => {
    const label = part.split(":")[0];
    const tone = ["B", "2", "IV"].includes(label) ? "peach" : ["C", "→", "V"].includes(label) ? "lilac" : label === "D" ? "plain" : "sage";
    return `<span class="form-part tag-${tone}">${label}</span>`;
  }).join(" ");
  return `
      <button type="button" class="btn-tool form-demo" data-play-melody-demo="form-${key}">
        <span class="demo-action">${escapeHtml(tr("Abspielen", "Play"))}</span>
        <span dir="ltr" class="form-parts${key === "blues" ? " form-parts-bars" : ""}">${chips}</span>
      </button>`;
}

function renderMusicalFormArticle(copy) {
  // Als text()-Karten am Artikel, damit der Übersetzungs-Batch sie findet und Englisch einspringt.
  const { extraCopy } = getLocalizedKnowledgeArticles().find(item => item.id === "art-musical-form");
  const songLink = `
      <p>${escapeHtml(extraCopy.verseChorus)}</p>
      <button type="button" class="btn-tool" data-jump-ref="melody">${escapeHtml(copy.more)} →</button>`;
  const renderExample = (key, parts) => {
    const [title, description] = extraCopy[key] || copy[key];
    return `
      <h3>${escapeHtml(title)}</h3>
      <p>${escapeHtml(description)}</p>${renderMusicalFormDemo(key, parts)}`;
  };
  // Nach diesen Beispielen folgt noch etwas: der Weg zur Songform bzw. der Blues als zweites AAB.
  const after = { aaba: songLink, bar: renderExample("blues", BLUES_FORM_BARS) };
  const examples = Object.entries(MUSICAL_FORM_EXAMPLES)
    .map(([key, parts]) => renderExample(key, parts) + (after[key] || "")).join("");
  const [sentenceTitle, sentence, sentencePlay] = extraCopy.sentence;
  const sonataDemos = Object.entries(SONATA_FORM_EXAMPLES);
  return `
    <div class="article-body">
      <h2>${escapeHtml(copy.heading)}</h2>
      <p class="article-lead">${escapeHtml(copy.lead)}</p>
      <div class="article-highlight-box">
        <h3>${escapeHtml(copy.periodTitle)}</h3>
        <p>${escapeHtml(copy.period)}</p>
        <button type="button" class="btn-tool" data-play-melody-demo="period">${escapeHtml(copy.periodPlay)}</button>
        <h3>${escapeHtml(sentenceTitle)}</h3>
        <p>${escapeHtml(sentence)}</p>
        <button type="button" class="btn-tool" data-play-melody-demo="sentence">${escapeHtml(sentencePlay)}</button>
      </div>
      <p>${escapeHtml(copy.letters)}</p>
      ${examples}
      <h3>${escapeHtml(copy.sonataTitle)}</h3>
      <p>${escapeHtml(copy.sonata)}</p>
      <p>${escapeHtml(extraCopy.sonataKey)}</p>
      <ol class="article-steps-list">
        ${copy.stages.map(([label, text], i) => `<li><strong>${escapeHtml(label)}</strong> ${escapeHtml(text)}${renderMusicalFormDemo(...sonataDemos[i])}</li>`).join("")}
      </ol>
      <p>${escapeHtml(extraCopy.sonataCompare)}</p>
      <div class="article-highlight-box">
        <h3>${escapeHtml(copy.tipTitle)}</h3>
        <p>${escapeHtml(copy.tip)}</p>
        ${renderRelatedArticleLink("art-musical-genres")}
        ${renderRelatedArticleLink("art-music-history")}
      </div>
    </div>`;
}

// Die Werktitel bleiben im Original, Namen stehen auf Deutsch in der üblichen Form (Strawinsky, Händel).
// Die Hörknöpfe spielen eigene Miniaturen.
function renderMusicHistoryArticle(copy) {
  const sections = MUSIC_HISTORY_PERIODS.map(({ key, years, composer, composerDe, work }) => {
    const [title, body, cue] = copy[key];
    return `
      <section class="k-meta-box">
        <h3 class="k-card-top-row">
          <span>${escapeHtml(title)}</span>
          <span class="k-card-tag tag-lilac">${years ? `<bdi dir="ltr">${years}</bdi>` : escapeHtml(copy.since)}</span>
        </h3>
        <p>${escapeHtml(body)}</p>
        <button type="button" class="btn-tool" data-play-melody-demo="history-${key}"><span class="demo-action">${escapeHtml(tr("Abspielen", "Play"))}</span> · ${escapeHtml(cue)}</button>
        <p><strong>${escapeHtml(copy.listen)}</strong> <bdi dir="ltr">${escapeHtml(getAppLanguage() === "de" && composerDe || composer)}</bdi><br>
          <bdi dir="ltr"><em>${escapeHtml(work)}</em></bdi></p>
      </section>`;
  }).join("");
  return `
    <div class="article-body">
      <h2>${escapeHtml(copy.heading)}</h2>
      <p class="article-lead">${escapeHtml(copy.lead)}</p>
      <p>${escapeHtml(copy.examples)}</p>
      ${sections}
      <div class="article-highlight-box">
        <h3>${escapeHtml(copy.tipTitle)}</h3>
        <p>${escapeHtml(copy.tip)}</p>
        ${renderRelatedArticleLink("art-musical-form")}
        ${renderRelatedArticleLink("art-musical-genres")}
        <button type="button" class="btn-tool" data-open-article-link="art-world-music-cultures">${escapeHtml(copy.world)} →</button>
      </div>
    </div>`;
}

// Die Werktipps behalten die Originaltitel. Die Sprachangabe dient auch der
// Vorlesefunktion, reine Katalognummern folgen der eingestellten Sprache.
function renderMusicalGenresArticle(copy) {
  const sections = Object.entries(MUSICAL_GENRE_GROUPS).map(([group, entries]) => `
    <h3>${escapeHtml(copy[group])}</h3>
    ${entries.map(({ key, work, workDe, lang }) => {
      const [name, description, cue] = copy[key];
      return `
        <section class="k-meta-box genre-entry">
          <h4>${escapeHtml(name)}</h4>
          <p>${escapeHtml(description)}</p>
          ${cue ? `<button type="button" class="btn-tool" data-play-melody-demo="genre-${key}"><span class="demo-action">${escapeHtml(tr("Abspielen", "Play"))}</span> · ${escapeHtml(cue)}</button>` : ""}
          <p><strong>${escapeHtml(copy.listen)}</strong></p>
          <p${lang ? ` lang="${lang}"` : ""}><bdi dir="ltr">${escapeHtml(getAppLanguage() === "de" && workDe || work)}</bdi></p>
        </section>`;
    }).join("")}`).join("");
  return `
    <div class="article-body">
      <h2>${escapeHtml(copy.heading)}</h2>
      <p class="article-lead">${escapeHtml(copy.lead)}</p>
      <div class="article-highlight-box">
        <h3>${escapeHtml(copy.exampleTitle)}</h3>
        <p>${escapeHtml(copy.example)}</p>
      </div>
      <p>${escapeHtml(copy.demos)}</p>
      ${sections}
      <div class="article-highlight-box">
        <h3>${escapeHtml(copy.tipTitle)}</h3>
        <p>${escapeHtml(copy.tip)}</p>
        <button type="button" class="btn-tool" data-jump-ref="ensembles">${escapeHtml(copy.more)} →</button>
        ${renderRelatedArticleLink("art-musical-form")}
        ${renderRelatedArticleLink("art-music-history")}
      </div>
    </div>`;
}

/**
 * Erklärtexte und Teilton-Daten für das vertiefte Modul „Physik & Klang“
 */
function renderPhysicsReferenceHTML() {
  return resolveLocalizedKnowledgeRender("physics");
}

/** Kopf einer Wissenskarte mit Abschnitt, Stichwort und Überschrift aus copy.secNTag, secNChip und secNTitle. */
function renderKnowledgeCardHeadHTML(copy, sec, tone, chipAttr = "") {
  return `
        <div class="k-card-top-row">
          <span class="k-card-tag tag-${tone}">${copy[`sec${sec}Tag`]}</span>
          <span class="k-ratio-chip"${chipAttr}>${copy[`sec${sec}Chip`]}</span>
        </div>
        <h4>${copy[`sec${sec}Title`]}</h4>`;
}

function getLocalizedRhythmReferenceCopy() {
  return pickLocalizedKnowledgeData("rhythmReferenceCopy");
}

function renderRhythmReferenceHTML() {
  const copy = getLocalizedRhythmReferenceCopy();
  return `
      <!-- 1. Puls & Taktarten -->
      <article class="knowledge-card">
        ${renderKnowledgeCardHeadHTML(copy, 1, "peach")}
        <p>${copy.sec1Lead}</p>
        ${renderKnowledgeFigureHTML("rhythm-meter")}
      </article>

      <!-- 2. Notenwerte & Punktierung -->
      <article class="knowledge-card">
        ${renderKnowledgeCardHeadHTML(copy, 2, "sage")}
        <p>${copy.sec2Lead}</p>
        ${renderKnowledgeFigureHTML("rhythm-values")}
        <h5>${copy.sec2DotTitle}</h5>
        ${renderKnowledgeFigureHTML("rhythm-dot")}
      </article>

      <!-- 3. Das Rhythmus-Rad (interaktiv) -->
      <article class="knowledge-card rhythm-wheel-card" data-rhythm-wheel-card>
        ${renderKnowledgeCardHeadHTML(copy, 3, "lilac")}
        <p>${copy.sec3Lead}</p>
        <div class="rhythm-wheel-mount" data-rhythm-wheel-mount></div>
      </article>

      <!-- 4. Backbeat, Synkope & Swing -->
      <article class="knowledge-card">
        ${renderKnowledgeCardHeadHTML(copy, 4, "peach")}
        <p>${copy.sec4Lead}</p>
        ${renderKnowledgeFigureHTML("rhythm-groove")}
      </article>

      <!-- 5. Polyrhythmik -->
      <article class="knowledge-card">
        ${renderKnowledgeCardHeadHTML(copy, 5, "sage")}
        <p>${copy.sec5Lead}</p>
        ${renderKnowledgeFigureHTML("rhythm-poly")}
        <p>${copy.sec5After}</p>
      </article>
  `;
}

function getInstrumentTagTone(tagClass) {
  if (tagClass === "tag-sage") return "tone-sage";
  if (tagClass === "tag-lilac") return "tone-lilac";
  return "tone-peach";
}

function renderInstrumentDemoButtonsHTML(demos, rhythmKey, btnLabel, ensembleKey) {
  const btns = [];
  if (Array.isArray(demos) && demos.length) {
    demos.forEach(d => {
      if (d.ensembleKey) {
        btns.push(`<button type="button" class="btn-tool" data-play-ensemble="${d.ensembleKey}">▶ ${d.label}</button>`);
      } else if (d.rhythmKey) {
        btns.push(`<button type="button" class="btn-tool" data-play-rhythm="${d.rhythmKey}">▶ ${d.label}</button>`);
      } else {
        const artAttr = d.articulation ? ` data-articulation="${d.articulation}"` : "";
        btns.push(`<button type="button" class="btn-tool" data-play-inst="true" data-style="${d.style}" data-notes="${d.notes}" data-dur="${d.dur}" data-step="${d.step}"${artAttr}>▶ ${d.label}</button>`);
      }
    });
  } else if (ensembleKey && btnLabel) {
    btns.push(`<button type="button" class="btn-tool" data-play-ensemble="${ensembleKey}">▶ ${btnLabel}</button>`);
  } else if (rhythmKey && btnLabel) {
    btns.push(`<button type="button" class="btn-tool" data-play-rhythm="${rhythmKey}">▶ ${btnLabel}</button>`);
  }
  return btns.length ? `<div class="k-btn-row">${btns.join("")}</div>` : "";
}

function renderRhythmInstrumentsHTML(filterCat = "all") {
  const localizedList = typeof getLocalizedRhythmInstrumentsData === "function"
    ? getLocalizedRhythmInstrumentsData()
    : RHYTHM_INSTRUMENTS_DATA;
  const baseList = RHYTHM_INSTRUMENTS_DATA;
  const merged = localizedList.map((item, idx) => {
    const base = baseList[idx] || {};
    return {
      ...base,
      ...item,
      icon: item.icon || base.icon || "inst-percussion",
      tagClass: item.tagClass || base.tagClass || "tag-sage",
      rhythmKey: item.rhythmKey || base.rhythmKey,
      ensembleKey: item.ensembleKey || base.ensembleKey,
      demos: Array.isArray(item.demos) && item.demos.length
        ? item.demos.map((d, dIdx) => ({ ...(base.demos?.[dIdx] || {}), ...d }))
        : base.demos
    };
  });

  const list = filterCat === "all"
    ? merged
    : merged.filter(i => i.category === filterCat);

  const roleLabel = tr("Rolle:", "Role:", {
    fr: "Rôle :", es: "Rol:", it: "Ruolo:", nl: "Rol:", da: "Rolle:", no: "Rolle:", pl: "Rola:", cs: "Role:",
    tr: "Rolü:", uk: "Роль:", ur: "کردار:", ar: "الدور:", sv: "Roll:", el: "Ρόλος:", fi: "Rooli:", pt: "Papel:", ja: "役割：", ko: "역할:", hu: "Szerep:"
  });
  const earLabel = tr("Woran du es hörst:", "How to spot it by ear:", {
    fr: "À l’oreille :", es: "Cómo reconocerlo:", it: "Come riconoscerlo:", nl: "Waaraan je het hoort:", da: "Sådan hører du det:", no: "Slik hører du det:", pl: "Po czym je rozpoznać:", cs: "Podle čeho to poznáš:",
    tr: "Kulakla nasıl tanırsın:", uk: "Як упізнати на слух:", ur: "کان سے کیسے پہچانیں:", ar: "كيف تميّزه بالسماع:", sv: "Så hör du det:", el: "Πώς το αναγνωρίζεις με το αυτί:", fi: "Näin tunnistat sen:", pt: "Como reconhecer de ouvido:", ja: "耳での聴き分け方：", ko: "귀로 알아듣는 법:", hu: "Miről ismered fel:"
  });

  const ensembleCard = filterCat === "all" ? `
    <div class="article-highlight-box" style="margin-bottom:0.2rem;">
      <h4>${tr("So teilen sich Instrumente einen Groove (Frequenz-Arbeitsteilung):", "How instruments share a groove (frequency teamwork):", {
        fr: "Comment les instruments se partagent un groove (répartition des fréquences) :",
        es: "Cómo se reparten un groove los instrumentos (división de frecuencias):",
        it: "Come gli strumenti si dividono un groove (spazio di frequenza):", nl: "Zo verdelen instrumenten een groove (frequentieverdeling):",
        da: "Sådan deler instrumenter på et groove (frekvensfordeling):",
        no: "Slik deler instrumenter på en groove (frekvensfordeling):",
        pl: "Jak instrumenty dzielą między sobą groove (podział pasm):",
        cs: "Tak se nástroje dělí o groove (rozdělení frekvencí):",
        tr: "Enstrümanlar bir groove’u nasıl paylaşır (frekans paylaşımı):",
        uk: "Як інструменти ділять ґрув (розподіл частот):",
        ur: "ساز ایک گروو کو آپس میں کیسے بانٹتے ہیں (فریکوئنسی کی تقسیم):",
        ar: "كيف تتقاسم الآلات الإيقاع (توزيع الترددات):",
        sv: "Så delar instrumenten på en groove (samspel i frekvenserna):",
        el: "Πώς τα όργανα μοιράζονται ένα γκρουβ (συνεργασία συχνοτήτων):",
        fi: "Näin soittimet jakavat grooven (taajuuksien yhteispeli):",
        pt: "Como os instrumentos dividem uma levada (trabalho em equipe nas frequências):",
        ja: "楽器がグルーヴを分け合う仕組み（周波数の役割分担）：",
        ko: "악기들이 그루브를 나누는 방법 (주파수 역할 분담):",
        hu: "Így osztoznak a hangszerek egy groove-on (frekvenciák szerint):"
      })}</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-dark); line-height:1.4;">
        ${tr("Jedes Rhythmus-Instrument belegt seinen eigenen Klangraum, damit kein Matsch entsteht: <strong>Kick</strong> ganz unten, <strong>Snare</strong> in der knackigen Mitte, <strong>Hi-Hat &amp; Shaker</strong> ganz oben in den Höhen.",
          "Every rhythm instrument occupies its own frequency lane so the groove stays crisp: <strong>kick</strong> at the bottom, <strong>snare</strong> in the punchy midrange, <strong>hi-hat &amp; shaker</strong> sparkling on top.", {
          fr: "Chaque instrument occupe son propre espace sonore pour éviter la bouillie : <strong>grosse caisse</strong> tout en bas, <strong>caisse claire</strong> dans le médium percutant, <strong>charleston &amp; shaker</strong> tout en haut.",
          es: "Cada instrumento ocupa su propio espacio sonoro para evitar barro: <strong>bombo</strong> abajo, <strong>caja</strong> en los medios con pegada, <strong>hi-hat y shaker</strong> arriba.",
          it: "Ogni strumento occupa la propria fascia di frequenza: <strong>cassa</strong> in basso, <strong>rullante</strong> nei medi incisivi, <strong>hi-hat e shaker</strong> in alto.", nl: "Elk instrument heeft zijn eigen klankruimte om een brei te voorkomen: <strong>kick</strong> helemaal onderin, <strong>snare</strong> in het krachtige midden en <strong>hi-hat &amp; shaker</strong> helemaal bovenin.",
          da: "Hvert rytmeinstrument har sit eget frekvensområde så groovet forbliver tydelig: <strong>stortromme</strong> nederst, <strong>lilletromme</strong> i den slagkraftige mellemtone og <strong>hi-hat &amp; shaker</strong> øverst.",
          no: "Hvert rytmeinstrument har sitt eget frekvensområde slik at grooven forblir tydelig: <strong>basstromme</strong> nederst, <strong>skarptromme</strong> i den slagkraftige mellomtonen og <strong>hi-hat &amp; shaker</strong> øverst.",
          pl: "Każdy instrument zajmuje własne pasmo: <strong>stopa</strong> na samym dole, <strong>werbel</strong> w wyrazistym środku, a <strong>hi-hat i shaker</strong> na samej górze.",
          cs: "Každý rytmický nástroj má svůj vlastní zvukový prostor, aby se zvuk neslil: <strong>kopák</strong> úplně dole, <strong>malý buben</strong> v úderném středu, <strong>hi-hat a shaker</strong> úplně nahoře ve výškách.",
          tr: "Her ritim enstrümanı kendi frekans alanında kalır: <strong>kick</strong> en altta, <strong>trampet</strong> orta bölgede, <strong>hi-hat ve shaker</strong> en tizde.",
          uk: "Кожен ударний інструмент займає свій простір: <strong>бочка</strong> внизу, <strong>малий барабан</strong> у середині, а <strong>хай-хет і шейкер</strong> у верхах.",
          ur: "ہر تال کا ساز اپنی فریکوئنسی کی جگہ سنبھالتا ہے: <strong>کِک</strong> سب سے نیچے، <strong>اسنیئر</strong> درمیان میں، اور <strong>ہائی ہیٹ و شیکر</strong> اوپر۔",
          ar: "تشغل كل آلة إيقاعية حيّزها الصوتي الخاص: <strong>البيس درام</strong> في القاع، <strong>السنير</strong> في الوسط الواضح، و<strong>الهاي هات والشيكر</strong> في الطبقة العليا.",
          sv: "Varje rytminstrument har sitt eget klangutrymme så att grooven förblir tydlig: <strong>baskaggen</strong> underst, <strong>virveln</strong> i det slagkraftiga mellanregistret, <strong>hi-hat och shaker</strong> glittrar överst.",
          el: "Κάθε ρυθμικό όργανο έχει τη δική του περιοχή συχνοτήτων, ώστε το γκρουβ να μένει καθαρό: το <strong>kick</strong> κάτω, το <strong>snare</strong> στις δυναμικές μεσαίες, το <strong>hi-hat και το shaker</strong> λαμπερά επάνω.",
          fi: "Jokaisella rytmisoittimella on oma taajuuskaistansa, jotta groove pysyy selkeänä: <strong>basari</strong> alhaalla, <strong>virveli</strong> iskevällä keskialueella, <strong>hi-hat ja shaker</strong> kimaltelevat ylhäällä.",
          pt: "Cada instrumento rítmico ocupa sua própria faixa de frequências para a levada ficar nítida: o <strong>bumbo</strong> embaixo, a <strong>caixa</strong> nos médios com impacto, <strong>chimbal e shaker</strong> brilhando em cima.",
          ja: "リズム楽器はそれぞれ自分の周波数帯を受けもつので、グルーヴがすっきり聞こえます。<strong>キック</strong>はいちばん下、<strong>スネア</strong>は力強い中域、<strong>ハイハットとシェイカー</strong>はきらめく高域です。",
          ko: "리듬 악기마다 자기만의 소리 영역을 맡아서 소리가 뭉치지 않아요. <strong>킥</strong>은 맨 아래, <strong>스네어</strong>는 또렷한 중간, <strong>하이햇과 셰이커</strong>는 맨 위 고음을 맡아요.",
          hu: "Minden ritmushangszer a saját hangtartományát foglalja el, így nem lesz kásás a hangzás: a <strong>lábdob</strong> egészen lent, a <strong>pergő</strong> a csattanó középtartományban, a <strong>lábcin és a shaker</strong> pedig fent, a magasban."
        })}
      </p>
      <div class="k-btn-row" style="margin-top:0.35rem;">
        <button type="button" class="btn-tool" data-play-rhythm="band-groove">▶ ${tr("Band-Groove (Kick + Snare + Hi-Hat + Shaker)", "Band Groove (Kick + Snare + Hi-Hat + Shaker)", {
          fr: "Groove d’ensemble (Kick + Snare + Charly + Shaker)",
          es: "Groove de banda (Bombo + Caja + Hi-Hat + Shaker)",
          it: "Groove di band (Cassa + Rullante + Hi-Hat + Shaker)", nl: "Bandgroove (Kick + Snare + Hi-Hat + Shaker)",
          da: "Band-groove (Stortromme + Lilletromme + Hi-hat + Shaker)",
          no: "Band-groove (Basstromme + Skarptromme + Hi-hat + Shaker)",
          pl: "Groove zespołu (Stopa + Werbel + Hi-Hat + Shaker)",
          cs: "Groove kapely (kopák + malý buben + hi-hat + shaker)",
          tr: "Grup Groove’u (Kick + Trampet + Hi-Hat + Shaker)",
          uk: "Ґрув гурту (Бочка + Малий + Хай-хет + Шейкер)",
          ur: "بینڈ گروو (کِک + اسنیئر + ہائی ہیٹ + شیکر)",
          ar: "إيقاع الفرقة (كيك + سنير + هاي هات + شيكر)",
          sv: "Bandgroove (baskagge + virvel + hi-hat + shaker)",
          el: "Γκρουβ μπάντας (kick + snare + hi-hat + shaker)",
          fi: "Bändigroove (basari + virveli + hi-hat + shaker)",
          pt: "Levada de banda (bumbo + caixa + chimbal + shaker)",
          ja: "バンドのグルーヴ（キック＋スネア＋ハイハット＋シェイカー）",
          ko: "밴드 그루브 (킥 + 스네어 + 하이햇 + 셰이커)",
          hu: "Zenekari groove (lábdob + pergő + lábcin + shaker)"
        })}</button>
      </div>
    </div>
  ` : "";

  return ensembleCard + list.map(item => {
    const iconSvg = typeof getLauscherIconSVG === "function"
      ? getLauscherIconSVG(item.icon, { size: 26 })
      : "";
    const toneClass = getInstrumentTagTone(item.tagClass);
    return `
    <article class="knowledge-card inst-card">
      <div class="inst-card-head">
        ${iconSvg ? `<div class="inst-icon-tile ${toneClass}" aria-hidden="true">${iconSvg}</div>` : ""}
        <div class="inst-card-head-text">
          <div class="k-card-top-row">
            <span class="k-card-tag ${item.tagClass}">${item.tag}</span>
          </div>
          <h4>${item.name}</h4>
        </div>
      </div>
      <p><strong>${roleLabel}</strong> ${item.role}</p>
      <p>${item.desc}</p>
      ${item.earTip ? `<div class="inst-ear-tip"><strong>${earLabel}</strong> ${item.earTip}</div>` : ""}
      ${renderInstrumentDemoButtonsHTML(item.demos, item.rhythmKey, item.btnLabel, item.ensembleKey)}
    </article>
  `;
  }).join("");
}

/**
 * Ausführliches Wissensmodul: Gesang & menschliche Stimme
 */
function getLocalizedVocalsReferenceCopy() {
  return pickLocalizedKnowledgeData("vocalsReferenceCopy");
}

/** Kopf einer Karte im Wissen: Thema, Stichwort und Titel */
function renderKnowledgeCardHead(tone, tag, chip, title) {
  return `
      <div class="k-card-top-row">
        <span class="k-card-tag tag-${tone}">${tag}</span>
        <span class="k-ratio-chip">${chip}</span>
      </div>
      <h4>${title}</h4>`;
}

function renderVocalsReferenceHTML() {
  const copy = getLocalizedVocalsReferenceCopy();
  return `
    <!-- 1. Wie die Stimme funktioniert -->
    <article class="knowledge-card">
      ${renderKnowledgeCardHead("lilac", copy.sec1Tag, copy.sec1Chip, copy.sec1Title)}
      <p>${copy.sec1Lead}</p>
      ${renderKnowledgeFigureHTML("voice-path")}
      <h5>${copy.vowelTitle}</h5>
      ${renderKnowledgeFigureHTML("voice-vowels")}
      <h5>${copy.ringTitle}</h5>
      ${renderKnowledgeFigureHTML("voice-ring")}
      <div class="k-btn-row">
        <button type="button" class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C4,E4,G4,C5" data-dur="1.9" data-step="0">${copy.btnChoir}</button>
      </div>
    </article>

    <!-- 2. Register und Techniken -->
    <article class="knowledge-card">
      ${renderKnowledgeCardHead("peach", copy.sec2Tag, copy.sec2Chip, copy.sec2Title)}
      <p>${copy.sec2Lead}</p>
      ${renderKnowledgeFigureHTML("voice-registers")}
      <h5>${copy.vibratoTitle}</h5>
      ${renderKnowledgeFigureHTML("voice-vibrato")}
      <h5>${copy.overtoneTitle}</h5>
      ${renderKnowledgeFigureHTML("voice-overtones")}
      <p>${copy.scat}</p>
    </article>

    <!-- 3. Chorsatz und Stimmfächer -->
    <article class="knowledge-card">
      ${renderKnowledgeCardHead("sage", copy.sec3Tag, copy.sec3Chip, copy.sec3Title)}
      <p>${copy.sec3Lead}</p>
      ${renderKnowledgeFigureHTML("voice-ranges")}
      <p>${copy.sec3After}</p>
    </article>

    <!-- 4. Reine Stimmung -->
    <article class="knowledge-card">
      ${renderKnowledgeCardHead("lilac", copy.sec4Tag, copy.sec4Chip, copy.sec4Title)}
      <p>${copy.sec4Lead}</p>
      ${renderKnowledgeFigureHTML("voice-tuning")}
      <div class="k-btn-row">
        <button type="button" class="btn-tool" data-play-inst="true" data-style="choir" data-notes="C3,G3,E4,C5" data-dur="1.4" data-step="460">${copy.sec4BtnBuild}</button>
        <button type="button" class="btn-tool" data-open-warmup="true">${copy.sec4BtnWarmup}</button>
      </div>
    </article>
  `;
}

/** Randmarken der Umfangslinien, in derselben Oktavschreibweise wie die Texte der Sprache */
function getRangeScaleMarks(lang) {
  const helmholtz = ["de", "da", "no", "sv", "pl", "cs", "fi", "hu"].includes(lang);
  return helmholtz ? ["A₂", "c¹", "c⁵"] : ["A0", "C4", "C8"];
}

function renderInstrumentRangeBarHTML(rangeMidi, toneClass, rangeLabel) {
  if (!Array.isArray(rangeMidi) || rangeMidi.length < 2) return "";
  const minPiano = 21; // A0
  const maxPiano = 108; // C8
  const span = maxPiano - minPiano;
  const lo = Math.max(minPiano, Math.min(maxPiano - 2, Number(rangeMidi[0]) || minPiano));
  const hi = Math.max(lo + 2, Math.min(maxPiano, Number(rangeMidi[1]) || maxPiano));
  const leftPct = (((lo - minPiano) / span) * 100).toFixed(1);
  const widthPct = Math.max(4.5, (((hi - lo) / span) * 100)).toFixed(1);
  const c4Pct = (((60 - minPiano) / span) * 100).toFixed(1);
  const lang = typeof getAppLanguage === "function" ? getAppLanguage() : "de";
  const [lowMark, midMark, highMark] = getRangeScaleMarks(lang);
  const aria = rangeLabel ? ` aria-label="${escapeHtml(rangeLabel)}"` : ' aria-hidden="true"';

  return `
    <div class="inst-range-viz" dir="ltr"${aria}>
      <div class="inst-range-track">
        <span class="inst-range-mid-tick" style="left:${c4Pct}%" title="${midMark}"></span>
        <span class="inst-range-fill ${toneClass}" style="left:${leftPct}%;width:${widthPct}%"></span>
      </div>
      <div class="inst-range-scale" aria-hidden="true">
        <span>${lowMark}</span>
        <span>${midMark}</span>
        <span>${highMark}</span>
      </div>
    </div>
  `;
}

function renderInstrumentFamilyChartHTML(items) {
  const pitched = (items || []).filter(it => Array.isArray(it.rangeMidi) && it.rangeMidi.length >= 2);
  if (pitched.length < 2) return "";
  const minPiano = 21;
  const maxPiano = 108;
  const span = maxPiano - minPiano;
  const c4Pct = (((60 - minPiano) / span) * 100).toFixed(1);
  const lang = typeof getAppLanguage === "function" ? getAppLanguage() : "de";
  const [lowMark, midMark, highMark] = getRangeScaleMarks(lang);
  const heading = tr("Tonumfänge im Vergleich (Klaviatur-Maßstab)", "Pitch ranges at a glance (88-key piano scale)", {
    fr: "Étendues comparées (échelle d’un piano 88 touches)",
    es: "Comparativa de registros (escala de piano de 88 teclas)",
    it: "Estensioni a confronto (scala del pianoforte 88 tasti)", nl: "Toonbereiken vergeleken (klavier van 88 toetsen)",
    da: "Toneomfang sammenlignet (88-tangent-klaviatur)",
    no: "Toneomfang sammenlignet (88-tangent-klaviatur)",
    pl: "Porównanie skali (na tle 88 klawiszy fortepianu)",
    cs: "Srovnání tónových rozsahů (v měřítku klaviatury)",
    tr: "Ses aralıkları karşılaştırması (88 tuşlu piyano ölçeği)",
    uk: "Порівняння діапазонів (шкала 88-клавішного фортепіано)",
    ur: "سُری حدود کا موازنہ (88 کنجیوں والے پیانو کے پیمانے پر)",
    ar: "مقارنة المدى الصوتي (على مقياس بيانو 88 مفتاحًا)",
    sv: "Omfång i jämförelse (mot en klaviatur med 88 tangenter)",
    el: "Οι εκτάσεις με μια ματιά (κλίμακα πιάνου με 88 πλήκτρα)",
    fi: "Äänialat yhdellä silmäyksellä (88 koskettimen asteikolla)",
    pt: "Extensões em um relance (escala do piano de 88 teclas)",
    ja: "音域を一目で（88鍵のピアノで比較）",
    ko: "한눈에 비교하는 음역 (88건반 기준)",
    hu: "Hangterjedelmek összehasonlítása (a zongora billentyűzetéhez mérve)"
  });

  const rows = pitched.map(item => {
    const lo = Math.max(minPiano, Math.min(maxPiano - 2, item.rangeMidi[0]));
    const hi = Math.max(lo + 2, Math.min(maxPiano, item.rangeMidi[1]));
    const leftPct = (((lo - minPiano) / span) * 100).toFixed(1);
    const widthPct = Math.max(4.5, (((hi - lo) / span) * 100)).toFixed(1);
    const toneClass = getInstrumentTagTone(item.tagClass);
    const shortName = String(item.name || "").split(" (")[0].split(":")[0].trim();
    const miniIcon = typeof getLauscherIconSVG === "function" && item.icon
      ? getLauscherIconSVG(item.icon, { size: 16 })
      : "";
    return `
      <div class="inst-family-row">
        <span class="inst-family-label">
          ${miniIcon ? `<span class="inst-family-mini-icon ${toneClass}" aria-hidden="true">${miniIcon}</span>` : ""}
          <span class="inst-family-name">${shortName}</span>
        </span>
        <div class="inst-range-track" dir="ltr" aria-hidden="true">
          <span class="inst-range-mid-tick" style="left:${c4Pct}%"></span>
          <span class="inst-range-fill ${toneClass}" style="left:${leftPct}%;width:${widthPct}%"></span>
        </div>
      </div>
    `;
  }).join("");

  return `
    <div class="inst-family-chart">
      <div class="inst-family-chart-head">
        <strong>${heading}</strong>
        <span class="inst-family-axis" dir="ltr">${lowMark} · ${midMark} · ${highMark}</span>
      </div>
      ${rows}
    </div>
  `;
}

function getInstrumentToolLinkLabel(link) {
  const labels = {
    "tool:piano-guide": tr("Klaviatur öffnen →", "Open Piano Guide →", {
      fr: "Ouvrir le Clavier →", es: "Abrir Teclado →", it: "Apri Tastiera →", nl: "Klavier openen →", da: "Åbn klaviatur →", no: "Åpne klaviatur →", pl: "Otwórz Klawiaturę →", cs: "Otevřít klaviaturu →",
      tr: "Klavyeyi aç →", uk: "Відкрити клавіатуру →", ur: "کی بورڈ کھولیں ←", ar: "افتح لوحة المفاتيح ←", sv: "Öppna klaviaturen →", el: "Άνοιγμα πλήκτρων πιάνου →", fi: "Avaa koskettimisto →", pt: "Abrir teclado →", ja: "ピアノガイドを開く →", ko: "건반 열기 →", hu: "Billentyűzet megnyitása →"
    }),
    "tool:fretboard": tr("Griffbrett öffnen →", "Open Fretboard →", {
      fr: "Ouvrir le Manche →", es: "Abrir Diapasón →", it: "Apri Tastiera chitarra →", nl: "Toets openen →", da: "Åbn gribebræt →", no: "Åpne gripebrett →", pl: "Otwórz Gryf →", cs: "Otevřít hmatník →",
      tr: "Klavye/Sapı aç →", uk: "Відкрити гриф →", ur: "فریٹ بورڈ کھولیں ←", ar: "افتح لوحة الأصابع ←", sv: "Öppna greppbrädan →", el: "Άνοιγμα ταστιέρας →", fi: "Avaa otelauta →", pt: "Abrir braço →", ja: "指板を開く →", ko: "지판 열기 →", hu: "Fogólap megnyitása →"
    }),
    "tool:capo": tr("Kapodaster-Rechner →", "Capo Calculator →", {
      fr: "Calculateur de capodastre →", es: "Calculadora de cejilla →", it: "Calcolatore capotasto →", nl: "Capodaster-calculator →", da: "Capoberegner →", no: "Kapo-kalkulator →", pl: "Kalkulator kapodastra →", cs: "Kapodastrová kalkulačka →",
      tr: "Kapo hesaplayıcı →", uk: "Калькулятор каподастра →", ur: "کیپو کیلکولیٹر ←", ar: "حاسبة الكابو ←", sv: "Capokalkylator →", el: "Υπολογιστής καποτάστου →", fi: "Capolaskuri →", pt: "Calculadora de capo →", ja: "カポの計算 →", ko: "카포 계산기 →", hu: "Kápóátszámító →"
    }),
    "tool:transpose": tr("Transponier-Helfer →", "Transposing Helper →", {
      fr: "Outil de transposition →", es: "Ayuda de transposición →", it: "Strumento trasposizione →", nl: "Transponeerhulp →", da: "Transponeringshjælp →", no: "Transponeringshjelp →", pl: "Narzędzie transpozycji →", cs: "Pomocník s transpozicí →",
      tr: "Transpoze aracı →", uk: "Транспонування →", ur: "ٹرانسپوزیشن ٹول ←", ar: "أداة النقل النغمي ←", sv: "Transponeringshjälp →", el: "Βοηθός μεταφοράς →", fi: "Transponointiapu →", pt: "Ajuda para transpor →", ja: "移調のヘルプ →", ko: "이조 도우미 →", hu: "Transzponálási segéd →"
    }),
    "tool:tuner": tr("Stimmgerät öffnen →", "Open Tuner →", {
      fr: "Ouvrir l’accordeur →", es: "Abrir afinador →", it: "Apri accordatore →", nl: "Stemapparaat openen →", da: "Åbn tuner →", no: "Åpne stemmer →", pl: "Otwórz stroik →", cs: "Otevřít ladičku →",
      tr: "Akort cihazını aç →", uk: "Відкрити тюнер →", ur: "ٹیونر کھولیں ←", ar: "افتح الموالِف ←", sv: "Öppna stämapparaten →", el: "Άνοιγμα κουρδιστηριού →", fi: "Avaa viritysmittari →", pt: "Abrir afinador →", ja: "チューナーを開く →", ko: "튜너 열기 →", hu: "Hangoló megnyitása →"
    }),
    "tool:freeplay": tr("Klang-Labor öffnen →", "Open Sound Lab →", {
      fr: "Ouvrir le Labo sonore →", es: "Abrir Laboratorio sonoro →", it: "Apri Laboratorio suoni →", nl: "Klanklab openen →", da: "Åbn klanglab →", no: "Åpne klanglab →", pl: "Otwórz Laboratorium dźwięku →", cs: "Otevřít zvukovou laboratoř →",
      tr: "Ses Laboratuvarını aç →", uk: "Відкрити лабораторію звуку →", ur: "ساؤنڈ لیب کھولیں ←", ar: "افتح مختبر الصوت ←", sv: "Öppna klanglabbet →", el: "Άνοιγμα εργαστηρίου ήχου →", fi: "Avaa sointilaboratorio →", pt: "Abrir laboratório de som →", ja: "サウンドラボを開く →", ko: "소리 실험실 열기 →", hu: "Hanglabor megnyitása →"
    }),
    "ref:intonation": tr("Wissen: Intonation →", "Theory: Intonation →", {
      fr: "Théorie : Intonation →", es: "Teoría: Entonación →", it: "Teoria: Intonazione →", nl: "Theorie: Intonatie →", da: "Teori: Intonation →", no: "Teori: Intonasjon →", pl: "Teoria: Intonacja →", cs: "Znalosti: Intonace →",
      tr: "Teori: Entonasyon →", uk: "Теорія: Інтонація →", ur: "نظریہ: سُر کی درستگی ←", ar: "النظرية: ضبط النغمة ←", sv: "Kunskap: Intonation →", el: "Γνώσεις: Τονική ακρίβεια →", fi: "Tietopankki: Intonaatio →", pt: "Teoria: Afinação →", ja: "理論：音の合い具合 →", ko: "지식: 인토네이션 →", hu: "Tudástár: intonáció →"
    }),
    "ref:production": tr("Wissen: Klang & Produktion →", "Theory: Sound & Production →", {
      fr: "Théorie : Son & Production →", es: "Teoría: Sonido y Producción →", it: "Teoria: Suono e Produzione →", nl: "Theorie: Klank & Productie →", da: "Teori: Klang & produktion →", no: "Teori: Klang & produksjon →", pl: "Teoria: Dźwięk i Produkcja →", cs: "Znalosti: Zvuk a produkce →",
      tr: "Teori: Ses ve Prodüksiyon →", uk: "Теорія: Звук і продакшн →", ur: "نظریہ: آواز اور پروڈکشن ←", ar: "النظرية: الصوت والإنتاج ←", sv: "Kunskap: Klang och produktion →", el: "Γνώσεις: Ήχος και παραγωγή →", fi: "Tietopankki: Sointi ja tuotanto →", pt: "Teoria: Som e produção →", ja: "理論：音と音楽制作 →", ko: "지식: 소리와 프로덕션 →", hu: "Tudástár: hangzás és produkció →"
    }),
    "ref:vocals": tr("Wissen: Gesang & Stimme →", "Theory: Voice & Singing →", {
      fr: "Théorie : Voix & Chant →", es: "Teoría: Voz y Canto →", it: "Teoria: Voce e Canto →", nl: "Theorie: Zang & Stem →", da: "Teori: Sang & stemme →", no: "Teori: Sang & stemme →", pl: "Teoria: Śpiew i głos →", cs: "Znalosti: Zpěv a hlas →",
      tr: "Teori: Şan ve Ses →", uk: "Теорія: Вокал і голос →", ur: "نظریہ: گلوکاری اور آواز ←", ar: "النظرية: الغناء والصوت ←", sv: "Kunskap: Sång och röst →", el: "Γνώσεις: Φωνή και τραγούδι →", fi: "Tietopankki: Laulu ja ääni →", pt: "Teoria: Canto e voz →", ja: "理論：声と歌 →", ko: "지식: 노래와 목소리 →", hu: "Tudástár: ének és hangképzés →"
    }),
    "ref:arranging": tr("Wissen: Arrangieren →", "Theory: Arranging →", {
      fr: "Théorie : Arrangement →", es: "Teoría: Arreglos →", it: "Teoria: Arrangiamento →", nl: "Theorie: Arrangeren →", da: "Teori: Arrangering →", no: "Teori: Arrangering →", pl: "Teoria: Aranżacja →", cs: "Znalosti: Aranžování →",
      tr: "Teori: Aranjman →", uk: "Теорія: Аранжування →", ur: "نظریہ: ارینجمنٹ ←", ar: "النظرية: التوزيع الموسيقي ←", sv: "Kunskap: Arrangering →", el: "Γνώσεις: Ενορχήστρωση →", fi: "Tietopankki: Sovittaminen →", pt: "Teoria: Arranjo →", ja: "理論：編曲 →", ko: "지식: 편곡 →", hu: "Tudástár: hangszerelés →"
    })
  };
  return labels[`${link.type}:${link.target}`] || "";
}

/**
 * Einheitlicher, sprachübergreifender Renderer für alle 7 Instrumentenkunde-Module
 */
function renderInstrumentModuleHTML(refKey) {
  const baseMod = INSTRUMENT_MODULES_DATA[refKey];
  if (!baseMod) return "";
  const locMod = typeof getLocalizedInstrumentModule === "function"
    ? (getLocalizedInstrumentModule(refKey) || baseMod)
    : baseMod;

  const rangePrefix = tr("Umfang:", "Range:", {
    fr: "Étendue :", es: "Registro:", it: "Estensione:", nl: "Bereik:", da: "Omfang:", no: "Omfang:", pl: "Skala:", cs: "Rozsah:",
    tr: "Aralık:", uk: "Діапазон:", ur: "حد:", ar: "المدى:", sv: "Omfång:", el: "Έκταση:", fi: "Laajuus:", pt: "Extensão:", ja: "範囲：", ko: "범위:", hu: "Terjedelem:"
  });
  const roleLabel = tr("Rolle:", "Role:", {
    fr: "Rôle :", es: "Rol:", it: "Ruolo:", nl: "Rol:", da: "Rolle:", no: "Rolle:", pl: "Rola:", cs: "Role:",
    tr: "Rolü:", uk: "Роль:", ur: "کردار:", ar: "الدور:", sv: "Roll:", el: "Ρόλος:", fi: "Rooli:", pt: "Papel:", ja: "役割：", ko: "역할:", hu: "Szerep:"
  });
  const earLabel = tr("Woran du es hörst:", "How to spot it by ear:", {
    fr: "À l’oreille :", es: "Cómo reconocerlo:", it: "Come riconoscerlo:", nl: "Waaraan je het hoort:", da: "Sådan hører du det:", no: "Slik hører du det:", pl: "Po czym je rozpoznać:", cs: "Podle čeho to poznáš:",
    tr: "Kulakla nasıl tanırsın:", uk: "Як упізнати на слух:", ur: "کان سے کیسے پہچانیں:", ar: "كيف تميّزه بالسماع:", sv: "Så hör du det:", el: "Πώς το αναγνωρίζεις με το αυτί:", fi: "Näin tunnistat sen:", pt: "Como reconhecer de ouvido:", ja: "耳での聴き分け方：", ko: "귀로 알아듣는 법:", hu: "Miről ismered fel:"
  });
  const extraTag = tr("Praxis & Klangtipps", "Technique & Listening Tips", {
    fr: "Pratique & Conseils d’écoute", es: "Práctica y consejos de escucha", it: "Pratica e consigli d’ascolto", nl: "Praktijk & Luistertips", da: "Praksis & lyttetips", no: "Praksis & lyttetips", pl: "Praktyka i wskazówki słuchowe", cs: "Praxe a zvukové tipy",
    tr: "Pratik ve Dinleme İpuçları", uk: "Практика та поради для слуху", ur: "عملی اور سماعتی نکات", ar: "نصائح عملية وللاستماع", sv: "Praktik och lyssningstips", el: "Πράξη και συμβουλές ήχου", fi: "Soitto- ja kuunteluvinkkejä", pt: "Prática e dicas de escuta", ja: "奏法と聴き方のコツ", ko: "주법과 듣기 팁", hu: "Játékmód és hangzási tippek"
  });
  const extraChip = tr("Vertiefung", "Deep Dive", {
    fr: "Approfondissement", es: "Profundización", it: "Approfondimento", nl: "Verdieping", da: "Fordybning", no: "Fordypning", pl: "Pogłębienie", cs: "Více do hloubky",
    tr: "Derinlemesine", uk: "Поглиблення", ur: "مزید گہرائی", ar: "تعمّق أكثر", sv: "Fördjupning", el: "Εμβάθυνση", fi: "Syvennä", pt: "Aprofundamento", ja: "もっと詳しく", ko: "더 깊이", hu: "Mélyebben"
  });
  const toolsHeading = tr("Passend dazu in Lauscher", "Explore further in Lauscher", {
    fr: "Pour aller plus loin dans Lauscher", es: "Explora más en Lauscher", it: "Approfondisci in Lauscher", nl: "Passend hierbij in Lauscher", da: "Passer til dette i Lauscher", no: "Passer til dette i Lauscher", pl: "Powiązane w Lauscher", cs: "K tomu se v Lauscheru hodí",
    tr: "Lauscher’da devam et", uk: "Пов’язане в Lauscher", ur: "لاؤشر میں مزید دیکھیں", ar: "استكشف المزيد في لاوشر", sv: "Passar ihop med det här i Lauscher", el: "Σχετικά στον Lauscher", fi: "Aiheeseen sopivaa Lauscherissa", pt: "Relacionado no Lauscher", ja: "Lauscherでさらに学ぶ", ko: "Lauscher에서 이어서 보기", hu: "Kapcsolódó tartalom a Lauscherben"
  });

  // Items mit strukturellen Metadaten (Icons, MIDI-Umfang, Audio-Parameter) aus dem deutschen Basismodell zusammenführen
  const locItems = Array.isArray(locMod.items) ? locMod.items : [];
  const mergedItems = (baseMod.items || []).map((baseItem, idx) => {
    const locItem = locItems[idx] || baseItem;
    const baseDemos = Array.isArray(baseItem.demos) ? baseItem.demos : [];
    const locDemos = Array.isArray(locItem.demos) ? locItem.demos : [];
    const mergedDemos = baseDemos.map((bd, dIdx) => ({
      ...bd,
      label: locDemos[dIdx]?.label || bd.label
    }));
    return {
      ...baseItem,
      ...locItem,
      icon: locItem.icon || baseItem.icon,
      tagClass: locItem.tagClass || baseItem.tagClass,
      rangeMidi: locItem.rangeMidi || baseItem.rangeMidi,
      demos: mergedDemos
    };
  });

  const modIconSvg = typeof getLauscherIconSVG === "function" && baseMod.icon
    ? getLauscherIconSVG(baseMod.icon, { size: 26 })
    : "";
  const introData = locMod.intro || baseMod.intro;
  const introTone = getInstrumentTagTone(introData?.tagClass || baseMod.intro?.tagClass);
  const familyChartHtml = baseMod.familyChart ? renderInstrumentFamilyChartHTML(mergedItems) : "";

  const introCard = introData ? `
    <article class="knowledge-card inst-intro-card">
      <div class="inst-card-head">
        ${modIconSvg ? `<div class="inst-icon-tile ${introTone}" aria-hidden="true">${modIconSvg}</div>` : ""}
        <div class="inst-card-head-text">
          <div class="k-card-top-row">
            <span class="k-card-tag ${introData.tagClass || baseMod.intro.tagClass}">${introData.tag}</span>
            <span class="k-ratio-chip">${introData.chip}</span>
          </div>
          <h4>${introData.heading}</h4>
        </div>
      </div>
      <p>${introData.body}</p>
      ${familyChartHtml}
    </article>
  ` : "";

  const itemCards = mergedItems.map(item => {
    const iconSvg = typeof getLauscherIconSVG === "function" && item.icon
      ? getLauscherIconSVG(item.icon, { size: 28 })
      : "";
    const toneClass = getInstrumentTagTone(item.tagClass);
    const rangeViz = renderInstrumentRangeBarHTML(item.rangeMidi, toneClass, `${rangePrefix} ${item.range}`);
    return `
    <article class="knowledge-card inst-card">
      <div class="inst-card-head">
        ${iconSvg ? `<div class="inst-icon-tile ${toneClass}" aria-hidden="true">${iconSvg}</div>` : ""}
        <div class="inst-card-head-text">
          <div class="k-card-top-row">
            <span class="k-card-tag ${item.tagClass}">${item.tag}</span>
          </div>
          <h4>${item.name}</h4>
        </div>
      </div>
      <div class="inst-meta-row">
        <span class="inst-meta-pill">${rangePrefix} ${item.range}</span>
        <span class="inst-meta-pill">${item.tuning}</span>
      </div>
      ${rangeViz}
      <p><strong>${roleLabel}</strong> ${item.role}</p>
      <p>${item.desc}</p>
      ${item.earTip ? `<div class="inst-ear-tip"><strong>${earLabel}</strong> ${item.earTip}</div>` : ""}
      ${renderInstrumentDemoButtonsHTML(item.demos)}
    </article>
  `;
  }).join("");

  const baseExtra = baseMod.extraBox;
  const locExtra = locMod.extraBox || baseExtra;
  const extraDemos = Array.isArray(baseExtra?.demos)
    ? baseExtra.demos.map((bd, idx) => ({ ...bd, label: locExtra?.demos?.[idx]?.label || bd.label }))
    : [];
  const extraCard = locExtra ? `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">${extraTag}</span>
        <span class="k-ratio-chip">${extraChip}</span>
      </div>
      <h4>${locExtra.heading}</h4>
      <div class="physics-fact-grid">
        ${(locExtra.facts || []).map(f => `
          <div class="physics-fact-item">
            <strong>${f.title}</strong>
            ${f.text}
          </div>
        `).join("")}
      </div>
      ${renderInstrumentDemoButtonsHTML(extraDemos)}
    </article>
  ` : "";

  const links = Array.isArray(baseMod.toolLinks) ? baseMod.toolLinks : [];
  const linksCard = links.length ? `
    <article class="knowledge-card inst-links-card">
      <h4>${toolsHeading}</h4>
      <div class="k-btn-row">
        ${links.map(l => {
          const label = getInstrumentToolLinkLabel(l);
          if (!label) return "";
          if (l.type === "tool") {
            return `<button type="button" class="btn-tool" data-open-tool="${l.target}">${label}</button>`;
          }
          return `<button type="button" class="btn-tool" data-jump-ref="${l.target}">${label}</button>`;
        }).join("")}
      </div>
    </article>
  ` : "";

  return introCard + itemCards + extraCard + (refKey === "plucked" ? renderTablatureLinkCard() : "") + linksCard;
}

function getLocalizedKeysReferenceCopy() {
  return pickLocalizedKnowledgeData("keysReferenceCopy");
}

function getLocalizedCircleReferenceCopy() {
  return pickLocalizedKnowledgeData("circleReferenceCopy");
}

/** Kopf einer Karte in „Tonarten“ und „Quintenzirkel“: Etikett, Stichwort und Überschrift */
function renderKeysCardHeadHTML(copy, section, tone) {
  return `
    <div class="k-card-top-row">
      <span class="k-card-tag tag-${tone}">${copy[`${section}Tag`]}</span>
      <span class="k-ratio-chip">${copy[`${section}Chip`]}</span>
    </div>
    <h4>${copy[`${section}Title`]}</h4>
    ${copy[`${section}Lead`] ? `<p>${copy[`${section}Lead`]}</p>` : ""}`;
}

/** Wissensmodul „Tonarten“. Grafiken: js/knowledge-figures-keys.js */
function renderKeysReferenceHTML() {
  const copy = getLocalizedKeysReferenceCopy();
  return `
    <div class="knowledge-list">
      <article class="knowledge-card">
        ${renderKeysCardHeadHTML(copy, "sec1", "peach")}
        <h5>${copy.sec1WhyTitle}</h5>
        <p>${copy.sec1WhyText}</p>
        ${renderKnowledgeFigureHTML("key-scale")}
      </article>

      <article class="knowledge-card">
        ${renderKeysCardHeadHTML(copy, "sec2", "sage")}
        ${renderKnowledgeFigureHTML("key-scope")}
        <div class="k-sibling-bar">
          <span>${copy.sec2Jump}</span>
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">${copy.sec2JumpBtn}</button>
        </div>
      </article>

      <article class="knowledge-card">
        ${renderKeysCardHeadHTML(copy, "sec3", "lilac")}
        ${renderKnowledgeFigureHTML("key-atlas")}
      </article>

      <article class="knowledge-card">
        ${renderKeysCardHeadHTML(copy, "sec4", "peach")}
        ${renderKnowledgeFigureHTML("key-minor-forms")}
      </article>

      <article class="knowledge-card">
        ${renderKeysCardHeadHTML(copy, "sec5", "sage")}
        ${renderKnowledgeFigureHTML("key-relations")}
      </article>

      <article class="knowledge-card">
        ${renderKeysCardHeadHTML(copy, "sec6", "lilac")}
        ${renderKnowledgeFigureHTML("key-transposing")}
        <p>${copy.sec6Color}</p>
      </article>
    </div>
  `;
}

function getLocalizedSingAndPlayReferenceCopy() {
  return pickLocalizedKnowledgeData("singAndPlayReferenceCopy");
}

function renderSingAndPlayReferenceHTML() {
  const copy = getLocalizedSingAndPlayReferenceCopy();
  return `
    <!-- 1. Warum es anfangs stolpert -->
    <article class="knowledge-card">
      ${renderKnowledgeCardHead("lilac", copy.sec1Tag, copy.sec1Chip, copy.sec1Title)}
      <p>${copy.sec1Lead}</p>
      ${renderKnowledgeFigureHTML("sp-load")}
      <p>${copy.sec1After}</p>
    </article>

    <!-- 2. Fünf Übeschritte -->
    <article class="knowledge-card">
      ${renderKnowledgeCardHead("sage", copy.sec2Tag, copy.sec2Chip, copy.sec2Title)}
      <p>${copy.sec2Lead}</p>
      ${renderKnowledgeFigureHTML("sp-steps")}
    </article>

    <!-- 3. Übungen -->
    <article class="knowledge-card">
      ${renderKnowledgeCardHead("peach", copy.sec3Tag, copy.sec3Chip, copy.sec3Title)}
      <p>${copy.sec3Lead}</p>
      ${renderKnowledgeFigureHTML("sp-drills")}
      <p>${copy.sec3After}</p>
    </article>

    <!-- 4. Gitarre, Klavier und Stimme -->
    <article class="knowledge-card">
      ${renderKnowledgeCardHead("lilac", copy.sec4Tag, copy.sec4Chip, copy.sec4Title)}
      <h5>${copy.swingTitle}</h5>
      ${renderKnowledgeFigureHTML("sp-swing")}
      <h5>${copy.layerTitle}</h5>
      ${renderKnowledgeFigureHTML("sp-layers")}
      <h5>${copy.keyTitle}</h5>
      ${renderKnowledgeFigureHTML("sp-key")}
      <p>${copy.sec4Breath}</p>
      <p class="k-tip">${copy.sec4Tip}</p>
    </article>
  `;
}

function getLocalizedIntervalEncyclopedia() {
  const list = pickLocalizedKnowledgeData("intervalEncyclopedia");
  if (!Array.isArray(list)) return [];
  if (typeof formatIntervalSymbol !== "function") return list;
  return list.map(item => ({ ...item, symbol: formatIntervalSymbol(item.symbol || item.key) }));
}

function getLocalizedCadenceEncyclopedia() {
  return pickLocalizedKnowledgeData("cadenceEncyclopedia") || [];
}

function getLocalizedCadencesReferenceCopy() {
  return pickLocalizedKnowledgeData("cadencesReferenceCopy");
}

/** Kopf einer Wissenskarte: Marke, Zusatz und Überschrift */
function renderKnowledgeCardHead(tone, copy, section) {
  return `
      <div class="k-card-top-row">
        <span class="k-card-tag tag-${tone}">${copy[`${section}Tag`]}</span>
        <span class="k-ratio-chip">${copy[`${section}Chip`]}</span>
      </div>
      <h4>${copy[`${section}Title`]}</h4>`;
}

/** Text zu einer Akkordfolge des Lexikons. Akkorde und Stimmen zeigt das Bild darüber. */
function renderCadenceLexiconTextHTML(entry) {
  const text = entry.whyItWorks
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>");
  return `
    <span class="k-figure-heading">${entry.name}</span>
    <span class="k-figure-meta">${entry.tag}</span>
    <p>${text}</p>
    <p><strong>${tr("Bekannte Song-Beispiele:", "Classic Song Examples:")}</strong></p>
    <ul class="k-physics-list">${entry.songs.map(song => `<li>${song}</li>`).join("")}</ul>`;
}

function renderCadencesReferenceHTML() {
  const copy = getLocalizedCadencesReferenceCopy();
  const count = getLocalizedCadenceEncyclopedia().length;
  return `
    <article class="knowledge-card">
      ${renderKnowledgeCardHead("sage", copy, "sec1")}
      <p>${copy.sec1Lead}</p>
      ${renderKnowledgeFigureHTML("cadence-endings")}
    </article>

    <article class="knowledge-card">
      ${renderKnowledgeCardHead("peach", { ...copy, sec2Chip: copy.sec2Chip.replace("{n}", count) }, "sec2")}
      <p>${copy.sec2Lead}</p>
      ${renderKnowledgeFigureHTML("cadence-lexicon")}
    </article>

    <article class="knowledge-card">
      ${renderKnowledgeCardHead("lilac", copy, "sec3")}
      <p>${copy.sec3Lead}</p>
      ${renderKnowledgeFigureHTML("cadence-loop")}
    </article>
  `;
}

function getLocalizedSolfegeSteps() {
  return pickLocalizedKnowledgeData("solfegeSteps") || [];
}

function getLocalizedSolfegeMinorSteps() {
  return pickLocalizedKnowledgeData("solfegeStepsMinor") || [];
}

function getLocalizedKnowledgeArticles() {
  const articles = pickLocalizedKnowledgeData("knowledgeArticles");
  if (!Array.isArray(articles) || typeof KNOWLEDGE_ARTICLE_ORDER === "undefined") return [];
  const rankMap = new Map(KNOWLEDGE_ARTICLE_ORDER.map((id, idx) => [id, idx]));
  return articles
    .map((art, idx) => ({ art, idx }))
    .sort((a, b) => {
      const ra = rankMap.has(a.art?.id) ? rankMap.get(a.art.id) : KNOWLEDGE_ARTICLE_ORDER.length;
      const rb = rankMap.has(b.art?.id) ? rankMap.get(b.art.id) : KNOWLEDGE_ARTICLE_ORDER.length;
      return ra !== rb ? ra - rb : a.idx - b.idx;
    })
    .map(entry => entry.art);
}

function getLocalizedPhysicsWaveExplanation(key) {
  const map = pickLocalizedKnowledgeData("physicsWaveExplanations");
  const fallback = typeof PHYSICS_WAVE_EXPLANATIONS !== "undefined" ? PHYSICS_WAVE_EXPLANATIONS[key] : "";
  return (map && map[key]) || fallback || "";
}

function getLocalizedCategoryHelpGuide(categoryKey) {
  const map = pickLocalizedKnowledgeData("categoryHelpGuides");
  const fallback = typeof CATEGORY_HELP_GUIDES !== "undefined" ? CATEGORY_HELP_GUIDES[categoryKey] : null;
  const guide = (map && map[categoryKey]) || fallback || null;
  if (!guide || categoryKey !== "interval" || typeof formatIntervalSymbol !== "function") {
    return guide;
  }
  const m3 = formatIntervalSymbol("M3");
  const m9 = formatIntervalSymbol("M9");
  const m10 = formatIntervalSymbol("M10");
  return {
    ...guide,
    sections: guide.sections
      .replace("große Terz (<code>M3</code>)", `große Terz (<code>${m3}</code>)`)
      .replace("großen None (<code>M9</code>)", `großen None (<code>${m9}</code>)`)
      .replace("Major 3rd (<code>M3</code>)", `Major 3rd (<code>${m3}</code>)`)
      .replace("Major 9th (<code>M9</code>)", `Major 9th (<code>${m9}</code>)`)
      .replace("Tierce majeure (<code>M3</code>)", `Tierce majeure (<code>${m3}</code>)`)
      .replace("Neuvième majeure (<code>M9</code>)", `Neuvième majeure (<code>${m9}</code>)`)
      .replace("Велика терція (<code>M3</code>)", `Велика терція (<code>${m3}</code>)`)
      .replace("Великої нони (<code>M9</code>)", `Великої нони (<code>${m9}</code>)`)
      .replace("großen Dezime (<code>M10</code>)", `großen Dezime (<code>${m10}</code>)`)
      .replace("major 10th (<code>M10</code>)", `major 10th (<code>${m10}</code>)`)
  };
}

function getLocalizedRhythmInstrumentsData() {
  return pickLocalizedKnowledgeData("rhythmInstruments") || [];
}

function getLocalizedInstrumentModule(refKey) {
  const map = pickLocalizedKnowledgeData("instrumentModules");
  const fallback = typeof INSTRUMENT_MODULES_DATA !== "undefined" ? INSTRUMENT_MODULES_DATA[refKey] : null;
  return (map && map[refKey]) || fallback || null;
}

function getLocalizedModesEncyclopedia() {
  return pickLocalizedKnowledgeData("modesEncyclopedia") || [];
}

/**
 * Interaktiver Quintenzirkel (12 Positionen im Uhrzeigersinn, startend bei C / a-Moll auf 12 Uhr)
 */
function polarToCartesianCircle(cx, cy, r, deg) {
  const rad = (deg * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function buildCircleWedgeArcPath(cx, cy, rInner, rOuter, startDeg, endDeg) {
  const p0 = polarToCartesianCircle(cx, cy, rOuter, startDeg);
  const p1 = polarToCartesianCircle(cx, cy, rOuter, endDeg);
  const p2 = polarToCartesianCircle(cx, cy, rInner, endDeg);
  const p3 = polarToCartesianCircle(cx, cy, rInner, startDeg);
  return `M${p0.x.toFixed(2)},${p0.y.toFixed(2)} A${rOuter},${rOuter} 0 0 1 ${p1.x.toFixed(2)},${p1.y.toFixed(2)} L${p2.x.toFixed(2)},${p2.y.toFixed(2)} A${rInner},${rInner} 0 0 0 ${p3.x.toFixed(2)},${p3.y.toFixed(2)} Z`;
}

function getCircleEntryDisplay(entry) {
  const lang = typeof getAppLanguage === "function" ? getAppLanguage() : "de";
  const isEn = lang === "en";
  const regMeta = LOCALIZED_KNOWLEDGE_BY_LANG[lang]?.circleData?.[entry.rootKey] || null;
  const frMeta = lang === "fr" ? knowledgeTypography(CIRCLE_OF_FIFTHS_FR_DATA[entry.rootKey], "fr") : null;
  const meta = regMeta || frMeta;
  const useIntl = typeof state !== "undefined" && state?.profile?.notation === "intl";
  const majorFull = typeof getKeyDisplayName === "function"
    ? getKeyDisplayName(entry.rootKey)
    : (meta ? (meta.major || meta.majorFr) : (isEn ? `${entry.wheelMajorIntl} Major` : `${entry.wheelMajorDe}-Dur`));
  const minorFull = meta
    ? (meta.minor || meta.minorFr)
    : (isEn ? entry.minorEn : (useIntl ? entry.minorIntl : entry.minorDe));
  const chordRoots = useIntl
    ? entry.notesIntl
    : entry.notesDe.map(localizeGermanNoteName);
  return {
    lang,
    isEn,
    useIntl,
    majorWheel: useIntl ? entry.wheelMajorIntl : localizeGermanNoteName(entry.wheelMajorDe),
    minorWheel: useIntl ? entry.wheelMinorIntl : localizeGermanNoteName(entry.wheelMinorDe),
    majorFull,
    minorFull,
    notes: useIntl ? entry.notesIntl : entry.notesDe.map(localizeGermanNoteName),
    chordRoots,
    sigFull: meta ? (meta.sig || meta.sigFr) : (isEn ? entry.sigEn : entry.sigDe),
    accText: meta ? (meta.acc || meta.accFr) : (isEn ? entry.accEn : entry.accDe),
    trickText: meta ? (meta.trick || meta.trickFr) : (isEn ? entry.trickEn : entry.trickDe),
    vibeText: meta ? (meta.vibe || meta.vibeFr) : (isEn ? entry.vibeEn : entry.vibeDe),
    enharmonicText: meta ? (meta.enharmonic ?? meta.enharmonicFr ?? "") : (isEn ? entry.enharmonicEn : entry.enharmonicDe)
  };
}

function getCircleScaleAndChords(entry, ringMode = "major") {
  const disp = getCircleEntryDisplay(entry);
  const isMinor = ringMode === "minor";
  const baseMidi = isMinor ? entry.minorMidi : entry.rootMidi;
  const bassBase = baseMidi >= 58 ? baseMidi - 12 : baseMidi;

  if (!isMinor) {
    const scaleOffsets = [0, 2, 4, 5, 7, 9, 11, 12];
    const scaleMidis = scaleOffsets.map(o => baseMidi + o);
    const scaleLabels = [...disp.notes, disp.notes[0]];
    const specs = [
      { deg: "I",   degIdx: 0, off: 0,  triad: [0, 4, 7],      suffix: "",  roleDe: "Tonika",        roleEn: "Tonic",        roleFr: "Tonique",        primary: true },
      { deg: "ii",  degIdx: 1, off: 2,  triad: [2, 5, 9],      suffix: "m", roleDe: "Subd.-Par.",    roleEn: "Supertonic",   roleFr: "Sus-tonique",    primary: false },
      { deg: "iii", degIdx: 2, off: 4,  triad: [4, 7, 11],     suffix: "m", roleDe: "Dom.-Par.",     roleEn: "Mediant",      roleFr: "Médiante",       primary: false },
      { deg: "IV",  degIdx: 3, off: 5,  triad: [5, 9, 12],     suffix: "",  roleDe: "Subdominante",  roleEn: "Subdominant",  roleFr: "Sous-dom.",      primary: true },
      { deg: "V",   degIdx: 4, off: 7,  triad: [7, 11, 14],    suffix: "",  roleDe: "Dominante",     roleEn: "Dominant",     roleFr: "Dominante",      primary: true },
      { deg: "V7",  degIdx: 4, off: 7,  triad: [7, 11, 14, 17],suffix: "7", roleDe: "Dom.-7",        roleEn: "Dom. 7th",     roleFr: "Dom. 7e",        primary: false },
      { deg: "vi",  degIdx: 5, off: 9,  triad: [9, 12, 16],    suffix: "m", roleDe: "Parallele",     roleEn: "Relative min", roleFr: "Relatif min.",   primary: true },
      { deg: "vii°",degIdx: 6, off: 11, triad: [11, 14, 17],   suffix: "°", roleDe: "Leit-Dreikl.",  roleEn: "Leading dim",  roleFr: "Sensible dim.",  primary: false }
    ];
    const majorRoles = LOCALIZED_KNOWLEDGE_BY_LANG[disp.lang]?.circleRoles?.major;
    const chords = specs.map(sp => ({
      deg: sp.deg,
      symbol: `${disp.chordRoots[sp.degIdx]}${sp.suffix}`,
      role: majorRoles?.[sp.deg] || (disp.lang === "fr" ? sp.roleFr : disp.isEn ? sp.roleEn : sp.roleDe),
      midis: sp.triad.map(o => baseMidi + o),
      bassMidi: (baseMidi + sp.off >= 58 ? baseMidi + sp.off - 12 : baseMidi + sp.off),
      primary: sp.primary
    }));
    return { disp, baseMidi, bassBase, scaleMidis, scaleLabels, chords };
  }

  const rotNotes = [...disp.notes.slice(5), ...disp.notes.slice(0, 5)];
  const rotRoots = [...disp.chordRoots.slice(5), ...disp.chordRoots.slice(0, 5)];
  const scaleOffsets = [0, 2, 3, 5, 7, 8, 10, 12];
  const scaleMidis = scaleOffsets.map(o => baseMidi + o);
  const scaleLabels = [...rotNotes, rotNotes[0]];
  const specs = [
    { deg: "i",   degIdx: 0, off: 0,  triad: [0, 3, 7],      suffix: "m", roleDe: "Moll-Tonika",  roleEn: "Minor tonic",  roleFr: "Tonique min.",   primary: true },
    { deg: "ii°", degIdx: 1, off: 2,  triad: [2, 5, 8],      suffix: "°", roleDe: "Vermindert",   roleEn: "Diminished",   roleFr: "Diminué",        primary: false },
    { deg: "III", degIdx: 2, off: 3,  triad: [3, 7, 10],     suffix: "",  roleDe: "Dur-Parallele",roleEn: "Relative maj", roleFr: "Relatif maj.",   primary: true },
    { deg: "iv",  degIdx: 3, off: 5,  triad: [5, 8, 12],     suffix: "m", roleDe: "Moll-Subd.",   roleEn: "Minor subdom", roleFr: "Sous-dom. min.", primary: true },
    { deg: "v",   degIdx: 4, off: 7,  triad: [7, 10, 14],    suffix: "m", roleDe: "Nat. Dom.",    roleEn: "Minor dom",    roleFr: "Dom. nat.",      primary: false },
    { deg: "V7",  degIdx: 4, off: 7,  triad: [7, 11, 14, 17],suffix: "7", roleDe: "Harm. Dom.7",  roleEn: "Harm. Dom.7",  roleFr: "Dom. harm. 7",   primary: true },
    { deg: "VI",  degIdx: 5, off: 8,  triad: [8, 12, 15],    suffix: "",  roleDe: "Tonika-Gegenkl.", roleEn: "Submediant",   roleFr: "Sus-dom.",       primary: false },
    { deg: "VII", degIdx: 6, off: 10, triad: [10, 14, 17],   suffix: "",  roleDe: "Subtonika",    roleEn: "Subtonic",     roleFr: "Sous-tonique",   primary: false }
  ];
  const minorRoles = LOCALIZED_KNOWLEDGE_BY_LANG[disp.lang]?.circleRoles?.minor;
  const chords = specs.map(sp => ({
    deg: sp.deg,
    symbol: `${rotRoots[sp.degIdx]}${sp.suffix}`,
    role: minorRoles?.[sp.deg] || (disp.lang === "fr" ? sp.roleFr : disp.isEn ? sp.roleEn : sp.roleDe),
    midis: sp.triad.map(o => baseMidi + o),
    bassMidi: (baseMidi + sp.off >= 58 ? baseMidi + sp.off - 12 : baseMidi + sp.off),
    primary: sp.primary
  }));
  return { disp, baseMidi, bassBase, scaleMidis, scaleLabels, chords };
}

/** Wissensmodul „Quintenzirkel“. Grafiken: js/knowledge-figures-keys.js */
function renderCircleOfFifthsTheoryHTML() {
  const copy = getLocalizedCircleReferenceCopy();
  return `
    <article class="knowledge-card">
      ${renderKeysCardHeadHTML(copy, "sec1", "sage")}
      ${renderKnowledgeFigureHTML("circle-steps")}
      <p>${copy.sec1Close}</p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-peach"><h5>${copy.memoRightTitle}</h5><p>${copy.memoRightText}</p></div>
        <div class="k-compare-box is-lilac"><h5>${copy.memoLeftTitle}</h5><p>${copy.memoLeftText}</p></div>
      </div>
    </article>

    <article class="knowledge-card">
      ${renderKeysCardHeadHTML(copy, "sec2", "peach")}
      ${renderKnowledgeFigureHTML("circle-block")}
    </article>

    <article class="knowledge-card">
      ${renderKeysCardHeadHTML(copy, "sec3", "lilac")}
      ${renderKnowledgeFigureHTML("circle-paths")}
    </article>

    <article class="knowledge-card">
      ${renderKeysCardHeadHTML(copy, "sec4", "sage")}
      ${renderKnowledgeFigureHTML("circle-distance")}
    </article>

    <article class="knowledge-card">
      ${renderKeysCardHeadHTML(copy, "sec5", "peach")}
      <ul class="article-steps-list">
        ${copy.sec5Steps.map(step => `<li>${step}</li>`).join("")}
      </ul>
      <div class="k-btn-row">
        <button type="button" class="btn-tool" data-open-tool="circle">${copy.sec5ToolBtn}</button>
      </div>
    </article>
  `;
}

function circleLocalizer() {
  const lang = typeof getAppLanguage === "function" ? getAppLanguage() : "de";
  const dict = typeof TRANSLATIONS_BY_LANG !== "undefined" ? TRANSLATIONS_BY_LANG[lang] : null;
  return function lc(deStr, enStr, frStr) {
    if (lang === "de") return deStr;
    if (lang === "fr") return knowledgeTypography(frStr, "fr");
    if (lang === "en") return enStr;
    if (dict && Object.prototype.hasOwnProperty.call(dict, deStr)) return dict[deStr];
    if (dict && Object.prototype.hasOwnProperty.call(dict, enStr)) return dict[enStr];
    return enStr;
  };
}

function renderCircleOfFifthsToolHTML(selectedIdx = 0, ringMode = "major", activeTab = "chords") {
  const safeIdx = ((selectedIdx % 12) + 12) % 12;
  const safeRing = ringMode === "minor" ? "minor" : "major";
  const safeTab = ["chords", "signatures", "modulation"].includes(activeTab) ? activeTab : "chords";
  const lc = circleLocalizer();

  const current = CIRCLE_OF_FIFTHS_WHEEL[safeIdx];
  const leftEntry = CIRCLE_OF_FIFTHS_WHEEL[(safeIdx + 11) % 12];
  const rightEntry = CIRCLE_OF_FIFTHS_WHEEL[(safeIdx + 1) % 12];
  const tritoneIdx = (safeIdx + 6) % 12;
  const tritoneEntry = CIRCLE_OF_FIFTHS_WHEEL[tritoneIdx];

  const curDisp = getCircleEntryDisplay(current);
  const leftDisp = getCircleEntryDisplay(leftEntry);
  const rightDisp = getCircleEntryDisplay(rightEntry);
  const triDisp = getCircleEntryDisplay(tritoneEntry);
  const harmonic = getCircleScaleAndChords(current, safeRing);

  const cx = 180;
  const cy = 180;
  const subIdx = (safeIdx + 11) % 12;
  const domIdx = (safeIdx + 1) % 12;

  const wedgesSvg = CIRCLE_OF_FIFTHS_WHEEL.map(item => {
    const d = getCircleEntryDisplay(item);
    const midDeg = -90 + item.idx * 30;
    const startDeg = midDeg - 15;
    const endDeg = midDeg + 15;

    const majPath = buildCircleWedgeArcPath(cx, cy, 108, 152, startDeg, endDeg);
    const minPath = buildCircleWedgeArcPath(cx, cy, 64, 108, startDeg, endDeg);
    const majLblPt = polarToCartesianCircle(cx, cy, 130, midDeg);
    const majRolePt = polarToCartesianCircle(cx, cy, 117, midDeg);
    const minLblPt = polarToCartesianCircle(cx, cy, 86, midDeg);
    const minRolePt = polarToCartesianCircle(cx, cy, 72, midDeg);
    const sigPt = polarToCartesianCircle(cx, cy, 166, midDeg);

    const isCenter = item.idx === safeIdx;
    const isSub = item.idx === subIdx;
    const isDom = item.idx === domIdx;
    const isTri = safeTab === "modulation" && item.idx === tritoneIdx;

    const majClasses = ["cof-wedge-group", "cof-ring-major"];
    const minClasses = ["cof-wedge-group", "cof-ring-minor"];
    if (isCenter) {
      if (safeRing === "major") {
        majClasses.push("is-selected");
        minClasses.push("is-parallel");
      } else {
        minClasses.push("is-selected");
        majClasses.push("is-parallel");
      }
    } else if (isSub || isDom) {
      majClasses.push("is-neighbor");
      minClasses.push("is-neighbor");
    } else if (isTri) {
      majClasses.push("is-tritone");
      minClasses.push("is-tritone");
    }

    let majRoleTag = "";
    let minRoleTag = "";
    if (safeRing === "major") {
      if (isCenter) { majRoleTag = "I"; minRoleTag = "vi"; }
      else if (isSub) { majRoleTag = "IV"; minRoleTag = "ii"; }
      else if (isDom) { majRoleTag = "V"; minRoleTag = "iii"; }
    } else {
      if (isCenter) { minRoleTag = "i"; majRoleTag = "III"; }
      else if (isSub) { minRoleTag = "iv"; majRoleTag = "VI"; }
      else if (isDom) { minRoleTag = "v"; majRoleTag = "VII"; }
    }
    if (isTri && !isCenter) {
      if (safeRing === "major") majRoleTag = "TT";
      else minRoleTag = "TT";
    }

    const majFontSize = d.majorWheel.length > 4 ? ' font-size="9.3"' : "";
    const minFontSize = d.minorWheel.length > 4 ? ' font-size="8.4"' : "";

    return `
      <text class="cof-sig-label ${isCenter ? "is-selected" : ""}" x="${sigPt.x.toFixed(1)}" y="${sigPt.y.toFixed(1)}">${item.sigShort}</text>
      <g class="${majClasses.join(" ")}" role="button" tabindex="0" data-cof-idx="${item.idx}" data-cof-target-ring="major" aria-pressed="${isCenter && safeRing === "major"}" aria-label="${nameWithVisibleText(`${d.majorWheel} ${majRoleTag}`, d.majorFull)}">
        <path class="cof-wedge-path" d="${majPath}"/>
        <text class="cof-wedge-label" x="${majLblPt.x.toFixed(1)}" y="${(majRoleTag ? majLblPt.y - 3.5 : majLblPt.y).toFixed(1)}"${majFontSize}>${d.majorWheel}</text>
        ${majRoleTag ? `<text class="cof-wedge-role-tag" x="${majRolePt.x.toFixed(1)}" y="${majRolePt.y.toFixed(1)}">${majRoleTag}</text>` : ""}
      </g>
      <g class="${minClasses.join(" ")}" role="button" tabindex="0" data-cof-idx="${item.idx}" data-cof-target-ring="minor" aria-pressed="${isCenter && safeRing === "minor"}" aria-label="${nameWithVisibleText(`${d.minorWheel} ${minRoleTag}`, d.minorFull)}">
        <path class="cof-wedge-path" d="${minPath}"/>
        <text class="cof-wedge-label" x="${minLblPt.x.toFixed(1)}" y="${(minRoleTag ? minLblPt.y - 2.5 : minLblPt.y).toFixed(1)}"${minFontSize}>${d.minorWheel}</text>
        ${minRoleTag ? `<text class="cof-wedge-role-tag" x="${minRolePt.x.toFixed(1)}" y="${minRolePt.y.toFixed(1)}">${minRoleTag}</text>` : ""}
      </g>
    `;
  }).join("");

  const activeTitle = safeRing === "minor" ? curDisp.minorFull : curDisp.majorFull;
  const parallelTitle = safeRing === "minor" ? curDisp.majorFull : curDisp.minorFull;
  const centerTitleSize = activeTitle.length > 13 ? ' font-size="11.2"' : activeTitle.length > 10 ? ' font-size="12.5"' : activeTitle.length > 8 ? ' font-size="14.2"' : "";
  const activeCadenceMidi = safeRing === "minor" ? current.minorMidi : current.rootMidi;

  let tabBodyHTML = "";
  if (safeTab === "chords") {
    tabBodyHTML = `
      <div class="cof-scale-strip">
        <strong class="cof-scale-title">${lc("Tonleiter", "Scale", "Gamme")}</strong>
        <ol class="cof-scale-notes" dir="ltr">
          ${harmonic.scaleLabels.map(n => `<li>${n}</li>`).join("")}
        </ol>
      </div>
      <div class="cof-chord-grid">
        ${harmonic.chords.map(ch => `
          <button class="cof-chord-btn ${ch.primary ? "is-primary" : ""}" data-play-cof-chord="${ch.midis.join(",")}" data-cof-bass="${ch.bassMidi}" title="${lc("Tippen zum Anhören", "Tap to hear chord", "Touche pour écouter l’accord")}">
            <span class="cof-chord-deg">${ch.deg}</span>
            <span class="cof-chord-name">${ch.symbol}</span>
            <span class="cof-chord-role">${ch.role}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-cof-scale="${harmonic.scaleMidis.join(",")}">▶ ${lc("Tonleiter hören", "Play Scale", "Écouter la gamme")}</button>
        <button class="btn-tool" data-play-key-cadence="${activeCadenceMidi}" data-key-mode="${safeRing}">▶ ${safeRing === "minor" ? lc("Kadenz i–iv–V–i", "Cadence i–iv–V–i", "Cadence i–iv–V–i") : lc("Kadenz I–IV–V–I", "Cadence I–IV–V–I", "Cadence I–IV–V–I")}</button>
      </div>
    `;
  } else if (safeTab === "signatures") {
    tabBodyHTML = `
      <div class="cof-scale-strip">
        <strong>${curDisp.sigFull}:</strong>
        <span>${curDisp.accText}</span>
      </div>
      <p class="k-tip"><strong>${lc("Lese- & Merktrick:", "Quick Memory Trick:", "Astuce mémo :")}</strong> ${curDisp.trickText}</p>
      ${curDisp.enharmonicText ? `<p class="k-tip"><strong>${lc("Enharmonik:", "Enharmonic Twin:", "Enharmonie :")}</strong> ${curDisp.enharmonicText}</p>` : ""}
      <p class="k-tip"><strong>${lc("Klang & Instrumente:", "Sound & Instruments:", "Son & Instruments :")}</strong> ${curDisp.vibeText}</p>
    `;
  } else {
    // Schritte der Dreh-Modulation einzeln, damit sie nur zwischen den Schritten umbrechen
    const pivotSteps = safeRing === "minor"
      ? [`${curDisp.minorWheel} (i)`, `${leftDisp.minorWheel} (iv = ii)`, "V7", `${curDisp.majorFull} (III)`]
      : [`${curDisp.majorFull} (I)`, `${curDisp.minorWheel} (vi = ii)`, "V7", rightDisp.majorFull];
    tabBodyHTML = `
      <div class="cof-mod-grid">
        <div class="cof-mod-box">
          <strong>${lc("Nächste Nachbarn (±1 Schritt • 6/7 Töne gleich)", "Closest Neighbors (±1 step • 6/7 shared notes)", "Voisins les plus proches (±1 pas • 6/7 notes communes)")}</strong>
          ${lc("Links (−1♭):", "Left (−1♭):", "À gauche (−1♭) :")} <code>${safeRing === "minor" ? leftDisp.minorFull : leftDisp.majorFull}</code><br>
          ${lc("Rechts (+1♯):", "Right (+1♯):", "À droite (+1♯) :")} <code>${safeRing === "minor" ? rightDisp.minorFull : rightDisp.majorFull}</code>
        </div>
        <div class="cof-mod-box">
          <strong>${lc("Selbe Töne / Stärkster Kontrast", "Same Notes / Furthest Contrast", "Mêmes notes / Contraste maximal")}</strong>
          ${lc("Parallele:", "Relative:", "Relatif :")} <code>${parallelTitle}</code><br>
          ${lc("Tritonus-Pol (6 Schritte):", "Tritone Pole (6 steps):", "Pôle triton (6 pas) :")} <code>${safeRing === "minor" ? triDisp.minorFull : triDisp.majorFull}</code>
        </div>
      </div>
      <div class="cof-mod-box cof-pivot-box">
        <strong>${lc("Elegante Dreh-Modulation", "Smooth Pivot Modulation", "Modulation par accord pivot")}</strong>
        <ol class="cof-pivot-path" dir="ltr">
          ${pivotSteps.map(step => `<li><span>${step}</span></li>`).join("")}
        </ol>
        <span>${safeRing === "minor"
          ? lc(
            "Ein gemeinsamer Mollakkord dient als Drehachse und leitet das Ohr unauffällig in die Paralleltonart.",
            "Notice how one shared minor chord smoothly pivots the ear into the relative major.",
            "Remarque comment un accord mineur commun sert de pivot pour glisser en douceur vers le relatif majeur."
          )
          : lc(
            "Ein gemeinsamer Mollakkord dient als Drehachse und leitet das Ohr unauffällig in die Nachbartonart.",
            "Notice how one shared minor chord smoothly pivots the ear into the neighboring key.",
            "Remarque comment un accord mineur commun sert de pivot pour glisser en douceur vers la tonalité voisine."
          )}</span>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-cof-mod="${activeCadenceMidi}" data-key-mode="${safeRing}">▶ ${lc("Modulation anhören", "Hear Smooth Modulation", "Écouter la modulation")}</button>
      </div>
    `;
  }

  return `
    <div class="knowledge-list">
      <section class="cof-lab-card" aria-label="${lc("Interaktiver Quintenzirkel", "Interactive Circle of Fifths", "Cycle des quintes interactif")}">
        <div class="cof-top-controls">
          <div class="k-filter-row" role="group" aria-label="${lc("Dur oder Moll Fokus", "Major or minor focus", "Choix majeur ou mineur")}">
            <button class="k-filter-pill ${safeRing === "major" ? "active" : ""}" aria-pressed="${safeRing === "major"}" data-cof-ring="major">${lc("Dur (Außen)", "Major (Outer)", "Majeur (Ext.)")}</button>
            <button class="k-filter-pill ${safeRing === "minor" ? "active" : ""}" aria-pressed="${safeRing === "minor"}" data-cof-ring="minor">${lc("Moll (Innen)", "Minor (Inner)", "Mineur (Int.)")}</button>
          </div>
          <div class="cof-step-nav">
            <button class="cof-step-btn" data-cof-step="-1" title="${lc("Gegen Uhrzeigersinn (+1♭)", "Move counter-clockwise (+1♭)", "Sens antihoraire (+1♭)")}">◀ −1 ♯ / +1 ♭</button>
            <button class="cof-step-btn" data-cof-step="1" title="${lc("Im Uhrzeigersinn (+1♯)", "Move clockwise (+1♯)", "Sens horaire (+1♯)")}">+1 ♯ ▶</button>
          </div>
        </div>

        <div class="cof-wheel-wrap">
          <svg class="cof-wheel-svg" viewBox="5 5 350 350" role="group" aria-label="${lc("Interaktives Quintenzirkel-Rad", "Interactive Circle of Fifths wheel", "Roue interactive du Cycle des quintes")}">
            ${wedgesSvg}
            <circle class="cof-center-circle" cx="180" cy="180" r="59"/>
            <text class="cof-center-kicker" x="180" y="153">${safeRing === "minor" ? lc("MOLL", "MINOR", "MINEUR") : lc("DUR", "MAJOR", "MAJEUR")} • ${current.sigShort}</text>
            <text class="cof-center-title" x="180" y="177"${centerTitleSize}>${activeTitle}</text>
            <text class="cof-center-sub" x="180" y="196">${lc("Par:", "Rel:", "Rel. :")} ${parallelTitle}</text>
            <text class="cof-center-badge" x="180" y="213">${lc("Feld antippen", "Tap any wedge", "Touche un secteur")}</text>
          </svg>

          <div class="cof-legend">
            <span class="cof-legend-item"><i class="cof-swatch is-sel"></i>${lc("Tonika", "Tonic", "Tonique")}</span>
            <span class="cof-legend-item"><i class="cof-swatch is-par"></i>${lc("Parallele", "Relative", "Relatif")}</span>
            <span class="cof-legend-item"><i class="cof-swatch is-nb"></i>${lc("Nachbarn (IV / V)", "Neighbors (IV / V)", "Voisins (IV / V)")}</span>
            ${safeTab === "modulation" ? `<span class="cof-legend-item"><i class="cof-swatch is-tri"></i>${lc("Gegenpol", "Tritone Pole", "Pôle triton")}</span>` : ""}
          </div>
        </div>

        <div class="k-filter-row" role="tablist" aria-label="${lc("Zirkel-Ansichten", "Circle views", "Vues du cycle")}">
          <button class="k-filter-pill ${safeTab === "chords" ? "active" : ""}" data-cof-tab="chords" role="tab" aria-selected="${safeTab === "chords"}">${lc("Akkorde", "Chords", "Accords")}</button>
          <button class="k-filter-pill ${safeTab === "signatures" ? "active" : ""}" data-cof-tab="signatures" role="tab" aria-selected="${safeTab === "signatures"}">${lc("Vorzeichen", "Signatures", "Armures")}</button>
          <button class="k-filter-pill ${safeTab === "modulation" ? "active" : ""}" data-cof-tab="modulation" role="tab" aria-selected="${safeTab === "modulation"}">${lc("Modulation", "Modulation", "Modulation")}</button>
        </div>

        <div class="cof-detail-panel">
          <div class="cof-detail-header">
            <h4>${activeTitle} <span style="font-weight:600;color:var(--raccoon-muted);font-size:0.82rem;">(${parallelTitle})</span></h4>
            <span class="k-ratio-chip">${curDisp.sigFull}</span>
          </div>
          ${tabBodyHTML}
        </div>
      </section>

      <div class="k-sibling-bar">
        <span><strong>${lc("Hintergrund & Praxis-Wissen:", "Background & Practice Guide:", "Principes & Guide pratique :")}</strong> ${lc("Erfahre, warum sich der Zirkel schließt, wie du ihn in Sekunden liest und zum Üben nutzt.", "Learn why the circle closes, how to read it in seconds, and how to use it in daily practice.", "Découvre pourquoi le cycle se referme, comment le lire en quelques secondes et l’utiliser au quotidien.")}</span>
        <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">${lc("Quintenzirkel verstehen →", "Understand the Circle of Fifths →", "Comprendre le Cycle des quintes →")}</button>
      </div>
    </div>
  `;
}

function renderCircleOfFifthsReferenceHTML() {
  const lc = circleLocalizer();
  return `
    <div class="knowledge-list">
      ${renderCircleOfFifthsTheoryHTML()}

      <div class="k-sibling-bar">
        <span><strong>${lc("Alle 12 Tonarten im Detail:", "Complete 12-Key Atlas:", "Atlas complet des 12 tonalités :")}</strong> ${lc("Alle Generalvorzeichen, Dreiklänge & Moll-Varianten auf einen Blick.", "Browse signatures, chord tables & natural/harmonic/melodic minor.", "Armures, accords diatoniques et les 3 gammes mineures d’un coup d’œil.")}</span>
        <button type="button" class="btn-tool" data-jump-ref="keys">${lc("Tonarten &amp; Vorzeichen →", "Keys &amp; Signatures →", "Tonalités &amp; Armures →")}</button>
      </div>
    </div>
  `;
}

function getLocalizedNotationReferenceCopy() {
  return pickLocalizedKnowledgeData("notationReferenceCopy");
}

// H und B heißen nicht überall gleich: dieselben zwei Tasten in drei Schreibweisen
const NOTATION_HB_NAMES = Object.freeze([["H", "B"], ["B", "B♭"], ["si", "si♭"]]);

function renderNotationReferenceHTML() {
  const copy = getLocalizedNotationReferenceCopy();
  const octaveStaff = (clef, steps, title, notes) => `
          <div class="notation-knowledge-card">
            <strong>${title}</strong>
            ${buildNotationKnowledgeStaffSVG(clef, steps, { width: 260, noteSpacing: 56, showLabels: true, labelDual: true })}
            <div class="k-btn-row">${notes.map(octave =>
              `<button type="button" class="btn-tool" data-play-solo-note="C${octave}" dir="ltr">▶ ${formatNotationOctaveName("C", 0, octave)}</button>`).join("")}</div>
          </div>`;
  return `
      <!-- 1. Aufbau des 5-Linien-Systems -->
      <article class="knowledge-card">
        ${renderKnowledgeCardHeadHTML(copy, 1, "peach")}
        <p>${copy.sec1Lead}</p>
        ${renderKnowledgeFigureHTML("notation-why-clef")}
      </article>

      <!-- 2. Notennamen & Oktaven -->
      <article class="knowledge-card">
        ${renderKnowledgeCardHeadHTML(copy, 2, "sage", ' dir="ltr"')}
        <p>${copy.sec2Lead}</p>
        ${renderKnowledgeFigureHTML("notation-octaves")}
        <h5>${copy.sec2StaffTitle}</h5>
        <div class="notation-knowledge-grid">${
          octaveStaff("bass", [-4, 3, 10], copy.sec2BassTitle, [2, 3, 4])}${
          octaveStaff("treble", [-2, 5, 12], copy.sec2TrebleTitle, [4, 5, 6])}
        </div>
        <div class="k-meta-box">${copy.sec2Notes.map(note => `<div>${note}</div>`).join("")}</div>
      </article>

      <!-- 3. Notenschlüssel -->
      <article class="knowledge-card">
        ${renderKnowledgeCardHeadHTML(copy, 3, "lilac")}
        <p>${copy.sec3Lead}</p>
        ${renderKnowledgeFigureHTML("notation-clefs")}
        <p>${copy.sec3Octave}</p>
      </article>

      <!-- 4. Hilfslinien -->
      <article class="knowledge-card">
        ${renderKnowledgeCardHeadHTML(copy, 4, "peach")}
        <p>${copy.sec4Lead}</p>
        ${renderKnowledgeFigureHTML("notation-ledger")}
        <h5>${copy.sec4DistTitle}</h5>
        ${renderKnowledgeFigureHTML("notation-distance")}
      </article>

      <!-- 5. Vorzeichen & Schreibweisen -->
      <article class="knowledge-card">
        ${renderKnowledgeCardHeadHTML(copy, 5, "sage")}
        <p>${copy.sec5Lead}</p>
        ${renderKnowledgeFigureHTML("notation-accidentals")}
        <h5>${copy.sec5NamesTitle}</h5>
        <p>${copy.sec5NamesText}</p>
        <table class="k-figure-table is-names">
          <thead><tr><td></td><th scope="col">${copy.sec5NamesWhite}</th><th scope="col">${copy.sec5NamesBlack}</th></tr></thead>
          <tbody>${NOTATION_HB_NAMES.map((names, i) => `
            <tr><th scope="row">${copy.sec5NamesLangs[i]}</th>${names.map(name => `<td dir="ltr">${name}</td>`).join("")}</tr>`).join("")}
          </tbody>
        </table>
      </article>

      <!-- 6. Generalvorzeichen -->
      <article class="knowledge-card">
        ${renderKnowledgeCardHeadHTML(copy, 6, "peach")}
        <p>${copy.sec6Lead}</p>
        ${renderKnowledgeFigureHTML("notation-key-signature")}
      </article>
  `;
}

function getLocalizedArrangingReferenceCopy() {
  return pickLocalizedKnowledgeData("arrangingReferenceCopy");
}

function renderArrangingReferenceHTML() {
  const copy = getLocalizedArrangingReferenceCopy();
  return `
    <!-- 1. Was ist Arrangieren? -->
    <article class="knowledge-card">
      ${renderKnowledgeCardHead("sage", copy.sec1Tag, copy.sec1Chip, copy.sec1Title)}
      <p>${copy.sec1Lead}</p>
      ${renderKnowledgeFigureHTML("arr-styles")}
      <p>${copy.sec1After}</p>
    </article>

    <!-- 2. Form und Spannungsbogen -->
    <article class="knowledge-card">
      ${renderKnowledgeCardHead("peach", copy.sec2Tag, copy.sec2Chip, copy.sec2Title)}
      <p>${copy.sec2Lead}</p>
      ${renderKnowledgeFigureHTML("arr-form")}
      <p>${copy.sec2After}</p>
    </article>

    <!-- 3. Vier Schichten -->
    <article class="knowledge-card">
      ${renderKnowledgeCardHead("lilac", copy.sec3Tag, copy.sec3Chip, copy.sec3Title)}
      <p>${copy.sec3Lead}</p>
      ${renderKnowledgeFigureHTML("arr-layers")}
    </article>

    <!-- 4. Register und Voicings -->
    <article class="knowledge-card">
      ${renderKnowledgeCardHead("sage", copy.sec4Tag, copy.sec4Chip, copy.sec4Title)}
      <p>${copy.sec4Lead}</p>
      ${renderKnowledgeFigureHTML("arr-register")}
      <h5>${copy.dropTitle}</h5>
      ${renderKnowledgeFigureHTML("arr-drop2")}
      <p>${copy.sec4After}</p>
    </article>

    <!-- 5. Spannung und Dialog -->
    <article class="knowledge-card">
      ${renderKnowledgeCardHead("peach", copy.sec5Tag, copy.sec5Chip, copy.sec5Title)}
      ${renderKnowledgeFigureHTML("arr-dialog")}
    </article>

    <!-- 6. Reharmonisation und Praxis-Check -->
    <article class="knowledge-card">
      ${renderKnowledgeCardHead("lilac", copy.sec6Tag, copy.sec6Chip, copy.sec6Title)}
      <p>${copy.sec6Lead}</p>
      ${renderKnowledgeFigureHTML("arr-reharm")}
      <h5>${copy.checkTitle}</h5>
      <ul class="article-steps-list">
        ${copy.checks.map(item => `<li>${item.replace("{c}", getArrangingLimitName())}</li>`).join("")}
      </ul>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">${copy.sec6JumpEnsembles}</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">${copy.sec6JumpCadences}</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">${copy.sec6JumpPhysics}</button>
      </div>
    </article>
  `;
}

// =========================================================================
// WISSENSMODUL: AKKORDE & HARMONIEBAU
// =========================================================================
function getLocalizedChordsEncyclopedia() {
  return pickLocalizedKnowledgeData("chordsEncyclopedia");
}

function getLocalizedChordsReferenceCopy() {
  return pickLocalizedKnowledgeData("chordsReferenceCopy");
}

/** Text zu einem Akkord des Lexikons. Töne, Aufbau in Halbtönen und Stufen zeigt die Klaviatur daneben. */
function renderChordLexiconTextHTML(entry) {
  const copy = getLocalizedChordsReferenceCopy();
  return `
    <span class="k-figure-heading">${entry.name}</span>
    <span class="k-figure-meta">${entry.structure}</span>
    <p><strong>${copy.lblCharacter}</strong> ${entry.character}</p>
    <p><strong>${copy.lblUsage}</strong> ${entry.usage}</p>
  `;
}

// Zwei Oktaven übereinander: 9, 11 und 13 stehen genau über 2, 4 und 6
function renderChordExtensionTableHTML(copy) {
  const row = (label, first) => `
    <tr>
      <th scope="row">${label}</th>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<td${[1, 3, 5].includes(i) ? ` class="${first === 1 ? "is-source" : "is-target"}"` : ""}>${first + i}</td>`).join("")}
    </tr>`;
  return `<table class="k-figure-table is-extensions" dir="ltr"><tbody>${row(copy.sec5ExtHigh, 8)}${row(copy.sec5ExtLow, 1)}</tbody></table>`;
}

const CHORD_RECIPE_COLUMNS = Object.freeze(["1", "2", "3", "5", "♭7", "7", "9"]);
const CHORD_RECIPES = Object.freeze([
  { symbol: "Csus2", degrees: ["1", "2", "5"], sound: "48:60,62,67" },
  { symbol: "Cadd9", degrees: ["1", "3", "5", "9"], sound: "48:60,64,67,74" },
  { symbol: "C9", degrees: ["1", "3", "5", "♭7", "9"], sound: "48:60,64,67,70,74" },
  { symbol: "Cmaj9", degrees: ["1", "3", "5", "7", "9"], sound: "48:60,64,67,71,74" }
]);

function renderChordRecipeTableHTML() {
  return `
    <table class="k-figure-table is-recipe" dir="ltr">
      <thead><tr><td></td>${CHORD_RECIPE_COLUMNS.map(col => `<th scope="col">${col}</th>`).join("")}</tr></thead>
      <tbody>${CHORD_RECIPES.map(({ symbol, degrees, sound }) => `
        <tr>
          <th scope="row"><button type="button" class="btn-tool" data-play-chord-seq="${sound}">▶ ${symbol}</button></th>
          ${CHORD_RECIPE_COLUMNS.map(col => `<td>${degrees.includes(col) ? `<span class="k-figure-dot">${col}</span>` : ""}</td>`).join("")}
        </tr>`).join("")}</tbody>
    </table>`;
}

function renderChordsReferenceHTML() {
  const copy = getLocalizedChordsReferenceCopy();
  const head = (tone, tag, chip, title, chipAttr = "") => `
        <div class="k-card-top-row">
          <span class="k-card-tag tag-${tone}">${tag}</span>
          <span class="k-ratio-chip"${chipAttr}>${chip}</span>
        </div>
        <h4>${title}</h4>`;

  return `
    <div class="knowledge-list">
      <!-- 1. Grundprinzip: Terzschichtung -->
      <article class="knowledge-card">
        ${head("peach", copy.sec1Tag, copy.sec1Chip, copy.sec1Title)}
        <p>${copy.sec1Lead}</p>
        ${renderKnowledgeFigureHTML("chord-build")}
        <p>${copy.sec1After}</p>
      </article>

      <!-- 2. Akkord-Lexikon -->
      <article class="knowledge-card">
        ${head("sage", copy.lexTag, copy.lexChip, copy.lexTitle)}
        <p>${copy.lexIntro}</p>
        ${renderKnowledgeFigureHTML("chord-lexicon")}
      </article>

      <!-- 3. Akkordumkehrungen & Slash-Chords -->
      <article class="knowledge-card">
        ${head("lilac", copy.sec3Tag, copy.sec3Chip, copy.sec3Title, ' dir="ltr"')}
        <p>${copy.sec3Lead}</p>
        ${renderKnowledgeFigureHTML("chord-inversions")}
        <p>${copy.sec3Slash}</p>
        <h5>${copy.sec3WalkTitle}</h5>
        ${renderKnowledgeFigureHTML("chord-walkdown")}
      </article>

      <!-- 4. Diatonische Stufenakkorde -->
      <article class="knowledge-card">
        ${head("peach", copy.sec4Tag, copy.sec4Chip, copy.sec4Title)}
        <p>${copy.sec4Lead}</p>
        ${renderKnowledgeFigureHTML("chord-degrees")}
      </article>

      <!-- 5. Optionstöne, Voicings & Stimmführung -->
      <article class="knowledge-card">
        ${head("sage", copy.sec5Tag, copy.sec5Chip, copy.sec5Title, ' dir="ltr"')}
        <h5>${copy.sec5ExtTitle}</h5>
        <p>${copy.sec5ExtText}</p>
        ${renderChordExtensionTableHTML(copy)}
        <h5>${copy.sec5MixTitle}</h5>
        <p>${copy.sec5MixText}</p>
        ${renderChordRecipeTableHTML()}
        <p>${copy.sec5Guide}</p>
        <h5>${copy.sec5VoiceTitle}</h5>
        ${renderKnowledgeFigureHTML("chord-voice-leading")}
      </article>

      <!-- 6. Lead-Sheet-Spickzettel: Akkordsymbole lesen -->
      <article class="knowledge-card">
        <div class="k-card-top-row">
          <span class="k-card-tag tag-lilac">${copy.sec6Tag}</span>
          <span class="k-ratio-chip">${copy.sec6Chip}</span>
        </div>
        <h4>${copy.sec6Title}</h4>
        <p>${copy.sec6Intro}</p>
        <div class="chord-symbol-grid">
          ${copy.sec6Rows.map(row => `
            <div class="chord-symbol-row">
              <code class="chord-symbol-code" dir="ltr">${row.code}</code>
              <span class="chord-symbol-meaning">${row.meaning}</span>
            </div>
          `).join("")}
        </div>
        <div class="k-meta-box" style="margin-top:0.55rem;">
          <div>${copy.sec6Note}</div>
        </div>
      </article>

      <!-- 7. Gehörbildungs-Kompass & Querverweise -->
      <article class="knowledge-card">
        <div class="k-card-top-row">
          <span class="k-card-tag tag-peach">${copy.sec7Tag}</span>
          <span class="k-ratio-chip">${copy.sec7Chip}</span>
        </div>
        <h4>${copy.sec7Title}</h4>
        <ul class="article-steps-list">
          ${copy.sec7Steps.map(step => `<li>${step}</li>`).join("")}
        </ul>
        <div class="k-btn-row" style="margin-top:0.55rem;">
          <button type="button" class="btn-tool" data-jump-ref="intervals">${copy.sec7JumpIntervals}</button>
          <button type="button" class="btn-tool" data-jump-ref="cadences">${copy.sec7JumpCadences}</button>
          <button type="button" class="btn-tool" data-jump-ref="circle-of-fifths">${copy.sec7JumpCircle}</button>
          <button type="button" class="btn-tool" data-jump-ref="arranging">${copy.sec7JumpArranging}</button>
        </div>
      </article>
    </div>
  `;
}

// =========================================================================
// WISSENSMODUL: PRODUKTION & MIXING
// =========================================================================
function getLocalizedProductionReferenceCopy() {
  return pickLocalizedKnowledgeData("productionReferenceCopy");
}

function renderProductionReferenceHTML() {
  const copy = getLocalizedProductionReferenceCopy();
  return `
    <!-- 1. Frequenz-Landkarte -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">${copy.sec1Tag}</span>
        <span class="k-ratio-chip" dir="ltr">${copy.sec1Chip}</span>
      </div>
      <h4>${copy.sec1Title}</h4>
      <p>${copy.sec1Lead}</p>
      <div class="prod-band-grid">
        ${copy.bands.map(b => `
          <div class="prod-band-card">
            <div class="prod-band-head">
              <span class="prod-band-hz">${b.title}</span>
              <span class="prod-band-range" dir="ltr">${b.range}</span>
            </div>
            <p class="prod-band-desc">${b.desc}</p>
            <div class="prod-band-actions">
              <button type="button" class="btn-tool" data-play-eq-noise="${b.hz}">${copy.btnEqAb}</button>
              <button type="button" class="btn-tool" data-play-prod-tone="${b.hz}">${copy.btnTone}</button>
            </div>
          </div>
        `).join("")}
      </div>
    </article>

    <!-- 2. Equalizer (EQ) verstehen -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">${copy.sec2Tag}</span>
        <span class="k-ratio-chip">${copy.sec2Chip}</span>
      </div>
      <h4>${copy.sec2Title}</h4>
      <p>${copy.sec2Lead}</p>
      <ul class="k-physics-list">
        ${copy.sec2Items.map(item => `<li>${item}</li>`).join("")}
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-prod-filter="lowcut">${copy.sec2BtnLowcut}</button>
        <button type="button" class="btn-tool" data-play-prod-filter="highcut">${copy.sec2BtnHighcut}</button>
        <button type="button" class="btn-tool" data-play-prod-filter="wide-q">${copy.sec2BtnWideQ}</button>
        <button type="button" class="btn-tool" data-play-prod-filter="narrow-q">${copy.sec2BtnNarrowQ}</button>
        <button type="button" class="btn-tool" data-play-prod-filter="cut-mid">${copy.sec2BtnCutMid}</button>
      </div>
    </article>

    <!-- 3. Stereobild & Panorama -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">${copy.sec3Tag}</span>
        <span class="k-ratio-chip">${copy.sec3Chip}</span>
      </div>
      <h4>${copy.sec3Title}</h4>
      <p>${copy.sec3Lead}</p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>${copy.sec3LeftTitle}</h5>
          <p>${copy.sec3LeftText}</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>${copy.sec3RightTitle}</h5>
          <p>${copy.sec3RightText}</p>
        </div>
      </div>
      <div class="k-meta-box" style="margin-top:0.5rem;">
        <div>${copy.sec3Note}</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-prod-demo="mono-mix">${copy.sec3BtnMono}</button>
        <button type="button" class="btn-tool" data-play-prod-demo="stereo-mix">${copy.sec3BtnStereo}</button>
        <button type="button" class="btn-tool" data-play-prod-demo="pan-sweep">${copy.sec3BtnPanSweep}</button>
      </div>
    </article>

    <!-- 4. Tiefenstaffelung -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">${copy.sec4Tag}</span>
        <span class="k-ratio-chip">${copy.sec4Chip}</span>
      </div>
      <h4>${copy.sec4Title}</h4>
      <p>${copy.sec4Lead}</p>
      <ul class="article-steps-list">
        ${copy.sec4Steps.map(step => `<li>${step}</li>`).join("")}
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-prod-demo="depth-dry">${copy.sec4BtnDry}</button>
        <button type="button" class="btn-tool" data-play-prod-demo="depth-wet">${copy.sec4BtnWet}</button>
      </div>
    </article>

    <!-- 5. Dynamik, Kompressor & Headroom -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">${copy.sec5Tag}</span>
        <span class="k-ratio-chip" dir="ltr">${copy.sec5Chip}</span>
      </div>
      <h4>${copy.sec5Title}</h4>
      <p>${copy.sec5Lead}</p>
      <div class="physics-fact-grid">
        ${copy.sec5Facts.map(f => `
          <div class="physics-fact-item">
            <strong>${f.title}</strong>
            ${f.text}
          </div>
        `).join("")}
      </div>
      <div class="k-meta-box" style="margin-top:0.55rem;">
        <div>${copy.sec5Headroom}</div>
      </div>
    </article>

    <!-- 6. Abhör-Praxis, Gehörschutz & Querverweise -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">${copy.sec6Tag}</span>
        <span class="k-ratio-chip">${copy.sec6Chip}</span>
      </div>
      <h4>${copy.sec6Title}</h4>
      <ul class="article-steps-list">
        ${copy.sec6Steps.map(step => `<li>${step}</li>`).join("")}
      </ul>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-open-article-link="art-frequency-words">${copy.sec6JumpArticle}</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">${copy.sec6JumpPhysics}</button>
        <button type="button" class="btn-tool" data-jump-ref="arranging">${copy.sec6JumpArranging}</button>
      </div>
    </article>
  `;
}

// =========================================================================
// WISSENSMODUL: MELODIE, PHRASIERUNG & SONGFORM
// =========================================================================
function getLocalizedMelodyReferenceCopy() {
  return pickLocalizedKnowledgeData("melodyReferenceCopy");
}

function renderMelodyReferenceHTML() {
  const copy = getLocalizedMelodyReferenceCopy();
  return `
    <!-- 1. Schritt, Sprung & Kontur -->
    <article class="knowledge-card">
      ${renderKnowledgeCardHead("peach", copy, "sec1")}
      <p>${copy.sec1Lead}</p>
      ${renderKnowledgeFigureHTML("melody-steps")}
      <h5>${copy.sec1ShapeTitle}</h5>
      ${renderKnowledgeFigureHTML("melody-contours")}
    </article>

    <!-- 2. Motiv, Variation & Sequenz -->
    <article class="knowledge-card">
      ${renderKnowledgeCardHead("sage", copy, "sec2")}
      <p>${copy.sec2Lead}</p>
      ${renderKnowledgeFigureHTML("melody-motif")}
    </article>

    <!-- 3. Phrasierung & Frage–Antwort -->
    <article class="knowledge-card">
      ${renderKnowledgeCardHead("lilac", copy, "sec3")}
      <p>${copy.sec3Lead}</p>
      ${renderKnowledgeFigureHTML("melody-period")}
    </article>

    <!-- 4. Akkordtöne vs. Spannungstöne -->
    <article class="knowledge-card">
      ${renderKnowledgeCardHead("peach", copy, "sec4")}
      <p>${copy.sec4Lead}</p>
      ${renderKnowledgeFigureHTML("melody-chord-tones")}
    </article>

    <!-- 5. Songformen & Spannungsbogen -->
    <article class="knowledge-card">
      ${renderKnowledgeCardHead("sage", copy, "sec5")}
      <p>${copy.sec5Lead}</p>
      ${renderKnowledgeFigureHTML("melody-song")}
      <h5>${copy.sec5AabaTitle}</h5>
      <div class="k-figure-form" dir="ltr" aria-hidden="true">${["A", "A", "B", "A"].map(part => `<span${part === "B" ? ' class="is-contrast"' : ""}>${part}</span>`).join("")}</div>
      <p>${copy.sec5Note}</p>
      <button type="button" class="btn-tool" data-open-article-link="art-musical-form">${escapeHtml(copy.sec5FormLink)} →</button>
    </article>

    <!-- 6. Gehörbildungs-Kompass & Querverweise -->
    <article class="knowledge-card">
      ${renderKnowledgeCardHead("lilac", copy, "sec6")}
      <ul class="article-steps-list">
        ${copy.sec6Steps.map(step => `<li>${step}</li>`).join("")}
      </ul>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="solfege">${copy.sec6JumpSolfege}</button>
        <button type="button" class="btn-tool" data-jump-ref="intervals">${copy.sec6JumpIntervals}</button>
        <button type="button" class="btn-tool" data-jump-ref="rhythm">${copy.sec6JumpRhythm}</button>
        <button type="button" class="btn-tool" data-jump-ref="arranging">${copy.sec6JumpArranging}</button>
      </div>
    </article>
  `;
}

// =========================================================================
// WISSENSMODUL: TABULATUR (Zeichner & Abspielen: js/tablature.js)
// =========================================================================
// Saiten: Index 0 = tiefste. Dauern in Ticks, Viertel = 12. Eigene kurze Beispiele, keine Songzitate.
const TABLATURE_EXAMPLES = (() => {
  const one = (s, f, dur = 12, more = {}) => ({ notes: [{ s, f }], dur, ...more });
  const eighths = 6;
  const half = 24;
  return {
    // C-Dur: fünf einzelne Töne, danach alle zusammen
    chord: {
      bpm: 150, letRing: true,
      beats: [one(1, 3), one(2, 2), one(3, 0), one(4, 1), one(5, 0, 12, { space: 1.5 }),
        { notes: [[1, 3], [2, 2], [3, 0], [4, 1], [5, 0]].map(([s, f]) => ({ s, f })), dur: half }]
    },
    riff: {
      bpm: 126,
      beats: [one(1, 0), one(1, 0), one(1, 3), one(2, 0), one(1, 3), one(2, 2), one(2, 0),
        { notes: [{ s: 1, f: 0 }, { s: 2, f: 2 }], dur: half }]
    },
    minor: { bpm: 126, letRing: true, beats: [one(1, 0), one(2, 2), one(3, 2), one(4, 1), one(5, 0, half)] },
    legend: { rhythm: true, beats: [one(2, 2), one(2, 2, eighths), one(2, 2, eighths), one(2, 2, half), one(2, 2, 48)] },
    rhythmA: { bpm: 96, rhythm: true, beats: [one(1, 0), one(1, 3), one(2, 0, eighths), one(2, 2, eighths), one(2, 0)] },
    rhythmB: { bpm: 96, rhythm: true, beats: [one(1, 0, eighths), one(1, 3, eighths), one(2, 0, eighths), one(2, 2, eighths), one(2, 0, half)] },
    // Artikel „Stimmt dieser Tab?“: Riff ear-3-01 aus js/tab-phrases.js, einmal mit falschem drittem Ton
    checkPlayed: { rhythm: true, beats: [one(1, 0), one(2, 0, eighths), one(1, 3, eighths), one(0, 3), one(1, 0)] },
    checkWritten: { rhythm: true, beats: [one(1, 0), one(2, 0, eighths), one(1, 2, eighths), one(0, 3), one(1, 0)] },
    checkCapo: { beats: [one(1, 2), one(2, 2, eighths), one(1, 5, eighths), one(0, 5), one(1, 2)] },
    checkRhythm: { beats: [one(1, 0, eighths), one(2, 0, eighths), one(1, 3), one(0, 3), one(1, 0)] },
    checkStart: { beats: [one(1, 0)] },
    bass: { bpm: 116, instrument: "bass", beats: [one(1, 3), one(2, 2), one(2, 5), one(3, 2), one(3, 5), one(3, 2), one(2, 5), one(1, 3, half)] },
    signs: {
      hammer: { bpm: 92, beats: [one(4, 5, 12, { tech: "h" }), one(4, 7)] },
      pull: { bpm: 92, beats: [one(4, 7, 12, { tech: "p" }), one(4, 5)] },
      slide: { bpm: 110, beats: [one(4, 5, 12, { tech: "/", space: 1 }), one(4, 7, 12, { space: 0.8 }), one(4, 7, 12, { tech: "\\" }), one(4, 5)] },
      bend: { bpm: 50, beats: [one(4, 7, 12, { tech: "b", amount: "½" })] },
      vibrato: { bpm: 50, beats: [one(4, 7, 12, { tech: "~" })] },
      palm: { bpm: 222, beats: [one(0, 0, 12, { tech: "pm" }), one(0, 0, 12, { tech: "pm" }), one(0, 0, 12, { tech: "pm" })] },
      mute: { bpm: 60, beats: [{ notes: [2, 3, 4].map(s => ({ s, f: "x" })) }] }
    }
  };
})();

function getLocalizedTablatureReferenceCopy() {
  return pickLocalizedKnowledgeData("tablatureReferenceCopy");
}

/** Hinweis-Karte in verwandten Modulen (Notation, Zupfinstrumente) */
function renderTablatureLinkCard() {
  const copy = getLocalizedTablatureReferenceCopy();
  return `
    <article class="knowledge-card">
      <h4>${copy.linkTitle}</h4>
      <p>${copy.linkText}</p>
      <div class="k-btn-row">
        <button type="button" class="btn-tool" data-jump-ref="tablature">${copy.linkBtn}</button>
      </div>
    </article>
  `;
}

/** Bild zu einem Beispiel aus TABLATURE_EXAMPLES samt Vorlesetext */
function buildTablatureExampleSVG(key, options = {}) {
  const { beats, instrument = "guitar", rhythm = false } = TABLATURE_EXAMPLES[key];
  const names = options.names || getTabStringNames(instrument);
  return buildTabSVG(beats, {
    strings: names.length, width: 300, gap: 13, digit: 14, rhythm, ...options, names,
    label: `${tr("Tabulatur", "Tablature")}: ${describeTab(beats, names, { rhythm })}`
  });
}

// Was eine Schreibweise zeigt: 1 = ja, 0 = nein, 0.5 = manchmal. Zeilen wie copy.sec3Table
const TABLATURE_COMPARISON = Object.freeze([[1, 1, 0], [1, 0, 1], [0.5, 0, 1], [0, 0, 1], [0, 0, 1]]);

function renderTablatureComparisonTableHTML(copy) {
  const cell = value => value === 0.5 ? copy.sec3Often
    : `<span aria-hidden="true">${value ? "✓" : "–"}</span><span class="visually-hidden">${value ? tr("Ja", "Yes") : tr("Nein", "No")}</span>`;
  return `
      <table class="k-figure-table is-names is-compare">
        <thead><tr><td></td>${[copy.sec3TabTitle, copy.sec3GripTitle, copy.sec3NotesTitle].map(name => `<th scope="col">${name}</th>`).join("")}</tr></thead>
        <tbody>${TABLATURE_COMPARISON.map((row, i) => `
          <tr><th scope="row">${copy.sec3Table[i]}</th>${row.map(value => `<td${value === 1 ? ' class="is-yes"' : ""}>${cell(value)}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>`;
}

function renderTablatureReferenceHTML() {
  const copy = getLocalizedTablatureReferenceCopy();
  const withNames = html => html.replaceAll("{h}", getTabStringNames("guitar")[4]);
  const figure = (picture, title, text, buttons = "") => `
      <div class="notation-knowledge-card tab-example">
        ${picture}
        <h5>${title}</h5>
        ${text ? `<p>${text}</p>` : ""}
        ${buttons ? `<div class="k-btn-row">${buttons}</div>` : ""}
      </div>`;
  const list = items => `<ul class="k-physics-list">${items.map(item => `<li>${item}</li>`).join("")}</ul>`;
  const card = (nr, tone, body) => `
    <article class="knowledge-card">
      ${renderKnowledgeCardHeadHTML(copy, nr, tone)}
      <p>${withNames(copy[`sec${nr}Lead`])}</p>
      ${body}
    </article>`;

  // a-Moll in Noten: für Gitarre eine Oktave höher geschrieben, als es klingt (a, e', a', c'', e'')
  const notesSvg = buildNotationKnowledgeStaffSVG("treble", [-4, 0, 3, 5, 7], { width: 340, showLabels: true });
  const playMinor = `<button type="button" class="btn-tool" data-play-tab="minor">▶ <span class="demo-action">${copy.sec3Btn}</span></button>`;
  const fretboardLabel = getInstrumentToolLinkLabel({ type: "tool", target: "fretboard" });
  const tunerLabel = getInstrumentToolLinkLabel({ type: "tool", target: "tuner" });
  const capoLabel = getInstrumentToolLinkLabel({ type: "tool", target: "capo" });

  return [
    card(1, "peach", `
      ${renderKnowledgeFigureHTML("tab-strings")}
      <div class="k-meta-box"><div>${copy.sec1Memory}</div></div>
      ${list(copy.sec1Points)}`),
    card(2, "sage", `
      ${renderKnowledgeFigureHTML("tab-numbers")}
      <h5>${copy.sec2FigTitle}</h5>
      ${renderKnowledgeFigureHTML("tab-riff")}`),
    card(3, "lilac", `
      <div class="notation-knowledge-grid">
        ${figure(buildTablatureExampleSVG("minor"), copy.sec3TabTitle, "", playMinor)}
        ${figure(buildTabGripSVG([-1, 0, 2, 2, 1, 0], copy.sec3GripLabel), copy.sec3GripTitle, copy.sec3GripText)}
        ${figure(notesSvg, copy.sec3NotesTitle, "")}
      </div>
      ${renderTablatureComparisonTableHTML(copy)}
      <p>${copy.sec3Tool}</p>
      <div class="k-btn-row"><button type="button" class="btn-tool" data-open-tool="fretboard">${fretboardLabel}</button></div>`),
    card(4, "peach", `
      ${renderKnowledgeFigureHTML("tab-rhythm")}
      ${list(copy.sec4Points.slice(1))}
      <h5>${copy.sec4LegendTitle}</h5>
      ${renderKnowledgeFigureHTML("tab-legend")}
      <div class="k-meta-box"><div>${copy.sec4Tip}</div></div>
      <div class="k-btn-row"><button type="button" class="btn-tool" data-open-article-link="art-check-tabs">${copy.sec4Article}</button></div>`),
    card(5, "sage", `
      ${renderKnowledgeFigureHTML("tab-signs")}
      <div class="k-meta-box"><div>${copy.sec5Note}</div></div>`),
    card(6, "lilac", `
      <h5>${copy.sec6TuningTitle}</h5>
      ${renderKnowledgeFigureHTML("tab-tuning")}
      <h5>${copy.sec6CapoTitle}</h5>
      ${renderKnowledgeFigureHTML("tab-capo")}
      <div class="k-btn-row">
        <button type="button" class="btn-tool" data-open-tuner>${tunerLabel}</button>
        <button type="button" class="btn-tool" data-open-capo-tool data-explorer-hide="1">${capoLabel}</button>
      </div>`),
    card(7, "peach", `
      <h5>${copy.sec7FigTitle}</h5>
      ${renderKnowledgeFigureHTML("tab-bass")}
      ${list(copy.sec7Points)}`)
  ].join("");
}

// =========================================================================
// WISSENSMODUL: KONTRAPUNKT & STIMMFÜHRUNG
// =========================================================================
function getLocalizedCounterpointReferenceCopy() {
  return pickLocalizedKnowledgeData("counterpointReferenceCopy");
}

function renderCounterpointReferenceHTML() {
  const copy = getLocalizedCounterpointReferenceCopy();
  return `
    <!-- 1. Was ist Kontrapunkt? -->
    <article class="knowledge-card">
      ${renderKnowledgeCardHead("lilac", copy, "sec1")}
      <p>${copy.sec1Lead}</p>
      ${renderKnowledgeFigureHTML("cp-texture")}
    </article>

    <!-- 2. Die 4 Stimmbewegungen -->
    <article class="knowledge-card">
      ${renderKnowledgeCardHead("sage", copy, "sec2")}
      <p>${copy.sec2Lead}</p>
      ${renderKnowledgeFigureHTML("cp-motion")}
    </article>

    <!-- 3. Konsonanz & Parallelen-Verbot -->
    <article class="knowledge-card">
      ${renderKnowledgeCardHead("peach", copy, "sec3")}
      <p>${copy.sec3Lead}</p>
      ${renderKnowledgeFigureHTML("cp-parallels")}
      <h5>${copy.sec3OvertoneTitle}</h5>
      <p>${copy.sec3OvertoneText}</p>
      ${renderKnowledgeFigureHTML("cp-overtones")}
    </article>

    <!-- 4. Die 5 Gattungen nach Fux -->
    <article class="knowledge-card">
      ${renderKnowledgeCardHead("lilac", copy, "sec4")}
      <p>${copy.sec4Lead}</p>
      ${renderKnowledgeFigureHTML("cp-species")}
    </article>

    <!-- 5. Imitation, Kanon & Fuge -->
    <article class="knowledge-card">
      ${renderKnowledgeCardHead("sage", copy, "sec5")}
      <p>${copy.sec5Lead}</p>
      ${renderKnowledgeFigureHTML("cp-imitation")}
      <h5>${copy.sec5TransformTitle}</h5>
      ${renderKnowledgeFigureHTML("cp-transform")}
    </article>

    <!-- 6. Kontrapunkt heute & Hör-Kompass -->
    <article class="knowledge-card">
      ${renderKnowledgeCardHead("peach", copy, "sec6")}
      <p>${copy.sec6Lead}</p>
      <ul class="article-steps-list">
        ${copy.sec6Steps.map(step => `<li>${step}</li>`).join("")}
      </ul>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="melody">${copy.sec6JumpMelody}</button>
        <button type="button" class="btn-tool" data-jump-ref="intervals">${copy.sec6JumpIntervals}</button>
        <button type="button" class="btn-tool" data-jump-ref="chords">${copy.sec6JumpChords}</button>
        <button type="button" class="btn-tool" data-jump-ref="arranging">${copy.sec6JumpArranging}</button>
      </div>
    </article>
  `;
}

// =========================================================================
// WISSENSMODUL: INTONATION
// =========================================================================
function getLocalizedIntonationReferenceCopy() {
  return pickLocalizedKnowledgeData("intonationReferenceCopy");
}

function renderIntonationReferenceHTML() {
  const copy = getLocalizedIntonationReferenceCopy();
  return `
    <!-- 1. Was ist Intonation? -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">${copy.sec1Tag}</span>
        <span class="k-ratio-chip">${copy.sec1Chip}</span>
      </div>
      <h4>${copy.sec1Title}</h4>
      <p>${copy.sec1Lead}</p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>${copy.sec1LeftTitle}</h5>
          <p>${copy.sec1LeftText}</p>
        </div>
        <div class="k-compare-box is-peach">
          <h5>${copy.sec1RightTitle}</h5>
          <p>${copy.sec1RightText}</p>
        </div>
      </div>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-intonation-demo="flat-25">${copy.sec1BtnFlat}</button>
        <button type="button" class="btn-tool" data-play-intonation-demo="clean-unison">${copy.sec1BtnClean}</button>
        <button type="button" class="btn-tool" data-play-intonation-demo="sharp-25">${copy.sec1BtnSharp}</button>
      </div>
    </article>

    <!-- 2. Schwebungen hören -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">${copy.sec2Tag}</span>
        <span class="k-ratio-chip">${copy.sec2Chip}</span>
      </div>
      <h4>${copy.sec2Title}</h4>
      <p>${copy.sec2Lead}</p>
      <div class="physics-fact-grid">
        ${copy.sec2Facts.map(f => `
          <div class="physics-fact-item">
            <strong>${f.name}</strong>
            ${f.desc}
          </div>
        `).join("")}
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-play-intonation-demo="beat-30">${copy.sec2BtnFast}</button>
        <button type="button" class="btn-tool" data-play-intonation-demo="beat-10">${copy.sec2BtnSlow}</button>
        <button type="button" class="btn-tool" data-play-intonation-demo="beat-0">${copy.sec2BtnLocked}</button>
      </div>
    </article>

    <!-- 3. Reine vs. gleichstufige Stimmung -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">${copy.sec3Tag}</span>
        <span class="k-ratio-chip">${copy.sec3Chip}</span>
      </div>
      <h4>${copy.sec3Title}</h4>
      <p>${copy.sec3Lead}</p>
      <div class="prod-band-grid">
        ${copy.sec3Ratios.map(r => `
          <div class="prod-band-card">
            <div class="prod-band-head">
              <span class="prod-band-hz">${r.name}</span>
              <span class="prod-band-range" dir="ltr">${r.offset}</span>
            </div>
            <p class="prod-band-desc">${r.desc}</p>
          </div>
        `).join("")}
      </div>
      <div class="k-meta-box" style="margin-top:0.55rem;">
        <div>${copy.sec3Note}</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-intonation-demo="m3-et">${copy.sec3BtnThirdEt}</button>
        <button type="button" class="btn-tool" data-play-intonation-demo="m3-just">${copy.sec3BtnThirdJust}</button>
        <button type="button" class="btn-tool" data-play-intonation-demo="chord-compare">${copy.sec3BtnChordCompare}</button>
      </div>
    </article>

    <!-- 4. Intonation im Zusammenklang -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">${copy.sec4Tag}</span>
        <span class="k-ratio-chip">${copy.sec4Chip}</span>
      </div>
      <h4>${copy.sec4Title}</h4>
      <p>${copy.sec4Lead}</p>
      <ul class="k-physics-list">
        ${copy.sec4Items.map(item => `<li>${item}</li>`).join("")}
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-intonation-demo="chord-sharp">${copy.sec4BtnChordSharp}</button>
        <button type="button" class="btn-tool" data-play-intonation-demo="chord-just">${copy.sec4BtnChordJust}</button>
        <button type="button" class="btn-tool" data-play-intonation-demo="minor-chord-just">${copy.sec4BtnMinorJust}</button>
      </div>
    </article>

    <!-- 5. Typische Fallen in der Praxis -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">${copy.sec5Tag}</span>
        <span class="k-ratio-chip">${copy.sec5Chip}</span>
      </div>
      <h4>${copy.sec5Title}</h4>
      <p>${copy.sec5Lead}</p>
      <div class="physics-fact-grid">
        ${copy.sec5Tips.map(t => `
          <div class="physics-fact-item">
            <strong>${t.name}</strong>
            ${t.desc}
          </div>
        `).join("")}
      </div>
    </article>

    <!-- 6. Übe-Kompass für feine Ohren -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">${copy.sec6Tag}</span>
        <span class="k-ratio-chip">${copy.sec6Chip}</span>
      </div>
      <h4>${copy.sec6Title}</h4>
      <p>${copy.sec6Lead}</p>
      <ul class="article-steps-list">
        ${copy.sec6Steps.map(step => `<li>${step}</li>`).join("")}
      </ul>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="intervals">${copy.sec6JumpIntervals}</button>
        <button type="button" class="btn-tool" data-jump-ref="vocals">${copy.sec6JumpVocals}</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">${copy.sec6JumpPhysics}</button>
        <button type="button" class="btn-tool" data-open-article-link="art-temperament">${copy.sec6JumpTemperament}</button>
      </div>
    </article>
  `;
}
