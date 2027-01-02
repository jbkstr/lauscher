#!/usr/bin/env node
/**
 * Lauscher • Statische Seiten für Nachschlagewerk (/nachschlagewerk, /en/reference),
 * kostenlose Online-Werkzeuge (/werkzeuge, /en/tools) und Übungs-/Prüfungsbereiche (/ueben, /en/practice).
 *
 * - Nachschlagewerk & Instrumentenkunde (27 Module inkl. Notenschrift-Glossar) werden direkt aus den echten
 *   App-Renderern (KNOWLEDGE_REF_RENDERERS + renderKnowledgeRefInstrumentModule) erzeugt.
 * - Werkzeuge (10) & Übungs-/Prüfungsbereiche (8) entstehen aus knowledge-pages/content-pages.json mit direktem
 *   App-Einstieg (#go=tool/…, #go=category/…, #hw=path=…) und FAQPage-/WebApplication-/BreadcrumbList-JSON-LD.
 *
 * Läuft in .github/workflows/deploy.yml nach build-knowledge-pages.js und vor build-language-pages.py.
 *   node scripts/build-content-pages.js --site _site
 */
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { loadAppSandbox } = require("./tests/lib/sandbox");
const { buildStylesheet } = require("./build-knowledge-pages.js");

const ROOT = path.resolve(__dirname, "..");
const SITE = "https://lauscher.app/";
const PLAY_ICON = '<svg viewBox="0 0 11 13" aria-hidden="true"><path d="M0 0l11 6.5L0 13z"/></svg>';
const TOOL_BUTTONS = { "data-open-tuner": "tuner", "data-open-nashville-tool": "nashville", "data-open-capo-tool": "capo" };
const AUTHOR = { "@type": "Person", name: "Jens Strauch", url: `${SITE}imprint.html` };
const PUBLISHER = {
  "@type": "Organization",
  name: "Lauscher",
  url: SITE,
  logo: { "@type": "ImageObject", url: `${SITE}icons/icon-512.png` }
};
const OG_IMAGE = `${SITE}share-preview-knowledge.jpg`;

