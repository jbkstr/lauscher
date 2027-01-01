// Startseite: drei sanft fließende Notenlinien und ein Impuls beim Blättern.
"use strict";

const HOME_STAFF_ENABLED = true;
const HOME_STAFF_IDLE_MS = 50;
const HOME_STAFF_STANDARD = { span: 1, primaryMs: 20000, secondaryMs: 37000, tapMs: 2200, reflectionMs: 6000 };
const HOME_STAFF_CONCERT = { span: 1.4, primaryMs: 28000, secondaryMs: 47000, tapMs: 3000, reflectionMs: 8000 };
const HOME_STAFF_STUDIO = { span: 0.8, primaryMs: 16000, secondaryMs: 29000, tapMs: 2000, reflectionMs: 5000 };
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
let homeStaffArrival = null;
let homeStaffReflectionMs = null;
let homeStaffScrollUntil = 0;

function homeStaffMotion(theme) {
  if (theme === "konzertsaal") return HOME_STAFF_CONCERT;
  if (theme === "analogstudio") return HOME_STAFF_STUDIO;
  return HOME_STAFF_STANDARD;
}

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
  document.getElementById("viewHome").addEventListener("scroll", () => {
    homeStaffScrollUntil = performance.now() + 250;
  }, { passive: true });
  // Dialoge und Einführung verdecken die Startseite ohne Scrollen.
  if (shell) {
    const observer = new MutationObserver(syncMotion);
    observer.observe(shell, { attributeFilter: ["inert"] });
    observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  }
  window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener("change", syncMotion);
}

// Negative Zeit = Wartezeit. Nur die sichtbare, ruhige Grundbewegung zählt.
// Die Maske hellt die vorhandene Zeichnung auf, ohne ihre Form zu verändern.
function deferHomeStaffReflection() {
  homeStaffReflectionMs = -(60000 + Math.random() * 30000);
  document.getElementById("heroStaffReflection").setAttribute("display", "none");
}

