#!/usr/bin/env node
/**
 * Lauscher • Wissensartikel als eigene Seiten für lauscher.app (/wissen/…, /<lang>/knowledge/…) in allen 21 Sprachen
 *
 * In der App liegen die Artikel in Skripten, Suchmaschinen sehen sie dort nicht. Dieses Skript schreibt aus denselben Texten
 * (knowledge/articles) je Artikel und Sprache eine statische Seite plus 21 Übersichten. Im Repo liegen sie nicht.
 * Adresse, Titel und Daten für Suchmaschinen: knowledge-pages/pages.json + locales.json, Aussehen: knowledge-pages/page.css.
 *
 * Klänge spielt nur die App. Hörknöpfe werden deshalb zu Links „#go=…“, die den Artikel dort an derselben Stelle öffnen
 * (captureGoTarget in js/onboarding.js).
 *
 * Läuft in .github/workflows/deploy.yml vor build-language-pages.py, das aus _redirects die Sitemap erzeugt.
 *   node scripts/build-knowledge-pages.js --site _site
 */
"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { loadAppSandbox } = require("./tests/lib/sandbox");

const ROOT = path.resolve(__dirname, "..");
const SITE = "https://lauscher.app/";
const PLAY_ICON = '<svg viewBox="0 0 11 13" aria-hidden="true"><path d="M0 0l11 6.5L0 13z"/></svg>';
// Welche App-Ansicht zu welchem Werkzeug-Knopf gehört (GO_TOOLS in js/onboarding.js)
const TOOL_BUTTONS = { "data-open-tuner": "tuner", "data-open-nashville-tool": "nashville", "data-open-capo-tool": "capo" };
const AUTHOR = { "@type": "Person", name: "Jens Strauch", url: `${SITE}imprint.html` };
const PUBLISHER = {
  "@type": "Organization",
  name: "Lauscher",
  url: SITE,
  logo: { "@type": "ImageObject", url: `${SITE}icons/icon-512.png` }
};
const OG_IMAGE = `${SITE}share-preview-knowledge.jpg`;
const LANGUAGES = JSON.parse(fs.readFileSync(path.join(ROOT, "knowledge-pages/locales.json"), "utf8"));
const LANG_CODES = Object.keys(LANGUAGES);
const REF_PAGES = JSON.parse(fs.readFileSync(path.join(ROOT, "knowledge-pages/reference-pages.json"), "utf8")).refs;
const CONTENT_TOOLS = JSON.parse(fs.readFileSync(path.join(ROOT, "knowledge-pages/content-pages.json"), "utf8")).tools;
const TOOL_SLUG_BY_ID = {
  de: Object.fromEntries(CONTENT_TOOLS.map(t => [t.id, t.de.slug])),
  en: Object.fromEntries(CONTENT_TOOLS.map(t => [t.id, t.en.slug]))
};

