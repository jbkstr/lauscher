// =====================================================
// VORMACHEN-DEMO: REZEPTE FÜR DAS 4-STUFEN-SYSTEM
// Deklarative Definitionen (Hör-Brille, Hand-in-Hand,
// Klang-Lupe & Stützräder) pro Übungsgruppe.
// Welle 1: interval, cadence, rhythm-tap, intonation
// =====================================================
"use strict";

// ---------- INLINE-SVG-SCHAUBILDER (100 % OFFLINE, THEME-AWARE) ----------

/** Gefüllter quadratischer Bézier-Bogen, der auf den letzten ~12 % der Bogenlänge weich verjüngt (wie der Tusche-Notenfaden). */
function buildTaperedQuadArcPath(x0, y0, cx, cy, x1, y1, startWidth, endWidth, taperStart = 0.88) {
  const steps = 28;
  const pts = [];
  let totalLen = 0;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const mt = 1 - t;
    const x = mt * mt * x0 + 2 * mt * t * cx + t * t * x1;
    const y = mt * mt * y0 + 2 * mt * t * cy + t * t * y1;
    let tx = 2 * mt * (cx - x0) + 2 * t * (x1 - cx);
    let ty = 2 * mt * (cy - y0) + 2 * t * (y1 - cy);
    const tl = Math.hypot(tx, ty) || 1;
    tx /= tl;
    ty /= tl;
    if (i > 0) totalLen += Math.hypot(x - pts[i - 1].x, y - pts[i - 1].y);
    pts.push({ x, y, nx: ty, ny: -tx, len: totalLen });
  }
  const left = [];
  const right = [];
  const r0 = startWidth / 2;
  const r1 = endWidth / 2;
  const span = Math.max(0.001, 1 - taperStart);
  for (let i = 0; i <= steps; i++) {
    const p = pts[i];
    const u = totalLen > 0 ? p.len / totalLen : i / steps;
    let r = r0;
    if (u > taperStart) {
      const s = Math.min(1, (u - taperStart) / span);
      const ease = s * s * (3 - 2 * s);
      r = r0 + (r1 - r0) * ease;
    }
    left.push([p.x + p.nx * r, p.y + p.ny * r]);
    right.push([p.x - p.nx * r, p.y - p.ny * r]);
  }
  const f = v => v.toFixed(2);
  let d = `M${f(left[0][0])} ${f(left[0][1])}`;
  for (let i = 1; i <= steps; i++) d += ` L${f(left[i][0])} ${f(left[i][1])}`;
  d += ` A${f(r1)} ${f(r1)} 0 0 1 ${f(right[steps][0])} ${f(right[steps][1])}`;
  for (let i = steps - 1; i >= 0; i--) d += ` L${f(right[i][0])} ${f(right[i][1])}`;
  d += ` A${f(r0)} ${f(r0)} 0 0 1 ${f(left[0][0])} ${f(left[0][1])} Z`;
  return d;
}

function getIntervalDemoVariant(ex) {
  const t = String(ex?.type || "");
  if (t === "interval-melodic-down") return "down";
  if (t === "interval-harmonic") return "harmonic";
  if (t === "interval-drone") return "drone";
  return "up";
}

function buildTutorialStairSvg(activeKind = "overview", variant = "up") {
  const stepHighlight = activeKind === "step";
  const jumpHighlight = activeKind === "jump";
  const isOverview = !stepHighlight && !jumpHighlight;

  const lblNear = escapeHtml(tr("nah", "near"));
  const lblFar = escapeHtml(tr("weit", "far"));
  const lblStepCap = escapeHtml(tr("kleiner Schritt", "small step"));
  const lblJumpCap = escapeHtml(tr("großer Sprung", "big leap"));

  // Unter-Typ 1: Abwärts-Treppe (Startton oben links -> Schritte/Sprünge nach unten rechts)
  if (variant === "down") {
    const lblDownNear = escapeHtml(tr("kurz runter", "short drop"));
    const lblDownFar = escapeHtml(tr("tief runter", "deep drop"));
    return `
      <svg class="ex-lens-svg" viewBox="0 0 264 124" role="img" aria-hidden="true" dir="ltr">
        <path d="M20 30 H62 V46 H104 V62 H146 V78 H188 V94 H242"
              fill="none" stroke="var(--border-strong)" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="42" cy="22" r="10.5" fill="var(--raccoon-dark)"/>
        <text x="42" y="25.5" text-anchor="middle" fill="var(--btn-primary-fg)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">1</text>
        ${(isOverview || stepHighlight) ? `
          <path d="M52 26 Q72 28 84 36" fill="none" stroke="var(--peach-strong)" stroke-width="${stepHighlight ? 3.4 : 2.5}" stroke-dasharray="${stepHighlight ? "none" : "4 3"}" stroke-linecap="round"/>
          <circle cx="88" cy="40" r="${stepHighlight ? 10.5 : 8}" fill="${stepHighlight ? "var(--peach-strong)" : "var(--peach)"}" stroke="var(--peach-strong)" stroke-width="2"/>
          <text x="${stepHighlight ? 162 : 112}" y="${stepHighlight ? 44 : 28}" text-anchor="middle" fill="var(--peach-strong)" font-family="'Lauscher Sans', sans-serif" font-size="${stepHighlight ? 11.5 : 9.8}" font-weight="700">${stepHighlight ? lblDownNear : lblNear}</text>
        ` : ""}
        ${(isOverview || jumpHighlight) ? `
          <path d="${buildTaperedQuadArcPath(50, 30, 124, 88, 202, 86, jumpHighlight ? 3.5 : 2.8, jumpHighlight ? 1.85 : 1.5)}" fill="var(--sage-strong)"/>
          <circle cx="212" cy="86" r="10.5" fill="var(--sage-strong)"/>
          <text x="212" y="89.5" text-anchor="middle" fill="var(--on-strong-accent)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">2</text>
          <text x="${jumpHighlight ? 132 : 212}" y="${jumpHighlight ? 112 : 112}" text-anchor="middle" fill="var(--sage-strong)" font-family="'Lauscher Sans', sans-serif" font-size="${jumpHighlight ? 11.5 : 10}" font-weight="700">${jumpHighlight ? lblDownFar : lblFar}</text>
        ` : ""}
      </svg>
    `;
  }

  // Unter-Typ 2: Gleichzeitig (Zusammenklang – zwei Töne gleichzeitig übereinander)
  if (variant === "harmonic") {
    const lblTight = escapeHtml(tr("eng · Reibung", "tight · clash"));
    const lblOpen = escapeHtml(tr("weit · offen", "wide · open"));
    const lblTogether = escapeHtml(tr("gleichzeitig", "together"));
    return `
      <svg class="ex-lens-svg" viewBox="0 0 264 124" role="img" aria-hidden="true" dir="ltr">
        <!-- Links: Enger Zusammenklang (Sekunde) -->
        <g opacity="${jumpHighlight ? 0.28 : 1}">
          <rect x="26" y="18" width="92" height="84" rx="14" fill="${stepHighlight ? "var(--peach-soft)" : "var(--surface-warm)"}" stroke="${stepHighlight ? "var(--peach-strong)" : "var(--border-soft)"}" stroke-width="${stepHighlight ? 2 : 1.2}"/>
          <line x1="72" y1="54" x2="72" y2="74" stroke="var(--peach-strong)" stroke-width="3" stroke-linecap="round"/>
          <circle cx="72" cy="76" r="10" fill="var(--raccoon-dark)"/>
          <circle cx="72" cy="52" r="10" fill="var(--peach-strong)"/>
          <path d="M52 64 Q44 64 52 64 M92 56 Q100 64 92 72 M52 56 Q44 64 52 72" fill="none" stroke="var(--peach-strong)" stroke-width="2" stroke-linecap="round"/>
          <text x="72" y="114" text-anchor="middle" fill="var(--peach-strong)" font-family="'Lauscher Sans', sans-serif" font-size="10" font-weight="700">${lblTight}</text>
        </g>
        <!-- Rechts: Weiter Zusammenklang (Quinte) -->
        <g opacity="${stepHighlight ? 0.28 : 1}">
          <rect x="146" y="18" width="92" height="84" rx="14" fill="${jumpHighlight ? "var(--sage-soft)" : "var(--surface-warm)"}" stroke="${jumpHighlight ? "var(--sage-strong)" : "var(--border-soft)"}" stroke-width="${jumpHighlight ? 2 : 1.2}"/>
          <line x1="192" y1="36" x2="192" y2="82" stroke="var(--sage-strong)" stroke-width="3" stroke-dasharray="4 3" stroke-linecap="round"/>
          <circle cx="192" cy="84" r="10" fill="var(--raccoon-dark)"/>
          <circle cx="192" cy="34" r="10" fill="var(--sage-strong)"/>
          <path d="M170 48 Q162 59 170 70 M214 48 Q222 59 214 70" fill="none" stroke="var(--sage-strong)" stroke-width="2" stroke-linecap="round"/>
          <text x="192" y="114" text-anchor="middle" fill="var(--sage-strong)" font-family="'Lauscher Sans', sans-serif" font-size="10" font-weight="700">${lblOpen}</text>
        </g>
        <text x="132" y="12" text-anchor="middle" fill="var(--raccoon-muted)" font-family="'Lauscher Sans', sans-serif" font-size="9" font-weight="700">${lblTogether}</text>
      </svg>
    `;
  }

  // Unter-Typ 3: Über Grundton-Fläche (liegendes Klangband unten + Zielton darüber)
  if (variant === "drone") {
    const lblPad = escapeHtml(tr("Grundton-Fläche", "Root pad"));
    return `
      <svg class="ex-lens-svg" viewBox="0 0 264 124" role="img" aria-hidden="true" dir="ltr">
        <!-- Liegendes Grundton-Band -->
        <rect x="18" y="84" width="228" height="24" rx="12" fill="var(--lilac-soft)" stroke="var(--lilac-strong)" stroke-width="1.6"/>
        <text x="132" y="99.5" text-anchor="middle" fill="var(--lilac-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${lblPad}</text>
        ${(isOverview || stepHighlight) ? `
          <line x1="82" y1="62" x2="82" y2="84" stroke="var(--peach-strong)" stroke-width="2.4" stroke-dasharray="3 3"/>
          <circle cx="82" cy="58" r="${stepHighlight ? 11 : 9}" fill="${stepHighlight ? "var(--peach-strong)" : "var(--peach)"}" stroke="var(--peach-strong)" stroke-width="2"/>
          <text x="82" y="40" text-anchor="middle" fill="var(--peach-strong)" font-family="'Lauscher Sans', sans-serif" font-size="10" font-weight="700">${stepHighlight ? lblStepCap : lblNear}</text>
        ` : ""}
        ${(isOverview || jumpHighlight) ? `
          <line x1="184" y1="26" x2="184" y2="84" stroke="var(--sage-strong)" stroke-width="2.6" stroke-dasharray="4 3"/>
          <circle cx="184" cy="24" r="11" fill="var(--sage-strong)"/>
          <text x="184" y="27.5" text-anchor="middle" fill="var(--on-strong-accent)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">2</text>
          <text x="184" y="54" text-anchor="middle" fill="var(--sage-strong)" font-family="'Lauscher Sans', sans-serif" font-size="10" font-weight="700">${jumpHighlight ? lblJumpCap : lblFar}</text>
        ` : ""}
      </svg>
    `;
  }

  // Standard Unter-Typ 4: Aufwärts-Treppe (Startton unten links -> nach oben rechts)
  return `
    <svg class="ex-lens-svg" viewBox="0 0 264 124" role="img" aria-hidden="true" dir="ltr">
      <path d="M20 98 H62 V82 H104 V66 H146 V50 H188 V34 H242"
            fill="none" stroke="var(--border-strong)" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="42" cy="90" r="10.5" fill="var(--raccoon-dark)"/>
      <text x="42" y="93.5" text-anchor="middle" fill="var(--btn-primary-fg)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">1</text>
      ${(isOverview || stepHighlight) ? `
        <path d="M51 82 Q68 62 82 73" fill="none" stroke="var(--peach-strong)" stroke-width="${stepHighlight ? 3.4 : 2.5}" stroke-dasharray="${stepHighlight ? "none" : "4 3"}" stroke-linecap="round"/>
        <circle cx="88" cy="74" r="${stepHighlight ? 10.5 : 8}" fill="${stepHighlight ? "var(--peach-strong)" : "var(--peach)"}" stroke="var(--peach-strong)" stroke-width="2"/>
        <text x="${stepHighlight ? 156 : 88}" y="${stepHighlight ? 78 : 112}" text-anchor="middle" fill="var(--peach-strong)" font-family="'Lauscher Sans', sans-serif" font-size="${stepHighlight ? 11.5 : 10}" font-weight="700">${stepHighlight ? lblStepCap : lblNear}</text>
      ` : ""}
      ${(isOverview || jumpHighlight) ? `
        <path d="${buildTaperedQuadArcPath(50, 80, 124, 12, 202, 26, jumpHighlight ? 3.5 : 2.8, jumpHighlight ? 1.85 : 1.5)}" fill="var(--sage-strong)"/>
        <circle cx="212" cy="26" r="10.5" fill="var(--sage-strong)"/>
        <text x="212" y="29.5" text-anchor="middle" fill="var(--on-strong-accent)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">2</text>
        <text x="${jumpHighlight ? 136 : 212}" y="${jumpHighlight ? 70 : 51}" text-anchor="middle" fill="var(--sage-strong)" font-family="'Lauscher Sans', sans-serif" font-size="${jumpHighlight ? 11.5 : 10}" font-weight="700">${jumpHighlight ? lblJumpCap : lblFar}</text>
      ` : ""}
    </svg>
  `;
}

function buildTutorialJourneySvg(activeKind = "overview", isMinor = false) {
  const tripHi = activeKind === "trip";
  const tensionHi = activeKind === "tension";
  const fullHi = activeKind === "full";
  const isOverview = !tripHi && !tensionHi && !fullHi;
  const lblHome = escapeHtml(tr("Zuhause", "Home"));
  const lblTrip = escapeHtml(tr("Ausflug", "Outing"));
  const lblTension = escapeHtml(tr("Spannung", "Tension"));
  const lblBack = escapeHtml(tr("Wieder heim", "Back home"));
  const s1 = isMinor ? "i" : "I";
  const s4 = isMinor ? "iv" : "IV";

  return `
    <svg class="ex-lens-svg" viewBox="0 0 268 118" role="img" aria-hidden="true" dir="ltr">
      <!-- Verbindungsbögen je nach aktivem Kontrast -->
      <path d="M56 64 Q76 42 84 44" fill="none" stroke="${(tripHi || fullHi) ? "var(--lilac-strong)" : "var(--border-strong)"}" stroke-width="${(tripHi || fullHi) ? 3 : 2}" stroke-dasharray="${(tripHi || fullHi) ? "none" : "4 3"}" stroke-linecap="round"/>
      ${tensionHi ? `<path d="M54 54 Q108 14 148 34" fill="none" stroke="var(--peach-strong)" stroke-width="3" stroke-linecap="round"/>` : `<path d="M132 42 Q144 38 150 40" fill="none" stroke="${fullHi ? "var(--peach-strong)" : "var(--border-strong)"}" stroke-width="${fullHi ? 3 : 2}" stroke-dasharray="${fullHi ? "none" : "4 3"}" stroke-linecap="round"/>`}
      <path d="M198 46 Q216 52 222 60" fill="none" stroke="${fullHi ? "var(--sage-strong)" : "var(--border-strong)"}" stroke-width="${fullHi ? 3 : 2}" stroke-dasharray="${fullHi ? "none" : "4 3"}" stroke-linecap="round"/>

      <!-- Takt 1: Zuhause (immer Anker!) -->
      <rect x="10" y="54" width="48" height="38" rx="10"
            fill="${(tripHi || tensionHi || fullHi) ? "var(--sage-strong)" : "var(--sage-soft)"}"
            stroke="var(--sage-strong)" stroke-width="2"/>
      <text x="34" y="72" text-anchor="middle" fill="${(tripHi || tensionHi || fullHi) ? "var(--on-strong-accent)" : "var(--sage-strong)"}" font-family="'Lauscher Sans', sans-serif" font-size="13" font-weight="700">${s1}</text>
      <text x="34" y="85" text-anchor="middle" fill="${(tripHi || tensionHi || fullHi) ? "var(--on-strong-accent)" : "var(--raccoon-mid)"}" font-family="'Lauscher Sans', sans-serif" font-size="8.2" font-weight="700">${lblHome}</text>

      <!-- Takt 2: Ausflug (IV / iv) -->
      <rect x="82" y="24" width="50" height="38" rx="10"
            fill="${(tripHi || fullHi) ? "var(--lilac-strong)" : "var(--lilac-soft)"}"
            stroke="var(--lilac-strong)" stroke-width="${(tripHi || fullHi) ? 2.2 : 1.4}" opacity="${tensionHi ? 0.35 : 1}"/>
      <text x="107" y="42" text-anchor="middle" fill="${(tripHi || fullHi) ? "var(--on-strong-accent)" : "var(--lilac-strong)"}" font-family="'Lauscher Sans', sans-serif" font-size="12.5" font-weight="700">${s4}</text>
      <text x="107" y="55" text-anchor="middle" fill="${(tripHi || fullHi) ? "var(--on-strong-accent)" : "var(--lilac-strong)"}" font-family="'Lauscher Sans', sans-serif" font-size="8.2" font-weight="700">${lblTrip}</text>

      <!-- Takt 3: Spannung (V) -->
      <rect x="148" y="22" width="52" height="38" rx="10"
            fill="${(tensionHi || fullHi) ? "var(--peach-strong)" : "var(--peach-soft)"}"
            stroke="var(--peach-strong)" stroke-width="${(tensionHi || fullHi) ? 2.2 : 1.4}" opacity="${tripHi ? 0.35 : 1}"/>
      <text x="174" y="40" text-anchor="middle" fill="${(tensionHi || fullHi) ? "var(--on-strong-accent)" : "var(--peach-strong)"}" font-family="'Lauscher Sans', sans-serif" font-size="13" font-weight="700">V</text>
      <text x="174" y="53" text-anchor="middle" fill="${(tensionHi || fullHi) ? "var(--on-strong-accent)" : "var(--peach-strong)"}" font-family="'Lauscher Sans', sans-serif" font-size="8.2" font-weight="700">${lblTension}</text>

      <!-- Takt 4: Rückkehr nach Zuhause -->
      <rect x="212" y="54" width="48" height="38" rx="10"
            fill="${fullHi ? "var(--sage-strong)" : "var(--sage-soft)"}"
            stroke="var(--sage-strong)" stroke-width="${fullHi ? 2.2 : 1.4}" opacity="${(tripHi || tensionHi) ? 0.35 : 1}"/>
      <text x="236" y="72" text-anchor="middle" fill="${fullHi ? "var(--on-strong-accent)" : "var(--sage-strong)"}" font-family="'Lauscher Sans', sans-serif" font-size="13" font-weight="700">${isOverview ? "?" : s1}</text>
      <text x="236" y="85" text-anchor="middle" fill="${fullHi ? "var(--on-strong-accent)" : "var(--raccoon-mid)"}" font-family="'Lauscher Sans', sans-serif" font-size="7.8" font-weight="700">${lblBack}</text>
    </svg>
  `;
}

function buildTutorialPulseSvg(activeKind = "overview") {
  const steadyHi = activeKind === "steady";
  const doubleHi = activeKind === "double";
  const lblAccent = escapeHtml(tr("Eins (betont)", "Beat 1 (accent)"));
  const lblSteady = escapeHtml(tr("1 Schlag pro Puls", "1 hit per beat"));
  const lblDouble = escapeHtml(tr("2 schnelle Schläge", "2 quick hits"));

  if (steadyHi || doubleHi) {
    const dots = steadyHi
      ? [44, 102, 160, 218].map((cx, i) => `
          <circle cx="${cx}" cy="46" r="${i === 0 ? 12 : 9.5}" fill="var(--sage-strong)"/>
          <text x="${cx}" y="76" text-anchor="middle" fill="var(--raccoon-muted)" font-family="'Lauscher Sans', sans-serif" font-size="10.5" font-weight="700">${i + 1}</text>
        `).join("")
      : [44, 102, 131, 160, 218].map((cx, i) => {
          const isSub = i === 2;
          return `
            <circle cx="${cx}" cy="${isSub ? 46 : 46}" r="${isSub ? 7.5 : (i === 0 ? 12 : 9.5)}" fill="${isSub ? "var(--peach-strong)" : "var(--sage-strong)"}"/>
            ${!isSub ? `<text x="${cx}" y="76" text-anchor="middle" fill="var(--raccoon-muted)" font-family="'Lauscher Sans', sans-serif" font-size="10.5" font-weight="700">${i < 2 ? i + 1 : i}</text>` : `<text x="${cx}" y="27" text-anchor="middle" fill="var(--peach-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">+</text>`}
          `;
        }).join("");
    return `
      <svg class="ex-lens-svg" viewBox="0 0 264 100" role="img" aria-hidden="true" dir="ltr">
        <line x1="26" y1="46" x2="238" y2="46" stroke="var(--border-strong)" stroke-width="2" stroke-dasharray="4 4"/>
        ${dots}
        <text x="132" y="94" text-anchor="middle" fill="${doubleHi ? "var(--peach-strong)" : "var(--sage-strong)"}" font-family="'Lauscher Sans', sans-serif" font-size="10.5" font-weight="700">${doubleHi ? lblDouble : lblSteady}</text>
      </svg>
    `;
  }

  return `
    <svg class="ex-lens-svg" viewBox="0 0 264 100" role="img" aria-hidden="true" dir="ltr">
      <line x1="28" y1="44" x2="236" y2="44" stroke="var(--border-strong)" stroke-width="2.2"/>
      <circle cx="46" cy="44" r="14" fill="var(--peach-strong)"/>
      <text x="46" y="48.5" text-anchor="middle" fill="var(--on-strong-accent)" font-family="'Lauscher Sans', sans-serif" font-size="12" font-weight="700">1</text>
      <circle cx="104" cy="44" r="10.5" fill="var(--sage-soft)" stroke="var(--sage-strong)" stroke-width="2"/>
      <text x="104" y="48" text-anchor="middle" fill="var(--sage-strong)" font-family="'Lauscher Sans', sans-serif" font-size="11" font-weight="700">2</text>
      <circle cx="162" cy="44" r="10.5" fill="var(--sage-soft)" stroke="var(--sage-strong)" stroke-width="2"/>
      <text x="162" y="48" text-anchor="middle" fill="var(--sage-strong)" font-family="'Lauscher Sans', sans-serif" font-size="11" font-weight="700">3</text>
      <circle cx="220" cy="44" r="10.5" fill="var(--sage-soft)" stroke="var(--sage-strong)" stroke-width="2"/>
      <text x="220" y="48" text-anchor="middle" fill="var(--sage-strong)" font-family="'Lauscher Sans', sans-serif" font-size="11" font-weight="700">4</text>
      <text x="46" y="78" text-anchor="middle" fill="var(--peach-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${lblAccent}</text>
    </svg>
  `;
}

function buildTutorialWaveSvg(activeKind = "overview") {
  const cleanHi = activeKind === "clean";
  const detunedHi = activeKind === "detuned";
  const isOverview = !cleanHi && !detunedHi;
  const lblClean = escapeHtml(tr("Sauber · ruhig", "In tune · smooth"));
  const lblWobble = escapeHtml(tr("Verstimmt · Wabern", "Out of tune · beating"));

  const smoothPath = "M18 32 Q42 12 66 32 T114 32 T162 32 T210 32 T246 32";
  const wobblePath = "M18 76 Q30 62 42 76 T66 76 Q78 72 90 76 T114 76 Q126 56 138 76 T162 76 Q174 71 186 76 T210 76 Q222 60 234 76 T246 76";

  if (cleanHi) {
    return `
      <svg class="ex-lens-svg" viewBox="0 0 264 96" role="img" aria-hidden="true" dir="ltr">
        <line x1="16" y1="46" x2="248" y2="46" stroke="var(--border-soft)" stroke-width="1.5"/>
        <path d="M18 46 Q42 22 66 46 T114 46 T162 46 T210 46 T246 46" fill="none" stroke="var(--sage-strong)" stroke-width="3.2" stroke-linecap="round"/>
        <text x="132" y="84" text-anchor="middle" fill="var(--sage-strong)" font-family="'Lauscher Sans', sans-serif" font-size="11" font-weight="700">${lblClean}</text>
      </svg>
    `;
  }
  if (detunedHi) {
    return `
      <svg class="ex-lens-svg" viewBox="0 0 264 96" role="img" aria-hidden="true" dir="ltr">
        <line x1="16" y1="46" x2="248" y2="46" stroke="var(--border-soft)" stroke-width="1.5"/>
        <path d="M18 46 Q30 28 42 46 T66 46 Q78 41 90 46 T114 46 Q126 20 138 46 T162 46 Q174 40 186 46 T210 46 Q222 25 234 46 T246 46" fill="none" stroke="var(--peach-strong)" stroke-width="3.2" stroke-linecap="round"/>
        <text x="132" y="84" text-anchor="middle" fill="var(--peach-strong)" font-family="'Lauscher Sans', sans-serif" font-size="11" font-weight="700">${lblWobble}</text>
      </svg>
    `;
  }

  return `
    <svg class="ex-lens-svg" viewBox="0 0 264 106" role="img" aria-hidden="true" dir="ltr">
      <path d="${smoothPath}" fill="none" stroke="var(--sage-strong)" stroke-width="2.8" stroke-linecap="round"/>
      <text x="132" y="51" text-anchor="middle" fill="var(--sage-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${lblClean}</text>
      <path d="${wobblePath}" fill="none" stroke="var(--peach-strong)" stroke-width="2.8" stroke-linecap="round"/>
      <text x="132" y="99" text-anchor="middle" fill="var(--peach-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${lblWobble}</text>
    </svg>
  `;
}

// ---------- KURATIERTE PARADEBEISPIELE FÜR STUFE 2 (HAND-IN-HAND) ----------

function buildCuratedIntervalDemoExercise(baseEx) {
  const intervalMode = baseEx?.type && baseEx.type.startsWith("interval-")
    ? baseEx.type
    : "interval-melodic";
  const pool = Array.isArray(baseEx?.choices) && baseEx.choices.length
    ? [...baseEx.choices]
    : getIntervalPoolForLevel(parseInt(state?.settings?.intervalDifficulty, 10) || 1);

  // Klares Paradebeispiel wählen, das sicher in den aktuellen Antwort-Kacheln vorkommt
  const preferredOrder = ["P5", "P8", "P4", "M3", "m3", "M2", "M6"];
  const chosenKey = preferredOrder.find(k => pool.includes(k)) || pool[pool.length - 1] || "P5";
  const targetDef = getLocalizedIntervalDef(chosenKey);

  const isMelodicUp = intervalMode === "interval-melodic";
  const isMelodicDown = intervalMode === "interval-melodic-down";
  const isMelodic = isMelodicUp || isMelodicDown;
  const isDrone = intervalMode === "interval-drone";

  const effectiveRootMidi = isMelodicDown ? 67 : 60; // G4 abwärts oder C4 aufwärts/harmonisch/Grundton
  const directionSign = isMelodicDown ? -1 : 1;
  const targetMidi = effectiveRootMidi + directionSign * targetDef.semitones;

  const refNoteName = midiToNote(effectiveRootMidi);
  const targetNoteName = midiToNote(targetMidi);
  const padNotes = [midiToNote(effectiveRootMidi - 12), refNoteName];

  const refPreferFlat = false;
  const targetPreferFlat = isMelodicDown
    ? DOWNWARD_FLAT_INTERVAL_KEYS.has(chosenKey)
    : MINOR_INTERVAL_KEYS.has(chosenKey);
  const refDisplayNote = midiToGermanNote(effectiveRootMidi, refPreferFlat);
  const targetDisplayNote = midiToGermanNote(targetMidi, targetPreferFlat);

  let bars = [];
  let targetIdx = 0;
  if (isMelodic) {
    bars = [
      {
        symbol: refDisplayNote,
        label: isMelodicDown ? tr("Ausgangston (Hoch)", "Root Note (High)") : tr("Ausgangston (Ton 1)", "Root Note (Note 1)"),
        short: tr("Ausgangston", "Root Note"),
        notes: [refNoteName],
        bass: null
      },
      {
        symbol: targetDisplayNote,
        label: targetDef.label,
        short: targetDef.short,
        notes: [targetNoteName],
        bass: null,
        key: chosenKey
      }
    ];
    targetIdx = 1;
  } else if (isDrone) {
    bars = [
      {
        symbol: refDisplayNote,
        label: tr("Grundton (Streicher-Fläche)", "Root (Strings Pad)"),
        short: tr("Streicher-Fläche", "Strings Pad"),
        notes: padNotes,
        bass: null
      },
      {
        symbol: targetDisplayNote,
        label: targetDef.label,
        short: targetDef.short,
        notes: [targetNoteName],
        bass: null,
        key: chosenKey
      }
    ];
    targetIdx = 1;
  } else {
    bars = [
      {
        symbol: `${refDisplayNote} + ${targetDisplayNote}`,
        label: targetDef.label,
        short: targetDef.short,
        notes: [refNoteName, targetNoteName],
        bass: null,
        key: chosenKey
      }
    ];
    targetIdx = 0;
  }

  return {
    type: intervalMode,
    isTutorialDemo: true,
    effectiveRootMidi,
    targetMidi,
    refPreferFlat,
    targetPreferFlat,
    isMelodic,
    isMelodicDown,
    playHarmonicAfter: Boolean(isMelodic && baseEx?.playHarmonicAfter),
    isDrone,
    padNotes,
    keyName: `${tr("Ausgangston", "Root")} ${refDisplayNote.replace(/[0-9]/g, "")}`,
    targetIndex: targetIdx,
    targetItem: {
      ...targetDef,
      key: chosenKey,
      rootMidi: effectiveRootMidi,
      directionSign,
      refNote: refNoteName,
      targetNote: targetNoteName,
      padNotes,
      displayMain: bars[targetIdx].symbol,
      notes: [refNoteName, targetNoteName]
    },
    bars,
    choices: pool,
    reviewScope: intervalMode,
    reviewKey: chosenKey
  };
}

function buildCuratedCadenceDemoExercise(baseEx) {
  const isMinor = baseEx?.tonality === "minor" || state?.settings?.mode === "cadence-minor";
  const pool = Array.isArray(baseEx?.choices) && baseEx.choices.length
    ? [...baseEx.choices]
    : getCadencePoolForLevel(state?.settings?.difficulty || 1, isMinor);

  const tonic = isMinor ? "i" : "I";
  const sub = isMinor ? "iv" : "IV";
  const dom = pool.includes("V") ? "V" : (pool.includes("V7") ? "V7" : (pool[pool.length - 1] || "V"));
  const rootMidi = 60; // C-Dur / c-Moll: warm & eindeutig
  const raw = [tonic, sub, tonic, dom];
  const bars = raw.map(degKey => {
    const def = getLocalizedDegreeDef(degKey);
    const n = buildChordNotes(rootMidi, def);
    return {
      key: degKey,
      symbol: def.roman,
      label: def.label,
      short: def.short,
      notes: n.chordNotes,
      bass: n.bassNote
    };
  });

  return {
    type: "cadence",
    isTutorialDemo: true,
    tonality: isMinor ? "minor" : "major",
    keyName: getKeyDisplayName("C", isMinor ? "minor" : "major"),
    targetIndex: 3,
    targetItem: bars[3],
    bars,
    choices: pool,
    reviewScope: isMinor ? "cadence-minor" : "cadence",
    reviewKey: dom
  };
}

function buildCuratedRhythmTapDemoExercise(baseEx) {
  const lvl = baseEx?.level || state?.settings?.rhythmTapDifficulty || 1;
  const meterKey = baseEx?.meterKey === "3/4" ? "3/4" : "4/4";
  const beatsPerBar = meterKey === "3/4" ? 3 : 4;
  const pickedKeys = beatsPerBar === 3
    ? ["quarter", "eighth2", "quarter"]
    : ["quarter", "eighth2", "quarter", "quarter"];

  const tapSlots = pickedKeys.map((cellKey, idx) => ({
    index: idx,
    cellKey,
    cell: getLocalizedRhythmCell(cellKey)
  }));

  return {
    type: "rhythm-tap",
    isTutorialDemo: true,
    level: lvl,
    readMode: Boolean(baseEx?.readMode ?? state?.settings?.rhythmTapReadMode),
    levelLabel: getLocalizedRhythmTapLevel(lvl).label,
    meterKey,
    beatsPerBar,
    toleranceMs: baseEx?.toleranceMs || 150,
    blind: false,
    tapSlots,
    tapEvaluated: false,
    lastEvaluation: null,
    targetIndex: 0,
    targetItem: tapSlots[0].cell,
    bars: tapSlots.map((s, i) => ({ symbol: String(i + 1), short: s.cell.short, label: s.cell.label })),
    choices: []
  };
}

