// Startseite: drei gemeinsame Notenlinien und eine kurze Welle beim Blättern.
"use strict";

const HOME_STAFF_ENABLED = true;
const HOME_STAFF_WAVE_MS = 1800;
// Wellenlänge und Lage des ersten Wellenbergs in SVG-Einheiten, Noten von links
// nach rechts (in RTL gespiegelt). Ohne Fortschrittsanzeige ein oder zwei Noten.
const HOME_STAFF_MOTIFS = [
  { span: 300, crest: 88,  notes: "eqqe", count: 1 },
  { span: 220, crest: 135, notes: "qeeq", count: 2 },
  { span: 275, crest: 30,  notes: "heqe", count: 1 },
  { span: 190, crest: 65,  notes: "eeqh", count: 2 },
  { span: 330, crest: 173, notes: "qhee", count: 1 },
  { span: 245, crest: 96,  notes: "ehqq", count: 2 },
  { span: 200, crest: 10,  notes: "eqhe", count: 1 },
  { span: 280, crest: 155, notes: "hqqe", count: 2 }
];
const HOME_STAFF_GLYPHS = { e: "#heroEighth", q: "#heroQuarter", h: "#heroHalf" };
let homeStaffMotif = null;
let homeStaffFrame = 0;

function nextHomeStaffMotif(previous) {
  const choices = HOME_STAFF_MOTIFS.filter(motif => motif !== previous);
  return choices[Math.floor(Math.random() * choices.length)];
}

function homeStaffHeight(motif, x) {
  // Am Bären weiter ausschwingen. Unter der Blase bleibt Platz für die Hälse.
  const lead = Math.max(0, 1 - x / 160);
  const phase = 2 * Math.PI * (x - motif.crest) / motif.span;
  return 106 - 35 * lead * lead - (4 + 8 * lead) * Math.cos(phase);
}

function renderHomeStaff(advance = false) {
  const curve = document.getElementById("heroStaffCurve");
  if (!HOME_STAFF_ENABLED || !curve) return;
  const previous = homeStaffMotif;
  if (!previous || advance) homeStaffMotif = nextHomeStaffMotif(previous);
  const motif = homeStaffMotif;
  const notes = document.getElementById("heroStaffNotes").children;
  const rtl = document.documentElement.dir === "rtl";
  const count = motif.count;
  if (homeStaffFrame) cancelAnimationFrame(homeStaffFrame);
  homeStaffFrame = 0;
  for (let i = 0; i < notes.length; i++) {
    notes[i].setAttribute("href", HOME_STAFF_GLYPHS[motif.notes[i]]);
  }

  function draw(t) {
    const mix = t * t * (3 - 2 * t);
    const height = x => {
      const end = homeStaffHeight(motif, x);
      if (t === 1) return end;
      const start = homeStaffHeight(previous, x);
      const distance = (x - 360 * t) / 46;
      return start + mix * (end - start) - 3 * Math.sin(Math.PI * t) * Math.exp(-distance * distance / 2);
    };
    // Glatte quadratische Bögen. Alle drei Linien nutzen denselben Pfad.
    let path = "M0 " + height(0).toFixed(2);
    for (let x = 20; x < 360; x += 20) {
      const y = height(x);
      const mid = (y + height(x + 20)) / 2;
      path += " Q" + x + " " + y.toFixed(2) + " " + (x + 10) + " " + mid.toFixed(2);
    }
    curve.setAttribute("d", path + " T370 " + height(360).toFixed(2));
    for (let i = 0; i < notes.length; i++) {
      const x = 180 + i * 40;
      const visible = i < count;
      const opacity = t === 1 || visible === (i < previous.count) ? Number(visible) : visible ? mix : 1 - mix;
      notes[i].setAttribute("opacity", opacity);
      if (!opacity) continue;
      notes[i].setAttribute("transform", "translate(" + x + " " + height(x).toFixed(2) + ")" + (rtl ? " scale(-1 1)" : ""));
    }
  }

  if (!advance || !previous || prefersReducedMotion()) {
    draw(1);
    return;
  }
  const start = performance.now();
  function step(now) {
    const stop = document.hidden || state.currentView !== "home" || prefersReducedMotion();
    const t = stop ? 1 : Math.max(0, Math.min(1, (now - start) / HOME_STAFF_WAVE_MS));
    draw(t);
    homeStaffFrame = t < 1 ? requestAnimationFrame(step) : 0;
  }
  homeStaffFrame = requestAnimationFrame(step);
}