const escape = text => String(text).replace(/[&<>"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[char]);
const plain = html => html.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const sentence = text => /[.!?。؟]$/.test(text) ? text : `${text}.`;
// Gleiche Überschrift im Artikel und darüber: nur einmal zeigen
const sameText = (a, b) => b.toLowerCase().startsWith(a.toLowerCase().replace(/[?!.؟]$/, ""));

function describeArticle(text, fullSuffix, shortSuffix) {
  const full = `${text} ${fullSuffix}`;
  if (escape(full).length <= 160) return full;
  const compact = `${text} ${shortSuffix}`;
  if (escape(compact).length <= 160) return compact;
  if (escape(text).length <= 160) return text;
  let cut = text;
  while (escape(`${cut}…`).length > 160 && cut.length > 20) cut = cut.slice(0, -1).trim();
  return `${cut}…`;
}

/** Kürzt zu lange Suchtitel sauber auf ≤ 60 Zeichen inkl. „ • Lauscher“ (auch HTML-escaped). */
function fitSearchTitle(raw, suffix = " • Lauscher") {
  const clean = String(raw || "").trim();
  if (escape(`${clean}${suffix}`).length <= 60) return `${clean}${suffix}`;
  // Zuerst am Trenner (: / – / — / ?) vor der Grenze kürzen
  for (const sep of [":", " – ", " — ", "?", "؟", "："]) {
    const idx = clean.indexOf(sep);
    if (idx >= 12) {
      const cut = clean.slice(0, idx + (sep === "?" || sep === "؟" ? 1 : 0)).trim();
      if (escape(`${cut}${suffix}`).length <= 60) return `${cut}${suffix}`;
    }
  }
  let cut = clean;
  while (escape(`${cut}…${suffix}`).length > 60 && cut.length > 12) {
    const sp = cut.lastIndexOf(" ");
    cut = sp >= 12 ? cut.slice(0, sp).replace(/[,;:–—-]+$/, "").trim() : cut.slice(0, -1).trim();
  }
  return `${cut}…${suffix}`;
}

/** Konservatives CSS-Minifizieren (behält calc()-Leerzeichen um + und - bei). */
function minifyCss(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s*\n\s*/g, "")
    .replace(/\s*([{}:;,])\s*/g, "$1")
    .replace(/;}/g, "}")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function buildStylesheet() {
  const raw = fs.readFileSync(path.join(ROOT, "knowledge-pages/page.css"), "utf8");
  const css = minifyCss(raw);
  const hash = crypto.createHash("sha256").update(css).digest("hex").slice(0, 8);
  return { file: `knowledge-pages/page.${hash}.css`, css };
}

/** Liest alle 34 Artikel in allen 21 Sprachen aus der App. */
function readArticles() {
  const app = loadAppSandbox();
  const get = name => vm.runInContext(name, app);
  const pages = JSON.parse(fs.readFileSync(path.join(ROOT, "knowledge-pages/pages.json"), "utf8"));
  const result = {};
  for (const lang of LANG_CODES) {
    app.getAppLanguage = () => lang;
    const state = get("state");
    state.settings.language = lang;
    state.profile.notation = app.getLanguageConfig(lang).defaultNotation;
    const byId = new Map(app.getLocalizedKnowledgeArticles().map(article => [article.id, article]));
    const groups = get("KNOWLEDGE_ARTICLE_GROUPS").map(group => ({
      title: group.getTitle(),
      articles: [...group.ids].filter(id => byId.has(id)).map(id => {
        const article = byId.get(id);
        const entry = pages[id];
        if (!entry || !entry.de || !entry.en) {
          throw new Error(`knowledge-pages/pages.json: ${id} braucht de und en`);
        }
        if (!/^\d{4}-\d{2}-\d{2}$/.test(entry.published || "") || !/^\d{4}-\d{2}-\d{2}$/.test(entry.modified || "")) {
          throw new Error(`knowledge-pages/pages.json: ${id} braucht published und modified (JJJJ-MM-TT)`);
        }
        const page = entry[lang] || [entry.en[0]];
        const target = app.resolveTrainEarTarget(get("KNOWLEDGE_ARTICLE_TRAIN_CATEGORY")[id]);
        byId.delete(id);
        return {
          id, title: article.title, subtitle: article.subtitle, slug: page[0], searchTitle: page[1] || article.title,
          customDesc: entry.description?.[lang] || "",
          related: Array.isArray(entry.related) ? entry.related : null,
          published: entry.published, modified: entry.modified,
          exercise: target ? app.getTrainEarTargetLabel(target.category, target.sectionId) : "",
          html: article.render()
            .replace(/<div data-tab-figure="(\w+)"><\/div>/g, (_, key) => `<div data-tab-figure>${app.buildTablatureExampleSVG(key)}</div>`)
            .replace(/<div data-comping-figure="(\w+)"(?: data-comping-start="(\d)")?><\/div>/g, (_, key, start = "0") =>
              `<div data-comping-figure><div class="comping-chords">${get("PIANO_COMPING_CHORDS").map((_chord, i) =>
                `<button class="${i === Number(start) ? "is-shown" : ""}" data-same-example>${app.getPianoCompingSymbol(key, i)}</button>`).join("")
              }</div>${app.buildPianoCompingBarHTML(key, Number(start))}</div>`)
        };
      })
    }));
    if (byId.size) throw new Error(`KNOWLEDGE_ARTICLE_GROUPS: ${[...byId.keys()].join(", ")} steht in keiner Gruppe`);
    result[lang] = groups;
  }
  return result;
}

/** Knöpfe der App werden zu Links: Hörbeispiele und Werkzeuge in die App, Querverweise zur anderen Seite. */
function buildBody(article, lang, slugs) {
  const { app, folder, listen } = LANGUAGES[lang];
  let example = -1;
  const html = article.html.replace(/<button\b([^>]*)>([\s\S]*?)<\/button>/g, (source, attributes, inner) => {
    // Hier spielt nichts ab, der Link führt zum Beispiel
    const action = inner.replace(/^\s*▶\s*/, "").replace(/(<span class="demo-action">)(?:Abspielen|Play)(<\/span>)/, `$1${listen}$2`).trim();
    const label = attributes.includes("form-demo") ? action : action.replace(/<span class="demo-action">([^<]*)<\/span>/, "$1");
    const classes = (attributes.match(/class="([^"]*)"/)?.[1] || "").replace("btn-tool", "").trim();
    const counted = attributes.includes("data-counted") ? " data-counted" : "";
    const play = go => `<a class="play${classes ? ` ${classes}` : ""}"${counted} href="${app}#go=${go}">${PLAY_ICON}${label}</a>`;
    // Gezählt wird wie in der App: openGoTarget (js/onboarding.js) sucht den n-ten Knopf mit data-play-…
    if (attributes.includes("data-same-example")) return `<a class="play ${classes}" href="${app}#go=article/${article.id}/${example + 1}">${label}</a>`;
    if (/\sdata-play-/.test(attributes)) return play(`article/${article.id}/${++example}`);
    const link = attributes.match(/data-open-article-link="([^"]+)"/)?.[1];
    if (link) return `<a class="more" href="/${folder}/${slugs[link]}">${label}</a>`;
    const ref = attributes.match(/data-jump-ref="([^"]+)"/)?.[1];
    if (ref) {
      const refEntry = REF_PAGES[ref];
      if (refEntry && (lang === "de" || lang === "en")) {
        const refFolder = lang === "de" ? "nachschlagewerk" : "en/reference";
        return `<a class="more" href="/${refFolder}/${refEntry[lang][0]}">${label}</a>`;
      }
      return `<a class="more" href="${app}#go=ref/${ref}">${label}</a>`;
    }
    const tool = attributes.match(/data-open-tool="([^"]+)"/)?.[1] || Object.entries(TOOL_BUTTONS).find(([name]) => attributes.includes(name))?.[1];
    if (tool) {
      if ((lang === "de" || lang === "en") && TOOL_SLUG_BY_ID[lang][tool]) {
        const toolFolder = lang === "de" ? "werkzeuge" : "en/tools";
        return `<a class="more" href="/${toolFolder}/${TOOL_SLUG_BY_ID[lang][tool]}">${label}</a>`;
      }
      return `<a class="more" href="${app}#go=tool/${tool}">${label}</a>`;
    }
    throw new Error(`${article.id}: unbekannter Knopf ${source.slice(0, 160)}`);
  });
  const withoutTwin = html.replace(/<h2>([\s\S]*?)<\/h2>/, (heading, text) => sameText(article.title, plain(text)) ? "" : heading);
  // Überschriften ohne Sprung in der Ebene, damit Screenreader die Gliederung richtig vorlesen
  let level = 1;
  const outlined = withoutTwin.replace(/<h([2-5])([^>]*)>([\s\S]*?)<\/h\1>/g, (_, own, rest, text) => {
    level = Math.min(Number(own), level + 1);
    return `<h${level}${rest}>${text}</h${level}>`;
  });
  const text = plain(outlined);
  let words = 0;
  if (typeof Intl !== "undefined" && Intl.Segmenter) {
    const seg = new Intl.Segmenter(LANGUAGES[lang].htmlLang, { granularity: "word" });
    for (const part of seg.segment(text)) if (part.isWordLike) words++;
  } else {
    words = text.split(" ").filter(Boolean).length;
  }
  return { html: outlined, examples: example + 1, words };
}

