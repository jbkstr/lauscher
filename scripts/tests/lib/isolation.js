/**
 * Lauscher • Determinismus- & Isolations-Helfer für die Logik-Tests.
 *
 *  - createRng(seed): geseedeter PRNG (mulberry32) mit int/pick/shuffle/string/fork.
 *  - createSeededMath(rng): Math-Ersatz für die Sandbox, nur Math.random ist geseedet.
 *  - createClock(): steuerbare Uhr samt Date-Ersatz (Date.now/new Date() folgen der Uhr).
 *  - createFakeTimers(clock): setTimeout/setInterval/requestAnimationFrame mit virtueller Zeit.
 *  - createIsolation(sb, ...): Snapshot/Restore von state, localStorage, sessionStorage, Sandbox-Globals
 *    (Monkeypatches wie sb.renderUI = …), document/window-Stubs, <html>-Attributen & audioEngine.
 *  - withIsolatedState(fn): Komfort-Hülle um createIsolation für einzelne Abschnitte.
 *
 * Nur Node-Builtins, reines CommonJS.
 */
"use strict";

const vm = require("node:vm");

// ---------- PRNG ----------

/** FNV-1a über beliebige Teile → 32-Bit-Seed (stabil über Läufe & Plattformen). */
function hashSeed(...parts) {
  let h = 0x811c9dc5;
  const s = parts.map(p => String(p)).join("␟");
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

/** mulberry32: schnell, 32-Bit-Zustand, für Fuzzing völlig ausreichend. */
function createRng(seed) {
  let a = (Number(seed) >>> 0) || 0x9e3779b9;
  const rng = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  rng.seed = Number(seed) >>> 0;
  rng.int = (min, max) => min + Math.floor(rng() * (max - min + 1));
  rng.pick = (arr) => arr[Math.floor(rng() * arr.length)];
  rng.bool = (p = 0.5) => rng() < p;
  rng.shuffle = (arr) => {
    const out = Array.from(arr);
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  };
  rng.string = (len, alphabet) => {
    const chars = Array.from(alphabet);
    let out = "";
    for (let i = 0; i < len; i++) out += chars[Math.floor(rng() * chars.length)];
    return out;
  };
  rng.fork = (label) => createRng(hashSeed(rng.seed, label));
  return rng;
}

function createSeededMath(rng) {
  return Object.create(Math, {
    random: { value: () => rng(), writable: true, configurable: true, enumerable: false }
  });
}

// ---------- Uhr & Timer ----------

/** Standard-Startzeit neuer Tests: Mittwoch, 18.03.2026, 10:30 Uhr Ortszeit (TZ setzt der Runner). */
const DEFAULT_CLOCK_START = "2026-03-18T10:30:00";

function createClock(RealDate = Date, start = DEFAULT_CLOCK_START) {
  let nowMs = typeof start === "number" ? start : new RealDate(start).getTime();
  const clock = {
    now: () => nowMs,
    set(value) {
      nowMs = typeof value === "number" ? value : new RealDate(value).getTime();
      if (!Number.isFinite(nowMs)) throw new Error(`clock.set: ungültige Zeit ${value}`);
    },
    advance(ms) { nowMs += Number(ms) || 0; },
    RealDate
  };
  class ClockDate extends RealDate {
    constructor(...args) {
      if (args.length === 0) super(nowMs);
      else super(...args);
    }
    static now() { return nowMs; }
  }
  // Date() ohne new liefert wie im Browser einen String
  clock.Date = new Proxy(ClockDate, {
    apply() { return new RealDate(nowMs).toString(); }
  });
  return clock;
}

// IDs laufen wie im Browser über alle Tests weiter. Sonst löscht eine alte ID, die ein früherer Test
// in einer App-Variable hinterlassen hat, per clearTimeout einen fremden neuen Timer.
let fakeTimerSeq = 0;

function createFakeTimers(clock) {
  const queue = new Map();
  const add = (fn, ms, args, interval) => {
    const id = ++fakeTimerSeq;
    const delay = Math.max(0, Number(ms) || 0);
    queue.set(id, { id, at: clock.now() + delay, fn, args, interval: interval ? Math.max(1, delay) : 0 });
    return id;
  };
  const popNext = (limitAt) => {
    let best = null;
    for (const t of queue.values()) {
      if (t.at > limitAt) continue;
      if (!best || t.at < best.at || (t.at === best.at && t.id < best.id)) best = t;
    }
    return best;
  };
  const fire = (t) => {
    if (clock.now() < t.at) clock.set(t.at);
    if (t.interval) t.at += t.interval;
    else queue.delete(t.id);
    if (typeof t.fn === "function") t.fn(...(t.args || []));
  };
  const api = {
    setTimeout: (fn, ms, ...args) => add(fn, ms, args, false),
    clearTimeout: (id) => { queue.delete(id); },
    setInterval: (fn, ms, ...args) => add(fn, ms, args, true),
    clearInterval: (id) => { queue.delete(id); },
    requestAnimationFrame: (fn) => add(() => fn(clock.now()), 16, [], false),
    cancelAnimationFrame: (id) => { queue.delete(id); },
    pending: () => queue.size,
    pendingDelays: () => Array.from(queue.values()).map(t => t.at - clock.now()),
    /** Führt alle Timer bis einschließlich jetzt + ms in zeitlicher Reihenfolge aus. */
    advance(ms, { maxTimers = 20000 } = {}) {
      const target = clock.now() + Math.max(0, Number(ms) || 0);
      let count = 0;
      for (let t = popNext(target); t; t = popNext(target)) {
        if (++count > maxTimers) throw new Error(`Fake-Timer: mehr als ${maxTimers} Timer bis +${ms} ms (Endlosschleife?)`);
        fire(t);
      }
      clock.set(target);
      return count;
    },
    /** Leert die Warteschlange (Intervalle ausgenommen); wirft bei Endlos-Ketten. */
    runAll({ maxTimers = 20000, maxMs = 10 * 60 * 1000 } = {}) {
      const limit = clock.now() + maxMs;
      let count = 0;
      for (;;) {
        let next = null;
        for (const t of queue.values()) {
          if (t.interval) continue;
          if (!next || t.at < next.at || (t.at === next.at && t.id < next.id)) next = t;
        }
        if (!next || next.at > limit) break;
        if (++count > maxTimers) throw new Error(`Fake-Timer: mehr als ${maxTimers} Timer (Endlosschleife?)`);
        if (clock.now() < next.at) clock.set(next.at);
        queue.delete(next.id);
        if (typeof next.fn === "function") next.fn(...(next.args || []));
      }
      return count;
    },
    clearAll() { queue.clear(); }
  };
  return api;
}

// ---------- Tiefe Kopien ----------

function isPlainObject(v) {
  if (!v || typeof v !== "object") return false;
  const proto = Object.getPrototypeOf(v);
  return proto === null || Object.getPrototypeOf(proto) === null;
}

function tagOf(v) {
  return Object.prototype.toString.call(v);
}

/** Kopiert einfache Objekte, Arrays, Map, Set & Date tief; Klasseninstanzen & Funktionen per Referenz. */
function deepClone(value, seen = new Map()) {
  if (!value || typeof value !== "object") return value;
  if (seen.has(value)) return seen.get(value);
  if (Array.isArray(value)) {
    const out = [];
    seen.set(value, out);
    for (let i = 0; i < value.length; i++) out[i] = deepClone(value[i], seen);
    return out;
  }
  const tag = tagOf(value);
  if (tag === "[object Map]") {
    const out = new Map();
    seen.set(value, out);
    value.forEach((v, k) => out.set(k, deepClone(v, seen)));
    return out;
  }
  if (tag === "[object Set]") {
    const out = new Set();
    seen.set(value, out);
    value.forEach(v => out.add(deepClone(v, seen)));
    return out;
  }
  if (tag === "[object Date]") return new Date(value.getTime());
  if (!isPlainObject(value)) return value;
  const out = {};
  seen.set(value, out);
  for (const k of Object.keys(value)) out[k] = deepClone(value[k], seen);
  return out;
}

/** Schreibt den Inhalt von `clone` in das Original-Objekt zurück (Objekt-Identität bleibt erhalten). */
function restoreInPlace(orig, clone) {
  if (Array.isArray(orig) && Array.isArray(clone)) {
    orig.length = 0;
    for (const v of clone) orig.push(v);
    return orig;
  }
  const tag = tagOf(orig);
  if (tag === "[object Map]" && tagOf(clone) === "[object Map]") {
    orig.clear();
    clone.forEach((v, k) => orig.set(k, v));
    return orig;
  }
  if (tag === "[object Set]" && tagOf(clone) === "[object Set]") {
    orig.clear();
    clone.forEach(v => orig.add(v));
    return orig;
  }
  if (isPlainObject(orig) && isPlainObject(clone)) {
    for (const k of Object.keys(orig)) delete orig[k];
    Object.assign(orig, clone);
    return orig;
  }
  return clone;
}

function snapshotObjectDeep(obj) {
  const refs = {};
  const clones = {};
  for (const k of Object.keys(obj)) {
    refs[k] = obj[k];
    clones[k] = deepClone(obj[k]);
  }
  return { refs, clones };
}

function restoreObjectDeep(obj, snap) {
  for (const k of Object.keys(obj)) {
    if (!Object.prototype.hasOwnProperty.call(snap.refs, k)) delete obj[k];
  }
  for (const k of Object.keys(snap.refs)) {
    const orig = snap.refs[k];
    const clone = snap.clones[k];
    if (orig && typeof orig === "object" && clone !== orig) {
      obj[k] = restoreInPlace(orig, clone);
    } else {
      obj[k] = orig;
    }
  }
}

function snapshotOwnShallow(obj) {
  if (!obj || typeof obj !== "object") return null;
  const map = new Map();
  for (const name of Object.getOwnPropertyNames(obj)) {
    const desc = Object.getOwnPropertyDescriptor(obj, name);
    map.set(name, desc);
  }
  return map;
}

function restoreOwnShallow(obj, snap) {
  if (!obj || !snap) return;
  for (const name of Object.getOwnPropertyNames(obj)) {
    if (!snap.has(name)) {
      try { delete obj[name]; } catch (_) {}
    }
  }
  for (const [name, desc] of snap) {
    const cur = Object.getOwnPropertyDescriptor(obj, name);
    if (cur && "value" in desc && "value" in cur && cur.value === desc.value) continue;
    try {
      Object.defineProperty(obj, name, desc);
    } catch (_) {
      try { obj[name] = desc.value; } catch (__) {}
    }
  }
}

// ---------- Isolation ----------

/**
 * Snapshot/Restore des gesamten App-Zustands in der Sandbox.
 * @param {object} sb Sandbox aus loadAppSandbox()
 * @param {{ SANDBOX_INTERNALS: WeakMap, STUB_INTERNALS: WeakMap }} internals
 */
function createIsolation(sb, internals) {
  const getLex = (expr) => vm.runInContext(expr, sb);
  const sbx = internals.SANDBOX_INTERNALS.get(sb) || {};
  const stubTargets = () => [sbx.docEl, sbx.bodyEl, sbx.headEl].filter(Boolean);

  function snapshotStub(el) {
    const inner = internals.STUB_INTERNALS.get(el);
    return {
      el,
      own: snapshotOwnShallow(el),
      dataset: { ...(el.dataset || {}) },
      attrs: inner ? new Map(inner.attrs) : null,
      classes: inner ? new Set(inner.classes) : null,
      style: inner ? new Map(inner.styleMap) : null
    };
  }

  function restoreStub(snap) {
    const inner = internals.STUB_INTERNALS.get(snap.el);
    restoreOwnShallow(snap.el, snap.own);
    if (snap.el.dataset) {
      for (const k of Object.keys(snap.el.dataset)) delete snap.el.dataset[k];
      Object.assign(snap.el.dataset, snap.dataset);
    }
    if (inner) {
      inner.attrs.clear(); snap.attrs.forEach((v, k) => inner.attrs.set(k, v));
      inner.classes.clear(); snap.classes.forEach(v => inner.classes.add(v));
      inner.styleMap.clear(); snap.style.forEach((v, k) => inner.styleMap.set(k, v));
    }
  }

  /**
   * @param {{ lex?: string[] }} [opts] lex: zusätzliche Top-Level-`let`-Variablen (z. B. "_openProfileDropdownKey")
   */
  function snapshot(opts = {}) {
    const state = getLex("state");
    const engine = getLex("typeof audioEngine !== 'undefined' ? audioEngine : null");
    const lexNames = Array.isArray(opts.lex) ? opts.lex : [];
    return {
      state: snapshotObjectDeep(state),
      storage: sbx.storage ? new Map(sbx.storage) : null,
      session: sbx.sessionStore ? new Map(sbx.sessionStore) : null,
      globals: snapshotOwnShallow(sb),
      window: snapshotOwnShallow(sb.window),
      document: snapshotOwnShallow(sb.document),
      navigator: snapshotOwnShallow(sb.navigator),
      location: snapshotOwnShallow(sb.window?.location),
      engine: engine ? { ref: engine, own: snapshotOwnShallow(engine), activeTimers: Array.from(engine.activeTimers || []) } : null,
      stubs: stubTargets().map(snapshotStub),
      lex: lexNames.map(name => ({ name, value: getLex(name) }))
    };
  }

  function restore(snap) {
    if (!snap) return;
    restoreOwnShallow(sb, snap.globals);
    restoreOwnShallow(sb.window, snap.window);
    restoreOwnShallow(sb.document, snap.document);
    restoreOwnShallow(sb.navigator, snap.navigator);
    if (sb.window?.location) restoreOwnShallow(sb.window.location, snap.location);
    if (snap.engine) {
      restoreOwnShallow(snap.engine.ref, snap.engine.own);
      if (Array.isArray(snap.engine.ref.activeTimers)) {
        snap.engine.ref.activeTimers.length = 0;
        snap.engine.ref.activeTimers.push(...snap.engine.activeTimers);
      }
    }
    snap.stubs.forEach(restoreStub);
    if (snap.storage && sbx.storage) {
      sbx.storage.clear();
      snap.storage.forEach((v, k) => sbx.storage.set(k, v));
    }
    if (snap.session && sbx.sessionStore) {
      sbx.sessionStore.clear();
      snap.session.forEach((v, k) => sbx.sessionStore.set(k, v));
    }
    restoreObjectDeep(getLex("state"), snap.state);
    for (const { name, value } of snap.lex) {
      sb.__lauscherIsoValue = value;
      vm.runInContext(`${name} = globalThis.__lauscherIsoValue;`, sb);
      delete sb.__lauscherIsoValue;
    }
  }

  /** Führt fn isoliert aus (sync oder async) und stellt danach alles wieder her. */
  function withIsolatedState(fn, opts = {}) {
    const snap = snapshot(opts);
    let result;
    try {
      result = fn();
    } catch (err) {
      restore(snap);
      throw err;
    }
    if (result && typeof result.then === "function") {
      return result.then(
        (v) => { restore(snap); return v; },
        (err) => { restore(snap); throw err; }
      );
    }
    restore(snap);
    return result;
  }

  return { snapshot, restore, withIsolatedState };
}

// ---------- DOM-Stubs ----------

/**
 * Ersetzt document.getElementById durch einen Stub, der je ID ein (wiederverwendetes) Stub-Element
 * liefert. Optional `only` (Set/Array von IDs) bzw. `missing` (IDs, die null liefern sollen).
 * Wird von der Isolation automatisch zurückgesetzt.
 */
function installDomStubs(sb, createStubElement, { only = null, missing = [], deep = true } = {}) {
  const els = new Map();
  const onlySet = only ? new Set(only) : null;
  const missingSet = new Set(missing);
  // deep: querySelector liefert je Selektor ein festes Kind-Stub (in der App sind z. B. .bar-roman in jeder
  // Takt-Karte vorhanden); querySelectorAll bleibt leer. Tiefe begrenzt, damit keine Endlos-Ketten entstehen.
  const makeEl = (id, depth) => {
    const el = createStubElement();
    if (id) el.id = id;
    el.remove = () => {};
    el.prepend = el.append = el.before = el.after = () => {};
    el.insertAdjacentHTML = el.insertAdjacentElement = () => {};
    el.cloneNode = () => makeEl("", depth);
    if (deep && depth < 4) {
      const kids = new Map();
      el.querySelector = (sel) => {
        if (!kids.has(sel)) kids.set(sel, makeEl("", depth + 1));
        return kids.get(sel);
      };
    }
    return el;
  };
  const getEl = (id) => {
    if (typeof id !== "string" || missingSet.has(id)) return null;
    if (onlySet && !onlySet.has(id)) return null;
    if (!els.has(id)) els.set(id, makeEl(id, 0));
    return els.get(id);
  };
  sb.document.getElementById = getEl;
  // Layout-Messungen (fitExerciseLayout, isStageHidden) lesen berechnete Styles: neutrale Werte statt ReferenceError
  if (typeof sb.getComputedStyle !== "function") {
    sb.getComputedStyle = () => ({ display: "block", visibility: "visible", getPropertyValue: () => "" });
  }
  return { el: getEl, els };
}

module.exports = {
  hashSeed,
  createRng,
  createSeededMath,
  createClock,
  createFakeTimers,
  deepClone,
  isPlainObject,
  createIsolation,
  installDomStubs,
  DEFAULT_CLOCK_START
};
