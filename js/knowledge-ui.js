/**
 * Lauscher • Wissens-Hub, Artikel, Referenzen, Quintenzirkel & interaktive Theorie-Tools
 */

"use strict";

let _knowledgeSearchBound = false;
const _knowledgeSearchIndexCache = {};
// Suchwörter, die in manchen Sprachen nicht im Text stehen
const KNOWLEDGE_SEARCH_ALIASES = { tablature: "tab tabs" };

function normalizeKnowledgeSearchText(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/♭/g, "b")
    .replace(/♯/g, "#")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function stripKnowledgeHtmlToText(html) {
  return String(html || "")
    .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, "\"")
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function extractRefBodyTextForSearch(refKey) {
  try {
    if (refKey === "intervals" && typeof getLocalizedIntervalEncyclopedia === "function") {
      return getLocalizedIntervalEncyclopedia().map(i => `${i.symbol} ${i.name} ${i.mood} ${i.physics} ${i.songsAsc} ${i.songsDesc}`).join(" ");
    }
    if (refKey === "chords" && typeof renderChordsReferenceHTML === "function") {
      return stripKnowledgeHtmlToText(renderChordsReferenceHTML("all"));
    }
    if (refKey === "cadences" && typeof getLocalizedCadenceEncyclopedia === "function") {
      return getLocalizedCadenceEncyclopedia().map(c => `${c.tag} ${c.formula} ${c.name} ${c.whyItWorks} ${(c.songs || []).join(" ")}`).join(" ");
    }
    if (refKey === "solfege" && typeof getLocalizedSolfegeSteps === "function") {
      const maj = getLocalizedSolfegeSteps() || [];
      const min = typeof getLocalizedSolfegeMinorSteps === "function" ? (getLocalizedSolfegeMinorSteps() || []) : [];
      return [...maj, ...min].map((s, i) => `${getSolfegeSyllableName(s.syllable, i < maj.length ? "major" : "minor")} ${s.name} ${s.character || ""} ${s.feel || ""}`).join(" ");
    }
    if (refKey === "modes" && typeof renderModesReferenceHTML === "function") {
      return stripKnowledgeHtmlToText(renderModesReferenceHTML("all"));
    }
    if (refKey === "keys" && typeof renderKeysReferenceHTML === "function") {
      return stripKnowledgeHtmlToText(renderKeysReferenceHTML("all"));
    }
    if (refKey === "circle-of-fifths" && typeof renderCircleOfFifthsReferenceHTML === "function") {
      return stripKnowledgeHtmlToText(renderCircleOfFifthsReferenceHTML());
    }
    if (refKey === "melody" && typeof renderMelodyReferenceHTML === "function") {
      return stripKnowledgeHtmlToText(renderMelodyReferenceHTML());
    }
    if (refKey === "counterpoint" && typeof renderCounterpointReferenceHTML === "function") {
      return stripKnowledgeHtmlToText(renderCounterpointReferenceHTML());
    }
    if (refKey === "rhythm" && typeof renderRhythmReferenceHTML === "function") {
      return stripKnowledgeHtmlToText(renderRhythmReferenceHTML());
    }
    if (refKey === "notation" && typeof renderNotationReferenceHTML === "function") {
      return stripKnowledgeHtmlToText(renderNotationReferenceHTML());
    }
    if (refKey === "notation-symbols" && typeof renderNotationSymbolsReferenceHTML === "function") {
      return stripKnowledgeHtmlToText(renderNotationSymbolsReferenceHTML());
    }
    if (refKey === "tablature") return stripKnowledgeHtmlToText(renderTablatureReferenceHTML());
    if (refKey === "vocals" && typeof renderVocalsReferenceHTML === "function") {
      return stripKnowledgeHtmlToText(renderVocalsReferenceHTML());
    }
    if (refKey === "sing-and-play" && typeof renderSingAndPlayReferenceHTML === "function") {
      return stripKnowledgeHtmlToText(renderSingAndPlayReferenceHTML());
    }
    if (refKey === "intonation" && typeof renderIntonationReferenceHTML === "function") {
      return stripKnowledgeHtmlToText(renderIntonationReferenceHTML());
    }
    if (refKey === "physics" && typeof renderPhysicsReferenceHTML === "function") {
      return stripKnowledgeHtmlToText(renderPhysicsReferenceHTML());
    }
    if (refKey === "production" && typeof renderProductionReferenceHTML === "function") {
      return stripKnowledgeHtmlToText(renderProductionReferenceHTML());
    }
    if (refKey === "arranging" && typeof renderArrangingReferenceHTML === "function") {
      return stripKnowledgeHtmlToText(renderArrangingReferenceHTML());
    }
    if (refKey === "rhythm-instruments" && typeof getLocalizedRhythmInstrumentsData === "function") {
      return getLocalizedRhythmInstrumentsData().map(i => `${i.name} ${i.origin || ""} ${i.desc || ""}`).join(" ");
    }
    if (typeof getLocalizedInstrumentModule === "function") {
      const mod = getLocalizedInstrumentModule(refKey);
      if (mod) {
        return stripKnowledgeHtmlToText(typeof renderInstrumentModuleHTML === "function" ? renderInstrumentModuleHTML(refKey) : `${mod.title} ${mod.subtitle}`);
      }
    }
  } catch (_) {}
  return "";
}

function getKnowledgeSearchIndex() {
  const lang = typeof getAppLanguage === "function" ? getAppLanguage() : "de";
  const explorerOn = document.documentElement.dataset.explorerMode === "1";
  const cacheKey = `${lang}:${explorerOn ? "ex" : "std"}`;
  if (_knowledgeSearchIndexCache[cacheKey]) return _knowledgeSearchIndexCache[cacheKey];

  const entries = [];
  const theoryLabel = tr("Theorie", "Theory", {
    fr: "Théorie", es: "Teoría", it: "Teoria", nl: "Theorie", da: "Teori", no: "Teori", pl: "Teoria", cs: "Teorie", tr: "Teori", uk: "Теорія", ur: "تھیوری", ar: "النظرية", sv: "Teori", el: "Θεωρία", fi: "Teoria", pt: "Teoria", ja: "理論", ko: "이론", hu: "Elmélet"
  });
  const articleLabel = tr("Artikel", "Article", {
    fr: "Article", es: "Artículo", it: "Articolo", nl: "Artikel", da: "Artikel", no: "Artikkel", pl: "Artykuł", cs: "Články", tr: "Makale", uk: "Стаття", ur: "مضمون", ar: "مقال", sv: "Artikel", el: "Άρθρο", fi: "Artikkeli", pt: "Artigo", ja: "読みもの", ko: "읽을거리", hu: "Cikk"
  });
  const instLabel = tr("Instrumente", "Instruments", {
    fr: "Instruments", es: "Instrumentos", it: "Strumenti", nl: "Instrumenten", da: "Instrumenter", no: "Instrumenter", pl: "Instrumenty", cs: "Nástroje", tr: "Enstrümanlar", uk: "Інструменти", ur: "ساز", ar: "الآلات", sv: "Instrument", el: "Όργανα", fi: "Soittimet", pt: "Instrumentos", ja: "楽器", ko: "악기", hu: "Hangszerek"
  });

  // 1. Theorie- & Instrumenten-Kacheln direkt aus #viewKnowledge
  document.querySelectorAll("#viewKnowledge [data-open-ref]").forEach(card => {
    if (explorerOn && card.dataset.explorerHide === "1") return;
    const refKey = card.dataset.openRef;
    if (!refKey) return;
    const isInstrument = Boolean(card.closest("#knowledgeTabInstruments"));
    const title = (card.querySelector(".ref-hub-title")?.textContent || refKey).trim();
    const subtitle = (card.querySelector(".ref-hub-sub")?.textContent || "").trim();
    const body = extractRefBodyTextForSearch(refKey);
    entries.push({
      kind: "ref",
      key: refKey,
      sectionLabel: isInstrument ? instLabel : theoryLabel,
      tagClass: isInstrument ? "tag-peach" : "tag-sage",
      title,
      subtitle,
      body,
      normTitle: normalizeKnowledgeSearchText(title),
      normSub: normalizeKnowledgeSearchText(subtitle),
      normBody: normalizeKnowledgeSearchText(`${body} ${KNOWLEDGE_SEARCH_ALIASES[refKey] || ""}`)
    });
  });

  // 2. Alle Artikel
  if (typeof getLocalizedKnowledgeArticles === "function") {
    const rawArticles = getLocalizedKnowledgeArticles() || [];
    const articles = typeof filterExplorerKnowledgeArticles === "function"
      ? filterExplorerKnowledgeArticles(rawArticles)
      : rawArticles;
    articles.forEach(art => {
      let body = "";
      try {
        body = stripKnowledgeHtmlToText(typeof art.render === "function" ? art.render() : "");
      } catch (_) {}
      const title = stripKnowledgeHtmlToText(art.title || "");
      const subtitle = stripKnowledgeHtmlToText(art.subtitle || art.tag || "");
      entries.push({
        kind: "article",
        key: art.id,
        sectionLabel: articleLabel,
        tagClass: "tag-lilac",
        title,
        subtitle,
        body,
        normTitle: normalizeKnowledgeSearchText(title),
        normSub: normalizeKnowledgeSearchText(subtitle),
        normBody: normalizeKnowledgeSearchText(body)
      });
    });
  }

  _knowledgeSearchIndexCache[cacheKey] = entries;
  return entries;
}

function isKnowledgeWordChar(ch) {
  return !!ch && /[\p{L}\p{N}]/u.test(ch);
}

function findKnowledgeWholeWordIndex(text, term) {
  if (!text || !term) return -1;
  let pos = 0;
  while (pos <= text.length - term.length) {
    const idx = text.indexOf(term, pos);
    if (idx === -1) break;
    const before = idx > 0 ? text[idx - 1] : "";
    const after = idx + term.length < text.length ? text[idx + term.length] : "";
    if (!isKnowledgeWordChar(before) && !isKnowledgeWordChar(after)) return idx;
    pos = idx + 1;
  }
  return -1;
}

function countKnowledgeWholeWordHits(text, term, cap = 5) {
  if (!text || !term) return 0;
  let count = 0;
  let pos = 0;
  while (pos <= text.length - term.length && count < cap) {
    const idx = text.indexOf(term, pos);
    if (idx === -1) break;
    const before = idx > 0 ? text[idx - 1] : "";
    const after = idx + term.length < text.length ? text[idx + term.length] : "";
    if (!isKnowledgeWordChar(before) && !isKnowledgeWordChar(after)) count++;
    pos = idx + term.length;
  }
  return count;
}

