// Seite für Lehrkräfte (teachers.html): Die fertigen Hausaufgaben müssen genau das starten, was auf der Seite steht,
// und die QR-Codes müssen zu den Links passen (sonst: node scripts/build-teachers-page.js).
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { readTeacherLinks, buildTeacherQr } = require("../build-teachers-page.js");

const ROOT = path.join(__dirname, "../..");
const read = (file) => fs.readFileSync(path.join(ROOT, file), "utf8");

module.exports = (t) => {
  const { assert, sb } = t;
  t.suite("teachers-page");
  const html = read("teachers.html");
  const links = readTeacherLinks();
  const parse = ({ hash }) => JSON.parse(JSON.stringify(sb.parseHomeworkHash(hash)));

  t.test("Lehrkräfte-Seite: drei Hausaufgaben, auf Deutsch und Englisch dieselben", () => {
    assert.deepEqual(links.map(l => l.id), ["d1-de", "d1-en", "class6-de", "class6-en", "choir-de", "choir-en"]);
    const tasks = Object.fromEntries(links.map(l => [l.id, parse(l)]));
    const expected = { d1: ["interval-melodic", 11, "tasks", 10], class6: ["interval-chords", 6, "tasks", 10], choir: ["solfege", 1, "minutes", 5] };
    for (const { id, lang, url } of links) {
      const hw = tasks[id];
      assert.deepEqual([hw.mode, hw.level, hw.limitType, hw.limitValue], expected[id.split("-")[0]], id);
      assert.ok(url.startsWith(lang === "en" ? "https://lauscher.app/en#hw=" : "https://lauscher.app/#hw="), `${id}: Sprachadresse im Link`);
      const quoted = lang === "de" ? `Hinweis „${hw.note}“` : `note “${hw.note}”`;
      assert.ok(hw.note && html.includes(quoted), `${id}: Der Hinweis im Link steht so nicht auf der Seite: ${hw.note}`);
    }
  });

  t.test("Lehrkräfte-Seite: Lernpfade gibt es, Angabe zum Entdecker-Modus stimmt", () => {
    const paths = [...html.matchAll(/href="(?:\.\/|\/en)(#hw=path=[^"]+)"/g)].map(m => sb.parseHomeworkHash(m[1]));
    assert.equal(paths.length, 4);
    assert.ok(paths.every(p => p?.kind === "path"), "Link zu einem unbekannten Lernpfad");
    const allowed = links.filter(l => l.lang === "de").map(l => {
      const { mode, level } = parse(l);
      return sb.isLevelWithinExplorerLimit(mode, level);
    });
    assert.deepEqual(allowed, [false, true, true], "Die Antwort zu jüngeren Kindern auf der Seite anpassen");
  });

  t.test("Lehrkräfte-Seite: QR-Codes sind aktuell, alle Dateien liegen da", () => {
    for (const { id, url } of links) {
      assert.equal(read(`teachers-page/qr-${id}.svg`), buildTeacherQr(sb.renderQrCodeSvg, url), `qr-${id}.svg ist veraltet: node scripts/build-teachers-page.js`);
    }
    const used = new Set([...html.matchAll(/(?:src|href)="((?:teachers-page|css|icons)\/[^"]+)"|url\("([^"]+)"\)/g)].map(m => m[1] || m[2]));
    for (const file of used) assert.ok(fs.existsSync(path.join(ROOT, file)), `Fehlt: ${file}`);
    for (const file of fs.readdirSync(path.join(ROOT, "teachers-page"))) assert.ok(used.has(`teachers-page/${file}`), `Ungenutzt: ${file}`);
  });

  t.test("Lehrkräfte-Seite: beide Adressen (/lehrkraefte, /en/teachers) und 301 von /teachers stehen bereit", () => {
    const redirects = read(".github/cloudflare/_redirects");
    const headers = read(".github/cloudflare/_headers");
    const worker = read("sw.js");
    assert.ok(redirects.includes("\n/lehrkraefte /teachers.html 200"));
    assert.ok(redirects.includes("\n/teachers /en/teachers 301"));
    assert.ok(headers.includes("\n/lehrkraefte\n"));
    assert.ok(headers.includes("\n/en/:page\n"));
    for (const page of ["lehrkraefte", "teachers", "en/teachers"]) {
      assert.ok(worker.includes(`"./${page}"`), page);
    }
    assert.match(read("index.html"), /data-about-action="teachers"/);
    assert.match(read("js/about-window.js"), /action === "teachers"/);
  });
};