function stepHomeStaffReflection(now, delta, units, motion) {
  if (now < homeStaffScrollUntil) return;
  if (homeStaffReflectionMs === null) homeStaffReflectionMs = -(12000 + Math.random() * 8000);
  homeStaffReflectionMs += delta;
  if (homeStaffReflectionMs < 0) return;
  if (homeStaffReflectionMs >= motion.reflectionMs) {
    deferHomeStaffReflection();
    return;
  }
  const radius = Math.max(84, units * 0.18);
  const x = (units + 2 * radius) * homeStaffReflectionMs / motion.reflectionMs - radius;
  document.getElementById("heroStaffWindow").setAttribute("transform", "translate(" + x + " 0) scale(" + radius + " 1)");
  if (homeStaffReflectionMs <= delta) document.getElementById("heroStaffReflection").removeAttribute("display");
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

function homeStaffLevel(seconds) {
  return HOME_STAFF_MINUTES.filter(minutes => seconds >= minutes * 60).length;
}

// Nur gerade erspielte Noten vormerken. Laden, Abgleich und erneutes Öffnen
// der Startseite lesen den Tagesstand, lösen aber selbst keinen Impuls aus.
function queueHomeStaffArrival(day, before, after) {
  const first = homeStaffLevel(before) + 1;
  const last = homeStaffLevel(after);
  if (last < first || !HOME_STAFF_ENABLED || !isProgressHintsEnabled() || day !== getLocalDateKey()) return;
  if (prefersReducedMotion()) {
    homeStaffArrival = null;
  } else if (homeStaffArrival?.day === day && homeStaffArrival.elapsed === 0) {
    homeStaffArrival.last = last;
  } else {
    homeStaffArrival = { day, first, last, elapsed: 0 };
  }
  refreshHomeStaff();
}

// null = rein dekorativ. Auch alte Statistikdaten bleiben dann unberücksichtigt.
function homeStaffProgress(now) {
  if (!isProgressHintsEnabled() || !isPracticeStatsEnabled()) return null;
  const seconds = state.profile?.achievements?.stats?.practiceDaySeconds?.[getLocalDateKey(now)] || 0;
  return homeStaffLevel(seconds);
}

function refreshHomeStaff() {
  if (state.currentView === "home" && !document.hidden) renderHomeStaff();
  else if (homeStaffArrival && homeStaffProgress(Date.now()) !== homeStaffArrival.last) homeStaffArrival = null;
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

// Zeit und Ausschlag einmal pro Bild für alle Stützpunkte bestimmen.
function homeStaffWave(motion, elapsed) {
  let amplitude = 1;
  if (motion === HOME_STAFF_CONCERT) {
    // Rubato: rund sechs Prozent Temposchwankung, ohne dauerhaften Versatz.
    elapsed += 125 * Math.sin(2 * Math.PI * elapsed / 13000);
    amplitude = 1.06;
  } else if (motion === HOME_STAFF_STUDIO) {
    // 72 BPM, unter den Noten höchstens 0,1 SVG-Einheiten je Richtung.
    amplitude += 0.025 * Math.sin(2 * Math.PI * elapsed * 72 / 60000);
  }
  return {
    span: motion.span, amplitude,
    primary: 2 * Math.PI * elapsed / motion.primaryMs,
    secondary: 2 * Math.PI * elapsed / motion.secondaryMs
  };
}

function homeStaffHeight(motif, x, wave) {
  // Am Bären weiter ausschwingen. Unter der Blase bleibt Platz für die Hälse.
  const lead = Math.max(0, 1 - x / 160);
  const phase = 2 * Math.PI * (x - motif.crest) / (motif.span * (wave?.span ?? 1));
  // Ohne Bewegung gilt für alle Designs die ursprüngliche Kurve.
  const displacement = wave ? wave.amplitude * (0.78 * Math.cos(phase - wave.primary)
    + 0.22 * Math.cos(phase / 1.6 - wave.secondary)) : Math.cos(phase);
  return 106 - 35 * lead * lead - (4 + 8 * lead) * displacement;
}

function homeStaffRipple(center, spread, strength) {
  return x => strength * Math.exp(-0.5 * ((x - center) / spread) ** 2);
}

// Im Studio folgt nach 440 ms ein schwächeres Echo. Beide Impulse
// klingen innerhalb des Tippfensters vollständig ab.
function homeStaffTap(motion, units, t) {
  const width = Math.max(46, units * 0.09);
  const studio = motion === HOME_STAFF_STUDIO;
  const spread = width * (studio ? 0.75 : motion === HOME_STAFF_CONCERT ? 1.35 : 1);
  function ripple(progress, weight) {
    const strength = weight * Math.sin(Math.PI * progress) ** 2;
    return homeStaffRipple(units * progress, spread, strength);
  }
  const main = ripple(studio ? Math.min(1, t / 0.78) : t, 1);
  if (!studio || t <= 0.22) return main;
  const echo = ripple((t - 0.22) / 0.78, 0.22);
  return x => main(x) + echo(x);
}

// Nach 0,5 s läuft ein Licht über die Linien. Es erreicht die erste neue
// Note bei 1,5 s. Weitere neue Noten nimmt dieselbe Welle auf ihrem Weg mit.
function createHomeStaffLight(arrival, noteStep, motion) {
  const firstX = 180 + arrival.first * noteStep;
  const lastX = 180 + arrival.last * noteStep;
  const speed = firstX / 1000;
  const growthMs = motion === HOME_STAFF_CONCERT ? 1300 : 1000;
  const lamp = motion === HOME_STAFF_STUDIO;
  const beam = document.getElementById("heroStaffBeam");
  const sweep = document.getElementById("heroStaffSweep");
  const halos = document.getElementById("heroStaffHalos").children;
  for (const halo of halos) halo.setAttribute("opacity", 0);
  const ease = t => {
    t = Math.max(0, Math.min(1, t));
    return t * t * (3 - 2 * t);
  };
  return {
    draw() {
      const travel = arrival.elapsed - 500;
      const sinceLast = travel - lastX / speed;
      const x = Math.min(lastX, travel * speed);
      const strength = ease(travel / 400) * (1 - ease(sinceLast / 600));
      beam.setAttribute("gradientTransform", "translate(" + x + " 0)");
      sweep.setAttribute("opacity", strength);
      return { x, strength, done: sinceLast >= growthMs + 1500 };
    },
    noteGrowth(i, x, y) {
      if (i < arrival.first || i > arrival.last) return 1;
      const age = arrival.elapsed - 500 - x / speed;
      const glow = ease((age + 150) / (lamp ? 1050 : 650)) * (1 - ease((age - growthMs) / 1500));
      const halo = halos[i - 1];
      halo.setAttribute("opacity", glow);
      halo.setAttribute("transform", "translate(" + x + " " + y + ")");
      return ease(age / growthMs);
    }
  };
}

function renderHomeStaff(advance = false) {
  const curve = document.getElementById("heroStaffCurve");
  if (!HOME_STAFF_ENABLED || !curve) return;
  if (!homeStaffMotif || advance) homeStaffMotif = nextHomeStaffMotif(homeStaffMotif);
  const motif = homeStaffMotif;
  const notes = document.getElementById("heroStaffNotes").children;
  const rtl = document.documentElement.dir === "rtl";
  const staff = document.getElementById("heroStaff");
  const motion = homeStaffMotion(document.documentElement.dataset.theme);
  document.getElementById("heroStaffWindow").setAttribute("fill",
    motion === HOME_STAFF_STUDIO ? "url(#heroStaffTrail)" : "url(#heroStaffBand)");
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
  const reduced = prefersReducedMotion();
  if (reduced) {
    homeStaffReflectionMs = null;
    document.getElementById("heroStaffReflection").setAttribute("display", "none");
  } else if (advance || homeStaffArrival) {
    deferHomeStaffReflection();
  }
  const active = !document.hidden && state.currentView === "home" && !reduced
    && !staff.closest?.("[inert]");
  const flowing = active && homeStaffInView;
  if (homeStaffArrival && (reduced || advance || !homeStaffVisibilityObserver
      || homeStaffArrival.day !== getLocalDateKey() || progressCount !== homeStaffArrival.last + 1)) {
    homeStaffArrival = null;
  }
  const light = document.getElementById("heroStaffLight");
  light.setAttribute("opacity", homeStaffArrival ? 1 : 0);
  let effect = homeStaffArrival && createHomeStaffLight(homeStaffArrival, noteStep, motion);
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
    const beam = effect?.draw();
    const mix = t * t * (3 - 2 * t);
    const wave = flowing ? homeStaffWave(motion, homeStaffElapsed) : null;
    const ripple = t < 1 ? homeStaffTap(motion, units, t)
      : beam?.strength ? homeStaffRipple(beam.x, Math.max(46, units * 0.09), beam.strength) : null;
    for (let i = 0; i <= last; i++) {
      const x = i * 20;
      const end = homeStaffHeight(motif, x, wave);
      heights[i] = end;
      if (ripple) {
        const base = beam ? end : from[i] + mix * (end - from[i]);
        // Auch bei wiederholtem Tippen Platz für die Notenhälse unter der Blase lassen.
        const lift = Math.min(5, Math.max(0, base - 100));
        heights[i] = base - lift * ripple(x);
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
      const y = heights[x / 20].toFixed(2);
      const growth = beam ? effect.noteGrowth(i, x, y) : 1;
      if (!notesSettled) {
        const alpha = opacity[i] * (1 - mix) + (i < count ? mix * growth : 0);
        notes[i].setAttribute("opacity", alpha);
        if (!alpha) continue;
      }
      const scale = growth < 1 ? " scale(" + (0.55 + 0.45 * growth) + ")" : "";
      notes[i].setAttribute("transform", "translate(" + x + " " + y + ")" + (rtl ? " scale(-1 1)" : "") + scale);
    }
    if (beam?.done) {
      effect = null;
      homeStaffArrival = null;
      light.setAttribute("opacity", 0);
    }
    notesSettled = t === 1 && !effect;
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
    const t = pulse ? Math.max(0, Math.min(1, (now - start) / motion.tapMs)) : 1;
    const delta = Math.max(0, now - lastDraw);
    homeStaffElapsed += delta;
    if (homeStaffArrival) homeStaffArrival.elapsed += delta;
    else if (flowing && t === 1) stepHomeStaffReflection(now, delta, units, motion);
    lastDraw = now;
    draw(t);
    if (t < 1 || homeStaffArrival) homeStaffFrame = requestAnimationFrame(step);
    else if (flowing) homeStaffTimer = setTimeout(() => step(performance.now()), HOME_STAFF_IDLE_MS);
  }
  step(start);
}
