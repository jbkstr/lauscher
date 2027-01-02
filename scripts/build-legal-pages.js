#!/usr/bin/env node
/**
 * Lauscher • Statisches Vorrendern der Rechtstexte (imprint, privacy, terms, licenses) auf DE und EN (/en/…).
 *
 * Im Repository rendern die vier Rechtstext-Seiten per legal.js im Browser. Beim Veröffentlichen auf lauscher.app
 * schreibt dieses Skript den echten Inhalt aus legal.js direkt ins HTML (DE unter /imprint.html …, EN unter /en/imprint …),
 * inklusive canonical, hreflang, Open Graph und JSON-LD. Das Inline-JS bleibt für ?lang=…-Aufrufe erhalten.
 *
 * Aufruf:
 *   node scripts/build-legal-pages.js --site _site
 */
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ROOT = path.resolve(__dirname, "..");
const SITE = "https://lauscher.app/";

const LEGAL_META = {
  imprint: {
    deDesc: "Impressum der App Lauscher (Gehörbildung & Musiktheorie).",
    enDesc: "Legal notice (Imprint) for the ear training and music theory app Lauscher.",
    deCrumb: "Impressum",
    enCrumb: "Legal notice"
  },
  privacy: {
    deDesc: "Datenschutzerklärung der App Lauscher (Gehörbildung & Musiktheorie).",
    enDesc: "Privacy policy of Lauscher: no account, no ads, no tracking, all progress stays on your device.",
    deCrumb: "Datenschutzerklärung",
    enCrumb: "Privacy policy"
  },
  terms: {
    deDesc: "Nutzungsbedingungen der App Lauscher (Gehörbildung & Musiktheorie).",
    enDesc: "Terms of use for the free ear training and music theory app Lauscher.",
    deCrumb: "Nutzungsbedingungen",
    enCrumb: "Terms of use"
  },
  licenses: {
    deDesc: "Open-Source-Lizenzen und Drittanbieter-Hinweise der App Lauscher (Gehörbildung & Musiktheorie).",
    enDesc: "Open-source licenses and third-party notices for Lauscher.",
    deCrumb: "Lizenzen",
    enCrumb: "Licenses"
  }
};

const esc = s => String(s || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

function loadLegalRuntime() {
  const ctx = vm.createContext({ console });
  vm.runInContext(fs.readFileSync(path.join(ROOT, "legal.js"), "utf8"), ctx, { filename: "legal.js" });
  return ctx;
}

function buildHeadExtras(kind, lang, title, desc, url) {
  const deUrl = `${SITE}${kind}.html`;
  const enUrl = `${SITE}en/${kind}`;
  const isEn = lang === "en";
  const locale = isEn ? "en_US" : "de_DE";
  const altLocale = isEn ? "de_DE" : "en_US";
  const imgAlt = isEn
    ? "Lauschebär the raccoon cups a hand to one ear. Next to it: Lauscher."
    : "Der Waschbär Lauschebär hält die Hand ans Ohr. Daneben steht: Lauscher.";
  const meta = LEGAL_META[kind];
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", name: title, url, inLanguage: lang, description: desc },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Lauscher", item: isEn ? `${SITE}en` : SITE },
          { "@type": "ListItem", position: 2, name: isEn ? meta.enCrumb : meta.deCrumb, item: url }
        ]
      }
    ]
  }).replace(/</g, "\\u003c");
  return [
    `  <link rel="alternate" hreflang="de" href="${deUrl}">`,
    `  <link rel="alternate" hreflang="en" href="${enUrl}">`,
    `  <link rel="alternate" hreflang="x-default" href="${enUrl}">`,
    `  <meta property="og:type" content="website">`,
    `  <meta property="og:site_name" content="Lauscher">`,
    `  <meta property="og:title" content="${esc(title)}">`,
    `  <meta property="og:description" content="${esc(desc)}">`,
    `  <meta property="og:url" content="${url}">`,
    `  <meta property="og:locale" content="${locale}">`,
    `  <meta property="og:locale:alternate" content="${altLocale}">`,
    `  <meta property="og:image" content="${SITE}share-preview.jpg">`,
    `  <meta property="og:image:width" content="1200">`,
    `  <meta property="og:image:height" content="630">`,
    `  <meta property="og:image:alt" content="${esc(imgAlt)}">`,
    `  <meta name="twitter:card" content="summary_large_image">`,
    `  <script type="application/ld+json">${jsonLd}</script>`
  ].join("\n");
}

