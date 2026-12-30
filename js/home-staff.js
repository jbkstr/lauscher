// Startseite: drei gemeinsame Notenlinien und eine kurze Welle beim Blättern.
"use strict";

const HOME_STAFF_ENABLED = true;
const HOME_STAFF_WAVE_MS = 1800;
const HOME_STAFF_MINUTES = [1, 5, 15];
// Handy: 360 SVG-Einheiten, auf die volle Breite skaliert. Ab 380 px wächst nicht
// die Zeichnung, sondern das Notensystem: gleiche Noten, mehr Linie und Abstand.
const HOME_STAFF_UNITS = 360;
const HOME_STAFF_FULL_PX = 380;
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
let homeStaffHeights = null;
let homeStaffMidnight = null;
let homeStaffUnits = HOME_STAFF_UNITS;
let homeStaffObserver = null;

function observeHomeStaffWidth(staff) {
  if (homeStaffObserver || typeof ResizeObserver !== "function") return;
  homeStaffObserver = new ResizeObserver(entries => {
    const width = entries[entries.length - 1].contentRect.width;
    if (!width) return; // andere Ansicht offen
    const units = Math.max(HOME_STAFF_UNITS, Math.round(width * HOME_STAFF_UNITS / HOME_STAFF_FULL_PX));
    if (units === homeStaffUnits) return;
    homeStaffUnits = units;
    renderHomeStaff();
  });
  homeStaffObserver.observe(staff);
}

// null = rein dekorativ. Auch alte Statistikdaten bleiben dann unberücksichtigt.
function homeStaffProgress(now) {
  if (!isProgressHintsEnabled() || !isPracticeStatsEnabled()) return null;
  const seconds = state.profile?.achievements?.stats?.practiceDaySeconds?.[getLocalDateKey(now)] || 0;
  return HOME_STAFF_MINUTES.filter(minutes => seconds >= minutes * 60).length;
}

function refreshHomeStaff() {
  if (state.currentView === "home" && !document.hidden) renderHomeStaff();
}

function updateHomeStaffProgress(staff) {
  const now = new Date();
  const progress = homeStaffProgress(now.getTime());
  if (homeStaffMidnight !== null) clearTimeout(homeStaffMidnight);
  homeStaffMidnight = null;
  if (progress) {
    const minutes = HOME_STAFF_MINUTES[progress - 1];
    const label = minutes === 1
      ? tr("Heute mindestens eine Minute geübt.", "Practiced for at least one minute today.")
      : tf("Heute mindestens {minutes} Minuten geübt.", "Practiced for at least {minutes} minutes today.", { minutes });
    staff.setAttribute("aria-label", label);
    staff.removeAttribute("aria-hidden");
    // Auch bei über Nacht geöffneter Startseite. Lokale Mitternacht statt 24 Stunden.
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    homeStaffMidnight = setTimeout(refreshHomeStaff, midnight - now + 50);
  } else {
    staff.setAttribute("aria-hidden", "true");
    staff.removeAttribute("aria-label");
  }
  return progress === null ? null : 1 + progress;
}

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
  if (!homeStaffMotif || advance) homeStaffMotif = nextHomeStaffMotif(homeStaffMotif);
  const motif = homeStaffMotif;
  const notes = document.getElementById("heroStaffNotes").children;
  const rtl = document.documentElement.dir === "rtl";
  const staff = document.getElementById("heroStaff");
  observeHomeStaffWidth(staff);
  const units = homeStaffUnits;
  staff.setAttribute("viewBox", "0 0 " + units + " 120");
  const last = Math.ceil(units / 20);
  // Vielfache von 20, damit jede Note auf einem Stützpunkt der Linie sitzt.
  const noteStep = Math.max(40, 20 * Math.floor((units - 240) / 60));
  const progressCount = updateHomeStaffProgress(staff);
  const count = progressCount ?? motif.count;
  if (homeStaffFrame) cancelAnimationFrame(homeStaffFrame);
  homeStaffFrame = 0;
  // Auch bei schnellem Weitertippen vom gerade sichtbaren Bild ausgehen.
  const from = homeStaffHeights;
  const target = Array.from({ length: last + 1 }, (_, i) => homeStaffHeight(motif, i * 20));
  const opacity = Array.from(notes, note => Number(note.getAttribute("opacity")));
  for (let i = 0; i < notes.length; i++) {
    notes[i].setAttribute("href", HOME_STAFF_GLYPHS[motif.notes[i]]);
  }

  function draw(t) {
    const mix = t * t * (3 - 2 * t);
    const amplitude = 3 * Math.sin(Math.PI * t);
    homeStaffHeights = t === 1 ? target : target.map((end, i) => {
      const distance = (i * 20 - units * t) / 46;
      return from[i] + mix * (end - from[i]) - amplitude * Math.exp(-distance * distance / 2);
    });
    // Glatte quadratische Bögen. Alle drei Linien nutzen denselben Pfad.
    const heights = homeStaffHeights;
    let path = "M0 " + heights[0].toFixed(2);
    for (let i = 1; i < heights.length - 1; i++) {
      const x = i * 20;
      const y = heights[i];
      const mid = (y + heights[i + 1]) / 2;
      path += " Q" + x + " " + y.toFixed(2) + " " + (x + 10) + " " + mid.toFixed(2);
    }
    curve.setAttribute("d", path + " T" + (last * 20 + 10) + " " + heights[last].toFixed(2));
    for (let i = 0; i < notes.length; i++) {
      const x = 180 + i * noteStep;
      const alpha = opacity[i] * (1 - mix) + (i < count ? mix : 0);
      notes[i].setAttribute("opacity", alpha);
      if (!alpha) continue;
      notes[i].setAttribute("transform", "translate(" + x + " " + heights[x / 20].toFixed(2) + ")" + (rtl ? " scale(-1 1)" : ""));
    }
  }

  if (!advance || !from || prefersReducedMotion()) {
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
