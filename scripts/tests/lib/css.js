/**
 * Lauscher • Minimaler CSS-Parser & Farb-Helfer für die statischen Wächter (ohne Abhängigkeiten).
 *
 * parseCss(text) liefert einen Baum aus at-Regeln (@media, @supports, @container, @font-face …) und
 * Stil-Regeln mit Deklarationen samt Zeilennummer. Verschachtelte Regeln (CSS Nesting) werden ebenfalls
 * erkannt. Kein vollständiger CSS-Parser – genug, um Regeln aus AGENTS.md zuverlässig zu prüfen.
 */
"use strict";

const fs = require("node:fs");
const path = require("node:path");

function stylesheetPaths(root) {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  return Array.from(html.matchAll(/<link\b[^>]*\brel="stylesheet"[^>]*\bhref="(css\/[^"]+\.css)"/g), m => m[1]);
}

function readStylesheets(root) {
  return stylesheetPaths(root).map(file => ({ file, text: fs.readFileSync(path.join(root, file), "utf8") }));
}

function buildLineIndex(text) {
  const starts = [0];
  for (let i = 0; i < text.length; i++) if (text.charCodeAt(i) === 10) starts.push(i + 1);
  return (offset) => {
    let lo = 0;
    let hi = starts.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (starts[mid] <= offset) lo = mid;
      else hi = mid - 1;
    }
    return lo + 1;
  };
}

/** Teilt an Trennzeichen auf oberster Ebene (außerhalb von (), [], Strings). */
function splitTopLevel(str, sep = ",") {
  const out = [];
  let depth = 0;
  let quote = null;
  let buf = "";
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (quote) {
      buf += ch;
      if (ch === "\\") { buf += str[++i] || ""; continue; }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") { quote = ch; buf += ch; continue; }
    if (ch === "(" || ch === "[") depth++;
    else if (ch === ")" || ch === "]") depth--;
    if (ch === sep && depth === 0) {
      out.push(buf.trim());
      buf = "";
      continue;
    }
    buf += ch;
  }
  if (buf.trim()) out.push(buf.trim());
  return out;
}

function parseDeclaration(raw, line) {
  const idx = raw.indexOf(":");
  if (idx <= 0) return null;
  const propRaw = raw.slice(0, idx).trim();
  let value = raw.slice(idx + 1).trim();
  const important = /!\s*important\s*$/i.test(value);
  if (important) value = value.replace(/!\s*important\s*$/i, "").trim();
  const prop = propRaw.startsWith("--") ? propRaw : propRaw.toLowerCase();
  return { prop, value, important, line };
}

function parseCss(text) {
  const lineOf = buildLineIndex(text);
  const root = { type: "root", children: [], decls: [], parent: null };
  let i = 0;

  function parseBlock(node) {
    let buf = "";
    let bufStart = i;
    let parenDepth = 0;
    while (i < text.length) {
      const ch = text[i];
      const next = text[i + 1];
      if (ch === "/" && next === "*") {
        const end = text.indexOf("*/", i + 2);
        i = end === -1 ? text.length : end + 2;
        continue;
      }
      if (ch === '"' || ch === "'") {
        const quote = ch;
        let j = i + 1;
        while (j < text.length && text[j] !== quote) {
          if (text[j] === "\\") j++;
          j++;
        }
        if (!buf.trim()) bufStart = i;
        buf += text.slice(i, j + 1);
        i = j + 1;
        continue;
      }
      if (ch === "(") parenDepth++;
      if (ch === ")") parenDepth--;
      if (parenDepth > 0) {
        if (!buf.trim()) bufStart = i;
        buf += ch;
        i++;
        continue;
      }
      if (ch === "{") {
        const prelude = buf.trim();
        const line = lineOf(bufStart);
        i++;
        let child;
        if (prelude.startsWith("@")) {
          const m = /^@([\w-]+)\s*([\s\S]*)$/.exec(prelude);
          child = { type: "at", name: m ? m[1].toLowerCase() : prelude, prelude: m ? m[2].trim() : "", children: [], decls: [], line, parent: node };
        } else {
          child = { type: "rule", selector: prelude, selectors: splitTopLevel(prelude), children: [], decls: [], line, parent: node };
        }
        node.children.push(child);
        parseBlock(child);
        buf = "";
        bufStart = i;
        continue;
      }
      if (ch === "}") {
        if (buf.trim()) {
          const d = parseDeclaration(buf.trim(), lineOf(bufStart));
          if (d) node.decls.push(d);
        }
        i++;
        return;
      }
      if (ch === ";") {
        const raw = buf.trim();
        if (raw && !raw.startsWith("@")) {
          const d = parseDeclaration(raw, lineOf(bufStart));
          if (d) node.decls.push(d);
        } else if (raw.startsWith("@")) {
          node.children.push({ type: "at-statement", text: raw, line: lineOf(bufStart), parent: node, children: [], decls: [] });
        }
        buf = "";
        i++;
        bufStart = i;
        continue;
      }
      if (!buf.trim()) bufStart = i;
      buf += ch;
      i++;
    }
  }

  parseBlock(root);
  return root;
}

