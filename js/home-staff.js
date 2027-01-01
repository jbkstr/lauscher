// Startseite: drei sanft fließende Notenlinien und ein Impuls beim Blättern.
"use strict";

const HOME_STAFF_ENABLED = true;
const HOME_STAFF_WAVE_MS = 2200;
const HOME_STAFF_IDLE_MS = 50;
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
let homeStaffTimer = 0;
let homeStaffElapsed = 0;
let homeStaffInView = false;
let homeStaffVisibilityObserver = null;
let homeStaffHeights = null;
let homeStaffMidnight = null;
let homeStaffUnits = HOME_STAFF_UNITS;
let homeStaffObserver = null;

function clearHomeStaffAnimation() {
  if (homeStaffFrame) cancelAnimationFrame(homeStaffFrame);
  if (homeStaffTimer) clearTimeout(homeStaffTimer);
  homeStaffFrame = homeStaffTimer = 0;
}

function observeHomeStaffVisibility(staff) {
  if (homeStaffVisibilityObserver || typeof IntersectionObserver !== "function") return;
  const shell = staff.closest(".app-shell");
  function syncMotion() {
    clearHomeStaffAnimation();
    if (homeStaffInView && !shell?.inert) refreshHomeStaff();
  }
  homeStaffVisibilityObserver = new IntersectionObserver(entries => {
    homeStaffInView = entries[entries.length - 1].isIntersecting;
    syncMotion();
  });
  homeStaffVisibilityObserver.observe(staff);
  // Dialoge und Einführung verdecken die Startseite ohne Scrollen.
  if (shell) new MutationObserver(syncMotion).observe(shell, { attributeFilter: ["inert"] });
  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", syncMotion);
}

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

function homeStaffHeight(motif, x, elapsed) {
  // Am Bären weiter ausschwingen. Unter der Blase bleibt Platz für die Hälse.
  const lead = Math.max(0, 1 - x / 160);
  const phase = 2 * Math.PI * (x - motif.crest) / motif.span;
  // Zwei verschieden lange Wellen laufen vom Bären aus. Zusammen bleiben sie
  // im bisherigen Höhenbereich. Ohne Bewegung gilt die ursprüngliche Kurve.
  const wave = elapsed === null ? Math.cos(phase)
    : 0.78 * Math.cos(phase - 2 * Math.PI * elapsed / 20000)
    + 0.22 * Math.cos(phase / 1.6 - 2 * Math.PI * elapsed / 37000);
  return 106 - 35 * lead * lead - (4 + 8 * lead) * wave;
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
  observeHomeStaffVisibility(staff);
  const units = homeStaffUnits;
  staff.setAttribute("viewBox", "0 0 " + units + " 120");
  const last = Math.ceil(units / 20);
  // Vielfache von 20, damit jede Note auf einem Stützpunkt der Linie sitzt.
  const noteStep = Math.max(40, 20 * Math.floor((units - 240) / 60));
  const progressCount = updateHomeStaffProgress(staff);
  const count = progressCount ?? motif.count;
  clearHomeStaffAnimation();
  const active = !document.hidden && state.currentView === "home" && !prefersReducedMotion()
    && !staff.closest?.("[inert]");
  const flowing = active && homeStaffInView;
  // Auch bei schnellem Weitertippen vom gerade sichtbaren Bild ausgehen.
  const from = homeStaffHeights;
  const pulse = advance && active && from?.length === last + 1 && (flowing || !homeStaffVisibilityObserver);
  const heights = new Array(last + 1);
  const opacity = Array.from(notes, note => Number(note.getAttribute("opacity")));
  let notesSettled = false;
  for (let i = 0; i < notes.length; i++) {
    notes[i].setAttribute("href", HOME_STAFF_GLYPHS[motif.notes[i]]);
  }

  function draw(t) {
    const mix = t * t * (3 - 2 * t);
    const pulseStrength = Math.sin(Math.PI * t) ** 2;
    for (let i = 0; i <= last; i++) {
      const x = i * 20;
      const end = homeStaffHeight(motif, x, flowing ? homeStaffElapsed : null);
      heights[i] = end;
      if (t < 1) {
        const distance = (x - units * t) / Math.max(46, units * 0.09);
        const base = from[i] + mix * (end - from[i]);
        // Auch bei wiederholtem Tippen Platz für die Notenhälse unter der Blase lassen.
        const lift = Math.min(5, Math.max(0, base - 100));
        heights[i] = base - lift * pulseStrength * Math.exp(-distance * distance / 2);
      }
    }
    homeStaffHeights = heights;
    // Glatte quadratische Bögen. Alle drei Linien nutzen denselben Pfad.
    let path = "M0 " + heights[0].toFixed(2);
    for (let i = 1; i < heights.length - 1; i++) {
      const x = i * 20;
      const y = heights[i];
      const mid = (y + heights[i + 1]) / 2;
      path += " Q" + x + " " + y.toFixed(2) + " " + (x + 10) + " " + mid.toFixed(2);
    }
    curve.setAttribute("d", path + " T" + (last * 20 + 10) + " " + heights[last].toFixed(2));
    for (let i = 0; i < (notesSettled ? count : notes.length); i++) {
      const x = 180 + i * noteStep;
      if (!notesSettled) {
        const alpha = opacity[i] * (1 - mix) + (i < count ? mix : 0);
        notes[i].setAttribute("opacity", alpha);
        if (!alpha) continue;
      }
      notes[i].setAttribute("transform", "translate(" + x + " " + heights[x / 20].toFixed(2) + ")" + (rtl ? " scale(-1 1)" : ""));
    }
    notesSettled = t === 1;
  }

  if (!flowing && !pulse) {
    draw(1);
    return;
  }
  const start = performance.now();
  let lastDraw = start;
  function step(now) {
    homeStaffFrame = homeStaffTimer = 0;
    if (document.hidden || state.currentView !== "home") return;
    const t = pulse ? Math.max(0, Math.min(1, (now - start) / HOME_STAFF_WAVE_MS)) : 1;
    homeStaffElapsed += Math.max(0, now - lastDraw);
    lastDraw = now;
    draw(t);
    if (t < 1) homeStaffFrame = requestAnimationFrame(step);
    else if (flowing) homeStaffTimer = setTimeout(() => step(performance.now()), HOME_STAFF_IDLE_MS);
  }
  step(start);
}
