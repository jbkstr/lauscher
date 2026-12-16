// Kleiner, abhängigkeitsfreier Wohlgeformtheits-Check für SVG-/HTML-Schnipsel, wie die App sie als Strings baut.
// Prüft: ausgewogene Tags, gequotete Attribute, keine NaN/undefined/Infinity/null in Zahl- oder Geometrie-Attributen,
// keine „undefined“/„NaN“ im Text, endliche viewBox. Kein vollständiger XML-Parser – nur das, was Renderer-Fehler
// in der Praxis zeigen (fehlende Werte, vergessene Endtags, kaputte Interpolation).
"use strict";

const VOID_HTML = new Set(["br", "hr", "img", "input", "meta", "link", "source", "wbr", "col", "area", "base", "embed", "param", "track"]);
const NUMERIC_ATTRS = new Set([
  "x", "y", "x1", "x2", "y1", "y2", "cx", "cy", "r", "rx", "ry", "width", "height", "dx", "dy",
  "stroke-width", "opacity", "fill-opacity", "stroke-opacity", "font-size", "offset", "stroke-dashoffset"
]);
const GEOMETRY_ATTRS = new Set(["d", "points", "viewBox", "transform", "stroke-dasharray"]);
const BAD_TOKEN = /\b(?:NaN|undefined|Infinity|null)\b/;

/**
 * @returns {string[]} Liste der Befunde (leer = in Ordnung)
 */
function checkMarkup(markup, label = "SVG") {
  const problems = [];
  if (typeof markup !== "string") return [`${label}: kein String (${typeof markup})`];
  if (!markup.trim()) return [`${label}: leer`];
  const stack = [];
  const tagRe = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w:-]*)((?:\s+[^\s=>/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'>]+))?)*)\s*(\/?)>/g;
  let last = 0;
  let m;
  const textChunks = [];
  while ((m = tagRe.exec(markup)) !== null) {
    textChunks.push(markup.slice(last, m.index));
    last = tagRe.lastIndex;
    if (m[0].startsWith("<!--")) continue;
    const [, closing, rawName, attrs, selfClosing] = m;
    const name = rawName.toLowerCase();
    if (closing) {
      const open = stack.pop();
      if (open !== name) {
        problems.push(`${label}: </${name}> schließt ${open ? `<${open}>` : "nichts"}`);
        if (open) stack.push(open);
      }
      continue;
    }
    // Attribute einzeln prüfen
    const attrRe = /\s+([^\s=>/]+)(?:\s*=\s*("([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
    let a;
    while ((a = attrRe.exec(attrs)) !== null) {
      const attrName = a[1];
      if (a[2] === undefined) continue; // boolesches Attribut
      if (a[5] !== undefined) problems.push(`${label}: <${name} ${attrName}=${a[5]}> ohne Anführungszeichen`);
      const value = a[3] ?? a[4] ?? a[5] ?? "";
      if (BAD_TOKEN.test(value)) problems.push(`${label}: <${name} ${attrName}="${value}">`);
      if (NUMERIC_ATTRS.has(attrName) && value !== "" && !/%$|px$|em$|rem$|^auto$|^inherit$|^var\(/.test(value)) {
        const n = Number(value);
        if (!Number.isFinite(n)) problems.push(`${label}: <${name} ${attrName}="${value}"> ist keine endliche Zahl`);
      }
      if (attrName === "viewBox") {
        const parts = value.trim().split(/[\s,]+/).map(Number);
        if (parts.length !== 4 || parts.some(n => !Number.isFinite(n)) || parts[2] <= 0 || parts[3] <= 0) {
          problems.push(`${label}: viewBox="${value}"`);
        }
      }
      if (GEOMETRY_ATTRS.has(attrName) && /[^-+.\d\s,eE()a-zA-Z#%]/.test(value)) {
        problems.push(`${label}: <${name} ${attrName}="${value.slice(0, 40)}…"> enthält ungewöhnliche Zeichen`);
      }
    }
    if (selfClosing || VOID_HTML.has(name)) continue;
    stack.push(name);
  }
  textChunks.push(markup.slice(last));
  if (stack.length) problems.push(`${label}: nicht geschlossen: ${stack.map(n => `<${n}>`).join(" ")}`);
  const text = textChunks.join(" ");
  if (/[<>]/.test(text.replace(/&lt;|&gt;/g, ""))) problems.push(`${label}: lose spitze Klammer im Text`);
  if (BAD_TOKEN.test(text.replace(/\bnull\b/g, ""))) problems.push(`${label}: Text enthält ${text.match(BAD_TOKEN)[0]}`);
  return problems;
}

module.exports = { checkMarkup };