function buildPage({ lang, cssHref, title, description, address, alternates, ogType, published, modified, main, hero, data }) {
  const t = LANGUAGES[lang];
  const dirAttr = t.dir === "rtl" ? ' dir="rtl"' : "";
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  const articleMeta = ogType === "article" && published && modified
    ? `\n  <meta property="article:published_time" content="${published}">\n  <meta property="article:modified_time" content="${modified}">`
    : "";
  const hreflangTags = [
    ...LANG_CODES.map(code => `  <link rel="alternate" hreflang="${LANGUAGES[code].htmlLang}" href="${SITE}${alternates[code]}">`),
    `  <link rel="alternate" hreflang="x-default" href="${SITE}${alternates.en}">`
  ].join("\n");
  const langLinks = LANG_CODES.map(code => {
    const lc = LANGUAGES[code];
    return `          <a href="/${alternates[code]}" lang="${lc.htmlLang}" hreflang="${lc.htmlLang}"${code === lang ? ' aria-current="true"' : ""}><bdi>${escape(lc.name)}</bdi></a>`;
  }).join("\n");
  return `<!DOCTYPE html>
<html lang="${t.htmlLang}"${dirAttr}>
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
${hreflangTags}
  <meta property="og:type" content="${ogType}">
  <meta property="og:site_name" content="Lauscher">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:url" content="${SITE}${address}">
  <meta property="og:locale" content="${t.locale}">
  <meta property="og:locale:alternate" content="${t.altLocale}">${articleMeta}
  <meta property="og:image" content="${OG_IMAGE}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${escape(t.imageAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${json}</script>
  <!-- Automatisch erzeugt von scripts/build-knowledge-pages.js. Texte: knowledge/articles -->
  <link rel="stylesheet" href="/${cssHref}">
</head>
<body>
  <header class="hero">
    <div class="band top">
      <a class="brand" href="${t.app}"><img src="/css/icons/app-icon.jpg" alt="" width="40" height="40">Lauscher</a>
      <details class="lang-menu">
        <summary aria-label="${escape(t.languages)}: ${escape(t.name)}"><bdi>${escape(t.name)}</bdi></summary>
        <nav aria-label="${escape(t.languages)}">
${langLinks}
        </nav>
      </details>
    </div>
    <div class="band head">
${hero}
    </div>
  </header>

  <main class="band">
${main}
  </main>

  <footer class="band">
    <a href="${t.app}">${escape(t.footer.app)}</a>
    <a href="${lang === "de" ? "/nachschlagewerk" : "/en/reference"}">${lang === "de" ? "Nachschlagewerk" : "Reference"}</a>
    <a href="${lang === "de" ? "/werkzeuge" : "/en/tools"}">${lang === "de" ? "Werkzeuge" : "Tools"}</a>
    <a href="${lang === "de" ? "/ueben" : "/en/practice"}">${lang === "de" ? "Üben" : "Practice"}</a>
    <a href="${t.discover}">${escape(t.footer.discover)}</a>
    <a href="${t.teachers}">${escape(t.footer.teachers)}</a>
    <a href="${t.android}">${escape(t.footer.android)}</a>
${["imprint", "privacy", "terms", "licenses"].map(name => `    <a href="${t.legalBase}${name}${t.legalSuffix}">${escape(t.footer[name])}</a>`).join("\n")}
  </footer>
</body>
</html>
`;
}