function buildCuratedIntonationDemoExercise(baseEx) {
  const lvl = clampIntonationLevel(baseEx?.level || state?.settings?.intonationDifficulty || 1);
  const rootMidi = 48; // C3 Bordun
  const intervalKey = lvl >= 2 ? "P5" : "P8";
  const cents = -32; // deutlich zu tief, damit das „Wabern“ sofort hörbar ist
  const freqs = buildIntonationFrequencies(rootMidi, "drone", "major", intervalKey, cents);
  const ex = {
    type: "intonation",
    isTutorialDemo: true,
    level: lvl,
    refKind: "drone",
    tonality: "major",
    rootPc: 0,
    rootMidi,
    intervalKey,
    cents,
    compareMagnitude: 32,
    refFreqs: freqs.refFreqs,
    targetHz: freqs.targetHz,
    inTuneHz: freqs.inTuneHz,
    targetIndex: 1,
    choices: INTONATION_CHOICES,
    reviewScope: "intonation",
    reviewKey: "flat",
    targetItem: { ...getIntonationChoiceItem("flat") },
    bars: [{ key: "ref" }, { key: "flat" }]
  };
  refreshIntonationExerciseLabels(ex);
  return ex;
}

// ---------- HILFSFUNKTIONEN FÜR STÜTZRÄDER-TIPPS & AHA-BRÜCKEN ----------

function getIntervalScaffoldTip(ex) {
  const semis = Number(ex?.targetItem?.semitones);
  if (!Number.isFinite(semis)) {
    return tr("Summe leise vom ersten zum zweiten Ton – nah oder weit?", "Hum softly from note 1 to note 2 — close or wide?");
  }
  if (semis === 0) return tr("Tipp: Beide Töne sind genau gleich hoch!", "Tip: Both notes are the exact same pitch!");
  if (semis <= 2) return tr("Tipp: Ganz nah beieinander – wie ein kleiner Schritt auf der Treppe.", "Tip: Very close together — like one small step on the stairs.");
  if (semis <= 4) return tr("Tipp: Ein kleiner, warmer Sprung (Terz-Bereich).", "Tip: A small, warm skip (third range).");
  if (semis <= 7) return tr("Tipp: Ein deutlicher, offener Sprung (Quarte bis Quinte).", "Tip: A clear, open leap (fourth to fifth).");
  if (semis <= 11) return tr("Tipp: Ein weiter Sprung – fast eine ganze Oktave!", "Tip: A wide leap — almost a full octave!");
  return tr("Tipp: Sehr weiter Sprung – derselbe Ton eine Etage höher (oder tiefer).", "Tip: Very wide leap — the same note one floor higher (or lower).");
}

function getIntervalScaffoldAha(ex) {
  const key = ex?.targetItem?.key;
  const lbl = ex?.targetItem?.label || "";
  if (key === "P5") return tr("Reine Quinte: weit & offen – wie der Anfang von Star Wars.", "Perfect fifth: wide & open — like the opening of Star Wars.");
  if (key === "P8") return tr("Oktave: derselbe Ton eine Etage höher – ganz klar & stabil.", "Octave: the same note one floor higher — super clear & steady.");
  if (key === "M2" || key === "m2") return tf("{lbl}: ganz nah wie ein einzelner Schritt.", "{lbl}: very close, like a single step.", { lbl });
  return tf("Gut gehört! Merke dir genau dieses Abstandsgefühl für {lbl}.", "Nice ear! Remember that exact distance feel for {lbl}.", { lbl });
}

function getCadenceScaffoldTip(ex) {
  const key = ex?.targetItem?.key || "";
  if (key === "I" || key === "i") return tr("Tipp: Klingt entspannt und angekommen – genau wie „Zuhause“.", "Tip: Sounds relaxed and settled — right back “home”.");
  if (key === "V" || key === "V7" || key === "v") return tr("Tipp: Klingt gespannt und zieht spürbar zurück zu Takt 1.", "Tip: Sounds tense and pulls noticeably back to bar 1.");
  if (key === "IV" || key === "iv") return tr("Tipp: Klingt weit und offen – wie ein kurzer Ausflug weg von Zuhause.", "Tip: Sounds wide and open — like a short outing away from home.");
  if (key === "vi" || key === "VI") return tr("Tipp: Klingt weich und etwas nachdenklich im Vergleich zu Takt 1.", "Tip: Sounds soft and a bit reflective compared to bar 1.");
  return tr("Tipp: Vergleiche die Stimmung des ?-Takts mit Takt 1 (Zuhause).", "Tip: Compare the mood of the ? bar with bar 1 (home).");
}

function getCadenceScaffoldAha(ex) {
  const key = ex?.targetItem?.key || "";
  if (key === "V" || key === "V7") return tr("Dominante: erzeugt Spannung, die zurück zur Tonika will.", "Dominant: builds tension that wants to resolve back to the tonic.");
  if (key === "I" || key === "i") return tr("Tonika: hier fühlt sich die Kadenz komplett zuhause an.", "Tonic: here the cadence feels completely at home.");
  if (key === "IV" || key === "iv") return tr("Subdominante: öffnet die Harmonie, ohne stark zu drängen.", "Subdominant: opens up the harmony without pushing hard.");
  return tf("Stark! Achte beim nächsten Mal wieder auf den Kontrast zu Takt 1.", "Great! Next time, listen again for the contrast with bar 1.", { key });
}

function getIntonationScaffoldTip(ex) {
  const key = ex?.targetItem?.key;
  if (key === "in") return tr("Tipp: Hör genau hin – kein Wabern, der Ton verschmilzt ruhig.", "Tip: Listen closely — no beating, the note blends smoothly.");
  if (key === "flat") return tr("Tipp: Erst „Sauber“ hören, dann die Aufgabe – der Ton hängt leicht darunter.", "Tip: Listen to “In tune” first, then the task — the note sits slightly below.");
  return tr("Tipp: Erst „Sauber“ hören, dann die Aufgabe – der Ton zieht leicht nach oben.", "Tip: Listen to “In tune” first, then the task — the note pulls slightly above.");
}

function getIntonationScaffoldAha(ex) {
  const key = ex?.targetItem?.key;
  if (key === "in") return tr("Ganz ruhig ohne Wabern – genau so klingt reine Stimmung!", "Completely smooth with no beating — that is pure intonation!");
  if (key === "flat") return tr("Zu tief erkannt! Das leichte Wabern verrät die Verstimmung sofort.", "Spotted too low! The gentle beating reveals the detuning right away.");
  return tr("Zu hoch erkannt! Sobald es ruhig wird, passt die Stimmung.", "Spotted too high! As soon as it settles smoothly, it is in tune.");
}

// ---------- DEKLARATIVE REZEPT-REGISTRY (WELLE 1) ----------

const TUTORIAL_RECIPES = {
  interval: {
    groupId: "interval",
    title: () => tr("Intervalle verstehen", "Understanding Intervals"),
    lens: {
      ideaTitle: (ex) => {
        const v = getIntervalDemoVariant(ex);
        if (v === "down") return tr("Intervalle abwärts", "Descending intervals");
        if (v === "harmonic") return tr("Intervalle gleichzeitig", "Harmonic intervals");
        if (v === "drone") return tr("Intervalle über Grundton", "Intervals over a root pad");
        return tr("Was ist ein Intervall?", "What is an interval?");
      },
      ideaText: (ex) => {
        const v = getIntervalDemoVariant(ex);
        if (v === "down") {
          return tr(
            "Der erste Ton startet oben – danach fällt der zweite Ton abwärts: nur eine kleine Stufe oder ein tiefer Sprung nach unten.",
            "The first note starts high — then the second drops down: just one small step or a deep leap downward."
          );
        }
        if (v === "harmonic") {
          return tr(
            "Beide Töne erklingen genau gleichzeitig. Liegen sie eng aufeinander, entsteht Reibung – liegen sie weit auseinander, klingt es offen.",
            "Both notes sound at the exact same time. Close together creates tension — wide apart sounds open and clear."
          );
        }
        if (v === "drone") {
          return tr(
            "Unten liegt ein ruhiger Grundton als Klangteppich. Darüber erklingt der Zielton – nah über der Fläche oder weit darüber.",
            "A steady root pad holds underneath. The target note floats above it — close to the pad or high above it."
          );
        }
        return tr(
          "Ein Intervall ist einfach der Abstand zwischen zwei Tönen – wie ein kleiner Schritt oder ein großer Sprung nach oben.",
          "An interval is simply the distance between two notes — like a small step or a big leap upward."
        );
      },
      ideaMascotNote: () => tr(
        "Du musst keine Noten kennen – dein Ohr spürt den Abstand schon von allein!",
        "You don’t need to read music — your ear already feels the distance!"
      ),
      ideaSvg: (ex) => buildTutorialStairSvg("overview", getIntervalDemoVariant(ex)),
      contrastTitle: (ex) => {
        const v = getIntervalDemoVariant(ex);
        if (v === "harmonic") return tr("Eng vs. offen vergleichen!", "Compare tight vs. open!");
        if (v === "down") return tr("Kurz vs. tief abwärts hören!", "Hear short vs. deep drop!");
        return tr("Tippe beide an & vergleiche!", "Tap both & compare!");
      },
      contrastHint: () => tr(
        "Tippe abwechselnd hin und her – so merkt sich dein Ohr den Unterschied sofort.",
        "Tap back and forth — that’s the fastest way for your ear to feel the difference."
      ),
      contrastDoneHint: (ex) => {
        const v = getIntervalDemoVariant(ex);
        if (v === "harmonic") {
          return tr(
            "Super! Hörst du die enge Reibung gegen den weiten, ruhigen Klang?",
            "Great! Hear the tight friction versus the wide, calm blend?"
          );
        }
        if (v === "down") {
          return tr(
            "Super! Spürst du, wie viel tiefer der zweite Ton beim Sprung fällt?",
            "Great! Feel how much deeper the second note drops on the big leap?"
          );
        }
        return tr(
          "Super! Spürst du, wie viel weiter der Sprung im Vergleich zum Schritt ist?",
          "Great! Can you feel how much wider the leap is compared to the step?"
        );
      },
      contrastSvg: (activeId, ex) => buildTutorialStairSvg(activeId || "overview", getIntervalDemoVariant(ex)),
      contrastOptions: (ex) => {
        const v = getIntervalDemoVariant(ex);
        const isDown = v === "down";
        const isHarm = v === "harmonic";
        const isDrone = v === "drone";
        return [
          {
            id: "step",
            tone: "peach",
            title: isHarm
              ? tr("Eng · Reibung", "Tight · friction")
              : (isDown ? tr("Kurz runter", "Short drop") : tr("Kleiner Schritt", "Small step")),
            sub: tr("Gr. Sekunde", "Major 2nd"),
            play: () => {
              if (!audioEngine?.isInitialized) return;
              if (isHarm) {
                audioEngine.playStep(["C4", "D4"], 1.15, null, "interval-harmonic");
              } else if (isDrone && typeof audioEngine.playDroneIntervalCue === "function") {
                audioEngine.playDroneIntervalCue(["C3", "C4"], ["D4"], { delayMs: 320, padDurSec: 1.5, pianoDurSec: 1.05 });
              } else {
                const n1 = isDown ? "G4" : "C4";
                const n2 = isDown ? "F4" : "D4";
                audioEngine.playStep([n1], 0.55, null, "interval");
                scheduleTutorialTimer(() => audioEngine.playStep([n2], 0.85, null, "interval"), 480);
              }
            }
          },
          {
            id: "jump",
            tone: "sage",
            title: isHarm
              ? tr("Weit · Offen", "Wide · open")
              : (isDown ? tr("Tief runter", "Deep drop") : tr("Großer Sprung", "Big leap")),
            sub: tr("Reine Quinte", "Perfect 5th"),
            play: () => {
              if (!audioEngine?.isInitialized) return;
              if (isHarm) {
                audioEngine.playStep(["C4", "G4"], 1.2, null, "interval-harmonic");
              } else if (isDrone && typeof audioEngine.playDroneIntervalCue === "function") {
                audioEngine.playDroneIntervalCue(["C3", "C4"], ["G4"], { delayMs: 320, padDurSec: 1.5, pianoDurSec: 1.05 });
              } else {
                const n1 = isDown ? "G4" : "C4";
                const n2 = isDown ? "C4" : "G4";
                audioEngine.playStep([n1], 0.55, null, "interval");
                scheduleTutorialTimer(() => audioEngine.playStep([n2], 0.9, null, "interval"), 480);
              }
            }
          }
        ];
      },
      trickTitle: () => tr("Dein Hör-Trick", "Your listening trick"),
      tricks: (ex) => {
        const v = getIntervalDemoVariant(ex);
        if (v === "harmonic") {
          return [
            tr("Zuerst den Klang spüren: Reibt es sich eng oder klingt es weit & offen?", "Feel the blend first: tight friction or wide and open?"),
            tr("Im Kopf trennen: Summe erst den tiefen, dann den hohen Ton kurz nach.", "Split in your head: hum the lower note, then the higher note.")
          ];
        }
        if (v === "down") {
          return [
            tr("Nach unten summen: Summe leise vom hohen Startton abwärts zum Zielton.", "Hum downward: softly hum from the high start down to the target."),
            tr("Lied-Anfang abwärts: Quinte abwärts klingt wie der Beginn der Flintstones.", "Downward song anchor: a falling fifth sounds like the Flintstones theme.")
          ];
        }
        if (v === "drone") {
          return [
            tr("Auf der Fläche ruhen: Lass den Grundton unten liegen und spüre die Höhe darüber.", "Rest on the pad: keep the root below and feel the height above it."),
            tr("Kurz verbinden: Summe gedanklich von der Fläche hoch zum Zielton.", "Bridge the gap: mentally hum up from the pad to the target note.")
          ];
        }
        return [
          tr("Kurz mitsummen: Summe leise vom ersten zum zweiten Ton nach oben.", "Hum along: softly hum upward from the first note to the second."),
          tr("Lied-Anfang merken: Quinte aufwärts klingt z. B. wie Star Wars.", "Song anchor: an upward fifth sounds like the opening of Star Wars.")
        ];
      },
      startCta: () => tr("▶ 1× gemeinsam üben", "▶ Practice 1× together")
    },
    buildCuratedExample: buildCuratedIntervalDemoExercise,
    guided: {
      mode: "tiles",
      listenTitle: () => tr("Erst gemeinsam hören", "Listen together first"),
      listenText: (ex) => {
        const v = getIntervalDemoVariant(ex);
        if (v === "harmonic") return tr("Hör den Zusammenklang – eng mit Reibung oder weit und offen?", "Listen to the blend — tight with friction or wide and open?");
        if (v === "down") return tr("Hör die zwei Töne abwärts – kurzer Schritt oder tiefer Sprung?", "Listen to the two notes descending — short step or deep leap?");
        if (v === "drone") return tr("Hör den Zielton über der Fläche – nah oder weit darüber?", "Listen to the target note over the pad — close or high above?");
        return tr("Hör die zwei Töne aufwärts – kleiner Schritt oder großer Sprung?", "Listen to the two notes ascending — small step or big leap?");
      },
      actTitle: () => tr("Jetzt du – tippe die Lösung!", "Your turn — tap the answer!"),
      actText: (lbl) => tf(
        "Das war {lbl}! Tippe unten selbst auf die grün leuchtende Kachel.",
        "That was {lbl}! Tap the glowing green tile below yourself.",
        { lbl }
      ),
      doneTitle: (lbl) => tf("{lbl} erkannt ✓", "Spotted {lbl} ✓", { lbl }),
      doneText: () => tr(
        "Klasse! Die ersten 2 Aufgaben starten gleich mit kleinen Stützrädern.",
        "Great! Your first 2 tasks start with gentle training wheels."
      ),
      playConfirmation: (ex) => {
        if (!ex || !audioEngine?.isInitialized) return;
        if (ex.type === "interval-harmonic" && ex.targetItem?.notes) {
          audioEngine.playStep(ex.targetItem.notes, 1.15, null, "interval-harmonic");
        } else if (ex.type === "interval-drone" && ex.padNotes && ex.targetItem?.targetNote) {
          audioEngine.playDroneIntervalCue(ex.padNotes, [ex.targetItem.targetNote], { delayMs: 260, padDurSec: 1.25, pianoDurSec: 0.95 });
        } else if (Array.isArray(ex.bars) && ex.bars.length >= 2) {
          audioEngine.playStep(ex.bars[0].notes, 0.5, null, "interval");
          scheduleTutorialTimer(() => audioEngine.playStep(ex.bars[1].notes, 0.85, null, "interval"), 460);
          if (ex.playHarmonicAfter && ex.bars[0]?.notes?.[0] && ex.bars[1]?.notes?.[0]) {
            const comboNotes = [ex.bars[0].notes[0], ex.bars[1].notes[0]];
            scheduleTutorialTimer(() => audioEngine.playStep(comboNotes, 1.05, null, "interval-harmonic"), 1180);
          }
        }
      }
    },
    scaffold: {
      anchorText: (ex) => {
        const v = getIntervalDemoVariant(ex);
        if (v === "harmonic") return tr("Klingt der Zusammenklang eng (Reibung) oder weit & offen?", "Does the blend sound tight (friction) or wide & open?");
        if (v === "down") return tr("Fällt der zweite Ton nur kurz oder tief abwärts?", "Does the second note drop just a little or deeply down?");
        if (v === "drone") return tr("Schwebt der Ton nah über der Fläche oder weit oben?", "Does the note float close to the pad or high above?");
        return tr("Steigt der zweite Ton nur kurz oder weit nach oben?", "Does the second note step up slightly or leap high?");
      },
      tipText: (ex) => getIntervalScaffoldTip(ex),
      ahaText: (ex) => getIntervalScaffoldAha(ex)
    }
  },

  cadence: {
    groupId: "cadence",
    title: () => tr("Kadenzen verstehen", "Understanding Cadences"),
    lens: {
      ideaTitle: () => tr("Was ist eine Kadenz?", "What is a cadence?"),
      ideaText: () => tr(
        "Eine Kadenz ist eine musikalische Reise durch 4 Akkorde: Sie startet „Zuhause“ (Takt 1), zieht los, baut Spannung auf und kehrt wieder heim.",
        "A cadence is a musical journey through 4 chords: it starts “home” (bar 1), heads out, builds tension, and returns home."
      ),
      ideaMascotNote: () => tr(
        "Ein einzelner Akkord allein verrät noch nichts – erst der Vergleich zu Takt 1 macht jede Stufe hörbar!",
        "A single chord alone tells you nothing — only comparing it to bar 1 makes each degree come alive!"
      ),
      ideaSvg: (ex) => buildTutorialJourneySvg("overview", ex?.tonality === "minor"),
      contrastTitle: () => tr("Erlebe die Rollen im Zusammenhang!", "Hear each role in context!"),
      contrastHint: () => tr(
        "Jedes Beispiel startet bei „Zuhause“ – hör den Unterschied zwischen Ausflug, Spannung und ganzer Reise!",
        "Every example starts at “home” — hear the difference between outing, tension, and the full journey!"
      ),
      contrastDoneHint: () => tr(
        "Genau das macht eine Kadenz aus: Jede Stufe hat ihre eigene Wirkung im Vergleich zu Zuhause!",
        "That’s what makes a cadence: every degree has its own pull relative to home!"
      ),
      contrastSvg: (activeId, ex) => buildTutorialJourneySvg(activeId || "overview", ex?.tonality === "minor"),
      contrastOptions: (ex) => {
        const isMinor = ex?.tonality === "minor";
        const s1 = isMinor ? "i" : "I";
        const s4 = isMinor ? "iv" : "IV";
        const homeChord = buildChordNotes(60, getLocalizedDegreeDef(s1));
        const subChord = buildChordNotes(60, getLocalizedDegreeDef(s4));
        const domChord = buildChordNotes(60, getLocalizedDegreeDef("V"));
        return [
          {
            id: "trip",
            tone: "lilac",
            title: isMinor ? tr("Ausflug (i → iv)", "Outing (i → iv)") : tr("Ausflug (I → IV)", "Outing (I → IV)"),
            sub: tr("öffnet sich ruhig", "opens up gently"),
            play: () => {
              if (!audioEngine?.isInitialized) return;
              audioEngine.playStep(homeChord.chordNotes, 0.72, homeChord.bassNote, "cadence");
              scheduleTutorialTimer(() => {
                audioEngine.playStep(subChord.chordNotes, 1.05, subChord.bassNote, "cadence");
              }, 680);
            }
          },
          {
            id: "tension",
            tone: "peach",
            title: isMinor ? tr("Spannung (i → V)", "Tension (i → V)") : tr("Spannung (I → V)", "Tension (I → V)"),
            sub: tr("hängt in der Luft", "hangs in the air"),
            play: () => {
              if (!audioEngine?.isInitialized) return;
              audioEngine.playStep(homeChord.chordNotes, 0.72, homeChord.bassNote, "cadence");
              scheduleTutorialTimer(() => {
                audioEngine.playStep(domChord.chordNotes, 1.1, domChord.bassNote, "cadence");
              }, 680);
            }
          },
          {
            id: "full",
            tone: "sage",
            title: isMinor ? tr("Ganze Kadenz (i → iv → V → i)", "Full cadence (i → iv → V → i)") : tr("Ganze Kadenz (I → IV → V → I)", "Full cadence (I → IV → V → I)"),
            sub: tr("Ausflug → Spannung → wieder Zuhause!", "Outing → tension → back home!"),
            play: () => {
              if (!audioEngine?.isInitialized) return;
              const seq = [homeChord, subChord, domChord, homeChord];
              seq.forEach((ch, idx) => {
                scheduleTutorialTimer(() => {
                  audioEngine.playStep(ch.chordNotes, idx === 3 ? 1.15 : 0.68, ch.bassNote, "cadence");
                }, idx * 660);
              });
            }
          }
        ];
      },
      trickTitle: () => tr("Dein Hör-Trick", "Your listening trick"),
      tricks: () => [
        tr("Takt 1 einprägen: Das ist dein „Zuhause“-Anker.", "Lock in bar 1: that is your “home” anchor."),
        tr("Beim ?-Takt fragen: Klingt er entspannt (I), offen (IV) oder drängt er heim (V)?", "At the ? bar ask: settled (I), open (IV), or pulling home (V)?")
      ],
      startCta: () => tr("▶ 1× gemeinsam üben", "▶ Practice 1× together")
    },
    buildCuratedExample: buildCuratedCadenceDemoExercise,
    guided: {
      mode: "tiles",
      listenTitle: () => tr("Erst gemeinsam hören", "Listen together first"),
      listenText: () => tr(
        "Hör die 4 Takte an – achte besonders auf Takt 4: ruhig oder gespannt?",
        "Listen to the 4 bars — focus on bar 4: calm or tense?"
      ),
      actTitle: () => tr("Jetzt du – tippe die Lösung!", "Your turn — tap the answer!"),
      actText: (lbl) => tf(
        "Takt 4 zieht zurück nach Hause: Das ist {lbl}. Tippe die Kachel unten selbst an!",
        "Bar 4 pulls back home: that is {lbl}. Tap the glowing tile below yourself!",
        { lbl }
      ),
      doneTitle: (lbl) => tf("{lbl} erkannt ✓", "Spotted {lbl} ✓", { lbl }),
      doneText: () => tr(
        "Hörst du die Auflösung zurück nach Zuhause? Jetzt starten 2 Aufgaben mit Stützrädern.",
        "Hear the resolution back home? Now 2 tasks start with gentle training wheels."
      ),
      playConfirmation: (ex) => {
        if (!ex || !audioEngine?.isInitialized) return;
        const target = ex.targetItem;
        const tonicBar = ex.bars?.[0];
        if (target?.notes) {
          audioEngine.playStep(target.notes, 0.72, target.bass, "cadence");
          if (tonicBar?.notes && target.key !== tonicBar.key) {
            scheduleTutorialTimer(() => {
              audioEngine.playStep(tonicBar.notes, 1.05, tonicBar.bass, "cadence");
            }, 640);
          }
        }
      }
    },
    scaffold: {
      anchorText: () => tr("Vergleiche den ?-Takt mit „Zuhause“ (Takt 1).", "Compare the ? bar with “home” (bar 1)."),
      tipText: (ex) => getCadenceScaffoldTip(ex),
      ahaText: (ex) => getCadenceScaffoldAha(ex)
    }
  },

  "rhythm-tap": {
    groupId: "rhythm-tap",
    title: () => tr("Rhythmus klopfen verstehen", "Understanding Rhythm Tap"),
    lens: {
      ideaTitle: () => tr("Puls & Muster spüren", "Feel the pulse & pattern"),
      ideaText: () => tr(
        "Erst zählt das Metronom einen ruhigen Takt vor (1–2–3–4). Danach klopfst du das kurze Muster im gleichen Puls nach.",
        "First the metronome counts in one steady bar (1–2–3–4). Then you tap the short pattern on the same pulse."
      ),
      ideaMascotNote: () => tr(
        "Die „1“ ist immer etwas lauter – sie hilft dir, im Takt zu bleiben!",
        "Beat “1” is always a bit louder — it helps you stay in time!"
      ),
      ideaSvg: () => buildTutorialPulseSvg("overview"),
      contrastTitle: () => tr("Ruhig vs. doppelt hören", "Hear steady vs. double"),
      contrastHint: () => tr(
        "Hör dir beide Bausteine im Vergleich an – so erkennst du schnelle Schläge sofort.",
        "Compare both building blocks — you’ll spot quick double hits right away."
      ),
      contrastDoneHint: () => tr(
        "Prima! Gleich zeigen wir dir den kompletten Ablauf in entspannter Zeitlupe.",
        "Nice! Next we’ll show the whole flow in relaxed slow motion."
      ),
      contrastSvg: (activeId) => buildTutorialPulseSvg(activeId || "overview"),
      contrastOptions: () => {
        const beatMs = 560;
        return [
          {
            id: "steady",
            tone: "sage",
            title: tr("Ruhige Schritte", "Steady steps"),
            sub: tr("1 Schlag pro Puls", "1 hit per beat"),
            play: () => {
              if (!audioEngine?.isInitialized) return;
              const evs = [0, 1, 2, 3].map(b => [Math.round(b * beatMs), "clave", b === 0 ? 0.96 : 0.84]);
              audioEngine.playRhythmSequence(evs, audioEngine.getAudioTime() + 0.04);
            }
          },
          {
            id: "double",
            tone: "peach",
            title: tr("Doppelter Schritt", "Double step"),
            sub: tr("2 schnelle auf Schlag 2", "2 quick hits on beat 2"),
            play: () => {
              if (!audioEngine?.isInitialized) return;
              const evs = [
                [0, "clave", 0.96],
                [Math.round(1 * beatMs), "clave", 0.9],
                [Math.round(1.5 * beatMs), "clave", 0.9],
                [Math.round(2 * beatMs), "clave", 0.84],
                [Math.round(3 * beatMs), "clave", 0.84]
              ];
              audioEngine.playRhythmSequence(evs, audioEngine.getAudioTime() + 0.04);
            }
          }
        ];
      },
      trickTitle: () => tr("Dein Rhythmus-Trick", "Your rhythm trick"),
      tricks: () => [
        tr("Leise mitzählen: 1 – 2 – 3 – 4 gibt dir den festen Rahmen.", "Count softly: 1 – 2 – 3 – 4 gives you a steady frame."),
        tr("Erst in Zeitlupe schauen & direkt fehlerfrei auf dem Pad mitklopfen!", "Watch in slow motion first & tap along on the pad with no penalties!")
      ],
      startCta: () => tr("▶ Klang-Lupe starten", "▶ Start Rhythm Loupe")
    },
    buildCuratedExample: buildCuratedRhythmTapDemoExercise,
    guided: {
      mode: "rhythm-lupe",
      slowBpm: 68,
      title: () => tr("Klang-Lupe · 2-Takt-Ablauf", "Rhythm Loupe · 2-Bar Flow"),
      idleText: () => tr(
        "Starte die Zeitlupe – schau auf den Balken und klopfe in Takt 2 einfach fehlerfrei mit!",
        "Start slow motion — follow the playhead and tap along freely in bar 2!"
      ),
      countInText: () => tr("Takt 1: Nur Puls spüren (1 – 2 – 3 – 4)…", "Bar 1: Just feel the pulse (1 – 2 – 3 – 4)…"),
      tapText: () => tr("Takt 2: Klopfe bei jedem grünen Punkt mit!", "Bar 2: Tap along on every green dot!"),
      doneText: () => tr(
        "Super! Genau so folgen Einzähler und Klopf-Takt aufeinander.",
        "Awesome! That’s exactly how count-in and tapping bar follow each other."
      )
    },
    scaffold: {
      anchorText: (ex) => ex?.readMode
        ? tr("Takt 1: Einzähler → Takt 2: direkt vom Blatt klopfen.", "Bar 1: Count-in → Bar 2: tap straight from the staff.")
        : tr("Erst Einzähler → dann Muster hören → dann klopfst du!", "Count-in first → hear pattern → then your turn!"),
      tipText: () => tr("Tipp: Wippe im Puls leicht mit dem Fuß mit – die 1 ist betont.", "Tip: Gently tap your foot with the pulse — beat 1 is accented."),
      ahaText: () => tr("Toll im Takt geblieben! Dein Puls-Gefühl sitzt.", "Great timing! Your sense of pulse is locking in.")
    }
  },

  intonation: {
    groupId: "intonation",
    title: () => tr("Intonation verstehen", "Understanding Intonation"),
    lens: {
      ideaTitle: () => tr("Sauber oder „Wabern“?", "Smooth or “wobbling”?"),
      ideaText: () => tr(
        "Wenn zwei Töne perfekt zusammenpassen, klingt es ruhig und glatt. Ist ein Ton verstimmt, hörst du ein leichtes „Wabern“ (Schwebung).",
        "When two notes fit perfectly, the sound feels calm and smooth. If one is out of tune, you hear a gentle “wobble” (beating)."
      ),
      ideaMascotNote: () => tr(
        "Verlass dich auf dieses ruhige oder unruhige Gefühl – man hört es sofort!",
        "Trust that calm vs. restless feeling — you can hear it right away!"
      ),
      ideaSvg: () => buildTutorialWaveSvg("overview"),
      contrastTitle: () => tr("Sauber vs. Schwebung hören", "Hear In Tune vs. Beating"),
      contrastHint: () => tr(
        "Tippe beide an – hörst du das ruhige Verschmelzen vs. das Wabern?",
        "Tap both — can you hear the smooth blend versus the wobble?"
      ),
      contrastDoneHint: () => tr(
        "Genau dieses Wabern ist dein Kompass für jede Intonations-Aufgabe!",
        "That exact wobble is your compass for every intonation task!"
      ),
      contrastSvg: (activeId) => buildTutorialWaveSvg(activeId || "overview"),
      contrastOptions: () => [
        {
          id: "clean",
          tone: "sage",
          title: tr("Sauber (0 ct)", "In tune (0 ct)"),
          sub: tr("ruhig · glatte Welle", "calm · smooth wave"),
          play: () => {
            if (!audioEngine?.isInitialized || typeof buildIntonationFrequencies !== "function") return;
            const f = buildIntonationFrequencies(48, "drone", "major", "P5", 0);
            audioEngine.playIntonationCue({ refFreqs: f.refFreqs, targetHz: f.targetHz, refDurSec: 2.0, targetDelaySec: 0.35, targetDurSec: 1.5 });
          }
        },
        {
          id: "detuned",
          tone: "peach",
          title: tr("Verstimmt (−32 ct)", "Out of tune (−32 ct)"),
          sub: tr("unruhig · Wabern", "restless · beating"),
          play: () => {
            if (!audioEngine?.isInitialized || typeof buildIntonationFrequencies !== "function") return;
            const f = buildIntonationFrequencies(48, "drone", "major", "P5", -32);
            audioEngine.playIntonationCue({ refFreqs: f.refFreqs, targetHz: f.targetHz, refDurSec: 2.0, targetDelaySec: 0.35, targetDurSec: 1.5 });
          }
        }
      ],
      trickTitle: () => tr("Dein Intonations-Trick", "Your intonation trick"),
      tricks: () => [
        tr("Erst prüfen: Ist der Klang ruhig (sauber) oder wabernd?", "Check first: is the sound smooth (in tune) or wobbling?"),
        tr("Wenn es wabert: Hängt der Ton nach unten (zu tief) oder zieht er hoch?", "If it wobbles: does the pitch sag low (flat) or pull high (sharp)?")
      ],
      startCta: () => tr("▶ 1× gemeinsam üben", "▶ Practice 1× together")
    },
    buildCuratedExample: buildCuratedIntonationDemoExercise,
    guided: {
      mode: "tiles",
      listenTitle: () => tr("Erst gemeinsam hören", "Listen together first"),
      listenText: () => tr(
        "Hör den Zielton über dem Bordun – spürst du das Wabern? Vergleiche gern mit „Sauber“!",
        "Hear the target note over the drone — feel the wobble? Compare with “In tune” too!"
      ),
      extraListenAction: {
        label: () => tr("Sauber vergleichen", "Hear in tune"),
        onClick: (ex) => {
          if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
          if (typeof stopPlayback === "function") stopPlayback({ preserveStage: true });
          if (typeof playIntonationCueForExercise === "function") {
            playIntonationCueForExercise(ex, 0, { targetDelaySec: 0.35, targetDurSec: 1.45 });
          }
        }
      },
      actTitle: () => tr("Jetzt du – tippe die Lösung!", "Your turn — tap the answer!"),
      actText: () => tr(
        "Der Ton hängt deutlich darunter: Tippe unten selbst auf „Zu tief“!",
        "The pitch sits noticeably below: tap “Too low” below yourself!"
      ),
      doneTitle: () => tr("Zu tief erkannt ✓", "Spotted Too low ✓"),
      doneText: () => tr(
        "Hör den direkten Vergleich (zu tief → sauber)! Jetzt starten 2 Aufgaben mit Stützrädern.",
        "Hear the direct comparison (too low → in tune)! Now 2 tasks start with training wheels."
      ),
      playConfirmation: (ex) => {
        if (!ex || typeof playIntonationCueForExercise !== "function") return;
        const firstMs = playIntonationCueForExercise(ex, ex.cents, { targetDelaySec: 0.25, targetDurSec: 1.0 });
        scheduleTutorialTimer(() => {
          playIntonationCueForExercise(ex, 0, { targetDelaySec: 0.25, targetDurSec: 1.2 });
        }, (firstMs || 1300) + 180);
      }
    },
    scaffold: {
      anchorText: () => tr("Achte auf Schwebung („Wabern“) über dem Bezug.", "Listen for beating (“wobbling”) over the reference."),
      showWaveHint: true,
      compareCleanAction: true,
      tipText: (ex) => getIntonationScaffoldTip(ex),
      ahaText: (ex) => getIntonationScaffoldAha(ex)
    }
  }
};

