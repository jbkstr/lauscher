// Lauscher • Wissen – references/notation
"use strict";

registerRenderers("notation", {
  de: function() {

  const staffFn = typeof buildNotationKnowledgeStaffSVG === "function" ? buildNotationKnowledgeStaffSVG : null;
  const trebleAnchorSvg = staffFn ? staffFn("treble", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const bassAnchorSvg = staffFn ? staffFn("bass", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const altoAnchorSvg = staffFn ? staffFn("alto", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const ledgerSvg = staffFn ? staffFn("treble", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const ledgerBassSvg = staffFn ? staffFn("bass", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const accSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 0 },
    { step: 1, accidental: 1 },
    { step: 2, accidental: -1 },
    { step: 4, accidental: 0 },
    { step: 4, accidental: -1 }
  ], { width: 320, showLabels: true }) : "";
  const keySigSharpSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 1 },
    { step: 5, accidental: 1 },
    { step: 1, accidental: 0 }
  ], { width: 300, keySignatureId: "D", showLabels: true }) : "";
  const keySigFlatSvg = staffFn ? staffFn("treble", [
    { step: 4, accidental: -1 },
    { step: 7, accidental: -1 },
    { step: 3, accidental: 0 }
  ], { width: 300, keySignatureId: "Eb", showLabels: true }) : "";
  const octaveBassSvg = staffFn ? staffFn("bass", [-4, 3, 10], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";
  const octaveTrebleSvg = staffFn ? staffFn("treble", [-2, 5, 12], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";

  return `
    <!-- 1. Aufbau des 5-Linien-Systems -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Das 5-Linien-System</span>
        <span class="k-ratio-chip">Linien &amp; Zwischenräume</span>
      </div>
      <h4>Wie Musik auf Papier sichtbar wird</h4>
      <p>
        Notenschrift funktioniert wie ein Koordinatensystem: Die <strong>senkrechte Achse</strong> bestimmt die Tonhöhe (weiter oben = höherer Ton, weiter unten = tieferer Ton), die <strong>waagerechte Achse</strong> liest man wie Text von links nach rechts durch die Zeit.
      </p>
      <ul class="k-physics-list">
        <li><strong>Immer von unten nach oben zählen:</strong> Das Standard-Notensystem besteht aus <strong>5 Notenlinien</strong> (1 = unterste Linie bis 5 = oberste Linie) und <strong>4 Zwischenräumen</strong> dazwischen.</li>
        <li><strong>Abwechselnd Linie – Raum – Linie:</strong> Jeder Schritt vom Zwischenraum auf die nächste Linie (oder umgekehrt) schreitet exakt <strong>einen Stammton</strong> im Alphabet weiter (<code>C → D → E → F → G → A → H</code>, international B).</li>
        <li><strong>Warum man einen Schlüssel braucht:</strong> Ohne Notenschlüssel sind Linien und Räume namenlos – erst der Schlüssel verankert <em>einen festen Bezugspunkt</em> auf einer bestimmten Linie.</li>
      </ul>
    </article>

    <!-- 2. Notennamen & Oktaven -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Notennamen &amp; Oktaven</span>
        <span class="k-ratio-chip" dir="ltr">C • c • c' • c''</span>
      </div>
      <h4>Welches C ist gemeint? Groß, klein &amp; „gestrichen“</h4>
      <p>
        Die sieben Stammtöne <code>C D E F G A H</code> wiederholen sich über die ganze Klaviatur. Der <strong>Tonname</strong> „C“ sagt deshalb nur, <em>welche</em> Taste im Muster gemeint ist – nicht, <em>wo</em> sie liegt. Erst der <strong>oktavgenaue Notenname</strong> legt genau eine Taste fest: <code>c'</code> ist nicht irgendein C, sondern das mittlere C der Klaviatur.
      </p>
      <ul class="k-physics-list">
        <li><strong>Eine Oktave beginnt immer bei C:</strong> Jeder Oktavbereich reicht von <code>C</code> bis <code>H</code>. Die Schreibweise wechselt erst beim nächsten C – das <code>h</code> liegt deshalb direkt <em>unter</em> dem <code>c'</code>, nicht darüber.</li>
        <li><strong>Groß = tief, klein = höher:</strong> Die <strong>große Oktave</strong> heißt so, weil man ihre Töne mit Großbuchstaben schreibt (<code>C D E … H</code>). Die Oktave darüber schreibt man klein (<code>c d e … h</code>) – das ist die <strong>kleine Oktave</strong>.</li>
        <li><strong>„Gestrichen“ heißt: Striche zählen.</strong> Ab dem mittleren C bekommt jede höhere Oktave einen Strich mehr: <code>c'</code> = <em>eingestrichenes c</em>, <code>c''</code> = <em>zweigestrichenes c</em>, <code>c'''</code> = <em>dreigestrichenes c</em>. Statt Strichen sieht man auch hochgestellte Zahlen (<code>c¹</code>, <code>c²</code>, <code>c³</code>). Die Namen stammen aus der alten deutschen Orgeltabulatur, in der man tatsächlich Striche über die Buchstaben zog.</li>
        <li><strong>Unter der großen Oktave:</strong> Nach unten folgen die <strong>Kontraoktave</strong> (<code>C₁</code>, auch <code>,C</code> geschrieben) und die <strong>Subkontraoktave</strong> (<code>C₂</code>). Dort liegen die tiefsten Töne von Klavier, Kontrabass und Orgel.</li>
        <li><strong>So spricht man es aus:</strong> <code>g'</code> = „eingestrichenes g“, <code>fis''</code> = „zweigestrichenes fis“, <code>a</code> = „kleines a“, <code>H</code> = „großes H“, <code>E₁</code> = „Kontra-E“.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>Bassschlüssel: großes C, kleines c, c'</h5>
          <p>Drei C im Oktavabstand: <code>C</code> auf der 2. Hilfslinie unten, <code>c</code> im 2. Zwischenraum und <code>c'</code> auf der 1. Hilfslinie oben.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ c</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ c'</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>Violinschlüssel: c', c'', c'''</h5>
          <p>Im Violinschlüssel geht es weiter: <code>c'</code> auf der 1. Hilfslinie unten, <code>c''</code> im 3. Zwischenraum und <code>c'''</code> auf der 2. Hilfslinie oben.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ c'</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ c''</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ c'''</button>
          </div>
        </div>
      </div>
      <p><strong>Alle Oktaven der Klaviatur im Überblick:</strong></p>
      <ul class="k-physics-list">
        <li><strong>Subkontraoktave</strong> <code>C₂ – H₂</code> (international <code>C0 – B0</code>): nur die drei tiefsten Klaviertasten ab <code>A₂</code> (27,5 Hz).</li>
        <li><strong>Kontraoktave</strong> <code>C₁ – H₁</code> (<code>C1 – B1</code>): tiefste Basstöne, z. B. das <code>E₁</code> von Kontrabass und E-Bass (41 Hz).</li>
        <li><strong>Große Oktave</strong> <code>C – H</code> (<code>C2 – B2</code>): z. B. die tiefe C-Saite des Cellos und das tiefe <code>E</code> der Gitarre.</li>
        <li><strong>Kleine Oktave</strong> <code>c – h</code> (<code>C3 – B3</code>): Kernbereich der Männerstimmen; der tiefste Ton der Geige ist das <code>g</code>.</li>
        <li><strong>Eingestrichene Oktave</strong> <code>c' – h'</code> (<code>C4 – B4</code>): das mittlere C und der Kammerton <code>a'</code> = 440 Hz.</li>
        <li><strong>Zweigestrichene Oktave</strong> <code>c'' – h''</code> (<code>C5 – B5</code>): hohe Frauenstimmen, Flöte und Geige.</li>
        <li><strong>Dreigestrichene Oktave</strong> <code>c''' – h'''</code> (<code>C6 – B6</code>): Piccoloflöte und Spitzentöne im Sopran – die Königin der Nacht singt bis <code>f'''</code>.</li>
        <li><strong>Viergestrichene Oktave</strong> <code>c'''' – h''''</code> (<code>C7 – B7</code>), darüber nur noch das <code>c'''''</code> (<code>C8</code>) als höchste Klaviertaste.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>Zwei Schreibweisen, derselbe Ton:</strong> Im deutschsprachigen Raum sind Groß-/Kleinbuchstaben mit Strichen üblich (Helmholtz-Schreibweise). International zählt man die Oktaven stattdessen mit Zahlen, die ebenfalls bei C wechseln: <code>C = C2</code>, <code>c = C3</code>, <code>c' = C4</code>, <code>c'' = C5</code>. Faustregel für kleine Buchstaben: Anzahl der Striche + 3 = Oktavzahl.</div>
        <div><strong>In dieser App:</strong> Die Beschriftungen unter den Noten folgen deiner Einstellung „Notensystem“ in den App-Einstellungen: bei „Deutsch“ <code>c'</code>, <code>fis''</code>, <code>H</code>, bei „International“ <code>C4</code>, <code>F♯5</code>, <code>B2</code>.</div>
        <div><strong>Achtung bei Keyboards &amp; DAWs:</strong> Manche Programme und Instrumente (z. B. Ableton Live oder Yamaha-Keyboards) nennen das mittlere C nicht <code>C4</code>, sondern <code>C3</code>. Eindeutig ist die MIDI-Nummer: Das mittlere C ist immer Note 60.</div>
      </div>
    </article>

    <!-- 3. Die 3 wichtigsten Notenschlüssel (+ Spezialfälle) -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Notenschlüssel im Überblick</span>
        <span class="k-ratio-chip">Violin • Bass • Alt</span>
      </div>
      <h4>Drei Perspektiven auf dieselbe Klaviatur</h4>
      <p>
        Die orange markierte Linie zeigt jeweils den <strong>Referenz- oder Ankerton</strong> des Schlüssels. Von diesem einen bekannten Ton aus lässt sich jede andere Linie sekundenschnell ableiten.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>Violinschlüssel (G-Schlüssel)</h5>
          <p>Die Spirale umschließt die <strong>2. Linie von unten = g' (G4)</strong>. Standard für Melodieinstrumente (Geige, Flöte, Trompete), Gesang (Sopran/Alt) und die rechte Hand am Klavier.</p>
          <p><strong>Merkspruch Linien (unten → oben):</strong> <em>e' – g' – h' – d'' – f''</em> („Eine Gans Hat Dicke Füße“); Zwischenräume: <em>f' – a' – c'' – e''</em> (FACE).</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Anker g' (G4) hören</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>Bassschlüssel (F-Schlüssel)</h5>
          <p>Die beiden Punkte rahmen die <strong>4. Linie von unten = kleines f (F3)</strong> ein. Standard für linke Klavierhand, Cello, Kontrabass, E-Bass, Posaune, Fagott und tiefe Männerstimmen.</p>
          <p><strong>Merkspruch Linien (unten → oben):</strong> <em>G – H – d – f – a</em> („Gehört Hans Dieses Fahrrad Auch?“); Zwischenräume: <em>A – c – e – g</em> („Alle Clowns Essen Gemüse“).</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Anker f (F3) hören</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Altschlüssel (C-Schlüssel)</h5>
          <p>Die Mitte des Zeichens zeigt exakt auf die <strong>3. (mittlere) Linie = eingestrichenes c' (C4 / Schloss-C)</strong>. Der Hauptschlüssel der Bratsche (Viola) und früherer Chorsätze.</p>
          <p><strong>Symmetrie-Trick:</strong> Weil das mittlere <code>C4</code> exakt im Zentrum sitzt, liegen <em>c'</em> auf Linie 3, <em>e'</em> auf Linie 4, <em>g'</em> auf Linie 5 und nach unten <em>a</em> auf Linie 2 sowie <em>f</em> auf Linie 1.</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Anker c' (C4) hören</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>Dasselbe Schloss-C (C4) verbindet alle drei Systeme:</strong> Im <strong>Violinschlüssel</strong> liegt c' auf der 1. Hilfslinie <em>unten</em>, im <strong>Altschlüssel</strong> genau in der <em>Mitte (Linie 3)</em> und im <strong>Bassschlüssel</strong> auf der 1. Hilfslinie <em>oben</em>!</div>
        <div><strong>Weitere Spezialschlüssel (Ausblick):</strong> Der <strong>Tenorschlüssel</strong> setzt denselben C-Schlüssel eine Linie höher auf die 4. Linie (häufig für hohe Cello-, Fagott- oder Posaunenstellen). Oktavierende Schlüssel (Violinschlüssel mit kleiner 8 darunter oder darüber) verschieben Gitarre oder Piccolo bequem um eine ganze Oktave, ohne Hilfslinien-Chaos zu erzeugen.</div>
      </div>
    </article>

    <!-- 4. Bis zu 3 Hilfslinien oben & unten -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Hilfslinien sicher lesen</span>
        <span class="k-ratio-chip">Bis ±3 Hilfslinien</span>
      </div>
      <h4>Raus aus dem 5-Linien-Käfig – ohne Zählen</h4>
      <p>
        Sobald Töne höher als die 5. Linie oder tiefer als die 1. Linie klingen, verlängert man das System nur für diese Note mit kurzen <strong>Hilfslinien</strong>. In dieser App trainierst du bis zu <strong>3 Hilfslinien in beide Richtungen</strong> – genau der Bereich, der in Band-, Orchester- und Klavierliteratur täglich vorkommt.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>Violinschlüssel: 3 Hilfslinien unten bis oben</h5>
          <p>Die Abbildung zeigt links die 3., 2. und 1. Hilfslinie unten (<code>f – a – c'</code>), in der Mitte die Ziellinie <code>h'</code> und rechts die 1., 2. und 3. Hilfslinie oben (<code>a'' – c''' – e'''</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>Bassschlüssel: Tiefe Register &amp; hohe Lagen</h5>
          <p>Nach unten reichen 3 Hilfslinien über <code>E – C</code> bis zum Kontra-A (<code>A₁</code> = <code>A1</code>), nach oben über das Schloss-<code>c'</code> bis <code>e'</code> und <code>g'</code> für melodisches Cello- oder linke-Hand-Spiel.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Orientierungspunkt statt abzählen:</strong> Merke dir pro Richtung zwei feste „Bojen“ – im Violinschlüssel z. B. unten <code>c'</code> (1. Linie) &amp; <code>a</code> (2. Linie) und oben <code>a''</code> (1. Linie) &amp; <code>c'''</code> (2. Linie). Jeden Ton direkt darüber oder darunter liest du als direkten Nachbarschritt.</li>
        <li><strong>Linien- und Zwischenraum-Muster erkennen:</strong> Von <em>Linie zu Linie</em> oder <em>Raum zu Raum</em> ist es immer eine Terz (wie im Dreiklang!), von Linie zu Raum eine Sekunde. Das spart mindestens die Hälfte der Rechenzeit.</li>
      </ul>
    </article>

    <!-- 5. Vorzeichen & Schreibweisen -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Vorzeichen &amp; Schreibweise</span>
        <span class="k-ratio-chip">♯ • ♭ • H vs. B</span>
      </div>
      <h4>Schwarze Tasten, Enharmonik &amp; die deutsche H/B-Falle</h4>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${accSvg}
          <div class="k-btn-row" style="margin-top:0.25rem;">
            <button type="button" class="btn-tool" data-play-solo-note="F4">▶ F4</button>
            <button type="button" class="btn-tool" data-play-solo-note="F#4">▶ F♯4 / Fis</button>
            <button type="button" class="btn-tool" data-play-solo-note="Bb4">▶ B♭4 / B</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          <ul class="k-physics-list">
            <li><strong>Kreuz (<code>♯</code>):</strong> Erhöht den Stammton um genau <strong>1 Halbton</strong> (eine Taste nach rechts). Aus <code>F</code> wird <code>Fis</code> / <code>F♯</code>.</li>
            <li><strong>Be (<code>♭</code>):</strong> Erniedrigt den Stammton um genau <strong>1 Halbton</strong> (eine Taste nach links). Aus <code>G</code> wird <code>Ges</code> / <code>G♭</code>.</li>
            <li><strong>Enharmonische Verwechslung:</strong> Auf der Klaviatur teilen sich z. B. <code>Fis (F♯)</code> und <code>Ges (G♭)</code> exakt dieselbe schwarze Taste – in den Noten sieht man aber je nach Tonart verschiedene Stufen!</li>
            <li><strong>Achtung Deutsch vs. International:</strong> Auf Deutsch heißt die weiße Taste unter C <strong>H</strong> und die erniedrigte schwarze Taste <strong>B</strong>. International (z. B. Englisch) heißt die weiße Taste <strong>B</strong> und die schwarze Taste <strong>B♭</strong> – im Französischen, Italienischen oder Spanischen dagegen <strong>si</strong> und <strong>si♭</strong>. Du kannst das jederzeit in den <em>App-Einstellungen</em> umschalten.</li>
          </ul>
        </div>
      </div>
    </article>

    <!-- 6. Generalvorzeichen & Tonarten vom Blatt -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Tonarten &amp; Generalvorzeichen</span>
        <span class="k-ratio-chip">Blattspiel mit ♮</span>
      </div>
      <h4>Wenn Vorzeichen für das ganze Stück gelten</h4>
      <p>
        Statt vor jeder einzelnen Note ein <code>♯</code> oder <code>♭</code> zu drucken, stehen die festen Vorzeichen der Tonart direkt <strong>am Anfang neben dem Notenschlüssel</strong>. Sie verändern diesen Ton Buchstabe für Buchstabe in <strong>allen Oktaven</strong>, solange kein Auflösungszeichen (<code>♮</code>) eingreift.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Kreuz-Tonarten (Reihenfolge: Fis – Cis – Gis – Dis – Ais – Eis)</h5>
          <p>In <strong>D-Dur (2♯)</strong> werden jedes <code>F</code> zu <code>Fis</code> und jedes <code>C</code> zu <code>Cis</code> – erst das <code>♮</code> vor der letzten Note macht das <code>F</code> wieder weiß!</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>Be-Tonarten (Reihenfolge: B – Es – As – Des – Ges – Ces)</h5>
          <p>In <strong>Es-Dur (3♭)</strong> stehen <code>B</code>, <code>Es</code> und <code>As</code> am Systemanfang und verwandeln jede entsprechende Note automatisch – bis ein <code>♮</code> auflöst (wie vor der letzten Note: a statt as).</p>
        </div>
      </div>
    </article>
  `;
},
  en: function renderNotationReferenceHTML_EN() {
  const staffFn = typeof buildNotationKnowledgeStaffSVG === "function" ? buildNotationKnowledgeStaffSVG : null;
  const trebleAnchorSvg = staffFn ? staffFn("treble", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const bassAnchorSvg = staffFn ? staffFn("bass", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const altoAnchorSvg = staffFn ? staffFn("alto", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const ledgerSvg = staffFn ? staffFn("treble", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const ledgerBassSvg = staffFn ? staffFn("bass", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const accSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 0 },
    { step: 1, accidental: 1 },
    { step: 2, accidental: -1 },
    { step: 4, accidental: 0 },
    { step: 4, accidental: -1 }
  ], { width: 320, showLabels: true }) : "";
  const keySigSharpSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 1 },
    { step: 5, accidental: 1 },
    { step: 1, accidental: 0 }
  ], { width: 300, keySignatureId: "D", showLabels: true }) : "";
  const keySigFlatSvg = staffFn ? staffFn("treble", [
    { step: 4, accidental: -1 },
    { step: 7, accidental: -1 },
    { step: 3, accidental: 0 }
  ], { width: 300, keySignatureId: "Eb", showLabels: true }) : "";
  const octaveBassSvg = staffFn ? staffFn("bass", [-4, 3, 10], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";
  const octaveTrebleSvg = staffFn ? staffFn("treble", [-2, 5, 12], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. The 5-Line Staff</span>
        <span class="k-ratio-chip">Lines &amp; Spaces</span>
      </div>
      <h4>How Pitch &amp; Time Are Mapped on Paper</h4>
      <p>
        Standard notation works like a musical graph: the <strong>vertical axis</strong> encodes pitch (higher on the page = higher frequency, lower = deeper pitch), while the <strong>horizontal axis</strong> moves forward through time from left to right.
      </p>
      <ul class="k-physics-list">
        <li><strong>Always Count Bottom-to-Top:</strong> Every grand staff unit uses <strong>5 lines</strong> (Line 1 at the bottom up to Line 5 at the top) framing <strong>4 spaces</strong> between them.</li>
        <li><strong>Alternating Line – Space – Line:</strong> Moving from any line to the very next space steps exactly <strong>one natural letter name</strong> up or down (<code>C → D → E → F → G → A → B</code>).</li>
        <li><strong>Why Clefs Exist:</strong> On their own, five lines carry no pitch name — the <strong>clef</strong> pins one unmistakable anchor pitch onto a specific line so every neighbor falls into place.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Note Names &amp; Octaves</span>
        <span class="k-ratio-chip" dir="ltr">C2 • C3 • C4 • C5</span>
      </div>
      <h4>Which C? Octave Numbers, Middle C &amp; c'</h4>
      <p>
        The seven letter names <code>C D E F G A B</code> repeat all the way across the keyboard. A letter on its own therefore only tells you <em>which</em> key in the pattern is meant – not <em>where</em> it is. Adding the octave pins down exactly one key: <code>C4</code> is not just any C, it is middle C.
      </p>
      <ul class="k-physics-list">
        <li><strong>Every octave starts on C:</strong> Each octave number runs from <code>C</code> up to <code>B</code> and only changes at the next C. That is why <code>B3</code> sits directly <em>below</em> <code>C4</code>, not above it.</li>
        <li><strong>Scientific pitch notation:</strong> Middle C is <code>C4</code> and concert A is <code>A4</code> = 440 Hz. One octave up is <code>C5</code>, one octave down <code>C3</code>. The piano runs from <code>A0</code> to <code>C8</code>.</li>
        <li><strong>Helmholtz notation (German and older English texts):</strong> Capital vs. lowercase letters plus marks. <code>C</code> (great octave) = C2, <code>c</code> (small octave) = C3, <code>c'</code> (one-line octave) = C4, <code>c''</code> (two-line) = C5, <code>c'''</code> (three-line) = C6. Below the great octave come <code>C₁</code> (contra, = C1) and <code>C₂</code> (subcontra, = C0).</li>
        <li><strong>Why capitals and lowercase?</strong> The names come from old German organ tablature: low notes were written as capitals, higher ones in lowercase, and each further octave got a stroke above the letter – hence “one-line”, “two-line” and so on. Rule of thumb for lowercase: number of marks + 3 = octave number.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>Bass clef: C2, C3, C4</h5>
          <p>Three Cs an octave apart: <code>C2</code> on the 2nd ledger line below, <code>C3</code> in the 2nd space and <code>C4</code> on the 1st ledger line above.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C2</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ C3</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>Treble clef: C4, C5, C6</h5>
          <p>The treble clef carries on: <code>C4</code> on the 1st ledger line below, <code>C5</code> in the 3rd space and <code>C6</code> on the 2nd ledger line above.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ C5</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ C6</button>
          </div>
        </div>
      </div>
      <p><strong>Every octave of the piano at a glance:</strong></p>
      <ul class="k-physics-list">
        <li><strong>Octave 0</strong> (subcontra, <code>C₂ – B₂</code>): only the three lowest piano keys, from <code>A0</code> (27.5 Hz).</li>
        <li><strong>Octave 1</strong> (contra, <code>C₁ – B₁</code>): the deepest bass notes, e.g. the low <code>E1</code> of double bass and bass guitar (41 Hz).</li>
        <li><strong>Octave 2</strong> (great, <code>C – B</code>): e.g. the cello’s C string and the guitar’s low <code>E2</code>.</li>
        <li><strong>Octave 3</strong> (small, <code>c – b</code>): the core of men’s voices; the violin’s lowest note is <code>G3</code>.</li>
        <li><strong>Octave 4</strong> (one-line, <code>c' – b'</code>): middle C and concert pitch <code>A4</code> = 440 Hz.</li>
        <li><strong>Octave 5</strong> (two-line, <code>c'' – b''</code>): high women’s voices, flute and violin.</li>
        <li><strong>Octave 6</strong> (three-line, <code>c''' – b'''</code>): piccolo and top soprano notes – the Queen of the Night sings up to <code>F6</code>.</li>
        <li><strong>Octave 7</strong> (four-line, <code>c'''' – b''''</code>), followed only by <code>C8</code>, the highest piano key.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>In this app:</strong> The labels under the notes follow your “Pitch Naming” setting in the app settings: “International” shows <code>C4</code>, <code>F♯5</code>, <code>B2</code>; “German” shows <code>c'</code>, <code>fis''</code>, <code>H</code>.</div>
        <div><strong>Watch out with keyboards &amp; DAWs:</strong> Some programs and instruments (e.g. Ableton Live or Yamaha keyboards) call middle C <code>C3</code> instead of <code>C4</code>. The MIDI number is unambiguous: middle C is always note 60.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. The 3 Main Clefs (Plus Special Clefs)</span>
        <span class="k-ratio-chip">Treble • Bass • Alto</span>
      </div>
      <h4>Three Windows onto the Same Keyboard</h4>
      <p>
        The glowing orange line highlights each clef’s <strong>anchor reference pitch</strong>. Memorize that single landmark and you can read every other line or space fast.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>Treble Clef (G Clef)</h5>
          <p>The center spiral wraps directly around <strong>Line 2 from the bottom = G4</strong>. Standard for vocals (soprano/alto), violin, flute, trumpet, guitar, and piano right hand.</p>
          <p><strong>Memory Cues (bottom → top):</strong> Lines <em>E4 – G4 – B4 – D5 – F5</em> (“Every Good Bird Does Fly”); Spaces spell <em>F4 – A4 – C5 – E5</em> (“FACE”).</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Hear Anchor G4</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>Bass Clef (F Clef)</h5>
          <p>The two dots bracket <strong>Line 4 from the bottom = F3</strong>. Essential for piano left hand, cello, double bass, bass guitar, trombone, bassoon, and low voices.</p>
          <p><strong>Memory Cues (bottom → top):</strong> Lines <em>G2 – B2 – D3 – F3 – A3</em> (“Good Bikes Don’t Fall Apart”); Spaces <em>A2 – C3 – E3 – G3</em> (“All Cows Eat Grass”).</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Hear Anchor F3</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Alto Clef (C Clef)</h5>
          <p>The central dip points straight at <strong>Line 3 (dead center) = Middle C (C4)</strong>. The everyday clef of the viola and classic vocal/ensemble scores.</p>
          <p><strong>Symmetry Shortcut:</strong> With <code>C4</code> sitting smack in the middle, stepping up gives <em>E4</em> (Line 4) &amp; <em>G4</em> (Line 5), while stepping down gives <em>A3</em> (Line 2) &amp; <em>F3</em> (Line 1).</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Hear Anchor C4</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>Same Middle C (C4) Bridges All Three Clefs:</strong> In <strong>Treble</strong>, C4 rests on the 1st ledger line <em>below</em>; in <strong>Alto</strong>, it sits dead <em>center (Line 3)</em>; and in <strong>Bass</strong>, it floats on the 1st ledger line <em>above</em>!</div>
        <div><strong>Special Clefs (Outlook):</strong> The <strong>Tenor Clef</strong> slides the same C-clef up to Line 4 for high cello, bassoon, and trombone passages, while octave clefs (treble clef with a small 8 below or above) transpose guitar or piccolo cleanly by an octave without ledger-line clutter.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Reading Up to 3 Ledger Lines</span>
        <span class="k-ratio-chip">±3 Ledger Lines</span>
      </div>
      <h4>Going Above &amp; Below Without Slowly Counting</h4>
      <p>
        When notes climb above Line 5 or dip below Line 1, short horizontal dashes called <strong>ledger lines</strong> extend the staff strictly behind those notes. This trainer covers up to <strong>3 ledger lines in both directions</strong> — the core span needed for real orchestral, band, and piano scores.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>Treble Clef: ±3 Ledger Lines</h5>
          <p>Left: 3rd, 2nd &amp; 1st ledger lines below (<code>F3 – A3 – C4</code>); center: Line 3 <code>B4</code>; right: 1st, 2nd &amp; 3rd ledger lines above (<code>A5 – C6 – E6</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>Bass Clef: Low Extension &amp; High Passages</h5>
          <p>Below the staff: 3 ledger lines reach through <code>E2 – C2</code> down to low <code>A1</code>; above the staff: upward past Middle C (<code>C4</code>) to <code>E4</code> and <code>G4</code>.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Learn 2 Anchor “Buoys” Outside the Staff:</strong> Rather than counting every single dash from scratch, lock in the 1st &amp; 2nd ledger lines (e.g., <code>C4</code> &amp; <code>A3</code> below treble; <code>A5</code> &amp; <code>C6</code> above treble) and read immediate steps above or below them.</li>
        <li><strong>Notice Line-to-Line &amp; Space-to-Space Skips:</strong> Skipping straight from one ledger line to the next always spans a <strong>3rd</strong> (just like stacking triads!).</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Accidentals &amp; Notation Systems</span>
        <span class="k-ratio-chip">♯ • ♭ • B vs. H</span>
      </div>
      <h4>Black Keys, Enharmonics &amp; International vs. German Spelling</h4>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${accSvg}
          <div class="k-btn-row" style="margin-top:0.25rem;">
            <button type="button" class="btn-tool" data-play-solo-note="F4">▶ F4</button>
            <button type="button" class="btn-tool" data-play-solo-note="F#4">▶ F♯4 / G♭4</button>
            <button type="button" class="btn-tool" data-play-solo-note="Bb4">▶ B♭4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          <ul class="k-physics-list">
            <li><strong>Sharp (<code>♯</code>):</strong> Raises the pitch by <strong>1 semitone</strong> (one key right). <code>F</code> becomes <code>F♯</code>.</li>
            <li><strong>Flat (<code>♭</code>):</strong> Lowers the pitch by <strong>1 semitone</strong> (one key left). <code>G</code> becomes <code>G♭</code>.</li>
            <li><strong>Enharmonic Equivalents:</strong> On the piano, <code>F♯</code> and <code>G♭</code> trigger the exact same physical key — their spelling on paper tells you which direction the harmony resolves.</li>
            <li><strong>German vs. International Tip:</strong> In German scores, natural B is called <strong>H</strong> while flat B♭ is called <strong>B</strong>! You can toggle both conventions anytime in <em>App Settings</em>.</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Key Signatures &amp; Sight-Reading</span>
        <span class="k-ratio-chip">Global ♯/♭ + ♮</span>
      </div>
      <h4>When Accidentals Rule the Whole Staff</h4>
      <p>
        Instead of printing a <code>♯</code> or <code>♭</code> in front of every bar, key signatures sit right <strong>next to the clef</strong> and automatically reshape those note letters across <strong>every octave</strong> unless canceled by a natural sign (<code>♮</code>).
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Sharp Keys (Order: F♯ – C♯ – G♯ – D♯ – A♯ – E♯)</h5>
          <p>In <strong>D Major (2♯)</strong> every written <code>F</code> plays as <code>F♯</code> and every <code>C</code> as <code>C♯</code> — only the <code>♮</code> before the third note brings back white <code>F</code>.</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>Flat Keys (Order: B♭ – E♭ – A♭ – D♭ – G♭ – C♭)</h5>
          <p>In <strong>E♭ Major (3♭)</strong> <code>B♭</code>, <code>E♭</code> and <code>A♭</code> govern the staff from the start, shifting every matching line or space until a natural (<code>♮</code>) cancels it.</p>
        </div>
      </div>
    </article>
  `;
},
  nl: function renderNotationReferenceHTML_NL() {
  const staffFn = typeof buildNotationKnowledgeStaffSVG === "function" ? buildNotationKnowledgeStaffSVG : null;
  const trebleAnchorSvg = staffFn ? staffFn("treble", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const bassAnchorSvg = staffFn ? staffFn("bass", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const altoAnchorSvg = staffFn ? staffFn("alto", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const ledgerSvg = staffFn ? staffFn("treble", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const ledgerBassSvg = staffFn ? staffFn("bass", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const accSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 0 },
    { step: 1, accidental: 1 },
    { step: 2, accidental: -1 },
    { step: 4, accidental: 0 },
    { step: 4, accidental: -1 }
  ], { width: 320, showLabels: true }) : "";
  const keySigSharpSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 1 },
    { step: 5, accidental: 1 },
    { step: 1, accidental: 0 }
  ], { width: 300, keySignatureId: "D", showLabels: true }) : "";
  const keySigFlatSvg = staffFn ? staffFn("treble", [
    { step: 4, accidental: -1 },
    { step: 7, accidental: -1 },
    { step: 3, accidental: 0 }
  ], { width: 300, keySignatureId: "Eb", showLabels: true }) : "";
  const octaveBassSvg = staffFn ? staffFn("bass", [-4, 3, 10], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";
  const octaveTrebleSvg = staffFn ? staffFn("treble", [-2, 5, 12], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. De 5-lijnige notenbalk</span>
        <span class="k-ratio-chip">Lijnen &amp; tussenruimtes</span>
      </div>
      <h4>Hoe toonhoogte &amp; tijd op papier worden vastgelegd</h4>
      <p>
        Standaardnotatie werkt als een muzikale grafiek: de <strong>verticale as</strong> geeft de toonhoogte weer (hoger op de pagina = hogere frequentie, lager = diepere toon), terwijl de <strong>horizontale as</strong> van links naar rechts door de tijd beweegt.
      </p>
      <ul class="k-physics-list">
        <li><strong>Altijd van onder naar boven tellen:</strong> Elke notenbalk bestaat uit <strong>5 lijnen</strong> (lijn 1 onderaan tot lijn 5 bovenaan) met daartussen <strong>4 tussenruimtes</strong>.</li>
        <li><strong>Afwisselend lijn – tussenruimte – lijn:</strong> Van elke lijn naar de direct aangrenzende tussenruimte ga je precies <strong>één stamtoon</strong> omhoog of omlaag (<code>C → D → E → F → G → A → B</code>).</li>
        <li><strong>Waarom sleutels bestaan:</strong> Op zichzelf hebben vijf lijnen nog geen toonnamen — de <strong>sleutel</strong> legt één onmiskenbaar ankerpunt op een specifieke lijn vast, zodat alle omliggende noten direct op hun plek vallen.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Toonnamen &amp; octaven</span>
        <span class="k-ratio-chip" dir="ltr">C2 • C3 • C4 • C5</span>
      </div>
      <h4>Welke C? Octaafnummers, centrale C &amp; c'</h4>
      <p>
        De zeven stamtonen <code>C D E F G A B</code> herhalen zich over het hele klavier. Een losse letter vertelt je dus alleen <em>welke</em> toets in het patroon wordt bedoeld – niet <em>waar</em> hij zit. Door het octaaf toe te voegen leg je precies één toets vast: <code>C4</code> is niet zomaar een C, het is de centrale C.
      </p>
      <ul class="k-physics-list">
        <li><strong>Elk octaaf begint op C:</strong> Elk octaafnummer loopt van <code>C</code> tot en met <code>B</code> en verspringt pas bij de volgende C. Daarom ligt <code>B3</code> direct <em>onder</em> <code>C4</code>, en niet erboven.</li>
        <li><strong>Wetenschappelijke toonnotatie:</strong> De centrale C is <code>C4</code> en de kamertoon A is <code>A4</code> = 440 Hz. Eén octaaf hoger is <code>C5</code>, één octaaf lager <code>C3</code>. De piano loopt van <code>A0</code> tot <code>C8</code>.</li>
        <li><strong>Helmholtznotatie (Duitse en oudere Engelse teksten):</strong> Hoofdletters versus kleine letters met streepjes. <code>C</code> (groot octaaf) = C2, <code>c</code> (klein octaaf) = C3, <code>c'</code> (eengestreept octaaf) = C4, <code>c''</code> (tweegestreept) = C5, <code>c'''</code> (driegestreept) = C6. Onder het groot octaaf komen <code>C₁</code> (contra, = C1) en <code>C₂</code> (subcontra, = C0).</li>
        <li><strong>Waarom hoofdletters en kleine letters?</strong> De namen stammen uit de oude Duitse orgeltabulatuur: lage noten werden als hoofdletters geschreven, hogere in kleine letters, en elk volgend octaaf kreeg een streepje boven de letter – vandaar “eengestreept”, “tweegestreept” enzovoort. Vuistregel voor kleine letters: aantal streepjes + 3 = octaafnummer.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>Bassleutel: C2, C3, C4</h5>
          <p>Drie C's telkens een octaaf uit elkaar: <code>C2</code> op de 2e hulplijn eronder, <code>C3</code> in de 2e tussenruimte en <code>C4</code> op de 1e hulplijn erboven.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C2</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ C3</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>Vioolsleutel: C4, C5, C6</h5>
          <p>De vioolsleutel gaat verder: <code>C4</code> op de 1e hulplijn eronder, <code>C5</code> in de 3e tussenruimte en <code>C6</code> op de 2e hulplijn erboven.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ C5</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ C6</button>
          </div>
        </div>
      </div>
      <p><strong>Alle octaven van de piano op een rij:</strong></p>
      <ul class="k-physics-list">
        <li><strong>Octaaf 0</strong> (subcontra, <code>C₂ – B₂</code>): alleen de drie laagste pianotoetsen, vanaf <code>A0</code> (27,5 Hz).</li>
        <li><strong>Octaaf 1</strong> (contra, <code>C₁ – B₁</code>): de diepste bastonen, bijv. de lage <code>E1</code> van contrabas en basgitaar (41 Hz).</li>
        <li><strong>Octaaf 2</strong> (groot, <code>C – B</code>): bijv. de C-snaar van de cello en de lage <code>E2</code> van de gitaar.</li>
        <li><strong>Octaaf 3</strong> (klein, <code>c – b</code>): het kernbereik van mannenstemmen; de laagste noot van de viool is <code>G3</code>.</li>
        <li><strong>Octaaf 4</strong> (eengestreept, <code>c' – b'</code>): centrale C en stemtoon <code>A4</code> = 440 Hz.</li>
        <li><strong>Octaaf 5</strong> (tweegestreept, <code>c'' – b''</code>): hoge vrouwenstemmen, dwarsfluit en viool.</li>
        <li><strong>Octaaf 6</strong> (driegestreept, <code>c''' – b'''</code>): piccolo en hoogste sopraannoten – de Koningin van de Nacht zingt tot <code>F6</code>.</li>
        <li><strong>Octaaf 7</strong> (viergestreept, <code>c'''' – b''''</code>), gevolgd door alleen nog <code>C8</code>, de hoogste pianotoets.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>In deze app:</strong> De labels onder de noten volgen je instelling voor “Nootbenaming” in de app-instellingen: “Internationaal” toont <code>C4</code>, <code>F♯5</code>, <code>B2</code>; “Duits” toont <code>c'</code>, <code>fis''</code>, <code>H</code>.</div>
        <div><strong>Let op bij keyboards &amp; DAW's:</strong> Sommige programma's en instrumenten (bijv. Ableton Live of Yamaha-keyboards) noemen de centrale C <code>C3</code> in plaats van <code>C4</code>. Het MIDI-nummer is altijd eenduidig: de centrale C is altijd noot 60.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. De 3 hoofdsleutels (plus speciale sleutels)</span>
        <span class="k-ratio-chip">Viool • Bas • Alt</span>
      </div>
      <h4>Drie vensters op hetzelfde klavier</h4>
      <p>
        De gloeiende oranje lijn markeert de <strong>ankernoot</strong> van elke sleutel. Prent dat ene herkenningspunt in je geheugen en je leest elke andere lijn of tussenruimte razendsnel.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>Vioolsleutel (G-sleutel)</h5>
          <p>De middelste krul draait precies om <strong>lijn 2 van onderaf = G4</strong>. Standaard voor zang (sopraan/alt), viool, dwarsfluit, trompet, gitaar en de rechterhand op de piano.</p>
          <p><strong>Ezelsbruggetjes (onder → boven):</strong> Lijnen <em>E4 – G4 – B4 – D5 – F5</em> (“Een Goede Boer Drinkt Fris”); tussenruimtes spellen <em>F4 – A4 – C5 – E5</em> (“FACE”).</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Hoor ankernoot G4</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>Bassleutel (F-sleutel)</h5>
          <p>De twee stippen omsluiten <strong>lijn 4 van onderaf = F3</strong>. Onmisbaar voor de linkerhand op de piano, cello, contrabas, basgitaar, trombone, fagot en lage stemmen.</p>
          <p><strong>Ezelsbruggetjes (onder → boven):</strong> Lijnen <em>G2 – B2 – D3 – F3 – A3</em> (“Goede Boeren Doen Flinke Arbeid”); tussenruimtes <em>A2 – C3 – E3 – G3</em> (“Alle Cavia’s Eten Gras”).</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Hoor ankernoot F3</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Altsleutel (C-sleutel)</h5>
          <p>De middelste inkeping wijst precies naar <strong>lijn 3 (precies in het midden) = centrale C (C4)</strong>. De dagelijkse sleutel voor de altviool en klassieke vocale of ensemblepartituren.</p>
          <p><strong>Symmetrie-truc:</strong> Met <code>C4</code> pal in het midden geeft omhoog stappen <em>E4</em> (lijn 4) &amp; <em>G4</em> (lijn 5), en omlaag stappen <em>A3</em> (lijn 2) &amp; <em>F3</em> (lijn 1).</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Hoor ankernoot C4</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>Dezelfde centrale C (C4) verbindt alle drie de sleutels:</strong> In de <strong>vioolsleutel</strong> rust C4 op de 1e hulplijn <em>eronder</em>; in de <strong>altsleutel</strong> zit hij precies in het <em>midden (lijn 3)</em>; en in de <strong>bassleutel</strong> zweeft hij op de 1e hulplijn <em>erboven</em>!</div>
        <div><strong>Speciale sleutels (vooruitblik):</strong> De <strong>tenorsleutel</strong> schuift dezelfde C-sleutel omhoog naar lijn 4 voor hoge cello-, fagot- en trombonepartijen, terwijl octaafsleutels (vioolsleutel met een kleine 8 eronder of erboven) gitaar of piccolo netjes een octaaf transponeren zonder wirwar van hulplijnen.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Tot 3 hulplijnen lezen</span>
        <span class="k-ratio-chip">±3 hulplijnen</span>
      </div>
      <h4>Boven en onder de balk lezen zonder traag te tellen</h4>
      <p>
        Wanneer noten boven lijn 5 uitstijgen of onder lijn 1 duiken, verlengen korte horizontale streepjes — <strong>hulplijnen</strong> genoemd — de notenbalk alleen bij die noten. Deze trainer behandelt tot <strong>3 hulplijnen in beide richtingen</strong> — het kernbereik dat nodig is voor echte orkest-, band- en pianopartituren.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>Vioolsleutel: ±3 hulplijnen</h5>
          <p>Links: 3e, 2e &amp; 1e hulplijn eronder (<code>F3 – A3 – C4</code>); midden: lijn 3 <code>B4</code>; rechts: 1e, 2e &amp; 3e hulplijn erboven (<code>A5 – C6 – E6</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>Bassleutel: lage uitbreiding &amp; hoge passages</h5>
          <p>Onder de notenbalk: 3 hulplijnen reiken via <code>E2 – C2</code> omlaag tot de lage <code>A1</code>; boven de balk: omhoog voorbij de centrale C (<code>C4</code>) naar <code>E4</code> en <code>G4</code>.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Leer 2 anker-“boeien” buiten de notenbalk:</strong> In plaats van telkens elk streepje vanaf nul te tellen, prent je de 1e &amp; 2e hulplijn in (bijv. <code>C4</code> &amp; <code>A3</code> onder de vioolsleutel; <code>A5</code> &amp; <code>C6</code> erboven) en lees je directe stappen erboven of eronder.</li>
        <li><strong>Let op sprongen van lijn naar lijn en ruimte naar ruimte:</strong> Direct van de ene hulplijn naar de volgende springen omspant altijd een <strong>terts</strong> (net als bij het stapelen van drieklanken!).</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Voortekens &amp; notatiesystemen</span>
        <span class="k-ratio-chip">♯ • ♭ • B vs. H</span>
      </div>
      <h4>Zwarte toetsen, enharmoniek &amp; internationale vs. Duitse spelling</h4>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${accSvg}
          <div class="k-btn-row" style="margin-top:0.25rem;">
            <button type="button" class="btn-tool" data-play-solo-note="F4">▶ F4</button>
            <button type="button" class="btn-tool" data-play-solo-note="F#4">▶ F♯4 / G♭4</button>
            <button type="button" class="btn-tool" data-play-solo-note="Bb4">▶ B♭4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          <ul class="k-physics-list">
            <li><strong>Kruis (<code>♯</code>):</strong> Verhoogt de toonhoogte met <strong>1 halve toon</strong> (één toets naar rechts). <code>F</code> wordt <code>F♯</code> (Fis).</li>
            <li><strong>Mol (<code>♭</code>):</strong> Verlaagt de toonhoogte met <strong>1 halve toon</strong> (één toets naar links). <code>G</code> wordt <code>G♭</code> (Ges).</li>
            <li><strong>Enharmonische verwisseling:</strong> Op de piano klinken <code>F♯</code> en <code>G♭</code> op precies dezelfde fysieke toets — hun spelling op papier vertelt in welke richting de harmonie oplost.</li>
            <li><strong>Duits vs. internationaal:</strong> In Duitse partituren heet de stamtoon B <strong>H</strong>, terwijl een verlaagde B♭ (Bes) <strong>B</strong> heet! Je kunt beide conventies op elk moment wisselen in <em>App-instellingen</em>.</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Vaste voortekens &amp; van blad lezen</span>
        <span class="k-ratio-chip">Vaste ♯/♭ + ♮</span>
      </div>
      <h4>Wanneer voortekens de hele notenbalk bepalen</h4>
      <p>
        In plaats van voor elke maat een <code>♯</code> of <code>♭</code> te drukken, staan vaste voortekens direct <strong>naast de sleutel</strong> en veranderen ze automatisch die toonnamen in <strong>elk octaaf</strong>, tenzij een herstellingsteken (<code>♮</code>) dat opheft.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Toonsoorten met kruisen (volgorde: F♯ – C♯ – G♯ – D♯ – A♯ – E♯)</h5>
          <p>In <strong>D-majeur (2♯)</strong> klinkt elke genoteerde <code>F</code> als <code>F♯</code> en elke <code>C</code> als <code>C♯</code> — alleen het <code>♮</code> vóór de derde noot brengt de witte toets <code>F</code> terug.</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>Toonsoorten met mollen (volgorde: B♭ – E♭ – A♭ – D♭ – G♭ – C♭)</h5>
          <p>In <strong>Es-majeur (E♭, 3♭)</strong> bepalen <code>B♭</code>, <code>E♭</code> en <code>A♭</code> vanaf het begin de notenbalk en verschuiven ze elke bijbehorende lijn of tussenruimte totdat een herstellingsteken (<code>♮</code>) dat opheft.</p>
        </div>
      </div>
    </article>
  `;
},
  da: function renderNotationReferenceHTML_DA() {
  const staffFn = typeof buildNotationKnowledgeStaffSVG === "function" ? buildNotationKnowledgeStaffSVG : null;
  const trebleAnchorSvg = staffFn ? staffFn("treble", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const bassAnchorSvg = staffFn ? staffFn("bass", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const altoAnchorSvg = staffFn ? staffFn("alto", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const ledgerSvg = staffFn ? staffFn("treble", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const ledgerBassSvg = staffFn ? staffFn("bass", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const accSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 0 },
    { step: 1, accidental: 1 },
    { step: 2, accidental: -1 },
    { step: 4, accidental: 0 },
    { step: 4, accidental: -1 }
  ], { width: 320, showLabels: true }) : "";
  const keySigSharpSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 1 },
    { step: 5, accidental: 1 },
    { step: 1, accidental: 0 }
  ], { width: 300, keySignatureId: "D", showLabels: true }) : "";
  const keySigFlatSvg = staffFn ? staffFn("treble", [
    { step: 4, accidental: -1 },
    { step: 7, accidental: -1 },
    { step: 3, accidental: 0 }
  ], { width: 300, keySignatureId: "Eb", showLabels: true }) : "";
  const octaveBassSvg = staffFn ? staffFn("bass", [-4, 3, 10], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";
  const octaveTrebleSvg = staffFn ? staffFn("treble", [-2, 5, 12], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. 5-linjers nodesystem</span>
        <span class="k-ratio-chip">Linjer &amp; mellemrum</span>
      </div>
      <h4>Sådan læser du tonehøjde og rytme</h4>
      <p>
        Læs noderne <strong>fra venstre mod højre</strong>. Jo højere en node står i nodesystemet, desto lysere er tonen. Nodens form fortæller dig, hvor længe tonen varer i forhold til de andre toner.
      </p>
      <ul class="k-physics-list">
        <li><strong>Tæl altid nedenfra og op:</strong> Hvert nodesystem har <strong>5 linjer</strong> (linje 1 nederst til linje 5 øverst) med <strong>4 mellemrum</strong> imellem.</li>
        <li><strong>Hver anden linje – mellemrum – linje:</strong> Fra hver linje til nærmeste mellemrum går du præcis <strong>én stamtone</strong> op eller ned (<code>C → D → E → F → G → A → H</code>).</li>
        <li><strong>Hvorfor nøgler findes:</strong> Alene har ikke fem linjer tonenavne endnu – <strong>nøglen</strong> låser ét tydelig ankerpunkt til en bestemt linje, så alle omliggende toner falder på plads med det samme.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Tonenavne &amp; oktaver</span>
        <span class="k-ratio-chip" dir="ltr">C2 • C3 • C4 • C5</span>
      </div>
      <h4>Hvilken C? Oktavnumre, enstreget C &amp; c'</h4>
      <p>
        De syv stamtoner <code>C D E F G A H</code> gentager sig over hele klaviaturet. En enkelt bogstav fortæller altså kun <em>hvilken</em> tangent i mønsteret som menes – ikke <em>hvor</em> den ligger. Med oktavtallet peger du ud præcis én tangent: <code>C4</code> er ikke kun en C, det er enstreget C (c').
      </p>
      <ul class="k-physics-list">
        <li><strong>Hver oktav starter på C:</strong> Hvert oktavnummer går fra <code>C</code> til og med <code>H</code> (internationalt <code>B</code>) og hopper først op ved næste C. Derfor ligger <code>H3</code> lige <em>under</em> <code>C4</code>, ikke over.</li>
        <li><strong>Videnskabelig tonenotation:</strong> Enstreget C er <code>C4</code> og kammertonen A er <code>A4</code> = 440 Hz. Én oktav højere er <code>C5</code>, én oktav lavere <code>C3</code>. Klaveret går fra <code>A0</code> til <code>C8</code>.</li>
        <li><strong>Helmholtz-notation (dansk/tysk og ældre fagbøger):</strong> Store bogstaver mod små bogstaver med strøgtegn. <code>C</code> (stor oktav) = C2, <code>c</code> (lille oktav) = C3, <code>c'</code> (enstreget oktav) = C4, <code>c''</code> (tostreget) = C5, <code>c'''</code> (trestreget) = C6. Under stor oktav kommer <code>C₁</code> (kontra, = C1) og <code>C₂</code> (subkontra, = C0).</li>
        <li><strong>Hvorfor store og små bogstaver?</strong> Navnene stammer fra gammel tysk orgeltabulatur: dybe toner blev skrevet med store bogstaver, lysere med små, og hver nye oktav fik et strøg over bogstaven – deraf »enstreget«, »tostreget« osv. Huskeregel for små bogstaver: antal strøg + 3 = oktavnummer.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>F-nøgle: C2, C3, C4</h5>
          <p>Tre C’er med én oktavs afstand: <code>C2</code> på 2. hjælpelinje under, <code>C3</code> i 2. mellemrum og <code>C4</code> på 1. hjælpelinje over.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C2</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ C3</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>G-nøgle: C4, C5, C6</h5>
          <p>G-nøglen fortsætter videre: <code>C4</code> på 1. hjælpelinje under, <code>C5</code> i 3. mellemrum og <code>C6</code> på 2. hjælpelinje over.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ C5</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ C6</button>
          </div>
        </div>
      </div>
      <p><strong>Alle oktaver på klaveret samlet:</strong></p>
      <ul class="k-physics-list">
        <li><strong>Oktav 0</strong> (subkontra, <code>C₂ – H₂</code>): kun de tre dybeste klavertangenter, fra <code>A0</code> (27,5 Hz).</li>
        <li><strong>Oktav 1</strong> (kontra, <code>C₁ – H₁</code>): de dybeste bastoner, f.eks. dybe <code>E1</code> på kontrabas og elbas (41 Hz).</li>
        <li><strong>Oktav 2</strong> (stor, <code>C – H</code>): f.eks. C-strengen på cello og dybe <code>E2</code> på guitar.</li>
        <li><strong>Oktav 3</strong> (lille, <code>c – h</code>): kerneområdet for mandsstemmer; laveste tone på violin er <code>G3</code>.</li>
        <li><strong>Oktav 4</strong> (enstreget, <code>c' – h'</code>): enstreget C og kammertonen <code>A4</code> = 440 Hz.</li>
        <li><strong>Oktav 5</strong> (tostreget, <code>c'' – h''</code>): lyse kvindestemmer, tværfløjte og violin.</li>
        <li><strong>Oktav 6</strong> (trestreget, <code>c''' – h'''</code>): piccolo og højeste soprantoner – Nattens dronning synger op til <code>F6</code>.</li>
        <li><strong>Oktav 7</strong> (firstreget, <code>c'''' – h''''</code>), efterfulgt af kun <code>C8</code>, den lyseste klavertangent.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>I denne app:</strong> Etiketterne under noderne følger dit valg for »Tonenavne« i indstillingerne: »Dansk« viser <code>c'</code>, <code>fis''</code>, <code>H</code>; »Internationalt« viser <code>C4</code>, <code>F♯5</code>, <code>B2</code>.</div>
        <div><strong>Mærk ved keyboards &amp; DAW-er:</strong> Nogle programmer og instrumenter (f.eks. Ableton Live eller Yamaha-keyboards) kalder enstreget C for <code>C3</code> i stedet for <code>C4</code>. MIDI-nummeret er altid entydig: enstreget C er altid node 60.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. De 3 hovednøgler (plus specialnøgler)</span>
        <span class="k-ratio-chip">Diskant • Bas • Alt</span>
      </div>
      <h4>Tre vinduer mod det samme klaviatur</h4>
      <p>
        Den glødende orange linje markerer <strong>ankertonen</strong> til hver nøgle. Fest det ene holdepunkt i hukommelsen, så læser du hurtigt alle andre linjer og mellemrum.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>G-nøgle (G-nøgle)</h5>
          <p>Midtspiralen slynger sig rundt <strong>2. linje nedenfra = g' (G4)</strong>. Standard for sang (sopran/alt), violin, fløjte, trompet, guitar og højre hånd på klaver.</p>
          <p><strong>Huskeregler (nedenfra → op):</strong> Linjer <em>E4 – G4 – H4 – D5 – F5</em> (»En Glad Hund Danser Foxtrot«); mellemrum danner <em>F4 – A4 – C5 – E5</em> (»FACE«).</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Hør ankertone G4</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>F-nøgle (F-nøgle)</h5>
          <p>De to prikker rammer ind <strong>4. linje nedenfra = f (F3)</strong>. Uundværlig for venstre hånd på klaver, cello, kontrabas, elbas, trombone, fagot og dybe stemmer.</p>
          <p><strong>Huskeregler (nedenfra → op):</strong> Linjer <em>G2 – H2 – D3 – F3 – A3</em> (»Glade Hunde Danser For Alle«); mellemrum <em>A2 – C3 – E3 – G3</em> (»Alle Cellister Elsker Grød«).</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Hør ankertone F3</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Altnøgle (C-nøgle)</h5>
          <p>Midtspidsen peger lige på <strong>3. linje (midt i systemet) = enstreget C (c' / C4)</strong>. Hverdagsnøglen for bratsch og klassiske vokal- eller ensemblepartiturer.</p>
          <p><strong>Symmetritrick:</strong> Med <code>C4</code> midt på giver trin opad <em>E4</em> (linje 4) &amp; <em>G4</em> (linje 5), og trin nedad <em>A3</em> (linje 2) &amp; <em>F3</em> (linje 1).</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Hør ankertone C4</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>Den samme enstreget C (C4) binder alle tre nøgler sammen:</strong> I <strong>G-nøgle</strong> hviler C4 på 1. hjælpelinje <em>under</em>; i <strong>altnøgle</strong> sidder den midt på <em>(linje 3)</em>; og i <strong>F-nøgle</strong> svæver den på 1. hjælpelinje <em>over</em>!</div>
        <div><strong>Specialnøgler (blik fremover):</strong> <strong>Tenornøglen</strong> flytter den samme C-nøgle op til 4. linje for høje cello-, fagot- og trombonepartier, mens oktavnøgler (G-nøgle med et lille 8-tal under eller over) transponerer guitar eller piccolo én oktav uden virvar af hjælpelinjer.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Læse op til 3 hjælpelinjer</span>
        <span class="k-ratio-chip">±3 hjælpelinjer</span>
      </div>
      <h4>Læse over og under systemet uden at tælle langsomt</h4>
      <p>
        Når toner stiger over linje 5 eller dykker under linje 1, forlænger korte vandrette streger – kaldt <strong>hjælpelinjer</strong> – nodesystemet kun for disse toner. Denne øvelse dækker op til <strong>3 hjælpelinjer i begge retninger</strong> – kerneområdet du møder i ægte orkester-, band- og klavernoder.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>G-nøgle: ±3 hjælpelinjer</h5>
          <p>Til venstre: 3., 2. &amp; 1. hjælpelinje under (<code>F3 – A3 – C4</code>); i midten: 3. linje <code>H4</code>; til højre: 1., 2. &amp; 3. hjælpelinje over (<code>A5 – C6 – E6</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>F-nøgle: dybde &amp; høje passager</h5>
          <p>Under systemet: 3 hjælpelinjer når via <code>E2 – C2</code> helt ned til dybe <code>A1</code>; over systemet: op forbi enstreget C (<code>C4</code>) til <code>E4</code> og <code>G4</code>.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Lær dig 2 anker-»bøjer« udenfor systemet:</strong> I stedet for at tælle hver streg fra nul hver gang, lær 1. &amp; 2. hjælpelinje udenad (f.eks. <code>C4</code> &amp; <code>A3</code> under G-nøglen; <code>A5</code> &amp; <code>C6</code> over) og læs nabotonerne direkte derfra.</li>
        <li><strong>Se efter spring fra linje til linje og mellemrum til mellemrum:</strong> At hoppe lige fra én hjælpelinje til næste spænder altid over en <strong>terts</strong> (præcis som når man stabler treklange!).</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Fortegn &amp; notationssystemer</span>
        <span class="k-ratio-chip">♯ • ♭ • H vs. B</span>
      </div>
      <h4>Sorte tangenter, enharmonik &amp; nordisk vs. international skrivemåde</h4>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${accSvg}
          <div class="k-btn-row" style="margin-top:0.25rem;">
            <button type="button" class="btn-tool" data-play-solo-note="F4">▶ F4</button>
            <button type="button" class="btn-tool" data-play-solo-note="F#4">▶ F♯4 / G♭4</button>
            <button type="button" class="btn-tool" data-play-solo-note="Bb4">▶ B4 (B♭4)</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          <ul class="k-physics-list">
            <li><strong>Kryds (<code>♯</code>):</strong> Hæver tonen med <strong>1 halvtone</strong> (én tangent mod højre). <code>F</code> bliver <code>F♯</code> (Fis).</li>
            <li><strong>B-fortegn (<code>♭</code>):</strong> Sænker tonen med <strong>1 halvtone</strong> (én tangent mod venstre). <code>G</code> bliver <code>G♭</code> (Ges).</li>
            <li><strong>Enharmonisk forveksling:</strong> På klaveret klinger <code>F♯</code> og <code>G♭</code> på præcis samme tangent – skrivemåden på papiret viser hvilken retning harmonien løser sig op i.</li>
            <li><strong>H eller B?</strong> I traditionel dansk notation hedder stamtonen <strong>H</strong>. Sænker du den en halvtone, får du <strong>B</strong>. Internationalt skrives de to toner <code>B</code> og <code>B♭</code>. Du kan skifte mellem systemerne under <em>Indstillinger</em>.</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Faste fortegn &amp; bladlæsning</span>
        <span class="k-ratio-chip">Faste ♯/♭ + ♮</span>
      </div>
      <h4>Når fortegn styrer hele nodesystemet</h4>
      <p>
        I stedet for at trykke <code>♯</code> eller <code>♭</code> foran hver takt står faste fortegn lige <strong>ved nøglen</strong> og ændrer automatisk disse toner i <strong>hver oktav</strong>, helt til et opløsningstegn (<code>♮</code>) ophæver det.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Krysstonearter (rækkefølge: Fis – Cis – Gis – Dis – Ais – Eis)</h5>
          <p>I <strong>d-dur (2♯)</strong> klinger hver noteret <code>F</code> som <code>Fis</code> og hver <code>C</code> som <code>Cis</code> – kun opløsningstegnet <code>♮</code> foran den tredje node henter tilbage den hvide tangent <code>F</code>.</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>B-tonearter (rækkefølge: B – Es – As – Des – Ges – Ces)</h5>
          <p>I <strong>es-dur (E♭, 3♭)</strong> styrer <code>B</code>, <code>Es</code> og <code>As</code> nodesystemet fra starten og sænker hver tilhørende linje eller mellemrum til et opløsningstegn (<code>♮</code>) ophæver det.</p>
        </div>
      </div>
    </article>
  `;
},
  no: function renderNotationReferenceHTML_NO() {
  const staffFn = typeof buildNotationKnowledgeStaffSVG === "function" ? buildNotationKnowledgeStaffSVG : null;
  const trebleAnchorSvg = staffFn ? staffFn("treble", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const bassAnchorSvg = staffFn ? staffFn("bass", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const altoAnchorSvg = staffFn ? staffFn("alto", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const ledgerSvg = staffFn ? staffFn("treble", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const ledgerBassSvg = staffFn ? staffFn("bass", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const accSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 0 },
    { step: 1, accidental: 1 },
    { step: 2, accidental: -1 },
    { step: 4, accidental: 0 },
    { step: 4, accidental: -1 }
  ], { width: 320, showLabels: true }) : "";
  const keySigSharpSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 1 },
    { step: 5, accidental: 1 },
    { step: 1, accidental: 0 }
  ], { width: 300, keySignatureId: "D", showLabels: true }) : "";
  const keySigFlatSvg = staffFn ? staffFn("treble", [
    { step: 4, accidental: -1 },
    { step: 7, accidental: -1 },
    { step: 3, accidental: 0 }
  ], { width: 300, keySignatureId: "Eb", showLabels: true }) : "";
  const octaveBassSvg = staffFn ? staffFn("bass", [-4, 3, 10], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";
  const octaveTrebleSvg = staffFn ? staffFn("treble", [-2, 5, 12], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. 5-linjers notesystem</span>
        <span class="k-ratio-chip">Linjer &amp; mellomrom</span>
      </div>
      <h4>Hvordan tonehøyde &amp; tid festes på papiret</h4>
      <p>
        Standardnotasjon fungerer som en musikalsk graf: den <strong>loddrette aksen</strong> viser tonehøyden (høyere på siden = høyere frekvens, lavere = dypere tone), mens den <strong>vannrette aksen</strong> går gjennom tiden fra venstre mot høyre.
      </p>
      <ul class="k-physics-list">
        <li><strong>Tell alltid nedenfra og opp:</strong> Hvert notesystem har <strong>5 linjer</strong> (linje 1 nederst til linje 5 øverst) med <strong>4 mellomrom</strong> imellom.</li>
        <li><strong>Annenhver linje – mellomrom – linje:</strong> Fra hver linje til nærmeste mellomrom går du nøyaktig <strong>én stamtone</strong> opp eller ned (<code>C → D → E → F → G → A → H</code>).</li>
        <li><strong>Hvorfor nøkler finnes:</strong> Alene har ikke fem linjer tonenavn ennå – <strong>nøkkelen</strong> låser ett tydelig ankerpunkt til en bestemt linje, så alle omliggende toner faller på plass med én gang.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Tonenavn &amp; oktaver</span>
        <span class="k-ratio-chip" dir="ltr">C2 • C3 • C4 • C5</span>
      </div>
      <h4>Hvilken C? Oktavnumre, enstrøken C &amp; c'</h4>
      <p>
        De sju stamtonene <code>C D E F G A H</code> gjentar seg over hele klaviaturet. En enkelt bokstav forteller altså bare <em>hvilken</em> tangent i mønsteret som menes – ikke <em>hvor</em> den ligger. Med oktavtallet peker du ut nøyaktig én tangent: <code>C4</code> er ikke bare en C, det er enstrøken C (c').
      </p>
      <ul class="k-physics-list">
        <li><strong>Hver oktav starter på C:</strong> Hvert oktavnummer går fra <code>C</code> til og med <code>H</code> (internasjonalt <code>B</code>) og hopper først opp ved neste C. Derfor ligger <code>H3</code> rett <em>under</em> <code>C4</code>, ikke over.</li>
        <li><strong>Vitenskapelig tonenotasjon:</strong> Enstrøken C er <code>C4</code> og kammertonen A er <code>A4</code> = 440 Hz. Én oktav høyere er <code>C5</code>, én oktav lavere <code>C3</code>. Pianoet går fra <code>A0</code> til <code>C8</code>.</li>
        <li><strong>Helmholtz-notasjon (norsk/tysk og eldre fagbøker):</strong> Store bokstaver mot små bokstaver med strøktegn. <code>C</code> (stor oktav) = C2, <code>c</code> (lille oktav) = C3, <code>c'</code> (enstrøken oktav) = C4, <code>c''</code> (tostrøken) = C5, <code>c'''</code> (trestrøken) = C6. Under stor oktav kommer <code>C₁</code> (kontra, = C1) og <code>C₂</code> (subkontra, = C0).</li>
        <li><strong>Hvorfor store og små bokstaver?</strong> Navnene stammer fra gammel tysk orgeltabulatur: dype toner ble skrevet med store bokstaver, lysere med små, og hver nye oktav fikk et strøk over bokstaven – derav «enstrøken», «tostrøken» osv. Huskeregel for små bokstaver: antall strøk + 3 = oktavnummer.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>Bassnøkkel: C2, C3, C4</h5>
          <p>Tre C-er med én oktavs avstand: <code>C2</code> på 2. hjelpelinje under, <code>C3</code> i 2. mellomrom og <code>C4</code> på 1. hjelpelinje over.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C2</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ C3</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>Diskantnøkkel: C4, C5, C6</h5>
          <p>Diskantnøkkelen fortsetter videre: <code>C4</code> på 1. hjelpelinje under, <code>C5</code> i 3. mellomrom og <code>C6</code> på 2. hjelpelinje over.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ C5</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ C6</button>
          </div>
        </div>
      </div>
      <p><strong>Alle oktavene på pianoet samlet:</strong></p>
      <ul class="k-physics-list">
        <li><strong>Oktav 0</strong> (subkontra, <code>C₂ – H₂</code>): bare de tre dypeste pianotangentene, fra <code>A0</code> (27,5 Hz).</li>
        <li><strong>Oktav 1</strong> (kontra, <code>C₁ – H₁</code>): de dypeste basstonene, f.eks. dype <code>E1</code> på kontrabass og elbass (41 Hz).</li>
        <li><strong>Oktav 2</strong> (stor, <code>C – H</code>): f.eks. C-strengen på cello og dype <code>E2</code> på gitar.</li>
        <li><strong>Oktav 3</strong> (lille, <code>c – h</code>): kjerneområdet for mannsstemmer; laveste tone på fiolin er <code>G3</code>.</li>
        <li><strong>Oktav 4</strong> (enstrøken, <code>c' – h'</code>): enstrøken C og kammertonen <code>A4</code> = 440 Hz.</li>
        <li><strong>Oktav 5</strong> (tostrøken, <code>c'' – h''</code>): lyse kvinnestemmer, tverrfløyte og fiolin.</li>
        <li><strong>Oktav 6</strong> (trestrøken, <code>c''' – h'''</code>): pikkolo og høyeste soprantoner – Nattens dronning synger opp til <code>F6</code>.</li>
        <li><strong>Oktav 7</strong> (firstrøken, <code>c'''' – h''''</code>), etterfulgt av bare <code>C8</code>, den lyseste pianotangenten.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>I denne appen:</strong> Etikettene under notene følger valget ditt for «Tonenavn» i innstillingene: «Norsk» viser <code>c'</code>, <code>fiss''</code>, <code>H</code>; «Internasjonalt» viser <code>C4</code>, <code>F♯5</code>, <code>B2</code>.</div>
        <div><strong>Merk ved keyboards &amp; DAW-er:</strong> Noen programmer og instrumenter (f.eks. Ableton Live eller Yamaha-keyboards) kaller enstrøken C for <code>C3</code> i stedet for <code>C4</code>. MIDI-nummeret er alltid entydig: enstrøken C er alltid note 60.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. De 3 hovednøklene (pluss spesialnøkler)</span>
        <span class="k-ratio-chip">Diskant • Bass • Alt</span>
      </div>
      <h4>Tre vinduer mot det samme klaviaturet</h4>
      <p>
        Den glødende oransje linjen markerer <strong>ankertonen</strong> til hver nøkkel. Fest det ene holdepunktet i minnet, så leser du raskt alle andre linjer og mellomrom.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>Diskantnøkkel (G-nøkkel)</h5>
          <p>Midtspiralen slynger seg rundt <strong>2. linje nedenfra = g' (G4)</strong>. Standard for sang (sopran/alt), fiolin, fløyte, trompet, gitar og høyre hånd på piano.</p>
          <p><strong>Huskeregler (nedenfra → opp):</strong> Linjer <em>E4 – G4 – H4 – D5 – F5</em> («En God Hund Drikker Friskt»); mellomrom danner <em>F4 – A4 – C5 – E5</em> («FACE»).</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Hør ankertone G4</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>Bassnøkkel (F-nøkkel)</h5>
          <p>De to prikkene rammer inn <strong>4. linje nedenfra = f (F3)</strong>. Uunnværlig for venstre hånd på piano, cello, kontrabass, elbass, trombone, fagott og dype stemmer.</p>
          <p><strong>Huskeregler (nedenfra → opp):</strong> Linjer <em>G2 – H2 – D3 – F3 – A3</em> («Gode Hunder Danser For Alle»); mellomrom <em>A2 – C3 – E3 – G3</em> («Alle Cellister Elsker Grøt»).</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Hør ankertone F3</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Altnøkkel (C-nøkkel)</h5>
          <p>Midtspissen peker rett på <strong>3. linje (midt i systemet) = enstrøken C (c' / C4)</strong>. Hverdagsnøkkelen for bratsj og klassiske vokal- eller ensemblepartiturer.</p>
          <p><strong>Symmetritriks:</strong> Med <code>C4</code> midt på gir steg oppover <em>E4</em> (linje 4) &amp; <em>G4</em> (linje 5), og steg nedover <em>A3</em> (linje 2) &amp; <em>F3</em> (linje 1).</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Hør ankertone C4</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>Den samme enstrøken C (C4) binder alle tre nøklene sammen:</strong> I <strong>diskantnøkkel</strong> hviler C4 på 1. hjelpelinje <em>under</em>; i <strong>altnøkkel</strong> sitter den midt på <em>(linje 3)</em>; og i <strong>bassnøkkel</strong> svever den på 1. hjelpelinje <em>over</em>!</div>
        <div><strong>Spesialnøkler (blikk fremover):</strong> <strong>Tenornøkkelen</strong> flytter den samme C-nøkkelen opp til 4. linje for høye cello-, fagott- og trombonepartier, mens oktavnøkler (diskantnøkkel med et lite 8-tall under eller over) transponerer gitar eller pikkolo én oktav uten virvar av hjelpelinjer.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Lese opptil 3 hjelpelinjer</span>
        <span class="k-ratio-chip">±3 hjelpelinjer</span>
      </div>
      <h4>Lese over og under systemet uten å telle sakte</h4>
      <p>
        Når toner stiger over linje 5 eller dykker under linje 1, forlenger korte vannrette streker – kalt <strong>hjelpelinjer</strong> – notesystemet bare for disse tonene. Denne treneren dekker opptil <strong>3 hjelpelinjer i begge retninger</strong> – kjerneområdet du møter i ekte orkester-, band- og pianonoter.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>Diskantnøkkel: ±3 hjelpelinjer</h5>
          <p>Til venstre: 3., 2. &amp; 1. hjelpelinje under (<code>F3 – A3 – C4</code>); i midten: 3. linje <code>H4</code>; til høyre: 1., 2. &amp; 3. hjelpelinje over (<code>A5 – C6 – E6</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>Bassnøkkel: dybde &amp; høye passasjer</h5>
          <p>Under systemet: 3 hjelpelinjer når via <code>E2 – C2</code> helt ned til dype <code>A1</code>; over systemet: opp forbi enstrøken C (<code>C4</code>) til <code>E4</code> og <code>G4</code>.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Lær deg 2 anker-«bøyer» utenfor systemet:</strong> I stedet for å telle hver strek fra null hver gang, lær 1. &amp; 2. hjelpelinje utenat (f.eks. <code>C4</code> &amp; <code>A3</code> under diskantnøkkelen; <code>A5</code> &amp; <code>C6</code> over) og les nabotonene direkte derfra.</li>
        <li><strong>Se etter sprang fra linje til linje og mellomrom til mellomrom:</strong> Å hoppe rett fra én hjelpelinje til neste spenner alltid over en <strong>ters</strong> (akkurat som når man stabler treklanger!).</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Fortegn &amp; notasjonssystemer</span>
        <span class="k-ratio-chip">♯ • ♭ • H vs. B</span>
      </div>
      <h4>Svarte tangenter, enharmonikk &amp; nordisk vs. internasjonal skrivemåte</h4>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${accSvg}
          <div class="k-btn-row" style="margin-top:0.25rem;">
            <button type="button" class="btn-tool" data-play-solo-note="F4">▶ F4</button>
            <button type="button" class="btn-tool" data-play-solo-note="F#4">▶ F♯4 / G♭4</button>
            <button type="button" class="btn-tool" data-play-solo-note="Bb4">▶ B4 (B♭4)</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          <ul class="k-physics-list">
            <li><strong>Kryss (<code>♯</code>):</strong> Hever tonen med <strong>1 halvtone</strong> (én tangent mot høyre). <code>F</code> blir <code>F♯</code> (Fiss).</li>
            <li><strong>B-fortegn (<code>♭</code>):</strong> Senker tonen med <strong>1 halvtone</strong> (én tangent mot venstre). <code>G</code> blir <code>G♭</code> (Gess).</li>
            <li><strong>Enharmonisk forveksling:</strong> På pianoet klinger <code>F♯</code> og <code>G♭</code> på nøyaktig samme tangent – skrivemåten på papiret viser hvilken retning harmonien løser seg opp i.</li>
            <li><strong>Nordisk/tysk vs. internasjonalt:</strong> I norsk og tysk tradisjon heter stamtonen <strong>H</strong>, mens senket H heter <strong>B</strong> (internasjonalt kalles disse <code>B</code> og <code>B♭</code>)! Du kan bytte mellom begge systemene når som helst under <em>Innstillinger</em>.</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Faste fortegn &amp; bladlesing</span>
        <span class="k-ratio-chip">Faste ♯/♭ + ♮</span>
      </div>
      <h4>Når fortegn styrer hele notesystemet</h4>
      <p>
        I stedet for å trykke <code>♯</code> eller <code>♭</code> foran hver takt står faste fortegn rett <strong>ved nøkkelen</strong> og endrer automatisk disse tonene i <strong>hver oktav</strong>, helt til et oppløsningstegn (<code>♮</code>) opphever det.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Krysstonearter (rekkefølge: Fiss – Ciss – Giss – Diss – Aiss – Eiss)</h5>
          <p>I <strong>D-dur (2♯)</strong> klinger hver notert <code>F</code> som <code>Fiss</code> og hver <code>C</code> som <code>Ciss</code> – bare oppløsningstegnet <code>♮</code> foran den tredje noten henter tilbake den hvite tangenten <code>F</code>.</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>B-tonearter (rekkefølge: B – Ess – Ass – Dess – Gess – Cess)</h5>
          <p>I <strong>Ess-dur (E♭, 3♭)</strong> styrer <code>B</code>, <code>Ess</code> og <code>Ass</code> notesystemet fra starten og senker hver tilhørende linje eller mellomrom til et oppløsningstegn (<code>♮</code>) opphever det.</p>
        </div>
      </div>
    </article>
  `;
},
  fr: function renderNotationReferenceHTML_FR() {
  const staffFn = typeof buildNotationKnowledgeStaffSVG === "function" ? buildNotationKnowledgeStaffSVG : null;
  const trebleAnchorSvg = staffFn ? staffFn("treble", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const bassAnchorSvg = staffFn ? staffFn("bass", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const altoAnchorSvg = staffFn ? staffFn("alto", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const ledgerSvg = staffFn ? staffFn("treble", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const ledgerBassSvg = staffFn ? staffFn("bass", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const accSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 0 },
    { step: 1, accidental: 1 },
    { step: 2, accidental: -1 },
    { step: 4, accidental: 0 },
    { step: 4, accidental: -1 }
  ], { width: 320, showLabels: true }) : "";
  const keySigSharpSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 1 },
    { step: 5, accidental: 1 },
    { step: 1, accidental: 0 }
  ], { width: 300, keySignatureId: "D", showLabels: true }) : "";
  const keySigFlatSvg = staffFn ? staffFn("treble", [
    { step: 4, accidental: -1 },
    { step: 7, accidental: -1 },
    { step: 3, accidental: 0 }
  ], { width: 300, keySignatureId: "Eb", showLabels: true }) : "";
  const octaveBassSvg = staffFn ? staffFn("bass", [-4, 3, 10], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";
  const octaveTrebleSvg = staffFn ? staffFn("treble", [-2, 5, 12], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. La portée à 5 lignes</span>
        <span class="k-ratio-chip">Lignes &amp; Interlignes</span>
      </div>
      <h4>Comment la musique devient lisible sur le papier</h4>
      <p>
        La partition fonctionne comme un repère géométrique : l’<strong>axe vertical</strong> représente la hauteur (plus haut = plus aigu, plus bas = plus grave) et l’<strong>axe horizontal</strong> fait défiler le temps de gauche à droite.
      </p>
      <ul class="k-physics-list">
        <li><strong>Toujours compter de bas en haut :</strong> Une portée comporte <strong>5 lignes</strong> (1re en bas jusqu’à la 5e en haut) et <strong>4 interlignes</strong> entre elles.</li>
        <li><strong>Alternance ligne – interligne :</strong> Passer d’une ligne à l’interligne voisin correspond toujours à avancer d’<strong>une seule marche diatonique</strong> (<code>C → D → E → F → G → A → B</code> / Do à Si).</li>
        <li><strong>Pourquoi la clé est indispensable :</strong> Sans clé, les lignes sont muettes : c’est elle qui fixe une <em>note de référence précise</em> sur l’une des lignes.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Noms de notes &amp; octaves</span>
        <span class="k-ratio-chip" dir="ltr">C3 • C4 • C5</span>
      </div>
      <h4>Quel do ? Numéros d’octave &amp; do central</h4>
      <p>
        Les sept notes <code>do ré mi fa sol la si</code> (<code>C D E F G A B</code>) se répètent sur tout le clavier. Le nom seul indique donc <em>quelle</em> touche du motif est visée, mais pas <em>où</em> elle se trouve. Avec le numéro d’octave, on désigne une seule touche : <code>C4</code> n’est pas n’importe quel do, c’est le do central du piano.
      </p>
      <ul class="k-physics-list">
        <li><strong>Une octave commence toujours sur do :</strong> chaque numéro va de <code>do</code> à <code>si</code> et ne change qu’au do suivant. Le si juste <em>en dessous</em> de <code>C4</code> est donc <code>B3</code>.</li>
        <li><strong>Notation internationale (scientifique) :</strong> le do central est <code>C4</code>, le la du diapason <code>A4</code> = 440 Hz. Une octave plus haut : <code>C5</code>, une octave plus bas : <code>C3</code>. Le piano va de <code>A0</code> à <code>C8</code>.</li>
        <li><strong>Attention, convention franco-belge :</strong> en France et en Belgique, on numérote souvent une octave plus bas. Le do central s’y appelle <em>do3</em> et le la du diapason <em>la3</em>. <code>C4</code> et <em>do3</em> désignent donc la même touche.</li>
        <li><strong>Notation allemande (Helmholtz) :</strong> majuscules, minuscules et apostrophes. <code>C</code> (grande octave) = C2, <code>c</code> (petite octave) = C3, <code>c'</code> = C4, <code>c''</code> = C5, <code>c'''</code> = C6. Plus bas : <code>C₁</code> (contre-octave, = C1) et <code>C₂</code> (= C0). Ces noms viennent de l’ancienne tablature d’orgue allemande, où l’on traçait un trait au-dessus de la lettre pour chaque octave plus haute.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>Clé de fa : C2, C3, C4</h5>
          <p>Trois do à l’octave : <code>C2</code> sur la 2ᵉ ligne supplémentaire en dessous, <code>C3</code> dans le 2ᵉ interligne et <code>C4</code> sur la 1ʳᵉ ligne supplémentaire au-dessus.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C2</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ C3</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>Clé de sol : C4, C5, C6</h5>
          <p>La clé de sol prend le relais : <code>C4</code> sur la 1ʳᵉ ligne supplémentaire en dessous, <code>C5</code> dans le 3ᵉ interligne et <code>C6</code> sur la 2ᵉ ligne supplémentaire au-dessus.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ C5</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ C6</button>
          </div>
        </div>
      </div>
      <p><strong>Toutes les octaves du piano en un coup d’œil :</strong></p>
      <ul class="k-physics-list">
        <li><strong>Octave 0</strong> (<code>C₂ – B₂</code>) : seulement les trois touches les plus graves du piano, à partir de <code>A0</code> (27,5 Hz).</li>
        <li><strong>Octave 1</strong> (contre-octave, <code>C₁ – B₁</code>) : les basses les plus profondes, p. ex. le <code>E1</code> grave de la contrebasse et de la basse électrique (41 Hz).</li>
        <li><strong>Octave 2</strong> (grande octave, <code>C – B</code>) : p. ex. la corde de do du violoncelle et le mi grave (<code>E2</code>) de la guitare.</li>
        <li><strong>Octave 3</strong> (petite octave, <code>c – b</code>) : le cœur des voix d’hommes ; la note la plus grave du violon est <code>G3</code>.</li>
        <li><strong>Octave 4</strong> (<code>c' – b'</code>) : le do central et le la du diapason <code>A4</code> = 440 Hz.</li>
        <li><strong>Octave 5</strong> (<code>c'' – b''</code>) : voix de femmes aiguës, flûte et violon.</li>
        <li><strong>Octave 6</strong> (<code>c''' – b'''</code>) : piccolo et suraigus de soprano – la Reine de la Nuit monte jusqu’au <code>F6</code>.</li>
        <li><strong>Octave 7</strong> (<code>c'''' – b''''</code>), suivie seulement du <code>C8</code>, la touche la plus aiguë du piano.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>Dans cette app :</strong> les noms sous les notes suivent ton réglage « Notation des hauteurs » dans les paramètres de l’app : « International » affiche <code>C4</code>, <code>F♯5</code>, <code>B2</code> ; « Allemand » affiche <code>c'</code>, <code>fis''</code>, <code>H</code>.</div>
        <div><strong>Attention avec les claviers &amp; DAW :</strong> certains logiciels et instruments (p. ex. Ableton Live ou les claviers Yamaha) appellent le do central <code>C3</code> au lieu de <code>C4</code>. Le numéro MIDI ne trompe pas : le do central est toujours la note 60.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Les 3 clés principales (et clés spéciales)</span>
        <span class="k-ratio-chip">Sol • Fa • Ut 3</span>
      </div>
      <h4>Trois regards sur le même clavier</h4>
      <p>
        La ligne surlignée en orange indique le <strong>point d’ancrage</strong> exact de chaque clé. Retiens ce repère unique pour déduire toutes les notes voisines en un instant.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>Clé de Sol (G)</h5>
          <p>Sa boucle centrale encercle la <strong>2e ligne = Sol4 (G4)</strong>. Standard pour le chant (soprano/alto), le violon, la flûte, la trompette, la guitare et la main droite du piano.</p>
          <p><strong>Repères (bas → haut) :</strong> Lignes <em>Mi – Sol – Si – Ré – Fa</em> ; Interlignes <em>Fa – La – Do – Mi</em>.</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Écouter l’ancrage G4</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>Clé de Fa (F)</h5>
          <p>Les deux points encadrent la <strong>4e ligne = Fa3 (F3)</strong>. Incontournable pour la main gauche du piano, le violoncelle, la contrebasse, la basse, le trombone et les voix graves.</p>
          <p><strong>Repères (bas → haut) :</strong> Lignes <em>Sol – Si – Ré – Fa – La</em> ; Interlignes <em>La – Do – Mi – Sol</em>.</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Écouter l’ancrage F3</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Clé d’Ut 3e ligne (Alto)</h5>
          <p>Son cœur pointe droit sur la <strong>3e ligne (centrale) = Do central (C4)</strong>. Clé naturelle de l’alto (orchestre) et de nombreuses partitions polyphoniques.</p>
          <p><strong>Astuce de symétrie :</strong> <code>C4</code> au centre place <em>Mi</em> (4e) et <em>Sol</em> (5e) au-dessus, et <em>La</em> (2e) puis <em>Fa</em> (1re) juste en dessous.</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Écouter l’ancrage C4</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>Le même Do central (C4) relie les trois clés :</strong> En <strong>clé de Sol</strong>, il est sur la 1re ligne supplémentaire <em>en bas</em> ; en <strong>clé d’Ut 3</strong>, pile au <em>centre (3e ligne)</em> ; en <strong>clé de Fa</strong>, sur la 1re ligne supplémentaire <em>en haut</em> !</div>
        <div><strong>Clés spéciales (Aperçu) :</strong> La <strong>clé d’Ut 4 (Ténor)</strong> place le même Do central sur la 4e ligne pour les passages aigus du violoncelle, du basson ou du trombone, tandis que les clés octaviantes (clé de sol avec un petit 8 dessous ou dessus) évitent l’empilement de lignes pour la guitare ou le piccolo.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Jusqu’à 3 lignes supplémentaires</span>
        <span class="k-ratio-chip">±3 lignes suppl.</span>
      </div>
      <h4>Lire haut et bas sans jamais compter une par une</h4>
      <p>
        Lorsque la mélodie sort des 5 lignes, de courts traits appelés <strong>lignes supplémentaires</strong> prolongent localement la portée. Tu travailles ici jusqu’à <strong>3 lignes supplémentaires en haut et en bas</strong> — la tessiture réelle des partitions d’orchestre et de piano.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>Clé de Sol : ±3 lignes supplémentaires</h5>
          <p>À gauche : 3e, 2e et 1re lignes dessous (<code>F3 – A3 – C4</code>) ; au centre : <code>B4</code> ; à droite : 1re, 2e et 3e lignes dessus (<code>A5 – C6 – E6</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>Clé de Fa : graves profonds &amp; aigu mélodique</h5>
          <p>Vers le bas : 3 lignes descendent jusqu’à <code>A1</code> ; vers le haut : le Do central (<code>C4</code>) ouvre jusqu’à <code>E4</code> et <code>G4</code>.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Mémorise 2 balises hors portée :</strong> Fixe la 1re et la 2e ligne supplémentaire (ex. <code>C4</code> et <code>A3</code> sous la clé de Sol, <code>A5</code> et <code>C6</code> au-dessus) pour identifier instantanément chaque degré voisin.</li>
        <li><strong>Repère les sauts de tierce :</strong> Passer directement d’une ligne supplémentaire à la suivante saute toujours une <strong>tierce</strong> (principe des accords empilés).</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Altérations &amp; Systèmes de noms</span>
        <span class="k-ratio-chip">♯ • ♭ • B vs H</span>
      </div>
      <h4>Touches noires, enharmonie &amp; particularité allemande</h4>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${accSvg}
          <div class="k-btn-row" style="margin-top:0.25rem;">
            <button type="button" class="btn-tool" data-play-solo-note="F4">▶ F4</button>
            <button type="button" class="btn-tool" data-play-solo-note="F#4">▶ F♯4 / G♭4</button>
            <button type="button" class="btn-tool" data-play-solo-note="Bb4">▶ B♭4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          <ul class="k-physics-list">
            <li><strong>Dièse (<code>♯</code>) :</strong> Monte la note d’<strong>1 demi-ton</strong> (une touche à droite). <code>F</code> devient <code>F♯</code>.</li>
            <li><strong>Bémol (<code>♭</code>) :</strong> Abaisse la note d’<strong>1 demi-ton</strong> (une touche à gauche). <code>G</code> devient <code>G♭</code>.</li>
            <li><strong>Enharmonie :</strong> Sur un clavier, <code>F♯</code> et <code>G♭</code> frappent exactement la même touche noire — seule leur fonction harmonique change l’écriture.</li>
            <li><strong>Attention notation allemande :</strong> En notation allemande, la note blanche <em>Si (B)</em> s’écrit <strong>H</strong>, et le <em>Si♭ (B♭)</em> s’écrit <strong>B</strong> ! Bascule facilement entre les deux systèmes dans les <em>Réglages de l’application</em>.</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Armures &amp; Lecture à vue</span>
        <span class="k-ratio-chip">Armure ♯/♭ + ♮</span>
      </div>
      <h4>Quand les altérations s’appliquent à toute la portée</h4>
      <p>
        Plutôt que de réécrire un <code>♯</code> ou un <code>♭</code> devant chaque note, l’armure placée <strong>juste après la clé</strong> modifie automatiquement ces degrés dans <strong>toutes les octaves</strong> jusqu’à l’arrivée d’un bécarre (<code>♮</code>).
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Tonalités à dièses (Ordre : Fa – Do – Sol – Ré – La – Mi)</h5>
          <p>En <strong>Ré majeur (2♯)</strong>, chaque <code>Fa</code> devient <code>Fa♯</code> et chaque <code>Do</code> devient <code>Do♯</code> — seul le bécarre (<code>♮</code>) devant la 3e note rétablit le Fa naturel.</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>Tonalités à bémols (Ordre : Si – Mi – La – Ré – Sol – Do)</h5>
          <p>En <strong>Mi♭ majeur (3♭)</strong>, <code>Si♭</code>, <code>Mi♭</code> et <code>La♭</code> gouvernent toute la portée dès le début jusqu’à l’apparition éventuelle d’un bécarre (<code>♮</code>).</p>
        </div>
      </div>
    </article>
  `;
},
  es: function renderNotationReferenceHTML_ES() {
  const staffFn = typeof buildNotationKnowledgeStaffSVG === "function" ? buildNotationKnowledgeStaffSVG : null;
  const trebleAnchorSvg = staffFn ? staffFn("treble", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const bassAnchorSvg = staffFn ? staffFn("bass", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const altoAnchorSvg = staffFn ? staffFn("alto", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const ledgerSvg = staffFn ? staffFn("treble", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const ledgerBassSvg = staffFn ? staffFn("bass", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const accSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 0 },
    { step: 1, accidental: 1 },
    { step: 2, accidental: -1 },
    { step: 4, accidental: 0 },
    { step: 4, accidental: -1 }
  ], { width: 320, showLabels: true }) : "";
  const keySigSharpSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 1 },
    { step: 5, accidental: 1 },
    { step: 1, accidental: 0 }
  ], { width: 300, keySignatureId: "D", showLabels: true }) : "";
  const keySigFlatSvg = staffFn ? staffFn("treble", [
    { step: 4, accidental: -1 },
    { step: 7, accidental: -1 },
    { step: 3, accidental: 0 }
  ], { width: 300, keySignatureId: "Eb", showLabels: true }) : "";
  const octaveBassSvg = staffFn ? staffFn("bass", [-4, 3, 10], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";
  const octaveTrebleSvg = staffFn ? staffFn("treble", [-2, 5, 12], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. El pentagrama de 5 líneas</span>
        <span class="k-ratio-chip">Líneas &amp; espacios</span>
      </div>
      <h4>Cómo la música se vuelve legible sobre el papel</h4>
      <p>
        La partitura funciona como un sistema de coordenadas: el <strong>eje vertical</strong> representa la altura (más arriba = más agudo, más abajo = más grave) y el <strong>eje horizontal</strong> hace avanzar el tiempo de izquierda a derecha.
      </p>
      <ul class="k-physics-list">
        <li><strong>Contar siempre de abajo arriba:</strong> Un pentagrama tiene <strong>5 líneas</strong> (la 1.ª abajo hasta la 5.ª arriba) y <strong>4 espacios</strong> entre ellas.</li>
        <li><strong>Alternancia línea – espacio:</strong> Pasar de una línea al espacio vecino equivale siempre a avanzar <strong>un solo escalón diatónico</strong> (<code>C → D → E → F → G → A → B</code> / Do a Si).</li>
        <li><strong>Por qué la clave es imprescindible:</strong> Sin clave, las líneas están mudas: es la clave la que fija una <em>nota de referencia precisa</em> en una de las líneas.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Nombres de notas &amp; octavas</span>
        <span class="k-ratio-chip" dir="ltr">C3 • C4 • C5</span>
      </div>
      <h4>¿Qué do? Números de octava &amp; do central</h4>
      <p>
        Las siete notas <code>do re mi fa sol la si</code> (<code>C D E F G A B</code>) se repiten a lo largo de todo el teclado. Por eso el nombre solo indica <em>qué</em> tecla del patrón se busca, pero no <em>dónde</em> está. Con el número de octava se fija una única tecla: <code>C4</code> no es un do cualquiera, sino el do central del piano.
      </p>
      <ul class="k-physics-list">
        <li><strong>Cada octava empieza en do:</strong> cada número va de <code>do</code> a <code>si</code> y solo cambia en el siguiente do. Por eso el si justo <em>debajo</em> de <code>C4</code> es <code>B3</code>.</li>
        <li><strong>Notación científica (internacional):</strong> el do central es <code>C4</code> y el la de afinación <code>A4</code> = 440 Hz. Una octava más arriba: <code>C5</code>; una más abajo: <code>C3</code>. El piano va de <code>A0</code> a <code>C8</code>.</li>
        <li><strong>Ojo con la numeración franco-belga:</strong> en algunos países (también en muchos conservatorios de España) se numera una octava más abajo. Allí el do central se llama <em>do3</em> y el la de afinación <em>la3</em>. <code>C4</code> y <em>do3</em> son la misma tecla.</li>
        <li><strong>Notación alemana (Helmholtz):</strong> mayúsculas, minúsculas y comillas. <code>C</code> (octava grande) = C2, <code>c</code> (octava pequeña) = C3, <code>c'</code> = C4, <code>c''</code> = C5, <code>c'''</code> = C6. Más abajo: <code>C₁</code> (contraoctava, = C1) y <code>C₂</code> (= C0). Estos nombres vienen de la antigua tablatura de órgano alemana, donde se trazaba una raya sobre la letra por cada octava más aguda.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>Clave de fa: C2, C3, C4</h5>
          <p>Tres do a distancia de octava: <code>C2</code> en la 2.ª línea adicional inferior, <code>C3</code> en el 2.º espacio y <code>C4</code> en la 1.ª línea adicional superior.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C2</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ C3</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>Clave de sol: C4, C5, C6</h5>
          <p>La clave de sol continúa: <code>C4</code> en la 1.ª línea adicional inferior, <code>C5</code> en el 3.er espacio y <code>C6</code> en la 2.ª línea adicional superior.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ C5</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ C6</button>
          </div>
        </div>
      </div>
      <p><strong>Todas las octavas del piano de un vistazo:</strong></p>
      <ul class="k-physics-list">
        <li><strong>Octava 0</strong> (<code>C₂ – B₂</code>): solo las tres teclas más graves del piano, desde <code>A0</code> (27,5 Hz).</li>
        <li><strong>Octava 1</strong> (contraoctava, <code>C₁ – B₁</code>): los bajos más profundos, p. ej. el <code>E1</code> grave del contrabajo y del bajo eléctrico (41 Hz).</li>
        <li><strong>Octava 2</strong> (octava grande, <code>C – B</code>): p. ej. la cuerda do del violonchelo y el mi grave (<code>E2</code>) de la guitarra.</li>
        <li><strong>Octava 3</strong> (octava pequeña, <code>c – b</code>): el núcleo de las voces masculinas; la nota más grave del violín es <code>G3</code>.</li>
        <li><strong>Octava 4</strong> (<code>c' – b'</code>): el do central y el la de afinación <code>A4</code> = 440 Hz.</li>
        <li><strong>Octava 5</strong> (<code>c'' – b''</code>): voces femeninas agudas, flauta y violín.</li>
        <li><strong>Octava 6</strong> (<code>c''' – b'''</code>): flautín y sobreagudos de soprano: la Reina de la Noche llega hasta el <code>F6</code>.</li>
        <li><strong>Octava 7</strong> (<code>c'''' – b''''</code>), y por encima solo el <code>C8</code>, la tecla más aguda del piano.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>En esta app:</strong> los nombres bajo las notas siguen tu ajuste «Notación de alturas» en los ajustes de la app: «Internacional» muestra <code>C4</code>, <code>F♯5</code>, <code>B2</code>; «Alemana» muestra <code>c'</code>, <code>fis''</code>, <code>H</code>.</div>
        <div><strong>Cuidado con teclados &amp; DAW:</strong> algunos programas e instrumentos (p. ej. Ableton Live o los teclados Yamaha) llaman <code>C3</code> al do central en lugar de <code>C4</code>. El número MIDI es inequívoco: el do central siempre es la nota 60.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Las 3 claves principales (y claves especiales)</span>
        <span class="k-ratio-chip">Sol • Fa • Ut 3</span>
      </div>
      <h4>Tres miradas sobre el mismo teclado</h4>
      <p>
        La línea resaltada en naranja indica el <strong>punto de anclaje</strong> exacto de cada clave. Recuerda esa única referencia para deducir todas las notas vecinas en un instante.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>Clave de Sol (G)</h5>
          <p>Su rizo central rodea la <strong>2.ª línea = Sol4 (G4)</strong>. Estándar para el canto (soprano/contralto), el violín, la flauta, la trompeta, la guitarra y la mano derecha del piano.</p>
          <p><strong>Referencias (abajo → arriba):</strong> líneas <em>Mi – Sol – Si – Re – Fa</em>; espacios <em>Fa – La – Do – Mi</em>.</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Escuchar el anclaje G4</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>Clave de Fa (F)</h5>
          <p>Los dos puntos rodean la <strong>4.ª línea = Fa3 (F3)</strong>. Imprescindible para la mano izquierda del piano, el violonchelo, el contrabajo, el bajo, el trombón y las voces graves.</p>
          <p><strong>Referencias (abajo → arriba):</strong> líneas <em>Sol – Si – Re – Fa – La</em>; espacios <em>La – Do – Mi – Sol</em>.</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Escuchar el anclaje F3</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Clave de Do en 3.ª línea (contralto)</h5>
          <p>Su centro apunta directamente a la <strong>3.ª línea (central) = Do central (C4)</strong>. Clave natural de la viola (orquesta) y de muchas partituras polifónicas.</p>
          <p><strong>Truco de simetría:</strong> <code>C4</code> en el centro coloca <em>Mi</em> (4.ª) y <em>Sol</em> (5.ª) por encima, y <em>La</em> (2.ª) y luego <em>Fa</em> (1.ª) justo por debajo.</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Escuchar el anclaje C4</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>El mismo Do central (C4) une las tres claves:</strong> En <strong>clave de Sol</strong> está en la 1.ª línea adicional <em>por debajo</em>; en <strong>clave de Do en 3.ª</strong>, justo en el <em>centro (3.ª línea)</em>; en <strong>clave de Fa</strong>, en la 1.ª línea adicional <em>por encima</em>.</div>
        <div><strong>Claves especiales (vista previa):</strong> La <strong>clave de Do en 4.ª (tenor)</strong> coloca el mismo Do central en la 4.ª línea para los pasajes agudos del violonchelo, el fagot o el trombón, mientras que las claves octavadas (clave de sol con un pequeño 8 debajo o encima) evitan amontonar líneas para la guitarra o el flautín.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Hasta 3 líneas adicionales</span>
        <span class="k-ratio-chip">±3 líneas adic.</span>
      </div>
      <h4>Leer arriba y abajo sin contar línea a línea</h4>
      <p>
        Cuando la melodía sale de las 5 líneas, unos trazos cortos llamados <strong>líneas adicionales</strong> prolongan localmente el pentagrama. Aquí practicas con hasta <strong>3 líneas adicionales arriba y abajo</strong>: la tesitura real de las partituras de orquesta y de piano.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>Clave de Sol: ±3 líneas adicionales</h5>
          <p>A la izquierda: 3.ª, 2.ª y 1.ª líneas por debajo (<code>F3 – A3 – C4</code>); en el centro: <code>B4</code>; a la derecha: 1.ª, 2.ª y 3.ª líneas por encima (<code>A5 – C6 – E6</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>Clave de Fa: graves profundos &amp; agudo melódico</h5>
          <p>Hacia abajo: 3 líneas descienden hasta <code>A1</code>; hacia arriba: el Do central (<code>C4</code>) se abre hasta <code>E4</code> y <code>G4</code>.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Memoriza 2 balizas fuera del pentagrama:</strong> Fija la 1.ª y la 2.ª línea adicional (p. ej., <code>C4</code> y <code>A3</code> bajo la clave de Sol, <code>A5</code> y <code>C6</code> por encima) para identificar al instante cada grado vecino.</li>
        <li><strong>Localiza los saltos de tercera:</strong> Pasar directamente de una línea adicional a la siguiente salta siempre una <strong>tercera</strong> (principio de los acordes apilados).</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Alteraciones &amp; sistemas de nombres</span>
        <span class="k-ratio-chip">♯ • ♭ • B vs H</span>
      </div>
      <h4>Teclas negras, enarmonía &amp; la particularidad alemana</h4>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${accSvg}
          <div class="k-btn-row" style="margin-top:0.25rem;">
            <button type="button" class="btn-tool" data-play-solo-note="F4">▶ F4</button>
            <button type="button" class="btn-tool" data-play-solo-note="F#4">▶ F♯4 / G♭4</button>
            <button type="button" class="btn-tool" data-play-solo-note="Bb4">▶ B♭4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          <ul class="k-physics-list">
            <li><strong>Sostenido (<code>♯</code>):</strong> Sube la nota <strong>1 semitono</strong> (una tecla a la derecha). <code>F</code> se convierte en <code>F♯</code>.</li>
            <li><strong>Bemol (<code>♭</code>):</strong> Baja la nota <strong>1 semitono</strong> (una tecla a la izquierda). <code>G</code> se convierte en <code>G♭</code>.</li>
            <li><strong>Enarmonía:</strong> En un teclado, <code>F♯</code> y <code>G♭</code> tocan exactamente la misma tecla negra: solo su función armónica cambia la escritura.</li>
            <li><strong>Atención a la notación alemana:</strong> En la notación alemana, la nota blanca <em>Si (B)</em> se escribe <strong>H</strong>, ¡y el <em>Si♭ (B♭)</em> se escribe <strong>B</strong>! Cambia fácilmente entre ambos sistemas en los <em>Ajustes de la app</em>.</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Armaduras &amp; lectura a primera vista</span>
        <span class="k-ratio-chip">Armadura ♯/♭ + ♮</span>
      </div>
      <h4>Cuando las alteraciones se aplican a todo el pentagrama</h4>
      <p>
        En lugar de volver a escribir un <code>♯</code> o un <code>♭</code> delante de cada nota, la armadura colocada <strong>justo después de la clave</strong> modifica automáticamente esos grados en <strong>todas las octavas</strong> hasta que aparece un becuadro (<code>♮</code>).
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Tonalidades con sostenidos (orden: Fa – Do – Sol – Re – La – Mi)</h5>
          <p>En <strong>Re mayor (2♯)</strong>, cada <code>Fa</code> se convierte en <code>Fa♯</code> y cada <code>Do</code> en <code>Do♯</code>; solo el becuadro (<code>♮</code>) delante de la 3.ª nota devuelve el Fa natural.</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>Tonalidades con bemoles (orden: Si – Mi – La – Re – Sol – Do)</h5>
          <p>En <strong>Mi♭ mayor (3♭)</strong>, <code>Si♭</code>, <code>Mi♭</code> y <code>La♭</code> rigen todo el pentagrama desde el principio hasta que aparezca, si acaso, un becuadro (<code>♮</code>).</p>
        </div>
      </div>
    </article>
  `;
},
  it: function renderNotationReferenceHTML_IT() {
  const staffFn = typeof buildNotationKnowledgeStaffSVG === "function" ? buildNotationKnowledgeStaffSVG : null;
  const trebleAnchorSvg = staffFn ? staffFn("treble", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const bassAnchorSvg = staffFn ? staffFn("bass", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const altoAnchorSvg = staffFn ? staffFn("alto", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const ledgerSvg = staffFn ? staffFn("treble", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const ledgerBassSvg = staffFn ? staffFn("bass", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const accSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 0 },
    { step: 1, accidental: 1 },
    { step: 2, accidental: -1 },
    { step: 4, accidental: 0 },
    { step: 4, accidental: -1 }
  ], { width: 320, showLabels: true }) : "";
  const keySigSharpSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 1 },
    { step: 5, accidental: 1 },
    { step: 1, accidental: 0 }
  ], { width: 300, keySignatureId: "D", showLabels: true }) : "";
  const keySigFlatSvg = staffFn ? staffFn("treble", [
    { step: 4, accidental: -1 },
    { step: 7, accidental: -1 },
    { step: 3, accidental: 0 }
  ], { width: 300, keySignatureId: "Eb", showLabels: true }) : "";
  const octaveBassSvg = staffFn ? staffFn("bass", [-4, 3, 10], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";
  const octaveTrebleSvg = staffFn ? staffFn("treble", [-2, 5, 12], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Il pentagramma a 5 linee</span>
        <span class="k-ratio-chip">Linee &amp; spazi</span>
      </div>
      <h4>Come la musica diventa leggibile sulla carta</h4>
      <p>
        Lo spartito funziona come un sistema di coordinate: l’<strong>asse verticale</strong> rappresenta l’altezza (più in alto = più acuto, più in basso = più grave) e l’<strong>asse orizzontale</strong> fa scorrere il tempo da sinistra a destra.
      </p>
      <ul class="k-physics-list">
        <li><strong>Conta sempre dal basso verso l’alto:</strong> Un pentagramma ha <strong>5 linee</strong> (dalla 1ª in basso alla 5ª in alto) e <strong>4 spazi</strong> tra di esse.</li>
        <li><strong>Alternanza linea – spazio:</strong> Passare da una linea allo spazio vicino equivale sempre a salire o scendere di <strong>un solo gradino diatonico</strong> (<code>C → D → E → F → G → A → B</code> / da Do a Si).</li>
        <li><strong>Perché la chiave è indispensabile:</strong> Senza chiave, le linee restano mute: è la chiave che fissa una <em>nota di riferimento precisa</em> su una delle linee.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Nomi delle note &amp; ottave</span>
        <span class="k-ratio-chip" dir="ltr">C3 • C4 • C5</span>
      </div>
      <h4>Quale do? Numeri d’ottava &amp; do centrale</h4>
      <p>
        Le sette note <code>do re mi fa sol la si</code> (<code>C D E F G A B</code>) si ripetono su tutta la tastiera. Il nome da solo indica quindi <em>quale</em> tasto del modello si intende, ma non <em>dove</em> si trova. Con il numero d’ottava si individua un solo tasto: <code>C4</code> non è un do qualsiasi, ma il do centrale del pianoforte.
      </p>
      <ul class="k-physics-list">
        <li><strong>Ogni ottava inizia dal do:</strong> ogni numero va da <code>do</code> a <code>si</code> e cambia solo al do successivo. Il si subito <em>sotto</em> <code>C4</code> è quindi <code>B3</code>.</li>
        <li><strong>Notazione scientifica (internazionale):</strong> il do centrale è <code>C4</code>, il la del diapason <code>A4</code> = 440 Hz. Un’ottava sopra: <code>C5</code>, un’ottava sotto: <code>C3</code>. Il pianoforte va da <code>A0</code> a <code>C8</code>.</li>
        <li><strong>Attenzione alla numerazione italiana:</strong> nella tradizione italiana si conta spesso un’ottava più in basso. Il do centrale si chiama <em>do3</em> e il la del diapason <em>la3</em>. <code>C4</code> e <em>do3</em> sono quindi lo stesso tasto.</li>
        <li><strong>Notazione tedesca (Helmholtz):</strong> maiuscole, minuscole e apici. <code>C</code> (ottava grande) = C2, <code>c</code> (ottava piccola) = C3, <code>c'</code> = C4, <code>c''</code> = C5, <code>c'''</code> = C6. Più in basso: <code>C₁</code> (controttava, = C1) e <code>C₂</code> (= C0). I nomi derivano dall’antica intavolatura d’organo tedesca, dove si tracciava una lineetta sopra la lettera per ogni ottava più acuta.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>Chiave di basso: C2, C3, C4</h5>
          <p>Tre do a distanza d’ottava: <code>C2</code> sul 2° taglio addizionale sotto, <code>C3</code> nel 2° spazio e <code>C4</code> sul 1° taglio addizionale sopra.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C2</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ C3</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>Chiave di violino: C4, C5, C6</h5>
          <p>La chiave di violino prosegue: <code>C4</code> sul 1° taglio addizionale sotto, <code>C5</code> nel 3° spazio e <code>C6</code> sul 2° taglio addizionale sopra.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ C5</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ C6</button>
          </div>
        </div>
      </div>
      <p><strong>Tutte le ottave del pianoforte a colpo d’occhio:</strong></p>
      <ul class="k-physics-list">
        <li><strong>Ottava 0</strong> (<code>C₂ – B₂</code>): solo i tre tasti più gravi del pianoforte, a partire da <code>A0</code> (27,5 Hz).</li>
        <li><strong>Ottava 1</strong> (controttava, <code>C₁ – B₁</code>): i bassi più profondi, ad es. il <code>E1</code> grave di contrabbasso e basso elettrico (41 Hz).</li>
        <li><strong>Ottava 2</strong> (ottava grande, <code>C – B</code>): ad es. la corda do del violoncello e il mi grave (<code>E2</code>) della chitarra.</li>
        <li><strong>Ottava 3</strong> (ottava piccola, <code>c – b</code>): il cuore delle voci maschili; la nota più grave del violino è <code>G3</code>.</li>
        <li><strong>Ottava 4</strong> (<code>c' – b'</code>): il do centrale e il la del diapason <code>A4</code> = 440 Hz.</li>
        <li><strong>Ottava 5</strong> (<code>c'' – b''</code>): voci femminili acute, flauto e violino.</li>
        <li><strong>Ottava 6</strong> (<code>c''' – b'''</code>): ottavino e sopracuti del soprano – la Regina della Notte sale fino al <code>F6</code>.</li>
        <li><strong>Ottava 7</strong> (<code>c'''' – b''''</code>), sopra la quale resta solo il <code>C8</code>, il tasto più acuto del pianoforte.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>In questa app:</strong> i nomi sotto le note seguono l’impostazione «Sistema di notazione» nelle impostazioni dell’app: «Internazionale» mostra <code>C4</code>, <code>F♯5</code>, <code>B2</code>; «Tedesca» mostra <code>c'</code>, <code>fis''</code>, <code>H</code>.</div>
        <div><strong>Attenzione con tastiere &amp; DAW:</strong> alcuni programmi e strumenti (ad es. Ableton Live o le tastiere Yamaha) chiamano il do centrale <code>C3</code> invece di <code>C4</code>. Il numero MIDI è univoco: il do centrale è sempre la nota 60.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Le 3 chiavi principali (e chiavi speciali)</span>
        <span class="k-ratio-chip">Sol • Fa • Do (3° rigo)</span>
      </div>
      <h4>Tre sguardi sulla stessa tastiera</h4>
      <p>
        La linea evidenziata in arancione indica il <strong>punto di ancoraggio</strong> esatto di ogni chiave. Memorizza quell’unico riferimento per ricavare tutte le note vicine in un attimo.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>Chiave di violino / Sol (G)</h5>
          <p>Il suo ricciolo centrale abbraccia la <strong>2ª linea = Sol4 (G4)</strong>. Standard per canto (soprano/contralto), violino, flauto, tromba, chitarra e mano destra del pianoforte.</p>
          <p><strong>Riferimenti (basso → alto):</strong> linee <em>Mi – Sol – Si – Re – Fa</em>; spazi <em>Fa – La – Do – Mi</em>.</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Ascolta l’ancoraggio Sol4 (G4)</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>Chiave di basso / Fa (F)</h5>
          <p>I due puntini racchiudono la <strong>4ª linea = Fa3 (F3)</strong>. Indispensabile per la mano sinistra del pianoforte, violoncello, contrabbasso, basso, trombone e voci gravi.</p>
          <p><strong>Riferimenti (basso → alto):</strong> linee <em>Sol – Si – Re – Fa – La</em>; spazi <em>La – Do – Mi – Sol</em>.</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Ascolta l’ancoraggio Fa3 (F3)</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Chiave di contralto / Do sul 3° rigo</h5>
          <p>Il suo centro punta dritto sulla <strong>3ª linea (centrale) = Do centrale (C4)</strong>. Chiave naturale della viola in orchestra e di molte partiture polifoniche.</p>
          <p><strong>Trucco di simmetria:</strong> <code>C4</code> al centro colloca <em>Mi</em> (4ª) e <em>Sol</em> (5ª) sopra, e <em>La</em> (2ª) poi <em>Fa</em> (1ª) subito sotto.</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Ascolta l’ancoraggio Do4 (C4)</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>Lo stesso Do centrale (C4) collega le tre chiavi:</strong> In <strong>chiave di violino</strong> sta sul 1° taglio addizionale <em>sotto</em>; in <strong>chiave di contralto</strong> proprio al <em>centro (3ª linea)</em>; in <strong>chiave di basso</strong> sul 1° taglio addizionale <em>sopra</em>.</div>
        <div><strong>Chiavi speciali (anteprima):</strong> La <strong>chiave di tenore (Do sul 4° rigo)</strong> posiziona lo stesso Do centrale sulla 4ª linea per i passaggi acuti di violoncello, fagotto o trombone, mentre le chiavi ottavate (chiave di violino con un piccolo 8 sotto o sopra) evitano l’affollamento di tagli addizionali per chitarra o ottavino.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Fino a 3 tagli addizionali</span>
        <span class="k-ratio-chip">±3 tagli addiz.</span>
      </div>
      <h4>Leggere sopra e sotto senza contare riga per riga</h4>
      <p>
        Quando la melodia esce dalle 5 linee, piccoli trattini chiamati <strong>tagli addizionali</strong> prolungano localmente il pentagramma. Qui ti alleni fino a <strong>3 tagli addizionali sopra e sotto</strong>: la tessitura reale delle partiture orchestrali e pianistiche.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>Chiave di violino: ±3 tagli addizionali</h5>
          <p>A sinistra: 3°, 2° e 1° taglio sotto (<code>F3 – A3 – C4</code>); al centro: <code>B4</code>; a destra: 1°, 2° e 3° taglio sopra (<code>A5 – C6 – E6</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>Chiave di basso: gravi profondi &amp; registro acuto melodico</h5>
          <p>Verso il basso: 3 tagli scendono fino a <code>A1</code>; verso l’alto: il Do centrale (<code>C4</code>) si apre fino a <code>E4</code> e <code>G4</code>.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Memorizza 2 punti di riferimento fuori dal pentagramma:</strong> Fissa il 1° e il 2° taglio addizionale (ad es. <code>C4</code> e <code>A3</code> sotto la chiave di violino, <code>A5</code> e <code>C6</code> sopra) per riconoscere all’istante ogni grado vicino.</li>
        <li><strong>Individua i salti di terza:</strong> Passare direttamente da un taglio addizionale al successivo salta sempre una <strong>terza</strong> (lo stesso principio degli accordi sovrapposti).</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Alterazioni &amp; sistemi di denominazione</span>
        <span class="k-ratio-chip">♯ • ♭ • B vs H</span>
      </div>
      <h4>Tasti neri, enarmonia &amp; la particolarità tedesca</h4>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${accSvg}
          <div class="k-btn-row" style="margin-top:0.25rem;">
            <button type="button" class="btn-tool" data-play-solo-note="F4">▶ F4</button>
            <button type="button" class="btn-tool" data-play-solo-note="F#4">▶ F♯4 / G♭4</button>
            <button type="button" class="btn-tool" data-play-solo-note="Bb4">▶ B♭4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          <ul class="k-physics-list">
            <li><strong>Diesis (<code>♯</code>):</strong> Alza la nota di <strong>1 semitono</strong> (un tasto a destra). <code>F</code> diventa <code>F♯</code>.</li>
            <li><strong>Bemolle (<code>♭</code>):</strong> Abbassa la nota di <strong>1 semitono</strong> (un tasto a sinistra). <code>G</code> diventa <code>G♭</code>.</li>
            <li><strong>Enarmonia:</strong> Su una tastiera, <code>F♯</code> e <code>G♭</code> corrispondono esattamente allo stesso tasto nero: cambia solo la scrittura in base alla funzione armonica.</li>
            <li><strong>Attenzione alla notazione tedesca:</strong> Nella notazione tedesca la nota bianca <em>Si (B)</em> si scrive <strong>H</strong>, mentre il <em>Si♭ (B♭)</em> si scrive <strong>B</strong>! Passa comodamente da un sistema all’altro nelle <em>Impostazioni dell’app</em>.</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Armature di chiave &amp; lettura a prima vista</span>
        <span class="k-ratio-chip">Armatura ♯/♭ + ♮</span>
      </div>
      <h4>Quando le alterazioni valgono per l’intero pentagramma</h4>
      <p>
        Invece di riscrivere un <code>♯</code> o un <code>♭</code> davanti a ogni nota, l’armatura posta <strong>subito dopo la chiave</strong> modifica automaticamente quei gradi in <strong>tutte le ottave</strong> finché non compare un bequadro (<code>♮</code>).
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Tonalità con i diesis (ordine: Fa – Do – Sol – Re – La – Mi)</h5>
          <p>In <strong>Re maggiore (2♯)</strong>, ogni <code>Fa</code> diventa <code>Fa♯</code> e ogni <code>Do</code> diventa <code>Do♯</code>; solo il bequadro (<code>♮</code>) davanti alla 3ª nota riporta il Fa naturale.</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>Tonalità con i bemolli (ordine: Si – Mi – La – Re – Sol – Do)</h5>
          <p>In <strong>Mi♭ maggiore (3♭)</strong>, <code>Si♭</code>, <code>Mi♭</code> e <code>La♭</code> governano l’intero pentagramma fin dall’inizio, fino a un eventuale bequadro (<code>♮</code>).</p>
        </div>
      </div>
    </article>
  `;
},
  pl: function renderNotationReferenceHTML_PL() {
  const staffFn = typeof buildNotationKnowledgeStaffSVG === "function" ? buildNotationKnowledgeStaffSVG : null;
  const trebleAnchorSvg = staffFn ? staffFn("treble", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const bassAnchorSvg = staffFn ? staffFn("bass", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const altoAnchorSvg = staffFn ? staffFn("alto", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const ledgerSvg = staffFn ? staffFn("treble", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const ledgerBassSvg = staffFn ? staffFn("bass", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const accSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 0 },
    { step: 1, accidental: 1 },
    { step: 2, accidental: -1 },
    { step: 4, accidental: 0 },
    { step: 4, accidental: -1 }
  ], { width: 320, showLabels: true }) : "";
  const keySigSharpSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 1 },
    { step: 5, accidental: 1 },
    { step: 1, accidental: 0 }
  ], { width: 300, keySignatureId: "D", showLabels: true }) : "";
  const keySigFlatSvg = staffFn ? staffFn("treble", [
    { step: 4, accidental: -1 },
    { step: 7, accidental: -1 },
    { step: 3, accidental: 0 }
  ], { width: 300, keySignatureId: "Eb", showLabels: true }) : "";
  const octaveBassSvg = staffFn ? staffFn("bass", [-4, 3, 10], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";
  const octaveTrebleSvg = staffFn ? staffFn("treble", [-2, 5, 12], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Pięciolinia</span>
        <span class="k-ratio-chip">Linie i pola</span>
      </div>
      <h4>Jak muzyka zamienia się w współrzędne</h4>
      <p>
        Zapis nutowy działa jak dokładny wykres: <strong>oś pionowa</strong> wskazuje wysokość dźwięku (wyżej = wyższy ton, niżej = głębszy bas), a <strong>oś pozioma</strong> przesuwa czas od lewej do prawej.
      </p>
      <ul class="k-physics-list">
        <li><strong>Zawsze licz od dołu w górę:</strong> Pięciolinia ma <strong>5 linii</strong> (1. na dole, 5. na górze) oraz <strong>4 pola</strong> pomiędzy nimi.</li>
        <li><strong>Naprzemiennie „linia – pole”:</strong> Przejście z linii na sąsiednie pole (lub odwrotnie) odpowiada dokładnie <strong>jednemu krokowi diatonicznemu</strong> (<code>C → D → E → F → G → A → H</code>).</li>
        <li><strong>Po co jest klucz:</strong> Bez klucza linie są bezimienne — to klucz przybija <em>jedną pewną nutę odniesienia</em> na konkretnej linii.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Nazwy dźwięków &amp; oktawy</span>
        <span class="k-ratio-chip" dir="ltr">C • c • c' • c''</span>
      </div>
      <h4>Które C? Wielka, mała &amp; oktawa „kreślna”</h4>
      <p>
        Siedem dźwięków podstawowych <code>C D E F G A H</code> powtarza się na całej klawiaturze. Sama nazwa „C” mówi więc tylko, <em>który</em> klawisz we wzorze chodzi – ale nie <em>gdzie</em> on leży. Dopiero nazwa z oktawą wskazuje jeden konkretny klawisz: <code>c'</code> (<code>c¹</code>) to nie jakiekolwiek C, lecz środkowe C fortepianu.
      </p>
      <ul class="k-physics-list">
        <li><strong>Oktawa zawsze zaczyna się od C:</strong> każda oktawa obejmuje dźwięki od <code>C</code> do <code>H</code>, a zapis zmienia się dopiero przy następnym C. Dlatego <code>h</code> leży bezpośrednio <em>pod</em> <code>c'</code>, a nie nad nim.</li>
        <li><strong>Wielkie litery = nisko, małe = wyżej:</strong> <strong>oktawa wielka</strong> nazywa się tak, bo jej dźwięki zapisuje się wielkimi literami (<code>C D E … H</code>). Oktawę powyżej zapisuje się małymi literami (<code>c d e … h</code>) – to <strong>oktawa mała</strong>.</li>
        <li><strong>„Kreślna” = licz kreski:</strong> od środkowego C każda wyższa oktawa dostaje jedną kreskę więcej: <code>c'</code> = <em>c razkreślne</em>, <code>c''</code> = <em>c dwukreślne</em>, <code>c'''</code> = <em>c trzykreślne</em>. Zamiast kresek używa się też cyfr w indeksie górnym (<code>c¹</code>, <code>c²</code>, <code>c³</code>). Nazwy pochodzą z dawnej niemieckiej tabulatury organowej, w której nad literami rzeczywiście stawiano kreski.</li>
        <li><strong>Poniżej oktawy wielkiej:</strong> dalej w dół są <strong>oktawa kontra</strong> (<code>C₁</code>) i <strong>oktawa subkontra</strong> (<code>C₂</code>) – tam leżą najniższe dźwięki fortepianu, kontrabasu i organów.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>Klucz basowy: C, c, c'</h5>
          <p>Trzy dźwięki C w odstępie oktawy: <code>C</code> na 2. linii dodanej dolnej, <code>c</code> w 2. polu i <code>c'</code> na 1. linii dodanej górnej.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ c</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ c'</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>Klucz wiolinowy: c', c'', c'''</h5>
          <p>W kluczu wiolinowym dalej: <code>c'</code> na 1. linii dodanej dolnej, <code>c''</code> w 3. polu i <code>c'''</code> na 2. linii dodanej górnej.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ c'</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ c''</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ c'''</button>
          </div>
        </div>
      </div>
      <p><strong>Wszystkie oktawy klawiatury w skrócie:</strong></p>
      <ul class="k-physics-list">
        <li><strong>Oktawa subkontra</strong> <code>C₂ – H₂</code> (międzynarodowo <code>C0 – B0</code>): tylko trzy najniższe klawisze fortepianu od <code>A₂</code> (27,5 Hz).</li>
        <li><strong>Oktawa kontra</strong> <code>C₁ – H₁</code> (<code>C1 – B1</code>): najniższe dźwięki basowe, np. <code>E₁</code> kontrabasu i gitary basowej (41 Hz).</li>
        <li><strong>Oktawa wielka</strong> <code>C – H</code> (<code>C2 – B2</code>): np. struna C wiolonczeli i niskie <code>E</code> gitary.</li>
        <li><strong>Oktawa mała</strong> <code>c – h</code> (<code>C3 – B3</code>): główny zakres głosów męskich; najniższy dźwięk skrzypiec to <code>g</code>.</li>
        <li><strong>Oktawa razkreślna</strong> <code>c' – h'</code> (<code>C4 – B4</code>): środkowe C i dźwięk strojenia <code>a'</code> = 440 Hz.</li>
        <li><strong>Oktawa dwukreślna</strong> <code>c'' – h''</code> (<code>C5 – B5</code>): wysokie głosy żeńskie, flet i skrzypce.</li>
        <li><strong>Oktawa trzykreślna</strong> <code>c''' – h'''</code> (<code>C6 – B6</code>): pikolo i najwyższe dźwięki sopranu – Królowa Nocy śpiewa aż do <code>f'''</code>.</li>
        <li><strong>Oktawa czterokreślna</strong> <code>c'''' – h''''</code> (<code>C7 – B7</code>), a nad nią już tylko <code>c'''''</code> (<code>C8</code>) – najwyższy klawisz fortepianu.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>Dwa zapisy, ten sam dźwięk:</strong> w Polsce i Niemczech używa się wielkich/małych liter z kreskami (zapis Helmholtza). Międzynarodowo oktawy liczy się cyframi, które też zmieniają się przy C: <code>C = C2</code>, <code>c = C3</code>, <code>c' = C4</code>, <code>c'' = C5</code>. Reguła dla małych liter: liczba kresek + 3 = numer oktawy.</div>
        <div><strong>W tej aplikacji:</strong> podpisy pod nutami zależą od ustawienia „Nazewnictwo dźwięków” w ustawieniach aplikacji: „Polska / DE” pokazuje <code>c'</code>, <code>fis''</code>, <code>H</code>, „Międzynarodowy” – <code>C4</code>, <code>F♯5</code>, <code>B2</code>.</div>
        <div><strong>Uwaga przy keyboardach &amp; DAW:</strong> niektóre programy i instrumenty (np. Ableton Live lub keyboardy Yamaha) nazywają środkowe C nie <code>C4</code>, lecz <code>C3</code>. Jednoznaczny jest numer MIDI: środkowe C to zawsze nuta 60.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Trzy główne klucze (i klucze specjalne)</span>
        <span class="k-ratio-chip">Wiolinowy • Basowy • Altowy</span>
      </div>
      <h4>Trzy spojrzenia na tę samą klawiaturę</h4>
      <p>
        Pomarańczowa linia wyróżnia <strong>dźwięk orientacyjny</strong> każdego klucza. Zapamiętaj tę jedną latarnię, a sąsiednie stopnie odczytasz błyskawicznie.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>Klucz wiolinowy (klucz G)</h5>
          <p>Środek ślimaka otacza <strong>2. linię od dołu = G razkreślne (g¹)</strong>. Standard dla śpiewu (sopran/alt), skrzypiec, fletu, trąbki, gitary i prawej ręki fortepianu.</p>
          <p><strong>Punkty odniesienia (dół → góra):</strong> linie <em>e¹ – g¹ – h¹ – d² – f²</em>; pola <em>f¹ – a¹ – c² – e²</em> (FACE).</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Posłuchaj nuty g¹</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>Klucz basowy (klucz F)</h5>
          <p>Dwie kropki obejmują <strong>4. linię od dołu = F małe (f)</strong>. Podstawa dla lewej ręki fortepianu, wiolonczeli, kontrabasu, gitary basowej, puzonu, fagotu i głosów basowych.</p>
          <p><strong>Punkty odniesienia (dół → góra):</strong> linie <em>G – H – d – f – a</em>; pola <em>A – c – e – g</em>.</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Posłuchaj nuty f</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Klucz altowy (klucz C na 3. linii)</h5>
          <p>Środek znaku wskazuje dokładnie <strong>3. (środkową) linię = c razkreślne (c¹)</strong>. Główny klucz altówki w orkiestrze oraz dawnej polifonii.</p>
          <p><strong>Symetria klucza C:</strong> Ponieważ <code>c¹</code> leży idealnie pośrodku, w górę na 4. i 5. linii leżą <em>e¹</em> i <em>g¹</em>, a w dół na 2. i 1. linii <em>a</em> oraz <em>f</em>.</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Posłuchaj nuty c¹</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>To samo środkowe c¹ (C4) łączy wszystkie trzy klucze:</strong> w <strong>wiolinowym</strong> siedzi na 1. linii dodanej <em>dolnej</em>, w <strong>altowym</strong> dokładnie w <em>środku (3. linia)</em>, a w <strong>basowym</strong> na 1. linii dodanej <em>górnej</em>!</div>
        <div><strong>Klucze specjalne (przegląd):</strong> <strong>Klucz tenorowy</strong> przesuwa ten sam klucz C na 4. linię (dla wysokich partii wiolonczeli, fagotu i puzonu), a klucze oktawowe (klucz wiolinowy z małą ósemką pod lub nad nim) transponują zapis gitary lub fletu piccolo bez nadmiaru linii dodanych.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Do 3 linii dodanych</span>
        <span class="k-ratio-chip">±3 linie dodane</span>
      </div>
      <h4>Czytaj wysoko i nisko bez powolnego liczenia po jednej linii</h4>
      <p>
        Gdy melodia wchodzi nad 5. lub pod 1. linię, tylko pod samą nutą dorysowuje się krótkie <strong>linie dodane</strong>. Trener obejmuje do <strong>3 linii dodanych w obie strony</strong> — dokładnie tyle, ile spotyka się na co dzień w utworach na fortepian i zespoły.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>Klucz wiolinowy: ±3 linie dodane</h5>
          <p>Po lewej: 3., 2. i 1. linia dolna (<code>F3 – A3 – C4</code>); środek: <code>H4</code>; po prawej: 1., 2. i 3. linia górna (<code>A5 – C6 – E6</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>Klucz basowy: głęboki bas i wysoki rejestr</h5>
          <p>W dół 3 linie sięgają przez <code>E2 – C2</code> aż do kontrowego A (<code>A1</code>), a w górę przez środkowe <code>c¹</code> otwierają <code>e¹</code> i <code>g¹</code>.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Zapamiętaj po 2 kotwice poza pięciolinią:</strong> Utrwal 1. i 2. linię dodaną (np. <code>c¹</code> i <code>a</code> pod wiolinowym albo <code>a²</code> i <code>c³</code> nad nim), a nuty na sąsiednich polach odczytasz w ułamku sekundy.</li>
        <li><strong>Widź skoki co drugą linię:</strong> Przeskok z jednej linii dodanej na następną to zawsze <strong>tercja</strong> — dokładnie tak samo, jak buduje się trójdźwięki!</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Znaki chromatyczne i systemy nazw</span>
        <span class="k-ratio-chip">♯ • ♭ • H vs B</span>
      </div>
      <h4>Czarne klawisze, enharmonia i tradycyjna notacja H / B</h4>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${accSvg}
          <div class="k-btn-row" style="margin-top:0.25rem;">
            <button type="button" class="btn-tool" data-play-solo-note="F4">▶ f¹</button>
            <button type="button" class="btn-tool" data-play-solo-note="F#4">▶ fis¹ / ges¹</button>
            <button type="button" class="btn-tool" data-play-solo-note="Bb4">▶ b¹ (Bb4)</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          <ul class="k-physics-list">
            <li><strong>Krzyżyk (<code>♯</code>):</strong> Podwyższa dźwięk o dokładnie <strong>1 półton</strong> (na najbliższy klawisz po prawej). Z <code>F</code> robi <code>Fis</code>.</li>
            <li><strong>Bemol (<code>♭</code>):</strong> Obniża dźwięk o dokładnie <strong>1 półton</strong> (w lewo). Z <code>G</code> robi <code>Ges</code>.</li>
            <li><strong>Enharmonia:</strong> Na klawiaturze <code>Fis</code> i <code>Ges</code> to ten sam fizyczny klawisz, lecz zapis w nutach zdradza funkcję harmoniczną.</li>
            <li><strong>Tradycja PL/DE kontra międzynarodowa:</strong> W polskiej i niemieckiej szkole muzycznej biały dźwięk po A nazywa się <strong>H</strong>, a obniżony o półton <strong>B</strong> (w systemie anglosaskim odpowiednio <em>B</em> i <em>B♭</em>). W <em>Ustawieniach</em> możesz dowolnie przełączać oba systemy.</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Tonacje i znaki przykluczowe</span>
        <span class="k-ratio-chip">Czytanie a vista z ♮</span>
      </div>
      <h4>Gdy znaki przy kluczu obowiązują w całej pięciolinii</h4>
      <p>
        Zamiast pisać <code>♯</code> czy <code>♭</code> przed każdą pojedynczą nutą, <strong>znaki przykluczowe</strong> stoją <strong>tuż za kluczem</strong> i automatycznie zmieniają przypisane stopnie we <strong>wszystkich oktawach</strong>, dopóki nie zniesie ich kasownik (<code>♮</code>).
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Tonacje krzyżykowe (Kolejność: Fis – Cis – Gis – Dis – Ais – Eis)</h5>
          <p>W tonacji <strong>D-dur (2♯)</strong> każde <code>F</code> brzmi jako <code>Fis</code>, a każde <code>C</code> jako <code>Cis</code> — dopiero kasownik (<code>♮</code>) przy trzeciej nucie przywraca czyste białe <code>F</code>.</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>Tonacje bemolowe (Kolejność: B – Es – As – Des – Ges – Ces)</h5>
          <p>W tonacji <strong>Es-dur (3♭)</strong> znaki <code>B</code>, <code>Es</code> i <code>As</code> obowiązują od razu na całej wysokości pięciolinii, aż pojawi się kasownik <code>♮</code>.</p>
        </div>
      </div>
    </article>
  `;
},
  cs: function renderNotationReferenceHTML_CS() {

  const staffFn = typeof buildNotationKnowledgeStaffSVG === "function" ? buildNotationKnowledgeStaffSVG : null;
  const trebleAnchorSvg = staffFn ? staffFn("treble", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const bassAnchorSvg = staffFn ? staffFn("bass", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const altoAnchorSvg = staffFn ? staffFn("alto", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const ledgerSvg = staffFn ? staffFn("treble", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const ledgerBassSvg = staffFn ? staffFn("bass", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const accSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 0 },
    { step: 1, accidental: 1 },
    { step: 2, accidental: -1 },
    { step: 4, accidental: 0 },
    { step: 4, accidental: -1 }
  ], { width: 320, showLabels: true }) : "";
  const keySigSharpSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 1 },
    { step: 5, accidental: 1 },
    { step: 1, accidental: 0 }
  ], { width: 300, keySignatureId: "D", showLabels: true }) : "";
  const keySigFlatSvg = staffFn ? staffFn("treble", [
    { step: 4, accidental: -1 },
    { step: 7, accidental: -1 },
    { step: 3, accidental: 0 }
  ], { width: 300, keySignatureId: "Eb", showLabels: true }) : "";
  const octaveBassSvg = staffFn ? staffFn("bass", [-4, 3, 10], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";
  const octaveTrebleSvg = staffFn ? staffFn("treble", [-2, 5, 12], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";

  return `
    <!-- 1. Aufbau des 5-Linien-Systems -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Pětilinková osnova</span> <span class="k-ratio-chip">Linky a mezery</span>
      </div>
      <h4>Jak se hudba zviditelní na papíře</h4>
      <p>
        Notový zápis funguje jako soustava souřadnic: <strong>svislá osa</strong> určuje výšku tónu (výš na papíře = vyšší tón, níž = hlubší tón), <strong>vodorovná osa</strong> se čte jako text zleva doprava v čase.
      </p>
      <ul class="k-physics-list">
        <li><strong>Vždy počítej odspodu nahoru:</strong> Běžná notová osnova má <strong>5 linek</strong> (1 = nejspodnější až 5 = nejvyšší) a mezi nimi <strong>4 mezery</strong>.</li>
        <li><strong>Střídavě linka – mezera – linka:</strong> Každý krok z mezery na další linku (nebo naopak) postoupí přesně o <strong>jeden základní tón</strong> hudební abecedy (<code>C → D → E → F → G → A → H</code>, mezinárodně B).</li>
        <li><strong>Proč je potřeba klíč:</strong> Bez notového klíče jsou linky a mezery bezejmenné – teprve klíč ukotví <em>jeden pevný vztažný bod</em> na určité lince.</li>
      </ul>
    </article>

    <!-- 2. Notennamen & Oktaven -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Názvy not a oktávy</span> <span class="k-ratio-chip" dir="ltr">C • c • c' • c''</span>
      </div>
      <h4>Které C se myslí? Velké, malé a „čárkované“</h4>
      <p>
        Sedm základních tónů <code>C D E F G A H</code> se opakuje po celé klaviatuře. <strong>Název tónu</strong> „C“ proto říká jen to, <em>která</em> klávesa ve vzorci se myslí – ne, <em>kde</em> leží. Teprve <strong>název s určením oktávy</strong> stanoví přesně jednu klávesu: <code>c'</code> není jen tak nějaké C, ale střední C klaviatury.
      </p>
      <ul class="k-physics-list">
        <li><strong>Oktáva začíná vždy u C:</strong> Každá oktáva sahá od <code>C</code> po <code>H</code>. Zápis se mění teprve u dalšího C – <code>h</code> proto leží hned <em>pod</em> <code>c'</code>, ne nad ním.</li>
        <li><strong>Velké = hluboko, malé = výš:</strong> <strong>Velká oktáva</strong> se tak jmenuje proto, že se její tóny píšou velkými písmeny (<code>C D E … H</code>). Oktáva nad ní se píše malými písmeny (<code>c d e … h</code>) – to je <strong>malá oktáva</strong>.</li>
        <li><strong>„Čárkované“ znamená: počítej čárky.</strong> Od středního C dostane každá vyšší oktáva o jednu čárku víc: <code>c'</code> = <em>jednočárkované c</em>, <code>c''</code> = <em>dvoučárkované c</em>, <code>c'''</code> = <em>tříčárkované c</em>. Místo čárek se píšou i horní indexy (<code>c¹</code>, <code>c²</code>, <code>c³</code>). Názvy pocházejí ze staré německé varhanní tabulatury, ve které se nad písmena opravdu kreslily čárky.</li>
        <li><strong>Pod velkou oktávou:</strong> Směrem dolů následuje <strong>kontra oktáva</strong> (<code>C₁</code>, píše se i <code>,C</code>) a <strong>subkontra oktáva</strong> (<code>C₂</code>). Tam leží nejhlubší tóny klavíru, kontrabasu a varhan.</li>
        <li><strong>Takhle se to čte:</strong> <code>g'</code> = „jednočárkované g“, <code>fis''</code> = „dvoučárkované fis“, <code>a</code> = „malé a“, <code>H</code> = „velké H“, <code>E₁</code> = „kontra E“.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>Basový klíč: velké C, malé c, c'</h5>
          <p>Tři C v odstupu oktávy: <code>C</code> na 2. pomocné lince dole, <code>c</code> ve 2. mezeře a <code>c'</code> na 1. pomocné lince nahoře.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ c</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ c'</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>Houslový klíč: c', c'', c'''</h5>
          <p>V houslovém klíči to pokračuje: <code>c'</code> na 1. pomocné lince dole, <code>c''</code> ve 3. mezeře a <code>c'''</code> na 2. pomocné lince nahoře.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ c'</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ c''</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ c'''</button>
          </div>
        </div>
      </div>
      <p><strong>Všechny oktávy klaviatury přehledně:</strong></p>
      <ul class="k-physics-list">
        <li><strong>Subkontra oktáva</strong> <code>C₂ – H₂</code> (mezinárodně <code>C0 – B0</code>): jen tři nejhlubší klávesy klavíru od <code>A₂</code> (27,5 Hz).</li>
        <li><strong>Kontra oktáva</strong> <code>C₁ – H₁</code> (<code>C1 – B1</code>): nejhlubší basové tóny, např. <code>E₁</code> kontrabasu a baskytary (41 Hz).</li>
        <li><strong>Velká oktáva</strong> <code>C – H</code> (<code>C2 – B2</code>): např. hluboká struna C violoncella a hluboké <code>E</code> kytary.</li>
        <li><strong>Malá oktáva</strong> <code>c – h</code> (<code>C3 – B3</code>): hlavní oblast mužských hlasů; nejhlubší tón houslí je <code>g</code>.</li>
        <li><strong>Jednočárkovaná oktáva</strong> <code>c' – h'</code> (<code>C4 – B4</code>): střední C a komorní <code>a'</code> = 440 Hz.</li>
        <li><strong>Dvoučárkovaná oktáva</strong> <code>c'' – h''</code> (<code>C5 – B5</code>): vysoké ženské hlasy, flétna a housle.</li>
        <li><strong>Tříčárkovaná oktáva</strong> <code>c''' – h'''</code> (<code>C6 – B6</code>): pikola a nejvyšší tóny sopránu – Královna noci zpívá až po <code>f'''</code>.</li>
        <li><strong>Čtyřčárkovaná oktáva</strong> <code>c'''' – h''''</code> (<code>C7 – B7</code>), nad ní už jen <code>c'''''</code> (<code>C8</code>) jako nejvyšší klávesa klavíru.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>Dva zápisy, tentýž tón:</strong> V Česku jsou obvyklá velká a malá písmena s čárkami (Helmholtzův zápis). Mezinárodně se oktávy místo toho počítají čísly, která se také mění u C: <code>C = C2</code>, <code>c = C3</code>, <code>c' = C4</code>, <code>c'' = C5</code>. Pravidlo pro malá písmena: počet čárek + 3 = číslo oktávy.</div>
        <div><strong>V této aplikaci:</strong> Popisky pod notami se řídí volbou „Názvy tónů“ v nastavení aplikace: u volby „České“ <code>c'</code>, <code>fis''</code>, <code>H</code>, u volby „Mezinárodní“ <code>C4</code>, <code>F♯5</code>, <code>B2</code>.</div>
        <div><strong>Pozor u keyboardů a DAW:</strong> Některé programy a nástroje (např. Ableton Live nebo keyboardy Yamaha) neříkají střednímu C <code>C4</code>, ale <code>C3</code>. Jednoznačné je číslo MIDI: střední C je vždy nota 60.</div>
      </div>
    </article>

    <!-- 3. Die 3 wichtigsten Notenschlüssel (+ Spezialfälle) -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Přehled notových klíčů</span> <span class="k-ratio-chip">Houslový • basový • altový</span>
      </div>
      <h4>Tři pohledy na tutéž klaviaturu</h4>
      <p>
        Oranžově vyznačená linka vždy ukazuje <strong>opěrný tón</strong> klíče. Z tohoto jediného známého tónu se dá během okamžiku odvodit každá další linka.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>Houslový klíč (klíč G)</h5>
          <p>Spirála obepíná <strong>2. linku odspodu = g' (G4)</strong>. Běžný pro melodické nástroje (housle, flétna, trubka), zpěv (soprán/alt) a pravou ruku klavíru.</p>
          <p><strong>Pomůcka pro linky (odspodu nahoru):</strong> <em>e' – g' – h' – d'' – f''</em> („Eva Griluje Houby, Dana Fazole“); mezery: <em>f' – a' – c'' – e''</em> („Fenka Andulka Cupitá Elegantně“).</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Poslechnout opěrné g' (G4)</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>Basový klíč (klíč F)</h5>
          <p>Obě tečky ohraničují <strong>4. linku odspodu = malé f (F3)</strong>. Běžný pro levou ruku klavíru, violoncello, kontrabas, baskytaru, pozoun, fagot a hluboké mužské hlasy.</p>
          <p><strong>Pomůcka pro linky (odspodu nahoru):</strong> <em>G – H – d – f – a</em> („Gustav Hledá Dva Fialové Autobusy“); mezery: <em>A – c – e – g</em> („Adam Cinká Elegantním Gongem“).</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Poslechnout opěrné f (F3)</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Altový klíč (klíč C)</h5>
          <p>Střed značky ukazuje přesně na <strong>3. (prostřední) linku = jednočárkované c' (C4 / střední C)</strong>. Hlavní klíč violy a starších sborových sazeb.</p>
          <p><strong>Trik se souměrností:</strong> Protože střední <code>C4</code> sedí přesně uprostřed, leží <em>c'</em> na 3. lince, <em>e'</em> na 4. lince, <em>g'</em> na 5. lince a směrem dolů <em>a</em> na 2. lince a <em>f</em> na 1. lince.</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Poslechnout opěrné c' (C4)</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>Totéž střední C (C4) spojuje všechny tři osnovy:</strong> V <strong>houslovém klíči</strong> leží c' na 1. pomocné lince <em>dole</em>, v <strong>altovém klíči</strong> přesně <em>uprostřed (3. linka)</em> a v <strong>basovém klíči</strong> na 1. pomocné lince <em>nahoře</em>!</div>
        <div><strong>Další zvláštní klíče (výhled):</strong> <strong>Tenorový klíč</strong> posouvá tentýž klíč C o linku výš na 4. linku (často pro vysoká místa violoncella, fagotu nebo pozounu). Oktávové klíče (houslový klíč s malou 8 pod sebou nebo nad sebou) pohodlně posunou kytaru nebo pikolu o celou oktávu bez zmatku pomocných linek.</div>
      </div>
    </article>

    <!-- 4. Bis zu 3 Hilfslinien oben & unten -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Jisté čtení pomocných linek</span> <span class="k-ratio-chip">Až ±3 pomocné linky</span>
      </div>
      <h4>Ven z klece 5 linek – bez počítání</h4>
      <p>
        Když tóny leží nad 5. linkou nebo pod 1. linkou, osnova se jen pro danou notu prodlouží krátkými <strong>pomocnými linkami</strong>. V této aplikaci trénuješ až <strong>3 pomocné linky oběma směry</strong> – přesně ten rozsah, který se v kapelních, orchestrálních a klavírních notách vyskytuje denně.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>Houslový klíč: 3 pomocné linky dole i nahoře</h5>
          <p>Obrázek ukazuje vlevo 3., 2. a 1. pomocnou linku dole (<code>f – a – c'</code>), uprostřed prostřední linku <code>h'</code> a vpravo 1., 2. a 3. pomocnou linku nahoře (<code>a'' – c''' – e'''</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>Basový klíč: hluboké rejstříky a vysoké polohy</h5>
          <p>Směrem dolů sahají 3 pomocné linky přes <code>E – C</code> až ke kontra A (<code>A₁</code> = <code>A1</code>), směrem nahoru přes střední <code>c'</code> až k <code>e'</code> a <code>g'</code> pro melodickou hru violoncella nebo levé ruky.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Orientační bod místo počítání:</strong> Zapamatuj si v každém směru dvě pevné „bóje“ – v houslovém klíči např. dole <code>c'</code> (1. linka) a <code>a</code> (2. linka) a nahoře <code>a''</code> (1. linka) a <code>c'''</code> (2. linka). Každý tón hned nad nimi nebo pod nimi přečteš jako sousední krok.</li>
        <li><strong>Poznávej vzorce linek a mezer:</strong> Z <em>linky na linku</em> nebo z <em>mezery do mezery</em> je to vždy tercie (jako v kvintakordu!), z linky do mezery sekunda. Ušetří ti to aspoň polovinu přemýšlení.</li>
      </ul>
    </article>

    <!-- 5. Vorzeichen & Schreibweisen -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Posuvky a zápis</span> <span class="k-ratio-chip">♯ • ♭ • H vs. B</span>
      </div>
      <h4>Černé klávesy, enharmonika a past H/B</h4>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${accSvg}
          <div class="k-btn-row" style="margin-top:0.25rem;">
            <button type="button" class="btn-tool" data-play-solo-note="F4">▶ F4</button>
            <button type="button" class="btn-tool" data-play-solo-note="F#4">▶ F♯4 / Fis</button>
            <button type="button" class="btn-tool" data-play-solo-note="Bb4">▶ B♭4 / B</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          <ul class="k-physics-list">
            <li><strong>Křížek (<code>♯</code>):</strong> Zvyšuje základní tón přesně o <strong>1 půltón</strong> (o jednu klávesu doprava). Z <code>F</code> se stane <code>Fis</code> / <code>F♯</code>.</li>
            <li><strong>Béčko (<code>♭</code>):</strong> Snižuje základní tón přesně o <strong>1 půltón</strong> (o jednu klávesu doleva). Z <code>G</code> se stane <code>Ges</code> / <code>G♭</code>.</li>
            <li><strong>Enharmonická záměna:</strong> Na klaviatuře sdílejí např. <code>Fis (F♯)</code> a <code>Ges (G♭)</code> přesně tutéž černou klávesu – v notách ale podle tóniny uvidíš různé stupně!</li>
            <li><strong>Pozor, česky vs. mezinárodně:</strong> Česky se bílá klávesa pod C jmenuje <strong>H</strong> a snížená černá klávesa <strong>B</strong>. Mezinárodně (např. anglicky) se bílá klávesa jmenuje <strong>B</strong> a černá <strong>B♭</strong> – ve francouzštině, italštině nebo španělštině naopak <strong>si</strong> a <strong>si♭</strong>. Kdykoli to můžeš přepnout v <em>nastavení aplikace</em>.</li>
          </ul>
        </div>
      </div>
    </article>

    <!-- 6. Generalvorzeichen & Tonarten vom Blatt -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Tóniny a předznamenání</span> <span class="k-ratio-chip">Zpěv a hra z listu s ♮</span>
      </div>
      <h4>Když posuvky platí pro celou skladbu</h4>
      <p>
        Místo aby se <code>♯</code> nebo <code>♭</code> tisklo před každou jednotlivou notu, stojí stálé posuvky tóniny hned <strong>na začátku vedle notového klíče</strong>. Mění daný tón ve <strong>všech oktávách</strong>, dokud nezasáhne odrážka (<code>♮</code>).
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Křížkové tóniny (pořadí: Fis – Cis – Gis – Dis – Ais – Eis)</h5>
          <p>V <strong>D dur (2♯)</strong> se z každého <code>F</code> stane <code>Fis</code> a z každého <code>C</code> <code>Cis</code> – teprve <code>♮</code> před poslední notou udělá z <code>F</code> zase bílou klávesu!</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>Béčkové tóniny (pořadí: B – Es – As – Des – Ges – Ces)</h5>
          <p>V <strong>Es dur (3♭)</strong> stojí <code>B</code>, <code>Es</code> a <code>As</code> na začátku osnovy a automaticky promění každou odpovídající notu – dokud je nezruší <code>♮</code> (jako před poslední notou: a místo as).</p>
        </div>
      </div>
    </article>
  `;
},
  tr: function renderNotationReferenceHTML_TR() {
  const staffFn = typeof buildNotationKnowledgeStaffSVG === "function" ? buildNotationKnowledgeStaffSVG : null;
  const trebleAnchorSvg = staffFn ? staffFn("treble", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const bassAnchorSvg = staffFn ? staffFn("bass", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const altoAnchorSvg = staffFn ? staffFn("alto", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const ledgerSvg = staffFn ? staffFn("treble", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const ledgerBassSvg = staffFn ? staffFn("bass", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const accSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 0 },
    { step: 1, accidental: 1 },
    { step: 2, accidental: -1 },
    { step: 4, accidental: 0 },
    { step: 4, accidental: -1 }
  ], { width: 320, showLabels: true }) : "";
  const keySigSharpSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 1 },
    { step: 5, accidental: 1 },
    { step: 1, accidental: 0 }
  ], { width: 300, keySignatureId: "D", showLabels: true }) : "";
  const keySigFlatSvg = staffFn ? staffFn("treble", [
    { step: 4, accidental: -1 },
    { step: 7, accidental: -1 },
    { step: 3, accidental: 0 }
  ], { width: 300, keySignatureId: "Eb", showLabels: true }) : "";
  const octaveBassSvg = staffFn ? staffFn("bass", [-4, 3, 10], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";
  const octaveTrebleSvg = staffFn ? staffFn("treble", [-2, 5, 12], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. 5 çizgili dizek (porte)</span>
        <span class="k-ratio-chip">Çizgiler &amp; aralıklar</span>
      </div>
      <h4>Müzik kâğıt üzerinde nasıl okunur hale gelir?</h4>
      <p>
        Nota yazısı bir koordinat sistemi gibi çalışır: <strong>dikey eksen</strong> perdeyi (daha yukarı = daha tiz, daha aşağı = daha pes), <strong>yatay eksen</strong> ise soldan sağa akan zamanı temsil eder.
      </p>
      <ul class="k-physics-list">
        <li><strong>Her zaman alttan üste say:</strong> Bir dizekte <strong>5 çizgi</strong> (en alttaki 1.'den en üstteki 5.'ye) ve aralarında <strong>4 aralık</strong> bulunur.</li>
        <li><strong>Çizgi – aralık dönüşümü:</strong> Bir çizgiden bitişiğindeki aralığa geçmek her zaman <strong>tek bir diyatonik basamak</strong> çıkmak ya da inmektir (<code>C → D → E → F → G → A → B</code> / Do'dan Si'ye).</li>
        <li><strong>Anahtar neden şarttır:</strong> Anahtar olmadan çizgiler sessizdir: çizgilerden birine <em>kesin bir referans notası</em> sabitleyen şey anahtardır.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Nota adları &amp; oktavlar</span>
        <span class="k-ratio-chip" dir="ltr">C3 • C4 • C5</span>
      </div>
      <h4>Hangi do? Oktav numaraları &amp; orta do</h4>
      <p>
        Yedi nota <code>do re mi fa sol la si</code> (<code>C D E F G A B</code>) klavyenin tamamında tekrar eder. Bu yüzden ad tek başına desendeki <em>hangi</em> tuşun kastedildiğini söyler, ama <em>nerede</em> olduğunu söylemez. Oktav numarasıyla tek bir tuş belirlenir: <code>C4</code> herhangi bir do değil, piyanonun orta do’sudur.
      </p>
      <ul class="k-physics-list">
        <li><strong>Her oktav do’dan başlar:</strong> her oktav numarası <code>do</code>’dan <code>si</code>’ye kadar gider ve ancak bir sonraki do’da değişir. Bu yüzden <code>C4</code>’ün hemen <em>altındaki</em> si <code>B3</code>’tür.</li>
        <li><strong>Bilimsel (uluslararası) gösterim:</strong> orta do <code>C4</code>, akort la’sı <code>A4</code> = 440 Hz. Bir oktav yukarısı <code>C5</code>, bir oktav aşağısı <code>C3</code>. Piyano <code>A0</code>’dan <code>C8</code>’e kadar uzanır.</li>
        <li><strong>Alman gösterimi (Helmholtz):</strong> büyük ve küçük harfler ile kesme işaretleri. <code>C</code> (büyük oktav) = C2, <code>c</code> (küçük oktav) = C3, <code>c'</code> = C4, <code>c''</code> = C5, <code>c'''</code> = C6. Daha aşağıda <code>C₁</code> (kontra oktav, = C1) ve <code>C₂</code> (= C0) gelir.</li>
        <li><strong>Neden büyük ve küçük harf?</strong> Bu adlar eski Alman org tablatüründen gelir: pes sesler büyük, daha tiz sesler küçük harfle yazılır, her yeni oktav için harfin üstüne bir çizgi çekilirdi. Küçük harfler için pratik kural: işaret sayısı + 3 = oktav numarası.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>Fa anahtarı: C2, C3, C4</h5>
          <p>Oktav aralıklı üç do: alttaki 2. ek çizgide <code>C2</code>, 2. aralıkta <code>C3</code> ve üstteki 1. ek çizgide <code>C4</code>.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C2</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ C3</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>Sol anahtarı: C4, C5, C6</h5>
          <p>Sol anahtarında devam eder: alttaki 1. ek çizgide <code>C4</code>, 3. aralıkta <code>C5</code> ve üstteki 2. ek çizgide <code>C6</code>.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ C5</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ C6</button>
          </div>
        </div>
      </div>
      <p><strong>Piyanonun tüm oktavları bir bakışta:</strong></p>
      <ul class="k-physics-list">
        <li><strong>Oktav 0</strong> (<code>C₂ – B₂</code>): yalnızca piyanonun en pes üç tuşu, <code>A0</code>’dan (27,5 Hz) itibaren.</li>
        <li><strong>Oktav 1</strong> (kontra oktav, <code>C₁ – B₁</code>): en derin bas sesler, ör. kontrbas ve bas gitarın pes <code>E1</code>’i (41 Hz).</li>
        <li><strong>Oktav 2</strong> (büyük oktav, <code>C – B</code>): ör. çellonun do teli ve gitarın pes mi’si (<code>E2</code>).</li>
        <li><strong>Oktav 3</strong> (küçük oktav, <code>c – b</code>): erkek seslerinin ana bölgesi; kemanın en pes notası <code>G3</code>’tür.</li>
        <li><strong>Oktav 4</strong> (<code>c' – b'</code>): orta do ve akort la’sı <code>A4</code> = 440 Hz.</li>
        <li><strong>Oktav 5</strong> (<code>c'' – b''</code>): tiz kadın sesleri, flüt ve keman.</li>
        <li><strong>Oktav 6</strong> (<code>c''' – b'''</code>): pikolo ve sopranın en tiz notaları – Gece Kraliçesi <code>F6</code>’ya kadar çıkar.</li>
        <li><strong>Oktav 7</strong> (<code>c'''' – b''''</code>); üstünde yalnızca piyanonun en tiz tuşu olan <code>C8</code> kalır.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>Bu uygulamada:</strong> notaların altındaki adlar, uygulama ayarlarındaki “Nota Adlandırma” ayarına göre değişir: “Uluslararası” <code>C4</code>, <code>F♯5</code>, <code>B2</code>; “Alman Sistemi” <code>c'</code>, <code>fis''</code>, <code>H</code> gösterir.</div>
        <div><strong>Klavye &amp; DAW’larda dikkat:</strong> bazı programlar ve çalgılar (ör. Ableton Live veya Yamaha klavyeler) orta do’yu <code>C4</code> yerine <code>C3</code> olarak adlandırır. MIDI numarası her zaman nettir: orta do daima 60 numaralı notadır.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. 3 ana anahtar (ve özel anahtarlar)</span>
        <span class="k-ratio-chip">Sol • Fa • Do (3. çizgi)</span>
      </div>
      <h4>Aynı klavyeye üç farklı bakış</h4>
      <p>
        Turuncuyla vurgulanan çizgi her anahtarın tam <strong>dayanak noktasını</strong> gösterir. Komşu tüm notaları bir anda çıkarmak için o tek referansı aklında tut.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>Sol anahtarı (G)</h5>
          <p>Ortadaki kıvrımı <strong>2. çizgiyi = Sol4 (G4)</strong> sarar. Şan (soprano/alto), keman, flüt, trompet, gitar ve piyanonun sağ eli için standarttır.</p>
          <p><strong>Referanslar (alttan üste):</strong> çizgiler <em>Mi – Sol – Si – Re – Fa</em>; aralıklar <em>Fa – La – Do – Mi</em>.</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Sol4 (G4) dayanağını dinle</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>Fa anahtarı (F)</h5>
          <p>İki noktası <strong>4. çizgiyi = Fa3 (F3)</strong> çerçeveler. Piyanonun sol eli, çello, kontrbas, bas gitar, trombon ve pes sesler için vazgeçilmezdir.</p>
          <p><strong>Referanslar (alttan üste):</strong> çizgiler <em>Sol – Si – Re – Fa – La</em>; aralıklar <em>La – Do – Mi – Sol</em>.</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Fa3 (F3) dayanağını dinle</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Alto / Do anahtarı (3. çizgi)</h5>
          <p>Tam merkezi <strong>3. (orta) çizgiyi = orta Do (C4)</strong> işaret eder. Orkestrada viyolanın ve pek çok çoksesli partisyonun doğal anahtarıdır.</p>
          <p><strong>Simetri ipucu:</strong> Ortadaki <code>C4</code>'ün üstüne <em>Mi</em> (4.) ve <em>Sol</em> (5.), hemen altına ise <em>La</em> (2.) ve <em>Fa</em> (1.) yerleşir.</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Do4 (C4) dayanağını dinle</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>Aynı orta Do (C4) üç anahtarı birbirine bağlar:</strong> <strong>Sol anahtarında</strong> <em>alttaki</em> 1. ek çizgide; <strong>Alto anahtarında</strong> tam <em>ortada (3. çizgi)</em>; <strong>Fa anahtarında</strong> ise <em>üstteki</em> 1. ek çizgide durur.</div>
        <div><strong>Özel anahtarlar (önizleme):</strong> <strong>Tenor anahtarı (4. çizgi Do)</strong> çello, fagot veya trombonun tiz pasajları için orta Do'yu 4. çizgiye koyar; oktavlı anahtarlar (altında veya üstünde küçük 8 olan sol anahtarı) ise gitar veya pikoloda ek çizgi kalabalığını önler.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. 3 ek çizgiye kadar</span>
        <span class="k-ratio-chip">±3 ek çizgi</span>
      </div>
      <h4>Çizgi çizgi saymadan üstte ve altta okumak</h4>
      <p>
        Melodi 5 çizginin dışına taştığında <strong>ek çizgi</strong> denen kısa çizgiler dizeği yerel olarak uzatır. Burada <strong>altta ve üstte 3 ek çizgiye kadar</strong> — orkestra ve piyano partisyonlarının gerçek aralığında — çalışırsın.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>Sol anahtarı: ±3 ek çizgi</h5>
          <p>Solda: altta 3., 2. ve 1. ek çizgi (<code>F3 – A3 – C4</code>); ortada: <code>B4</code>; sağda: üstte 1., 2. ve 3. ek çizgi (<code>A5 – C6 – E6</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>Fa anahtarı: derin pesler &amp; melodik tiz bölge</h5>
          <p>Aşağıda: 3 ek çizgi <code>A1</code>'e kadar iner; yukarıda: orta Do (<code>C4</code>), <code>E4</code> ve <code>G4</code>'e doğru açılır.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Dizek dışında 2 dayanak noktası ezberle:</strong> 1. ve 2. ek çizgiyi sabitle (ör. Sol anahtarının altında <code>C4</code> ve <code>A3</code>, üstünde <code>A5</code> ve <code>C6</code>); böylece komşu her dereceyi anında tanırsın.</li>
        <li><strong>Üçlü atlayışlarını fark et:</strong> Bir ek çizgiden doğrudan bir sonrakine geçmek her zaman bir <strong>üçlü</strong> atlar (üst üste dizili akorlarla aynı ilke).</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Değiştiriciler &amp; adlandırma sistemleri</span>
        <span class="k-ratio-chip">♯ • ♭ • B vs H</span>
      </div>
      <h4>Siyah tuşlar, anarmoni &amp; Almanca farkı</h4>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${accSvg}
          <div class="k-btn-row" style="margin-top:0.25rem;">
            <button type="button" class="btn-tool" data-play-solo-note="F4">▶ F4</button>
            <button type="button" class="btn-tool" data-play-solo-note="F#4">▶ F♯4 / G♭4</button>
            <button type="button" class="btn-tool" data-play-solo-note="Bb4">▶ B♭4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          <ul class="k-physics-list">
            <li><strong>Diyez (<code>♯</code>):</strong> Notayı <strong>1 yarım ton</strong> yükseltir (sağdaki tuş). <code>F</code> → <code>F♯</code> olur.</li>
            <li><strong>Bemol (<code>♭</code>):</strong> Notayı <strong>1 yarım ton</strong> alçaltır (soldaki tuş). <code>G</code> → <code>G♭</code> olur.</li>
            <li><strong>Anarmoni:</strong> Klavyede <code>F♯</code> ve <code>G♭</code> birebir aynı siyah tuştur: yalnızca armonik işleve göre yazılış değişir.</li>
            <li><strong>Almanca gösterime dikkat:</strong> Almanca notasyonda beyaz <em>Si (B)</em> tuşu <strong>H</strong>, <em>Si♭ (B♭)</em> ise <strong>B</strong> olarak yazılır! <em>Uygulama Ayarları</em>'ndan sistemler arasında rahatça geçiş yapabilirsin.</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Donanımlar &amp; deşifre okuma</span>
        <span class="k-ratio-chip">Donanım ♯/♭ + ♮</span>
      </div>
      <h4>Değiştiriciler tüm dizek boyunca geçerli olduğunda</h4>
      <p>
        Her notanın önüne tekrar tekrar <code>♯</code> veya <code>♭</code> yazmak yerine, <strong>anahtarın hemen yanına</strong> konan donanım bir natürel (<code>♮</code>) işareti çıkana kadar o dereceleri <strong>tüm oktavlarda</strong> otomatik olarak değiştirir.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Diyezli tonlar (sıra: Fa – Do – Sol – Re – La – Mi)</h5>
          <p><strong>Re majörde (2♯)</strong> her <code>Fa</code> → <code>Fa♯</code> ve her <code>Do</code> → <code>Do♯</code> olur; yalnızca 3. notanın önündeki natürel (<code>♮</code>) doğal Fa'yı geri getirir.</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>Bemollü tonlar (sıra: Si – Mi – La – Re – Sol – Do)</h5>
          <p><strong>Mi♭ majörde (3♭)</strong> <code>Si♭</code>, <code>Mi♭</code> ve <code>La♭</code> olası bir natürele (<code>♮</code>) kadar baştan itibaren tüm dizeği yönetir.</p>
        </div>
      </div>
    </article>
  `;
},
  uk: function renderNotationReferenceHTML_UK() {
  const staffFn = typeof buildNotationKnowledgeStaffSVG === "function" ? buildNotationKnowledgeStaffSVG : null;
  const trebleAnchorSvg = staffFn ? staffFn("treble", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const bassAnchorSvg = staffFn ? staffFn("bass", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const altoAnchorSvg = staffFn ? staffFn("alto", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const ledgerSvg = staffFn ? staffFn("treble", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const ledgerBassSvg = staffFn ? staffFn("bass", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const accSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 0 },
    { step: 1, accidental: 1 },
    { step: 2, accidental: -1 },
    { step: 4, accidental: 0 },
    { step: 4, accidental: -1 }
  ], { width: 320, showLabels: true }) : "";
  const keySigSharpSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 1 },
    { step: 5, accidental: 1 },
    { step: 1, accidental: 0 }
  ], { width: 300, keySignatureId: "D", showLabels: true }) : "";
  const keySigFlatSvg = staffFn ? staffFn("treble", [
    { step: 4, accidental: -1 },
    { step: 7, accidental: -1 },
    { step: 3, accidental: 0 }
  ], { width: 300, keySignatureId: "Eb", showLabels: true }) : "";
  const octaveBassSvg = staffFn ? staffFn("bass", [-4, 3, 10], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";
  const octaveTrebleSvg = staffFn ? staffFn("treble", [-2, 5, 12], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. П’ятилінійний нотний стан</span>
        <span class="k-ratio-chip">Лінійки й проміжки</span>
      </div>
      <h4>Як музика перетворюється на координати</h4>
      <p>
        Нотний запис працює як точний графік: <strong>вертикальна вісь</strong> задає висоту звука (вище = вищий тон, нижче = басовитіший), а <strong>горизонтальна вісь</strong> рухає час зліва направо.
      </p>
      <ul class="k-physics-list">
        <li><strong>Завжди рахуй знизу вгору:</strong> Нотний стан має <strong>5 лінійок</strong> (1-ша внизу, 5-та вгорі) та <strong>4 проміжки</strong> між ними.</li>
        <li><strong>Чергування «лінійка – проміжок»:</strong> Перехід із лінійки на сусідній проміжок (чи навпаки) завжди дорівнює рівно <strong>одному діатонічному кроку</strong> (<code>C → D → E → F → G → A → B</code>).</li>
        <li><strong>Навіщо потрібен ключ:</strong> Без ключа лінійки безіменні — саме ключ закріплює <em>один точний орієнтир</em> на певній лінійці.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Назви нот &amp; октави</span>
        <span class="k-ratio-chip" dir="ltr">C3 • C4 • C5</span>
      </div>
      <h4>Яке саме до? Октави, до першої октави &amp; c'</h4>
      <p>
        Сім основних звуків <code>до ре мі фа соль ля сі</code> (<code>C D E F G A B</code>) повторюються по всій клавіатурі. Тому сама назва вказує лише, <em>яка</em> клавіша у візерунку мається на увазі, але не <em>де</em> вона. Лише назва з октавою визначає одну конкретну клавішу: <code>C4</code> – це не будь-яке до, а до першої октави, середнє до фортепіано.
      </p>
      <ul class="k-physics-list">
        <li><strong>Октава завжди починається з до:</strong> кожна октава охоплює звуки від <code>до</code> до <code>сі</code>, а назва змінюється лише на наступному до. Тому сі одразу <em>під</em> <code>C4</code> – це <code>B3</code> (сі малої октави).</li>
        <li><strong>Назви октав:</strong> знизу вгору – субконтроктава, контроктава, велика, мала, перша, друга, третя, четверта і п’ята октава. До першої октави = <code>C4</code>, до другої = <code>C5</code>, до малої = <code>C3</code>, до великої = <code>C2</code>.</li>
        <li><strong>Наукова (міжнародна) нотація:</strong> рахує октави цифрами, які теж змінюються на до. Ля першої октави = <code>A4</code> = 440 Hz. Фортепіано звучить від <code>A0</code> до <code>C8</code>.</li>
        <li><strong>Німецька нотація (Гельмгольц):</strong> великі й малі літери з рисками. <code>C</code> (велика октава) = C2, <code>c</code> (мала) = C3, <code>c'</code> (перша) = C4, <code>c''</code> (друга) = C5, <code>c'''</code> (третя) = C6, нижче – <code>C₁</code> (контроктава) і <code>C₂</code> (субконтроктава). Назви походять від давньої німецької органної табулатури, де над літерами справді ставили риски.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>Басовий ключ: C2, C3, C4</h5>
          <p>Три до на відстані октави: <code>C2</code> на 2-й додатковій лінійці знизу, <code>C3</code> у 2-му проміжку і <code>C4</code> на 1-й додатковій лінійці зверху.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C2</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ C3</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>Скрипковий ключ: C4, C5, C6</h5>
          <p>Скрипковий ключ продовжує: <code>C4</code> на 1-й додатковій лінійці знизу, <code>C5</code> у 3-му проміжку і <code>C6</code> на 2-й додатковій лінійці зверху.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ C5</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ C6</button>
          </div>
        </div>
      </div>
      <p><strong>Усі октави фортепіано одним поглядом:</strong></p>
      <ul class="k-physics-list">
        <li><strong>Субконтроктава</strong> (<code>C0 – B0</code>, <code>C₂ – H₂</code>): лише три найнижчі клавіші фортепіано, від <code>A0</code> (27,5 Hz).</li>
        <li><strong>Контроктава</strong> (<code>C1 – B1</code>, <code>C₁ – H₁</code>): найглибші басові звуки, напр. низьке <code>E1</code> контрабаса й бас-гітари (41 Hz).</li>
        <li><strong>Велика октава</strong> (<code>C2 – B2</code>, <code>C – H</code>): напр. струна до віолончелі та низьке мі (<code>E2</code>) гітари.</li>
        <li><strong>Мала октава</strong> (<code>C3 – B3</code>, <code>c – h</code>): основний діапазон чоловічих голосів; найнижчий звук скрипки – <code>G3</code>.</li>
        <li><strong>Перша октава</strong> (<code>C4 – B4</code>, <code>c' – h'</code>): середнє до і камертонне ля <code>A4</code> = 440 Hz.</li>
        <li><strong>Друга октава</strong> (<code>C5 – B5</code>, <code>c'' – h''</code>): високі жіночі голоси, флейта і скрипка.</li>
        <li><strong>Третя октава</strong> (<code>C6 – B6</code>, <code>c''' – h'''</code>): флейта-піколо і найвищі ноти сопрано – Цариця ночі співає аж до <code>F6</code>.</li>
        <li><strong>Четверта октава</strong> (<code>C7 – B7</code>), а над нею лише <code>C8</code> – до п’ятої октави, найвища клавіша фортепіано.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>У цьому застосунку:</strong> підписи під нотами залежать від налаштування «Позначення висот» у налаштуваннях застосунку: «Міжнародна» показує <code>C4</code>, <code>F♯5</code>, <code>B2</code>; «Німецька» – <code>c'</code>, <code>fis''</code>, <code>H</code>.</div>
        <div><strong>Увага з клавішними &amp; DAW:</strong> деякі програми та інструменти (напр. Ableton Live або клавішні Yamaha) називають середнє до не <code>C4</code>, а <code>C3</code>. Однозначним є номер MIDI: середнє до – завжди нота 60.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. 3 головні ключі (і спецключі)</span>
        <span class="k-ratio-chip">Скрипковий • Басовий • Альтовий</span>
      </div>
      <h4>Три погляди на ту саму клавіатуру</h4>
      <p>
        Помаранчева лінійка підсвічує <strong>опорну ноту</strong> кожного ключа. Варто запам’ятати цей один маяк, щоб миттєво зчитувати сусідні ступені.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>Скрипковий ключ (ключ Соль)</h5>
          <p>Завиток центру охоплює <strong>2-гу лінійку знизу = Соль першої октави (G4)</strong>. Стандарт для вокалу (сопрано/альт), скрипки, флейти, труби, гітари й правої руки фортепіано.</p>
          <p><strong>Орієнтири (знизу → вгору):</strong> лінійки <em>Мі – Соль – Сі – Ре – Фа</em>; проміжки <em>Фа – Ля – До – Мі</em> (FACE).</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Почути орієнтир G4</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>Басовий ключ (ключ Фа)</h5>
          <p>Дві крапки обрамлюють <strong>4-ту лінійку знизу = Фа малої октави (F3)</strong>. Основа для лівої руки фортепіано, віолончелі, контрабаса, бас-гітари, тромбона, фагота й чоловічих басів.</p>
          <p><strong>Орієнтири (знизу → вгору):</strong> лінійки <em>Соль – Сі – Ре – Фа – Ля</em>; проміжки <em>Ля – До – Мі – Соль</em>.</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Почути орієнтир F3</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Альтовий ключ (ключ До на 3-й лінійці)</h5>
          <p>Центр знака вказує точно на <strong>3-тю (середню) лінійку = До першої октави (C4)</strong>. Основний ключ альта в оркестрі та класичної хорової поліфонії.</p>
          <p><strong>Симетрія ключа До:</strong> Оскільки <code>C4</code> стоїть точно посередині, угору на 4-й і 5-й лінійках лежать <em>Мі</em> та <em>Соль</em>, а вниз на 2-й і 1-й — <em>Ля</em> та <em>Фа</em>.</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Почути орієнтир C4</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>Та сама середня До (C4) з’єднує всі три ключі:</strong> у <strong>скрипковому</strong> вона лежить на 1-й додатковій лінійці <em>знизу</em>, в <strong>альтовому</strong> — точно в <em>центрі (3-тя лінійка)</em>, а в <strong>басовому</strong> — на 1-й додатковій лінійці <em>зверху</em>!</div>
        <div><strong>Спеціальні ключі (огляд):</strong> <strong>Теноровий ключ</strong> піднімає той самий ключ До на 4-ту лінійку (для високих партій віолончелі, фагота чи тромбона), а октавні ключі (скрипковий ключ із маленькою 8 знизу чи згори) зміщують нотацію гітари чи флейти-піколо без зайвих додаткових лінійок.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. До 3 додаткових лінійок</span>
        <span class="k-ratio-chip">±3 додаткові лінійки</span>
      </div>
      <h4>Читаємо високо й низько без повільного перерахунку</h4>
      <p>
        Коли мелодія піднімається вище 5-ї або спускається нижче 1-ї лінійки, тільки під цією нотою малюють короткі <strong>додаткові лінійки</strong>. У тренажері охоплено до <strong>3 додаткових лінійок в обидва боки</strong> — саме той обсяг, що щодня трапляється в нотах для ансамблю й фортепіано.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>Скрипковий ключ: ±3 додаткові лінійки</h5>
          <p>Ліворуч: 3-тя, 2-га і 1-ша лінійки знизу (<code>F3 – A3 – C4</code>); у центрі: <code>B4</code>; праворуч: 1-ша, 2-га і 3-тя лінійки зверху (<code>A5 – C6 – E6</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>Басовий ключ: глибокий бас і верхній регістр</h5>
          <p>Униз 3 лінійки сягають через <code>E2 – C2</code> до субконтр/контр-Ля (<code>A1</code>), а вгору через середню <code>C4</code> відкривають <code>E4</code> і <code>G4</code>.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Запам’ятай по 2 «буйки» за межами стану:</strong> Зафіксуй 1-шу та 2-гу додаткову лінійку (напр., <code>C4</code> і <code>A3</code> під скрипковим або <code>A5</code> і <code>C6</code> над ним) та зчитуй сусідів у проміжках миттєво.</li>
        <li><strong>Бач кроки через лінійку:</strong> Стрибок із додаткової лінійки на наступну додаткову лінійку завжди дорівнює <strong>терції</strong> — так само, як будуються тризвуки!</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Знаки альтерації та нотації</span>
        <span class="k-ratio-chip">♯ • ♭ • B vs H</span>
      </div>
      <h4>Чорні клавіші, енгармонізм і німецька система H / B</h4>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${accSvg}
          <div class="k-btn-row" style="margin-top:0.25rem;">
            <button type="button" class="btn-tool" data-play-solo-note="F4">▶ F4</button>
            <button type="button" class="btn-tool" data-play-solo-note="F#4">▶ F♯4 / G♭4</button>
            <button type="button" class="btn-tool" data-play-solo-note="Bb4">▶ B♭4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          <ul class="k-physics-list">
            <li><strong>Дієз (<code>♯</code>):</strong> Підвищує ноту рівно на <strong>1 півтон</strong> (на сусідню клавішу праворуч). Із <code>F</code> утворюється <code>F♯</code>.</li>
            <li><strong>Бемоль (<code>♭</code>):</strong> Знижує ноту рівно на <strong>1 півтон</strong> (ліворуч). Із <code>G</code> утворюється <code>G♭</code>.</li>
            <li><strong>Енгармонійна рівність:</strong> На клавіатурі <code>F♯</code> і <code>G♭</code> — та сама фізична клавіша, але в нотах написання показує гармонічну функцію.</li>
            <li><strong>Німецька vs міжнародна нотація:</strong> У німецькій традиції чиста біла нота <em>Сі (B)</em> позначається літерою <strong>H</strong>, а <em>Сі-бемоль (B♭)</em> — літерою <strong>B</strong>! Обидва варіанти можна перемикати в <em>Налаштуваннях застосунку</em>.</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Тональності та ключові знаки</span>
        <span class="k-ratio-chip">Читання з ♮</span>
      </div>
      <h4>Коли знаки альтерації діють на весь нотний стан</h4>
      <p>
        Замість того щоб ставити <code>♯</code> чи <code>♭</code> перед кожною нотою, ключові знаки стоять <strong>одразу після ключа</strong> і автоматично змінюють відповідні ступені у <strong>всіх октавах</strong>, доки їх не скасує бекар (<code>♮</code>).
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Дієзні тональності (Порядок: Фа – До – Соль – Ре – Ля – Мі)</h5>
          <p>У <strong>Ре мажорі (2♯)</strong> кожна <code>Fa</code> стає <code>F♯</code>, а <code>Do</code> стає <code>C♯</code> — і лише бекар (<code>♮</code>) перед третьою нотою повертає білу <code>F</code>.</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>Бемольні тональності (Порядок: Сі – Мі – Ля – Ре – Соль – До)</h5>
          <p>У <strong>Мі♭ мажорі (3♭)</strong> знаки <code>B♭</code>, <code>E♭</code> і <code>A♭</code> діють від самого початку стану, доки не з’явиться знак відміни <code>♮</code>.</p>
        </div>
      </div>
    </article>
  `;
},
  ur: function renderNotationReferenceHTML_UR() {
  const staffFn = typeof buildNotationKnowledgeStaffSVG === "function" ? buildNotationKnowledgeStaffSVG : null;
  const trebleAnchorSvg = staffFn ? staffFn("treble", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const bassAnchorSvg = staffFn ? staffFn("bass", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const altoAnchorSvg = staffFn ? staffFn("alto", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const ledgerSvg = staffFn ? staffFn("treble", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const ledgerBassSvg = staffFn ? staffFn("bass", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const accSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 0 },
    { step: 1, accidental: 1 },
    { step: 2, accidental: -1 },
    { step: 4, accidental: 0 },
    { step: 4, accidental: -1 }
  ], { width: 320, showLabels: true }) : "";
  const keySigSharpSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 1 },
    { step: 5, accidental: 1 },
    { step: 1, accidental: 0 }
  ], { width: 300, keySignatureId: "D", showLabels: true }) : "";
  const keySigFlatSvg = staffFn ? staffFn("treble", [
    { step: 4, accidental: -1 },
    { step: 7, accidental: -1 },
    { step: 3, accidental: 0 }
  ], { width: 300, keySignatureId: "Eb", showLabels: true }) : "";
  const octaveBassSvg = staffFn ? staffFn("bass", [-4, 3, 10], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";
  const octaveTrebleSvg = staffFn ? staffFn("treble", [-2, 5, 12], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. پانچ لائنوں کا اسٹاف</span>
        <span class="k-ratio-chip">لائنیں اور خانے</span>
      </div>
      <h4>کاغذ پر سُر اور وقت کا نقشہ کیسے بنتا ہے</h4>
      <p>
        معیاری نوٹیشن ایک گراف کی طرح کام کرتی ہے: <strong>عمودی محور</strong> سُر کی بلندی دکھاتا ہے (اوپر = باریک/تیز سُر، نیچے = بھاری/باس سُر)، جبکہ <strong>افقی محور</strong> ہمیشہ <strong>بائیں سے دائیں</strong> وقت میں آگے بڑھتا ہے۔
      </p>
      <ul class="k-physics-list">
        <li><strong>ہمیشہ نیچے سے اوپر گنیں:</strong> ہر اسٹاف میں <strong>5 لائنیں</strong> (نیچے 1st، اوپر 5th) اور ان کے بیچ <strong>4 خانے</strong> ہوتے ہیں۔</li>
        <li><strong>لائن – خانہ – لائن کی باری:</strong> لائن سے ساتھ والے خانے (یا خانے سے لائن) پر جانے سے سُر عین <strong>ایک اسکیل قدم</strong> بدلتا ہے (<code>C → D → E → F → G → A → B</code>)۔</li>
        <li><strong>کلیف کی ضرورت کیوں ہے:</strong> اکیلی پانچ لکیروں کا کوئی نام نہیں ہوتا — کلیف ایک مخصوص لائن پر <em>ایک واضح نشانی سُر</em> طے کر دیتا ہے۔</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. نوٹ کے نام اور اوکٹیو</span>
        <span class="k-ratio-chip" dir="ltr">C3 • C4 • C5</span>
      </div>
      <h4>کون سا C؟ اوکٹیو نمبر اور مڈل C</h4>
      <p>
        سات بنیادی سُر <code>C D E F G A B</code> پورے کی بورڈ پر بار بار دہرائے جاتے ہیں۔ اس لیے اکیلا حرف صرف یہ بتاتا ہے کہ پیٹرن میں <em>کون سی</em> کی مراد ہے، یہ نہیں کہ وہ <em>کہاں</em> ہے۔ اوکٹیو نمبر ساتھ لگانے سے ایک ہی کی طے ہو جاتی ہے: <code>C4</code> کوئی بھی C نہیں بلکہ پیانو کا مڈل C ہے۔
      </p>
      <ul class="k-physics-list">
        <li><strong>ہر اوکٹیو C سے شروع ہوتا ہے:</strong> ہر اوکٹیو نمبر <code>C</code> سے <code>B</code> تک چلتا ہے اور صرف اگلے C پر بدلتا ہے۔ اسی لیے <code>C4</code> سے بالکل <em>نیچے</em> والا B دراصل <code>B3</code> ہے۔</li>
        <li><strong>سائنسی (بین الاقوامی) طریقہ:</strong> مڈل C <code>C4</code> ہے اور ٹیوننگ والا A <code>A4</code> = 440 Hz۔ ایک اوکٹیو اوپر <code>C5</code>، ایک نیچے <code>C3</code>۔ پیانو <code>A0</code> سے <code>C8</code> تک جاتا ہے۔</li>
        <li><strong>جرمن (ہیلم ہولٹز) طریقہ:</strong> بڑے اور چھوٹے حروف کے ساتھ نشان۔ <code>C</code> (بڑا اوکٹیو) = C2، <code>c</code> (چھوٹا اوکٹیو) = C3، <code>c'</code> = C4، <code>c''</code> = C5، <code>c'''</code> = C6۔ اس سے نیچے <code>C₁</code> (کونٹرا، = C1) اور <code>C₂</code> (= C0)۔</li>
        <li><strong>بڑے اور چھوٹے حروف کیوں؟</strong> یہ نام پرانی جرمن آرگن ٹیبلیچر سے آئے ہیں: نیچے کے سُر بڑے حروف میں، اوپر کے چھوٹے حروف میں لکھے جاتے تھے، اور ہر اگلے اوکٹیو کے لیے حرف کے اوپر ایک لکیر کھینچی جاتی تھی۔ چھوٹے حروف کے لیے آسان اصول: نشانوں کی تعداد + 3 = اوکٹیو نمبر۔</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>باس کلیف: C2، C3، C4</h5>
          <p>ایک ایک اوکٹیو کے فاصلے پر تین C: نیچے کی دوسری لیجر لائن پر <code>C2</code>، دوسری جگہ میں <code>C3</code> اور اوپر کی پہلی لیجر لائن پر <code>C4</code>۔</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C2</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ C3</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>ٹریبل کلیف: C4، C5، C6</h5>
          <p>ٹریبل کلیف میں سلسلہ آگے بڑھتا ہے: نیچے کی پہلی لیجر لائن پر <code>C4</code>، تیسری جگہ میں <code>C5</code> اور اوپر کی دوسری لیجر لائن پر <code>C6</code>۔</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ C5</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ C6</button>
          </div>
        </div>
      </div>
      <p><strong>پیانو کے تمام اوکٹیو ایک نظر میں:</strong></p>
      <ul class="k-physics-list">
        <li><strong>اوکٹیو 0</strong> (<code>C₂ – B₂</code>): پیانو کی صرف تین سب سے نیچی کیز، <code>A0</code> (27.5 Hz) سے۔</li>
        <li><strong>اوکٹیو 1</strong> (کونٹرا، <code>C₁ – B₁</code>): سب سے گہرے باس سُر، مثلاً ڈبل باس اور باس گٹار کا نیچا <code>E1</code> (41 Hz)۔</li>
        <li><strong>اوکٹیو 2</strong> (بڑا، <code>C – B</code>): مثلاً چیلو کی C تار اور گٹار کا نیچا <code>E2</code>۔</li>
        <li><strong>اوکٹیو 3</strong> (چھوٹا، <code>c – b</code>): مردانہ آوازوں کا مرکزی حصہ؛ وائلن کا سب سے نیچا سُر <code>G3</code> ہے۔</li>
        <li><strong>اوکٹیو 4</strong> (<code>c' – b'</code>): مڈل C اور ٹیوننگ والا <code>A4</code> = 440 Hz۔</li>
        <li><strong>اوکٹیو 5</strong> (<code>c'' – b''</code>): اونچی زنانہ آوازیں، فلوٹ اور وائلن۔</li>
        <li><strong>اوکٹیو 6</strong> (<code>c''' – b'''</code>): پکولو اور سوپرانو کے سب سے اونچے سُر۔</li>
        <li><strong>اوکٹیو 7</strong> (<code>c'''' – b''''</code>)، اس کے اوپر صرف <code>C8</code> – پیانو کی سب سے اونچی کی۔</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>اس ایپ میں:</strong> نوٹس کے نیچے لکھے نام ایپ کی سیٹنگز میں „سُروں کے ناموں کا نظام“ کے مطابق ہوتے ہیں: „عالمی نظام“ میں <code>C4</code>، <code>F♯5</code>، <code>B2</code> اور „جرمن نظام“ میں <code>c'</code>، <code>fis''</code>، <code>H</code>۔</div>
        <div><strong>کی بورڈ اور DAW میں دھیان رکھیں:</strong> کچھ پروگرام اور ساز (مثلاً Ableton Live یا Yamaha کی بورڈ) مڈل C کو <code>C4</code> کے بجائے <code>C3</code> کہتے ہیں۔ MIDI نمبر ہمیشہ واضح ہوتا ہے: مڈل C ہمیشہ نوٹ 60 ہے۔</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. تین مرکزی کلیفس (اور خاص کلیفس)</span>
        <span class="k-ratio-chip">ٹریبل • باس • آلٹو</span>
      </div>
      <h4>ایک ہی کی بورڈ کو دیکھنے کی تین کھڑکیاں</h4>
      <p>
        روشن نارنجی لائن ہر کلیف کے <strong>نشانی سُر</strong> کو اجاگر کرتی ہے۔ صرف اس ایک نشان کو یاد کر لیں تو باقی تمام لائنیں اور خانے فوراً سمجھ آ جائیں گے۔
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>ٹریبل کلیف (G کلیف)</h5>
          <p>درمیانی گھومتا گھیرا <strong>نیچے سے 2nd لائن = مڈل C سے اوپر G4</strong> کو گھیرتا ہے۔ گلوکاری، وائلن، بانسری، گٹار اور پیانو کے دائیں ہاتھ کا معیار۔</p>
          <p><strong>یاد رکھنے کے حوالے (نیچے ← اوپر):</strong> لائنیں <em>E4 – G4 – B4 – D5 – F5</em>؛ خانے <em>F4 – A4 – C5 – E5</em> (FACE)۔</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ لنگر G4 سنیں</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>باس کلیف (F کلیف)</h5>
          <p>دونوں نقطے <strong>نیچے سے 4th لائن = F3</strong> کو درمیان میں رکھتے ہیں۔ پیانو کے بائیں ہاتھ، چیلّو، باس گٹار، ٹرامبون اور نچلی آوازوں کی بنیاد۔</p>
          <p><strong>یاد رکھنے کے حوالے (نیچے ← اوپر):</strong> لائنیں <em>G2 – B2 – D3 – F3 – A3</em>؛ خانے <em>A2 – C3 – E3 – G3</em>۔</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ لنگر F3 سنیں</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>آلٹو کلیف (3rd لائن C کلیف)</h5>
          <p>نشان کا مرکز عین <strong>3rd (درمیانی) لائن = مڈل C (C4)</strong> کی طرف اشارہ کرتا ہے۔ وائولا اور کلاسک آرکسٹرا اسکور کا بنیادی کلیف۔</p>
          <p><strong>توازن کی سہولت:</strong> چونکہ <code>C4</code> عین درمیان میں ہے، اوپر 4th اور 5th لائنوں پر <em>E4</em> و <em>G4</em> اور نیچے 2nd و 1st پر <em>A3</em> و <em>F3</em> آتے ہیں۔</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ لنگر C4 سنیں</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>ایک ہی مڈل C (C4) تینوں کلیفس کو جوڑتا ہے:</strong> <strong>ٹریبل</strong> میں یہ <em>نیچے</em> 1st لیجر لائن پر، <strong>آلٹو</strong> میں عین <em>درمیان (3rd لائن)</em> پر، اور <strong>باس</strong> میں <em>اوپر</em> 1st لیجر لائن پر ہوتا ہے!</div>
        <div><strong>خاص کلیفس:</strong> <strong>ٹینر کلیف</strong> C-کلیف کو 4th لائن پر لے جاتا ہے (اونچے چیلّو/ٹرامبون کے لیے)، اور آکٹیو کلیفس (ٹریبل کلیف جس کے نیچے یا اوپر چھوٹا 8 ہو) گٹار یا پِکولو کو بغیر اضافی لکیروں کے ایک آکٹیو منتقل کر دیتے ہیں۔</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. 3 لیجر لائنز تک پڑھنا</span>
        <span class="k-ratio-chip">±3 لیجر لائنز</span>
      </div>
      <h4>اوپر اور نیچے آہستہ گننے کے بغیر تیزی سے پڑھنا</h4>
      <p>
        جب دھن 5th لائن سے اوپر یا 1st لائن سے نیچے نکل جائے تو صرف ان نوٹس پر چھوٹی افقی لکیریں یعنی <strong>لیجر لائنز</strong> بنائی جاتی ہیں۔ مشقوں میں دونوں طرف <strong>3 لیجر لائنز</strong> تک شامل ہیں — یعنی اصل ساز و پیانو شیٹس کا پورا عملی دائرہ۔
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>ٹریبل کلیف: ±3 لیجر لائنز</h5>
          <p>بائیں جانب: نیچے 3rd، 2nd اور 1st لیجر لائنیں (<code>F3 – A3 – C4</code>)؛ بیچ میں: <code>B4</code>؛ دائیں جانب: اوپر 1st، 2nd اور 3rd لیجر لائنیں (<code>A5 – C6 – E6</code>)۔</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>باس کلیف: گہرا باس اور بالائی حصہ</h5>
          <p>اسٹاف کے نیچے 3 لیجر لائنیں <code>E2 – C2</code> سے گہرے <code>A1</code> تک جاتی ہیں، اور اوپر مڈل <code>C4</code> سے گزر کر <code>E4</code> اور <code>G4</code> تک کھلتی ہیں۔</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>اسٹاف سے باہر 2 نشانی «ستون» پکے کریں:</strong> نیچے 1st اور 2nd لیجر لائن (مثلاً ٹریبل میں <code>C4</code> و <code>A3</code>) ذہن میں جما لیں اور پڑوسی سُر فوراً پڑھیں۔</li>
        <li><strong>لائن سے لائن چھلانگ:</strong> ایک لیجر لائن سے اگلی لیجر لائن تک چھلانگ ہمیشہ ایک <strong>تھرڈ (3rd)</strong> کے برابر ہوتی ہے!</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. عارضی علامتیں اور تحریری نظام</span>
        <span class="k-ratio-chip">♯ • ♭ • B vs H</span>
      </div>
      <h4>کالی کنجیاں، این ہارمونکس اور عالمی بمقابلہ جرمن نظام</h4>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${accSvg}
          <div class="k-btn-row" style="margin-top:0.25rem;">
            <button type="button" class="btn-tool" data-play-solo-note="F4">▶ F4</button>
            <button type="button" class="btn-tool" data-play-solo-note="F#4">▶ F♯4 / G♭4</button>
            <button type="button" class="btn-tool" data-play-solo-note="Bb4">▶ B♭4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          <ul class="k-physics-list">
            <li><strong>شارپ (<code>♯</code>):</strong> سُر کو ٹھیک <strong>1 سیمی ٹون اوپر</strong> (دائیں کنجی) اٹھاتا ہے۔ <code>F</code> سے <code>F♯</code> بنتا ہے۔</li>
            <li><strong>فلیٹ (<code>♭</code>):</strong> سُر کو ٹھیک <strong>1 سیمی ٹون نیچے</strong> (بائیں کنجی) لاتا ہے۔ <code>G</code> سے <code>G♭</code> بنتا ہے۔</li>
            <li><strong>این ہارمونک برابری:</strong> کی بورڈ پر <code>F♯</code> اور <code>G♭</code> بالکل ایک ہی کالی کنجی ہیں، مگر کاغذ پر تحریر ہارمونی کا رخ بتاتی ہے۔</li>
            <li><strong>جرمن بمقابلہ عالمی نظام:</strong> جرمن موسیقی میں سفید نوٹ <em>B</em> کو <strong>H</strong> اور <em>B♭</em> کو <strong>B</strong> لکھا جاتا ہے! آپ ترتیبات میں کسی بھی وقت دونوں میں سوئچ کر سکتے ہیں۔</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. کلیدیں اور کی سگنیچرز (Key Signatures)</span>
        <span class="k-ratio-chip">عالمی ♯/♭ + ♮</span>
      </div>
      <h4>جب علامتیں پورے اسٹاف پر لاگو ہوں</h4>
      <p>
        ہر نوٹ سے پہلے بار بار <code>♯</code> یا <code>♭</code> لگانے کے بجائے کی سگنیچرز <strong>کلیف کے عین ساتھ</strong> آتی ہیں اور <strong>ہر آکٹیو</strong> میں ان تمام متعلقہ سُروں کو خودکار بدل دیتی ہیں، جب تک کوئی نیچرل علامت (<code>♮</code>) انہیں منسوخ نہ کرے۔
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>شارپ کلیدیں (ترتیب: F♯ – C♯ – G♯ – D♯ – A♯ – E♯)</h5>
          <p><strong>D میجر (2♯)</strong> میں ہر لکھا ہوا <code>F</code> دراصل <code>F♯</code> اور ہر <code>C</code> دراصل <code>C♯</code> بجتا ہے — صرف تیسرے نوٹ سے پہلے <code>♮</code> واپس سفید <code>F</code> لاتا ہے۔</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>فلیٹ کلیدیں (ترتیب: B♭ – E♭ – A♭ – D♭ – G♭ – C♭)</h5>
          <p><strong>E♭ میجر (3♭)</strong> میں <code>B♭</code>، <code>E♭</code> اور <code>A♭</code> شروع ہی سے پورے اسٹاف پر نافذ رہتے ہیں جب تک <code>♮</code> انہیں بحال نہ کرے۔</p>
        </div>
      </div>
    </article>
  `;
},
  ar: function renderNotationReferenceHTML_AR() {
  const staffFn = typeof buildNotationKnowledgeStaffSVG === "function" ? buildNotationKnowledgeStaffSVG : null;
  const trebleAnchorSvg = staffFn ? staffFn("treble", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const bassAnchorSvg = staffFn ? staffFn("bass", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const altoAnchorSvg = staffFn ? staffFn("alto", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const ledgerSvg = staffFn ? staffFn("treble", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const ledgerBassSvg = staffFn ? staffFn("bass", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const accSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 0 },
    { step: 1, accidental: 1 },
    { step: 2, accidental: -1 },
    { step: 4, accidental: 0 },
    { step: 4, accidental: -1 }
  ], { width: 320, showLabels: true }) : "";
  const keySigSharpSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 1 },
    { step: 5, accidental: 1 },
    { step: 1, accidental: 0 }
  ], { width: 300, keySignatureId: "D", showLabels: true }) : "";
  const keySigFlatSvg = staffFn ? staffFn("treble", [
    { step: 4, accidental: -1 },
    { step: 7, accidental: -1 },
    { step: 3, accidental: 0 }
  ], { width: 300, keySignatureId: "Eb", showLabels: true }) : "";
  const octaveBassSvg = staffFn ? staffFn("bass", [-4, 3, 10], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";
  const octaveTrebleSvg = staffFn ? staffFn("treble", [-2, 5, 12], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. المدرج الموسيقي ذو الخطوط الخمسة</span>
        <span class="k-ratio-chip">الخطوط والمسافات</span>
      </div>
      <h4>كيف تُقرأ الموسيقى على الورق؟</h4>
      <p>
        يعمل التدوين الموسيقي كنظام إحداثيات: يمثل <strong>المحور العمودي</strong> الطبقة الصوتية (الأعلى = أحدّ، والأسفل = أعمق)، بينما يمثل <strong>المحور الأفقي</strong> الزمن المتدفق من اليسار إلى اليمين.
      </p>
      <ul class="k-physics-list">
        <li><strong>عدّ دائماً من الأسفل إلى الأعلى:</strong> يتكوّن المدرج الموسيقي من <strong>5 خطوط</strong> (من الخط 1 في الأسفل إلى الخط 5 في الأعلى) وبينها <strong>4 مسافات</strong>.</li>
        <li><strong>التناوب بين خط ومسافة:</strong> الانتقال من أي خط إلى المسافة الملاصقة له يعني دائماً الصعود أو الهبوط <strong>درجةً دياتونية واحدة</strong> (<code>C → D → E → F → G → A → B</code>).</li>
        <li><strong>لماذا يُعد المفتاح ضرورياً:</strong> دون مفتاح تبقى الخطوط صامتة: فالمفتاح هو الذي يثبّت <em>نغمة مرجعية دقيقة</em> على أحد الخطوط فتنتظم بقية النغمات تلقائياً.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. أسماء النغمات والأوكتافات</span>
        <span class="k-ratio-chip" dir="ltr">C3 • C4 • C5</span>
      </div>
      <h4>أيّ دو؟ أرقام الأوكتاف ودو الوسطى</h4>
      <p>
        تتكرّر النغمات السبع <code>دو ري مي فا صول لا سي</code> (<code>C D E F G A B</code>) على امتداد لوحة المفاتيح كلّها. لذلك يدلّ الاسم وحده على <em>أيّ</em> مفتاح في النمط هو المقصود، لا على <em>مكانه</em>. وبإضافة رقم الأوكتاف يتحدّد مفتاح واحد بعينه: <code>C4</code> ليس أيّ دو، بل هو دو الوسطى في البيانو.
      </p>
      <ul class="k-physics-list">
        <li><strong>كل أوكتاف يبدأ من دو:</strong> يمتدّ كل رقم أوكتاف من <code>دو</code> إلى <code>سي</code> ولا يتغيّر إلا عند الدو التالية. لذلك فإن السي الواقعة مباشرةً <em>تحت</em> <code>C4</code> هي <code>B3</code>.</li>
        <li><strong>الترميز العلمي (الدولي):</strong> دو الوسطى هي <code>C4</code>، ولا الدوزان <code>A4</code> = 440 Hz. بعد أوكتاف إلى الأعلى <code>C5</code>، وإلى الأسفل <code>C3</code>. يمتدّ البيانو من <code>A0</code> إلى <code>C8</code>.</li>
        <li><strong>الترميز الألماني (هلمهولتز):</strong> حروف كبيرة وصغيرة مع علامات. <code>C</code> (الأوكتاف الكبير) = C2، <code>c</code> (الأوكتاف الصغير) = C3، <code>c'</code> = C4، <code>c''</code> = C5، <code>c'''</code> = C6. وتحتها <code>C₁</code> (الكونترا، = C1) و<code>C₂</code> (= C0).</li>
        <li><strong>لماذا حروف كبيرة وصغيرة؟</strong> تعود هذه الأسماء إلى التدوين الألماني القديم للأرغن: كانت النغمات المنخفضة تُكتب بحروف كبيرة والأعلى بحروف صغيرة، ويُرسم خط فوق الحرف لكل أوكتاف أعلى. قاعدة سهلة للحروف الصغيرة: عدد العلامات + 3 = رقم الأوكتاف.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>مفتاح فا: C2 وC3 وC4</h5>
          <p>ثلاث نغمات دو بفارق أوكتاف: <code>C2</code> على الخط الإضافي الثاني في الأسفل، و<code>C3</code> في الفراغ الثاني، و<code>C4</code> على الخط الإضافي الأول في الأعلى.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C2</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ C3</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>مفتاح صول: C4 وC5 وC6</h5>
          <p>ويتابع مفتاح صول: <code>C4</code> على الخط الإضافي الأول في الأسفل، و<code>C5</code> في الفراغ الثالث، و<code>C6</code> على الخط الإضافي الثاني في الأعلى.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ C5</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ C6</button>
          </div>
        </div>
      </div>
      <p><strong>كل أوكتافات البيانو في لمحة:</strong></p>
      <ul class="k-physics-list">
        <li><strong>الأوكتاف 0</strong> (<code>C₂ – B₂</code>): فقط أخفض ثلاثة مفاتيح في البيانو، بدءًا من <code>A0</code> (27.5 Hz).</li>
        <li><strong>الأوكتاف 1</strong> (الكونترا، <code>C₁ – B₁</code>): أعمق نغمات الباص، مثل <code>E1</code> المنخفضة في الكونترباص والغيتار الباص (41 Hz).</li>
        <li><strong>الأوكتاف 2</strong> (الكبير، <code>C – B</code>): مثل وتر دو في التشيلو ونغمة مي المنخفضة (<code>E2</code>) في الغيتار.</li>
        <li><strong>الأوكتاف 3</strong> (الصغير، <code>c – b</code>): المنطقة الأساسية لأصوات الرجال؛ أخفض نغمة في الكمان هي <code>G3</code>.</li>
        <li><strong>الأوكتاف 4</strong> (<code>c' – b'</code>): دو الوسطى ولا الدوزان <code>A4</code> = 440 Hz.</li>
        <li><strong>الأوكتاف 5</strong> (<code>c'' – b''</code>): أصوات النساء الحادّة والفلوت والكمان.</li>
        <li><strong>الأوكتاف 6</strong> (<code>c''' – b'''</code>): البيكولو وأعلى نغمات السوبرانو – ملكة الليل تصل حتى <code>F6</code>.</li>
        <li><strong>الأوكتاف 7</strong> (<code>c'''' – b''''</code>)، ولا يعلوه إلا <code>C8</code>، أعلى مفتاح في البيانو.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>في هذا التطبيق:</strong> تتبع الأسماء تحت النوتات إعداد «تسمية النغمات» في إعدادات التطبيق: «الدولية» يعرض <code>C4</code> و<code>F♯5</code> و<code>B2</code>، و«الألمانية» يعرض <code>c'</code> و<code>fis''</code> و<code>H</code>.</div>
        <div><strong>انتبه مع لوحات المفاتيح وبرامج DAW:</strong> بعض البرامج والآلات (مثل Ableton Live أو لوحات Yamaha) تسمّي دو الوسطى <code>C3</code> بدلًا من <code>C4</code>. رقم MIDI لا يحتمل اللبس: دو الوسطى هي دائمًا النغمة 60.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. المفاتيح الثلاثة الرئيسية (والمفاتيح الخاصة)</span>
        <span class="k-ratio-chip">صول • فا • دو (الألتو)</span>
      </div>
      <h4>ثلاث نوافذ على لوحة المفاتيح نفسها</h4>
      <p>
        يُظهر الخط المضاء بالبرتقالي <strong>نقطة الارتكاز المرجعية</strong> لكل مفتاح. احفظ هذا المرجع الوحيد لتستنتج كل الخطوط والمسافات المجاورة بسرعة.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>مفتاح صول (G Clef)</h5>
          <p>يلتف حلزونه الأوسط حول <strong>الخط الثاني من الأسفل = G4</strong>. وهو المعيار للغناء (سوبرانو/ألتو)، والكمان، والفلوت، والترومبيت، والجيتار، واليد اليمنى للبيانو.</p>
          <p><strong>مرجع سريع (من الأسفل للأعلى):</strong> الخطوط <em>E – G – B – D – F</em>؛ والمسافات <em>F – A – C – E</em>.</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ استمع لمرجع G4</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>مفتاح فا (F Clef)</h5>
          <p>تحيط نقطتاه بـ<strong>الخط الرابع من الأسفل = F3</strong>. لا غنى عنه لليد اليسرى للبيانو، والتشيلو، والكونتراباص، وجيتار الباص، والترومبون، والأصوات الجهيرة.</p>
          <p><strong>مرجع سريع (من الأسفل للأعلى):</strong> الخطوط <em>G – B – D – F – A</em>؛ والمسافات <em>A – C – E – G</em>.</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ استمع لمرجع F3</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>مفتاح الألتو / دو (الخط الثالث)</h5>
          <p>يشير منتصفه تماماً إلى <strong>الخط الثالث (الأوسط) = دو الوسطى (C4)</strong>. وهو المفتاح الطبيعي للفيولا في الأوركسترا والعديد من المدونات متعددة الأصوات.</p>
          <p><strong>حيلة التماثل:</strong> فوق <code>C4</code> الوسطى تقع <em>E</em> (الرابع) و<em>G</em> (الخامس)، وتحتها مباشرة تقع <em>A</em> (الثاني) و<em>F</em> (الأول).</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ استمع لمرجع C4</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>دو الوسطى (C4) نفسها تربط المفاتيح الثلاثة:</strong> في <strong>مفتاح صول</strong> تقع على الخط الإضافي الأول <em>أسفل</em> المدرج؛ وفي <strong>مفتاح الألتو</strong> في <em>المنتصف تماماً (الخط 3)</em>؛ وفي <strong>مفتاح فا</strong> على الخط الإضافي الأول <em>أعلى</em> المدرج.</div>
        <div><strong>المفاتيح الخاصة (نظرة سريعة):</strong> يضع <strong>مفتاح التينور (دو على الخط الرابع)</strong> دو الوسطى على الخط الرابع لمقاطع التشيلو والباصون والترومبون العالية؛ أما مفاتيح الأوكتاف (مفتاح صول مع رقم 8 صغير أسفله أو أعلاه) فتجنّب الجيتار والبيكولو تكدس الخطوط الإضافية.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. حتى 3 خطوط إضافية</span>
        <span class="k-ratio-chip">±3 خطوط إضافية</span>
      </div>
      <h4>القراءة أعلى وأسفل المدرج دون عدٍّ بطيء</h4>
      <p>
        عندما تتجاوز النغمات الخطوط الخمسة، تمدّد خطوط قصيرة تُسمى <strong>الخطوط الإضافية (Ledger Lines)</strong> المدرجَ موضعياً. هنا تتدرب حتى <strong>3 خطوط إضافية صعوداً وهبوطاً</strong> — وهو المدى الفعلي لمدونات الأوركسترا والبيانو.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>مفتاح صول: ±3 خطوط إضافية</h5>
          <p>يساراً: الخطوط الإضافية 3 و2 و1 في الأسفل (<code>F3 – A3 – C4</code>)؛ في الوسط: <code>B4</code>؛ يميناً: الخطوط الإضافية 1 و2 و3 في الأعلى (<code>A5 – C6 – E6</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>مفتاح فا: العمق الجهير والمدى اللحني العالي</h5>
          <p>في الأسفل: تهبط 3 خطوط إضافية حتى <code>A1</code>؛ وفي الأعلى: تصعد عبر دو الوسطى (<code>C4</code>) إلى <code>E4</code> و<code>G4</code>.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>احفظ نقطتي ارتكاز خارج المدرج:</strong> ثبّت الخط الإضافي الأول والثاني في ذهنك (مثل <code>C4</code> و<code>A3</code> أسفل مفتاح صول، و<code>A5</code> و<code>C6</code> أعلاه) لتتعرف فوراً على كل درجة مجاورة.</li>
        <li><strong>انتبه لقفزات الثالثة:</strong> الانتقال من خط إضافي إلى الخط الإضافي التالي مباشرة يقفز دائماً مسافة <strong>ثالثة</strong> (بنفس مبدأ تكديس التآلفات).</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. علامات التحويل وأنظمة التسمية</span>
        <span class="k-ratio-chip">♯ • ♭ • B مقابل H</span>
      </div>
      <h4>المفاتيح السوداء، الترادف الإنهارموني، والفارق الألماني</h4>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${accSvg}
          <div class="k-btn-row" style="margin-top:0.25rem;">
            <button type="button" class="btn-tool" data-play-solo-note="F4">▶ F4</button>
            <button type="button" class="btn-tool" data-play-solo-note="F#4">▶ F♯4 / G♭4</button>
            <button type="button" class="btn-tool" data-play-solo-note="Bb4">▶ B♭4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          <ul class="k-physics-list">
            <li><strong>الدييز (<code>♯</code>):</strong> يرفع النغمة <strong>نصف بُعد واحد</strong> (المفتاح الأيمن). فتصبح <code>F</code> ← <code>F♯</code>.</li>
            <li><strong>البيمول (<code>♭</code>):</strong> يخفض النغمة <strong>نصف بُعد واحد</strong> (المفتاح الأيسر). فتصبح <code>G</code> ← <code>G♭</code>.</li>
            <li><strong>الترادف الإنهارموني:</strong> على البيانو، <code>F♯</code> و<code>G♭</code> هما المفتاح الأسود نفسه تماماً، وتتغيّر الكتابة فقط تبعاً للوظيفة الهارمونية.</li>
            <li><strong>انتبه للتدوين الألماني:</strong> في التدوين الألماني يُكتب مفتاح <em>B</em> الأبيض بالحرف <strong>H</strong>، بينما تُكتب <em>B♭</em> بالحرف <strong>B</strong>! يمكنك التبديل بين النظامين بسهولة في <em>إعدادات التطبيق</em>.</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. دليل المقام والقراءة الفورية</span>
        <span class="k-ratio-chip">دليل ♯/♭ + ♮</span>
      </div>
      <h4>عندما تسري علامات التحويل على المدرج بأكمله</h4>
      <p>
        بدلاً من تكرار كتابة <code>♯</code> أو <code>♭</code> أمام كل نغمة، يوضع دليل المقام <strong>بجانب المفتاح مباشرة</strong> ليعدّل تلك الدرجات تلقائياً في <strong>جميع الأوكتافات</strong> حتى تظهر علامة بيكار (<code>♮</code>) تلغيه.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>مقامات الدييز (الترتيب: F – C – G – D – A – E)</h5>
          <p>في <strong>D كبير (2♯)</strong> تصبح كل <code>F</code> ← <code>F♯</code> وكل <code>C</code> ← <code>C♯</code>؛ وعلامة البيكار (<code>♮</code>) أمام النغمة الثالثة وحدها تعيد F الطبيعية.</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>مقامات البيمول (الترتيب: B – E – A – D – G – C)</h5>
          <p>في <strong>E♭ كبير (3♭)</strong> تحكم <code>B♭</code> و<code>E♭</code> و<code>A♭</code> المدرج منذ البداية حتى تلغيها علامة بيكار (<code>♮</code>) محتملة.</p>
        </div>
      </div>
    </article>
  `;
},
  sv: function renderNotationReferenceHTML_SV() {

  const staffFn = typeof buildNotationKnowledgeStaffSVG === "function" ? buildNotationKnowledgeStaffSVG : null;
  const trebleAnchorSvg = staffFn ? staffFn("treble", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const bassAnchorSvg = staffFn ? staffFn("bass", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const altoAnchorSvg = staffFn ? staffFn("alto", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const ledgerSvg = staffFn ? staffFn("treble", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const ledgerBassSvg = staffFn ? staffFn("bass", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const accSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 0 },
    { step: 1, accidental: 1 },
    { step: 2, accidental: -1 },
    { step: 4, accidental: 0 },
    { step: 4, accidental: -1 }
  ], { width: 320, showLabels: true }) : "";
  const keySigSharpSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 1 },
    { step: 5, accidental: 1 },
    { step: 1, accidental: 0 }
  ], { width: 300, keySignatureId: "D", showLabels: true }) : "";
  const keySigFlatSvg = staffFn ? staffFn("treble", [
    { step: 4, accidental: -1 },
    { step: 7, accidental: -1 },
    { step: 3, accidental: 0 }
  ], { width: 300, keySignatureId: "Eb", showLabels: true }) : "";
  const octaveBassSvg = staffFn ? staffFn("bass", [-4, 3, 10], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";
  const octaveTrebleSvg = staffFn ? staffFn("treble", [-2, 5, 12], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";

  return `
    <!-- 1. Aufbau des 5-Linien-Systems -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Systemet med 5 linjer</span>
        <span class="k-ratio-chip">Linjer &amp; mellanrum</span>
      </div>
      <h4>Så blir musik synlig på papper</h4>
      <p>
        Notskrift fungerar som ett koordinatsystem: den <strong>lodräta axeln</strong> bestämmer tonhöjden (längre upp = högre ton, längre ner = lägre ton), och den <strong>vågräta axeln</strong> läser man som text från vänster till höger genom tiden.
      </p>
      <ul class="k-physics-list">
        <li><strong>Räkna alltid nerifrån och upp:</strong> Det vanliga notsystemet består av <strong>5 notlinjer</strong> (1 = understa linjen till 5 = översta linjen) och <strong>4 mellanrum</strong> däremellan.</li>
        <li><strong>Omväxlande linje – mellanrum – linje:</strong> Varje steg från ett mellanrum till nästa linje (eller tvärtom) går exakt <strong>en stamton</strong> vidare i alfabetet (<code>C → D → E → F → G → A → B</code>).</li>
        <li><strong>Varför man behöver en klav:</strong> Utan klav är linjer och mellanrum namnlösa. Det är klaven som förankrar <em>en fast referenspunkt</em> på en viss linje.</li>
      </ul>
    </article>

    <!-- 2. Notennamen & Oktaven -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Notnamn &amp; oktaver</span>
        <span class="k-ratio-chip" dir="ltr">C • c • c' • c''</span>
      </div>
      <h4>Vilket C menas? Stort, litet &amp; ”struket”</h4>
      <p>
        De sju stamtonerna <code>C D E F G A B</code> upprepas över hela klaviaturen. <strong>Tonnamnet</strong> ”C” säger därför bara <em>vilken</em> tangent i mönstret som menas, inte <em>var</em> den ligger. Först <strong>notnamnet med oktav</strong> pekar ut exakt en tangent: <code>c'</code> är inte vilket C som helst, utan klaviaturens mittersta C.
      </p>
      <ul class="k-physics-list">
        <li><strong>En oktav börjar alltid på C:</strong> Varje oktavområde går från <code>C</code> till <code>B</code>. Skrivsättet byts först vid nästa C. Därför ligger <code>b</code> direkt <em>under</em> <code>c'</code> och inte ovanför.</li>
        <li><strong>Stor = låg, liten = högre:</strong> <strong>Stora oktaven</strong> heter så för att man skriver dess toner med stora bokstäver (<code>C D E … B</code>). Oktaven ovanför skrivs med små (<code>c d e … b</code>), och det är <strong>lilla oktaven</strong>.</li>
        <li><strong>”Struket” betyder: räkna strecken.</strong> Från mittersta C får varje högre oktav ett streck till: <code>c'</code> = <em>ettstruket c</em>, <code>c''</code> = <em>tvåstruket c</em>, <code>c'''</code> = <em>trestruket c</em>. I stället för streck ser man också upphöjda siffror (<code>c¹</code>, <code>c²</code>, <code>c³</code>). Namnen kommer från den gamla tyska orgeltabulaturen, där man faktiskt drog streck ovanför bokstäverna.</li>
        <li><strong>Under stora oktaven:</strong> Nedåt följer <strong>kontraoktaven</strong> (<code>C₁</code>, skrivs även <code>,C</code>) och <strong>subkontraoktaven</strong> (<code>C₂</code>). Där finns de lägsta tonerna på piano, kontrabas och orgel.</li>
        <li><strong>Så säger man:</strong> <code>g'</code> = ”ettstruket g”, <code>fiss''</code> = ”tvåstruket fiss”, <code>a</code> = ”lilla a”, <code>B</code> = ”stora B”, <code>E₁</code> = ”kontra-E”.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>Basklav: stora C, lilla c, c'</h5>
          <p>Tre C med en oktavs avstånd: <code>C</code> på 2:a hjälplinjen nedanför, <code>c</code> i 2:a mellanrummet och <code>c'</code> på 1:a hjälplinjen ovanför.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ c</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ c'</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>G-klav: c', c'', c'''</h5>
          <p>I G-klaven fortsätter det: <code>c'</code> på 1:a hjälplinjen nedanför, <code>c''</code> i 3:e mellanrummet och <code>c'''</code> på 2:a hjälplinjen ovanför.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ c'</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ c''</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ c'''</button>
          </div>
        </div>
      </div>
      <p><strong>Klaviaturens alla oktaver i en överblick:</strong></p>
      <ul class="k-physics-list">
        <li><strong>Subkontraoktaven</strong> <code>C₂ – B₂</code> (internationellt <code>C0 – B0</code>): bara pianots tre lägsta tangenter från <code>A₂</code> (27,5 Hz).</li>
        <li><strong>Kontraoktaven</strong> <code>C₁ – B₁</code> (<code>C1 – B1</code>): de lägsta bastonerna, t.ex. <code>E₁</code> på kontrabas och elbas (41 Hz).</li>
        <li><strong>Stora oktaven</strong> <code>C – B</code> (<code>C2 – B2</code>): t.ex. cellons låga C-sträng och gitarrens låga <code>E</code>.</li>
        <li><strong>Lilla oktaven</strong> <code>c – b</code> (<code>C3 – B3</code>): mansrösternas kärnområde; fiolens lägsta ton är <code>g</code>.</li>
        <li><strong>Ettstrukna oktaven</strong> <code>c' – b'</code> (<code>C4 – B4</code>): mittersta C och kammartonen <code>a'</code> = 440 Hz.</li>
        <li><strong>Tvåstrukna oktaven</strong> <code>c'' – b''</code> (<code>C5 – B5</code>): höga kvinnoröster, flöjt och fiol.</li>
        <li><strong>Trestrukna oktaven</strong> <code>c''' – b'''</code> (<code>C6 – B6</code>): piccolaflöjt och sopranens topptoner. Nattens drottning sjunger upp till <code>f'''</code>.</li>
        <li><strong>Fyrstrukna oktaven</strong> <code>c'''' – b''''</code> (<code>C7 – B7</code>), och ovanför den bara <code>c'''''</code> (<code>C8</code>) som pianots högsta tangent.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>Två skrivsätt, samma ton:</strong> I Sverige och de tyskspråkiga länderna är stora och små bokstäver med streck vanliga (Helmholtz skrivsätt). Internationellt numrerar man oktaverna i stället, och även de byts vid C: <code>C = C2</code>, <code>c = C3</code>, <code>c' = C4</code>, <code>c'' = C5</code>. Tumregel för små bokstäver: antal streck + 3 = oktavnummer.</div>
        <div><strong>I den här appen:</strong> Texten under noterna följer din inställning ”Notsystem” i appinställningarna: med ”Traditionell” <code>c'</code>, <code>fiss''</code>, <code>H</code>, med ”Internationell” <code>C4</code>, <code>F♯5</code>, <code>B2</code>.</div>
        <div><strong>Se upp med keyboard &amp; DAW:</strong> Vissa program och instrument (t.ex. Ableton Live och Yamaha-keyboard) kallar mittersta C för <code>C3</code> i stället för <code>C4</code>. MIDI-numret är entydigt: mittersta C är alltid not 60.</div>
      </div>
    </article>

    <!-- 3. Die 3 wichtigsten Notenschlüssel (+ Spezialfälle) -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Klaverna i en överblick</span>
        <span class="k-ratio-chip">G-klav • basklav • altklav</span>
      </div>
      <h4>Tre perspektiv på samma klaviatur</h4>
      <p>
        Den orange linjen visar klavens <strong>referens- eller ankarton</strong>. Från den enda kända tonen kan du räkna ut varje annan linje på några sekunder.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>G-klav (diskantklav)</h5>
          <p>Spiralen omsluter <strong>2:a linjen nerifrån = g' (G4)</strong>. Standard för melodiinstrument (fiol, flöjt, trumpet), sång (sopran/alt) och pianots högerhand.</p>
          <p><strong>Minnesramsa för linjerna (nerifrån och upp):</strong> <em>e' – g' – b' – d'' – f''</em> (”En Gammal Björn Dansar Fint”); mellanrummen: <em>f' – a' – c'' – e''</em> (FACE).</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Hör ankartonen g' (G4)</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>Basklav (F-klav)</h5>
          <p>De två prickarna ramar in <strong>4:e linjen nerifrån = lilla f (F3)</strong>. Standard för pianots vänsterhand, cello, kontrabas, elbas, trombon, fagott och låga mansröster.</p>
          <p><strong>Minnesramsa för linjerna (nerifrån och upp):</strong> <em>G – B – d – f – a</em> (”Glada Björnar Dansar Fint Alltid”); mellanrummen: <em>A – c – e – g</em> (”Alla Cyklar Efter Glass”).</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Hör ankartonen f (F3)</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Altklav (C-klav)</h5>
          <p>Tecknets mitt pekar exakt på <strong>3:e (mittersta) linjen = ettstruket c' (C4 / mittersta C)</strong>. Huvudklaven för viola och äldre körsatser.</p>
          <p><strong>Symmetriknepet:</strong> Eftersom <code>C4</code> sitter exakt i mitten ligger <em>c'</em> på linje 3, <em>e'</em> på linje 4 och <em>g'</em> på linje 5, och nedåt <em>a</em> på linje 2 och <em>f</em> på linje 1.</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Hör ankartonen c' (C4)</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>Samma mittersta C (C4) förbinder alla tre systemen:</strong> I <strong>G-klaven</strong> ligger c' på 1:a hjälplinjen <em>nedanför</em>, i <strong>altklaven</strong> precis i <em>mitten (linje 3)</em> och i <strong>basklaven</strong> på 1:a hjälplinjen <em>ovanför</em>!</div>
        <div><strong>Fler specialklaver (utblick):</strong> <strong>Tenorklaven</strong> placerar samma C-klav en linje högre, på 4:e linjen (vanligt för höga passager på cello, fagott och trombon). Oktaverande klaver (G-klav med en liten 8 under eller över) flyttar gitarr eller piccola bekvämt en hel oktav utan ett virrvarr av hjälplinjer.</div>
      </div>
    </article>

    <!-- 4. Bis zu 3 Hilfslinien oben & unten -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Läs hjälplinjer säkert</span>
        <span class="k-ratio-chip">Upp till ±3 hjälplinjer</span>
      </div>
      <h4>Ut ur buren med 5 linjer, utan att räkna</h4>
      <p>
        När toner ligger högre än 5:e linjen eller lägre än 1:a linjen förlänger man systemet bara för den noten med korta <strong>hjälplinjer</strong>. I den här appen tränar du upp till <strong>3 hjälplinjer åt båda håll</strong>, precis det område som förekommer dagligen i noter för band, orkester och piano.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>G-klav: 3 hjälplinjer nedanför och ovanför</h5>
          <p>Bilden visar till vänster 3:e, 2:a och 1:a hjälplinjen nedanför (<code>f – a – c'</code>), i mitten mittlinjen <code>b'</code> och till höger 1:a, 2:a och 3:e hjälplinjen ovanför (<code>a'' – c''' – e'''</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>Basklav: djupa register &amp; höga lägen</h5>
          <p>Nedåt räcker 3 hjälplinjer via <code>E – C</code> till kontra-A (<code>A₁</code> = <code>A1</code>), uppåt via mittersta <code>c'</code> till <code>e'</code> och <code>g'</code> för melodiskt spel på cello eller med pianots vänsterhand.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Riktmärken i stället för att räkna:</strong> Lägg två fasta ”bojar” på minnet åt varje håll, i G-klaven till exempel nedanför <code>c'</code> (1:a linjen) &amp; <code>a</code> (2:a linjen) och ovanför <code>a''</code> (1:a linjen) &amp; <code>c'''</code> (2:a linjen). Varje ton direkt ovanför eller under läser du som ett grannsteg.</li>
        <li><strong>Känn igen mönster av linjer och mellanrum:</strong> Från <em>linje till linje</em> eller <em>mellanrum till mellanrum</em> är det alltid en ters (som i treklangen!), från linje till mellanrum en sekund. Det sparar minst hälften av räknandet.</li>
      </ul>
    </article>

    <!-- 5. Vorzeichen & Schreibweisen -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Förtecken &amp; skrivsätt</span>
        <span class="k-ratio-chip">♯ • ♭ • B eller H</span>
      </div>
      <h4>Svarta tangenter, enharmonik &amp; B/H-fällan</h4>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${accSvg}
          <div class="k-btn-row" style="margin-top:0.25rem;">
            <button type="button" class="btn-tool" data-play-solo-note="F4">▶ F4</button>
            <button type="button" class="btn-tool" data-play-solo-note="F#4">▶ F♯4 / Fiss</button>
            <button type="button" class="btn-tool" data-play-solo-note="Bb4">▶ B♭4 / Bess</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          <ul class="k-physics-list">
            <li><strong>Kors (<code>♯</code>):</strong> Höjer stamtonen med exakt <strong>1 halvton</strong> (en tangent åt höger). <code>F</code> blir <code>Fiss</code> / <code>F♯</code>.</li>
            <li><strong>b (<code>♭</code>):</strong> Sänker stamtonen med exakt <strong>1 halvton</strong> (en tangent åt vänster). <code>G</code> blir <code>Gess</code> / <code>G♭</code>.</li>
            <li><strong>Enharmonisk förväxling:</strong> På klaviaturen delar till exempel <code>Fiss (F♯)</code> och <code>Gess (G♭)</code> exakt samma svarta tangent, men i noterna ser man olika steg beroende på tonarten!</li>
            <li><strong>Se upp med B och H:</strong> I dagens musikundervisning heter den vita tangenten under C <strong>B</strong> och den sänkta svarta tangenten <strong>Bess</strong>. I skrift motsvarar det <strong>B</strong> och <strong>B♭</strong>, precis som på engelska. I äldre svenska noter och ofta i klassisk musik heter de i stället <strong>H</strong> och <strong>B</strong>, som på tyska. På franska, italienska och spanska heter de <strong>si</strong> och <strong>si♭</strong>. Kontrollera därför alltid vad ett B betyder i dina noter. Du kan byta när som helst i <em>appinställningarna</em>.</li>
          </ul>
        </div>
      </div>
    </article>

    <!-- 6. Generalvorzeichen & Tonarten vom Blatt -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Tonarter &amp; fasta förtecken</span>
        <span class="k-ratio-chip">Notläsning med ♮</span>
      </div>
      <h4>När förtecken gäller för hela stycket</h4>
      <p>
        I stället för att trycka ett <code>♯</code> eller <code>♭</code> framför varje enskild not står tonartens fasta förtecken <strong>i början, bredvid klaven</strong>. De ändrar den tonen i <strong>alla oktaver</strong>, så länge inget återställningstecken (<code>♮</code>) griper in.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Korstonarter (ordning: Fiss – Ciss – Giss – Diss – Aiss – Eiss)</h5>
          <p>I <strong>D-dur (2♯)</strong> blir varje <code>F</code> till <code>Fiss</code> och varje <code>C</code> till <code>Ciss</code>. Först <code>♮</code> framför den sista noten gör <code>F</code> vitt igen!</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>♭-tonarter (ordning: Bess – Ess – Ass – Dess – Gess – Cess)</h5>
          <p>I <strong>Ess-dur (3♭)</strong> står <code>Bess</code>, <code>Ess</code> och <code>Ass</code> i början av systemet och förvandlar varje sådan not automatiskt, tills ett <code>♮</code> återställer den (som framför den sista noten: a i stället för ass).</p>
        </div>
      </div>
    </article>
  `;
},
  el: function renderNotationReferenceHTML_EL() {
  const staffFn = typeof buildNotationKnowledgeStaffSVG === "function" ? buildNotationKnowledgeStaffSVG : null;
  const trebleAnchorSvg = staffFn ? staffFn("treble", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const bassAnchorSvg = staffFn ? staffFn("bass", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const altoAnchorSvg = staffFn ? staffFn("alto", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const ledgerSvg = staffFn ? staffFn("treble", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const ledgerBassSvg = staffFn ? staffFn("bass", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const accSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 0 },
    { step: 1, accidental: 1 },
    { step: 2, accidental: -1 },
    { step: 4, accidental: 0 },
    { step: 4, accidental: -1 }
  ], { width: 320, showLabels: true }) : "";
  const keySigSharpSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 1 },
    { step: 5, accidental: 1 },
    { step: 1, accidental: 0 }
  ], { width: 300, keySignatureId: "D", showLabels: true }) : "";
  const keySigFlatSvg = staffFn ? staffFn("treble", [
    { step: 4, accidental: -1 },
    { step: 7, accidental: -1 },
    { step: 3, accidental: 0 }
  ], { width: 300, keySignatureId: "Eb", showLabels: true }) : "";
  const octaveBassSvg = staffFn ? staffFn("bass", [-4, 3, 10], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";
  const octaveTrebleSvg = staffFn ? staffFn("treble", [-2, 5, 12], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Το πεντάγραμμο</span>
        <span class="k-ratio-chip">Γραμμές και διαστήματα</span>
      </div>
      <h4>Πώς γράφονται στο χαρτί το ύψος και ο χρόνος</h4>
      <p>
        Η σημειογραφία μοιάζει με διάγραμμα: ο <strong>κάθετος άξονας</strong> δείχνει το τονικό ύψος (πιο πάνω στο χαρτί = υψηλότερη συχνότητα, πιο κάτω = βαθύτερος ήχος) και ο <strong>οριζόντιος άξονας</strong> προχωρά στον χρόνο από αριστερά προς τα δεξιά.
      </p>
      <ul class="k-physics-list">
        <li><strong>Μέτρα πάντα από κάτω προς τα πάνω:</strong> Κάθε πεντάγραμμο έχει <strong>5 γραμμές</strong> (1η κάτω, 5η πάνω) και ανάμεσά τους <strong>4 διαστήματα</strong>.</li>
        <li><strong>Εναλλάξ γραμμή – διάστημα – γραμμή:</strong> Από μια γραμμή στο αμέσως επόμενο διάστημα προχωράς ακριβώς <strong>ένα όνομα νότας</strong>, πάνω ή κάτω (<code>ντο → ρε → μι → φα → σολ → λα → σι</code>).</li>
        <li><strong>Γιατί υπάρχουν τα κλειδιά:</strong> Οι πέντε γραμμές μόνες τους δεν έχουν ονόματα. Το <strong>κλειδί</strong> δένει μια συγκεκριμένη νότα αναφοράς σε μια γραμμή και έτσι βρίσκουν όλες οι γειτονικές τη θέση τους.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Ονόματα νοτών και οκτάβες</span>
        <span class="k-ratio-chip" dir="ltr">Ντο2 • Ντο3 • Ντο4 • Ντο5</span>
      </div>
      <h4>Ποιο ντο; Αριθμοί οκτάβας, μεσαίο ντο και c'</h4>
      <p>
        Τα επτά ονόματα <code>ντο ρε μι φα σολ λα σι</code> επαναλαμβάνονται σε όλα τα πλήκτρα. Ένα όνομα μόνο του λέει λοιπόν <em>ποιο</em> πλήκτρο του σχεδίου εννοείς, όχι <em>πού</em> βρίσκεται. Με την οκτάβα ορίζεις ακριβώς ένα πλήκτρο: το <code>Ντο4</code> δεν είναι ένα οποιοδήποτε ντο, είναι το μεσαίο ντο.
      </p>
      <ul class="k-physics-list">
        <li><strong>Κάθε οκτάβα αρχίζει από ντο:</strong> Κάθε αριθμός οκτάβας ισχύει από <code>ντο</code> ως <code>σι</code> και αλλάζει μόνο στο επόμενο ντο. Γι’ αυτό το <code>Σι3</code> βρίσκεται ακριβώς <em>κάτω</em> από το <code>Ντο4</code> και όχι πάνω.</li>
        <li><strong>Επιστημονική γραφή:</strong> Το μεσαίο ντο είναι <code>Ντο4</code> (διεθνώς C4) και το λα του κουρδίσματος <code>Λα4</code> (A4) = 440 Hz. Μία οκτάβα πιο πάνω είναι το <code>Ντο5</code>, μία πιο κάτω το <code>Ντο3</code>. Το πιάνο φτάνει από <code>Λα0</code> ως <code>Ντο8</code>.</li>
        <li><strong>Γραφή Helmholtz (γερμανικά και παλιότερα αγγλικά κείμενα):</strong> Κεφαλαία και πεζά γράμματα με τόνους. <code>C</code> (μεγάλη οκτάβα) = Ντο2, <code>c</code> (μικρή οκτάβα) = Ντο3, <code>c'</code> (με έναν τόνο) = Ντο4, <code>c''</code> (με δύο) = Ντο5, <code>c'''</code> (με τρεις) = Ντο6. Κάτω από τη μεγάλη οκτάβα έρχονται <code>C₁</code> (κόντρα, = Ντο1) και <code>C₂</code> (σουμπκόντρα, = Ντο0).</li>
        <li><strong>Γιατί κεφαλαία και πεζά;</strong> Τα ονόματα έρχονται από την παλιά γερμανική ταμπλατούρα για εκκλησιαστικό όργανο: οι χαμηλές νότες γράφονταν με κεφαλαία, οι ψηλότερες με πεζά και κάθε επόμενη οκτάβα έπαιρνε μία γραμμή πάνω από το γράμμα. Πρακτικός κανόνας για τα πεζά: αριθμός τόνων + 3 = αριθμός οκτάβας.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>Κλειδί του φα: Ντο2, Ντο3, Ντο4</h5>
          <p>Τρία ντο, με μία οκτάβα απόσταση: <code>Ντο2</code> στη 2η βοηθητική γραμμή κάτω, <code>Ντο3</code> στο 2ο διάστημα και <code>Ντο4</code> στην 1η βοηθητική γραμμή πάνω.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ Ντο2</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ Ντο3</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Ντο4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>Κλειδί του σολ: Ντο4, Ντο5, Ντο6</h5>
          <p>Το κλειδί του σολ συνεχίζει: <code>Ντο4</code> στην 1η βοηθητική γραμμή κάτω, <code>Ντο5</code> στο 3ο διάστημα και <code>Ντο6</code> στη 2η βοηθητική γραμμή πάνω.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Ντο4</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ Ντο5</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ Ντο6</button>
          </div>
        </div>
      </div>
      <p><strong>Όλες οι οκτάβες του πιάνου με μια ματιά:</strong></p>
      <ul class="k-physics-list">
        <li><strong>Οκτάβα 0</strong> (σουμπκόντρα, <code>C₂ – B₂</code>): μόνο τα τρία πιο χαμηλά πλήκτρα του πιάνου, από το <code>Λα0</code> (27,5 Hz).</li>
        <li><strong>Οκτάβα 1</strong> (κόντρα, <code>C₁ – B₁</code>): οι πιο βαθιές νότες του μπάσου, π.χ. το χαμηλό <code>Μι1</code> στο κοντραμπάσο και στο ηλεκτρικό μπάσο (41 Hz).</li>
        <li><strong>Οκτάβα 2</strong> (μεγάλη, <code>C – B</code>): π.χ. η χορδή ντο του τσέλο και το χαμηλό <code>Μι2</code> της κιθάρας.</li>
        <li><strong>Οκτάβα 3</strong> (μικρή, <code>c – b</code>): ο πυρήνας των ανδρικών φωνών. Η πιο χαμηλή νότα του βιολιού είναι το <code>Σολ3</code>.</li>
        <li><strong>Οκτάβα 4</strong> (ένας τόνος, <code>c' – b'</code>): το μεσαίο ντο και ο τόνος αναφοράς <code>Λα4</code> = 440 Hz.</li>
        <li><strong>Οκτάβα 5</strong> (δύο τόνοι, <code>c'' – b''</code>): ψηλές γυναικείες φωνές, φλάουτο και βιολί.</li>
        <li><strong>Οκτάβα 6</strong> (τρεις τόνοι, <code>c''' – b'''</code>): πίκολο και οι πιο ψηλές νότες της σοπράνο. Η Βασίλισσα της Νύχτας φτάνει ως το <code>Φα6</code>.</li>
        <li><strong>Οκτάβα 7</strong> (τέσσερις τόνοι, <code>c'''' – b''''</code>). Μετά μένει μόνο το <code>Ντο8</code>, το πιο ψηλό πλήκτρο του πιάνου.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>Σε αυτή την εφαρμογή:</strong> Οι ετικέτες κάτω από τις νότες ακολουθούν τη ρύθμιση «Ονομασία των φθόγγων»: το «Διεθνής» δείχνει <code>Ντο4</code>, <code>Φα♯5</code>, <code>Σι2</code>, το «Γερμανική» <code>c'</code>, <code>fis''</code>, <code>H</code>.</div>
        <div><strong>Προσοχή σε keyboards και DAW:</strong> Μερικά προγράμματα και όργανα (π.χ. το Ableton Live ή τα keyboards της Yamaha) ονομάζουν το μεσαίο ντο <code>C3</code> και όχι <code>C4</code>. Ο αριθμός MIDI είναι ξεκάθαρος: το μεσαίο ντο είναι πάντα η νότα 60.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Τα 3 βασικά κλειδιά (και ειδικά κλειδιά)</span>
        <span class="k-ratio-chip">Σολ • Φα • Ντο</span>
      </div>
      <h4>Τρία παράθυρα στα ίδια πλήκτρα</h4>
      <p>
        Η πορτοκαλί γραμμή που φωτίζεται δείχνει τη <strong>νότα αναφοράς</strong> κάθε κλειδιού. Αν θυμάσαι αυτό το ένα σημείο, διαβάζεις γρήγορα κάθε άλλη γραμμή και κάθε διάστημα.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>Κλειδί του σολ</h5>
          <p>Η σπείρα στη μέση τυλίγεται γύρω από τη <strong>2η γραμμή από κάτω = Σολ4</strong>. Για φωνή (σοπράνο/άλτο), βιολί, φλάουτο, τρομπέτα, κιθάρα και το δεξί χέρι στο πιάνο.</p>
          <p><strong>Για να τα θυμάσαι (από κάτω προς τα πάνω):</strong> Γραμμές <em>Μι4 – Σολ4 – Σι4 – Ρε5 – Φα5</em> («Μια σοφή σαύρα ρωτά φίλους»). Διαστήματα <em>Φα4 – Λα4 – Ντο5 – Μι5</em> («Φίλος λαγός ντύνεται μόνος»).</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Άκου το Σολ4</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>Κλειδί του φα</h5>
          <p>Οι δύο τελείες αγκαλιάζουν την <strong>4η γραμμή από κάτω = Φα3</strong>. Για το αριστερό χέρι στο πιάνο, τσέλο, κοντραμπάσο, ηλεκτρικό μπάσο, τρομπόνι, φαγκότο και βαθιές φωνές.</p>
          <p><strong>Για να τα θυμάσαι (από κάτω προς τα πάνω):</strong> Γραμμές <em>Σολ2 – Σι2 – Ρε3 – Φα3 – Λα3</em> («Σοφή σαύρα ρωτά φίλο λαγό»). Διαστήματα <em>Λα2 – Ντο3 – Μι3 – Σολ3</em> («Λαγός ντύνεται με σακάκι»).</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Άκου το Φα3</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Κλειδί του άλτο (κλειδί του ντο)</h5>
          <p>Η εσοχή στη μέση δείχνει ακριβώς την <strong>3η γραμμή (στο κέντρο) = μεσαίο ντο (Ντο4)</strong>. Το κλειδί της βιόλας και παλιότερων παρτιτούρων για φωνές και σύνολα.</p>
          <p><strong>Κόλπο με τη συμμετρία:</strong> Το <code>Ντο4</code> είναι ακριβώς στη μέση. Προς τα πάνω βρίσκεις <em>Μι4</em> (4η γραμμή) και <em>Σολ4</em> (5η), προς τα κάτω <em>Λα3</em> (2η) και <em>Φα3</em> (1η).</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Άκου το Ντο4</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>Το ίδιο μεσαίο ντο (Ντο4) ενώνει και τα τρία κλειδιά:</strong> Στο <strong>κλειδί του σολ</strong> βρίσκεται στην 1η βοηθητική γραμμή <em>κάτω</em>, στο <strong>κλειδί του άλτο</strong> ακριβώς <em>στη μέση (3η γραμμή)</em> και στο <strong>κλειδί του φα</strong> στην 1η βοηθητική γραμμή <em>πάνω</em>!</div>
        <div><strong>Ειδικά κλειδιά:</strong> Το <strong>κλειδί του τενόρου</strong> είναι το ίδιο κλειδί του ντο στην 4η γραμμή, για ψηλά σημεία στο τσέλο, στο φαγκότο και στο τρομπόνι. Τα κλειδιά με οκτάβα (κλειδί του σολ με μικρό 8 κάτω ή πάνω) μεταφέρουν την κιθάρα ή το πίκολο κατά μία οκτάβα, χωρίς πολλές βοηθητικές γραμμές.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Ανάγνωση ως 3 βοηθητικές γραμμές</span>
        <span class="k-ratio-chip">±3 βοηθητικές γραμμές</span>
      </div>
      <h4>Πάνω και κάτω από το πεντάγραμμο χωρίς αργό μέτρημα</h4>
      <p>
        Όταν οι νότες ανεβαίνουν πάνω από την 5η γραμμή ή κατεβαίνουν κάτω από την 1η, μικρές οριζόντιες γραμμές, οι <strong>βοηθητικές γραμμές</strong>, επεκτείνουν το πεντάγραμμο μόνο σε εκείνο το σημείο. Εδώ εξασκείς ως <strong>3 βοηθητικές γραμμές και προς τις δύο κατευθύνσεις</strong>, όσο χρειάζεται για αληθινές παρτιτούρες ορχήστρας, μπάντας και πιάνου.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>Κλειδί του σολ: ±3 βοηθητικές γραμμές</h5>
          <p>Αριστερά: 3η, 2η και 1η βοηθητική γραμμή κάτω (<code>Φα3 – Λα3 – Ντο4</code>). Στη μέση: 3η γραμμή <code>Σι4</code>. Δεξιά: 1η, 2η και 3η βοηθητική γραμμή πάνω (<code>Λα5 – Ντο6 – Μι6</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>Κλειδί του φα: βαθιά κάτω και ψηλά πάνω</h5>
          <p>Κάτω από το πεντάγραμμο: 3 βοηθητικές γραμμές φτάνουν από <code>Μι2 – Ντο2</code> ως το χαμηλό <code>Λα1</code>. Πάνω από το πεντάγραμμο: πέρα από το μεσαίο ντο (<code>Ντο4</code>) ως το <code>Μι4</code> και το <code>Σολ4</code>.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Μάθε 2 «σημαδούρες» έξω από το πεντάγραμμο:</strong> Μη μετράς κάθε γραμμή από την αρχή. Θυμήσου την 1η και τη 2η βοηθητική γραμμή (π.χ. <code>Ντο4</code> και <code>Λα3</code> κάτω, <code>Λα5</code> και <code>Ντο6</code> πάνω στο κλειδί του σολ) και διάβασε από εκεί τις διπλανές νότες.</li>
        <li><strong>Πρόσεξε τα πηδήματα από γραμμή σε γραμμή:</strong> Από μια βοηθητική γραμμή στην επόμενη είναι πάντα μια <strong>τρίτη</strong> (όπως ακριβώς στοιβάζεις τρίφωνες!).</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Αλλοιώσεις και συστήματα ονομάτων</span>
        <span class="k-ratio-chip">♯ • ♭ • B και H</span>
      </div>
      <h4>Μαύρα πλήκτρα, εναρμόνιες νότες, διεθνή και γερμανικά ονόματα</h4>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${accSvg}
          <div class="k-btn-row" style="margin-top:0.25rem;">
            <button type="button" class="btn-tool" data-play-solo-note="F4">▶ Φα4</button>
            <button type="button" class="btn-tool" data-play-solo-note="F#4">▶ Φα♯4 / Σολ♭4</button>
            <button type="button" class="btn-tool" data-play-solo-note="Bb4">▶ Σι♭4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          <ul class="k-physics-list">
            <li><strong>Δίεση (<code>♯</code>):</strong> Ανεβάζει τη νότα κατά <strong>1 ημιτόνιο</strong> (ένα πλήκτρο δεξιά). Η <code>φα</code> γίνεται <code>φα♯</code>.</li>
            <li><strong>Ύφεση (<code>♭</code>):</strong> Κατεβάζει τη νότα κατά <strong>1 ημιτόνιο</strong> (ένα πλήκτρο αριστερά). Η <code>σολ</code> γίνεται <code>σολ♭</code>.</li>
            <li><strong>Εναρμόνιες νότες:</strong> Στο πιάνο η <code>φα♯</code> και η <code>σολ♭</code> είναι ακριβώς το ίδιο πλήκτρο. Η γραφή στο χαρτί σου λέει προς ποια κατεύθυνση λύνεται η αρμονία.</li>
            <li><strong>Προσοχή με τα γερμανικά ονόματα:</strong> Σε γερμανικές παρτιτούρες η σι λέγεται <strong>H</strong> και η σι♭ λέγεται <strong>B</strong>! Στα διεθνή γράμματα η σι είναι B και η σι♭ είναι B♭. Στις <em>Ρυθμίσεις εφαρμογής</em> αλλάζεις όποτε θέλεις την ονομασία.</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Οπλισμός και πρώτη ανάγνωση</span>
        <span class="k-ratio-chip">Σταθερά ♯/♭ + ♮</span>
      </div>
      <h4>Όταν οι αλλοιώσεις ισχύουν σε όλο το πεντάγραμμο</h4>
      <p>
        Αντί να γράφεται ένα <code>♯</code> ή ένα <code>♭</code> μπροστά από κάθε νότα, ο οπλισμός μπαίνει αμέσως <strong>μετά το κλειδί</strong> και αλλάζει αυτόματα αυτές τις νότες σε <strong>όλες τις οκτάβες</strong>, εκτός αν τις ακυρώσει μια αναίρεση (<code>♮</code>).
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Τονικότητες με διέσεις (σειρά: φα♯ – ντο♯ – σολ♯ – ρε♯ – λα♯ – μι♯)</h5>
          <p>Στη <strong>Ρε μείζονα (2♯)</strong> κάθε γραμμένη <code>φα</code> παίζεται <code>φα♯</code> και κάθε <code>ντο</code> παίζεται <code>ντο♯</code>. Μόνο η <code>♮</code> πριν από την τρίτη νότα φέρνει πίσω τη λευκή <code>φα</code>.</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>Τονικότητες με υφέσεις (σειρά: σι♭ – μι♭ – λα♭ – ρε♭ – σολ♭ – ντο♭)</h5>
          <p>Στη <strong>Μι♭ μείζονα (3♭)</strong> οι <code>σι♭</code>, <code>μι♭</code> και <code>λα♭</code> ισχύουν από την αρχή σε κάθε γραμμή και διάστημα που ταιριάζει, μέχρι να τις ακυρώσει μια αναίρεση (<code>♮</code>).</p>
        </div>
      </div>
    </article>
  `;
},
  fi: function renderNotationReferenceHTML_FI() {
  const staffFn = typeof buildNotationKnowledgeStaffSVG === "function" ? buildNotationKnowledgeStaffSVG : null;
  const trebleAnchorSvg = staffFn ? staffFn("treble", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const bassAnchorSvg = staffFn ? staffFn("bass", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const altoAnchorSvg = staffFn ? staffFn("alto", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const ledgerSvg = staffFn ? staffFn("treble", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const ledgerBassSvg = staffFn ? staffFn("bass", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const accSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 0 },
    { step: 1, accidental: 1 },
    { step: 2, accidental: -1 },
    { step: 4, accidental: 0 },
    { step: 4, accidental: -1 }
  ], { width: 320, showLabels: true }) : "";
  const keySigSharpSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 1 },
    { step: 5, accidental: 1 },
    { step: 1, accidental: 0 }
  ], { width: 300, keySignatureId: "D", showLabels: true }) : "";
  const keySigFlatSvg = staffFn ? staffFn("treble", [
    { step: 4, accidental: -1 },
    { step: 7, accidental: -1 },
    { step: 3, accidental: 0 }
  ], { width: 300, keySignatureId: "Eb", showLabels: true }) : "";
  const octaveBassSvg = staffFn ? staffFn("bass", [-4, 3, 10], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";
  const octaveTrebleSvg = staffFn ? staffFn("treble", [-2, 5, 12], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Viisiviivainen nuottiviivasto</span>
        <span class="k-ratio-chip">Viivat ja välit</span>
      </div>
      <h4>Miten sävelkorkeus ja aika merkitään paperille</h4>
      <p>
        Nuottikirjoitus toimii kuin musiikillinen koordinaatisto: <strong>pystysuunta</strong> kertoo sävelkorkeuden (ylempänä = suurempi taajuus, alempana = matalampi sävel), <strong>vaakasuunta</strong> kulkee ajassa vasemmalta oikealle.
      </p>
      <ul class="k-physics-list">
        <li><strong>Laske aina alhaalta ylös:</strong> Viivastossa on <strong>5 viivaa</strong> (1. viiva alimpana, 5. ylimpänä) ja niiden välissä <strong>4 väliä</strong>.</li>
        <li><strong>Vuorotellen viiva – väli – viiva:</strong> Kun siirryt viivalta heti seuraavaan väliin, kuljet täsmälleen <strong>yhden kantasävelen</strong> ylös tai alas (<code>C → D → E → F → G → A → H</code>).</li>
        <li><strong>Miksi avaimia tarvitaan:</strong> Pelkkä viisi viivaa ei kerro sävelten nimiä – <strong>avain</strong> kiinnittää yhden sävelen tietylle viivalle, ja kaikki muut asettuvat paikoilleen sen mukaan.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Sävelnimet ja oktaavialat</span>
        <span class="k-ratio-chip" dir="ltr">C2 • C3 • C4 • C5</span>
      </div>
      <h4>Mikä C? Oktaavinumerot, keski-C ja c'</h4>
      <p>
        Seitsemän sävelnimeä <code>C D E F G A H</code> toistuvat koko koskettimiston läpi. Pelkkä kirjain kertoo siksi vain, <em>mitä</em> kosketinta kuviossa tarkoitetaan – ei, <em>missä</em> se on. Oktaavialan kanssa tarkoitetaan täsmälleen yhtä kosketinta: <code>C4</code> ei ole mikä tahansa C, vaan keski-C.
      </p>
      <ul class="k-physics-list">
        <li><strong>Jokainen oktaaviala alkaa C:stä:</strong> Oktaavinumero on voimassa <code>C</code>:stä <code>H</code>:hon ja vaihtuu vasta seuraavassa C:ssä. Siksi <code>H3</code> on heti <code>C4</code>:n <em>alapuolella</em>, ei sen yläpuolella.</li>
        <li><strong>Kansainvälinen merkintä:</strong> Keski-C on <code>C4</code> ja viritysääni A on <code>A4</code> = 440 Hz. Oktaavia ylempänä on <code>C5</code>, oktaavia alempana <code>C3</code>. Piano ulottuu <code>A0</code>:sta <code>C8</code>:aan.</li>
        <li><strong>Perinteinen merkintä (myös Suomessa, Helmholtzin mukaan):</strong> Isot ja pienet kirjaimet sekä viivat. <code>C</code> (suuri oktaavi) = C2, <code>c</code> (pieni oktaavi) = C3, <code>c'</code> (yksiviivainen oktaavi) = C4, <code>c''</code> (kaksiviivainen) = C5, <code>c'''</code> (kolmiviivainen) = C6. Suuren oktaavin alapuolella ovat <code>C₁</code> (kontraoktaavi, = C1) ja <code>C₂</code> (subkontraoktaavi, = C0).</li>
        <li><strong>Miksi isoja ja pieniä kirjaimia?</strong> Nimet ovat peräisin vanhasta saksalaisesta urkutabulatuurista: matalat sävelet kirjoitettiin isoilla kirjaimilla, korkeammat pienillä, ja jokainen seuraava oktaavi sai viivan kirjaimen päälle – siitä ”yksiviivainen”, ”kaksiviivainen” ja niin edelleen. Muistisääntö pienille kirjaimille: viivojen määrä + 3 = oktaavinumero.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>F-avain: C2, C3, C4</h5>
          <p>Kolme C:tä oktaavin välein: <code>C2</code> 2. apuviivalla alhaalla, <code>C3</code> 2. välissä ja <code>C4</code> 1. apuviivalla ylhäällä.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C2</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ C3</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>G-avain: C4, C5, C6</h5>
          <p>G-avain jatkaa siitä: <code>C4</code> 1. apuviivalla alhaalla, <code>C5</code> 3. välissä ja <code>C6</code> 2. apuviivalla ylhäällä.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ C5</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ C6</button>
          </div>
        </div>
      </div>
      <p><strong>Pianon kaikki oktaavialat yhdellä silmäyksellä:</strong></p>
      <ul class="k-physics-list">
        <li><strong>Oktaavi 0</strong> (subkontraoktaavi, <code>C₂ – H₂</code>): vain pianon kolme matalinta kosketinta, <code>A0</code>:sta alkaen (27,5 Hz).</li>
        <li><strong>Oktaavi 1</strong> (kontraoktaavi, <code>C₁ – H₁</code>): syvimmät bassosävelet, esim. kontrabasson ja bassokitaran matala <code>E1</code> (41 Hz).</li>
        <li><strong>Oktaavi 2</strong> (suuri oktaavi, <code>C – H</code>): esim. sellon C-kieli ja kitaran matala <code>E2</code>.</li>
        <li><strong>Oktaavi 3</strong> (pieni oktaavi, <code>c – h</code>): miesäänten ydinalue; viulun matalin sävel on <code>G3</code>.</li>
        <li><strong>Oktaavi 4</strong> (yksiviivainen oktaavi, <code>c' – h'</code>): keski-C ja viritysääni <code>A4</code> = 440 Hz.</li>
        <li><strong>Oktaavi 5</strong> (kaksiviivainen oktaavi, <code>c'' – h''</code>): korkeat naisäänet, huilu ja viulu.</li>
        <li><strong>Oktaavi 6</strong> (kolmiviivainen oktaavi, <code>c''' – h'''</code>): pikkolo ja sopraanon huippusävelet – Yön kuningatar laulaa <code>F6</code>:een asti.</li>
        <li><strong>Oktaavi 7</strong> (neliviivainen oktaavi, <code>c'''' – h''''</code>), ja sen jälkeen enää <code>C8</code>, pianon korkein kosketin.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>Tässä sovelluksessa:</strong> Nuottien alla olevat nimet noudattavat asetusten kohtaa ”Sävelnimet”: ”Suomalainen” näyttää <code>c'</code>, <code>fis''</code>, <code>H</code>; ”Kansainvälinen” näyttää <code>C4</code>, <code>F♯5</code>, <code>B2</code>.</div>
        <div><strong>Tarkkana koskettimistojen ja musiikkiohjelmien kanssa:</strong> Jotkin ohjelmat ja soittimet (esim. Ableton Live tai Yamahan koskettimistot) kutsuvat keski-C:tä nimellä <code>C3</code> eikä <code>C4</code>. MIDI-numero on yksiselitteinen: keski-C on aina nuotti 60.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. Kolme pääavainta (ja erikoisavaimet)</span>
        <span class="k-ratio-chip">G-avain • F-avain • Alttoavain</span>
      </div>
      <h4>Kolme ikkunaa samaan koskettimistoon</h4>
      <p>
        Hohtava oranssi viiva korostaa jokaisen avaimen <strong>kiintopistesävelen</strong>. Paina yksi maamerkki mieleesi, niin luet kaikki muut viivat ja välit nopeasti.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>G-avain (diskanttiavain)</h5>
          <p>Sisempi kierre kiertyy suoraan <strong>alhaalta 2. viivan = G4</strong> ympärille. Käytössä lauluäänillä (sopraano ja altto), viululla, huilulla, trumpetilla, kitaralla ja pianon oikealla kädellä.</p>
          <p><strong>Muistilauseet (alhaalta ylös):</strong> viivat <em>E4 – G4 – H4 – D5 – F5</em> (”Eilen Gorilla Harjoitteli Didgeridoolla Fuugaa”); välit <em>F4 – A4 – C5 – E5</em> (”Flamingo Antoi Cecilialle Eväät”).</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Kuuntele kiintopiste G4</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>F-avain (bassoavain)</h5>
          <p>Kaksi pistettä ovat <strong>alhaalta 4. viivan = F3</strong> molemmin puolin. Käytössä pianon vasemmalla kädellä, sellolla, kontrabassolla, bassokitaralla, pasuunalla, fagotilla ja matalilla lauluäänillä.</p>
          <p><strong>Muistilauseet (alhaalta ylös):</strong> viivat <em>G2 – H2 – D3 – F3 – A3</em> (”Gorilla Halaa Delfiiniä, Flamingo Auttaa”); välit <em>A2 – C3 – E3 – G3</em> (”Anna Cecilialle Eväät, Gorilla!”).</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Kuuntele kiintopiste F3</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Alttoavain (C-avain)</h5>
          <p>Keskikohta osoittaa suoraan <strong>3. viivaan (aivan keskellä) = keski-C (C4)</strong>. Alttoviulun tavallinen avain, jota käytetään myös vanhoissa laulu- ja yhtyepartituureissa.</p>
          <p><strong>Symmetrian niksi:</strong> Koska <code>C4</code> on täsmälleen keskellä, ylöspäin tulevat <em>E4</em> (4. viiva) ja <em>G4</em> (5. viiva) ja alaspäin <em>A3</em> (2. viiva) ja <em>F3</em> (1. viiva).</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Kuuntele kiintopiste C4</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>Sama keski-C (C4) yhdistää kaikki kolme avainta:</strong> <strong>G-avaimella</strong> C4 on 1. apuviivalla <em>alhaalla</em>, <strong>alttoavaimella</strong> aivan <em>keskellä (3. viiva)</em> ja <strong>F-avaimella</strong> 1. apuviivalla <em>ylhäällä</em>!</div>
        <div><strong>Erikoisavaimia:</strong> <strong>Tenoriavain</strong> siirtää saman C-avaimen 4. viivalle sellon, fagotin ja pasuunan korkeita kohtia varten, ja oktaaviavaimet (G-avain, jonka ala- tai yläpuolella on pieni 8) siirtävät kitaran tai pikkolon tasan oktaavilla ilman apuviivojen tungosta.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Luku kolmelle apuviivalle asti</span>
        <span class="k-ratio-chip">±3 apuviivaa</span>
      </div>
      <h4>Viivaston ylä- ja alapuolelle ilman hidasta laskemista</h4>
      <p>
        Kun nuotit nousevat 5. viivan yläpuolelle tai laskevat 1. viivan alapuolelle, lyhyet vaakaviivat eli <strong>apuviivat</strong> jatkavat viivastoa juuri näiden nuottien kohdalla. Harjoitus kattaa enintään <strong>3 apuviivaa kumpaankin suuntaan</strong> – alueen, jota tarvitset oikeissa orkesteri-, bändi- ja pianonuoteissa.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>G-avain: ±3 apuviivaa</h5>
          <p>Vasemmalla: 3., 2. ja 1. apuviiva alhaalla (<code>F3 – A3 – C4</code>); keskellä: 3. viiva <code>H4</code>; oikealla: 1., 2. ja 3. apuviiva ylhäällä (<code>A5 – C6 – E6</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>F-avain: matala laajennus ja korkeat kohdat</h5>
          <p>Viivaston alapuolella 3 apuviivaa ulottuvat <code>E2 – C2</code>:n kautta matalaan <code>A1</code>:een; yläpuolella keski-C:stä (<code>C4</code>) <code>E4</code>:ään ja <code>G4</code>:ään.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Opettele 2 ”poijua” viivaston ulkopuolelta:</strong> Älä laske jokaista viivaa alusta, vaan paina mieleesi 1. ja 2. apuviiva (esim. <code>C4</code> ja <code>A3</code> G-avaimen alapuolella; <code>A5</code> ja <code>C6</code> yläpuolella) ja lue niistä viereiset askeleet ylös tai alas.</li>
        <li><strong>Huomaa hypyt viivalta viivalle ja välistä väliin:</strong> Hyppy apuviivalta suoraan seuraavalle on aina <strong>terssi</strong> (aivan kuten kolmisoinnuissa!).</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Etumerkit ja merkintätavat</span>
        <span class="k-ratio-chip">♯ • ♭ • H ja B</span>
      </div>
      <h4>Mustat koskettimet, enharmonia sekä suomalaiset ja kansainväliset nimet</h4>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${accSvg}
          <div class="k-btn-row" style="margin-top:0.25rem;">
            <button type="button" class="btn-tool" data-play-solo-note="F4">▶ F4</button>
            <button type="button" class="btn-tool" data-play-solo-note="F#4">▶ Fis4 / Ges4</button>
            <button type="button" class="btn-tool" data-play-solo-note="Bb4">▶ B4 (B♭4)</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          <ul class="k-physics-list">
            <li><strong>Ylennysmerkki (<code>♯</code>):</strong> Nostaa säveltä <strong>1 puolisävelaskelen</strong> (yksi kosketin oikealle). <code>F</code>:stä tulee <code>Fis</code>.</li>
            <li><strong>Alennusmerkki (<code>♭</code>):</strong> Laskee säveltä <strong>1 puolisävelaskelen</strong> (yksi kosketin vasemmalle). <code>G</code>:stä tulee <code>Ges</code>.</li>
            <li><strong>Enharmoninen vastaavuus:</strong> Pianossa <code>Fis</code> ja <code>Ges</code> ovat täsmälleen sama kosketin – kirjoitustapa kertoo, mihin suuntaan harmonia purkautuu.</li>
            <li><strong>Vinkki sävelnimiin:</strong> Suomessa valkoisen koskettimen sävel on <strong>H</strong> ja puolisävelaskelen matalampi sen vieressä <strong>B</strong>. Kansainvälisesti samat sävelet ovat B ja B♭! Voit vaihtaa merkintätapaa milloin tahansa <em>asetuksissa</em>.</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Etumerkinnät ja nuotinluku</span>
        <span class="k-ratio-chip">Yhteiset ♯/♭ + ♮</span>
      </div>
      <h4>Kun etumerkit koskevat koko viivastoa</h4>
      <p>
        Etumerkkiä <code>♯</code> tai <code>♭</code> ei paineta joka tahtiin, vaan etumerkintä on heti <strong>avaimen vieressä</strong> ja muuttaa samannimiset sävelet itsestään <strong>kaikissa oktaaveissa</strong>, ellei palautusmerkki (<code>♮</code>) kumoa sitä.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Ylennysmerkkisävellajit (järjestys: Fis – Cis – Gis – Dis – Ais – Eis)</h5>
          <p><strong>D-duurissa (2♯)</strong> jokainen kirjoitettu <code>F</code> soitetaan <code>Fis</code>:nä ja jokainen <code>C</code> <code>Cis</code>:nä – vasta kolmannen nuotin edessä oleva <code>♮</code> palauttaa valkoisen <code>F</code>:n.</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>Alennusmerkkisävellajit (järjestys: B – Es – As – Des – Ges – Ces)</h5>
          <p><strong>Es-duurissa (3♭)</strong> <code>B</code>, <code>Es</code> ja <code>As</code> ovat voimassa heti alusta ja koskevat jokaista vastaavaa viivaa ja väliä, kunnes palautusmerkki (<code>♮</code>) kumoaa ne.</p>
        </div>
      </div>
    </article>
  `;
},
  pt: function renderNotationReferenceHTML_PT() {
  const staffFn = typeof buildNotationKnowledgeStaffSVG === "function" ? buildNotationKnowledgeStaffSVG : null;
  const trebleAnchorSvg = staffFn ? staffFn("treble", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const bassAnchorSvg = staffFn ? staffFn("bass", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const altoAnchorSvg = staffFn ? staffFn("alto", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const ledgerSvg = staffFn ? staffFn("treble", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const ledgerBassSvg = staffFn ? staffFn("bass", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const accSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 0 },
    { step: 1, accidental: 1 },
    { step: 2, accidental: -1 },
    { step: 4, accidental: 0 },
    { step: 4, accidental: -1 }
  ], { width: 320, showLabels: true }) : "";
  const keySigSharpSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 1 },
    { step: 5, accidental: 1 },
    { step: 1, accidental: 0 }
  ], { width: 300, keySignatureId: "Ré", showLabels: true }) : "";
  const keySigFlatSvg = staffFn ? staffFn("treble", [
    { step: 4, accidental: -1 },
    { step: 7, accidental: -1 },
    { step: 3, accidental: 0 }
  ], { width: 300, keySignatureId: "Eb", showLabels: true }) : "";
  const octaveBassSvg = staffFn ? staffFn("bass", [-4, 3, 10], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";
  const octaveTrebleSvg = staffFn ? staffFn("treble", [-2, 5, 12], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. O pentagrama</span>
        <span class="k-ratio-chip">Linhas &amp; espaços</span>
      </div>
      <h4>Como altura &amp; tempo são desenhados no papel</h4>
      <p>
        A notação tradicional funciona como um gráfico musical: o <strong>eixo vertical</strong> mostra a altura (mais alto na página = frequência maior, mais baixo = som mais grave), e o <strong>eixo horizontal</strong> avança no tempo, da esquerda para a direita.
      </p>
      <ul class="k-physics-list">
        <li><strong>Conte sempre de baixo para cima:</strong> cada pentagrama tem <strong>5 linhas</strong> (a 1ª embaixo, a 5ª em cima) e, entre elas, <strong>4 espaços</strong>.</li>
        <li><strong>Linha, espaço, linha, sempre alternando:</strong> de uma linha qualquer ao espaço seguinte, você anda exatamente <strong>um nome de nota</strong> para cima ou para baixo (<code>Dó → Ré → Mi → Fá → Sol → Lá → Si</code>).</li>
        <li><strong>Por que existem as claves?</strong> Sozinhas, as cinco linhas não dizem o nome de nenhuma nota. A <strong>clave</strong> prende uma nota de referência inconfundível a uma linha, e todas as vizinhas se encaixam.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Nomes das notas &amp; oitavas</span>
        <span class="k-ratio-chip" dir="ltr">C2 • C3 • C4 • C5</span>
      </div>
      <h4>Qual Dó? Números de oitava, Dó central &amp; c'</h4>
      <p>
        Os sete nomes <code>Dó Ré Mi Fá Sol Lá Si</code> (em letras: <code>C D E F G A B</code>) se repetem pelo teclado inteiro. O nome sozinho só diz <em>qual</em> tecla do desenho é, mas não <em>onde</em> ela está. Com a oitava, sobra exatamente uma tecla: <code>C4</code> não é um Dó qualquer, é o Dó central.
      </p>
      <ul class="k-physics-list">
        <li><strong>Cada oitava começa no Dó:</strong> cada número vale de <code>C</code> (Dó) até <code>B</code> (Si) e só muda no Dó seguinte. Por isso, <code>B3</code> fica logo <em>abaixo</em> de <code>C4</code>, e não acima.</li>
        <li><strong>Notação científica:</strong> o Dó central é <code>C4</code>, e o Lá do diapasão é <code>A4</code> = 440 Hz. Uma oitava acima vem o <code>C5</code>; uma oitava abaixo, o <code>C3</code>. O piano vai de <code>A0</code> a <code>C8</code>.</li>
        <li><strong>Notação de Helmholtz (textos alemães e ingleses antigos):</strong> letras maiúsculas ou minúsculas com traços. <code>C</code> (grande oitava) = C2, <code>c</code> (pequena oitava) = C3, <code>c'</code> (um traço) = C4, <code>c''</code> (dois traços) = C5, <code>c'''</code> (três traços) = C6. Abaixo da grande oitava vêm <code>C₁</code> (contraoitava, = C1) e <code>C₂</code> (subcontraoitava, = C0).</li>
        <li><strong>Por que maiúsculas e minúsculas?</strong> Os nomes vêm da antiga tablatura alemã para órgão: notas graves eram escritas com maiúsculas, as mais agudas com minúsculas, e cada oitava seguinte ganhava um traço sobre a letra. Regra prática para as minúsculas: número de traços + 3 = número da oitava.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>Clave de fá: C2, C3, C4</h5>
          <p>Três Dós a uma oitava de distância: <code>C2</code> na 2ª linha suplementar inferior, <code>C3</code> no 2º espaço e <code>C4</code> na 1ª linha suplementar superior.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C2</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ C3</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>Clave de sol: C4, C5, C6</h5>
          <p>A clave de sol continua: <code>C4</code> na 1ª linha suplementar inferior, <code>C5</code> no 3º espaço e <code>C6</code> na 2ª linha suplementar superior.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ C5</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ C6</button>
          </div>
        </div>
      </div>
      <p><strong>Todas as oitavas do piano em resumo:</strong></p>
      <ul class="k-physics-list">
        <li><strong>Oitava 0</strong> (subcontra, <code>C₂ – B₂</code>): só as três teclas mais graves do piano, a partir de <code>A0</code> (27,5 Hz).</li>
        <li><strong>Oitava 1</strong> (contra, <code>C₁ – B₁</code>): as notas mais graves do baixo, como o <code>E1</code> do contrabaixo e do baixo elétrico (41 Hz).</li>
        <li><strong>Oitava 2</strong> (grande, <code>C – B</code>): por exemplo, a corda Dó do violoncelo e o <code>E2</code> grave do violão.</li>
        <li><strong>Oitava 3</strong> (pequena, <code>c – b</code>): o coração das vozes masculinas; a nota mais grave do violino é <code>G3</code>.</li>
        <li><strong>Oitava 4</strong> (um traço, <code>c' – b'</code>): Dó central e o Lá do diapasão, <code>A4</code> = 440 Hz.</li>
        <li><strong>Oitava 5</strong> (dois traços, <code>c'' – b''</code>): vozes femininas agudas, flauta e violino.</li>
        <li><strong>Oitava 6</strong> (três traços, <code>c''' – b'''</code>): flautim e notas mais agudas do soprano. A Rainha da Noite canta até o <code>F6</code>.</li>
        <li><strong>Oitava 7</strong> (quatro traços, <code>c'''' – b''''</code>); depois dela vem só o <code>C8</code>, a tecla mais aguda do piano.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>Neste app:</strong> os rótulos abaixo das notas seguem a opção “Nomes das notas”, em Ajustes: “Internacional” mostra <code>C4</code>, <code>F♯5</code>, <code>B2</code>; “Alemã” mostra <code>c'</code>, <code>fis''</code>, <code>H</code>.</div>
        <div><strong>Cuidado com livros, teclados &amp; DAWs:</strong> em muitos livros brasileiros, o Dó central se chama <code>Dó3</code>, e o Lá de 440 Hz, <code>Lá3</code>. Alguns programas e instrumentos (como Ableton Live ou teclados Yamaha) também o chamam de <code>C3</code> em vez de <code>C4</code>. O número MIDI não deixa dúvida: o Dó central é sempre a nota 60.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. As 3 claves principais (mais claves especiais)</span>
        <span class="k-ratio-chip">Sol • Fá • Dó</span>
      </div>
      <h4>Três janelas para o mesmo teclado</h4>
      <p>
        A linha laranja destaca a <strong>nota de referência</strong> de cada clave. Memorize esse único ponto, e você lê rápido qualquer outra linha ou espaço.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>Clave de sol</h5>
          <p>A espiral central envolve exatamente a <strong>2ª linha de baixo para cima = G4 (Sol)</strong>. É a clave de vozes (soprano e contralto), violino, flauta, trompete, violão e mão direita do piano.</p>
          <p><strong>Para lembrar (de baixo para cima):</strong> linhas <em>Mi – Sol – Si – Ré – Fá</em> (“Minha sobrinha Silvia recebe famosos”); espaços <em>Fá – Lá – Dó – Mi</em> (“Fa-la, doce Mila!”).</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Ouvir a referência G4 (Sol)</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>Clave de fá</h5>
          <p>Os dois pontos cercam a <strong>4ª linha de baixo para cima = F3 (Fá)</strong>. Essencial para mão esquerda do piano, violoncelo, contrabaixo, baixo elétrico, trombone, fagote e vozes graves.</p>
          <p><strong>Para lembrar (de baixo para cima):</strong> linhas <em>Sol – Si – Ré – Fá – Lá</em> (“Sobrou siri recheado: fale com Laura”); espaços <em>Lá – Dó – Mi – Sol</em> (“Laura dorme mil sonecas”).</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Ouvir a referência F3 (Fá)</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Clave de dó (na 3ª linha)</h5>
          <p>O meio da clave aponta direto para a <strong>3ª linha (bem no centro) = Dó central (C4)</strong>. É a clave do dia a dia da viola e de partituras vocais e de conjunto antigas.</p>
          <p><strong>Atalho da simetria:</strong> com o <code>C4</code> bem no meio, para cima vêm <em>E4 (Mi)</em> na 4ª linha &amp; <em>G4 (Sol)</em> na 5ª; para baixo, <em>A3 (Lá)</em> na 2ª linha &amp; <em>F3 (Fá)</em> na 1ª.</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Ouvir a referência C4 (Dó)</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>O mesmo Dó central (C4) liga as três claves:</strong> na <strong>clave de sol</strong>, ele fica na 1ª linha suplementar <em>inferior</em>; na <strong>clave de dó</strong>, bem no <em>centro (3ª linha)</em>; e na <strong>clave de fá</strong>, na 1ª linha suplementar <em>superior</em>!</div>
        <div><strong>Claves especiais (para conhecer):</strong> a <strong>clave de dó na 4ª linha (clave de tenor)</strong> sobe a mesma clave uma linha, para trechos agudos de violoncelo, fagote e trombone. Claves de oitava (clave de sol com um pequeno 8 embaixo ou em cima) transpõem o violão ou o flautim uma oitava, sem excesso de linhas suplementares.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Ler até 3 linhas suplementares</span>
        <span class="k-ratio-chip">±3 linhas suplementares</span>
      </div>
      <h4>Subir &amp; descer além da pauta sem contar devagar</h4>
      <p>
        Quando as notas passam acima da 5ª linha ou abaixo da 1ª, traços curtos chamados <strong>linhas suplementares</strong> ampliam o pentagrama só junto dessas notas. Este treino cobre até <strong>3 linhas suplementares nas duas direções</strong>, a faixa essencial para partituras reais de orquestra, banda e piano.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>Clave de sol: ±3 linhas suplementares</h5>
          <p>Esquerda: 3ª, 2ª &amp; 1ª linhas suplementares inferiores (<code>F3 – A3 – C4</code>); centro: 3ª linha, <code>B4</code>; direita: 1ª, 2ª &amp; 3ª linhas suplementares superiores (<code>A5 – C6 – E6</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>Clave de fá: extensão grave &amp; trechos agudos</h5>
          <p>Abaixo da pauta, 3 linhas suplementares descem por <code>E2 – C2</code> até o grave <code>A1</code>; acima da pauta, sobem do Dó central (<code>C4</code>) a <code>E4</code> e <code>G4</code>.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Aprenda 2 “boias” de referência fora da pauta:</strong> em vez de contar cada traço do zero, fixe a 1ª &amp; a 2ª linha suplementar (por exemplo, <code>C4</code> &amp; <code>A3</code> abaixo da clave de sol; <code>A5</code> &amp; <code>C6</code> acima dela) e leia as notas vizinhas a partir delas.</li>
        <li><strong>Repare nos saltos de linha a linha &amp; de espaço a espaço:</strong> ir direto de uma linha suplementar à próxima é sempre uma <strong>3ª</strong> (como ao empilhar tríades!).</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Acidentes &amp; sistemas de notação</span>
        <span class="k-ratio-chip">♯ • ♭ • B ou H</span>
      </div>
      <h4>Teclas pretas, enarmonia &amp; escrita internacional ou alemã</h4>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${accSvg}
          <div class="k-btn-row" style="margin-top:0.25rem;">
            <button type="button" class="btn-tool" data-play-solo-note="F4">▶ F4 (Fá)</button>
            <button type="button" class="btn-tool" data-play-solo-note="F#4">▶ F♯4 / G♭4</button>
            <button type="button" class="btn-tool" data-play-solo-note="Bb4">▶ B♭4 (Si♭)</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          <ul class="k-physics-list">
            <li><strong>Sustenido (<code>♯</code>):</strong> eleva a nota em <strong>1 semitom</strong> (uma tecla para a direita). <code>Fá</code> vira <code>Fá♯</code>.</li>
            <li><strong>Bemol (<code>♭</code>):</strong> abaixa a nota em <strong>1 semitom</strong> (uma tecla para a esquerda). <code>Sol</code> vira <code>Sol♭</code>.</li>
            <li><strong>Notas enarmônicas:</strong> no piano, <code>Fá♯</code> e <code>Sol♭</code> são exatamente a mesma tecla. A escrita no papel mostra para que lado a harmonia resolve.</li>
            <li><strong>Alemã ou internacional:</strong> em partituras alemãs, o Si natural se chama <strong>H</strong>, e o Si♭ se chama <strong>B</strong>! Você pode alternar entre as duas formas quando quiser, em <em>Ajustes</em>.</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Armaduras &amp; leitura à primeira vista</span>
        <span class="k-ratio-chip">♯/♭ gerais + ♮</span>
      </div>
      <h4>Quando os acidentes valem para a pauta inteira</h4>
      <p>
        Em vez de escrever um <code>♯</code> ou <code>♭</code> diante de cada nota, a armadura fica logo <strong>depois da clave</strong> e altera automaticamente essas notas em <strong>todas as oitavas</strong>, até que um bequadro (<code>♮</code>) a anule.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Tonalidades com ♯ (ordem: Fá♯ – Dó♯ – Sol♯ – Ré♯ – Lá♯ – Mi♯)</h5>
          <p>Em <strong>Ré maior (2♯)</strong>, todo <code>Fá</code> escrito é tocado como <code>Fá♯</code>, e todo <code>Dó</code>, como <code>Dó♯</code>. Só o <code>♮</code> antes da terceira nota traz de volta o <code>Fá</code> da tecla branca.</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>Tonalidades com ♭ (ordem: Si♭ – Mi♭ – Lá♭ – Ré♭ – Sol♭ – Dó♭)</h5>
          <p>Em <strong>Mi♭ maior (3♭)</strong>, <code>Si♭</code>, <code>Mi♭</code> e <code>Lá♭</code> valem para a pauta desde o começo, em todas as linhas e espaços correspondentes, até que um bequadro (<code>♮</code>) os anule.</p>
        </div>
      </div>
    </article>
  `;
},
  ja: function renderNotationReferenceHTML_JA() {
  const staffFn = typeof buildNotationKnowledgeStaffSVG === "function" ? buildNotationKnowledgeStaffSVG : null;
  const trebleAnchorSvg = staffFn ? staffFn("treble", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const bassAnchorSvg = staffFn ? staffFn("bass", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const altoAnchorSvg = staffFn ? staffFn("alto", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const ledgerSvg = staffFn ? staffFn("treble", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const ledgerBassSvg = staffFn ? staffFn("bass", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const accSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 0 },
    { step: 1, accidental: 1 },
    { step: 2, accidental: -1 },
    { step: 4, accidental: 0 },
    { step: 4, accidental: -1 }
  ], { width: 320, showLabels: true }) : "";
  const keySigSharpSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 1 },
    { step: 5, accidental: 1 },
    { step: 1, accidental: 0 }
  ], { width: 300, keySignatureId: "D", showLabels: true }) : "";
  const keySigFlatSvg = staffFn ? staffFn("treble", [
    { step: 4, accidental: -1 },
    { step: 7, accidental: -1 },
    { step: 3, accidental: 0 }
  ], { width: 300, keySignatureId: "Eb", showLabels: true }) : "";
  const octaveBassSvg = staffFn ? staffFn("bass", [-4, 3, 10], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";
  const octaveTrebleSvg = staffFn ? staffFn("treble", [-2, 5, 12], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. 5本の線、五線</span>
        <span class="k-ratio-chip">線と間</span>
      </div>
      <h4>音の高さと時間は、紙の上でどう表される？</h4>
      <p>
        楽譜は、音楽のグラフのようなものです。<strong>縦の軸</strong>は音の高さ（上に行くほど高く、下に行くほど低い）、<strong>横の軸</strong>は、左から右へ進む時間を表します。
      </p>
      <ul class="k-physics-list">
        <li><strong>いつも下から数える：</strong>五線には<strong>5本の線</strong>（いちばん下が第1線、いちばん上が第5線）と、その間の<strong>4つの間（かん）</strong>があります。</li>
        <li><strong>線 – 間 – 線と交互に：</strong>線からすぐ隣の間へ動くと、音名がちょうど<strong>1つ</strong>上がるか下がります（<code>C → D → E → F → G → A → B</code>、ド → レ → ミ → ファ → ソ → ラ → シ）。</li>
        <li><strong>音部記号があるわけ：</strong>5本の線だけでは、音の高さは決まりません。<strong>音部記号</strong>が、ある線に基準の音を1つ決めるので、ほかの音もすべて決まります。</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. 音名とオクターブ</span>
        <span class="k-ratio-chip" dir="ltr">C2 • C3 • C4 • C5</span>
      </div>
      <h4>どのC？ オクターブの番号、真ん中のド、一点ハ</h4>
      <p>
        7つの音名<code>C D E F G A B</code>は、鍵盤全体で繰り返されます。だから文字だけでは、並びの中の<em>どの</em>鍵盤かはわかっても、<em>どこ</em>にあるかはわかりません。オクターブを付けると、鍵盤が1つに決まります。<code>C4</code>は、ただのCではなく、真ん中のドです。
      </p>
      <ul class="k-physics-list">
        <li><strong>どのオクターブもCから始まる：</strong>オクターブの番号は、<code>C</code>から<code>B</code>まで同じで、次のCで変わります。だから<code>B3</code>は、すぐ<em>下</em>の音で、<code>C4</code>より上ではありません。</li>
        <li><strong>国際式の表記：</strong>真ん中のドは<code>C4</code>、チューニングのラは<code>A4</code>＝440 Hzです。1オクターブ上は<code>C5</code>、1オクターブ下は<code>C3</code>。ピアノは<code>A0</code>から<code>C8</code>まであります。</li>
        <li><strong>ヘルムホルツ式（ドイツ）と日本の音名：</strong>大文字と小文字、そして印を使います。<code>C</code>＝C2（日本では、ひらがなの「は」）、<code>c</code>＝C3（カタカナの「ハ」）、<code>c'</code>＝C4（一点ハ）、<code>c''</code>＝C5（二点ハ）、<code>c'''</code>＝C6（三点ハ）。さらに低い音は、<code>C₁</code>＝C1（下一点は）、<code>C₂</code>＝C0（下二点は）です。</li>
        <li><strong>なぜ大文字と小文字？</strong> 昔のドイツのオルガンの記譜法に由来します。低い音は大文字、高い音は小文字で書き、オクターブが上がるごとに、文字の上に線を足しました。日本の「一点」「二点」も、同じ考え方です。小文字のコツ：印の数＋3＝オクターブの番号。</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>ヘ音記号：C2、C3、C4</h5>
          <p>1オクターブずつ離れた3つのCです。<code>C2</code>は下第2線、<code>C3</code>は第2間、<code>C4</code>は上第1線にあります。</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C2</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ C3</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>ト音記号：C4、C5、C6</h5>
          <p>続きはト音記号です。<code>C4</code>は下第1線、<code>C5</code>は第3間、<code>C6</code>は上第2線にあります。</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ C5</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ C6</button>
          </div>
        </div>
      </div>
      <p><strong>ピアノの全オクターブを一目で：</strong></p>
      <ul class="k-physics-list">
        <li><strong>オクターブ0</strong>（<code>C₂ – B₂</code>）：ピアノのいちばん低い3つの鍵盤だけ。<code>A0</code>（27.5 Hz）から始まります。</li>
        <li><strong>オクターブ1</strong>（<code>C₁ – B₁</code>）：とても低い音。コントラバスやエレキベースのいちばん低い<code>E1</code>（41 Hz）など。</li>
        <li><strong>オクターブ2</strong>（<code>C – B</code>）：チェロのC線や、ギターのいちばん低い<code>E2</code>など。</li>
        <li><strong>オクターブ3</strong>（<code>c – b</code>）：男声の中心の音域。ヴァイオリンのいちばん低い音は<code>G3</code>です。</li>
        <li><strong>オクターブ4</strong>（<code>c' – b'</code>、一点）：真ん中のドと、チューニングの<code>A4</code>＝440 Hz。</li>
        <li><strong>オクターブ5</strong>（<code>c'' – b''</code>、二点）：高い女声、フルート、ヴァイオリン。</li>
        <li><strong>オクターブ6</strong>（<code>c''' – b'''</code>、三点）：ピッコロと、ソプラノの最高音。「夜の女王」は<code>F6</code>まで歌います。</li>
        <li><strong>オクターブ7</strong>（<code>c'''' – b''''</code>、四点）：この上にあるのは、ピアノのいちばん高い鍵盤<code>C8</code>だけです。</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>Lauscherでは：</strong>音符の下の表示は、設定の「音名」に従います。「国際式」では<code>C4</code>、<code>F♯5</code>、<code>B2</code>、「ドイツ式」では<code>c'</code>、<code>fis''</code>、<code>H</code>と表示します。</div>
        <div><strong>キーボードとDAWに注意：</strong>真ん中のドを<code>C3</code>と呼び、<code>C4</code>とは呼ばないソフトや楽器があります（Ableton Liveやヤマハのキーボードなど）。MIDI番号なら間違いありません。真ん中のドは、いつも60番です。</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. 3つの主な音部記号（と特別な音部記号）</span>
        <span class="k-ratio-chip">ト音 • ヘ音 • アルト</span>
      </div>
      <h4>同じ鍵盤をのぞく3つの窓</h4>
      <p>
        光るオレンジの線は、それぞれの音部記号の<strong>基準の音</strong>を示します。その1つの目印を覚えれば、ほかの線や間もすぐに読めます。
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>ト音記号（G）</h5>
          <p>真ん中の渦巻きが、<strong>下から2番目の線＝G4（ソ）</strong>を囲んでいます。歌（ソプラノ／アルト）、ヴァイオリン、フルート、トランペット、ギター、ピアノの右手に使います。</p>
          <p><strong>覚え方（下から上へ）：</strong>線は<em>E4 – G4 – B4 – D5 – F5</em>（「ミ・ソ・シ・レ・ファ」）、間は<em>F4 – A4 – C5 – E5</em>（「ファ・ラ・ド・ミ」）。</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ 基準のG4を聴く</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>ヘ音記号（F）</h5>
          <p>2つの点が、<strong>下から4番目の線＝F3（ファ）</strong>をはさんでいます。ピアノの左手、チェロ、コントラバス、エレキベース、トロンボーン、ファゴット、低い声に使います。</p>
          <p><strong>覚え方（下から上へ）：</strong>線は<em>G2 – B2 – D3 – F3 – A3</em>（「ソ・シ・レ・ファ・ラ」）、間は<em>A2 – C3 – E3 – G3</em>（「ラ・ド・ミ・ソ」）。</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ 基準のF3を聴く</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>アルト記号（ハ音記号）</h5>
          <p>真ん中のくぼみが、<strong>第3線（ちょうど中央）＝真ん中のド（C4）</strong>をまっすぐ指しています。ヴィオラでいつも使う音部記号で、昔の声楽の楽譜にも出てきます。</p>
          <p><strong>左右対称のコツ：</strong><code>C4</code>がちょうど中央にあるので、上へ<em>E4</em>（第4線）と<em>G4</em>（第5線）、下へ<em>A3</em>（第2線）と<em>F3</em>（第1線）と読めます。</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ 基準のC4を聴く</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>同じ真ん中のド（C4）が、3つの音部記号をつなぐ：</strong><strong>ト音記号</strong>では、C4は<em>下</em>第1線、<strong>アルト記号</strong>では<em>ちょうど中央（第3線）</em>、<strong>ヘ音記号</strong>では<em>上</em>第1線にあります！</div>
        <div><strong>特別な音部記号：</strong><strong>テノール記号</strong>は、同じハ音記号を第4線に置いたもので、チェロ、ファゴット、トロンボーンの高い音域に使います。小さな8が上や下に付いたト音記号は、ピッコロやギターの音を1オクターブずらして書くので、加線が増えません。</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. 加線3本までを読む</span>
        <span class="k-ratio-chip">加線 ±3本</span>
      </div>
      <h4>ゆっくり数えずに、五線の外を読む</h4>
      <p>
        音符が第5線より上や、第1線より下へ出ると、<strong>加線</strong>と呼ばれる短い線が、その音符のところだけ五線を延ばします。この練習では、<strong>上下それぞれ3本まで</strong>の加線を扱います。オーケストラ、バンド、ピアノの楽譜に必要な範囲です。
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>ト音記号：加線 ±3本</h5>
          <p>左：下第3線、下第2線、下第1線（<code>F3 – A3 – C4</code>）、中央：第3線<code>B4</code>、右：上第1線、上第2線、上第3線（<code>A5 – C6 – E6</code>）。</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>ヘ音記号：低い音域と高いフレーズ</h5>
          <p>五線の下：加線3本で、<code>E2 – C2</code>から低い<code>A1</code>まで。五線の上：真ん中のド（<code>C4</code>）を越えて、<code>E4</code>と<code>G4</code>まで。</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>五線の外の目印を2つ覚える：</strong>毎回線を数えるのではなく、第1と第2の加線を覚えましょう（ト音記号の下は<code>C4</code>と<code>A3</code>、上は<code>A5</code>と<code>C6</code>）。そこから、すぐ上やすぐ下の音を読みます。</li>
        <li><strong>線から線、間から間への跳躍：</strong>1本の加線から次の加線へ進むと、いつも<strong>3度</strong>です（三和音の積み重ねと同じです！）。</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. 臨時記号と音名の表記</span>
        <span class="k-ratio-chip">♯ • ♭ • BとH</span>
      </div>
      <h4>黒鍵、異名同音、国際式とドイツ式の表記</h4>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${accSvg}
          <div class="k-btn-row" style="margin-top:0.25rem;">
            <button type="button" class="btn-tool" data-play-solo-note="F4">▶ F4</button>
            <button type="button" class="btn-tool" data-play-solo-note="F#4">▶ F♯4 / G♭4</button>
            <button type="button" class="btn-tool" data-play-solo-note="Bb4">▶ B♭4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          <ul class="k-physics-list">
            <li><strong>シャープ（<code>♯</code>）：</strong>音を<strong>半音1つ</strong>上げます（鍵盤1つ右へ）。<code>F</code>が<code>F♯</code>になります。</li>
            <li><strong>フラット（<code>♭</code>）：</strong>音を<strong>半音1つ</strong>下げます（鍵盤1つ左へ）。<code>G</code>が<code>G♭</code>になります。</li>
            <li><strong>異名同音：</strong>ピアノでは、<code>F♯</code>と<code>G♭</code>はまったく同じ鍵盤です。楽譜での書き方で、和声がどちらへ進むかがわかります。</li>
            <li><strong>ドイツ式と国際式：</strong>ドイツ式では、Bを<strong>H</strong>、B♭を<strong>B</strong>と書きます！ 日本でも、クラシックの現場ではドイツ式がよく使われます。<em>設定</em>でいつでも切り替えられます。</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. 調号と初見読譜</span>
        <span class="k-ratio-chip">全体の♯/♭＋♮</span>
      </div>
      <h4>記号が五線全体に効くとき</h4>
      <p>
        小節ごとに<code>♯</code>や<code>♭</code>を書く代わりに、調号を<strong>音部記号のすぐ右</strong>に書きます。同じ名前の音すべてに、<strong>どのオクターブでも</strong>自動的に効きます。取り消せるのは、ナチュラル（<code>♮</code>）だけです。
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>♯の調（順番：F♯ – C♯ – G♯ – D♯ – A♯ – E♯）</h5>
          <p><strong>ニ長調（♯2つ）</strong>では、書かれた<code>F</code>はすべて<code>F♯</code>、<code>C</code>はすべて<code>C♯</code>として弾きます。3つ目の音符の前の<code>♮</code>だけが、白鍵の<code>F</code>に戻します。</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>♭の調（順番：B♭ – E♭ – A♭ – D♭ – G♭ – C♭）</h5>
          <p><strong>変ホ長調（♭3つ）</strong>では、<code>B♭</code>、<code>E♭</code>、<code>A♭</code>が最初から五線全体に効きます。ナチュラル（<code>♮</code>）で取り消すまで、その線や間の音はすべて下がります。</p>
        </div>
      </div>
    </article>
  `;
},
  ko: function renderNotationReferenceHTML_KO() {
  const staffFn = typeof buildNotationKnowledgeStaffSVG === "function" ? buildNotationKnowledgeStaffSVG : null;
  const trebleAnchorSvg = staffFn ? staffFn("treble", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const bassAnchorSvg = staffFn ? staffFn("bass", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const altoAnchorSvg = staffFn ? staffFn("alto", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const ledgerSvg = staffFn ? staffFn("treble", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const ledgerBassSvg = staffFn ? staffFn("bass", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const accSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 0 },
    { step: 1, accidental: 1 },
    { step: 2, accidental: -1 },
    { step: 4, accidental: 0 },
    { step: 4, accidental: -1 }
  ], { width: 320, showLabels: true }) : "";
  const keySigSharpSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 1 },
    { step: 5, accidental: 1 },
    { step: 1, accidental: 0 }
  ], { width: 300, keySignatureId: "D", showLabels: true }) : "";
  const keySigFlatSvg = staffFn ? staffFn("treble", [
    { step: 4, accidental: -1 },
    { step: 7, accidental: -1 },
    { step: 3, accidental: 0 }
  ], { width: 300, keySignatureId: "Eb", showLabels: true }) : "";
  const octaveBassSvg = staffFn ? staffFn("bass", [-4, 3, 10], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";
  const octaveTrebleSvg = staffFn ? staffFn("treble", [-2, 5, 12], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";

  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. 다섯 줄, 오선</span>
        <span class="k-ratio-chip">줄과 칸</span>
      </div>
      <h4>음의 높이와 시간은 종이 위에 어떻게 나타날까요?</h4>
      <p>
        악보는 음악의 그래프 같은 것이에요. <strong>세로축</strong>은 음의 높이(위로 갈수록 높고, 아래로 갈수록 낮아요), <strong>가로축</strong>은 왼쪽에서 오른쪽으로 흐르는 시간을 나타내요.
      </p>
      <ul class="k-physics-list">
        <li><strong>언제나 아래에서부터 세기:</strong> 오선에는 <strong>줄 5개</strong>(맨 아래가 첫째 줄, 맨 위가 다섯째 줄)와 그 사이의 <strong>칸 4개</strong>가 있어요.</li>
        <li><strong>줄 – 칸 – 줄 번갈아:</strong> 줄에서 바로 옆 칸으로 가면 음이름이 꼭 <strong>하나</strong> 올라가거나 내려가요(<code>C → D → E → F → G → A → B</code>, 다 → 라 → 마 → 바 → 사 → 가 → 나).</li>
        <li><strong>음자리표가 있는 까닭:</strong> 줄 다섯 개만으로는 음의 높이가 정해지지 않아요. <strong>음자리표</strong>가 어떤 줄에 기준음 하나를 정해 줘서 다른 음도 모두 정해져요.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. 음이름과 옥타브</span>
        <span class="k-ratio-chip" dir="ltr">C2 • C3 • C4 • C5</span>
      </div>
      <h4>어느 C일까요? 옥타브 번호와 가운데 도</h4>
      <p>
        일곱 음이름 <code>C D E F G A B</code>는 건반 전체에서 되풀이돼요. 그래서 글자만으로는 <em>어떤</em> 건반인지는 알아도 <em>어디</em>에 있는지는 알 수 없어요. 옥타브를 붙이면 건반이 하나로 정해져요. <code>C4</code>는 그냥 C가 아니라 가운데 도예요.
      </p>
      <ul class="k-physics-list">
        <li><strong>옥타브는 언제나 C에서 시작해요:</strong> 옥타브 번호는 <code>C</code>부터 <code>B</code>까지 같고 다음 C에서 바뀌어요. 그래서 <code>B3</code>은 <code>C4</code>보다 위가 아니라 바로 <em>아래</em> 음이에요.</li>
        <li><strong>국제 표기:</strong> 가운데 도는 <code>C4</code>, 조율하는 라는 <code>A4</code> = 440 Hz예요. 한 옥타브 위는 <code>C5</code>, 한 옥타브 아래는 <code>C3</code>이에요. 피아노는 <code>A0</code>부터 <code>C8</code>까지 있어요.</li>
        <li><strong>헬름홀츠식 (독일)과 한국 음이름:</strong> 독일식은 대문자와 소문자, 그리고 부호를 써요. <code>C</code> = C2, <code>c</code> = C3, <code>c'</code> = C4, <code>c''</code> = C5, <code>c'''</code> = C6이에요. 더 낮은 음은 <code>C₁</code> = C1, <code>C₂</code> = C0이에요. 한국 음이름은 <em>다 라 마 바 사 가 나</em>이고, C4를 ‘가온다’라고 불러요.</li>
        <li><strong>왜 대문자와 소문자일까요?</strong> 옛 독일의 오르간 기보법에서 왔어요. 낮은 음은 대문자, 높은 음은 소문자로 쓰고, 옥타브가 올라갈 때마다 글자 위에 줄을 더했어요. 소문자의 요령: 부호의 수 + 3 = 옥타브 번호.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>낮은음자리표: C2, C3, C4</h5>
          <p>한 옥타브씩 떨어진 C 세 개예요. <code>C2</code>는 아래 둘째 덧줄, <code>C3</code>은 둘째 칸, <code>C4</code>는 위 첫째 덧줄에 있어요.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C2</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ C3</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>높은음자리표: C4, C5, C6</h5>
          <p>이어지는 음은 높은음자리표에 있어요. <code>C4</code>는 아래 첫째 덧줄, <code>C5</code>는 셋째 칸, <code>C6</code>은 위 둘째 덧줄에 있어요.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ C4</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ C5</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ C6</button>
          </div>
        </div>
      </div>
      <p><strong>피아노의 모든 옥타브를 한눈에:</strong></p>
      <ul class="k-physics-list">
        <li><strong>옥타브 0</strong>(<code>C₂ – B₂</code>): 피아노의 가장 낮은 건반 세 개뿐이에요. <code>A0</code>(27.5 Hz)에서 시작해요.</li>
        <li><strong>옥타브 1</strong>(<code>C₁ – B₁</code>): 아주 낮은 음. 더블베이스와 일렉트릭 베이스의 가장 낮은 <code>E1</code>(41 Hz) 등.</li>
        <li><strong>옥타브 2</strong>(<code>C – B</code>): 첼로의 C줄, 기타의 가장 낮은 <code>E2</code> 등.</li>
        <li><strong>옥타브 3</strong>(<code>c – b</code>): 남성 목소리의 중심 음역. 바이올린의 가장 낮은 음은 <code>G3</code>이에요.</li>
        <li><strong>옥타브 4</strong>(<code>c' – b'</code>): 가운데 도와 조율음 <code>A4</code> = 440 Hz.</li>
        <li><strong>옥타브 5</strong>(<code>c'' – b''</code>): 높은 여성 목소리, 플루트, 바이올린.</li>
        <li><strong>옥타브 6</strong>(<code>c''' – b'''</code>): 피콜로와 소프라노의 가장 높은 음. “밤의 여왕 아리아”는 <code>F6</code>까지 올라가요.</li>
        <li><strong>옥타브 7</strong>(<code>c'''' – b''''</code>): 이보다 위에는 피아노의 가장 높은 건반 <code>C8</code>만 있어요.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>Lauscher에서는:</strong> 음표 아래의 표시는 설정의 ‘음이름’을 따라요. ‘국제식’에서는 <code>C4</code>, <code>F♯5</code>, <code>B2</code>, ‘독일식’에서는 <code>c'</code>, <code>fis''</code>, <code>H</code>로 보여요.</div>
        <div><strong>키보드와 DAW에서는 조심하세요:</strong> 가운데 도를 <code>C4</code>가 아니라 <code>C3</code>이라고 부르는 프로그램과 악기가 있어요(에이블톤 라이브, 야마하 키보드 등). MIDI 번호라면 헷갈리지 않아요. 가운데 도는 언제나 60번이에요.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. 주요 음자리표 3가지 (와 특별한 음자리표)</span>
        <span class="k-ratio-chip">높은음 • 낮은음 • 알토</span>
      </div>
      <h4>같은 건반을 들여다보는 세 개의 창</h4>
      <p>
        빛나는 주황색 줄은 음자리표마다의 <strong>기준음</strong>을 나타내요. 그 표지 하나만 외우면 다른 줄과 칸도 금방 읽을 수 있어요.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>높은음자리표 (G)</h5>
          <p>가운데의 소용돌이가 <strong>아래에서 둘째 줄 = G4 (솔)</strong>을 감싸요. 노래(소프라노/알토), 바이올린, 플루트, 트럼펫, 기타, 피아노의 오른손에 써요.</p>
          <p><strong>외우는 방법 (아래에서 위로):</strong> 줄은 <em>E4 – G4 – B4 – D5 – F5</em>(‘미·솔·시·레·파’), 칸은 <em>F4 – A4 – C5 – E5</em>(‘파·라·도·미’).</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ 기준음 G4 듣기</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>낮은음자리표 (F)</h5>
          <p>점 두 개가 <strong>아래에서 넷째 줄 = F3 (파)</strong>을 사이에 두고 있어요. 피아노의 왼손, 첼로, 더블베이스, 일렉트릭 베이스, 트롬본, 바순, 낮은 목소리에 써요.</p>
          <p><strong>외우는 방법 (아래에서 위로):</strong> 줄은 <em>G2 – B2 – D3 – F3 – A3</em>(‘솔·시·레·파·라’), 칸은 <em>A2 – C3 – E3 – G3</em>(‘라·도·미·솔’).</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ 기준음 F3 듣기</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>알토표 (가온음자리표)</h5>
          <p>가운데의 오목한 곳이 <strong>셋째 줄 (꼭 한가운데) = 가운데 도 (C4)</strong>를 똑바로 가리켜요. 비올라가 늘 쓰는 음자리표이고, 옛 성악 악보에도 나와요.</p>
          <p><strong>대칭의 요령:</strong> <code>C4</code>가 꼭 한가운데 있어서 위로는 <em>E4</em>(넷째 줄)와 <em>G4</em>(다섯째 줄), 아래로는 <em>A3</em>(둘째 줄)과 <em>F3</em>(첫째 줄)으로 읽을 수 있어요.</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ 기준음 C4 듣기</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>같은 가운데 도 (C4)가 세 음자리표를 이어 줘요:</strong> <strong>높은음자리표</strong>에서 C4는 <em>아래</em> 첫째 덧줄, <strong>알토표</strong>에서는 <em>꼭 한가운데(셋째 줄)</em>, <strong>낮은음자리표</strong>에서는 <em>위</em> 첫째 덧줄에 있어요!</div>
        <div><strong>특별한 음자리표:</strong> <strong>테너표</strong>는 똑같은 가온음자리표를 넷째 줄에 놓은 것이고, 첼로, 바순, 트롬본의 높은 음역에 써요. 위나 아래에 작은 8이 붙은 높은음자리표는 피콜로나 기타의 음을 한 옥타브 옮겨 적어서 덧줄이 늘지 않아요.</div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. 덧줄 3개까지 읽기</span>
        <span class="k-ratio-chip">덧줄 ±3개</span>
      </div>
      <h4>천천히 세지 않고 오선 밖을 읽기</h4>
      <p>
        음표가 다섯째 줄보다 위나 첫째 줄보다 아래로 나가면, <strong>덧줄</strong>이라는 짧은 선이 그 음표가 있는 곳만 오선을 늘려 줘요. 이 연습에서는 <strong>위아래로 각각 3개까지</strong>의 덧줄을 다뤄요. 오케스트라, 밴드, 피아노 악보에 필요한 범위예요.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>높은음자리표: 덧줄 ±3개</h5>
          <p>왼쪽: 아래 셋째, 둘째, 첫째 덧줄(<code>F3 – A3 – C4</code>), 가운데: 셋째 줄 <code>B4</code>, 오른쪽: 위 첫째, 둘째, 셋째 덧줄(<code>A5 – C6 – E6</code>).</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>낮은음자리표: 낮은 음역과 높은 프레이즈</h5>
          <p>오선 아래: 덧줄 3개로 <code>E2 – C2</code>에서 낮은 <code>A1</code>까지. 오선 위: 가운데 도(<code>C4</code>)를 넘어 <code>E4</code>와 <code>G4</code>까지.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>오선 밖의 표지 두 개 외우기:</strong> 매번 줄을 세지 말고 첫째와 둘째 덧줄을 외우세요(높은음자리표의 아래는 <code>C4</code>와 <code>A3</code>, 위는 <code>A5</code>와 <code>C6</code>). 거기서 바로 위나 아래의 음을 읽어요.</li>
        <li><strong>줄에서 줄로, 칸에서 칸으로 뛰기:</strong> 덧줄 하나에서 다음 덧줄로 가면 언제나 <strong>3도</strong>예요(3화음을 쌓는 것과 똑같아요!).</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. 임시표와 음이름 표기</span>
        <span class="k-ratio-chip">♯ • ♭ • B와 H</span>
      </div>
      <h4>검은건반, 딴이름한소리, 국제식과 독일식 표기</h4>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${accSvg}
          <div class="k-btn-row" style="margin-top:0.25rem;">
            <button type="button" class="btn-tool" data-play-solo-note="F4">▶ F4</button>
            <button type="button" class="btn-tool" data-play-solo-note="F#4">▶ F♯4 / G♭4</button>
            <button type="button" class="btn-tool" data-play-solo-note="Bb4">▶ B♭4</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          <ul class="k-physics-list">
            <li><strong>올림표 (<code>♯</code>, 샤프):</strong> 음을 <strong>반음 하나</strong> 올려요(건반 하나 오른쪽). <code>F</code>가 <code>F♯</code>이 돼요.</li>
            <li><strong>내림표 (<code>♭</code>, 플랫):</strong> 음을 <strong>반음 하나</strong> 내려요(건반 하나 왼쪽). <code>G</code>가 <code>G♭</code>이 돼요.</li>
            <li><strong>딴이름한소리:</strong> 피아노에서 <code>F♯</code>과 <code>G♭</code>은 똑같은 건반이에요. 악보에 어떻게 적는지를 보면 화성이 어디로 가는지 알 수 있어요.</li>
            <li><strong>독일식과 국제식:</strong> 독일식에서는 B를 <strong>H</strong>, B♭을 <strong>B</strong>라고 써요! 한국에서는 국제식을 주로 써요. <em>설정</em>에서 언제든지 바꿀 수 있어요.</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. 조표와 초견</span>
        <span class="k-ratio-chip">전체의 ♯/♭ + ♮</span>
      </div>
      <h4>기호가 오선 전체에 적용될 때</h4>
      <p>
        마디마다 <code>♯</code>이나 <code>♭</code>을 적는 대신, 조표를 <strong>음자리표 바로 오른쪽</strong>에 적어요. 이름이 같은 모든 음에 <strong>어느 옥타브에서나</strong> 저절로 적용돼요. 제자리표(<code>♮</code>)만이 이것을 취소할 수 있어요.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>♯이 있는 조 (순서: F♯ – C♯ – G♯ – D♯ – A♯ – E♯)</h5>
          <p><strong>라장조 (♯ 2개)</strong>에서는 적힌 <code>F</code>는 모두 <code>F♯</code>, <code>C</code>는 모두 <code>C♯</code>으로 연주해요. 셋째 음표 앞의 <code>♮</code>만이 흰건반 <code>F</code>로 되돌려요.</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>♭이 있는 조 (순서: B♭ – E♭ – A♭ – D♭ – G♭ – C♭)</h5>
          <p><strong>내림마장조 (♭ 3개)</strong>에서는 <code>B♭</code>, <code>E♭</code>, <code>A♭</code>이 처음부터 오선 전체에 적용돼요. 제자리표(<code>♮</code>)로 취소할 때까지 그 줄이나 칸의 음은 모두 내려가요.</p>
        </div>
      </div>
    </article>
  `;
},
  hu: function renderNotationReferenceHTML_HU() {

  const staffFn = typeof buildNotationKnowledgeStaffSVG === "function" ? buildNotationKnowledgeStaffSVG : null;
  const trebleAnchorSvg = staffFn ? staffFn("treble", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const bassAnchorSvg = staffFn ? staffFn("bass", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const altoAnchorSvg = staffFn ? staffFn("alto", [0, 2, 4, 6, 8], { width: 290, highlightAnchorLine: true, showLabels: true }) : "";
  const ledgerSvg = staffFn ? staffFn("treble", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const ledgerBassSvg = staffFn ? staffFn("bass", [-6, -4, -2, 4, 10, 12, 14], { width: 340, showLabels: true }) : "";
  const accSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 0 },
    { step: 1, accidental: 1 },
    { step: 2, accidental: -1 },
    { step: 4, accidental: 0 },
    { step: 4, accidental: -1 }
  ], { width: 320, showLabels: true }) : "";
  const keySigSharpSvg = staffFn ? staffFn("treble", [
    { step: 1, accidental: 1 },
    { step: 5, accidental: 1 },
    { step: 1, accidental: 0 }
  ], { width: 300, keySignatureId: "D", showLabels: true }) : "";
  const keySigFlatSvg = staffFn ? staffFn("treble", [
    { step: 4, accidental: -1 },
    { step: 7, accidental: -1 },
    { step: 3, accidental: 0 }
  ], { width: 300, keySignatureId: "Eb", showLabels: true }) : "";
  const octaveBassSvg = staffFn ? staffFn("bass", [-4, 3, 10], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";
  const octaveTrebleSvg = staffFn ? staffFn("treble", [-2, 5, 12], { width: 260, noteSpacing: 56, showLabels: true, labelDual: true }) : "";

  return `
    <!-- 1. Aufbau des 5-Linien-Systems -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">1. Az ötvonalas rendszer</span>
        <span class="k-ratio-chip">Vonalak és vonalközök</span>
      </div>
      <h4>Hogyan válik láthatóvá a zene papíron</h4>
      <p>
        A kottaírás úgy működik, mint egy koordináta-rendszer: a <strong>függőleges tengely</strong> a hangmagasságot adja meg (feljebb = magasabb hang, lejjebb = mélyebb hang), a <strong>vízszintes tengelyt</strong> pedig szövegként, balról jobbra, időben haladva olvasod.
      </p>
      <ul class="k-physics-list">
        <li><strong>Mindig alulról felfelé számolj:</strong> a szokásos vonalrendszer <strong>5 vonalból</strong> (1 = legalsó, 5 = legfelső) és a köztük lévő <strong>4 vonalközből</strong> áll.</li>
        <li><strong>Felváltva vonal – vonalköz – vonal:</strong> minden lépés egy vonalközből a következő vonalra (vagy fordítva) pontosan <strong>egy törzshanggal</strong> visz tovább (<code>C → D → E → F → G → A → H</code>, nemzetközileg B).</li>
        <li><strong>Miért kell kulcs:</strong> kulcs nélkül a vonalak és a vonalközök névtelenek – a kulcs rögzít <em>egy biztos viszonyítási pontot</em> egy meghatározott vonalon.</li>
      </ul>
    </article>

    <!-- 2. Notennamen & Oktaven -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">2. Hangnevek és oktávok</span>
        <span class="k-ratio-chip" dir="ltr">C • c • c' • c''</span>
      </div>
      <h4>Melyik C-ről van szó? Nagy, kis és „vonalas” oktávok</h4>
      <p>
        A hét törzshang, a <code>C D E F G A H</code>, az egész klaviatúrán ismétlődik. A „C” <strong>hangnév</strong> ezért csak annyit mond, <em>melyik</em> billentyűről van szó a mintán belül – azt nem, hogy <em>hol</em> van. Pontosan egy billentyűt csak az <strong>oktávot is megadó hangnév</strong> jelöl ki: a <code>c'</code> nem akármelyik C, hanem a klaviatúra középső C-je.
      </p>
      <ul class="k-physics-list">
        <li><strong>Az oktáv mindig C-nél kezdődik:</strong> minden oktávtartomány <code>C-től</code> <code>H-ig</code> tart. Az írásmód csak a következő C-nél vált – a <code>h</code> ezért közvetlenül a <code>c'</code> <em>alatt</em> van, nem fölötte.</li>
        <li><strong>Nagybetű = mély, kisbetű = magasabb:</strong> a <strong>nagy oktávot</strong> azért hívjuk így, mert hangjait nagybetűvel írjuk (<code>C D E … H</code>). A fölötte lévő oktávot kisbetűvel írjuk (<code>c d e … h</code>) – ez a <strong>kis oktáv</strong>.</li>
        <li><strong>A „vonalas” azt jelenti: számold a vonásokat.</strong> A középső C-től minden magasabb oktáv eggyel több vonást kap: <code>c'</code> = <em>egyvonalas c</em>, <code>c''</code> = <em>kétvonalas c</em>, <code>c'''</code> = <em>háromvonalas c</em>. Vonások helyett felső indexbe írt számokat is láthatsz (<code>c¹</code>, <code>c²</code>, <code>c³</code>). A nevek a régi német orgonatabulatúrából származnak, ahol valóban vonásokat húztak a betűk fölé.</li>
        <li><strong>A nagy oktáv alatt:</strong> lefelé a <strong>kontraoktáv</strong> (<code>C₁</code>, így is írják: <code>,C</code>) és a <strong>szubkontraoktáv</strong> (<code>C₂</code>) következik. Itt vannak a zongora, a nagybőgő és az orgona legmélyebb hangjai.</li>
        <li><strong>Így mondjuk ki:</strong> <code>g'</code> = „egyvonalas g”, <code>fisz''</code> = „kétvonalas fisz”, <code>a</code> = „kis a”, <code>H</code> = „nagy H”, <code>E₁</code> = „kontra E”.</li>
      </ul>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${octaveBassSvg}
          <h5>Basszuskulcs: nagy C, kis c, c'</h5>
          <p>Három C oktávtávolságra: <code>C</code> az alsó 2. pótvonalon, <code>c</code> a 2. vonalközben és <code>c'</code> a felső 1. pótvonalon.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C2">▶ C</button>
            <button type="button" class="btn-tool" data-play-solo-note="C3">▶ c</button>
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ c'</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          ${octaveTrebleSvg}
          <h5>Violinkulcs: c', c'', c'''</h5>
          <p>Violinkulcsban folytatódik: <code>c'</code> az alsó 1. pótvonalon, <code>c''</code> a 3. vonalközben és <code>c'''</code> a felső 2. pótvonalon.</p>
          <div class="k-btn-row">
            <button type="button" class="btn-tool" data-play-solo-note="C4">▶ c'</button>
            <button type="button" class="btn-tool" data-play-solo-note="C5">▶ c''</button>
            <button type="button" class="btn-tool" data-play-solo-note="C6">▶ c'''</button>
          </div>
        </div>
      </div>
      <p><strong>A klaviatúra összes oktávja áttekintésben:</strong></p>
      <ul class="k-physics-list">
        <li><strong>Szubkontraoktáv</strong> <code>C₂ – H₂</code> (nemzetközileg <code>C0 – B0</code>): csak a zongora három legmélyebb billentyűje, <code>A₂-től</code> (27,5 Hz).</li>
        <li><strong>Kontraoktáv</strong> <code>C₁ – H₁</code> (<code>C1 – B1</code>): a legmélyebb basszushangok, pl. a nagybőgő és a basszusgitár <code>E₁</code> hangja (41 Hz).</li>
        <li><strong>Nagy oktáv</strong> <code>C – H</code> (<code>C2 – B2</code>): pl. a cselló mély C-húrja és a gitár mély <code>E</code> hangja.</li>
        <li><strong>Kis oktáv</strong> <code>c – h</code> (<code>C3 – B3</code>): a férfihangok fő tartománya; a hegedű legmélyebb hangja a <code>g</code>.</li>
        <li><strong>Egyvonalas oktáv</strong> <code>c' – h'</code> (<code>C4 – B4</code>): a középső C és a kamarahang, <code>a'</code> = 440 Hz.</li>
        <li><strong>Kétvonalas oktáv</strong> <code>c'' – h''</code> (<code>C5 – B5</code>): magas női hangok, fuvola és hegedű.</li>
        <li><strong>Háromvonalas oktáv</strong> <code>c''' – h'''</code> (<code>C6 – B6</code>): piccolo és a szoprán csúcshangjai – az Éj királynője <code>f'''-ig</code> énekel.</li>
        <li><strong>Négyvonalas oktáv</strong> <code>c'''' – h''''</code> (<code>C7 – B7</code>), fölötte már csak a <code>c'''''</code> (<code>C8</code>), a zongora legmagasabb billentyűje.</li>
      </ul>
      <div class="k-meta-box">
        <div><strong>Két írásmód, ugyanaz a hang:</strong> Magyarországon – a német nyelvterülethez hasonlóan – a vonásokkal kiegészített nagy- és kisbetűk a szokásosak (Helmholtz-féle írásmód). Nemzetközileg számokkal jelölik az oktávokat, amelyek szintén C-nél váltanak: <code>C = C2</code>, <code>c = C3</code>, <code>c' = C4</code>, <code>c'' = C5</code>. Ökölszabály kisbetűknél: vonások száma + 3 = az oktáv száma.</div>
        <div><strong>Ebben az alkalmazásban:</strong> a hangjegyek alatti feliratok az alkalmazásbeállítások „Hangnevek írásmódja” beállítását követik: magyar írásmódnál <code>c'</code>, <code>fisz''</code>, <code>H</code>, nemzetközinél <code>C4</code>, <code>F♯5</code>, <code>B2</code>.</div>
        <div><strong>Vigyázz a billentyűs hangszereknél és a DAW-oknál:</strong> egyes programok és hangszerek (pl. Ableton Live vagy a Yamaha billentyűsei) a középső C-t nem <code>C4-nek</code>, hanem <code>C3-nak</code> nevezik. A MIDI-szám egyértelmű: a középső C mindig a 60-as hang.</div>
      </div>
    </article>

    <!-- 3. Die 3 wichtigsten Notenschlüssel (+ Spezialfälle) -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">3. A kulcsok áttekintése</span>
        <span class="k-ratio-chip">Violin • Basszus • Alt</span>
      </div>
      <h4>Három nézőpont ugyanarra a klaviatúrára</h4>
      <p>
        A narancssárgával jelölt vonal mindig a kulcs <strong>viszonyító hangját, a támaszhangot</strong> mutatja. Ebből az egyetlen ismert hangból minden másik vonal másodpercek alatt levezethető.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${trebleAnchorSvg}
          <h5>Violinkulcs (G-kulcs)</h5>
          <p>A spirál az <strong>alulról 2. vonalat = g' (G4)</strong> öleli körül. Szokásos a dallamhangszereknél (hegedű, fuvola, trombita), az énekben (szoprán/alt) és a zongorista jobb kezénél.</p>
          <p><strong>Emlékeztető a vonalakhoz (alulról felfelé):</strong> <em>e' – g' – h' – d'' – f''</em> („Egy Gólya Hajnalban Dalolva Fürdik.”); vonalközök: <em>f' – a' – c'' – e''</em> („Fáradt A Cica Este.”).</p>
          <button type="button" class="btn-tool" data-play-solo-note="G4">▶ Támaszhang: g' (G4)</button>
        </div>
        <div class="notation-knowledge-card">
          ${bassAnchorSvg}
          <h5>Basszuskulcs (F-kulcs)</h5>
          <p>A két pont az <strong>alulról 4. vonalat = kis f (F3)</strong> fogja közre. Szokásos a zongorista bal kezénél, csellónál, nagybőgőnél, basszusgitárnál, harsonánál, fagottnál és mély férfihangoknál.</p>
          <p><strong>Emlékeztető a vonalakhoz (alulról felfelé):</strong> <em>G – H – d – f – a</em> („Gazdag Húsleves Délben Friss Asztalon.”); vonalközök: <em>A – c – e – g</em> („Apró Cinke Este Gubbaszt.”).</p>
          <button type="button" class="btn-tool" data-play-solo-note="F3">▶ Támaszhang: f (F3)</button>
        </div>
        <div class="notation-knowledge-card">
          ${altoAnchorSvg}
          <h5>Altkulcs (C-kulcs)</h5>
          <p>A jel közepe pontosan a <strong>3. (középső) vonalra = egyvonalas c' (C4 / középső C)</strong> mutat. A brácsa fő kulcsa, régen a kórusletéteké is.</p>
          <p><strong>Szimmetriafogás:</strong> mivel a középső <code>C4</code> pontosan a közepén ül, a <em>c'</em> a 3., az <em>e'</em> a 4., a <em>g'</em> az 5. vonalon van, lefelé pedig az <em>a</em> a 2., az <em>f</em> az 1. vonalon.</p>
          <button type="button" class="btn-tool" data-play-solo-note="C4">▶ Támaszhang: c' (C4)</button>
        </div>
      </div>

      <div class="k-meta-box">
        <div><strong>Ugyanaz a középső C (C4) köti össze mind a három rendszert:</strong> <strong>violinkulcsban</strong> a c' az <em>alsó</em> 1. pótvonalon, <strong>altkulcsban</strong> pontosan <em>középen (3. vonal)</em>, <strong>basszuskulcsban</strong> pedig a <em>felső</em> 1. pótvonalon van!</div>
        <div><strong>További különleges kulcsok (kitekintés):</strong> a <strong>tenorkulcs</strong> ugyanazt a C-kulcsot egy vonallal feljebb, a 4. vonalra teszi (gyakori a magas cselló-, fagott- vagy harsonarészeknél). Az oktáváló kulcsok (violinkulcs alatta vagy fölötte kis 8-assal) kényelmesen egy egész oktávval tolják el a gitárt vagy a piccolót, pótvonal-káosz nélkül.</div>
      </div>
    </article>

    <!-- 4. Bis zu 3 Hilfslinien oben & unten -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">4. Pótvonalak biztos olvasása</span>
        <span class="k-ratio-chip">±3 pótvonalig</span>
      </div>
      <h4>Ki az ötvonalas ketrecből – számolás nélkül</h4>
      <p>
        Ha egy hang magasabb az 5. vonalnál vagy mélyebb az 1. vonalnál, a rendszert csak ennél a hangnál rövid <strong>pótvonalakkal</strong> hosszabbítjuk meg. Ebben az alkalmazásban <strong>mindkét irányban 3 pótvonalig</strong> gyakorolsz – pontosan abban a tartományban, amely az együttes-, zenekari és zongorairodalomban naponta előfordul.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${ledgerSvg}
          <h5>Violinkulcs: 3 pótvonal alulról felfelé</h5>
          <p>Az ábra bal oldalán az alsó 3., 2. és 1. pótvonal (<code>f – a – c'</code>), középen a célvonal, <code>h'</code>, jobb oldalán a felső 1., 2. és 3. pótvonal (<code>a'' – c''' – e'''</code>) látható.</p>
        </div>
        <div class="notation-knowledge-card">
          ${ledgerBassSvg}
          <h5>Basszuskulcs: mély regiszterek és magas fekvések</h5>
          <p>Lefelé 3 pótvonal az <code>E – C</code> hangokon át a kontra A-ig (<code>A₁</code> = <code>A1</code>) ér, felfelé a középső <code>c'</code> után az <code>e'</code> és a <code>g'</code> következik a dallamos cselló- vagy balkézjátékhoz.</p>
        </div>
      </div>
      <ul class="k-physics-list">
        <li><strong>Tájékozódási pont számolgatás helyett:</strong> irányonként jegyezz meg két biztos „bóját” – violinkulcsban például alul a <code>c'</code> (1. pótvonal) és az <code>a</code> (2. pótvonal), felül az <code>a''</code> (1. pótvonal) és a <code>c'''</code> (2. pótvonal). A közvetlenül fölöttük vagy alattuk lévő hangot szomszédos lépésként olvasod.</li>
        <li><strong>Vonal- és vonalközminták felismerése:</strong> <em>vonaltól vonalig</em> vagy <em>vonalköztől vonalközig</em> mindig terc van (mint a hármashangzatban!), vonaltól vonalközig szekund. Ez legalább a felét megspórolja a számolásnak.</li>
      </ul>
    </article>

    <!-- 5. Vorzeichen & Schreibweisen -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">5. Módosítójelek és írásmód</span>
        <span class="k-ratio-chip">♯ • ♭ • H és B</span>
      </div>
      <h4>Fekete billentyűk, enharmónia és a H/B csapdája</h4>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${accSvg}
          <div class="k-btn-row" style="margin-top:0.25rem;">
            <button type="button" class="btn-tool" data-play-solo-note="F4">▶ F4</button>
            <button type="button" class="btn-tool" data-play-solo-note="F#4">▶ F♯4 / Fisz</button>
            <button type="button" class="btn-tool" data-play-solo-note="Bb4">▶ B♭4 / B</button>
          </div>
        </div>
        <div class="notation-knowledge-card">
          <ul class="k-physics-list">
            <li><strong>Kereszt (<code>♯</code>):</strong> pontosan <strong>1 félhanggal</strong> felemeli a törzshangot (egy billentyűvel jobbra). Az <code>F</code> hangból <code>Fisz</code> / <code>F♯</code> lesz.</li>
            <li><strong>Bé (<code>♭</code>):</strong> pontosan <strong>1 félhanggal</strong> leszállítja a törzshangot (egy billentyűvel balra). A <code>G</code> hangból <code>Gesz</code> / <code>G♭</code> lesz.</li>
            <li><strong>Enharmonikus azonosság:</strong> a klaviatúrán például a <code>Fisz (F♯)</code> és a <code>Gesz (G♭)</code> pontosan ugyanaz a fekete billentyű – a kottában azonban a hangnemtől függően más-más fokot látsz!</li>
            <li><strong>Vigyázz, magyar és nemzetközi:</strong> magyarul a C alatti fehér billentyű neve <strong>H</strong>, a leszállított fekete billentyűé <strong>B</strong>. Nemzetközileg (pl. angolul) a fehér billentyű neve <strong>B</strong>, a feketéé <strong>B♭</strong> – franciául, olaszul vagy spanyolul viszont <strong>si</strong> és <strong>si♭</strong>. Az <em>alkalmazásbeállításokban</em> bármikor átválthatsz.</li>
          </ul>
        </div>
      </div>
    </article>

    <!-- 6. Generalvorzeichen & Tonarten vom Blatt -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">6. Hangnemek és előjegyzés</span>
        <span class="k-ratio-chip">Lapról olvasás ♮ jellel</span>
      </div>
      <h4>Ha a módosítójelek az egész darabra érvényesek</h4>
      <p>
        Ahelyett, hogy minden egyes hang elé <code>♯</code> vagy <code>♭</code> kerülne, a hangnem állandó módosítójelei közvetlenül <strong>a sor elején, a kulcs mellett</strong> állnak. Ezt a hangot <strong>minden oktávban</strong> módosítják, amíg egy feloldójel (<code>♮</code>) közbe nem lép.
      </p>
      <div class="notation-knowledge-grid">
        <div class="notation-knowledge-card">
          ${keySigSharpSvg}
          <h5>Keresztes hangnemek (sorrend: Fisz – Cisz – Gisz – Disz – Aisz – Eisz)</h5>
          <p><strong>D-dúrban (2♯)</strong> minden <code>F</code> hangból <code>Fisz</code>, minden <code>C</code> hangból <code>Cisz</code> lesz – csak az utolsó hang előtti <code>♮</code> teszi újra fehérré az <code>F-et</code>!</p>
        </div>
        <div class="notation-knowledge-card">
          ${keySigFlatSvg}
          <h5>Bés hangnemek (sorrend: B – Esz – Asz – Desz – Gesz – Cesz)</h5>
          <p><strong>Esz-dúrban (3♭)</strong> a <code>B</code>, az <code>Esz</code> és az <code>Asz</code> a sor elején áll, és magától átalakítja az összes megfelelő hangot – amíg egy <code>♮</code> fel nem oldja (mint az utolsó hang előtt: asz helyett a).</p>
        </div>
      </div>
    </article>
  `;
}
});
