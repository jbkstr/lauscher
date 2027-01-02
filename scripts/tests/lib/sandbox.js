/**
 * Lauscher • App-Sandbox für die Logik-Tests (Node-VM, ohne npm).
 *
 * Lädt alle App-Skripte in exakter index.html-Reihenfolge (ohne Audio-Samples) in einen gemeinsamen
 * VM-Kontext mit schlanken DOM-, Storage- und Window-Stubs. Unverändert aus scripts/run-tests.js
 * ausgelagert; neu sind nur die WeakMaps, über die scripts/tests/lib/isolation.js Speicher und
 * Stub-Attribute sichern und zurückschreiben kann.
 */
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ROOT = path.resolve(__dirname, "..", "..", "..");
// Interne Zustände der Stubs (für Snapshot/Restore), ohne zusätzliche sichtbare Eigenschaften
const STUB_INTERNALS = new WeakMap();
const SANDBOX_INTERNALS = new WeakMap();

function createStubElement() {
  const attrs = new Map();
  const classes = new Set();
  const styleMap = new Map();
  const el = {
    tagName: "DIV",
    id: "",
    innerHTML: "",
    textContent: "",
    value: "",
    checked: false,
    disabled: false,
    hidden: false,
    dataset: {},
    clientWidth: 390,
    clientHeight: 700,
    scrollWidth: 390,
    scrollHeight: 700,
    offsetWidth: 390,
    offsetHeight: 700,
    children: [],
    childNodes: [],
    parentElement: null,
    classList: {
      add(...names) { names.forEach(n => classes.add(n)); },
      remove(...names) { names.forEach(n => classes.delete(n)); },
      toggle(n, force) {
        if (force === undefined) {
          if (classes.has(n)) { classes.delete(n); return false; }
          classes.add(n); return true;
        }
        if (force) classes.add(n); else classes.delete(n);
        return Boolean(force);
      },
      contains(n) { return classes.has(n); }
    },
    getClientRects() { return classes.has("hidden") ? [] : [{}]; },
    contains(node) { return node === el; },
    style: {
      setProperty(k, v) { styleMap.set(k, String(v)); },
      removeProperty(k) { styleMap.delete(k); },
      getPropertyValue(k) { return styleMap.get(k) || ""; },
      getPropertyPriority() { return ""; }
    },
    setAttribute(k, v) { attrs.set(k, String(v)); },
    getAttribute(k) { return attrs.has(k) ? attrs.get(k) : null; },
    removeAttribute(k) { attrs.delete(k); },
    hasAttribute(k) { return attrs.has(k); },
    addEventListener() {},
    removeEventListener() {},
    querySelector() { return null; },
    querySelectorAll() { return []; },
    closest() { return null; },
    appendChild(child) { this.children.push(child); return child; },
    removeChild(child) { return child; },
    insertBefore(child) { this.children.push(child); return child; },
    replaceChildren(...nodes) { this.children = nodes; },
    getBoundingClientRect() { return { top: 0, left: 0, width: 390, height: 80, right: 390, bottom: 80 }; },
    focus() {},
    blur() {},
    click() {},
    scrollIntoView() {}
  };
  STUB_INTERNALS.set(el, { attrs, classes, styleMap });
  return el;
}