// =====================================================
// WELLE 2: AKKORDE & UMKEHRUNGEN, SOLFÈGE, NOTENLESEN, TAKTART & GROOVE
// =====================================================

function getChordDemoVariant(ex) {
  const t = String(ex?.type || "");
  if (t === "chord-type-inversion") return "type-inversion";
  if (t === "chord-inversions") return "inversions";
  if (t === "chord-arp-up") return "arp-up";
  if (t === "chord-arp-down") return "arp-down";
  return "harmonic";
}

function buildTutorialChordSvg(activeKind = "overview", variantRaw = "harmonic") {
  // „Typ + Stellung“ nutzt die Umkehrungs-Grafik (der Bass wandert)
  const variant = variantRaw === "type-inversion" ? "inversions" : variantRaw;
  const majHi = activeKind === "major";
  const minHi = activeKind === "minor";
  const lblMaj = escapeHtml(tr("Dur · hell", "Major · bright"));
  const lblMin = escapeHtml(tr("Moll · weich", "Minor · soft"));

  if (variant === "inversions") {
    const rHi = activeKind === "root";
    const fHi = activeKind === "first";
    const sHi = activeKind === "second";
    const lblBass = escapeHtml(tr("Tiefster Ton (Bass) wandert", "Lowest note (bass) shifts"));
    const cols = [
      { id: "root", hi: rHi, x: 48, notes: ["5", "3", "1"], cap: tr("Grundst.", "Root") },
      { id: "first", hi: fHi, x: 132, notes: ["1", "5", "3"], cap: tr("1. Umk.", "1st inv.") },
      { id: "second", hi: sHi, x: 216, notes: ["3", "1", "5"], cap: tr("2. Umk.", "2nd inv.") }
    ];
    const anyHi = rHi || fHi || sHi;
    return `
      <svg class="ex-lens-svg" viewBox="0 0 264 124" role="img" aria-hidden="true" dir="ltr">
        <text x="132" y="13" text-anchor="middle" fill="var(--raccoon-muted)" font-family="'Lauscher Sans', sans-serif" font-size="9" font-weight="700">${lblBass}</text>
        ${cols.map(c => `
          <g opacity="${anyHi && !c.hi ? 0.34 : 1}">
            <rect x="${c.x - 30}" y="20" width="60" height="82" rx="12"
                  fill="${c.hi ? "var(--sage-soft)" : "var(--surface-warm)"}"
                  stroke="${c.hi ? "var(--sage-strong)" : "var(--border-soft)"}" stroke-width="${c.hi ? 2 : 1.2}"/>
            <circle cx="${c.x}" cy="36" r="8.5" fill="var(--raccoon-muted)"/>
            <text x="${c.x}" y="39.5" text-anchor="middle" fill="var(--on-strong-accent)" font-family="'Lauscher Sans', sans-serif" font-size="9" font-weight="700">${c.notes[0]}</text>
            <circle cx="${c.x}" cy="60" r="8.5" fill="var(--raccoon-mid)"/>
            <text x="${c.x}" y="63.5" text-anchor="middle" fill="var(--on-strong-accent)" font-family="'Lauscher Sans', sans-serif" font-size="9" font-weight="700">${c.notes[1]}</text>
            <circle cx="${c.x}" cy="84" r="10.5" fill="${c.hi ? "var(--peach-strong)" : "var(--sage-strong)"}"/>
            <text x="${c.x}" y="87.5" text-anchor="middle" fill="var(--on-strong-accent)" font-family="'Lauscher Sans', sans-serif" font-size="10" font-weight="700">${c.notes[2]}</text>
            <text x="${c.x}" y="116" text-anchor="middle" fill="${c.hi ? "var(--sage-strong)" : "var(--raccoon-mid)"}" font-family="'Lauscher Sans', sans-serif" font-size="9.2" font-weight="700">${escapeHtml(c.cap)}</text>
          </g>
        `).join("")}
      </svg>
    `;
  }

  if (variant === "arp-up" || variant === "arp-down") {
    const isDown = variant === "arp-down";
    const ys = isDown ? [30, 58, 86] : [86, 58, 30];
    const midY = minHi ? 64 : 54;
    const lblMid = escapeHtml(tr("Mitte entscheidet!", "Middle note decides!"));
    return `
      <svg class="ex-lens-svg" viewBox="0 0 264 122" role="img" aria-hidden="true" dir="ltr">
        <path d="M52 ${ys[0]} L132 ${midY} L212 ${ys[2]}" fill="none" stroke="${minHi ? "var(--lilac-strong)" : "var(--sage-strong)"}" stroke-width="2.6" stroke-dasharray="4 3" stroke-linecap="round"/>
        <circle cx="52" cy="${ys[0]}" r="11" fill="var(--raccoon-dark)"/>
        <text x="52" y="${ys[0] + 3.5}" text-anchor="middle" fill="var(--on-strong-accent)" font-family="'Lauscher Sans', sans-serif" font-size="10" font-weight="700">${isDown ? "5" : "1"}</text>
        <circle cx="132" cy="${midY}" r="12.5" fill="${minHi ? "var(--lilac-strong)" : "var(--peach-strong)"}"/>
        <text x="132" y="${midY + 3.8}" text-anchor="middle" fill="var(--on-strong-accent)" font-family="'Lauscher Sans', sans-serif" font-size="10.5" font-weight="700">3</text>
        <circle cx="212" cy="${ys[2]}" r="11" fill="var(--sage-strong)"/>
        <text x="212" y="${ys[2] + 3.5}" text-anchor="middle" fill="var(--on-strong-accent)" font-family="'Lauscher Sans', sans-serif" font-size="10" font-weight="700">${isDown ? "1" : "5"}</text>
        <text x="132" y="112" text-anchor="middle" fill="${minHi ? "var(--lilac-strong)" : "var(--peach-strong)"}" font-family="'Lauscher Sans', sans-serif" font-size="10" font-weight="700">${majHi ? lblMaj : (minHi ? lblMin : lblMid)}</text>
      </svg>
    `;
  }

  // Gleichzeitig: Dur (offen/sonnig) vs. Moll (weich/nachdenklich)
  return `
    <svg class="ex-lens-svg" viewBox="0 0 264 122" role="img" aria-hidden="true" dir="ltr">
      <g opacity="${minHi ? 0.32 : 1}">
        <rect x="24" y="14" width="96" height="84" rx="14" fill="${majHi ? "var(--peach-soft)" : "var(--surface-warm)"}" stroke="${majHi ? "var(--peach-strong)" : "var(--border-soft)"}" stroke-width="${majHi ? 2 : 1.2}"/>
        <circle cx="72" cy="80" r="8.5" fill="var(--raccoon-dark)"/>
        <circle cx="72" cy="54" r="9.5" fill="var(--peach-strong)"/>
        <circle cx="72" cy="30" r="8.5" fill="var(--sage-strong)"/>
        <text x="72" y="113" text-anchor="middle" fill="var(--peach-strong)" font-family="'Lauscher Sans', sans-serif" font-size="10" font-weight="700">${lblMaj}</text>
      </g>
      <g opacity="${majHi ? 0.32 : 1}">
        <rect x="144" y="14" width="96" height="84" rx="14" fill="${minHi ? "var(--lilac-soft)" : "var(--surface-warm)"}" stroke="${minHi ? "var(--lilac-strong)" : "var(--border-soft)"}" stroke-width="${minHi ? 2 : 1.2}"/>
        <circle cx="192" cy="80" r="8.5" fill="var(--raccoon-dark)"/>
        <circle cx="192" cy="60" r="9.5" fill="var(--lilac-strong)"/>
        <circle cx="192" cy="30" r="8.5" fill="var(--sage-strong)"/>
        <text x="192" y="113" text-anchor="middle" fill="var(--lilac-strong)" font-family="'Lauscher Sans', sans-serif" font-size="10" font-weight="700">${lblMin}</text>
      </g>
    </svg>
  `;
}