function buildKnowledgeSearchSnippet(entry, terms) {
  const source = entry.body || entry.subtitle || "";
  if (!source) return escapeHtml(entry.subtitle || "");
  const normSource = normalizeKnowledgeSearchText(source);
  let bestIdx = -1;
  for (const t of terms) {
    const wholeIdx = findKnowledgeWholeWordIndex(normSource, t);
    if (wholeIdx !== -1 && (bestIdx === -1 || wholeIdx < bestIdx)) bestIdx = wholeIdx;
  }
  if (bestIdx === -1) {
    for (const t of terms) {
      const idx = normSource.indexOf(t);
      if (idx !== -1 && (bestIdx === -1 || idx < bestIdx)) bestIdx = idx;
    }
  }
  let snippet = "";
  if (bestIdx === -1) {
    snippet = entry.subtitle || source.slice(0, 125);
  } else {
    const start = Math.max(0, bestIdx - 38);
    const end = Math.min(source.length, bestIdx + 95);
    snippet = (start > 0 ? "… " : "") + source.slice(start, end).trim() + (end < source.length ? " …" : "");
  }
  const uniqueTerms = Array.from(new Set(terms.filter(t => typeof t === "string" && t.length >= 2)))
    .sort((a, b) => b.length - a.length);
  if (!uniqueTerms.length) return escapeHtml(snippet);
  try {
    const pattern = new RegExp(`(${uniqueTerms.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
    return snippet.split(pattern).map((part, idx) => (
      idx % 2 === 1 ? `<mark>${escapeHtml(part)}</mark>` : escapeHtml(part)
    )).join("");
  } catch (_) {
    return escapeHtml(snippet);
  }
}

function runKnowledgeSearch(rawQuery) {
  const query = String(rawQuery || "").trim();
  const clearBtn = document.getElementById("knowledgeSearchClearBtn");
  const resultsEl = document.getElementById("knowledgeSearchResults");
  const tabsRow = document.getElementById("knowledgeTabsRow");
  const tabEls = [
    document.getElementById("knowledgeTabTheory"),
    document.getElementById("knowledgeTabArticles"),
    document.getElementById("knowledgeTabInstruments")
  ];

  const hasQuery = query.length > 0;
  clearBtn?.classList.toggle("hidden", !hasQuery);

  if (!hasQuery) {
    resultsEl?.classList.add("hidden");
    tabsRow?.classList.remove("hidden");
    if (typeof setKnowledgeTab === "function") {
      setKnowledgeTab(state.activeKnowledgeTab || "theory");
    }
    return;
  }

  tabsRow?.classList.add("hidden");
  tabEls.forEach(el => el?.classList.add("hidden"));
  if (!resultsEl) return;
  resultsEl.classList.remove("hidden");

  const normQuery = normalizeKnowledgeSearchText(query);
  const terms = normQuery.split(" ").filter(Boolean);
  if (!terms.length) return;

  const index = getKnowledgeSearchIndex();
  const matches = [];
  for (const entry of index) {
    const combined = `${entry.normTitle} ${entry.normSub} ${entry.normBody}`;
    if (!terms.every(t => combined.includes(t))) continue;
    let score = 1;
    if (entry.normTitle === normQuery) score += 22;
    else if (findKnowledgeWholeWordIndex(entry.normTitle, normQuery) !== -1) score += 15;
    else if (entry.normTitle.includes(normQuery)) score += 10;
    else if (terms.every(t => entry.normTitle.includes(t))) score += 7;

    if (findKnowledgeWholeWordIndex(entry.normSub, normQuery) !== -1) score += 9;
    else if (entry.normSub.includes(normQuery)) score += 4;
    else if (terms.some(t => findKnowledgeWholeWordIndex(entry.normSub, t) !== -1)) score += 5;
    else if (terms.some(t => entry.normSub.includes(t))) score += 2;

    if (findKnowledgeWholeWordIndex(entry.normBody, normQuery) !== -1) score += 4;
    for (const t of terms) {
      score += countKnowledgeWholeWordHits(entry.normBody, t, 5);
    }
    matches.push({ entry, score });
  }
  matches.sort((a, b) => b.score - a.score);

  if (!matches.length) {
    resultsEl.innerHTML = `
      <div class="knowledge-search-empty">
        ${escapeHtml(tr(
          "Keine Treffer gefunden. Probiere ein anderes Stichwort (z. B. Akkord, Intervall, EQ, Rhythmus).",
          "No matches found. Try another keyword (e.g. chord, interval, EQ, rhythm).",
          {
            fr: "Aucun résultat. Essaie un autre mot-clé (ex. accord, intervalle, EQ, rythme).",
            es: "Sin resultados. Prueba otra palabra clave (p. ej. acorde, intervalo, EQ, ritmo).",
            it: "Nessun risultato. Prova un’altra parola chiave (es. accordo, intervallo, EQ, ritmo).", nl: "Geen resultaten gevonden. Probeer een ander trefwoord (bijv. akkoord, interval, EQ, ritme).",
            da: "Ingen træf. Prøv et andet søgeord (f.eks. akkord, interval, EQ, rytme).",
            no: "Ingen treff. Prøv et annet søkeord (f.eks. akkord, intervall, EQ, rytme).",
            pl: "Brak wyników. Spróbuj innego hasła (np. akord, interwał, EQ, rytm).",
            cs: "Nic se nenašlo. Zkus jiné heslo (např. akord, interval, EQ, rytmus).",
            tr: "Sonuç bulunamadı. Başka bir anahtar kelime dene (örn. akor, aralık, EQ, ritim).",
            uk: "Нічого не знайдено. Спробуйте інше слово (напр. акорд, інтервал, EQ, ритм).",
            ur: "کوئی نتیجہ نہیں ملا۔ کوئی دوسرا لفظ آزمائیں (مثلاً کورڈ، انٹرول، EQ، رِدھم)۔",
            ar: "لم يتم العثور على نتائج. جرّب كلمة أخرى (مثل تآلف، مسافة، EQ، إيقاع).",
            sv: "Inga träffar. Prova ett annat sökord (t.ex. ackord, intervall, EQ, rytm).",
            el: "Δεν βρέθηκε τίποτα. Δοκίμασε άλλη λέξη (π.χ. συγχορδία, διάστημα, EQ, ρυθμός).",
            fi: "Ei osumia. Kokeile toista hakusanaa (esim. sointu, intervalli, EQ, rytmi).",
            pt: "Nada encontrado. Tente outra palavra (ex.: acorde, intervalo, EQ, ritmo).",
            ja: "見つかりませんでした。別の言葉（コード、音程、EQ、リズムなど）でお試しください。",
            ko: "찾는 내용이 없어요. 다른 말로 검색해 보세요(예: 코드, 음정, EQ, 리듬).",
            hu: "Nincs találat. Próbálj másik kulcsszót (pl. akkord, hangköz, EQ, ritmus)."
          }
        ))}
      </div>
    `;
    return;
  }

  const countText = matches.length === 1
    ? tr("1 Treffer", "1 match", {
      fr: "1 résultat", es: "1 resultado", it: "1 risultato", nl: "1 resultaat", da: "1 træf", no: "1 treff", pl: "1 wynik", cs: "1 výsledek",
      tr: "1 sonuç", uk: "1 результат", ur: "1 نتیجہ", ar: "نتيجة واحدة", sv: "1 träff", el: "1 αποτέλεσμα", fi: "1 osuma", pt: "1 resultado", ja: "1件", ko: "검색 결과 1개", hu: "1 találat"
    })
    : tf("{n} Treffer", "{n} matches", { n: matches.length }, {
      fr: "{n} résultats", es: "{n} resultados", it: "{n} risultati", nl: "{n} resultaten", da: "{n} træf", no: "{n} treff", pl: "{n} wyników", cs: "Počet výsledků: {n}",
      tr: "{n} sonuç", uk: "{n} результатів", ur: "{n} نتائج", ar: "{n} نتائج", sv: "{n} träffar", el: "{n} αποτελέσματα", fi: "{n} osumaa", pt: "{n} resultados", ja: "{n}件", ko: "검색 결과 {n}개", hu: "{n} találat"
    });

  const resultsTitle = tr("Suchergebnisse", "Search results", {
    fr: "Résultats", es: "Resultados", it: "Risultati", nl: "Zoekresultaten", da: "Søgeresultater", no: "Søkeresultater", pl: "Wyniki wyszukiwania", cs: "Výsledky hledání",
    tr: "Arama sonuçları", uk: "Результати пошуку", ur: "تلاش کے نتائج", ar: "نتائج البحث", sv: "Sökresultat", el: "Αποτελέσματα αναζήτησης", fi: "Hakutulokset", pt: "Resultados da busca", ja: "検索結果", ko: "검색 결과", hu: "Keresési eredmények"
  });

  resultsEl.innerHTML = `
    <section class="k-hub-section">
      <div class="k-sec-head">
        <h2 class="k-sec-title">${escapeHtml(resultsTitle)}</h2>
        <span class="knowledge-search-count">${escapeHtml(countText)}</span>
      </div>
      <div class="k-card-group">
        ${matches.slice(0, 24).map(({ entry }) => `
          <button type="button" class="knowledge-search-item" data-ksearch-kind="${entry.kind}" data-ksearch-key="${escapeHtml(entry.key)}">
            <span class="knowledge-search-item-body">
              <span class="knowledge-search-item-head">
                <span class="knowledge-search-item-title">${escapeHtml(entry.title)}</span>
                <span class="k-card-tag ${entry.tagClass}">${escapeHtml(entry.sectionLabel)}</span>
              </span>
              <span class="knowledge-search-snippet">${buildKnowledgeSearchSnippet(entry, terms)}</span>
            </span>
            ${KNOWLEDGE_ROW_CHEVRON_SVG}
          </button>
        `).join("")}
      </div>
    </section>
  `;

  resultsEl.querySelectorAll("[data-ksearch-key]").forEach(btn => {
    btn.addEventListener("click", () => {
      const kind = btn.dataset.ksearchKind;
      const key = btn.dataset.ksearchKey;
      if (kind === "article") openKnowledgeArticle(key);
      else openKnowledgeRef(key);
    });
  });
}

const KNOWLEDGE_ROW_CHEVRON_SVG = `<svg class="k-row-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>`;

const KNOWLEDGE_ARTICLE_GROUPS = [
  {
    key: "listening",
    ids: [
      "art-why-ear-training",
      "art-talking-about-music",
      "art-musical-form",
      "art-music-history",
      "art-musical-genres",
      "art-functional",
      "art-kodaly-method",
      "art-finding-key",
      "art-matching-pitch",
      "art-review-mistakes",
      "art-earworms",
      "art-song-tricks",
      "art-song-intervals",
      "art-hearing-the-band",
      "art-downbeat",
      "art-mnemonics",
      "art-check-tabs"
    ],
    getTitle: () => tr("Hören & Lernen", "Listening & Learning", {
      fr: "Écoute & Apprentissage",
      es: "Escucha y aprendizaje",
      it: "Ascolto e studio", nl: "Luisteren & leren",
      da: "Lytning & læring",
      no: "Lytting & læring",
      pl: "Słuch i nauka",
      cs: "Poslech a učení",
      tr: "Dinleme ve Öğrenme",
      uk: "Слух і навчання",
      ur: "سننا اور سیکھنا",
      ar: "الاستماع والتعلّم",
      sv: "Lyssna och lära",
      el: "Ακρόαση και μάθηση",
      fi: "Kuuntelu ja oppiminen",
      pt: "Ouvir e aprender",
      ja: "聴く・学ぶ",
      ko: "듣기와 배우기",
      hu: "Hallgatás és tanulás"
    })
  },
  {
    key: "harmony",
    ids: [
      "art-4chords",
      "art-major-mood",
      "art-piano-comping",
      "art-jazz-voicings",
      "art-jazz-progressions",
      "art-jazz-phrasing",
      "art-gravity",
      "art-minor-plagal",
      "art-enharmonics",
      "art-modes-colors",
      "art-nashville-number-system"
    ],
    getTitle: () => tr("Harmonie & Songwriting", "Harmony & Songwriting", {
      fr: "Harmonie & Composition",
      es: "Armonía y composición",
      it: "Armonia e songwriting", nl: "Harmonie & songwriting",
      da: "Harmoni & sangskrivning",
      no: "Harmoni & låtskriving",
      pl: "Harmonia i tworzenie",
      cs: "Harmonie a psaní písní",
      tr: "Armoni ve Şarkı Yazımı",
      uk: "Гармонія й пісні",
      ur: "ہم آہنگی اور نغمہ نگاری",
      ar: "الهارموني والتأليف",
      sv: "Harmoni och låtskrivande",
      el: "Αρμονία και σύνθεση τραγουδιών",
      fi: "Harmonia ja laulunteko",
      pt: "Harmonia e composição",
      ja: "ハーモニーと作曲",
      ko: "화성과 작곡",
      hu: "Harmónia és dalszerzés"
    })
  },
  {
    key: "sound-world",
    ids: [
      "art-physics-waves",
      "art-missing-fundamental",
      "art-shepard",
      "art-temperament",
      "art-frequency-words",
      "art-world-music-cultures"
    ],
    getTitle: () => tr("Klang, Physik & Welt", "Sound, Physics & World", {
      fr: "Son, Physique & Monde",
      es: "Sonido, física y mundo",
      it: "Suono, fisica e mondo", nl: "Klank, fysica & wereld",
      da: "Klang, fysik & verden",
      no: "Klang, fysikk & verden",
      pl: "Brzmienie, fizyka i świat",
      cs: "Zvuk, fyzika a svět",
      tr: "Ses, Fizik ve Dünya",
      uk: "Звук, фізика й світ",
      ur: "آواز، طبیعیات اور دنیا",
      ar: "الصوت والفيزياء والعالم",
      sv: "Klang, fysik och världen",
      el: "Ήχος, φυσική και κόσμος",
      fi: "Sointi, fysiikka ja maailma",
      pt: "Som, física e mundo",
      ja: "音、物理、世界",
      ko: "소리, 물리, 세계",
      hu: "Hangzás, fizika és világ"
    })
  }
];

function initKnowledgeSearch() {
  const inputEl = document.getElementById("knowledgeSearchInput");
  const clearBtn = document.getElementById("knowledgeSearchClearBtn");
  if (!inputEl || _knowledgeSearchBound) return;
  _knowledgeSearchBound = true;

  inputEl.addEventListener("input", () => {
    runKnowledgeSearch(inputEl.value);
  });
  inputEl.addEventListener("keydown", ev => {
    if (ev.key === "Escape" && inputEl.value) {
      inputEl.value = "";
      runKnowledgeSearch("");
    }
  });
  clearBtn?.addEventListener("click", () => {
    inputEl.value = "";
    runKnowledgeSearch("");
    inputEl.focus();
  });
}

/**
 * Baut die thematisch gruppierte Artikel-Liste auf der Wissens-Übersichtsseite (#viewKnowledge) auf
 */
function renderKnowledgeHub() {
  initKnowledgeSearch();
  // Cache beim Sprach-/Moduswechsel leeren
  Object.keys(_knowledgeSearchIndexCache).forEach(k => delete _knowledgeSearchIndexCache[k]);
  if (typeof isKnowledgeBaseLoaded === "function" && !isKnowledgeBaseLoaded()) {
    if (typeof requestKnowledgeLanguage === "function") requestKnowledgeLanguage(state?.settings?.language || "de");
    return;
  }
  const listEl = document.getElementById("articlesNavList");
  if (!listEl || typeof getLocalizedKnowledgeArticles !== "function") return;
  const rawArticles = getLocalizedKnowledgeArticles();
  const articles = typeof filterExplorerKnowledgeArticles === "function"
    ? filterExplorerKnowledgeArticles(rawArticles)
    : rawArticles;

  const byId = new Map();
  articles.forEach(art => { if (art?.id) byId.set(art.id, art); });

  const usedIds = new Set();
  const sections = KNOWLEDGE_ARTICLE_GROUPS.map(grp => {
    const items = [];
    grp.ids.forEach(id => {
      if (byId.has(id)) {
        items.push(byId.get(id));
        usedIds.add(id);
      }
    });
    return { title: grp.getTitle(), items };
  });

  // Eventuelle weitere Artikel sauber anhängen, damit nie etwas verloren geht
  const remaining = articles.filter(art => art?.id && !usedIds.has(art.id));
  if (remaining.length) {
    sections[sections.length - 1].items.push(...remaining);
  }

  const renderArticleRow = art => `
    <button type="button" class="ref-hub-card" data-open-article="${escapeHtml(art.id)}">
      <div class="ref-hub-icon ${escapeHtml(art.badgeClass || "badge-sage")}">${art.icon}</div>
      <span class="ref-hub-body">
        <span class="ref-hub-title">${art.title}</span>
        <span class="ref-hub-sub">${art.subtitle}</span>
      </span>
      ${KNOWLEDGE_ROW_CHEVRON_SVG}
    </button>
  `;

  listEl.innerHTML = sections
    .filter(sec => sec.items.length > 0)
    .map(sec => `
      <section class="k-hub-section">
        <div class="k-sec-head">
          <h2 class="k-sec-title">${escapeHtml(sec.title)}</h2>
        </div>
        <div class="k-card-group">
          ${sec.items.map(renderArticleRow).join("")}
        </div>
      </section>
    `).join("");

  listEl.querySelectorAll("[data-open-article]").forEach(btn => {
    btn.addEventListener("click", () => {
      openKnowledgeArticle(btn.dataset.openArticle);
    });
  });

  mountKnowledgeDetailsToggles();

  const searchInput = document.getElementById("knowledgeSearchInput");
  if (searchInput && searchInput.value.trim()) {
    runKnowledgeSearch(searchInput.value);
  }
}

/**
 * „Details“-Schalter wie in der Übungsauswahl: sitzt im Kopf des ersten Abschnitts jedes Wissens-Reiters
 * und blendet Untertitel & Reiter-Einleitung aus (gleiche Einstellung profile.showCategoryDetails).
 */
function mountKnowledgeDetailsToggles() {
  if (typeof createCategoryDetailsToggleButton !== "function") return;
  ["knowledgeTabTheory", "knowledgeTabArticles", "knowledgeTabInstruments"].forEach(tabId => {
    const tabEl = document.getElementById(tabId);
    if (!tabEl || tabEl.querySelector("[data-category-details-toggle]")) return;
    // Erster Abschnitt, der auch im Entdecker-Modus sichtbar bleibt
    const head = tabEl.querySelector(".k-hub-section:not([data-explorer-hide]) > .k-sec-head");
    if (head) head.appendChild(createCategoryDetailsToggleButton());
  });
  if (typeof syncCategoryDetailsUI === "function") syncCategoryDetailsUI();
}

/**
 * Schaltet im Wissens-Bereich zwischen „Theorie & Artikel“ und „Instrumentenkunde“ um
 */
const KNOWLEDGE_TAB_ORDER = ["theory", "articles", "instruments"];

function setKnowledgeTab(tabKey) {
  const prevTab = state.activeKnowledgeTab;
  const nextTab = KNOWLEDGE_TAB_ORDER.includes(tabKey) ? tabKey : "theory";
  state.activeKnowledgeTab = nextTab;

  const tabEls = {
    theory: document.getElementById("knowledgeTabTheory"),
    articles: document.getElementById("knowledgeTabArticles"),
    instruments: document.getElementById("knowledgeTabInstruments")
  };
  Object.entries(tabEls).forEach(([k, el]) => {
    el?.classList.toggle("hidden", k !== nextTab);
    clearTabEnterAnimation(el);
  });

  if (prevTab !== nextTab && state.currentView === "knowledge") {
    const prevIdx = KNOWLEDGE_TAB_ORDER.indexOf(prevTab);
    const nextIdx = KNOWLEDGE_TAB_ORDER.indexOf(nextTab);
    triggerTabEnterAnimation(tabEls[nextTab], nextIdx >= prevIdx ? "next" : "prev");
  }

  document.querySelectorAll("[data-ktab]").forEach(btn => {
    const active = btn.dataset.ktab === nextTab;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", active ? "true" : "false");
  });

  if (state.currentView === "knowledge") {
    state.updateHeaderSubtext();
    if (!appHistoryState.isApplying) replaceAppHistory(null);
  }
}

/**
 * Öffnet eine der Referenz- oder Instrumentenkunde-Unterseiten im Wissens-Bereich
 */
// Solfège & Tonstufen: zuletzt gewählte Tonart (Dur/Moll) für diese Sitzung
let knowledgeSolfegeTonality = "major";

// ---------- Detail-Renderer für openKnowledgeRef (je Wissensmodul eine eigene Funktion) ----------
function renderKnowledgeRefIntervals(container) {
  state.knowledgeTitle = tr("Intervalle", "Intervals");
  state.knowledgeSub = tr(
    "Tippe auf „Frequenz“, um das Verhältnis einfach zu erklären",
    "Tap any ratio badge to see how the frequency proportion works"
  );

  container.innerHTML = `
    ${typeof getLocalizedIntervalNamingGuideHTML === "function" ? getLocalizedIntervalNamingGuideHTML() : ""}
    <div class="k-filter-row" id="intervalRefFilterRow">
      <button class="k-filter-pill active" data-ifilter="all" aria-pressed="true">${tr("Alle (15)", "All (15)")}</button>
      <button class="k-filter-pill" data-ifilter="pure" aria-pressed="false">${tr("Rein & Stabil", "Pure & Stable")}</button>
      <button class="k-filter-pill" data-ifilter="major" aria-pressed="false">${tr("Dur & Hell", "Major & Bright")}</button>
      <button class="k-filter-pill" data-ifilter="minor" aria-pressed="false">${tr("Moll & Warm", "Minor & Warm")}</button>
      <button class="k-filter-pill" data-ifilter="tension" aria-pressed="false">${tr("Spannung & Reibung", "Tension & Grit")}</button>
    </div>
    <div class="knowledge-list" id="intervalRefCards"></div>
  `;

  function renderIntervalCards(filterCat) {
    const list = document.getElementById("intervalRefCards");
    if (!list) return;
    const items = getLocalizedIntervalEncyclopedia();
    const filtered = filterCat === "all"
      ? items
      : items.filter(item => item.category === filterCat);

    list.innerHTML = filtered.map((item, idx) => {
      const tagClass = item.category === "pure" ? "tag-sage"
        : (item.category === "minor" ? "tag-lilac" : "tag-peach");
      const semiText = item.semitones === 1 ? tr("1 Halbton", "1 Semitone") : tf("{n} Halbtöne", "{n} Semitones", { n: item.semitones });
      const symLabel = typeof formatIntervalSymbol === "function" ? formatIntervalSymbol(item.symbol) : item.symbol;
      return `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag is-interval-tag ${tagClass}">${symLabel} • ${semiText}</span>
            <button class="k-ratio-btn" data-toggle-ratio="${idx}" aria-expanded="false" title="${item.ratioExplain}">
              <span>ⓘ ${tr("Frequenz", "Ratio")} ${item.ratio}</span>
            </button>
          </div>
          <div id="ratioExplainBox_${idx}" class="k-ratio-explain-box hidden">
            <strong>${tf("Was bedeutet {ratio}?", "What does {ratio} mean?", { ratio: item.ratio })}</strong><br>
            ${item.ratioExplain}
          </div>
          <h4>${item.name}</h4>
          <p><strong>${tr("Stimmung & Charakter:", "Character & Feel:")}</strong> ${item.mood}</p>
          <p><strong>${tr("Physik:", "Acoustics:")}</strong> ${item.physics}</p>
          <div class="k-meta-box">
            <div><strong>${tr("Aufwärts:", "Ascending:")}</strong> ${item.songsAsc}</div>
            <div><strong>${tr("Abwärts:", "Descending:")}</strong> ${item.songsDesc}</div>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-int-asc="${item.semitones}">▶ ${tr("Aufwärts", "Ascending")}</button>
            <button class="btn-tool" data-play-int-desc="${item.semitones}">▶ ${tr("Abwärts", "Descending")}</button>
            <button class="btn-tool" data-play-int-harm="${item.semitones}">▶ ${tr("Gleichzeitig", "Harmonic")}</button>
          </div>
        </article>
      `;
    }).join("");

    list.querySelectorAll("[data-toggle-ratio]").forEach(btn => {
      btn.addEventListener("click", () => {
        const box = document.getElementById(`ratioExplainBox_${btn.dataset.toggleRatio}`);
        if (box) {
          const isHidden = box.classList.toggle("hidden");
          btn.classList.toggle("active", !isHidden);
          btn.setAttribute("aria-expanded", String(!isHidden));
        }
      });
    });

    bindKnowledgeAudioButtons(list);
  }

  renderIntervalCards("all");

  container.querySelectorAll("[data-ifilter]").forEach(pill => {
    pill.addEventListener("click", () => {
      container.querySelectorAll("[data-ifilter]").forEach(p => setToggleActive(p, p === pill));
      renderIntervalCards(pill.dataset.ifilter);
    });
  });
}

function renderKnowledgeRefChords(container) {
  state.knowledgeTitle = tr("Akkorde", "Chords", {
    fr: "Accords",
    es: "Acordes",
    it: "Accordi", nl: "Akkoorden",
    da: "Akkorder",
    no: "Akkorder",
    pl: "Akordy",
    cs: "Akordy",
    tr: "Akorlar",
    uk: "Акорди",
    ur: "کورڈز",
    ar: "التآلفات",
    sv: "Ackord",
    el: "Συγχορδίες",
    fi: "Soinnut",
    pt: "Acordes",
    ja: "コード",
    ko: "코드",
    hu: "Akkordok"
  });
  state.knowledgeSub = tr(
    "Aufbau, Typen, Umkehrungen, Stufenakkorde & Symbole",
    "Structure, chord types, inversions, diatonic chords & symbols",
    {
      fr: "Construction, types, renversements, degrés & symboles",
      es: "Estructura, tipos, inversiones, grados y símbolos",
      it: "Struttura, tipi, rivolti, gradi e simboli", nl: "Opbouw, typen, omkeringen, trapakkoorden & symbolen",
      da: "Opbygning, typer, omvendinger, trinakkorder & symboler",
      no: "Oppbygning, typer, omvendinger, trinnakkorder & symboler",
      pl: "Budowa, typy, przewroty, stopnie i symbole",
      cs: "Stavba, druhy, obraty, akordy na stupních a značky",
      tr: "Yapı, türler, çevrimler, derece akorları ve semboller",
      uk: "Будова, типи, обернення, акорди ступенів і символи",
      ur: "ساخت، اقسام، اُلٹ، اسکیل کورڈز اور علامات",
      ar: "البنية، الأنواع، الانقلابات، تآلفات الدرجات والرموز",
      sv: "Uppbyggnad, ackordtyper, omvändningar, diatoniska ackord och symboler",
      el: "Δομή, είδη συγχορδιών, αναστροφές, διατονικές συγχορδίες και σύμβολα",
      fi: "Rakenne, sointutyypit, käännökset, asteikon omat soinnut ja sointumerkit",
      pt: "Estrutura, tipos, inversões, campo harmônico e cifras",
      ja: "仕組み、コードの種類、転回形、ダイアトニックコード、コード記号",
      ko: "구조, 종류, 자리바꿈, 음계의 화음, 기호",
      hu: "Felépítés, típusok, fordítások, fokakkordok és jelölések"
    }
  );

  container.innerHTML = typeof renderChordsReferenceHTML === "function" ? renderChordsReferenceHTML("all") : "";
  bindKnowledgeAudioButtons(container);

  container.querySelectorAll("[data-chfilter]").forEach(pill => {
    pill.addEventListener("click", () => {
      container.querySelectorAll("[data-chfilter]").forEach(p => setToggleActive(p, p === pill));
      const listEl = document.getElementById("chordsRefCards");
      if (listEl && typeof renderChordLexiconCardsHTML === "function") {
        listEl.innerHTML = renderChordLexiconCardsHTML(pill.dataset.chfilter || "all");
        bindKnowledgeAudioButtons(listEl);
      }
    });
  });
}

function renderKnowledgeRefCadences(container) {
  const cadList = getLocalizedCadenceEncyclopedia();
  state.knowledgeTitle = tr("Kadenzen & Harmonien", "Cadences & Harmonies");
  state.knowledgeSub = tr("Wie Akkordfolgen Geschichten erzählen", "How chord progressions tell musical stories");

  container.innerHTML = `
    <div class="k-filter-row">
      <button class="k-filter-pill active" data-cfilter="all" aria-pressed="true">${tr("Alle", "All")} (${cadList.length})</button>
      <button class="k-filter-pill" data-cfilter="classic" aria-pressed="false">${tr("Basis &amp; Klassisch", "Core &amp; Classic")}</button>
      <button class="k-filter-pill" data-cfilter="pop" aria-pressed="false">${tr("Pop &amp; Evergreen", "Pop &amp; Classics")}</button>
      <button class="k-filter-pill" data-cfilter="epic" aria-pressed="false">${tr("Film &amp; Epik", "Film &amp; Cinematic")}</button>
      <button class="k-filter-pill" data-cfilter="jazz" aria-pressed="false">${tr("Jazz &amp; Blues", "Jazz &amp; Blues")}</button>
    </div>
    <div class="knowledge-list" id="cadenceRefCards"></div>
  `;

  function renderCadenceCards(filterCat) {
    const list = document.getElementById("cadenceRefCards");
    if (!list) return;
    const items = getLocalizedCadenceEncyclopedia();
    const filtered = filterCat === "all"
      ? items
      : items.filter(c => c.category === filterCat);

    list.innerHTML = filtered.map(cad => {
      const formattedText = cad.whyItWorks
        .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*(.*?)\*/g, "<em>$1</em>");
      const stepAttr = cad.stepMs ? ` data-step-ms="${cad.stepMs}"` : "";
      const durAttr = cad.chordDur ? ` data-chord-dur="${cad.chordDur}"` : "";
      return `
        <article class="knowledge-card">
          <div class="k-card-top-row">
            <span class="k-card-tag ${cad.tagClass}">${cad.tag}</span>
            <span class="k-ratio-chip">${cad.formula}</span>
          </div>
          <h4>${cad.name}</h4>
          <p>${formattedText}</p>
          <div class="k-song-ref">
            <strong>${tr("Bekannte Song-Beispiele:", "Classic Song Examples:")}</strong>
            <ul class="k-physics-list" style="margin-top:0.25rem;">
              ${cad.songs.map(s => `<li>${s}</li>`).join("")}
            </ul>
          </div>
          <div class="k-btn-row">
            <button class="btn-tool" data-play-progression="${cad.bars.join(",")}"${stepAttr}${durAttr}>▶ ${tf("{f} in C-Dur anhören", "Hear {f} in C Major", { f: cad.formula })}</button>
          </div>
        </article>
      `;
    }).join("");

    bindKnowledgeAudioButtons(list);
  }

  renderCadenceCards("all");

  container.querySelectorAll("[data-cfilter]").forEach(pill => {
    pill.addEventListener("click", () => {
      container.querySelectorAll("[data-cfilter]").forEach(p => setToggleActive(p, p === pill));
      renderCadenceCards(pill.dataset.cfilter);
    });
  });
}

function renderKnowledgeRefPhysics(container) {
  state.knowledgeTitle = tr("Physik & Klang", "Physics & Sound");
  state.knowledgeSub = tr("Schall, Obertöne, Schwebung & Stimmung", "Sound waves, overtones, beating & tuning");

  container.innerHTML = renderPhysicsReferenceHTML();

  bindKnowledgeAudioButtons(container);
  initPhysicsSpectrumExplorer(container);
  state.wavePaused = false;
  // Wellen-Labor startet erst nach dem Ansichtswechsel (siehe Ende der Funktion)

  const pauseBtn = document.getElementById("toggleWavePauseBtn");
  if (pauseBtn && typeof setDockActionButtonContent === "function") {
    setDockActionButtonContent(pauseBtn, pauseBtn.textContent);
  }
  pauseBtn?.addEventListener("click", () => {
    state.wavePaused = !state.wavePaused;
    const label = state.wavePaused
      ? tr("▶ Welle bewegen", "▶ Animate Wave")
      : tr("⏸ Welle anhalten", "⏸ Pause Wave");
    if (typeof setDockActionButtonContent === "function") {
      setDockActionButtonContent(pauseBtn, label);
    } else {
      pauseBtn.textContent = label;
    }
    if (!state.wavePaused && typeof state.waveResume === "function") state.waveResume();
  });

  container.querySelectorAll("[data-wave-ratio]").forEach(btn => {
    btn.addEventListener("click", () => {
      container.querySelectorAll("[data-wave-ratio]").forEach(b => setToggleActive(b, b === btn));
      const key = btn.dataset.waveRatio;
      const [num, den] = key.split(",").map(Number);
      const semi = parseInt(btn.dataset.waveSemi, 10);
      const banner = document.getElementById("waveExplainBanner");
      const expText = getLocalizedPhysicsWaveExplanation(key);
      if (banner && expText) {
        banner.innerHTML = expText;
      }
      initWaveVisualizer(num, den);
      prepareAudioNonBlocking();
      audioEngine.stopPlayback();
      audioEngine.playStep(["C4", midiToNote(60 + semi)], 1.3, null, "interval-harmonic");
    });
  });
}

function renderKnowledgeRefSolfege(container) {
  state.knowledgeTitle = tr("Solfège & Tonstufen", "Solfège & Scale Degrees");

  // Dur & Moll: Moll nutzt wie die Solfège-Übungen Do-basiertes Solfège (Me, Le, Te) und die Moll-Kadenz i – VI – iv – V
  const renderSolfegeCards = (tonality = "major") => {
    const isMinor = tonality === "minor";
    state.knowledgeSub = isMinor
      ? tr("Moll-Kadenz (i–VI–iv–V) + Stufe + Auflösung zur Tonika", "Minor cadence (i–VI–iv–V) + scale degree + resolution to tonic", {
        fr: "Cadence mineure (i–VI–iv–V) + degré + résolution vers la tonique",
        es: "Cadencia menor (i–VI–iv–V) + grado + resolución a la tónica",
        it: "Cadenza minore (i–VI–iv–V) + grado + risoluzione alla tonica", nl: "Mineurcadens (i–VI–iv–V) + trap + oplossing naar de tonica",
        da: "Molkadence (i–VI–iv–V) + trin + opløsning til tonika",
        no: "Mollkadens (i–VI–iv–V) + trinn + oppløsning til tonika",
        pl: "Kadencja molowa (i–VI–iv–V) + stopień + rozwiązanie do toniki",
        cs: "Mollová kadence (i–VI–iv–V) + stupeň + rozvod do tóniky",
        tr: "Minör kadans (i–VI–iv–V) + derece + toniğe çözülme",
        uk: "Мінорна каденція (i–VI–iv–V) + ступінь + розв’язання до тоніки",
        ur: "مائنر کیڈنس (i–VI–iv–V) + درجہ + ٹانک کی طرف حل",
        ar: "قفلة صغيرة (i–VI–iv–V) + درجة + حلّ إلى القرار",
        sv: "Mollkadens (i–VI–iv–V) + skalsteg + upplösning till tonikan",
        el: "Πτώση σε ελάσσονα (i–VI–iv–V) + βαθμίδα + λύση στην τονική",
        fi: "Mollikadenssi (i–VI–iv–V) + asteikon sävel + purkaus toonikaan",
        pt: "Cadência menor (i–VI–iv–V) + grau + resolução na tônica",
        ja: "短調のカデンツ（i–VI–iv–V）＋音階の音＋主音への解決",
        ko: "단조 종지 (i–VI–iv–V) + 음도 + 으뜸음으로 해결",
        hu: "Moll kadencia (i–VI–iv–V) + fok + oldás a tonikára"
      })
      : tr("Kadenz (I–vi–IV–V) + Stufe + Auflösung zur Tonika", "Cadence (I–vi–IV–V) + scale degree + resolution to tonic");
    knowledgeSolfegeTonality = isMinor ? "minor" : "major";
    if (state.currentView === "knowledge-detail") state.updateHeaderSubtext();

    const steps = isMinor ? getLocalizedSolfegeMinorSteps() : getLocalizedSolfegeSteps();
    const sylName = step => getSolfegeSyllableName(step.syllable, isMinor ? "minor" : "major");
    const introHtml = isMinor
      ? `
        <p style="font-size:0.77rem; color:var(--raccoon-dark); line-height:1.38;">
          ${tr(
            "Jedes Beispiel spielt zuerst eine Moll-Kadenz (<strong>i – VI – iv – V</strong>), damit dein Ohr das Moll-Zuhause kennt. Nach einer Pause hörst du die jeweilige Stufe – und danach ihre <strong>Auflösung zur Tonika (Do)</strong>: Von <em>Do bis Fa</em> abwärts, ab <em>Sol</em> aufwärts über Le und Te!",
            "Each example opens with a minor cadence (<strong>i – VI – iv – V</strong>) so your ear knows its minor home. After a short pause, you hear the scale degree followed by its <strong>resolution back to Do</strong> — downward from <em>Do–Fa</em> and upward from <em>Sol</em> through Le and Te!",
            {
              fr: "Chaque exemple commence par une cadence mineure (<strong>i – VI – iv – V</strong>) pour que ton oreille connaisse sa maison mineure. Après une pause, tu entends le degré puis sa <strong>résolution vers la tonique (Do)</strong> : vers le bas de <em>Do à Fa</em>, vers le haut à partir de <em>Sol</em> par Le et Te !",
              es: "Cada ejemplo empieza con una cadencia menor (<strong>i – VI – iv – V</strong>) para que tu oído conozca su hogar menor. Tras una pausa oyes el grado y después su <strong>resolución a la tónica (Do)</strong>: hacia abajo de <em>Do a Fa</em>, hacia arriba desde <em>Sol</em> pasando por Le y Te.",
              it: "Ogni esempio inizia con una cadenza minore (<strong>i – VI – iv – V</strong>), così il tuo orecchio conosce la sua casa minore. Dopo una pausa senti il grado e poi la sua <strong>risoluzione alla tonica (Do)</strong>: verso il basso da <em>Do a Fa</em>, verso l’alto da <em>Sol</em> passando per Le e Te!", nl: "Elk voorbeeld begint met een mineurcadens (<strong>i – VI – iv – V</strong>) zodat je oor zijn thuis in mineur kent. Na een pauze hoor je de trap en daarna de <strong>oplossing naar de tonica (Do)</strong>: omlaag van <em>Do naar Fa</em>, omhoog vanaf <em>Sol</em> via Le en Te!",
              da: "Lyt til molkadencen <strong>i – VI – iv – V</strong>, og forestil dig grundtonen Do. Efter pausen hører du et trin og derefter <strong>vejen tilbage til Do</strong>. Fra <em>Re, Me og Fa</em> går du nedad, fra <em>Sol, Le og Te</em> opad. Hører du Do, gentager du tonen.",
              no: "Hvert eksempel begynner med en mollkadens (<strong>i – VI – iv – V</strong>) slik at øret ditt kjenner sitt hjem i moll. Etter en pause hører du trinnet og deretter <strong>oppløsningen til tonika (Do)</strong>: nedover fra <em>Do til Fa</em>, oppover fra <em>Sol</em> via Le og Te!",
              pl: "Każdy przykład zaczyna się kadencją molową (<strong>i – VI – iv – V</strong>), aby twoje ucho poznało molowy dom. Po pauzie słyszysz dany stopień, a potem jego <strong>rozwiązanie do toniki (Do)</strong>: w dół od <em>Do do Fa</em>, w górę od <em>Sol</em> przez Le i Te!",
              cs: "Každá ukázka nejdřív zahraje mollovou kadenci (<strong>i – VI – iv – V</strong>), aby tvůj sluch poznal, kde je v moll doma. Po pauze uslyšíš daný stupeň – a po něm jeho <strong>rozvod do tóniky (Do)</strong>: od <em>Do po Fa</em> dolů, od <em>Sol</em> nahoru přes Le a Te!",
              tr: "Her örnek önce bir minör kadansla (<strong>i – VI – iv – V</strong>) başlar; böylece kulağın minör yuvasını tanır. Kısa bir aradan sonra dereceyi ve ardından <strong>toniğe (Do) çözülmesini</strong> duyarsın: <em>Do–Fa</em> arası aşağı, <em>Sol</em>’den itibaren Le ve Te üzerinden yukarı!",
              uk: "Кожен приклад починається з мінорної каденції (<strong>i – VI – iv – V</strong>), щоб твій слух знав мінорний дім. Після паузи ти чуєш ступінь, а потім його <strong>розв’язання до тоніки (Do)</strong>: униз від <em>Do до Fa</em>, угору від <em>Sol</em> через Le і Te!",
              ur: "ہر مثال پہلے ایک مائنر کیڈنس (<strong>i – VI – iv – V</strong>) بجاتی ہے تاکہ آپ کا کان مائنر گھر کو پہچان لے۔ وقفے کے بعد آپ متعلقہ درجہ اور پھر اس کا <strong>ٹانک (Do) کی طرف حل</strong> سنتے ہیں: <em>Do سے Fa</em> تک نیچے، <em>Sol</em> سے Le اور Te کے راستے اوپر!",
              ar: "يبدأ كل مثال بقفلة صغيرة (<strong>i – VI – iv – V</strong>) لتتعرّف أذنك على البيت الصغير. بعد وقفة تسمع الدرجة ثم <strong>حلّها إلى القرار (Do)</strong>: هبوطًا من <em>Do إلى Fa</em>، وصعودًا من <em>Sol</em> عبر Le وTe!",
              sv: "Varje exempel börjar med en mollkadens (<strong>i – VI – iv – V</strong>) så att örat vet var det är hemma i moll. Efter en kort paus hör du skalsteget och sedan dess <strong>upplösning tillbaka till Do</strong> – nedåt från <em>Do–Fa</em> och uppåt från <em>Sol</em> via Le och Te!",
              el: "Κάθε παράδειγμα ξεκινά με μια πτώση σε ελάσσονα (<strong>i – VI – iv – V</strong>), για να γνωρίσει το αυτί σου το ελάσσονα σπίτι του. Μετά από μια μικρή παύση ακούς τη βαθμίδα και έπειτα τη <strong>λύση της πίσω στο Do</strong>: από <em>Do–Fa</em> προς τα κάτω και από <em>Sol</em> προς τα πάνω, μέσω Le και Te!",
              fi: "Jokainen esimerkki alkaa mollikadenssilla (<strong>i – VI – iv – V</strong>), jotta korvasi löytää mollin kodin. Lyhyen tauon jälkeen kuulet asteikon sävelen ja sitten sen <strong>purkauksen takaisin do-säveleen</strong> – sävelistä <em>Do–Fa</em> alaspäin ja sävelestä <em>Sol</em> ylöspäin Len ja Ten kautta!",
              pt: "Cada exemplo começa com uma cadência menor (<strong>i – VI – iv – V</strong>), para o ouvido saber onde é a sua casa em menor. Depois de uma pequena pausa, você ouve o grau e em seguida a <strong>resolução de volta ao Do</strong>: descendo de <em>Do–Fa</em> e subindo a partir de <em>Sol</em> por Le e Te!",
              ja: "どの例も、まず短調のカデンツ（<strong>i – VI – iv – V</strong>）が鳴り、短調の「家」が耳に定まります。短い間のあとに音階の音が鳴り、続けて<strong>主音のラへ解決</strong>します。<em>ラ〜レ</em>からは下へ、<em>ミ</em>からはファとソを通って上へ向かいます。",
              ko: "모든 예시는 먼저 단조 종지(<strong>i – VI – iv – V</strong>)로 시작해서 귀에 단조의 ‘집’을 알려 줘요. 잠깐 쉰 뒤 음계의 한 음이 울리고, 이어서 <strong>으뜸음 라로 해결</strong>돼요. <em>라~레</em>에서는 아래로, <em>미</em>부터는 파와 솔을 지나 위로 올라가요.",
              hu: "Minden példa moll kadenciával kezdődik (<strong>i – VI – iv – V</strong>), hogy a füled ismerje a moll otthonát. Egy szünet után hallod az adott fokot, majd <strong>az oldását a tonikára (lá)</strong>: <em>lá-tól ré-ig</em> lefelé, <em>mi-től</em> felfelé, a fá és a szó érintésével!"
            }
          )}
        </p>
        <p style="font-size:0.77rem; color:var(--raccoon-dark); line-height:1.38; margin-top:0.35rem;">
          ${tr(
            "Wie in den Solfège-Übungen nutzt Lauscher in Moll <strong>Do-basiertes Solfège</strong>: Der Grundton heißt immer Do, die drei erniedrigten Stufen heißen <strong>Me</strong> (♭3), <strong>Le</strong> (♭6) und <strong>Te</strong> (♭7).",
            "Just like the solfège exercises, Lauscher uses <strong>Do-based solfège</strong> in minor: the root is always Do, and the three lowered degrees are called <strong>Me</strong> (♭3), <strong>Le</strong> (♭6) and <strong>Te</strong> (♭7).",
            {
              fr: "Comme dans les exercices de solfège, Lauscher utilise en mineur un <strong>solfège basé sur Do</strong> : la tonique s’appelle toujours Do, et les trois degrés abaissés s’appellent <strong>Me</strong> (♭3), <strong>Le</strong> (♭6) et <strong>Te</strong> (♭7).",
              es: "Igual que en los ejercicios de solfeo, Lauscher usa en menor un <strong>solfeo basado en Do</strong>: la tónica siempre se llama Do, y los tres grados rebajados se llaman <strong>Me</strong> (♭3), <strong>Le</strong> (♭6) y <strong>Te</strong> (♭7).",
              it: "Come negli esercizi di solfeggio, in minore Lauscher usa un <strong>solfeggio basato su Do</strong>: la tonica si chiama sempre Do e i tre gradi abbassati si chiamano <strong>Me</strong> (♭3), <strong>Le</strong> (♭6) e <strong>Te</strong> (♭7).", nl: "Net als bij de solfège-oefeningen gebruikt Lauscher in mineur een <strong>solfège op basis van Do</strong>: de grondtoon heet altijd Do en de drie verlaagde trappen heten <strong>Me</strong> (♭3), <strong>Le</strong> (♭6) en <strong>Te</strong> (♭7).",
              da: "Præcis som i solfège-øvelserne bruger Lauscher i mol en <strong>Do-baseret solfège</strong>: grundtonen hedder altid Do, og de tre sænkede trin hedder <strong>Me</strong> (♭3), <strong>Le</strong> (♭6) og <strong>Te</strong> (♭7).",
              no: "Akkurat som i solfège-øvelsene bruker Lauscher i moll en <strong>Do-basert solfège</strong>: grunntonen heter alltid Do, og de tre senkede trinnene heter <strong>Me</strong> (♭3), <strong>Le</strong> (♭6) og <strong>Te</strong> (♭7).",
              pl: "Tak jak w ćwiczeniach solfeżowych, Lauscher używa w molu <strong>solfeżu opartego na Do</strong>: tonika zawsze nazywa się Do, a trzy obniżone stopnie to <strong>Me</strong> (♭3), <strong>Le</strong> (♭6) i <strong>Te</strong> (♭7).",
              cs: "Stejně jako ve cvičeních solmizace používá Lauscher v moll <strong>solmizaci se základem Do</strong>: základní tón se vždy jmenuje Do a tři snížené stupně se jmenují <strong>Me</strong> (♭3), <strong>Le</strong> (♭6) a <strong>Te</strong> (♭7).",
              tr: "Solfej alıştırmalarında olduğu gibi Lauscher minörde <strong>Do tabanlı solfej</strong> kullanır: Tonik her zaman Do’dur, pesleştirilmiş üç derece ise <strong>Me</strong> (♭3), <strong>Le</strong> (♭6) ve <strong>Te</strong> (♭7) adını alır.",
              uk: "Як і у вправах сольфеджіо, Lauscher у мінорі використовує <strong>сольфеджіо від Do</strong>: тоніка завжди називається Do, а три знижені ступені — <strong>Me</strong> (♭3), <strong>Le</strong> (♭6) і <strong>Te</strong> (♭7).",
              ur: "سولفیج مشقوں کی طرح Lauscher مائنر میں <strong>Do پر مبنی سولفیج</strong> استعمال کرتا ہے: بنیادی سُر ہمیشہ Do کہلاتا ہے، اور تین نیچے کیے گئے درجے <strong>Me</strong> (♭3)، <strong>Le</strong> (♭6) اور <strong>Te</strong> (♭7) کہلاتے ہیں۔",
              ar: "كما في تمارين الصولفيج، يستخدم Lauscher في السلم الصغير <strong>صولفيج قائمًا على Do</strong>: يُسمّى القرار دائمًا Do، وتُسمّى الدرجات الثلاث المخفّضة <strong>Me</strong> (♭3) و<strong>Le</strong> (♭6) و<strong>Te</strong> (♭7).",
              sv: "Precis som i solfègeövningarna använder Lauscher <strong>do-baserad solfège</strong> i moll: grundtonen är alltid Do, och de tre sänkta stegen heter <strong>Me</strong> (♭3), <strong>Le</strong> (♭6) och <strong>Te</strong> (♭7).",
              el: "Όπως και στις ασκήσεις σολφέζ, ο Lauscher χρησιμοποιεί στην ελάσσονα <strong>σολφέζ με βάση το Do</strong>: η θεμέλιος είναι πάντα Do και οι τρεις χαμηλωμένες βαθμίδες λέγονται <strong>Me</strong> (♭3), <strong>Le</strong> (♭6) και <strong>Te</strong> (♭7).",
              fi: "Kuten solmisaatioharjoituksissa, Lauscher käyttää mollissakin <strong>do-pohjaista solmisaatiota</strong>: perussävel on aina Do, ja kolmen alennetun asteen nimet ovat <strong>Me</strong> (♭3), <strong>Le</strong> (♭6) ja <strong>Te</strong> (♭7).",
              pt: "Assim como nos exercícios de solfejo, o Lauscher usa em menor o <strong>solfejo com Do como tônica</strong>: a tônica é sempre Do, e os três graus abaixados se chamam <strong>Me</strong> (♭3), <strong>Le</strong> (♭6) e <strong>Te</strong> (♭7).",
              ja: "日本の音楽の授業と同じように、短調では<strong>主音を「ラ」</strong>と読みます。長調と同じ階名をそのまま使うので、第3音は<strong>ド</strong>（♭3）、第6音は<strong>ファ</strong>（♭6）、第7音は<strong>ソ</strong>（♭7）です。和声短音階の導音はソ♯になります。",
              ko: "한국의 음악 수업에서처럼 단조에서는 <strong>으뜸음을 ‘라’</strong>로 읽어요. 장조와 같은 계이름을 그대로 쓰기 때문에 제3음은 <strong>도</strong>(♭3), 제6음은 <strong>파</strong>(♭6), 제7음은 <strong>솔</strong>(♭7)이 돼요. 화성단음계의 이끎음은 솔♯이에요.",
              hu: "A magyar szolfézsórákhoz hasonlóan mollban az <strong>alaphang a lá</strong>: ugyanazokat a szótagokat használod, mint dúrban. Így a III. fok <strong>dó</strong> (♭3), a VI. fok <strong>fá</strong> (♭6), a VII. fok <strong>szó</strong> (♭7). Összhangzatos mollban a vezetőhang <strong>szi</strong>."
            }
          )}
        </p>`
      : `
        <p style="font-size:0.77rem; color:var(--raccoon-dark); line-height:1.38;">
          ${tr(
            "Jedes Beispiel spielt zuerst eine Kadenz (<strong>I – vi – IV – V</strong>), damit dein Ohr weiß, wo „zu Hause“ ist. Nach einer Pause hörst du die jeweilige Stufe – und danach ihre natürliche <strong>Auflösung zur Tonika (Do)</strong>: Von <em>Do bis Fa</em> abwärts, ab <em>Sol</em> aufwärts!",
            "Each example opens with a cadence (<strong>I – vi – IV – V</strong>) to anchor your ear in the key. After a short pause, you hear the scale degree followed by its natural <strong>resolution back to Do</strong> — downward from <em>Do–Fa</em> and upward from <em>Sol–Ti</em>!"
          )}
        </p>`;

    container.innerHTML = `
      <div class="k-filter-row" role="group" aria-label="${escapeHtml(tr("Dur", "Major"))} / ${escapeHtml(tr("Moll", "Minor"))}">
        <button type="button" class="k-filter-pill ${isMinor ? "" : "active"}" data-solf-tonality="major" aria-pressed="${!isMinor}">${escapeHtml(tr("Dur", "Major"))} <span dir="ltr">(${getSolfegeSyllableName("Do", "major")} – ${getSolfegeSyllableName("Ti", "major")})</span></button>
        <button type="button" class="k-filter-pill ${isMinor ? "active" : ""}" data-solf-tonality="minor" aria-pressed="${isMinor}">${escapeHtml(tr("Moll", "Minor"))} <span dir="ltr">(${getSolfegeSyllableName("Do", "minor")} – ${getSolfegeSyllableName("Te", "minor")})</span></button>
      </div>
      <div class="article-highlight-box" style="margin-bottom:0.2rem;">
        <h4>${tr("So funktionieren die Hörbeispiele hier:", "How these audio examples work:")}</h4>
        ${introHtml}
      </div>
      <div class="knowledge-list">
        ${steps.map(step => `
          <article class="knowledge-card">
            <div class="k-card-top-row">
              <span class="k-card-tag tag-${step.color}">${step.degree}</span>
              <span class="k-ratio-chip">${sylName(step)}</span>
            </div>
            <h4>${sylName(step)} – ${step.character}</h4>
            <p>${step.desc}</p>
            <div class="k-song-ref">
              <strong>${tr("Auflösungsweg:", "Resolution path:")}</strong> ${step.resolveDesc}
            </div>
            <div class="k-btn-row">
              <button class="btn-tool" data-play-solfege-functional="${step.semitones}" data-resolve-path="${step.resolvePath.join(",")}" data-solfege-tonality="${isMinor ? "minor" : "major"}">
                ▶ ${tf("Kadenz + „{s}“ + Auflösung hören", "Cadence + “{s}” + Resolution", { s: sylName(step) })}
              </button>
            </div>
          </article>
        `).join("")}
      </div>
    `;

    bindKnowledgeAudioButtons(container);
    container.querySelectorAll("[data-solf-tonality]").forEach(pill => {
      pill.addEventListener("click", () => {
        const next = pill.dataset.solfTonality === "minor" ? "minor" : "major";
        if (next === tonality) return;
        if (typeof stopPlayback === "function") stopPlayback();
        renderSolfegeCards(next);
      });
    });
  };
  renderSolfegeCards(knowledgeSolfegeTonality);
}

function renderKnowledgeRefRhythm(container) {
  state.knowledgeTitle = tr("Rhythmus & Takte", "Rhythm & Meter");
  state.knowledgeSub = tr("Puls, Notenwerte, Taktarten & Grooves", "Pulse, note values, time signatures & grooves");

  container.innerHTML = `<div class="knowledge-list">${renderRhythmReferenceHTML()}</div>`;
  bindKnowledgeAudioButtons(container);
  if (typeof mountRhythmWheel === "function") {
    mountRhythmWheel(container);
  } else if (typeof ensureLazyModuleLoaded === "function") {
    ensureLazyModuleLoaded("rhythm-wheel").then((ok) => {
      if (ok && container.isConnected && typeof mountRhythmWheel === "function") {
        mountRhythmWheel(container);
      }
    });
  }
}

function renderKnowledgeRefRhythmInstruments(container) {
  const rInstList = getLocalizedRhythmInstrumentsData();
  state.knowledgeTitle = tr("Rhythmus-Instrumente", "Percussion & Drums");
  state.knowledgeSub = tr("Schlagzeug, Percussion & ihr Zusammenspiel", "Drum kit, world percussion & groove roles");
  if (typeof audioEngine !== "undefined" && typeof audioEngine.prefetchStem === "function") {
    ["bass", "guitar"].forEach(stem => { try { audioEngine.prefetchStem(stem); } catch (_) {} });
  }

  container.innerHTML = `
    <div class="k-filter-row">
      <button class="k-filter-pill active" data-rfilter="all" aria-pressed="true">${tr("Alle", "All")} (${rInstList.length})</button>
      <button class="k-filter-pill" data-rfilter="drumset" aria-pressed="false">${tr("Schlagzeug-Set", "Drum Kit")}</button>
      <button class="k-filter-pill" data-rfilter="world" aria-pressed="false">${tr("Hand- &amp; Weltpercussion", "Hand &amp; World Percussion")}</button>
      <button class="k-filter-pill" data-rfilter="small" aria-pressed="false">${tr("Kleinpercussion &amp; Taktgeber", "Aux Percussion &amp; Clocks")}</button>
    </div>
    <div class="knowledge-list" id="rhythmInstCards"></div>
  `;

  function renderInstCards(filterCat) {
    const list = document.getElementById("rhythmInstCards");
    if (!list) return;
    list.innerHTML = renderRhythmInstrumentsHTML(filterCat);
    bindKnowledgeAudioButtons(list);
  }

  renderInstCards("all");

  container.querySelectorAll("[data-rfilter]").forEach(pill => {
    pill.addEventListener("click", () => {
      container.querySelectorAll("[data-rfilter]").forEach(p => setToggleActive(p, p === pill));
      renderInstCards(pill.dataset.rfilter);
    });
  });
}

function renderKnowledgeRefVocals(container) {
  state.knowledgeTitle = tr("Gesang & Stimme", "Voice & Singing");
  state.knowledgeSub = tr("Anatomie, Register, Stimmfächer & Chorsatz", "Anatomy, vocal registers, voice types & SATB choir");

  container.innerHTML = `<div class="knowledge-list">${renderVocalsReferenceHTML()}</div>`;
  bindKnowledgeAudioButtons(container);
}

function renderKnowledgeRefModes(container) {
  state.knowledgeTitle = tr("Modi & Tonleitern", "Modes & Scales");
  state.knowledgeSub = tr("Kirchentonarten, Charaktertöne & musikalische Funktion", "Church modes, color notes & musical function");

  const renderModeCards = (filter = "all") => {
    container.innerHTML = renderModesReferenceHTML(filter);
    bindKnowledgeAudioButtons(container);
    container.querySelectorAll("[data-mfilter]").forEach(pill => {
      pill.addEventListener("click", () => {
        renderModeCards(pill.dataset.mfilter);
      });
    });
  };
  renderModeCards("all");
}

function renderKnowledgeRefKeys(container) {
  state.knowledgeTitle = tr("Tonarten & Vorzeichen", "Keys & Signatures");
  state.knowledgeSub = tr("12 Tonarten, Vorzeichen, Parallelen & Moll-Varianten", "12 keys, key signatures, parallel/relative minor & minor forms");

  const renderKeyCards = (filter = "all") => {
    container.innerHTML = renderKeysReferenceHTML(filter);
    bindKnowledgeAudioButtons(container);
    container.querySelectorAll("[data-kfilter]").forEach(pill => {
      pill.addEventListener("click", () => {
        renderKeyCards(pill.dataset.kfilter);
      });
    });
  };
  renderKeyCards("all");
}

function renderKnowledgeRefCircleOfFifths(container) {
  state.knowledgeTitle = tr("Quintenzirkel", "Circle of Fifths");
  state.knowledgeSub = tr(
    "Grundidee, Leselogik, Nutzen & Praxis-Übungen",
    "Core idea, reading logic, benefits & practical drills"
  );

  container.innerHTML = renderCircleOfFifthsReferenceHTML();
  bindKnowledgeAudioButtons(container);
}

function renderKnowledgeRefSingAndPlay(container) {
  state.knowledgeTitle = tr("Singen & Spielen", "Sing & Play");
  state.knowledgeSub = tr("Koordination, Unabhängigkeit & effektive Praxis-Übungen", "Coordination, hand-voice independence & practical drills");

  container.innerHTML = `<div class="knowledge-list">${renderSingAndPlayReferenceHTML()}</div>`;
  bindKnowledgeAudioButtons(container);
}

function renderKnowledgeRefNotation(container) {
  state.knowledgeTitle = tr("Notation & Schlüssel", "Notation & Clefs");
  state.knowledgeSub = tr("Notensystem, Notennamen & Oktaven, Schlüssel, Hilfslinien & Vorzeichen sicher beherrschen", "Master the staff, note names & octaves, clefs, ledger lines & accidentals");

  const html = typeof renderNotationReferenceHTML === "function" ? renderNotationReferenceHTML() : "";
  const crosslinkHtml = `
    <article class="knowledge-card nts-crosslink-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">${escapeHtml(tr("Vortragszeichen & Symbole", "Expression Marks & Symbols"))}</span>
        <span class="k-ratio-chip" dir="ltr">pp • ff • rit. • Coda</span>
      </div>
      <h4>${escapeHtml(tr("Dynamik, Tempo, Artikulation & Ablauf nachschlagen", "Look up dynamics, tempo, articulation & score roadmaps"))}</h4>
      <p>${escapeHtml(tr("Alle wichtigen Spielanweisungen, Verzierungen und Sprungzeichen (Segno, Coda, Volten) mit Erklärungen und Hörbeispielen.", "All essential performance markings, ornaments and jump signs (Segno, Coda, voltas) with explanations and audio demos."))}</p>
      <div class="k-btn-row">
        <button type="button" class="btn-primary-action" data-open-ref-inline="notation-symbols">${escapeHtml(tr("Vortragszeichen & Symbole öffnen →", "Open Expression Marks & Symbols →"))}</button>
      </div>
    </article>
  `;
  container.innerHTML = `<div class="knowledge-list">${html}${crosslinkHtml}${renderTablatureLinkCard()}</div>`;
  container.querySelectorAll("[data-open-ref-inline]").forEach(btn => {
    btn.addEventListener("click", () => openKnowledgeRef(btn.dataset.openRefInline));
  });
  bindKnowledgeAudioButtons(container);
}

function renderKnowledgeRefNotationSymbols(container) {
  state.knowledgeTitle = tr("Vortragszeichen & Symbole", "Expression Marks & Symbols");
  state.knowledgeSub = tr("Dynamik, Tempo, Artikulation, Verzierungen, Coda & Ablauf", "Dynamics, tempo, articulation, ornaments, Coda & roadmaps");

  const html = typeof renderNotationSymbolsReferenceHTML === "function" ? renderNotationSymbolsReferenceHTML() : "";
  container.innerHTML = `<div class="knowledge-list">${html}</div>`;
  if (typeof bindNotationSymbolsKnowledgeHandlers === "function") {
    bindNotationSymbolsKnowledgeHandlers(container);
  }
}

function renderKnowledgeRefTablature(container) {
  state.knowledgeTitle = tr("Tabulatur", "Tablature");
  state.knowledgeSub = tr("Tabs lesen: Linien, Zahlen, Rhythmus & Spielzeichen", "Reading tabs: lines, numbers, rhythm & playing symbols");
  // Samples vorab laden, damit das erste Hörbeispiel auch auf iOS sofort echt klingt
  ["guitar", "bass"].forEach(stem => audioEngine?.prefetchStem?.(stem));

  container.innerHTML = `<div class="knowledge-list">${renderTablatureReferenceHTML()}</div>`;
  bindKnowledgeAudioButtons(container);
}

function renderKnowledgeRefMelody(container) {
  state.knowledgeTitle = tr("Melodie & Songform", "Melody & Song Form", {
    fr: "Mélodie & Forme",
    es: "Melodía y Forma",
    it: "Melodia e Forma", nl: "Melodie & songvorm",
    da: "Melodi & sangform",
    no: "Melodi & sangform",
    pl: "Melodia i Forma",
    cs: "Melodie a forma písně",
    tr: "Melodi ve Form",
    uk: "Мелодія та Форма",
    ur: "میلوڈی اور ساخت",
    ar: "اللحن والصيغة",
    sv: "Melodi och låtform",
    el: "Μελωδία και μορφή τραγουδιού",
    fi: "Melodia ja laulun muoto",
    pt: "Melodia e forma da canção",
    ja: "メロディと曲の形式",
    ko: "멜로디와 곡의 형식",
    hu: "Dallam és dalforma"
  });
  state.knowledgeSub = tr(
    "Motiv, Kontur, Frage–Antwort, Durchgangstöne & Song-Aufbau",
    "Motifs, contour, question–answer, passing tones & song structure",
    {
      fr: "Motifs, contour, question-réponse, notes de passage & forme",
      es: "Motivos, contorno, pregunta-respuesta, notas de paso y forma",
      it: "Motivi, profilo, domanda-risposta, note di passaggio e forma", nl: "Motieven, contour, vraag–antwoord, doorgangstonen & songopbouw",
      da: "Motiver, kontur, spørgsmål–svar, gennemgangstoner & sangform",
      no: "Motiver, kontur, spørsmål–svar, gjennomgangstoner & sangform",
      pl: "Motywy, kontur, pytanie–odpowiedź, dźwięki przejściowe i forma",
      cs: "Motiv, kontura, otázka–odpověď, průchodné tóny a stavba písně",
      tr: "Motifler, kontur, soru-cevap, geçit sesleri ve şarkı yapısı",
      uk: "Мотиви, контур, питання–відповідь, прохідні звуки й форма",
      ur: "موٹف، خاکہ، سوال و جواب، عبوری سُر اور گانے کی ساخت",
      ar: "الزخرفة اللحنية، المنحنى، السؤال والجواب، نغمات العبور والبنية",
      sv: "Motiv, kontur, fråga–svar, genomgångstoner och låtstruktur",
      el: "Μοτίβα, περίγραμμα, ερώτηση–απάντηση, διαβατικές νότες και δομή τραγουδιού",
      fi: "Motiivit, melodian kaari, kysymys ja vastaus, lomasävelet ja laulun rakenne",
      pt: "Motivos, contorno, pergunta e resposta, notas de passagem e estrutura da canção",
      ja: "動機、旋律の線、問いと答え、経過音、曲の構成",
      ko: "동기, 선율선, 물음과 대답, 지나가는음, 곡의 짜임새",
      hu: "Motívum, dallamvonal, kérdés–felelet, átmenőhangok és dalfelépítés"
    }
  );

  const html = typeof renderMelodyReferenceHTML === "function" ? renderMelodyReferenceHTML() : "";
  container.innerHTML = `<div class="knowledge-list">${html}</div>`;
  bindKnowledgeAudioButtons(container);
}

function renderKnowledgeRefCounterpoint(container) {
  state.knowledgeTitle = tr("Kontrapunkt", "Counterpoint", {
    fr: "Contrepoint",
    es: "Contrapunto",
    it: "Contrappunto", nl: "Contrapunt",
    da: "Kontrapunkt",
    no: "Kontrapunkt",
    pl: "Kontrapunkt",
    cs: "Kontrapunkt",
    tr: "Kontrpuan",
    uk: "Контрапункт",
    ur: "کاؤنٹرپوائنٹ",
    ar: "الكونترابنط",
    sv: "Kontrapunkt",
    el: "Αντίστιξη",
    fi: "Kontrapunkti",
    pt: "Contraponto",
    ja: "対位法",
    ko: "대위법",
    hu: "Ellenpont"
  });
  state.knowledgeSub = tr(
    "Stimmführung, Gegenbewegung, Gattungen, Kanon & Fuge",
    "Voice leading, contrary motion, species, canon & fugue",
    {
      fr: "Conduite des voix, mouvement contraire, espèces, canon & fugue",
      es: "Conducción de voces, movimiento contrario, especies, canon y fuga",
      it: "Condotta delle voci, moto contrario, specie, canone e fuga", nl: "Stemvoering, tegenbeweging, soorten, canon & fuga",
      da: "Stemmeføring, modbevægelse, arter, kanon & fuge",
      no: "Stemmeføring, motbevegelse, arter, kanon & fuge",
      pl: "Prowadzenie głosów, ruch przeciwny, gatunki, kanon i fuga",
      cs: "Vedení hlasů, protipohyb, druhy, kánon a fuga",
      tr: "Ses yürüyüşü, ters hareket, türler, kanon ve füg",
      uk: "Голосоведення, протилежний рух, види, канон і фуга",
      ur: "آوازوں کی ہم آہنگی، مخالف حرکت، اقسام، کینن اور فیوگ",
      ar: "قيادة الأصوات، الحركة العكسية، الأنواع، الكانون والفوجا",
      sv: "Stämföring, motrörelse, arter, kanon och fuga",
      el: "Κίνηση των φωνών, αντίθετη κίνηση, είδη, κανόνας και φούγκα",
      fi: "Äänenkuljetus, vastaliike, lajikontrapunkti, kaanon ja fuuga",
      pt: "Condução de vozes, movimento contrário, espécies, cânone e fuga",
      ja: "声部の動き、反進行、類的対位法、カノンとフーガ",
      ko: "성부 진행, 반진행, 종별 대위법, 카논, 푸가",
      hu: "Szólamvezetés, ellenmozgás, szpécieszek, kánon és fúga"
    }
  );

  const html = typeof renderCounterpointReferenceHTML === "function" ? renderCounterpointReferenceHTML() : "";
  container.innerHTML = `<div class="knowledge-list">${html}</div>`;
  bindKnowledgeAudioButtons(container);
}

function renderKnowledgeRefIntonation(container) {
  state.knowledgeTitle = tr("Intonation", "Intonation", {
    fr: "Intonation",
    es: "Entonación",
    it: "Intonazione", nl: "Intonatie",
    da: "Intonation",
    no: "Intonasjon",
    pl: "Intonacja",
    cs: "Intonace",
    tr: "Entonasyon",
    uk: "Інтонація",
    ur: "انٹونیشن (سُر کی صفائی)",
    ar: "التنغيم وضبط الطبقة",
    sv: "Intonation",
    el: "Τονική ακρίβεια",
    fi: "Intonaatio",
    pt: "Afinação",
    ja: "イントネーション",
    ko: "인토네이션",
    hu: "Intonáció"
  });
  state.knowledgeSub = tr(
    "Cent, Schwebungen, reine Stimmung & sauberes Zusammenspiel",
    "Cents, beating, just intonation & tuning in ensembles",
    {
      fr: "Cents, battements, intonation juste & jeu d’ensemble",
      es: "Cents, batimientos, afinación justa y precisión en conjunto",
      it: "Cent, battimenti, intonazione giusta e precisione d’insieme", nl: "Cents, zwevingen, reine stemming & zuiver samenspel",
      da: "Cent, svævninger, ren stemning & rent sammenspil",
      no: "Cent, svevninger, ren stemming & rent samspill",
      pl: "Centy, dudnienia, strój czysty i precyzja w zespole",
      cs: "Centy, rázy, čisté ladění a čistá souhra",
      tr: "Cent, vurumlar, doğal akort ve toplulukta temiz entonasyon",
      uk: "Центи, биття, чистий стрій і точність в ансамблі",
      ur: "سینٹس، دھڑکنیں، خالص سُر اور گروپ میں درست ادائیگی",
      ar: "السنت، النبضات، الضبط الخالص والدقة في العزف الجماعي",
      sv: "Cent, svävningar, ren stämning och intonation i ensembler",
      el: "Σεντς, διακροτήματα, φυσικό κούρδισμα και κούρδισμα σε σύνολα",
      fi: "Sentit, huojunta, puhdas viritys ja intonaatio yhteissoitossa",
      pt: "Cents, batimentos, afinação pura e afinação em conjunto",
      ja: "セント、うなり、純正律、合奏での音程の合わせ方",
      ko: "센트, 맥놀이, 순정률, 깨끗하게 함께 연주하기",
      hu: "Cent, lebegés, tiszta hangolás és tiszta összjáték"
    }
  );

  const html = typeof renderIntonationReferenceHTML === "function" ? renderIntonationReferenceHTML() : "";
  container.innerHTML = `<div class="knowledge-list">${html}</div>`;
  bindKnowledgeAudioButtons(container);
}

function renderKnowledgeRefProduction(container) {
  state.knowledgeTitle = tr("Produktion & Mixing", "Production & Mixing", {
    fr: "Production & Mixage",
    es: "Producción y Mezcla",
    it: "Produzione e Mixing", nl: "Productie & mixen",
    da: "Produktion & mixning",
    no: "Produksjon & miksing",
    pl: "Produkcja i Miks",
    cs: "Produkce a mix",
    tr: "Prodüksiyon ve Miks",
    uk: "Продакшн і Міксування",
    ur: "پروڈکشن اور مکسنگ",
    ar: "الإنتاج والمكساج",
    sv: "Produktion och mixning",
    el: "Παραγωγή και μίξη",
    fi: "Tuotanto ja miksaus",
    pt: "Produção e mixagem",
    ja: "音楽制作とミックス",
    ko: "프로덕션과 믹싱",
    hu: "Produkció és keverés"
  });
  state.knowledgeSub = tr(
    "Frequenzen, EQ, Stereobild, Hall, Dynamik & Gehörschutz",
    "Frequencies, EQ, stereo image, reverb, dynamics & ear care",
    {
      fr: "Fréquences, EQ, stéréo, réverbe, dynamique & écoute",
      es: "Frecuencias, EQ, estéreo, reverb, dinámica y cuidado auditivo",
      it: "Frequenze, EQ, stereo, riverbero, dinamica e ascolto", nl: "Frequenties, EQ, stereobeeld, galm, dynamiek & gehoorbescherming",
      da: "Frekvenser, EQ, stereobillede, rumklang, dynamik & høreværn",
      no: "Frekvenser, EQ, stereobilde, romklang, dynamikk & hørselsvern",
      pl: "Częstotliwości, EQ, stereo, pogłos, dynamika i słuch",
      cs: "Frekvence, EQ, stereo obraz, dozvuk, dynamika a ochrana sluchu",
      tr: "Frekanslar, EQ, stereo alan, yankı, dinamik ve kulak sağlığı",
      uk: "Частоти, EQ, стерео, реверберація, динаміка й захист слуху",
      ur: "فریکوئنسیز، ای کیو، اسٹیریو، ریورب، ڈائنامکس اور کان کی حفاظت",
      ar: "الترددات، المعادل، الستيريو، الصدى، الديناميكية وحماية السمع",
      sv: "Frekvenser, EQ, stereobild, reverb, dynamik och hörselvård",
      el: "Συχνότητες, EQ, στερεοφωνική εικόνα, αντήχηση, δυναμική και προστασία της ακοής",
      fi: "Taajuudet, EQ, stereokuva, kaiku, dynamiikka ja kuulon suojelu",
      pt: "Frequências, EQ, imagem estéreo, reverb, dinâmica e cuidado com o ouvido",
      ja: "周波数、EQ、ステレオ音場、リバーブ、ダイナミクス、耳のケア",
      ko: "주파수, EQ, 스테레오 이미지, 리버브, 다이내믹, 청력 보호",
      hu: "Frekvenciák, EQ, sztereókép, zengés, dinamika és hallásvédelem"
    }
  );

  const html = typeof renderProductionReferenceHTML === "function" ? renderProductionReferenceHTML() : "";
  container.innerHTML = `<div class="knowledge-list">${html}</div>`;
  bindKnowledgeAudioButtons(container);
  if (typeof audioEngine?.prefetchSoundstageStems === "function") {
    audioEngine.prefetchSoundstageStems(["piano", "guitar", "bass"]);
  }
}

function renderKnowledgeRefArranging(container) {
  state.knowledgeTitle = tr("Arrangieren", "Arranging", {
    fr: "Arrangement",
    es: "Arreglo",
    it: "Arrangiamento", nl: "Arrangeren",
    da: "Arrangering",
    no: "Arrangering",
    pl: "Aranżacja",
    cs: "Aranžování",
    tr: "Aranjman",
    uk: "Аранжування",
    ur: "ارینجنگ (ترتیبِ موسیقی)",
    ar: "التوزيع الموسيقي",
    sv: "Arrangering",
    el: "Ενορχήστρωση",
    fi: "Sovittaminen",
    pt: "Arranjo",
    ja: "アレンジ",
    ko: "편곡",
    hu: "Hangszerelés"
  });
  state.knowledgeSub = tr(
    "Wie aus einer Skizze ein lebendiges Gesamtwerk für Band, Chor oder Orchester wird",
    "How a simple sketch turns into a living piece for band, choir, or orchestra",
    {
      fr: "Comment transformer une esquisse en œuvre vivante pour groupe, chœur ou orchestre",
      es: "Cómo un simple boceto se convierte en una obra viva para grupo, coro u orquesta",
      it: "Come un semplice schizzo diventa un brano vivo per band, coro o orchestra", nl: "Hoe een schets uitgroeit tot een levendig stuk voor band, koor of orkest",
      da: "Hvordan en enkel skitse bliver til et levende stykke for band, kor eller orkester",
      no: "Hvordan en enkel skisse blir til et levende stykke for band, kor eller orkester",
      pl: "Jak zamienić prosty szkic w żywe brzmienie dla zespołu, chóru lub orkiestry",
      cs: "Jak z náčrtu vznikne živý celek pro kapelu, sbor nebo orchestr",
      tr: "Basit bir taslağın grup, koro veya orkestra için canlı bir esere dönüşmesi",
      uk: "Як перетворити простий ескіз на живе звучання для гурту, хору чи оркестру",
      ur: "ایک سادہ خاکے کو بینڈ، کوائر یا آرکسٹرا کے لیے جاندار موسیقی میں کیسے بدلا جائے",
      ar: "كيف تتحوّل فكرة موسيقية بسيطة إلى عمل حيّ لفرقة أو جوقة أو أوركسترا",
      sv: "Hur en enkel skiss blir ett levande stycke för band, kör eller orkester",
      el: "Πώς ένα απλό σχέδιο γίνεται ζωντανό κομμάτι για μπάντα, χορωδία ή ορχήστρα",
      fi: "Miten yksinkertaisesta luonnoksesta tulee elävä kappale bändille, kuorolle tai orkesterille",
      pt: "Como um esboço simples vira uma peça viva para banda, coral ou orquestra",
      ja: "簡単なスケッチが、バンド、合唱、オーケストラの生き生きとした曲になるまで",
      ko: "간단한 스케치가 밴드, 합창, 오케스트라를 위한 살아 있는 곡이 되기까지",
      hu: "Hogyan lesz egy vázlatból élő, teljes mű bandának, kórusnak vagy zenekarnak"
    }
  );

  const html = typeof renderArrangingReferenceHTML === "function" ? renderArrangingReferenceHTML() : "";
  container.innerHTML = `<div class="knowledge-list">${html}</div>`;
  bindKnowledgeAudioButtons(container);
}

function renderKnowledgeRefInstrumentModule(container, refKey) {
  const mod = getLocalizedInstrumentModule(refKey);
  state.knowledgeTitle = mod.title;
  state.knowledgeSub = mod.subtitle;

  // Passende Sample-Packs im Hintergrund vorladen, damit Hörbeispiele auch auf iOS direkt echt klingen
  if (typeof audioEngine !== "undefined" && typeof audioEngine.prefetchStem === "function") {
    const prefetchMap = {
      strings: ["strings"],
      brass: ["brass"],
      keyboards: ["piano"],
      plucked: ["guitar", "bass"],
      electronic: ["guitar", "bass"],
      ensembles: ["strings", "brass", "bass", "piano", "voice"]
    };
    (prefetchMap[refKey] || []).forEach(stem => {
      try { audioEngine.prefetchStem(stem); } catch (_) {}
    });
  }

  container.innerHTML = `<div class="knowledge-list">${renderInstrumentModuleHTML(refKey)}</div>`;
  bindKnowledgeAudioButtons(container);
}

const KNOWLEDGE_REF_RENDERERS = Object.freeze({
  "intervals": renderKnowledgeRefIntervals,
  "chords": renderKnowledgeRefChords,
  "cadences": renderKnowledgeRefCadences,
  "physics": renderKnowledgeRefPhysics,
  "solfege": renderKnowledgeRefSolfege,
  "rhythm": renderKnowledgeRefRhythm,
  "rhythm-instruments": renderKnowledgeRefRhythmInstruments,
  "vocals": renderKnowledgeRefVocals,
  "modes": renderKnowledgeRefModes,
  "keys": renderKnowledgeRefKeys,
  "circle-of-fifths": renderKnowledgeRefCircleOfFifths,
  "sing-and-play": renderKnowledgeRefSingAndPlay,
  "notation": renderKnowledgeRefNotation,
  "notation-symbols": renderKnowledgeRefNotationSymbols,
  "tablature": renderKnowledgeRefTablature,
  "melody": renderKnowledgeRefMelody,
  "counterpoint": renderKnowledgeRefCounterpoint,
  "intonation": renderKnowledgeRefIntonation,
  "production": renderKnowledgeRefProduction,
  "arranging": renderKnowledgeRefArranging
});

function openKnowledgeRef(refKey, options = {}) {
  const container = document.getElementById("knowledgeDetailContent");
  if (!container) return;
  if (typeof isKnowledgeBaseLoaded === "function" && !isKnowledgeBaseLoaded()) {
    if (!options.refreshOnly) {
      state.knowledgeReturnView = options.returnView || (state.currentView === "circle" ? "circle" : "knowledge");
    }
    state.activeKnowledgeDetail = { kind: "ref", key: refKey };
    if (typeof ensureKnowledgeLanguageLoaded === "function") {
      ensureKnowledgeLanguageLoaded(state?.settings?.language || "de", () => {
        if (state.activeKnowledgeDetail?.kind === "ref" && state.activeKnowledgeDetail.key === refKey) {
          openKnowledgeRef(refKey, options);
        }
      });
    }
    return;
  }
  // Querverweise wechseln die Seite ohne Ansichtswechsel – laufende Wellen-Animation & Rhythmus-Rad hier beenden
  stopWaveAnimation();
  if (typeof stopRhythmWheel === "function") stopRhythmWheel();

  if (!options.refreshOnly) {
    state.knowledgeReturnView = options.returnView || (state.currentView === "circle" ? "circle" : "knowledge");
  }
  state.activeKnowledgeDetail = { kind: "ref", key: refKey };
  if (!options.refreshOnly && refKey && typeof recordAchievementEvent === "function") {
    recordAchievementEvent({ type: "knowledge-seen", key: `ref:${refKey}` });
  }


  const renderer = KNOWLEDGE_REF_RENDERERS[refKey];
  if (typeof renderer === "function") {
    renderer(container);
  } else if (typeof getLocalizedInstrumentModule === "function" && getLocalizedInstrumentModule(refKey)) {
    renderKnowledgeRefInstrumentModule(container, refKey);
  }

  // „Jetzt im Gehör trainieren ▶“ (js/knowledge-bridge.js)
  if (typeof appendKnowledgeTrainEarCta === "function") {
    appendKnowledgeTrainEarCta(container, { kind: "ref", key: refKey });
  }

  if (!options.refreshOnly) {
    switchView("knowledge-detail");
  }
  // Erst jetzt ist die Detailansicht aktiv – vorher würde die Animation sofort abbrechen
  // bzw. von switchView() wieder gestoppt (das Wellenbild blieb leer)
  if (refKey === "physics") {
    initWaveVisualizer(2, 1);
  }
}

function openKnowledgeArticle(articleId, options = {}) {
  if (typeof isKnowledgeBaseLoaded === "function" && !isKnowledgeBaseLoaded()) {
    if (!options.refreshOnly) {
      state.knowledgeReturnView = options.returnView || "knowledge";
    }
    state.activeKnowledgeDetail = { kind: "article", id: articleId };
    if (typeof ensureKnowledgeLanguageLoaded === "function") {
      ensureKnowledgeLanguageLoaded(state?.settings?.language || "de", () => {
        if (state.activeKnowledgeDetail?.kind === "article" && state.activeKnowledgeDetail.id === articleId) {
          openKnowledgeArticle(articleId, options);
        }
      });
    }
    return;
  }
  const articles = getLocalizedKnowledgeArticles();
  const art = articles.find(a => a.id === articleId);
  const container = document.getElementById("knowledgeDetailContent");
  if (!art || !container) {
    if (options.refreshOnly && state.currentView === "knowledge-detail") {
      switchView("knowledge");
    }
    return;
  }

  if (!options.refreshOnly) {
    state.knowledgeReturnView = options.returnView || "knowledge";
  }
  state.activeKnowledgeDetail = { kind: "article", id: articleId };
  if (!options.refreshOnly && articleId && typeof recordAchievementEvent === "function") {
    recordAchievementEvent({ type: "knowledge-seen", key: `article:${articleId}` });
  }
  state.knowledgeTitle = art.tag;
  state.knowledgeSub = art.title;

  container.innerHTML = art.render();
  container.querySelectorAll("[data-tab-figure]").forEach(el => {
    el.innerHTML = buildTablatureExampleSVG(el.dataset.tabFigure);
  });
  setupPianoCompingExamples(container);
  bindKnowledgeAudioButtons(container);
  if (typeof appendKnowledgeTrainEarCta === "function") {
    appendKnowledgeTrainEarCta(container, { kind: "article", id: articleId });
  }
  if (!options.refreshOnly) {
    switchView("knowledge-detail");
  }
}

function openCircleOfFifthsView(returnView = "tools") {
  state.circleReturnView = returnView;
  switchView("circle");
}

function renderCircleOfFifthsView() {
  const container = document.getElementById("circleToolContent");
  if (!container || typeof renderCircleOfFifthsToolHTML !== "function") return;
  if (typeof isKnowledgeBaseLoaded === "function" && !isKnowledgeBaseLoaded()) {
    if (typeof requestKnowledgeLanguage === "function") requestKnowledgeLanguage(state?.settings?.language || "de");
    return;
  }
  const cof = state.circleOfFifthsState || { idx: 0, ringMode: "major", tab: "chords" };
  container.innerHTML = renderCircleOfFifthsToolHTML(cof.idx, cof.ringMode, cof.tab);
  bindKnowledgeAudioButtons(container);

  container.querySelectorAll("[data-cof-idx]").forEach(el => {
    const activateWedge = () => {
      const nextIdx = parseInt(el.dataset.cofIdx || "0", 10);
      const targetRing = el.dataset.cofTargetRing === "minor" ? "minor" : "major";
      state.circleOfFifthsState = { ...cof, idx: nextIdx, ringMode: targetRing };
      renderCircleOfFifthsView();
    };
    el.addEventListener("click", activateWedge);
    el.addEventListener("keydown", ev => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        activateWedge();
      }
    });
  });

  container.querySelectorAll("[data-cof-ring]").forEach(btn => {
    btn.addEventListener("click", () => {
      const targetRing = btn.dataset.cofRing === "minor" ? "minor" : "major";
      state.circleOfFifthsState = { ...cof, ringMode: targetRing };
      renderCircleOfFifthsView();
    });
  });

  container.querySelectorAll("[data-cof-step]").forEach(btn => {
    btn.addEventListener("click", () => {
      const delta = parseInt(btn.dataset.cofStep || "0", 10);
      const nextIdx = ((cof.idx + delta) % 12 + 12) % 12;
      state.circleOfFifthsState = { ...cof, idx: nextIdx };
      renderCircleOfFifthsView();
    });
  });

  container.querySelectorAll("[data-cof-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.circleOfFifthsState = { ...cof, tab: btn.dataset.cofTab || "chords" };
      renderCircleOfFifthsView();
    });
  });
}