function loadAppSandbox({ lazyModules = null, exerciseScripts = true } = {}) {
  const indexHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const scriptRe = /<script\b[^>]*\s(?:data-lazy-)?src="([^"]+)"[^>]*><\/script>/g;
  const scripts = [];
  let match;
  while ((match = scriptRe.exec(indexHtml)) !== null) {
    const src = match[1];
    if (/^(https?:|\/\/|data:)/i.test(src)) continue;
    if (src.startsWith("samples/")) continue;
    // Standardmäßig alle Module laden. Für Kaltstarts nur die angeforderten.
    const lazyKey = match[0].match(/\bdata-lazy-module="([^"]+)"/)?.[1];
    if (lazyModules && lazyKey && !lazyModules.includes(lazyKey)) continue;
    // Kaltstart: die Übungs-Skripte aus js/lazy-modules.js fehlen noch
    if (!exerciseScripts && /\bdata-lazy-group="exercises"/.test(match[0])) continue;
    scripts.push(src);
  }

  const storage = new Map();
  const sessionStore = new Map();
  const docEl = createStubElement();
  const bodyEl = createStubElement();
  const headEl = createStubElement();

  const sandbox = {
    console,
    Math, Date, JSON, Object, Array, Map, Set, Number, String, Boolean, RegExp, Error, TypeError, RangeError, Promise,
    parseInt, parseFloat, isNaN, isFinite, encodeURIComponent, decodeURIComponent, URLSearchParams, TextEncoder, btoa, atob,
    Float32Array, Float64Array, Int16Array, Int32Array, Uint8Array, Uint16Array, Uint32Array,
    setTimeout: () => 0,
    clearTimeout() {},
    setInterval: () => 0,
    clearInterval() {},
    requestAnimationFrame: () => 0,
    cancelAnimationFrame() {},
    performance: { now: () => 1000 },
    navigator: { language: "de-DE", languages: ["de-DE"], userAgent: "lauscher-test" },
    localStorage: {
      getItem: (k) => (storage.has(k) ? storage.get(k) : null),
      setItem: (k, v) => { storage.set(k, String(v)); },
      removeItem: (k) => { storage.delete(k); },
      clear: () => { storage.clear(); }
    },
    sessionStorage: {
      getItem: (k) => (sessionStore.has(k) ? sessionStore.get(k) : null),
      setItem: (k, v) => { sessionStore.set(k, String(v)); },
      removeItem: (k) => { sessionStore.delete(k); },
      clear: () => { sessionStore.clear(); }
    },
    document: {
      readyState: "complete",
      documentElement: docEl,
      body: bodyEl,
      head: headEl,
      addEventListener() {},
      removeEventListener() {},
      getElementById: () => null,
      querySelector: () => null,
      querySelectorAll: () => [],
      createElement: () => createStubElement(),
      createRange: () => ({ selectNodeContents() {}, getBoundingClientRect: () => ({ width: 0, height: 0 }) }),
      createTextNode: (t) => ({ nodeType: 3, textContent: String(t) })
    },
    window: {
      addEventListener() {},
      removeEventListener() {},
      matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }),
      history: { pushState() {}, replaceState() {}, back() {} },
      location: { protocol: "https:", hostname: "jbkstr.github.io", origin: "https://jbkstr.github.io", pathname: "/lauscher/", hash: "", search: "", href: "https://jbkstr.github.io/lauscher/" },
      innerWidth: 390,
      innerHeight: 844,
      devicePixelRatio: 2
    },
    ResizeObserver: class { observe() {} unobserve() {} disconnect() {} },
    MutationObserver: class { observe() {} disconnect() {} }
  };

  sandbox.globalThis = sandbox;
  sandbox.self = sandbox;
  sandbox.window.document = sandbox.document;
  sandbox.window.localStorage = sandbox.localStorage;
  sandbox.window.sessionStorage = sandbox.sessionStorage;
  sandbox.window.navigator = sandbox.navigator;

  SANDBOX_INTERNALS.set(sandbox, { storage, sessionStore, docEl, bodyEl, headEl, scripts });
  vm.createContext(sandbox);
  for (const rel of scripts) {
    const code = fs.readFileSync(path.join(ROOT, rel), "utf8");
    vm.runInContext(code, sandbox, { filename: rel });
  }
  vm.runInContext(fs.readFileSync(path.join(__dirname, "template-validators.js"), "utf8"), sandbox, { filename: "template-validators.js" });
  return sandbox;
}


module.exports = { ROOT, createStubElement, loadAppSandbox, STUB_INTERNALS, SANDBOX_INTERNALS };