const UI = {
  de: {
    lang: "de", locale: "de_DE", altLocale: "en_US", app: "/",
    refFolder: "nachschlagewerk", toolFolder: "werkzeuge", practiceFolder: "ueben", knowledgeFolder: "wissen",
    legalBase: "/", legalSuffix: ".html", teachers: "/lehrkraefte", discover: "/entdecken", android: "/android",
    imageAlt: "Der Waschbär Lauschebär beim Lesen mit Notenlinien. Daneben steht: Lauscher.",
    languages: "Sprache", fine: "Kostenlos, ohne Konto, ohne Werbung und direkt im Browser.",
    refHubTitle: "Musiktheorie-Nachschlagewerk & Instrumentenkunde",
    refHubDesc: "27 kompakte Nachschlagewerke zu Intervallen, Akkorden, Kadenzen, Quintenzirkel, Notenschrift-Zeichen und Instrumentenkunde.",
    refCrumb: "Nachschlagewerk", refOpen: "In Lauscher mit Klang öffnen",
    refHint: "Die Hörbeispiele und interaktiven Ansichten spielen direkt in Lauscher.",
    toolHubTitle: "Kostenlose Online-Werkzeuge für Musiker",
    toolHubDesc: "10 kostenlose Musik-Werkzeuge ohne Werbung: Stimmgerät, Metronom, Quintenzirkel, Kapodaster-Rechner, Online-Klavier und mehr.",
    toolCrumb: "Werkzeuge", toolOpen: "Werkzeug in Lauscher öffnen",
    practiceHubTitle: "Gehörbildung & Prüfungen kostenlos üben",
    practiceHubDesc: "Strukturierte Übungsbereiche und Lernpfade für D1/D2/D3, Musik-Abitur, Aufnahmeprüfung Musikstudium, Chor, Intervalle und Rhythmus.",
    practiceCrumb: "Üben", practiceOpen: "Jetzt in Lauscher üben",
    featuresHeading: "Das kann das Werkzeug", stepsHeading: "So startest du in drei Schritten",
    practiceHeading: "Das trainierst du hier", faqHeading: "Häufige Fragen",
    tryTitle: "Direkt im Gehör trainieren", tryButton: "Passende Übung öffnen",
    tryText: label => `Dazu passt in Lauscher der Bereich „${label}“.`,
    relatedRefs: "Passendes im Nachschlagewerk", relatedArticles: "Vertiefende Artikel",
    allRefs: "Alle Nachschlagewerke ansehen", allTools: "Alle Werkzeuge ansehen", allPractice: "Alle Übungsbereiche ansehen",
    openInteractive: "Interaktive Ansicht in Lauscher öffnen →",
    footer: { app: "Web-App", knowledge: "Wissen", ref: "Nachschlagewerk", tools: "Werkzeuge", practice: "Üben", discover: "Entdecken", teachers: "Lehrkräfte", android: "Android-App", imprint: "Impressum", privacy: "Datenschutz", terms: "Nutzungsbedingungen", licenses: "Lizenzen" }
  },
  en: {
    lang: "en", locale: "en_US", altLocale: "de_DE", app: "/en",
    refFolder: "en/reference", toolFolder: "en/tools", practiceFolder: "en/practice", knowledgeFolder: "en/knowledge",
    legalBase: "/en/", legalSuffix: "", teachers: "/en/teachers", discover: "/en/discover", android: "/en/android",
    imageAlt: "Lauschebär the raccoon reading with music staves. Next to it: Lauscher.",
    languages: "Language", fine: "Free, no account, no ads, right in your browser.",
    refHubTitle: "Music theory reference & instrument guide",
    refHubDesc: "27 clear reference guides covering intervals, chords, cadences, circle of fifths, notation symbols and instruments.",
    refCrumb: "Reference", refOpen: "Open with audio in Lauscher",
    refHint: "Audio examples and interactive visuals play directly inside Lauscher.",
    toolHubTitle: "Free online music tools · No ads",
    toolHubDesc: "10 free ad-free browser tools for musicians: chromatic tuner, metronome, circle of fifths, capo calculator, piano and more.",
    toolCrumb: "Tools", toolOpen: "Open tool in Lauscher",
    practiceHubTitle: "Free ear training & music exam practice",
    practiceHubDesc: "Structured ear training paths and exercises for graded exams, conservatory auditions, choir, intervals, chords and rhythm.",
    practiceCrumb: "Practice", practiceOpen: "Start practicing in Lauscher",
    featuresHeading: "What’s included", stepsHeading: "Get started in three steps",
    practiceHeading: "What you’ll train", faqHeading: "Frequently asked questions",
    tryTitle: "Train your ear next", tryButton: "Open matching exercise",
    tryText: label => `In Lauscher, the matching section is “${label}”.`,
    relatedRefs: "Related reference guides", relatedArticles: "Related articles",
    allRefs: "See all reference guides", allTools: "See all tools", allPractice: "See all practice guides",
    openInteractive: "Open interactive view in Lauscher →",
    footer: { app: "Web app", knowledge: "Knowledge", ref: "Reference", tools: "Tools", practice: "Practice", discover: "Discover", teachers: "Teachers", android: "Android app", imprint: "Legal notice", privacy: "Privacy", terms: "Terms of use", licenses: "Licenses" }
  }
};