/**
 * 3-spuriger Schwingungs-Visualizer:
 * Spur 1 (oben): Grundton mit exakt 2 vollen Wellenlängen + vertikalen Rasterlinien
 * Spur 2 (Mitte): Intervallton im direkten Maßstab (z. B. 4 Wellen bei Oktave 2:1, 3 Wellen bei Quinte 3:2)
 * Spur 3 (unten): Summenwelle im Ohr
 */
function initWaveVisualizer(num, den) {
  stopWaveAnimation();
  const canvas = document.getElementById("waveCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let phase = 0;

  // Wir zeigen in Spur 1 immer exakt 2 volle Wellen des Grundtons.
  // Dadurch sieht man sofort: Bei 2:1 sind es in Spur 2 genau 4 Wellen (2 pro Kästchen),
  // bei 3:2 sind es über die 2 Kästchen genau 3 Wellen!
  const baseWavesVisible = 2;
  const ratio = num / den;
  const topWavesVisible = baseWavesVisible * ratio;

  const padLeft = 10;
  const padRight = 10;
  const labelX = padLeft + 4;
  let labelWidth;

  // Lange Übersetzungen nur bei Platzmangel proportional verkleinern.
  function drawLabel(text, color, y) {
    ctx.font = "bold 11px 'Lauscher Sans', sans-serif";
    const width = ctx.measureText(text).width;
    if (width > labelWidth) ctx.font = `bold ${11 * labelWidth / width}px 'Lauscher Sans', sans-serif`;
    ctx.fillStyle = color;
    ctx.fillText(text, labelX, y - 20);
  }

  function draw() {
    // Nur zeichnen, solange die Physik-Seite mit diesem Canvas wirklich sichtbar ist
    if (state.currentView !== "knowledge-detail" || !canvas.isConnected) {
      stopWaveAnimation();
      return;
    }
    // CSS bestimmt die Fläche. Nur der Zeichenpuffer folgt der Pixeldichte.
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    labelWidth = w - labelX - padRight;
    if (labelWidth <= 0 || !h) {
      state.waveAnimFrame = null;
      return;
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(w * dpr);
    const height = Math.round(h * dpr);
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;
    ctx.setTransform(width / w, 0, 0, height / h, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const plotW = w - padLeft - padRight;

    const yTrack1 = 38;  // Grundton
    const yTrack2 = 100; // 2. Ton
    const yTrack3 = 162; // Überlagerung

    const palette = getActivePaletteMeta();

    // 1. Vertikale Perioden-Rasterlinien (Ende von Welle 1 in der Mitte, Ende von Welle 2 rechts)
    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = palette.grid;
    ctx.lineWidth = 1.2;
    [0, 0.5, 1].forEach(frac => {
      const x = padLeft + frac * plotW;
      ctx.beginPath();
      ctx.moveTo(x, 8);
      ctx.lineTo(x, h - 8);
      ctx.stroke();
    });
    ctx.restore();

    // Horizontale Nulllinien für alle 3 Spuren
    ctx.strokeStyle = palette.zeroLine;
    ctx.lineWidth = 1;
    [yTrack1, yTrack2, yTrack3].forEach(y => {
      ctx.beginPath();
      ctx.moveTo(padLeft, y);
      ctx.lineTo(w - padRight, y);
      ctx.stroke();
    });

    // Der Artikel benennt die beiden Spuren ausdrücklich als Grün und Orange.
    const dark = document.documentElement.dataset.appearance === "dark";
    const rootColor = dark ? "#8FD7B0" : "#2E6F4E";
    const intervalColor = dark ? "#FFC099" : "#9C4A1A";
    ctx.textAlign = "left";
    drawLabel(tr("1. Grundton (2 lange Wellen)", "1. Root note (2 wave cycles)"), rootColor, yTrack1);
    drawLabel(tf("2. Intervallton ({r}x so viele Wellen)", "2. Interval note ({r}x cycles)", {
      r: ratio.toFixed(2).replace(".00", "")
    }), intervalColor, yTrack2);
    drawLabel(tr("3. Zusammenklang im Ohr (Summenwelle)", "3. Combined waveform in your ear (sum)"), palette.track3Label, yTrack3);

    // Spur 1 zeichnen: Grundton (Grün)
    ctx.strokeStyle = rootColor;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let i = 0; i <= plotW; i++) {
      const x = padLeft + i;
      const t = (i / plotW) * Math.PI * 2 * baseWavesVisible;
      const y = yTrack1 - Math.sin(t - phase) * 16;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Spur 2 zeichnen: Intervallton (Orange)
    ctx.strokeStyle = intervalColor;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let i = 0; i <= plotW; i++) {
      const x = padLeft + i;
      const t = (i / plotW) * Math.PI * 2 * topWavesVisible;
      const y = yTrack2 - Math.sin(t - phase * ratio) * 16;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Spur 3 zeichnen: Überlagerung
    ctx.strokeStyle = palette.track3Label;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let i = 0; i <= plotW; i++) {
      const x = padLeft + i;
      const t1 = (i / plotW) * Math.PI * 2 * baseWavesVisible;
      const t2 = (i / plotW) * Math.PI * 2 * topWavesVisible;
      const sum = (Math.sin(t1 - phase) + Math.sin(t2 - phase * ratio)) * 0.5;
      const y = yTrack3 - sum * 20;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    if (state.wavePaused) {
      // Angehalten: Standbild stehen lassen, keine weiteren Frames anfordern (spart Akku)
      state.waveAnimFrame = null;
      return;
    }
    phase += 0.025;
    state.waveAnimFrame = requestAnimationFrame(draw);
  }

  // Auch das Standbild bei Größen- und Themewechsel einmal neu zeichnen.
  state.waveResume = () => {
    if (!state.waveAnimFrame) state.waveAnimFrame = requestAnimationFrame(draw);
  };

  if (typeof ResizeObserver === "function") {
    state.waveResizeObserver = new ResizeObserver(state.waveResume);
    state.waveResizeObserver.observe(canvas);
  }
  draw();
}

const PHYSICS_SPECTRUM_PROFILES = {
  sine:    [100, 0,  0,  0,  0,  0,  0,  0,  0,  0],
  piano:   [100, 58, 38, 28, 22, 14, 9,  6,  4,  2],
  guitar:  [86,  82, 68, 45, 36, 32, 24, 18, 12, 8],
  strings: [92,  72, 64, 54, 46, 40, 34, 28, 22, 18]
};

function initPhysicsSpectrumExplorer(rootEl) {
  if (!rootEl) return;
  const bars = Array.from(rootEl.querySelectorAll("[data-spec-bar]"));
  const captionEl = rootEl.querySelector("#freqSpecCaption");
  const btns = Array.from(rootEl.querySelectorAll("[data-spec-preset]"));
  if (!bars.length || !btns.length) return;

  const applyPreset = (btn) => {
    const key = btn.dataset.specPreset || "sine";
    const profile = PHYSICS_SPECTRUM_PROFILES[key] || PHYSICS_SPECTRUM_PROFILES.sine;
    btns.forEach(b => setToggleActive(b, b === btn));
    bars.forEach((bar, idx) => {
      const pct = Math.max(0, Math.min(100, profile[idx] ?? 0));
      bar.style.height = `${Math.max(3, pct)}%`;
      bar.classList.toggle("is-zero", pct === 0);
    });
    if (captionEl && btn.dataset.specDesc) {
      captionEl.innerHTML = btn.dataset.specDesc;
    }
  };

  btns.forEach(btn => {
    btn.addEventListener("click", () => applyPreset(btn));
  });
  const initialBtn = btns.find(b => b.classList.contains("active")) || btns[0];
  if (initialBtn) applyPreset(initialBtn);
}

/**
 * Hör-Knopf für ein Frequenzband in Artikeln: zeigt Frequenz und Kurznamen genau so,
 * wie sie im Produktions-Training heißen (je Sprache aus der prodFreqs-Tabelle).
 */
function renderKnowledgeEqChip(key) {
  const def = typeof getLocalizedProdFreq === "function" ? getLocalizedProdFreq(key) : null;
  if (!def) return "";
  return `<button type="button" class="btn-tool" data-play-eq-noise="${escapeHtml(String(def.freqHz))}">▶ ${escapeHtml(def.symbol)} · ${escapeHtml(def.short)}</button>`;
}

// Kurze Formmodelle in C-Dur. Jede Zeile füllt zwei 2/4-Takte.
// Pro Ton stehen Tonhöhe, Länge in Achteln und ggf. der Basston.
const FORM_PART_EIGHTH_MS = 300;
const FORM_PART_NOTES = {
  A: [["C4", 1, "C3"], ["E4", 1], ["G4", 2], ["E4", 2, "G2"], ["C4", 2]],
  B: [["D5", 2, "G2"], ["B4", 2], ["G4", 4, "G2"]],
  // Schließt das zweiteilige Stück auf der Tonika. Das andere B bleibt auf der Dominante offen.
  "B:end": [["E5", 2, "C3"], ["D5", 2, "G2"], ["C5", 4, "C3"]],
  C: [["A3", 1, "F2"], ["A3", 1], ["A3", 1], ["C4", 1], ["F4", 2, "F2"], ["D4", 2, "G2"]],
  D: [["E4", 1, "C3"], ["F4", 1], ["G4", 1], ["A4", 1], ["B4", 2, "G2"], ["C5", 2, "C3"]],
  "A′": [["C4", 2, "C3"], ["E4", 1], ["G4", 1], ["E4", 1, "G2"], ["C4", 3]],
  "A″": [["C4", 1, "C3"], ["D4", 1], ["E4", 1], ["G4", 1], ["E4", 1, "G2"], ["D4", 1], ["C4", 2]],
  // Sonatenform: Die Überleitungen beginnen gleich, der Seitensatz ist nur transponiert.
  "1": [["G4", 1, "C3"], ["G4", 1], ["C5", 2], ["B4", 1, "G2"], ["D5", 1], ["C5", 2, "C3"]],
  "→:G": [["E5", 1, "C3"], ["D5", 1], ["C5", 2], ["A4", 1, "D3"], ["F#4", 1], ["D4", 2]],
  "→:C": [["E5", 1, "C3"], ["D5", 1], ["C5", 2], ["D5", 1, "G2"], ["B4", 1], ["G4", 2]],
  "2:G": [["D5", 3, "G2"], ["B4", 1], ["A4", 2, "D3"], ["G4", 2, "G2"]],
  "2:C": [["G4", 3, "C3"], ["E4", 1], ["D4", 2, "G2"], ["C4", 2, "C3"]],
  "1′:Am": [["E4", 1, "A2"], ["E4", 1], ["A4", 2], ["G#4", 1, "E2"], ["B4", 1], ["A4", 2, "A2"]],
  "1′:Dm": [["A4", 1, "D3"], ["A4", 1], ["D5", 2], ["D5", 1, "G2"], ["D5", 1], ["B4", 2]]
};

function buildMusicalFormSteps(parts) {
  const steps = [];
  let ms = 0;
  for (const part of parts) {
    for (const [note, eighths, bass] of FORM_PART_NOTES[part]) {
      const length = eighths * FORM_PART_EIGHTH_MS;
      steps.push({ ms, notes: [note], dur: (length - 35) / 1000, bass });
      ms += length;
    }
  }
  return steps;
}

// Zwölftaktiger Blues in C. Jeder Takt hat zwei Schläge, die Achtel sind geshuffelt (2 : 1).
const BLUES_BAR_MS = 4 * FORM_PART_EIGHTH_MS;
const BLUES_CHORDS = { I: ["C3", "E3", "Bb3"], IV: ["F2", "Eb3", "A3"], V: ["G2", "F3", "B3"] };
// Tonhöhe, Beginn innerhalb der Zeile und Länge in ms. Zeile 1 und 2 sind gleich, Zeile 3 antwortet.
const BLUES_CALL = [["G4", 0, 400], ["Bb4", 400, 200], ["C5", 600, 600], ["Eb5", 1200, 400], ["C5", 1600, 200], ["Bb4", 1800, 600], ["G4", 2400, 1200]];
const BLUES_ANSWER = [["D5", 0, 400], ["C5", 400, 200], ["B4", 600, 600], ["C5", 1200, 400], ["A4", 1600, 200], ["F4", 1800, 600], ["Eb4", 2400, 200], ["E4", 2600, 400], ["G4", 3000, 600], ["C4", 3600, 1200]];

function buildBluesFormSteps() {
  const steps = [];
  BLUES_FORM_BARS.forEach((chord, i) => {
    const [bass, ...notes] = BLUES_CHORDS[chord];
    const ms = i * BLUES_BAR_MS;
    steps.push({ ms, notes, dur: 0.5, bass, velocity: 0.45, legato: false });
    steps.push({ ms: ms + BLUES_BAR_MS / 2, notes, dur: 0.25, velocity: 0.38, legato: false });
  });
  [BLUES_CALL, BLUES_CALL, BLUES_ANSWER].forEach((line, i) => {
    for (const [note, ms, length] of line) {
      steps.push({ ms: i * 4 * BLUES_BAR_MS + ms, notes: [note], dur: (length - 35) / 1000 });
    }
  });
  return steps.sort((a, b) => a.ms - b.ms);
}

// Eigene Hörskizzen, keine Ausschnitte der im Artikel empfohlenen Werke.
function buildMusicHistorySteps(period) {
  const steps = [];
  function add(ms, notes, lengthMs, velocity = 0.8) {
    steps.push({ ms, notes: notes.split(" "), dur: lengthMs / 1000, velocity, legato: false });
  }
  if (period === "medieval" || period === "renaissance") {
    // Dieselbe Linie erst frei, dann in zwei zeitversetzten Stimmen.
    const line = ["D", "E", "F", "E", "D", "C", "D"];
    if (period === "medieval") {
      const lengths = [720, 340, 580, 280, 390, 510, 1050];
      let ms = 0;
      line.forEach((note, i) => {
        add(ms, note + "5", lengths[i] - 25);
        ms += lengths[i];
      });
    } else {
      line.forEach((note, i) => {
        add(i * 480, note + "5", i === 6 ? 1400 : 465);
        add((i + 2) * 480, note + "4", i === 6 ? 920 : 465);
      });
    }
  } else if (period === "baroque") {
    // Sequenz über einer absteigenden Basslinie.
    ["A4 C5 B4 A4", "G4 B4 A4 G4", "F4 A4 G4 F4", "E4 G#4 F4 E4"].forEach((group, i) => {
      add(i * 920, ["A3", "G3", "F3", "E3"][i], 875);
      group.split(" ").forEach((note, j) => add(i * 920 + j * 230, note, 195));
    });
    add(3680, "A3 C4 E4 A4", 850);
  } else if (period === "classical") {
    // Zwei Phrasen mit Alberti-Bass, Halbschluss und Ganzschluss.
    ["C3 G3 E3 G3", "G2 D3 B2 D3", "C3 G3 E3 G3", "G2 D3 B2 D3"].forEach((group, i) => {
      group.split(" ").forEach((note, j) => add(i * 1200 + j * 300, note, 245, 0.52));
    });
    for (const ms of [0, 2400]) {
      add(ms, "E4", 285);
      add(ms + 300, "F4", 285);
      add(ms + 600, "G4", 540);
      add(ms + 1200, "D4", ms === 0 ? 880 : 550);
    }
    add(4200, "B3", 550);
    add(4800, "C3 E3 G3 C4", 950);
  } else if (period === "romantic") {
    // Chromatische Oberstimme über gebrochenen Akkorden, zum Schluss langsamer.
    const melody = ["C5", "B4", "A#4", "A4", "G#4", "A4"];
    const harmony = ["C3 G3 E4", "G2 D3 G3", "C3 E3 G3", "F2 C3 F3", "E2 B2 D3", "A2 E3 C4"];
    let ms = 0;
    melody.forEach((note, i) => {
      const beat = [880, 810, 790, 890, 1080, 1400][i];
      add(ms, note, beat - 15);
      harmony[i].split(" ").forEach((tone, j) => add(ms + j * beat / 3, tone, beat * (1 - j / 3), 0.5));
      ms += beat;
    });
  } else if (period === "modern") {
    // Acht gleich lange Pulse, durch Akzente in 3 + 3 + 2 gruppiert.
    for (let i = 0; i < 16; i++) {
      const accent = [0, 3, 6].includes(i % 8);
      add(i * 270, accent ? "D3 E4 F4 B4" : "E4 F4 B4", 155, accent ? 1 : 0.38);
    }
  } else if (period === "contemporary") {
    // Konstanter Puls, in jedem Durchlauf kommt ein Ton hinzu.
    const pattern = ["D4", "A4", "E4", "F4", "C5", "G4"];
    for (let size = 3; size <= pattern.length; size++) {
      pattern.slice(0, size).forEach((note, i) => add(((size - 3) * 6 + i) * 240, note, 205));
    }
  }
  return steps.sort((a, b) => a.ms - b.ms);
}

// Kurze Besetzungs- und Taktvergleiche mit den Klängen der Instrumentenkunde.
function buildMusicalGenreSteps(genre) {
  const steps = [];
  function add(ms, instrument, notes, lengthMs, gain = 0.76) {
    steps.push({ ms, instrument, notes: notes.split(" "), dur: lengthMs / 1000, gain });
  }
  function motif(ms, instrument, notes, gain) {
    notes.forEach((note, i) => add(ms + i * 400, instrument, note, i === 2 ? 750 : 365, gain));
  }
  if (genre === "sonata") {
    motif(0, "violin", ["C5", "E5", "G5"]);
    motif(1600, "piano", ["G4", "D4", "C4"]);
    add(3200, "violin", "E5", 980);
    add(3200, "piano", "C3 G3 C4", 980);
  } else if (genre === "quartet") {
    // Die vier Stimmen setzen einzeln ein und schließen gemeinsam.
    const parts = [
      ["cello", "C3", "G2", "C3"], ["viola", "E3", "D3", "E3"],
      ["violin", "G3", "B3", "C4"], ["violin", "C5", "D5", "E5"]
    ];
    parts.forEach(([instrument, first, second, last], i) => {
      add(i * 500, instrument, first, 2330 - i * 500, 0.59);
      add(2400, instrument, second, 730, 0.59);
      add(3200, instrument, last, 1100, 0.59);
    });
  } else if (genre === "symphony" || genre === "concerto") {
    // Derselbe Orchesterruf, einmal mit Blech-, einmal mit Klavierantwort.
    motif(0, "strings", ["C4", "E4", "G4"]);
    add(0, "brass", "C3 G3", 1480, 0.48);
    if (genre === "symphony") {
      motif(1600, "brass", ["G4", "F4", "D4"]);
      add(1600, "strings", "G2 D3 B3", 1480, 0.58);
    } else {
      ["G5", "F5", "E5", "D5", "B4", "G4", "D5", "B4"].forEach((note, i) => {
        add(1600 + i * 200, "piano", note, 185);
      });
    }
    add(3200, "strings", "C3 G3 E4", 1100, 0.62);
    add(3200, "brass", "C4 G4 C5", 1100, 0.56);
  } else if (genre === "march" || genre === "waltz") {
    const beats = genre === "march" ? 2 : 3;
    ["C4", "E4", "D4", "C4"].forEach((note, bar) => {
      const start = bar * beats * 420;
      add(start, "piano", note, beats * 420 - 90);
      add(start, "piano", bar === 2 ? "G2" : "C3", 330);
      for (let beat = 1; beat < beats; beat++) {
        add(start + beat * 420, "piano", bar === 2 ? "G3 B3" : "E3 G3", 220, 0.48);
      }
    });
  } else if (genre === "lied") {
    motif(0, "choir", ["E4", "F4", "G4"]);
    add(0, "piano", "C3 G3", 775, 0.47);
    add(800, "piano", "C3 E3", 775, 0.47);
    motif(1600, "piano", ["E4", "F4", "G4"]);
    add(3200, "choir", "C4", 1050);
    add(3200, "piano", "C3 E3 G3", 1050, 0.52);
  } else if (genre === "mass") {
    ["C3 G3 E4 C5", "F3 A3 F4 C5", "G3 B3 D4 B4", "C3 G3 E4 C5"].forEach((chord, i) => {
      add(i * 960, "choir", chord, i === 3 ? 1400 : 910);
    });
  }
  return steps.sort((a, b) => a.ms - b.ms);
}

// Große Terz im Song: dieselbe Flötenstimme solo, mit Klavier und zum Weitersingen.
function buildSongIntervalSteps(variant) {
  const melody = [
    ["E4", 0, 480], ["D4", 500, 230], ["C4", 750, 230], ["E4", 1000, 720],
    ["F4", 1750, 230], ["D4", 2000, 480], ["C4", 2500, 1050]
  ];
  const flute = ([note, ms, length]) => ({ instrument: "flute", notes: [note], ms, dur: length / 1000 });
  if (variant === "pair") return [flute(["C4", 0, 560]), flute(["E4", 600, 720])];
  if (variant === "prompt") return melody.slice(0, 3).map(flute);
  if (variant === "solo") return melody.map(flute);
  if (variant === "song") {
    const chords = [
      { ms: 0, notes: ["C3", "G3", "E4"], dur: 0.92 },
      { ms: 1000, notes: ["A2", "E3", "C4"], dur: 0.92 },
      { ms: 2000, notes: ["G2", "F3", "B3"], dur: 0.45 },
      { ms: 2500, notes: ["C3", "E3", "G3"], dur: 1.1 }
    ];
    return melody.map(flute).concat(chords.map(chord => ({ ...chord, instrument: "piano", gain: 0.38 })))
      .sort((a, b) => a.ms - b.ms);
  }
  if (variant !== "a" && variant !== "b") return [];
  // Im Hörtest ändert sich nur der dritte Ton.
  const target = variant === "a" ? "Ab4" : "A4";
  return [["G4", 0, 400], ["F4", 420, 400], [target, 840, 610],
    ["G4", 1470, 190], ["F4", 1680, 800]].map(flute);
}

// Die beiden D-Schlüsse unterscheiden sich nur in der Terz des Klaviers.
function buildFindingKeySteps(variant) {
  const second = variant.startsWith("second-");
  const chords = second
    ? [["A2", "E3", "C4"], ["D3", "A3", "F4"], ["E3", "D4", "G#4"]]
    : [["D3", "A3", "F#4"], ["G2", "D3", "B3"], ["A2", "G3", "C#4"]];
  const melody = second ? ["E5", "C5", "A4", "F4", "G#4"] : ["A4", "F#4", "G4", "B4", "E4"];
  const steps = chords.map((notes, i) => ({
    instrument: "piano", ms: i * 1000, notes, dur: 0.96, gain: 0.55
  }));
  melody.forEach((note, i) => steps.push({
    instrument: "flute", ms: i * 500, notes: [note], dur: i === 4 ? 0.9 : 0.46, gain: 0.65
  }));
  if (!variant.endsWith("-open")) {
    const notes = second ? ["A2", "E3", "C4"] : ["D3", "A3", variant === "first-major" ? "F#4" : "F4"];
    steps.push({ instrument: "piano", ms: 3000, notes, dur: 1.5, gain: 0.55 },
      { instrument: "flute", ms: 3000, notes: [second ? "A4" : "D4"], dur: 1.3, gain: 0.65 });
  }
  return steps.sort((a, b) => a.ms - b.ms);
}

// Hörbeispiele für den Kodály-Artikel: Ruf So–Mi, Pentatonik, Dur-Tonleiter und relatives Motiv.
function buildKodalyDemoSteps(variant) {
  if (variant === "somi") {
    return [
      { ms: 0, notes: ["G4"], dur: 0.56 },
      { ms: 580, notes: ["E4"], dur: 0.9 }
    ];
  }
  if (variant === "solasomi") {
    return [
      { ms: 0, notes: ["G4"], dur: 0.44 },
      { ms: 460, notes: ["A4"], dur: 0.44 },
      { ms: 920, notes: ["G4"], dur: 0.44 },
      { ms: 1380, notes: ["E4"], dur: 0.9 }
    ];
  }
  if (variant === "pentatonic") {
    const notes = ["C4", "D4", "E4", "G4", "A4", "C5"];
    return notes.map((note, i) => ({
      ms: i * 440,
      notes: [note],
      dur: i === notes.length - 1 ? 0.95 : 0.42,
      bass: (i === 0 || i === notes.length - 1) ? "C3" : null
    }));
  }
  if (variant === "major") {
    const notes = ["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5"];
    return notes.map((note, i) => ({
      ms: i * 380,
      notes: [note],
      dur: i === notes.length - 1 ? 0.95 : 0.36,
      bass: (i === 0 || i === notes.length - 1) ? "C3" : null
    }));
  }
  if (variant === "rel-c" || variant === "rel-f") {
    const isF = variant === "rel-f";
    const chord = isF ? ["F3", "A3", "C4"] : ["C3", "E3", "G3"];
    const bass = isF ? "F2" : "C3";
    const motif = isF
      ? ["F4", "A4", "C5", "D5", "C5", "A4", "F4"]
      : ["C4", "E4", "G4", "A4", "G4", "E4", "C4"];
    const steps = [{ ms: 0, notes: chord, dur: 0.85, bass, mode: "cadence" }];
    motif.forEach((note, i) => {
      steps.push({
        ms: 1050 + i * 380,
        notes: [note],
        dur: i === motif.length - 1 ? 0.95 : 0.36
      });
    });
    return steps;
  }
  return [];
}

// Vier Einsen pro Hörversuch. Der Einstieg verschiebt nur den Ausschnitt, nicht den Takt.
function buildDownbeatDemo(secondGroove, counted) {
  const beatMs = 600;
  const offset = secondGroove ? 2 : 1;
  const beats = 4 * 4 - offset + 1;
  const drums = [];
  const piano = [];
  for (let i = 0; i < beats; i++) {
    const ms = i * beatMs;
    const beat = (i + offset) % 4 + 1;
    drums.push([ms, "hat", 0.46]);
    if (beat === 1) {
      piano.push({ ms, instrument: "piano", notes: ["C3", "G3", "E4"], dur: 0.55, gain: 0.85 });
      if (!secondGroove) drums.push([ms, "kick", 0.88]);
      if (counted) drums.push([ms, "wood_accent", 0.95]);
    } else if (beat === 3) {
      drums.push([ms, "kick", 0.8], [ms + beatMs / 2, "kick", 0.62]);
    } else {
      drums.push([ms, "snare", 0.77]);
    }
  }
  return { drums, piano, beatMs, offset, durationMs: beats * beatMs };
}

// Drei Oktavlagen im festen Frequenzfenster. Am Rand ist die ausgetauschte Stimme stumm.
function buildShepardDemo(kind) {
  const layer = ["low", "middle", "high"].indexOf(kind);
  const rounds = kind === "up" || kind === "down" ? 3 : 1;
  const steps = kind === "ends" ? [0, 12] : Array.from({ length: 12 * rounds + 1 }, (_, i) => i);
  const stepMs = kind === "ends" ? 850 : rounds === 3 ? 290 : 400;
  const frames = steps.map(i => {
    const position = i === rounds * 12 ? 12 : i % 12;
    const semitone = (kind === "down" ? 12 - position : position) - 6;
    return [-12, 0, 12].map(offset => {
      const distance = semitone + offset;
      const weight = (1 + Math.cos(Math.PI * distance / 18)) / 2;
      return { hz: 440 * 2 ** (distance / 12), weight };
    }).filter((_, index) => layer < 0 || index === layer);
  });
  return { frames, stepMs };
}

function followKnowledgeDemo(btn, currentId, baseAt, durationMs, partMs = 8 * FORM_PART_EIGHTH_MS, loopOffset = null) {
  const chips = btn.querySelectorAll(".form-part");
  const disclosure = btn.closest("details");
  const action = btn.querySelector(".demo-action");
  action.textContent = tr("Stopp", "Stop");
  btn.classList.add("is-playing");
  let last = -1;
  function update() {
    if (!btn.isConnected) return;
    if (disclosure && !disclosure.open && currentId === audioEngine.playbackId) audioEngine.stopPlayback();
    const elapsedMs = (getAudibleAudioClockSec() - baseAt) * 1000;
    const part = Math.floor(elapsedMs / partMs);
    const index = loopOffset !== null && chips.length && part >= 0
      ? (part + loopOffset) % chips.length : part;
    if (currentId !== audioEngine.playbackId || elapsedMs >= durationMs) {
      chips[last]?.classList.remove("is-current");
      btn.classList.remove("is-playing");
      action.textContent = tr("Abspielen", "Play");
      return;
    }
    if (chips.length && index !== last) {
      chips[last]?.classList.remove("is-current");
      chips[index]?.classList.add("is-current");
      last = index;
    }
    requestAnimationFrame(update);
  }
  update();
}

/** Verbindet alle interaktiven Audio-Buttons im Wissens-Bereich. */
function bindKnowledgeNavAndToolButtons(rootEl) {
  // Der ursprüngliche Zeichenraum hält Breite und Grundlinie in allen Übersetzungen.
  rootEl.querySelectorAll("button.btn-tool").forEach(btn => {
    if (!btn.getAttributeNames().some(name => name.startsWith("data-play-"))) return;
    const text = btn.firstChild;
    if (text?.nodeType !== Node.TEXT_NODE || !/^\s*▶/.test(text.data)) return;
    const glyph = text.splitText(text.data.indexOf("▶"));
    glyph.splitText(1);
    const icon = document.createElement("span");
    icon.className = "hear-icon";
    icon.setAttribute("aria-hidden", "true");
    glyph.replaceWith(icon);
    icon.innerHTML = getLauscherIconSVG("play", { size: "1.25em" });
    icon.prepend(glyph);
  });

  rootEl.querySelectorAll("[data-open-warmup]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (typeof openWarmupView === "function") {
        openWarmupView("full-5min", { returnView: "knowledge-detail" });
      }
    });
  });

  rootEl.querySelectorAll("[data-open-nashville-tool]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (typeof openNashvilleView === "function") {
        openNashvilleView("knowledge-detail");
      }
    });
  });

  rootEl.querySelectorAll("[data-open-capo-tool]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (typeof openCapoView === "function") {
        openCapoView("knowledge-detail");
      }
    });
  });

  rootEl.querySelectorAll("[data-open-tuner]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (typeof openTunerView === "function") openTunerView("knowledge-detail");
    });
  });

  // Querverweis aus einem Artikel auf einen anderen Artikel
  rootEl.querySelectorAll("[data-open-article-link]").forEach(btn => {
    btn.addEventListener("click", () => {
      const articleId = btn.dataset.openArticleLink;
      if (!articleId) return;
      const detailEl = document.getElementById("viewKnowledgeDetail");
      if (detailEl && typeof detailEl.scrollTop === "number") detailEl.scrollTop = 0;
      openKnowledgeArticle(articleId);
    });
  });

  rootEl.querySelectorAll("[data-jump-ref]").forEach(btn => {
    btn.addEventListener("click", () => {
      const refKey = btn.dataset.jumpRef;
      if (!refKey) return;
      const detailEl = document.getElementById("viewKnowledgeDetail");
      if (detailEl && typeof detailEl.scrollTop === "number") detailEl.scrollTop = 0;
      openKnowledgeRef(refKey);
    });
  });

  rootEl.querySelectorAll("[data-open-tool]").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.openTool;
      if (!target) return;
      if (typeof audioEngine !== "undefined") audioEngine.stopPlayback();
      if (typeof switchView === "function") switchView(target);
    });
  });
}

