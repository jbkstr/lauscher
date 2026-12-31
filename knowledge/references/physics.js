// Lauscher • Wissen – references/physics
"use strict";

registerRenderers("physics", {
  de: function() {
  return `
    <!-- 1. Wie Schall entsteht & was Sinuskurven sind -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Wie Schall &amp; Klänge entstehen</span>
        <span class="k-ratio-chip">ca. 343 m/s</span>
      </div>
      <h4>Vom Luftwackeln bis zur Sinuskurve</h4>
      <p>
        Zupfst du eine Gitarrensaite an oder summst los, wackelt etwas ganz schnell hin und her. Dieses Zittern schubst winzige Luftteilchen an – genau wie Wellen auf dem Wasser breitet sich eine Druckwelle mit rund <strong>343 Metern pro Sekunde</strong> aus. Kommt sie bei dir an, wackelt dein Trommelfell exakt im gleichen Takt mit, und dein Gehirn macht daraus Musik.
      </p>
      <p>
        Stell dir eine Schaukel vor, die völlig ruckfrei und gleichmäßig vor- und zurückschwingt: Zeichnest du diese sanfte Bewegung über die Zeit auf, entsteht eine <strong>Sinuskurve</strong>. Sie ist der Ur-Baustein jedes Klangs und hat genau <strong>eine einzige Frequenz</strong> ohne Extras. Echte Instrumente schwingen dagegen viel „knubbeliger“, weil sie viele Zusatzwellen gleichzeitig mischen.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Reine Sinuskurve (1 Frequenz)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Super runde S-Kurve ohne Zacken – klingt glatt und neutral, wie eine Stimmgabel oder leises Pfeifen.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Echter Klang (Grundton + Obertöne)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Viele Sinuskurven legen sich übereinander. Diese Zacken und Dellen verleihen jedem Instrument seinen Charakter.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Hertz (Hz) = Schwing-Tempo</strong>
          <span><code>65 Hz</code> (tiefes <code>C2</code>) schwingt 65-mal pro Sekunde – eine echte <strong>5,24 Meter</strong> lange Welle im Raum! <code>440 Hz</code> (<code>A4</code>) misst nur noch <strong>78 cm</strong>.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Oktave = Doppeltes Tempo</strong>
          <span>Unser Ohr denkt in Verhältnissen: Von <code>220 → 440 Hz</code> (+220 Hz) und <code>440 → 880 Hz</code> (+440 Hz) klingt der Sprung exakt gleich – beides ist 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Amplitude = Lautstärke</strong>
          <span>Wie stark die Welle ausschlägt (gemessen in Dezibel, dB), macht den Ton lauter oder leiser. Das Tempo (die Tonhöhe) bleibt davon unberührt.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Wellenform = Klangfarbe</strong>
          <span>Glatte Welle = weich wie eine Flöte. Zackige Welle = bissig und obertonreich wie eine verzerrte E-Gitarre oder Trompete.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>Direkt reinhören – Oktavsprung &amp; verschiedene Wellenformen auf C4 (261,6 Hz):</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Reine Sinuskurve</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Dreieck (weicher)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Sägezahn (bissig)</button>
        </div>
      </div>
    </article>

    <!-- 2. Das Frequenzspektrum -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Das Frequenzspektrum</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>Der Klang-Fingerabdruck: Was steckt in einem Ton?</h4>
      <p>
        Spielen ein Klavier und eine Gitarre genau denselben Ton <code>C4</code>, erkennst du sofort den Unterschied – obwohl die Hauptfrequenz identisch ist! Das Geheimnis liegt im <strong>Frequenzspektrum</strong>: Jeder natürliche Ton ist eigentlich ein ganzes Team aus vielen Sinuskurven gleichzeitig.
      </p>
      <p>
        Ein Spektrum (oder ein Visualizer im Musik-Player) zeigt wie ein Röntgenbild an, welche Frequenzen wie laut mitmischen: Ganz links steht der Grundton (<code>1×</code>), rechts daneben leuchten seine schnelleren Geschwister (Obertöne <code>2×</code> bis <code>10×</code>). Wähle einen Klang und hör sofort den Unterschied:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Reiner Sinuston:</strong> Nur ein einziger Balken bei 1× – null Obertöne. Klingt sehr glatt, fast steril, weil keine höheren Frequenzen mitfärben.">▶ Sinuston (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Klavier (Sample):</strong> Kräftiger Grundton, dazu runde untere Obertöne, die nach oben sanft ausfaden – deshalb klingt das Piano voll und warm.">▶ Klavier-Sample (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Gitarre (Sample):</strong> Die gezupfte Saite packt deutlich mehr Energie in die mittleren und oberen Balken – daher kommen Brillanz und Anschlags-„Pluck“.">▶ Gitarre-Sample (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Streicher (Sample):</strong> Der Bogen regt selbst hohe Obertöne (6×–10×) dauerhaft an. Darum schimmern Streicher seidig und setzen sich im Mix gut durch.">▶ Streicher-Sample (C4)</button>
        </div>

        <div class="freq-spec-bars">
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill" data-spec-bar style="height:100%"></div></div><span class="freq-spec-label">1×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">2×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">3×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">4×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">5×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">6×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">7×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">8×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">9×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">10×</span></div>
        </div>

        <div id="freqSpecCaption" class="freq-spec-caption">
          <strong>Reiner Sinuston:</strong> Nur ein einziger Balken bei 1× – null Obertöne. Klingt sehr glatt, fast steril, weil keine höheren Frequenzen mitfärben.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Sub &amp; Bass (20 – 250 Hz)</strong>
          <span>Kickdrum, E-Bass und Fundament. Diese langen Wellen spürst du oft zuerst in der Magengrube.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Mitten &amp; Wärme (250 Hz – 2 kHz)</strong>
          <span>Hier leben Gesang, Klavierkörper und Gitarrenakkorde. Zu viel davon klingt schnell „topfig“.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Präsenz &amp; Biss (2 – 6 kHz)</strong>
          <span>Konsonanten wie „T“ und „K“, Plektrum-Klick und Klarheit. Unser Ohr ist hier besonders sensibel.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Luft &amp; Glanz (6 – 20 kHz)</strong>
          <span>Becken-Schimmer, feines Atmen und seidiger Raumklang bis hoch zur menschlichen Hörgrenze.</span>
        </div>
      </div>
    </article>

    <!-- 3. Interaktives 3-Spur-Wellenlabor -->
    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Interaktives Wellen-Labor</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Welle anhalten</button>
      </div>
      <h4>Wellenlängen &amp; Mischwellen live beobachten</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        Die gestrichelten Linien markieren je <strong>1 volle Welle des Grundtons (grün)</strong>. Darunter schwingt der <strong>2. Ton (orange)</strong> – und ganz unten in Spur 3 siehst du die echte <strong>Summe beider Wellen</strong>, genau so wie sie an dein Trommelfell drückt.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Oktave (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">Quinte (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">Quarte (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">Gr. Terz (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">Kl. Terz (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">Gr. Sexte (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Tritonus (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">Kl. Sekunde (16:15)</button>
      </div>
    </div>

    <!-- 4. Stehende Wellen & erweiterte Obertonreihe (1-12) -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Das Naturgesetz der Musik</span>
        <span class="k-ratio-chip">1× bis 12× Grundton</span>
      </div>
      <h4>Stehende Wellen &amp; die Obertonreihe (1. bis 12. Teilton)</h4>
      <p>
        Zupfst du eine Saite an, die links und rechts festgespannt ist, bleibt sie an den Enden still stehen. Deshalb schwingt sie gleichzeitig als Ganzes, in Hälften (doppelt so schnell), in Dritteln (dreimal so schnell), Vierteln… So entsteht in jedem einzigen Ton von Natur aus eine ganze Leiter an versteckten Obertönen!
      </p>
      <p>
        Tipp auf die Kacheln! Besonders spannend sind die lila markierten Töne <strong>7</strong> und <strong>11</strong> (das „Alphorn-Fa“): Sie liegen <em>zwischen</em> zwei Klaviertasten (die 7 rund 31 Cent unter dem b) – unverfälschte Natur pur.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">${ot.num}. Teilton</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Warum Dur so selbstverständlich klingt:</strong> Die Teiltöne <strong>4 : 5 : 6</strong> ergeben automatisch einen strahlenden Dur-Dreiklang. Ein reiner Moll-Dreiklang taucht viel weiter oben erst bei <strong>10 : 12 : 15</strong> auf!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Ganze Reihe (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Dur-Kern (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Moll-Kern (10:12:15)</button>
      </div>
    </article>

    <!-- 5. Schwebung (Beats) -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Akustische Schwebung</span>
        <span class="k-ratio-chip">Abstand in Hz = Puls/Sek.</span>
      </div>
      <h4>Wenn Wellen „pumpen“: Stimmen nach Gehör</h4>
      <p>
        Klingen zwei Saiten fast gleich hoch, laufen ihre Wellenberge mal zusammen (doppelter Ausschlag, also lauter) und kurz darauf genau gegeneinander (kurz leise). Dieses hörbare Wabern („wau-wau-wau“) heißt <strong>Schwebung</strong>. Wie oft es pro Sekunde pulsiert, verrät exakt die <strong>Hertz-Differenz</strong>! Sind beide Saiten perfekt gestimmt, wird das Wabern komplett ruhig.
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · perfekt ruhig)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2x/Sek.)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · schnelles Flirren)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · rauer Reibungsklang)</button>
      </div>
    </article>

    <!-- 6. Reine Stimmung vs. Gleichstufige Klavier-Stimmung -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Stimmung &amp; Klavier-Kompromiss</span>
        <span class="k-ratio-chip">+23,5 Cent Lücke</span>
      </div>
      <h4>Warum kein Klavier der Welt „komplett rein“ gestimmt ist</h4>
      <p>
        Eine schräge Laune der Physik: Stapelt man 12 perfekte Quinten (3:2) übereinander, landet man ganz knapp zu hoch – um rund <strong>23,5 Cent</strong> höher als 7 exakte Oktaven! Würde ein Klavierbauer C-Dur absolut rein stimmen, klängen entfernte Tonarten wie Fis-Dur grauenhaft schief.
      </p>
      <p>
        Der clevere Kompromiss unserer modernen Musik heißt <strong>gleichstufige Stimmung</strong>: Die Oktave wird schlicht in 12 exakt gleich große Mini-Schritte geteilt. Jetzt funktioniert zwar jeder Song in jeder Tonart – aber dafür schwingt unsere große Terz (C–E) auf jedem Klavier um <strong>14 Cent höher</strong> als die reine Natur-Terz. Hör den Unterschied zwischen theoretischer Naturstimmung und einem echten Klavier-Sample:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Reine Naturstimmung (5:4)</h5>
          <p>Null Schwebung – schmilzt glatt zusammen, funktioniert aber nicht in allen Tonarten:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ Reine Terz (5:4 · glatt)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Reiner C-Dur-Dreiklang</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Klavier / Gleichstufig (+14 ct)</h5>
          <p>Echte Studio-Klaviersamples: leichtes Schimmern – dafür in allen 12 Tonarten spielbar:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ Klavier-Terz (Sample C4 + E4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ Klavier C-Dur (Sample)</button>
        </div>
      </div>
    </article>
  `;
},
  en: function renderPhysicsReferenceHTML_EN() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. How Sound &amp; Tones Happen</span>
        <span class="k-ratio-chip">approx. 343 m/s</span>
      </div>
      <h4>From Vibrating Air to a Sine Curve</h4>
      <p>
        Pluck a guitar string or start humming, and something wiggles back and forth fast. Those tiny vibrations bump nearby air molecules — sending a pressure ripple across the room at roughly <strong>343 meters per second</strong> (1,125 ft/s). When that ripple hits your ear, your eardrum wiggles in the exact same rhythm and your brain turns it into music.
      </p>
      <p>
        Picture a playground swing gliding smoothly back and forth with zero jerks: if you plot that gentle up-and-down motion over time, you get a <strong>sine wave</strong> (<em>sine curve</em>). It is nature’s purest building block — just <strong>one single frequency</strong> with zero extras. Real instruments, though, wobble in bumpier shapes because they blend lots of extra waves together at once.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Pure Sine Wave (1 frequency)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Smooth S-curve with zero sharp corners — sounds clean and neutral, like a tuning fork or a soft whistle.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Real Tone (Root + Overtones)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Multiple sine waves stack together. Those peaks and dips are what give each instrument its signature voice.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Hertz (Hz) = Speed</strong>
          <span><code>65 Hz</code> (low <code>C2</code>) shakes 65 times per second — a physical <strong>5.24 meter (17 ft)</strong> air wave! <code>440 Hz</code> (<code>A4</code>) shrinks to just <strong>78 cm (2.5 ft)</strong>.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Octave = Double Speed</strong>
          <span>Your ear tracks ratios, not raw Hz: jumping <code>220 → 440 Hz</code> (+220 Hz) and <code>440 → 880 Hz</code> (+440 Hz) feels like the exact same step — 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Amplitude = Volume</strong>
          <span>How hard the wave pushes back and forth (decibels, dB) controls loudness without changing pitch at all.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Wave Shape = Tone Color</strong>
          <span>Smooth wave = soft and flute-like. Jagged wave = edgy and bright like a trumpet or distorted guitar.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>Listen in – Octave Jumps &amp; Wave Shapes on C4 (261.6 Hz):</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Pure Sine Wave</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Triangle (Softer)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Sawtooth (Edgy)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. The Frequency Spectrum</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>Sonic Fingerprint: What’s Actually Inside a Note?</h4>
      <p>
        If a piano and a guitar both play the exact same <code>C4</code>, you can tell them apart in a split second — even though the main pitch is identical! The secret is their <strong>frequency spectrum</strong>: every real-world tone is a whole crew of sine waves sounding together at once.
      </p>
      <p>
        Think of a spectrum (like an EQ visualizer in your music app) as an X-ray of sound: on the far left sits the fundamental note (<code>1×</code>), and stretching to the right are its faster overtones (<code>2×</code> to <code>10×</code>). Pick a sound below to see and hear its recipe:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Pure Sine Tone:</strong> Just one lonely bar at 1× — zero overtones. Sounds ultra-clean, almost sterile, with no higher frequencies coloring the tone.">▶ Sine Wave (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Piano (Sample):</strong> Strong fundamental backed by round lower overtones that taper off gently higher up — giving piano its full, warm body.">▶ Piano Sample (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Guitar (Sample):</strong> Plucked strings pack noticeably more energy into the mid and upper bars — that’s where the bright snap and pluck attack live.">▶ Guitar Sample (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Strings (Sample):</strong> The bow keeps even high overtones (6×–10×) energized continuously — creating silky shimmer that cuts effortlessly through a mix.">▶ Strings Sample (C4)</button>
        </div>

        <div class="freq-spec-bars">
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill" data-spec-bar style="height:100%"></div></div><span class="freq-spec-label">1×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">2×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">3×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">4×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">5×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">6×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">7×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">8×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">9×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">10×</span></div>
        </div>

        <div id="freqSpecCaption" class="freq-spec-caption">
          <strong>Pure Sine Tone:</strong> Just one lonely bar at 1× — zero overtones. Sounds ultra-clean, almost sterile, with no higher frequencies coloring the tone.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Sub &amp; Bass (20 – 250 Hz)</strong>
          <span>Kick drums, basslines, low foundation. Long waves you often feel in your chest before you even analyze them.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Mids &amp; Warmth (250 Hz – 2 kHz)</strong>
          <span>Vocals, piano body, guitar chords. This zone builds fullness — push too much and things turn boxy.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Presence &amp; Bite (2 – 6 kHz)</strong>
          <span>Consonants (“T”, “K”), pick clicks, snare snap. Human ears are extra sensitive right here.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Air &amp; Shimmer (6 – 20 kHz)</strong>
          <span>Cymbal sizzle, vocal breath, fine upper sparkle stretching to the top limit of human hearing.</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Interactive Wave Lab</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Pause Wave</button>
      </div>
      <h4>Watch Two Waves Combine Live</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        Dashed lines mark <strong>1 full cycle of the root note (green)</strong>. Underneath is the <strong>2nd note (orange)</strong> — and Track 3 at bottom draws their real-time <strong>combined wave</strong> right as it reaches your eardrum.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_EN["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Octave (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">5th (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">4th (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">Maj 3rd (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">Min 3rd (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">Maj 6th (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Tritone (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">Min 2nd (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Nature’s Built-In Scale</span>
        <span class="k-ratio-chip">1× to 12× Root</span>
      </div>
      <h4>Standing Waves &amp; the Harmonic Overtone Series (1st–12th)</h4>
      <p>
        Hold down a guitar string at both ends and pluck it: the ends have to stay still, so the string naturally vibrates as one whole arch AND splits into halves (2× faster), thirds (3× faster), quarters (4×)… That means one single note secretly contains an entire ladder of overtones!
      </p>
      <p>
        Tap the tiles below! Notice the purple-highlighted tones <strong>7</strong> and <strong>11</strong> (the classic “Alphorn Fa”): they sit right <em>in the cracks between</em> piano keys — raw, natural harmonics.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_EN.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">Partial #${ot.num}</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Why Major Feels So Grounded:</strong> Harmonics <strong>4 : 5 : 6</strong> automatically spell out a bright major chord near the bottom. A pure minor chord hides way higher up at <strong>10 : 12 : 15</strong>!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_EN.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Full Series (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Major Core (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Minor Core (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Acoustic Beating</span>
        <span class="k-ratio-chip">Gap in Hz = Pulses/s</span>
      </div>
      <h4>Wobbling Waves: Tuning Strings by Ear</h4>
      <p>
        Play two strings tuned almost the same, and their wave peaks briefly line up (twice the amplitude, so louder), then collide upside-down (momentarily quieter). That slow “wah-wah-wah” pulse is called <strong>beating</strong>. How many pulses you hear per second equals the exact <strong>Hz difference</strong> between the notes — once they lock into tune, the wobble vanishes!
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · Rock Steady)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2 pulses/s)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · Fast Flutter)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · Gritty Friction)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Tuning &amp; The Piano Compromise</span>
        <span class="k-ratio-chip">+23.5 Cent Gap</span>
      </div>
      <h4>Why No Piano on Earth Is “Completely Pure”</h4>
      <p>
        A weird quirk of math: stack 12 mathematically pure 5ths (3:2) in a row and you overshoot 7 pure octaves by about <strong>23.5 cents</strong>! Tune a piano strictly pure for C Major, and distant keys like F# Major sound painfully out of tune.
      </p>
      <p>
        The clever fix behind modern music is <strong>Equal Temperament</strong>: the octave is split into 12 completely equal mini-steps. Every song now works in any key — though a piano’s Major 3rd (C–E) sits <strong>14 cents sharper</strong> than pure nature. Compare theoretical Just Intonation against real studio piano samples:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Pure Just Intonation (5:4)</h5>
          <p>Zero beating — melts smoothly together, but doesn’t work cleanly across all keys:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ Pure 3rd (5:4 · Steady)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Pure C Major Triad</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Piano / Equal Temperament (+14 ct)</h5>
          <p>Real studio piano samples: gentle shimmer — playable cleanly in all 12 keys:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ Piano 3rd (Sample C4 + E4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ Piano C Major (Sample)</button>
        </div>
      </div>
    </article>
  `;
},
  nl: function renderPhysicsReferenceHTML_NL() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Hoe geluid &amp; tonen ontstaan</span>
        <span class="k-ratio-chip">ca. 343 m/s</span>
      </div>
      <h4>Van trillende lucht tot een sinusgolf</h4>
      <p>
        Tokkel op een gitaarsnaar of begin te neuriën, en er trilt iets razendsnel heen en weer. Die kleine trillingen duwen tegen de luchtdeeltjes om zich heen — en sturen een drukgolf door de kamer met ongeveer <strong>343 meter per seconde</strong>. Zodra die golf je oor bereikt, trilt je trommelvlies in precies datzelfde ritme mee en maakt je brein er muziek van.
      </p>
      <p>
        Stel je een schommel voor die vloeiend en zonder schokken heen en weer zwaait: als je die rustige op-en-neergaande beweging uitzet in de tijd, krijg je een <strong>sinusgolf</strong> (<em>sinuskromme</em>). Het is de puurste bouwsteen in de natuur — slechts <strong>één enkele frequentie</strong> zonder iets extra’s. Echte instrumenten trillen daarentegen veel grilliger, omdat ze allerlei extra golven tegelijk mengen.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Zuivere sinusgolf (1 frequentie)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Vloeiende S-vorm zonder scherpe hoeken — klinkt helder en neutraal, zoals een stemvork of zacht gefluit.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Echte toon (grondtoon + boventonen)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Meerdere sinusgolven stapelen zich op. Die pieken en dalen geven elk instrument zijn eigen kenmerkende klank.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Hertz (Hz) = Snelheid</strong>
          <span><code>65 Hz</code> (lage <code>C2</code>) trilt 65 keer per seconde — een fysieke luchtgolf van <strong>5,24 meter</strong>! <code>440 Hz</code> (<code>A4</code>) krimpt tot slechts <strong>78 cm</strong>.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Octaaf = Dubbele snelheid</strong>
          <span>Je oor volgt verhoudingen, geen losse Hz-waarden: de sprong van <code>220 → 440 Hz</code> (+220 Hz) en <code>440 → 880 Hz</code> (+440 Hz) klinkt precies even groot — allebei 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Amplitude = Volume</strong>
          <span>Hoe sterk de golf heen en weer duwt (decibel, dB) bepaalt de luidheid zonder de toonhoogte te veranderen.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Golfvorm = Klankkleur</strong>
          <span>Vloeiende golf = zacht en fluitachtig. Hoekige golf = scherp en helder zoals een trompet of overstuurde gitaar.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>Luister mee – Octaafsprongen &amp; golfvormen op C4 (261,6 Hz):</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Zuivere sinusgolf</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Driehoek (zachter)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Zaagtand (scherp)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Het frequentiespectrum</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>Klank-vingerafdruk: wat zit er eigenlijk in een noot?</h4>
      <p>
        Als een piano en een gitaar precies dezelfde <code>C4</code> spelen, hoor je in een fractie van een seconde het verschil — ook al is de hoofdtoonhoogte identiek! Het geheim is hun <strong>frequentiespectrum</strong>: elke echte toon bestaat uit een hele groep sinusgolven die tegelijk klinken.
      </p>
      <p>
        Zie een spectrum (zoals een EQ-visualizer in je muziekapp) als een röntgenfoto van geluid: helemaal links zit de grondtoon (<code>1×</code>), en rechts daarvan strekken de snellere boventonen zich uit (<code>2×</code> tot <code>10×</code>). Kies hieronder een klank om het recept te zien en te horen:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Zuivere sinustoon:</strong> Slechts één eenzame balk bij 1× — nul boventonen. Klinkt brandschoon, bijna steriel, zonder hogere frequenties die de klank kleuren.">▶ Sinusgolf (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Piano (sample):</strong> Sterke grondtoon, ondersteund door ronde lagere boventonen die hogerop zachtjes uitdoven — dat geeft de piano zijn volle, warme klank.">▶ Pianosample (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Gitaar (sample):</strong> Getokkelde snaren stoppen merkbaar meer energie in de middelste en bovenste balken — daar komen het heldere randje en de plectrum-aanslag vandaan.">▶ Gitaarsample (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Strijkers (sample):</strong> De strijkstok houdt zelfs hoge boventonen (6×–10×) voortdurend in beweging — wat een zijdeachtige glans geeft die moeiteloos door een mix heen prikt.">▶ Strijkerssample (C4)</button>
        </div>

        <div class="freq-spec-bars">
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill" data-spec-bar style="height:100%"></div></div><span class="freq-spec-label">1×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">2×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">3×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">4×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">5×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">6×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">7×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">8×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">9×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">10×</span></div>
        </div>

        <div id="freqSpecCaption" class="freq-spec-caption">
          <strong>Zuivere sinustoon:</strong> Slechts één eenzame balk bij 1× — nul boventonen. Klinkt brandschoon, bijna steriel, zonder hogere frequenties die de klank kleuren.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Sub &amp; bas (20 – 250 Hz)</strong>
          <span>Kickdrums, baslijnen, het lage fundament. Lange golven die je vaak al in je borst voelt voordat je ze bewust analyseert.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Midden &amp; warmte (250 Hz – 2 kHz)</strong>
          <span>Zang, pianoklank, gitaarakkoorden. Dit gebied zorgt voor volheid — duw je te veel, dan klinkt het al snel dozig.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Presence &amp; scherpte (2 – 6 kHz)</strong>
          <span>Medeklinkers (‘T’, ‘K’), tikjes van een plectrum, de felheid van een snaredrum. Menselijke oren zijn hier extra gevoelig.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Lucht &amp; glans (6 – 20 kHz)</strong>
          <span>Het sissen van bekkens, adem in zang, fijne sprankeling helemaal tot aan de bovengrens van het menselijk gehoor.</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Interactief golflab</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Golf pauzeren</button>
      </div>
      <h4>Bekijk live hoe twee golven samensmelten</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        Stippellijnen markeren <strong>1 volledige trilling van de grondtoon (groen)</strong>. Daaronder staat de <strong>2e noot (oranje)</strong> — en spoor 3 onderaan tekent in real time hun <strong>gecombineerde golf</strong>, precies zoals die je trommelvlies bereikt.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_NL["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Octaaf (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">Kwint (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">Kwart (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">Grote terts (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">Kleine terts (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">Grote sext (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Tritonus (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">Kleine secunde (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. De ingebouwde toonladder van de natuur</span>
        <span class="k-ratio-chip">1× tot 12× grondtoon</span>
      </div>
      <h4>Staande golven &amp; de harmonische boventoonreeks (1e–12e)</h4>
      <p>
        Houd een gitaarsnaar aan beide uiteinden vast en tokkel erop: de uiteinden moeten stil blijven staan, dus de snaar trilt vanzelf als één grote boog EN splitst zich tegelijk in helften (2× zo snel), derden (3× zo snel), kwarten (4×)… Dat betekent dat één enkele toon stiekem een hele ladder van boventonen bevat!
      </p>
      <p>
        Tik op de tegels hieronder! Let op de paars gemarkeerde tonen <strong>7</strong> en <strong>11</strong> (de klassieke ‘alpenhoorn-fa’): ze liggen precies <em>tussen</em> de pianotoetsen in — rauwe, natuurlijke harmonischen.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_NL.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">Deeltoon #${ot.num}</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Waarom majeur zo stevig klinkt:</strong> Harmonischen <strong>4 : 5 : 6</strong> vormen onderaan vanzelf een helder majeurakkoord. Een zuiver mineurakkoord schuilt pas veel hogerop bij <strong>10 : 12 : 15</strong>!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_NL.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Volledige reeks (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Majeurkern (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Mineurkern (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Akoestische zweving</span>
        <span class="k-ratio-chip">Verschil in Hz = pulsen/s</span>
      </div>
      <h4>Wankelende golven: snaren op het gehoor stemmen</h4>
      <p>
        Speel twee snaren die bijna gelijk gestemd zijn, en hun golfpieken vallen even samen (dubbele uitslag, dus luider), om daarna tegen elkaar in te botsen (even zachter). Dat langzame ‘wah-wah-wah’-pulseren heet <strong>zweving</strong>. Hoeveel pulsen je per seconde hoort is gelijk aan het exacte <strong>Hz-verschil</strong> tussen de tonen — zodra ze zuiver gelijk staan, verdwijnt de zweving!
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · Rotsvast)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2 pulsen/s)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · Snel fladderen)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · Rauwe wrijving)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Stemming &amp; het pianocompromis</span>
        <span class="k-ratio-chip">+23,5 cent verschil</span>
      </div>
      <h4>Waarom geen enkele piano op aarde ‘helemaal zuiver’ is</h4>
      <p>
        Een gekke gril van de wiskunde: stapel 12 wiskundig zuivere kwinten (3:2) achter elkaar en je schiet 7 zuivere octaven voorbij met ongeveer <strong>23,5 cent</strong>! Stem je een piano strikt zuiver voor C majeur, dan klinken verre toonsoorten zoals Fis majeur pijnlijk vals.
      </p>
      <p>
        De slimme oplossing achter moderne muziek is de <strong>gelijkzwevende temperatuur</strong>: het octaaf wordt opgedeeld in 12 volkomen gelijke ministapjes. Elk nummer werkt nu in elke toonsoort — al ligt de grote terts (C–E) van een piano <strong>14 cent hoger</strong> dan in de zuivere natuur. Vergelijk theoretische reine stemming met echte studiopianosamples:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Zuivere reine stemming (5:4)</h5>
          <p>Geen zweving — smelt vloeiend samen, maar werkt niet zuiver in alle toonsoorten:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ Zuivere terts (5:4 · Stabiel)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Zuivere C-majeurdrieklank</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Piano / gelijkzwevend (+14 ct)</h5>
          <p>Echte studiopianosamples: lichte schittering — zuiver bespeelbaar in alle 12 toonsoorten:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ Pianoterts (sample C4 + E4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ Piano C majeur (sample)</button>
        </div>
      </div>
    </article>
  `;
},
  da: function renderPhysicsReferenceHTML_DA() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Hvordan lyd &amp; toner opstår</span>
        <span class="k-ratio-chip">ca. 343 m/s</span>
      </div>
      <h4>Fra vibrerende luft til en sinusbølge</h4>
      <p>
        Slå an en guitarstreng eller begynd at nynne, og noget vibrerer lynhurtigt frem og tilbage. Disse små svingningerne dytter på luftpartiklerne rundt sig – og sender en trykbølge gennem rummet i omtrent <strong>343 meter i sekundet</strong>. Så snart bølgen når dit øre, vibrerer trommehinden i præcis samme takt, og hjernen gør det til musik.
      </p>
      <p>
        Tænk dig en huske som svinger jævnt og blødt frem og tilbage: hvis du tegner den rolige bevægelse op og ned over tid, får du en <strong>sinusbølge</strong> (<em>sinuskurve</em>). Den er den reneste byggesten i naturen – kun <strong>én enkelt frekvens</strong> uden noget ekstra. Ægte instrumenter vibrerer derimod langt mere sammensat fordi de blander mange ekstra bølger samtidig.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Ren sinusbølge (1 frekvens)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Blød S-form uden skarpe kanter – lyder klart og neutralt, som en stemmegaffel eller blød fløjten.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Ægte tone (grundtone + overtoner)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Flere sinusbølger stables oven på hinanden. Toppene og dalene giver hvert instrument sin egen karakteristiske klang.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Hertz (Hz) = Hastighed</strong>
          <span><code>65 Hz</code> (dyb <code>C2</code>) svinger 65 gange i sekundet – en fysisk luftbølge på <strong>5,24 meter</strong>! <code>440 Hz</code> (<code>A4</code>) krymper til kun <strong>78 cm</strong>.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Oktav = Dobbelt hastighed</strong>
          <span>Øret følger forhold, ikke løse Hz-tal: springet fra <code>220 → 440 Hz</code> (+220 Hz) og <code>440 → 880 Hz</code> (+440 Hz) lyder præcis lige stort – begge er 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Amplitude = Lydstyrke</strong>
          <span>Hvor kraftig bølgen skubber frem og tilbage (decibel, dB) bestemmer lydstyrken uden at skifte tonehøjden.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Bølgeform = Klangfarve</strong>
          <span>Blød bølge = rund og fløjteagtig. Kantede bølge = skarp og lys som en trompet eller forvrænget guitar.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>Lyt med – oktavspring &amp; bølgeformer på C4 (261,6 Hz):</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Ren sinusbølge</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Trekant (blødere)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Savtak (skarp)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Frekvensspektret</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>Klang-fingeraftryk: hvad skjuler sig egentlig i én tone?</h4>
      <p>
        Når et klaver og en guitar spiller præcis samme <code>C4</code>, hører du forskellen på brøkdelen af et sekund – selv om grundtonen er identisk! Hemmeligheden er <strong>frekvensspektret</strong>: hver ægte tone består af en hel buket sinusbølger som klinger samtidig.
      </p>
      <p>
        Se på et spektrum (som en EQ-graf i din musikapp) som et røntgenbillede af lyd: helt til venstre står grundtonen (<code>1×</code>), og til højre strækker de hurtigere overtoner sig udover (<code>2×</code> til <code>10×</code>). Vælg en klang under for at se og høre opskriften:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Ren sinustone:</strong> Kun én enkelt søjle ved 1× – nul overtoner. Lyder krystalrent, næsten sterilt, uden højere frekvenser som farver klangen.">▶ Sinusbølge (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Klaver (sample):</strong> Stærk grundtone støttet af runde nedre overtoner som fader blødt ud opad – det giver klaveret sin fyldige, varme klang.">▶ Klaverlyd (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Guitar (sample):</strong> Klimprede strenge sender mærkbart mere energi ind i de midterste og øvre søjlerne – der kommer den lyse kant og plekteranslaget fra.">▶ Guitarsample (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Strygere (sample):</strong> Buen holder selv høje overtoner (6×–10×) i stadig bevægelse – noget som giver en silkeblød glans som bærer let gennem en mix.">▶ Strygersample (C4)</button>
        </div>

        <div class="freq-spec-bars">
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill" data-spec-bar style="height:100%"></div></div><span class="freq-spec-label">1×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">2×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">3×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">4×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">5×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">6×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">7×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">8×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">9×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">10×</span></div>
        </div>

        <div id="freqSpecCaption" class="freq-spec-caption">
          <strong>Ren sinustone:</strong> Kun én enkelt søjle ved 1× – nul overtoner. Lyder krystalrent, næsten sterilt, uden højere frekvenser som farver klangen.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Sub &amp; bas (20 – 250 Hz)</strong>
          <span>Stortrommer, baslinjer, det dybe fundament. Lange bølger du ofte kender i brystet før du bevidst analyserer dem.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Mellemtone &amp; varme (250 Hz – 2 kHz)</strong>
          <span>Vokal, klaverklang, guitarakkorder. Dette område giver fylde – presser du for meget, lyder det hurtigt boksagtig.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Præsens &amp; skarphed (2 – 6 kHz)</strong>
          <span>Konsonanter (»T«, »K«), plekterklik, snerten i en lilletromme. Menneskeøret er ekstra følsomt her.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Luft &amp; glans (6 – 20 kHz)</strong>
          <span>Bækkensus, åndedræt i vokal, fin gnist helt op til den øvre grænse for menneskelig hørelse.</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Interaktiv bølgelaboratorium</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Pause bølge</button>
      </div>
      <h4>Se direkte hvordan to bølger smelter sammen</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        Stiplede linjer markerer <strong>1 hel svingning af grundtonen (grøn)</strong>. Under står <strong>2. tone (orange)</strong> – og spor 3 nederst tegner i realtid den <strong>sammensatte bølgen</strong>, præcis sådan den rammer din trommehinde.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_DA["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Oktav (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">Kvint (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">Kvart (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">Stor terts (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">Lille terts (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">Stor sekst (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Tritonus (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">Lille sekund (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Naturens indbyggede skala</span>
        <span class="k-ratio-chip">1× til 12× grundtone</span>
      </div>
      <h4>Stående bølger &amp; den harmoniske overtonerække (1.–12.)</h4>
      <p>
        Hold en guitarstreng fast i begge ender og slå den an: enderne må stå stille, så strengen svinger både som én stor bue OG deler sig samtidig i halvdele (2× så hurtigt), tredeler (3×), fjerdedele (4×)… Det betyder at én enkelt tone i smug indeholder en hel stige af overtoner!
      </p>
      <p>
        Tryk på brikkerne under! Læg mærke til de lilla markerede toner <strong>7</strong> og <strong>11</strong> (den klassiske »alpehorn-fa«): de ligger lige <em>mellem</em> klavertangenterne – rå, naturlige overtoner.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_DA.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">Deltone #${ot.num}</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Hvorfor dur lyder så stabilt:</strong> Overtonerne <strong>4 : 5 : 6</strong> danner nederst helt af sig selv en klar durakkord. En ren molakkord gemmer sig først meget højere ope ved <strong>10 : 12 : 15</strong>!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_DA.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Hele rækken (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Durkerne (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Molkerne (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Akustisk svævning</span>
        <span class="k-ratio-chip">Forskel i Hz = pulser/s</span>
      </div>
      <h4>Vuggende bølger: stemme strenge på gehør</h4>
      <p>
        Spil to strenge som er næsten ens stemt, så falder bølgetoppene sammen et øjeblik (dobbelt udsving, altså kraftigere) før de modvirker hinanden (svagere). Den langsomme »wah-wah-wah«-pulseringen kaldes <strong>svævning</strong>. Antal pulser i sekundet er ens den nøjagtige <strong>Hz-forskellen</strong> mellem tonerne – så snart de stemmer rent, forsvinder svævningen!
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · Klippefast)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2 pulser/s)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · Hurtig blafren)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · Rå gnidning)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Stemning &amp; klaverkompromiset</span>
        <span class="k-ratio-chip">+23,5 cent forskel</span>
      </div>
      <h4>Hvorfor ikke ét eneste klaver på jorden er »helt rent«</h4>
      <p>
        Et mærkelig lune i matematikken: stabler du 12 matematisk rene kvinter (3:2) efter hinanden, skyter du forbi 7 rene oktaver med omtrent <strong>23,5 cent</strong>! Stemmer du et klaver strengt rent for c-dur, lyder fjerne tonearter som fis-dur smertefuldt surt.
      </p>
      <p>
        Den smarte løsning bag moderne musik er <strong>ligesvævende temperatur</strong>: oktaven deles i 12 helt lige små trin. Nu fungerer hver sang i alle tonearter – selv om den store terts (C–E) på klaveret ligger <strong>14 cent højere</strong> end i ren naturstemning. Sammenlign teoretisk ren stemning med ægte studiopianosamples:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Ren naturstemning (5:4)</h5>
          <p>Ingen svævning – smelter blødt sammen, men fungerer ikke rent i alle tonearter:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ Ren terts (5:4 · Stabil)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Ren C-durtreklang</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Klaver / ligesvævende (+14 ct)</h5>
          <p>Ægte studiopianosamples: let skimmer – rent spilbar i alle 12 tonearter:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ Klaverterts (sample C4 + E4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ Klaver c-dur (sample)</button>
        </div>
      </div>
    </article>
  `;
},
  no: function renderPhysicsReferenceHTML_NO() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Hvordan lyd &amp; toner oppstår</span>
        <span class="k-ratio-chip">ca. 343 m/s</span>
      </div>
      <h4>Fra vibrerende luft til en sinusbølge</h4>
      <p>
        Slå an en gitarstreng eller begynn å nynne, og noe vibrerer lynraskt frem og tilbake. Disse små svingningene dytter på luftpartiklene rundt seg – og sender en trykkbølge gjennom rommet i omtrent <strong>343 meter i sekundet</strong>. Så snart bølgen når øret ditt, vibrerer trommehinnen i nøyaktig samme takt, og hjernen gjør det til musikk.
      </p>
      <p>
        Tenk deg en huske som svinger jevnt og mykt frem og tilbake: hvis du tegner den rolige opp-og-ned-bevegelsen over tid, får du en <strong>sinusbølge</strong> (<em>sinuskurve</em>). Den er den reneste byggeklossen i naturen – bare <strong>én enkelt frekvens</strong> uten noe ekstra. Ekte instrumenter vibrerer derimot langt mer sammensatt fordi de blander mange ekstra bølger samtidig.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Ren sinusbølge (1 frekvens)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Myk S-form uten skarpe kanter – låter klart og nøytralt, som en stemmegaffel eller myk plystring.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Ekte tone (grunntone + overtoner)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Flere sinusbølger stables oppå hverandre. Toppene og dalene gir hvert instrument sin egen karakteristiske klang.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Hertz (Hz) = Hastighet</strong>
          <span><code>65 Hz</code> (dyp <code>C2</code>) svinger 65 ganger i sekundet – en fysisk luftbølge på <strong>5,24 meter</strong>! <code>440 Hz</code> (<code>A4</code>) krymper til bare <strong>78 cm</strong>.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Oktav = Dobbel hastighet</strong>
          <span>Øret følger forhold, ikke løse Hz-tall: spranget fra <code>220 → 440 Hz</code> (+220 Hz) og <code>440 → 880 Hz</code> (+440 Hz) låter nøyaktig like stort – begge er 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Amplitude = Volum</strong>
          <span>Hvor kraftig bølgen skyver frem og tilbake (desibel, dB) bestemmer lydstyrken uten å endre tonehøyden.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Bølgeform = Klangfarge</strong>
          <span>Myk bølge = rund og fløyteaktig. Kantete bølge = skarp og lys som en trompet eller vrengt gitar.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>Lytt med – oktavsprang &amp; bølgeformer på C4 (261,6 Hz):</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Ren sinusbølge</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Trekant (mykere)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Sagtann (skarp)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Frekvensspekteret</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>Klang-fingeravtrykk: hva skjuler seg egentlig i én tone?</h4>
      <p>
        Når et piano og en gitar spiller nøyaktig samme <code>C4</code>, hører du forskjellen på brøkdelen av et sekund – selv om grunntonen er identisk! Hemmeligheten er <strong>frekvensspekteret</strong>: hver ekte tone består av en hel bukett sinusbølger som klinger samtidig.
      </p>
      <p>
        Se på et spekter (som en EQ-graf i musikkappen din) som et røntgenbilde av lyd: helt til venstre står grunntonen (<code>1×</code>), og til høyre strekker de raskere overtonene seg utover (<code>2×</code> til <code>10×</code>). Velg en klang under for å se og høre oppskriften:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Ren sinustone:</strong> Bare én enslig søyle ved 1× – null overtoner. Låter krystallrent, nesten sterilt, uten høyere frekvenser som farger klangen.">▶ Sinusbølge (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Piano (sample):</strong> Sterk grunntone støttet av runde nedre overtoner som fader mykt ut oppover – det gir pianoet sin fyldige, varme klang.">▶ Pianosample (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Gitar (sample):</strong> Klimprede strenger sender merkbart mer energi inn i de midtre og øvre søylene – der kommer den lyse kanten og plekteranslaget fra.">▶ Gitarsample (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Strykere (sample):</strong> Buen holder selv høye overtoner (6×–10×) i stadig bevegelse – noe som gir en silkemyk glans som bærer lett gjennom en miks.">▶ Strykersample (C4)</button>
        </div>

        <div class="freq-spec-bars">
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill" data-spec-bar style="height:100%"></div></div><span class="freq-spec-label">1×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">2×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">3×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">4×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">5×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">6×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">7×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">8×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">9×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">10×</span></div>
        </div>

        <div id="freqSpecCaption" class="freq-spec-caption">
          <strong>Ren sinustone:</strong> Bare én enslig søyle ved 1× – null overtoner. Låter krystallrent, nesten sterilt, uten høyere frekvenser som farger klangen.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Sub &amp; bass (20 – 250 Hz)</strong>
          <span>Basstrommer, basslinjer, det dype fundamentet. Lange bølger du ofte kjenner i brystet før du bevisst analyserer dem.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Mellomtone &amp; varme (250 Hz – 2 kHz)</strong>
          <span>Vokal, pianoklang, gitarakkorder. Dette området gir fylde – presser du for mye, låter det raskt boksaktig.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Presens &amp; skarphet (2 – 6 kHz)</strong>
          <span>Konsonanter («T», «K»), plekterklikk, snerten i en skarptromme. Menneskeøret er ekstra følsomt her.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Luft &amp; glans (6 – 20 kHz)</strong>
          <span>Cymbalsus, pust i vokal, fin gnist helt opp til den øvre grensen for menneskelig hørsel.</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Interaktiv bølgelab</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Pause bølge</button>
      </div>
      <h4>Se direkte hvordan to bølger smelter sammen</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        Stiplede linjer markerer <strong>1 hel svingning av grunntonen (grønn)</strong>. Under står <strong>2. tone (oransje)</strong> – og spor 3 nederst tegner i sanntid den <strong>sammensatte bølgen</strong>, akkurat slik den treffer trommehinnen din.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_NO["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Oktav (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">Kvint (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">Kvart (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">Stor ters (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">Liten ters (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">Stor sekst (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Tritonus (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">Liten sekund (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Naturens innebygde skala</span>
        <span class="k-ratio-chip">1× til 12× grunntone</span>
      </div>
      <h4>Stående bølger &amp; den harmoniske overtonerekken (1.–12.)</h4>
      <p>
        Hold en gitarstreng fast i begge ender og slå den an: endene må stå stille, så strengen svinger både som én stor bue OG deler seg samtidig i halvdeler (2× så raskt), tredeler (3×), fjerdedeler (4×)… Det betyr at én enkelt tone i smug inneholder en hel stige av overtoner!
      </p>
      <p>
        Trykk på brikkene under! Legg merke til de lilla merkede tonene <strong>7</strong> og <strong>11</strong> (den klassiske «alpehorn-fa»): de ligger rett <em>mellom</em> pianotangentene – rå, naturlige overtoner.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_NO.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">Deltone #${ot.num}</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Hvorfor dur låter så stødig:</strong> Overtonene <strong>4 : 5 : 6</strong> danner nederst helt av seg selv en klar durakkord. En ren mollakkord gjemmer seg først mye høyere oppe ved <strong>10 : 12 : 15</strong>!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_NO.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Hele rekken (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Durkjerne (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Mollkjerne (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Akustisk svevning</span>
        <span class="k-ratio-chip">Forskjell i Hz = pulser/s</span>
      </div>
      <h4>Vuggende bølger: stemme strenger på gehør</h4>
      <p>
        Spill to strenger som er nesten likt stemt, så faller bølgetoppene sammen et øyeblikk (dobbelt utslag, altså sterkere) før de motvirker hverandre (svakere). Den langsomme «wah-wah-wah»-pulseringen kalles <strong>svevning</strong>. Antall pulser i sekundet er lik den nøyaktige <strong>Hz-forskjellen</strong> mellom tonene – så snart de stemmer rent, forsvinner svevningen!
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · Fjellstø)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2 pulser/s)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · Rask blaffring)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · Rå gnisning)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Stemming &amp; pianokompromisset</span>
        <span class="k-ratio-chip">+23,5 cent forskjell</span>
      </div>
      <h4>Hvorfor ikke ett eneste piano på jorda er «helt rent»</h4>
      <p>
        Et merkelig lune i matematikken: stabler du 12 matematisk rene kvinter (3:2) etter hverandre, skyter du forbi 7 rene oktaver med omtrent <strong>23,5 cent</strong>! Stemmer du et piano strengt rent for C-dur, låter fjerne tonearter som Fiss-dur smertefullt surt.
      </p>
      <p>
        Den smarte løsningen bak moderne musikk er <strong>likesvevende temperatur</strong>: oktaven deles i 12 helt like små steg. Nå fungerer hver låt i alle tonearter – selv om den store tersen (C–E) på pianoet ligger <strong>14 cent høyere</strong> enn i ren naturstemming. Sammenlign teoretisk ren stemming med ekte studiopianosamples:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Ren naturstemming (5:4)</h5>
          <p>Ingen svevning – smelter mykt sammen, men fungerer ikke rent i alle tonearter:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ Ren ters (5:4 · Stabil)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Ren C-durtreklang</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Piano / likesvevende (+14 ct)</h5>
          <p>Ekte studiopianosamples: lett skimmer – rent spillbar i alle 12 tonearter:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ Pianoters (sample C4 + E4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ Piano C-dur (sample)</button>
        </div>
      </div>
    </article>
  `;
},
  fr: function renderPhysicsReferenceHTML_FR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Comment naît le son</span>
        <span class="k-ratio-chip">env. 343 m/s</span>
      </div>
      <h4>De l’air qui vibre jusqu’à la courbe sinusoïdale</h4>
      <p>
        Pince une corde de guitare ou fredonne une note : quelque chose vibre très vite d’avant en arrière. Ce frémissement pousse les molécules d’air voisines, envoyant une vague de pression à environ <strong>343 mètres par seconde</strong> (plus de 1 200 km/h !). Lorsqu’elle atteint ton oreille, ton tympan vibre au même rythme et ton cerveau traduit cela en musique.
      </p>
      <p>
        Imagine une balançoire qui va et vient sans le moindre à-coup : si l’on trace ce mouvement régulier dans le temps, on obtient une <strong>sinusoïde</strong> (<em>courbe sinus</em>). C’est la brique élémentaire du son : <strong>une seule fréquence pure</strong>, sans rien autour. Les vrais instruments dessinent des ondes bien plus bosselées, car ils mélangent plusieurs vibrations à la fois.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Sinusoïde pure (1 fréquence)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Courbe en S bien ronde sans pointes — sonne lisse et neutre, comme un diapason ou un sifflement doux.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Vrai son (Fondamentale + Harmoniques)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Plusieurs sinusoïdes s’empilent. Ces pics et creux donnent à chaque instrument sa personnalité.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Hertz (Hz) = Vitesse</strong>
          <span><code>65 Hz</code> (<code>Do2</code> grave) vibre 65 fois par seconde — une vague de <strong>5,24 mètres</strong> dans la pièce ! <code>440 Hz</code> (<code>La4</code>) ne fait plus que <strong>78 cm</strong>.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Octave = Vitesse doublée</strong>
          <span>Ton oreille raisonne en proportions : sauter <code>220 → 440 Hz</code> (+220 Hz) et <code>440 → 880 Hz</code> (+440 Hz) donne exactement la même impression — 2:1 !</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Amplitude = Volume</strong>
          <span>L’ampleur du mouvement (en décibels, dB) rend le son plus fort ou plus faible, sans jamais changer la hauteur de la note.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Forme d’onde = Timbre</strong>
          <span>Onde lisse = son doux façon flûte. Onde dentelée = son mordant façon trompette ou guitare saturée.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>À tester – Sauts d’octave &amp; Formes d’onde sur Do4 (261,6 Hz) :</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Sinusoïde pure</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Triangle (plus doux)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Dents de scie (mordant)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Le spectre fréquentiel</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>L’empreinte digitale du son : que cache une note ?</h4>
      <p>
        Si un piano et une guitare jouent exactement le même <code>Do4</code>, tu les reconnais instantanément — même si la note de base a la même fréquence ! Le secret, c’est le <strong>spectre fréquentiel</strong> : chaque son réel est en fait une équipe de sinusoïdes qui résonnent ensemble.
      </p>
      <p>
        Un spectre (comme un analyseur d’égaliseur) montre telle une radio quelles fréquences jouent et à quel volume : tout à gauche se tient la fondamentale (<code>1×</code>), et à droite ses harmoniques plus rapides (<code>2×</code> à <code>10×</code>). Choisis un son pour voir et entendre sa recette :
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Sinusoïde pure :</strong> Une seule barre à 1× — zéro harmonique. Un son très lisse, presque neutre, sans fréquences aiguës pour le colorer.">▶ Sinusoïde (Do4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Piano (Sample) :</strong> Fondamentale solide et premiers harmoniques ronds qui s’éteignent en douceur vers le haut — d’où cette rondeur chaleureuse.">▶ Piano (Sample Do4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Guitare (Sample) :</strong> La corde pincée injecte nettement plus d’énergie dans le milieu et le haut du spectre — c’est ce qui donne le mordant et le claquement d’attaque.">▶ Guitare (Sample Do4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Cordes (Sample) :</strong> L’archet entretient même les harmoniques aigus (6×–10×) en continu — offrant ce grain soyeux qui perce facilement dans un mix.">▶ Cordes (Sample Do4)</button>
        </div>

        <div class="freq-spec-bars">
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill" data-spec-bar style="height:100%"></div></div><span class="freq-spec-label">1×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">2×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">3×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">4×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">5×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">6×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">7×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">8×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">9×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">10×</span></div>
        </div>

        <div id="freqSpecCaption" class="freq-spec-caption">
          <strong>Sinusoïde pure :</strong> Une seule barre à 1× — zéro harmonique. Un son très lisse, presque neutre, sans fréquences aiguës pour le colorer.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Sub &amp; Basses (20 – 250 Hz)</strong>
          <span>Grosse caisse, basse, assise. Des ondes si amples qu’on les sent souvent dans la poitrine avant de les détailler.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Médiums &amp; Corps (250 Hz – 2 kHz)</strong>
          <span>Voix, corps du piano, accords de guitare. Trop d’énergie ici rend vite le son « étouffé ».</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Présence &amp; Attaque (2 – 6 kHz)</strong>
          <span>Consonnes (« T », « K »), claquement du médiator et clarté. Zone où l’oreille est ultra-sensible.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Air &amp; Brillance (6 – 20 kHz)</strong>
          <span>Scintillement des cymbales, souffle subtil et détails soyeux jusqu’aux limites de l’audition humaine.</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Labo d’ondes interactif</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Mettre en pause</button>
      </div>
      <h4>Observer deux ondes fusionner en direct</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        Les pointillés marquent <strong>1 cycle complet de la fondamentale (vert)</strong>. Dessous vibre la <strong>2e note (orange)</strong> — et la piste 3 tout en bas montre leur véritable <strong>onde combinée</strong> telle qu’elle arrive sur ton tympan.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_FR["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Octave (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">Quinte (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">Quarte (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">3ce maj (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">3ce min (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">6te maj (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Triton (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">2de min (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. La gamme cachée de la nature</span>
        <span class="k-ratio-chip">1× à 12× Fondamentale</span>
      </div>
      <h4>Ondes stationnaires &amp; Série des harmoniques (1er–12e)</h4>
      <p>
        Bloque une corde à ses deux extrémités et pince-la : comme les bords ne bougent pas, elle vibre d’un seul bloc ET se découpe en même temps par moitiés (2× plus vite), par tiers (3×), par quarts (4×)… Une seule note renferme donc naturellement toute une échelle d’harmoniques cachés !
      </p>
      <p>
        Touche les tuiles ! Les sons marqués en violet <strong>7</strong> et <strong>11</strong> (« Fa du cor des Alpes ») tombent <em>entre</em> deux touches de piano : de purs harmoniques naturels.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_FR.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">Harm. #${ot.num}</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Pourquoi le Majeur semble si naturel :</strong> Les harmoniques <strong>4 : 5 : 6</strong> forment tout de suite un accord majeur lumineux près de la base. L’accord mineur pur se cache bien plus haut vers <strong>10 : 12 : 15</strong> !</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_FR.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Série complète (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Accord majeur (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Accord mineur (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Battements acoustiques</span>
        <span class="k-ratio-chip">Écart en Hz = Puls./s</span>
      </div>
      <h4>Quand les ondes « pompent » : accorder à l’oreille</h4>
      <p>
        Joue deux cordes presque à l’unisson : leurs sommets s’additionnent un instant (amplitude double, donc plus fort) puis s’opposent (bref creux). Ce balancement (« oua-oua-oua ») s’appelle un <strong>battement</strong>. Le nombre de pulsations par seconde donne exactement l’<strong>écart en Hertz</strong> — quand les cordes sont parfaitement justes, le tremblement disparaît !
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · Stable)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2 puls./s)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · Scintillement)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · Frottement)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Accordage &amp; Compromis du piano</span>
        <span class="k-ratio-chip">Écart +23,5 cents</span>
      </div>
      <h4>Pourquoi aucun piano au monde n’est accordé « à 100 % pur »</h4>
      <p>
        Un étrange caprice des maths : empile 12 quintes pures (3:2) à la suite et tu dépasses légèrement 7 octaves justes — d’environ <strong>23,5 cents</strong> ! Si un accordeur réglait le piano parfaitement pur en Do majeur, les tonalités lointaines comme Fa♯ majeur sonneraient terriblement faux.
      </p>
      <p>
        L’astuce de la musique moderne s’appelle le <strong>tempérament égal</strong> : l’octave est découpée en 12 mini-pas strictement égaux. Chaque morceau fonctionne dans les 12 tons — au prix d’une tierce majeure (Do–Mi) un peu plus haute de <strong>14 cents</strong> sur le piano. Compare l’intonation juste et de vrais samples de piano :
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Intonation juste (Pur 5:4)</h5>
          <p>Zéro battement — fusion lisse, mais inutilisable dans toutes les tonalités :</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ Tierce pure (5:4 · lisse)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Triade Do majeur pure</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Piano / Tempérament égal (+14 ct)</h5>
          <p>Vrais samples studio de piano : léger miroitement — jouable dans les 12 tons :</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ Tierce piano (Sample Do4 + Mi4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ Do majeur piano (Sample)</button>
        </div>
      </div>
    </article>
  `;
},
  es: function renderPhysicsReferenceHTML_ES() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Cómo nace el sonido</span>
        <span class="k-ratio-chip">aprox. 343 m/s</span>
      </div>
      <h4>Del aire que vibra a la curva sinusoidal</h4>
      <p>
        Pulsa una cuerda de guitarra o tararea una nota: algo vibra muy deprisa hacia delante y hacia atrás. Ese temblor empuja las moléculas de aire vecinas y envía una onda de presión a unos <strong>343 metros por segundo</strong> (¡más de 1200 km/h!). Cuando llega a tu oído, el tímpano vibra al mismo ritmo y el cerebro lo traduce en música.
      </p>
      <p>
        Imagina un columpio que va y viene sin la menor sacudida: si se dibuja ese movimiento regular en el tiempo, se obtiene una <strong>sinusoide</strong> (<em>curva seno</em>). Es el ladrillo elemental del sonido: <strong>una sola frecuencia pura</strong>, sin nada alrededor. Los instrumentos reales dibujan ondas mucho más abolladas, porque mezclan varias vibraciones a la vez.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Sinusoide pura (1 frecuencia)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Curva en S bien redonda y sin picos: suena lisa y neutra, como un diapasón o un silbido suave.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Sonido real (fundamental + armónicos)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Varias sinusoides se apilan. Esos picos y valles dan a cada instrumento su personalidad.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Hercios (Hz) = velocidad</strong>
          <span><code>65 Hz</code> (<code>Do2</code> grave) vibra 65 veces por segundo: ¡una onda de <strong>5,24 metros</strong> en la habitación! <code>440 Hz</code> (<code>La4</code>) mide solo <strong>78 cm</strong>.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Octava = velocidad doblada</strong>
          <span>Tu oído razona en proporciones: saltar <code>220 → 440 Hz</code> (+220 Hz) y <code>440 → 880 Hz</code> (+440 Hz) da exactamente la misma impresión: ¡2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Amplitud = volumen</strong>
          <span>La amplitud del movimiento (en decibelios, dB) hace el sonido más fuerte o más débil, sin cambiar nunca la altura de la nota.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Forma de onda = timbre</strong>
          <span>Onda lisa = sonido suave tipo flauta. Onda dentada = sonido mordiente tipo trompeta o guitarra saturada.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>Para probar: saltos de octava &amp; formas de onda en Do4 (261,6 Hz):</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Sinusoide pura</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Triangular (más suave)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Diente de sierra (mordiente)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. El espectro de frecuencias</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>La huella dactilar del sonido: ¿qué esconde una nota?</h4>
      <p>
        Si un piano y una guitarra tocan exactamente el mismo <code>Do4</code>, los reconoces al instante, ¡aunque la nota base tenga la misma frecuencia! El secreto es el <strong>espectro de frecuencias</strong>: cada sonido real es en realidad un equipo de sinusoides que resuenan juntas.
      </p>
      <p>
        Un espectro (como un analizador de ecualizador) muestra, igual que una radiografía, qué frecuencias suenan y con qué volumen: a la izquierda del todo está la fundamental (<code>1×</code>) y a la derecha sus armónicos más rápidos (<code>2×</code> a <code>10×</code>). Elige un sonido para ver y oír su receta:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Sinusoide pura:</strong> Una sola barra en 1×, cero armónicos. Un sonido muy liso, casi neutro, sin frecuencias agudas que lo coloreen.">▶ Sinusoide (Do4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Piano (sample):</strong> Fundamental sólida y primeros armónicos redondos que se apagan con suavidad hacia arriba: de ahí esa redondez cálida.">▶ Piano (sample Do4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Guitarra (sample):</strong> La cuerda pulsada inyecta claramente más energía en la parte media y alta del espectro: eso da el mordiente y el chasquido del ataque.">▶ Guitarra (sample Do4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Cuerdas (sample):</strong> El arco mantiene incluso los armónicos agudos (6×–10×) de forma continua, ofreciendo ese grano sedoso que atraviesa fácilmente una mezcla.">▶ Cuerdas (sample Do4)</button>
        </div>

        <div class="freq-spec-bars">
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill" data-spec-bar style="height:100%"></div></div><span class="freq-spec-label">1×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">2×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">3×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">4×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">5×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">6×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">7×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">8×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">9×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">10×</span></div>
        </div>

        <div id="freqSpecCaption" class="freq-spec-caption">
          <strong>Sinusoide pura:</strong> Una sola barra en 1×, cero armónicos. Un sonido muy liso, casi neutro, sin frecuencias agudas que lo coloreen.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Subgraves &amp; graves (20 – 250 Hz)</strong>
          <span>Bombo, bajo, base. Ondas tan amplias que a menudo se sienten en el pecho antes de distinguirlas.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Medios &amp; cuerpo (250 Hz – 2 kHz)</strong>
          <span>Voz, cuerpo del piano, acordes de guitarra. Demasiada energía aquí vuelve el sonido «apagado» enseguida.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Presencia &amp; ataque (2 – 6 kHz)</strong>
          <span>Consonantes («T», «K»), chasquido de la púa y claridad. Zona en la que el oído es ultrasensible.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Aire &amp; brillo (6 – 20 kHz)</strong>
          <span>Destello de los platillos, soplo sutil y detalles sedosos hasta los límites de la audición humana.</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Laboratorio de ondas interactivo</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Pausar</button>
      </div>
      <h4>Observar en directo cómo se funden dos ondas</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        Las líneas de puntos marcan <strong>1 ciclo completo de la fundamental (verde)</strong>. Debajo vibra la <strong>2.ª nota (naranja)</strong>, y la pista 3, abajo del todo, muestra su verdadera <strong>onda combinada</strong> tal como llega a tu tímpano.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_ES["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Octava (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">Quinta (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">Cuarta (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">3.ª may (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">3.ª men (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">6.ª may (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Tritono (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">2.ª men (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. La escala oculta de la naturaleza</span>
        <span class="k-ratio-chip">1× a 12× la fundamental</span>
      </div>
      <h4>Ondas estacionarias &amp; serie armónica (1.º–12.º)</h4>
      <p>
        Fija una cuerda por sus dos extremos y púlsala: como los bordes no se mueven, vibra entera Y a la vez se divide en mitades (2× más rápido), en tercios (3×), en cuartos (4×)… ¡Una sola nota contiene de forma natural toda una escala de armónicos ocultos!
      </p>
      <p>
        ¡Toca las fichas! Los sonidos marcados en violeta <strong>7</strong> y <strong>11</strong> («Fa de la trompa alpina») caen <em>entre</em> dos teclas del piano: armónicos naturales puros.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_ES.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">Arm. #${ot.num}</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Por qué el mayor parece tan natural:</strong> Los armónicos <strong>4 : 5 : 6</strong> forman enseguida un acorde mayor luminoso cerca de la base. ¡El acorde menor puro se esconde mucho más arriba, hacia <strong>10 : 12 : 15</strong>!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_ES.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Serie completa (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Acorde mayor (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Acorde menor (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Batimientos acústicos</span>
        <span class="k-ratio-chip">Diferencia en Hz = puls./s</span>
      </div>
      <h4>Cuando las ondas «bombean»: afinar de oído</h4>
      <p>
        Toca dos cuerdas casi al unísono: sus crestas se suman un instante (el doble de amplitud, por eso más fuerte) y luego se oponen (un breve hueco). Ese vaivén («ua-ua-ua») se llama <strong>batimiento</strong>. El número de pulsaciones por segundo da exactamente la <strong>diferencia en hercios</strong>: cuando las cuerdas están perfectamente afinadas, ¡el temblor desaparece!
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · estable)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2 puls./s)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · centelleo)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · roce)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Afinación &amp; el compromiso del piano</span>
        <span class="k-ratio-chip">Diferencia +23,5 cents</span>
      </div>
      <h4>Por qué ningún piano del mundo está afinado «100 % puro»</h4>
      <p>
        Un extraño capricho de las matemáticas: apila 12 quintas puras (3:2) seguidas y superas ligeramente 7 octavas justas, ¡en unos <strong>23,5 cents</strong>! Si un afinador ajustara el piano perfectamente puro en Do mayor, las tonalidades lejanas como Fa♯ mayor sonarían terriblemente desafinadas.
      </p>
      <p>
        El truco de la música moderna se llama <strong>temperamento igual</strong>: la octava se divide en 12 minipasos estrictamente iguales. Cada pieza funciona en las 12 tonalidades, a cambio de una tercera mayor (Do–Mi) unos <strong>14 cents</strong> más alta en el piano. Compara la afinación justa con samples reales de piano:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Afinación justa (pura 5:4)</h5>
          <p>Cero batimientos: fusión lisa, pero inutilizable en todas las tonalidades:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ Tercera pura (5:4 · lisa)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Tríada de Do mayor pura</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Piano / temperamento igual (+14 ct)</h5>
          <p>Samples reales de piano de estudio: ligero brillo ondulante, tocable en las 12 tonalidades:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ Tercera de piano (sample Do4 + Mi4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ Do mayor de piano (sample)</button>
        </div>
      </div>
    </article>
  `;
},
  it: function renderPhysicsReferenceHTML_IT() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Come nasce il suono</span>
        <span class="k-ratio-chip">circa 343 m/s</span>
      </div>
      <h4>Dall’aria che vibra alla curva sinusoidale</h4>
      <p>
        Pizzica una corda di chitarra o canticchia una nota: qualcosa vibra molto rapidamente avanti e indietro. Questo tremito spinge le molecole d’aria vicine e invia un’onda di pressione a circa <strong>343 metri al secondo</strong> (oltre 1200 km/h!). Quando raggiunge il tuo orecchio, il timpano vibra allo stesso ritmo e il cervello lo traduce in musica.
      </p>
      <p>
        Immagina un’altalena che va avanti e indietro senza il minimo strappo: se tracci quel movimento regolare nel tempo, ottieni una <strong>sinusoide</strong> (<em>curva seno</em>). È il mattoncino elementare del suono: <strong>una sola frequenza pura</strong>, senz’altro attorno. Gli strumenti reali disegnano onde molto più frastagliate, perché mescolano più vibrazioni contemporaneamente.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Sinusoide pura (1 frequenza)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Curva a S ben arrotondata e senza spigoli: suona liscia e neutra, come un diapason o un fischio dolce.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Suono reale (fondamentale + armonici)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Più sinusoidi si sommano tra loro. Quei picchi e avvallamenti danno a ogni strumento la sua personalità.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Hertz (Hz) = velocità</strong>
          <span><code>65 Hz</code> (<code>Do2</code> grave) vibra 65 volte al secondo: un’onda lunga <strong>5,24 metri</strong> nella stanza! <code>440 Hz</code> (<code>La4</code>) misura solo <strong>78 cm</strong>.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Ottava = velocità raddoppiata</strong>
          <span>Il tuo orecchio ragiona per rapporti: saltare <code>220 → 440 Hz</code> (+220 Hz) e <code>440 → 880 Hz</code> (+440 Hz) dà esattamente la stessa sensazione: 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Ampiezza = volume</strong>
          <span>L’ampiezza del movimento (in decibel, dB) rende il suono più forte o più debole, senza mai cambiare l’altezza della nota.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Forma d’onda = timbro</strong>
          <span>Onda liscia = suono morbido tipo flauto. Onda seghettata = suono incisivo tipo tromba o chitarra distorta.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>Da provare: salti d’ottava &amp; forme d’onda sul Do4 (261,6 Hz):</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Sinusoide pura</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Triangolare (più morbida)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Dente di sega (incisiva)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Lo spettro di frequenze</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>L’impronta digitale del suono: che cosa nasconde una nota?</h4>
      <p>
        Se un pianoforte e una chitarra suonano esattamente lo stesso <code>Do4</code>, li riconosci all’istante, anche se la nota di base ha la stessa identica frequenza! Il segreto è lo <strong>spettro di frequenze</strong>: ogni suono reale è in realtà una squadra di sinusoidi che risuonano insieme.
      </p>
      <p>
        Uno spettro (come un analizzatore EQ) mostra, come una radiografia, quali frequenze stanno suonando e a quale volume: all’estrema sinistra c’è la fondamentale (<code>1×</code>) e verso destra i suoi armonici più veloci (da <code>2×</code> a <code>10×</code>). Scegli un suono per vedere e ascoltare la sua ricetta:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Sinusoide pura:</strong> Una sola barra su 1×, zero armonici. Un suono molto liscio, quasi neutro, senza frequenze acute che lo colorino.">▶ Sinusoide (Do4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Pianoforte (sample):</strong> Fondamentale solida e primi armonici rotondi che si attenuano dolcemente verso l’alto: ecco da dove nasce quella rotondità calda.">▶ Pianoforte (sample Do4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Chitarra (sample):</strong> La corda pizzicata immette molta più energia nella parte media e medio-alta dello spettro: è ciò che conferisce mordente e schiocco all’attacco.">▶ Chitarra (sample Do4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Archi (sample):</strong> L’archetto sostiene con continuità anche gli armonici acuti (6×–10×), regalando quella grana setosa che emerge con facilità in un mix.">▶ Archi (sample Do4)</button>
        </div>

        <div class="freq-spec-bars">
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill" data-spec-bar style="height:100%"></div></div><span class="freq-spec-label">1×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">2×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">3×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">4×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">5×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">6×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">7×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">8×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">9×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">10×</span></div>
        </div>

        <div id="freqSpecCaption" class="freq-spec-caption">
          <strong>Sinusoide pura:</strong> Una sola barra su 1×, zero armonici. Un suono molto liscio, quasi neutro, senza frequenze acute che lo colorino.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Sub-bassi &amp; bassi (20 – 250 Hz)</strong>
          <span>Cassa, basso, fondamenta. Onde così ampie che spesso si avvertono nel petto prima ancora di distinguerle.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Medi &amp; corpo (250 Hz – 2 kHz)</strong>
          <span>Voce, corpo del pianoforte, accordi di chitarra. Troppa energia qui rende subito il suono «ovattato».</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Presenza &amp; attacco (2 – 6 kHz)</strong>
          <span>Consonanti («T», «K»), schiocco del plettro e definizione. Zona in cui l’orecchio è ultrasensibile.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Aria &amp; brillantezza (6 – 20 kHz)</strong>
          <span>Scintillio dei piatti, soffio sottile e dettagli setosi fino ai limiti dell’udito umano.</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Laboratorio d’onde interattivo</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Pausa</button>
      </div>
      <h4>Osservare dal vivo come si fondono due onde</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        Le linee tratteggiate segnano <strong>1 ciclo completo della fondamentale (verde)</strong>. Sotto vibra la <strong>2ª nota (arancione)</strong>, e la traccia 3, in fondo, mostra la loro vera <strong>onda combinata</strong> proprio come raggiunge il tuo timpano.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_IT["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Ottava (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">Quinta (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">Quarta (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">3ª magg (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">3ª min (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">6ª magg (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Tritono (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">2ª min (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. La scala nascosta della natura</span>
        <span class="k-ratio-chip">da 1× a 12× la fondamentale</span>
      </div>
      <h4>Onde stazionarie &amp; serie degli armonici (1°–12°)</h4>
      <p>
        Fissa una corda ai due estremi e pizzicala: poiché i bordi restano fermi, vibra per intero E allo stesso tempo si divide a metà (2× più veloce), in terzi (3×), in quarti (4×)… Una sola nota contiene per natura un’intera scala di armonici nascosti!
      </p>
      <p>
        Tocca i riquadri! I suoni segnati in viola <strong>7</strong> e <strong>11</strong> («Fa del corno alpino») cadono <em>tra</em> due tasti del pianoforte: armonici naturali puri.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_IT.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">Arm. #${ot.num}</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Perché il maggiore suona così naturale:</strong> Gli armonici <strong>4 : 5 : 6</strong> formano subito una triade maggiore luminosa vicino alla base. L’accordo minore puro si nasconde molto più in alto, verso <strong>10 : 12 : 15</strong>!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_IT.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Serie completa (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Accordo maggiore (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Accordo minore (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Battimenti acustici</span>
        <span class="k-ratio-chip">Differenza in Hz = puls./s</span>
      </div>
      <h4>Quando le onde «pulsano»: accordare a orecchio</h4>
      <p>
        Suona due corde quasi all’unisono: le loro creste si sommano per un istante (ampiezza doppia, quindi più forti) e poi si oppongono (un breve vuoto). Quel va e vieni («ua-ua-ua») si chiama <strong>battimento</strong>. Il numero di pulsazioni al secondo indica esattamente la <strong>differenza in hertz</strong>: quando le corde sono perfettamente accordate, il tremolio sparisce!
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · stabile)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2 puls./s)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · scintillio)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · attrito)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Accordatura &amp; il compromesso del pianoforte</span>
        <span class="k-ratio-chip">Scarto +23,5 cent</span>
      </div>
      <h4>Perché nessun pianoforte al mondo è accordato «100% puro»</h4>
      <p>
        Uno strano scherzo della matematica: impila 12 quinte pure (3:2) di fila e superi leggermente 7 ottave giuste, di circa <strong>23,5 cent</strong>! Se un accordatore regolasse il pianoforte perfettamente puro in Do maggiore, le tonalità lontane come Fa♯ maggiore suonerebbero terribilmente stonate.
      </p>
      <p>
        Il trucco della musica moderna si chiama <strong>temperamento equabile</strong>: l’ottava viene divisa in 12 micro-passi rigorosamente uguali. Ogni brano funziona in tutte e 12 le tonalità, al prezzo di una terza maggiore (Do–Mi) più alta di circa <strong>14 cent</strong> sul pianoforte. Confronta l’intonazione giusta con veri sample di pianoforte:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Intonazione giusta (pura 5:4)</h5>
          <p>Zero battimenti: fusione liscia, ma inutilizzabile in tutte le tonalità:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ Terza pura (5:4 · liscia)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Triade di Do maggiore pura</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Pianoforte / temperamento equabile (+14 ct)</h5>
          <p>Veri sample di pianoforte da studio: leggero luccichio ondeggiante, suonabile in tutte e 12 le tonalità:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ Terza di pianoforte (sample Do4 + Mi4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ Do maggiore di pianoforte (sample)</button>
        </div>
      </div>
    </article>
  `;
},
  pl: function renderPhysicsReferenceHTML_PL() {
  const waveBanner = typeof currentWaveExplainKey !== "undefined"
    ? (PHYSICS_WAVE_EXPLANATIONS_PL[currentWaveExplainKey] || PHYSICS_WAVE_EXPLANATIONS_PL["2,1"])
    : PHYSICS_WAVE_EXPLANATIONS_PL["2,1"];

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Jak powstaje dźwięk i fala</span>
        <span class="k-ratio-chip">ok. 343 m/s</span>
      </div>
      <h4>Od drgającego powietrza do krzywej sinusoidalnej</h4>
      <p>
        Kiedy szarpniesz strunę gitary albo zaczniesz nucić, coś bardzo szybko drga tam i z powrotem. Te drgania popychają cząsteczki powietrza obok — i jak zmarszczki na wodzie wysyłają falę ciśnienia z prędkością ok. <strong>343 metrów na sekundę</strong> (ponad 1200 km/h!). Gdy dotrze do ucha, Twoja błona bębenkowa drga w tym samym rytmie, a mózg zamienia to w muzykę.
      </p>
      <p>
        Wyobraź sobie huśtawkę płynnie bujającą się bez żadnych szarpnięć: jeśli rozrysujesz ten ruch w czasie, wyjdzie <strong>krzywa sinusoidalna</strong>. To najprostsza cegiełka każdego brzmienia — ma dokładnie <strong>jedną częstotliwość</strong> i nic poza tym. Prawdziwe instrumenty rysują falę znacznie bardziej „pofalowaną”, bo mieszają mnóstwo dodatkowych drgań naraz.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Czysta sinusoida (1 częstotliwość)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Gładka litera S bez ostrych zagięć — brzmi czysto i neutralnie, jak kamerton albo ciche gwizdanie.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Prawdziwy dźwięk (Podstawa + Alikwoty)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Wiele sinusoid nakłada się na siebie. Te garby i ząbki nadają instrumentom własny głos.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Herce (Hz) = Tempo drgań</strong>
          <span><code>65 Hz</code> (niskie <code>C</code>) drga 65 razy na sekundę — to fala o długości <strong>5,24 metra</strong> w pokoju! <code>440 Hz</code> (<code>a¹</code>) ma już tylko <strong>78 cm</strong>.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Oktawa = Podwójne tempo</strong>
          <span>Ucho ocenia proporcje: skok <code>220 → 440 Hz</code> (+220 Hz) i <code>440 → 880 Hz</code> (+440 Hz) brzmi tak samo — oba to 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Amplituda = Głośność</strong>
          <span>Siła wychylenia fali (decybele, dB) zmienia głośność, ale nigdy nie zmienia wysokości dźwięku.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Kształt fali = Barwa</strong>
          <span>Gładka fala = miękki dźwięk jak flet. Ostra i kanciasta = zadziorna jak trąbka czy przesterowana gitara.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>Posłuchaj na żywo — skoki oktaw i kształty fal na c¹ (261,6 Hz):</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Czysta sinusoida</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Trójkąt (miększy)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Piła (zadziorna)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Widmo częstotliwości</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>Odcisk palca dźwięku: co kryje się w jednej nucie?</h4>
      <p>
        Jeśli fortepian i gitara zagrają dokładnie to samo <code>c¹</code>, od razu je odróżnisz — mimo że główna wysokość dźwięku jest identyczna! Sekret tkwi w <strong>widmie częstotliwości</strong>: każdy naturalny dźwięk to cała drużyna sinusoid grających naraz.
      </p>
      <p>
        Widmo (jak słupki w odtwarzaczu czy korektorze EQ) działa jak zdjęcie rentgenowskie brzmienia: z lewej stoi ton główny (<code>1×</code>), a dalej w prawo jego szybsze alikwoty (<code>2×</code> do <code>10×</code>). Wybierz brzmienie i sprawdź różnicę:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Czysty ton sinusoidalny:</strong> Tylko jeden słupek na 1× — zero alikwotów. Brzmi gładko i sterylnie, bo nie barwią go wyższe częstotliwości.">▶ Sinusoida (c¹)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Fortepian (Sample):</strong> Mocny ton bazowy i pełne dolne alikwoty, które łagodnie cichną w górę — stąd ciepłe, okrągłe brzmienie.">▶ Fortepian Sample (c¹)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Gitara (Sample):</strong> Szarpnięta struna wrzuca znacznie więcej energii w środkowe i górne słupki — to daje wyraźny atak i blask.">▶ Gitara Sample (c¹)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Smyczki (Sample):</strong> Smyczek stale podtrzymuje nawet wysokie alikwoty (6×–10×). Dlatego smyczki lśnią jedwabiście i przebijają się w miksie.">▶ Smyczki Sample (c¹)</button>
        </div>

        <div class="freq-spec-bars">
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill" data-spec-bar style="height:100%"></div></div><span class="freq-spec-label">1×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">2×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">3×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">4×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">5×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">6×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">7×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">8×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">9×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">10×</span></div>
        </div>

        <div id="freqSpecCaption" class="freq-spec-caption">
          <strong>Czysty ton sinusoidalny:</strong> Tylko jeden słupek na 1× — zero alikwotów. Brzmi gładko i sterylnie, bo nie barwią go wyższe częstotliwości.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Sub i Bas (20 – 250 Hz)</strong>
          <span>Stopa perkusyjna, bas, fundament. Długie fale, które często czujesz w klatce piersiowej szybciej niż analizujesz słuchem.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Środek i Ciało (250 Hz – 2 kHz)</strong>
          <span>Wokal, korpus fortepianu i akordy gitary. Za dużo w tym paśmie brzmi szybko „pudełkowato”.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Prezencja i Atak (2 – 6 kHz)</strong>
          <span>Spółgłoski („T”, „K”), klik kostki i wyrazistość. W tym zakresie ludzkie ucho jest wyjątkowo wyczulone.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Powietrze i Blask (6 – 20 kHz)</strong>
          <span>Szelest talerzy, oddech i drobny pył najwyższych alikwotów aż po granicę ludzkiego słuchu.</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Interaktywne laboratorium fal</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Wstrzymaj falę</button>
      </div>
      <h4>Zobacz, jak łączą się dwie fale na żywo</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        Przerywane linie wyznaczają <strong>1 pełny cykl dźwięku bazowego (zielony)</strong>. Pod spodem drga <strong>2. ton (pomarańczowy)</strong>, a najniżej 3. ścieżka pokazuje prawdziwą <strong>falę mieszaną</strong>, która trafia prosto do Twojego bębenka.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${waveBanner}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Oktawa (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">Kwinta (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">Kwarta (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">Tercja w. (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">Tercja m. (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">Seksta w. (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Tryton (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">Sekunda m. (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Wbudowana skala natury</span>
        <span class="k-ratio-chip">1× do 12× Podstawa</span>
      </div>
      <h4>Fale stojące i naturalny szereg alikwotowy (1–12)</h4>
      <p>
        Złap strunę za oba końce i ją szarpnij: ponieważ końce nie mogą się ruszać, struna drga jako całość ORAZ jednocześnie dzieli się na połówki (2× szybciej), trzecie części (3×), ćwiartki (4×)… W jednej pojedynczej nucie kryje się cała drabina ukrytych dźwięków!
      </p>
      <p>
        Klikaj kafelki! Fioletowe tony <strong>7</strong> i <strong>11</strong> („alpejskie F”) wypadają <em>między</em> klawiszami fortepianu — to czysta natura bez korekt stroju.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_PL.map(o => `
          <button class="overtone-btn ${o.special ? "is-blue" : ""}" data-play-freqs="${o.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">Ton #${o.num}</span>
            <span class="overtone-note">${o.note}</span>
            <span class="overtone-ratio">${o.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Dlaczego dur brzmi tak naturalnie:</strong> Alikwoty <strong>4 : 5 : 6</strong> same z siebie tworzą pogodny akord durowy u podstawy. Czyste moll chowa się znacznie wyżej na <strong>10 : 12 : 15</strong>!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="65.41,130.82,196.23,261.64,327.05,392.46,457.87,523.28,588.69,654.1,719.51,784.92" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Cały szereg (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Rdzeń dur (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Rdzeń moll (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Dudnienia akustyczne</span>
        <span class="k-ratio-chip">Różnica Hz = Puls/s</span>
      </div>
      <h4>Gdy fale „pompują”: strojenie ze słuchu</h4>
      <p>
        Zagraj dwie struny niemal tak samo wysoko, a ich grzbiety na chwilę się dodadzą (podwójne wychylenie, czyli głośniej) i zaraz zniosą (krótki spadek). To słyszalne falowanie („łau-łau-łau”) to <strong>dudnienie</strong>. Liczba pulsów na sekundę równa się dokładnej <strong>różnicy w Hz</strong> — gdy struny są dobrze nastrojone, falowanie całkiem cichnie!
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · idealnie równo)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2 pulsy/s)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · szybkie drżenie)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · szorstkie tarcie)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Strój a kompromis fortepianu</span>
        <span class="k-ratio-chip">Luka +23,5 centa</span>
      </div>
      <h4>Dlaczego żaden fortepian na świecie nie jest „absolutnie czysty”</h4>
      <p>
        Dziwny kaprys matematyki: ułóż 12 idealnych kwint (3:2) jedna na drugiej, a wylądujesz ciut za wysoko — o około <strong>23,5 centa</strong> powyżej 7 dokładnych oktaw! Gdyby stroiciel ustawił fortepian zupełnie czysto dla C-dur, odległe tonacje jak Fis-dur brzmiałyby okropnie fałszywie.
      </p>
      <p>
        Sprytny kompromis współczesnej muzyki to <strong>strój równomiernie temperowany</strong>: oktawę dzieli się na 12 idealnie równych kroczków. Teraz każdy utwór działa w dowolnej tonacji — ale w zamian tercja wielka (C–E) na fortepianie brzmi o <strong>14 centów wyżej</strong> niż czysta natura. Porównaj czyste proporcje i prawdziwe sample fortepianu:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Strój czysty (5:4)</h5>
          <p>Zero dudnień — gładkie zlanie, ale nie działa we wszystkich tonacjach:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ Czysta tercja (5:4 · gładko)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Czysty trójdźwięk C</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Fortepian / Temperowany (+14 c.)</h5>
          <p>Prawdziwe studyjne sample fortepianu: lekkie migotanie — grasz w każdych 12 tonacjach:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ Tercja fortepianu (Sample C4 + E4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ C-dur fortepianu (Sample)</button>
        </div>
      </div>
    </article>
  `;
},
  cs: function renderPhysicsReferenceHTML_CS() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Jak vzniká zvuk a tóny</span> <span class="k-ratio-chip">asi 343 m/s</span>
      </div>
      <h4>Od chvění vzduchu k sinusové křivce</h4>
      <p>
        Když brnkneš na kytarovou strunu nebo si začneš broukat, něco se velmi rychle chvěje sem a tam. Toto chvění postrkuje drobounké částečky vzduchu – stejně jako vlny na vodě se šíří tlaková vlna rychlostí asi <strong>343 metrů za sekundu</strong>. Když k tobě dorazí, bubínek se chvěje přesně ve stejném rytmu a mozek z toho udělá hudbu.
      </p>
      <p>
        Představ si houpačku, která se úplně plynule a rovnoměrně houpe dopředu a dozadu: když tento jemný pohyb zakreslíš v čase, vznikne <strong>sinusová křivka</strong>. Je to základní stavební kámen každého zvuku a má <strong>jedinou frekvenci</strong> bez čehokoli navíc. Skutečné nástroje kmitají mnohem „hrbolatěji“, protože současně míchají mnoho dalších vln.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Čistá sinusová křivka (1 frekvence)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Úplně kulatá křivka bez hran – zní hladce a neutrálně, jako ladička nebo tiché pískání.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Skutečný zvuk (základní tón + vyšší harmonické tóny)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Mnoho sinusových křivek se překrývá. Tyto zuby a prohlubně dávají každému nástroji jeho charakter.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Hertz (Hz) = rychlost kmitání</strong> <span><code>65 Hz</code> (hluboké <code>C2</code>) kmitne 65krát za sekundu – v prostoru je to vlna opravdu dlouhá <strong>5,24 metru</strong>! <code>440 Hz</code> (<code>A4</code>) měří už jen <strong>78 cm</strong>.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Oktáva = dvojnásobná rychlost</strong> <span>Naše ucho myslí v poměrech: <code>220 → 440 Hz</code> (+220 Hz) a <code>440 → 880 Hz</code> (+440 Hz) zní jako přesně stejný skok – obojí je 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Amplituda = hlasitost</strong> <span>To, jak silně se vlna vychýlí (měří se v decibelech, dB), dělá tón hlasitějším nebo tišším. Rychlosti (výšky tónu) se to netýká.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Tvar vlny = barva zvuku</strong> <span>Hladká vlna = měkká jako flétna. Zubatá vlna = kousavá a bohatá na vyšší harmonické tóny jako zkreslená elektrická kytara nebo trubka.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>Hned si poslechni – oktávový skok a různé tvary vlny na C4 (261,6 Hz):</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Čistá sinusovka</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Trojúhelník (měkčí)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Pila (kousavá)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Frekvenční spektrum</span> <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>Zvukový otisk prstu: co všechno je v jednom tónu?</h4>
      <p>
        Když klavír a kytara zahrají přesně tentýž tón <code>C4</code>, hned poznáš rozdíl – i když je hlavní frekvence stejná! Tajemství tkví v <strong>frekvenční spektru</strong>: každý přirozený tón je vlastně celý tým mnoha sinusových křivek najednou.
      </p>
      <p>
        Spektrum (nebo vizualizace v přehrávači hudby) ukazuje jako rentgen, které frekvence se jak hlasitě přidávají: úplně vlevo stojí základní tón (<code>1×</code>), vpravo vedle něj září jeho rychlejší sourozenci (vyšší harmonické tóny <code>2×</code> až <code>10×</code>). Zvol zvuk a hned uslyšíš rozdíl:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Čistý sinusový tón:</strong> Jen jediný sloupec u 1× – žádné vyšší harmonické tóny. Zní velmi hladce, skoro sterilně, protože ho žádné vyšší frekvence nepřibarvují.">▶ Sinusový tón (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Klavír (nahrávka):</strong> Silný základní tón podpírají kulaté nižší harmonické tóny, které směrem nahoru pozvolna slábnou – klavír tak zní plně a teple.">▶ Nahrávka klavíru (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Kytara (nahrávka):</strong> Drnknutá struna má ve středních a horních sloupcích znatelně víc energie – právě tam vzniká jasné, ostré drnknutí.">▶ Nahrávka kytary (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Smyčce (nahrávka):</strong> Smyčec dodává energii nepřetržitě i vysokým harmonickým tónům (6×–10×) – vzniká hedvábný třpyt, který snadno pronikne mixem.">▶ Nahrávka smyčců (C4)</button>
        </div>

        <div class="freq-spec-bars">
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill" data-spec-bar style="height:100%"></div></div><span class="freq-spec-label">1×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">2×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">3×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">4×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">5×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">6×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">7×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">8×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">9×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">10×</span></div>
        </div>

        <div id="freqSpecCaption" class="freq-spec-caption">
          <strong>Čistý sinusový tón:</strong> Jen jediný sloupec u 1× – žádné vyšší harmonické tóny. Zní velmi hladce, skoro sterilně, protože ho žádné vyšší frekvence nepřibarvují.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Subbasy a basy (20 – 250 Hz)</strong> <span>Kopák, baskytara a základ. Tyto dlouhé vlny často ucítíš nejdřív v žaludku.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Středy a teplo (250 Hz – 2 kHz)</strong> <span>Tady žije zpěv, tělo klavíru a kytarové akordy. Příliš mnoho zní rychle „jako z hrnce“.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Prezence a ostrost (2 – 6 kHz)</strong> <span>Souhlásky jako „T“ a „K“, cvaknutí trsátka a jasnost. Naše ucho je tu obzvlášť citlivé.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Vzduch a lesk (6 – 20 kHz)</strong> <span>Třpyt činelů, jemný dech a hedvábný prostor až po hranici lidského sluchu.</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Interaktivní laboratoř vln</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Zastavit vlnu</button>
      </div>
      <h4>Sleduj naživo vlnové délky a smíšené vlny</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        Přerušované čáry vždy označují <strong>1 celou vlnu základního tónu (zelená)</strong>. Pod ní kmitá <strong>2. tón (oranžová)</strong> – a úplně dole ve 3. stopě vidíš skutečný <strong>součet obou vln</strong>, přesně tak, jak tlačí na tvůj bubínek.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_CS["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Oktáva (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">Kvinta (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">Kvarta (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">Velká tercie (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">Malá tercie (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">Velká sexta (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Tritón (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">Malá sekunda (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Přírodní zákon hudby</span> <span class="k-ratio-chip">1× až 12× základní tón</span>
      </div>
      <h4>Stojaté vlny a řada harmonických tónů (1. až 12.)</h4>
      <p>
        Když brnkneš na strunu upevněnou vlevo i vpravo, zůstanou její konce v klidu. Proto kmitá současně jako celek, po polovinách (dvakrát rychleji), po třetinách (třikrát rychleji), po čtvrtinách… V každém jednotlivém tónu tak od přírody vzniká celý žebřík skrytých harmonických tónů!
      </p>
      <p>
        Klepni na dlaždice! Obzvlášť zajímavé jsou fialově označené tóny <strong>7</strong> a <strong>11</strong> („alpské fa“): leží <em>mezi</em> dvěma klávesami klavíru (7 asi 31 centů pod b) – čistá, nefalšovaná příroda.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_CS.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">${ot.num}. harm. tón</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Proč dur zní tak samozřejmě:</strong> Harmonické tóny <strong>4 : 5 : 6</strong> samy od sebe dávají zářivý durový kvintakord. Čistý mollový kvintakord se objeví mnohem výš, teprve u <strong>10 : 12 : 15</strong>!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_CS.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Celá řada (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Durové jádro (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Mollové jádro (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Akustické rázy</span> <span class="k-ratio-chip">Rozdíl v Hz = rázy za sekundu</span>
      </div>
      <h4>Když vlny „pumpují“: ladění podle sluchu</h4>
      <p>
        Když dvě struny znějí skoro stejně vysoko, jejich hřebeny se chvíli potkávají (dvojnásobná výchylka, tedy hlasitěji) a hned potom jdou přesně proti sobě (na chvíli ticho). Tomuto slyšitelnému vlnění („vau-vau-vau“) se říká <strong>rázy</strong>. Kolikrát za sekundu pulsují, prozradí přesně <strong>rozdíl v hertzech</strong>! Když jsou obě struny dokonale naladěné, vlnění se úplně uklidní.
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · dokonalý klid)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2× za s)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · rychlé chvění)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · drsné tření)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Ladění a klavírní kompromis</span> <span class="k-ratio-chip">Mezera +23,5 centu</span>
      </div>
      <h4>Proč žádný klavír na světě není naladěný „úplně čistě“</h4>
      <p>
        Zvláštní rozmar fyziky: když navrstvíš 12 čistých kvint (3:2), skončíš o kousek moc vysoko – asi o <strong>23,5 centu</strong> výš než 7 přesných oktáv! Kdyby ladič naladil C dur úplně čistě, vzdálené tóniny jako Fis dur by zněly příšerně falešně.
      </p>
      <p>
        Chytrý kompromis naší moderní hudby se jmenuje <strong>rovnoměrně temperované ladění</strong>: oktáva se prostě rozdělí na 12 přesně stejných krůčků. Každá píseň teď sice funguje v každé tónině – naše velká tercie (C–E) je ale na každém klavíru asi o <strong>14 centů výš</strong> než čistá přirozená tercie. Poslechni si rozdíl mezi teoretickým čistým laděním a skutečnou nahrávkou klavíru:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Čisté přirozené ladění (5:4)</h5>
          <p>Žádné rázy – hladce splývá, ale nefunguje ve všech tóninách:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ Čistá tercie (5:4 · hladce)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Čistý kvintakord C dur</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Klavír / temperovaně (+14 ct)</h5>
          <p>Skutečné studiové nahrávky klavíru: lehké chvění – zato se dá hrát ve všech 12 tóninách:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ Klavírní tercie (nahrávka C4 + E4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ Klavír C dur (nahrávka)</button>
        </div>
      </div>
    </article>
  `;
},
  tr: function renderPhysicsReferenceHTML_TR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Ses nasıl doğar?</span>
        <span class="k-ratio-chip">yaklaşık 343 m/s</span>
      </div>
      <h4>Titreşen havadan sinüs eğrisine</h4>
      <p>
        Bir gitar teline dokun ya da bir nota mırıldan: bir şey çok hızlı biçimde ileri geri titreşir. Bu titreme yakındaki hava moleküllerini iter ve saniyede yaklaşık <strong>343 metre</strong> (saatte 1200 km'nin üzerinde!) hızla bir basınç dalgası gönderir. Kulağına ulaştığında kulak zarın aynı ritimde titreşir ve beynin bunu müziğe çevirir.
      </p>
      <p>
        Hiç sarsılmadan ileri geri sallanan bir salıncak hayal et: bu düzenli hareketi zaman içinde çizersen bir <strong>sinüs dalgası</strong> elde edersin. Sesin en temel yapı taşıdır: <strong>çevresinde başka hiçbir şey olmayan saf bir tek frekans</strong>. Gerçek çalgılar ise aynı anda birden fazla titreşimi karıştırdığı için çok daha girintili çıkıntılı dalgalar çizer.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Saf sinüs dalgası (1 frekans)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Keskin köşesiz, yuvarlak S eğrisi: bir diyapazon ya da yumuşak bir ıslık gibi pürüzsüz ve nötr duyulur.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Gerçek ses (kök ses + doğuşkanlar)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Birden çok sinüs dalgası üst üste eklenir. O tepeler ve çukurlar her çalgıya kendi kişiliğini verir.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Hertz (Hz) = hız</strong>
          <span><code>65 Hz</code> (pes <code>Do2</code>) saniyede 65 kez titreşir: odada <strong>5,24 metre</strong> uzunluğunda bir dalga! <code>440 Hz</code> (<code>La4</code>) ise yalnızca <strong>78 cm</strong>'dir.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Oktav = iki kat hız</strong>
          <span>Kulağın oranlarla düşünür: <code>220 → 440 Hz</code> (+220 Hz) ve <code>440 → 880 Hz</code> (+440 Hz) atlayışları birebir aynı hissi verir: 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Genlik = ses şiddeti</strong>
          <span>Hareketin genişliği (desibel, dB cinsinden) sesi daha yüksek ya da daha alçak yapar, ama notanın perdesini asla değiştirmez.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Dalga biçimi = tını</strong>
          <span>Pürüzsüz dalga = flüt gibi yumuşak ses. Testere dişli dalga = trompet ya da distorsiyonlu gitar gibi keskin ses.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>Dene: Do4 (261,6 Hz) üzerinde oktav atlayışları &amp; dalga biçimleri:</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Saf sinüs</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Üçgen (daha yumuşak)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Testere dişi (keskin)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Frekans spektrumu</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>Sesin parmak izi: Bir notanın içinde neler saklı?</h4>
      <p>
        Bir piyano ile bir gitar birebir aynı <code>Do4</code> notasını çaldığında, temel frekansları aynı olmasına rağmen ikisini anında ayırt edersin! Sır <strong>frekans spektrumunda</strong> yatar: her gerçek ses aslında birlikte tınlayan bir sinüs dalgaları ekibidir.
      </p>
      <p>
        Bir spektrum (EQ analizörü gibi), röntgen misali hangi frekansların ne kadar yüksek çaldığını gösterir: en solda kök ses (<code>1×</code>), sağa doğru ise daha hızlı doğuşkanları (<code>2×</code>'ten <code>10×</code>'a kadar) yer alır. Tarifini görmek ve duymak için bir ses seç:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Saf sinüs:</strong> 1× üzerinde tek bir çubuk, sıfır doğuşkan. Rengini değiştiren tiz frekanslar olmadan çok pürüzsüz, neredeyse nötr bir ses.">▶ Sinüs (Do4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Piyano (örnek):</strong> Güçlü kök ses ve yukarı doğru yumuşakça sönen dolgun ilk doğuşkanlar: o sıcak yuvarlaklık buradan gelir.">▶ Piyano (Do4 örneği)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Gitar (örnek):</strong> Çekilen tel spektrumun orta ve üst-orta bölgesine çok daha fazla enerji yükler: atağa keskinlik ve parlaklık veren budur.">▶ Gitar (Do4 örneği)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Yaylılar (örnek):</strong> Yay tiz doğuşkanları da (6×–10×) kesintisiz besler ve mikste kolayca öne çıkan o ipeksi dokuyu kazandırır.">▶ Yaylılar (Do4 örneği)</button>
        </div>

        <div class="freq-spec-bars">
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill" data-spec-bar style="height:100%"></div></div><span class="freq-spec-label">1×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">2×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">3×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">4×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">5×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">6×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">7×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">8×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">9×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">10×</span></div>
        </div>

        <div id="freqSpecCaption" class="freq-spec-caption">
          <strong>Saf sinüs:</strong> 1× üzerinde tek bir çubuk, sıfır doğuşkan. Rengini değiştiren tiz frekanslar olmadan çok pürüzsüz, neredeyse nötr bir ses.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Sub-bas &amp; bas (20 – 250 Hz)</strong>
          <span>Kick, bas gitar, temel yapı. Çoğu zaman ayırt etmeden önce göğsünde hissettiğin kadar uzun dalgalar.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Orta &amp; gövde (250 Hz – 2 kHz)</strong>
          <span>Vokal, piyano gövdesi, gitar akorları. Burada fazla enerji birikirse ses hemen «boğuk» duyulur.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Varlık &amp; atak (2 – 6 kHz)</strong>
          <span>Ünsüzler («T», «K»), pena vuruşu ve netlik. Kulağın en hassas olduğu bölge.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Hava &amp; parlaklık (6 – 20 kHz)</strong>
          <span>Zillerin ışıltısı, ince nefes dokusu ve insan işitme sınırına kadar uzanan ipeksi ayrıntılar.</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Etkileşimli dalga laboratuvarı</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Duraklat</button>
      </div>
      <h4>İki dalganın nasıl kaynaştığını canlı izle</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        Kesikli çizgiler <strong>kök sesin (yeşil) 1 tam döngüsünü</strong> işaretler. Altında <strong>2. nota (turuncu)</strong> titreşir; en alttaki 3. iz ise kulak zarına gerçekten ulaşan <strong>bileşik dalgayı</strong> gösterir.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_TR["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Oktav (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">Beşli (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">Dörtlü (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">Büyük 3'lü (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">Küçük 3'lü (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">Büyük 6'lı (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Triton (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">Küçük 2'li (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Doğanın gizli dizisi</span>
        <span class="k-ratio-chip">Kök sesin 1× – 12× katı</span>
      </div>
      <h4>Duran dalgalar &amp; doğuşkanlar serisi (1.–12.)</h4>
      <p>
        İki ucundan sabitlenmiş bir teli çek: uçlar sabit kaldığı için tel hem bir bütün olarak titreşir HEM DE aynı anda yarıya (2× hızlı), üçte bire (3×), dörtte bire (4×) bölünür… Tek bir nota doğası gereği gizli bir doğuşkanlar dizisini içinde taşır!
      </p>
      <p>
        Kutucuklara dokun! Morla işaretli <strong>7</strong> ve <strong>11</strong> («Alp kornosu Fa'sı») iki piyano tuşunun <em>arasına</em> düşer: saf doğal doğuşkanlar.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_TR.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">Doğ. #${ot.num}</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Majörün neden bu kadar doğal duyulduğu:</strong> <strong>4 : 5 : 6</strong> doğuşkanları tabana çok yakın bir yerde hemen parlak bir majör üçlü akor oluşturur. Saf minör akor ise çok daha yukarıda, <strong>10 : 12 : 15</strong> civarında gizlenir!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_TR.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Tüm seri (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Majör akor (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Minör akor (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Akustik vurular</span>
        <span class="k-ratio-chip">Hz farkı = vuru/sn</span>
      </div>
      <h4>Dalgalar «attığında»: kulaktan akort etmek</h4>
      <p>
        Neredeyse ünison iki teli birlikte çal: tepeleri bir anlığına toplanır (iki kat genlik, yani daha güçlü), sonra birbirini söndürür (kısa bir çöküş). Bu gidip gelmeye («va-va-va») <strong>vuru (beat)</strong> denir. Saniyedeki atım sayısı tam olarak <strong>hertz farkını</strong> verir: teller kusursuz akortlandığında o titreme tamamen kaybolur!
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · sabit)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2 vuru/sn)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · parıltı)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · sürtünme)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Akort &amp; piyano uzlaşması</span>
        <span class="k-ratio-chip">+23,5 sent fark</span>
      </div>
      <h4>Dünyadaki hiçbir piyano neden «%100 saf» akortlu değildir?</h4>
      <p>
        Matematiğin ilginç bir şakası: 12 saf beşliyi (3:2) art arda üst üste koyduğunda 7 tam oktavı yaklaşık <strong>23,5 sent</strong> aşarsın! Bir akortçu piyanoyu Do majörde kusursuz saf akortlasaydı, Fa♯ majör gibi uzak tonlar korkunç derecede bozuk tınlardı.
      </p>
      <p>
        Modern müziğin çözümü <strong>eşit tampere sistemdir</strong>: oktav birbirine kesinlikle eşit 12 küçük adıma bölünür. Her parça 12 tonun tamamında çalışır; bunun bedeli ise piyanoda büyük üçlünün (Do–Mi) yaklaşık <strong>14 sent</strong> daha tiz olmasıdır. Saf entonasyonu gerçek piyano örnekleriyle karşılaştır:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Saf entonasyon (5:4)</h5>
          <p>Sıfır vuru: pürüzsüz kaynaşma, ama tüm tonlarda kullanılamaz:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ Saf üçlü (5:4 · pürüzsüz)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Saf Do majör üçlü akor</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Piyano / eşit tampere (+14 ct)</h5>
          <p>Gerçek stüdyo piyano örnekleri: hafif dalgalı parıltı, 12 tonun hepsinde çalınabilir:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ Piyano üçlüsü (Do4 + Mi4 örneği)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ Piyano Do majör (örnek)</button>
        </div>
      </div>
    </article>
  `;
},
  uk: function renderPhysicsReferenceHTML_UK() {
  const waveBanner = typeof currentWaveExplainKey !== "undefined"
    ? (PHYSICS_WAVE_EXPLANATIONS_UK[currentWaveExplainKey] || PHYSICS_WAVE_EXPLANATIONS_UK["2,1"])
    : PHYSICS_WAVE_EXPLANATIONS_UK["2,1"];

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Як народжується звук і хвиля</span>
        <span class="k-ratio-chip">прибл. 343 м/с</span>
      </div>
      <h4>Від тремтіння повітря до синусоїди</h4>
      <p>
        Коли ти смикаєш гітарну струну або починаєш мугикати, щось дуже швидко тремтить туди-сюди. Це тремтіння штовхає сусідні молекули повітря — наче кола по воді, кімнатою біжить хвиля тиску зі швидкістю близько <strong>343 метрів за секунду</strong> (понад 1200 км/год!). Коли вона долітає до вуха, барабанна перетинка вібрує в тому ж ритмі, а мозок перетворює це на музику.
      </p>
      <p>
        Уяви гойдалку, що плавно рухається вперед-назад без жодних ривків: якщо намалювати цей рух у часі, вийде <strong>синусоїда</strong> (<em>синусна крива</em>). Це найчистіша цеглинка звуку — лише <strong>одна-єдина частота</strong> без жодних домішок. Живі інструменти коливаються куди «горбистіше», бо змішують багато хвиль одразу.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Чиста синусоїда (1 частота)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Гладенька S-крива без гострих кутів — звучить рівно й нейтрально, як камертон або тихий свист.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Живий звук (Основа + Обертони)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Кілька синусоїд накладаються разом. Саме ці зубці й вигини надають кожному інструменту власний голос.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Герци (Гц) = Темп коливань</strong>
          <span><code>65 Гц</code> (низьке <code>C2</code>) коливається 65 разів за секунду — це хвиля завдовжки <strong>5,24 метра</strong> в кімнаті! <code>440 Гц</code> (<code>A4</code>) має вже лише <strong>78 см</strong>.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Октава = Подвійний темп</strong>
          <span>Вухо мислить пропорціями: стрибки <code>220 → 440 Гц</code> (+220 Гц) і <code>440 → 880 Гц</code> (+440 Гц) здаються абсолютно однаковим кроком — 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Амплітуда = Гучність</strong>
          <span>Розмах хвилі (у децибелах, дБ) робить звук голоснішим або тихішим, але ніколи не змінює висоту тону.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Форма хвилі = Тембр</strong>
          <span>Плавна хвиля = м’яка, як флейта. Гостра й зубчаста = пробивна, як труба чи перевантажена електрогітара.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>Послухай сам — стрибок на октаву та форми хвиль на C4 (261,6 Гц):</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Гц</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Чиста синусоїда</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Трикутник (м’якший)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Пила (кусача)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Частотний спектр</span>
        <span class="k-ratio-chip">20 Гц – 20 кГц</span>
      </div>
      <h4>Звуковий відбиток пальця: що ховається всередині ноти?</h4>
      <p>
        Якщо фортепіано й гітара зіграють одну й ту саму ноту <code>C4</code>, ти миттєво їх розрізниш — хоча головна частота однакова! Секрет криється у <strong>частотному спектрі</strong>: кожен реальний звук — це ціла команда синусоїд, що звучать разом.
      </p>
      <p>
        Спектр (як стовпчики в еквалайзері плеєра) працює немов рентген звуку: зліва стоїть основний тон (<code>1×</code>), а праворуч світяться його швидші обертони (<code>2×</code> до <code>10×</code>). Обери тембр і послухай різницю:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Чистий синус:</strong> Лише один стовпчик на 1× — нуль обертонів. Звучить гладко й стерильно, бо немає вищих частот для забарвлення.">▶ Синусоїда (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Фортепіано (Семпл):</strong> Сильний основний тон і теплі нижні обертони, що плавно згасають угору — саме тому рояль звучить об’ємно.">▶ Семпл фортепіано (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Гітара (Семпл):</strong> Щипок струни додає набагато більше енергії в середні й верхні стовпчики — звідси виразна атака та яскравість.">▶ Семпл гітари (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Струнні (Семпл):</strong> Смичок постійно підживлює навіть високі обертони (6×–10×). Тому струнні шовковисто мерехтять і прорізають мікс.">▶ Семпл струнних (C4)</button>
        </div>

        <div class="freq-spec-bars">
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill" data-spec-bar style="height:100%"></div></div><span class="freq-spec-label">1×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">2×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">3×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">4×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">5×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">6×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">7×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">8×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">9×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">10×</span></div>
        </div>

        <div id="freqSpecCaption" class="freq-spec-caption">
          <strong>Чистий синус:</strong> Лише один стовпчик на 1× — нуль обертонів. Звучить гладко й стерильно, бо немає вищих частот для забарвлення.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Саб і Бас (20 – 250 Гц)</strong>
          <span>Бочка, бас-гітара, опора. Довгі хвилі, які часто відчуваєш грудьми ще до того, як розбереш ноту.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Середина і Тіло (250 Гц – 2 кГц)</strong>
          <span>Вокал, корпус піаніно, акорди гітари. Надлишок тут швидко звучить глухо і «коробково».</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Присутність і Чіткість (2 – 6 кГц)</strong>
          <span>Приголосні («Т», «К»), клацання медіатора. У цій зоні людське вухо найчутливіше.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Повітря і Блиск (6 – 20 кГц)</strong>
          <span>Дзвін тарілок, подих і шовковий верхній пил обертонів аж до межі слуху.</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Інтерактивна лабораторія хвиль</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Пауза хвилі</button>
      </div>
      <h4>Спостерігай наживо, як зливаються дві хвилі</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        Пунктир позначає <strong>1 повний цикл основного тону (зелений)</strong>. Під ним біжить <strong>2-й тон (оранжевий)</strong>, а найнижче 3-тя доріжка малює справжню <strong>змішану хвилю</strong>, що доходить до барабанної перетинки.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${waveBanner}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Октава (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">Квінта (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">Кварта (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">Вел. 3 (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">Мал. 3 (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">Вел. 6 (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Тритон (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">Мал. 2 (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Вбудований звукоряд природи</span>
        <span class="k-ratio-chip">1× до 12× Основа</span>
      </div>
      <h4>Стоячі хвилі та натуральний звукоряд обертонів (1–12)</h4>
      <p>
        Затисни струну з обох кінців і смикни: краї стоять нерухомо, тож струна вібрує цілком І водночас ділиться навпіл (2× швидше), на третини (3×), чверті (4×)… Тому одна нота приховує цілу драбину обертонів!
      </p>
      <p>
        Натискай на плитки! Бузкові тони <strong>7</strong> і <strong>11</strong> («альпійське фа») лягають <em>між</em> клавішами рояля — це чиста природа без підлаштування.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_UK.map(o => `
          <button class="overtone-btn ${o.special ? "is-blue" : ""}" data-play-freqs="${o.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">Тон #${o.num}</span>
            <span class="overtone-note">${o.note}</span>
            <span class="overtone-ratio">${o.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Чому мажор звучить так природно:</strong> Обертони <strong>4 : 5 : 6</strong> самі по собі дають яскравий мажорний акорд внизу, а чистий мінор ховається значно вище на <strong>10 : 12 : 15</strong>!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="65.41,130.82,196.23,261.64,327.05,392.46,457.87,523.28,588.69,654.1,719.51,784.92" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Весь звукоряд (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Мажорне ядро (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Мінорне ядро (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Акустичне биття</span>
        <span class="k-ratio-chip">Різниця Гц = Пульс/с</span>
      </div>
      <h4>Коли хвилі «качають»: налаштування на слух</h4>
      <p>
        Зіграй дві майже однакові струни — їхні гребені то збігаються (подвійна амплітуда, тож голосніше), то гасять одне одного (короткий спад). Це «вау-вау-вау» називають <strong>биттям</strong>. Число пульсацій на секунду дорівнює <strong>різниці в Гц</strong> — коли стрій ідеальний, хвилювання повністю стихає!
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Гц (440+440 · ідеально рівно)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Гц (440+442 · 2 пульс./с)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Гц (440+446 · швидке тремтіння)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Гц (440+466 · шорстке тертя)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Стрій та компроміс фортепіано</span>
        <span class="k-ratio-chip">Розрив +23,5 цента</span>
      </div>
      <h4>Чому жодне фортепіано у світі не настроєне «на 100% чисто»</h4>
      <p>
        Дивний жарт математики: склади 12 ідеальних квінт (3:2) одна за одною — і вийде трошки вище за 7 чистих октав, приблизно на <strong>23,5 цента</strong>! Якби майстер настроїв рояль абсолютно чисто під до мажор, далекі тональності на кшталт Фа♯ мажору різали б вухо.
      </p>
      <p>
        Мудрий компроміс сучасної музики — <strong>рівномірна темперація</strong>: октаву просто ділять на 12 однакових міні-кроків. Тепер кожна пісня звучить вільно в усіх тональностях — зате велика терція (C–E) на фортепіано на <strong>14 центів вища</strong> за чисту природу. Порівняй чистий стрій і справжні семпли фортепіано:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Чистий стрій (5:4)</h5>
          <p>Нуль биття — гладке злиття, але працює не в усіх тональностях:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ Чиста терція (5:4 · гладко)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Чистий тризвук C</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Фортепіано / Рівномірна (+14 ц.)</h5>
          <p>Справжні студійні семпли фортепіано: легке мерехтіння — грай у всіх 12 тональностях:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ Фортепіанна терція (Семпл C4 + E4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ C-мажор фортепіано (Семпл)</button>
        </div>
      </div>
    </article>
  `;
},
  ur: function renderPhysicsReferenceHTML_UR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. آواز اور موجیں کیسے بنتی ہیں</span>
        <span class="k-ratio-chip">تقریباً 343 m/s</span>
      </div>
      <h4>ہوا کے ارتعاش سے سائن ویو (Sine Curve) تک</h4>
      <p>
        جب آپ گٹار کا تار چھیڑتے ہیں یا گنگنانے لگتے ہیں تو کوئی چیز بڑی تیزی سے آگے پیچھے لرزتی ہے۔ یہ لرزش پاس کے ہوائی ذرات کو دھکیلتی ہے — بالکل پانی کی لہروں کی طرح تقریباً <strong>343 میٹر فی سیکنڈ</strong> کی رفتار سے دباؤ کی لہر کمرے میں پھیلتی ہے۔ جب یہ لہر کان تک پہنچتی ہے تو کان کا پردہ اسی تال پر ہلتا ہے اور دماغ اسے موسیقی بنا دیتا ہے۔
      </p>
      <p>
        تصور کریں ایک جھولا جو بنا کسی جھٹکے کے نہایت ہموار آگے پیچھے جھول رہا ہو: اگر وقت کے ساتھ اس نرم حرکت کا گراف بنائیں تو <strong>سائن ویو (Sine Curve)</strong> بنتی ہے۔ یہ آواز کا سب سے خالص اور بنیادی حصہ ہے — اس میں بس <strong>ایک ہی فریکوئنسی</strong> ہوتی ہے۔ اصلی ساز البتہ کہیں زیادہ اُبھری ہوئی لہر بناتے ہیں کیونکہ وہ کئی اضافی لہروں کو آپس میں ملاتے ہیں۔
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>خالص سائن ویو (صرف 1 فریکوئنسی)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>بغیر کسی نوک کے گول S-شکل — بالکل صاف اور سادہ سنائی دیتی ہے، جیسے ٹیوننگ فورک یا ہلکی سیٹی۔</span>
        </div>
        <div class="wave-compare-card">
          <strong>اصلی آواز (بنیادی سُر + اوورٹونز)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>کئی سائن ویوز اوپر نیچے جڑ جاتی ہیں۔ یہی اُتار چڑھاؤ ہر ساز کو اس کا خاص انداز دیتے ہیں۔</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>ہرٹز (Hz) = لرزنے کی رفتار</strong>
          <span><code>65 Hz</code> (نیچا <code>C2</code>) فی سیکنڈ 65 بار لرزتا ہے — کمرے میں <strong>5.24 میٹر</strong> لمبی لہر! <code>440 Hz</code> (<code>A4</code>) صرف <strong>78 سینٹی میٹر</strong> رہ جاتی ہے۔</span>
        </div>
        <div class="physics-fact-chip">
          <strong>آکٹیو = دوگنی رفتار</strong>
          <span>آپ کا کان نسبتیں محسوس کرتا ہے: <code>220 → 440 Hz</code> (+220 Hz) اور <code>440 → 880 Hz</code> (+440 Hz) بالکل یکساں فاصلہ محسوس ہوتے ہیں — 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>ایمپلی ٹیوڈ = آواز کا والیوم</strong>
          <span>لہر کتنا زیادہ آگے پیچھے ہلتی ہے (dB میں) وہ آواز کو تیز یا ہلکا کرتی ہے، مگر سُر (Pitch) کبھی نہیں بدلتا۔</span>
        </div>
        <div class="physics-fact-chip">
          <strong>لہر کی شکل = رنگت (Timbre)</strong>
          <span>نرم گول لہر = بانسری جیسی ملائم آواز۔ نوکیلی لہر = ترہی یا اوورڈرائیو گٹار جیسی چمکدار اور تیز آواز۔</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>خود سنیں – آکٹیو کی چھلانگ اور C4 (261.6 Hz) پر موجوں کی شکلیں:</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ خالص سائن ویو</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ مثلث (زیادہ نرم)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ آرا دندانہ (تیز / بھرپور)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. فریکوئنسی اسپیکٹرم (Spectrum)</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>آواز کا فنگر پرنٹ: ایک سُر کے اندر کیا کیا چھپا ہے؟</h4>
      <p>
        اگر پیانو اور گٹار دونوں بالکل ایک ہی سُر <code>C4</code> بجائیں، تب بھی آپ فوراً پہچان لیتے ہیں کہ کون سا ساز ہے — حالانکہ اصل سُر ایک جیسا ہے! راز <strong>فریکوئنسی اسپیکٹرم</strong> میں ہے: ہر اصلی سُر دراصل کئی سائن ویوز کی ایک پوری ٹیم ہوتا ہے جو ساتھ ساتھ بجتی ہیں۔
      </p>
      <p>
        اسپیکٹرم (میوزک پلیئر کے ایکوالائزر گراف جیسا) آواز کا ایکس رے دکھاتا ہے: بائیں طرف بنیادی سُر (<code>1×</code>) ہوتا ہے اور دائیں طرف اس کے تیز اوورٹونز (<code>2×</code> تا <code>10×</code>)۔ نیچے کوئی آواز چُن کر فرق دیکھیں اور سنیں:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>خالص سائن ٹون:</strong> صرف 1× پر ایک اکیلی بار — کوئی اوورٹون نہیں۔ بالکل صاف اور سادہ لگتا ہے کیونکہ اوپر کی فریکوئنسیاں شامل نہیں ہوتیں۔">▶ سائن ویو (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>پیانو (سیمپل):</strong> مضبوط بنیادی سُر اور گول نچلے اوورٹونز جو اوپر جا کر آہستہ آہستہ گھٹتے ہیں — اسی لیے پیانو بھرا ہوا اور گرم لگتا ہے۔">▶ پیانو سیمپل (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>گٹار (سیمپل):</strong> چھیڑا ہوا تار درمیانی اور بالائی بارز میں زیادہ توانائی بھرتا ہے — یہی چیز چمک اور تار چھیڑنے کی واضح جھنکار دیتی ہے۔">▶ گٹار سیمپل (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>اسٹرنگز (سیمپل):</strong> گز (Bow) اونچے اوورٹونز (6×–10×) کو بھی مسلسل زندہ رکھتا ہے — اس لیے اسٹرنگز ریشمی لگتے ہیں اور مِکس میں نمایاں رہتے ہیں۔">▶ اسٹرنگز سیمپل (C4)</button>
        </div>

        <div class="freq-spec-bars" dir="ltr">
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill" data-spec-bar style="height:100%"></div></div><span class="freq-spec-label">1×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">2×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">3×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">4×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">5×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">6×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">7×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">8×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">9×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">10×</span></div>
        </div>

        <div id="freqSpecCaption" class="freq-spec-caption">
          <strong>خالص سائن ٹون:</strong> صرف 1× پر ایک اکیلی بار — کوئی اوورٹون نہیں۔ بالکل صاف اور سادہ لگتا ہے کیونکہ اوپر کی فریکوئنسیاں شامل نہیں ہوتیں۔
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>سب اور باس (20 – 250 Hz)</strong>
          <span>کِک ڈرم، باس اور بنیاد۔ یہ لمبی موجیں آپ اکثر سمجھنے سے پہلے سینے میں محسوس کرتے ہیں۔</span>
        </div>
        <div class="physics-fact-chip">
          <strong>مِڈز اور گرمائش (250 Hz – 2 kHz)</strong>
          <span>آواز، پیانو کی گہرائی اور گٹار کورڈز۔ اس حصے میں بہت زیادہ بھیڑ آواز کو «ڈبے جیسا» بنا دیتی ہے۔</span>
        </div>
        <div class="physics-fact-chip">
          <strong>وضاحت اور کاٹ (2 – 6 kHz)</strong>
          <span>حروفِ صحیح («T»، «K»)، پِک کا کلک اور صفائی۔ انسانی کان اس حصے کے لیے خاصا حساس ہے۔</span>
        </div>
        <div class="physics-fact-chip">
          <strong>ہوا اور چمک (6 – 20 kHz)</strong>
          <span>سمبلز کی جھنکار، سانس کی ہلکی ہوا اور سماعت کی آخری حد تک باریک ریشمی چمک۔</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. انٹرایکٹو ویو لیب</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ موج روکیں</button>
      </div>
      <h4>دو موجوں کو براہِ راست جُڑتے ہوئے دیکھیں</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        ڈیش لائنیں <strong>بنیادی سُر (سبز) کا 1 پورا چکر</strong> دکھاتی ہیں۔ نیچے <strong>دوسرا سُر (نارنجی)</strong> ہے — اور سب سے نیچے ٹریک 3 آپ کے کان کے پردے تک پہنچنے والی اصل <strong>مشترکہ موج</strong> دکھاتا ہے۔
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_UR["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">آکٹیو (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">ففتھ (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">فورتھ (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">میجر 3rd (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">مائنر 3rd (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">میجر 6th (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">ٹرائی ٹون (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">مائنر 2nd (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. فطرت کا چھپا ہوا سرگم</span>
        <span class="k-ratio-chip">1× تا 12× بنیادی سُر</span>
      </div>
      <h4>ساکت موجیں اور ہارمونک اوورٹون سلسلہ (1–12)</h4>
      <p>
        گٹار کے تار کو دونوں سروں سے تھام کر چھیڑیں: کیونکہ دونوں کنارے ہل نہیں سکتے، تار ایک ساتھ پوری کمان کی طرح بھی تھرتھراتا ہے اور آدھے (2× تیز)، تہائی (3×) اور چوتھائی (4×) حصوں میں بھی بٹ جاتا ہے… یعنی ایک ہی سُر کے اندر اوورٹونز کی پوری سیڑھی چھپی ہوتی ہے!
      </p>
      <p>
        نیچے ٹائلز دبائیں! جامنی رنگ کے اجزاء <strong>7</strong> اور <strong>11</strong> دیکھیں: یہ پیانو کی کنجیوں کے <em>درمیان</em> بیٹھتے ہیں — بالکل خالص قدرتی سُر۔
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_UR.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">جزو #${ot.num}</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>میجر اتنا فطری کیوں لگتا ہے:</strong> اجزاء <strong>4 : 5 : 6</strong> نیچے ہی خود بخود ایک روشن میجر کورڈ بنا دیتے ہیں، جبکہ خالص مائنر کورڈ بہت اوپر <strong>10 : 12 : 15</strong> پر ملتا ہے!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_UR.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ مکمل سلسلہ (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ میجر قلب (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ مائنر قلب (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. صوتی دھڑکن (Beating)</span>
        <span class="k-ratio-chip">Hz کا فرق = دھڑکن/س</span>
      </div>
      <h4>لہر کی دھڑکن: کان سے تار مِلانا (Tune کرنا)</h4>
      <p>
        تقریباً ایک جیسے سُر پر بجتے دو تار ساتھ چلائیں تو ان کی چوٹیاں کبھی جُڑ کر دوگنی اور کبھی ایک دوسرے کو کاٹ کر دھیمی ہو جاتی ہیں۔ یہ «واہ-واہ-واہ» لرزش <strong>بیٹنگ (Beating)</strong> کہلاتی ہے۔ فی سیکنڈ دھڑکنوں کی تعداد عین <strong>Hz کے فرق</strong> کے برابر ہوتی ہے — سُر ملتے ہی لرزش غائب ہو جاتی ہے!
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · بالکل پُرسکون)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2 دھڑکن/س)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · تیز جھلملاہٹ)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · کھردرا پن)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. ٹیوننگ اور پیانو کا سمجھوتہ</span>
        <span class="k-ratio-chip">+23.5 سینٹ فرق</span>
      </div>
      <h4>دنیا کا کوئی پیانو «سو فیصد خالص» کیوں نہیں ہوتا</h4>
      <p>
        ریاضی کی ایک دلچسپ گتھی: 12 خالص ففتھس (3:2) اوپر تلے جوڑیں تو آپ 7 خالص آکٹیوز سے تقریباً <strong>23.5 سینٹ</strong> اوپر نکل جاتے ہیں! اگر پیانو کو صرف C میجر کے لیے بالکل خالص ٹیون کر دیں تو F# میجر جیسی کلیدیں بے حد بے سُری لگیں گی۔
      </p>
      <p>
        جدید موسیقی کا ہوشیار حل <strong>مساوی تقسیم (Equal Temperament)</strong> ہے: آکٹیو کو بالکل برابر 12 چھوٹے حصوں میں بانٹ دیا جاتا ہے۔ اب ہر گانا ہر کلید میں بجتا ہے — بس پیانو کا میجر تھرڈ (C–E) خالص فطرت سے <strong>14 سینٹ تیز</strong> ہوتا ہے۔ خالص نسبت اور اصلی اسٹوڈیو پیانو سیمپلز کا فرق سنیں:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>خالص قدرتی نسبت (5:4)</h5>
          <p>صفر دھڑکن — ہموار ملاپ، مگر سب کلیدوں میں کام نہیں کرتی:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ خالص 3rd (5:4 · ہموار)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ خالص C میجر ٹرائڈ</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>پیانو / مساوی تقسیم (+14 ct)</h5>
          <p>اصلی اسٹوڈیو پیانو سیمپلز: ہلکی سی چمک — تمام 12 کلیدوں میں بجنے کے قابل:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ پیانو 3rd (سیمپل C4 + E4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ پیانو C میجر (سیمپل)</button>
        </div>
      </div>
    </article>
  `;
},
  ar: function renderPhysicsReferenceHTML_AR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. كيف ينشأ الصوت والنغمات</span>
        <span class="k-ratio-chip">نحو 343 m/s</span>
      </div>
      <h4>من اهتزاز الهواء إلى الموجة الجيبية</h4>
      <p>
        انقر وتراً على الجيتار أو ابدأ بالدندنة، وسيهتز شيء ما ذهاباً وإياباً بسرعة. هذه الاهتزازات الدقيقة تدفع جزيئات الهواء المجاورة — فتبعث موجة ضغط عبر الغرفة بسرعة تقارب <strong>343 متراً في الثانية</strong>. وحين تصل تلك الموجة إلى أذنك، تهتز طبلة الأذن بالإيقاع نفسه تماماً ليحوّله دماغك إلى موسيقى.
      </p>
      <p>
        تخيّل أرجوحة في حديقة تنساب ذهاباً وإياباً بسلاسة بلا أي ارتجاج: إذا رسمت تلك الحركة اللطيفة صعوداً وهبوطاً عبر الزمن، تحصل على <strong>موجة جيبية</strong> (<em>منحنى الجيب</em>). إنها أنقى لبنة في الطبيعة — <strong>تردد واحد فقط</strong> بلا أي إضافات. أما الآلات الحقيقية فتهتز بأشكال أكثر تعرجاً لأنها تمزج العديد من الموجات الإضافية معاً في وقت واحد.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>موجة جيبية نقية (تردد واحد)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>منحنى سلس بلا أي زوايا حادة — يبدو نقياً ومحايداً مثل الشوكة الرنانة أو الصفير الناعم.</span>
        </div>
        <div class="wave-compare-card">
          <strong>نغمة حقيقية (أساسية + توافقيات)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>تتراكب عدة موجات جيبية معاً. وتلك القمم والمنخفضات هي ما يمنح كل آلة صوتها المميز.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>الهرتز (Hz) = السرعة</strong>
          <span><code>65 Hz</code> (<code>C2</code> العميقة) تهتز 65 مرة في الثانية — موجة هوائية طولها الفعلي <strong>5.24 أمتار</strong>! أما <code>440 Hz</code> (<code>A4</code>) فتتقلص إلى <strong>78 سم</strong> فقط.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>الأوكتاف = ضعف السرعة</strong>
          <span>تتبع أذنك النسب لا الهرتز الخام: القفز <code>220 → 440 Hz</code> (+220 Hz) و <code>440 → 880 Hz</code> (+440 Hz) يمنحان الإحساس نفسه تماماً — نسبة 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>السعة = شدة الصوت</strong>
          <span>مدى قوة اندفاع الموجة ذهاباً وإياباً (بالديسيبل، dB) يتحكم في العلوّ دون تغيير الطبقة الصوتية إطلاقاً.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>شكل الموجة = الجرس الصوتي</strong>
          <span>موجة ناعمة = دافئة شبيهة بالفلوت. موجة مسننة = حادة ومشرقة مثل الترومبيت أو الجيتار الكهربائي المشوَّه.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>استمع – قفزات الأوكتاف وأشكال الموجة على C4 (261.6 Hz):</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ موجة جيبية نقية</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ مثلثية (أنعم)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ سنّ منشار (حادة)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. طيف الترددات</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>البصمة الصوتية: ماذا يوجد فعلياً داخل النغمة؟</h4>
      <p>
        إذا عزف بيانو وجيتار نغمة <code>C4</code> نفسها بالضبط، تميّز بينهما في جزء من الثانية — مع أن الطبقة الأساسية متطابقة! والسر هو <strong>طيف الترددات</strong>: كل نغمة في العالم الحقيقي هي مجموعة كاملة من الموجات الجيبية التي ترنّ معاً في اللحظة نفسها.
      </p>
      <p>
        تخيّل الطيف (مثل محلل الـ EQ في تطبيق الموسيقى) كصورة أشعة سينية للصوت: في أقصى اليسار تقف النغمة الأساسية (<code>1×</code>)، وتمتد نحو اليمين توافقياتها الأسرع (من <code>2×</code> إلى <code>10×</code>). اختر صوتاً أدناه لترى وصفته وتسمعها:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>نغمة جيبية نقية:</strong> عمود واحد منفرد عند 1× — صفر توافقيات. تبدو فائقة الصفاء، شبه معقّمة، بلا أي ترددات أعلى تلوّن الصوت.">▶ موجة جيبية (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>بيانو (عينة):</strong> نغمة أساسية قوية مدعومة بتوافقيات سفلية مستديرة تتلاشى بلطف كلما صعدنا — مما يمنح البيانو جسمه الدافئ الممتلئ.">▶ عينة بيانو (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>جيتار (عينة):</strong> الأوتار المنقورة تحشد طاقة أكبر بوضوح في الأعمدة الوسطى والعليا — وهناك تعيش لمعة النقر والهجوم الواضح.">▶ عينة جيتار (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>وتريات (عينة):</strong> يُبقي القوس حتى التوافقيات العالية (6×–10×) نشطة باستمرار — ليصنع بريقاً حريرياً يخترق المزيج بسهولة.">▶ عينة وتريات (C4)</button>
        </div>

        <div class="freq-spec-bars" dir="ltr">
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill" data-spec-bar style="height:100%"></div></div><span class="freq-spec-label">1×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">2×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">3×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">4×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">5×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">6×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">7×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">8×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">9×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">10×</span></div>
        </div>

        <div id="freqSpecCaption" class="freq-spec-caption">
          <strong>نغمة جيبية نقية:</strong> عمود واحد منفرد عند 1× — صفر توافقيات. تبدو فائقة الصفاء، شبه معقّمة، بلا أي ترددات أعلى تلوّن الصوت.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>الباس العميق والباس (20 – 250 Hz)</strong>
          <span>طبول الكيك وخطوط الباس والأساس المنخفض. موجات طويلة تشعر بها في صدرك قبل أن تحللها أذنك.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>الترددات الوسطى والدفء (250 Hz – 2 kHz)</strong>
          <span>الغناء وجسم البيانو وتآلفات الجيتار. هذه المنطقة تبني الامتلاء — والإفراط فيها يجعل الصوت مكتوماً.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>الحضور والوضوح (2 – 6 kHz)</strong>
          <span>الحروف الساكنة («ت»، «ك»)، نقر الريشة، فرقعة السنير. الأذن البشرية شديدة الحساسية في هذا النطاق.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>الهواء والبريق (6 – 20 kHz)</strong>
          <span>رنين الصنوج ونفَس الغناء ولمعان الترددات العليا الممتدة حتى الحد الأقصى لسمع الإنسان.</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. مختبر الموجات التفاعلي</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ إيقاف الموجة</button>
      </div>
      <h4>شاهِد موجتين تندمجان مباشرةً</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        الخطوط المتقطعة تحدد <strong>دورة كاملة واحدة للنغمة الأساسية (خضراء)</strong>. وتحتها <strong>النغمة الثانية (برتقالية)</strong> — بينما يرسم المسار 3 في الأسفل <strong>موجتهما المدمجة</strong> في الزمن الحقيقي تماماً كما تصل إلى طبلة أذنك.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_AR["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">أوكتاف (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">خامسة (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">رابعة (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">ثالثة كبيرة (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">ثالثة صغيرة (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">سادسة كبيرة (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">ترايتون (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">ثانية صغيرة (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. سلم الطبيعة الفطري</span>
        <span class="k-ratio-chip">1× إلى 12× الأساسية</span>
      </div>
      <h4>الموجات الموقوفة وسلسلة النغمات التوافقية (1–12)</h4>
      <p>
        ثبّت وتر جيتار من طرفيه وانقره: بما أن الطرفين ثابتان، يهتز الوتر طبيعياً كقوس كامل واحد <strong>وفي الوقت نفسه</strong> ينقسم إلى نصفين (أسرع 2×)، وأثلاث (أسرع 3×)، وأرباع (أسرع 4×)… وهذا يعني أن نغمة واحدة تحتوي سراً على سلم كامل من التوافقيات!
      </p>
      <p>
        انقر البطاقات أدناه! لاحظ النغمتين المظللتين بالبنفسجي <strong>7</strong> و <strong>11</strong> («فا الألبورن» الشهيرة): تقعان <em>في الفراغات بين</em> مفاتيح البيانو — توافقيات طبيعية خام.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_AR.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">التوافقية #${ot.num}</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>لماذا يبدو التآلف الكبير راسخاً جداً؟</strong> التوافقيات <strong>4 : 5 : 6</strong> تكوّن تلقائياً تآلفاً كبيراً مشرقاً بالقرب من الأسفل. أما التآلف الصغير النقي فيختبئ أعلى بكثير عند <strong>10 : 12 : 15</strong>!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_AR.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ السلسلة الكاملة (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ نواة الكبير (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ نواة الصغير (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. التذبذب الصوتي (Beating)</span>
        <span class="k-ratio-chip">الفرق بالـ Hz = نبضة/ث</span>
      </div>
      <h4>الموجات المتموّجة: دوزنة الأوتار بالأذن</h4>
      <p>
        اعزف وترين مدوزنين بشكل متقارب جداً، وستتطابق قممهما الموجية للحظة (سعة مضاعفة، أي أعلى صوتاً)، ثم تتصادم معكوسةً (فتخفت لحظياً). هذا النبض البطيء «وا-وا-وا» يُسمّى <strong>التذبذب الصوتي (Beating)</strong>. وعدد النبضات التي تسمعها في الثانية يساوي تماماً <strong>الفرق بالهرتز</strong> بين النغمتين — وما إن يتطابقا في الدوزنة حتى يختفي التموج تماماً!
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · ثبات تام)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · نبضتان/ث)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · رفرفة سريعة)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · احتكاك خشن)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. الدوزنة وتسوية البيانو</span>
        <span class="k-ratio-chip">فارق +23.5 سنت</span>
      </div>
      <h4>لماذا لا يوجد بيانو على وجه الأرض «نقيّاً تماماً»؟</h4>
      <p>
        مفارقة رياضية عجيبة: ركّب 12 خامسة نقية رياضياً (3:2) على التوالي، وستتجاوز 7 أوكتافات نقية بنحو <strong>23.5 سنت</strong>! فإذا دوزنت بيانو بدقة نقية تماماً لدو الكبير، ستبدو السلالم البعيدة مثل F# الكبير نشازاً مؤلماً.
      </p>
      <p>
        الحل الذكي وراء الموسيقى الحديثة هو <strong>التعديل المتساوي (Equal Temperament)</strong>: يُقسَّم الأوكتاف إلى 12 خطوة صغيرة متساوية تماماً. وهكذا تعمل كل أغنية في أي سلم — وإن كانت الثالثة الكبيرة على البيانو (C–E) أعلى بـ <strong>14 سنتاً</strong> من النسبة الطبيعية النقية. قارن الدوزنة الطبيعية النظرية بعينات البيانو الحقيقية:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>الدوزنة الطبيعية النقية (5:4)</h5>
          <p>بلا أي تذبذب — تذوب معاً بنعومة، لكنها لا تعمل بصفاء عبر جميع السلالم:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ ثالثة نقية (5:4 · ثابتة)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ تآلف دو الكبير النقي</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>البيانو / التعديل المتساوي (+14 سنت)</h5>
          <p>عينات بيانو استوديو حقيقية: بريق لطيف — قابلة للعزف بصفاء في جميع السلالم الـ 12:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ ثالثة البيانو (عينة C4 + E4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ دو الكبير بالبيانو (عينة)</button>
        </div>
      </div>
    </article>
  `;
},
  sv: function renderPhysicsReferenceHTML_SV() {
  return `
    <!-- 1. Wie Schall entsteht & was Sinuskurven sind -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Så uppstår ljud &amp; klang</span>
        <span class="k-ratio-chip">cirka 343 m/s</span>
      </div>
      <h4>Från darrande luft till sinuskurva</h4>
      <p>
        När du knäpper på en gitarrsträng eller börjar nynna rör sig något mycket snabbt fram och tillbaka. Darrningen knuffar till små luftpartiklar, och precis som vågor på vatten breder en tryckvåg ut sig med omkring <strong>343 meter per sekund</strong>. När den når dig rör sig din trumhinna i exakt samma takt, och hjärnan gör musik av det.
      </p>
      <p>
        Tänk dig en gunga som svänger fram och tillbaka helt jämnt och utan ryck. Ritar du upp den mjuka rörelsen över tid får du en <strong>sinuskurva</strong>. Den är varje klangs minsta byggsten och har exakt <strong>en enda frekvens</strong> utan tillägg. Riktiga instrument svänger mycket ”knöligare”, eftersom de blandar många extra vågor samtidigt.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Ren sinuskurva (1 frekvens)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>En helt rund S-kurva utan taggar. Låter slät och neutral, som en stämgaffel eller en svag vissling.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Riktig klang (grundton + övertoner)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Många sinuskurvor lägger sig ovanpå varandra. Taggarna och groparna ger varje instrument dess karaktär.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Hertz (Hz) = svängningens hastighet</strong>
          <span><code>65 Hz</code> (lågt <code>C2</code>) svänger 65 gånger per sekund, en verklig våg på <strong>5,24 meter</strong> i rummet! <code>440 Hz</code> (<code>A4</code>) mäter bara <strong>78 cm</strong>.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Oktav = dubbel hastighet</strong>
          <span>Örat tänker i förhållanden: från <code>220 → 440 Hz</code> (+220 Hz) och från <code>440 → 880 Hz</code> (+440 Hz) låter språnget exakt lika. Båda är 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Amplitud = ljudstyrka</strong>
          <span>Hur kraftigt vågen slår ut (mäts i decibel, dB) gör tonen starkare eller svagare. Hastigheten (tonhöjden) påverkas inte.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Vågform = klangfärg</strong>
          <span>Slät våg = mjuk som en flöjt. Taggig våg = bitande och övertonsrik som en distad elgitarr eller trumpet.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>Lyssna direkt: oktavsprång &amp; olika vågformer på C4 (261,6 Hz):</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Ren sinuskurva</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Triangel (mjukare)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Sågtand (bitande)</button>
        </div>
      </div>
    </article>

    <!-- 2. Das Frequenzspektrum -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Frekvensspektrumet</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>Klangens fingeravtryck: vad finns i en ton?</h4>
      <p>
        När ett piano och en gitarr spelar exakt samma ton <code>C4</code> hör du skillnaden direkt, trots att huvudfrekvensen är identisk! Hemligheten ligger i <strong>frekvensspektrumet</strong>: varje naturlig ton är egentligen ett helt lag av många sinuskurvor samtidigt.
      </p>
      <p>
        Ett spektrum (eller visualiseringen i en musikspelare) visar som en röntgenbild vilka frekvenser som är med och hur starka de är. Längst till vänster står grundtonen (<code>1×</code>), och till höger om den lyser dess snabbare syskon (övertonerna <code>2×</code> till <code>10×</code>). Välj en klang och hör skillnaden direkt:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Ren sinuston:</strong> Bara en enda stapel vid 1×, inga övertoner alls. Låter mycket slätt, nästan sterilt, eftersom inga högre frekvenser färgar klangen.">▶ Sinuston (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Piano (sampling):</strong> Kraftig grundton och runda låga övertoner som tonar ut mjukt uppåt. Därför låter pianot fylligt och varmt.">▶ Pianosampling (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Gitarr (sampling):</strong> Den plockade strängen lägger betydligt mer energi i de mellersta och övre staplarna. Därifrån kommer briljansen och anslagets ”pluck”.">▶ Gitarrsampling (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Stråkar (sampling):</strong> Stråken håller även höga övertoner (6×–10×) igång hela tiden. Därför skimrar stråkar som silke och hörs bra igenom mixen.">▶ Stråksampling (C4)</button>
        </div>

        <div class="freq-spec-bars">
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill" data-spec-bar style="height:100%"></div></div><span class="freq-spec-label">1×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">2×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">3×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">4×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">5×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">6×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">7×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">8×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">9×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">10×</span></div>
        </div>

        <div id="freqSpecCaption" class="freq-spec-caption">
          <strong>Ren sinuston:</strong> Bara en enda stapel vid 1×, inga övertoner alls. Låter mycket slätt, nästan sterilt, eftersom inga högre frekvenser färgar klangen.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Subbas &amp; bas (20 – 250 Hz)</strong>
          <span>Bastrumma, elbas och fundament. De här långa vågorna känner du ofta först i magen.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Mellanregister &amp; värme (250 Hz – 2 kHz)</strong>
          <span>Här bor sång, pianots kropp och gitarrackord. För mycket av det låter lätt ”burkigt”.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Närvaro &amp; bett (2 – 6 kHz)</strong>
          <span>Konsonanter som ”T” och ”K”, plektrumklick och tydlighet. Örat är särskilt känsligt här.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Luft &amp; glans (6 – 20 kHz)</strong>
          <span>Cymbalskimmer, fina andetag och silkeslen rumsklang ända upp till gränsen för människans hörsel.</span>
        </div>
      </div>
    </article>

    <!-- 3. Interaktives 3-Spur-Wellenlabor -->
    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Interaktivt våglabb</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Stoppa vågen</button>
      </div>
      <h4>Se våglängder &amp; blandade vågor live</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        De streckade linjerna markerar <strong>1 hel våg av grundtonen (grön)</strong>. Under den svänger den <strong>2:a tonen (orange)</strong>, och längst ner i spår 3 ser du den verkliga <strong>summan av båda vågorna</strong>, precis så som den trycker mot trumhinnan.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_SV["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Oktav (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">Kvint (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">Kvart (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">Stor ters (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">Liten ters (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">Stor sext (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Tritonus (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">Liten sekund (16:15)</button>
      </div>
    </div>

    <!-- 4. Stehende Wellen & erweiterte Obertonreihe (1-12) -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Musikens naturlag</span>
        <span class="k-ratio-chip">1× till 12× grundton</span>
      </div>
      <h4>Stående vågor &amp; övertonsserien (deltoner 1 till 12)</h4>
      <p>
        När du knäpper på en sträng som är fastspänd till vänster och höger står den still i ändarna. Därför svänger den samtidigt som helhet, i halvor (dubbelt så snabbt), i tredjedelar (tre gånger så snabbt), i fjärdedelar… Så finns det av naturen en hel stege av dolda övertoner i varje enskild ton!
      </p>
      <p>
        Tryck på brickorna! Särskilt spännande är de lila tonerna <strong>7</strong> och <strong>11</strong> (”alphornets fa”): de ligger <em>mellan</em> två pianotangenter (7:an omkring 31 cent under bess). Ren, oförfalskad natur.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_SV.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">Delton ${ot.num}</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Varför dur låter så självklart:</strong> Deltonerna <strong>4 : 5 : 6</strong> bildar automatiskt en strålande durtreklang. En ren molltreklang dyker upp mycket högre upp, först vid <strong>10 : 12 : 15</strong>!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_SV.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Hela serien (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Durkärnan (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Mollkärnan (10:12:15)</button>
      </div>
    </article>

    <!-- 5. Schwebung (Beats) -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Akustiska svävningar</span>
        <span class="k-ratio-chip">Avstånd i Hz = pulser/s</span>
      </div>
      <h4>När vågor ”pumpar”: stämma på gehör</h4>
      <p>
        När två strängar klingar nästan lika högt möts deras vågtoppar ibland (dubbelt utslag, alltså starkare) och går strax därefter rakt emot varandra (tyst ett ögonblick). Det hörbara gungandet (”vau-vau-vau”) kallas <strong>svävning</strong>. Hur många gånger det pulserar per sekund visar exakt <strong>skillnaden i hertz</strong>! När båda strängarna är perfekt stämda blir gungandet helt lugnt.
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · helt lugnt)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2 ggr/s)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · snabbt flimmer)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · sträv friktion)</button>
      </div>
    </article>

    <!-- 6. Reine Stimmung vs. Gleichstufige Klavier-Stimmung -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Stämning &amp; pianots kompromiss</span>
        <span class="k-ratio-chip">+23,5 cent glapp</span>
      </div>
      <h4>Varför inget piano i världen är stämt ”helt rent”</h4>
      <p>
        Ett märkligt påhitt av fysiken: staplar man 12 perfekta kvinter (3:2) ovanpå varandra hamnar man en aning för högt, omkring <strong>23,5 cent</strong> högre än 7 exakta oktaver! Om en pianostämmare stämde C-dur absolut rent skulle avlägsna tonarter som Fiss-dur låta fruktansvärt falskt.
      </p>
      <p>
        Den moderna musikens smarta kompromiss heter <strong>liksvävande stämning</strong>: oktaven delas helt enkelt i 12 exakt lika stora små steg. Nu fungerar varje låt i varje tonart, men i gengäld ligger den stora tersen (C–E) på varje piano <strong>14 cent högre</strong> än den rena naturtersen. Hör skillnaden mellan teoretiskt ren stämning och ett riktigt inspelat piano:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Ren stämning (5:4)</h5>
          <p>Inga svävningar alls. Smälter ihop helt slätt, men fungerar inte i alla tonarter:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ Ren ters (5:4 · slät)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Ren C-durtreklang</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Piano / liksvävande (+14 ct)</h5>
          <p>Riktiga pianosamplingar från studion: ett lätt skimmer, men spelbart i alla 12 tonarter:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ Pianoters (sampling C4 + E4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ Piano C-dur (sampling)</button>
        </div>
      </div>
    </article>
  `;
},
  el: function renderPhysicsReferenceHTML_EL() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Πώς γεννιέται ο ήχος</span>
        <span class="k-ratio-chip">περίπου 343 m/s</span>
      </div>
      <h4>Από τον αέρα που πάλλεται στην ημιτονοειδή καμπύλη</h4>
      <p>
        Χτύπα μια χορδή κιθάρας ή μουρμούρισε κάτι: κάτι πηγαινοέρχεται γρήγορα. Αυτές οι μικρές δονήσεις σπρώχνουν τα μόρια του αέρα και στέλνουν ένα κύμα πίεσης στον χώρο, με ταχύτητα περίπου <strong>343 μέτρα το δευτερόλεπτο</strong>. Όταν το κύμα φτάσει στο αυτί σου, το τύμπανο πάλλεται ακριβώς στον ίδιο ρυθμό και ο εγκέφαλός σου το κάνει μουσική.
      </p>
      <p>
        Φαντάσου μια κούνια που πηγαινοέρχεται ομαλά, χωρίς τραντάγματα: αν σχεδιάσεις αυτή την απαλή κίνηση στον χρόνο, παίρνεις ένα <strong>ημιτονοειδές κύμα</strong>. Είναι το πιο καθαρό δομικό υλικό της φύσης, <strong>μία μόνο συχνότητα</strong> χωρίς τίποτα άλλο. Τα πραγματικά όργανα πάλλονται με πιο σύνθετα σχήματα, γιατί ανακατεύουν πολλά κύματα μαζί.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Καθαρό ημίτονο (1 συχνότητα)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Ομαλή καμπύλη σε σχήμα S χωρίς γωνίες. Ακούγεται καθαρό και ουδέτερο, σαν διαπασών ή απαλό σφύριγμα.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Πραγματικός ήχος (θεμέλιος + αρμονικοί)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Πολλά ημιτονοειδή κύματα ενώνονται. Αυτές οι κορυφές και οι κοιλάδες δίνουν σε κάθε όργανο τη φωνή του.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Hertz (Hz) = ταχύτητα</strong>
          <span>Τα <code>65 Hz</code> (το χαμηλό <code>Ντο2</code>) πάλλονται 65 φορές το δευτερόλεπτο, ένα κύμα αέρα με μήκος <strong>5,24 μέτρα</strong>! Στα <code>440 Hz</code> (<code>Λα4</code>) το κύμα έχει μήκος μόλις <strong>78 εκατοστά</strong>.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Οκτάβα = διπλάσια ταχύτητα</strong>
          <span>Το αυτί σου ακούει αναλογίες, όχι σκέτα Hz: τα πηδήματα <code>220 → 440 Hz</code> (+220 Hz) και <code>440 → 880 Hz</code> (+440 Hz) μοιάζουν με ακριβώς το ίδιο βήμα, 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Πλάτος = ένταση</strong>
          <span>Το πόσο δυνατά σπρώχνει το κύμα (ντεσιμπέλ, dB) ορίζει την ένταση, χωρίς να αλλάζει καθόλου το ύψος.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Σχήμα κύματος = ηχόχρωμα</strong>
          <span>Ομαλό κύμα = απαλό, σαν φλάουτο. Κοφτερό κύμα = αιχμηρό και φωτεινό, σαν τρομπέτα ή κιθάρα με παραμόρφωση.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>Άκου: πηδήματα οκτάβας και σχήματα κύματος στο Ντο4 (261,6 Hz):</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Καθαρό ημίτονο</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Τρίγωνο (πιο απαλό)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Πριονωτό (κοφτερό)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Το φάσμα συχνοτήτων</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>Ηχητικό αποτύπωμα: τι υπάρχει πραγματικά μέσα σε μια νότα;</h4>
      <p>
        Αν ένα πιάνο και μια κιθάρα παίξουν το ίδιο <code>Ντο4</code>, τα ξεχωρίζεις αμέσως, αν και το βασικό ύψος είναι ίδιο! Το μυστικό είναι το <strong>φάσμα συχνοτήτων</strong>: κάθε πραγματικός ήχος είναι ολόκληρη παρέα από ημιτονοειδή κύματα που ηχούν μαζί.
      </p>
      <p>
        Φαντάσου το φάσμα (σαν τις μπάρες EQ σε μια εφαρμογή μουσικής) ως ακτινογραφία του ήχου: τελείως αριστερά βρίσκεται η θεμέλιος (<code>1×</code>) και προς τα δεξιά οι πιο γρήγοροι αρμονικοί της (<code>2×</code> ως <code>10×</code>). Διάλεξε από κάτω έναν ήχο, για να δεις και να ακούσεις τη συνταγή του:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Καθαρό ημίτονο:</strong> Μία μόνο μοναχική μπάρα στο 1×, κανένας αρμονικός. Ακούγεται πολύ καθαρό, σχεδόν αποστειρωμένο, χωρίς ψηλότερες συχνότητες να το χρωματίζουν.">▶ Ημίτονο (Ντο4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Πιάνο (δείγμα):</strong> Δυνατή θεμέλιος με στρογγυλούς χαμηλούς αρμονικούς, που σβήνουν απαλά προς τα πάνω. Έτσι αποκτά το πιάνο το γεμάτο, ζεστό του σώμα.">▶ Δείγμα πιάνου (Ντο4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Κιθάρα (δείγμα):</strong> Οι χορδές που τσιμπάς έχουν αισθητά περισσότερη ενέργεια στις μεσαίες και ψηλές μπάρες. Εκεί ζει το φωτεινό σκάσιμο της πενιάς.">▶ Δείγμα κιθάρας (Ντο4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Έγχορδα (δείγμα):</strong> Το δοξάρι τροφοδοτεί συνεχώς ακόμη και τους ψηλούς αρμονικούς (6×–10×). Έτσι γεννιέται η μεταξένια λάμψη που περνά αβίαστα μέσα από κάθε μίξη.">▶ Δείγμα εγχόρδων (Ντο4)</button>
        </div>

        <div class="freq-spec-bars">
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill" data-spec-bar style="height:100%"></div></div><span class="freq-spec-label">1×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">2×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">3×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">4×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">5×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">6×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">7×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">8×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">9×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">10×</span></div>
        </div>

        <div id="freqSpecCaption" class="freq-spec-caption">
          <strong>Καθαρό ημίτονο:</strong> Μία μόνο μοναχική μπάρα στο 1×, κανένας αρμονικός. Ακούγεται πολύ καθαρό, σχεδόν αποστειρωμένο, χωρίς ψηλότερες συχνότητες να το χρωματίζουν.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Υπομπάσα και μπάσα (20 – 250 Hz)</strong>
          <span>Kick, γραμμές μπάσου, χαμηλό θεμέλιο. Μακριά κύματα που συχνά τα νιώθεις στο στήθος πριν τα ακούσεις συνειδητά.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Μεσαία και ζεστασιά (250 Hz – 2 kHz)</strong>
          <span>Φωνή, σώμα του πιάνου, συγχορδίες κιθάρας. Εδώ χτίζεται η πληρότητα. Με υπερβολή ακούγεται σαν μέσα από κουτί.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Παρουσία και δάγκωμα (2 – 6 kHz)</strong>
          <span>Σύμφωνα («τ», «κ»), κλικ της πένας, σκάσιμο του snare. Εδώ το ανθρώπινο αυτί είναι ιδιαίτερα ευαίσθητο.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Αέρας και λάμψη (6 – 20 kHz)</strong>
          <span>Θρόισμα των πιατινιών, ανάσα της φωνής, λεπτή λάμψη ως το πάνω όριο της ανθρώπινης ακοής.</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Διαδραστικό εργαστήριο κυμάτων</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Παύση κύματος</button>
      </div>
      <h4>Δες ζωντανά πώς ενώνονται δύο κύματα</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        Οι διακεκομμένες γραμμές δείχνουν <strong>1 πλήρη κύκλο της θεμελίου (πράσινο)</strong>. Από κάτω είναι η <strong>2η νότα (πορτοκαλί)</strong> και το ίχνος 3 στο κάτω μέρος σχεδιάζει ζωντανά το <strong>κοινό τους κύμα</strong>, όπως φτάνει στο τύμπανο του αυτιού σου.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_EL["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Οκτάβα (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">Πέμπτη (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">Τετάρτη (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">Μεγ. τρίτη (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">Μικρή τρίτη (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">Μεγ. έκτη (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Τρίτονο (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">Μικρή δευτέρα (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Η κλίμακα της φύσης</span>
        <span class="k-ratio-chip">1× ως 12× η θεμέλιος</span>
      </div>
      <h4>Στάσιμα κύματα και η σειρά των αρμονικών (1ος–12ος)</h4>
      <p>
        Κράτα μια χορδή κιθάρας και από τις δύο άκρες και χτύπα τη: οι άκρες μένουν ακίνητες, γι’ αυτό η χορδή πάλλεται ολόκληρη, αλλά ΚΑΙ σε δύο μισά (2× πιο γρήγορα), σε τρίτα (3× πιο γρήγορα), σε τέταρτα (4×)… Μία μόνο νότα κρύβει λοιπόν μέσα της ολόκληρη σειρά από αρμονικούς!
      </p>
      <p>
        Πάτησε τα πλακίδια από κάτω! Πρόσεξε τις μοβ νότες <strong>7</strong> και <strong>11</strong> (το γνωστό «Alphorn-Fa»): βρίσκονται ακριβώς <em>ανάμεσα</em> στα πλήκτρα του πιάνου, ακατέργαστοι φυσικοί αρμονικοί.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_EL.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">Αρμονικός #${ot.num}</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Γιατί η μείζονα ακούγεται τόσο γειωμένη:</strong> Οι αρμονικοί <strong>4 : 5 : 6</strong> σχηματίζουν από μόνοι τους μια φωτεινή μείζονα συγχορδία ήδη χαμηλά στη σειρά. Μια καθαρή ελάσσονα κρύβεται πολύ πιο ψηλά, στο <strong>10 : 12 : 15</strong>!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_EL.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Όλη η σειρά (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Πυρήνας μείζονας (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Πυρήνας ελάσσονας (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Διακροτήματα</span>
        <span class="k-ratio-chip">Διαφορά σε Hz = παλμοί/δευτ.</span>
      </div>
      <h4>Κύματα που τρεμοπαίζουν: κούρδισμα χορδών με το αυτί</h4>
      <p>
        Παίξε δύο χορδές κουρδισμένες σχεδόν ίδια: οι κορυφές των κυμάτων για λίγο συμπίπτουν (διπλάσιο πλάτος, άρα πιο δυνατά) και μετά συγκρούονται ανάποδα (πιο σιγά). Αυτός ο αργός παλμός «ουά-ουά-ουά» λέγεται <strong>διακρότημα</strong>. Οι παλμοί που ακούς σε κάθε δευτερόλεπτο είναι ακριβώς η <strong>διαφορά σε Hz</strong> ανάμεσα στις νότες. Μόλις κουρδίσουν, το τρεμόπαιγμα εξαφανίζεται!
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · ακίνητο)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2 παλμοί/δευτ.)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · γρήγορο τρέμουλο)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · τραχιά τριβή)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Κούρδισμα και ο συμβιβασμός του πιάνου</span>
        <span class="k-ratio-chip">Διαφορά +23,5 σεντς</span>
      </div>
      <h4>Γιατί κανένα πιάνο στον κόσμο δεν είναι «απόλυτα καθαρό»</h4>
      <p>
        Ένα παράξενο παιχνίδι των μαθηματικών: αν στοιβάξεις 12 φυσικές πέμπτες (3:2), ξεπερνάς τις 7 οκτάβες κατά περίπου <strong>23,5 σεντς</strong>! Αν κουρδίσεις ένα πιάνο απόλυτα καθαρά για τη Ντο μείζονα, μακρινές τονικότητες όπως η Φα♯ μείζονα ακούγονται οδυνηρά ξεκούρδιστες.
      </p>
      <p>
        Η έξυπνη λύση πίσω από τη σημερινή μουσική είναι το <strong>συγκερασμένο κούρδισμα</strong>: η οκτάβα χωρίζεται σε 12 απολύτως ίσα μικρά βήματα. Έτσι κάθε τραγούδι λειτουργεί σε κάθε τονικότητα, αν και η μεγάλη τρίτη του πιάνου (ντο–μι) είναι <strong>14 σεντς πιο ψηλή</strong> από τη φυσική. Σύγκρινε το θεωρητικό φυσικό κούρδισμα με αληθινά δείγματα πιάνου από το στούντιο:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Φυσικό κούρδισμα (5:4)</h5>
          <p>Κανένα διακρότημα. Οι νότες λιώνουν η μία μέσα στην άλλη, αλλά δεν λειτουργεί καθαρά σε όλες τις τονικότητες:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ Φυσική τρίτη (5:4 · ακίνητη)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Φυσική τρίφωνη Ντο μείζονα</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Πιάνο / συγκερασμένο (+14 ct)</h5>
          <p>Αληθινά δείγματα πιάνου: απαλό τρεμόπαιγμα, παίζεται καθαρά και στις 12 τονικότητες:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ Τρίτη στο πιάνο (δείγμα Ντο4 + Μι4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ Ντο μείζονα στο πιάνο (δείγμα)</button>
        </div>
      </div>
    </article>
  `;
},
  fi: function renderPhysicsReferenceHTML_FI() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Miten ääni ja sävelet syntyvät</span>
        <span class="k-ratio-chip">noin 343 m/s</span>
      </div>
      <h4>Värähtelevästä ilmasta siniaalloksi</h4>
      <p>
        Kun näppäät kitaran kieltä tai hyräilet, jokin liikkuu nopeasti edestakaisin. Pienet värähdykset tönivät ilman hiukkasia – ja paineaalto kulkee huoneen läpi noin <strong>343 metriä sekunnissa</strong>. Kun aalto osuu korvaasi, tärykalvo värähtelee täsmälleen samassa rytmissä ja aivosi tekevät siitä musiikkia.
      </p>
      <p>
        Kuvittele keinu, joka liikkuu pehmeästi edestakaisin nykimättä: kun piirrät tämän tasaisen liikkeen ajan mukaan, saat <strong>siniaallon</strong> (<em>sinikäyrän</em>). Se on luonnon puhtain rakennuspalikka – vain <strong>yksi ainoa taajuus</strong> ilman mitään lisää. Oikeat soittimet värähtelevät monimutkaisemmin, koska niissä yhdistyy monta aaltoa yhtä aikaa.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Puhdas siniaalto (1 taajuus)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Tasainen S-käyrä ilman kulmia – kuulostaa puhtaalta ja neutraalilta, kuin äänirauta tai hiljainen vihellys.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Todellinen sävel (perusääni + yläsävelet)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Monta siniaaltoa päällekkäin. Juuri huiput ja laaksot antavat jokaiselle soittimelle sen oman äänen.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Hertsi (Hz) = nopeus</strong>
          <span><code>65 Hz</code> (matala <code>C2</code>) värähtelee 65 kertaa sekunnissa – ilmassa <strong>5,24 metrin</strong> aalto! <code>440 Hz</code> (<code>A4</code>) on enää vain <strong>78 cm</strong>.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Oktaavi = kaksinkertainen nopeus</strong>
          <span>Korvasi seuraa suhteita eikä hertsejä: hyppy <code>220 → 440 Hz</code> (+220 Hz) ja hyppy <code>440 → 880 Hz</code> (+440 Hz) tuntuvat täsmälleen yhtä suurilta – 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Amplitudi = voimakkuus</strong>
          <span>Se, kuinka voimakkaasti aalto heilahtelee (desibelit, dB), määrää äänen voimakkuuden mutta ei muuta sävelkorkeutta lainkaan.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Aallon muoto = sointiväri</strong>
          <span>Pyöreä aalto = pehmeä ja huilumainen. Sahalaitainen aalto = terävä ja kirkas kuin trumpetti tai säröllä soiva kitara.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>Kuuntele – oktaavihyppyjä ja aaltomuotoja sävelellä C4 (261,6 Hz):</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Puhdas siniaalto</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Kolmioaalto (pehmeämpi)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Sahalaita-aalto (terävä)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Taajuusspektri</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>Soinnin sormenjälki: mitä sävelen sisällä oikeastaan on?</h4>
      <p>
        Kun piano ja kitara soittavat täsmälleen saman <code>C4</code>:n, erotat ne silmänräpäyksessä – vaikka sävelkorkeus on sama! Salaisuus on niiden <strong>taajuusspektri</strong>: jokainen todellinen sävel on joukko siniaaltoja, jotka soivat yhtä aikaa.
      </p>
      <p>
        Ajattele spektriä (kuin musiikkisovelluksen taajuuspylväitä) äänen röntgenkuvana: vasemmassa reunassa on perusääni (<code>1×</code>), ja siitä oikealle ovat sen nopeammat yläsävelet (<code>2×</code>–<code>10×</code>). Valitse alta sointi, niin näet ja kuulet sen reseptin:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Puhdas siniääni:</strong> Vain yksi yksinäinen pylväs kohdassa 1× – ei yhtään yläsäveltä. Kuulostaa erittäin puhtaalta, melkein steriililtä, ilman korkeampien taajuuksien väriä.">▶ Siniaalto (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Piano (sample):</strong> Vahva perusääni ja pyöreitä matalia yläsäveliä, jotka vaimenevat ylöspäin tasaisesti – siitä tulee pianon täysi, lämmin runko.">▶ Pianosample (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Kitara (sample):</strong> Näppäillyissä kielissä on selvästi enemmän energiaa keski- ja yläpylväissä – siellä asuvat kirkas napsahdus ja näppäyksen aluke.">▶ Kitarasample (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Jouset (sample):</strong> Jousi pitää myös korkeat yläsävelet (6×–10×) jatkuvasti liikkeessä – siitä syntyy silkkinen hohto, joka kuuluu vaivatta läpi miksin.">▶ Jousisample (C4)</button>
        </div>

        <div class="freq-spec-bars">
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill" data-spec-bar style="height:100%"></div></div><span class="freq-spec-label">1×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">2×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">3×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">4×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">5×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">6×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">7×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">8×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">9×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">10×</span></div>
        </div>

        <div id="freqSpecCaption" class="freq-spec-caption">
          <strong>Puhdas siniääni:</strong> Vain yksi yksinäinen pylväs kohdassa 1× – ei yhtään yläsäveltä. Kuulostaa erittäin puhtaalta, melkein steriililtä, ilman korkeampien taajuuksien väriä.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Alabasso ja basso (20 – 250 Hz)</strong>
          <span>Basarit, bassolinjat, matala perusta. Pitkiä aaltoja, jotka tunnet usein rinnassasi ennen kuin ehdit eritellä niitä.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Keskialue ja lämpö (250 Hz – 2 kHz)</strong>
          <span>Laulu, pianon runko, kitarasoinnut. Tämä alue tuo täyteläisyyttä – liika kuulostaa laatikkomaiselta.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Preesens ja terä (2 – 6 kHz)</strong>
          <span>Konsonantit (”T”, ”K”), plektran naksahdukset, virvelin napsahdus. Ihmiskorva on juuri tässä erityisen herkkä.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Ilma ja hohto (6 – 20 kHz)</strong>
          <span>Symbaalien sihinä, laulun hengitys, hieno yläkimallus ihmisen kuulon ylärajaan asti.</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Vuorovaikutteinen aaltolaboratorio</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Pysäytä aalto</button>
      </div>
      <h4>Katso, miten kaksi aaltoa yhdistyy</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        Katkoviivat merkitsevät <strong>perussävelen (vihreä) yhtä kokonaista jaksoa</strong>. Sen alla on <strong>2. sävel (oranssi)</strong> – ja alimpana 3. raita piirtää niiden <strong>yhteisen aallon</strong> juuri sellaisena kuin se osuu tärykalvoosi.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_FI["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Oktaavi (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">Kvintti (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">Kvartti (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">S. terssi (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">P. terssi (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">S. seksti (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Tritonus (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">P. sekunti (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. Luonnon oma asteikko</span>
        <span class="k-ratio-chip">1×–12× perusääni</span>
      </div>
      <h4>Seisovat aallot ja yläsävelsarja (1.–12. osasävel)</h4>
      <p>
        Kun kitaran kieli on kiinni molemmista päistä ja näppäät sitä, päiden on pysyttävä paikallaan. Siksi kieli värähtelee yhtenä kokonaisena kaarena JA jakautuu samalla puolikkaisiin (2× nopeammin), kolmasosiin (3× nopeammin), neljäsosiin (4×)… Yksi ainoa sävel kätkee siis sisäänsä kokonaiset yläsävelten tikapuut!
      </p>
      <p>
        Napauta alla olevia ruutuja! Huomaa violetilla korostetut sävelet <strong>7</strong> ja <strong>11</strong> (kuuluisa ”alppitorven fa”): ne osuvat <em>pianon koskettimien väliin</em> – raakoja luonnonsäveliä.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_FI.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">Osasävel nro ${ot.num}</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Miksi duuri tuntuu niin tukevalta:</strong> Osasävelet <strong>4 : 5 : 6</strong> muodostavat itsestään kirkkaan duurisoinnun jo sarjan alkupäässä. Puhdas mollisointu on piilossa paljon korkeammalla, kohdassa <strong>10 : 12 : 15</strong>!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_FI.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Koko sarja (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Duurin ydin (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Mollin ydin (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Akustinen huojunta</span>
        <span class="k-ratio-chip">Ero hertseinä = sykäystä sekunnissa</span>
      </div>
      <h4>Huojuvat aallot: kielten viritys korvakuulolta</h4>
      <p>
        Soita kaksi lähes samaan korkeuteen viritettyä kieltä, niin aaltojen huiput osuvat hetkeksi päällekkäin (kaksinkertainen amplitudi, siis voimakkaammin) ja kumoavat sitten toisensa (hetken hiljempaa). Tätä hidasta ”vau-vau-vau”-sykintää kutsutaan <strong>huojunnaksi</strong>. Sykäysten määrä sekunnissa on täsmälleen sävelten <strong>ero hertseinä</strong> – kun kielet ovat vireessä, huojunta katoaa!
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · täysin tasainen)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2 sykäystä/s)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · nopea väreily)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · karhea kitka)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Viritysjärjestelmät ja pianon kompromissi</span>
        <span class="k-ratio-chip">+23,5 sentin ero</span>
      </div>
      <h4>Miksi mikään piano maailmassa ei ole ”täysin puhdas”</h4>
      <p>
        Matematiikan omituisuus: kun pinoat 12 laskennallisesti puhdasta kvinttiä (3:2), menet noin <strong>23,5 senttiä</strong> yli 7 puhtaan oktaavin! Jos piano viritetään täysin puhtaaksi C-duurissa, kaukaiset sävellajit kuten Fis-duuri kuulostavat pahasti epävireisiltä.
      </p>
      <p>
        Nykymusiikin nerokas ratkaisu on <strong>tasavireinen viritys</strong>: oktaavi jaetaan 12 täysin yhtä suureen askeleeseen. Jokainen kappale toimii nyt missä sävellajissa tahansa – mutta pianon suuri terssi (C–E) on <strong>14 senttiä suurempi</strong> kuin luonnonpuhdas. Vertaa laskennallista puhdasta viritystä todellisiin studiopianon sampleihin:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Puhdas viritys (5:4)</h5>
          <p>Ei lainkaan huojuntaa – sulautuu pehmeästi yhteen, mutta ei toimi puhtaasti kaikissa sävellajeissa:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ Luonnonpuhdas terssi (5:4 · tasainen)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Puhdas C-duurikolmisointu</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Piano / tasavireinen (+14 ct)</h5>
          <p>Todellisia studiopianon sampleja: kevyttä väreilyä – soi hyvin kaikissa 12 sävellajissa:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ Pianon terssi (sample C4 + E4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ Pianon C-duuri (sample)</button>
        </div>
      </div>
    </article>
  `;
},
  pt: function renderPhysicsReferenceHTML_PT() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Como nascem o som &amp; as notas</span>
        <span class="k-ratio-chip">cerca de 343 m/s</span>
      </div>
      <h4>Do ar que vibra à curva senoidal</h4>
      <p>
        Puxe uma corda de violão ou murmure uma nota, e algo começa a ir e voltar bem rápido. Essas pequenas vibrações empurram as moléculas de ar ao lado, e uma onda de pressão atravessa a sala a cerca de <strong>343 metros por segundo</strong>. Quando ela chega ao ouvido, seu tímpano vibra exatamente no mesmo ritmo, e o cérebro transforma isso em música.
      </p>
      <p>
        Imagine um balanço indo e voltando suavemente, sem nenhum tranco: se você desenhar esse movimento ao longo do tempo, surge uma <strong>onda senoidal</strong> (<em>senoide</em>). É o tijolo mais puro da natureza: <strong>uma única frequência</strong>, sem nada a mais. Instrumentos de verdade vibram em formas mais irregulares, porque misturam muitas ondas ao mesmo tempo.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Senoide pura (1 frequência)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Curva suave, sem cantos. Soa limpa e neutra, como um diapasão ou um assobio suave.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Som real (fundamental + harmônicos)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Várias senoides se somam. Os picos e vales dão a cada instrumento a sua voz inconfundível.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Hertz (Hz) = velocidade</strong>
          <span><code>65 Hz</code> (o <code>C2</code> grave) vibra 65 vezes por segundo: uma onda de <strong>5,24 metros</strong> no ar! <code>440 Hz</code> (<code>A4</code>) mede só <strong>78 cm</strong>.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Oitava = o dobro da velocidade</strong>
          <span>O ouvido percebe proporções, não hertz: de <code>220 → 440 Hz</code> (+220 Hz) e de <code>440 → 880 Hz</code> (+440 Hz) soa exatamente como o mesmo passo, 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Amplitude = volume</strong>
          <span>A força com que a onda vai e volta (decibéis, dB) define o volume, sem mudar a altura.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Forma da onda = timbre</strong>
          <span>Onda redonda = suave, como uma flauta. Onda pontuda = áspera e brilhante, como um trompete ou uma guitarra distorcida.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>Ouça: saltos de oitava &amp; formas de onda em C4 (261,6 Hz):</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Senoide pura</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Triangular (mais suave)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Dente de serra (áspera)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. O espectro de frequências</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>Impressão digital do som: o que há dentro de uma nota?</h4>
      <p>
        Se um piano e um violão tocam exatamente o mesmo <code>C4</code>, você os distingue em uma fração de segundo, embora a altura seja idêntica! O segredo é o <strong>espectro de frequências</strong>: cada som real é uma equipe inteira de senoides soando ao mesmo tempo.
      </p>
      <p>
        Pense no espectro (como o visualizador de EQ do seu app de música) como um raio X do som: bem à esquerda está a frequência fundamental (<code>1×</code>), e para a direita vêm os harmônicos mais rápidos (<code>2×</code> a <code>10×</code>). Escolha um som abaixo para ver e ouvir a receita:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Som senoidal puro:</strong> só uma barra solitária em 1×, sem nenhum outro harmônico. Soa limpíssimo, quase estéril, sem frequências mais altas para colorir o som.">▶ Senoide (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Piano (sample):</strong> fundamental forte, com harmônicos graves e redondos que diminuem suavemente para o agudo. Daí vem o corpo cheio e quente do piano.">▶ Sample de piano (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Violão (sample):</strong> cordas dedilhadas têm bem mais energia nas barras do meio e do agudo. É ali que moram o estalo claro e o ataque.">▶ Sample de violão (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Cordas (sample):</strong> o arco alimenta sem parar até os harmônicos agudos (6×–10×). O brilho sedoso atravessa a mix sem esforço.">▶ Sample de cordas (C4)</button>
        </div>

        <div class="freq-spec-bars">
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill" data-spec-bar style="height:100%"></div></div><span class="freq-spec-label">1×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">2×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">3×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">4×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">5×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">6×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">7×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">8×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">9×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">10×</span></div>
        </div>

        <div id="freqSpecCaption" class="freq-spec-caption">
          <strong>Som senoidal puro:</strong> só uma barra solitária em 1×, sem nenhum outro harmônico. Soa limpíssimo, quase estéril, sem frequências mais altas para colorir o som.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Subgrave &amp; grave (20 – 250 Hz)</strong>
          <span>Bumbo, linhas de baixo, fundação grave. Ondas longas que você muitas vezes sente no peito antes de analisar.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Médios &amp; calor (250 Hz – 2 kHz)</strong>
          <span>Vozes, corpo do piano, acordes de violão. Esta zona dá plenitude; em excesso, o som fica “de caixa”.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Presença &amp; mordida (2 – 6 kHz)</strong>
          <span>Consoantes (“T”, “K”), cliques de palheta, estalo da caixa. O ouvido humano é especialmente sensível bem aqui.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Ar &amp; brilho (6 – 20 kHz)</strong>
          <span>Chiado dos pratos, respiração na voz, brilho fino até o limite da audição humana.</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Laboratório de ondas interativo</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Pausar a onda</button>
      </div>
      <h4>Veja ao vivo duas ondas se somarem</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        As linhas tracejadas marcam <strong>1 ciclo completo da nota de base (verde)</strong>. Abaixo está a <strong>2ª nota (laranja)</strong>, e a pista 3, embaixo, desenha em tempo real a <strong>soma das ondas</strong>, como ela chega ao seu tímpano.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_PT["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Oitava (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">5ª (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">4ª (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">3ª maior (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">3ª menor (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">6ª maior (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Trítono (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">2ª menor (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. A escala embutida na natureza</span>
        <span class="k-ratio-chip">1× a 12× a fundamental</span>
      </div>
      <h4>Ondas estacionárias &amp; a série harmônica (1º–12º)</h4>
      <p>
        Prenda uma corda de violão nas duas pontas e toque: as pontas ficam paradas, então a corda vibra naturalmente inteira E também em metades (2× mais rápido), terços (3×), quartos (4×)… Ou seja, uma única nota esconde uma escada inteira de harmônicos!
      </p>
      <p>
        Toque nos quadros abaixo! Repare nas notas <strong>7</strong> e <strong>11</strong>, em roxo (a 11ª é o famoso “Fá alpino”): elas caem bem <em>entre as teclas</em> do piano, como harmônicos naturais crus.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_PT.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">Harmônico nº ${ot.num}</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Por que o maior soa tão firme:</strong> os harmônicos <strong>4 : 5 : 6</strong> formam sozinhos um acorde maior claro, logo no começo da série. Um acorde menor puro só aparece muito mais acima, em <strong>10 : 12 : 15</strong>!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_PT.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Série completa (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Núcleo maior (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Núcleo menor (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Batimentos acústicos</span>
        <span class="k-ratio-chip">Diferença em Hz = pulsos/s</span>
      </div>
      <h4>Ondas que ondulam: afinar cordas de ouvido</h4>
      <p>
        Toque duas cordas quase na mesma afinação: os picos das ondas ora coincidem (som mais forte), ora se cancelam (por um instante, mais fraco). Esse lento “uá-uá-uá” se chama <strong>batimento</strong>. O número de pulsos por segundo é exatamente a <strong>diferença em Hz</strong> entre as notas. Quando elas se encontram afinadas, a ondulação some!
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · bem firme)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2 pulsos/s)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · tremor rápido)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · atrito áspero)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Afinação &amp; o compromisso do piano</span>
        <span class="k-ratio-chip">sobra de +23,5 cents</span>
      </div>
      <h4>Por que nenhum piano do mundo é “totalmente puro”</h4>
      <p>
        Uma curiosidade da matemática: empilhe 12 quintas puras (3:2), e você passa de 7 oitavas puras em cerca de <strong>23,5 cents</strong>! Afine um piano estritamente puro para Dó maior, e tonalidades distantes, como Fá♯ maior, soam dolorosamente desafinadas.
      </p>
      <p>
        A solução engenhosa da música moderna é o <strong>temperamento igual</strong>: a oitava é dividida em 12 passos exatamente iguais. Agora toda música funciona em qualquer tonalidade, mas a 3ª maior do piano (Dó–Mi) fica <strong>14 cents mais alta</strong> que a pura. Compare a afinação pura teórica com samples reais de piano de estúdio:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Afinação pura (5:4)</h5>
          <p>Sem batimentos: as notas se fundem suavemente, mas isso não funciona limpo em todas as tonalidades:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ 3ª pura (5:4 · firme)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Tríade pura de Dó maior</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Piano / temperamento igual (+14 ct)</h5>
          <p>Samples reais de piano de estúdio: ondulação suave, mas tocável nas 12 tonalidades:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ 3ª do piano (sample C4 + E4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ Dó maior no piano (sample)</button>
        </div>
      </div>
    </article>
  `;
},
  ja: function renderPhysicsReferenceHTML_JA() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. 音が生まれる仕組み</span>
        <span class="k-ratio-chip">約343 m/s</span>
      </div>
      <h4>震える空気からサイン波へ</h4>
      <p>
        ギターの弦をはじいたり、ハミングを始めたりすると、何かがすばやく行ったり来たりします。その小さな振動が近くの空気の分子を押し、圧力の波が<strong>1秒に約343 m</strong>の速さで部屋に広がります。波が耳に届くと、鼓膜がまったく同じリズムで震え、脳がそれを音楽に変えます。
      </p>
      <p>
        公園のブランコが、なめらかに揺れるところを思い浮かべてください。そのやさしい動きを時間に沿って描くと、<strong>サイン波</strong>（<em>正弦波</em>）になります。自然界でいちばん純粋な部品で、<strong>1つの周波数だけ</strong>でできています。でも本物の楽器は、たくさんの波が同時に混ざるので、もっと複雑な形に揺れます。
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>純粋なサイン波（1つの周波数）</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>角のない、なめらかなS字の曲線。音叉ややわらかい口笛のように、澄んで素直に聞こえます。</span>
        </div>
        <div class="wave-compare-card">
          <strong>本物の音（基音＋倍音）</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>いくつものサイン波が重なります。その山と谷が、楽器それぞれの声を作ります。</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>ヘルツ（Hz）＝速さ</strong>
          <span><code>65 Hz</code>（低い<code>C2</code>）は、1秒に65回震えます。実際の空気の波の長さは<strong>5.24 m</strong>です！ <code>440 Hz</code>（<code>A4</code>）では、わずか<strong>78 cm</strong>になります。</span>
        </div>
        <div class="physics-fact-chip">
          <strong>オクターブ＝2倍の速さ</strong>
          <span>耳が感じるのは、Hzの差ではなく比率です。<code>220 → 440 Hz</code>（+220 Hz）と<code>440 → 880 Hz</code>（+440 Hz）は、まったく同じ幅に聞こえます。どちらも2:1です！</span>
        </div>
        <div class="physics-fact-chip">
          <strong>振幅＝音量</strong>
          <span>波がどれだけ強く振れるか（デシベル、dB）で、音の大きさが決まります。音の高さは変わりません。</span>
        </div>
        <div class="physics-fact-chip">
          <strong>波の形＝音色</strong>
          <span>なめらかな波は、フルートのようにやわらかい音。ぎざぎざの波は、トランペットや歪んだギターのように鋭く明るい音です。</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>聴いてみる – オクターブの跳躍と、C4（261.6 Hz）の波の形：</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ 純粋なサイン波</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ 三角波（やわらかめ）</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ ノコギリ波（鋭い）</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. 周波数スペクトル</span>
        <span class="k-ratio-chip">20 Hz〜20 kHz</span>
      </div>
      <h4>音の指紋：1つの音の中には何がある？</h4>
      <p>
        ピアノとギターが、まったく同じ<code>C4</code>を弾いても、一瞬で聴き分けられます。中心の高さは同じなのに！ 秘密は<strong>周波数スペクトル</strong>にあります。本物の音は、同時に鳴るたくさんのサイン波のチームなのです。
      </p>
      <p>
        スペクトル（音楽アプリのイコライザーの表示のようなもの）は、音のレントゲン写真です。いちばん左が基音（<code>1×</code>）、右へ向かって、より速い倍音（<code>2×</code>〜<code>10×</code>）が並びます。下の音を選んで、その成分を見て、聴いてみましょう。
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>純粋なサイン波：</strong> 1×のところに、棒が1本だけ。倍音はありません。色を付ける高い成分がないので、とても澄んで、少しそっけなく聞こえます。">▶ サイン波（C4）</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>ピアノ（サンプル）：</strong> しっかりした基音を、丸い低めの倍音が支え、高くなるほどゆるやかに減ります。これがピアノの豊かで温かい響きです。">▶ ピアノのサンプル（C4）</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>ギター（サンプル）：</strong> はじいた弦は、真ん中や上の棒にずっと多くのエネルギーをもっています。明るさと、はじいた瞬間の鋭さがここにあります。">▶ ギターのサンプル（C4）</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>ストリングス（サンプル）：</strong> 弓は、高い倍音（6×〜10×）にもエネルギーを送り続けます。ミックスの中でもよく通る、絹のような輝きが生まれます。">▶ ストリングスのサンプル（C4）</button>
        </div>

        <div class="freq-spec-bars">
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill" data-spec-bar style="height:100%"></div></div><span class="freq-spec-label">1×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">2×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">3×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">4×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">5×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">6×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">7×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">8×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">9×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">10×</span></div>
        </div>

        <div id="freqSpecCaption" class="freq-spec-caption">
          <strong>純粋なサイン波：</strong>1×のところに、棒が1本だけ。倍音はありません。色を付ける高い成分がないので、とても澄んで、少しそっけなく聞こえます。
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>低音（20〜250 Hz）</strong>
          <span>キックドラム、ベースライン、低い土台。頭で考えるより先に、胸で感じることも多い長い波です。</span>
        </div>
        <div class="physics-fact-chip">
          <strong>中音と温かさ（250 Hz〜2 kHz）</strong>
          <span>歌、ピアノの響き、ギターのコード。音の厚みを作りますが、多すぎると箱の中のような音になります。</span>
        </div>
        <div class="physics-fact-chip">
          <strong>輪郭と鋭さ（2〜6 kHz）</strong>
          <span>子音（「タ」「カ」）、ピックの音、スネアの歯切れ。人の耳がとくに敏感なところです。</span>
        </div>
        <div class="physics-fact-chip">
          <strong>空気感ときらめき（6〜20 kHz）</strong>
          <span>シンバルの響き、歌の息、人の聴力の上限まで続く細かなきらめき。</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. 波の実験室</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ 波を止める</button>
      </div>
      <h4>2つの波が重なるところを見る</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        点線は、<strong>根音（緑）の1周期</strong>を示します。その下が<strong>2つ目の音（オレンジ）</strong>、いちばん下が、鼓膜に届く<strong>重なった波</strong>です。
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_JA["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">オクターブ（2:1）</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">5度（3:2）</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">4度（4:3）</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">長3度（5:4）</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">短3度（6:5）</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">長6度（5:3）</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">トライトーン（45:32）</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">短2度（16:15）</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. 自然の中の音階</span>
        <span class="k-ratio-chip">基音の1倍〜12倍</span>
      </div>
      <h4>定常波と倍音列（第1〜第12倍音）</h4>
      <p>
        ギターの弦の両端を固定してはじくと、端は動けません。そこで弦は、全体が1つの弓形で揺れると同時に、2つに分かれて（2倍の速さ）、3つに分かれて（3倍の速さ）、4つに分かれて（4倍）…と揺れます。つまり、たった1つの音の中に、倍音のはしごが丸ごと隠れているのです！
      </p>
      <p>
        下のタイルをタップしてみましょう！ 紫で示した<strong>7</strong>と<strong>11</strong>（「アルプホルンのファ」）に注目してください。ピアノの鍵盤の<em>ちょうど間</em>にある、自然のままの倍音です。
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_JA.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">第${ot.num}倍音</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>長三和音が安定して聞こえるわけ：</strong>倍音<strong>4 : 5 : 6</strong>は、低いほうで自然に明るい長三和音を作ります。純正な短三和音は、ずっと上の<strong>10 : 12 : 15</strong>に隠れています！</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_JA.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ 倍音列全体（1〜12）</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ 長三和音の核（4:5:6）</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ 短三和音の核（10:12:15）</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. うなり</span>
        <span class="k-ratio-chip">Hzの差＝1秒の回数</span>
      </div>
      <h4>揺れる波：耳で弦を合わせる</h4>
      <p>
        ほとんど同じ高さの2本の弦を鳴らすと、波の山が重なって（振幅が2倍になり、大きく聞こえる）、そのあと逆さまにぶつかります（一瞬小さくなる）。このゆっくりした「ワウ、ワウ、ワウ」という揺れが<strong>うなり</strong>です。1秒に聞こえる回数は、2つの音の<strong>Hzの差</strong>とぴったり同じ。高さが合うと、うなりは消えます！
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz（440+440 · 揺れなし）</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz（440+442 · 1秒に2回）</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz（440+446 · 速い震え）</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz（440+466 · ざらざらした摩擦）</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. 調律とピアノの折り合い</span>
        <span class="k-ratio-chip">+23.5セントの差</span>
      </div>
      <h4>「完全に純正な」ピアノが、世界に1台もないわけ</h4>
      <p>
        数学の不思議です。数学的に純正な5度（3:2）を12回重ねると、純正な7オクターブを約<strong>23.5セント</strong>超えてしまいます！ ピアノをハ長調に合わせて純正に調律すると、嬰ヘ長調のような遠い調は、ひどく外れて聞こえます。
      </p>
      <p>
        今の音楽を支える賢い解決策が、<strong>平均律</strong>です。オクターブを、まったく同じ広さの12の小さな歩みに分けます。どの曲もどの調でも弾けますが、ピアノの長3度（C–E）は、純正な3度より<strong>14セント高く</strong>なります。理論上の純正律と、本物のピアノのサンプルを聴き比べましょう。
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>純正律（5:4）</h5>
          <p>うなりがなく、なめらかに溶け合います。ただし、すべての調ではきれいに合いません。</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ 純正な3度（5:4 · 揺れなし）</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ 純正なハ長調の三和音</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>ピアノ／平均律（+14セント）</h5>
          <p>本物のピアノのサンプル。わずかに揺らぎますが、12の調すべてできれいに弾けます。</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ ピアノの3度（サンプルC4＋E4）</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ ピアノのハ長調（サンプル）</button>
        </div>
      </div>
    </article>
  `;
},
  ko: function renderPhysicsReferenceHTML_KO() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. 소리가 생기는 원리</span>
        <span class="k-ratio-chip">약 343 m/s</span>
      </div>
      <h4>떨리는 공기에서 사인파까지</h4>
      <p>
        기타 줄을 뜯거나 흥얼거리기 시작하면 무언가가 재빨리 오가요. 그 작은 진동이 가까운 공기 분자를 밀어서, 압력의 물결이 <strong>1초에 약 343 m</strong>의 빠르기로 방 안에 퍼져요. 물결이 귀에 닿으면 고막이 똑같은 리듬으로 떨리고, 뇌가 그것을 음악으로 바꿔요.
      </p>
      <p>
        놀이터의 그네가 매끄럽게 흔들리는 모습을 떠올려 보세요. 그 부드러운 움직임을 시간을 따라 그리면 <strong>사인파</strong>(<em>정현파</em>)가 돼요. 자연에서 가장 순수한 부품이고 <strong>주파수 하나</strong>로만 되어 있어요. 하지만 진짜 악기는 많은 물결이 동시에 섞여서 더 복잡한 모양으로 떨려요.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>순수한 사인파 (주파수 하나)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>모난 곳 없이 매끄러운 S자 곡선이에요. 소리굽쇠나 부드러운 휘파람처럼 맑고 꾸밈없이 들려요.</span>
        </div>
        <div class="wave-compare-card">
          <strong>진짜 소리 (바탕음 + 배음)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>여러 사인파가 겹쳐요. 그 꼭대기와 골짜기가 악기마다의 목소리를 만들어요.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>헤르츠 (Hz) = 빠르기</strong>
          <span><code>65 Hz</code>(낮은 <code>C2</code>)는 1초에 65번 떨려요. 실제 공기 물결의 길이는 <strong>5.24 m</strong>예요! <code>440 Hz</code>(<code>A4</code>)에서는 겨우 <strong>78 cm</strong>가 돼요.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>옥타브 = 두 배의 빠르기</strong>
          <span>귀가 느끼는 것은 Hz의 차이가 아니라 비율이에요. <code>220 → 440 Hz</code>(+220 Hz)와 <code>440 → 880 Hz</code>(+440 Hz)는 똑같은 간격으로 들려요. 둘 다 2:1이에요!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>진폭 = 크기</strong>
          <span>물결이 얼마나 세게 흔들리는지(데시벨, dB)가 소리의 크기를 정해요. 음의 높이는 바뀌지 않아요.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>물결의 모양 = 음색</strong>
          <span>매끄러운 물결은 플루트처럼 부드러운 소리예요. 들쭉날쭉한 물결은 트럼펫이나 디스토션 기타처럼 날카롭고 밝은 소리예요.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>들어 보기 – 옥타브 도약과 C4 (261.6 Hz)의 물결 모양:</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ 순수한 사인파</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ 삼각파 (조금 부드럽게)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ 톱니파 (날카롭게)</button>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. 주파수 스펙트럼</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>소리의 지문: 한 음 안에는 무엇이 있을까요?</h4>
      <p>
        피아노와 기타가 똑같은 <code>C4</code>를 연주해도 단번에 구별할 수 있어요. 중심 높이는 같은데도요! 비밀은 <strong>주파수 스펙트럼</strong>에 있어요. 진짜 음은 동시에 울리는 많은 사인파의 팀이거든요.
      </p>
      <p>
        스펙트럼(음악 앱의 이퀄라이저 화면 같은 것)은 소리의 엑스레이 사진이에요. 맨 왼쪽이 바탕음(<code>1×</code>)이고, 오른쪽으로 갈수록 더 빠른 배음(<code>2×</code>–<code>10×</code>)이 이어져요. 아래에서 소리를 골라 그 성분을 보고 들어 보세요.
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>순수한 사인파:</strong> 1× 자리에 막대가 하나뿐이에요. 배음이 없어요. 색을 입히는 높은 성분이 없어서 아주 맑고 조금 밋밋하게 들려요.">▶ 사인파 (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>피아노 (샘플):</strong> 든든한 바탕음을 둥글고 낮은 배음이 받치고, 높아질수록 서서히 줄어요. 피아노의 풍성하고 따뜻한 울림이 여기서 나와요.">▶ 피아노 샘플 (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>기타 (샘플):</strong> 뜯은 줄은 가운데와 위쪽 막대에 훨씬 많은 에너지를 지녀요. 밝은 느낌과 뜯는 순간의 날카로움이 여기 있어요.">▶ 기타 샘플 (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>스트링 (샘플):</strong> 활은 높은 배음(6×–10×)에도 에너지를 계속 보내요. 믹스 속에서도 잘 들리는 비단 같은 반짝임이 생겨요.">▶ 스트링 샘플 (C4)</button>
        </div>

        <div class="freq-spec-bars">
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill" data-spec-bar style="height:100%"></div></div><span class="freq-spec-label">1×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">2×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">3×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">4×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">5×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">6×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">7×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">8×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">9×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">10×</span></div>
        </div>

        <div id="freqSpecCaption" class="freq-spec-caption">
          <strong>순수한 사인파:</strong> 1× 자리에 막대가 하나뿐이에요. 배음이 없어요. 색을 입히는 높은 성분이 없어서 아주 맑고 조금 밋밋하게 들려요.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>저음 (20–250 Hz)</strong>
          <span>킥 드럼, 베이스 라인, 낮은 바탕이에요. 머리로 생각하기 전에 가슴으로 먼저 느낄 때가 많은 긴 물결이에요.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>중음과 따뜻함 (250 Hz – 2 kHz)</strong>
          <span>노래, 피아노의 울림, 기타 코드예요. 소리의 두께를 만들지만 너무 많으면 상자 속 소리처럼 돼요.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>윤곽과 날카로움 (2–6 kHz)</strong>
          <span>자음(‘ㅌ’, ‘ㅋ’), 피크 소리, 스네어의 또렷함이에요. 사람의 귀가 특히 민감한 곳이에요.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>공기감과 반짝임 (6–20 kHz)</strong>
          <span>심벌의 울림, 노래의 숨소리, 사람이 들을 수 있는 한계까지 이어지는 섬세한 반짝임이에요.</span>
        </div>
      </div>
    </article>

    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. 물결 실험실</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ 물결 멈추기</button>
      </div>
      <h4>두 물결이 겹치는 모습 보기</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        점선은 <strong>근음 (초록)의 한 주기</strong>를 나타내요. 그 아래가 <strong>두 번째 음 (주황)</strong>, 맨 아래가 고막에 닿는 <strong>합쳐진 물결</strong>이에요.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_KO["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">옥타브 (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">5도 (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">4도 (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">장3도 (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">단3도 (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">장6도 (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">트라이톤 (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">단2도 (16:15)</button>
      </div>
    </div>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. 자연 속의 음계</span>
        <span class="k-ratio-chip">바탕음의 1배~12배</span>
      </div>
      <h4>정상파와 자연배음열 (제1~제12배음)</h4>
      <p>
        기타 줄의 양 끝을 고정하고 뜯으면 끝은 움직일 수 없어요. 그래서 줄은 전체가 활 모양 하나로 떨리면서 동시에 둘로 나뉘고(2배 빠르기), 셋으로 나뉘고(3배 빠르기), 넷으로 나뉘어(4배)… 떨려요. 곧 음 하나 안에 배음의 사다리가 통째로 숨어 있어요!
      </p>
      <p>
        아래 타일을 눌러 보세요! 보라색으로 표시한 <strong>7</strong>과 <strong>11</strong>(‘알프호른의 파’)을 살펴보세요. 피아노 건반의 <em>꼭 사이</em>에 있는, 자연 그대로의 배음이에요.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_KO.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">제${ot.num}배음</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>장3화음이 안정되게 들리는 까닭:</strong> 배음 <strong>4 : 5 : 6</strong>은 낮은 쪽에서 저절로 밝은 장3화음을 이뤄요. 순정한 단3화음은 훨씬 위의 <strong>10 : 12 : 15</strong>에 숨어 있어요!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_KO.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ 자연배음열 전체 (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ 장3화음의 핵심 (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ 단3화음의 핵심 (10:12:15)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. 맥놀이</span>
        <span class="k-ratio-chip">Hz의 차이 = 1초에 울리는 횟수</span>
      </div>
      <h4>일렁이는 물결: 귀로 줄 맞추기</h4>
      <p>
        높이가 거의 같은 줄 두 개를 울리면 물결의 꼭대기가 겹쳤다가(진폭이 두 배, 그래서 커짐) 거꾸로 부딪쳐요(잠깐 작아짐). 이렇게 천천히 ‘와우, 와우, 와우’ 하고 일렁이는 것이 <strong>맥놀이</strong>예요. 1초에 들리는 횟수는 두 음의 <strong>Hz 차이</strong>와 꼭 같아요. 높이가 맞으면 맥놀이가 사라져요!
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · 일렁임 없음)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 1초에 2번)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · 빠른 떨림)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · 거친 부딪침)</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. 조율과 피아노의 타협</span>
        <span class="k-ratio-chip">+23.5센트 차이</span>
      </div>
      <h4>‘완전히 순정한’ 피아노가 세상에 하나도 없는 까닭</h4>
      <p>
        수학의 신기한 점이에요. 순정한 5도(3:2)를 열두 번 쌓으면 순정한 일곱 옥타브를 약 <strong>23.5센트</strong> 넘어 버려요! 피아노를 다장조에 맞춰 순정하게 조율하면 올림바장조처럼 먼 조는 심하게 어긋나 들려요.
      </p>
      <p>
        오늘날의 음악을 받치는 슬기로운 해결책이 <strong>평균율</strong>이에요. 옥타브를 똑같은 크기의 작은 걸음 12개로 나눠요. 어떤 곡도 어떤 조로든 연주할 수 있지만, 피아노의 장3도(C–E)는 순정한 3도보다 <strong>14센트 높아져요</strong>. 이론의 순정률과 진짜 피아노 샘플을 견주어 들어 보세요.
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>순정률 (5:4)</h5>
          <p>맥놀이 없이 매끄럽게 섞여요. 하지만 모든 조에서 깨끗하게 맞지는 않아요.</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ 순정한 3도 (5:4 · 일렁임 없음)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ 순정한 다장조 3화음</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>피아노 / 평균율 (+14센트)</h5>
          <p>진짜 피아노 샘플이에요. 살짝 일렁이지만 12개 조 모두에서 깨끗하게 연주할 수 있어요.</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ 피아노의 3도 (샘플 C4 + E4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ 피아노의 다장조 3화음 (샘플)</button>
        </div>
      </div>
    </article>
  `;
},
  hu: function renderPhysicsReferenceHTML_HU() {
  return `
    <!-- 1. Wie Schall entsteht & was Sinuskurven sind -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Hogyan születik a hang</span>
        <span class="k-ratio-chip">kb. 343 m/s</span>
      </div>
      <h4>A levegő rezgésétől a szinuszgörbéig</h4>
      <p>
        Ha megpengetsz egy gitárhúrt vagy dúdolni kezdesz, valami nagyon gyorsan ide-oda rezeg. Ez a remegés apró levegőrészecskéket lök meg – és mint a hullám a vízen, nyomáshullám terjed szét nagyjából <strong>343 méter per másodperc</strong> sebességgel. Amikor eléri a füledet, a dobhártyád pontosan ugyanabban az ütemben rezeg, és az agyad zenét csinál belőle.
      </p>
      <p>
        Képzelj el egy hintát, amely teljesen egyenletesen, rántás nélkül leng előre-hátra: ha ezt a szelíd mozgást az időben felrajzolod, <strong>szinuszgörbe</strong> lesz belőle. Ez minden hang ősi építőköve, és pontosan <strong>egyetlen frekvenciája</strong> van, semmi ráadás. A valódi hangszerek sokkal „göcsörtösebben” rezegnek, mert egyszerre sok további hullámot kevernek.
      </p>

      <div class="wave-compare-visual">
        <div class="wave-compare-card">
          <strong>Tiszta szinuszgörbe (1 frekvencia)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 29.0 L9.5 25.0 L12.9 21.3 L16.4 17.8 L19.9 14.9 L23.3 12.5 L26.8 10.9 L30.3 10.1 L33.7 10.1 L37.2 10.9 L40.7 12.5 L44.1 14.9 L47.6 17.8 L51.1 21.3 L54.5 25.0 L58.0 29.0 L61.5 33.0 L64.9 36.7 L68.4 40.2 L71.9 43.1 L75.3 45.5 L78.8 47.1 L82.3 47.9 L85.7 47.9 L89.2 47.1 L92.7 45.5 L96.1 43.1 L99.6 40.2 L103.1 36.7 L106.5 33.0 L110.0 29.0 L113.5 25.0 L116.9 21.3 L120.4 17.8 L123.9 14.9 L127.3 12.5 L130.8 10.9 L134.3 10.1 L137.7 10.1 L141.2 10.9 L144.7 12.5 L148.1 14.9 L151.6 17.8 L155.1 21.3 L158.5 25.0 L162.0 29.0 L165.5 33.0 L168.9 36.7 L172.4 40.2 L175.9 43.1 L179.3 45.5 L182.8 47.1 L186.3 47.9 L189.7 47.9 L193.2 47.1 L196.7 45.5 L200.1 43.1 L203.6 40.2 L207.1 36.7 L210.5 33.0 L214.0 29.0" fill="none" stroke="var(--sage-strong)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Egészen kerek S-görbe csipkék nélkül – sima és semleges, mint egy hangvilla vagy egy halk fütty.</span>
        </div>
        <div class="wave-compare-card">
          <strong>Valódi hang (alaphang + felhangok)</strong>
          <svg class="wave-compare-svg" viewBox="0 0 220 58" aria-hidden="true">
            <line x1="6" y1="29" x2="214" y2="29" stroke="var(--border-soft)" stroke-width="1" stroke-dasharray="3 3" />
            <path d="M6.0 26.9 L9.5 17.6 L12.9 11.3 L16.4 9.3 L19.9 11.2 L23.3 15.4 L26.8 19.5 L30.3 22.3 L33.7 23.3 L37.2 23.3 L40.7 23.4 L44.1 23.9 L47.6 24.9 L51.1 25.9 L54.5 26.5 L58.0 26.9 L61.5 27.7 L64.9 29.3 L68.4 31.8 L71.9 34.5 L75.3 36.8 L78.8 38.1 L82.3 38.8 L85.7 39.9 L89.2 41.9 L92.7 44.7 L96.1 47.2 L99.6 47.4 L103.1 43.9 L106.5 36.5 L110.0 26.9 L113.5 17.6 L116.9 11.3 L120.4 9.3 L123.9 11.2 L127.3 15.4 L130.8 19.5 L134.3 22.3 L137.7 23.3 L141.2 23.3 L144.7 23.4 L148.1 23.9 L151.6 24.9 L155.1 25.9 L158.5 26.5 L162.0 26.9 L165.5 27.7 L168.9 29.3 L172.4 31.8 L175.9 34.5 L179.3 36.8 L182.8 38.1 L186.3 38.8 L189.7 39.9 L193.2 41.9 L196.7 44.7 L200.1 47.2 L203.6 47.4 L207.1 43.9 L210.5 36.5 L214.0 26.9" fill="none" stroke="var(--peach-strong)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>Sok szinuszgörbe rakódik egymásra. Ezek a csipkék és horpadások adják minden hangszer karakterét.</span>
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Hertz (Hz) = a rezgés tempója</strong>
          <span>A <code>65 Hz</code> (mély <code>C2</code>) másodpercenként 65-ször rezeg – valóban <strong>5,24 méter</strong> hosszú hullám a térben! A <code>440 Hz</code> (<code>A4</code>) már csak <strong>78 cm</strong>.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Oktáv = kétszeres tempó</strong>
          <span>A fülünk arányokban gondolkodik: a <code>220 → 440 Hz</code> (+220 Hz) és a <code>440 → 880 Hz</code> (+440 Hz) ugrás pontosan egyformának hangzik – mindkettő 2:1!</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Amplitúdó = hangerő</strong>
          <span>Hogy a hullám mekkorát leng ki (decibelben, dB-ben mérve), az hangosabbá vagy halkabbá teszi a hangot. A tempót (a hangmagasságot) ez nem érinti.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Hullámforma = hangszín</strong>
          <span>Sima hullám = lágy, mint a fuvola. Csipkés hullám = harapós és felhanggazdag, mint a torzított elektromos gitár vagy a trombita.</span>
        </div>
      </div>

      <div class="k-meta-box">
        <strong>Hallgass bele – oktávugrás és különböző hullámformák C4-en (261,6 Hz):</strong>
        <div class="k-btn-row" style="margin-top:0.35rem;">
          <button class="btn-tool" data-play-freqs="220,440,880" data-seq-step="650" data-osc="triangle" data-dur="0.75">▶ 220 → 440 → 880 Hz</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sine" data-dur="1.4">▶ Tiszta szinuszgörbe</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="triangle" data-dur="1.4">▶ Háromszög (lágyabb)</button>
          <button class="btn-tool" data-play-freqs="261.63" data-osc="sawtooth" data-dur="1.4">▶ Fűrészfog (harapós)</button>
        </div>
      </div>
    </article>

    <!-- 2. Das Frequenzspektrum -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. A frekvenciaspektrum</span>
        <span class="k-ratio-chip">20 Hz – 20 kHz</span>
      </div>
      <h4>A hang ujjlenyomata: mi rejtőzik egyetlen hangban?</h4>
      <p>
        Ha egy zongora és egy gitár pontosan ugyanazt a <code>C4</code> hangot játssza, azonnal hallod a különbséget – pedig a fő frekvencia azonos! A titok a <strong>frekvenciaspektrumban</strong> van: minden természetes hang valójában egyszerre szóló szinuszgörbék egész csapata.
      </p>
      <p>
        A spektrum (vagy a zenelejátszó vizualizációja) röntgenképként mutatja, mely frekvenciák milyen hangosan szólnak bele: a bal szélen áll az alaphang (<code>1×</code>), tőle jobbra világítanak gyorsabb testvérei (a felhangok, <code>2×</code>–<code>10×</code>). Válassz egy hangzást, és hallgasd meg azonnal a különbséget:
      </p>

      <div class="freq-spec-box">
        <div class="k-btn-row">
          <button class="k-filter-pill active" aria-pressed="true" data-spec-preset="sine" data-play-freqs="261.63" data-osc="sine" data-dur="1.4" data-spec-desc="<strong>Tiszta szinuszhang:</strong> egyetlen oszlop 1×-nél – nulla felhang. Nagyon sima, szinte steril, mert nem színezik magasabb frekvenciák.">▶ Szinuszhang (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="piano" data-play-inst data-style="piano" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Zongora (hangminta):</strong> erős alaphang, hozzá kerek alsó felhangok, amelyek felfelé szelíden elhalkulnak – ezért telt és meleg a zongora.">▶ Zongora-hangminta (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="guitar" data-play-inst data-style="guitar" data-notes="C4" data-dur="1.5" data-spec-desc="<strong>Gitár (hangminta):</strong> a megpengetett húr jóval több energiát ad a középső és felső oszlopoknak – innen a ragyogás és a pengetés „pattanása”.">▶ Gitár-hangminta (C4)</button>
          <button class="k-filter-pill" aria-pressed="false" data-spec-preset="strings" data-play-inst data-style="strings" data-notes="C4" data-dur="1.6" data-spec-desc="<strong>Vonósok (hangminta):</strong> a vonó a magas felhangokat (6×–10×) is folyamatosan gerjeszti. Ezért csillognak selymesen a vonósok, és ezért hallatszanak ki jól a keverékből.">▶ Vonós-hangminta (C4)</button>
        </div>

        <div class="freq-spec-bars">
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill" data-spec-bar style="height:100%"></div></div><span class="freq-spec-label">1×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">2×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">3×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">4×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">5×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">6×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">7×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">8×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">9×</span></div>
          <div class="freq-spec-col"><div class="freq-spec-track"><div class="freq-spec-fill is-zero" data-spec-bar style="height:3%"></div></div><span class="freq-spec-label">10×</span></div>
        </div>

        <div id="freqSpecCaption" class="freq-spec-caption">
          <strong>Tiszta szinuszhang:</strong> egyetlen oszlop 1×-nél – nulla felhang. Nagyon sima, szinte steril, mert nem színezik magasabb frekvenciák.
        </div>
      </div>

      <div class="physics-fact-grid">
        <div class="physics-fact-chip">
          <strong>Szub és basszus (20 – 250 Hz)</strong>
          <span>Lábdob, basszusgitár és alap. Ezeket a hosszú hullámokat gyakran előbb a gyomrodban érzed.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Közép és melegség (250 Hz – 2 kHz)</strong>
          <span>Itt él az ének, a zongora teste és a gitárakkordok. Ha túl sok van belőle, a hangzás hamar „fazékhangú” lesz.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Jelenlét és él (2 – 6 kHz)</strong>
          <span>Mássalhangzók, mint a „t” és a „k”, pengetőkattanás és tisztaság. Itt különösen érzékeny a fülünk.</span>
        </div>
        <div class="physics-fact-chip">
          <strong>Levegő és csillogás (6 – 20 kHz)</strong>
          <span>Cintányércsillogás, finom lélegzet és selymes térhangzás egészen az emberi hallás felső határáig.</span>
        </div>
      </div>
    </article>

    <!-- 3. Interaktives 3-Spur-Wellenlabor -->
    <div class="wave-lab-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Interaktív hullámlabor</span>
        <button id="toggleWavePauseBtn" class="k-ratio-btn">⏸ Hullám megállítása</button>
      </div>
      <h4>Hullámhosszok és kevert hullámok élőben</h4>
      <p style="font-size:0.78rem; color:var(--raccoon-mid); line-height:1.4;">
        A szaggatott vonalak az <strong>alaphang (zöld) 1-1 teljes hullámát</strong> jelölik. Alatta a <strong>2. hang (narancssárga)</strong> rezeg – legalul, a 3. sávban pedig a két hullám valódi <strong>összegét</strong> látod, pontosan úgy, ahogy a dobhártyádat nyomja.
      </p>
      <div class="wave-canvas-wrap">
        <canvas id="waveCanvas" class="wave-canvas" width="540" height="195"></canvas>
        <div id="waveExplainBanner" class="wave-explain-banner">
          ${PHYSICS_WAVE_EXPLANATIONS_HU["2,1"]}
        </div>
      </div>
      <div class="k-btn-row">
        <button class="k-filter-pill active" aria-pressed="true" data-wave-ratio="2,1" data-wave-semi="12">Oktáv (2:1)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="3,2" data-wave-semi="7">Kvint (3:2)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="4,3" data-wave-semi="5">Kvart (4:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,4" data-wave-semi="4">N. terc (5:4)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="6,5" data-wave-semi="3">K. terc (6:5)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="5,3" data-wave-semi="9">N. szext (5:3)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="45,32" data-wave-semi="6">Tritónusz (45:32)</button>
        <button class="k-filter-pill" aria-pressed="false" data-wave-ratio="16,15" data-wave-semi="1">K. szekund (16:15)</button>
      </div>
    </div>

    <!-- 4. Stehende Wellen & erweiterte Obertonreihe (1-12) -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">4. A zene természeti törvénye</span>
        <span class="k-ratio-chip">Az alaphang 1×–12×-ese</span>
      </div>
      <h4>Állóhullámok és a felhangsor (1–12. részhang)</h4>
      <p>
        Ha megpengetsz egy két végén rögzített húrt, a végei mozdulatlanok maradnak. Ezért egyszerre rezeg egészben, felekben (kétszer olyan gyorsan), harmadokban (háromszor olyan gyorsan), negyedekben… Így minden egyes hangban a természettől fogva rejtett felhangok egész létrája születik!
      </p>
      <p>
        Koppints a csempékre! Különösen izgalmas a lilával jelölt <strong>7.</strong> és <strong>11.</strong> hang (utóbbi a „havasi kürt fája”): két billentyű <em>között</em> vannak (a 7. nagyjából 31 centtel a b alatt) – maga a hamisítatlan természet.
      </p>
      <div class="overtone-grid">
        ${PHYSICS_OVERTONES_HU.map(ot => `
          <button class="overtone-btn ${ot.special ? "is-blue" : ""}" data-play-freqs="${ot.freq}" data-osc="triangle" data-dur="1.15">
            <span class="overtone-num">${ot.num}. részhang</span>
            <span class="overtone-note">${ot.note}</span>
            <span class="overtone-ratio">${ot.ratio}</span>
          </button>
        `).join("")}
      </div>
      <div class="k-meta-box">
        <p class="k-meta-text"><strong>Miért hangzik a dúr olyan magától értetődően:</strong> a <strong>4 : 5 : 6</strong> részhangok maguktól ragyogó dúr hármashangzatot adnak. A tiszta moll hármashangzat csak jóval feljebb, <strong>10 : 12 : 15</strong>-nél bukkan fel!</p>
      </div>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="${PHYSICS_OVERTONES_HU.map(o => o.freq).join(",")}" data-seq-step="380" data-osc="triangle" data-dur="0.65">▶ Teljes sor (1–12)</button>
        <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="triangle" data-dur="2.0">▶ Dúr mag (4:5:6)</button>
        <button class="btn-tool" data-play-freqs="261.63,313.96,392.45" data-osc="triangle" data-dur="2.0">▶ Moll mag (10:12:15)</button>
      </div>
    </article>

    <!-- 5. Schwebung (Beats) -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">5. Akusztikai lebegés</span>
        <span class="k-ratio-chip">Különbség Hz-ben = lüktetés/mp</span>
      </div>
      <h4>Amikor a hullámok „pumpálnak”: hangolás hallás után</h4>
      <p>
        Ha két húr csaknem egyforma magasan szól, a hullámhegyeik hol összefutnak (kétszeres kitérés, tehát hangosabb), hol kevéssel később pontosan egymás ellen dolgoznak (egy pillanatra halk). Ezt a hallható hullámzást („vau-vau-vau”) <strong>lebegésnek</strong> hívjuk. Hogy másodpercenként hányszor lüktet, azt pontosan a <strong>hertzben mért különbség</strong> árulja el! Ha a két húr tökéletesen össze van hangolva, a hullámzás teljesen megnyugszik.
      </p>
      <div class="k-btn-row">
        <button class="btn-tool" data-play-freqs="440,440" data-osc="sine" data-dur="2.4">▶ 0 Hz (440+440 · teljesen nyugodt)</button>
        <button class="btn-tool" data-play-freqs="440,442" data-osc="sine" data-dur="2.6">▶ 2 Hz (440+442 · 2×/mp)</button>
        <button class="btn-tool" data-play-freqs="440,446" data-osc="sine" data-dur="2.4">▶ 6 Hz (440+446 · gyors vibrálás)</button>
        <button class="btn-tool" data-play-freqs="440,466" data-osc="sine" data-dur="2.2">▶ 26 Hz (440+466 · érdes súrlódás)</button>
      </div>
    </article>

    <!-- 6. Reine Stimmung vs. Gleichstufige Klavier-Stimmung -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Hangolás és a zongora kompromisszuma</span>
        <span class="k-ratio-chip">+23,5 cent rés</span>
      </div>
      <h4>Miért nincs a világon „teljesen tiszta” hangolású zongora</h4>
      <p>
        A fizika furcsa tréfája: ha 12 tökéletes kvintet (3:2) raksz egymásra, éppen csak egy kicsit túl magasra érsz – nagyjából <strong>23,5 centtel</strong> 7 pontos oktáv fölé! Ha a hangoló a C-dúrt teljesen tisztára hangolná, a távoli hangnemek, például a Fisz-dúr, borzalmasan hamisak lennének.
      </p>
      <p>
        Mai zenénk okos kompromisszuma az <strong>egyenletesen temperált hangolás</strong>: az oktávot egyszerűen 12 pontosan egyforma lépésre osztjuk. Így minden dal minden hangnemben működik – cserébe a nagy terc (C–E) minden zongorán <strong>14 centtel magasabb</strong>, mint a tiszta természetes terc. Hallgasd meg a különbséget az elméleti tiszta hangolás és egy valódi zongora hangmintája között:
      </p>
      <div class="k-compare-grid">
        <div class="k-compare-box is-sage">
          <h5>Tiszta, természetes hangolás (5:4)</h5>
          <p>Nulla lebegés – simán összeolvad, de nem működik minden hangnemben:</p>
          <button class="btn-tool" data-play-freqs="261.63,327.04" data-osc="sawtooth" data-dur="2.3">▶ Tiszta terc (5:4 · sima)</button>
          <button class="btn-tool" data-play-freqs="261.63,327.04,392.45" data-osc="sawtooth" data-dur="2.3">▶ Tiszta C-dúr hármashangzat</button>
        </div>
        <div class="k-compare-box is-lilac">
          <h5>Zongora / temperált (+14 cent)</h5>
          <p>Valódi stúdiózongora-hangminták: enyhe csillogás – cserébe mind a 12 hangnemben játszható:</p>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4" data-dur="2.3">▶ Zongoraterc (hangminta, C4 + E4)</button>
          <button class="btn-tool" data-play-inst data-style="piano" data-notes="C4,E4,G4" data-dur="2.3">▶ Zongora, C-dúr (hangminta)</button>
        </div>
      </div>
    </article>
  `;
}
});