const escape = text => String(text || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const plain = html => String(html || "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

function fitTitle(raw) {
  const suffix = " • Lauscher";
  const clean = String(raw || "").trim();
  if (`${clean}${suffix}`.length <= 60) return `${clean}${suffix}`;
  for (const sep of [":", " – ", " · "]) {
    const idx = clean.indexOf(sep);
    if (idx >= 12 && `${clean.slice(0, idx).trim()}${suffix}`.length <= 60) {
      return `${clean.slice(0, idx).trim()}${suffix}`;
    }
  }
  let cut = clean;
  while (`${cut}…${suffix}`.length > 60 && cut.length > 12) {
    const sp = cut.lastIndexOf(" ");
    cut = sp >= 12 ? cut.slice(0, sp).replace(/[,;:–—·&+-]+$/, "").trim() : cut.slice(0, -1).trim();
  }
  return `${cut}…${suffix}`;
}

function buildLlmsTxt(refCfg, contentCfg, articlePagesCfg, maps) {
  const lines = [
    "# Lauscher",
    "",
    "> Free, ad-free, offline-capable ear training and music theory web app (and Android/iOS apps) with real instrument samples, 21 languages, zero sign-up and zero trackers.",
    "",
    "## Web App & Public Pages",
    `- [Lauscher Web App (DE)](${SITE}): Free ear training & music theory right in the browser`,
    `- [Lauscher Web App (EN)](${SITE}en): Free ear training & music theory in 21 languages`,
    `- [Discover Lauscher (DE)](${SITE}entdecken) / [(EN)](${SITE}en/discover): Six interactive listening comparisons`,
    `- [For Teachers (DE)](${SITE}lehrkraefte) / [(EN)](${SITE}en/teachers): Shareable homework links & QR codes without student accounts`,
    `- [Android App APK (DE)](${SITE}android) / [(EN)](${SITE}en/android): Direct signed APK download`,
    `- [Knowledge Articles (DE)](${SITE}wissen) / [(EN)](${SITE}en/knowledge): 34 illustrated ear-training and music theory articles in 21 languages`,
    "",
    "## Free Online Music Tools",
    ...contentCfg.tools.map(t => `- [${t.en.h1}](${SITE}en/tools/${t.en.slug}) / [DE](${SITE}werkzeuge/${t.de.slug}): ${t.en.desc}`),
    "",
    "## Ear Training & Exam Practice",
    ...contentCfg.practice.map(p => `- [${p.en.h1}](${SITE}en/practice/${p.en.slug}) / [DE](${SITE}ueben/${p.de.slug}): ${p.en.desc}`),
    "",
    "## Music Theory Reference & Instrument Guides",
    `- [All 27 Reference Guides (EN)](${SITE}en/reference) / [(DE)](${SITE}nachschlagewerk)`,
    ...Object.entries(refCfg.refs).map(([_id, r]) => `- [${r.en[1]}](${SITE}en/reference/${r.en[0]}) / [DE](${SITE}nachschlagewerk/${r.de[0]}): ${r.en[2]}`),
    "",
    "## Knowledge Articles (34 Articles in 21 Languages)",
    ...Object.entries(articlePagesCfg).map(([id, entry]) => {
      const title = maps.articleTitles.en[id]?.title || entry.en[1] || entry.en[0];
      return `- [${title}](${SITE}en/knowledge/${entry.en[0]}) / [DE](${SITE}wissen/${entry.de[0]})`;
    }),
    ""
  ];
  return lines.join("\n");
}

function renderShell({ lang, cssHref, title, description, address, other, ogType, main, hero, data, published, modified }) {
  const t = UI[lang];
  const deAddr = lang === "de" ? address : other;
  const enAddr = lang === "en" ? address : other;
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  const artMeta = ogType === "article" && modified
    ? `\n  <meta property="article:published_time" content="${published || modified}">\n  <meta property="article:modified_time" content="${modified}">`
    : "";
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'none'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" type="image/png" sizes="32x32" href="/icons/favicon-32-v3.png">
  <link rel="icon" type="image/png" sizes="64x64" href="/icons/favicon-64-v3.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon-v3.png">
  <link rel="preload" href="/css/fonts/LauscherDisplay/LauscherDisplay-Bold.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/css/fonts/LauscherSans/LauscherSans-Regular.woff2" as="font" type="font/woff2" crossorigin>
  <title>${escape(title)}</title>
  <meta name="description" content="${escape(description)}">
  <link rel="canonical" href="${SITE}${address}">
  <link rel="alternate" hreflang="de" href="${SITE}${deAddr}">
  <link rel="alternate" hreflang="en" href="${SITE}${enAddr}">
  <link rel="alternate" hreflang="x-default" href="${SITE}${enAddr}">
  <meta property="og:type" content="${ogType}">
  <meta property="og:site_name" content="Lauscher">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:url" content="${SITE}${address}">
  <meta property="og:locale" content="${t.locale}">
  <meta property="og:locale:alternate" content="${t.altLocale}">${artMeta}
  <meta property="og:image" content="${OG_IMAGE}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${escape(t.imageAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${json}</script>
  <!-- Automatisch erzeugt von scripts/build-content-pages.js -->
  <link rel="stylesheet" href="/${cssHref}">
</head>
<body>
  <header class="hero">
    <div class="band top">
      <a class="brand" href="${t.app}"><img src="/css/icons/app-icon.jpg" alt="" width="40" height="40">Lauscher</a>
      <nav aria-label="${t.languages}">
        <a href="/${deAddr}" lang="de" hreflang="de"${lang === "de" ? ' aria-current="true"' : ""}>Deutsch</a>
        <a href="/${enAddr}" lang="en" hreflang="en"${lang === "en" ? ' aria-current="true"' : ""}>English</a>
      </nav>
    </div>
    <div class="band head">
${hero}
    </div>
  </header>

  <main class="band">
${main}
  </main>

  <footer class="band">
    <a href="${t.app}">${t.footer.app}</a>
    <a href="/${t.knowledgeFolder}">${t.footer.knowledge}</a>
    <a href="/${t.refFolder}">${t.footer.ref}</a>
    <a href="/${t.toolFolder}">${t.footer.tools}</a>
    <a href="/${t.practiceFolder}">${t.footer.practice}</a>
    <a href="${t.discover}">${t.footer.discover}</a>
    <a href="${t.teachers}">${t.footer.teachers}</a>
    <a href="${t.android}">${t.footer.android}</a>
${["imprint", "privacy", "terms", "licenses"].map(name => `    <a href="${t.legalBase}${name}${t.legalSuffix}">${t.footer[name]}</a>`).join("\n")}
  </footer>
</body>
</html>
`;
}

/** Bereinigt gerendertes Nachschlagewerk-HTML für JS-freie Seiten (keine Buttons, Inputs, Canvases oder Sprünge in Headings). */
function sanitizeRefHtml(rawHtml, refKey, lang, maps) {
  const t = UI[lang];
  let html = String(rawHtml || "");
  // Interaktive Eingabefelder, Selects, Filter-Leisten & Canvases durch ruhigen App-Hinweis ersetzen
  html = html.replace(/<div[^>]*class="[^"]*(?:k-filter-row|k-search-row|wave-vis-controls|k-symbols-controls)[^"]*"[^>]*>[\s\S]*?<\/div>/g, "");
  html = html.replace(/<canvas\b[^>]*>[\s\S]*?<\/canvas>/g, `<p class="ref-note"><a href="${t.app}#go=ref/${refKey}">${t.openInteractive}</a></p>`);
  html = html.replace(/<input\b[^>]*>/g, "");
  html = html.replace(/<select\b[^>]*>[\s\S]*?<\/select>/g, "");
  html = html.replace(/<button\b([^>]*)>([\s\S]*?)<\/button>/g, (_src, attrs, inner) => {
    const label = inner.replace(/^\s*▶\s*/, "").trim();
    const artId = attrs.match(/data-open-article-link="([^"]+)"/)?.[1];
    if (artId && maps.articleSlugs[lang][artId]) {
      return `<a class="more" href="/${t.knowledgeFolder}/${maps.articleSlugs[lang][artId]}">${label}</a>`;
    }
    const targetRef = attrs.match(/data-jump-ref="([^"]+)"/)?.[1];
    if (targetRef && maps.refSlugs[lang][targetRef]) {
      return `<a class="more" href="/${t.refFolder}/${maps.refSlugs[lang][targetRef]}">${label}</a>`;
    }
    const toolId = attrs.match(/data-open-tool="([^"]+)"/)?.[1] || Object.entries(TOOL_BUTTONS).find(([k]) => attrs.includes(k))?.[1];
    if (toolId && maps.toolSlugs[lang][toolId]) {
      return `<a class="more" href="/${t.toolFolder}/${maps.toolSlugs[lang][toolId]}">${label}</a>`;
    }
    if (/\sdata-play-|\sdata-audio|\sdata-demo|\sdata-symbol-play/.test(attrs) || inner.includes("▶")) {
      return `<a class="play" href="${t.app}#go=ref/${refKey}">${PLAY_ICON}${label || (lang === "de" ? "Anhören" : "Listen")}</a>`;
    }
    // Reine UI-Filter-/Toggle-Knöpfe ohne Ziel entfernen
    return "";
  });
  // Event-Handler-Attribute entfernen (CSP)
  html = html.replace(/\son[a-z]+="[^"]*"/gi, "");
  // Überschriften ohne Ebenensprung ab h2
  let level = 1;
  html = html.replace(/<h([1-6])([^>]*)>([\s\S]*?)<\/h\1>/g, (_m, own, rest, inner) => {
    const target = Math.max(2, Math.min(Number(own), level + 1));
    level = target;
    return `<h${target}${rest}>${inner}</h${target}>`;
  });
  const words = plain(html).split(" ").filter(Boolean).length;
  return { html: html.trim(), words };
}

function buildContentPages() {
  const sheet = buildStylesheet();
  const refCfg = JSON.parse(fs.readFileSync(path.join(ROOT, "knowledge-pages/reference-pages.json"), "utf8"));
  const contentCfg = JSON.parse(fs.readFileSync(path.join(ROOT, "knowledge-pages/content-pages.json"), "utf8"));
  const articlePagesCfg = JSON.parse(fs.readFileSync(path.join(ROOT, "knowledge-pages/pages.json"), "utf8"));

  const app = loadAppSandbox();
  const get = name => vm.runInContext(name, app);
  const renderers = get("KNOWLEDGE_REF_RENDERERS");
  const refTrainMap = get("KNOWLEDGE_REF_TRAIN_CATEGORY");

  const maps = {
    articleSlugs: { de: {}, en: {} },
    articleTitles: { de: {}, en: {} },
    refSlugs: { de: {}, en: {} },
    toolSlugs: { de: {}, en: {} }
  };
  for (const [id, entry] of Object.entries(articlePagesCfg)) {
    maps.articleSlugs.de[id] = entry.de[0];
    maps.articleSlugs.en[id] = entry.en[0];
  }
  for (const [id, entry] of Object.entries(refCfg.refs)) {
    maps.refSlugs.de[id] = entry.de[0];
    maps.refSlugs.en[id] = entry.en[0];
  }
  for (const tool of contentCfg.tools) {
    maps.toolSlugs.de[tool.id] = tool.de.slug;
    maps.toolSlugs.en[tool.id] = tool.en.slug;
  }

  const pages = [];
  for (const lang of ["de", "en"]) {
    const t = UI[lang];
    const otherLang = lang === "de" ? "en" : "de";
    const ot = UI[otherLang];
    app.getAppLanguage = () => lang;
    const state = get("state");
    state.settings.language = lang;
    state.profile.notation = app.getLanguageConfig(lang).defaultNotation;
    for (const art of app.getLocalizedKnowledgeArticles()) {
      maps.articleTitles[lang][art.id] = { title: art.title, subtitle: art.subtitle };
    }

    const crumb = (pos, name, addr) => ({ "@type": "ListItem", position: pos, name, item: SITE + addr });
    const homeCrumb = crumb(1, "Lauscher", t.app === "/" ? "" : t.app.slice(1));
    const add = (address, opts) => pages.push({
      address,
      lang,
      file: `${address}.html`,
      lastmod: opts.modified || "",
      html: renderShell({ lang, cssHref: sheet.file, address, ...opts })
    });

    // ---------- P12: Nachschlagewerk, Instrumentenkunde & Notenschrift-Glossar ----------
    const refHubCrumb = crumb(2, t.refCrumb, t.refFolder);
    const refLatest = Object.values(refCfg.refs).map(r => r.modified).sort().at(-1) || "2027-01-02";
    const allRefIds = refCfg.groups.flatMap(g => g.ids);

    add(t.refFolder, {
      title: fitTitle(t.refHubTitle),
      description: t.refHubDesc,
      other: ot.refFolder,
      ogType: "website",
      modified: refLatest,
      data: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "CollectionPage",
            name: t.refHubTitle,
            description: t.refHubDesc,
            url: SITE + t.refFolder,
            inLanguage: lang,
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: allRefIds.length,
              itemListElement: allRefIds.map((id, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                name: refCfg.refs[id][lang][1],
                url: `${SITE}${t.refFolder}/${refCfg.refs[id][lang][0]}`
              }))
            }
          },
          { "@type": "BreadcrumbList", itemListElement: [homeCrumb, refHubCrumb] }
        ]
      },
      hero: `      <h1>${escape(t.refHubTitle)}</h1>
      <p class="sub">${escape(t.refHubDesc)}</p>
      <a class="go" href="${t.app}">${escape(t.refOpen)}</a>
      <p class="fine">${escape(t.fine)}</p>`,
      main: refCfg.groups.map(group => `    <section class="list">
      <h2>${escape(group[lang])}</h2>
      <ul>
${group.ids.map(id => {
  const [slug, title, desc] = refCfg.refs[id][lang];
  return `        <li><a href="/${t.refFolder}/${slug}"><b>${escape(title)}</b><span>${escape(desc)}</span></a></li>`;
}).join("\n")}
      </ul>
    </section>`).join("\n")
    });

    for (const group of refCfg.groups) {
      group.ids.forEach((refKey, idx) => {
        const entry = refCfg.refs[refKey];
        const [slug, h1, desc] = entry[lang];
        const otherSlug = entry[otherLang][0];
        const address = `${t.refFolder}/${slug}`;
        const box = { innerHTML: "", appendChild() {}, querySelectorAll: () => [], querySelector: () => null, addEventListener() {} };
        if (renderers[refKey]) renderers[refKey](box);
        else app.renderKnowledgeRefInstrumentModule(box, refKey);
        // In der App tippt man die Zeichen durch, hier stehen alle als Karten
        if (entry.isGlossary) box.innerHTML = `<div class="knowledge-list">${app.renderNotationSymbolsReferenceHTML("all", "", { allCards: true })}</div>`;
        const body = sanitizeRefHtml(box.innerHTML, refKey, lang, maps);
        const trainTarget = app.resolveTrainEarTarget(refTrainMap[refKey]);
        const exerciseLabel = trainTarget ? app.getTrainEarTargetLabel(trainTarget.category, trainTarget.sectionId) : "";
        const exerciseHref = trainTarget ? `${t.app}#go=category/${trainTarget.category}` : `${t.app}#go=ref/${refKey}`;
        const siblings = [1, 2, 3].map(step => group.ids[(idx + step) % group.ids.length]).filter(id => id !== refKey);

        const mainSchema = entry.isGlossary
          ? {
              "@type": "DefinedTermSet",
              name: h1,
              description: desc,
              url: SITE + address,
              inLanguage: lang
            }
          : {
              "@type": "Article",
              headline: h1,
              description: desc,
              url: SITE + address,
              mainEntityOfPage: { "@type": "WebPage", "@id": SITE + address },
              inLanguage: lang,
              articleSection: group[lang],
              wordCount: body.words,
              image: OG_IMAGE,
              isAccessibleForFree: true,
              datePublished: entry.modified,
              dateModified: entry.modified,
              author: AUTHOR,
              publisher: PUBLISHER
            };

        add(address, {
          title: fitTitle(h1),
          description: desc,
          other: `${ot.refFolder}/${otherSlug}`,
          ogType: "article",
          published: entry.modified,
          modified: entry.modified,
          data: {
            "@context": "https://schema.org",
            "@graph": [
              mainSchema,
              { "@type": "BreadcrumbList", itemListElement: [homeCrumb, refHubCrumb, crumb(3, h1, address)] }
            ]
          },
          hero: `      <a class="up" href="/${t.refFolder}">${escape(t.refCrumb)}</a>
      <h1>${escape(h1)}</h1>
      <p class="sub">${escape(desc)}</p>
      <a class="go" href="${t.app}#go=ref/${refKey}">${escape(t.refOpen)}</a>
      <p class="fine">${escape(t.fine)}</p>`,
          main: `    <p class="hint">${PLAY_ICON}${escape(t.refHint)}</p>
    <article>${body.html}</article>
    <aside class="try">
      <h2>${escape(t.tryTitle)}</h2>
      <p>${escape(exerciseLabel ? t.tryText(exerciseLabel) : t.refHint)}</p>
      <a class="go" href="${exerciseHref}">${escape(exerciseLabel ? t.tryButton : t.refOpen)}</a>
      <img src="/teachers-page/bear-reading.webp" alt="" width="150" height="150" loading="lazy">
    </aside>
    <section class="list">
      <h2>${escape(t.relatedRefs)}</h2>
      <ul>
${siblings.map(id => {
  const [s, sTitle, sDesc] = refCfg.refs[id][lang];
  return `        <li><a href="/${t.refFolder}/${s}"><b>${escape(sTitle)}</b><span>${escape(sDesc)}</span></a></li>`;
}).join("\n")}
      </ul>
      <a class="all" href="/${t.refFolder}">${escape(t.allRefs)}</a>
    </section>`
        });
      });
    }

    // ---------- P13a: Online-Werkzeuge ----------
    const toolHubCrumb = crumb(2, t.toolCrumb, t.toolFolder);
    add(t.toolFolder, {
      title: fitTitle(t.toolHubTitle),
      description: t.toolHubDesc,
      other: ot.toolFolder,
      ogType: "website",
      modified: "2027-01-02",
      data: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "CollectionPage",
            name: t.toolHubTitle,
            description: t.toolHubDesc,
            url: SITE + t.toolFolder,
            inLanguage: lang,
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: contentCfg.tools.length,
              itemListElement: contentCfg.tools.map((tool, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                name: tool[lang].h1,
                url: `${SITE}${t.toolFolder}/${tool[lang].slug}`
              }))
            }
          },
          { "@type": "BreadcrumbList", itemListElement: [homeCrumb, toolHubCrumb] }
        ]
      },
      hero: `      <h1>${escape(t.toolHubTitle)}</h1>
      <p class="sub">${escape(t.toolHubDesc)}</p>
      <a class="go" href="${t.app}">${escape(t.toolOpen)}</a>
      <p class="fine">${escape(t.fine)}</p>`,
      main: `    <section class="list">
      <h2>${escape(t.toolCrumb)}</h2>
      <ul>
${contentCfg.tools.map(tool => `        <li><a href="/${t.toolFolder}/${tool[lang].slug}"><b>${escape(tool[lang].h1)}</b><span>${escape(tool[lang].desc)}</span></a></li>`).join("\n")}
      </ul>
    </section>`
    });

    for (const tool of contentCfg.tools) {
      const copy = tool[lang];
      const otherCopy = tool[otherLang];
      const address = `${t.toolFolder}/${copy.slug}`;
      const relRefs = (tool.refs || []).filter(id => refCfg.refs[id]);
      const relArts = (tool.articles || []).filter(id => maps.articleSlugs[lang][id]);
      add(address, {
        title: fitTitle(copy.title),
        description: copy.desc,
        other: `${ot.toolFolder}/${otherCopy.slug}`,
        ogType: "website",
        modified: "2027-01-02",
        data: {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebApplication",
              name: copy.h1,
              description: copy.desc,
              url: SITE + address,
              inLanguage: lang,
              applicationCategory: "MusicApplication",
              operatingSystem: "Any",
              isAccessibleForFree: true,
              offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" }
            },
            { "@type": "BreadcrumbList", itemListElement: [homeCrumb, toolHubCrumb, crumb(3, copy.h1, address)] },
            {
              "@type": "FAQPage",
              inLanguage: lang,
              mainEntity: copy.faqs.map(([q, a]) => ({
                "@type": "Question",
                name: q,
                acceptedAnswer: { "@type": "Answer", text: a }
              }))
            }
          ]
        },
        hero: `      <a class="up" href="/${t.toolFolder}">${escape(t.toolCrumb)}</a>
      <h1>${escape(copy.h1)}</h1>
      <p class="sub">${escape(copy.lead)}</p>
      <a class="go" href="${t.app}${tool.go}">${escape(t.toolOpen)}</a>
      <p class="fine">${escape(t.fine)}</p>`,
        main: `    <section class="content-section">
      <h2>${escape(t.featuresHeading)}</h2>
      <ul>
${copy.bullets.map(b => `        <li>${escape(b)}</li>`).join("\n")}
      </ul>
    </section>
    <section class="content-section">
      <h2>${escape(t.stepsHeading)}</h2>
      <ol>
${copy.steps.map(s => `        <li>${escape(s)}</li>`).join("\n")}
      </ol>
    </section>
    <section class="content-section">
      <h2>${escape(t.faqHeading)}</h2>
      <dl class="faq-list">
${copy.faqs.map(([q, a]) => `        <div class="faq-item"><dt>${escape(q)}</dt><dd>${escape(a)}</dd></div>`).join("\n")}
      </dl>
    </section>
    <aside class="try">
      <h2>${escape(copy.h1)}</h2>
      <p>${escape(t.fine)}</p>
      <a class="go" href="${t.app}${tool.go}">${escape(t.toolOpen)}</a>
      <img src="/teachers-page/bear-reading.webp" alt="" width="150" height="150" loading="lazy">
    </aside>
    <section class="list">
      <h2>${escape(t.relatedRefs)}</h2>
      <ul>
${relRefs.map(id => `        <li><a href="/${t.refFolder}/${refCfg.refs[id][lang][0]}"><b>${escape(refCfg.refs[id][lang][1])}</b><span>${escape(refCfg.refs[id][lang][2])}</span></a></li>`).join("\n")}
${relArts.map(id => `        <li><a href="/${t.knowledgeFolder}/${maps.articleSlugs[lang][id]}"><b>${escape(maps.articleTitles[lang][id].title)}</b><span>${escape(maps.articleTitles[lang][id].subtitle)}</span></a></li>`).join("\n")}
      </ul>
      <a class="all" href="/${t.toolFolder}">${escape(t.allTools)}</a>
    </section>`
      });
    }

    // ---------- P13b: Üben & Prüfungen ----------
    const practiceHubCrumb = crumb(2, t.practiceCrumb, t.practiceFolder);
    add(t.practiceFolder, {
      title: fitTitle(t.practiceHubTitle),
      description: t.practiceHubDesc,
      other: ot.practiceFolder,
      ogType: "website",
      modified: "2027-01-02",
      data: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "CollectionPage",
            name: t.practiceHubTitle,
            description: t.practiceHubDesc,
            url: SITE + t.practiceFolder,
            inLanguage: lang,
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: contentCfg.practice.length,
              itemListElement: contentCfg.practice.map((item, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                name: item[lang].h1,
                url: `${SITE}${t.practiceFolder}/${item[lang].slug}`
              }))
            }
          },
          { "@type": "BreadcrumbList", itemListElement: [homeCrumb, practiceHubCrumb] }
        ]
      },
      hero: `      <h1>${escape(t.practiceHubTitle)}</h1>
      <p class="sub">${escape(t.practiceHubDesc)}</p>
      <a class="go" href="${t.app}">${escape(t.practiceOpen)}</a>
      <p class="fine">${escape(t.fine)}</p>`,
      main: `    <section class="list">
      <h2>${escape(t.practiceCrumb)}</h2>
      <ul>
${contentCfg.practice.map(item => `        <li><a href="/${t.practiceFolder}/${item[lang].slug}"><b>${escape(item[lang].h1)}</b><span>${escape(item[lang].desc)}</span></a></li>`).join("\n")}
      </ul>
    </section>`
    });

    for (const item of contentCfg.practice) {
      const copy = item[lang];
      const otherCopy = item[otherLang];
      const address = `${t.practiceFolder}/${copy.slug}`;
      const relRefs = (item.refs || []).filter(id => refCfg.refs[id]);
      const relArts = (item.articles || []).filter(id => maps.articleSlugs[lang][id]);
      const ctaButtons = item.extraLinks
        ? `<div class="cta-row">${item.extraLinks.map((lnk, i) => `<a class="go${i > 0 ? " secondary" : ""}" href="${t.app}${lnk.go}">${escape(lnk[lang])}</a>`).join("")}</div>`
        : `<a class="go" href="${t.app}${item.go}">${escape(t.practiceOpen)}</a>`;

      add(address, {
        title: fitTitle(copy.title),
        description: copy.desc,
        other: `${ot.practiceFolder}/${otherCopy.slug}`,
        ogType: "website",
        modified: "2027-01-02",
        data: {
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "WebPage", name: copy.h1, description: copy.desc, url: SITE + address, inLanguage: lang },
            { "@type": "BreadcrumbList", itemListElement: [homeCrumb, practiceHubCrumb, crumb(3, copy.h1, address)] },
            {
              "@type": "FAQPage",
              inLanguage: lang,
              mainEntity: copy.faqs.map(([q, a]) => ({
                "@type": "Question",
                name: q,
                acceptedAnswer: { "@type": "Answer", text: a }
              }))
            }
          ]
        },
        hero: `      <a class="up" href="/${t.practiceFolder}">${escape(t.practiceCrumb)}</a>
      <h1>${escape(copy.h1)}</h1>
      <p class="sub">${escape(copy.lead)}</p>
      ${ctaButtons}
      <p class="fine">${escape(t.fine)}</p>`,
        main: `    <section class="content-section">
      <h2>${escape(t.practiceHeading)}</h2>
      <ul>
${copy.bullets.map(b => `        <li>${escape(b)}</li>`).join("\n")}
      </ul>
    </section>
    <section class="content-section">
      <h2>${escape(t.faqHeading)}</h2>
      <dl class="faq-list">
${copy.faqs.map(([q, a]) => `        <div class="faq-item"><dt>${escape(q)}</dt><dd>${escape(a)}</dd></div>`).join("\n")}
      </dl>
    </section>
    <aside class="try">
      <h2>${escape(t.tryTitle)}</h2>
      <p>${escape(t.fine)}</p>
      <a class="go" href="${t.app}${item.go}">${escape(t.practiceOpen)}</a>
      <img src="/teachers-page/bear-reading.webp" alt="" width="150" height="150" loading="lazy">
    </aside>
    <section class="list">
      <h2>${escape(t.relatedArticles)}</h2>
      <ul>
${relRefs.map(id => `        <li><a href="/${t.refFolder}/${refCfg.refs[id][lang][0]}"><b>${escape(refCfg.refs[id][lang][1])}</b><span>${escape(refCfg.refs[id][lang][2])}</span></a></li>`).join("\n")}
${relArts.map(id => `        <li><a href="/${t.knowledgeFolder}/${maps.articleSlugs[lang][id]}"><b>${escape(maps.articleTitles[lang][id].title)}</b><span>${escape(maps.articleTitles[lang][id].subtitle)}</span></a></li>`).join("\n")}
      </ul>
      <a class="all" href="/${t.practiceFolder}">${escape(t.allPractice)}</a>
    </section>`
      });
    }
  }

  pages.cssFile = sheet.file;
  pages.cssContent = sheet.css;
  pages.llmsTxt = buildLlmsTxt(refCfg, contentCfg, articlePagesCfg, maps);
  return pages;
}

function main() {
  const site = process.argv[process.argv.indexOf("--site") + 1];
  if (!process.argv.includes("--site") || !site) throw new Error("Aufruf: node scripts/build-content-pages.js --site _site");
  const pages = buildContentPages();
  const cssTarget = path.join(site, pages.cssFile);
  if (!fs.existsSync(cssTarget)) {
    fs.mkdirSync(path.dirname(cssTarget), { recursive: true });
    fs.writeFileSync(cssTarget, pages.cssContent, "utf8");
  }
  for (const { file, html } of pages) {
    const target = path.join(site, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, html);
  }
  fs.writeFileSync(path.join(site, "llms.txt"), pages.llmsTxt, "utf8");
  const rewrites = pages.map(({ address, file }) => `/${address} /${file} 200\n`);
  fs.appendFileSync(path.join(site, "_redirects"), rewrites.join(""));
  console.log(`✓ ${pages.length} Nachschlagewerk-, Werkzeug- & Übungsseiten (DE + EN) + llms.txt`);
}

if (require.main === module) main();
else module.exports = { buildContentPages };