function bindKnowledgeProductionAudioButtons(rootEl) {
  // Rosa Rauschen erst neutral, dann mit EQ-Anhebung im Band (wie im Produktions-Training)
  rootEl.querySelectorAll("[data-play-eq-noise]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const freqHz = Number(btn.dataset.playEqNoise);
      if (!Number.isFinite(freqHz) || freqHz <= 0) return;
      audioEngine.playProductionNoiseEQ({
        mode: "ab-switch",
        freqHz,
        q: 1.6,
        gainDb: 10,
        flatDurationSec: 1.2,
        boostDurationSec: 2.0
      });
    });
  });

  // Reiner Sinus-Referenzton für ein Frequenzband im Wissensmodul Produktion
  rootEl.querySelectorAll("[data-play-prod-tone]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const freqHz = Number(btn.dataset.playProdTone);
      if (!Number.isFinite(freqHz) || freqHz <= 0) return;
      audioEngine.playProductionTone(freqHz, 1.3);
    });
  });

  // EQ-Filter-Demos im Rosa Rauschen (Low-Cut, High-Cut, Breiter/Schmaler Q, Cut vs. Boost)
  rootEl.querySelectorAll("[data-play-prod-filter]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const kind = btn.dataset.playProdFilter;
      if (kind === "lowcut") {
        audioEngine.playProductionNoiseEQ({ mode: "ab-switch", filterType: "highpass", freqHz: 380, flatDurationSec: 1.15, boostDurationSec: 1.95 });
      } else if (kind === "highcut") {
        audioEngine.playProductionNoiseEQ({ mode: "ab-switch", filterType: "lowpass", freqHz: 1150, flatDurationSec: 1.15, boostDurationSec: 1.95 });
      } else if (kind === "wide-q") {
        audioEngine.playProductionNoiseEQ({ mode: "ab-switch", filterType: "peaking", freqHz: 1000, q: 0.75, gainDb: 9.5, flatDurationSec: 1.0, boostDurationSec: 1.85 });
      } else if (kind === "narrow-q") {
        audioEngine.playProductionNoiseEQ({ mode: "ab-switch", filterType: "peaking", freqHz: 1000, q: 4.6, gainDb: 10.5, flatDurationSec: 1.0, boostDurationSec: 1.85 });
      } else if (kind === "cut-mid") {
        audioEngine.playProductionNoiseEQ({ mode: "ab-switch", filterType: "peaking", freqHz: 500, q: 1.5, gainDb: -11, flatDurationSec: 1.05, boostDurationSec: 1.95 });
      }
    });
  });

  // Intonations-Hörbeispiele im Wissensmodul Intonation (exakte Frequenzen ohne Chorus)
  rootEl.querySelectorAll("[data-play-intonation-demo]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const kind = btn.dataset.playIntonationDemo;
      const currentId = audioEngine.playbackId;
      // Bezugs-Grundton C3 nach aktuellem Kammerton (Standard A4 = 440 Hz → C3 ≈ 130,81 Hz)
      const a4 = typeof getIntonationA4Hz === "function" ? getIntonationA4Hz() : 440;
      const root = a4 * Math.pow(2, (48 - 69) / 12);
      const oct = root * 2;
      const fifth = root * 1.5;
      const drone = [root, fifth, oct];
      const shift = (hz, cents) => hz * Math.pow(2, cents / 1200);

      if (kind === "flat-25") {
        audioEngine.playIntonationCue({ refFreqs: drone, targetHz: shift(oct, -25), refDurSec: 2.7, targetDelaySec: 0.45, targetDurSec: 2.0 });
      } else if (kind === "clean-unison") {
        audioEngine.playIntonationCue({ refFreqs: drone, targetHz: oct, refDurSec: 2.7, targetDelaySec: 0.45, targetDurSec: 2.0 });
      } else if (kind === "sharp-25") {
        audioEngine.playIntonationCue({ refFreqs: drone, targetHz: shift(oct, 25), refDurSec: 2.7, targetDelaySec: 0.45, targetDurSec: 2.0 });
      } else if (kind === "beat-30") {
        audioEngine.playIntonationCue({ refFreqs: drone, targetHz: shift(oct * 1.5, 30), refDurSec: 2.8, targetDelaySec: 0.35, targetDurSec: 2.2 });
      } else if (kind === "beat-10") {
        audioEngine.playIntonationCue({ refFreqs: drone, targetHz: shift(oct * 1.5, 10), refDurSec: 3.1, targetDelaySec: 0.35, targetDurSec: 2.5 });
      } else if (kind === "beat-0") {
        audioEngine.playIntonationCue({ refFreqs: drone, targetHz: oct * 1.5, refDurSec: 2.8, targetDelaySec: 0.35, targetDurSec: 2.2 });
      } else if (kind === "m3-et") {
        audioEngine.playIntonationCue({ refFreqs: [root, oct], targetHz: oct * Math.pow(2, 4 / 12), refDurSec: 2.8, targetDelaySec: 0.35, targetDurSec: 2.2 });
      } else if (kind === "m3-just") {
        audioEngine.playIntonationCue({ refFreqs: [root, oct], targetHz: oct * (5 / 4), refDurSec: 2.8, targetDelaySec: 0.35, targetDurSec: 2.2 });
      } else if (kind === "chord-compare") {
        // Erst gleichstufiger Dur-Akkord (Terz +13,7 ct), dann rein gestimmter Dur-Akkord (5:4)
        const etChord = [root, root * Math.pow(2, 7 / 12), oct, oct * Math.pow(2, 4 / 12)];
        const justChord = [root, fifth, oct, oct * (5 / 4)];
        audioEngine.playIntonationCue({ refFreqs: etChord, refDurSec: 1.9 });
        audioEngine.registerTimer(() => {
          if (audioEngine.playbackId !== currentId) return;
          audioEngine.playIntonationCue({ refFreqs: justChord, refDurSec: 2.3 });
        }, 2150);
      } else if (kind === "chord-sharp") {
        audioEngine.playIntonationCue({ refFreqs: drone, targetHz: shift(oct * (5 / 4), 18), refDurSec: 2.8, targetDelaySec: 0.4, targetDurSec: 2.1 });
      } else if (kind === "chord-just") {
        audioEngine.playIntonationCue({ refFreqs: drone, targetHz: oct * (5 / 4), refDurSec: 2.8, targetDelaySec: 0.4, targetDurSec: 2.1 });
      } else if (kind === "minor-chord-just") {
        audioEngine.playIntonationCue({ refFreqs: drone, targetHz: oct * (6 / 5), refDurSec: 2.8, targetDelaySec: 0.4, targetDurSec: 2.1 });
      }
    });
  });

  // Stereo-, Panorama- und Tiefenstaffelungs-Demos im Wissensmodul Produktion
  rootEl.querySelectorAll("[data-play-prod-demo]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const kind = btn.dataset.playProdDemo;
      if (typeof audioEngine.playSoundstageMix !== "function") return;

      const buildBandMix = (guitarPan, pianoPan) => ({
        bpm: 104,
        durationSec: 3.4,
        tracks: [
          {
            id: "kick", stem: "percussion", pan: 0, gain: 0.82, reverbSend: 0.02,
            events: [
              { beat: 0, durBeats: 0.5, percKind: "kick", vel: 0.9 },
              { beat: 1, durBeats: 0.4, percKind: "hat", vel: 0.45 },
              { beat: 2, durBeats: 0.5, percKind: "snare", vel: 0.8 },
              { beat: 3, durBeats: 0.4, percKind: "hat", vel: 0.45 },
              { beat: 4, durBeats: 0.5, percKind: "kick", vel: 0.9 },
              { beat: 5, durBeats: 0.4, percKind: "hat", vel: 0.45 },
              { beat: 6, durBeats: 0.5, percKind: "snare", vel: 0.82 }
            ]
          },
          {
            id: "bass", stem: "bass", pan: 0, gain: 0.88, reverbSend: 0.03,
            events: [
              { beat: 0, durBeats: 1.9, notes: ["C2"], vel: 0.86 },
              { beat: 2, durBeats: 1.9, notes: ["G2"], vel: 0.84 },
              { beat: 4, durBeats: 1.9, notes: ["A2"], vel: 0.86 },
              { beat: 6, durBeats: 1.6, notes: ["F2"], vel: 0.86 }
            ]
          },
          {
            id: "guitar", stem: "guitar", pan: guitarPan, gain: 0.86, reverbSend: 0.14,
            events: [
              { beat: 0, durBeats: 1.8, notes: ["C4", "E4", "G4"], bassNote: "C3", guitarVoicing: true, vel: 0.78 },
              { beat: 2, durBeats: 1.8, notes: ["G3", "B3", "D4"], bassNote: "G2", guitarVoicing: true, vel: 0.76 },
              { beat: 4, durBeats: 1.8, notes: ["A3", "C4", "E4"], bassNote: "A2", guitarVoicing: true, vel: 0.78 },
              { beat: 6, durBeats: 1.6, notes: ["F3", "A3", "C4"], bassNote: "F2", guitarVoicing: true, vel: 0.78 }
            ]
          },
          {
            id: "piano", stem: "piano", pan: pianoPan, gain: 0.82, reverbSend: 0.16,
            events: [
              { beat: 0.5, durBeats: 0.8, notes: ["E5"], vel: 0.78 },
              { beat: 1.5, durBeats: 0.8, notes: ["G5"], vel: 0.8 },
              { beat: 2.5, durBeats: 1.2, notes: ["D5"], vel: 0.76 },
              { beat: 4.5, durBeats: 0.8, notes: ["E5"], vel: 0.8 },
              { beat: 5.5, durBeats: 0.8, notes: ["C5"], vel: 0.78 },
              { beat: 6.5, durBeats: 1.1, notes: ["A4"], vel: 0.76 }
            ]
          }
        ]
      });

      if (kind === "mono-mix") {
        audioEngine.playSoundstageMix(buildBandMix(0, 0));
      } else if (kind === "stereo-mix") {
        audioEngine.playSoundstageMix(buildBandMix(-0.78, 0.76));
      } else if (kind === "pan-sweep") {
        audioEngine.playSoundstageMix({
          bpm: 100,
          durationSec: 2.8,
          tracks: [
            { id: "pL", stem: "piano", pan: -0.9, gain: 0.92, reverbSend: 0.1, events: [{ beat: 0, durBeats: 1.15, notes: ["C4", "E4", "G4"], vel: 0.84 }] },
            { id: "pC", stem: "piano", pan: 0,    gain: 0.92, reverbSend: 0.1, events: [{ beat: 1.4, durBeats: 1.15, notes: ["C4", "E4", "G4"], vel: 0.84 }] },
            { id: "pR", stem: "piano", pan: 0.9,  gain: 0.92, reverbSend: 0.1, events: [{ beat: 2.8, durBeats: 1.35, notes: ["C4", "E4", "G4"], vel: 0.84 }] }
          ]
        });
      } else if (kind === "depth-dry") {
        audioEngine.playSoundstageMix({
          bpm: 96,
          durationSec: 2.6,
          tracks: [
            {
              id: "dryLead", stem: "piano", pan: 0, gain: 1.05, reverbSend: 0,
              events: [
                { beat: 0, durBeats: 0.65, notes: ["C4", "E4", "G4"], vel: 0.9 },
                { beat: 1.0, durBeats: 0.65, notes: ["D4", "G4", "B4"], vel: 0.9 },
                { beat: 2.0, durBeats: 1.1, notes: ["E4", "G4", "C5"], vel: 0.92 }
              ]
            }
          ]
        });
      } else if (kind === "depth-wet") {
        audioEngine.playSoundstageMix({
          bpm: 96,
          durationSec: 3.1,
          tracks: [
            {
              id: "wetLead", stem: "piano", pan: 0, gain: 0.52, reverbSend: 0.85,
              events: [
                { beat: 0, durBeats: 0.75, notes: ["C4", "E4", "G4"], vel: 0.65 },
                { beat: 1.0, durBeats: 0.75, notes: ["D4", "G4", "B4"], vel: 0.65 },
                { beat: 2.0, durBeats: 1.25, notes: ["E4", "G4", "C5"], vel: 0.68 }
              ]
            }
          ]
        });
      }
    });
  });
}

