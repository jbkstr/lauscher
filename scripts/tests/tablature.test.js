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

  t.test("Schläge zählen über beide Zeilen weiter; ohne Vorlesetext ist das Bild für Bildschirmleser verborgen", { tier: "fast" }, (ctx) => {
    ctx.resetAppState();
    const beats = [{ notes: [{ s: 5, f: 0 }] }, { notes: [{ s: 0, f: 12 }] }];
    const svg = sb.buildTabSVG(beats, { firstBeat: 7 });
    assert.deepStrictEqual([...svg.matchAll(/data-tab-beat="(\d+)"/g)].map(m => m[1]), ["7", "8"]);
    assert.match(svg, /aria-hidden="true"/);
    assert.match(sb.buildTabSVG(beats, { label: 'A "B"' }), /role="img" aria-label="A &quot;B&quot;"/);
    assert.strictEqual(sb.describeTab(beats, ["E", "A", "D", "G", "H", "e"]), "Saite 1 (e) leer; Saite 6 (E) Bund 12");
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