function prerenderDoc(raw, kind, lang, doc) {
  const isEn = lang === "en";
  const meta = LEGAL_META[kind];
  const title = `${doc.title} – Lauscher`;
  const desc = isEn ? meta.enDesc : meta.deDesc;
  const url = isEn ? `${SITE}en/${kind}` : `${SITE}${kind}.html`;
  let html = raw;
  html = html.replace('<html lang="de">', `<html lang="${lang}">`);
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  html = html.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`);
  html = html.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(desc)}">\n${buildHeadExtras(kind, lang, title, desc, url)}`);

  html = html.replace(/<h1 id="legalTitle">[^<]*<\/h1>/, `<h1 id="legalTitle">${esc(doc.title)}</h1>`);
  html = html.replace(/<p id="legalMeta" class="meta">[^<]*<\/p>/, `<p id="legalMeta" class="meta">${esc(doc.updated)}</p>`);
  html = html.replace(
    /<p id="legalDraft" class="draft" hidden><\/p>/,
    doc.isDraft ? `<p id="legalDraft" class="draft">${esc(doc.draftNotice || "")}</p>` : `<p id="legalDraft" class="draft" hidden></p>`
  );
  html = html.replace(
    /<p id="legalLangNotice" class="note" hidden><\/p>/,
    doc.langNotice ? `<p id="legalLangNotice" class="note">${esc(doc.langNotice)}</p>` : `<p id="legalLangNotice" class="note" hidden></p>`
  );
  html = html.replace(
    /<div id="legalContent" class="legal-doc">[\s\S]*?<\/div>/,
    `<div id="legalContent" class="legal-doc">\n${doc.html}\n      </div>`
  );

  // Sprachschalter auf saubere DE-/EN-Adressen setzen
  html = html.replace(
    /<a href="\?lang=de" data-lang="de">Deutsch<\/a>/,
    `<a href="/${kind}.html" data-lang="de" hreflang="de"${isEn ? "" : ' aria-current="true"'}>Deutsch</a>`
  );
  html = html.replace(
    /<a href="\?lang=en" data-lang="en">English<\/a>/,
    `<a href="/en/${kind}" data-lang="en" hreflang="en"${isEn ? ' aria-current="true"' : ""}>English</a>`
  );

  if (isEn) {
    html = html.replace(/url\("(css\/fonts\/[^"]+)"\)/g, 'url("/$1")');
    html = html.replace(/\b(href|src)="((?:icons|css)\/[^"]+)"/g, '$1="/$2"');
    html = html.replace('<script src="legal.js"></script>', '<script src="/legal.js"></script>');
    html = html.replace('aria-label="Weitere Seiten"', 'aria-label="More pages"');
    html = html.replace('<a id="legalAppLink" href="./">← Zur App</a>', '<a id="legalAppLink" href="/en">← Back to app</a>');
    html = html.replace(/<a id="legalImprintLink" href="imprint\.html">[^<]*<\/a>/, '<a id="legalImprintLink" href="/en/imprint">Legal Notice</a>');
    html = html.replace(/<a id="legalPrivacyLink" href="privacy\.html">[^<]*<\/a>/, '<a id="legalPrivacyLink" href="/en/privacy">Privacy Policy</a>');
    html = html.replace(/<a id="legalTermsLink" href="terms\.html">[^<]*<\/a>/, '<a id="legalTermsLink" href="/en/terms">Terms of Use</a>');
    html = html.replace(/<a id="legalLicensesLink" href="licenses\.html">[^<]*<\/a>/, '<a id="legalLicensesLink" href="/en/licenses">Licenses</a>');
    html = html.replace(/<a id="legalSiblingLink" href="terms\.html">[^<]*<\/a>/, '<a id="legalSiblingLink" href="/en/terms">Terms of Use</a>');
    html = html.replace(/<a id="legalSiblingLink" href="privacy\.html">[^<]*<\/a>/, '<a id="legalSiblingLink" href="/en/privacy">Privacy Policy</a>');
  }
  return html;
}

function buildLegalPages(siteDir) {
  const ctx = loadLegalRuntime();
  let count = 0;
  for (const kind of Object.keys(LEGAL_META)) {
    const srcPath = path.join(siteDir, `${kind}.html`);
    if (!fs.existsSync(srcPath)) continue;
    const raw = fs.readFileSync(srcPath, "utf8");
    const deDoc = ctx.getLegalDocument(kind, "de");
    const enDoc = ctx.getLegalDocument(kind, "en");
    fs.writeFileSync(srcPath, prerenderDoc(raw, kind, "de", deDoc), "utf8");
    const enPath = path.join(siteDir, "en", `${kind}.html`);
    fs.mkdirSync(path.dirname(enPath), { recursive: true });
    fs.writeFileSync(enPath, prerenderDoc(raw, kind, "en", enDoc), "utf8");
    count += 2;
  }
  return count;
}

if (require.main === module) {
  const idx = process.argv.indexOf("--site");
  const site = idx >= 0 ? process.argv[idx + 1] : "";
  if (!site) throw new Error("Aufruf: node scripts/build-legal-pages.js --site _site");
  const count = buildLegalPages(site);
  console.log(`✓ ${count} Rechtstext-Seiten statisch vorgerendert (DE + EN)`);
} else {
  module.exports = { buildLegalPages, LEGAL_META };
}