function bindKnowledgeTabAndMelodyButtons(rootEl) {
  // Tab-Beispiele: Die Markierung folgt dem Ton, ein zweiter Tipp hält an
  rootEl.querySelectorAll("[data-play-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      if (btn.classList.contains("is-playing")) {
        audioEngine.stopPlayback();
        return;
      }
      // „signs.hammer“ meint TABLATURE_EXAMPLES.signs.hammer
      const example = btn.dataset.playTab.split(".").reduce((group, key) => group[key], TABLATURE_EXAMPLES);
      const [from, to] = (btn.dataset.tabRange || `0-${example.beats.length}`).split("-").map(Number);
      const figure = btn.closest(".tab-example");
      const action = btn.querySelector(".demo-action");
      const label = action.textContent;
      playTab(example.beats.slice(from, to), {
        ...example,
        onBeat: index => {
          figure.querySelector(".tab-beat.is-playing")?.classList.remove("is-playing");
          if (index >= 0) figure.querySelector(`[data-tab-beat="${from + index}"]`)?.classList.add("is-playing");
        },
        onEnd: () => {
          btn.classList.remove("is-playing");
          action.textContent = label;
        }
      });
      // Breite halten, damit die Nachbarknöpfe nicht springen
      btn.style.minWidth = `${btn.offsetWidth}px`;
      btn.classList.add("is-playing");
      action.textContent = tr("Stopp", "Stop");
    });
  });

  // Melodie- und Phrasierungsbeispiele sowie die Hörminiaturen der Wissensartikel
  rootEl.querySelectorAll(".shepard-levels").forEach(row => {
    const kind = row.closest("button").dataset.playMelodyDemo.slice("shepard-".length);
    const { frames } = buildShepardDemo(kind);
    row.replaceChildren(...frames.map(([tone]) => {
      const bar = document.createElement("span");
      bar.className = "form-part";
      bar.style.setProperty("--level", Math.round(tone.weight * 100) + "%");
      return bar;
    }));
  });
  rootEl.querySelectorAll(".hearing-the-band, .shepard").forEach(article => {
    article.addEventListener("keydown", event => {
      if (event.repeat && event.key === "Enter") event.preventDefault();
    });
  });
  rootEl.querySelectorAll("[data-play-melody-demo]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const kind = btn.dataset.playMelodyDemo;
      if (btn.classList.contains("is-playing")) return;
      const currentId = audioEngine.playbackId;
      const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);

      const playSteps = (steps) => {
        steps.forEach((s, idx) => {
          audioEngine.registerTimer(() => {
            if (audioEngine.playbackId !== currentId) return;
            const atTime = baseAt + s.ms / 1000;
            if (s.instrument) {
              audioEngine.playInstrumentSample(s.instrument, s.notes, s.dur, 0, s.gain, { atTime, phrase: sequencePhrasing("example", idx, steps.length) });
              return;
            }
            audioEngine.playStep(s.notes, s.dur, s.bass || null, s.mode || "interval", {
              phrase: sequencePhrasing("example", idx, steps.length),
              atTime,
              velocity: s.velocity,
              legato: s.legato ?? (s.mode === "cadence" ? "chord" : "melody")
            });
          }, Math.max(0, s.ms - 85));
        });
      };

      const articleDemo = /^(form|history|genre)-(.+)$/.exec(kind);
      if (articleDemo) {
        const [, topic, key] = articleDemo;
        let steps;
        if (topic === "genre") steps = buildMusicalGenreSteps(key);
        else if (topic === "history") steps = buildMusicHistorySteps(key);
        else if (key === "blues") steps = buildBluesFormSteps();
        else steps = buildMusicalFormSteps(MUSICAL_FORM_EXAMPLES[key] || SONATA_FORM_EXAMPLES[key]);
        playSteps(steps);
        followKnowledgeDemo(btn, currentId, baseAt, Math.max(...steps.map(s => s.ms + s.dur * 1000)), key === "blues" ? BLUES_BAR_MS : undefined);
      } else if (kind.startsWith("shepard-")) {
        const { frames, stepMs } = buildShepardDemo(kind.slice("shepard-".length));
        frames.forEach((frame, i) => {
          audioEngine.registerTimer(() => {
            if (audioEngine.playbackId !== currentId) return;
            const atTime = baseAt + i * stepMs / 1000;
            for (const { hz, weight } of frame) {
              if (weight > 0) audioEngine.playFrequencies([hz], Math.min(0.55, stepMs / 1000 - 0.04), "sine", 0.18 * weight, atTime);
            }
          }, Math.max(0, i * stepMs - 90));
        });
        followKnowledgeDemo(btn, currentId, baseAt, frames.length * stepMs, stepMs);
      } else if (kind.startsWith("band-")) {
        const solo = kind.slice("band-".length);
        const band = buildSoundstageArrangement("chamber-pop");
        // Zwei Takte voranstellen. Dieselben Busse und Pegel bleiben im ganzen Beispiel erhalten.
        const beats = 8;
        if (solo !== "mix") {
          for (const track of band.tracks) {
            const repeat = track.events.map(event => ({ ...event, beat: event.beat + beats }));
            track.events = track.id === solo ? track.events.concat(repeat) : repeat;
          }
          band.durationSec += beats * 60 / band.bpm;
        }
        const duration = audioEngine.playSoundstageMix(band);
        if (duration) followKnowledgeDemo(btn, currentId, baseAt, duration, beats * 60000 / band.bpm);
      } else if (kind.startsWith("finding-key-")) {
        playSteps(buildFindingKeySteps(kind.slice("finding-key-".length)));
      } else if (kind.startsWith("kodaly-")) {
        playSteps(buildKodalyDemoSteps(kind.slice("kodaly-".length)));
      } else if (kind === "downbeat-a" || kind === "downbeat-b") {
        const demo = buildDownbeatDemo(kind === "downbeat-b", btn.hasAttribute("data-counted"));
        audioEngine.playRhythmSequence(demo.drums, baseAt);
        playSteps(demo.piano);
        followKnowledgeDemo(btn, currentId, baseAt, demo.durationMs, demo.beatMs, demo.offset);
      } else if (kind.startsWith("song-interval-")) {
        playSteps(buildSongIntervalSteps(kind.slice("song-interval-".length)));
      } else if (kind === "stepwise") {
        // Bogen-Kontur: Stufenweise + gezielter Quartsprung (E->A) + ruhiger Ausgleich abwärts
        playSteps([
          { ms: 0,    notes: ["C4"], dur: 0.38, bass: "C3" },
          { ms: 340,  notes: ["D4"], dur: 0.38 },
          { ms: 680,  notes: ["E4"], dur: 0.42 },
          { ms: 1060, notes: ["A4"], dur: 0.62, bass: "F2" },
          { ms: 1640, notes: ["G4"], dur: 0.38, bass: "C3" },
          { ms: 1980, notes: ["F4"], dur: 0.38 },
          { ms: 2320, notes: ["E4"], dur: 0.38 },
          { ms: 2660, notes: ["D4"], dur: 0.42, bass: "G2" },
          { ms: 3060, notes: ["C4"], dur: 1.05, bass: "C3" }
        ]);
      } else if (kind === "jumpy") {
        // Kontrast: Nur unruhige, weite Sprünge ohne stufenweisen Ausgleich
        playSteps([
          { ms: 0,    notes: ["C4"], dur: 0.36, bass: "C3" },
          { ms: 350,  notes: ["B4"], dur: 0.36 },
          { ms: 700,  notes: ["D4"], dur: 0.36 },
          { ms: 1050, notes: ["A4"], dur: 0.36 },
          { ms: 1400, notes: ["F4"], dur: 0.36 },
          { ms: 1750, notes: ["C5"], dur: 0.36 },
          { ms: 2100, notes: ["E4"], dur: 0.36 },
          { ms: 2450, notes: ["B4"], dur: 0.85 }
        ]);
      } else if (kind === "sequence") {
        // Motiv-Sequenz: 3-Ton-Figur klettert stufenweise aufwärts
        playSteps([
          { ms: 0,    notes: ["C4"], dur: 0.28, bass: "C3" },
          { ms: 260,  notes: ["D4"], dur: 0.28 },
          { ms: 520,  notes: ["E4"], dur: 0.56 },
          { ms: 1120, notes: ["D4"], dur: 0.28, bass: "D3" },
          { ms: 1380, notes: ["E4"], dur: 0.28 },
          { ms: 1640, notes: ["F4"], dur: 0.56 },
          { ms: 2240, notes: ["E4"], dur: 0.28, bass: "E3" },
          { ms: 2500, notes: ["F4"], dur: 0.28 },
          { ms: 2760, notes: ["G4"], dur: 0.62, bass: "G2" },
          { ms: 3420, notes: ["C5"], dur: 1.05, bass: "C3" }
        ]);
      } else if (kind === "motif-var") {
        // Gleiche Töne (C–E–G–E), erst gerade, dann rhythmisch variiert
        playSteps([
          { ms: 0,    notes: ["C4"], dur: 0.42, bass: "C3" },
          { ms: 420,  notes: ["E4"], dur: 0.42 },
          { ms: 840,  notes: ["G4"], dur: 0.42 },
          { ms: 1260, notes: ["E4"], dur: 0.55 },
          // Variation: punktiert & synkopiert
          { ms: 2050, notes: ["C4"], dur: 0.62, bass: "C3" },
          { ms: 2650, notes: ["E4"], dur: 0.24 },
          { ms: 2880, notes: ["G4"], dur: 0.48, bass: "G2" },
          { ms: 3350, notes: ["E4"], dur: 0.34 },
          { ms: 3680, notes: ["C4"], dur: 0.95, bass: "C3" }
        ]);
      } else if (kind === "question") {
        // Offene Frage (Halbschluss auf Dominante G / Ton D)
        playSteps([
          { ms: 0,    notes: ["C4", "E4", "G4"], dur: 0.8, bass: "C3", mode: "cadence" },
          { ms: 0,    notes: ["E5"], dur: 0.38 },
          { ms: 380,  notes: ["F5"], dur: 0.38 },
          { ms: 760,  notes: ["G5"], dur: 0.55, bass: "C3" },
          { ms: 1320, notes: ["F5"], dur: 0.38 },
          { ms: 1700, notes: ["E5"], dur: 0.38 },
          { ms: 2080, notes: ["G3", "B3", "D4"], dur: 1.2, bass: "G2", mode: "cadence" },
          { ms: 2080, notes: ["D5"], dur: 1.15 }
        ]);
      } else if (kind === "answer") {
        // Geschlossene Antwort (Ganzschluss auf Tonika C)
        playSteps([
          { ms: 0,    notes: ["C4", "E4", "G4"], dur: 0.8, bass: "C3", mode: "cadence" },
          { ms: 0,    notes: ["E5"], dur: 0.38 },
          { ms: 380,  notes: ["F5"], dur: 0.38 },
          { ms: 760,  notes: ["G5"], dur: 0.52 },
          { ms: 1280, notes: ["F5"], dur: 0.36, bass: "F2" },
          { ms: 1640, notes: ["D5"], dur: 0.42, bass: "G2" },
          { ms: 2080, notes: ["C4", "E4", "G4"], dur: 1.3, bass: "C3", mode: "cadence" },
          { ms: 2080, notes: ["C5"], dur: 1.25 }
        ]);
      } else if (kind === "period") {
        // Komplette Frage–Antwort-Periode (Vordersatz auf V, Pause, Nachsatz auf I)
        playSteps([
          { ms: 0,    notes: ["E4"], dur: 0.34, bass: "C3" },
          { ms: 340,  notes: ["F4"], dur: 0.34 },
          { ms: 680,  notes: ["G4"], dur: 0.46 },
          { ms: 1140, notes: ["E4"], dur: 0.34 },
          { ms: 1480, notes: ["D4"], dur: 0.85, bass: "G2" },
          // Atem-Pause -> Antwort
          { ms: 2560, notes: ["E4"], dur: 0.34, bass: "C3" },
          { ms: 2900, notes: ["F4"], dur: 0.34 },
          { ms: 3240, notes: ["G4"], dur: 0.46, bass: "F2" },
          { ms: 3700, notes: ["D4"], dur: 0.36, bass: "G2" },
          { ms: 4060, notes: ["C4"], dur: 1.25, bass: "C3" }
        ]);
      } else if (kind === "sentence") {
        // Satz mit demselben Anfang wie die Periode: Idee, versetzte Wiederholung, dann kürzere Glieder bis zum Schluss
        playSteps([
          { ms: 0,    notes: ["E4"], dur: 0.34, bass: "C3" },
          { ms: 340,  notes: ["F4"], dur: 0.34 },
          { ms: 680,  notes: ["G4"], dur: 0.6 },
          { ms: 1360, notes: ["D4"], dur: 0.34, bass: "G2" },
          { ms: 1700, notes: ["E4"], dur: 0.34 },
          { ms: 2040, notes: ["F4"], dur: 0.6 },
          // Halb so lange Glieder drängen zum Schluss
          { ms: 2720, notes: ["G4"], dur: 0.34, bass: "C3" },
          { ms: 3060, notes: ["E4"], dur: 0.32 },
          { ms: 3400, notes: ["A4"], dur: 0.34, bass: "F2" },
          { ms: 3740, notes: ["F4"], dur: 0.32 },
          { ms: 4080, notes: ["E4"], dur: 0.34, bass: "G2" },
          { ms: 4420, notes: ["D4"], dur: 0.34 },
          { ms: 4760, notes: ["C4"], dur: 1.25, bass: "C3" }
        ]);
      } else if (kind === "chord-tones") {
        // Reine Akkordtöne über C-Dur (stabil, aber schlicht)
        playSteps([
          { ms: 0,    notes: ["C4", "E4", "G4"], dur: 1.9, bass: "C3", mode: "cadence" },
          { ms: 0,    notes: ["C5"], dur: 0.48 },
          { ms: 480,  notes: ["E5"], dur: 0.48 },
          { ms: 960,  notes: ["G5"], dur: 0.48 },
          { ms: 1440, notes: ["E5"], dur: 0.48 },
          { ms: 1920, notes: ["C4", "E4", "G4"], dur: 1.1, bass: "C3", mode: "cadence" },
          { ms: 1920, notes: ["C5"], dur: 1.05 }
        ]);
      } else if (kind === "passing-appog") {
        // Mit Durchgangstönen & ausdrucksstarkem Vorhalt (A -> G über C-Dur, F -> E)
        playSteps([
          { ms: 0,    notes: ["C4", "E4", "G4"], dur: 1.5, bass: "C3", mode: "cadence" },
          { ms: 0,    notes: ["C5"], dur: 0.32 },
          { ms: 320,  notes: ["D5"], dur: 0.32 },
          { ms: 640,  notes: ["E5"], dur: 0.36 },
          { ms: 1000, notes: ["F5"], dur: 0.32 },
          { ms: 1320, notes: ["C4", "E4", "G4"], dur: 1.15, bass: "C3", mode: "cadence" },
          { ms: 1320, notes: ["A5"], dur: 0.55 },
          { ms: 1860, notes: ["G5"], dur: 0.58 },
          { ms: 2480, notes: ["G3", "B3", "D4"], dur: 0.85, bass: "G2", mode: "cadence" },
          { ms: 2480, notes: ["F5"], dur: 0.42 },
          { ms: 2900, notes: ["D5"], dur: 0.42 },
          { ms: 3340, notes: ["C4", "E4", "G4"], dur: 1.2, bass: "C3", mode: "cadence" },
          { ms: 3340, notes: ["C5"], dur: 1.15 }
        ]);
      } else if (kind === "earworm-hook") {
        // Eingängige Schleife: klares Motiv (E-G-A-G), wiederholt mit markantem Quartsprung (G -> C5) und ruhiger Rückkehr
        playSteps([
          { ms: 0,    notes: ["E4"], dur: 0.25, bass: "C3" },
          { ms: 260,  notes: ["G4"], dur: 0.25 },
          { ms: 520,  notes: ["A4"], dur: 0.48 },
          { ms: 1040, notes: ["G4"], dur: 0.45 },
          { ms: 1560, notes: ["E4"], dur: 0.25, bass: "A2" },
          { ms: 1820, notes: ["G4"], dur: 0.25 },
          { ms: 2080, notes: ["C5"], dur: 0.50 },
          { ms: 2600, notes: ["A4"], dur: 0.45 },
          { ms: 3120, notes: ["F4"], dur: 0.25, bass: "F2" },
          { ms: 3380, notes: ["G4"], dur: 0.25 },
          { ms: 3640, notes: ["A4"], dur: 0.48 },
          { ms: 4160, notes: ["G4"], dur: 0.44, bass: "G2" },
          { ms: 4680, notes: ["E4"], dur: 0.25 },
          { ms: 4940, notes: ["D4"], dur: 0.25 },
          { ms: 5200, notes: ["C4"], dur: 1.0,  bass: "C3" }
        ]);
      } else if (kind === "earworm-wandering") {
        // Kontrast ohne Motiv-Wiederholung: sprunghafte, schwer merkbare Linie im selben Rahmen
        playSteps([
          { ms: 0,    notes: ["C4"], dur: 0.42, bass: "C3" },
          { ms: 440,  notes: ["B4"], dur: 0.26 },
          { ms: 720,  notes: ["F4"], dur: 0.56 },
          { ms: 1300, notes: ["C5"], dur: 0.26, bass: "A2" },
          { ms: 1580, notes: ["D4"], dur: 0.36 },
          { ms: 1960, notes: ["A4"], dur: 0.62 },
          { ms: 2620, notes: ["E4"], dur: 0.24, bass: "F2" },
          { ms: 2880, notes: ["B4"], dur: 0.46 },
          { ms: 3380, notes: ["G4"], dur: 0.26 },
          { ms: 3660, notes: ["C4"], dur: 0.52, bass: "G2" },
          { ms: 4220, notes: ["A4"], dur: 0.34 },
          { ms: 4600, notes: ["F4"], dur: 0.78 }
        ]);
      } else if (kind === "earworm-open-loop") {
        // Offenes Ende: bricht auf dem Leitton H4 über der Dominante G ab (starker Zug zum C5)
        playSteps([
          { ms: 0,    notes: ["G4"], dur: 0.25, bass: "C3" },
          { ms: 260,  notes: ["A4"], dur: 0.25 },
          { ms: 520,  notes: ["G4"], dur: 0.46 },
          { ms: 1040, notes: ["E4"], dur: 0.46 },
          { ms: 1560, notes: ["G4"], dur: 0.25, bass: "F2" },
          { ms: 1820, notes: ["A4"], dur: 0.25 },
          { ms: 2080, notes: ["C5"], dur: 0.48 },
          { ms: 2600, notes: ["A4"], dur: 0.46 },
          { ms: 3120, notes: ["G4"], dur: 0.25, bass: "G2" },
          { ms: 3380, notes: ["A4"], dur: 0.25 },
          { ms: 3640, notes: ["B4"], dur: 1.15 }
        ]);
      } else if (kind === "earworm-closed") {
        // Geschlossener Schluss: dieselbe Phrase löst ruhig auf die Tonika C5 auf
        playSteps([
          { ms: 0,    notes: ["G4"], dur: 0.25, bass: "C3" },
          { ms: 260,  notes: ["A4"], dur: 0.25 },
          { ms: 520,  notes: ["G4"], dur: 0.46 },
          { ms: 1040, notes: ["E4"], dur: 0.46 },
          { ms: 1560, notes: ["G4"], dur: 0.25, bass: "F2" },
          { ms: 1820, notes: ["A4"], dur: 0.25 },
          { ms: 2080, notes: ["C5"], dur: 0.48 },
          { ms: 2600, notes: ["A4"], dur: 0.46 },
          { ms: 3120, notes: ["G4"], dur: 0.25, bass: "G2" },
          { ms: 3380, notes: ["A4"], dur: 0.25 },
          { ms: 3640, notes: ["B4"], dur: 0.44 },
          { ms: 4160, notes: ["C5"], dur: 1.2,  bass: "C3" }
        ]);
      }
    });
  });
}

