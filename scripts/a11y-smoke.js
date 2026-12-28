/*
 * A11y-Prüfung für Lauscher (nur lokal, wird nie deployt): misst Barrierefreiheit in der laufenden App.
 *
 * Aufruf über python3 scripts/browser-check.py --a11y mit --screen, --group, --mode … (nie von Hand laden: Namen, Rollen,
 * Touch und reduzierte Bewegung stellt erst das Skript im Chrome ein). Die Ansichten öffnen text-layout-smoke.js und
 * browser-smoke.js; dieses Skript misst dort je Ansicht bzw. Übungszustand (neu, falsch, richtig):
 *
 *   Fehler (error)
 *     name          Bedienelement ohne Namen für Bildschirmleser (auch: nur ein Zeichen wie „▶“)
 *     label         sichtbarer Text fehlt im Namen (WCAG 2.5.3, nameWithVisibleText)
 *     state         gewählt/aktiv nur als Klasse, ohne aria-pressed/-selected/-checked/-current/-expanded
 *     mouse-only    wirkt anklickbar (cursor: pointer), ist aber nicht per Tastatur erreichbar
 *     hidden-focus  Tab erreicht ein Bedienelement in einem aria-hidden-Bereich
 *     tap           Tippfläche unter 24 px ohne Abstand zum Nachbarn (WCAG 2.5.8), Treffertest samt unsichtbarer Vergrößerung
 *     contrast      Text unter 4,5:1 (groß oder reines Zeichen: 3:1) in mindestens einem eingebauten Theme
 *     focus-ring    Tastaturfokus verändert nichts Sichtbares
 *     focus-lost    Fokus liegt nach dem Auslösen auf <body>
 *     announce      Ergebnis einer Antwort wird nicht angesagt
 *     motion        Bewegung läuft trotz „Bewegung reduzieren“ weiter
 *   Warnungen (warn)
 *     tap           Tippfläche unter 36 px, auch mit Abstand
 *   Hinweise (hint)
 *     tap           Tippfläche unter 44 px (Hausregel, siehe ui-design.md)
 *
 * Nicht messbar und deshalb Handarbeit: Checkliste in .claude/rules/testing.md („A11y-Prüfung“).
 * Bewusste Ausnahmen: A11Y_ALLOWLIST, immer mit Begründung. Nach Änderungen hier: browser-check.py --a11y --self-test
 */
"use strict";