const buildList = (articles, folder) => `<ul>\n${articles.map(article =>
  `        <li><a href="/${folder}/${article.slug}"><b>${escape(article.title)}</b><span>${escape(article.subtitle)}</span></a></li>`).join("\n")}\n      </ul>`;

/** Alle Seiten als { address, file, html, lastmod, lang } plus cssFile/cssContent am Array. */
function buildPages() {
  const sheet = buildStylesheet();
  const content = readArticles();
  const slugs = Object.fromEntries(Object.entries(content).map(([lang, groups]) =>
    [lang, Object.fromEntries(groups.flatMap(group => group.articles).map(article => [article.id, article.slug]))]));
  const articlesById = Object.fromEntries(Object.entries(content).map(([lang, groups]) =>
    [lang, Object.fromEntries(groups.flatMap(group => group.articles).map(article => [article.id, article]))]));
  const hubAlternates = Object.fromEntries(LANG_CODES.map(code => [code, LANGUAGES[code].folder]));
  const pages = [];

  for (const [lang, groups] of Object.entries(content)) {
    const t = LANGUAGES[lang];
    const add = (address, options) => pages.push({
      address,
      lang,
      file: `${address}.html`,
      lastmod: options.lastmod || "",
      html: buildPage({ lang, cssHref: sheet.file, address, ...options })
    });
    const crumb = (position, name, address) => ({ "@type": "ListItem", position, name, item: SITE + address });
    const homeCrumb = crumb(1, "Lauscher", t.app === "/" ? "" : t.app.slice(1));
    const hubCrumb = crumb(2, t.hubCrumb, t.folder);
    const allArticles = groups.flatMap(g => g.articles);
    const count = allArticles.length;
    const latestMod = allArticles.map(a => a.modified).sort().at(-1) || "";
    const hubText = t.hubText.replace("{count}", String(count));

    add(t.folder, {
      title: fitSearchTitle(t.hubTitle), description: hubText, alternates: hubAlternates,
      ogType: "website", lastmod: latestMod,
      data: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "CollectionPage",
            name: t.hubTitle,
            description: hubText,
            url: SITE + t.folder,
            inLanguage: t.htmlLang,
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: count,
              itemListElement: allArticles.map((article, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                name: article.title,
                url: `${SITE}${t.folder}/${article.slug}`
              }))
            }
          },
          { "@type": "BreadcrumbList", itemListElement: [homeCrumb, hubCrumb] }
        ]
      },
      hero: `      <h1>${escape(t.hubTitle)}</h1>
      <p class="sub">${escape(hubText)}</p>
      <a class="go" href="${t.app}">${escape(t.hubOpen)}</a>
      <p class="fine">${escape(t.fine)}</p>`,
      main: groups.map(group => `    <section class="list">
      <h2>${escape(group.title)}</h2>
      ${buildList(group.articles, t.folder)}
    </section>`).join("\n")
    });

    for (const group of groups) {
      group.articles.forEach((article, index) => {
        const address = `${t.folder}/${article.slug}`;
        const alternates = Object.fromEntries(LANG_CODES.map(code => [code, `${LANGUAGES[code].folder}/${slugs[code][article.id]}`]));
        const description = article.customDesc || describeArticle(sentence(article.subtitle), t.descFull, t.descShort);
        const body = buildBody(article, lang, slugs[lang]);
        const curated = article.related
          ? article.related.map(id => articlesById[lang][id]).filter(Boolean)
          : [];
        const more = curated.length >= 3
          ? curated.slice(0, 4)
          : [1, 2, 3].map(step => group.articles[(index + step) % group.articles.length]);
        const inApp = `${t.app}#go=article/${article.id}`;
        add(address, {
          title: fitSearchTitle(article.searchTitle), description, alternates,
          ogType: "article", published: article.published, modified: article.modified, lastmod: article.modified,
          data: {
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Article",
                headline: article.title,
                description,
                url: SITE + address,
                mainEntityOfPage: { "@type": "WebPage", "@id": SITE + address },
                inLanguage: t.htmlLang,
                articleSection: group.title,
                wordCount: body.words,
                image: OG_IMAGE,
                isAccessibleForFree: true,
                datePublished: article.published,
                dateModified: article.modified,
                author: AUTHOR,
                publisher: PUBLISHER
              },
              { "@type": "BreadcrumbList", itemListElement: [homeCrumb, hubCrumb, crumb(3, article.title, address)] }
            ]
          },
          hero: `      <a class="up" href="/${t.folder}">${escape(t.hubCrumb)}</a>
      <h1>${escape(article.title)}</h1>
      <p class="sub">${escape(article.subtitle)}</p>
      <a class="go" href="${inApp}">${escape(t.open)}</a>
      <p class="fine">${escape(t.fine)}</p>`,
          main: `${body.examples ? `    <p class="hint">${PLAY_ICON}${escape(t.hint)}</p>\n` : ""}    <article>${body.html.trim()}</article>
    <aside class="try">
      <h2>${escape(article.exercise ? t.tryTitle : t.readTitle)}</h2>
      <p>${escape(article.exercise ? t.tryText.replace("{label}", article.exercise) : t.readText)}</p>
      <a class="go" href="${article.exercise ? `${t.app}#go=practice/${article.id}` : inApp}">${escape(article.exercise ? t.tryButton : t.readButton)}</a>
      <img src="/teachers-page/bear-reading.webp" alt="" width="150" height="150" loading="lazy">
    </aside>
    <section class="list">
      <h2>${escape(t.more)}</h2>
      ${buildList(more, t.folder)}
      <a class="all" href="/${t.folder}">${escape(t.all)}</a>
    </section>`
        });
      });
    }
  }
  pages.cssFile = sheet.file;
  pages.cssContent = sheet.css;
  return pages;
}

function main() {
  const site = process.argv[process.argv.indexOf("--site") + 1];
  if (!process.argv.includes("--site") || !site) throw new Error("Aufruf: node scripts/build-knowledge-pages.js --site _site");
  const pages = buildPages();
  const cssTarget = path.join(site, pages.cssFile);
  fs.mkdirSync(path.dirname(cssTarget), { recursive: true });
  fs.writeFileSync(cssTarget, pages.cssContent, "utf8");
  for (const { file, html } of pages) {
    const target = path.join(site, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, html);
  }
  // „no-transform“ für diese Seiten steht als generisches Muster in _headers (/:lang/knowledge, /:lang/knowledge/:page).
  // Alte /knowledge-Adressen (vor /en/knowledge) per 301 weiterleiten, damit bestehende Links und Suchtreffer erhalten bleiben.
  const rewrites = pages.map(({ address, file }) => `/${address} /${file} 200\n`);
  const legacyRedirects = pages
    .filter(({ address }) => address === "en/knowledge" || address.startsWith("en/knowledge/"))
    .map(({ address }) => `/${address.slice(3)} /${address} 301\n`);
  fs.appendFileSync(path.join(site, "_redirects"), rewrites.concat(legacyRedirects).join(""));
  console.log(`✓ ${pages.length} Wissensseiten in ${LANG_CODES.length} Sprachen + ${pages.cssFile} (${Math.round(pages.cssContent.length / 1024)} KB)`);
}

if (require.main === module) main();
else module.exports = { buildPages, buildStylesheet, LANGUAGES };