function bindKnowledgeCounterpointButtons(rootEl) {
  // Kontrapunkt- & Stimmführungs-Hörbeispiele im Wissensmodul Kontrapunkt
  rootEl.querySelectorAll("[data-play-counterpoint-demo]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const kind = btn.dataset.playCounterpointDemo;
      const currentId = audioEngine.playbackId;
      const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);

      const playSteps = (steps) => {
        steps.forEach((s, idx) => {
          audioEngine.registerTimer(() => {
            if (audioEngine.playbackId !== currentId) return;
            audioEngine.playStep(s.notes, s.dur, s.bass || null, s.mode || "interval", {
              phrase: sequencePhrasing("example", idx, steps.length),
              atTime: baseAt + s.ms / 1000,
              legato: s.mode === "cadence" ? "chord" : "melody"
            });
          }, Math.max(0, s.ms - 85));
        });
      };

      if (kind === "homophony") {
        // Homophonie: Eine Melodie oben über ruhigen Akkordblöcken
        playSteps([
          { ms: 0,    notes: ["C4", "E4", "G4"], dur: 0.92, bass: "C3", mode: "cadence" },
          { ms: 0,    notes: ["E5"], dur: 0.45 },
          { ms: 480,  notes: ["F5"], dur: 0.45 },
          { ms: 960,  notes: ["G3", "B3", "D4"], dur: 0.92, bass: "G2", mode: "cadence" },
          { ms: 960,  notes: ["G5"], dur: 0.45 },
          { ms: 1440, notes: ["D5"], dur: 0.45 },
          { ms: 1920, notes: ["C4", "E4", "G4"], dur: 0.92, bass: "C3", mode: "cadence" },
          { ms: 1920, notes: ["E5"], dur: 0.45 },
          { ms: 2400, notes: ["D5"], dur: 0.45 },
          { ms: 2880, notes: ["C4", "E4", "G4"], dur: 1.25, bass: "C3", mode: "cadence" },
          { ms: 2880, notes: ["C5"], dur: 1.2 }
        ]);
      } else if (kind === "polyphony") {
        // Kontrapunkt: Zwei rhythmisch & melodisch eigenständige Stimmen im Dialog (mit Clausula vera)
        playSteps([
          { ms: 0,    notes: ["C4"], dur: 0.74 },
          { ms: 0,    notes: ["E5"], dur: 0.36 },
          { ms: 380,  notes: ["G5"], dur: 0.36 },
          { ms: 760,  notes: ["D4"], dur: 0.36 },
          { ms: 760,  notes: ["F5"], dur: 0.74 },
          { ms: 1140, notes: ["A3"], dur: 0.36 },
          { ms: 1520, notes: ["B3"], dur: 0.74 },
          { ms: 1520, notes: ["D5"], dur: 0.36 },
          { ms: 1900, notes: ["G5"], dur: 0.36 },
          { ms: 2280, notes: ["C4"], dur: 0.36 },
          { ms: 2280, notes: ["E5"], dur: 0.36 },
          { ms: 2660, notes: ["D4"], dur: 0.36 },
          { ms: 2660, notes: ["B4"], dur: 0.36 },
          { ms: 3040, notes: ["C4", "C5"], dur: 1.2 }
        ]);
      } else if (kind === "motion-contrary") {
        // Gegenbewegung: Stimmen fächern auseinander und schließen sich wieder
        playSteps([
          { ms: 0,    notes: ["E4", "C5"], dur: 0.6 },
          { ms: 620,  notes: ["D4", "D5"], dur: 0.6 },
          { ms: 1240, notes: ["C4", "E5"], dur: 0.6 },
          { ms: 1860, notes: ["D4", "D5"], dur: 0.6 },
          { ms: 2480, notes: ["E4", "C5"], dur: 1.05 }
        ]);
      } else if (kind === "motion-oblique") {
        // Seitenbewegung: Untere Stimme ruht auf C4, obere bewegt sich frei darüber
        playSteps([
          { ms: 0,    notes: ["C4"], dur: 3.15 },
          { ms: 0,    notes: ["E4"], dur: 0.56 },
          { ms: 580,  notes: ["G4"], dur: 0.56 },
          { ms: 1160, notes: ["A4"], dur: 0.56 },
          { ms: 1740, notes: ["G4"], dur: 0.56 },
          { ms: 2320, notes: ["E4"], dur: 0.95 }
        ]);
      } else if (kind === "motion-parallel") {
        // Parallelbewegung: Warme Terzen laufen im gleichen Abstand
        playSteps([
          { ms: 0,    notes: ["C4", "E4"], dur: 0.5 },
          { ms: 520,  notes: ["D4", "F4"], dur: 0.5 },
          { ms: 1040, notes: ["E4", "G4"], dur: 0.5 },
          { ms: 1560, notes: ["F4", "A4"], dur: 0.5 },
          { ms: 2080, notes: ["E4", "G4"], dur: 0.5 },
          { ms: 2600, notes: ["D4", "F4"], dur: 0.5 },
          { ms: 3120, notes: ["C4", "E4"], dur: 1.0 }
        ]);
      } else if (kind === "motion-similar") {
        // Gerade Bewegung: Beide Stimmen in gleicher Richtung, aber wechselndes Intervall (Terz <-> Sexte)
        playSteps([
          { ms: 0,    notes: ["C4", "E4"], dur: 0.64 },
          { ms: 660,  notes: ["D4", "B4"], dur: 0.64 },
          { ms: 1320, notes: ["C4", "E4"], dur: 0.64 },
          { ms: 1980, notes: ["E4", "C5"], dur: 0.64 },
          { ms: 2640, notes: ["C4", "E4"], dur: 1.05 }
        ]);
      } else if (kind === "parallel-fifths") {
        // Parallele Quinten: Stimmen verschmelzen akustisch zu einem Block
        playSteps([
          { ms: 0,    notes: ["C4", "G4"], dur: 0.5 },
          { ms: 520,  notes: ["D4", "A4"], dur: 0.5 },
          { ms: 1040, notes: ["E4", "B4"], dur: 0.5 },
          { ms: 1560, notes: ["F4", "C5"], dur: 0.5 },
          { ms: 2080, notes: ["E4", "B4"], dur: 0.5 },
          { ms: 2600, notes: ["D4", "A4"], dur: 0.5 },
          { ms: 3120, notes: ["C4", "G4"], dur: 1.0 }
        ]);
      } else if (kind === "contrary-thirds") {
        // Kontrast über derselben Unterstimme: durchgehende Gegenbewegung in Dezimen, Sexten & Terzen hält beide Linien klar
        playSteps([
          { ms: 0,    notes: ["C4", "E5"], dur: 0.5 },
          { ms: 520,  notes: ["D4", "D5"], dur: 0.5 },
          { ms: 1040, notes: ["E4", "C5"], dur: 0.5 },
          { ms: 1560, notes: ["F4", "A4"], dur: 0.5 },
          { ms: 2080, notes: ["E4", "C5"], dur: 0.5 },
          { ms: 2600, notes: ["D4", "D5"], dur: 0.5 },
          { ms: 3120, notes: ["C4", "E5"], dur: 1.05 }
        ]);
      } else if (kind === "species-1") {
        // 1. Gattung (1:1) über Cantus firmus C-D-E-F-D-C
        playSteps([
          { ms: 0,    notes: ["C4", "G4"], dur: 0.78 },
          { ms: 820,  notes: ["D4", "F4"], dur: 0.78 },
          { ms: 1640, notes: ["E4", "G4"], dur: 0.78 },
          { ms: 2460, notes: ["F4", "A4"], dur: 0.78 },
          { ms: 3280, notes: ["D4", "B4"], dur: 0.78 },
          { ms: 4100, notes: ["C4", "C5"], dur: 1.15 }
        ]);
      } else if (kind === "species-2") {
        // 2. Gattung (2:1 mit Durchgangstönen) über demselben Cantus firmus C-D-E-F-D-C
        playSteps([
          { ms: 0,    notes: ["C4"], dur: 0.8 },
          { ms: 0,    notes: ["C5"], dur: 0.39 },
          { ms: 410,  notes: ["B4"], dur: 0.39 },
          { ms: 820,  notes: ["D4"], dur: 0.8 },
          { ms: 820,  notes: ["A4"], dur: 0.39 },
          { ms: 1230, notes: ["B4"], dur: 0.39 },
          { ms: 1640, notes: ["E4"], dur: 0.8 },
          { ms: 1640, notes: ["C5"], dur: 0.39 },
          { ms: 2050, notes: ["B4"], dur: 0.39 },
          { ms: 2460, notes: ["F4"], dur: 0.8 },
          { ms: 2460, notes: ["A4"], dur: 0.39 },
          { ms: 2870, notes: ["C5"], dur: 0.39 },
          { ms: 3280, notes: ["D4"], dur: 0.8 },
          // Vorletzter Takt als ganze Note (bei Fux erlaubt) – vermeidet den Tritonussprung F4 → B4
          { ms: 3280, notes: ["B4"], dur: 0.8 },
          { ms: 4100, notes: ["C4", "C5"], dur: 1.15 }
        ]);
      } else if (kind === "species-4") {
        // 4. Gattung: Klassische 7-6-Vorhaltskette (Synkopen) über absteigendem Bass G3-F3-E3-D3-C3
        playSteps([
          { ms: 0,    notes: ["G3"], dur: 0.88 },
          { ms: 0,    notes: ["G4"], dur: 0.42 },
          { ms: 450,  notes: ["E4"], dur: 0.88 }, // vorbereitet (M6), hängt in Takt 2 als M7-Vorhalt!
          { ms: 900,  notes: ["F3"], dur: 0.88 },
          { ms: 1350, notes: ["D4"], dur: 0.88 }, // löst auf (M6), hängt in Takt 3 als m7-Vorhalt!
          { ms: 1800, notes: ["E3"], dur: 0.88 },
          { ms: 2250, notes: ["C4"], dur: 0.88 }, // löst auf (m6), hängt in Takt 4 als m7-Vorhalt!
          { ms: 2700, notes: ["D3"], dur: 0.88 },
          { ms: 3150, notes: ["B3"], dur: 0.44 }, // löst in Leitton (M6) auf
          { ms: 3600, notes: ["C3", "C4"], dur: 1.25 }
        ]);
      } else if (kind === "canon") {
        // Zweistimmiger Kanon in der Oktave (Stimme 2 folgt nach 4 Schlägen exakt)
        playSteps([
          { ms: 0,    notes: ["C5"], dur: 0.34 },
          { ms: 360,  notes: ["D5"], dur: 0.34 },
          { ms: 720,  notes: ["E5"], dur: 0.34 },
          { ms: 1080, notes: ["C5"], dur: 0.34 },
          // Einsatz Stimme 2 auf C4
          { ms: 1440, notes: ["C4", "E5"], dur: 0.34 },
          { ms: 1800, notes: ["D4", "F5"], dur: 0.34 },
          { ms: 2160, notes: ["E4"], dur: 0.34 },
          { ms: 2160, notes: ["G5"], dur: 0.7 },
          { ms: 2520, notes: ["C4"], dur: 0.34 },
          { ms: 2880, notes: ["E4", "C5"], dur: 0.34 },
          { ms: 3240, notes: ["F4", "D5"], dur: 0.34 },
          { ms: 3600, notes: ["G4"], dur: 0.7 },
          { ms: 3600, notes: ["D5"], dur: 0.34 },
          { ms: 3960, notes: ["B4"], dur: 0.34 },
          { ms: 4320, notes: ["C4", "C5"], dur: 1.15 }
        ]);
      } else if (kind === "inversion") {
        // Thema allein (C4-E4-D4-F4-E4-C4), dann zusammen mit seiner exakten Spiegelung (G5-E5-F5-D5-E5-G5)
        playSteps([
          { ms: 0,    notes: ["C4"], dur: 0.28 },
          { ms: 300,  notes: ["E4"], dur: 0.28 },
          { ms: 600,  notes: ["D4"], dur: 0.28 },
          { ms: 900,  notes: ["F4"], dur: 0.28 },
          { ms: 1200, notes: ["E4"], dur: 0.28 },
          { ms: 1500, notes: ["C4"], dur: 0.45 },
          // Jetzt Original + exaktes Spiegelbild gleichzeitig im Kontrapunkt:
          { ms: 2250, notes: ["C4", "G5"], dur: 0.38 },
          { ms: 2650, notes: ["E4", "E5"], dur: 0.38 },
          { ms: 3050, notes: ["D4", "F5"], dur: 0.38 },
          { ms: 3450, notes: ["F4", "D5"], dur: 0.38 },
          { ms: 3850, notes: ["E4", "E5"], dur: 0.38 },
          { ms: 4250, notes: ["C4", "G5"], dur: 1.05 }
        ]);
      }
    });
  });
}

