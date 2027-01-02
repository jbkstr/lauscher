#!/usr/bin/env node
/**
 * Lauscher • QR-Codes der Seite für Lehrkräfte (teachers.html).
 * Liest die fertigen Hausaufgaben-Links aus der Seite und zeichnet dazu teachers-page/qr-*.svg mit dem QR-Generator der App.
 * Nach jeder Änderung an einem Link aufrufen: node scripts/build-teachers-page.js
 * Der Test „teachers-page“ meldet veraltete QR-Codes und Links, die Lauscher nicht mehr versteht.
 */
"use strict";

const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");

/** [{ id: "d1-de", hash: "#hw=…", url }] – jede fertige Hausaufgabe steht als <a class="try" data-task="…"> in der Seite. */
function readTeacherLinks() {
  const html = fs.readFileSync(path.join(ROOT, "teachers.html"), "utf8");
  return [...html.matchAll(/<a class="(de|en) try"[^>]* data-task="([a-z0-9]+)" href="(\.\/|\/en)(#hw=[^"]+)"/g)].map(([, lang, task, base, raw]) => {
    const hash = raw.replaceAll("&amp;", "&");
    const prefix = base === "/en" ? "en" : "";
    return { id: `${task}-${lang}`, lang, hash, url: `https://lauscher.app/${prefix}${hash}` };
  });
}

/** QR-Code als eigene Datei, ohne die Klassen und Beschriftungen der App */
function buildTeacherQr(renderQrCodeSvg, url) {
  const svg = renderQrCodeSvg(url);
  const size = svg.match(/viewBox="0 0 (\d+) /)[1];
  const d = svg.match(/ d="([^"]+)"/)[1];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${size}v${size}H0z"/><path d="${d}"/></svg>\n`;
}

module.exports = { readTeacherLinks, buildTeacherQr };

if (require.main === module) {
  const { loadAppSandbox } = require("./tests/lib/sandbox.js");
  const app = loadAppSandbox();
  for (const { id, url } of readTeacherLinks()) {
    fs.writeFileSync(path.join(ROOT, "teachers-page", `qr-${id}.svg`), buildTeacherQr((app.sb || app).renderQrCodeSvg, url));
    console.log(`✓ teachers-page/qr-${id}.svg`);
  }
}