function buildTutorialSolfegeSvg(activeKind = "overview", isMinor = false, scale) {
  const homeHi = activeKind === "home";
  const openHi = activeKind === "open";
  const pullHi = activeKind === "pull";
  const names = scale === "harmonic-minor" ? getSolfegeScaleSteps("minor", scale).map(step => step.syllable)
    : isMinor ? ["La", "Ti", "Do", "Re", "Mi", "Fa", "Si", "La"]
    : ["Do", "Re", "Mi", "Fa", "Sol", "La", "Ti", "Do"];
  const lblPull = escapeHtml(tr("zieht heim!", "pulls home!"));

  return `
    <svg class="ex-lens-svg" viewBox="0 0 264 116" role="img" aria-hidden="true" dir="ltr">
      <line x1="20" y1="86" x2="244" y2="28" stroke="var(--border-soft)" stroke-width="2" stroke-dasharray="3 4"/>
      ${names.map((nm, i) => {
        const cx = 24 + i * 31;
        const cy = 86 - i * 8;
        const isHome = i === 0 || i === 7;
        const isFifth = i === 4;
        const isLead = i === 6;
        const active = (homeHi && isHome) || (openHi && isFifth) || (pullHi && (isLead || i === 7));
        const fill = active
          ? (isLead ? "var(--peach-strong)" : (isFifth ? "var(--lilac-strong)" : "var(--sage-strong)"))
          : (isHome ? "var(--sage-soft)" : "var(--surface-warm)");
        const stroke = isLead ? "var(--peach-strong)" : (isFifth ? "var(--lilac-strong)" : (isHome ? "var(--sage-strong)" : "var(--border-strong)"));
        const ink = active ? "var(--on-strong-accent)" : "var(--raccoon-dark)";
        return `
          <circle cx="${cx}" cy="${cy}" r="${active || isHome ? 12.5 : 10}" fill="${fill}" stroke="${stroke}" stroke-width="${active ? 2.2 : 1.4}"/>
          <text x="${cx}" y="${cy + 3.5}" text-anchor="middle" fill="${ink}" font-family="'Lauscher Sans', sans-serif" font-size="${active || isHome ? 9.5 : 8.2}" font-weight="700">${nm}</text>
        `;
      }).join("")}
      ${pullHi ? `<path d="M214 30 Q228 18 237 22" fill="none" stroke="var(--peach-strong)" stroke-width="2.6" stroke-linecap="round"/>
        <text x="196" y="16" text-anchor="middle" fill="var(--peach-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${lblPull}</text>` : ""}
    </svg>
  `;
}

function getNotationKeysDemoVariant(ex) {
  const t = String(ex?.type || "");
  if (t === "notation-bass") return "bass";
  if (t === "notation-tenor") return "tenor";
  if (t === "notation-alto") return "alto";
  if (t === "notation-grand") return "grand";
  if (t === "notation-mixed") return "mixed";
  return "treble";
}

function buildTutorialStaffAnchorSvg(activeKind = "overview", variant = "treble") {
  const lineHi = activeKind === "line";
  const spaceHi = activeKind === "space";
  const anchorLineIdx = variant === "bass" || variant === "tenor" ? 1 : (variant === "alto" ? 2 : 3); // 0=top..4=bottom
  const anchorNoteName = variant === "bass" ? "F" : (variant === "alto" || variant === "tenor" ? "C" : "G");
  const nextNoteName = variant === "bass" ? "G" : (variant === "alto" || variant === "tenor" ? "D" : "A");
  const clefLbl = variant === "tenor" ? getLocalizedNotationClefName("tenor") : variant === "bass"
    ? tr("Bass · F-Linie", "Bass · F line")
    : (variant === "alto"
        ? tr("Alt · C-Linie", "Alto · C line")
        : (variant === "grand"
            ? tr("Oben Violin · Unten Bass", "Top Treble · Bottom Bass")
            : tr("Violin · G-Linie", "Treble · G line")));
  const lblLine = escapeHtml(tr("Auf Linie", "On line"));
  const lblSpace = escapeHtml(tr("Zwischenraum", "In space"));

  const ys = [28, 42, 56, 70, 84];
  const anchorY = ys[anchorLineIdx];
  const spaceY = anchorY - 7;

  return `
    <svg class="ex-lens-svg" viewBox="0 0 264 118" role="img" aria-hidden="true" dir="ltr">
      <text x="132" y="15" text-anchor="middle" fill="var(--raccoon-muted)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${escapeHtml(clefLbl)}</text>
      ${ys.map((y, idx) => `
        <line x1="24" y1="${y}" x2="240" y2="${y}"
              stroke="${idx === anchorLineIdx ? "var(--sage-strong)" : "var(--border-strong)"}"
              stroke-width="${idx === anchorLineIdx ? 2.8 : 1.5}"/>
      `).join("")}
      <!-- Note auf Anker-Linie -->
      <g opacity="${spaceHi ? 0.3 : 1}">
        <ellipse cx="96" cy="${anchorY}" rx="10" ry="7.2" fill="var(--sage-strong)"/>
        <text x="96" y="${anchorY + 3.2}" text-anchor="middle" fill="var(--on-strong-accent)" font-family="'Lauscher Sans', sans-serif" font-size="9" font-weight="700">${anchorNoteName}</text>
        <text x="96" y="106" text-anchor="middle" fill="var(--sage-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${lblLine}</text>
      </g>
      <!-- Note 1 Schritt höher im Zwischenraum -->
      <g opacity="${lineHi ? 0.3 : 1}">
        <ellipse cx="176" cy="${spaceY}" rx="10" ry="7.2" fill="var(--peach-strong)"/>
        <text x="176" y="${spaceY + 3.2}" text-anchor="middle" fill="var(--on-strong-accent)" font-family="'Lauscher Sans', sans-serif" font-size="9" font-weight="700">${nextNoteName}</text>
        <text x="176" y="106" text-anchor="middle" fill="var(--peach-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${lblSpace}</text>
      </g>
    </svg>
  `;
}

function getNotationIntervalActText(lbl) {
  return tf("Tippe auf die Kachel für „{lbl}“.", "Tap the tile for “{lbl}”.", { lbl });
}

function getNotationIntervalExampleSvg(id) {
  const tones = [getNotationNoteFromStaffStep("treble", 0), getNotationNoteFromStaffStep("treble", 2)];
  const notes = id === "harmonic" ? [{ ...tones[0], isChord: true, chordTones: tones }] : tones;
  return buildNotationStaffSVG(notes, { compact: true, highlightAll: true, width: 220, firstNoteX: 115, className: "ex-lens-svg" });
}

function playNotationIntervalDemo(ex) {
  playNotationInterval(ex.targetItem.playNotes, ex.targetItem.melodic);
}

function buildTutorialNotationChordSvg(activeKind = "overview") {
  const majHi = activeKind === "major";
  const minHi = activeKind === "minor";
  const ys = [26, 40, 54, 68, 82];
  const lblStack = escapeHtml(tr("Von unten nach oben lesen", "Read from bottom to top"));
  return `
    <svg class="ex-lens-svg" viewBox="0 0 264 118" role="img" aria-hidden="true" dir="ltr">
      <text x="132" y="14" text-anchor="middle" fill="var(--raccoon-muted)" font-family="'Lauscher Sans', sans-serif" font-size="9.2" font-weight="700">${lblStack}</text>
      ${ys.map(y => `<line x1="24" y1="${y}" x2="240" y2="${y}" stroke="var(--border-strong)" stroke-width="1.4"/>`).join("")}
      <!-- C-Dur Stapel -->
      <g opacity="${minHi ? 0.3 : 1}">
        <line x1="74" y1="96" x2="106" y2="96" stroke="var(--border-strong)" stroke-width="1.4"/>
        <ellipse cx="90" cy="96" rx="9" ry="6.4" fill="var(--raccoon-dark)"/>
        <ellipse cx="90" cy="82" rx="9" ry="6.4" fill="var(--peach-strong)"/>
        <ellipse cx="90" cy="68" rx="9" ry="6.4" fill="var(--sage-strong)"/>
        <text x="90" y="112" text-anchor="middle" fill="var(--peach-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">C (Dur)</text>
      </g>
      <!-- c-Moll Stapel (mit b) -->
      <g opacity="${majHi ? 0.3 : 1}">
        <line x1="158" y1="96" x2="190" y2="96" stroke="var(--border-strong)" stroke-width="1.4"/>
        <text x="155" y="86" text-anchor="middle" fill="var(--lilac-strong)" font-family="'Lauscher Sans', sans-serif" font-size="14" font-weight="700">♭</text>
        <ellipse cx="174" cy="96" rx="9" ry="6.4" fill="var(--raccoon-dark)"/>
        <ellipse cx="174" cy="82" rx="9" ry="6.4" fill="var(--lilac-strong)"/>
        <ellipse cx="174" cy="68" rx="9" ry="6.4" fill="var(--sage-strong)"/>
        <text x="174" y="112" text-anchor="middle" fill="var(--lilac-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">Cm (Moll)</text>
      </g>
    </svg>
  `;
}

function buildTutorialSymbolSvg(activeKind = "overview", isFlow = false) {
  if (isFlow) {
    const lblFlow = escapeHtml(tr("Sprungzeichen bestimmen den Weg", "Jump signs guide the order"));
    return `
      <svg class="ex-lens-svg" viewBox="0 0 264 114" role="img" aria-hidden="true" dir="ltr">
        <text x="132" y="16" text-anchor="middle" fill="var(--raccoon-muted)" font-family="'Lauscher Sans', sans-serif" font-size="9.2" font-weight="700">${lblFlow}</text>
        <rect x="20" y="42" width="52" height="36" rx="10" fill="var(--sage-soft)" stroke="var(--sage-strong)" stroke-width="1.8"/>
        <text x="46" y="64" text-anchor="middle" fill="var(--sage-strong)" font-family="'Lauscher Sans', sans-serif" font-size="14" font-weight="700">A</text>
        <rect x="106" y="42" width="52" height="36" rx="10" fill="var(--peach-soft)" stroke="var(--peach-strong)" stroke-width="1.8"/>
        <text x="132" y="64" text-anchor="middle" fill="var(--peach-strong)" font-family="'Lauscher Sans', sans-serif" font-size="14" font-weight="700">B</text>
        <rect x="192" y="42" width="52" height="36" rx="10" fill="var(--lilac-soft)" stroke="var(--lilac-strong)" stroke-width="1.8"/>
        <text x="218" y="64" text-anchor="middle" fill="var(--lilac-strong)" font-family="'Lauscher Sans', sans-serif" font-size="14" font-weight="700">C</text>
        <path d="M74 60 H102 M160 60 H188" stroke="var(--raccoon-dark)" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M132 82 Q90 104 46 82" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-dasharray="4 3" stroke-linecap="round"/>
      </svg>
    `;
  }
  const softHi = activeKind === "soft";
  const loudHi = activeKind === "loud";
  const lblSoft = escapeHtml(tr("p · leise", "p · soft"));
  const lblLoud = escapeHtml(tr("f · laut", "f · loud"));
  return `
    <svg class="ex-lens-svg" viewBox="0 0 264 114" role="img" aria-hidden="true" dir="ltr">
      <path d="M36 58 L224 26 M36 58 L224 90" fill="none" stroke="var(--border-strong)" stroke-width="2.6" stroke-linecap="round"/>
      <g opacity="${loudHi ? 0.3 : 1}">
        <circle cx="56" cy="58" r="18" fill="${softHi ? "var(--sage-strong)" : "var(--sage-soft)"}" stroke="var(--sage-strong)" stroke-width="2"/>
        <text x="56" y="63" text-anchor="middle" fill="${softHi ? "var(--on-strong-accent)" : "var(--sage-strong)"}" font-family="'Lauscher Sans', sans-serif" font-size="16" font-style="italic" font-weight="700">p</text>
        <text x="56" y="98" text-anchor="middle" fill="var(--sage-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${lblSoft}</text>
      </g>
      <g opacity="${softHi ? 0.3 : 1}">
        <circle cx="204" cy="58" r="22" fill="${loudHi ? "var(--peach-strong)" : "var(--peach-soft)"}" stroke="var(--peach-strong)" stroke-width="2"/>
        <text x="204" y="64" text-anchor="middle" fill="${loudHi ? "var(--on-strong-accent)" : "var(--peach-strong)"}" font-family="'Lauscher Sans', sans-serif" font-size="18" font-style="italic" font-weight="700">f</text>
        <text x="204" y="102" text-anchor="middle" fill="var(--peach-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${lblLoud}</text>
      </g>
    </svg>
  `;
}

function getRhythmChoiceDemoVariant(ex) {
  if (ex?.type === "rhythm-meter") return "meter";
  if (ex?.grooveKind === "offbeat" || (ex?.type === "rhythm-groove" && (ex?.level || 1) === 2)) return "offbeat";
  if (ex?.grooveKind === "micro" || (ex?.type === "rhythm-groove" && (ex?.level || 1) >= 3)) return "micro";
  return "style";
}

function buildTutorialRhythmChoiceSvg(activeKind = "overview", variant = "meter") {
  if (variant === "meter") {
    const m3Hi = activeKind === "m3";
    const m4Hi = activeKind === "m4";
    const lbl3 = escapeHtml(tr("3/4 · Walzer (1–2–3)", "3/4 · Waltz (1–2–3)"));
    const lbl4 = escapeHtml(tr("4/4 · Puls (1–2–3–4)", "4/4 · Pulse (1–2–3–4)"));
    return `
      <svg class="ex-lens-svg" viewBox="0 0 264 118" role="img" aria-hidden="true" dir="ltr">
        <g opacity="${m4Hi ? 0.3 : 1}">
          <circle cx="52" cy="34" r="12" fill="var(--peach-strong)"/><text x="52" y="38" text-anchor="middle" fill="var(--on-strong-accent)" font-family="'Lauscher Sans', sans-serif" font-size="11" font-weight="700">1</text>
          <circle cx="96" cy="34" r="8.5" fill="var(--peach-soft)" stroke="var(--peach-strong)" stroke-width="1.8"/><text x="96" y="37.5" text-anchor="middle" fill="var(--peach-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">2</text>
          <circle cx="136" cy="34" r="8.5" fill="var(--peach-soft)" stroke="var(--peach-strong)" stroke-width="1.8"/><text x="136" y="37.5" text-anchor="middle" fill="var(--peach-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">3</text>
          <text x="206" y="38" text-anchor="middle" fill="var(--peach-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${lbl3}</text>
        </g>
        <g opacity="${m3Hi ? 0.3 : 1}">
          <circle cx="52" cy="84" r="12" fill="var(--sage-strong)"/><text x="52" y="88" text-anchor="middle" fill="var(--on-strong-accent)" font-family="'Lauscher Sans', sans-serif" font-size="11" font-weight="700">1</text>
          <circle cx="92" cy="84" r="8.5" fill="var(--sage-soft)" stroke="var(--sage-strong)" stroke-width="1.8"/><text x="92" y="87.5" text-anchor="middle" fill="var(--sage-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">2</text>
          <circle cx="128" cy="84" r="9.5" fill="var(--sage-soft)" stroke="var(--sage-strong)" stroke-width="1.8"/><text x="128" y="87.5" text-anchor="middle" fill="var(--sage-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">3</text>
          <circle cx="164" cy="84" r="8.5" fill="var(--sage-soft)" stroke="var(--sage-strong)" stroke-width="1.8"/><text x="164" y="87.5" text-anchor="middle" fill="var(--sage-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">4</text>
          <text x="220" y="88" text-anchor="middle" fill="var(--sage-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.2" font-weight="700">${lbl4}</text>
        </g>
      </svg>
    `;
  }

  if (variant === "micro") {
    const pocketHi = activeKind === "pocket";
    const lateHi = activeKind === "late";
    const lblClick = escapeHtml(tr("Klick (Raster)", "Click (grid)"));
    const lblPocket = escapeHtml(tr("Genau drauf", "In the pocket"));
    const lblLate = escapeHtml(tr("Leicht dahinter", "Laid back"));
    return `
      <svg class="ex-lens-svg" viewBox="0 0 264 114" role="img" aria-hidden="true" dir="ltr">
        <line x1="132" y1="22" x2="132" y2="96" stroke="var(--raccoon-dark)" stroke-width="2.4" stroke-dasharray="4 3"/>
        <text x="132" y="14" text-anchor="middle" fill="var(--raccoon-muted)" font-family="'Lauscher Sans', sans-serif" font-size="9" font-weight="700">${lblClick}</text>
        <g opacity="${lateHi ? 0.3 : 1}">
          <circle cx="132" cy="44" r="11" fill="var(--sage-strong)"/>
          <text x="72" y="48" text-anchor="middle" fill="var(--sage-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${lblPocket}</text>
        </g>
        <g opacity="${pocketHi ? 0.3 : 1}">
          <circle cx="158" cy="78" r="11" fill="var(--peach-strong)"/>
          <path d="M134 78 H145" stroke="var(--peach-strong)" stroke-width="2.2" stroke-linecap="round"/>
          <text x="212" y="82" text-anchor="middle" fill="var(--peach-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${lblLate}</text>
        </g>
      </svg>
    `;
  }

  if (variant === "offbeat") {
    const onHi = activeKind === "onbeat";
    const offHi = activeKind === "offbeat";
    const lblOn = escapeHtml(tr("Auf dem Schlag (2)", "On the beat (2)"));
    const lblOff = escapeHtml(tr("Dazwischen (2+)", "In between (2+)"));
    return `
      <svg class="ex-lens-svg" viewBox="0 0 264 114" role="img" aria-hidden="true" dir="ltr">
        <line x1="28" y1="54" x2="236" y2="54" stroke="var(--border-strong)" stroke-width="2"/>
        ${[42, 102, 162, 222].map((cx, i) => `
          <circle cx="${cx}" cy="54" r="${i === 1 && !offHi ? 12 : 8.5}" fill="${i === 1 && !offHi ? "var(--sage-strong)" : "var(--surface-warm)"}" stroke="var(--border-strong)" stroke-width="1.6"/>
          <text x="${cx}" y="82" text-anchor="middle" fill="var(--raccoon-muted)" font-family="'Lauscher Sans', sans-serif" font-size="10" font-weight="700">${i + 1}</text>
        `).join("")}
        <circle cx="132" cy="36" r="${offHi ? 11.5 : 8.5}" fill="var(--peach-strong)" opacity="${onHi ? 0.25 : 1}"/>
        <text x="132" y="18" text-anchor="middle" fill="var(--peach-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${onHi ? lblOn : lblOff}</text>
      </svg>
    `;
  }

  // Groove-Stile: Gerader Backbeat vs. Schwingender Swing
  const straightHi = activeKind === "straight";
  const swingHi = activeKind === "swing";
  const lblStraight = escapeHtml(tr("Gerade (gleichmäßig)", "Straight (even)"));
  const lblSwing = escapeHtml(tr("Swing (lang – kurz)", "Swing (long – short)"));
  return `
    <svg class="ex-lens-svg" viewBox="0 0 264 116" role="img" aria-hidden="true" dir="ltr">
      <g opacity="${swingHi ? 0.3 : 1}">
        ${[36, 76, 116, 156].map((cx, i) => `<circle cx="${cx}" cy="34" r="${i % 2 === 0 ? 10 : 7.5}" fill="var(--sage-strong)"/>`).join("")}
        <text x="216" y="38" text-anchor="middle" fill="var(--sage-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.2" font-weight="700">${lblStraight}</text>
      </g>
      <g opacity="${straightHi ? 0.3 : 1}">
        ${[36, 90, 116, 170].map((cx, i) => `<circle cx="${cx}" cy="82" r="${i % 2 === 0 ? 10.5 : 7.5}" fill="var(--peach-strong)"/>`).join("")}
        <text x="218" y="86" text-anchor="middle" fill="var(--peach-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.2" font-weight="700">${lblSwing}</text>
      </g>
    </svg>
  `;
}

// Umkehrungen und „Typ + Stellung“ teilen sich Gegenüberstellung und Grafik (der Bass wandert)
function isChordDemoBassVariant(ex) {
  const v = getChordDemoVariant(ex);
  return v === "inversions" || v === "type-inversion";
}

// ---------- KURATIERTE PARADEBEISPIELE WELLE 2 ----------

function buildCuratedChordDemoExercise(baseEx) {
  const mode = baseEx?.type || "interval-chords";
  const rootMidi = 60;
  if (mode === "chord-type-inversion") {
    // Paradebeispiel: c-Moll als Sextakkord (Es im Bass) – Farbe und Basston gut unterscheidbar
    const lvl = Number(baseEx?.level) || getExerciseModeCurrentLevel("chord-type-inversion") || 1;
    const cfg = CHORD_TYPE_INVERSION_LEVELS[lvl] || CHORD_TYPE_INVERSION_LEVELS[1];
    const choices = Array.isArray(baseEx?.choices) && baseEx.choices.length ? [...baseEx.choices] : [...cfg.choices];
    const chosenKey = choices.includes("min|inv1") ? "min|inv1" : choices[0];
    const parsed = parseChordTypeInversionKey(chosenKey);
    const spacing = cfg.voicings[0] || "triad";
    const voicing = buildChordVoicingForSpacing(rootMidi, parsed.chordKey, parsed.stepIndex, spacing, "C");
    const texts = buildChordTypeInversionTexts(chosenKey, rootMidi, "C", voicing.midis, voicing.bassMidi, voicing.degrees);
    return {
      type: "chord-type-inversion",
      isTutorialDemo: true,
      level: lvl,
      chordKey: parsed.chordKey,
      inversionStep: parsed.stepIndex,
      voicing: voicing.spacing || spacing,
      rootKey: "C",
      keyName: `${tr("Grundton", "Root")} C`,
      targetIndex: 0,
      targetItem: {
        ...texts.item,
        key: chosenKey,
        symbol: texts.slashTitle,
        label: texts.fullLabel,
        rootMidi,
        bassMidi: voicing.bassMidi,
        bassNote: voicing.bassNote,
        refNote: midiToNote(rootMidi),
        displayMain: texts.noteDisplay,
        slashTitle: texts.slashTitle,
        notes: voicing.notes,
        midis: voicing.midis,
        toneDegrees: voicing.degrees
      },
      bars: [{ symbol: texts.noteDisplay, label: texts.fullLabel, short: texts.solvedShort, notes: voicing.notes, bass: null, key: chosenKey }],
      choices,
      typeChoices: [...cfg.chordKeys],
      inversionChoices: [...cfg.inversionKeys],
      reviewScope: "chord-type-inversion",
      reviewKey: chosenKey
    };
  }
  if (mode === "chord-inversions") {
    const lvl = baseEx?.inversionLevel || state?.settings?.chordInversionDifficulty || 1;
    const cfg = CHORD_INVERSION_LEVELS[lvl] || CHORD_INVERSION_LEVELS[1];
    const choices = Array.isArray(baseEx?.choices) && baseEx.choices.length ? [...baseEx.choices] : [...cfg.choices];
    const chosenInvKey = choices.includes("inv1") ? "inv1" : choices[0];
    const invDef = getLocalizedChordInversionDef(chosenInvKey);
    const chordDef = getLocalizedChordDef("maj");
    const invData = buildChordVoicingForSpacing(rootMidi, "maj", invDef.stepIndex, cfg.voicing || "triad", "C");
    const solvedShort = `${invData.slashTitle} • ${invDef.short}`;
    const fullLabel = `${invDef.label} • ${invData.slashTitle} (${chordDef.short})`;
    return {
      type: "chord-inversions",
      isTutorialDemo: true,
      chordKey: "maj",
      inversionLevel: lvl,
      voicing: invData.spacing || "triad",
      rootKey: "C",
      keyName: `${tr("Grundton", "Root")} C`,
      targetIndex: 0,
      targetItem: {
        ...invDef,
        label: fullLabel,
        key: chosenInvKey,
        chordKey: "maj",
        rootMidi,
        bassMidi: invData.bassMidi,
        bassNote: invData.bassNote,
        refNote: midiToNote(rootMidi),
        displayMain: invData.noteDisplay,
        slashTitle: invData.slashTitle,
        notes: invData.notes,
        midis: invData.midis
      },
      bars: [{ symbol: invData.noteDisplay, label: fullLabel, short: solvedShort, notes: invData.notes, bass: null, key: chosenInvKey }],
      choices,
      reviewScope: "chord-inversions",
      reviewKey: chosenInvKey
    };
  }

  const pool = Array.isArray(baseEx?.choices) && baseEx.choices.length
    ? [...baseEx.choices]
    : (CHORD_LEVEL_POOLS[state?.settings?.chordDifficulty || 1] || CHORD_LEVEL_POOLS[1]);
  const chosenKey = pool.includes("min") ? "min" : (pool.includes("maj") ? "maj" : pool[0]);
  const targetDef = getLocalizedChordDef(chosenKey);
  const demoLevel = state?.settings?.chordDifficulty || 1;
  const voicing = getChordQualityVoicing(chosenKey, demoLevel);
  const chordNotes = voicing.offsets.map(s => midiToNote(rootMidi + s));
  const notesDisplay = formatChordGermanNotes(rootMidi, voicing.offsets, "C", voicing.degrees);
  return {
    type: mode,
    isTutorialDemo: true,
    offsets: voicing.offsets,
    toneDegrees: voicing.degrees,
    chordLevel: demoLevel,
    rootKey: "C",
    keyName: `${tr("Grundton", "Root")} C`,
    targetIndex: 0,
    targetItem: {
      ...targetDef,
      key: chosenKey,
      rootMidi,
      refNote: midiToNote(rootMidi),
      targetNote: chordNotes[1] || midiToNote(rootMidi),
      displayMain: notesDisplay,
      notes: chordNotes
    },
    bars: [{ symbol: notesDisplay, label: targetDef.label, short: targetDef.short, notes: chordNotes, bass: null, key: chosenKey }],
    choices: pool,
    reviewScope: mode,
    reviewKey: chosenKey
  };
}

function buildCuratedSolfegeDemoExercise(baseEx) {
  const sCfg = getSolfegeLevelConfig(state?.settings?.solfegeDifficulty || 1);
  const tonality = baseEx?.tonality || sCfg.tonality || "major";
  const activeSteps = getSolfegeActiveSteps(sCfg);
  const preferredKeys = tonality === "minor" ? ["Me", "Sol", "Re", "Do_low"] : ["Mi", "Sol", "Re", "Do_low"];
  const chosenStep = preferredKeys.map(k => activeSteps.find(st => st.key === k)).find(Boolean) || activeSteps[0];
  const rootMidi = tonality === "minor" ? 57 : 60; // A3 Moll / C4 Dur
  const keyCode = tonality === "minor" ? "A" : "C";
  const keyboardMidi = rootMidi + chosenStep.semitones;
  const resolveMidis = chosenStep.resolveOffsets.map(off => rootMidi + off);
  const cadenceBars = buildContextCadenceBars(rootMidi, tonality);
  const { firstWhite, lastWhite } = getSolfegeKeyboardBounds(rootMidi);
  const keyBaseName = getKeyDisplayName(keyCode, tonality);

  return {
    type: "solfege",
    isTutorialDemo: true,
    rootMidi,
    keyCode,
    tonality,
    scale: sCfg.scale,
    solfegeRange: sCfg.range,
    activeSemitones: activeSteps.map(st => st.semitones),
    isCustomSolfege: sCfg.isCustom,
    keyName: `${keyBaseName} (${getWhiteNoteLabel(((firstWhite % 12) + 12) % 12)}–${getWhiteNoteLabel(((lastWhite % 12) + 12) % 12)})`,
    isMultiOctave: false,
    targetIndex: 4,
    reviewScope: tonality === "minor" ? "solfege-minor" : "solfege",
    reviewKey: chosenStep.key,
    targetItem: {
      ...chosenStep,
      label: getLocalizedSolfegeStepLabel(chosenStep.key, chosenStep.label),
      midi: keyboardMidi,
      playedMidi: keyboardMidi,
      noteName: midiToNote(keyboardMidi),
      resolveMidis,
      audioResolveMidis: resolveMidis
    },
    bars: cadenceBars
  };
}

function buildCuratedNotationDemoExercise(baseEx) {
  if (baseEx && isNotationMode(baseEx.type)) {
    const clone = { ...baseEx, isTutorialDemo: true };
    if (Array.isArray(baseEx.notationQueue)) {
      clone.notationQueue = [...baseEx.notationQueue];
      // Im Doppelsystem Stufe 5 (Mehrklänge) für die 1-Tasten-Proberunde eine klare Einzelnote voranstellen
      if (clone.isGrandStaff && clone.targetItem?.isGrandMulti && typeof getNotationNoteFromStaffStep === "function") {
        const singleG = getNotationNoteFromStaffStep("treble", 2, 0, "none", false);
        clone.notationQueue[0] = singleG;
        clone.targetItem = singleG;
      }
    }
    return clone;
  }
  generateNotationExercise(baseEx?.type || "notation-treble");
  return { ...state.currentExercise, isTutorialDemo: true };
}

function buildCuratedRhythmChoiceDemoExercise(baseEx) {
  if (baseEx?.type === "rhythm-meter") {
    const lvl = baseEx.level || state?.settings?.rhythmMeterDifficulty || 1;
    const pool = Array.isArray(baseEx.choices) && baseEx.choices.length
      ? [...baseEx.choices]
      : (RHYTHM_METER_LEVELS[lvl] || RHYTHM_METER_LEVELS[1]);
    const chosenKey = pool.includes("3/4") ? "3/4" : pool[0];
    const targetDef = getLocalizedRhythmMeter(chosenKey) || getLocalizedRhythmMeter("4/4");
    return {
      type: "rhythm-meter",
      isTutorialDemo: true,
      level: lvl,
      keyName: tr("Metrum", "Meter"),
      targetIndex: 0,
      targetItem: { ...targetDef, key: chosenKey, displayMain: targetDef.symbol },
      bars: [
        { symbol: targetDef.symbol, short: targetDef.short, label: targetDef.label, key: chosenKey },
        { symbol: targetDef.symbol, short: targetDef.short, label: targetDef.label, key: chosenKey }
      ],
      choices: pool,
      reviewScope: "rhythm-meter",
      reviewKey: chosenKey
    };
  }

  const variant = getRhythmChoiceDemoVariant(baseEx);
  const lvl = baseEx?.level || state?.settings?.rhythmGrooveDifficulty || 1;
  if (variant === "offbeat") {
    const pool = ["1", "1+", "2", "2+", "3", "3+", "4", "4+"];
    const chosenKey = "2+";
    const targetDef = getLocalizedRhythmOffbeat(chosenKey);
    return {
      type: "rhythm-groove",
      isTutorialDemo: true,
      level: 2,
      grooveKind: "offbeat",
      keyName: tr("Akzent-Takt", "Accent Bar"),
      targetIndex: 1,
      targetItem: { ...targetDef, key: chosenKey, displayMain: targetDef.roman },
      bars: [
        { symbol: "1–4", short: tr("Puls", "Pulse"), label: tr("Referenz-Takt", "Reference Bar"), key: "ref" },
        { symbol: targetDef.roman, short: targetDef.short, label: targetDef.label, key: chosenKey }
      ],
      choices: pool
    };
  }
  if (variant === "micro") {
    const pool = ["early", "pocket", "late"];
    const chosenKey = "late";
    const targetDef = getLocalizedRhythmMicroTiming(chosenKey);
    return {
      type: "rhythm-groove",
      isTutorialDemo: true,
      level: Math.max(3, lvl),
      grooveKind: "micro",
      microMagMs: 58,
      keyName: tr("Pocket ±55 ms", "Pocket ±55 ms"),
      targetIndex: 0,
      targetItem: { ...targetDef, key: chosenKey, displayMain: targetDef.roman },
      bars: [{ symbol: targetDef.roman, short: targetDef.short, label: targetDef.label, key: chosenKey }],
      choices: pool
    };
  }

  const pool = ["march", "backbeat", "syncopation", "swing", "poly32"];
  const chosenKey = "swing";
  const targetDef = getLocalizedRhythmGroove(chosenKey);
  return {
    type: "rhythm-groove",
    isTutorialDemo: true,
    level: 1,
    grooveKind: "style",
    keyName: tr("4/4 Groove", "4/4 Groove"),
    targetIndex: 0,
    targetItem: { ...targetDef, key: chosenKey, displayMain: targetDef.roman },
    bars: [
      { symbol: targetDef.roman, short: targetDef.short, label: targetDef.label, key: chosenKey },
      { symbol: targetDef.roman, short: targetDef.short, label: targetDef.label, key: chosenKey }
    ],
    choices: pool
  };
}

// ---------- WELLE-2-REZEPTE IN TUTORIAL_RECIPES EINTRAGEN ----------

Object.assign(TUTORIAL_RECIPES, {
  chord: {
    groupId: "chord",
    title: () => tr("Akkorde verstehen", "Understanding Chords"),
    lens: {
      ideaTitle: (ex) => {
        const v = getChordDemoVariant(ex);
        if (v === "type-inversion") return tr("Typ und Stellung zugleich", "Quality and inversion at once");
        if (v === "inversions") return tr("Was sind Umkehrungen?", "What are chord inversions?");
        if (v === "arp-up") return tr("Akkorde aufwärts (Arpeggio)", "Ascending arpeggios");
        if (v === "arp-down") return tr("Akkorde abwärts (Arpeggio)", "Descending arpeggios");
        return tr("Was macht einen Akkord aus?", "What gives a chord its color?");
      },
      ideaText: (ex) => {
        const v = getChordDemoVariant(ex);
        if (v === "type-inversion") {
          return tr(
            "Zwei Fragen in einem Klang: Welche Akkordfarbe erklingt (Dur, Moll, vermindert …) – und welcher Akkordton liegt ganz unten im Bass?",
            "Two questions in one sound: which chord color plays (major, minor, diminished …) – and which chord tone sits lowest in the bass?"
          );
        }
        if (v === "inversions") {
          return tr(
            "Derselbe Akkord klingt je nach tiefstem Ton (Bass) anders: stabil in der Grundstellung oder leichter und offener in einer Umkehrung.",
            "The same chord feels different depending on its lowest note (bass): grounded in root position, or lighter and more open when inverted."
          );
        }
        if (v === "arp-up" || v === "arp-down") {
          return tr(
            "Hier hörst du die Töne des Akkords nacheinander – achte besonders auf den mittleren Ton: Er entscheidet über hell (Dur) oder weich (Moll).",
            "Here you hear the chord’s notes one by one — focus on the middle note: it decides bright (major) versus soft (minor)."
          );
        }
        return tr(
          "Ein Akkord besteht aus mindestens drei Tönen zusammen. Schon ein einziger Ton in der Mitte verändert die Stimmung von sonnig zu nachdenklich.",
          "A chord stacks at least three notes together. Shifting just the middle note flips the mood from sunny to reflective."
        );
      },
      ideaMascotNote: (ex) => getChordDemoVariant(ex) === "type-inversion"
        ? tr("Erst die Farbe hören, dann das Ohr nach unten richten!", "Hear the color first, then aim your ear at the bass!")
        : getChordDemoVariant(ex) === "inversions"
        ? tr("Richte dein Ohr ganz nach unten auf den tiefsten Ton!", "Aim your ear straight to the very lowest note!")
        : tr("Verlass dich zuerst auf das Gefühl: hell/offen oder weich/dunkel?", "Trust the feeling first: bright/open or soft/dark?"),
      ideaSvg: (ex) => buildTutorialChordSvg("overview", getChordDemoVariant(ex)),
      contrastTitle: (ex) => isChordDemoBassVariant(ex)
        ? tr("Derselbe Akkord – 3 Lagen!", "Same chord — 3 positions!")
        : tr("Hell (Dur) vs. Weich (Moll)", "Bright (Major) vs. Soft (Minor)"),
      contrastHint: (ex) => isChordDemoBassVariant(ex)
        ? tr("Hör dieselben Töne mit wechselndem Basston – spürst du die unterschiedliche Stabilität?", "Hear the same chord with a shifting bass — feel how the stability changes?")
        : tr("Tippe beide an – merkst du sofort den Stimmungswechsel?", "Tap both — notice the instant mood shift?"),
      contrastDoneHint: (ex) => isChordDemoBassVariant(ex)
        ? tr("Super! Der tiefste Ton trägt die ganze Lage.", "Great! The lowest note carries the whole inversion.")
        : tr("Genau! Dieser Klangfarben-Unterschied ist dein Startpunkt für alle Akkorde.", "Exactly! That color difference is your anchor for all chords."),
      contrastSvg: (activeId, ex) => buildTutorialChordSvg(activeId || "overview", getChordDemoVariant(ex)),
      contrastOptions: (ex) => {
        const v = getChordDemoVariant(ex);
        if (v === "inversions" || v === "type-inversion") {
          const playInv = (notes) => {
            if (!audioEngine?.isInitialized) return;
            audioEngine.playStep([notes[0]], 0.32, null, "interval");
            scheduleTutorialTimer(() => audioEngine.playStep(notes, 1.15, null, "cadence"), 300);
          };
          return [
            { id: "root", tone: "sage", title: tr("Grundstellung", "Root position"), sub: tr("C ganz unten · stabil", "C at bottom · grounded"), play: () => playInv(["C4", "E4", "G4"]) },
            { id: "first", tone: "peach", title: tr("1. Umkehrung", "1st inversion"), sub: tr("E unten · leichter", "E at bottom · lighter"), play: () => playInv(["E4", "G4", "C5"]) },
            { id: "second", tone: "lilac", title: tr("2. Umkehrung", "2nd inversion"), sub: tr("G unten · gespannt", "G at bottom · suspended"), play: () => playInv(["G4", "C5", "E5"]) }
          ];
        }
        const playQuality = (notes) => {
          if (!audioEngine?.isInitialized) return;
          if (v === "arp-up" || v === "arp-down") {
            const seq = v === "arp-down" ? [...notes].reverse() : notes;
            seq.forEach((n, idx) => {
              scheduleTutorialTimer(() => audioEngine.playStep([n], idx === 2 ? 0.9 : 0.45, null, "interval"), idx * 320);
            });
          } else {
            audioEngine.playStep(notes, 1.2, null, "cadence");
          }
        };
        return [
          { id: "major", tone: "peach", title: tr("Dur · hell & offen", "Major · bright & open"), sub: tr("C – E – G", "C – E – G"), play: () => playQuality(["C4", "E4", "G4"]) },
          { id: "minor", tone: "lilac", title: tr("Moll · weich & dunkel", "Minor · soft & dark"), sub: tr("C – Es – G", "C – E♭ – G"), play: () => playQuality(["C4", "Eb4", "G4"]) }
        ];
      },
      trickTitle: () => tr("Dein Hör-Trick", "Your listening trick"),
      tricks: (ex) => getChordDemoVariant(ex) === "type-inversion"
        ? [
            tr("Zwei Durchgänge: Beim ersten Hören nur die Farbe bestimmen, beim zweiten nur den Basston.", "Two passes: on the first listen name only the color, on the second only the bass note."),
            tr("Basston summen und den Grundton suchen: Liegt er eine Terz, Quinte oder Septime darüber?", "Hum the bass and look for the root: is it a third, fifth or seventh above?")
          ]
        : getChordDemoVariant(ex) === "inversions"
        ? [
            tr("Basston summen: Summe zuerst den allertiefsten Ton des Akkords.", "Hum the bass: first hum the very lowest note of the chord."),
            tr("Stabilität prüfen: Geerdet (Grundstellung) oder leicht schwebend (Umkehrung)?", "Check stability: grounded (root) or gently floating (inversion)?")
          ]
        : [
            tr("Auf die Stimmung achten: Strahlt der Akkord (Dur) oder wirkt er weich/traurig (Moll)?", "Feel the mood: radiant (major) or soft/reflective (minor)?"),
            tr("Auf Spannung achten: Reibende oder scharfe Akkorde sind meist vermindert oder übermäßig.", "Spot tension: sharp or tense chords are usually diminished or augmented.")
          ],
      startCta: () => tr("▶ 1× gemeinsam üben", "▶ Practice 1× together")
    },
    buildCuratedExample: buildCuratedChordDemoExercise,
    guided: {
      mode: "tiles",
      listenTitle: () => tr("Erst gemeinsam hören", "Listen together first"),
      listenText: (ex) => getChordDemoVariant(ex) === "type-inversion"
        ? tr("Hör zuerst auf die Farbe, dann auf den tiefsten Ton.", "Listen for the color first, then for the lowest note.")
        : getChordDemoVariant(ex) === "inversions"
        ? tr("Hör genau auf den tiefsten Ton – ruht der Akkord unten oder schwebt er?", "Listen closely to the lowest note — grounded or floating?")
        : tr("Hör die Klangfarbe des Akkords – hell und sonnig oder weich und nachdenklich?", "Listen to the chord’s color — bright and sunny or soft and reflective?"),
      actTitle: () => tr("Jetzt du – tippe die Lösung!", "Your turn — tap the answer!"),
      actText: (lbl, ex) => ex?.type === "chord-type-inversion"
        ? tf("Das war {lbl}! Tippe unten beide leuchtenden Kacheln an – Typ und Stellung.", "That was {lbl}! Tap both glowing tiles below – quality and inversion.", { lbl })
        : tf("Das war {lbl}! Tippe unten selbst auf die grün leuchtende Kachel.", "That was {lbl}! Tap the glowing green tile below yourself.", { lbl }),
      doneTitle: (lbl) => tf("{lbl} erkannt ✓", "Spotted {lbl} ✓", { lbl }),
      doneText: () => tr("Klasse! Die ersten 2 Aufgaben starten gleich mit kleinen Stützrädern.", "Great! Your first 2 tasks start with gentle training wheels."),
      playConfirmation: (ex) => {
        if (ex?.targetItem?.notes && audioEngine?.isInitialized) {
          audioEngine.playStep(ex.targetItem.notes, 1.2, null, "cadence");
        }
      }
    },
    scaffold: {
      anchorText: (ex) => getChordDemoVariant(ex) === "type-inversion"
        ? tr("Erst die Farbe, dann der Basston.", "Color first, then the bass note.")
        : getChordDemoVariant(ex) === "inversions"
        ? tr("Höre zuerst auf den tiefsten Ton (Bass).", "Focus on the lowest note (bass) first.")
        : tr("Klingt der Akkord hell/offen, weich/dunkel oder gespannt?", "Does the chord sound bright, soft, or tense?"),
      tipText: (ex) => {
        const k = ex?.targetItem?.key || "";
        if (ex?.type === "chord-type-inversion") {
          return tr("Tipp: Hör erst die Akkordfarbe, dann den tiefsten Ton.", "Tip: Hear the chord color first, then the lowest note.");
        }
        if (ex?.type === "chord-inversions") {
          if (k === "inv0") return tr("Tipp: Der Grundton liegt ganz unten – sehr stabiler Stand.", "Tip: The root sits at the bottom — very grounded feel.");
          return tr("Tipp: Der Akkord wirkt leichter und weniger geerdet – eine Umkehrung.", "Tip: The chord feels lighter and less grounded — an inversion.");
        }
        if (k.startsWith("maj") || k === "6") return tr("Tipp: Heller, offener Dur-Charakter.", "Tip: Bright, open major character.");
        if (k.startsWith("min")) return tr("Tipp: Weicher, nachdenklicher Moll-Charakter.", "Tip: Soft, reflective minor character.");
        return tr("Tipp: Achte auf Spannung oder Reibung im Akkord.", "Tip: Listen for tension or color tones in the chord.");
      },
      ahaText: (ex) => tf("Stark gehört! Merke dir genau diese Klangfarbe für {lbl}.", "Great ear! Remember that exact color for {lbl}.", { lbl: ex?.targetItem?.short || ex?.targetItem?.label || "" })
    }
  },

  solfege: {
    groupId: "solfege",
    title: () => tr("Solfège verstehen", "Understanding Solfège"),
    lens: {
      ideaTitle: () => tr("Jeder Ton hat ein Gefühl", "Every scale degree has a feel"),
      ideaText: () => tr(
        "Vor jedem Zielton hörst du kurz die Tonart-Kadenz. Sie zeigt dir, wo „Zuhause“ (Do) liegt – daran spürst du den Platz des einzelnen Tons.",
        "Before each target note you hear a short cadence. It anchors “home” (Do) — so you can feel where the single note belongs."
      ),
      ideaMascotNote: () => tr(
        "Du rätst keine abstrakten Frequenzen, sondern hörst die Zugkraft Richtung Zuhause!",
        "You’re not guessing abstract pitches — you’re hearing each note’s pull toward home!"
      ),
      ideaSvg: (ex) => buildTutorialSolfegeSvg("overview", ex?.tonality === "minor", ex?.scale),
      contrastTitle: () => tr("Töne im Tonart-Kontext hören!", "Hear notes in key context!"),
      contrastHint: () => tr(
        "Jedes Beispiel spielt erst kurz „Zuhause“ – hör den Unterschied zwischen Ruhe, Weite und Zugkraft!",
        "Each button plays “home” first — hear the difference between rest, openness, and magnetic pull!"
      ),
      contrastDoneHint: () => tr(
        "Genau das trainiert Solfège: Jede Stufe hat ihren eigenen Charakter!",
        "That’s what Solfège trains: every degree has its own unmistakable character!"
      ),
      contrastSvg: (activeId, ex) => buildTutorialSolfegeSvg(activeId || "overview", ex?.tonality === "minor", ex?.scale),
      contrastOptions: (ex) => {
        const isMinor = ex?.tonality === "minor";
        const useLa = isMinor && ex.scale !== "harmonic-minor";
        const anchorChord = isMinor ? ["A3", "C4", "E4"] : ["C4", "E4", "G4"];
        const bass = isMinor ? "A2" : "C3";
        const playInContext = (notes) => {
          if (!audioEngine?.isInitialized) return;
          audioEngine.playStep(anchorChord, 0.72, bass, "cadence");
          notes.forEach((n, idx) => {
            scheduleTutorialTimer(() => audioEngine.playStep([n], idx === notes.length - 1 ? 0.95 : 0.55, null, "interval"), 680 + idx * 520);
          });
        };
        return [
          {
            id: "home",
            tone: "sage",
            title: useLa ? tr("Zuhause (La)", "Home (La)") : tr("Zuhause (Do)", "Home (Do)"),
            sub: tr("völlig ruhig", "completely settled"),
            play: () => playInContext([isMinor ? "A4" : "C4"])
          },
          {
            id: "open",
            tone: "lilac",
            title: useLa ? tr("Offen (Mi)", "Open (Mi)") : tr("Offen (Sol)", "Open (Sol)"),
            sub: tr("stabil & weit", "stable & open"),
            play: () => playInContext([isMinor ? "E4" : "G4"])
          },
          {
            id: "pull",
            tone: "peach",
            title: useLa ? tr("Zugkraft (Si → La)", "Pull (Si → La)") : tr("Zugkraft (Ti → Do)", "Pull (Ti → Do)"),
            sub: tr("will sofort nach oben heim!", "pulls right up to home!"),
            play: () => playInContext(isMinor ? ["G#4", "A4"] : ["B4", "C5"])
          }
        ];
      },
      trickTitle: () => tr("Dein Hör-Trick", "Your listening trick"),
      tricks: () => [
        tr("Erst kurz zuhören: Die Kadenz stellt dein inneres „Zuhause“ ein.", "Listen to the cadence first: it tunes your inner sense of “home”."),
        tr("Nach Hause singen: Summe im Kopf vom Zielton Schritt für Schritt zurück zu Do.", "Walk home: mentally hum step by step from the target back to Do.")
      ],
      startCta: () => tr("▶ 1× gemeinsam üben", "▶ Practice 1× together")
    },
    buildCuratedExample: buildCuratedSolfegeDemoExercise,
    guided: {
      mode: "keyboard",
      listenTitle: () => tr("Erst gemeinsam hören", "Listen together first"),
      listenText: () => tr(
        "Hör die kurze Kadenz und danach den einzelnen Zielton – wo liegt er im Vergleich zu Zuhause?",
        "Listen to the short cadence, then the single target note — where does it sit relative to home?"
      ),
      actTitle: () => tr("Jetzt du – tippe die Taste!", "Your turn — tap the key!"),
      actText: (lbl) => tf(
        "Das war {lbl}! Tippe unten auf der Klaviatur selbst auf die grün leuchtende Taste.",
        "That was {lbl}! Tap the glowing green key on the keyboard below yourself.",
        { lbl }
      ),
      doneTitle: (lbl) => tf("{lbl} getroffen ✓", "Hit {lbl} ✓", { lbl }),
      doneText: () => tr(
        "Hörst du die Auflösung zurück nach Zuhause? Jetzt starten 2 Aufgaben mit Stützrädern.",
        "Hear the resolution back home? Now 2 tasks start with gentle training wheels."
      ),
      playConfirmation: (ex) => {
        if (ex?.targetItem?.audioResolveMidis?.length && typeof scheduleSolfegeResolution === "function") {
          scheduleSolfegeResolution(ex.targetItem.audioResolveMidis, {
            bpm: state.activeBpm,
            tonality: ex.tonality,
            registerTimer: (fn, ms) => scheduleTutorialTimer(fn, ms)
          });
        }
      }
    },
    scaffold: {
      anchorText: () => tr("Behalte „Zuhause“ (Do) im Ohr und führe den Zielton heim.", "Keep “home” (Do) in your ear and walk the note back."),
      tipText: (ex) => {
        const semi = Number(ex?.targetItem?.semitones);
        if (semi === 0 || semi === 12) return tr("Tipp: Der Ton ruht komplett entspannt auf Zuhause!", "Tip: The note rests completely settled on home!");
        if (semi <= 4) return tr("Tipp: Ganz nah über dem Grundton (unterer Bereich).", "Tip: Very close above the root (lower range).");
        if (semi <= 7) return tr("Tipp: Liegt in der offenen Mitte (Quarte/Quinte).", "Tip: Sits in the open middle (fourth/fifth).");
        return tr("Tipp: Liegt im oberen Bereich und zieht nach oben heim!", "Tip: Sits in the upper range and pulls upward to home!");
      },
      ahaText: (ex) => tf("Prima! Die Auflösung nach {lbl} prägt den Klang tief ein.", "Nice! The resolution after {lbl} locks in the sound.", { lbl: getSolfegeDisplayLabel(ex?.targetItem?.syllable || "Do") })
    }
  },

  "notation-keys": {
    groupId: "notation-keys",
    title: () => tr("Notenlesen verstehen", "Understanding Sight-Reading"),
    lens: {
      ideaTitle: (ex) => {
        const v = getNotationKeysDemoVariant(ex);
        if (v === "bass") return tr("Bassschlüssel lesen", "Reading Bass Clef");
        if (v === "tenor") return getLocalizedNotationClefName(v);
        if (v === "alto") return tr("Altschlüssel lesen", "Reading Alto Clef");
        if (v === "grand") return tr("Doppelsystem lesen", "Reading Grand Staff");
        if (v === "mixed") return tr("Schlüssel-Mix lesen", "Reading Mixed Clefs");
        return tr("Violinschlüssel lesen", "Reading Treble Clef");
      },
      ideaText: (ex) => {
        const v = getNotationKeysDemoVariant(ex);
        if (v === "bass") {
          return tr(
            "Der Bassschlüssel zeigt mit seinen zwei Punkten direkt auf die 4. Linie (= F). Von dort zählt man einfach Linie für Zwischenraum ab.",
            "The bass clef’s two dots hug the 4th line (= F). From there, just step line-space-line."
          );
        }
        if (v === "tenor") return getLocalizedNotationClefAnchorHint(v);
        if (v === "alto") {
          return tr(
            "Die Mitte des Altschlüssels zeigt genau auf die 3. Linie (= mittleres C). Nach oben und unten geht es Schritt für Schritt weiter.",
            "The center of the alto clef points straight at the 3rd line (= middle C). Step up or down from there."
          );
        }
        if (v === "grand") {
          return tr(
            "Oben steht der Violinschlüssel (meist rechte Hand), unten der Bassschlüssel (linke Hand). Lies immer die hervorgehobene Note links!",
            "Treble clef sits on top (usually right hand), bass clef below (left hand). Always read the highlighted leftmost note!"
          );
        }
        if (v === "mixed") {
          return tr(
            "Hier wechselt der Notenschlüssel! Schau immer zuerst auf das Symbol ganz links – es sagt dir, wo dein Anker liegt.",
            "The clef changes here! Always glance at the symbol on the far left first — it tells you your anchor line."
          );
        }
        return tr(
          "Der Violinschlüssel umringt mit seinem Bauch die 2. Linie von unten (= G). Von dieser Anker-Linie findest du jede Note Schritt für Schritt.",
          "The treble clef curls right around the 2nd line from the bottom (= G). From that anchor line you can count to any note."
        );
      },
      ideaMascotNote: () => tr(
        "Du musst nicht alle Noten auswendig können – ein einziger Anker reicht zum Start!",
        "You don’t need to memorize every note — one single anchor line is enough to start!"
      ),
      ideaSvg: (ex) => buildTutorialStaffAnchorSvg("overview", getNotationKeysDemoVariant(ex)),
      contrastTitle: () => tr("Linie vs. Zwischenraum!", "Line vs. Space!"),
      contrastHint: () => tr(
        "Noten wechseln immer ab: Linie → Zwischenraum → Linie. Tippe beide an!",
        "Notes always alternate: line → space → line. Tap both!"
      ),
      contrastDoneHint: () => tr(
        "Genau so liest man Noten: Ein Schritt nach oben ist immer eine Taste nach rechts!",
        "That’s how sight-reading works: one step up on the staff is one white key to the right!"
      ),
      contrastSvg: (activeId, ex) => buildTutorialStaffAnchorSvg(activeId || "overview", getNotationKeysDemoVariant(ex)),
      contrastOptions: (ex) => {
        const v = getNotationKeysDemoVariant(ex);
        const isBass = v === "bass";
        const isAlto = v === "alto" || v === "tenor";
        const n1 = isBass ? "F3" : (isAlto ? "C4" : "G4");
        const n2 = isBass ? "G3" : (isAlto ? "D4" : "A4");
        const l1 = isBass ? "F" : (isAlto ? "C" : "G");
        const l2 = isBass ? "G" : (isAlto ? "D" : "A");
        return [
          {
            id: "line",
            tone: "sage",
            title: tf("Anker-Linie ({n})", "Anchor line ({n})", { n: l1 }),
            sub: tr("liegt direkt auf der Linie", "sits right on the line"),
            play: () => { if (audioEngine?.isInitialized) audioEngine.playStep([n1], 0.9, null, "interval"); }
          },
          {
            id: "space",
            tone: "peach",
            title: tf("1 Schritt höher ({n})", "1 step higher ({n})", { n: l2 }),
            sub: tr("im Zwischenraum darüber", "in the space right above"),
            play: () => { if (audioEngine?.isInitialized) audioEngine.playStep([n2], 0.9, null, "interval"); }
          }
        ];
      },
      trickTitle: () => tr("Dein Lese-Trick", "Your reading trick"),
      tricks: () => [
        tr("Immer links starten: Lies nur die vorderste markierte Note ab.", "Always start on the left: only read the highlighted leftmost note."),
        tr("Vorzeichen prüfen: Steht links ein ♯ oder ♭, drückst du die passende schwarze Taste.", "Check accidentals: a ♯ or ♭ means tapping the matching black key.")
      ],
      startCta: () => tr("▶ 1× gemeinsam üben", "▶ Practice 1× together")
    },
    buildCuratedExample: buildCuratedNotationDemoExercise,
    guided: {
      mode: "keyboard",
      playPrompt: (ex) => {
        const notes = typeof getNotationPlayNotes === "function" ? getNotationPlayNotes(ex?.targetItem) : [];
        if (notes?.length && audioEngine?.isInitialized) audioEngine.playStep(notes, 0.9, null, "interval");
      },
      listenTitle: () => tr("Schau auf die erste Note links", "Look at the leftmost note"),
      listenText: () => tr(
        "Sieh dir Position und Schlüssel der ersten Note links an – gleich tippst du sie auf der Klaviatur.",
        "Spot the position and clef of the leftmost note — next you’ll tap it on the keyboard."
      ),
      actTitle: () => tr("Jetzt du – tippe die Taste!", "Your turn — tap the key!"),
      actText: (lbl) => tf(
        "Diese Note ist {lbl}! Tippe unten selbst auf die grün leuchtende Taste.",
        "This note is {lbl}! Tap the glowing green key below yourself.",
        { lbl }
      ),
      doneTitle: (lbl) => tf("Note {lbl} gelesen ✓", "Read note {lbl} ✓", { lbl }),
      doneText: () => tr(
        "Super! Nach jedem Treffer rutscht automatisch die nächste Note nach – jetzt mit Stützrädern.",
        "Great! After each hit the next note slides in automatically — starting with training wheels."
      ),
      playConfirmation: (ex) => {
        const notes = typeof getNotationPlayNotes === "function" ? getNotationPlayNotes(ex?.targetItem) : [];
        if (notes?.length && audioEngine?.isInitialized) audioEngine.playStep(notes, 0.95, null, "interval");
      }
    },
    scaffold: {
      anchorText: (ex) => {
        const clefId = ex?.targetItem?.clefId || ex?.baseClefId || "treble";
        if (clefId === "bass") return tr("Anker im Bassschlüssel: 4. Linie = F.", "Bass clef anchor: 4th line = F.");
        if (clefId === "tenor") return getLocalizedNotationClefAnchorHint(clefId);
        if (clefId === "alto") return tr("Anker im Altschlüssel: Mittellinie = C.", "Alto clef anchor: middle line = C.");
        return tr("Anker im Violinschlüssel: 2. Linie = G.", "Treble clef anchor: 2nd line = G.");
      },
      tipText: (ex) => {
        const ledger = ex?.targetItem?.ledgerDesc || "";
        return ledger
          ? tf("Tipp: Die Note liegt hier: {pos}.", "Tip: The note sits here: {pos}.", { pos: ledger })
          : tr("Tipp: Zähle von deiner Anker-Linie Schritt für Schritt (Linie–Zwischenraum).", "Tip: Count step by step from your anchor line (line–space).");
      },
      ahaText: (ex) => tf("Klasse gelesen! {lbl} sitzt schon im Blick.", "Great read! {lbl} is sticking.", { lbl: ex?.targetItem?.displayName || "" })
    }
  },

  "notation-intervals": {
    groupId: "notation-intervals",
    title: getNotationIntervalTitle,
    lens: {
      ideaTitle: getNotationIntervalPrompt,
      ideaText: () => tr("Von E über F zu G zählst du drei Töne. Das ist eine Terz.",
        "Count E, F and G. Three notes make a third."),
      ideaMascotNote: getNotationIntervalHint,
      ideaSvg: () => getNotationIntervalExampleSvg("melodic"),
      contrastTitle: () => getNotationIntervalChoice("N3").label,
      contrastHint: () => tr("Dieselbe Terz erklingt nacheinander oder gleichzeitig.",
        "Hear the same third one note at a time or together."),
      contrastDoneHint: getNotationIntervalHint,
      contrastSvg: getNotationIntervalExampleSvg,
      contrastOptions: () => ["melodic", "harmonic"].map(id => ({
        id, tone: id === "melodic" ? "peach" : "lilac",
        title: getNotationIntervalVariant("notation-interval-" + id), sub: "E – G",
        play: () => playNotationInterval(["E4", "G4"], id === "melodic")
      })),
      trickTitle: () => tr("Dein Lese-Trick", "Your reading trick"),
      tricks: () => [getNotationIntervalHint(), tr("Von E über F zu G zählst du drei Töne. Das ist eine Terz.",
        "Count E, F and G. Three notes make a third.")],
      startCta: () => tr("▶ 1× gemeinsam üben", "▶ Practice 1× together")
    },
    buildCuratedExample: buildCuratedNotationDemoExercise,
    guided: {
      mode: "tiles", playPrompt: playNotationIntervalDemo,
      listenTitle: getNotationIntervalTitle, listenText: getNotationIntervalHint,
      actTitle: getNotationIntervalPrompt, actText: getNotationIntervalActText,
      doneTitle: lbl => tf("{lbl} erkannt ✓", "Spotted {lbl} ✓", { lbl }),
      doneText: () => tr("Super! Gleich starten 2 Aufgaben mit kleinen Stützrädern.", "Awesome! Next up are 2 tasks with gentle training wheels."),
      playConfirmation: playNotationIntervalDemo
    },
    scaffold: {
      anchorText: getNotationIntervalHint,
      tipText: ex => tf("Tipp: Die notierten Töne sind {notes}.", "Tip: The written notes are {notes}.", { notes: ex.targetItem.toneNames }),
      ahaText: ex => tf("Top gelesen! {lbl} sitzt.", "Great read! {lbl} is locked in.", { lbl: ex.targetItem.displayName })
    }
  },

  "notation-chords": {
    groupId: "notation-chords",
    title: () => tr("Akkorde lesen verstehen", "Understanding Chord Reading"),
    lens: {
      ideaTitle: () => tr("Noten-Stapel von unten lesen", "Read note stacks bottom-up"),
      ideaText: () => tr(
        "Notierte Akkorde stehen übereinander wie ein kleiner Schneemann: Der unterste Ton nennt meistens den Namen, die Mitte bestimmt Dur oder Moll.",
        "Written chords stack like a tiny snowman: the bottom note usually gives the name, and the middle decides major or minor."
      ),
      ideaMascotNote: () => tr(
        "Lies erst den tiefsten Ton ab – danach siehst du sofort, ob ein ♯ oder ♭ die Farbe ändert!",
        "Read the bottom note first — then check if a ♯ or ♭ changes the quality!"
      ),
      ideaSvg: () => buildTutorialNotationChordSvg("overview"),
      contrastTitle: () => tr("Dur vs. Moll im Notenbild", "Major vs. Minor on the staff"),
      contrastHint: () => tr(
        "Ein einziges ♭ vor der mittleren Note macht aus Dur sofort Moll – hör rein!",
        "Just one ♭ on the middle note turns major into minor — listen!"
      ),
      contrastDoneHint: () => tr(
        "Genau! Blick aufs Notenbild + Klang im Kopf arbeiten hier Hand in Hand.",
        "Exactly! Reading the stack and hearing its color work hand in hand."
      ),
      contrastSvg: (activeId) => buildTutorialNotationChordSvg(activeId || "overview"),
      contrastOptions: () => [
        { id: "major", tone: "peach", title: tr("C-Dur (ohne ♭)", "C Major (no ♭)"), sub: tr("C – E – G · hell", "C – E – G · bright"), play: () => { if (audioEngine?.isInitialized) audioEngine.playStep(["C4", "E4", "G4"], 1.15, null, "cadence"); } },
        { id: "minor", tone: "lilac", title: tr("c-Moll (mit E♭)", "C Minor (with E♭)"), sub: tr("C – Es – G · weich", "C – E♭ – G · soft"), play: () => { if (audioEngine?.isInitialized) audioEngine.playStep(["C4", "Eb4", "G4"], 1.15, null, "cadence"); } }
      ],
      trickTitle: () => tr("Dein Lese-Trick", "Your reading trick"),
      tricks: () => [
        tr("Immer von unten nach oben lesen: Tiefster Ton = Grundton.", "Always read bottom to top: lowest note = root."),
        tr("Schneemann-Form prüfen: 3 Linien oder 3 Zwischenräume übereinander = Grundstellung.", "Check the snowman shape: 3 lines or 3 spaces stacked = root position.")
      ],
      startCta: () => tr("▶ 1× gemeinsam üben", "▶ Practice 1× together")
    },
    buildCuratedExample: buildCuratedNotationDemoExercise,
    guided: {
      mode: "tiles",
      playPrompt: (ex) => {
        const notes = typeof getNotationPlayNotes === "function" ? getNotationPlayNotes(ex?.targetItem) : [];
        if (notes?.length && audioEngine?.isInitialized) audioEngine.playStep(notes, 1.15, null, "interval");
      },
      listenTitle: () => tr("Schau auf den ersten Akkord links", "Look at the leftmost chord"),
      listenText: () => tr(
        "Lies den markierten Akkord von unten nach oben ab – Grundton + Vorzeichen verraten das Symbol.",
        "Read the highlighted chord bottom to top — root plus accidentals reveal the symbol."
      ),
      actTitle: () => tr("Jetzt du – tippe den Akkord!", "Your turn — tap the chord!"),
      actText: (lbl) => tf("Dieser Akkord ist {lbl}! Tippe unten selbst auf die leuchtende Kachel.", "This chord is {lbl}! Tap the glowing tile below yourself.", { lbl }),
      doneTitle: (lbl) => tf("{lbl} erkannt ✓", "Spotted {lbl} ✓", { lbl }),
      doneText: () => tr("Super! Gleich starten 2 Aufgaben mit kleinen Stützrädern.", "Awesome! Next up are 2 tasks with gentle training wheels."),
      playConfirmation: (ex) => {
        const notes = typeof getNotationPlayNotes === "function" ? getNotationPlayNotes(ex?.targetItem) : [];
        if (notes?.length && audioEngine?.isInitialized) audioEngine.playStep(notes, 1.15, null, "interval");
      }
    },
    scaffold: {
      anchorText: () => tr("Lies zuerst den untersten Ton des Akkords ab.", "Read the bottom note of the chord first."),
      tipText: (ex) => ex?.targetItem?.toneNames
        ? tf("Tipp: Die notierten Töne sind {notes}.", "Tip: The written notes are {notes}.", { notes: ex.targetItem.toneNames })
        : tr("Tipp: Achte auf den untersten Ton und mögliche Vorzeichen (♯/♭).", "Tip: Watch the bottom note and any accidentals (♯/♭)."),
      ahaText: (ex) => tf("Top gelesen! {lbl} sitzt.", "Great read! {lbl} is locked in.", { lbl: ex?.targetItem?.displayName || "" })
    }
  },

  "notation-symbols": {
    groupId: "notation-symbols",
    title: () => tr("Symbole & Begriffe verstehen", "Understanding Symbols & Terms"),
    lens: {
      ideaTitle: (ex) => ex?.promptKind === "flow-order"
        ? tr("Sprung- & Wiederholungszeichen", "Repeat & jump signs")
        : tr("Musikzeichen lesen", "Reading music markings"),
      ideaText: (ex) => ex?.promptKind === "flow-order"
        ? tr(
            "Zeichen wie Wiederholung, Da Capo oder Coda funktionieren wie Wegweiser im Musikstück – sie zeigen, in welcher Reihenfolge Abschnitte gespielt werden.",
            "Signs like repeats, Da Capo, or Coda act like road signs in sheet music — they tell you which order to play the sections."
          )
        : tr(
            "Neben den Noten stehen kleine Zeichen und italienische Wörter: Sie sagen dir, wie laut, wie schnell oder mit welchem Ausdruck gespielt wird.",
            "Beside the notes sit small markings and Italian words: they tell you how loud, how fast, or with what expression to play."
          ),
      ideaMascotNote: () => tr(
        "Viele Begriffe klingen fast wie im Alltag – z. B. „piano“ = leise, „forte“ = stark!",
        "Many terms feel intuitive right away — like “piano” = soft and “forte” = strong!"
      ),
      ideaSvg: (ex) => buildTutorialSymbolSvg("overview", ex?.promptKind === "flow-order"),
      contrastTitle: () => tr("Zeichen direkt hören!", "Hear markings come alive!"),
      contrastHint: () => tr(
        "Tippe p (piano) und f (forte) abwechselnd an – Musikzeichen sind direkte Spielanweisungen!",
        "Tap p (piano) and f (forte) back and forth — markings are direct performance cues!"
      ),
      contrastDoneHint: () => tr(
        "Genau so merkst du dir jedes Zeichen: immer mit dem passenden Klang im Kopf!",
        "That’s the easiest way to remember every sign: pair it with its sound!"
      ),
      contrastSvg: (activeId, ex) => buildTutorialSymbolSvg(activeId || "overview", ex?.promptKind === "flow-order"),
      contrastOptions: () => [
        {
          id: "soft",
          tone: "sage",
          title: tr("p · Piano (leise)", "p · Piano (soft)"),
          sub: tr("sanft & zurückhaltend", "gentle & quiet"),
          play: () => { if (audioEngine?.isInitialized) audioEngine.playStep(["C4", "E4"], 0.9, null, "interval"); }
        },
        {
          id: "loud",
          tone: "peach",
          title: tr("f · Forte (laut)", "f · Forte (loud)"),
          sub: tr("kräftig & voll", "strong & full"),
          play: () => { if (audioEngine?.isInitialized) audioEngine.playStep(["C3", "C4", "E4", "G4", "C5"], 1.15, "C2", "cadence"); }
        }
      ],
      trickTitle: () => tr("Dein Merk-Trick", "Your memory trick"),
      tricks: () => [
        tr("Zeichen bildlich sehen: Eine sich öffnende Gabel (<) wird lauter, eine schließende (>) leiser.", "See the shape: an opening hairpin (<) grows louder, a closing one (>) softer."),
        tr("Nach jedem Treffer kurz die Erklärung lesen – so bleiben die Begriffe sofort hängen.", "Glance at the short explanation after each hit — terms stick right away.")
      ],
      startCta: () => tr("▶ 1× gemeinsam üben", "▶ Practice 1× together")
    },
    buildCuratedExample: (baseEx) => {
      if (baseEx?.isNotationSymbols) return { ...baseEx, isTutorialDemo: true };
      generateNotationSymbolsExercise();
      return { ...state.currentExercise, isTutorialDemo: true };
    },
    guided: {
      mode: "tiles",
      skipListenAudio: true,
      listenTitle: () => tr("Schau dir die Frage oben an", "Look at the prompt above"),
      listenText: () => tr(
        "Sieh dir das Zeichen oder den Hinweis oben in Ruhe an – gleich tippst du unten die passende Antwort.",
        "Take a calm look at the symbol or clue above — next you’ll tap the matching answer below."
      ),
      actTitle: () => tr("Jetzt du – tippe die Lösung!", "Your turn — tap the answer!"),
      actText: (lbl) => tf("Hier passt {lbl}! Tippe unten selbst auf die grün leuchtende Kachel.", "The match is {lbl}! Tap the glowing green tile below yourself.", { lbl }),
      doneTitle: (lbl) => tf("{lbl} erkannt ✓", "Spotted {lbl} ✓", { lbl }),
      doneText: () => tr("Klasse! Die ersten 2 Aufgaben starten gleich mit kleinen Stützrädern.", "Great! Your first 2 tasks start with gentle training wheels."),
      playConfirmation: () => {
        if (audioEngine?.isInitialized) audioEngine.playStep(["C4", "E4", "G4"], 0.65, null, "interval");
      }
    },
    scaffold: {
      anchorText: (ex) => ex?.promptKind === "flow-order"
        ? tr("Folge den Wiederholungs- & Sprungpfeilen Schritt für Schritt.", "Follow the repeat & jump arrows step by step.")
        : tr("Frage dich: Lautstärke, Tempo, Spielart oder Ablauf?", "Ask yourself: volume, tempo, articulation, or flow?"),
      tipText: (ex) => ex?.targetItem?.tip
        ? tf("Tipp: {tip}", "Tip: {tip}", { tip: ex.targetItem.tip })
        : tr("Tipp: Schau auf die Form des Zeichens oder den Wortstamm.", "Tip: Look closely at the symbol’s shape or word root."),
      ahaText: (ex) => ex?.targetItem?.shortMeaning
        ? tf("Gemerkt: {lbl} = {meaning}.", "Remembered: {lbl} = {meaning}.", { lbl: ex.targetItem.abbr || ex.targetItem.termLabel || "", meaning: ex.targetItem.shortMeaning })
        : tr("Super gemerkt! Mit jedem Mal erkennst du das Zeichen schneller.", "Well remembered! You’ll spot this sign even faster next time.")
    }
  },

  "rhythm-choice": {
    groupId: "rhythm-choice",
    title: () => tr("Taktart & Groove verstehen", "Understanding Meter & Groove"),
    lens: {
      ideaTitle: (ex) => {
        const v = getRhythmChoiceDemoVariant(ex);
        if (v === "meter") return tr("Taktarten am Puls erkennen", "Spotting meters by pulse");
        if (v === "offbeat") return tr("Auf dem Schlag oder dazwischen?", "On the beat or off-beat?");
        if (v === "micro") return tr("Was ist Micro-Timing?", "What is micro-timing?");
        return tr("Was macht einen Groove aus?", "What makes a groove feel right?");
      },
      ideaText: (ex) => {
        const v = getRhythmChoiceDemoVariant(ex);
        if (v === "meter") {
          return tr(
            "Jeder Takt hat eine betonte „1“. Zähle einfach leise von einer betonten Eins bis zur nächsten – 3 Schläge = Walzer (3/4), 4 Schläge = Standard (4/4).",
            "Every bar has an accented beat “1”. Simply count from one strong beat to the next — 3 beats = waltz (3/4), 4 beats = standard (4/4)."
          );
        }
        if (v === "offbeat") {
          return tr(
            "Neben den Hauptschlägen (1–2–3–4) gibt es die „Und“-Schläge genau dazwischen (1+, 2+, 3+, 4+) – sie geben der Musik Schwung!",
            "Between the main beats (1–2–3–4) sit the “and” off-beats (1+, 2+, 3+, 4+) — they give music bounce and drive!"
          );
        }
        if (v === "micro") {
          return tr(
            "Schon winzige Millisekunden vor oder hinter dem Klick verändern das Spielgefühl: treibend (früh), satt im Raster (Pocket) oder entspannt (spät).",
            "Even tiny milliseconds ahead or behind the click change the feel: driving (early), locked in (pocket), or laid back (late)."
          );
        }
        return tr(
          "Groove ist das rhythmische Spielgefühl: Gleichmäßige Schritte wirken gerade und klar, leicht verzögerte Schläge beginnen zu „swingen“.",
          "Groove is rhythmic feel: even steps feel straight and steady, while slightly delayed off-beats start to “swing”."
        );
      },
      ideaMascotNote: () => tr(
        "Wippe ruhig leicht mit dem Kopf oder Fuß mit – der Körper erkennt Rhythmus oft schneller als der Kopf!",
        "Gently nod or tap your foot — your body often feels rhythm faster than your head!"
      ),
      ideaSvg: (ex) => buildTutorialRhythmChoiceSvg("overview", getRhythmChoiceDemoVariant(ex)),
      contrastTitle: (ex) => {
        const v = getRhythmChoiceDemoVariant(ex);
        if (v === "meter") return tr("3/4 Walzer vs. 4/4 Puls!", "3/4 Waltz vs. 4/4 Pulse!");
        if (v === "offbeat") return tr("Auf dem Schlag vs. Dazwischen!", "On the beat vs. Off-beat!");
        if (v === "micro") return tr("Genau drauf vs. Laid back!", "In the pocket vs. Laid back!");
        return tr("Gerade vs. Swing hören!", "Hear Straight vs. Swing!");
      },
      contrastHint: () => tr(
        "Tippe beide Beispiele abwechselnd an und zähle kurz im Kopf mit!",
        "Tap both examples back and forth and count softly along!"
      ),
      contrastDoneHint: () => tr(
        "Prima! Genau dieses Bewegungsgefühl verrät dir gleich die richtige Kachel.",
        "Great! That exact movement feel will point you right to the answer."
      ),
      contrastSvg: (activeId, ex) => buildTutorialRhythmChoiceSvg(activeId || "overview", getRhythmChoiceDemoVariant(ex)),
      contrastOptions: (ex) => {
        const v = getRhythmChoiceDemoVariant(ex);
        if (v === "meter") {
          const playMeter = (mKey) => {
            if (!audioEngine?.isInitialized || typeof buildRhythmMeterEvents !== "function") return;
            const built = buildRhythmMeterEvents(mKey, 108, 2);
            if (built?.events?.length) audioEngine.playRhythmSequence(built.events, audioEngine.getAudioTime() + 0.04);
          };
          return [
            { id: "m3", tone: "peach", title: tr("3/4 · Walzer", "3/4 · Waltz"), sub: tr("1 – 2 – 3 · schwingend", "1 – 2 – 3 · swaying"), play: () => playMeter("3/4") },
            { id: "m4", tone: "sage", title: tr("4/4 · Standard", "4/4 · Standard"), sub: tr("1 – 2 – 3 – 4 · gerade", "1 – 2 – 3 – 4 · steady"), play: () => playMeter("4/4") }
          ];
        }
        if (v === "offbeat") {
          const playOff = (key) => {
            if (!audioEngine?.isInitialized || typeof buildRhythmGrooveEvents !== "function") return;
            const built = buildRhythmGrooveEvents({ type: "rhythm-groove", grooveKind: "offbeat", targetItem: { key } }, key, 94);
            if (built?.events?.length) audioEngine.playRhythmSequence(built.events, audioEngine.getAudioTime() + 0.04);
          };
          return [
            { id: "onbeat", tone: "sage", title: tr("Auf Schlag 2", "On beat 2"), sub: tr("fällt genau auf den Puls", "lands right on the pulse"), play: () => playOff("2") },
            { id: "offbeat", tone: "peach", title: tr("Auf 2+ (Offbeat)", "On 2+ (off-beat)"), sub: tr("springt dazwischen", "pops in between"), play: () => playOff("2+") }
          ];
        }
        if (v === "micro") {
          const playMicro = (key) => {
            if (!audioEngine?.isInitialized || typeof buildRhythmGrooveEvents !== "function") return;
            const built = buildRhythmGrooveEvents({ type: "rhythm-groove", grooveKind: "micro", microMagMs: 60, targetItem: { key } }, key, 92);
            if (built?.events?.length) audioEngine.playRhythmSequence(built.events, audioEngine.getAudioTime() + 0.04);
          };
          return [
            { id: "pocket", tone: "sage", title: tr("Genau im Pocket", "In the pocket"), sub: tr("exakt auf dem Klick", "locked to the click"), play: () => playMicro("pocket") },
            { id: "late", tone: "peach", title: tr("Leicht spät (Laid back)", "Slightly late (laid back)"), sub: tr("entspannt dahinter", "relaxed behind the beat"), play: () => playMicro("late") }
          ];
        }
        const playStyle = (key) => {
          if (!audioEngine?.isInitialized || typeof buildRhythmGrooveEvents !== "function") return;
          const built = buildRhythmGrooveEvents({ type: "rhythm-groove", grooveKind: "style", targetItem: { key } }, key, 102);
          if (built?.events?.length) audioEngine.playRhythmSequence(built.events, audioEngine.getAudioTime() + 0.04);
        };
        return [
          { id: "straight", tone: "sage", title: tr("Backbeat (gerade)", "Backbeat (straight)"), sub: tr("klare 2 & 4 · Rock/Pop", "crisp 2 & 4 · rock/pop"), play: () => playStyle("backbeat") },
          { id: "swing", tone: "peach", title: tr("Swing (schwingend)", "Swing (bouncy)"), sub: tr("lang – kurz · Jazz-Feel", "long – short · jazz feel"), play: () => playStyle("swing") }
        ];
      },
      trickTitle: () => tr("Dein Rhythmus-Trick", "Your rhythm trick"),
      tricks: (ex) => getRhythmChoiceDemoVariant(ex) === "meter"
        ? [
            tr("Die betonte 1 finden: Sobald der starke Schlag wiederkommt, startest du neu bei 1.", "Find the strong 1: restart at 1 each time the accent returns."),
            tr("Mitwippen: 3er-Takte schaukeln wie ein Walzer, 4er-Takte laufen wie Schritte.", "Move with it: 3-beat bars sway like a waltz, 4-beat bars walk evenly.")
          ]
        : [
            tr("Erst den Grundpuls spüren, dann auf die besondere Betonung achten.", "Feel the steady pulse first, then notice the special accent or bounce."),
            tr("Klang wiederholen: Ein kurzer zweiter Durchlauf macht das Gefühl glasklar.", "Replay once: a quick second listen makes the groove unmistakable.")
          ],
      startCta: () => tr("▶ 1× gemeinsam üben", "▶ Practice 1× together")
    },
    buildCuratedExample: buildCuratedRhythmChoiceDemoExercise,
    guided: {
      mode: "tiles",
      listenTitle: () => tr("Erst gemeinsam hören", "Listen together first"),
      listenText: (ex) => getRhythmChoiceDemoVariant(ex) === "meter"
        ? tr("Zähle leise von der betonten Eins bis zur nächsten Eins mit!", "Count softly from the accented beat one to the next beat one!")
        : tr("Hör auf das Grundgefühl und den Akzent – gerade, schwingend oder dazwischen?", "Listen to the groove feel and accent — straight, swinging, or off-beat?"),
      actTitle: () => tr("Jetzt du – tippe die Lösung!", "Your turn — tap the answer!"),
      actText: (lbl, ex) => ex?.type === "chord-type-inversion"
        ? tf("Das war {lbl}! Tippe unten beide leuchtenden Kacheln an – Typ und Stellung.", "That was {lbl}! Tap both glowing tiles below – quality and inversion.", { lbl })
        : tf("Das war {lbl}! Tippe unten selbst auf die grün leuchtende Kachel.", "That was {lbl}! Tap the glowing green tile below yourself.", { lbl }),
      doneTitle: (lbl) => tf("{lbl} erkannt ✓", "Spotted {lbl} ✓", { lbl }),
      doneText: () => tr("Stark! Gleich starten 2 Aufgaben mit kleinen Stützrädern.", "Great! Next up are 2 tasks with gentle training wheels."),
      playConfirmation: () => {
        if (audioEngine?.isInitialized) audioEngine.triggerPercussion("accent", null, 0.85);
      }
    },
    scaffold: {
      anchorText: (ex) => getRhythmChoiceDemoVariant(ex) === "meter"
        ? tr("Zähle von der betonten 1 bis zur nächsten betonten 1.", "Count from accented beat 1 to the next beat 1.")
        : tr("Fühle erst den Grundpuls, dann den Charakter des Grooves.", "Feel the basic pulse first, then the groove’s character."),
      tipText: (ex) => {
        const v = getRhythmChoiceDemoVariant(ex);
        if (v === "meter") {
          const sym = ex?.targetItem?.symbol || "";
          return sym.startsWith("3") || sym.startsWith("6")
            ? tr("Tipp: Hier schwingt ein 3er-Gefühl mit (Walzer/Wiegen).", "Tip: There’s a swaying 3-feel here (waltz/lilt).")
            : tr("Tipp: Zähle alle Schläge bis zur nächsten starken Eins genau ab.", "Tip: Count every beat cleanly until the next strong one.");
        }
        return tr("Tipp: Achte auf den Unterschied zwischen geradem Puls und verschobener Betonung.", "Tip: Listen for straight pulse versus shifted accents.");
      },
      ahaText: (ex) => tf("Klasse Rhythmusgefühl! {lbl} sitzt.", "Great rhythmic feel! {lbl} is locked in.", { lbl: ex?.targetItem?.short || ex?.targetItem?.symbol || "" })
    }
  }
});

// =====================================================
// WELLE 3: MELODIE, MELODIE-DIKTAT, RHYTHMUS-DIKTAT, STEREOBILD, EQ & MODI
// =====================================================

function playTutorialPannedPing(panVal = 0) {
  if (!audioEngine?.isInitialized || typeof audioEngine.createSoundstageTrackBus !== "function") return;
  const bus = audioEngine.createSoundstageTrackBus(panVal, 0.88, 0.08);
  if (!bus) return;
  const inst = audioEngine.piano || audioEngine.guitar;
  const now = audioEngine.getAudioTime() + 0.03;
  if (inst) {
    inst.triggerAttackRelease(["C5", "E5"], 0.65, now, 0.82, { outputNode: bus.monoInput, dynamic: 0.78 });
  }
  scheduleTutorialTimer(() => {
    if (typeof audioEngine.stopSoundstageBusEntry === "function") {
      audioEngine.stopSoundstageBusEntry(bus);
    }
  }, 950);
}

function buildTutorialMelodySvg(activeKind = "overview", isDictation = false) {
  const upHi = activeKind === "up";
  const downHi = activeKind === "down";
  const shortHi = activeKind === "short";
  const longHi = activeKind === "long";

  if (isDictation) {
    const lblShort = escapeHtml(tr("kurz (♩)", "short (♩)"));
    const lblLong = escapeHtml(tr("lang (𝅗𝅥)", "long (𝅗𝅥)"));
    return `
      <svg class="ex-lens-svg" viewBox="0 0 264 116" role="img" aria-hidden="true" dir="ltr">
        <g opacity="${longHi ? 0.3 : 1}">
          <rect x="26" y="22" width="44" height="28" rx="9" fill="var(--peach-soft)" stroke="var(--peach-strong)" stroke-width="2"/>
          <rect x="78" y="22" width="44" height="28" rx="9" fill="var(--peach-soft)" stroke="var(--peach-strong)" stroke-width="2"/>
          <text x="74" y="66" text-anchor="middle" fill="var(--peach-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${lblShort}</text>
        </g>
        <g opacity="${shortHi ? 0.3 : 1}">
          <rect x="142" y="22" width="96" height="28" rx="9" fill="var(--sage-soft)" stroke="var(--sage-strong)" stroke-width="2"/>
          <text x="190" y="66" text-anchor="middle" fill="var(--sage-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${lblLong}</text>
        </g>
        <path d="M36 96 L96 86 L160 76 L224 90" fill="none" stroke="var(--lilac-strong)" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="36" cy="96" r="6" fill="var(--lilac-strong)"/>
        <circle cx="96" cy="86" r="6" fill="var(--lilac-strong)"/>
        <circle cx="160" cy="76" r="6" fill="var(--lilac-strong)"/>
        <circle cx="224" cy="90" r="6" fill="var(--lilac-strong)"/>
      </svg>
    `;
  }

  const lblUp = escapeHtml(tr("geht hoch ↗", "goes up ↗"));
  const lblDown = escapeHtml(tr("geht runter ↘", "goes down ↘"));
  return `
    <svg class="ex-lens-svg" viewBox="0 0 264 116" role="img" aria-hidden="true" dir="ltr">
      <g opacity="${downHi ? 0.28 : 1}">
        <path d="M30 82 L70 60 L110 38" fill="none" stroke="var(--sage-strong)" stroke-width="3" stroke-linecap="round"/>
        <circle cx="30" cy="82" r="9.5" fill="var(--raccoon-dark)"/>
        <circle cx="70" cy="60" r="9.5" fill="var(--sage-strong)"/>
        <circle cx="110" cy="38" r="9.5" fill="var(--sage-strong)"/>
        <text x="70" y="106" text-anchor="middle" fill="var(--sage-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.8" font-weight="700">${lblUp}</text>
      </g>
      <g opacity="${upHi ? 0.28 : 1}">
        <path d="M154 38 L194 60 L234 82" fill="none" stroke="var(--peach-strong)" stroke-width="3" stroke-linecap="round"/>
        <circle cx="154" cy="38" r="9.5" fill="var(--raccoon-dark)"/>
        <circle cx="194" cy="60" r="9.5" fill="var(--peach-strong)"/>
        <circle cx="234" cy="82" r="9.5" fill="var(--peach-strong)"/>
        <text x="194" y="106" text-anchor="middle" fill="var(--peach-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.8" font-weight="700">${lblDown}</text>
      </g>
    </svg>
  `;
}

function buildTutorialRhythmDictSvg(activeKind = "overview") {
  const qHi = activeKind === "quarter";
  const eHi = activeKind === "eighth2";
  const rHi = activeKind === "rest";
  const anyHi = qHi || eHi || rHi;
  const cols = [
    { hi: qHi, x: 46, sym: "●", cap: tr("1 Schlag", "1 hit"), tone: "sage" },
    { hi: eHi, x: 132, sym: "● ●", cap: tr("2 schnelle", "2 quick"), tone: "peach" },
    { hi: rHi, x: 218, sym: "○", cap: tr("Pause", "Rest"), tone: "lilac" }
  ];
  return `
    <svg class="ex-lens-svg" viewBox="0 0 264 114" role="img" aria-hidden="true" dir="ltr">
      ${cols.map(c => `
        <g opacity="${anyHi && !c.hi ? 0.3 : 1}">
          <rect x="${c.x - 36}" y="18" width="72" height="62" rx="13"
                fill="${c.hi ? `var(--${c.tone}-soft)` : "var(--surface-warm)"}"
                stroke="var(--${c.tone}-strong)" stroke-width="${c.hi ? 2.2 : 1.3}"/>
          <text x="${c.x}" y="55" text-anchor="middle" fill="var(--${c.tone}-strong)" font-family="'Lauscher Sans', sans-serif" font-size="16" font-weight="700">${c.sym}</text>
          <text x="${c.x}" y="99" text-anchor="middle" fill="var(--${c.tone}-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${escapeHtml(c.cap)}</text>
        </g>
      `).join("")}
    </svg>
  `;
}

function buildTutorialSoundstageSvg(activeKind = "overview") {
  const lHi = activeKind === "left";
  const cHi = activeKind === "center";
  const rHi = activeKind === "right";
  const anyHi = lHi || cHi || rHi;
  const lblL = escapeHtml(tr("Links", "Left"));
  const lblC = escapeHtml(tr("Mitte", "Center"));
  const lblR = escapeHtml(tr("Rechts", "Right"));
  return `
    <svg class="ex-lens-svg" viewBox="0 0 264 118" role="img" aria-hidden="true" dir="ltr">
      <path d="M30 96 A102 82 0 0 1 234 96" fill="none" stroke="var(--border-strong)" stroke-width="2.4" stroke-dasharray="5 4"/>
      <line x1="132" y1="14" x2="132" y2="96" stroke="var(--border-soft)" stroke-width="1.5"/>
      <g opacity="${anyHi && !lHi ? 0.28 : 1}">
        <circle cx="52" cy="70" r="${lHi ? 14 : 11}" fill="var(--peach-strong)"/>
        <text x="52" y="104" text-anchor="middle" fill="var(--peach-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${lblL}</text>
      </g>
      <g opacity="${anyHi && !cHi ? 0.28 : 1}">
        <circle cx="132" cy="28" r="${cHi ? 14 : 11}" fill="var(--sage-strong)"/>
        <text x="132" y="104" text-anchor="middle" fill="var(--sage-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${lblC}</text>
      </g>
      <g opacity="${anyHi && !rHi ? 0.28 : 1}">
        <circle cx="212" cy="70" r="${rHi ? 14 : 11}" fill="var(--lilac-strong)"/>
        <text x="212" y="104" text-anchor="middle" fill="var(--lilac-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${lblR}</text>
      </g>
    </svg>
  `;
}

function buildTutorialProductionSvg(activeKind = "overview", isEq = false) {
  if (isEq) {
    const flatHi = activeKind === "flat";
    const warmHi = activeKind === "warm";
    const brightHi = activeKind === "bright";
    const curve = warmHi
      ? "M20 72 Q68 72 86 30 Q106 72 146 72 L244 72"
      : (brightHi
          ? "M20 72 L144 72 Q178 72 198 30 Q218 72 244 72"
          : "M20 72 L244 72");
    const color = warmHi ? "var(--peach-strong)" : (brightHi ? "var(--lilac-strong)" : "var(--sage-strong)");
    const cap = warmHi
      ? tr("Wärme-Boost (250 Hz)", "Warmth boost (250 Hz)")
      : (brightHi ? tr("Präsenz-Boost (4 kHz)", "Presence boost (4 kHz)") : (flatHi ? tr("Neutral (Flat)", "Neutral (Flat)") : tr("Bass · Mitten · Höhen", "Bass · Mids · Highs")));
    return `
      <svg class="ex-lens-svg" viewBox="0 0 264 114" role="img" aria-hidden="true" dir="ltr">
        <line x1="20" y1="72" x2="244" y2="72" stroke="var(--border-strong)" stroke-width="1.5" stroke-dasharray="4 4"/>
        <path d="${curve}" fill="none" stroke="${color}" stroke-width="3.2" stroke-linecap="round"/>
        <text x="132" y="102" text-anchor="middle" fill="${color}" font-family="'Lauscher Sans', sans-serif" font-size="10" font-weight="700">${escapeHtml(cap)}</text>
      </svg>
    `;
  }

  // Sinuston: tief (weite Welle) vs. hoch (enge Welle)
  const lowHi = activeKind === "low";
  const midHi = activeKind === "mid";
  const highHi = activeKind === "high";
  const lblLow = escapeHtml(tr("Tief · Bass (125 Hz)", "Low · Bass (125 Hz)"));
  const lblHigh = escapeHtml(tr("Hoch · Brillant (4 kHz)", "High · Bright (4 kHz)"));
  return `
    <svg class="ex-lens-svg" viewBox="0 0 264 114" role="img" aria-hidden="true" dir="ltr">
      <g opacity="${highHi ? 0.25 : 1}">
        <path d="M22 36 Q62 12 102 36 T182 36 T242 36" fill="none" stroke="var(--peach-strong)" stroke-width="3" stroke-linecap="round"/>
        <text x="132" y="54" text-anchor="middle" fill="var(--peach-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.2" font-weight="700">${lblLow}</text>
      </g>
      <g opacity="${lowHi ? 0.25 : 1}">
        <path d="M22 80 Q32 64 42 80 T62 80 T82 80 T102 80 T122 80 T142 80 T162 80 T182 80 T202 80 T222 80 T242 80" fill="none" stroke="${midHi ? "var(--sage-strong)" : "var(--lilac-strong)"}" stroke-width="2.6" stroke-linecap="round"/>
        <text x="132" y="104" text-anchor="middle" fill="${midHi ? "var(--sage-strong)" : "var(--lilac-strong)"}" font-family="'Lauscher Sans', sans-serif" font-size="9.2" font-weight="700">${lblHigh}</text>
      </g>
    </svg>
  `;
}

function getModesDemoVariant(ex) {
  const t = String(ex?.type || "");
  if (t === "modes-char") return "char";
  if (t === "modes-cadence") return "cadence";
  return "scale";
}

function buildTutorialModesSvg(activeKind = "overview", variant = "scale") {
  const ionHi = activeKind === "ionian";
  const aeoHi = activeKind === "aeolian";
  const lydHi = activeKind === "lydian";
  const anyHi = ionHi || aeoHi || lydHi;
  const subLbl = variant === "char"
    ? tr("1 Farbton verändert die Stimmung", "1 color tone shifts the mood")
    : (variant === "cadence"
        ? tr("2 Akkorde im Pendel über dem Grundton", "2 alternating chords over the root")
        : tr("Gleicher Grundton · andere Klangfarbe", "Same root · different color"));
  const cols = [
    { hi: ionHi, x: 46, title: tr("Hell", "Bright"), sub: tr("Ionisch", "Ionian"), tone: "sage" },
    { hi: aeoHi, x: 132, title: tr("Ernst", "Dark"), sub: tr("Äolisch", "Aeolian"), tone: "lilac" },
    { hi: lydHi, x: 218, title: variant === "cadence" ? tr("Cool", "Cool") : tr("Magisch", "Dreamy"), sub: variant === "cadence" ? tr("Dorisch", "Dorian") : tr("Lydisch", "Lydian"), tone: "peach" }
  ];
  return `
    <svg class="ex-lens-svg" viewBox="0 0 264 116" role="img" aria-hidden="true" dir="ltr">
      <text x="132" y="15" text-anchor="middle" fill="var(--raccoon-muted)" font-family="'Lauscher Sans', sans-serif" font-size="9" font-weight="700">${escapeHtml(subLbl)}</text>
      ${cols.map(c => `
        <g opacity="${anyHi && !c.hi ? 0.3 : 1}">
          <rect x="${c.x - 36}" y="24" width="72" height="66" rx="13"
                fill="${c.hi ? `var(--${c.tone}-soft)` : "var(--surface-warm)"}"
                stroke="var(--${c.tone}-strong)" stroke-width="${c.hi ? 2.2 : 1.3}"/>
          <text x="${c.x}" y="52" text-anchor="middle" fill="var(--${c.tone}-strong)" font-family="'Lauscher Sans', sans-serif" font-size="11.5" font-weight="700">${escapeHtml(c.title)}</text>
          <text x="${c.x}" y="72" text-anchor="middle" fill="var(--raccoon-muted)" font-family="'Lauscher Sans', sans-serif" font-size="9.2" font-weight="700">${escapeHtml(c.sub)}</text>
        </g>
      `).join("")}
    </svg>
  `;
}

// ---------- KURATIERTE PARADEBEISPIELE WELLE 3 ----------

function buildCuratedRhythmDictDemoExercise(baseEx) {
  // Die Einführung erklärt den Grundbaustein am Viertelpuls im 4/4-Takt.
  const level = baseEx?.level || getExerciseModeCurrentLevel("rhythm-dictation");
  const lvl = RHYTHM_BAR_LEVELS[level] ? 1 : level;
  const pool = lvl === level && Array.isArray(baseEx?.choices) && baseEx.choices.length
    ? [...baseEx.choices]
    : (RHYTHM_DICTATION_LEVELS[lvl] || RHYTHM_DICTATION_LEVELS[1]);
  const pick = (wanted, fallbackIdx) => pool.includes(wanted) ? wanted : pool[Math.min(fallbackIdx, pool.length - 1)];
  const pattern = [pick("quarter", 0), pick("eighth2", 1), pick("rest", 2), pick("quarter", 0)];
  const rhythmSlots = pattern.map((cellKey, idx) => ({
    index: idx,
    cellKey,
    cell: getLocalizedRhythmCell(cellKey),
    solved: false
  }));
  return {
    type: "rhythm-dictation",
    isTutorialDemo: true,
    level: lvl,
    keyName: "4/4",
    targetIndex: 0,
    targetItem: rhythmSlots[0].cell,
    rhythmSlots,
    rhythmStep: 0,
    bars: rhythmSlots.map((_, i) => ({ symbol: "?", short: `${tr("Schlag", "Beat")} ${i + 1}`, label: `${tr("Schlag", "Beat")} ${i + 1}` })),
    choices: pool
  };
}

function buildCuratedProductionDemoExercise(baseEx) {
  const isEq = baseEx?.type === "prod-eq-noise";
  if (isEq) {
    const lvl = baseEx?.level || state?.settings?.prodEqNoiseDifficulty || 1;
    const cfg = PROD_EQ_NOISE_LEVELS[lvl] || PROD_EQ_NOISE_LEVELS[1];
    const choices = Array.isArray(baseEx?.choices) && baseEx.choices.length ? [...baseEx.choices] : [...cfg.choices];
    const chosenKey = choices.includes("1000") ? "1000" : (choices.includes("4000") ? "4000" : choices[0]);
    const targetDef = getLocalizedProdFreq(chosenKey) || getLocalizedProdFreq("1000");
    return {
      type: "prod-eq-noise",
      isTutorialDemo: true,
      level: lvl,
      levelLabel: getLocalizedProdLevelLabel("eq", lvl),
      boostDb: cfg.boostDb,
      q: cfg.q,
      noiseBypassed: false,
      keyName: formatEqParamsLabel(cfg.boostDb, cfg.q),
      targetIndex: 1,
      targetItem: { ...targetDef, key: chosenKey, displayMain: targetDef.symbol },
      bars: [
        { symbol: "Flat", short: tr("Original-Noise", "Original Noise"), label: tr("Klicken für Flat-Vergleich (Bypass)", "Click for Flat A/B comparison (Bypass)"), key: "ref" },
        { symbol: targetDef.symbol, short: targetDef.short, label: targetDef.label, key: chosenKey }
      ],
      choices,
      reviewScope: "prod-eq-noise",
      reviewKey: chosenKey
    };
  }

  const lvl = baseEx?.level || state?.settings?.prodToneDifficulty || 1;
  const cfg = PROD_TONE_LEVELS[lvl] || PROD_TONE_LEVELS[1];
  const choices = Array.isArray(baseEx?.choices) && baseEx.choices.length ? [...baseEx.choices] : [...cfg.choices];
  const chosenKey = choices.includes("1000") ? "1000" : choices[Math.floor(choices.length / 2)];
  const targetDef = getLocalizedProdFreq(chosenKey) || getLocalizedProdFreq("1000");
  return {
    type: "prod-tone",
    isTutorialDemo: true,
    level: lvl,
    levelLabel: getLocalizedProdLevelLabel("tone", lvl),
    keyName: tr("Sinuston", "Sine Wave"),
    targetIndex: 0,
    targetItem: { ...targetDef, key: chosenKey, displayMain: targetDef.symbol },
    bars: [{ symbol: targetDef.symbol, short: targetDef.short, label: targetDef.label, key: chosenKey }],
    choices,
    reviewScope: "prod-tone",
    reviewKey: chosenKey
  };
}

function buildCuratedMelodyDemoExercise(baseEx) {
  if (baseEx?.type === "melody" && Array.isArray(baseEx.melodySlots) && baseEx.melodySlots.length) {
    const cloneSlots = baseEx.melodySlots.map(s => ({
      ...s,
      pitchSolved: false,
      rhythmSolved: baseEx.melodyStyle !== "dictation",
      solved: false
    }));
    return {
      ...baseEx,
      isTutorialDemo: true,
      melodySlots: cloneSlots,
      melodyStep: 0,
      bars: cloneSlots
    };
  }
  generateMelodyExercise(60);
  return { ...state.currentExercise, isTutorialDemo: true };
}

function buildCuratedModesDemoExercise(baseEx) {
  if (baseEx && String(baseEx.type || "").startsWith("modes-")) {
    return { ...baseEx, isTutorialDemo: true };
  }
  generateModesScaleExercise();
  return { ...state.currentExercise, isTutorialDemo: true };
}

function buildCuratedSoundstageDemoExercise(baseEx) {
  if (baseEx?.type === "prod-soundstage" && baseEx.arrangement) {
    return { ...baseEx, isTutorialDemo: true, solved: false };
  }
  if (typeof generateProdSoundstageExercise === "function") generateProdSoundstageExercise();
  return { ...state.currentExercise, isTutorialDemo: true, solved: false };
}

// ---------- WELLE-3-REZEPTE IN TUTORIAL_RECIPES EINTRAGEN ----------

Object.assign(TUTORIAL_RECIPES, {
  melody: {
    groupId: "melody",
    title: () => tr("Melodie verstehen", "Understanding Melody"),
    lens: {
      ideaTitle: () => tr("Melodie wie eine Kurve hören", "Hear melody as a shape"),
      ideaText: () => tr(
        "Statt einzelner isolierter Töne hörst du eine kleine Bewegung: Geht die Melodie hoch, bleibt sie liegen oder fällt sie wieder ab?",
        "Instead of isolated notes, hear a small shape: does the melody rise, stay put, or drop back down?"
      ),
      ideaMascotNote: () => tr(
        "Summe die kurze Melodie einmal im Kopf nach – dann finden deine Finger die Tasten viel leichter!",
        "Hum the short melody once in your head — your fingers will find the keys much faster!"
      ),
      ideaSvg: () => buildTutorialMelodySvg("overview", false),
      contrastTitle: () => tr("Aufwärts vs. Abwärts hören!", "Hear Up vs. Down!"),
      contrastHint: () => tr(
        "Tippe beide Mini-Melodien an und verfolge die Bewegung mit dem Ohr.",
        "Tap both mini-melodies and follow the movement with your ear."
      ),
      contrastDoneHint: () => tr(
        "Super! Genau diese Bewegungsrichtung ist dein Kompass für jede Melodie.",
        "Great! That exact direction is your compass for every melody."
      ),
      contrastSvg: (activeId) => buildTutorialMelodySvg(activeId || "overview", false),
      contrastOptions: () => [
        {
          id: "up",
          tone: "sage",
          title: tr("Aufwärts (Do – Re – Mi)", "Ascending (Do – Re – Mi)"),
          sub: tr("steigt Schritt für Schritt", "steps upward"),
          play: () => {
            if (!audioEngine?.isInitialized) return;
            ["C4", "D4", "E4"].forEach((n, i) => {
              scheduleTutorialTimer(() => audioEngine.playStep([n], 0.55, null, "interval"), i * 380);
            });
          }
        },
        {
          id: "down",
          tone: "peach",
          title: tr("Abwärts (Mi – Re – Do)", "Descending (Mi – Re – Do)"),
          sub: tr("fällt zurück nach Hause", "steps back home"),
          play: () => {
            if (!audioEngine?.isInitialized) return;
            ["E4", "D4", "C4"].forEach((n, i) => {
              scheduleTutorialTimer(() => audioEngine.playStep([n], 0.55, null, "interval"), i * 380);
            });
          }
        }
      ],
      trickTitle: () => tr("Dein Melodie-Trick", "Your melody trick"),
      tricks: () => [
        tr("Erst den Startton finden: Ist Ton 1 das „Zuhause“ (Do) oder startet es höher?", "Find note 1 first: does it start on “home” (Do) or higher up?"),
        tr("Dann Schritt für Schritt: Geht der nächste Ton hoch, runter oder bleibt er gleich?", "Then step by step: does the next note go up, down, or stay the same?")
      ],
      startCta: () => tr("▶ 1× gemeinsam nachspielen", "▶ Play 1× together")
    },
    buildCuratedExample: buildCuratedMelodyDemoExercise,
    guided: {
      mode: "multi-keyboard",
      listenTitle: () => tr("Erst die ganze Melodie hören", "Hear the whole melody first"),
      listenText: () => tr(
        "Hör dir die kurze Melodie an und merke dir die Bewegung – gleich spielst du sie Ton für Ton selbst nach!",
        "Listen to the short melody and remember its shape — next you’ll play it back note by note!"
      ),
      actTitle: (ex, ms) => tf("Ton {n} von {tot} – tippe die Taste!", "Note {n} of {tot} — tap the key!", { n: (ms?.index || 0) + 1, tot: ms?.total || 4 }),
      actText: (lbl, ex, ms) => {
        const slot = ms?.slots?.[ms.index];
        const sName = slot ? getSolfegeDisplayLabel(slot.syllable) : "";
        return tf("Tippe unten auf die grün leuchtende Taste ({name}).", "Tap the glowing green key below ({name}).", { name: sName });
      },
      doneTitle: () => tr("Melodie nachgespielt ✓", "Melody played back ✓"),
      doneText: () => tr("Klasse! Gleich starten 2 Aufgaben mit kleinen Stützrädern.", "Great! Next up are 2 tasks with gentle training wheels.")
    },
    scaffold: {
      anchorText: () => tr("Achte auf die Richtung: hoch, runter oder gleicher Ton?", "Follow the contour: up, down, or same note?"),
      tipText: (ex) => {
        const slot = ex?.melodySlots?.[ex.melodyStep || 0];
        if (!slot) return tr("Tipp: Summe die Melodie kurz nach und starte mit Ton 1.", "Tip: Hum the melody once and start with note 1.");
        return tf("Tipp: Der nächste gesuchte Ton liegt bei {name}.", "Tip: The next target note is around {name}.", { name: getSolfegeDisplayLabel(slot.syllable) });
      },
      ahaText: () => tr("Toll nachgespielt! Melodien als Kurve hören macht alles leichter.", "Great playback! Hearing melodies as shapes makes everything easier.")
    }
  },

  "melody-dictation": {
    groupId: "melody-dictation",
    title: () => tr("Melodie-Diktat verstehen", "Understanding Melody Dictation"),
    lens: {
      ideaTitle: () => tr("Tonhöhe + Dauer zusammen", "Pitch + length together"),
      ideaText: () => tr(
        "Im Melodie-Diktat bestimmst du für jeden Ton zwei Dinge: zuerst die Taste (Tonhöhe) und danach die Länge (kurzer oder langer Ton).",
        "In melody dictation you pick two things per note: first its key (pitch), then its length (short or long note)."
      ),
      ideaMascotNote: () => tr(
        "Keine Hektik – du arbeitest ganz in Ruhe einen Ton nach dem anderen ab!",
        "No rush — you work through one note at a time at your own pace!"
      ),
      ideaSvg: () => buildTutorialMelodySvg("overview", true),
      contrastTitle: () => tr("Kurz vs. Lang vergleichen!", "Compare Short vs. Long!"),
      contrastHint: () => tr(
        "Hör den Unterschied zwischen zwei kurzen Vierteln und einer langen Halben.",
        "Hear the difference between two short quarters and one long half note."
      ),
      contrastDoneHint: () => tr(
        "Genau! Erst die Taste tippen, dann die passende Dauer wählen.",
        "Exactly! Tap the key first, then pick the matching note length."
      ),
      contrastSvg: (activeId) => buildTutorialMelodySvg(activeId || "overview", true),
      contrastOptions: () => [
        {
          id: "short",
          tone: "peach",
          title: tr("Kurz · Viertel (♩ ♩)", "Short · Quarters (♩ ♩)"),
          sub: tr("1 Schlag pro Ton", "1 beat per note"),
          play: () => {
            if (!audioEngine?.isInitialized) return;
            audioEngine.playStep(["C4"], 0.42, null, "interval");
            scheduleTutorialTimer(() => audioEngine.playStep(["E4"], 0.42, null, "interval"), 460);
          }
        },
        {
          id: "long",
          tone: "sage",
          title: tr("Lang · Halbe (𝅗𝅥)", "Long · Half note (𝅗𝅥)"),
          sub: tr("klingt 2 Schläge aus", "holds for 2 beats"),
          play: () => {
            if (audioEngine?.isInitialized) audioEngine.playStep(["G4"], 1.15, null, "interval");
          }
        }
      ],
      trickTitle: () => tr("Dein Diktat-Trick", "Your dictation trick"),
      tricks: () => [
        tr("Erst Tonhöhe, dann Dauer: Tippe für jeden Platz zuerst die Klaviatur-Taste.", "Pitch first, length second: tap the piano key for each slot first."),
        tr("Im Puls zählen: Bleibt der Ton nur 1 Schlag kurz oder hält er 2 Schläge?", "Count with the pulse: does the note last 1 beat or hold for 2?")
      ],
      startCta: () => tr("▶ 1× gemeinsam diktieren", "▶ Try 1× together")
    },
    buildCuratedExample: buildCuratedMelodyDemoExercise,
    guided: {
      mode: "multi-keyboard",
      listenTitle: () => tr("Erst Melodie & Rhythmus hören", "Hear melody & rhythm first"),
      listenText: () => tr(
        "Hör auf beides: wohin sich die Töne bewegen und welche Töne kurz oder lang sind!",
        "Listen to both: where the notes move and which ones are short or long!"
      ),
      actTitle: (ex, ms) => ms?.subStep === "rhythm"
        ? tf("Ton {n}/{tot} · Jetzt den Notenwert!", "Note {n}/{tot} — now pick the length!", { n: (ms?.index || 0) + 1, tot: ms?.total || 4 })
        : tf("Ton {n}/{tot} · Erst die Taste!", "Note {n}/{tot} — first tap the key!", { n: (ms?.index || 0) + 1, tot: ms?.total || 4 }),
      actText: (lbl, ex, ms) => ms?.subStep === "rhythm"
        ? tr("Tippe unten auf den grün leuchtenden Notenwert für diesen Ton.", "Tap the glowing note length button below for this note.")
        : tr("Tippe zuerst auf die grün leuchtende Taste auf der Klaviatur.", "First tap the glowing green key on the keyboard."),
      doneTitle: () => tr("Diktat gelöst ✓", "Dictation solved ✓"),
      doneText: () => tr("Klasse! Gleich starten 2 Aufgaben mit kleinen Stützrädern.", "Great! Next up are 2 tasks with gentle training wheels.")
    },
    scaffold: {
      anchorText: () => tr("Pro Ton erst Taste antippen, dann den Notenwert wählen.", "Per note: tap the key first, then pick the note value."),
      tipText: (ex) => {
        const slot = ex?.melodySlots?.[ex.melodyStep || 0];
        if (!slot) return tr("Tipp: Höre die Phrase ruhig nochmal im Ganzen an.", "Tip: Replay the whole phrase calmly once more.");
        return tf("Tipp: Ton {n} ist {name}.", "Tip: Note {n} is {name}.", { n: (ex.melodyStep || 0) + 1, name: getSolfegeDisplayLabel(slot.syllable) });
      },
      ahaText: () => tr("Stark! Tonhöhe und Rhythmus verbinden ist echte Profiarbeit.", "Awesome! Linking pitch and rhythm is real ear-training magic.")
    }
  },

  "rhythm-dictation": {
    groupId: "rhythm-dictation",
    title: () => tr("Rhythmus-Diktat verstehen", "Understanding Rhythm Dictation"),
    lens: {
      ideaTitle: () => tr("4 Zählzeiten wie Bausteine", "4 beats like building blocks"),
      ideaText: () => tr(
        "Ein 4/4-Takt besteht aus 4 einzelnen Zählzeiten. Für jede Zählzeit hörst du genau einen Baustein: 1 Schlag, 2 schnelle Schläge oder eine Pause.",
        "A 4/4 bar has 4 individual beats. Each beat holds one block: 1 hit, 2 quick hits, or a rest."
      ),
      ideaMascotNote: () => tr(
        "Im Diktat setzt du die 4 Bausteine einfach der Reihe nach zusammen – wie ein kleines Puzzle!",
        "In dictation you simply snap the 4 blocks together in order — like a mini puzzle!"
      ),
      ideaSvg: () => buildTutorialRhythmDictSvg("overview"),
      contrastTitle: () => tr("Die 3 Grund-Bausteine hören!", "Hear the 3 basic blocks!"),
      contrastHint: () => tr(
        "Hör jeden Baustein über dem ruhigen Puls – besonders die Pause (Stille) fällt so sofort auf!",
        "Hear each block over a steady pulse — especially the rest (silence) stands out immediately!"
      ),
      contrastDoneHint: () => tr(
        "Genau! Mit diesen Bausteinen baust du gleich deinen ersten ganzen Takt.",
        "Exactly! With these blocks you’ll assemble your first full bar right away."
      ),
      contrastSvg: (activeId) => buildTutorialRhythmDictSvg(activeId || "overview"),
      contrastOptions: () => {
        const bMs = 540;
        const playBlock = (offsets) => {
          if (!audioEngine?.isInitialized) return;
          const evs = [
            [0, "accent", 0.55],
            [bMs, "tick", 0.42],
            [bMs * 2, "tick", 0.42]
          ];
          offsets.forEach(off => evs.push([Math.round((1 + off) * bMs), "clave", 0.96]));
          audioEngine.playRhythmSequence(evs, audioEngine.getAudioTime() + 0.04);
        };
        return [
          { id: "quarter", tone: "sage", title: tr("Viertel (1 Schlag)", "Quarter (1 hit)"), sub: tr("genau auf dem Puls", "right on the beat"), play: () => playBlock([0]) },
          { id: "eighth2", tone: "peach", title: tr("2 Achtel (2 schnelle)", "2 Eighths (2 quick)"), sub: tr("doppelt so schnell", "twice as fast"), play: () => playBlock([0, 0.5]) },
          { id: "rest", tone: "lilac", title: tr("Pause (Stille im Puls)", "Rest (silence on beat)"), sub: tr("der Puls läuft weiter!", "pulse keeps going!"), play: () => playBlock([]) }
        ];
      },
      trickTitle: () => tr("Dein Diktat-Trick", "Your dictation trick"),
      tricks: () => [
        tr("Schlag für Schlag denken: Konzentriere dich erst auf Schlag 1, dann auf Schlag 2 …", "Think beat by beat: focus on beat 1 first, then beat 2…"),
        tr("Pausen hören: Wenn es auf einem Schlag still bleibt, gehört dort die Pause hin.", "Hear rests: when a beat stays silent while the pulse ticks, that’s a rest.")
      ],
      startCta: () => tr("▶ 1× gemeinsam puzzeln", "▶ Build 1 bar together")
    },
    buildCuratedExample: buildCuratedRhythmDictDemoExercise,
    guided: {
      mode: "multi-tiles",
      listenTitle: () => tr("Erst den ganzen Takt hören", "Hear the whole bar first"),
      listenText: () => tr(
        "Nach dem Einzähler hörst du die 4 Zählzeiten – gleich trägst du sie Schritt für Schritt unten ein!",
        "After the count-in you hear all 4 beats — next you’ll fill them in step by step below!"
      ),
      actTitle: (ex, ms) => tf("Schlag {n} von {tot} – tippe die Kachel!", "Beat {n} of {tot} — tap the tile!", { n: (ms?.index || 0) + 1, tot: ms?.total || 4 }),
      actText: (lbl, ex, ms) => {
        const slot = ms?.slots?.[ms.index];
        return tf("Auf Schlag {n} gehört „{cell}“ – tippe die leuchtende Kachel unten!", "Beat {n} is “{cell}” — tap the glowing tile below!", { n: (ms?.index || 0) + 1, cell: slot?.cell?.short || "" });
      },
      doneTitle: () => tr("4 / 4 Bausteine gesetzt ✓", "4 / 4 blocks placed ✓"),
      doneText: () => tr("Super! Gleich starten 2 Aufgaben mit kleinen Stützrädern.", "Awesome! Next up are 2 tasks with gentle training wheels.")
    },
    scaffold: {
      anchorText: ex => ex?.byBar ? getRhythmBarPrompt() : tr("Zähle leise 1 – 2 – 3 – 4 mit und prüfe jeden Schlag einzeln.", "Count 1 – 2 – 3 – 4 softly and check one beat at a time."),
      tipText: (ex) => {
        const slot = ex?.rhythmSlots?.[ex.rhythmStep || 0];
        if (!slot || ex.byBar) return tr("Tipp: Spiele den Takt ruhig noch einmal ab.", "Tip: Replay the bar once more.");
        const hits = (slot.cell?.offsets || []).length;
        if (hits === 0) return tr("Tipp: Auf dieser Zählzeit bleibt es still (Pause)!", "Tip: This beat stays silent (rest)!");
        return tf("Tipp: Auf dieser Zählzeit hörst du {n} Schlag/Schläge.", "Tip: On this beat you hear {n} hit(s).", { n: hits });
      },
      ahaText: () => tr("Klasse gelöst! So liest und schreibst du Rhythmen bald im Schlaf.", "Nicely solved! Soon you’ll read and write rhythms effortlessly.")
    }
  },

  soundstage: {
    groupId: "soundstage",
    title: () => tr("Stereobild verstehen", "Understanding Soundstage"),
    lens: {
      ideaTitle: () => tr("Wo steht das Instrument?", "Where does the instrument sit?"),
      ideaText: (ex) => (ex?.level || 1) === 4
        ? tr(
            "Stell dir eine echte Band auf einer Halbkreis-Bühne vor. Mit Kopfhörern hörst du genau, ob ein Instrument links, in der Mitte oder rechts steht – hier ordnest du gleich 3 Instrumente zu.",
            "Picture a real band on a semicircle stage. With headphones you hear whether an instrument sits left, center, or right — here you place 3 instruments."
          )
        : tr(
            "Stell dir eine echte Band auf einer Halbkreis-Bühne vor. Mit Kopfhörern hörst du sofort, ob das gesuchte Instrument eher links, in der Mitte oder rechts steht.",
            "Picture a real band on a semicircle stage. With headphones you immediately hear whether the target instrument sits left, center, or right."
          ),
      ideaMascotNote: () => tr(
        "Am besten mit Kopfhörern üben – auf Handylautsprechern ist Stereo kaum hörbar!",
        "Headphones make a huge difference — phone speakers barely show stereo width!"
      ),
      ideaSvg: () => buildTutorialSoundstageSvg("overview"),
      contrastTitle: () => tr("Links · Mitte · Rechts spüren!", "Feel Left · Center · Right!"),
      contrastHint: () => tr(
        "Tippe alle drei Positionen an und prüfe, ob deine Kopfhörer richtig sitzen!",
        "Tap all three positions and check that your headphones sit the right way!"
      ),
      contrastDoneHint: () => tr(
        "Super! Genau so verteilen sich auch die Instrumente im echten Band-Mix.",
        "Great! That’s exactly how the instruments spread across the real band mix."
      ),
      contrastSvg: (activeId) => buildTutorialSoundstageSvg(activeId || "overview"),
      contrastOptions: () => [
        { id: "left", tone: "peach", title: tr("Links (L)", "Left (L)"), sub: tr("linkes Ohr", "left ear"), play: () => playTutorialPannedPing(-0.92) },
        { id: "right", tone: "lilac", title: tr("Rechts (R)", "Right (R)"), sub: tr("rechtes Ohr", "right ear"), play: () => playTutorialPannedPing(0.92) },
        { id: "center", tone: "sage", title: tr("Mitte (C)", "Center (C)"), sub: tr("genau zwischen beiden Ohren", "right between both ears"), play: () => playTutorialPannedPing(0) }
      ],
      trickTitle: () => tr("Dein Stereo-Trick", "Your stereo trick"),
      tricks: () => [
        tr("Augen kurz schließen: Zeige gedanklich mit dem Finger dorthin, woher das Instrument kommt.", "Close your eyes briefly: mentally point to where the instrument comes from."),
        tr("Klangfarbe isolieren: Blende die übrige Band aus und folge nur dem gesuchten Instrument.", "Isolate the timbre: tune out the rest of the band and follow only the target instrument.")
      ],
      startCta: () => tr("▶ 1× gemeinsam orten", "▶ Locate 1× together")
    },
    buildCuratedExample: buildCuratedSoundstageDemoExercise,
    guided: {
      mode: "soundstage",
      playPrompt: (ex) => {
        if (ex?.arrangement && audioEngine?.isInitialized) {
          audioEngine.playSoundstageMix(ex.arrangement, { soloTrackId: null, focusTrackId: null });
        }
      },
      extraListenAction: {
        label: () => tr("Solo hören", "Hear solo"),
        onClick: (ex) => {
          if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
          if (typeof stopPlayback === "function") stopPlayback({ preserveStage: true });
          if (ex?.arrangement && audioEngine?.isInitialized) {
            audioEngine.playSoundstageMix(ex.arrangement, { soloTrackId: ex.targetInstrumentId, focusTrackId: null });
          }
        }
      },
      listenTitle: () => tr("Erst den Band-Mix hören", "Listen to the band mix first"),
      listenText: (ex) => {
        const inst = typeof getSoundstageInstrumentLabel === "function" ? getSoundstageInstrumentLabel(ex?.targetInstrumentId) : "";
        return (ex?.level || 1) === 4
          ? tr("Hör in den ganzen Mix hinein und achte auf die Positionen der 3 gesuchten Instrumente.", "Listen across the whole mix and spot where the 3 target instruments sit.")
          : tf("Achte im Mix auf „{inst}“ – probier gern auch „Solo hören“!", "Focus on “{inst}” in the mix — try “Hear solo” too!", { inst });
      },
      actTitle: () => tr("Jetzt du – bestätige die Position!", "Your turn — confirm the position!"),
      actText: (lbl, ex) => (ex?.level || 1) >= 3
        ? tf("Die Position ist bei {lbl} eingestellt – tippe unten auf den grün leuchtenden Knopf!", "Position is set to {lbl} — tap the glowing green button below!", { lbl })
        : tf("Das Instrument sitzt bei {lbl} – tippe unten selbst auf die grün leuchtende Zone!", "The instrument sits at {lbl} — tap the glowing green zone below yourself!", { lbl }),
      doneTitle: () => tr("Sauber geortet ✓", "Located cleanly ✓"),
      doneText: () => tr("Hör es noch einmal solo! Gleich starten 2 Aufgaben mit kleinen Stützrädern.", "Hear it solo once more! Next up are 2 tasks with gentle training wheels."),
      playConfirmation: (ex) => {
        if (ex?.arrangement && audioEngine?.isInitialized) {
          audioEngine.playSoundstageMix(ex.arrangement, {
            soloTrackId: (ex.level || 1) === 4 ? null : ex.targetInstrumentId,
            focusTrackId: null
          });
        }
      }
    },
    scaffold: {
      anchorText: () => tr("Fokussiere dich nur auf das gesuchte Instrument – links, Mitte oder rechts?", "Focus only on the target instrument — left, center, or right?"),
      tipText: (ex) => {
        const pct = Number(ex?.targetItem?.pct || 0);
        if (Math.abs(pct) <= 12) return tr("Tipp: Das Instrument steht sehr mittig im Stereobild.", "Tip: The instrument sits very close to the center.");
        return pct < 0
          ? tr("Tipp: Achte auf dein linkes Ohr – das Instrument liegt links der Mitte.", "Tip: Focus on your left ear — the instrument sits left of center.")
          : tr("Tipp: Achte auf dein rechtes Ohr – das Instrument liegt rechts der Mitte.", "Tip: Focus on your right ear — the instrument sits right of center.");
      },
      ahaText: () => tr("Stark geortet! Mit dem Solo-Vergleich schärfst du dein Panorama-Gehör enorm.", "Great placement! Comparing with solo sharpens your stereo ear fast.")
    }
  },

  production: {
    groupId: "production",
    title: (ex) => ex?.type === "prod-eq-noise"
      ? tr("EQ-Training verstehen", "Understanding EQ Training")
      : tr("Frequenzen verstehen", "Understanding Frequencies"),
    lens: {
      ideaTitle: (ex) => ex?.type === "prod-eq-noise"
        ? tr("Was macht ein EQ-Boost?", "What does an EQ boost do?")
        : tr("Was sind Frequenzen (Hz)?", "What are frequencies (Hz)?"),
      ideaText: (ex) => ex?.type === "prod-eq-noise"
        ? tr(
            "Rosa Rauschen enthält alle hörbaren Frequenzen gleichzeitig. Ein EQ hebt einen bestimmten Bereich an – wie eine Lupe auf Bass, Mitten oder Höhen.",
            "Pink noise holds all audible frequencies at once. An EQ lifts one specific band — like a magnifying glass on bass, mids, or highs."
          )
        : tr(
            "Frequenz (in Hertz) beschreibt einfach, wie tief oder hoch ein Ton schwingt: niedrige Zahlen = tiefer Bass, hohe Zahlen = heller, feiner Ton.",
            "Frequency (in Hertz) simply describes how low or high a tone vibrates: low numbers = deep bass, high numbers = bright, fine pitch."
          ),
      ideaMascotNote: (ex) => ex?.type === "prod-eq-noise"
        ? tr("Der direkte Wechsel zwischen Neutral (Flat) und EQ macht die Färbung sofort hörbar!", "Switching directly between Neutral (Flat) and EQ makes the color jump right out!")
        : tr("Verbinde Zahlen mit Klangwörtern: 125 Hz = warmes Brummen, 1 kHz = klarer Piepton, 4 kHz = sehr hell.", "Pair numbers with words: 125 Hz = warm hum, 1 kHz = clear beep, 4 kHz = very bright."),
      ideaSvg: (ex) => buildTutorialProductionSvg("overview", ex?.type === "prod-eq-noise"),
      contrastTitle: (ex) => ex?.type === "prod-eq-noise"
        ? tr("Flat vs. EQ-Boost hören!", "Hear Flat vs. EQ Boost!")
        : tr("Tief · Mitte · Hoch hören!", "Hear Low · Mid · High!"),
      contrastHint: (ex) => ex?.type === "prod-eq-noise"
        ? tr("Schalte zwischen Neutral, Wärme (250 Hz) und Präsenz (4 kHz) hin und her!", "Toggle between Neutral, Warmth (250 Hz), and Presence (4 kHz)!")
        : tr("Tippe alle drei Frequenzen an und spüre die gewaltigen Sprünge!", "Tap all three frequencies and feel the huge pitch range!"),
      contrastDoneHint: () => tr(
        "Super! Genau diese groben Bereiche helfen dir, jede Frequenz schnell einzuordnen.",
        "Great! Those broad zones help you place any frequency quickly."
      ),
      contrastSvg: (activeId, ex) => buildTutorialProductionSvg(activeId || "overview", ex?.type === "prod-eq-noise"),
      contrastOptions: (ex) => {
        if (ex?.type === "prod-eq-noise") {
          const playNoise = (bypassed, freqHz) => {
            if (!audioEngine?.isInitialized) return;
            audioEngine.startProductionNoiseLoop({ freqHz, q: 1.8, gainDb: 10, startBypassed: bypassed, maxDurationSec: 2.2 });
          };
          return [
            { id: "warm", tone: "peach", title: tr("Wärme (250 Hz)", "Warmth (250 Hz)"), sub: tr("voller, dumpfer", "fuller, warmer"), play: () => playNoise(false, 250) },
            { id: "bright", tone: "lilac", title: tr("Präsenz (4 kHz)", "Presence (4 kHz)"), sub: tr("scharf, zischend", "crisp, sizzly"), play: () => playNoise(false, 4000) },
            { id: "flat", tone: "sage", title: tr("Neutral (Flat · ohne EQ)", "Neutral (Flat · no EQ)"), sub: tr("dein Vergleichs-Anker", "your comparison anchor"), play: () => playNoise(true, 1000) }
          ];
        }
        return [
          { id: "low", tone: "peach", title: tr("Tief (125 Hz)", "Low (125 Hz)"), sub: tr("warmes Bass-Brummen", "warm bass hum"), play: () => { if (audioEngine?.isInitialized) audioEngine.playProductionTone(125, 0.9); } },
          { id: "high", tone: "lilac", title: tr("Hoch (4 kHz)", "High (4 kHz)"), sub: tr("feiner, heller Ton", "fine, bright tone"), play: () => { if (audioEngine?.isInitialized) audioEngine.playProductionTone(4000, 0.9); } },
          { id: "mid", tone: "sage", title: tr("Mitte (1 kHz)", "Mid (1 kHz)"), sub: tr("klarer Referenzton", "clear reference tone"), play: () => { if (audioEngine?.isInitialized) audioEngine.playProductionTone(1000, 0.9); } }
        ];
      },
      trickTitle: () => tr("Dein Studio-Trick", "Your studio trick"),
      tricks: (ex) => ex?.type === "prod-eq-noise"
        ? [
            tr("Immer A/B schalten: Tippe oben auf „Flat“, um kurz mit dem Original-Rauschen zu vergleichen.", "Always A/B switch: tap “Flat” above to briefly compare with original noise."),
            tr("Erst grob einordnen: Klingt der Boost dumpf/tief (Bass), nasal (Mitten) oder spitz/zischend (Höhen)?", "Sort broadly first: booming/warm (bass), nasal (mids), or crisp/hissy (highs)?")
          ]
        : [
            tr("1 kHz als Mitte merken: Alles darunter klingt wärmer, alles darüber immer spitzer.", "Anchor 1 kHz as center: everything below sounds warmer, everything above sharper."),
            tr("Oktaven verdoppeln die Zahl: 250 → 500 → 1000 → 2000 Hz sind jeweils eine Oktave!", "Octaves double the number: 250 → 500 → 1000 → 2000 Hz are each one octave!")
          ],
      startCta: () => tr("▶ 1× gemeinsam üben", "▶ Practice 1× together")
    },
    buildCuratedExample: buildCuratedProductionDemoExercise,
    guided: {
      mode: "tiles",
      extraListenAction: {
        label: (ex) => ex?.type === "prod-eq-noise" ? tr("Flat (Neutral) hören", "Hear Flat (Neutral)") : tr("1 kHz Anker", "1 kHz anchor"),
        onClick: (ex) => {
          if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
          if (typeof stopPlayback === "function") stopPlayback({ preserveStage: true });
          if (ex?.type === "prod-eq-noise" && audioEngine?.isInitialized) {
            audioEngine.startProductionNoiseLoop({ freqHz: ex.targetItem.freqHz, q: ex.q, gainDb: ex.boostDb, startBypassed: true, maxDurationSec: 2.0 });
          } else if (audioEngine?.isInitialized) {
            audioEngine.playProductionTone(1000, 0.85);
          }
        }
      },
      listenTitle: () => tr("Erst gemeinsam hören", "Listen together first"),
      listenText: (ex) => ex?.type === "prod-eq-noise"
        ? tr("Hör das Rauschen mit EQ-Boost – vergleiche gern kurz mit „Flat (Neutral)“!", "Hear the noise with EQ boost — compare briefly with “Flat (Neutral)” too!")
        : tr("Hör den Sinuston – liegt er tief, in der Mitte oder hoch?", "Hear the sine tone — is it low, mid, or high?"),
      actTitle: () => tr("Jetzt du – tippe die Frequenz!", "Your turn — tap the frequency!"),
      actText: (lbl, ex) => ex?.type === "chord-type-inversion"
        ? tf("Das war {lbl}! Tippe unten beide leuchtenden Kacheln an – Typ und Stellung.", "That was {lbl}! Tap both glowing tiles below – quality and inversion.", { lbl })
        : tf("Das war {lbl}! Tippe unten selbst auf die grün leuchtende Kachel.", "That was {lbl}! Tap the glowing green tile below yourself.", { lbl }),
      doneTitle: (lbl) => tf("{lbl} erkannt ✓", "Spotted {lbl} ✓", { lbl }),
      doneText: () => tr("Super! Gleich starten 2 Aufgaben mit kleinen Stützrädern.", "Awesome! Next up are 2 tasks with gentle training wheels."),
      playConfirmation: (ex) => {
        if (!audioEngine?.isInitialized) return;
        if (ex?.type === "prod-tone" && Number.isFinite(ex.targetItem?.freqHz)) {
          audioEngine.playProductionTone(ex.targetItem.freqHz, 0.85);
        }
      }
    },
    scaffold: {
      anchorText: (ex) => ex?.type === "prod-eq-noise"
        ? tr("Grob einordnen: warm/tief (Bass), nasal (Mitten) oder spitz (Höhen)?", "Sort broadly: warm/low (bass), nasal (mids), or crisp (highs)?")
        : tr("Vergleiche im Kopf mit 1 kHz (Mitte): tiefer oder höher?", "Compare mentally with 1 kHz (mid): lower or higher?"),
      tipText: (ex) => {
        const hz = Number(ex?.targetItem?.freqHz || 1000);
        if (hz <= 250) return tr("Tipp: Tiefer Bass-Bereich (≤ 250 Hz) – warm und voll.", "Tip: Low bass zone (≤ 250 Hz) — warm and full.");
        if (hz <= 1200) return tr("Tipp: Mittlerer Bereich (300 Hz – 1,2 kHz) – präsent oder leicht nasal.", "Tip: Midrange zone (300 Hz – 1.2 kHz) — present or slightly nasal.");
        return tr("Tipp: Oberer Höhen-Bereich (> 1,5 kHz) – hell, scharf oder zischend.", "Tip: High treble zone (> 1.5 kHz) — bright, sharp, or sizzly.");
      },
      ahaText: (ex) => tf("Starkes Studio-Ohr! Merke dir die Färbung von {lbl}.", "Sharp studio ear! Remember the color of {lbl}.", { lbl: ex?.targetItem?.symbol || "" })
    }
  },

  modes: {
    groupId: "modes",
    title: () => tr("Tonleitern & Modi verstehen", "Understanding Scales & Modes"),
    lens: {
      ideaTitle: (ex) => {
        const v = getModesDemoVariant(ex);
        if (v === "char") return tr("Der eine Charakterton", "The one signature color tone");
        if (v === "cadence") return tr("Modale Akkord-Pendel", "Modal chord vamps");
        return tr("Was sind Modi (Kirchentonarten)?", "What are musical modes?");
      },
      ideaText: (ex) => {
        const v = getModesDemoVariant(ex);
        if (v === "char") {
          return tr(
            "Jeder Modus hat einen typischen „Charakterton“ über dem Grundton – schon dieser eine Ton verleiht ihm seine ganz eigene Film-Stimmung.",
            "Every mode has one signature “color tone” over the root — just that single note gives it a distinct cinematic mood."
          );
        }
        if (v === "cadence") {
          return tr(
            "Zwei Akkorde im Wechsel zeigen die Farbe eines Modus sofort: z. B. dunkles Moll mit einem überraschend hellen Dur-Akkord (= Dorisch).",
            "Two alternating chords reveal a mode’s color instantly: e.g. minor paired with a surprisingly bright major chord (= Dorian)."
          );
        }
        return tr(
          "Modi sind Tonleitern mit eigener Stimmung – von vertraut-fröhlich (Dur/Ionisch) über ernst (Moll/Äolisch) bis magisch-schwebend (Lydisch).",
          "Modes are scales with their own moods — from familiar bright (Ionian) to serious (Aeolian) or dreamy magical (Lydian)."
        );
      },
      ideaMascotNote: () => tr(
        "Hör nicht auf einzelne Notennamen, sondern auf die Atmosphäre – wie eine Filmszene!",
        "Don’t count note names — listen to the atmosphere, like a movie scene!"
      ),
      ideaSvg: (ex) => buildTutorialModesSvg("overview", getModesDemoVariant(ex)),
      contrastTitle: () => tr("Gleicher Grundton – 3 Welten!", "Same root — 3 moods!"),
      contrastHint: () => tr(
        "Alle 3 Beispiele starten auf C – hör, wie ein einziger Farbton die ganze Stimmung dreht!",
        "All 3 examples start on C — hear how one color tone transforms the whole mood!"
      ),
      contrastDoneHint: () => tr(
        "Genau das ist die Magie der Modi: Erst hell/dunkel prüfen, dann den Charakterton spüren!",
        "That’s the magic of modes: first check bright vs. dark, then feel the signature color!"
      ),
      contrastSvg: (activeId, ex) => buildTutorialModesSvg(activeId || "overview", getModesDemoVariant(ex)),
      contrastOptions: (ex) => {
        const isCad = getModesDemoVariant(ex) === "cadence";
        const playScale = (notes) => {
          if (!audioEngine?.isInitialized) return;
          notes.forEach((n, i) => {
            scheduleTutorialTimer(() => audioEngine.playStep([n], i === notes.length - 1 ? 0.85 : 0.34, null, "interval"), i * 240);
          });
        };
        const playPendel = (ch1, ch2) => {
          if (!audioEngine?.isInitialized) return;
          audioEngine.playStep(ch1, 0.72, null, "cadence");
          scheduleTutorialTimer(() => audioEngine.playStep(ch2, 0.78, null, "cadence"), 660);
          scheduleTutorialTimer(() => audioEngine.playStep(ch1, 0.9, null, "cadence"), 1360);
        };
        return [
          {
            id: "ionian",
            tone: "sage",
            title: tr("Ionisch (Dur)", "Ionian (Major)"),
            sub: tr("hell & vertraut", "bright & familiar"),
            play: () => isCad ? playPendel(["C4", "E4", "G4"], ["F4", "A4", "C5"]) : playScale(["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5"])
          },
          {
            id: "aeolian",
            tone: "lilac",
            title: tr("Äolisch (Moll)", "Aeolian (Minor)"),
            sub: tr("weich & ernst", "soft & serious"),
            play: () => isCad ? playPendel(["C4", "Eb4", "G4"], ["Ab3", "C4", "Eb4"]) : playScale(["C4", "D4", "Eb4", "F4", "G4", "Ab4", "Bb4", "C5"])
          },
          {
            id: "lydian",
            tone: "peach",
            title: isCad ? tr("Dorisch (Moll + helles IV)", "Dorian (Minor + bright IV)") : tr("Lydisch (Dur mit #4)", "Lydian (Major with #4)"),
            sub: isCad ? tr("cool & hoffnungsvoll", "cool & hopeful") : tr("schwebend & magisch (Filmmusik)", "dreamy & magical (film score)"),
            play: () => isCad ? playPendel(["C4", "Eb4", "G4"], ["F4", "A4", "C5"]) : playScale(["C4", "D4", "E4", "F#4", "G4", "A4", "B4", "C5"])
          }
        ];
      },
      trickTitle: () => tr("Dein Modus-Trick", "Your mode trick"),
      tricks: () => [
        tr("Erst Dur oder Moll trennen: Klingt die Basis hell (Dur-Familie) oder weich/dunkel (Moll-Familie)?", "Split major vs. minor first: is the base bright or soft/dark?"),
        tr("Dann den Farbton hören: z. B. schwebende #4 (Lydisch), bluesige ♭7 (Mixolydisch) oder helle 6 (Dorisch).", "Then spot the color tone: dreamy #4 (Lydian), bluesy ♭7 (Mixolydian), or bright 6 (Dorian).")
      ],
      startCta: () => tr("▶ 1× gemeinsam üben", "▶ Practice 1× together")
    },
    buildCuratedExample: buildCuratedModesDemoExercise,
    guided: {
      mode: "tiles",
      listenTitle: () => tr("Erst die Klangfarbe spüren", "Feel the color first"),
      listenText: () => tr(
        "Hör die Stimmung über dem Grundton – eher hell oder dunkel, vertraut oder geheimnisvoll?",
        "Listen to the mood over the root — bright or dark, familiar or mysterious?"
      ),
      actTitle: () => tr("Jetzt du – tippe den Modus!", "Your turn — tap the mode!"),
      actText: (lbl, ex) => ex?.type === "chord-type-inversion"
        ? tf("Das war {lbl}! Tippe unten beide leuchtenden Kacheln an – Typ und Stellung.", "That was {lbl}! Tap both glowing tiles below – quality and inversion.", { lbl })
        : tf("Das war {lbl}! Tippe unten selbst auf die grün leuchtende Kachel.", "That was {lbl}! Tap the glowing green tile below yourself.", { lbl }),
      doneTitle: (lbl) => tf("{lbl} erkannt ✓", "Spotted {lbl} ✓", { lbl }),
      doneText: () => tr("Super! Gleich starten 2 Aufgaben mit kleinen Stützrädern.", "Awesome! Next up are 2 tasks with gentle training wheels.")
    },
    scaffold: {
      anchorText: () => tr("Erst Dur- oder Moll-Basis spüren, dann auf den Charakterton achten!", "Spot major vs. minor base first, then listen for the signature tone!"),
      tipText: (ex) => {
        const mood = ex?.targetItem?.mood || ex?.targetItem?.characteristic || "";
        return mood
          ? tf("Tipp: Achte auf diese Färbung: {mood}.", "Tip: Listen for this flavor: {mood}.", { mood })
          : tr("Tipp: Vergleiche die Stimmung mit normalem Dur oder Moll.", "Tip: Compare the mood against plain major or minor.");
      },
      ahaText: (ex) => tf("Super Stimmung erkannt! Merke dir den Charakter von {lbl}.", "Great mood match! Remember the character of {lbl}.", { lbl: ex?.targetItem?.short || ex?.targetItem?.label || "" })
    }
  }
});

// =====================================================
// WELLE 4: AKTIVE MIKROFON- & MIDI-ÜBUNGEN
// (sing-match, midi-play)
// =====================================================

function getSingDemoVariant(ex) {
  if (ex?.type === "sing-degree" || ex?.singTask?.kind === "degree") return "degree";
  if (Number(ex?.directionSign) < 0) return "interval-down";
  return "interval-up";
}

function buildTutorialSingSvg(activeKind = "overview", variant = "interval-up") {
  const promptHi = activeKind === "prompt";
  const answerHi = activeKind === "answer";
  const anyHi = promptHi || answerHi;
  const isDown = variant === "interval-down";
  const isDegree = variant === "degree";

  const yRef = isDown ? 34 : 78;
  const yTarget = isDown ? 78 : 34;
  const refLbl = isDegree ? tr("Kadenz + Do", "Cadence + Do") : tr("1. Lauscher", "1. Lauscher");
  const targetLbl = isDegree ? tr("2. Stufe singen", "2. Sing degree") : tr("2. Du singst", "2. You sing");
  const curve = isDown
    ? "M88 34 C122 34, 134 78, 174 78"
    : "M88 78 C122 78, 134 34, 174 34";

  return `
    <svg class="ex-lens-svg" viewBox="0 0 264 116" role="img" aria-hidden="true" dir="ltr">
      <rect x="24" y="${yTarget - 14}" width="216" height="28" rx="10"
            fill="var(--sage-soft)" stroke="var(--sage-strong)" stroke-width="${answerHi ? 2.2 : 1.3}"
            opacity="${promptHi ? 0.32 : 0.92}"/>
      <line x1="24" y1="${yRef}" x2="240" y2="${yRef}" stroke="var(--lilac-strong)" stroke-width="1.6" stroke-dasharray="5 4" opacity="${answerHi ? 0.45 : 0.95}"/>
      <path d="${curve}" fill="none" stroke="var(--sage-strong)" stroke-width="3" stroke-linecap="round" opacity="${anyHi && !answerHi ? 0.35 : 1}"/>
      <g opacity="${anyHi && !promptHi ? 0.38 : 1}">
        <circle cx="72" cy="${yRef}" r="${promptHi ? 12 : 10}" fill="var(--lilac-strong)"/>
        <text x="72" y="${isDown ? 17 : 103}" text-anchor="middle" fill="var(--lilac-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${escapeHtml(refLbl)}</text>
      </g>
      <g opacity="${anyHi && !answerHi ? 0.38 : 1}">
        <circle cx="192" cy="${yTarget}" r="${answerHi ? 12 : 10}" fill="var(--sage-strong)"/>
        <text x="192" y="${isDown ? 103 : 17}" text-anchor="middle" fill="var(--sage-strong)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${escapeHtml(targetLbl)}</text>
      </g>
    </svg>
  `;
}

function getMidiPlayDemoVariant(ex) {
  const t = String(ex?.type || "");
  if (t === "midi-chord") {
    return (ex?.midiTask?.requireBassPc !== null && ex?.midiTask?.requireBassPc !== undefined) ? "chord-inv" : "chord";
  }
  if (t === "midi-scale") return "scale";
  if (Number(ex?.midiTask?.directionSign) < 0) return "interval-down";
  return "interval-up";
}

function buildTutorialMidiPlaySvg(activeKind = "overview", variant = "interval-up") {
  // 8 weiße Tasten C..C als klare Mini-Klaviatur
  const keys = [0, 1, 2, 3, 4, 5, 6, 7];
  const keyW = 28;
  const startX = 20;
  let rootIdx = 0;
  let targetIdxs = [4];
  let caption = tr("Startton → Zielton drücken", "Start note → press target");

  if (variant === "interval-down") {
    rootIdx = 4;
    targetIdxs = [0];
    caption = tr("Abwärts: vom Startton nach links", "Descending: step left from root");
  } else if (variant === "chord") {
    rootIdx = -1;
    targetIdxs = activeKind === "minor" ? [0, 2, 4] : [0, 2, 4];
    caption = activeKind === "minor"
      ? tr("Moll: mittlere Taste 1 Halbton tiefer", "Minor: middle note 1 semitone lower")
      : tr("Alle Akkordtöne greifen / antippen", "Hold or tap all chord tones");
  } else if (variant === "chord-inv") {
    rootIdx = activeKind === "inv1" ? 2 : 0;
    targetIdxs = activeKind === "inv1" ? [2, 4, 7] : [0, 2, 4];
    caption = activeKind === "inv1"
      ? tr("1. Umkehrung: anderer Basston links!", "1st inversion: different bass on left!")
      : tr("Achte besonders auf den tiefsten Ton links", "Focus on the lowest note on the left");
  } else if (variant === "scale") {
    rootIdx = 0;
    targetIdxs = [0, 1, 2, 3, 4];
    caption = tr("Ton für Ton aufwärts spielen →", "Play note by note ascending →");
  }

  const blackAfter = [0, 1, 3, 4, 5];
  const minorBlack = variant === "chord" && activeKind === "minor";
  return `
    <svg class="ex-lens-svg" viewBox="0 0 264 116" role="img" aria-hidden="true" dir="ltr">
      ${keys.map(i => {
        const x = startX + i * keyW;
        const isRoot = i === rootIdx;
        const isTarget = targetIdxs.includes(i) && !(minorBlack && i === 2);
        const fill = isRoot ? "var(--lilac-soft)" : (isTarget ? "var(--sage-soft)" : "var(--surface-white)");
        const stroke = isRoot ? "var(--lilac-strong)" : (isTarget ? "var(--sage-strong)" : "var(--border-strong)");
        return `
          <rect x="${x}" y="14" width="${keyW - 2}" height="74" rx="5" fill="${fill}" stroke="${stroke}" stroke-width="${isRoot || isTarget ? 2 : 1.1}"/>
          ${isRoot ? `<circle cx="${x + (keyW - 2) / 2}" cy="72" r="5.2" fill="var(--lilac-strong)"/>` : ""}
          ${isTarget && !isRoot ? `<circle cx="${x + (keyW - 2) / 2}" cy="72" r="5.2" fill="var(--sage-strong)"/>` : ""}
        `;
      }).join("")}
      ${blackAfter.map(afterIdx => {
        const bx = startX + (afterIdx + 1) * keyW - 9;
        const hiEs = minorBlack && afterIdx === 1;
        return `<rect x="${bx}" y="14" width="16" height="44" rx="3.5" fill="${hiEs ? "var(--peach-strong)" : "var(--raccoon-dark)"}" opacity="${hiEs ? 1 : 0.85}"/>`;
      }).join("")}
      <text x="132" y="106" text-anchor="middle" fill="var(--raccoon-muted)" font-family="'Lauscher Sans', sans-serif" font-size="9.5" font-weight="700">${escapeHtml(caption)}</text>
    </svg>
  `;
}

function buildCuratedSingDemoExercise(baseEx) {
  if (baseEx && (baseEx.type === "sing-interval" || baseEx.type === "sing-degree") && baseEx.singTask) {
    return {
      ...baseEx,
      isTutorialDemo: true,
      isSolved: false,
      singReplay: false
    };
  }
  if (baseEx?.type === "sing-degree" && typeof generateSingDegreeExercise === "function") {
    generateSingDegreeExercise();
  } else if (typeof generateSingIntervalExercise === "function") {
    generateSingIntervalExercise();
  }
  return { ...state.currentExercise, isTutorialDemo: true, isSolved: false, singReplay: false };
}

function buildCuratedMidiPlayDemoExercise(baseEx) {
  if (baseEx && isMidiPlayMode(baseEx.type) && baseEx.midiTask) {
    return {
      ...baseEx,
      isTutorialDemo: true,
      isSolved: false,
      midiTask: {
        ...baseEx.midiTask,
        currentStep: 0,
        anchorMidi: null
      }
    };
  }
  if (baseEx?.type === "midi-chord" && typeof generateMidiChordExercise === "function") {
    generateMidiChordExercise();
  } else if (baseEx?.type === "midi-scale" && typeof generateMidiScaleExercise === "function") {
    generateMidiScaleExercise();
  } else if (typeof generateMidiIntervalExercise === "function") {
    generateMidiIntervalExercise();
  }
  return {
    ...state.currentExercise,
    isTutorialDemo: true,
    isSolved: false,
    midiTask: {
      ...(state.currentExercise?.midiTask || {}),
      currentStep: 0,
      anchorMidi: null
    }
  };
}

function playTutorialSingPromptOnly(ex) {
  if (!ex?.singTask || !audioEngine?.isInitialized) return;
  const plan = typeof getSingMatchPromptPlan === "function" ? getSingMatchPromptPlan(ex) : null;
  if (plan?.events?.length) {
    const base = (typeof getAudioClockSec === "function" ? getAudioClockSec() : (audioEngine.rawCtx?.currentTime || 0)) + 0.04;
    plan.events.forEach(ev => {
      audioEngine.playStep(ev.notes, ev.dur, ev.bass, ev.mode, { atTime: base + ev.atSec, legato: false });
    });
  } else if (Number.isFinite(ex.singTask.refMidi)) {
    audioEngine.playStep([midiToNote(ex.singTask.refMidi)], 1.0, null, "interval");
  }
}

Object.assign(TUTORIAL_RECIPES, {
  "sing-match": {
    groupId: "sing-match",
    title: (ex) => ex?.type === "sing-degree"
      ? tr("Stufen treffen verstehen", "Understanding Sing Degrees")
      : tr("Intervalle treffen verstehen", "Understanding Sing Intervals"),
    lens: {
      ideaTitle: () => tr("Erst hören – dann nachsingen!", "Listen first — then sing back!"),
      ideaText: (ex) => {
        const v = getSingDemoVariant(ex);
        if (v === "degree") {
          return tr(
            "Lauscher spielt dir zuerst eine kurze Kadenz und das Zuhause (Do) vor. Danach wartet das Mikrofon – und du singst oder summst einfach die gesuchte Stufe!",
            "Lauscher first plays a short cadence and home (Do). Then the microphone listens — and you simply sing or hum the target degree!"
          );
        }
        return v === "interval-down"
          ? tr(
              "Lauscher spielt dir den Ausgangston vor. Danach wartet das Mikrofon – und du singst das gesuchte Intervall abwärts nach!",
              "Lauscher plays the starting note first. Then the microphone listens — and you sing the target interval going down!"
            )
          : tr(
              "Lauscher spielt dir den Ausgangston vor. Danach wartet das Mikrofon – und du singst das gesuchte Intervall aufwärts nach!",
              "Lauscher plays the starting note first. Then the microphone listens — and you sing the target interval going up!"
            );
      },
      ideaMascotNote: () => tr(
        "Keine Sorge wegen deiner Stimmlage: Tief oder hoch (Oktave) ist völlig egal – du kannst sogar einfach „mm“ oder „la“ summen!",
        "Don’t worry about vocal range: any octave counts — you can even just hum “mm” or sing “la”!"
      ),
      ideaSvg: (ex) => buildTutorialSingSvg("overview", getSingDemoVariant(ex)),
      contrastTitle: () => tr("So klingt Ruf & Antwort!", "Hear Call & Response!"),
      contrastHint: () => tr(
        "Hör erst den Startton von Lauscher und danach, wie dein gesungener Zielton dazu klingt.",
        "First hear Lauscher’s prompt, then hear how your sung target pitch fits on top."
      ),
      contrastDoneHint: () => tr(
        "Genau so! Erst ruhig zuhören, dann den Zielton kurz und entspannt halten.",
        "Exactly like that! Listen calmly first, then hold your target note gently."
      ),
      contrastSvg: (activeId, ex) => buildTutorialSingSvg(activeId || "overview", getSingDemoVariant(ex)),
      contrastOptions: (ex) => {
        const v = getSingDemoVariant(ex);
        if (v === "degree") {
          return [
            {
              id: "prompt",
              tone: "lilac",
              title: tr("1. Lauscher: Kadenz + Do", "1. Lauscher: Cadence + Do"),
              sub: tr("gibt dir dein Zuhause", "anchors your home note"),
              play: () => {
                if (!audioEngine?.isInitialized) return;
                const seq = [
                  { notes: ["C4", "E4", "G4"], bass: "C3", dur: 0.45 },
                  { notes: ["F4", "A4", "C5"], bass: "F3", dur: 0.45 },
                  { notes: ["G4", "B4", "D5"], bass: "G3", dur: 0.45 },
                  { notes: ["C4", "E4", "G4"], bass: "C3", dur: 0.65 }
                ];
                seq.forEach((ch, idx) => {
                  scheduleTutorialTimer(() => {
                    audioEngine.playStep(ch.notes, ch.dur, ch.bass, "cadence");
                  }, idx * 460);
                });
              }
            },
            {
              id: "answer",
              tone: "sage",
              title: tr("2. Antwort: Do → Mi", "2. Response: Do → Mi"),
              sub: tr("dein gesungener Zielton", "your sung target pitch"),
              play: () => {
                if (!audioEngine?.isInitialized) return;
                audioEngine.playStep(["C4"], 0.5, null, "interval");
                scheduleTutorialTimer(() => audioEngine.playStep(["E4"], 0.9, null, "interval"), 560);
              }
            }
          ];
        }
        const isDown = v === "interval-down";
        const refN = isDown ? "G4" : "C4";
        const tgtN = isDown ? "C4" : "G4";
        return [
          {
            id: "prompt",
            tone: "lilac",
            title: tr("1. Lauscher: Ausgangston", "1. Lauscher: Root note"),
            sub: tr("kurz anhören & merken", "listen & lock it in"),
            play: () => {
              if (audioEngine?.isInitialized) audioEngine.playStep([refN], 0.95, null, "interval");
            }
          },
          {
            id: "answer",
            tone: "sage",
            title: isDown ? tr("2. Ziel: Quinte abwärts ↘", "2. Target: 5th down ↘") : tr("2. Ziel: Quinte aufwärts ↗", "2. Target: 5th up ↗"),
            sub: tr("Ausgangston → dein Zielton", "root note → your target"),
            play: () => {
              if (!audioEngine?.isInitialized) return;
              audioEngine.playStep([refN], 0.52, null, "interval");
              scheduleTutorialTimer(() => audioEngine.playStep([tgtN], 0.95, null, "interval"), 580);
            }
          }
        ];
      },
      trickTitle: () => tr("Dein Sing-Trick", "Your singing trick"),
      tricks: () => [
        tr("Erst auf „Jetzt du“ warten: Solange das Klavier klingt, hört das Mikro kurz weg, damit es nur deine Stimme misst.", "Wait for “Your turn”: while the piano plays, the mic pauses so it only hears your voice."),
        tr("1 Sekunde ruhig halten: Sing oder summe einfach auf „la“ oder „mm“ – die Oktave spielt keine Rolle!", "Hold steadily for 1 second: sing or hum on “la” or “mm” — any octave works!")
      ],
      startCta: () => tr("▶ 1× gemeinsam ausprobieren", "▶ Try 1× together")
    },
    buildCuratedExample: buildCuratedSingDemoExercise,
    guided: {
      mode: "sing-demo",
      playPrompt: playTutorialSingPromptOnly,
      extraListenAction: {
        label: () => tr("Zielton vorhören", "Preview target"),
        onClick: (ex) => {
          if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
          if (Number.isFinite(ex?.singTask?.targetMidi) && audioEngine?.isInitialized) {
            audioEngine.playStep([midiToNote(ex.singTask.targetMidi)], 0.95, null, "interval");
          }
        }
      },
      extraActAction: {
        label: () => tr("Zielton vorhören", "Preview target"),
        onClick: (ex) => {
          if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
          if (Number.isFinite(ex?.singTask?.targetMidi) && audioEngine?.isInitialized) {
            audioEngine.playStep([midiToNote(ex.singTask.targetMidi)], 0.95, null, "interval");
          }
        }
      },
      actSkipAction: {
        label: () => tr("Ohne Mikro weiter →", "Continue without mic →")
      },
      listenTitle: () => tr("Erst den Startton hören", "Hear the starting note first"),
      listenText: () => tr(
        "Hör dir den Ausgangston an – mit „Zielton vorhören“ kannst du in der Proberunde sogar schon spicken, wie dein Ziel klingt!",
        "Listen to the starting note — tap “Preview target” during the practice run to peek at your target pitch!"
      ),
      actTitle: () => tr("Jetzt du – sing ins grüne Band!", "Your turn — sing into the green band!"),
      actText: () => tr(
        "Tippe unten auf das Mikrofon-Pad und sing den Ton nach (das grüne Zielband hilft dir) – oder geh ohne Mikro direkt weiter.",
        "Tap the microphone pad below and sing the note (the green target band guides you) — or continue without a mic."
      ),
      doneTitle: () => tr("Proberunde geschafft ✓", "Practice run complete ✓"),
      doneText: () => tr(
        "Stark! Gleich starten 2 Aufgaben mit kleinen Stützrädern.",
        "Awesome! Next up are 2 tasks with gentle training wheels."
      )
    },
    scaffold: {
      anchorText: () => tr("Kurz zuhören, dann den Ton ~1 Sekunde ruhig halten (Oktave egal).", "Listen first, then hold your note steadily for ~1 second (any octave)."),
      compareAction: {
        label: () => tr("Startton", "Start note"),
        onClick: (ex) => {
          if (typeof prepareAudioNonBlocking === "function") prepareAudioNonBlocking();
          if (Number.isFinite(ex?.singTask?.refMidi) && audioEngine?.isInitialized) {
            audioEngine.playStep([midiToNote(ex.singTask.refMidi)], 0.95, null, "interval");
          }
        }
      },
      tipText: (ex) => {
        if (ex?.type === "sing-degree") {
          return tf("Tipp: Summe dich im Kopf leise von Do hoch bis {target}.", "Tip: Silently walk up in your head from Do to {target}.", { target: ex?.singTask?.taskMain || "" });
        }
        const dirWord = Number(ex?.directionSign) < 0 ? tr("abwärts", "downward") : tr("aufwärts", "upward");
        return tf("Tipp: Stell dir den Sprung {dir} zuerst kurz im Kopf vor, bevor du singst.", "Tip: Imagine the {dir} leap in your head for a split second before singing.", { dir: dirWord });
      },
      ahaText: () => tr("Super gesungen! Deine Stimme und dein Gehör arbeiten perfekt zusammen.", "Nicely sung! Your voice and ear are syncing up fast.")
    }
  },

  "midi-play": {
    groupId: "midi-play",
    title: (ex) => {
      const v = getMidiPlayDemoVariant(ex);
      if (v === "chord" || v === "chord-inv") return tr("Akkorde greifen verstehen", "Understanding Play Chords");
      if (v === "scale") return tr("Tonleitern spielen verstehen", "Understanding Play Scales");
      return tr("Intervalle spielen verstehen", "Understanding Play Intervals");
    },
    lens: {
      ideaTitle: (ex) => {
        const v = getMidiPlayDemoVariant(ex);
        if (v === "chord-inv") return tr("Akkord in richtiger Lage greifen", "Play the chord in the right inversion");
        if (v === "chord") return tr("Akkord aktiv auf Tasten greifen", "Play the chord on the keys");
        if (v === "scale") return tr("Tonleiter Schritt für Schritt spielen", "Play the scale step by step");
        return tr("Intervall aktiv auf Tasten spielen", "Play the interval on the keys");
      },
      ideaText: (ex) => {
        const v = getMidiPlayDemoVariant(ex);
        if (v === "chord-inv") {
          return tr(
            "Hier greifst du nicht nur die richtigen Akkordtöne, sondern achtest besonders auf den tiefsten Ton (Basston) ganz links.",
            "Here you don’t just play the right chord tones — you also place the required bass note at the very bottom."
          );
        }
        if (v === "chord") {
          return tr(
            "Du siehst oben den gesuchten Akkordnamen und spielst alle dazugehörigen Töne – am MIDI-Keyboard gleichzeitig oder am Bildschirm einfach nacheinander angetippt!",
            "You see the target chord name above and play all its notes — held together on a MIDI keyboard, or simply tapped one by one on screen!"
          );
        }
        if (v === "scale") {
          return tr(
            "Starte auf dem markierten Grundton und spiele alle Töne der gesuchten Tonleiter bzw. Kirchentonart der Reihe nach aufwärts.",
            "Start on the marked root note and play every step of the target scale or mode ascending in order."
          );
        }
        return v === "interval-down"
          ? tr(
              "Oben siehst du den Startton und das gesuchte Intervall. Finde den Zielton abwärts (links vom Startton) und spiele ihn direkt auf den Tasten!",
              "Above you see the starting note and target interval. Find the target note going down (left of the root) and play it on the keys!"
            )
          : tr(
              "Oben siehst du den Startton und das gesuchte Intervall. Finde den Zielton aufwärts (rechts vom Startton) und spiele ihn direkt auf den Tasten!",
              "Above you see the starting note and target interval. Find the target note going up (right of the root) and play it on the keys!"
            );
      },
      ideaMascotNote: () => tr(
        "Geht mit echtem MIDI-Keyboard genauso wie direkt auf der Bildschirm-Klaviatur – probier beides!",
        "Works seamlessly with a real MIDI keyboard or right on the on-screen keyboard!"
      ),
      ideaSvg: (ex) => buildTutorialMidiPlaySvg("overview", getMidiPlayDemoVariant(ex)),
      contrastTitle: (ex) => {
        const v = getMidiPlayDemoVariant(ex);
        if (v === "chord-inv") return tr("Grundstellung vs. 1. Umkehrung!", "Root Position vs. 1st Inversion!");
        if (v === "chord") return tr("Dur-Griff vs. Moll-Griff!", "Major Shape vs. Minor Shape!");
        if (v === "scale") return tr("Dur-Leiter vs. Moll-Leiter!", "Major Scale vs. Minor Scale!");
        return tr("Startton vs. Ziel-Intervall!", "Start Note vs. Target Interval!");
      },
      contrastHint: () => tr(
        "Tippe beide Beispiele an – schau auf die Tasten oben und hör den Klangunterschied!",
        "Tap both examples — watch the keys above and hear the difference!"
      ),
      contrastDoneHint: () => tr(
        "Klasse! Gleich drückst du dein erstes Beispiel selbst auf den grün markierten Tasten.",
        "Great! Next you’ll press your first example yourself on the glowing green keys."
      ),
      contrastSvg: (activeId, ex) => buildTutorialMidiPlaySvg(activeId || "overview", getMidiPlayDemoVariant(ex)),
      contrastOptions: (ex) => {
        const v = getMidiPlayDemoVariant(ex);
        if (v === "chord-inv") {
          return [
            {
              id: "root",
              tone: "sage",
              title: tr("Grundstellung (C – E – G)", "Root position (C – E – G)"),
              sub: tr("C liegt ganz unten", "C is the lowest note"),
              play: () => { if (audioEngine?.isInitialized) audioEngine.playStep(["C4", "E4", "G4"], 1.1, null, "chord"); }
            },
            {
              id: "inv1",
              tone: "peach",
              title: tr("1. Umkehrung (E – G – C)", "1st inversion (E – G – C)"),
              sub: tr("E liegt ganz unten", "E is the lowest note"),
              play: () => { if (audioEngine?.isInitialized) audioEngine.playStep(["E4", "G4", "C5"], 1.1, null, "chord"); }
            }
          ];
        }
        if (v === "chord") {
          return [
            {
              id: "major",
              tone: "sage",
              title: tr("C-Dur (C – E – G)", "C Major (C – E – G)"),
              sub: tr("große Terz · hell", "major 3rd · bright"),
              play: () => { if (audioEngine?.isInitialized) audioEngine.playStep(["C4", "E4", "G4"], 1.1, null, "chord"); }
            },
            {
              id: "minor",
              tone: "peach",
              title: tr("c-Moll (C – Es – G)", "C Minor (C – E♭ – G)"),
              sub: tr("kleine Terz · weich", "minor 3rd · soft"),
              play: () => { if (audioEngine?.isInitialized) audioEngine.playStep(["C4", "Eb4", "G4"], 1.1, null, "chord"); }
            }
          ];
        }
        if (v === "scale") {
          return [
            {
              id: "major",
              tone: "sage",
              title: tr("Dur aufwärts (C–D–E–F–G)", "Major up (C–D–E–F–G)"),
              sub: tr("hell & offen", "bright & open"),
              play: () => {
                if (!audioEngine?.isInitialized) return;
                ["C4", "D4", "E4", "F4", "G4"].forEach((n, i) => {
                  scheduleTutorialTimer(() => audioEngine.playStep([n], 0.35, null, "interval"), i * 240);
                });
              }
            },
            {
              id: "minor",
              tone: "peach",
              title: tr("Moll aufwärts (C–D–Es–F–G)", "Minor up (C–D–E♭–F–G)"),
              sub: tr("weich & ernst", "soft & serious"),
              play: () => {
                if (!audioEngine?.isInitialized) return;
                ["C4", "D4", "Eb4", "F4", "G4"].forEach((n, i) => {
                  scheduleTutorialTimer(() => audioEngine.playStep([n], 0.35, null, "interval"), i * 240);
                });
              }
            }
          ];
        }
        const isDown = v === "interval-down";
        const refN = isDown ? "G4" : "C4";
        const tgtN = isDown ? "C4" : "G4";
        return [
          {
            id: "root",
            tone: "lilac",
            title: tr("Startton (Anker)", "Start note (anchor)"),
            sub: tr("lila markiert", "marked in lilac"),
            play: () => { if (audioEngine?.isInitialized) audioEngine.playStep([refN], 0.85, null, "interval"); }
          },
          {
            id: "target",
            tone: "sage",
            title: isDown ? tr("Reine Quinte abwärts ↘", "Perfect 5th down ↘") : tr("Reine Quinte aufwärts ↗", "Perfect 5th up ↗"),
            sub: tr("7 Halbtöne Abstand", "7 semitones away"),
            play: () => {
              if (!audioEngine?.isInitialized) return;
              audioEngine.playStep([refN], 0.48, null, "interval");
              scheduleTutorialTimer(() => audioEngine.playStep([tgtN], 0.9, null, "interval"), 520);
            }
          }
        ];
      },
      trickTitle: () => tr("Dein Spiel-Trick", "Your playing trick"),
      tricks: (ex) => {
        const v = getMidiPlayDemoVariant(ex);
        if (v === "chord" || v === "chord-inv") {
          return [
            tr("MIDI vs. Bildschirm: Am MIDI-Keyboard alle Tasten gleichzeitig halten – am Bildschirm tippst du sie entspannt nacheinander an.", "MIDI vs. screen: hold all keys together on a MIDI keyboard — on screen, simply tap them one by one."),
            tr("Erst die Terz, dann der Rest: Prüfe bei Umkehrungen zuerst, ob der richtige Basston ganz unten liegt.", "Third first, then the rest: for inversions, always verify the lowest bass note first.")
          ];
        }
        if (v === "scale") {
          return [
            tr("Auf dem markierten Grundton starten: Die Punkte oben zeigen dir bei jedem Schritt, wie weit du bist.", "Start on the marked root: the dots above show your progress at every step."),
            tr("Halbtonschritte merken: In Dur liegen die kleinen Schritte zwischen Stufe 3–4 und 7–8.", "Remember half steps: in major, the half steps sit between degrees 3–4 and 7–8.")
          ];
        }
        return [
          tr("Startton als Anker nutzen: Die lila markierte Taste ist dein Ausgangspunkt – zähle oder höre von dort los.", "Use the root as your anchor: the lilac-marked key is your starting point."),
          tr("Richtung prüfen: Achte auf den Pfeil (↗ hoch nach rechts, ↘ tief nach links).", "Check direction: follow the arrow (↗ up to the right, ↘ down to the left).")
        ];
      },
      startCta: () => tr("▶ 1× gemeinsam spielen", "▶ Play 1× together")
    },
    buildCuratedExample: buildCuratedMidiPlayDemoExercise,
    guided: {
      mode: "midi-play",
      playPrompt: (ex) => { if (typeof playMidiPlayPrompt === "function") playMidiPlayPrompt(ex); },
      listenTitle: () => tr("Erst den Ausgangston hören", "Hear the starting note first"),
      listenText: () => tr(
        "Hör dir kurz den Ausgangston an – gleich leuchten die gesuchten Tasten grün auf und du spielst sie selbst!",
        "Listen briefly to the starting note — next the target keys light up green and you play them yourself!"
      ),
      actTitle: (ex, ms) => {
        if (ms?.mode === "midi-chord") {
          return tf("Akkord greifen ({n}/{tot})!", "Play the chord ({n}/{tot})!", { n: ms.doneMidis?.size || 0, tot: ms.total || 3 });
        }
        if (ms?.mode === "midi-scale") {
          return tf("Tonleiter: Ton {n} von {tot}!", "Scale: note {n} of {tot}!", { n: (ms.stepIdx || 0) + 1, tot: ms.total || 8 });
        }
        return tr("Jetzt du – spiele den Zielton!", "Your turn — play the target note!");
      },
      actText: (lbl, ex, ms) => {
        const connected = typeof isMidiConnected === "function" && isMidiConnected();
        if (ms?.mode === "midi-chord") {
          return connected
            ? tr("Drücke die gesuchten Akkordtöne auf deinem MIDI-Keyboard!", "Play the target chord tones on your MIDI keyboard!")
            : tr("Tippe alle grün leuchtenden Akkordtöne auf der Klaviatur an!", "Tap all glowing green chord keys on the keyboard!");
        }
        if (ms?.mode === "midi-scale") {
          const nextMidi = ms.targetMidis?.[ms.stepIdx];
          const noteNm = Number.isFinite(nextMidi) && typeof formatMidiNoteDisplay === "function" ? formatMidiNoteDisplay(nextMidi) : "";
          return connected
            ? tf("Spiele als Nächstes {note} auf deinem Keyboard.", "Play {note} next on your keyboard.", { note: noteNm })
            : tf("Tippe unten auf die grün leuchtende Taste ({note}).", "Tap the glowing green key below ({note}).", { note: noteNm });
        }
        const tgt = ex?.midiTask?.targetLabel || lbl;
        return connected
          ? tf("Spiele {note} auf deinem MIDI-Keyboard!", "Play {note} on your MIDI keyboard!", { note: tgt })
          : tf("Tippe unten auf die grün leuchtende Taste ({note})!", "Tap the glowing green key below ({note})!", { note: tgt });
      },
      playConfirmation: (ex) => {
        if (!ex?.midiTask || !audioEngine?.isInitialized) return;
        if (ex.type === "midi-chord" && Array.isArray(ex.midiTask.targetMidis)) {
          audioEngine.playStep(ex.midiTask.targetMidis.map(m => midiToNote(m)), 1.0, null, "chord");
        } else if (ex.type === "midi-interval" && Number.isFinite(ex.midiTask.targetMidi)) {
          audioEngine.playStep([midiToNote(ex.midiTask.rootMidi), midiToNote(ex.midiTask.targetMidi)], 0.9, null, "chord");
        }
      },
      doneTitle: () => tr("Sauber gespielt ✓", "Nicely played ✓"),
      doneText: () => tr(
        "Klasse! Gleich starten 2 Aufgaben mit kleinen Stützrädern.",
        "Awesome! Next up are 2 tasks with gentle training wheels."
      )
    },
    scaffold: {
      anchorText: (ex) => {
        const v = getMidiPlayDemoVariant(ex);
        if (v === "chord" || v === "chord-inv") return tr("Alle Akkordtöne greifen (am Bildschirm einfach nacheinander antippen).", "Play all chord tones (on screen, tap them one by one).");
        if (v === "scale") return tr("Starte auf dem Grundton und spiele Schritt für Schritt aufwärts.", "Start on the root and step upward one note at a time.");
        return tr("Vom lila Startton aus in Pfeilrichtung zum Zielton!", "Move from the lilac root in the arrow’s direction to the target!");
      },
      tipText: (ex) => {
        const task = ex?.midiTask;
        if (!task) return tr("Tipp: Hör dir mit ▶ nochmal den Ausgangston an.", "Tip: Replay the starting note with ▶.");
        if (ex.type === "midi-interval") {
          const semis = Math.abs(Number(task.targetMidi) - Number(task.rootMidi));
          const dir = Number(task.directionSign) < 0 ? tr("abwärts", "down") : tr("aufwärts", "up");
          return tf("Tipp: Zähle {n} Halbtöne {dir} ab {root}.", "Tip: Count {n} semitones {dir} from {root}.", {
            n: semis,
            dir,
            root: task.rootLabel || formatMidiNoteDisplay(task.rootMidi)
          });
        }
        if (ex.type === "midi-chord") {
          const bass = task.expectedBassName || formatMidiNoteDisplay(task.targetMidis?.[0]);
          return tf("Tipp: Der tiefste Ton des Akkords ist {bass}.", "Tip: The lowest note of this chord is {bass}.", { bass });
        }
        if (ex.type === "midi-scale") {
          const idx = Math.min(task.currentStep || 0, (task.scaleMidis?.length || 1) - 1);
          const nextNm = task.scaleNoteNames?.[idx] || "";
          return tf("Tipp: Der nächste Ton der Leiter ist {note}.", "Tip: The next note of the scale is {note}.", { note: nextNm });
        }
        return tr("Tipp: Nutze den „Lösung“-Knopf, wenn du den Klang vergleichen möchtest.", "Tip: Use the “Solution” button whenever you want to hear the reference.");
      },
      ahaText: () => tr("Stark gespielt! Aktiv am Instrument verankerst du Gehör und Griffbild gleichzeitig.", "Great playing! Active instrument practice locks ear and fingers together.")
    }
  }
});

// ---------- B6: SCHLUSSARTEN (Ganz-, Halb-, Trug-, Plagalschluss) ----------

/** Vier Lehrbuch-Schlüsse in C-Dur bzw. c-Moll, gleicher Satz wie in der Übung */
const TUTORIAL_CADENCE_ENDING_PATTERNS = Object.freeze({
  authentic: ["I", "IV", "V", "I"],
  half: ["I", "IV", "I", "V"],
  deceptive: ["I", "IV", "V", "vi"],
  plagal: ["I", "vi", "IV", "I"]
});

function getTutorialCadenceEndingKeys(endingKey, isMinor) {
  const keys = TUTORIAL_CADENCE_ENDING_PATTERNS[endingKey] || TUTORIAL_CADENCE_ENDING_PATTERNS.authentic;
  return isMinor ? keys.map(toMinorCadenceKey) : [...keys];
}

function playTutorialCadenceEnding(endingKey, isMinor) {
  if (!audioEngine?.isInitialized) return;
  const voiced = voiceCadenceProgression(getTutorialCadenceEndingKeys(endingKey, isMinor), 60);
  voiced.forEach((v, idx) => {
    scheduleTutorialTimer(() => {
      audioEngine.playStep(v.notes, idx === voiced.length - 1 ? 1.25 : 0.7, v.bass, "cadence");
    }, idx * 680);
  });
}

function buildCuratedCadenceEndingDemoExercise(baseEx) {
  const isMinor = baseEx?.tonality === "minor" || state?.settings?.mode === "cadence-endings-minor";
  const tonality = isMinor ? "minor" : "major";
  const pool = Array.isArray(baseEx?.choices) && baseEx.choices.length
    ? [...baseEx.choices]
    : getCadenceEndingPoolForLevel(getCadenceEndingLevel());
  const raw = getTutorialCadenceEndingKeys("authentic", isMinor);
  const rootMidi = 60;
  const voiced = voiceCadenceProgression(raw, rootMidi);
  const bars = raw.map((k, i) => buildCadenceBarFromVoicing(k, voiced[i]));
  const def = getLocalizedCadenceEndingDef("authentic", tonality);
  return {
    type: "cadence-ending",
    isTutorialDemo: true,
    tonality,
    keyName: getKeyDisplayName("C", tonality),
    targetIndex: 2,
    hiddenIndices: [2, 3],
    targetItem: { ...def, notes: bars[3].notes, bass: bars[3].bass },
    bars,
    degreeKeys: raw,
    choices: pool,
    reviewScope: isMinor ? "cadence-endings-minor" : "cadence-endings",
    reviewKey: "authentic",
    endingLevel: 1,
    rootMidi,
    voiceLed: true
  };
}

function getCadenceEndingScaffoldTip(ex) {
  const key = ex?.targetItem?.key || "";
  if (key === "authentic") return tr("Tipp: Spannung, dann Ruhe – die Musik kommt zuhause an.", "Tip: Tension, then rest – the music arrives home.");
  if (key === "half") return tr("Tipp: Der letzte Akkord bleibt in der Luft hängen – da kommt noch etwas.", "Tip: The last chord hangs in the air – more is coming.");
  if (key === "deceptive") return tr("Tipp: Du erwartest Zuhause, aber es klingt weich und überrascht.", "Tip: You expect home, but it sounds soft and surprised.");
  if (key === "plagal") return tr("Tipp: Ruhig und ohne Leitton-Zug – wie ein „Amen“.", "Tip: Calm and without a leading-note pull – like an “Amen”.");
  return tr("Tipp: Achte nur auf die letzten beiden Takte.", "Tip: Focus on the last two bars only.");
}

function getCadenceEndingScaffoldAha(ex) {
  const key = ex?.targetItem?.key || "";
  if (key === "authentic") return tr("Ganzschluss: Die Dominante löst sich in die Tonika auf.", "Perfect cadence: the dominant resolves to the tonic.");
  if (key === "half") return tr("Halbschluss: Die Phrase endet offen auf der Dominante.", "Imperfect cadence: the phrase ends open on the dominant.");
  if (key === "deceptive") return tr("Trugschluss: Statt der Tonika kommt die Parallele.", "Interrupted cadence: the relative chord replaces the tonic.");
  if (key === "plagal") return tr("Plagalschluss: Subdominante → Tonika, ganz ohne Leitton.", "Plagal cadence: subdominant → tonic, with no leading note.");
  return tr("Stark! Achte beim nächsten Mal wieder auf das Ende der Phrase.", "Great! Next time, listen again to how the phrase ends.");
}

Object.assign(TUTORIAL_RECIPES, {
  "cadence-ending": {
    groupId: "cadence-ending",
    title: () => tr("Schlussarten verstehen", "Understanding Cadence Endings"),
    lens: {
      ideaTitle: () => tr("Wie endet eine Phrase?", "How does a phrase end?"),
      ideaText: () => tr(
        "Wie ein Satz endet auch eine musikalische Phrase mit einem Satzzeichen: Punkt (Ganzschluss), Komma (Halbschluss), Überraschung (Trugschluss) oder ein ruhiges „Amen“ (Plagalschluss).",
        "Like a sentence, a musical phrase ends with punctuation: a full stop (perfect), a comma (imperfect), a surprise (interrupted) or a calm “Amen” (plagal)."
      ),
      ideaMascotNote: () => tr(
        "Entscheidend sind nur die letzten beiden Akkorde – Takt 1 und 2 stellen dir nur das Zuhause vor.",
        "Only the last two chords decide – bars 1 and 2 just set up home."
      ),
      ideaSvg: (ex) => buildTutorialJourneySvg("overview", ex?.tonality === "minor"),
      contrastTitle: () => tr("Hör die Schlüsse nacheinander!", "Hear the endings one by one!"),
      contrastHint: () => tr(
        "Alle beginnen gleich – achte nur darauf, wie sie enden.",
        "They all start the same way – just listen to how they end."
      ),
      contrastDoneHint: () => tr(
        "Genau so unterscheiden sich die Schlussarten: angekommen, offen, überrascht oder feierlich ruhig.",
        "That is how the cadences differ: arrived, open, surprised or solemnly calm."
      ),
      contrastSvg: (activeId, ex) => buildTutorialJourneySvg(activeId === "authentic" ? "full" : (activeId === "half" ? "tension" : "overview"), ex?.tonality === "minor"),
      contrastOptions: (ex) => {
        const isMinor = ex?.tonality === "minor";
        const ton = isMinor ? "minor" : "major";
        const pool = Array.isArray(ex?.choices) && ex.choices.length ? ex.choices : CADENCE_ENDING_KEYS;
        const meta = {
          authentic: { tone: "sage", sub: tr("kommt zur Ruhe", "comes to rest") },
          half: { tone: "peach", sub: tr("bleibt offen", "stays open") },
          deceptive: { tone: "lilac", sub: tr("biegt überraschend ab", "swerves unexpectedly") },
          plagal: { tone: "sage", sub: tr("ruhig wie ein „Amen“", "calm like an “Amen”") }
        };
        return CADENCE_ENDING_KEYS.filter(k => pool.includes(k)).map(k => {
          const def = getLocalizedCadenceEndingDef(k, ton);
          return {
            id: k,
            tone: meta[k].tone,
            title: `${def.short} (${def.formula})`,
            sub: meta[k].sub,
            play: () => playTutorialCadenceEnding(k, isMinor)
          };
        });
      },
      trickTitle: () => tr("Dein Hör-Trick", "Your listening trick"),
      tricks: () => [
        tr("Frag dich am Ende: Bin ich zuhause angekommen – oder geht es noch weiter?", "Ask at the end: have I arrived home – or does it carry on?"),
        tr("Angekommen mit Zug (Ganzschluss) oder ganz ohne Leitton (Plagalschluss)? Offen auf der Spannung (Halbschluss) oder weich daneben (Trugschluss)?", "Arrived with a pull (perfect) or with no leading note at all (plagal)? Open on the tension (imperfect) or softly off-target (interrupted)?")
      ],
      startCta: () => tr("▶ 1× gemeinsam üben", "▶ Practice 1× together")
    },
    buildCuratedExample: buildCuratedCadenceEndingDemoExercise,
    guided: {
      mode: "tiles",
      listenTitle: () => tr("Erst gemeinsam hören", "Listen together first"),
      listenText: () => tr(
        "Hör die 4 Takte an – achte besonders auf Takt 3 und 4: Wie endet die Phrase?",
        "Listen to the 4 bars – focus on bars 3 and 4: how does the phrase end?"
      ),
      actTitle: () => tr("Jetzt du – tippe die Lösung!", "Your turn — tap the answer!"),
      actText: (lbl) => tf(
        "Die Dominante löst sich in die Tonika auf: Das ist ein {lbl}. Tippe die Kachel unten selbst an!",
        "The dominant resolves to the tonic: that is a {lbl}. Tap the glowing tile below yourself!",
        { lbl }
      ),
      doneTitle: (lbl) => tf("{lbl} erkannt ✓", "Spotted {lbl} ✓", { lbl }),
      doneText: () => tr(
        "Hörst du, wie die Musik angekommen ist? Jetzt starten 2 Aufgaben mit Stützrädern.",
        "Hear how the music has arrived? Now 2 tasks start with gentle training wheels."
      ),
      playConfirmation: (ex) => {
        if (!ex || !audioEngine?.isInitialized) return;
        const pair = (ex.hiddenIndices || [2, 3]).map(i => ex.bars?.[i]).filter(Boolean);
        pair.forEach((bar, idx) => {
          scheduleTutorialTimer(() => {
            audioEngine.playStep(bar.notes, idx === pair.length - 1 ? 1.15 : 0.72, bar.bass, "cadence");
          }, idx * 640);
        });
      }
    },
    scaffold: {
      anchorText: () => tr("Hör auf die letzten beiden Takte: angekommen oder offen?", "Listen to the last two bars: arrived or open?"),
      tipText: (ex) => getCadenceEndingScaffoldTip(ex),
      ahaText: (ex) => getCadenceEndingScaffoldAha(ex)
    }
  }
});

// Gleiches E–G-Beispiel wie beim Lesen, hier setzt man G selbst.
TUTORIAL_RECIPES["notation-build"] = {
  groupId: "notation-build",
  title: notationBuildTitle,
  lens: {
    ...TUTORIAL_RECIPES["notation-intervals"].lens,
    ideaTitle: notationBuildTitle, ideaMascotNote: notationBuildHint,
    contrastDoneHint: notationBuildHint, trickTitle: notationBuildTitle,
    tricks: () => [notationBuildHint(), tr("Zähle den Ausgangston mit.", "Count the starting note too.")]
  },
  buildCuratedExample(base) {
    const tones = [0, 2].map(step => getNotationNoteFromStaffStep("treble", step));
    const demo = { ...base, level: 1, isTutorialDemo: true, keySignatureId: "none", notationKeyMode: "none",
      entryStep: null, entrySign: 0, entryResult: "", entryError: "",
      targetItem: { key: "N3", tones, clefId: "treble", keySignatureId: "none", melodic: true, playNotes: ["E4", "G4"] } };
    updateNotationEntryQueue(demo);
    return demo;
  },
  guided: {
    mode: "entry", skipListenAudio: true,
    listenTitle: notationBuildTitle, listenText: notationBuildHint,
    actTitle: notationBuildPrompt, actText: TUTORIAL_RECIPES["notation-intervals"].lens.ideaText,
    doneTitle: () => tr("Richtig!", "Correct!"), doneText: notationBuildHint, playConfirmation: playNotationIntervalDemo
  },
  scaffold: { anchorText: notationBuildHint, tipText: notationBuildPrompt, ahaText: () => tr("Richtig!", "Correct!") }
};

TUTORIAL_RECIPES["notation-chord-build"] = {
  groupId: "notation-chord-build",
  title: chordEntryTitle,
  lens: {
    ...TUTORIAL_RECIPES["notation-chords"].lens,
    ideaTitle: chordEntryTitle,
    ideaText: chordEntryHint,
    ideaMascotNote: () => tr("C-Dur (C – E – G)", "C Major (C – E – G)"),
    trickTitle: chordEntryTitle,
    tricks: () => [chordEntryHint(), tr("Ergänze E und G über C. Die Reihenfolge ist egal.", "Add E and G above C in either order.")]
  },
  buildCuratedExample(base) {
    const tones = chordEntryTones(spellNotationChord("C", 0, "maj"), 0, "treble", "none", -2);
    const demo = { ...base, level: 1, isTutorialDemo: true, isChordBuilding: true, isNotationEntry: true,
      keySignatureId: "none", notationKeyMode: "none", targetItem: {
        key: "maj", rootLetter: "C", rootAcc: 0, inversion: 0, clefId: "treble", keySignatureId: "none",
        tones, playNotes: tones.map(n => n.noteName)
      } };
    resetNotationEntry(demo);
    return demo;
  },
  guided: {
    mode: "entry", skipListenAudio: true,
    listenTitle: chordEntryTitle, listenText: chordEntryHint,
    actTitle: notationBuildPrompt,
    actText: () => tr("Ergänze E und G über C. Die Reihenfolge ist egal.", "Add E and G above C in either order."),
    doneTitle: () => tr("Richtig!", "Correct!"), doneText: () => tr("C-Dur (C – E – G)", "C Major (C – E – G)"),
    playConfirmation: playNotationEntrySolution
  },
  scaffold: { anchorText: chordEntryHint, tipText: notationBuildPrompt, ahaText: () => tr("Richtig!", "Correct!") }
};

function getTutorialRecipe(groupId) {
  if (groupId && Object.prototype.hasOwnProperty.call(TUTORIAL_RECIPES, groupId)) {
    return TUTORIAL_RECIPES[groupId];
  }
  return findRegisteredTutorialRecipe(groupId);
}