function bindKnowledgeIntervalAndNoteButtons(rootEl) {
  function playPair(first, second) {
    const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
    audioEngine.playStep([first], 0.64, null, "interval", intervalNoteOptions(first, second, 0, baseAt));
    audioEngine.registerTimer(() => {
      audioEngine.playStep([second], 1.0, null, "interval", intervalNoteOptions(first, second, 1, baseAt + .6));
    }, 515);
  }

  rootEl.querySelectorAll("[data-play-int-asc]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const semi = parseInt(btn.dataset.playIntAsc, 10);
      playPair("C4", midiToNote(60 + semi));
    });
  });

  rootEl.querySelectorAll("[data-play-int-desc]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const semi = parseInt(btn.dataset.playIntDesc, 10);
      playPair("C5", midiToNote(72 - semi));
    });
  });

  rootEl.querySelectorAll("[data-play-int-harm]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const semi = parseInt(btn.dataset.playIntHarm, 10);
      audioEngine.playStep(["C4", midiToNote(60 + semi)], 1.3, null, "interval-harmonic");
    });
  });

  rootEl.querySelectorAll("[data-play-interval-mel]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const def = HARMONIC_DATA.intervals[btn.dataset.playIntervalMel];
      if (!def) return;
      playPair("C4", midiToNote(60 + def.semitones));
    });
  });

  rootEl.querySelectorAll("[data-play-interval-harm]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const def = HARMONIC_DATA.intervals[btn.dataset.playIntervalHarm];
      if (!def) return;
      audioEngine.playStep(["C4", midiToNote(60 + def.semitones)], 1.3, null, "interval-harmonic");
    });
  });

  rootEl.querySelectorAll("[data-play-progression]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const degrees = btn.dataset.playProgression.split(",");
      const customStepMs = parseInt(btn.dataset.stepMs || "", 10);
      const customDur = parseFloat(btn.dataset.chordDur || "");
      const stepMs = Number.isFinite(customStepMs) && customStepMs > 0
        ? customStepMs
        : (degrees.length >= 6 ? 880 : 1050);
      const stepSec = stepMs / 1000;
      const chordDur = Number.isFinite(customDur) && customDur > 0
        ? Math.max(customDur, stepSec * 1.04)
        : stepSec * 1.06;
      const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
      degrees.forEach((degKey, idx) => {
        const delayMs = idx * stepMs;
        const isLast = idx === degrees.length - 1;
        audioEngine.registerTimer(() => {
          const def = HARMONIC_DATA.degrees[degKey];
          if (!def) return;
          const n = buildChordNotes(60, def);
          audioEngine.playStep(n.chordNotes, isLast ? Math.max(chordDur, stepSec * 1.1) : chordDur, n.bassNote, "cadence", {
            atTime: baseAt + delayMs / 1000,
            phrase: sequencePhrasing("cadence", idx, degrees.length),
            legato: "chord"
          });
        }, Math.max(0, delayMs - 85));
      });
    });
  });

  rootEl.querySelectorAll("[data-play-note]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      audioEngine.playStep(["C2", btn.dataset.playNote], 1.15, "C2", "interval");
    });
  });

  rootEl.querySelectorAll("[data-play-solo-note]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const note = btn.dataset.playSoloNote;
      if (note) {
        audioEngine.playStep([note], 1.15, null, "interval");
      }
    });
  });

  rootEl.querySelectorAll("[data-play-freqs]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const freqs = btn.dataset.playFreqs.split(",").map(Number).filter(f => !Number.isNaN(f) && f > 0);
      if (!freqs.length) return;
      const osc = btn.dataset.osc || "sine";
      const dur = parseFloat(btn.dataset.dur) || 1.8;
      const seqStepMs = parseInt(btn.dataset.seqStep, 10);

      if (seqStepMs > 0) {
        freqs.forEach((f, idx) => {
          audioEngine.registerTimer(() => {
            audioEngine.playFrequencies([f], dur, osc);
          }, idx * seqStepMs);
        });
      } else {
        audioEngine.playFrequencies(freqs, dur, osc);
      }
    });
  });

  rootEl.querySelectorAll("[data-play-rhythm]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const pattern = typeof RHYTHM_KNOWLEDGE_PATTERNS !== "undefined"
        ? RHYTHM_KNOWLEDGE_PATTERNS[btn.dataset.playRhythm]
        : null;
      if (pattern) {
        audioEngine.playRhythmSequence(pattern);
      }
    });
  });

  // Funktionales Solfège-Hörbeispiel im Wissens-Modul (gekoppelt an die aktuelle Tempovorgabe state.settings.bpm):
  // 1. Ruhige Kadenz (I - vi - IV - V) -> 2. Deutliche Pause -> 3. Gesuchter Ton -> 4. Pause -> 5. Ruhige Auflösung zur Tonika
  rootEl.querySelectorAll("[data-play-solfege-functional]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();

      const semi = parseInt(btn.dataset.playSolfegeFunctional, 10);
      const resolvePath = btn.dataset.resolvePath.split(",").map(Number);
      const cadenceDegrees = btn.dataset.solfegeTonality === "minor" ? ["i", "VI", "iv", "V"] : ["I", "vi", "IV", "V"];

      const beatSec = 60 / (state.settings.bpm || 90);
      const chordSec = beatSec * 1.45;
      const chordStepMs = Math.round(chordSec * 1000);
      const pauseAfterCadenceMs = Math.round(beatSec * 1.35 * 1000);
      const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);

      // 1. Kadenz I - vi - IV - V
      cadenceDegrees.forEach((degKey, idx) => {
        const delayMs = idx * chordStepMs;
        const isLastChord = idx === cadenceDegrees.length - 1;
        audioEngine.registerTimer(() => {
          const n = buildChordNotes(60, HARMONIC_DATA.degrees[degKey]);
          audioEngine.playStep(n.chordNotes, chordSec * (isLastChord ? 0.98 : 1.06), n.bassNote, "cadence", {
            atTime: baseAt + delayMs / 1000,
            phrase: sequencePhrasing("cadence", idx, cadenceDegrees.length),
            legato: "chord"
          });
        }, Math.max(0, delayMs - 85));
      });

      // 2. Nach deutlicher Pause: der jeweilige Solfège-Ton
      const toneStartMs = cadenceDegrees.length * chordStepMs + pauseAfterCadenceMs;
      audioEngine.registerTimer(() => {
        audioEngine.playStep([midiToNote(60 + semi)], 1.08, null, "interval", {
          atTime: baseAt + toneStartMs / 1000,
          legato: false
        });
      }, Math.max(0, toneStartMs - 85));

      // 3. Nach kurzer Pause: Ruhige stufenweise Auflösung zur Tonika (Do-Fa abwärts, Sol-Ti aufwärts)
      const resolveStartMs = toneStartMs + 1450;
      const resolveStepSec = beatSec * 0.92;
      const resolveStepMs = Math.round(resolveStepSec * 1000);
      resolvePath.forEach((stepSemi, idx) => {
        const delayMs = resolveStartMs + idx * resolveStepMs;
        const isLast = idx === resolvePath.length - 1;
        audioEngine.registerTimer(() => {
          audioEngine.playStep([midiToNote(60 + stepSemi)], isLast ? 1.2 : resolveStepSec * 1.06, null, "interval", {
            atTime: baseAt + delayMs / 1000,
            legato: "melody"
          });
        }, Math.max(0, delayMs - 85));
      });
    });
  });
}

function playKnowledgeCultureCustomDemo(type) {
  const playMicroSteps = (steps, oscType = "triangle", lvl = 0.24) => {
    steps.forEach(s => {
      audioEngine.registerTimer(() => {
        audioEngine.playFrequencies(
          Array.isArray(s.f) ? s.f : [s.f],
          s.dur || 0.52,
          s.osc || oscType,
          s.lvl || lvl
        );
      }, s.ms);
    });
  };
  if (type === "culture-maqam-rast") {
    // Grundton-Bordun C3 + Maqam Rast auf C mit echten 3/4-Tönen (Eb+ ~350 ct = 320.24 Hz, Bb+ ~1050 ct = 479.82 Hz)
    audioEngine.playFrequencies([130.81], 5.6, "triangle", 0.12);
    playMicroSteps([
      { ms: 0,    f: 261.63, dur: 0.55 }, // C4 (Rast)
      { ms: 380,  f: 293.66, dur: 0.42 }, // D4 (Dukah)
      { ms: 760,  f: 320.24, dur: 0.62 }, // Eb+ (Sikah ~350 ct)
      { ms: 1220, f: 349.23, dur: 0.42 }, // F4 (Jaharkah)
      { ms: 1600, f: 392.00, dur: 0.45 }, // G4 (Nawa)
      { ms: 1980, f: 440.00, dur: 0.42 }, // A4 (Husayni)
      { ms: 2360, f: 479.82, dur: 0.55 }, // Bb+ (~1050 ct)
      { ms: 2780, f: 523.25, dur: 0.68 }, // C5 (Kardan)
      { ms: 3400, f: 392.00, dur: 0.36 }, // G4
      { ms: 3740, f: 349.23, dur: 0.36 }, // F4
      { ms: 4080, f: 320.24, dur: 0.55 }, // Eb+ (neutral 3rd)
      { ms: 4540, f: 293.66, dur: 0.38 }, // D4
      { ms: 4920, f: 261.63, dur: 0.95 }  // C4
    ], "triangle", 0.25);
  } else if (type === "culture-maqam-contrast") {
    // Direkter Vergleich über C: 1) Westliche Durterz (400 ct), 2) Arabische neutrale Terz Eb+ (350 ct), 3) Westliche Mollterz (300 ct)
    playMicroSteps([
      { ms: 0,    f: [130.81, 261.63, 329.63], dur: 1.05, lvl: 0.26 },
      { ms: 1350, f: [130.81, 261.63, 320.24], dur: 1.15, lvl: 0.26 },
      { ms: 2800, f: [130.81, 261.63, 311.13], dur: 1.05, lvl: 0.26 }
    ], "triangle", 0.26);
  } else if (type === "culture-maqam-bayati") {
    // Maqam Bayati auf D4 mit ~150-ct-Sekunde Eb+ (320.24 Hz über 293.66 Hz)
    audioEngine.playFrequencies([146.83], 3.9, "triangle", 0.12);
    playMicroSteps([
      { ms: 0,    f: 293.66, dur: 0.48 },
      { ms: 380,  f: 320.24, dur: 0.55 },
      { ms: 820,  f: 349.23, dur: 0.42 },
      { ms: 1220, f: 392.00, dur: 0.58 },
      { ms: 1760, f: 349.23, dur: 0.38 },
      { ms: 2140, f: 320.24, dur: 0.62 },
      { ms: 2680, f: 293.66, dur: 0.95 }
    ], "triangle", 0.25);
  } else if (type === "culture-raga-bhairav") {
    // Tanpura-Drone C3 + G3 unter Raga Bhairav in reiner 22-Shruti-Intonation (Ati-Komal Re 275.62 Hz, Ga 5:4, Ma 4:3, Pa 3:2, Komal Dha 413.43 Hz, Ni 15:8)
    audioEngine.playFrequencies([130.81, 196.22], 5.9, "triangle", 0.14);
    playMicroSteps([
      { ms: 250,  f: 261.63, dur: 0.45 }, // Sa
      { ms: 650,  f: 275.62, dur: 0.55 }, // Komal Re (256:243)
      { ms: 1120, f: 327.03, dur: 0.45 }, // Shuddha Ga (5:4)
      { ms: 1520, f: 348.83, dur: 0.42 }, // Shuddha Ma (4:3)
      { ms: 1920, f: 392.44, dur: 0.52 }, // Pa (3:2)
      { ms: 2400, f: 413.43, dur: 0.52 }, // Komal Dha
      { ms: 2860, f: 490.55, dur: 0.42 }, // Shuddha Ni (15:8)
      { ms: 3260, f: 523.25, dur: 0.65 }, // Tar Sa
      { ms: 3880, f: 413.43, dur: 0.42 }, // Komal Dha
      { ms: 4280, f: 392.44, dur: 0.42 }, // Pa
      { ms: 4680, f: 327.03, dur: 0.42 }, // Ga
      { ms: 5060, f: 275.62, dur: 0.48 }, // Komal Re
      { ms: 5480, f: 261.63, dur: 0.95 }  // Sa
    ], "triangle", 0.24);
  } else if (type === "culture-gamelan-slendro") {
    // Indonesisches Slendro: ~5 gleichmäßige 240-Cent-Stufen pro Oktave
    playMicroSteps([
      { ms: 0,    f: 261.63, dur: 0.55 },
      { ms: 400,  f: 300.53, dur: 0.55 },
      { ms: 800,  f: 345.21, dur: 0.55 },
      { ms: 1200, f: 396.54, dur: 0.55 },
      { ms: 1600, f: 455.50, dur: 0.55 },
      { ms: 2000, f: 523.25, dur: 0.65 },
      { ms: 2560, f: 455.50, dur: 0.45 },
      { ms: 2940, f: 396.54, dur: 0.45 },
      { ms: 3320, f: 345.21, dur: 0.50 },
      { ms: 3740, f: 261.63, dur: 0.85 }
    ], "sine", 0.26);
  } else if (type === "culture-gamelan-ombak") {
    // Gamelan Ombak ("Welle"): paarweise ~7 Hz verstimmte Bronzeklänge erzeugen Schwebung
    playMicroSteps([
      { ms: 0,    f: [392.00, 399.00], dur: 1.55, osc: "sine", lvl: 0.27 },
      { ms: 1450, f: [440.00, 447.00], dur: 1.55, osc: "sine", lvl: 0.27 },
      { ms: 2900, f: [523.25, 530.25], dur: 1.85, osc: "sine", lvl: 0.27 }
    ], "sine", 0.27);
  } else if (type === "culture-westafrica-poly") {
    // 12/8 Standard-Glocken-Timeline (0,2,4,5,7,9,11) + 4-Beat-Fuss-Puls (0,3,6,9) + 3-Cross-Claps (0,4,8)
    const stepMs = 175;
    const evts = [];
    for (let bar = 0; bar < 2; bar++) {
      const offset = bar * 12 * stepMs;
      [0, 2, 4, 5, 7, 9, 11].forEach(p => evts.push([offset + p * stepMs, "cowbell", p === 0 ? 0.82 : 0.62]));
      [0, 3, 6, 9].forEach(p => evts.push([offset + p * stepMs, "kick", p === 0 ? 0.92 : 0.72]));
      [0, 4, 8].forEach(p => evts.push([offset + p * stepMs, "snare", 0.58]));
    }
    audioEngine.playRhythmSequence(evts);
    [
      { ms: 0,              n: ["C4"] },
      { ms: 4 * stepMs,     n: ["E4"] },
      { ms: 7 * stepMs,     n: ["G4"] },
      { ms: 12 * stepMs,    n: ["A4"] },
      { ms: 16 * stepMs,    n: ["G4"] },
      { ms: 19 * stepMs,    n: ["E4"] },
      { ms: 21 * stepMs,    n: ["C4", "G4"] }
    ].forEach(m => {
      audioEngine.registerTimer(() => {
        audioEngine.playStep(m.n, 0.34, null, "interval");
      }, m.ms);
    });
  }
}

