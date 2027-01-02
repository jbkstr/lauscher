// Tabulatur: Tab-Bild (Linienlücken, Rahmen, Zeilen), Vorlesetext und Tab-Anzeige im Griffbrett.
"use strict";

const { checkMarkup } = require("./lib/svg.js");

module.exports = (t) => {
  const { assert, sb, getLex } = t;

  const attr = (tag, name) => {
    const m = new RegExp(`\\s${name}="([^"]*)"`).exec(tag);
    return m ? m[1] : null;
  };
  const tags = (svg, re) => [...svg.matchAll(re)].map(m => m[0]);

  // Ziffern mit Mittelpunkt und Halbmaßen, Linien mit Anfang und Ende – aus dem fertigen Bild gelesen
  function readTab(svg) {
    const [, , w, h] = attr(svg, "viewBox").split(" ").map((v, i) => (i < 2 ? 0 : Number(v)));
    const digits = [...svg.matchAll(/<text class="tab-digit" x="([^"]+)" y="([^"]+)" font-size="([^"]+)">([^<]+)</g)].map(m => {
      const size = Number(m[3]);
      return { x: Number(m[1]), y: Number(m[2]) - size * 0.355, half: (m[4].length > 1 ? 1.18 : 0.66) * size / 2, halfH: size * 0.36, text: m[4] };
    });
    const lines = tags(svg, /<line [^>]+>/g).map(l => ({ x1: Number(attr(l, "x1")), x2: Number(attr(l, "x2")), y: Number(attr(l, "y1")) }));
    return { w, h, digits, lines };
  }

  function assertReadable(svg, label) {
    assert.deepStrictEqual(checkMarkup(svg, label), []);
    const { w, h, digits, lines } = readTab(svg);
    const problems = [];
    for (const d of digits) {
      if (d.x - d.half < 0 || d.x + d.half > w || d.y - d.halfH < 0 || d.y + d.halfH > h) problems.push(`${label}: ${d.text} ragt aus dem Bild`);
      if (lines.some(l => Math.abs(l.y - d.y) < 1 && l.x1 < d.x + d.half && l.x2 > d.x - d.half)) problems.push(`${label}: Linie läuft durch ${d.text}`);
      if (digits.some(o => o !== d && Math.abs(o.y - d.y) < 1 && Math.abs(o.x - d.x) < o.half + d.half + 1)) problems.push(`${label}: ${d.text} berührt die Nachbarzahl`);
    }
    assert.deepStrictEqual(problems, []);
  }

  // Führt fn mit eigenem Griffbrett-Zustand aus und stellt ihn danach wieder her
  function withFretboard(patch, fn) {
    const fb = getLex("_fb");
    const before = { ...fb };
    try {
      Object.assign(fb, patch);
      return fn(fb);
    } finally {
      Object.assign(fb, before);
    }
  }

  t.suite("tablature");

  t.test("Tab und Griffbrett zeigen bei jedem Griff der Bibliothek dieselben Töne, erst zusammen, dann einzeln von tief nach hoch", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const midis = getLex("FB_TUNINGS").find(x => x.id === "standard").midis;
    const shapes = Object.entries(getLex("FB_CANONICAL_STANDARD_SHAPES"));
    assert.strictEqual(shapes.length, 43);
    for (const [key, variants] of shapes) {
      for (const frets of variants) {
        withFretboard({ tab: "chords", tuningId: "standard", workingFrets: [...frets] }, () => {
          const label = `${key} ${frets.join(",")}`;
          const { beats, names } = sb.getFretboardTabContent();
          const expected = Array.from(sb.fretsToSoundingNotes(frets, midis), n => n.midi);
          assert.deepStrictEqual(Array.from(beats[0].notes, ({ s, f }) => midis[s] + f), expected, label);
          assert.deepStrictEqual(Array.from(beats.slice(1), b => midis[b.notes[0].s] + b.notes[0].f), expected, label);
          assert.strictEqual(sb.describeTab([beats[0]], names).split(", ").length, expected.length, label);
          const svg = sb.buildTabSVG(beats);
          assertReadable(svg, label);
          assert.strictEqual(readTab(svg).digits.length, expected.length * 2, label);
        });
      }
    }
  });

  t.test("Tonleitern: jede Leiter, Lage und Stimmung läuft aufwärts ab dem Grundton und bleibt in zwei Zeilen lesbar", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    for (const tuning of getLex("FB_TUNINGS")) {
      for (const scale of getLex("FB_SCALES")) {
        for (const root of [0, 4, 9]) {
          const boxes = sb.computeScalePositions(root, scale, tuning);
          for (let pos = -1; pos < boxes.length; pos++) {
            withFretboard({ tab: "scales", tuningId: tuning.id, scaleId: scale.id, scaleRoot: root, scaleBoxes: boxes, scalePosIdx: pos }, () => {
              const label = `${tuning.id} ${scale.id} ${root} Lage ${pos}`;
              const { beats, names } = sb.getFretboardTabContent();
              const pitches = Array.from(beats, b => tuning.midis[b.notes[0].s] + b.notes[0].f);
              assert.ok(pitches.length > 0 && pitches.length <= 15, label);
              assert.strictEqual(pitches[0] % 12, root, label);
              assert.ok(pitches.every((p, i) => i === 0 || p > pitches[i - 1]), label);
              const perRow = pitches.length > 10 ? Math.ceil(pitches.length / 2) : pitches.length;
              for (let i = 0; i < beats.length; i += perRow) {
                assertReadable(sb.buildTabSVG(beats.slice(i, i + perRow), { names, slots: perRow, firstBeat: i }), label);
              }
            });
          }
        }
      }
    }
  });

  t.test("Falsche Zahl ist rot und umrahmt, der Rahmen berührt auch in schmalen Karten keine Nachbarzahl", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    // Schmale Karte im flachen Querformat (Maße aus dem Entwurf), auch auf den Außensaiten und mit zweistelliger Zahl
    for (const s of [0, 1, 5]) {
      for (const f of [2, 12]) {
        const beats = [0, 1, 2, 3, 4].map(i => (i === 1 ? { notes: [{ s, f }], state: "err" } : { notes: [{ s, f: i }] }));
        const svg = sb.buildTabSVG(beats, { width: 104, gap: 10, digit: 13, clef: false, lead: 7, tail: 13 });
        const ring = /<rect class="tab-ring"[^>]+>/.exec(svg)[0];
        const from = Number(attr(ring, "x"));
        const to = from + Number(attr(ring, "width"));
        const [before, wrong, after] = readTab(svg).digits;
        assert.ok(from < wrong.x - wrong.half && to > wrong.x + wrong.half, "Rahmen umschließt die Zahl");
        if (f < 10) assert.ok(from - (before.x + before.half) >= 3 && after.x - after.half - to >= 3, "Abstand zu den Nachbarzahlen");
        else assert.ok(from > before.x + before.half && to < after.x - after.half, "zweistellig: keine Berührung");
      }
    }
    assert.ok(!sb.buildTabSVG([{ notes: [{ s: 1, f: 3 }], state: "ok" }]).includes("tab-ring"));
    // Der Rahmen ragt auf den Außensaiten über das Bild hinaus und darf dort nicht abgeschnitten werden
    const css = t.fs.readFileSync(t.path.join(t.ROOT, "css/tablature.css"), "utf8");
    assert.match(css, /\.tab-staff-svg \{[^}]*overflow: visible/);
  });

  t.test("Spielzeichen: Buchstaben, Pfeile und Linien liegen im Bild und berühren keine Zahl, die Raute umschließt ihre", { tier: "fast" }, () => {
    const one = (f, tech, extra) => ({ notes: [{ s: 3, f }], tech, ...extra });
    const rows = {
      br: [one(7, "br", { amount: "full" }), one(7)], lr: [one(3, "lr"), one(2, "lr"), one(1, "lr")], pm: [one(3, "pm"), one(3, "pm")],
      nh: [one(12, "nh")], t: [one(12, "t")], tr: [one(5, "tr"), one("(7)")], down: [one(5, "down")], up: [one(5, "up")]
    };
    for (const [tech, beats] of Object.entries(rows)) {
      const svg = sb.buildTabSVG(beats, { width: 150, gap: 10.5, digit: 14, clef: false, bar: false, lead: 30, tail: 60 });
      assertReadable(svg, tech);
      assert.ok(svg.includes('class="tab-sign'), tech);
      const { h, digits } = readTab(svg);
      for (const tag of tags(svg, /<text class="tab-sign-text"[^>]*>/g)) {
        const y = Number(attr(tag, "y"));
        assert.ok(y - Number(attr(tag, "font-size")) * 0.75 >= -1 && y < h, `${tech}: Schrift ragt aus dem Bild`);
        assert.ok(y < Math.min(...digits.map(digit => digit.y - digit.halfH)), `${tech}: Schrift berührt eine Zahl`);
      }
    }
    // Die Raute: links und rechts der Zahl, die Linie endet an ihren Spitzen
    const svg = sb.buildTabSVG(rows.nh, { width: 150, gap: 10.5, digit: 14, clef: false, bar: false });
    const { lines, digits } = readTab(svg);
    const [, left, y] = /class="tab-sign" d="M(\S+) (\S+)L/.exec(svg).map(Number);
    assert.ok(left < digits[0].x - digits[0].half);
    const own = lines.filter(line => Math.abs(line.y - y) < 0.2);
    assert.ok(own.length === 2 && own.every(line => line.x2 <= left + 0.2 || line.x1 > digits[0].x + digits[0].half));
  });

  t.test("Schläge zählen über beide Zeilen weiter; ohne Vorlesetext ist das Bild für Bildschirmleser verborgen", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const beats = [{ notes: [{ s: 5, f: 0 }] }, { notes: [{ s: 0, f: 12 }] }];
    const svg = sb.buildTabSVG(beats, { firstBeat: 7 });
    assert.deepStrictEqual([...svg.matchAll(/data-tab-beat="(\d+)"/g)].map(m => m[1]), ["7", "8"]);
    assert.match(svg, /aria-hidden="true"/);
    assert.match(sb.buildTabSVG(beats, { label: 'A "B"' }), /role="img" aria-label="A &quot;B&quot;"/);
    assert.strictEqual(sb.describeTab(beats, ["E", "A", "D", "G", "H", "e"]), "Saite 1 (e) leer; Saite 6 (E) Bund 12");
  });

  // Alle Beispiele des Wissensmoduls samt Optionen: [Name, Schläge, Beispiel]
  const examples = () => {
    const { signs, ...rest } = getLex("TABLATURE_EXAMPLES");
    return [...Object.entries(rest).map(([k, ex]) => [k, ex.beats, ex]), ...Object.entries(signs).map(([k, ex]) => [`signs.${k}`, ex.beats, ex])];
  };

  t.test("Stimmungen: Tabulatur, Griffbrett und Stimmgerät nennen dieselben Leersaiten", { tier: "fast" }, () => {
    const instruments = getLex("TAB_INSTRUMENTS");
    const tuner = getLex("TUNER_INSTRUMENTS");
    const tunerMidis = id => Array.from(Object.values(tuner[id].tunings)[0].notes, n => sb.tunerNoteToMidi(n));
    assert.deepStrictEqual(Array.from(instruments.guitar.strings), Array.from(getLex("FB_TUNINGS")[0].midis));
    assert.deepStrictEqual(Array.from(instruments.guitar.strings), tunerMidis("guitar"));
    assert.deepStrictEqual(Array.from(instruments.bass.strings), tunerMidis("ebass"));
  });

  t.test("Rhythmus: Viertel mit Hals, Achtelpaar mit Balken, einzelne Achtel mit Fähnchen, Halbe und Ganze eingekreist", { tier: "fast" }, () => {
    const draw = durs => sb.buildTabSVG(durs.map(dur => ({ notes: [{ s: 2, f: 2 }], dur })), { rhythm: true });
    const count = (svg, cls) => tags(svg, new RegExp(`<(?:path|rect) class="${cls}"[^>]*>`, "g")).length;
    const all = draw([12, 6, 6, 24, 48]);
    assert.deepStrictEqual([count(all, "tab-stem"), count(all, "tab-beam"), count(all, "tab-long")], [4, 1, 2]);
    // Achtel auf der „und“: kein Balken über die Zählzeit hinweg, dafür Fähnchen (zweiter Strich)
    const off = draw([6, 12, 6]);
    assert.deepStrictEqual([count(off, "tab-stem"), count(off, "tab-beam")], [5, 0]);
    // Ohne die Option bleibt das Bild wie im Griffbrett
    const plain = sb.buildTabSVG([{ notes: [{ s: 2, f: 2 }], dur: 24 }]);
    assert.ok(!/tab-stem|tab-long|tab-rhythm/.test(plain));
    // Hälse liegen im Bild und unter der tiefsten Zahl
    const low = sb.buildTabSVG([{ notes: [{ s: 0, f: 3 }], dur: 12 }], { rhythm: true });
    const { h, digits } = readTab(low);
    const [, from, to] = /class="tab-stem" d="M\S+ (\S+)V([\d.]+)"/.exec(low).map(Number);
    assert.ok(from > digits[0].y + digits[0].halfH && to < h);
  });

  t.test("Halbe: Der Kreis unterbricht alle Linien, die er schneidet, und wird vom Fehlerrahmen umschlossen", { tier: "fast" }, () => {
    const svg = sb.buildTabSVG([{ notes: [{ s: 2, f: 2 }, { s: 3, f: 0 }], dur: 24, state: "err" }], { rhythm: true, gap: 6.4, digit: 12.6 });
    const box = cls => {
      const tag = new RegExp(`<rect class="${cls}"[^>]+>`).exec(svg)[0];
      return ["x", "y", "width", "height", "rx"].map(a => Number(attr(tag, a)));
    };
    const [x, y, w, h, r] = box("tab-long");
    const cy = Math.max(y + r, 0);
    for (const line of readTab(svg).lines) {
      const dy = Math.max(cy - line.y, line.y - (y + h - r), 0);
      if (dy >= r) continue;
      const half = Math.sqrt(r * r - dy * dy) - 0.3;
      assert.ok(line.x2 <= x + w / 2 - half || line.x1 >= x + w / 2 + half, `Linie ${line.y} läuft durch den Kreis`);
    }
    const [rx, , rw] = box("tab-ring");
    assert.ok(rx < x && rx + rw > x + w);
  });

  t.test("Wissensmodul: jedes Beispiel ist lesbar, gültig und vorlesbar", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const instruments = getLex("TAB_INSTRUMENTS");
    for (const [key, beats, ex] of examples()) {
      const strings = instruments[ex.instrument || "guitar"].strings;
      for (const { notes, dur } of beats) {
        assert.ok(notes.every(({ s, f }) => strings[s] !== undefined && (f === "x" || (Number.isInteger(f) && f >= 0 && f <= 12))), key);
        assert.ok(dur === undefined || [6, 12, 24, 48].includes(dur), key);
      }
      const options = key.startsWith("signs.") ? { width: 150, gap: 9, digit: 14, clef: false, bar: false, lead: 26, tail: 52 } : { strings: strings.length, width: 300, gap: 13, digit: 14, rhythm: ex.rhythm };
      assertReadable(sb.buildTabSVG(beats, options), key);
      assert.ok(sb.describeTab(beats, sb.getTabStringNames(ex.instrument)).length > 5, key);
    }
    const { rhythmA, rhythmB, bass } = getLex("TABLATURE_EXAMPLES");
    const frets = ex => JSON.stringify(ex.beats.map(b => b.notes));
    const length = ex => ex.beats.reduce((sum, b) => sum + b.dur, 0);
    assert.strictEqual(frets(rhythmA), frets(rhythmB), "gleiche Zahlen");
    assert.deepStrictEqual([length(rhythmA), length(rhythmB)], [48, 48], "je ein ganzer Viervierteltakt");
    assert.match(sb.describeTab(rhythmB.beats, sb.getTabStringNames(), { rhythm: true }), /^Saite 5 \(A\) leer, Achtel;.*Halbe$/);
    assert.strictEqual(sb.describeTab([{ notes: [{ s: 2, f: "x" }] }], sb.getTabStringNames()), "Saite 4 (D) abgedämpft");
    assert.deepStrictEqual(Array.from(sb.getTabStringNames("bass")), ["E", "A", "D", "G"]);
    assert.ok(bass.beats.every(b => b.notes[0].s > 0), "Bass meidet die tiefe E-Saite (Handylautsprecher)");
  });

  t.test("Abspielen: richtige Töne, Zeiten und Dauern; weiterklingende Töne enden, wenn ihre Saite neu angeschlagen wird", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const engine = getLex("audioEngine");
    const keep = {};
    const calls = [];
    const marks = [];
    const clicks = [];
    let ended = 0;
    const mock = {
      triggerPercussion: (kind, atTime) => clicks.push(Math.round((atTime - 10.1) * 100)),
      stopPlayback() { this.playbackId++; }, getAudioTime: () => 10, getScheduleLookaheadSec: () => 0.1,
      registerTimer: fn => fn(), playInstrumentSample: (sound, notes, dur, step, gain, env) => calls.push([sound, [...notes].join("+"), Math.round(dur * 100), Math.round((env.atTime - 10.1) * 100)])
    };
    for (const key of Object.keys(mock)) { keep[key] = Object.getOwnPropertyDescriptor(engine, key); engine[key] = mock[key]; }
    const globals = { prepareAudioNonBlocking: sb.prepareAudioNonBlocking, getAudibleAudioClockSec: sb.getAudibleAudioClockSec, requestAnimationFrame: sb.requestAnimationFrame };
    let clock = 10;
    try {
      sb.prepareAudioNonBlocking = () => {};
      sb.getAudibleAudioClockSec = () => clock;
      sb.requestAnimationFrame = fn => { clock += 0.25; fn(); };
      const beats = [{ notes: [{ s: 1, f: 0 }], dur: 12 }, { notes: [{ s: 2, f: "x" }], dur: 6 }, { notes: [{ s: 2, f: 2 }], dur: 6 }, { notes: [{ s: 1, f: 3 }], dur: 24 }];
      // Ein einzelnes x klickt kurz auf seiner Saite
      const clicked = [["guitar-muted-one", "F3", 1, 100]];
      sb.playTab(beats, { bpm: 60, onBeat: i => marks.push(i), onEnd: () => ended++ });
      assert.deepStrictEqual(calls, [["guitar", "A2", 100, 0], ...clicked, ["guitar", "E3", 50, 150], ["guitar", "C3", 250, 200]]);
      assert.deepStrictEqual([marks, ended], [[0, 1, 2, 3, -1], 1]);
      calls.length = 0;
      clock = 10;
      sb.playTab(beats, { bpm: 60, letRing: true });
      assert.deepStrictEqual(calls.filter(c => c[0] === "guitar").map(c => c[2]), [200, 300, 250]);
      calls.length = 0;
      clock = 10;
      sb.playTab([{ notes: [{ s: 1, f: 3 }] }], { instrument: "bass" });
      assert.deepStrictEqual(calls[0].slice(0, 2), ["ebass", "C2"]);
      // Vorzähler: vier Klicks auf den Vierteln, danach erst der erste Ton
      calls.length = 0;
      clicks.length = 0;
      clock = 10;
      assert.strictEqual(sb.playTab([{ notes: [{ s: 1, f: 0 }] }], { bpm: 60, countIn: 4 }), 5500);
      assert.deepStrictEqual([clicks, calls[0][3]], [[0, 100, 200, 300], 400]);
    } finally {
      for (const [key, desc] of Object.entries(keep)) { if (desc) Object.defineProperty(engine, key, desc); else delete engine[key]; }
      Object.assign(sb, globals);
    }
  });

  t.test("Schlagnummern stehen unter den Linien, ein Fehler im Rhythmus bekommt einen Rahmen um die Hälse", { tier: "fast" }, () => {
    const beats = [{ notes: [{ s: 0, f: 0 }] }, { notes: [{ s: 5, f: 3 }], dur: 6, rhythmError: true }, { notes: [{ s: 2, f: 2 }], dur: 6, rhythmError: true }];
    const numbered = sb.buildTabSVG(beats, { numbers: true });
    assert.deepStrictEqual([...numbered.matchAll(/tab-beat-number"[^>]*>(\d)</g)].map(m => m[1]), ["1", "2", "3"]);
    const height = Number(numbered.match(/viewBox="0 0 [\d.]+ ([\d.]+)"/)[1]);
    assert.ok([...numbered.matchAll(/tab-beat-number" x="[\d.]+" y="([\d.]+)"/g)].every(m => Number(m[1]) < height));
    assert.ok(!numbered.includes("tab-ring"), "ohne Hälse gibt es keinen Rhythmusrahmen");
    const rhythm = sb.buildTabSVG(beats, { rhythm: true });
    assert.strictEqual((rhythm.match(/class="tab-ring"/g) || []).length, 1);
    assert.deepStrictEqual(checkMarkup(rhythm, "Rhythmusfehler"), []);
  });

  t.test("Wissensmodul: sieben Karten, kein offener Platzhalter, jede Karte hat etwas zu hören, höchstens 10 kB Text je Sprache", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    for (const lang of ["de", "en"]) {
      state.settings.language = lang;
      const html = sb.renderTablatureReferenceHTML();
      assert.strictEqual(html.match(/<article /g).length, 7, lang);
      assert.ok(!/undefined|\{h\}/.test(html), lang);
      const cards = html.split("<article ").slice(1);
      assert.ok(cards.every(c => c.includes("data-k-figure=") || c.includes("data-play-tab=")), lang);
      for (const [, key] of html.matchAll(/data-play-tab="([^"]+)"/g)) assert.ok(getLex("TABLATURE_EXAMPLES")[key]?.bpm, key);
      assert.ok(Buffer.byteLength(JSON.stringify(sb.getLocalizedTablatureReferenceCopy())) <= 10000, lang);
    }
  });

  t.test("Schalter „Als Tab“: anfangs aus, nur echtes true gilt, ältere Profile bleiben aus", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    assert.strictEqual(sb.createDefaultProfile().fretboardTab, false);
    assert.strictEqual(sb.sanitizeUserProfile({ fretboardTab: true }).fretboardTab, true);
    assert.strictEqual(sb.sanitizeUserProfile({ fretboardTab: "yes" }).fretboardTab, false);
    assert.strictEqual(sb.sanitizeUserProfile(sb.migrateUserProfileSchema({ schemaVersion: 18 })).fretboardTab, false);
  });

  t.test("Griffbrett ohne Ton und mit einem Ton: Hinweis statt leerer Linien, ein Ton steht nur einmal da", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    withFretboard({ tab: "reverse", tuningId: "standard", reverseFrets: [-1, -1, -1, -1, -1, -1] }, (fb) => {
      const empty = sb.getFretboardTabContent();
      assert.strictEqual(empty.beats.length, 0);
      assert.ok(empty.caption);
      fb.reverseFrets = [-1, 3, -1, -1, -1, -1];
      assert.strictEqual(sb.getFretboardTabContent().beats.length, 1);
    });
  });

  t.test("Laufende Tonleiter: genau die Töne des Laufs bleiben hervorgehoben, nach einer anderen Auswahl und am Ende keiner abgedunkelt", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const midis = getLex("FB_TUNINGS").find(x => x.id === "standard").midis;
    const offRun = new Set();
    const cells = midis.flatMap((_, s) => Array.from({ length: 16 }, (__, f) => {
      const mark = { classList: { toggle: (cls, on) => { if (cls === "is-off-run") on ? offRun.add(`${s}:${f}`) : offRun.delete(`${s}:${f}`); } } };
      return { dataset: { fbS: String(s), fbF: String(f) }, querySelector: () => (f > 0 ? mark : null), closest: () => (f === 0 ? mark : null) };
    }));
    const before = sb.document.querySelectorAll;
    sb.document.querySelectorAll = sel => (sel === "#fbNeckHost [data-fb-s][data-fb-f]" ? cells : []);
    try {
      withFretboard({ tab: "scales", tuningId: "standard", scaleRoot: 9, scaleId: "minor-pent", scalePosIdx: -1, scaleRun: null }, (fb) => {
        const run = sb.getFretboardScaleRun();
        sb.setFretboardScaleRun(run);
        assert.strictEqual(offRun.size, cells.length - run.length);
        assert.ok(run.every(n => !offRun.has(`${n.stringIdx}:${n.fret}`)));
        fb.scaleRoot = 2;
        sb.applyFretboardScaleRunFocus();
        assert.strictEqual(offRun.size, 0, "anderer Grundton");
        fb.scaleRoot = 9;
        sb.applyFretboardScaleRunFocus();
        assert.ok(offRun.size > 0);
        sb.setFretboardScaleRun(null);
        assert.strictEqual(offRun.size, 0, "Ende");
      });
    } finally {
      sb.document.querySelectorAll = before;
    }
  });

  t.test("Offener Griff und offener Halbschluss heißen in keiner Sprache wie eine noch nicht gelöste Aufgabe", { tier: "fast" }, (ctx) => {
    const state = ctx.resetAppState();
    // Ausgelöst durch „En attente“ (wartend) an offenen Griffen; auf Polnisch, Türkisch und Arabisch sind die Wörter verwandt
    for (const lang of ["fr", "es", "it", "uk", "ur"]) {
      state.settings.language = lang;
      const pending = sb.tr("Offen", "Pending");
      const open = sb.getFretboardVoicingShortLabel({ posFret: 0 });
      const half = sb.getCadenceEndingFeelHint("half");
      assert.ok(![open, half].includes(pending) && ![open, half].includes("Open"), `${lang}: ${open} / ${half}`);
    }
  });
};
