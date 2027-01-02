#!/usr/bin/env node
/**
 * Lauscher • Wissensartikel als eigene Seiten für lauscher.app (/wissen/…, /en/knowledge/…)
 *
 * In der App liegen die Artikel in Skripten, Suchmaschinen sehen sie dort nicht. Dieses Skript schreibt aus denselben Texten
 * (knowledge/articles) je Artikel eine deutsche und eine englische Seite, dazu zwei Übersichten. Im Repo liegen sie nicht.
 * Adresse, Titel und Daten für Suchmaschinen: knowledge-pages/pages.json, Aussehen: knowledge-pages/page.css.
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

function describeArticle(text, fullSuffix, shortSuffix) {
  const full = `${text} ${fullSuffix}`;
  if (full.length <= 160) return full;
  const compact = `${text} ${shortSuffix}`;
  return compact.length <= 160 ? compact : text;
}

const LANGUAGES = {
  de: {
    folder: "wissen", app: "/", legalBase: "/", legalSuffix: ".html", locale: "de_DE", altLocale: "en_US",
    teachers: "/lehrkraefte", discover: "/entdecken", android: "/android",
    hubTitle: "Gehörbildung und Musiktheorie einfach erklärt",
    hubText: count => `${count} kurze Artikel über Hören, Harmonie und Klang. In Lauscher kannst du jedes Beispiel gleich anhören.`,
    hubCrumb: "Wissen", hubOpen: "Lauscher öffnen",
    describe: text => describeArticle(text, "Mit Hörbeispielen in Lauscher, kostenlos und ohne Konto.", "Mit Hörbeispielen in Lauscher."),
    imageAlt: "Der Waschbär Lauschebär beim Lesen mit Notenlinien. Daneben steht: Lauscher.",
    languages: "Sprache", listen: "Anhören", open: "In Lauscher lesen und hören", fine: "Kostenlos, ohne Konto und direkt im Browser.",
    hint: "Die Klänge spielt Lauscher. Tippst du ein Beispiel an, öffnet sich dort dieselbe Stelle im Artikel.",
    tryTitle: "Jetzt im Gehör trainieren", tryButton: "Übung öffnen",
    tryText: label => `Dazu passt in Lauscher der Bereich „${label}“.`,
    readTitle: "Selbst hören statt nur lesen", readText: "In Lauscher kannst du den Artikel lesen, hören und danach gleich üben.", readButton: "Lauscher öffnen",
    more: "Das könnte dich auch interessieren", all: "Alle Artikel ansehen",
    footer: { app: "Zur Web-App", discover: "Entdecken", teachers: "Lehrkräfte", android: "Android-App", imprint: "Impressum", privacy: "Datenschutz", terms: "Nutzungsbedingungen", licenses: "Lizenzen" }
  },
  en: {
    folder: "en/knowledge", app: "/en", legalBase: "/en/", legalSuffix: "", locale: "en_US", altLocale: "de_DE",
    teachers: "/en/teachers", discover: "/en/discover", android: "/en/android",
    hubTitle: "Ear training and music theory made clear",
    hubText: count => `${count} short articles on listening, harmony and sound. In Lauscher, you can hear every example right away.`,
    hubCrumb: "Knowledge", hubOpen: "Open Lauscher",
    describe: text => describeArticle(text, "With listening examples in Lauscher, free and without an account.", "With listening examples in Lauscher."),
    imageAlt: "Lauschebär the raccoon reading with music staves. Next to it: Lauscher.",
    languages: "Language", listen: "Listen", open: "Read and listen in Lauscher", fine: "Free, no account, right in your browser.",
    hint: "Lauscher plays the sounds. Tap an example to open the same spot of this article there.",
    tryTitle: "Now train your ear", tryButton: "Open the exercise",
    tryText: label => `In Lauscher, the matching section is “${label}”.`,
    readTitle: "Hear it, don’t just read it", readText: "In Lauscher you can read the article, hear it and then start practicing.", readButton: "Open Lauscher",
    more: "You might also like", all: "See all articles",
    footer: { app: "Open the web app", discover: "Discover", teachers: "Teachers", android: "Android app", imprint: "Legal notice", privacy: "Privacy", terms: "Terms of use", licenses: "Licenses" }
  }
};
const NAMES = { de: "Deutsch", en: "English" };

const escape = text => String(text).replace(/[&<>"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[char]);
const plain = html => html.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const sentence = text => /[.!?]$/.test(text) ? text : `${text}.`;
// Gleiche Überschrift im Artikel und darüber: nur einmal zeigen
const sameText = (a, b) => b.toLowerCase().startsWith(a.toLowerCase().replace(/[?!.]$/, ""));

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

/** Liest alles aus der App, was die Seiten brauchen: Texte, Bilder, Gruppen und die passende Übung. */
function readArticles() {
  const app = loadAppSandbox();
  const get = name => vm.runInContext(name, app);
  const pages = JSON.parse(fs.readFileSync(path.join(ROOT, "knowledge-pages/pages.json"), "utf8"));
  const result = {};
  for (const lang of Object.keys(LANGUAGES)) {
    app.getAppLanguage = () => lang;
    const state = get("state");
    state.settings.language = lang;
    state.profile.notation = app.getLanguageConfig(lang).defaultNotation; // H auf Deutsch, B auf Englisch
    const byId = new Map(app.getLocalizedKnowledgeArticles().map(article => [article.id, article]));
    const groups = get("KNOWLEDGE_ARTICLE_GROUPS").map(group => ({
      title: group.getTitle(),
      articles: [...group.ids].filter(id => byId.has(id)).map(id => {
        const article = byId.get(id);
        const entry = pages[id];
        const page = entry?.[lang];
        if (!page) throw new Error(`knowledge-pages/pages.json: ${id} fehlt auf ${NAMES[lang]}`);
        if (!/^\d{4}-\d{2}-\d{2}$/.test(entry.published || "") || !/^\d{4}-\d{2}-\d{2}$/.test(entry.modified || "")) {
          throw new Error(`knowledge-pages/pages.json: ${id} braucht published und modified (JJJJ-MM-TT)`);
        }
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
    if (ref) return `<a class="more" href="${app}#go=ref/${ref}">${label}</a>`;
    const tool = attributes.match(/data-open-tool="([^"]+)"/)?.[1] || Object.entries(TOOL_BUTTONS).find(([name]) => attributes.includes(name))?.[1];
    if (tool) return `<a class="more" href="${app}#go=tool/${tool}">${label}</a>`;
    throw new Error(`${article.id}: unbekannter Knopf ${source.slice(0, 160)}`);
  });
  const withoutTwin = html.replace(/<h2>([\s\S]*?)<\/h2>/, (heading, text) => sameText(article.title, plain(text)) ? "" : heading);
  // Überschriften ohne Sprung in der Ebene, damit Screenreader die Gliederung richtig vorlesen
  let level = 1;
  const outlined = withoutTwin.replace(/<h([2-5])([^>]*)>([\s\S]*?)<\/h\1>/g, (_, own, rest, text) => {
    level = Math.min(Number(own), level + 1);
    return `<h${level}${rest}>${text}</h${level}>`;
  });
  const words = plain(outlined).split(" ").filter(Boolean).length;
  return { html: outlined, examples: example + 1, words };
}

function buildPage({ lang, cssHref, title, description, address, other, ogType, published, modified, main, hero, data }) {
  const t = LANGUAGES[lang];
  const addresses = { [lang]: address, [lang === "de" ? "en" : "de"]: other };
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  const articleMeta = ogType === "article" && published && modified
    ? `\n  <meta property="article:published_time" content="${published}">\n  <meta property="article:modified_time" content="${modified}">`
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
  <link rel="alternate" hreflang="de" href="${SITE}${addresses.de}">
  <link rel="alternate" hreflang="en" href="${SITE}${addresses.en}">
  <link rel="alternate" hreflang="x-default" href="${SITE}${addresses.en}">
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
      <nav aria-label="${t.languages}">
${Object.keys(LANGUAGES).map(code => `        <a href="/${addresses[code]}" lang="${code}" hreflang="${code}"${code === lang ? ' aria-current="true"' : ""}>${NAMES[code]}</a>`).join("\n")}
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
    <a href="${t.discover}">${t.footer.discover}</a>
    <a href="${t.teachers}">${t.footer.teachers}</a>
    <a href="${t.android}">${t.footer.android}</a>
${["imprint", "privacy", "terms", "licenses"].map(name => `    <a href="${t.legalBase}${name}${t.legalSuffix}">${t.footer[name]}</a>`).join("\n")}
  </footer>
</body>
</html>
`;
}

const buildList = (articles, folder) => `<ul>\n${articles.map(article =>
  `        <li><a href="/${folder}/${article.slug}"><b>${escape(article.title)}</b><span>${escape(article.subtitle)}</span></a></li>`).join("\n")}\n      </ul>`;

/** Alle Seiten als { address, file, html, lastmod } plus cssFile/cssContent am Array. */
function buildPages() {
  const sheet = buildStylesheet();
  const content = readArticles();
  const slugs = Object.fromEntries(Object.entries(content).map(([lang, groups]) =>
    [lang, Object.fromEntries(groups.flatMap(group => group.articles).map(article => [article.id, article.slug]))]));
  const articlesById = Object.fromEntries(Object.entries(content).map(([lang, groups]) =>
    [lang, Object.fromEntries(groups.flatMap(group => group.articles).map(article => [article.id, article]))]));
  const pages = [];
  for (const [lang, groups] of Object.entries(content)) {
    const t = LANGUAGES[lang];
    const other = lang === "de" ? "en" : "de";
    const add = (address, options) => pages.push({
      address,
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

    add(t.folder, {
      title: `${t.hubTitle} • Lauscher`, description: t.hubText(count), other: LANGUAGES[other].folder,
      ogType: "website", lastmod: latestMod,
      data: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "CollectionPage",
            name: t.hubTitle,
            description: t.hubText(count),
            url: SITE + t.folder,
            inLanguage: lang,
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
      <p class="sub">${escape(t.hubText(count))}</p>
      <a class="go" href="${t.app}">${t.hubOpen}</a>
      <p class="fine">${t.fine}</p>`,
      main: groups.map(group => `    <section class="list">
      <h2>${escape(group.title)}</h2>
      ${buildList(group.articles, t.folder)}
    </section>`).join("\n")
    });

    for (const group of groups) {
      group.articles.forEach((article, index) => {
        const address = `${t.folder}/${article.slug}`;
        const description = article.customDesc || t.describe(sentence(article.subtitle));
        const body = buildBody(article, lang, slugs[lang]);
        const curated = article.related
          ? article.related.map(id => articlesById[lang][id]).filter(Boolean)
          : [];
        const more = curated.length >= 3
          ? curated.slice(0, 4)
          : [1, 2, 3].map(step => group.articles[(index + step) % group.articles.length]);
        const inApp = `${t.app}#go=article/${article.id}`;
        add(address, {
          title: `${article.searchTitle} • Lauscher`, description, other: `${LANGUAGES[other].folder}/${slugs[other][article.id]}`,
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
                inLanguage: lang,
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
          hero: `      <a class="up" href="/${t.folder}">${t.hubCrumb}</a>
      <h1>${escape(article.title)}</h1>
      <p class="sub">${escape(article.subtitle)}</p>
      <a class="go" href="${inApp}">${t.open}</a>
      <p class="fine">${t.fine}</p>`,
          main: `${body.examples ? `    <p class="hint">${PLAY_ICON}${t.hint}</p>\n` : ""}    <article>${body.html.trim()}</article>
    <aside class="try">
      <h2>${article.exercise ? t.tryTitle : t.readTitle}</h2>
      <p>${article.exercise ? escape(t.tryText(article.exercise)) : t.readText}</p>
      <a class="go" href="${article.exercise ? `${t.app}#go=practice/${article.id}` : inApp}">${article.exercise ? t.tryButton : t.readButton}</a>
      <img src="/teachers-page/bear-reading.webp" alt="" width="150" height="150" loading="lazy">
    </aside>
    <section class="list">
      <h2>${t.more}</h2>
      ${buildList(more, t.folder)}
      <a class="all" href="/${t.folder}">${t.all}</a>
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
  // „no-transform“ für diese Seiten steht als Muster in _headers, denn Cloudflare erlaubt dort höchstens 100 Regeln.
  // Alte /knowledge-Adressen (vor /en/knowledge) per 301 weiterleiten, damit bestehende Links und Suchtreffer erhalten bleiben.
  const rewrites = pages.map(({ address, file }) => `/${address} /${file} 200\n`);
  const legacyRedirects = pages
    .filter(({ address }) => address === "en/knowledge" || address.startsWith("en/knowledge/"))
    .map(({ address }) => `/${address.slice(3)} /${address} 301\n`);
  fs.appendFileSync(path.join(site, "_redirects"), rewrites.concat(legacyRedirects).join(""));
  console.log(`✓ ${pages.length} Wissensseiten auf Deutsch und Englisch + ${pages.cssFile} (${Math.round(pages.cssContent.length / 1024)} KB)`);
}

if (require.main === module) main();
else module.exports = { buildPages, buildStylesheet };
