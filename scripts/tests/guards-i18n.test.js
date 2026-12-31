// i18n-Wächter (statisch, Tier „fast“): Platzhalter-Parität über alle 21 Sprachen und kaputte Template-Strings.
//  • Quellen i18n/*.js: Jede Übersetzung hat genau die Platzhalter ({n}, {name} …) ihrer Referenz
//    (deutscher Schlüssel bei registerColocatedPhrases, sonst de bzw. en desselben Eintrags).
//  • Keine Reste wie „undefined“, „NaN“, „${…}“ oder „{{…}}“ in Übersetzungen.
//  • tf(de, en, vars) im Code: de und en tragen dieselben Platzhalter, und vars liefert jeden davon
//    (tf ersetzt fehlende Variablen stillschweigend durch "" – der Text wäre dann lückenhaft).
//  • tr(de, en) enthält keine Platzhalter (sie würden wörtlich angezeigt) – dafür gibt es tf().
// Die Prüfung der Schlüssel-Vollständigkeit macht check-project.py; hier geht es um den Inhalt.
"use strict";

const LANGS = ["de", "en", "fr", "es", "it", "nl", "da", "no", "pl", "tr", "uk", "ur", "ar", "sv", "el", "fi", "pt", "ja", "cs", "ko", "hu"];
// Exakt die Platzhalter-Syntax von tf() (i18n.js)
const PLACEHOLDER_RE = /\{([a-zA-Z0-9_]+)(?:\|[^{}]+)?\}/g;
const SUSPICIOUS_RE = /\bundefined\b|\bNaN\b|\$\{|\{\{|\}\}/;

const placeholderKey = (s) => [...new Set([...String(s).matchAll(PLACEHOLDER_RE)].map(m => m[1]))].sort().join(",");
const isLangMap = (o) => o && typeof o === "object" && !Array.isArray(o) && Object.keys(o).filter(k => LANGS.includes(k)).length >= 3;

// Zeichenvorrat einer WOFF2-Datei aus ihrer cmap-Tabelle (Formate 4 und 12)
function readWoff2Codepoints(buf) {
  let pos = 48;
  const readBase128 = () => {
    let value = 0;
    for (;;) {
      const byte = buf[pos++];
      value = value * 128 + (byte & 0x7f);
      if (!(byte & 0x80)) return value;
    }
  };
  // Nummern der bekannten Tabellen laut WOFF2-Spezifikation: 0 = cmap, 10 = glyf, 11 = loca
  let offset = 0, cmapAt = -1;
  for (let n = buf.readUInt16BE(12); n > 0; n--) {
    const flags = buf[pos++];
    const tag = flags & 0x3f, version = flags >> 6;
    if (tag === 0x3f) pos += 4;
    const origLength = readBase128();
    const isTransformed = tag === 10 || tag === 11 ? version !== 3 : version !== 0;
    const length = isTransformed ? readBase128() : origLength;
    if (tag === 0) cmapAt = offset;
    offset += length;
  }
  const data = require("zlib").brotliDecompressSync(buf.subarray(pos, pos + buf.readUInt32BE(20)));
  const cmap = data.subarray(cmapAt);
  const covered = new Set();
  for (let i = 0; i < cmap.readUInt16BE(2); i++) {
    const sub = cmap.subarray(cmap.readUInt32BE(4 + i * 8 + 4));
    const format = sub.readUInt16BE(0);
    if (format === 12) {
      for (let g = 0; g < sub.readUInt32BE(12); g++) {
        for (let cp = sub.readUInt32BE(16 + g * 12); cp <= sub.readUInt32BE(20 + g * 12); cp++) covered.add(cp);
      }
    } else if (format === 4) {
      const segX2 = sub.readUInt16BE(6);
      for (let s = 0; s < segX2; s += 2) {
        const end = sub.readUInt16BE(14 + s), start = sub.readUInt16BE(16 + segX2 + s);
        for (let cp = start; cp <= end && cp < 0xffff; cp++) covered.add(cp);
      }
    }
  }
  return covered;
}

function collectLeaves(value, prefix, out) {
  if (typeof value === "string") out[prefix] = value;
  else if (value && typeof value === "object") for (const k of Object.keys(value)) collectLeaves(value[k], prefix ? `${prefix}.${k}` : k, out);
  return out;
}

// Läuft über eine beliebige Datenstruktur, findet Sprach-Maps und vergleicht deren Texte mit der Referenz.
function scanTranslations(entries) {
  const issues = [];
  let maps = 0, strings = 0, withPlaceholders = 0;
  const visit = (node, where, phraseKey) => {
    if (isLangMap(node)) {
      maps++;
      const perLang = {};
      for (const l of LANGS) if (node[l] != null) perLang[l] = collectLeaves(node[l], "", {});
      const reference = phraseKey != null ? { "": phraseKey } : (perLang.de || perLang.en || null);
      for (const l of Object.keys(perLang)) {
        for (const [p, s] of Object.entries(perLang[l])) {
          strings++;
          const at = `${where} [${l}${p ? "." + p : ""}]`;
          if (SUSPICIOUS_RE.test(s)) issues.push(`${at} verdächtiger Inhalt: ${s.slice(0, 80)}`);
          const ref = reference && reference[p];
          if (ref == null) continue;
          const want = placeholderKey(ref);
          const got = placeholderKey(s);
          if (want) withPlaceholders++;
          if (want !== got) issues.push(`${at} Platzhalter {${got}} statt {${want}}: ${s.slice(0, 80)}`);
        }
      }
      return;
    }
    if (Array.isArray(node)) node.forEach((x, i) => visit(x, `${where}[${i}]`));
    else if (node && typeof node === "object") for (const k of Object.keys(node)) visit(node[k], `${where}.${k}`);
  };
  for (const e of entries) {
    if (e.kind === "phrases") for (const k of Object.keys(e.data)) visit(e.data[k], `${e.rel} ${JSON.stringify(k).slice(0, 60)}`, k);
    else visit(e.data, `${e.rel} ${e.kind}`);
  }
  return { issues, maps, strings, withPlaceholders };
}

// ── Mini-Lexer für tr()/tf()-Aufrufe mit String-Literalen ────────────────────────────────────────────────────
function readStringLiteral(src, i) {
  const q = src[i];
  if (q !== '"' && q !== "'" && q !== "`") return null;
  let out = "";
  let j = i + 1;
  while (j < src.length) {
    const c = src[j];
    if (c === "\\") {
      const n = src[j + 1];
      if (n === "u") { out += String.fromCharCode(parseInt(src.substr(j + 2, 4), 16)); j += 6; continue; }
      out += n === "n" ? "\n" : n;
      j += 2;
      continue;
    }
    if (q === "`" && c === "$" && src[j + 1] === "{") return { dynamic: true, end: j };
    if (c === q) return { value: out, end: j + 1 };
    out += c;
    j++;
  }
  return null;
}
const skipWs = (src, i) => { while (i < src.length && /\s/.test(src[i])) i++; return i; };

function readBalanced(src, i) {
  let depth = 0;
  let j = i;
  while (j < src.length) {
    const c = src[j];
    if (c === '"' || c === "'" || c === "`") {
      const s = readStringLiteral(src, j);
      if (s && !s.dynamic) { j = s.end; continue; }
      let k = j + 1;
      while (k < src.length && src[k] !== c) { if (src[k] === "\\") k++; k++; }
      j = k + 1;
      continue;
    }
    if (c === "{" || c === "(" || c === "[") depth++;
    if (c === "}" || c === ")" || c === "]") { depth--; if (depth === 0) return { text: src.slice(i, j + 1), end: j + 1 }; }
    j++;
  }
  return null;
}

function objectLiteralKeys(text) {
  const inner = text.slice(1, -1);
  const parts = [];
  let depth = 0, cur = "";
  for (let i = 0; i < inner.length; i++) {
    const c = inner[i];
    if (c === '"' || c === "'" || c === "`") {
      const s = readStringLiteral(inner, i);
      if (s && !s.dynamic) { cur += inner.slice(i, s.end); i = s.end - 1; continue; }
    }
    if ("{([".includes(c)) depth++;
    if ("})]".includes(c)) depth--;
    if (c === "," && depth === 0) { parts.push(cur); cur = ""; continue; }
    cur += c;
  }
  if (cur.trim()) parts.push(cur);
  const keys = [];
  let spread = false;
  for (const p of parts) {
    const t = p.trim();
    if (t.startsWith("...")) { spread = true; continue; }
    const m = /^["']?([A-Za-z0-9_$]+)["']?\s*(?::|$|\()/.exec(t);
    if (m) keys.push(m[1]);
  }
  return { keys, spread };
}

function scanTrTfCalls(rel, src) {
  const issues = [];
  let tfCalls = 0, trCalls = 0;
  const lineStarts = [0];
  for (let i = src.indexOf("\n"); i !== -1; i = src.indexOf("\n", i + 1)) lineStarts.push(i + 1);
  const lineOf = (idx) => {
    let lo = 0, hi = lineStarts.length - 1;
    while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (lineStarts[mid] <= idx) lo = mid; else hi = mid - 1; }
    return lo + 1;
  };
  for (const fn of ["tf", "tr"]) {
    const re = new RegExp(`(?<![\\w$.])${fn}\\s*\\(`, "g");
    let m;
    while ((m = re.exec(src))) {
      let i = skipWs(src, m.index + m[0].length);
      const a = readStringLiteral(src, i);
      if (!a || a.dynamic) continue;
      i = skipWs(src, a.end);
      if (src[i] !== ",") continue;
      i = skipWs(src, i + 1);
      const b = readStringLiteral(src, i);
      if (!b || b.dynamic) continue;
      const pa = placeholderKey(a.value);
      const pb = placeholderKey(b.value);
      const at = `${rel}:${lineOf(m.index)}`;
      if (fn === "tr") {
        trCalls++;
        if (pa || pb) issues.push(`${at} tr() mit Platzhaltern {${pa || pb}} – würde wörtlich erscheinen, tf() nutzen`);
        continue;
      }
      tfCalls++;
      if (pa !== pb) issues.push(`${at} tf(): de {${pa}} ≠ en {${pb}}`);
      i = skipWs(src, b.end);
      const needed = [...new Set((pa + "," + pb).split(",").filter(Boolean))];
      if (src[i] === ",") {
        i = skipWs(src, i + 1);
        if (src[i] === "{") {
          const o = readBalanced(src, i);
          if (o) {
            const { keys, spread } = objectLiteralKeys(o.text);
            const missing = needed.filter(k => !keys.includes(k));
            if (missing.length && !spread) issues.push(`${at} tf(): vars ohne {${missing.join(",")}}`);
          }
        }
      } else if (src[i] === ")" && needed.length) {
        issues.push(`${at} tf() ohne vars, obwohl der Text {${needed.join(",")}} enthält`);
      }
    }
  }
  return { issues, tfCalls, trCalls };
}

module.exports = (t) => {
  const { assert, fs, path, vm, ROOT, sb, getLex } = t;

  function loadI18nSources() {
    const dir = path.join(ROOT, "i18n");
    const entries = [];
    for (const file of fs.readdirSync(dir).filter(f => f.endsWith(".js")).sort()) {
      const rel = `i18n/${file}`;
      const src = fs.readFileSync(path.join(dir, file), "utf8");
      const ctx = { console };
      const capture = (kind) => (data) => entries.push({ rel, kind, data });
      ctx.registerColocatedStatic = capture("static");
      ctx.registerColocatedPhrases = capture("phrases");
      ctx.registerColocatedQuotes = capture("quotes");
      ctx.registerColocatedTables = capture("tables");
      vm.createContext(ctx);
      vm.runInContext(src, ctx, { filename: rel });
      for (const m of src.matchAll(/^const ([A-Z][A-Z0-9_]*)\s*=/gm)) {
        entries.push({ rel, kind: `const ${m[1]}`, data: vm.runInContext(m[1], ctx) });
      }
    }
    return entries;
  }

  const codeFiles = () => ["app.js", "audio.js", "knowledge.js", "i18n.js"]
    .concat(fs.readdirSync(path.join(ROOT, "js")).filter(f => f.endsWith(".js")).sort().map(f => `js/${f}`));

  t.suite("guards-i18n");

  t.test("Zahlformen {n|…}: drei Formen für pl, uk und cs, vier für ar, Variable im Schlüssel, Zahl geht nicht verloren", { tier: "fast", isolate: false }, () => {
    const problems = [];
    let found = 0;
    for (const { rel, kind, data } of loadI18nSources()) {
      for (const [at, text] of Object.entries(collectLeaves(data, "", {}))) {
        for (const [, name, forms] of text.matchAll(/\{([a-zA-Z0-9_]+)\|([^{}]*)\}/g)) {
          found++;
          const list = forms.split("|");
          const lang = (at.match(/\.(pl|uk|cs|ar)$/) || [])[1];
          if (kind !== "phrases" || !lang) { problems.push(`${rel} ${at}: Zahlform nur in phrases-*.js für pl, uk, cs und ar`); continue; }
          if (list.some(f => !f.trim()) || list.length !== (lang === "ar" ? 4 : 3)) problems.push(`${rel} ${at}: ${lang === "ar" ? "vier" : "drei"} Formen nötig`);
          // Arabisch trägt die Zahl als # in den Formen, sonst steht {n} davor
          const numberShown = lang === "ar" ? list.slice(2).every(f => f.includes("#")) : text.includes(`{${name}}`);
          if (!numberShown) problems.push(`${rel} ${at}: Zahl fehlt im Text`);
          if (!at.includes(`{${name}}`)) problems.push(`${rel} ${at}: Variable ${name} fehlt im Schlüssel`);
        }
      }
    }
    assert.ok(found >= 16, `nur ${found} Zahlformen gefunden`);
    assert.deepEqual(problems, []);
  });

  t.test("Halbtöne und Bünde haben auf Polnisch, Ukrainisch und Tschechisch die richtige Zahlform", { tier: "fast" }, ctx => {
    const state = ctx.resetAppState();
    const words = {
      pl: { semi: { one: "półton", few: "półtony", many: "półtonów" }, fret: { one: "próg", few: "progi", many: "progów" } },
      uk: { semi: { one: "півтон", few: "півтони", many: "півтонів" }, fret: { one: "лад", few: "лади", many: "ладів" } },
      cs: { semi: { one: "půltón", few: "půltóny", other: "půltónů" }, fret: { one: "pražec", few: "pražce", other: "pražců" } }
    };
    for (const lang of ["pl", "uk", "cs"]) {
      state.settings.language = lang;
      const rules = new Intl.PluralRules(lang);
      for (let n = 1; n <= 125; n++) {
        const form = rules.select(n);
        assert.equal(sb.formatIntervalUnitCount(n, "semitones"), `${n} ${words[lang].semi[form]}`);
        assert.equal(sb.formatIntervalUnitCount(n, "frets"), `${n} ${words[lang].fret[form]}`);
      }
      assert.equal(sb.formatTabReadDistance(3), `3 ${words[lang].fret.few}`);
    }
    state.settings.language = "pl";
    assert.equal(sb.tf("Etwa {n} Halbtöne zu tief", "", { n: 1 }), "Około 1 półtonu za nisko");
    assert.equal(sb.tf("Etwa {n} Halbtöne zu tief", "", { n: 3 }), "Około 3 półtonów za nisko");
    assert.equal(sb.tf("{n} Töne • Umfang: {span} Halbtöne", "", { n: 5, span: 22 }), "5 dźwięków • Rozpiętość: 22 półtony");
    state.settings.language = "uk";
    assert.equal(sb.tf("Tipp: Zähle {n} Halbtöne {dir} ab {root}.", "", { n: 4, dir: "вгору", root: "C" }), "Підказка: відрахуй 4 півтони вгору від C.");
    state.settings.language = "fr";
    assert.equal(sb.formatIntervalUnitCount(3, "semitones"), "3 demi-tons");
  });

  t.test("Koreanische Partikeln passen zum letzten gesprochenen Laut, auch hinter Tonnamen, Zahlen und Klammern", { tier: "fast" }, ctx => {
    const state = ctx.resetAppState();
    state.settings.language = "ko";
    for (const [word, topic, direction] of [
      ["근음", "은", "으로"], ["코드", "는", "로"], ["솔", "은", "로"], ["C", "는", "로"], ["F♯", "은", "으로"], ["B♭", "은", "으로"],
      ["Am", "는", "로"], ["M", "은", "으로"], ["7", "은", "로"], ["3", "은", "으로"], ["G2", "는", "로"], ["−6 dB", "은", "로"],
      ["440 Hz", "는", "로"], ["장3도 (M3)", "는", "로"], ["<strong>라</strong>", "는", "로"], ["‘솔♯’", "은", "으로"]
    ]) {
      // Hinter ) und ’ hält ein Wortverbinder die Partikel fest, sonst stünde sie allein in der nächsten Zeile.
      const joiner = /[)’]$/.test(word) || word.endsWith(">") && /[)’]</.test(word) ? "\u2060" : "";
      assert.equal(sb.resolveKoreanParticles(`${word}은(는)`), word + joiner + topic);
      assert.equal(sb.resolveKoreanParticles(`${word}(으)로`), word + joiner + direction);
    }
    assert.equal(sb.resolveKoreanParticles("‘근음’\u2060(으)로"), "‘근음’\u2060으로");
    assert.equal(sb.applyKoreanTypography("<b title=\"(a)는\">코드(화음)</b>라고, {x}(으)로"), "<b title=\"(a)는\">코드(화음)</b>\u2060라고, {x}(으)로");
    assert.equal(sb.resolveKoreanParticles("도이에요(예요)"), "도예요");
    assert.equal(sb.resolveKoreanParticles("Xyz은(는)"), "Xyz은(는)", "unklarer Endlaut: beide Formen behalten");
    assert.equal(sb.tf("{note} fehlt", "", { note: "C♯" }).includes("("), false);
    state.settings.language = "de";
    assert.equal(sb.resolveKoreanParticles("C은(는)"), "C은(는)");
  });

  t.test("Ungarischer Artikel richtet sich nach dem gesprochenen Anlaut, auch bei Tonnamen, Akkorden, Stufen und Zahlen", { tier: "fast" }, ctx => {
    const state = ctx.resetAppState();
    state.settings.language = "hu";
    for (const [word, article] of [
      ["Esz-dúr", "az"], ["F-dúr", "az"], ["Fisz-dúr", "a"], ["Asz", "az"], ["C-dúr", "a"], ["H", "a"], ["Fm7", "az"], ["Gm7", "a"],
      ["I", "az"], ["IV", "a"], ["V7", "az"], ["vi", "a"], ["1", "az"], ["5", "az"], ["12", "a"], ["50", "az"], ["3", "a"],
      ["„Akkordok”", "az"], ["<strong>ütem</strong>", "az"], ["„Ritmus”", "a"]
    ]) {
      assert.equal(sb.resolveHungarianArticles(`a(z) ${word}`), `${article} ${word}`);
      assert.equal(sb.resolveHungarianArticles(`Hallgasd: A(z) ${word}`), `Hallgasd: ${article === "az" ? "Az" : "A"} ${word}`);
    }
    assert.equal(sb.tf("Bei „{topic}“ ist eine sichere Stufe wieder dran. {n} Aufgaben genügen zum Auffrischen.", "", { topic: "Akkordok", n: 5 }).startsWith("Az „Akkordok” "), true);
    state.settings.language = "de";
    assert.equal(sb.resolveHungarianArticles("a(z) C"), "a(z) C");
  });

  t.test("Ungarisch: „a(z)“ steht nur vor Platzhaltern", { tier: "fast", isolate: false }, () => {
    const issues = [];
    for (const rel of ["i18n/dist/lang-hu.js", "knowledge/dist/knowledge-hu.js"]) {
      const src = fs.readFileSync(path.join(ROOT, rel), "utf8");
      for (const m of src.matchAll(/\b[Aa]\(z\)(?! (?:<[^>]*>)*[„(]?(?:<[^>]*>)*[{$])/g)) issues.push(`${rel}: ${src.slice(m.index, m.index + 50)}`);
    }
    assert.deepStrictEqual(issues, [], "Artikel fest wählen:\n  " + issues.join("\n  "));
  });

  t.test("Ungarische Notation: Tonnamen, Intervallkürzel und Rhythmussilben nach Kodály", { tier: "fast" }, ctx => {
    const state = ctx.resetAppState();
    state.settings.language = "hu";
    assert.equal(sb.getKeyDisplayName("Eb", "major"), "Esz-dúr");
    assert.equal(sb.getKeyDisplayName("F#", "minor"), "fisz-moll");
    assert.equal(sb.getKeyDisplayName("Bb", "major"), "B-dúr");
    assert.equal(sb.getKeyDisplayName("B", "minor"), "h-moll");
    assert.deepStrictEqual(["P5", "M3", "m3", "A4", "d5"].map(sym => sb.formatIntervalSymbol(sym)), ["T5", "N3", "k3", "b4", "sz5"]);
    assert.equal(sb.formatLevelName(4), "4. szint");
    assert.equal(sb.formatScaleTitle("D", "Dór"), "D-dór");
    assert.equal(sb.formatScaleTitle("D", "Dúr (ión)"), "D-dúr (ión)");
    assert.equal(sb.formatScaleTitle("D", "Összhangzatos moll"), "D összhangzatos moll");
    assert.equal(sb.getRhythmWheelFigureLabel({ kodaly: "Ta" }, "kodaly", "hu"), "Tá");
    state.settings.language = "de";
    assert.equal(sb.formatLevelName(4), "Stufe 4");
    assert.equal(sb.formatScaleTitle("D", "Dorisch"), "D Dorisch");
    assert.equal(sb.formatScaleTitle("C", "Dur (Ionisch)"), "C-Dur (Ionisch)");
    assert.equal(sb.formatScaleTitle("A", "Moll-Pentatonik"), "a-Moll-Pentatonik");
    assert.equal(sb.formatScaleTitle("Gis", "Harmonisch Moll"), "gis-Moll harmonisch");
  });

  t.test("Tonsilben: Japanisch, Koreanisch und Ungarisch singen in Moll mit La als Grundton", { tier: "fast" }, ctx => {
    const state = ctx.resetAppState();
    const row = tonality => ["Do", "Re", tonality === "minor" ? "Me" : "Mi", "Fa", "Sol", tonality === "minor" ? "Le" : "La", "Ti"]
      .map(s => sb.getSolfegeSyllableName(s, tonality)).join(" ");
    for (const [lang, major, minor, range] of [
      ["ja", "ド レ ミ ファ ソ ラ シ", "ラ シ ド レ ミ ファ ソ♯", "ラ〜レ"],
      ["ko", "도 레 미 파 솔 라 시", "라 시 도 레 미 파 솔♯", "라\u2060~\u2060레"],
      ["hu", "Dó Ré Mi Fá Szó Lá Ti", "Lá Ti Dó Ré Mi Fá Szi", "Lá–Ré"],
      ["de", "Do Re Mi Fa Sol La Ti", "Do Re Me Fa Sol Le Ti", "Do–Fa"]
    ]) {
      state.settings.language = lang;
      assert.equal(row("major"), major);
      assert.equal(row("minor"), minor);
      assert.equal(sb.getSolfegeRangeName("do-fa", "minor"), range);
    }
  });

  t.test("Halbtöne, Bünde und Tasten haben auf Arabisch die richtige Zahlform", { tier: "fast" }, ctx => {
    ctx.resetAppState().settings.language = "ar";
    const words = {
      semitones: { one: "نصف نغمة", two: "نصفا نغمة", few: "أنصاف نغمات", many: "نصف نغمة" },
      frets: { one: "عتبة واحدة", two: "عتبتان", few: "عتبات", many: "عتبة" },
      keys: { one: "مفتاح واحد", two: "مفتاحان", few: "مفاتيح", many: "مفتاحًا" }
    };
    const rules = new Intl.PluralRules("ar");
    for (const [mode, forms] of Object.entries(words)) {
      for (let n = 1; n <= 99; n++) {
        const form = rules.select(n);
        assert.equal(sb.formatIntervalUnitCount(n, mode), n <= 2 ? forms[form] : `${n} ${forms[form]}`);
      }
    }
    // Nach Präposition und im Akkusativ endet der Dual auf -ay
    assert.equal(sb.tf("Etwa {n} Halbtöne zu tief", "", { n: 2 }), "أخفض بنحو نصفي بُعد");
    assert.equal(sb.tf("Etwa {n} Halbtöne zu hoch", "", { n: 12 }), "أعلى بنحو 12 نصف بُعد");
    assert.equal(sb.tf("{notes} • {semi} Halbtöne", "", { notes: "C → D", semi: 2 }), "C → D • نصفا بُعد");
    assert.equal(sb.tf("{n} Töne • Umfang: {span} Halbtöne", "", { n: 5, span: 22 }), "5 نغمات • المدى: 22 نصف بُعد");
    assert.equal(sb.tf("{n} Halbtöne", "", { n: 0 }), "0 نصف نغمة");
  });

  t.test("Wächter-Selbsttest: Platzhalter-Fehler und verdächtige Reste werden erkannt", { tier: "fast", isolate: false }, () => {
    const sample = [
      { rel: "probe", kind: "static", data: { k: { de: "Schritt {n} von {total}", en: "Step {n} of {total}", fr: "Étape {n} sur {totl}", es: "Paso {n}", it: "Passo {n} di {total}" } } },
      { rel: "probe", kind: "phrases", data: { "Noch {n} Min.": { fr: "Encore {n} min", es: "Quedan undefined min", it: "Ancora {m} min" } } },
    ];
    const res = scanTranslations(sample);
    assert.strictEqual(res.issues.length, 5, res.issues.join("\n"));
    assert.ok(res.issues.some(x => /\[fr\].*\{n,totl\}/.test(x)), "Tippfehler im Platzhalter nicht erkannt");
    assert.ok(res.issues.some(x => /\[es\].*verdächtig/.test(x)), "„undefined“ nicht erkannt");
    const code = [
      'tf("Noch {n} Min.", "{n} min left", { n: 3 });',
      'tf("Stufe {level}", "Level {lvl}", { level: 1, lvl: 1 });',
      'tf("Hallo {name}", "Hi {name}", { user: "x" });',
      'tf("Hallo {name}", "Hi {name}", { ...vars });',
      'tr("Noch {n}", "{n} left");',
      'tf(`Dyn ${x}`, "y");',
    ].join("\n");
    const calls = scanTrTfCalls("probe.js", code);
    assert.strictEqual(calls.tfCalls, 4);
    assert.deepStrictEqual(calls.issues.map(x => x.replace(/^probe\.js:(\d+).*$/, "$1")).sort(), ["2", "3", "5"], calls.issues.join("\n"));
  });

  t.test("Übersetzungen: Platzhalter-Parität über alle 21 Sprachen, keine kaputten Reste", { tier: "fast", isolate: false }, () => {
    const entries = loadI18nSources();
    assert.ok(entries.some(e => e.kind === "phrases") && entries.some(e => e.kind === "static"), "i18n-Quellen nicht geladen");
    const res = scanTranslations(entries);
    assert.ok(res.maps > 3000, `zu wenige Sprach-Einträge erkannt (${res.maps})`);
    assert.ok(res.withPlaceholders > 500, `zu wenige Texte mit Platzhaltern (${res.withPlaceholders}) – Scanner kaputt?`);
    assert.deepStrictEqual(res.issues, [], "Übersetzungsfehler:\n  " + res.issues.slice(0, 40).join("\n  "));
  });

  t.test("Code: tf()-Platzhalter de = en und vollständig versorgt, tr() ohne Platzhalter", { tier: "fast", isolate: false }, () => {
    const issues = [];
    let tfCalls = 0, trCalls = 0;
    for (const rel of codeFiles()) {
      const res = scanTrTfCalls(rel, fs.readFileSync(path.join(ROOT, rel), "utf8"));
      issues.push(...res.issues);
      tfCalls += res.tfCalls;
      trCalls += res.trCalls;
    }
    assert.ok(tfCalls > 300 && trCalls > 1000, `zu wenige Aufrufe erkannt (tf ${tfCalls}, tr ${trCalls})`);
    assert.deepStrictEqual(issues, [], "tr()/tf()-Probleme:\n  " + issues.join("\n  "));
  });

  t.test("Wortwahl: „Korrigiere“ heißt nie „Correct …“, unbewertetes Üben nie „fehlerfrei“", { tier: "fast", isolate: false }, () => {
    const pairs = [];
    for (const rel of fs.readdirSync(path.join(ROOT, "js")).filter(name => name.endsWith(".js"))) {
      const src = fs.readFileSync(path.join(ROOT, "js", rel), "utf8");
      for (const m of src.matchAll(/\bt[rf]\(\s*"((?:[^"\\]|\\.)*)"\s*,\s*"((?:[^"\\]|\\.)*)"/g)) pairs.push({ rel, de: m[1], en: m[2] });
    }
    assert.ok(pairs.length > 3000, `nur ${pairs.length} Texte gefunden`);
    // Nach einem Fehler liest sich „Correct chord 1“ wie ein Lob
    assert.deepEqual(pairs.filter(p => /^Korrigier/.test(p.de) && /^Correct\b/.test(p.en)), []);
    assert.deepEqual(pairs.filter(p => /fehlerfrei/i.test(p.de) && /no penalt|freely/i.test(p.en)), []);
  });

  t.test("Fehlerkopf: überall „Noch nicht ganz“ und „… ist es nicht“ statt vieler Varianten", { isolate: false }, () => {
    const old = /"(?:KNAPP DANEBEN|FAST!|NOCHMAL (?:HINHÖREN|VERSUCHEN|PROBIEREN)|Knapp daneben|Leider falsch)|\? Nein"/;
    const files = ["app.js", ...fs.readdirSync(path.join(ROOT, "js")).filter(f => f.endsWith(".js")).map(f => `js/${f}`)];
    const hits = files.flatMap(file => fs.readFileSync(path.join(ROOT, file), "utf8").split("\n")
      .flatMap((line, i) => old.test(line) ? [`${file}:${i + 1}`] : []));
    assert.deepStrictEqual(hits, [], "tr(\"NOCH NICHT GANZ\", \"NOT QUITE\") und wrongAnswerText() verwenden");
  });

  t.test("Kompilierte Sprachpakete (i18n/dist) tragen dieselben Platzhalter wie die Quellen", { tier: "standard", isolate: false }, () => {
    // Fängt einen vergessenen build-i18n.py-Lauf nach einer Platzhalter-Korrektur ab (check-project prüft nur den Stand als Ganzes)
    const distDir = path.join(ROOT, "i18n", "dist");
    const files = fs.readdirSync(distDir).filter(f => /^lang-[a-z]{2}\.js$/.test(f));
    assert.strictEqual(files.length, LANGS.length, `erwartet ${LANGS.length} Sprachpakete, gefunden ${files.length}`);
    const packs = {};
    for (const file of files) {
      const lang = file.slice(5, 7);
      const ctx = { console, window: {} };
      ctx.registerCompiledLanguagePack = (l, p) => { if (l === lang) packs[lang] = p; };
      vm.createContext(ctx);
      vm.runInContext(fs.readFileSync(path.join(distDir, file), "utf8"), ctx, { filename: file });
      assert.ok(packs[lang] && typeof packs[lang] === "object", `${file}: registerCompiledLanguagePack nicht aufgerufen`);
    }
    const issues = [];
    let compared = 0;
    const deStatic = (packs.de && packs.de.staticStrings) || {};
    for (const [lang, pack] of Object.entries(packs)) {
      for (const [de, text] of Object.entries(pack.phrases || {})) {
        if (typeof text !== "string") continue;
        compared++;
        if (placeholderKey(de) !== placeholderKey(text)) issues.push(`lang-${lang}.js phrases ${JSON.stringify(de).slice(0, 50)} → {${placeholderKey(text)}}`);
      }
      if (lang === "de") continue;
      for (const [key, text] of Object.entries(pack.staticStrings || {})) {
        if (typeof text !== "string" || typeof deStatic[key] !== "string") continue;
        compared++;
        if (placeholderKey(deStatic[key]) !== placeholderKey(text)) issues.push(`lang-${lang}.js static ${key} → {${placeholderKey(text)}} statt {${placeholderKey(deStatic[key])}}`);
      }
    }
    assert.ok(compared > 20000, `zu wenige Einträge verglichen (${compared})`);
    assert.deepStrictEqual(issues, [], "Sprachpakete weichen ab (python3 scripts/build-i18n.py vergessen?):\n  " + issues.slice(0, 20).join("\n  "));
  });

  // „7“ und „6“ rutschen in JS-Objekten nach vorn: Nach Schlüsseln sortiert übersetzt, verschieben sich alle Namen.
  t.test("Akkordnamen: Die Tonformel in Klammern ist in jeder Sprache dieselbe", { tier: "fast", isolate: false }, () => {
    const chords = loadI18nSources().filter(e => e.kind === "tables").map(e => e.data.chords).find(Boolean);
    const formula = (entry) => (/[(（](1–[^()（）]*)[)）]/.exec(entry.label.replace(/[\u2066-\u2069\u200e\u200f]/g, "")) || [])[1];
    const issues = [];
    let checked = 0;
    for (const [key, byLang] of Object.entries(chords)) {
      const expected = formula(byLang.en);
      assert.ok(expected, `${key}: englischer Name ohne Tonformel`);
      for (const [lang, entry] of Object.entries(byLang)) {
        checked++;
        if (formula(entry) !== expected) issues.push(`chords.${key} [${lang}] „${entry.label}“ statt (${expected})`);
      }
    }
    assert.ok(checked >= 17 * 17, `zu wenige Akkordnamen geprüft (${checked})`);
    assert.deepStrictEqual(issues, [], "Akkordname passt nicht zum Akkord:\n  " + issues.join("\n  "));
  });

  // Urdu und Arabisch laufen von rechts nach links: „weiter“ zeigt nach links (… ←), „zurück“ nach rechts (→ …).
  t.test("i18n-Wächter: Pfeile an Knöpfen zeigen in Urdu und Arabisch in Leserichtung", { tier: "fast" }, () => {
    const listJs = (dir) => fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap(e =>
      e.isDirectory() ? (e.name === "dist" ? [] : listJs(`${dir}/${e.name}`)) : (e.name.endsWith(".js") ? [`${dir}/${e.name}`] : []));
    const issues = [];
    let checked = 0;
    for (const file of ["i18n", "js", "knowledge"].flatMap(listJs)) {
      const src = fs.readFileSync(path.join(ROOT, file), "utf8");
      for (const m of src.matchAll(/\b"?(ur|ar)"?:\s*(["`'])((?:(?!\2).)*)\2/g)) {
        checked++;
        if (/→\s*$/.test(m[3])) issues.push(`${file} [${m[1]}] ${m[3].slice(0, 60)}`);
      }
    }
    assert.ok(checked > 5000, `zu wenige Texte geprüft (${checked})`);
    assert.deepStrictEqual(issues, [], "„Weiter“-Pfeil zeigt gegen die Leserichtung (← verwenden):\n  " + issues.slice(0, 20).join("\n  "));
  });

  // Fehlt ein Zeichen in der Schrift, springt der Browser mitten im Wort auf eine Systemschrift.
  const FONT_SCRIPTS = [
    { name: "Japanische", lang: "ja", family: "LauscherSansJP", styles: ["Medium", "Bold"], minChars: 1000, script: "build-japanese-font.py",
      inScript: cp => (cp >= 0x2E80 && cp <= 0x9FFF) || (cp >= 0xF900 && cp <= 0xFAFF) || (cp >= 0xFF00 && cp <= 0xFFEF) },
    { name: "Koreanische", lang: "ko", family: "LauscherSansKR", styles: ["Regular", "Bold"], minChars: 700, script: "build-korean-font.py",
      inScript: cp => (cp >= 0x1100 && cp <= 0x11FF) || (cp >= 0x2E80 && cp <= 0x9FFF) || (cp >= 0xAC00 && cp <= 0xD7FF) || (cp >= 0xFF00 && cp <= 0xFFEF) }
  ];
  for (const { name, lang, family, styles, minChars, script, inScript } of FONT_SCRIPTS) {
    t.test(`${name} Schrift deckt alle Zeichen der App-Texte ab`, { tier: "fast", isolate: false }, () => {
      const css = fs.readFileSync(path.join(ROOT, "css/tokens-themes.css"), "utf8");
      const ranges = new RegExp(`${family}-${styles[0]}\\.woff2[^}]*?unicode-range:\\s*([^;]+);`).exec(css)[1]
        .split(",").map(r => r.trim().slice(2).split("-").map(hex => parseInt(hex, 16)));
      const text = [`i18n/dist/lang-${lang}.js`, `knowledge/dist/knowledge-${lang}.js`]
        .map(rel => fs.readFileSync(path.join(ROOT, rel), "utf8")).join("");
      const chars = [...new Set(text)].filter(char => inScript(char.codePointAt(0)));
      assert.ok(chars.length > minChars, `zu wenige Zeichen gefunden (${chars.length})`);
      const outside = chars.filter(char => !ranges.some(([from, to]) => char.codePointAt(0) >= from && char.codePointAt(0) <= to));
      assert.deepStrictEqual(outside, [], "Zeichen außerhalb von unicode-range in css/tokens-themes.css");
      for (const style of styles) {
        const covered = readWoff2Codepoints(fs.readFileSync(path.join(ROOT, `css/fonts/${family}/${family}-${style}.woff2`)));
        const missing = chars.filter(char => !covered.has(char.codePointAt(0)));
        assert.deepStrictEqual(missing, [], `${family}-${style}: Zeichen fehlen, scripts/${script} neu ausführen`);
      }
      // Die Sprachliste beim ersten Start zeigt Name und Motto. Fehlt dort ein Zeichen, lädt jeder die ganze Schrift.
      const cfg = getLex("APP_LANGUAGES")[lang];
      const picker = [...new Set(cfg.nativeName + cfg.tagline)].filter(char => ranges.some(([from, to]) => char.codePointAt(0) >= from && char.codePointAt(0) <= to));
      for (const style of styles) {
        const nameRanges = [...css.matchAll(new RegExp(`${family}-Name-${style}\\.woff2[^}]*?unicode-range:\\s*([^;]+);`, "g"))].map(m => m[1].split(",")
          .map(r => r.trim().slice(2).split("-").map(hex => parseInt(hex, 16))).flatMap(([from, to = from]) => Array.from({ length: to - from + 1 }, (_, i) => from + i)));
        const covered = readWoff2Codepoints(fs.readFileSync(path.join(ROOT, `css/fonts/${family}/${family}-Name-${style}.woff2`)));
        assert.ok(nameRanges.length > 0);
        assert.deepStrictEqual(picker.filter(char => !covered.has(char.codePointAt(0)) || nameRanges.some(cps => !cps.includes(char.codePointAt(0)))), [],
          `${family}-Name-${style}: PICKER_TEXT in scripts/${script} und unicode-range anpassen`);
      }
    });
  }

  // „{note}은(는)“ löst nur tf() auf. In tr()-Texten ohne Platzhalter stünden beide Formen auf dem Bildschirm.
  t.test("Koreanisch: Doppelte Partikeln stehen nur hinter Platzhaltern", { tier: "fast", isolate: false }, () => {
    const pair = /(.?)(?:은\(는\)|이\(가\)|을\(를\)|과\(와\)|\(으\)로|이에요\(예요\)|이었어요\(였어요\)|이어야\(여야\)|는\(은\)|가\(이\)|를\(을\)|와\(과\))/g;
    const issues = [];
    for (const rel of ["i18n/dist/lang-ko.js", "knowledge/dist/knowledge-ko.js"]) {
      const src = fs.readFileSync(path.join(ROOT, rel), "utf8");
      for (const m of src.matchAll(pair)) {
        if (!/[}>’”)♯♭]/.test(m[1])) issues.push(`${rel}: ${src.slice(Math.max(0, m.index - 25), m.index + 12)}`);
      }
    }
    assert.deepStrictEqual(issues, [], "Partikel fest wählen:\n  " + issues.join("\n  "));
  });

  t.test("Keine Übersetzung ohne Verwendung: Texte stehen im Code, Schlüssel in index.html oder im Code", { tier: "fast", isolate: false }, () => {
    // Erst zur Laufzeit zusammengesetzt („…Explorer“ in js/explorer.js, „mixer.toneHint.“ in js/state.js) oder nur im Android-Widget
    const BUILT_KEYS = /^(home\.\w+Explorer|mixer\.toneHint\.\w+|settings\.appearanceHint)$/;
    const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");
    // Ab jedem Anführungszeichen lesen, auch ab schließenden: liefert ein paar Texte zu viel, aber keinen zu wenig
    const inCode = new Set();
    for (const rel of [...codeFiles(), "legal.js", "i18n/tables.js", "i18n/achievements.js", "i18n/notation-terms.js"]) {
      const src = read(rel);
      for (const { index } of src.matchAll(/["'`]/g)) inCode.add(readStringLiteral(src, index)?.value);
    }
    const html = read("index.html");
    const unused = [];
    for (const { rel, kind, data } of loadI18nSources()) {
      if (kind !== "phrases" && kind !== "static") continue;
      for (const key of Object.keys(data)) {
        if (inCode.has(key) || (kind === "static" && (html.includes(`="${key}"`) || BUILT_KEYS.test(key)))) continue;
        unused.push(`${rel}: ${key}`);
      }
    }
    assert.deepStrictEqual(unused, [], "Ungenutzte Übersetzungen in allen Sprachen löschen:\n  " + unused.join("\n  "));
  });
};

module.exports.scanTranslations = scanTranslations;
module.exports.scanTrTfCalls = scanTrTfCalls;