function playKnowledgeHarmonicCustomDemo(type) {
  if (type === "scale-unresolved") {
    const notes = ["C4", "D4", "E4", "F4", "G4", "A4", "B4"];
    const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
    notes.forEach((n, i) => {
      const delayMs = i * 380;
      audioEngine.registerTimer(() => {
        audioEngine.playStep([n], i === 6 ? 1.3 : 0.41, null, "interval", {
          atTime: baseAt + delayMs / 1000,
          legato: "melody"
        });
      }, Math.max(0, delayMs - 85));
    });
  } else if (type === "leading-tone") {
    audioEngine.playStep(["B4"], 0.7, "G2", "cadence");
    audioEngine.registerTimer(() => {
      audioEngine.playStep(["C5"], 1.2, "C3", "cadence");
    }, 750);
  } else if (type === "tritone-collapse") {
    audioEngine.playStep(["F4", "B4"], 0.95, "G2", "cadence");
    audioEngine.registerTimer(() => {
      audioEngine.playStep(["E4", "C5"], 1.3, "C3", "cadence");
    }, 1000);
  } else if (type === "plagal-major") {
    const seq = [
      { notes: ["C4", "E4", "G4"], bass: "C3" },
      { notes: ["F4", "A4", "C5"], bass: "F2" },
      { notes: ["C4", "E4", "G4"], bass: "C3" }
    ];
    seq.forEach((s, i) => {
      audioEngine.registerTimer(() => audioEngine.playStep(s.notes, 1.0, s.bass, "cadence"), i * 1050);
    });
  } else if (type === "plagal-minor") {
    const seq = [
      { notes: ["C4", "E4", "G4"], bass: "C3" },
      { notes: ["F4", "A4", "C5"], bass: "F2" },
      { notes: ["F4", "G#4", "C5"], bass: "F2" },
      { notes: ["C4", "E4", "G4"], bass: "C3" }
    ];
    seq.forEach((s, i) => {
      audioEngine.registerTimer(() => audioEngine.playStep(s.notes, 1.0, s.bass, "cadence"), i * 1050);
    });
  } else if (type === "overtone-series") {
    const overtones = ["C2", "C3", "G3", "C4", "E4", "G4", "A#4", "C5"];
    overtones.forEach((n, i) => {
      audioEngine.registerTimer(() => {
        audioEngine.playStep([n], 0.55, i === 0 ? "C2" : null, "interval");
      }, i * 480);
    });
  } else if (type === "context-c") {
    const cMaj = buildChordNotes(60, HARMONIC_DATA.degrees["I"]);
    audioEngine.playStep(cMaj.chordNotes, 0.9, cMaj.bassNote, "cadence");
    audioEngine.registerTimer(() => audioEngine.playStep(["E4"], 1.2, null, "interval"), 1000);
  } else if (type === "context-f") {
    const fMaj = buildChordNotes(65, HARMONIC_DATA.degrees["I"]);
    audioEngine.playStep(fMaj.chordNotes, 0.9, fMaj.bassNote, "cadence");
    audioEngine.registerTimer(() => audioEngine.playStep(["E4"], 1.2, null, "interval"), 1000);
  } else if (type === "isol-maj7") {
    audioEngine.playStep(["C4", "B4"], 1.45, null, "interval");
  } else if (type === "chord-maj7") {
    audioEngine.playStep(["C4", "E4", "G4", "B4"], 1.75, "C3", "cadence");
  } else if (type === "key-variant") {
    const seq = [
      { notes: ["C4", "E4", "G4"], bass: "C3" },
      { notes: ["G3", "B3", "D4"], bass: "G2" },
      { notes: ["C4", "Eb4", "G4"], bass: "C3" },
      { notes: ["G3", "B3", "D4"], bass: "G2" }
    ];
    seq.forEach((s, i) => {
      audioEngine.registerTimer(() => audioEngine.playStep(s.notes, 0.9, s.bass, "cadence"), i * 850);
    });
  } else if (type === "key-mediant") {
    const seq = [
      { notes: ["C4", "E4", "G4"], bass: "C3" },
      { notes: ["Ab3", "C4", "Eb4"], bass: "Ab2" },
      { notes: ["C4", "E4", "G4"], bass: "C3" }
    ];
    seq.forEach((s, i) => {
      audioEngine.registerTimer(() => audioEngine.playStep(s.notes, 1.0, s.bass, "cadence"), i * 950);
    });
  } else if (type === "sp-drone") {
    audioEngine.playStep(["C3", "G3"], 3.8, "C2", "cadence");
    const mel = ["E4", "G4", "A4", "G4", "E4", "C4"];
    mel.forEach((n, idx) => {
      audioEngine.registerTimer(() => {
        audioEngine.playStep([n], idx === mel.length - 1 ? 1.0 : 0.45, null, "cadence");
      }, 500 + idx * 520);
    });
  } else if (type === "sp-syncopation") {
    const beatMs = 620;
    const clickEvts = [0, 1, 2, 3, 4, 5, 6, 7].map(i => [
      i * beatMs,
      i % 4 === 0 ? "accent" : "tick",
      i % 4 === 0 ? 0.9 : 0.65
    ]);
    audioEngine.playRhythmSequence(clickEvts);
    // Gesangseinsatz bewusst vorgezogen auf "und" (zwischen den Schlägen)
    [
      { ms: Math.round(beatMs * 3.5), notes: ["E4"], dur: 0.35 },
      { ms: Math.round(beatMs * 4.5), notes: ["G4"], dur: 0.45 },
      { ms: Math.round(beatMs * 5.5), notes: ["F4"], dur: 0.35 },
      { ms: Math.round(beatMs * 6.0), notes: ["E4"], dur: 0.65 }
    ].forEach(step => {
      audioEngine.registerTimer(() => {
        audioEngine.playStep(step.notes, step.dur, null, "cadence");
      }, step.ms);
    });
  } else if (type === "sp-poly") {
    const prog = [
      { bass: "C2", top: ["G4"] },
      { bass: "F2", top: ["G4"] },
      { bass: "G2", top: ["G4"] },
      { bass: "C2", top: ["G4"] }
    ];
    prog.forEach((s, idx) => {
      audioEngine.registerTimer(() => {
        audioEngine.playStep(s.top, 0.85, s.bass, "cadence");
      }, idx * 920);
    });
  } else if (type === "talk-dense") {
    audioEngine.playStep(["C3", "D3", "E3", "G3", "A3"], 1.55, "C3", "cadence");
  } else if (type === "talk-open") {
    audioEngine.playStep(["C3", "G3", "D4", "A4", "E5"], 1.85, "C2", "cadence");
  } else if (type === "talk-warm") {
    audioEngine.playStep(["F3", "A3", "C4", "E4"], 2.0, "F2", "cadence");
  } else if (type === "talk-sharp") {
    ["E5", "B5", "F5", "C6"].forEach((n, idx) => {
      audioEngine.registerTimer(() => {
        audioEngine.playStep([n], 0.16, null, "interval");
      }, idx * 170);
    });
  } else if (type === "talk-drive") {
    const driveEvts = [
      [0, "kick", 0.92], [180, "hat", 0.55], [360, "snare", 0.85], [540, "hat", 0.55],
      [720, "kick", 0.92], [900, "hat", 0.58], [1080, "snare", 0.88], [1260, "kick", 0.72], [1440, "hat", 0.65]
    ];
    audioEngine.playRhythmSequence(driveEvts);
    [
      { ms: 0, n: "C3" }, { ms: 360, n: "Eb3" }, { ms: 720, n: "G3" }, { ms: 1080, n: "Bb3" }, { ms: 1440, n: "C4" }
    ].forEach(p => {
      audioEngine.registerTimer(() => {
        audioEngine.playStep([p.n], 0.22, null, "interval");
      }, p.ms);
    });
  } else if (type === "talk-float") {
    audioEngine.playStep(["D4", "A4", "E5"], 1.75, null, "cadence");
    audioEngine.registerTimer(() => {
      audioEngine.playStep(["C4", "G4", "D5"], 1.95, null, "cadence");
    }, 1250);
  } else if (type === "arr-sketch") {
    // Nackte Skizze: nur einzelne Melodie + trockener Grundton
    const steps = [
      { ms: 0,    notes: ["E4"], bass: "C2", dur: 0.75 },
      { ms: 850,  notes: ["G4"], bass: null, dur: 0.75 },
      { ms: 1700, notes: ["A4"], bass: "F2", dur: 0.75 },
      { ms: 2550, notes: ["G4"], bass: "G2", dur: 1.15 }
    ];
    steps.forEach(s => {
      audioEngine.registerTimer(() => audioEngine.playStep(s.notes, s.dur, s.bass, "interval"), s.ms);
    });
  } else if (type === "arr-full-layers") {
    // Volles 4-Schichten-Arrangement: Groove + Bass + Harmonie-Polster + Melodie & Antwort-Fill
    const grooveEvts = [
      [0, "kick", 0.85], [425, "hat", 0.45], [850, "snare", 0.78], [1275, "hat", 0.45],
      [1700, "kick", 0.85], [2125, "hat", 0.45], [2550, "snare", 0.8], [2975, "hat", 0.5]
    ];
    audioEngine.playRhythmSequence(grooveEvts);
    const steps = [
      { ms: 0,    notes: ["G3", "C4", "E4", "E5"], bass: "C2", dur: 0.82 },
      { ms: 850,  notes: ["G3", "B3", "D4", "G5"], bass: "E2", dur: 0.82 },
      { ms: 1700, notes: ["A3", "C4", "F4", "A5"], bass: "F2", dur: 0.82 },
      { ms: 2550, notes: ["G3", "C4", "D4", "G5"], bass: "G2", dur: 0.52 },
      { ms: 3000, notes: ["G3", "B3", "D4", "F5"], bass: null, dur: 0.65 }
    ];
    steps.forEach(s => {
      audioEngine.registerTimer(() => audioEngine.playStep(s.notes, s.dur, s.bass, "cadence"), s.ms);
    });
  } else if (type === "arr-voicing-muddy") {
    // Matschiges Voicing: enge Terzen tief im Bassregister (C2-E2-G2-B2-C3)
    audioEngine.playStep(["C2", "E2", "G2", "B2", "C3"], 1.9, "C2", "cadence");
  } else if (type === "arr-voicing-open") {
    // Offenes Studio-Voicing: Oktave/Quinte unten, warme Terz & Septime luftig oben (C2-G2-E3-B3-D4-G4)
    audioEngine.playStep(["G3", "E4", "B4", "D5", "G5"], 2.1, "C2", "cadence");
  } else if (type === "arr-call-response") {
    // Call & Response: Melodie ruft (Takt 1), Begleit-Lick antwortet in der Gesangspause (Takt 2)
    [
      { ms: 0,    notes: ["E5"], bass: "C3", dur: 0.42 },
      { ms: 440,  notes: ["G5"], bass: null, dur: 0.42 },
      { ms: 880,  notes: ["A5"], bass: "F2", dur: 0.85 },
      // Antwort-Lick in der tieferen Lage während die Hauptstimme pausiert:
      { ms: 1850, notes: ["C4", "E4"], bass: null, dur: 0.32 },
      { ms: 2200, notes: ["D4", "F4"], bass: null, dur: 0.32 },
      { ms: 2550, notes: ["E4", "G4"], bass: "C3", dur: 0.95 }
    ].forEach(s => {
      audioEngine.registerTimer(() => audioEngine.playStep(s.notes, s.dur, s.bass, "cadence"), s.ms);
    });
  } else if (type === "arr-counterpoint") {
    // Gegenläufiger Kontrapunkt: Obere Melodie steigt (C5 -> D5 -> E5 -> G5), untere Gegenstimme fällt (E4 -> D4 -> C4 -> B3)
    [
      { ms: 0,    notes: ["E4", "C5"], bass: "C3", dur: 0.72 },
      { ms: 780,  notes: ["D4", "D5"], bass: "B2", dur: 0.72 },
      { ms: 1560, notes: ["C4", "E5"], bass: "A2", dur: 0.72 },
      { ms: 2340, notes: ["B3", "G5"], bass: "G2", dur: 1.15 }
    ].forEach(s => {
      audioEngine.registerTimer(() => audioEngine.playStep(s.notes, s.dur, s.bass, "cadence"), s.ms);
    });
  } else if (type === "arr-reharm-plain") {
    // Dieselbe Melodie (E5 - D5 - C5) über schlichten Grunddreiklängen (C - G - C)
    [
      { ms: 0,    notes: ["G3", "C4", "E5"], bass: "C3", dur: 0.9 },
      { ms: 980,  notes: ["G3", "B3", "D5"], bass: "G2", dur: 0.9 },
      { ms: 1960, notes: ["E3", "G3", "C5"], bass: "C3", dur: 1.35 }
    ].forEach(s => {
      audioEngine.registerTimer(() => audioEngine.playStep(s.notes, s.dur, s.bass, "cadence"), s.ms);
    });
  } else if (type === "arr-reharm-cinema") {
    // Exakt dieselbe Melodie (E5 - D5 - C5) über cineastischer Reharmonisation (Fmaj7 - Fm6 - Am9)
    [
      { ms: 0,    notes: ["A3", "C4", "E4", "E5"], bass: "F2", dur: 0.95 },
      { ms: 1020, notes: ["Ab3", "C4", "D4", "D5"], bass: "F2", dur: 0.95 },
      { ms: 2040, notes: ["G3", "B3", "E4", "C5"], bass: "A2", dur: 1.45 }
    ].forEach(s => {
      audioEngine.registerTimer(() => audioEngine.playStep(s.notes, s.dur, s.bass, "cadence"), s.ms);
    });
  }
}

function bindKnowledgeCustomDemoButtons(rootEl) {
  rootEl.querySelectorAll("[data-play-custom]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const type = btn.dataset.playCustom;
      if (type && type.startsWith("culture-")) {
        playKnowledgeCultureCustomDemo(type);
      } else {
        playKnowledgeHarmonicCustomDemo(type);
      }
    });
  });
}

function bindKnowledgeHarmonyAndModeButtons(rootEl) {
  // Charakter-Wendung eines Modus über liegendem Grundton (wie „Charakterton & Klangfarbe“)
  rootEl.querySelectorAll("[data-play-mode-turn]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const modeDef = typeof MODES_TRAINING_DATA !== "undefined" ? MODES_TRAINING_DATA[btn.dataset.playModeTurn] : null;
      const offsets = modeDef?.charTurn || modeDef?.intervals;
      if (!offsets?.length) return;
      const currentId = audioEngine.playbackId;
      const stepMs = 420;
      const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
      audioEngine.playStep([], (offsets.length * stepMs + 900) / 1000, "C3", "cadence", { atTime: baseAt, legato: false });
      offsets.forEach((semi, idx) => {
        const delayMs = idx * stepMs;
        const isLast = idx === offsets.length - 1;
        audioEngine.registerTimer(() => {
          if (audioEngine.playbackId !== currentId) return;
          audioEngine.playStep([midiToNote(60 + semi)], isLast ? 1.0 : (stepMs / 1000) * 1.08, null, "interval", {
            atTime: baseAt + delayMs / 1000,
            phrase: sequencePhrasing("scale", idx, offsets.length),
            legato: "melody"
          });
        }, Math.max(0, delayMs - 85));
      });
    });
  });

  rootEl.querySelectorAll("[data-play-inst]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const style = btn.dataset.style || "piano";
      const notes = (btn.dataset.notes || "").split(",").map(s => s.trim()).filter(Boolean);
      const dur = parseFloat(btn.dataset.dur || "1.35");
      const stepMs = parseInt(btn.dataset.step || "0", 10);
      const articulation = btn.dataset.articulation || "auto";
      audioEngine.playInstrumentSample(style, notes, dur, stepMs, 1.0, { articulation });
    });
  });

  rootEl.querySelectorAll("[data-play-ensemble]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      if (typeof audioEngine.playInstrumentEnsembleDemo === "function") {
        audioEngine.playInstrumentEnsembleDemo(btn.dataset.playEnsemble);
      }
    });
  });

  rootEl.querySelectorAll("[data-play-mode-scale]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const modeObj = typeof MODES_ENCYCLOPEDIA !== "undefined"
        ? MODES_ENCYCLOPEDIA.find(m => m.id === btn.dataset.playModeScale)
        : null;
      if (!modeObj) return;
      const notes = modeObj.notes.split(",").map(s => s.trim()).filter(Boolean);
      const currentId = audioEngine.playbackId;
      const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
      audioEngine.playStep([], 3.0, "C3", "cadence", { atTime: baseAt, legato: false });
      notes.forEach((n, idx) => {
        const delayMs = idx * 320;
        const isLast = idx === notes.length - 1;
        audioEngine.registerTimer(() => {
          if (audioEngine.playbackId !== currentId) return;
          audioEngine.playStep([n], isLast ? 1.0 : 0.35, null, "interval", {
            atTime: baseAt + delayMs / 1000,
            phrase: sequencePhrasing("scale", idx, notes.length),
            legato: "melody"
          });
        }, Math.max(0, delayMs - 85));
      });
    });
  });

  rootEl.querySelectorAll("[data-play-mode-vamp]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const modeObj = typeof MODES_ENCYCLOPEDIA !== "undefined"
        ? MODES_ENCYCLOPEDIA.find(m => m.id === btn.dataset.playModeVamp)
        : null;
      if (!modeObj?.vampChords?.length) return;
      const currentId = audioEngine.playbackId;
      const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
      modeObj.vampChords.forEach((ch, idx) => {
        const delayMs = idx * 920;
        const isLast = idx === modeObj.vampChords.length - 1;
        audioEngine.registerTimer(() => {
          if (audioEngine.playbackId !== currentId) return;
          const bassNote = ch[0];
          const upper = ch.slice(1);
          audioEngine.playStep(upper, isLast ? 1.05 : 0.98, bassNote, "cadence", {
            atTime: baseAt + delayMs / 1000,
            phrase: sequencePhrasing("cadence", idx, modeObj.vampChords.length),
            legato: "chord"
          });
        }, Math.max(0, delayMs - 85));
      });
    });
  });

  rootEl.querySelectorAll("[data-play-key-cadence]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const rootMidi = parseInt(btn.dataset.playKeyCadence || "60", 10);
      const keyMode = btn.dataset.keyMode === "minor" ? "minor" : "major";
      const prog = keyMode === "minor"
        ? [
            { rootOff: 0,  triad: [0, 3, 7] },
            { rootOff: 5,  triad: [5, 8, 12] },
            { rootOff: 7,  triad: [7, 11, 14] },
            { rootOff: 0,  triad: [0, 3, 7] }
          ]
        : [
            { rootOff: 0,  triad: [0, 4, 7] },
            { rootOff: 5,  triad: [5, 9, 12] },
            { rootOff: 7,  triad: [7, 11, 14] },
            { rootOff: 0,  triad: [0, 4, 7] }
          ];
      const currentId = audioEngine.playbackId;
      const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
      prog.forEach((step, idx) => {
        const delayMs = idx * 720;
        audioEngine.registerTimer(() => {
          if (audioEngine.playbackId !== currentId) return;
          const chordNotes = step.triad.map(off => midiToNote(rootMidi + off));
          const bassNote = midiToNote(rootMidi + step.rootOff - 12);
          audioEngine.playStep(chordNotes, idx === 3 ? 1.05 : 0.77, bassNote, "cadence", {
            atTime: baseAt + delayMs / 1000,
            phrase: sequencePhrasing("cadence", idx, prog.length),
            legato: "chord"
          });
        }, Math.max(0, delayMs - 85));
      });
    });
  });

  rootEl.querySelectorAll("[data-play-chord-offsets]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const offsets = String(btn.dataset.playChordOffsets || "")
        .split(",")
        .map(s => parseInt(s.trim(), 10))
        .filter(n => !Number.isNaN(n));
      if (!offsets.length) return;
      const rootMidi = parseInt(btn.dataset.chordRoot || "60", 10);
      const mode = btn.dataset.chordPlayMode || "block";
      const bassAttr = btn.dataset.chordBass;
      const bassMidi = bassAttr === "none"
        ? null
        : (bassAttr !== undefined && bassAttr !== "" && !Number.isNaN(parseInt(bassAttr, 10))
          ? parseInt(bassAttr, 10)
          : rootMidi - 12);
      const chordNotes = offsets.map(off => midiToNote(rootMidi + off));
      const bassNote = bassMidi !== null ? midiToNote(bassMidi) : null;
      const currentId = audioEngine.playbackId;
      const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);

      if (mode === "exact") {
        audioEngine.playStep(chordNotes, 1.25, bassNote, "cadence", {
          atTime: baseAt, exactVoices: true, guitarVoicing: false, legato: false
        });
      } else if (mode === "arp-up" || mode === "arp-down") {
        const seq = mode === "arp-down" ? chordNotes.slice().reverse() : chordNotes;
        const stepMs = 260;
        seq.forEach((noteName, idx) => {
          const delayMs = idx * stepMs;
          const isLast = idx === seq.length - 1;
          audioEngine.registerTimer(() => {
            if (audioEngine.playbackId !== currentId) return;
            audioEngine.playStep([noteName], isLast ? 1.15 : 0.42, null, "interval", {
              atTime: baseAt + delayMs / 1000,
              phrase: sequencePhrasing("arpeggio", idx, seq.length),
              legato: "melody"
            });
          }, Math.max(0, delayMs - 85));
        });
      } else if (mode === "build") {
        const stepMs = 310;
        chordNotes.forEach((noteName, idx) => {
          const delayMs = idx * stepMs;
          audioEngine.registerTimer(() => {
            if (audioEngine.playbackId !== currentId) return;
            audioEngine.playStep([noteName], 0.48, null, "interval", {
              atTime: baseAt + delayMs / 1000,
              legato: "melody"
            });
          }, Math.max(0, delayMs - 85));
        });
        const fullDelayMs = chordNotes.length * stepMs + 220;
        audioEngine.registerTimer(() => {
          if (audioEngine.playbackId !== currentId) return;
          audioEngine.playStep(chordNotes, 1.55, bassNote, "cadence", {
            atTime: baseAt + fullDelayMs / 1000,
            legato: "chord"
          });
        }, Math.max(0, fullDelayMs - 85));
      } else {
        audioEngine.playStep(chordNotes, 1.55, bassNote, "cadence", { atTime: baseAt, legato: "chord" });
      }
    });
  });

  rootEl.querySelectorAll("[data-play-jazz-progression]").forEach(btn => {
    btn.addEventListener("click", () => playJazzExample(btn.dataset.playJazzProgression));
  });

  rootEl.querySelectorAll("[data-play-jazz-phrase]").forEach(btn => {
    btn.addEventListener("click", () => {
      const [exampleKey, feel, soloFlag] = String(btn.dataset.playJazzPhrase || "").split(":");
      if (typeof playJazzPhraseArticleExample === "function") {
        playJazzPhraseArticleExample(exampleKey, feel || null, { isolated: soloFlag === "solo" });
      }
    });
  });

  rootEl.querySelectorAll("[data-play-chord-seq]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const rawSteps = String(btn.dataset.playChordSeq || "").split("|").map(s => s.trim()).filter(Boolean);
      if (!rawSteps.length) return;
      const customStepMs = parseInt(btn.dataset.stepMs || "", 10);
      const stepMs = Number.isFinite(customStepMs) && customStepMs > 0 ? customStepMs : 920;
      const stepSec = stepMs / 1000;
      const currentId = audioEngine.playbackId;
      const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);

      rawSteps.forEach((raw, idx) => {
        const hasBass = raw.includes(":");
        const [bassPart, notesPart] = hasBass ? raw.split(":") : ["", raw];
        const midis = String(notesPart || "").split(",").map(s => parseInt(s.trim(), 10)).filter(n => !Number.isNaN(n));
        if (!midis.length) return;
        const bassNum = hasBass && bassPart.trim() !== "" ? parseInt(bassPart.trim(), 10) : NaN;
        const bassNote = !Number.isNaN(bassNum) ? midiToNote(bassNum) : null;
        const chordNotes = midis.map(midiToNote);
        const delayMs = idx * stepMs;
        const isLast = idx === rawSteps.length - 1;
        audioEngine.registerTimer(() => {
          if (audioEngine.playbackId !== currentId) return;
          audioEngine.playStep(chordNotes, isLast ? Math.max(1.25, stepSec * 1.15) : stepSec * 1.06, bassNote, "cadence", {
            atTime: baseAt + delayMs / 1000,
            phrase: sequencePhrasing("cadence", idx, rawSteps.length),
            legato: "chord"
          });
        }, Math.max(0, delayMs - 85));
      });
    });
  });
}

function bindKnowledgeCircleAudioButtons(rootEl) {
  rootEl.querySelectorAll("[data-play-cof-chord]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const midis = String(btn.dataset.playCofChord || "").split(",").map(Number).filter(n => !Number.isNaN(n));
      if (!midis.length) return;
      const bassMidi = parseInt(btn.dataset.cofBass || "", 10);
      const chordNotes = midis.map(midiToNote);
      const bassNote = !Number.isNaN(bassMidi) ? midiToNote(bassMidi) : null;
      audioEngine.playStep(chordNotes, 1.05, bassNote, "cadence");
    });
  });

  rootEl.querySelectorAll("[data-play-cof-scale]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const midis = String(btn.dataset.playCofScale || "").split(",").map(Number).filter(n => !Number.isNaN(n));
      if (!midis.length) return;
      const currentId = audioEngine.playbackId;
      const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
      midis.forEach((m, idx) => {
        const delayMs = idx * 290;
        const isLast = idx === midis.length - 1;
        audioEngine.registerTimer(() => {
          if (audioEngine.playbackId !== currentId) return;
          audioEngine.playStep([midiToNote(m)], isLast ? 0.95 : 0.32, null, "interval", {
            atTime: baseAt + delayMs / 1000,
            phrase: sequencePhrasing("scale", idx, midis.length),
            legato: "melody"
          });
        }, Math.max(0, delayMs - 85));
      });
    });
  });

  rootEl.querySelectorAll("[data-play-cof-mod]").forEach(btn => {
    btn.addEventListener("click", () => {
      prepareAudioNonBlocking();
      if (typeof stopRhythmWheel === "function") stopRhythmWheel();
      audioEngine.stopPlayback();
      const baseMidi = parseInt(btn.dataset.playCofMod || "60", 10);
      const keyMode = btn.dataset.keyMode === "minor" ? "minor" : "major";
      const bassFor = m => midiToNote(m >= 58 ? m - 12 : m);
      const prog = keyMode === "minor"
        ? [
            { chord: [0, 3, 7], bass: 0 },
            { chord: [5, 8, 12], bass: 5 },
            { chord: [5, 7, 11, 14], bass: 10 },
            { chord: [3, 7, 12], bass: 3 }
          ]
        : [
            { chord: [0, 4, 7], bass: 0 },
            { chord: [0, 4, 9], bass: 9 },
            { chord: [0, 2, 6, 9], bass: 2 },
            { chord: [-1, 2, 7], bass: 7 }
          ];
      const currentId = audioEngine.playbackId;
      const baseAt = audioEngine.getAudioTime() + (audioEngine.getScheduleLookaheadSec?.() || 0.045);
      prog.forEach((step, idx) => {
        const delayMs = idx * 780;
        audioEngine.registerTimer(() => {
          if (audioEngine.playbackId !== currentId) return;
          const chordNotes = step.chord.map(o => midiToNote(baseMidi + o));
          const bassNote = bassFor(baseMidi + step.bass);
          audioEngine.playStep(chordNotes, idx === 3 ? 1.12 : 0.83, bassNote, "cadence", {
            atTime: baseAt + delayMs / 1000,
            phrase: sequencePhrasing("cadence", idx, prog.length),
            legato: "chord"
          });
        }, Math.max(0, delayMs - 85));
      });
    });
  });
}

/** Verbindet alle interaktiven Audio-Buttons im Wissens-Bereich. */
function bindKnowledgeAudioButtons(rootEl) {
  bindKnowledgeNavAndToolButtons(rootEl);
  bindKnowledgeProductionAudioButtons(rootEl);
  bindKnowledgeTabAndMelodyButtons(rootEl);
  bindKnowledgeCounterpointButtons(rootEl);
  bindKnowledgeIntervalAndNoteButtons(rootEl);
  bindKnowledgeCustomDemoButtons(rootEl);
  bindKnowledgeHarmonyAndModeButtons(rootEl);
  bindKnowledgeCircleAudioButtons(rootEl);
}