(function () {
  // types, selector (passt auf das Element oder einen Vorfahren), optional screens (RegExp auf Ansicht bzw. Modus), reason
  const A11Y_ALLOWLIST = [
    { types: ["tap"], selector: ".freeplay-kb, #solfegeKeyboardWrap, .fb-board",
      reason: "Klaviatur und Griffbrett: Die Breite folgt dem Instrument, schmale Tasten sind dafür hoch" },
    { types: ["label"], selector: ".nns-svg-node",
      reason: "Nashville-Diagramm: Die Kürzel im Knoten (Funktion, Parallele zu …) stehen im Namen ausgeschrieben" },
    { types: ["label"], selector: ".rw-node-hit",
      reason: "Rhythmusrad: Die kleine Ziffer unter dem Wort ist die Triolenklammer, der Name nennt „Achteltriole“" },
    { types: ["mouse-only"], selector: ".melody-dict-bar, .rhythm-entry-bar, .tv-staff-band",
      reason: "Noteneditoren: Takt und Note wählen auch die Pfeiltasten im Antwortbereich (createEntryKeyHandler)" }
  ];

  const TAP_ERROR_PX = 24;
  const TAP_WARN_PX = 36;
  const TAP_GOAL_PX = 44;
  // Rundung und halbe Pixel am Rand des Treffertests
  const TAP_TOLERANCE_PX = 1;
  const DARK_ONLY_THEMES = ["metal", "mitternacht", "klangkosmos"];
  const CONTROL_SELECTOR = "button, a[href], input:not([type='hidden']), select, textarea, summary, [tabindex]:not([tabindex='-1']), " +
    "[role='button'], [role='tab'], [role='switch'], [role='radio'], [role='checkbox'], [role='option'], [role^='menuitem'], [role='slider']";
  const DISABLED_SELECTOR = ":disabled, [aria-disabled='true'], .is-disabled, .disabled, [inert], [inert] *";
  const STATE_CLASSES = ["active", "is-active", "is-selected", "selected"];
  const STATE_ATTRS = ["aria-pressed", "aria-selected", "aria-checked", "aria-current", "aria-expanded"];
  // Umschalter lassen sich gefahrlos auslösen; andere Knöpfe öffnen Seiten oder löschen etwas
  const TOGGLE_SELECTOR = "[aria-pressed], [role='switch'], [role='tab'], [aria-haspopup], [aria-expanded]";
  const TOGGLE_EXEMPT = "[data-theme-choice], [data-appearance], #settingsLanguageDropdown *, #welcomeLangList *, [aria-haspopup='dialog']";
  const MAX_FOCUS_CLICKS = 14;
  const FOCUS_SETTLE_MS = 420; // guardViewFocus (js/a11y-focus.js) prüft zuletzt nach 350 ms
  const MOTION_MIN_MS = 400; // kürzere Übergänge (Knopf drücken) sind Rückmeldung, keine Bewegung
  const RENEW_SETTLE_MS = 120; // zwischen zwei Fokusproben reicht der Aufbau, Maße zählen dort nicht
  const ANNOUNCE_WAIT_MS = 1100; // A11Y_PROGRESS_DELAY_MS (js/exercise-stage.js) plus Reserve
  const SEVERITY_RANK = { error: 0, warn: 1, hint: 2 };

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const nextFrame = (w) => new Promise((r) => w.requestAnimationFrame(() => w.requestAnimationFrame(r)));
  const report = window.__lauscherA11y = { raw: [], probes: 0, findings: aggregate };
  const helpers = () => window.__lauscherTextSmokeDebug.helpers;

  function recorder(meta, roots) {
    const seen = new Set();
    return (type, severity, el, detail) => {
      if (A11Y_ALLOWLIST.some((a) => a.types.includes(type) && el.closest(a.selector) && (!a.screens || a.screens.test(meta.screen)))) return;
      const path = helpers().elementPath(el, roots);
      if (seen.has(type + path)) return;
      seen.add(type + path);
      report.raw.push({ type, severity, path, detail, screen: meta.screen, viewport: meta.viewport, lang: meta.lang });
    };
  }

  // Gleicher Typ am gleichen Bauteil (Position in Listen egal) über alle Ansichten zusammenfassen
  function aggregate() {
    const groups = new Map();
    report.raw.forEach((f) => {
      const path = f.path.replace(/:nth\(\d+\)/g, "").replace(/(#[\w-]*?)\d+(?= |$)/g, "$1*");
      const key = `${f.type}|${f.severity}|${path}`;
      const g = groups.get(key) || { severity: f.severity, type: f.type, path, count: 0, screens: new Set(), details: new Set() };
      g.count++;
      g.screens.add(`${f.viewport} ${f.lang} ${f.screen}`);
      g.details.add(f.detail);
      groups.set(key, g);
    });
    return [...groups.values()]
      .map((g) => ({ ...g, screens: [...g.screens], details: [...g.details].slice(0, 4) }))
      .sort((a, b) => SEVERITY_RANK[a.severity] - SEVERITY_RANK[b.severity] || a.type.localeCompare(b.type) || b.count - a.count);
  }

  // ---------------------------------------------------------------- Bedienelemente
  function collectControls(ctx, roots) {
    const { isVisible } = helpers();
    return [...new Set(roots.flatMap((root) => [...root.querySelectorAll(CONTROL_SELECTOR)]))].filter((el) => isVisible(ctx, el));
  }

  const isDisabled = (el) => Boolean(el.closest(DISABLED_SELECTOR));
  const describe = (el) => `„${(el.computedName || el.textContent || el.className.baseVal || el.className || el.tagName).replace(/\s+/g, " ").trim().slice(0, 50)}“`;

  function visibleText(ctx, el) {
    const parts = [];
    const walker = ctx.d.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const parent = node.parentElement;
      // Notenbilder und verborgener Schmuck auf einem Knopf sind kein Teil der Beschriftung
      const isPicture = parent.closest("[aria-hidden='true']") || (parent.closest("svg") && !el.closest("svg"));
      if (node.nodeValue.trim() && !isPicture && helpers().isVisible(ctx, node.parentElement)) parts.push(node.nodeValue.trim());
    }
    return parts.join(" ");
  }

  function checkNames(ctx, controls, add) {
    controls.forEach((el) => {
      if (el.closest("[inert]")) return;
      if (el.closest("[aria-hidden='true']")) {
        if (el.tabIndex >= 0 && !isDisabled(el)) add("hidden-focus", "error", el, describe(el));
        return;
      }
      const name = el.computedName || "";
      if (!/[\p{L}\p{N}]/u.test(name)) {
        add("name", "error", el, name ? `Name nur „${name}“` : "kein Name");
      } else if (!/^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) {
        const shown = visibleText(ctx, el);
        if (ctx.w.nameWithVisibleText(shown, name) !== name) add("label", "error", el, `sichtbar „${shown.slice(0, 40)}“, Name „${name.slice(0, 60)}“`);
      }
      const stateClass = STATE_CLASSES.find((c) => el.classList.contains(c));
      if (stateClass && !STATE_ATTRS.some((a) => el.hasAttribute(a)) && !("checked" in el)) add("state", "error", el, `Klasse ${stateClass} · ${describe(el)}`);
    });
  }

  function checkMouseOnly(ctx, roots, add) {
    roots.forEach((root) => root.querySelectorAll("*").forEach((el) => {
      if (ctx.style(el).cursor !== "pointer" || (el.parentElement && ctx.style(el.parentElement).cursor === "pointer")) return;
      if (el.closest(`${CONTROL_SELECTOR}, label, [tabindex]`) || el.querySelector(CONTROL_SELECTOR) || isDisabled(el)) return;
      if (helpers().isVisible(ctx, el)) add("mouse-only", "error", el, describe(el));
    }));
  }

  // ---------------------------------------------------------------- Tippflächen
  const CENTERED = { block: "center", inline: "center", behavior: "instant" };

  function rememberScroll(ctx) {
    const before = [...ctx.d.querySelectorAll("*")].filter((el) => el.scrollHeight > el.clientHeight || el.scrollWidth > el.clientWidth)
      .map((el) => [el, el.scrollLeft, el.scrollTop]);
    return () => before.forEach(([el, left, top]) => { el.scrollLeft = left; el.scrollTop = top; });
  }

  // Zählt die Pixel, die wirklich das Element treffen: Tippflächen per ::before zählen mit, Überdeckungen nicht
  function measureTapArea(ctx, el) {
    const hits = (x, y) => {
      const hit = ctx.d.elementFromPoint(x, y);
      return Boolean(hit) && (el.contains(hit) || Boolean(el.labels && [...el.labels].some((l) => l.contains(hit))));
    };
    const r = el.getBoundingClientRect();
    const fractions = [0.5, 0.25, 0.75];
    const start = fractions.flatMap((fy) => fractions.map((fx) => [r.left + r.width * fx, r.top + r.height * fy])).find(([x, y]) => hits(x, y));
    if (!start) return null;
    const extent = (dx, dy) => {
      let n = 0;
      while (n < TAP_GOAL_PX && hits(start[0] + dx * (n + 1), start[1] + dy * (n + 1))) n++;
      return n;
    };
    return { width: extent(-1, 0) + extent(1, 0) + 1, height: extent(0, -1) + extent(0, 1) + 1 };
  }

  // WCAG 2.5.8 erlaubt kleinere Ziele, wenn ein Kreis von 24 px um ihre Mitte kein anderes Ziel berührt
  function hasTapSpacing(el, controls) {
    const r = el.getBoundingClientRect();
    const [x, y] = [r.left + r.width / 2, r.top + r.height / 2];
    return controls.every((other) => {
      if (other === el || other.contains(el) || el.contains(other)) return true;
      const o = other.getBoundingClientRect();
      const [dx, dy] = [Math.max(o.left - x, 0, x - o.right), Math.max(o.top - y, 0, y - o.bottom)];
      return Math.hypot(dx, dy) >= TAP_ERROR_PX / 2;
    });
  }

  function checkTapAreas(ctx, controls, add) {
    if (!ctx.w.matchMedia("(pointer: coarse)").matches) return;
    const restoreScroll = rememberScroll(ctx);
    controls.forEach((el) => {
      if (isDisabled(el)) return;
      if (el.tagName === "A" && ctx.style(el).display === "inline") return; // Links im Fließtext nimmt WCAG 2.5.8 aus
      el.scrollIntoView(CENTERED);
      const area = measureTapArea(ctx, el);
      if (!area) return; // verdeckt meldet text-layout-smoke.js (covered)
      const smallest = Math.min(area.width, area.height) + TAP_TOLERANCE_PX;
      if (smallest >= TAP_GOAL_PX) return;
      const severity = smallest < TAP_ERROR_PX && !hasTapSpacing(el, controls) ? "error" : smallest < TAP_WARN_PX ? "warn" : "hint";
      const size = [area.width, area.height].map((px) => (px >= TAP_GOAL_PX ? `${TAP_GOAL_PX}+` : px)).join("×");
      add("tap", severity, el, `${size} px · ${describe(el)}`);
    });
    restoreScroll();
  }

  // ---------------------------------------------------------------- Kontrast in allen Themes
  function parseColor(value) {
    const nums = (value.match(/-?[\d.]+(?:e-?\d+)?%?/g) || []).map((n) => (n.endsWith("%") ? parseFloat(n) / 100 : parseFloat(n)));
    if (/^rgba?\(/.test(value)) return [nums[0], nums[1], nums[2], nums[3] ?? 1];
    if (/^color\(srgb /.test(value)) return [nums[0] * 255, nums[1] * 255, nums[2] * 255, nums[3] ?? 1];
    return null;
  }

  function over(top, base) {
    const a = top[3] + base[3] * (1 - top[3]);
    if (!a) return [0, 0, 0, 0];
    return [0, 1, 2].map((i) => (top[i] * top[3] + base[i] * base[3] * (1 - top[3])) / a).concat(a);
  }

  function luminance([r, g, b]) {
    const [lr, lg, lb] = [r, g, b].map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
    return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb;
  }

  function contrast(a, b) {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
  }

  function splitArgs(text) {
    const parts = [""];
    let depth = 0;
    for (const ch of text) {
      depth += ch === "(" ? 1 : ch === ")" ? -1 : 0;
      if (ch === "," && !depth) parts.push("");
      else parts[parts.length - 1] += ch;
    }
    return parts.map((part) => part.trim());
  }

  // Farbe eines Verlaufs an einem Punkt. Radiale und unklare Verläufe zählen mit ihrem hellsten bzw. dunkelsten Ton,
  // außer sie laufen ins Durchsichtige aus (Sterne, Schimmer): Die liegen fast nie genau unter der Schrift
  function gradientColor(value, rect, point) {
    const args = splitArgs(value.slice(value.indexOf("(") + 1, value.lastIndexOf(")")));
    const angle = /^-?[\d.]+deg$/.test(args[0]) ? parseFloat(args.shift()) * Math.PI / 180 : Math.PI;
    const stops = args.map((arg) => ({ color: parseColor(arg.replace(/\)[^)]*$/, ")")), at: arg.slice(arg.lastIndexOf(")") + 1).trim() })).filter((s) => s.color);
    if (!stops.length) return null;
    if (!value.startsWith("linear-gradient(") || stops.length !== args.length) {
      if (stops.some((s) => !s.color[3])) return [0, 0, 0, 0];
      return stops.map((s) => s.color).sort((a, b) => luminance(a) * a[3] - luminance(b) * b[3])[point.light ? stops.length - 1 : 0];
    }
    const length = Math.abs(rect.width * Math.sin(angle)) + Math.abs(rect.height * Math.cos(angle)) || 1;
    const t = 0.5 + ((point.x - rect.left - rect.width / 2) * Math.sin(angle) - (point.y - rect.top - rect.height / 2) * Math.cos(angle)) / length;
    const at = stops.map((s, i) => (/^-?[\d.]+%$/.test(s.at) ? parseFloat(s.at) / 100 : /^-?[\d.]+px$/.test(s.at) ? parseFloat(s.at) / length : i / Math.max(1, stops.length - 1)));
    const next = at.findIndex((pos) => pos >= t);
    if (next <= 0) return stops[next < 0 ? stops.length - 1 : 0].color;
    const f = (t - at[next - 1]) / (at[next] - at[next - 1] || 1);
    const [from, to] = [stops[next - 1].color, stops[next].color];
    const alpha = from[3] + (to[3] - from[3]) * f;
    return alpha ? [0, 1, 2].map((i) => (from[i] * from[3] * (1 - f) + to[i] * to[3] * f) / alpha).concat(alpha) : [0, 0, 0, 0];
  }

  // Eigene Farbe einer Ebene an einem Punkt. null: Bild, nicht berechenbar
  function layerColor(cs, isShape, rect, point) {
    if (isShape) {
      const fill = cs.fill === "none" ? [0, 0, 0, 0] : parseColor(cs.fill);
      return fill && [...fill.slice(0, 3), fill[3] * parseFloat(cs.fillOpacity)];
    }
    let color = parseColor(cs.backgroundColor);
    if (!color || cs.backgroundImage === "none") return color;
    if (cs.backgroundImage.includes("url(")) return null;
    for (const gradient of splitArgs(cs.backgroundImage).reverse()) {
      const paintColor = gradientColor(gradient, rect, point);
      if (!paintColor) return null;
      color = over(paintColor, color);
    }
    return color;
  }

  // Malt die Ebenen eines Punkts von unten nach oben. Deckkraft < 1 wirkt wie im Browser auf die ganze Gruppe.
  function paint(layers, group = null) {
    let out = [0, 0, 0, 0];
    for (let i = 0; i < layers.length;) {
      const depth = layers[i].groups.indexOf(group) + 1;
      const sub = layers[i].groups[depth];
      if (!sub) {
        out = over(layers[i].color, out);
        i++;
        continue;
      }
      let end = i;
      while (end < layers.length && layers[end].groups[depth] === sub) end++;
      const inner = paint(layers.slice(i, end), sub);
      out = over([...inner.slice(0, 3), inner[3] * sub.opacity], out);
      i = end;
    }
    return out;
  }

  function collectTexts(ctx, roots) {
    const { isVisible, visibleClip } = helpers();
    const texts = [];
    roots.forEach((root) => {
      const walker = ctx.d.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const el = walker.currentNode.parentElement;
        const text = walker.currentNode.nodeValue.trim();
        if (!text || /^(SCRIPT|STYLE|TITLE|OPTION)$/i.test(el.tagName) || isDisabled(el) || !isVisible(ctx, el)) continue;
        const range = ctx.d.createRange();
        range.selectNodeContents(walker.currentNode);
        texts.push({ el, text, range, clip: () => visibleClip(ctx, el) });
      }
    });
    return texts;
  }

  // Ebenen unter dem Text, von unten nach oben: alles, was dort vor dem Textelement gemalt wird
  function layersUnder(ctx, item) {
    const rect = [...item.range.getClientRects()].find((r) => r.width > 1 && r.height > 1);
    if (!rect) return null;
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    // Ecken der Schrift ohne Ober- und Unterlängen; light: bei radialen Verläufen den hellsten statt dunkelsten Ton nehmen
    const inset = rect.height * 0.25;
    item.points = [[rect.left, rect.top + inset, true], [rect.right, rect.bottom - inset, false], [rect.right, rect.top + inset, false], [rect.left, rect.bottom - inset, true]]
      .map(([px, py, light]) => ({ x: px, y: py, light }));
    const clip = item.clip();
    if (x < clip.left || x > clip.right || y < clip.top || y > clip.bottom) return null;
    const stack = ctx.d.elementsFromPoint(x, y);
    const at = stack.indexOf(item.el);
    return at < 0 ? null : stack.slice(at).reverse().map((el) => ({ el, rect: el.getBoundingClientRect() })); // Maße gelten nur bei dieser Scrollposition
  }

  // Durchsichtige Schrift ist nur lesbar, wenn ein Verlauf durch sie scheint: am Element selbst oder an einem Vorfahren,
  // solange dazwischen keine eigene Fläche den Verlauf verdeckt
  function hasTextGradient(el, style) {
    for (let cur = el; cur; cur = cur.parentElement) {
      const cs = style(cur);
      const hasImage = cs.backgroundImage !== "none";
      if (cs.backgroundClip.includes("text")) return hasImage || (parseColor(cs.backgroundColor)?.[3] ?? 1) > 0;
      if (hasImage || (parseColor(cs.backgroundColor)?.[3] ?? 1) > 0) return false;
    }
    return false;
  }

  function worstContrast(w, item, isSvgText) {
    const styles = new Map();
    const style = (el) => styles.get(el) || styles.set(el, w.getComputedStyle(el)).get(el);
    const groupCache = new Map();
    const groupsOf = (el) => {
      const groups = [null];
      for (let cur = el; cur && cur.nodeType === 1; cur = cur.parentElement) {
        const opacity = parseFloat(style(cur).opacity);
        if (opacity >= 1) continue;
        if (!groupCache.has(cur)) groupCache.set(cur, { opacity });
        groups.splice(1, 0, groupCache.get(cur));
      }
      return groups;
    };
    const cs = style(item.el);
    const ink = isSvgText ? layerColor(cs, true) : parseColor(cs.webkitTextFillColor || cs.color);
    if (!ink) return null;
    if (!ink[3]) return isSvgText || hasTextGradient(item.el, style) ? null : 1; // unsichtbare Schrift
    let worst = null;
    for (const point of item.points) {
      const layers = [];
      for (const { el, rect } of item.layers) {
        if (el === item.el && isSvgText) continue;
        const isShape = el instanceof w.SVGGeometryElement && el.tagName !== "line"; // Linien haben keine Fläche
        if (el instanceof w.SVGElement && !isShape && el.tagName !== "svg") continue;
        // Ein Verlauf in der Schrift färbt nur die Buchstaben, dahinter liegt keine Fläche
        if ((style(el).webkitBackgroundClip || style(el).backgroundClip) === "text") continue;
        const color = layerColor(style(el), isShape, rect, point);
        if (!color || /^(IMG|CANVAS|VIDEO)$/.test(el.tagName)) return null;
        layers.push({ color, groups: groupsOf(el) });
      }
      const white = [255, 255, 255, 1];
      const base = over(paint(layers), white);
      const text = over(paint([...layers, { color: ink, groups: groupsOf(item.el) }]), white);
      const ratio = contrast(text, base);
      if (worst === null || ratio < worst) worst = ratio;
    }
    return worst;
  }

  function requiredContrast(cs, text) {
    const size = parseFloat(cs.fontSize);
    const isLarge = size >= 24 || (size >= 18.66 && parseInt(cs.fontWeight, 10) >= 700);
    return isLarge || !/[\p{L}\p{N}]/u.test(text) ? 3 : 4.5;
  }

  function listThemes(d) {
    const names = [...new Set([...d.querySelectorAll("[data-theme-choice]")].map((el) => el.dataset.themeChoice))].filter((name) => !name.startsWith("custom"));
    return names.flatMap((theme) => (DARK_ONLY_THEMES.includes(theme) ? ["dark"] : ["light", "dark"]).map((appearance) => ({ theme, appearance })));
  }

  async function checkContrast(ctx, roots, add) {
    const { w, d } = ctx;
    // Auch Flächen mit pointer-events: none gehören zum Untergrund
    const hitAll = d.createElement("style");
    hitAll.textContent = "* { pointer-events: auto !important; transition: none !important; }";
    d.head.append(hitAll);
    const html = d.documentElement;
    const before = { theme: html.dataset.theme, appearance: html.dataset.appearance };
    const failures = new Map();
    const restoreScroll = rememberScroll(ctx);
    try {
      const texts = collectTexts(ctx, roots);
      texts.forEach((item) => {
        item.layers = layersUnder(ctx, item);
        if (item.layers) return;
        item.el.scrollIntoView(CENTERED);
        item.layers = layersUnder(ctx, item);
      });
      const measurable = texts.filter((item) => item.layers);
      for (const { theme, appearance } of listThemes(d)) {
        html.dataset.theme = theme;
        html.dataset.appearance = appearance;
        for (const item of measurable) {
          const ratio = worstContrast(w, item, item.el instanceof w.SVGElement);
          const required = requiredContrast(w.getComputedStyle(item.el), item.text);
          if (ratio === null || ratio >= required - 0.005) continue;
          const f = failures.get(item.el) || { text: item.text, required, themes: [], worst: Infinity };
          f.themes.push(`${theme}/${appearance}`);
          f.worst = Math.min(f.worst, ratio);
          failures.set(item.el, f);
        }
        await sleep(0);
      }
    } finally {
      Object.assign(html.dataset, before);
      hitAll.remove();
      restoreScroll();
    }
    failures.forEach((f, el) => add("contrast", "error", el,
      `${f.worst.toFixed(2)}:1 statt ${f.required}:1 · „${f.text.slice(0, 30)}“ · ${f.themes.length} Theme(s): ${f.themes.slice(0, 3).join(", ")}`));
  }

  // ---------------------------------------------------------------- Fokus
  const FOCUS_PROPS = ["outlineStyle", "outlineWidth", "outlineColor", "boxShadow", "borderTopColor", "borderBottomColor", "borderTopWidth",
    "backgroundColor", "backgroundImage", "color", "textDecorationLine", "stroke", "strokeWidth", "fill", "filter", "opacity"];

  function focusLook(w, el) {
    const look = (node, pseudo) => {
      const cs = w.getComputedStyle(node, pseudo);
      // Ein durchsichtiger oder abgeschalteter Umriss ist keiner
      const hasOutline = cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth) > 0 && (parseColor(cs.outlineColor)?.[3] ?? 1) > 0;
      return FOCUS_PROPS.map((p) => (p.startsWith("outline") && !hasOutline ? "" : cs[p])).join("|");
    };
    const nodes = [el.parentElement, el, ...[...el.querySelectorAll("*")].slice(0, 12)].filter(Boolean);
    return nodes.map((node) => look(node)).concat(look(el, "::before"), look(el, "::after")).join("\n");
  }

  const signature = (el) => [el.tagName, el.getAttribute("role"), [...el.classList].sort().join("."), [...el.attributes].find((a) => a.name.startsWith("data-"))?.name].join("|");

  async function checkFocusRing(ctx, controls, add) {
    const still = ctx.d.createElement("style");
    still.textContent = "*, *::before, *::after { transition: none !important; animation: none !important; }";
    ctx.d.head.append(still);
    for (const el of controls.filter((c) => !isDisabled(c) && c.tabIndex >= 0)) {
      ctx.d.activeElement?.blur?.();
      const before = focusLook(ctx.w, el);
      el.focus({ preventScroll: true, focusVisible: true });
      if (ctx.d.activeElement !== el || !el.matches(":focus-visible")) continue;
      if (focusLook(ctx.w, el) === before) add("focus-ring", "error", el, describe(el));
    }
    ctx.d.activeElement?.blur?.();
    still.remove();
  }

  // Löst je Bauart ein Bedienelement aus und prüft, ob der Fokus danach noch irgendwo steht
  async function checkFocusKept(ctx, listControls, add, renew = null) {
    const { w, d } = ctx;
    const done = new Set();
    for (let i = 0; i < MAX_FOCUS_CLICKS; i++) {
      const el = listControls().find((c) => !done.has(signature(c)));
      if (!el) return;
      done.add(signature(el));
      const path = helpers().elementPath(el, []);
      const label = describe(el);
      const pageKey = w.getPageKey();
      el.focus({ preventScroll: true });
      if (d.activeElement !== el) continue;
      el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true })); // SVG kennt kein click()
      await nextFrame(w);
      if (w.isControlFocusLost()) await sleep(FOCUS_SETTLE_MS);
      if (w.isControlFocusLost()) add("focus-lost", "error", el.isConnected ? el : d.body, `nach ${label}${el.isConnected ? "" : ` (${path})`}`);
      if (w.getPageKey() !== pageKey) return;
      if (renew) await renew(RENEW_SETTLE_MS);
    }
  }

  // ---------------------------------------------------------------- Bewegung
  function checkMotion(ctx, roots, add) {
    if (!ctx.w.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    ctx.d.getAnimations().forEach((animation) => {
      const effect = animation.effect;
      const el = effect?.target;
      if (animation.playState !== "running" || !el || !roots.some((root) => root.contains(el)) || !helpers().isVisible(ctx, el)) return;
      const timing = effect.getComputedTiming();
      const moves = effect.getKeyframes().some((frame) => ["transform", "translate", "rotate", "scale", "left", "top", "offsetDistance"].some((p) => frame[p] !== undefined && frame[p] !== "none"));
      const total = timing.iterations === Infinity ? Infinity : timing.duration * timing.iterations;
      if (moves && total >= MOTION_MIN_MS) add("motion", "error", el, `${animation.animationName || animation.transitionProperty || "Animation"}, ${Math.round(timing.duration)} ms`);
    });
  }

  // ---------------------------------------------------------------- Einstiege
  async function probeStatic(ctx, roots, add) {
    const controls = collectControls(ctx, roots);
    checkMotion(ctx, roots, add);
    checkNames(ctx, controls, add);
    checkMouseOnly(ctx, roots, add);
    checkTapAreas(ctx, controls, add);
    await checkContrast(ctx, roots, add);
    await checkFocusRing(ctx, controls, add);
    report.probes++;
  }

  // Ansicht oder Fenster, aufgerufen von text-layout-smoke.js
  async function probeScreen(w, roots, meta) {
    const ctx = helpers().makeCtx(w);
    const add = recorder(meta, roots);
    await probeStatic(ctx, roots, add);
    if (meta.screen.startsWith("exercise:")) return; // Antworten löst nur --mode aus
    await checkFocusKept(ctx, () => {
      const live = roots.filter((root) => root.isConnected);
      return collectControls(helpers().makeCtx(w), live).filter((el) => el.matches(TOGGLE_SELECTOR) && !el.matches(TOGGLE_EXEMPT) && !isDisabled(el) && !el.closest("#appBottomBar"));
    }, add);
  }

  // Übungen, aufgerufen von browser-smoke.js: meta.phase ist „neu“, „falsch“ oder „richtig“
  let announced = "";
  const focusTested = new Set();
  const exerciseProbe = {
    // Merkt sich jede Ansage, denn die App leert den Bereich zwischendurch
    attach(w) {
      const region = w.document.getElementById("a11yAnnouncer");
      new w.MutationObserver(() => { announced = region.textContent.trim() || announced; })
        .observe(region, { childList: true, characterData: true, subtree: true });
    },
    beforeAnswer() { announced = ""; },
    async measure(w, meta, renew) {
      const view = w.document.getElementById("viewExercise");
      const ctx = helpers().makeCtx(w);
      const add = recorder({ ...meta, screen: `${meta.mode} L${meta.level} ${meta.phase}` }, [view]);
      if (meta.phase !== "neu" && meta.answeredLikeUser) {
        for (const deadline = Date.now() + ANNOUNCE_WAIT_MS; !announced && Date.now() < deadline;) await sleep(50);
        if (!announced) add("announce", "error", view, "nach der Antwort bleibt #a11yAnnouncer leer");
      }
      await probeStatic(ctx, [view], add);
      // Der Fokus hängt nicht an der Fenstergröße
      if (meta.phase !== "neu" || focusTested.has(`${meta.mode} ${meta.level}`)) return;
      focusTested.add(`${meta.mode} ${meta.level}`);
      const dock = view.querySelector(".bottom-dock");
      await checkFocusKept(ctx, () => collectControls(helpers().makeCtx(w), [dock]).filter((el) => !isDisabled(el)), add, renew);
    }
  };

  // ---------------------------------------------------------------- Selbsttest
  // <typ>[~variante] muss genau diesen Typ liefern, ok-… nichts
  const SELF_TEST_CASES = [
    ["name", '<button type="button" class="fx"><svg width="20" height="20"></svg></button>'],
    ["name~symbol", '<button type="button" class="fx">▶</button>'],
    ["label", '<button type="button" class="fx" aria-label="Wiedergabe starten">Anhören</button>'],
    ["state", '<button type="button" class="fx is-selected">Gewählt</button>'],
    ["mouse-only", '<div style="cursor:pointer;height:44px">Nur mit der Maus</div>'],
    ["hidden-focus", '<div aria-hidden="true"><button type="button" class="fx">Versteckt</button></div>'],
    ["tap", '<div style="display:grid"><button type="button" class="fx" style="min-height:0;width:60px;height:14px;padding:0;font-size:10px">Eins</button><button type="button" class="fx" style="min-height:0;width:60px;height:14px;padding:0;font-size:10px">Zwei</button></div>'],
    ["tap~covered", '<div style="position:relative"><button type="button" class="fx" style="width:100px">Verdeckt</button><span style="position:absolute;left:0;top:14px;width:100px;height:40px"></span></div>'],
    ["contrast", '<p style="color:#999;background:#fff">Zu blass</p>'],
    ["contrast~opacity", '<p style="color:#444;background:#fff;opacity:.5">Zu blass durch Deckkraft</p>'],
    ["contrast~gradient", '<p style="color:#fff;height:60px;background:linear-gradient(#ccc,#222)">Verlauf</p>'],
    ["contrast~svg", '<svg width="120" height="40"><rect width="120" height="40" fill="#335"/><text x="10" y="25" fill="#557">Ton</text></svg>'],
    ["contrast~invisible", '<p style="-webkit-text-fill-color:transparent">Unsichtbar</p>'],
    ["contrast~invisible-pill", '<h3 style="background:linear-gradient(90deg,#114,#411);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent">Titel <span style="display:inline-flex;background:#eee">Do · Re · Me</span></h3>'],
    ["focus-ring", '<button type="button" class="fx" style="outline:none!important;box-shadow:none!important">Ohne Ring</button>'],
    ["motion", '<div style="width:20px;height:20px;background:#333;animation:a11yFxMove 2s infinite!important"></div>'],
    ["ok-button", '<button type="button" class="fx" aria-pressed="true">Gewählt</button>'],
    ["ok-label", '<button type="button" class="fx" aria-label="Dom. 7: Dominantseptakkord">Dom. 7</button>'],
    ["ok-tap-before", '<button type="button" class="fx fx-grow" style="min-width:0;min-height:0;width:20px;height:20px;padding:0">A</button>'],
    ["ok-gradient", '<p style="color:#fff;height:60px;background:linear-gradient(#222 60%,#ccc)">Verlauf</p>'],
    ["ok-text-gradient", '<h3 style="background:linear-gradient(90deg,#114,#411);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent">Verlauf in der <span>Schrift</span></h3>'],
    ["ok-over-text-gradient", '<div style="position:relative"><h3 style="background:#222;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent">Darunter</h3><p style="position:absolute;left:0;top:0;margin:0;color:#222">Darüber</p></div>'],
    ["ok-large", '<p style="color:#888;background:#fff;font-size:26px">Große Schrift</p>'],
    ["ok-disabled", '<button type="button" class="fx" disabled style="color:#bbb">Gesperrt</button>'],
    ["ok-svg", '<svg width="120" height="40"><rect width="120" height="40" fill="#224"/><text x="10" y="25" fill="#fff">Ton</text></svg>'],
    ["ok-dark-card", '<div style="background:#222"><p style="color:#eee">Helle Schrift auf Karte</p></div>'],
    ["ok-text-link", '<p>Mehr dazu in den <a href="#x" style="color:#114">Hinweisen</a> im Text.</p>']
  ];

  async function runSelfTest() {
    const d = document;
    const host = d.createElement("section");
    host.id = "a11yFixture";
    host.style.cssText = "position:fixed;inset:0;z-index:2147483647;overflow:auto;background:#fff;color:#111;padding:12px;font-size:15px";
    host.innerHTML = `<style>
        #a11yFixture .fx { min-width: 44px; min-height: 44px; background: #eee; color: #111; border: 0; }
        #a11yFixture .fx:focus-visible { outline: 3px solid #06c; }
        #a11yFixture .fx-grow { position: relative; }
        #a11yFixture .fx-grow::before { content: ""; position: absolute; inset: -14px; }
        @keyframes a11yFxMove { to { transform: translateX(40px); } }
      </style>` + SELF_TEST_CASES.map(([name, html]) => `<div id="fx-${name.replace("~", "--")}" style="margin:0 0 24px">${html}</div>`).join("") +
      '<div id="fx-focus-lost" style="margin:0 0 24px"><button type="button" class="fx" data-lost="1">Baut sich neu</button></div>' +
      '<div id="fx-ok-focus-kept"><button type="button" class="fx" data-kept="1">Bleibt stehen</button></div>';
    d.body.append(host);
    host.querySelector("[data-lost]").addEventListener("click", (e) => { e.currentTarget.parentElement.innerHTML = "<p>weg</p>"; });
    report.raw.length = 0;
    const add = recorder({ screen: "selftest", viewport: "-", lang: "de" }, [host]);
    await sleep(100);
    await probeStatic(helpers().makeCtx(window), [host], add);
    await checkFocusKept(helpers().makeCtx(window), () => [...host.querySelectorAll("[data-lost], [data-kept]")], add);
    const found = (name) => report.raw.filter((f) => `${f.path} ${f.detail}`.includes(`#fx-${name.replace("~", "--")} >`) || f.path === `#fx-${name}`).map((f) => f.type);
    const missing = [];
    const unexpected = [];
    [...SELF_TEST_CASES.map(([name]) => name), "focus-lost", "ok-focus-kept"].forEach((name) => {
      const types = found(name);
      const wanted = name.startsWith("ok-") ? null : name.split("~")[0];
      if (wanted && !types.includes(wanted)) missing.push(name);
      const extra = types.filter((t) => t !== wanted);
      if (extra.length) unexpected.push(`${name}: ${extra.join(", ")}`);
    });
    host.remove();
    return { ok: !missing.length && !unexpected.length, missing, unexpected };
  }

  Object.assign(report, { probeScreen, exerciseProbe, runSelfTest });
})();