/** Alle Knoten (Tiefensuche) samt Vorfahren-Kette. */
function walk(node, visit, ancestors = []) {
  for (const child of node.children || []) {
    visit(child, ancestors);
    walk(child, visit, [...ancestors, child]);
  }
}

// ---------- Farben & WCAG-Kontrast ----------

function parseColor(raw) {
  const v = String(raw || "").trim().toLowerCase();
  let m = /^#([0-9a-f]{3,8})$/.exec(v);
  if (m) {
    let hex = m[1];
    if (hex.length === 3 || hex.length === 4) hex = hex.split("").map(c => c + c).join("");
    if (hex.length !== 6 && hex.length !== 8) return null;
    const n = (s) => parseInt(s, 16);
    return { r: n(hex.slice(0, 2)), g: n(hex.slice(2, 4)), b: n(hex.slice(4, 6)), a: hex.length === 8 ? n(hex.slice(6, 8)) / 255 : 1 };
  }
  m = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/.exec(v);
  if (m) {
    let a = 1;
    if (m[4] !== undefined) a = m[4].endsWith("%") ? parseFloat(m[4]) / 100 : parseFloat(m[4]);
    return { r: +m[1], g: +m[2], b: +m[3], a };
  }
  if (v === "white") return { r: 255, g: 255, b: 255, a: 1 };
  if (v === "black") return { r: 0, g: 0, b: 0, a: 1 };
  if (v === "transparent") return { r: 0, g: 0, b: 0, a: 0 };
  return null;
}

/** color-mix(in srgb, A p%, B [q%]) – nur sRGB (genügt für die Tokens in css/*.css). */
function mixColors(a, pa, b) {
  const t = pa;
  return {
    r: a.r * t + b.r * (1 - t),
    g: a.g * t + b.g * (1 - t),
    b: a.b * t + b.b * (1 - t),
    a: a.a * t + b.a * (1 - t)
  };
}

function compositeOver(fg, bg) {
  const a = fg.a;
  return { r: fg.r * a + bg.r * (1 - a), g: fg.g * a + bg.g * (1 - a), b: fg.b * a + bg.b * (1 - a), a: 1 };
}

function relativeLuminance(c) {
  const ch = (v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * ch(c.r) + 0.7152 * ch(c.g) + 0.0722 * ch(c.b);
}

function contrastRatio(fg, bg) {
  const solidBg = bg.a < 1 ? compositeOver(bg, { r: 255, g: 255, b: 255, a: 1 }) : bg;
  const solidFg = fg.a < 1 ? compositeOver(fg, solidBg) : fg;
  const l1 = relativeLuminance(solidFg);
  const l2 = relativeLuminance(solidBg);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

module.exports = { stylesheetPaths, readStylesheets, parseCss, walk, splitTopLevel, parseColor, mixColors, compositeOver, contrastRatio, relativeLuminance };
