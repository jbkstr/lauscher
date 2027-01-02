// Wissensartikel als Seiten (/wissen/…, /en/knowledge/…, scripts/build-knowledge-pages.js): Jeder Artikel hat beide Seiten,
// und jeder Link darauf führt zu einer vorhandenen Seite oder zu einem Ziel, das die App kennt.
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { buildPages } = require("../build-knowledge-pages.js");

const ROOT = path.join(__dirname, "../..");

module.exports = (t) => {
  const { assert, sb } = t;
  t.suite("knowledge-pages");
  const pages = buildPages();
  const addresses = new Set(pages.map(page => `/${page.address}`));
  const articles = sb.getLocalizedKnowledgeArticles();

  t.test("Wissensseiten: je Artikel und Sprache eine Seite (21 Sprachen), dazu 21 Übersichten mit allen Artikeln", { tier: "fast" }, () => {
    const locales = JSON.parse(fs.readFileSync(path.join(ROOT, "knowledge-pages/locales.json"), "utf8"));
    const langCodes = Object.keys(locales);
    assert.deepEqual(langCodes.slice().sort(), [...sb.getAvailableLanguages()].sort(), "locales.json: Sprache fehlt");
    assert.equal(addresses.size, pages.length, "Adresse doppelt vergeben");
    assert.equal(pages.length, langCodes.length * (articles.length + 1), "Seitenzahl (21 × 35)");
    for (const code of langCodes) {
      const folder = locales[code].folder;
      const list = pages.filter(page => page.address.startsWith(`${folder}/`));
      assert.equal(list.length, articles.length, `${code}: Artikelzahl`);
      const hub = pages.find(page => page.address === folder).html;
      for (const { address } of list) {
        assert.match(address, /^(?:wissen|[a-z]{2}\/knowledge)\/[a-z0-9]+(-[a-z0-9]+)*$/, address);
        assert.ok(hub.includes(`href="/${address}"`), `${folder}: ${address} fehlt in der Übersicht`);
      }
    }
    const pagesJson = JSON.parse(fs.readFileSync(path.join(ROOT, "knowledge-pages/pages.json"), "utf8"));
    const allIds = new Set([...articles].map(a => a.id));
    assert.deepEqual(Object.keys(pagesJson).sort(), [...allIds].sort());
    for (const [id, entry] of Object.entries(pagesJson)) {
      assert.ok(Array.isArray(entry.related) && entry.related.length >= 3, `${id}: related fehlt (< 3)`);
      for (const rel of entry.related) {
        assert.ok(rel !== id && allIds.has(rel), `${id}: ungültiger related-Verweis ${rel}`);
      }
    }
  });

  t.test("Wissensseiten: alle Links, Metadaten, Längen, RTL, externes CSS und Artikel-JSON-LD in 21 Sprachen gültig", { tier: "fast" }, () => {
    const locales = JSON.parse(fs.readFileSync(path.join(ROOT, "knowledge-pages/locales.json"), "utf8"));
    const playCount = Object.fromEntries([...articles].map(a => [a.id, (a.render().match(/<button\b[^>]*\sdata-play-/g) || []).length]));
    const allowedPages = new Set([
      "/", "/android", "/en/android", "/lehrkraefte", "/en/teachers", "/entdecken", "/en/discover",
      "/en/imprint", "/en/privacy", "/en/terms", "/en/licenses",
      ...Object.keys(locales).filter(c => c !== "de").map(c => `/${c}`)
    ]);
    assert.match(pages.cssFile, /^knowledge-pages\/page\.[0-9a-f]{8}\.css$/, "Hash-CSS fehlt");
    assert.ok(pages.cssContent.includes("LauscherSansGreek") && pages.cssContent.includes("LauscherSansJP") && pages.cssContent.includes("LauscherSansKR"), "Sprach-Fonts fehlen in page.css");
    const byAddr = new Map(pages.map(p => [`/${p.address}`, p]));
    for (const { address, lang, html } of pages) {
      const cfg = locales[lang];
      const isHub = address === cfg.folder;
      assert.ok(!/<button|<script(?! type="application\/ld\+json")/.test(html), `${address}: Knöpfe und Skripte gibt es hier nicht`);
      assert.ok(!/<style>/.test(html), `${address}: CSS soll extern gecacht liegen`);
      assert.ok(html.includes(`<html lang="${cfg.htmlLang}"${cfg.dir === "rtl" ? ' dir="rtl"' : ""}>`), `${address}: lang/dir`);
      assert.ok(html.includes(`<link rel="stylesheet" href="/${pages.cssFile}">`), `${address}: Stylesheet-Link fehlt`);
      assert.ok(html.includes('rel="apple-touch-icon"'), `${address}: apple-touch-icon fehlt`);
      assert.ok(html.includes('rel="preload" href="/css/fonts/LauscherDisplay/LauscherDisplay-Bold.woff2"'), `${address}: Display-Font-Preload fehlt`);
      assert.ok(html.includes('property="og:locale:alternate"'), `${address}: og:locale:alternate fehlt`);
      assert.ok(html.includes('content="https://lauscher.app/share-preview-knowledge.jpg"'), `${address}: share-preview-knowledge.jpg fehlt`);
      assert.ok(!/G\/H/.test(html) || lang !== "en", `${address}: deutscher Notenname`);
      const title = html.match(/<title>([^<]+)<\/title>/)[1];
      const desc = html.match(/<meta name="description" content="([^"]+)">/)[1];
      assert.ok(title.length <= 60, `${address}: Titel zu lang (${title.length} > 60): ${title}`);
      assert.ok(desc.length <= 160, `${address}: Beschreibung zu lang (${desc.length} > 160): ${desc}`);
      assert.ok(html.includes(`<meta property="og:type" content="${isHub ? "website" : "article"}">`), `${address}: og:type`);
      const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
      if (isHub) {
        const col = ld["@graph"].find(n => n["@type"] === "CollectionPage");
        const bc = ld["@graph"].find(n => n["@type"] === "BreadcrumbList");
        assert.equal(col.mainEntity["@type"], "ItemList", `${address}: ItemList fehlt`);
        assert.equal(col.mainEntity.numberOfItems, articles.length, `${address}: ItemList-Anzahl`);
        assert.equal(bc.itemListElement.length, 2, `${address}: Hub-Breadcrumb`);
      } else {
        assert.ok(html.includes('property="article:published_time"'), `${address}: article:published_time fehlt`);
        assert.ok(html.includes('property="article:modified_time"'), `${address}: article:modified_time fehlt`);
        const art = ld["@graph"].find(n => n["@type"] === "Article");
        const bc = ld["@graph"].find(n => n["@type"] === "BreadcrumbList");
        assert.equal(art.author.name, "Jens Strauch", `${address}: author fehlt`);
        assert.equal(art.author.url, "https://lauscher.app/imprint.html", `${address}: author.url fehlt`);
        assert.match(art.datePublished, /^\d{4}-\d{2}-\d{2}$/, `${address}: datePublished`);
        assert.match(art.dateModified, /^\d{4}-\d{2}-\d{2}$/, `${address}: dateModified`);
        assert.ok(art.wordCount > 20, `${address}: wordCount`);
        assert.ok(art.articleSection, `${address}: articleSection fehlt`);
        assert.equal(art.mainEntityOfPage["@id"], `https://lauscher.app/${address}`, `${address}: mainEntityOfPage`);
        assert.equal(art.publisher.logo.url, "https://lauscher.app/icons/icon-512.png", `${address}: publisher.logo`);
        assert.equal(bc.itemListElement.length, 3, `${address}: 3-stufiges BreadcrumbList`);
      }
      for (const [, href] of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
        const [target, hash] = href.split("#");
        if (hash) {
          assert.equal(target, cfg.app, `${address}: ${href}`);
          const go = sb.parseGoTarget(`#${hash}`);
          assert.ok(go, `${address}: Die App kennt ${href} nicht`);
          if (go.kind === "article") assert.ok(go.id in playCount && (go.example === null || go.example < playCount[go.id]), `${address}: ${href}`);
        } else if (/^\/(?:wissen|[a-z]{2}\/knowledge)/.test(target)) assert.ok(addresses.has(target), `${address}: ${href} gibt es nicht`);
        else assert.ok(allowedPages.has(target) || fs.existsSync(path.join(ROOT, target.split("?")[0])), `${address}: ${href}`);
      }
      // Reziproke hreflang-Stichprobe (DE <-> EN <-> eigene Sprache)
      const checkCode = lang === "de" ? "en" : "de";
      const other = html.match(new RegExp(`hreflang="${checkCode}" href="https://lauscher\\.app(/[^"]+)"`))[1];
      assert.ok(byAddr.get(other).html.includes(`hreflang="${cfg.htmlLang}" href="https://lauscher.app/${address}"`), `${address}: Sprachen verweisen nicht aufeinander`);
    }
  });

  t.test("Links von den Wissensseiten: nur bekannte Ziele, einmalig, nie während einer Prüfung", { tier: "fast" }, ctx => {
    const state = ctx.resetAppState();
    const opened = [];
    sb.openKnowledgeArticle = (id, options) => opened.push(["article", id, options.example]);
    sb.openKnowledgeRef = id => opened.push(["ref", id]);
    sb.openTrainEarCategory = (category, sectionId) => opened.push(["practice", category, sectionId]);
    sb.openTunerView = () => opened.push(["tuner"]);
    const open = hash => { opened.length = 0; const ok = sb.captureGoTarget(hash) && sb.openPendingGoTarget(); return ok ? JSON.parse(JSON.stringify(opened[0])) : false; };
    assert.deepEqual(open("#go=article/art-downbeat"), ["article", "art-downbeat", null]);
    assert.deepEqual(open("#go=article/art-downbeat/3"), ["article", "art-downbeat", 3]);
    assert.deepEqual(open("#go=practice/art-downbeat"), ["practice", "rhythm", "rhythm-meter"]);
    assert.deepEqual(open("#go=ref/circle-of-fifths"), ["ref", "circle-of-fifths"]);
    assert.deepEqual(open("#go=tool/tuner"), ["tuner"]);
    assert.equal(sb.openPendingGoTarget(), false, "nur einmal");
    for (const bad of ["", null, "#go=", "#go=article/xyz", "#go=article/art-downbeat/x", "#go=practice/constructor", "#go=ref/__proto__", "#go=tool/settings", "#go=tool/tuner&x=1"]) {
      assert.equal(open(bad), false, String(bad));
    }
    sb.markSharedLinksReady();
    assert.equal(sb.openSharedLinkFromSystem("https://lauscher.app/en#go=tool/tuner"), true, "auch in den Apps");
    state.exam = { active: true };
    sb.showAppToast = () => {};
    opened.length = 0;
    assert.equal(sb.openSharedLinkFromSystem("https://lauscher.app/#go=tool/tuner"), false);
    assert.deepEqual(opened, []);
  });
};
