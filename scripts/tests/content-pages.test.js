// Nachschlagewerk, Instrumentenkunde, Glossar, Werkzeuge & Übungsseiten (scripts/build-content-pages.js):
// Alle 96 DE/EN-Seiten haben gültige Metadaten, reziproke hreflang-Verweise, JSON-LD, keine Buttons/Skripte und nur bekannte App-Ziele.
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { buildContentPages } = require("../build-content-pages.js");
const { buildPages } = require("../build-knowledge-pages.js");

const ROOT = path.join(__dirname, "../..");

module.exports = (t) => {
  const { assert, sb, getLex } = t;
  const symbolCount = getLex("NOTATION_TERMS_CATALOG").length;
  t.suite("content-pages");
  const pages = buildContentPages();
  const articlePages = buildPages();
  const knownAddrs = new Set([
    ...pages.map(p => `/${p.address}`),
    ...articlePages.map(p => `/${p.address}`),
    "/", "/en", "/android", "/en/android", "/lehrkraefte", "/en/teachers", "/entdecken", "/en/discover",
    "/imprint.html", "/privacy.html", "/terms.html", "/licenses.html",
    "/en/imprint", "/en/privacy", "/en/terms", "/en/licenses"
  ]);

  t.test("Nachschlagewerk, Werkzeuge & Üben: 96 eindeutige DE/EN-Seiten (56 + 22 + 18)", { tier: "fast" }, () => {
    const addrs = new Set(pages.map(p => p.address));
    assert.equal(addrs.size, pages.length, "Adresse doppelt vergeben");
    assert.equal(pages.length, 96, "28+28 Nachschlagewerk, 11+11 Werkzeuge, 9+9 Üben");
    for (const prefix of ["nachschlagewerk", "en/reference", "werkzeuge", "en/tools", "ueben", "en/practice"]) {
      const hub = pages.find(p => p.address === prefix);
      assert.ok(hub, `Hub fehlt: ${prefix}`);
      const children = pages.filter(p => p.address.startsWith(`${prefix}/`));
      assert.ok(children.length >= 8, `${prefix}: zu wenige Unterseiten`);
      for (const child of children) {
        assert.ok(hub.html.includes(`href="/${child.address}"`), `${prefix}: ${child.address} fehlt im Hub`);
      }
    }
    assert.ok(typeof pages.llmsTxt === "string" && pages.llmsTxt.startsWith("# Lauscher\n"), "llms.txt fehlt");
    for (const marker of ["/werkzeuge/", "/ueben/", "/nachschlagewerk/", "/wissen/", "/en/tools/", "/en/practice/"]) {
      assert.ok(pages.llmsTxt.includes(marker), `llms.txt: Abschnitt ${marker} fehlt`);
    }
  });

  t.test("Nachschlagewerk, Werkzeuge & Üben: Metadaten, Längen, JSON-LD, hreflang und App-Links sind gültig", { tier: "fast" }, () => {
    const byAddr = new Map(pages.map(p => [`/${p.address}`, p]));
    for (const { address, lang, html } of pages) {
      assert.ok(!/<button|<input|<select|<canvas|<script(?! type="application\/ld\+json")/.test(html), `${address}: keine interaktiven Formulare/Skripte`);
      assert.ok(!/<style>/.test(html), `${address}: externes CSS nutzen`);
      assert.ok(html.includes(`<link rel="stylesheet" href="/${pages.cssFile}">`), `${address}: CSS-Link fehlt`);
      const title = html.match(/<title>([^<]+)<\/title>/)[1];
      const visibleTitle = title.replace(/&amp;/g, "&");
      const desc = html.match(/<meta name="description" content="([^"]+)">/)[1];
      assert.ok(visibleTitle.length <= 60, `${address}: Titel > 60 (${visibleTitle.length}): ${visibleTitle}`);
      assert.ok(!visibleTitle.includes("…"), `${address}: Titel abgeschnitten: ${visibleTitle}`);
      assert.ok(desc.length <= 160, `${address}: Beschreibung > 160 (${desc.length}): ${desc}`);
      assert.ok(html.includes('hreflang="x-default"'), `${address}: x-default fehlt`);

      const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
      assert.ok(Array.isArray(ld["@graph"]) && ld["@graph"].length >= 2, `${address}: @graph unvollständig`);
      const bc = ld["@graph"].find(n => n["@type"] === "BreadcrumbList");
      assert.ok(bc && bc.itemListElement.length >= 2, `${address}: BreadcrumbList fehlt`);
      if (address.includes("notenschrift-zeichen") || address.includes("music-notation-symbols")) {
        assert.ok(ld["@graph"].some(n => n["@type"] === "DefinedTermSet"), `${address}: DefinedTermSet fehlt`);
        assert.equal((html.match(/class="nts-card"/g) || []).length, symbolCount, `${address}: Zeichen fehlen`);
      }
      if (/^(?:werkzeuge|en\/tools)\//.test(address)) {
        assert.ok(ld["@graph"].some(n => n["@type"] === "WebApplication"), `${address}: WebApplication fehlt`);
        assert.ok(ld["@graph"].some(n => n["@type"] === "FAQPage"), `${address}: FAQPage fehlt`);
      }
      if (address === "nachschlagewerk/schlagwerk-und-percussion" || address === "en/reference/drums-and-percussion") {
        const art = ld["@graph"].find(n => n["@type"] === "Article");
        assert.ok(art && art.wordCount >= 300, `${address}: Schlagwerk-Karten fehlen (wordCount=${art?.wordCount})`);
      }
      if (/^(?:ueben|en\/practice)\//.test(address)) {
        assert.ok(ld["@graph"].some(n => n["@type"] === "FAQPage"), `${address}: FAQPage fehlt`);
      }
      if (address === "nachschlagewerk/schlagwerk-und-percussion" || address === "en/reference/drums-and-percussion") {
        const art = ld["@graph"].find(n => n["@type"] === "Article");
        assert.ok(art && art.wordCount >= 300, `${address}: Schlagwerk-Karten fehlen (wordCount=${art?.wordCount})`);
      }

      const otherLang = lang === "de" ? "en" : "de";
      const otherAddr = html.match(new RegExp(`hreflang="${otherLang}" href="https://lauscher\\.app(/[^"]+)"`))[1];
      assert.ok(byAddr.has(otherAddr), `${address}: Gegenstück ${otherAddr} fehlt`);
      assert.ok(byAddr.get(otherAddr).html.includes(`hreflang="${lang}" href="https://lauscher.app/${address}"`), `${address}: hreflang nicht reziprok`);

      for (const [, href] of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
        const [target, hash] = href.split("#");
        if (hash) {
          assert.equal(target, lang === "en" ? "/en" : "/", `${address}: ${href}`);
          if (hash.startsWith("go=")) {
            assert.ok(sb.parseGoTarget(`#${hash}`), `${address}: unbekanntes #go-Ziel ${href}`);
          } else if (hash.startsWith("hw=")) {
            assert.ok(sb.parseHomeworkHash(`#${hash}`), `${address}: unbekanntes #hw-Ziel ${href}`);
          } else {
            assert.fail(`${address}: unerwarteter Hash ${href}`);
          }
        } else {
          assert.ok(knownAddrs.has(target) || fs.existsSync(path.join(ROOT, target)), `${address}: unbekannter Link ${href}`);
        }
      }
    }
    assert.ok(typeof pages.llmsTxt === "string" && pages.llmsTxt.startsWith("# Lauscher\n"), "llms.txt fehlt");
    for (const marker of ["/werkzeuge/", "/ueben/", "/nachschlagewerk/", "/wissen/", "/en/tools/", "/en/practice/"]) {
      assert.ok(pages.llmsTxt.includes(marker), `llms.txt: Abschnitt ${marker} fehlt`);
    }
  });
};
