// Lauscher • Wissen – references/arranging
"use strict";

registerRenderers("arranging", {
  de: function() {

  return `
    <!-- 1. Was ist Arrangieren? -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Was ist Arrangieren?</span>
        <span class="k-ratio-chip">Skizze → Gesamtwerk</span>
      </div>
      <h4>Die Kunst, aus einer Idee ein klangvolles Erlebnis zu bauen</h4>
      <p>
        Wenn die <strong>Komposition</strong> der Grundriss eines Songs ist (also Melodie, Grundakkorde und Text auf einem einfachen Blatt), dann ist das <strong>Arrangement</strong> die gesamte Architektur, Raumgestaltung, Beleuchtung und Farbgebung: <em>Wer spielt wann was, in welcher Oktave, mit welcher Rhythmik, Dynamik und Klangfarbe?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Besetzung &amp; Instrumentation</strong>
          Welche Instrumente oder Stimmen übernehmen Melodie, Bass, Harmonie-Polster und Rhythmus – und wie kombinieren sich ihre Klangfarben (Timbres)?
        </div>
        <div class="physics-fact-item">
          <strong>Form &amp; Spannungsbogen</strong>
          Wie wächst ein Stück vom intimen Intro über Strophe und Pre-Chorus bis zum großen Refrain, zur Bridge und zum Schluss?
        </div>
        <div class="physics-fact-item">
          <strong>Register &amp; Voicing</strong>
          Wie verteilt man Töne vom tiefen Bass bis in die glitzernden Höhen über das Frequenzspektrum, damit jedes Instrument Luft zum Atmen hat?
        </div>
        <div class="physics-fact-item">
          <strong>Dialog, Textur &amp; Pausen</strong>
          Wann spielen alle gemeinsam (<em>Tutti</em>), wann antwortet ein einzelnes Instrument in den Gesangspausen, und wann erzeugt Stille Gänsehaut?
        </div>
      </div>
    </article>

    <!-- 2. Wozu dient ein Arrangement – und wofür benutzt man es? -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Zweck &amp; Einsatzgebiete</span>
        <span class="k-ratio-chip">Warum man arrangiert</span>
      </div>
      <h4>Wozu dient ein Arrangement – und wofür benutzt man es in der Musik?</h4>
      <p>
        Ein und dasselbe Lied mit exakt denselben vier Akkorden kann als <strong>zerbrechliche Klavier-Ballade</strong>, als <strong>treibender Funk-Track</strong>, als <strong>vierstimmiger A-cappella-Chorsatz</strong> oder als <strong>episches Filmmusik-Orchester</strong> erklingen. Erst das Arrangement entscheidet über Stil, Emotion und Wirkung:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Fokus lenken &amp; Platz für die Hauptbotschaft schaffen:</strong> Das menschliche Gehör kann maximal <strong>2 bis 3 gleichzeitige musikalische Ebenen</strong> bewusst verfolgen. Ein gutes Arrangement räumt der Hauptmelodie (oder dem Gesang) den Platz in der Mitte frei, statt sie unter zehn konkurrierenden Spuren zu begraben.
        </li>
        <li>
          <strong>2. Emotionen &amp; Genre-Charakter übersetzen:</strong> Warme Streicher-Flächen schaffen Weite und Sehnsucht, kurze Bläser-Einwürfe (<em>Brass Stabs</em>) sorgen für Punch, gezupfte Akustikgitarre für intime Nähe.
        </li>
        <li>
          <strong>3. Hör-Ermüdung verhindern (Das „Zwiebel-Prinzip“):</strong> Würden alle Instrumente von Sekunde 1 bis zum Ende durchgehend spielen, wäre das Ohr nach 30 Sekunden satt. Arrangieren heißt: Schichten gezielt auf- und wieder abbauen, damit Strophe 2 oder der letzte Refrain noch überraschen können.
        </li>
        <li>
          <strong>4. Musik auf konkrete Besetzungen maßschneidern:</strong> Ob Schulband, Streichquartett, Chor (SATB), Big Band, Orchester oder Solo-Gitarre – beim Arrangieren überträgt man einen Song genau auf die vorhandenen Instrumente, ihre Tonumfänge und die Stärken der Mitspielenden.
        </li>
        <li>
          <strong>5. Übergänge &amp; musikalischen „Klebstoff“ gestalten:</strong> Auftakte, Drum-Fills, Bass-Aufgänge, Steigerungen (<em>Crescendo / Swells</em>) oder plötzliche Stopps (<em>Breaks</em>) verbinden Strophe und Refrain so organisch, dass jeder Wechsel zwingend wirkt.
        </li>
      </ul>
    </article>

    <!-- 3. Die 4 musikalischen Rollen (Schichten-Modell) -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Das 4-Schichten-Modell</span>
        <span class="k-ratio-chip">Rollenverteilung</span>
      </div>
      <h4>Die 4 Bausteine jedes durchsichtigen Arrangements</h4>
      <p>
        Egal ob Pop-Produktion, Jazz-Combo oder Sinfonieorchester – fast jedes gelungene Arrangement verteilt seine Instrumente auf <strong>vier klar getrennte Aufgabenbereiche</strong>:
      </p>
      <ul class="k-physics-list">
        <li><strong>1. Lead / Fokus (Vordergrund):</strong> Gesang oder Soloinstrument. Trägt die Melodie und die emotionale Führung. Alles andere dient dieser Linie.</li>
        <li><strong>2. Fundament (Bass &amp; Groove):</strong> Bass (E-Bass, Kontrabass, Tuba, linke Klavierhand) und Schlagzeug/Percussion verschmelzen zum rhythmischen und harmonischen Boden. Der Bass bestimmt dabei über den tiefsten Ton, wie wir den gesamten Akkord darüber wahrnehmen!</li>
        <li><strong>3. Harmonie-Polster (Pad &amp; Comping):</strong> Gehaltene Streicher, Chöre, Orgel/Synth-Pads oder rhythmisches Gitarren-/Klavier-Comping füllen die harmonische Wärme in der Mittellage.</li>
        <li><strong>4. Gegenmelodie, Schmuck &amp; „Ear Candy“ (Fills &amp; Counterpoint):</strong> Kleine Melodie-Antworten, hohe Glanzpunkte oder Einwürfe – fast immer genau dort platziert, wo die Hauptmelodie gerade Luft holt.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Nackte Skizze (nur Melodie &amp; Grundton)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. Ausarrangiert (Groove + Bass + Polster + Fill)</button>
      </div>
    </article>

    <!-- 4. Register, Voicing & Frequenz-Architektur -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Register &amp; Voicings</span>
        <span class="k-ratio-chip">Klarheit statt Matsch</span>
      </div>
      <h4>Warum manche Arrangements glasklar klingen – und andere „matschig“</h4>
      <p>
        Der häufigste Anfängerfehler beim Arrangieren: Klavier, Gitarre und Streicher spielen alle gleichzeitig volle Akkorde in exakt derselben mittleren Oktave (<code>C3–C4</code>). Die Obertöne überlagern sich und verdecken die Stimme.
      </p>
      <ul class="k-physics-list">
        <li><strong>Die Oberton-Regel (Unten weit, oben eng):</strong> Im tiefen Register unterhalb von <code>C3</code> fallen eng benachbarte Töne für unser Ohr in dieselbe Frequenzgruppe (kritische Bandbreite). Enge Terzen oder Sekunden im Bass klingen sofort trüb und dröhnend (<em>Low-Interval-Limit</em>). Deshalb gehören in den Keller nur <strong>Grundtöne, Oktaven und Quinten</strong> – während Terzen, Septimen und Optionstöne (<code>9, 11, 13</code>) in der Mittellage und Höhe strahlen!</li>
        <li><strong>Enge Lage (Close Voicing) vs. Weite Lage (Open / Drop-2 Voicing):</strong> Setzt man bei einem engen Vierklang den zweithöchsten Ton eine Oktave tiefer (<em>Drop-2</em>), öffnet sich der Akkord sofort breit, warm und durchsichtig für Bläser-, Streicher- oder Chorsätze.</li>
        <li><strong>Rhythmische Arbeitsteilung:</strong> Spielen zwei Instrumente im ähnlichen Register, sollten sie sich rhythmisch ergänzen – z. B. hält das Streicher-Pad ruhige ganze Noten, während die Akustikgitarre kurze Sechzehntel-Akzente setzt.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Matschig: Enge Terzen tief im Bass</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Glasklar: Offenes Studio-Voicing (unten weit, oben farbig)</button>
      </div>
    </article>

    <!-- 5. Dramaturgie, Dialog & Kontrapunkt -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Spannung &amp; Dialog</span>
        <span class="k-ratio-chip">Call &amp; Response • Drop</span>
      </div>
      <h4>Wie man einen Song über 3–4 Minuten lebendig hält</h4>
      <ul class="article-steps-list">
        <li>
          <strong>Call &amp; Response (Frage &amp; Antwort):</strong> Wenn der Gesang am Ende einer Zeile zwei Schläge Pause hat, antwortet genau in dieser Lücke ein kleines Bläser-, Gitarren- oder Klavier-Motiv. Statt gegeneinander anzuspielen, führen die Instrumente ein Gespräch.
        </li>
        <li>
          <strong>Gegenläufige Stimmführung (Kontrapunkt / Countermelody):</strong> Eine gute Nebenstimme läuft nicht stur parallel zur Hauptmelodie, sondern bewegt sich <em>entgegengesetzt</em> (steigt die Melodie, sinkt die Gegenstimme) oder hält ruhige Töne, während die Melodie springt.
        </li>
        <li>
          <strong>Kraft durch Weglassen (Das „Drop“-Prinzip):</strong> Der wirkungsvollste Moment eines Arrangements entsteht oft nicht durch <em>mehr</em> Instrumente, sondern durch plötzliches <strong>Ausdünnen</strong> – etwa wenn zu Beginn von Strophe 2 oder vor dem letzten Refrain plötzlich nur noch Bass und Gesang übrig bleiben, bevor die Band wieder voll einsteigt.
        </li>
        <li>
          <strong>Register-Öffnung im Refrain:</strong> Wenn im Refrain der Bass eine Oktave tiefer geht und gleichzeitig eine hohe Oktav-Stimme oder helle Becken hinzukommen, weitet sich das Klangbild wie ein Panorama.
        </li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Call &amp; Response (Melodie ruft, Begleitung antwortet)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Gegenläufiger Kontrapunkt (Stimmen öffnen sich)</button>
      </div>
    </article>

    <!-- 6. Reharmonisation & 5-Punkte-Praxischeck -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Reharmonisation &amp; Praxis-Check</span>
        <span class="k-ratio-chip">Neues Licht auf gleiche Töne</span>
      </div>
      <h4>Dieselbe Melodie in völlig neuem harmonischem Kleid</h4>
      <p>
        Eines der mächtigsten Werkzeuge beim Arrangieren ist die <strong>Reharmonisation</strong>: Die Melodie bleibt Ton für Ton identisch, aber man tauscht die Akkorde darunter aus – z. B. ersetzt man ein schlichtes <code>C-Dur (I)</code> durch ein warmes <code>Fmaj7 (IVmaj7)</code>, ein wehmütiges <code>f-Moll6 (iv6)</code> oder <code>a-Moll9 (vi9)</code>. Sofort erzählt dieselbe Melodie eine andere emotionale Geschichte.
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Melodie (E–D–C) über schlichtem Dur (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ Exakt gleiche Melodie cineastisch reharmonisiert</button>
      </div>
      <div class="k-meta-box">
        <div><strong>Die 5-Fragen-Checkliste für jedes eigene Arrangement:</strong></div>
        <div>1. <strong>Wer hat gerade das Wort?</strong> Zu jedem Zeitpunkt sollte maximal <em>ein</em> Element im vollen Rampenlicht stehen.</div>
        <div>2. <strong>Wo sind die Atemlöcher?</strong> Platziere Fills und Gegenmelodien gezielt in die Pausen der Hauptmelodie.</div>
        <div>3. <strong>Ist der Tieftonbereich sauber?</strong> Unter <code>C3</code> keine engen Terzen schichten – dort regieren Grundton, Quinte und Oktave.</div>
        <div>4. <strong>Hört man den Unterschied zwischen Strophe und Refrain sofort?</strong> Nutze Kontraste in Registerhöhe, Rhythmik und Instrumentenanzahl.</div>
        <div>5. <strong>Der Stummschalt-Test (Mute-Test):</strong> Schalte eine Spur probeweise stumm. Fehlt dem Song nichts, war sie nur Füllmaterial – gib ihr eine klare Aufgabe oder lass sie mutig weg!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">Zu Orchester &amp; Bands →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">Zu Kadenzen &amp; Harmonien →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">Zu Physik &amp; Obertönen →</button>
      </div>
    </article>
  `;
},
  en: function renderArrangingReferenceHTML_EN() {
  return `
    <!-- 1. What Is Arranging? -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. What Is Arranging?</span>
        <span class="k-ratio-chip">Sketch → Full Score</span>
      </div>
      <h4>The Art of Turning a Musical Idea into a Living Soundscape</h4>
      <p>
        If <strong>composition</strong> is the blueprint of a song (its core melody, basic chords, and lyrics), <strong>arranging</strong> is the entire architecture, lighting, color palette, and staging: <em>Who plays what, when, in which octave, with what rhythm, dynamics, and tone color?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Instrumentation &amp; Timbre</strong>
          Choosing which instruments or voices carry the lead melody, bassline, harmonic pad, and rhythmic pulse — and how their tone colors blend.
        </div>
        <div class="physics-fact-item">
          <strong>Form &amp; Dramatic Arc</strong>
          Shaping the emotional journey from an intimate intro through verses and pre-choruses up to the climax, bridge, and outro.
        </div>
        <div class="physics-fact-item">
          <strong>Register &amp; Voicing</strong>
          Spreading notes across low bass, warm midrange, and shimmering highs so every instrument has room to breathe without muddiness.
        </div>
        <div class="physics-fact-item">
          <strong>Texture, Dialogue &amp; Space</strong>
          Deciding when everyone plays together (<em>tutti</em>), when a single instrument answers in vocal pauses, and when silence creates goosebumps.
        </div>
      </div>
    </article>

    <!-- 2. Purpose & Applications -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Purpose &amp; Real-World Uses</span>
        <span class="k-ratio-chip">Why We Arrange</span>
      </div>
      <h4>What Is Arranging Used For — and Why Does It Matter So Much?</h4>
      <p>
        The exact same song with the same four chords can sound like an <strong>intimate piano ballad</strong>, a <strong>driving funk groove</strong>, a <strong>four-part a cappella choir piece</strong>, or an <strong>epic orchestral film cue</strong>. The arrangement defines the genre, emotional weight, and clarity:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Guiding Listener Focus:</strong> The human ear can consciously track at most <strong>2 to 3 simultaneous musical elements</strong>. Great arranging clears space in the midrange for the lead vocal or solo melody instead of burying it under competing tracks.
        </li>
        <li>
          <strong>2. Translating Emotion &amp; Style:</strong> Sustained string pads create warmth and vastness, tight brass stabs inject energy, and a lone fingerpicked guitar creates closeness and vulnerability.
        </li>
        <li>
          <strong>3. Preventing Ear Fatigue (The Layering Principle):</strong> If every instrument plays nonstop from bar 1, the listener’s ear tunes out after 30 seconds. By adding and stripping back layers section by section, each chorus and verse feels fresh.
        </li>
        <li>
          <strong>4. Adapting Music to Real Ensembles:</strong> Whether you are writing for a school band, string quartet, SATB choir, jazz big band, or solo piano, arranging tailors a piece to the exact instruments, ranges, and players available.
        </li>
        <li>
          <strong>5. Building Transitions &amp; “Musical Glue”:</strong> Pickup notes, drum fills, bass walks, crescendos, and sudden stops (<em>breaks</em>) connect sections so every transition feels inevitable.
        </li>
      </ul>
    </article>

    <!-- 3. The 4 Musical Layers -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. The 4-Layer Framework</span>
        <span class="k-ratio-chip">Musical Roles</span>
      </div>
      <h4>The 4 Essential Roles Inside Almost Every Arrangement</h4>
      <p>
        Whether in pop production, jazz ensembles, or orchestral scores, clear arrangements divide instruments into <strong>four distinct functional roles</strong>:
      </p>
      <ul class="k-physics-list">
        <li><strong>1. Lead / Focus (Foreground):</strong> The lead vocal or solo instrument carrying the primary melody and story. Everything else supports this line.</li>
        <li><strong>2. Foundation (Bass &amp; Groove):</strong> Bass (electric bass, upright bass, tuba, left-hand piano) and drums/percussion lock together to anchor the harmonic root and rhythmic pocket.</li>
        <li><strong>3. Harmonic Pad &amp; Comping (Middle Ground):</strong> Strings, choir pads, organ/synth beds, or rhythmic guitar/piano chords supply harmonic color and warmth.</li>
        <li><strong>4. Countermelody, Fills &amp; “Ear Candy”:</strong> Short melodic answers, counter-lines, or high sparkles placed specifically in the gaps where the lead melody takes a breath.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Bare Sketch (melody &amp; root only)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. Full 4-Layer Arrangement (groove + pad + fill)</button>
      </div>
    </article>

    <!-- 4. Register, Voicings & Frequency Separation -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Register &amp; Voicings</span>
        <span class="k-ratio-chip">Clarity vs. Mud</span>
      </div>
      <h4>Why Some Arrangements Sound Crystal Clear — and Others Sound Muddy</h4>
      <p>
        The most common arranging pitfall is having piano, guitar, and strings all play dense chords in the exact same middle octave (<code>C3–C4</code>), masking one another and crowding the lead vocal.
      </p>
      <ul class="k-physics-list">
        <li><strong>The Overtone Rule (Wide Down Low, Close Up High):</strong> Below <code>C3</code>, close notes fall into the same critical band of our hearing. Tight thirds or seconds in the bass sound muddy and rumble (<em>Low-Interval Limit</em>). Keep the low register anchored with <strong>roots, octaves, and fifths</strong>, and place thirds, sevenths, and color extensions (<code>9, 11, 13</code>) in the middle and upper registers!</li>
        <li><strong>Close Voicing vs. Open / Drop-2 Voicing:</strong> Taking the second-highest note of a close four-note chord and dropping it down an octave (<em>Drop-2</em>) instantly opens up a lush, wide, cinematic sound for strings, horns, or choir.</li>
        <li><strong>Rhythmic Complementarity:</strong> If two instruments share a similar register, give them contrasting rhythms — e.g., sustained whole-note string pads paired with crisp sixteenth-note acoustic guitar strums.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Muddy: Tight thirds clustered in the bass</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Clear: Open studio voicing (wide low, colorful high)</button>
      </div>
    </article>

    <!-- 5. Tension Over Time: Call & Response, Counterpoint & Drops -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Dynamics &amp; Dialogue</span>
        <span class="k-ratio-chip">Call &amp; Response • The Drop</span>
      </div>
      <h4>Keeping a 4-Minute Piece Engaging from Start to Finish</h4>
      <ul class="article-steps-list">
        <li>
          <strong>Call &amp; Response:</strong> When the lead vocal finishes a phrase and rests for two beats, a horn lick, guitar motif, or piano fill answers right inside that open space — turning accompaniment into a conversation.
        </li>
        <li>
          <strong>Contrary Motion &amp; Countermelody:</strong> A strong countermelody moves in the <em>opposite direction</em> of the main melody (rising when the lead falls) or moves when the lead holds a long note.
        </li>
        <li>
          <strong>Power Through Subtraction (“The Drop”):</strong> Often the biggest emotional impact comes not from adding five more tracks, but from <strong>suddenly stripping away</strong> almost everything (leaving just vocal and bass or kick drum for a bar) before bringing the full ensemble back in.
        </li>
        <li>
          <strong>Octave Expansion in the Chorus:</strong> Doubling the melody an octave higher while letting the bass drop an octave lower opens the frequency curtain both upward and downward.
        </li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Call &amp; Response (melody calls, accompaniment answers)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Contrary Counterpoint (voices opening outward)</button>
      </div>
    </article>

    <!-- 6. Reharmonization & 5-Point Checklist -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Reharmonization &amp; Checklist</span>
        <span class="k-ratio-chip">New Light on Same Notes</span>
      </div>
      <h4>Changing the Emotional Meaning Without Changing a Single Melody Note</h4>
      <p>
        One of the most expressive arranging tools is <strong>reharmonization</strong>: keeping the melody 100% identical while swapping the chords underneath — for example, replacing a plain <code>C Major (I)</code> with a warm <code>Fmaj7 (IVmaj7)</code>, a bittersweet <code>Fm6 (iv6)</code>, or a lush <code>Am9 (vi9)</code>.
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Melody (E–D–C) over plain triads (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ Exact same melody cinematically reharmonized</button>
      </div>
      <div class="k-meta-box">
        <div><strong>The 5-Question Checklist for Your Own Arrangements:</strong></div>
        <div>1. <strong>Who has the spotlight right now?</strong> Only one element should demand primary focus at any given moment.</div>
        <div>2. <strong>Where are the breathing spaces?</strong> Place fills and counter-lines inside the rests of the main melody.</div>
        <div>3. <strong>Is the low end clean?</strong> Avoid tight thirds below <code>C3</code> — anchor the bass with roots, fifths, and octaves.</div>
        <div>4. <strong>Can you immediately hear the difference between verse and chorus?</strong> Contrast register width, rhythmic density, and instrument count.</div>
        <div>5. <strong>The Mute Test:</strong> Mute a track for a moment. If the song doesn’t miss it, either give that part a distinct role or boldly leave it out!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">To Ensembles &amp; Orchestras →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">To Cadences &amp; Harmony →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">To Physics &amp; Overtones →</button>
      </div>
    </article>
  `;
},
  nl: function renderArrangingReferenceHTML_NL() {
  return `
    <!-- 1. Wat is arrangeren? -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Wat is arrangeren?</span>
        <span class="k-ratio-chip">Schets → Volledige partituur</span>
      </div>
      <h4>De kunst om van een muzikaal idee een levend klankbeeld te maken</h4>
      <p>
        Als de <strong>compositie</strong> de bouwtekening van een nummer is (de hoofdmelodie, basisakkoorden en tekst), dan vormt het <strong>arrangeren</strong> de complete architectuur, belichting, het kleurenpalet en de regie: <em>Wie speelt wat, wanneer, in welk octaaf, met welk ritme, welke dynamiek en welke klankkleur?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Instrumentatie &amp; klankkleur</strong>
          Kiezen welke instrumenten of stemmen de hoofdmelodie, baslijn, harmonische liggers en ritmische puls dragen — en hoe hun klankkleuren samensmelten.
        </div>
        <div class="physics-fact-item">
          <strong>Vorm &amp; spanningsboog</strong>
          Het vormgeven van de emotionele reis, van een intiem intro via coupletten en pre-chorussen naar de climax, brug en outro.
        </div>
        <div class="physics-fact-item">
          <strong>Register &amp; ligging (voicing)</strong>
          Noten verdelen over diepe bas, warm middengebied en heldere hoge tonen, zodat elk instrument ademruimte heeft zonder dat het modderig klinkt.
        </div>
        <div class="physics-fact-item">
          <strong>Textuur, dialoog &amp; ruimte</strong>
          Bepalen wanneer iedereen samen speelt (<em>tutti</em>), wanneer één instrument antwoordt in zangpauzes en wanneer juist stilte voor kippenvel zorgt.
        </div>
      </div>
    </article>

    <!-- 2. Doel & toepassingen -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Doel &amp; praktijktoepassingen</span>
        <span class="k-ratio-chip">Waarom we arrangeren</span>
      </div>
      <h4>Waarvoor gebruik je arrangeren — en waarom maakt het zo’n groot verschil?</h4>
      <p>
        Precies hetzelfde nummer met dezelfde vier akkoorden kan klinken als een <strong>intieme pianoballade</strong>, een <strong>stuwende funkgroove</strong>, een <strong>vierstemmig a-capellakoorwerk</strong> of een <strong>epische orkestrale filmmuziek</strong>. Het arrangement bepaalt het genre, de emotionele lading en de transparantie:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. De aandacht van de luisteraar sturen:</strong> Het menselijk oor kan hooguit <strong>2 tot 3 gelijktijdige muzikale elementen</strong> bewust volgen. Een goed arrangement maakt in het middengebied ruimte voor de zang of solomelodie, in plaats van die onder concurrerende partijen te begraven.
        </li>
        <li>
          <strong>2. Emotie &amp; stijl vertalen:</strong> Aangehouden strijkersakkoorden scheppen warmte en weidsheid, strakke blazersstoten geven energie en een enkele tokkelende gitaar brengt nabijheid en kwetsbaarheid.
        </li>
        <li>
          <strong>3. Luistermoeheid voorkomen (het gelaagdheidsprincipe):</strong> Als elk instrument vanaf maat 1 non-stop meespeelt, haakt het oor na 30 seconden af. Door sectie voor sectie lagen toe te voegen en weg te laten, blijft elk refrein en couplet fris klinken.
        </li>
        <li>
          <strong>4. Muziek aanpassen aan echte ensembles:</strong> Of je nu schrijft voor een schoolband, strijkkwartet, SATB-koor, jazzbigband of solopiano: arrangeren stemt een stuk precies af op de beschikbare instrumenten, toonbereiken en spelers.
        </li>
        <li>
          <strong>5. Overgangen &amp; “muzikale lijm” bouwen:</strong> Opmaten, drumfills, lopende baslijnen, crescendo’s en plotselinge stiltes (<em>breaks</em>) verbinden secties zodat elke overgang vanzelfsprekend aanvoelt.
        </li>
      </ul>
    </article>

    <!-- 3. De 4 muzikale lagen -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Het 4-lagenmodel</span>
        <span class="k-ratio-chip">Muzikale rollen</span>
      </div>
      <h4>De 4 essentiële rollen in vrijwel elk arrangement</h4>
      <p>
        Of het nu gaat om popproducties, jazzensembles of orkestpartituren: heldere arrangementen verdelen instrumenten in <strong>vier duidelijke functionele rollen</strong>:
      </p>
      <ul class="k-physics-list">
        <li><strong>1. Hoofdmelodie / Focus (voorgrond):</strong> De zangstem of het solo-instrument dat de primaire melodie en het verhaal draagt. Al het andere ondersteunt deze lijn.</li>
        <li><strong>2. Fundament (bas &amp; groove):</strong> Bas (elektrische bas, contrabas, tuba, linkerhand piano) en drums/percussie grijpen in elkaar om de harmonische grondtoon en de ritmische puls te verankeren.</li>
        <li><strong>3. Harmonische opvulling &amp; begeleiding (middengrond):</strong> Strijkers, koorakkoorden, orgel-/synthpads of ritmische gitaar-/pianoakkoorden zorgen voor harmonische kleur en warmte.</li>
        <li><strong>4. Tegenmelodie, fills &amp; klankaccenten:</strong> Korte melodische antwoorden, tegenstemmen of hoge accenten, precies geplaatst in de ruimtes waar de hoofdmelodie even ademhaalt.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Kale schets (alleen melodie &amp; grondtoon)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. Volledig 4-lagenarrangement (groove + pad + fill)</button>
      </div>
    </article>

    <!-- 4. Register, liggingen & frequentiescheiding -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Register &amp; liggingen</span>
        <span class="k-ratio-chip">Helderheid vs. modder</span>
      </div>
      <h4>Waarom sommige arrangementen glashelder klinken — en andere modderig</h4>
      <p>
        De meest gemaakte fout bij het arrangeren is om piano, gitaar en strijkers allemaal volle akkoorden te laten spelen in precies hetzelfde middenoctaaf (<code>C3–C4</code>), waardoor ze elkaar maskeren en de zang verdringen.
      </p>
      <ul class="k-physics-list">
        <li><strong>De boventoonregel (wijd in de laagte, dicht in de hoogte):</strong> Onder <code>C3</code> vallen dicht bij elkaar liggende noten in dezelfde kritische band van ons gehoor. Nauwe tertsen of secundes in de bas klinken modderig en rommelig (<em>Low-Interval Limit</em>). Veranker het lage register met <strong>grondtonen, octaven en kwinten</strong>, en plaats tertsen, septiemen en kleurtonen (<code>9, 11, 13</code>) in het midden- en hoge register!</li>
        <li><strong>Nauwe ligging vs. wijde / Drop-2-ligging:</strong> Door de op één na hoogste noot van een nauw vierklankakkoord een octaaf omlaag te verplaatsen (<em>Drop-2</em>), ontstaat meteen een rijke, brede, filmische klank voor strijkers, blazers of koor.</li>
        <li><strong>Ritmische complementariteit:</strong> Als twee instrumenten hetzelfde register delen, geef ze dan contrasterende ritmes — bijvoorbeeld aangehouden hele noten van strijkers gecombineerd met strakke zestiende aanslagen op een akoestische gitaar.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Modderig: nauwe tertsen opgepropt in de bas</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Helder: open studioligging (wijd laag, kleurrijk hoog)</button>
      </div>
    </article>

    <!-- 5. Spanning in de tijd: vraag & antwoord, contrapunt & drops -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Dynamiek &amp; dialoog</span>
        <span class="k-ratio-chip">Vraag &amp; antwoord • De drop</span>
      </div>
      <h4>Hoe je een stuk van 4 minuten van begin tot eind boeiend houdt</h4>
      <ul class="article-steps-list">
        <li>
          <strong>Vraag &amp; antwoord (Call &amp; Response):</strong> Wanneer de zangstem een frase afrondt en twee tellen rust heeft, antwoordt een blazersloopje, gitaarmotief of pianofill precies in die open ruimte — zo wordt begeleiding een gesprek.
        </li>
        <li>
          <strong>Tegenbeweging &amp; tegenmelodie:</strong> Een sterke tegenmelodie beweegt in de <em>tegengestelde richting</em> van de hoofdmelodie (stijgend wanneer de zang daalt) of beweegt juist terwijl de hoofdmelodie een lange noot aanhoudt.
        </li>
        <li>
          <strong>Kracht door weglating (“De drop”):</strong> Vaak ontstaat het grootste emotionele effect niet door vijf extra sporen toe te voegen, maar door bijna alles <strong>plotseling weg te laten</strong> (bijvoorbeeld één maat lang alleen zang en bas of kickdrum), voordat het hele ensemble weer invalt.
        </li>
        <li>
          <strong>Octaafverbreding in het refrein:</strong> De melodie een octaaf hoger verdubbelen terwijl de bas een octaaf lager zakt, trekt het klankbeeld zowel naar boven als naar beneden open.
        </li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Vraag &amp; antwoord (melodie vraagt, begeleiding antwoordt)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Contrapunt in tegenbeweging (stemmen gaan uit elkaar)</button>
      </div>
    </article>

    <!-- 6. Reharmonisatie & 5-puntschecklist -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Reharmonisatie &amp; checklist</span>
        <span class="k-ratio-chip">Nieuw licht op dezelfde noten</span>
      </div>
      <h4>De emotionele lading veranderen zonder één noot van de melodie aan te passen</h4>
      <p>
        Een van de meest expressieve technieken bij het arrangeren is <strong>reharmonisatie</strong>: de melodie blijft 100% gelijk, terwijl je de akkoorden eronder vervangt — bijvoorbeeld een eenvoudig <code>C majeur (I)</code> door een warm <code>Fmaj7 (IVmaj7)</code>, een bitterzoet <code>Fm6 (iv6)</code> of een rijk <code>Am9 (vi9)</code>.
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Melodie (E–D–C) over eenvoudige drieklanken (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ Exact dezelfde melodie filmisch gereharmoniseerd</button>
      </div>
      <div class="k-meta-box">
        <div><strong>De 5-vragenchecklist voor je eigen arrangementen:</strong></div>
        <div>1. <strong>Wie staat er nu in de schijnwerpers?</strong> Op elk moment mag maar één element de hoofdrol opeisen.</div>
        <div>2. <strong>Waar zitten de ademruimtes?</strong> Plaats fills en tegenstemmen in de rusten van de hoofdmelodie.</div>
        <div>3. <strong>Is het laag opgeruimd?</strong> Vermijd nauwe tertsen onder <code>C3</code> — veranker de bas met grondtonen, kwinten en octaven.</div>
        <div>4. <strong>Hoor je meteen het verschil tussen couplet en refrein?</strong> Varieer in registerbreedte, ritmische dichtheid en het aantal instrumenten.</div>
        <div>5. <strong>De mute-test:</strong> Zet een spoor even stil. Als het nummer het niet mist, geef die partij dan een duidelijke eigen rol of laat haar moedig weg!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">Naar ensembles &amp; orkesten →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">Naar cadensen &amp; harmonie →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">Naar akoestiek &amp; boventonen →</button>
      </div>
    </article>
  `;
},
  da: function renderArrangingReferenceHTML_DA() {
  return `
    <!-- 1. Hva er arrangering? -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Hvad er arrangering?</span>
        <span class="k-ratio-chip">Skitse → Fuld partitur</span>
      </div>
      <h4>Kunsten at gøre en musikalsk idé til et levende klangbillede</h4>
      <p>
        Hvis <strong>kompositionen</strong> er byggetegningen til en sang (hovedmelodi, grundlæggende akkorder og tekst), er <strong>arrangering</strong> hele arkitekturen, lyssætningen, farvepaletten og regien: <em>Hvem spiller hvad, når, i hvilken oktav, med hvilken rytme, dynamik og klangfarve?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Instrumentering &amp; klangfarve</strong>
          Vælge hvilke instrumenter eller stemmer som bærer hovedmelodien, baslinjen, harmoniske tæpper og rytmisk puls – og hvordan deres klangfarver smelter sammen.
        </div>
        <div class="physics-fact-item">
          <strong>Form &amp; spændingsbue</strong>
          Forme den følelsesmæssige rejse, fra intim intro gennem vers og før-omkvæd til højdepunkt, bro og outro.
        </div>
        <div class="physics-fact-item">
          <strong>Register &amp; akkordlegging (voicing)</strong>
          Fordele toner mellem dyb bas, varm mellemtone og klar diskant, så hvert instrument får pusterum uden at det bliver mudret.
        </div>
        <div class="physics-fact-item">
          <strong>Tekstur, dialog &amp; rum</strong>
          Afgøre når alle spiller sammen (<em>tutti</em>), når ét instrument svarer i sangpauserne og når selve stilheden giver gåsehud.
        </div>
      </div>
    </article>

    <!-- 2. Formål & praktisk bruk -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Formål &amp; praksis</span>
        <span class="k-ratio-chip">Hvorfor vi arrangerer</span>
      </div>
      <h4>Hvad bruger du arrangering til – og hvorfor gør det så stor forskel?</h4>
      <p>
        Præcis den samme sang med de samme fire akkorder kan lyde som en <strong>intim klaverballade</strong>, en <strong>drivende funkgroove</strong>, et <strong>firestemt a cappella-korværk</strong> eller <strong>episk orkestral filmmusik</strong>. Arrangementet afgør genre, følelsesmæssigt tyngde og gennemsigtighed:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Styre lytterens opmærksomhed:</strong> Menneskeøret kan bevidst følge højst <strong>2 til 3 musikalske elementer samtidig</strong>. Et godt arrangement skaber rum i mellemtonen for vokal eller solomelodi i stedet for at begrave dem under konkurrerende stemmer.
        </li>
        <li>
          <strong>2. Oversette følelse &amp; stil:</strong> Liggende strygerakkorder skaber varme og vidde, stramme blæserstød giver energi, og én enkelt fingerspillet guitar giver nærhed og sårbarhed.
        </li>
        <li>
          <strong>3. Undgå lyttetræthed (lagdelingsprincippet):</strong> Hvis alle instrumenter spiller uafbrudt fra takt 1, falder øret af efter 30 sekunder. Ved at lægge til og tag bort lag del for del forbliver hvert omkvæd og vers friskt.
        </li>
        <li>
          <strong>4. Tilpasse musikken til ægte ensembler:</strong> Enten du skriver for skoleband, strygekvartet, SATB-kor, storband eller soloklaver: arrangering skræddersyr stykket til tilgængelige instrumenter, toneomfang og udøvere.
        </li>
        <li>
          <strong>5. Lyt efter overgange:</strong> Optakter, trommefills, basgange, crescendoer og korte ophold (<em>breaks</em>) kan binde to dele af musikken sammen. Hvad varsler det næste afsnit?
        </li>
      </ul>
    </article>

    <!-- 3. De 4 musikalske lagene -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. 4-lagsmodellen</span>
        <span class="k-ratio-chip">Musikalske roller</span>
      </div>
      <h4>De 4 kerneopgaver i næsten ethvert arrangement</h4>
      <p>
        Enten det er popproduktioner, jazzensembler eller orkesterpartiturer: klare arrangementer fordeler instrumenterne i <strong>fire tydelige funktionelle roller</strong>:
      </p>
      <ul class="k-physics-list">
        <li><strong>1. Hovedmelodi / fokus (forgrund):</strong> Sangstemmen eller soloinstrumentet som bærer hovedmelodien og fortællingen. Alt andet støtter denne linje.</li>
        <li><strong>2. Fundament (bas &amp; groove):</strong> Bas (elbas, kontrabas, tuba, venstre hånd på klaver) og trommer/percussion låser sig sammen for at forankre grundtonen og pulsen.</li>
        <li><strong>3. Harmonisk fyld &amp; komp (mellemgrund):</strong> Strygere, korakkorder, orgel-/synthpads eller rytmiske guitar-/klaverakkorder giver harmonisk farve og varme.</li>
        <li><strong>4. Modmelodi, fills &amp; accenter:</strong> Korte melodiske svar, modstemmer eller lyse accenter placeret præcis i pustepauserne til hovedmelodien.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Enkel skitse (kun melodi &amp; grundtone)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. Fuldt 4-lagsarrangement (groove + pad + fill)</button>
      </div>
    </article>

    <!-- 4. Register, voicinger & frekvensskille -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Register &amp; voicings</span>
        <span class="k-ratio-chip">Klarhed vs. grums</span>
      </div>
      <h4>Hvorfor nogle arrangementer lyder glasklare – og andre mudret</h4>
      <p>
        Den almindeligste fejl i arrangering er at la klaver, guitar og strygere spille fulde akkorder i præcis samme mellemoktav (<code>C3–C4</code>), så de maskerer hinanden og fortrænger vokalen.
      </p>
      <ul class="k-physics-list">
        <li><strong>Overtoneregelen (vidt i bassen, tæt i diskanten):</strong> Under <code>C3</code> falder tætte toner ind i samme kritiske bånd i øret. Tætte tertser eller sekunder i bassen lyder mudret og urolig (<em>Low-Interval Limit</em>). Forankre dybet med <strong>grundtoner, oktaver og kvinter</strong>, og læg tertser, septimer og farvetoner (<code>9, 11, 13</code>) i mellemtonen og diskanten!</li>
        <li><strong>Tæt beliggenhed vs. åbent / Drop-2-beliggenhed:</strong> Ved at flytte den næst øverste tonen i en tæt firklang én oktav ned (<em>Drop-2</em>) får du umiddelbart en rik, bred, filmisk klang for strygere, blæsere eller kor.</li>
        <li><strong>Rytmisk udfyldning:</strong> Hvis to instrumenter deler register, giv dem kontrasterende rytmer – for eksempel liggende helnoder på strygere kombineret med stramme sekstendedelsslag på akustisk guitar.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Grumsete: tætte tertser pakket sammen i bassen</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Klart: åben studiovoicing (vid bas, farverig top)</button>
      </div>
    </article>

    <!-- 5. Spenning over tid: spørsmål & svar, kontrapunkt & drops -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Dynamik &amp; dialog</span>
        <span class="k-ratio-chip">Spørgsmål &amp; svar • Drop</span>
      </div>
      <h4>Sådan holder du et 4-minutters stykke spændende fra start til slut</h4>
      <ul class="article-steps-list">
        <li>
          <strong>Spørgsmål &amp; svar (Call &amp; Response):</strong> Når sangstemmen afslutter en frase og har to slag pause, svarer et blæserløb, guitarmotiv eller klaverfill præcis i det åbne rum – sådan bliver akkompagnement en samtale.
        </li>
        <li>
          <strong>Modbevægelse &amp; modmelodi:</strong> En stærk modmelodi går i <em>modsat retning</em> af hovedmelodien (stiger når vokalen synker) eller bevæger sig mens hovedmelodien holder en lang tone.
        </li>
        <li>
          <strong>Kraft gennem udeladelse (»Drop«):</strong> Ofte opstår den stærkeste følelsesmæssige effekten ikke ved at lægge på fem ekstra spor, men ved at <strong>pludselig tag bort næsten alt</strong> (for eksempel én takt med kun vokal og bas eller stortromme), før hele ensemblet slår ind igen.
        </li>
        <li>
          <strong>Oktavåbning i omkvædet:</strong> At doble melodien én oktav højere mens bassen synker én oktav lavere, trækker klangbilledet åbent både opad og nedad.
        </li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Spørgsmål &amp; svar (melodi spørg, komp svarer)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Kontrapunkt i modbevægelse (stemmer går fra hinanden)</button>
      </div>
    </article>

    <!-- 6. Reharmonisering & 5-punkts sjekkliste -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Reharmonisering &amp; tjekliste</span>
        <span class="k-ratio-chip">Nyt lys på samme toner</span>
      </div>
      <h4>Skift stemningen uden at forandre én eneste tone i melodien</h4>
      <p>
        En af de mest udtryksfulde teknikerne i arrangering er <strong>reharmonisering</strong>: melodien forbliver 100 % uændret mens du skifter ud akkorderne under – for eksempel en enkel <code>c-dur (I)</code> med en varm <code>Fmaj7 (IVmaj7)</code>, en bittersød <code>Fm6 (iv6)</code> eller en rik <code>Am9 (vi9)</code>.
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Melodi (E–D–C) over enkle treklange (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ Præcis samme melodi filmisk reharmoniseret</button>
      </div>
      <div class="k-meta-box">
        <div><strong>5-spørgsmåls tjekliste for dine egne arrangementer:</strong></div>
        <div>1. <strong>Hvem står i rampelyset præcis nu?</strong> Kun ét element bør kræve hovedrollen om gangen.</div>
        <div>2. <strong>Hvor er der plads?</strong> Læg fills og modstemmer i hovedmelodiens pauser.</div>
        <div>3. <strong>Er bassen overskuelig?</strong> Undgå tætte tertser under <code>C3</code> – forankre bassen med grundtoner, kvinter og oktaver.</div>
        <div>4. <strong>Hører du straks forskellen mellem vers og omkvæd?</strong> Varier registerbredde, rytmisk tæthed og antal instrumenter.</div>
        <div>5. <strong>Mute-testen:</strong> Slå fra ét spor et øjeblik. Hvis sangen ikke savner det, giv stemmen en tydelig egen rolle – eller våg at droppe den!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">Til ensembler &amp; orkestre →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">Til kadencer &amp; harmoni →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">Til akustik &amp; overtoner →</button>
      </div>
    </article>
  `;
},
  no: function renderArrangingReferenceHTML_NO() {
  return `
    <!-- 1. Hva er arrangering? -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Hva er arrangering?</span>
        <span class="k-ratio-chip">Skisse → Full partitur</span>
      </div>
      <h4>Kunsten å gjøre en musikalsk idé til et levende klangbilde</h4>
      <p>
        Hvis <strong>komposisjonen</strong> er byggetegningen til en låt (hovedmelodi, grunnleggende akkorder og tekst), er <strong>arrangering</strong> hele arkitekturen, lyssettingen, fargepaletten og regien: <em>Hvem spiller hva, når, i hvilken oktav, med hvilken rytme, dynamikk og klangfarge?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Instrumentering &amp; klangfarge</strong>
          Velge hvilke instrumenter eller stemmer som bærer hovedmelodien, basslinjen, harmoniske tepper og rytmisk puls – og hvordan klangfargene deres smelter sammen.
        </div>
        <div class="physics-fact-item">
          <strong>Form &amp; spenningsbue</strong>
          Forme den følelsesmessige reisen, fra intim intro gjennom vers og før-refreng til høydepunkt, bro og outro.
        </div>
        <div class="physics-fact-item">
          <strong>Register &amp; akkordlegging (voicing)</strong>
          Fordele toner mellom dyp bass, varm mellomtone og klar diskant, så hvert instrument får pusterom uten at det blir grumsete.
        </div>
        <div class="physics-fact-item">
          <strong>Tekstur, dialog &amp; rom</strong>
          Avgjøre når alle spiller sammen (<em>tutti</em>), når ett instrument svarer i sangpausene og når selve stillheten gir gåsehud.
        </div>
      </div>
    </article>

    <!-- 2. Formål & praktisk bruk -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Formål &amp; praksis</span>
        <span class="k-ratio-chip">Hvorfor vi arrangerer</span>
      </div>
      <h4>Hva bruker du arrangering til – og hvorfor gjør det så stor forskjell?</h4>
      <p>
        Nøyaktig den samme låten med de samme fire akkordene kan låte som en <strong>intim pianoballade</strong>, en <strong>drivende funkgroove</strong>, et <strong>firestemt a cappella-korverk</strong> eller <strong>episk orkestral filmmusikk</strong>. Arrangementet avgjør sjanger, følelsesmessig tyngde og gjennomsiktighet:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Styre lytterens oppmerksomhet:</strong> Menneskeøret kan bevisst følge høyst <strong>2 til 3 musikalske elementer samtidig</strong>. Et godt arrangement skaper rom i mellomtonen for vokal eller solomelodi i stedet for å begrave dem under konkurrerende stemmer.
        </li>
        <li>
          <strong>2. Oversette følelse &amp; stil:</strong> Liggende strykerakkorder skaper varme og vidde, stramme blåserstøt gir energi, og én enkelt fingerspilt gitar gir nærhet og sårbarhet.
        </li>
        <li>
          <strong>3. Unngå lyttetretthet (lagdelingsprinsippet):</strong> Hvis alle instrumenter spiller uavbrutt fra takt 1, faller øret av etter 30 sekunder. Ved å legge til og ta bort lag del for del forblir hvert refreng og vers friskt.
        </li>
        <li>
          <strong>4. Tilpasse musikken til ekte ensembler:</strong> Enten du skriver for skoleband, strykekvartett, SATB-kor, storband eller solopiano: arrangering skreddersyr stykket til tilgjengelige instrumenter, toneomfang og utøvere.
        </li>
        <li>
          <strong>5. Bygge overganger &amp; «musikalsk lim»:</strong> Opptakter, trommefills, vandrende basslinjer, crescendoer og brå stillheter (<em>breaks</em>) binder delene sammen så hver overgang kjennes selvfølgelig.
        </li>
      </ul>
    </article>

    <!-- 3. De 4 musikalske lagene -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. 4-lagsmodellen</span>
        <span class="k-ratio-chip">Musikalske roller</span>
      </div>
      <h4>De 4 kjerneoppgavene i nesten ethvert arrangement</h4>
      <p>
        Enten det er popproduksjoner, jazzensembler eller orkesterpartiturer: klare arrangementer fordeler instrumentene i <strong>fire tydelige funksjonelle roller</strong>:
      </p>
      <ul class="k-physics-list">
        <li><strong>1. Hovedmelodi / fokus (forgrunn):</strong> Sangstemmen eller soloinstrumentet som bærer hovedmelodien og fortellingen. Alt annet støtter denne linjen.</li>
        <li><strong>2. Fundament (bass &amp; groove):</strong> Bass (elbass, kontrabass, tuba, venstre hånd på piano) og trommer/perkusjon låser seg sammen for å forankre grunntonen og pulsen.</li>
        <li><strong>3. Harmonisk fyll &amp; komp (mellomgrunn):</strong> Strykere, korakkorder, orgel-/synthpads eller rytmiske gitar-/pianoakkorder gir harmonisk farge og varme.</li>
        <li><strong>4. Motmelodi, fills &amp; aksenter:</strong> Korte melodiske svar, motstemmer eller lyse aksenter plassert nøyaktig i pustepausene til hovedmelodien.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Enkel skisse (bare melodi &amp; grunntone)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. Fullt 4-lagsarrangement (groove + pad + fill)</button>
      </div>
    </article>

    <!-- 4. Register, voicinger & frekvensskille -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Register &amp; voicinger</span>
        <span class="k-ratio-chip">Klarhet vs. grums</span>
      </div>
      <h4>Hvorfor noen arrangementer låter glassklare – og andre grumsete</h4>
      <p>
        Den vanligste feilen i arrangering er å la piano, gitar og strykere spille fulle akkorder i nøyaktig samme mellomoktav (<code>C3–C4</code>), så de maskerer hverandre og fortrenger vokalen.
      </p>
      <ul class="k-physics-list">
        <li><strong>Overtoneregelen (vidt i bassen, tett i diskanten):</strong> Under <code>C3</code> faller tette toner inn i samme kritiske bånd i øret. Tette terser eller sekunder i bassen låter grumsete og urolig (<em>Low-Interval Limit</em>). Forankre dypet med <strong>grunntoner, oktaver og kvinter</strong>, og legg terser, septimer og fargetoner (<code>9, 11, 13</code>) i mellomtonen og diskanten!</li>
        <li><strong>Tett leie vs. åpent / Drop-2-leie:</strong> Ved å flytte den nest øverste tonen i en tett firklang én oktav ned (<em>Drop-2</em>) får du umiddelbart en rik, bred, filmatisk klang for strykere, blåsere eller kor.</li>
        <li><strong>Rytmisk utfylling:</strong> Hvis to instrumenter deler register, gi dem kontrasterende rytmer – for eksempel liggende helnoter på strykere kombinert med stramme sekstendedelsslag på akustisk gitar.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Grumsete: tette terser pakket sammen i bassen</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Klart: åpen studiovoicing (vid bass, fargerik topp)</button>
      </div>
    </article>

    <!-- 5. Spenning over tid: spørsmål & svar, kontrapunkt & drops -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Dynamikk &amp; dialog</span>
        <span class="k-ratio-chip">Spørsmål &amp; svar • Drop</span>
      </div>
      <h4>Slik holder du et 4-minutters stykke spennende fra start til slutt</h4>
      <ul class="article-steps-list">
        <li>
          <strong>Spørsmål &amp; svar (Call &amp; Response):</strong> Når sangstemmen avslutter en frase og har to slag pause, svarer et blåserløp, gitarmotiv eller pianofill akkurat i det åpne rommet – slik blir akkompagnement en samtale.
        </li>
        <li>
          <strong>Motbevegelse &amp; motmelodi:</strong> En sterk motmelodi går i <em>motsatt retning</em> av hovedmelodien (stiger når vokalen synker) eller beveger seg mens hovedmelodien holder en lang tone.
        </li>
        <li>
          <strong>Kraft gjennom utelatelse («Drop»):</strong> Ofte oppstår den sterkeste følelsesmessige effekten ikke ved å legge på fem ekstra spor, men ved å <strong>plutselig ta bort nesten alt</strong> (for eksempel én takt med bare vokal og bass eller basstromme), før hele ensemblet slår inn igjen.
        </li>
        <li>
          <strong>Oktavåpning i refrenget:</strong> Å doble melodien én oktav høyere mens bassen synker én oktav lavere, trekker klangbildet åpent både oppover og nedover.
        </li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Spørsmål &amp; svar (melodi spør, komp svarer)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Kontrapunkt i motbevegelse (stemmer går fra hverandre)</button>
      </div>
    </article>

    <!-- 6. Reharmonisering & 5-punkts sjekkliste -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Reharmonisering &amp; sjekkliste</span>
        <span class="k-ratio-chip">Nytt lys på samme toner</span>
      </div>
      <h4>Endre stemningen uten å forandre én eneste tone i melodien</h4>
      <p>
        En av de mest uttrykksfulle teknikkene i arrangering er <strong>reharmonisering</strong>: melodien forblir 100 % uendret mens du bytter ut akkordene under – for eksempel en enkel <code>C-dur (I)</code> med en varm <code>Fmaj7 (IVmaj7)</code>, en bittersøt <code>Fm6 (iv6)</code> eller en rik <code>Am9 (vi9)</code>.
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Melodi (E–D–C) over enkle treklanger (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ Nøyaktig samme melodi filmatisk reharmonisert</button>
      </div>
      <div class="k-meta-box">
        <div><strong>5-spørsmåls sjekkliste for dine egne arrangementer:</strong></div>
        <div>1. <strong>Hvem står i rampelyset akkurat nå?</strong> Bare ett element bør kreve hovedrollen om gangen.</div>
        <div>2. <strong>Hvor er pusterommene?</strong> Plasser fills og motstemmer i pausene til hovedmelodien.</div>
        <div>3. <strong>Er bassen ryddig?</strong> Unngå tette terser under <code>C3</code> – forankre bassen med grunntoner, kvinter og oktaver.</div>
        <div>4. <strong>Hører du straks forskjellen mellom vers og refreng?</strong> Varier registerbredde, rytmisk tetthet og antall instrumenter.</div>
        <div>5. <strong>Mute-testen:</strong> Slå av ett spor et øyeblikk. Hvis låten ikke savner det, gi stemmen en tydelig egen rolle – eller våg å droppe den!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">Til ensembler &amp; orkestre →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">Til kadenser &amp; harmoni →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">Til akustikk &amp; overtoner →</button>
      </div>
    </article>
  `;
},
  fr: function renderArrangingReferenceHTML_FR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Qu’est-ce que l’arrangement ?</span>
        <span class="k-ratio-chip">Esquisse → Œuvre complète</span>
      </div>
      <h4>L’art de transformer une idée musicale en univers sonore vivant</h4>
      <p>
        Si la <strong>composition</strong> est le plan d’une chanson (mélodie, accords de base et paroles), l’<strong>arrangement</strong> en est toute l’architecture, la mise en lumière et la palette de couleurs : <em>Qui joue quoi, à quel moment, dans quelle octave, avec quel rythme, quelle dynamique et quel timbre ?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Instrumentation &amp; Timbres</strong>
          Choisir quels instruments ou voix portent la mélodie, la basse, le tapis harmonique et le rythme — et comment leurs timbres se marient.
        </div>
        <div class="physics-fact-item">
          <strong>Forme &amp; Dramaturgie</strong>
          Construire l’arc émotionnel depuis une intro intime jusqu’au refrain, au pont et au final.
        </div>
        <div class="physics-fact-item">
          <strong>Registres &amp; Voicings</strong>
          Répartir les notes du grave profond aux aigus cristallins pour que chaque instrument respire sans brouiller l’ensemble.
        </div>
        <div class="physics-fact-item">
          <strong>Dialogue, Texture &amp; Silences</strong>
          Décider quand tout le monde joue (<em>tutti</em>), quand un instrument répond dans les silences du chant et quand le vide crée le frisson.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Rôle &amp; Utilisations</span>
        <span class="k-ratio-chip">Pourquoi arranger ?</span>
      </div>
      <h4>À quoi sert un arrangement — et quand l’utilise-t-on ?</h4>
      <p>
        Une même chanson aux quatre mêmes accords peut devenir une <strong>ballade piano intimiste</strong>, un <strong>morceau funk entraînant</strong>, un <strong>chœur a cappella à quatre voix</strong> ou une <strong>fresque orchestrale de film</strong> :
      </p>
      <ul class="article-steps-list">
        <li><strong>1. Guider l’attention de l’oreille :</strong> L’oreille humaine ne suit consciemment que <strong>2 à 3 plans sonores simultanés</strong>. Un bon arrangement dégage le registre médium pour la voix ou la mélodie principale.</li>
        <li><strong>2. Traduire l’émotion et le style :</strong> Des nappes de cordes apportent chaleur et ampleur, des cuivres brefs donnent de l’impact, une guitare acoustique crée la proximité.</li>
        <li><strong>3. Éviter la fatigue auditive :</strong> Si tous les instruments jouent dès la première mesure, l’oreille sature vite. Ajouter et retirer des couches garde chaque couplet et refrain captivant.</li>
        <li><strong>4. Adapter la musique à un ensemble réel :</strong> Groupe, quatuor à cordes, chœur SATB, big band ou piano solo — l’arrangement ajuste l’écriture aux tessitures et aux musiciens présents.</li>
        <li><strong>5. Soigner les transitions :</strong> Relances de batterie, marches de basse, crescendos et pauses franches (<em>breaks</em>) relient les parties avec fluidité.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Les 4 plans sonores</span>
        <span class="k-ratio-chip">Répartition des rôles</span>
      </div>
      <h4>Les 4 couches fondamentales d’un arrangement limpide</h4>
      <ul class="k-physics-list">
        <li><strong>1. Premier plan (Lead / Mélodie) :</strong> Voix ou instrument soliste qui raconte l’histoire principale.</li>
        <li><strong>2. Fondation (Basse &amp; Groove) :</strong> La basse pose la fondamentale harmonique tandis que la batterie et les percussions ancrent la pulsation.</li>
        <li><strong>3. Tapis harmonique (Pad &amp; Comping) :</strong> Cordes tenues, chœurs, orgue ou accords rythmiques de guitare/piano au centre du spectre.</li>
        <li><strong>4. Contre-chant &amp; Ornements (Fills) :</strong> Petites réponses mélodiques placées précisément lorsque la mélodie principale reprend son souffle.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Esquisse nue (mélodie &amp; basse)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. Arrangement complet à 4 couches</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Registres &amp; Voicings</span>
        <span class="k-ratio-chip">Clarté vs Boue sonore</span>
      </div>
      <h4>Pourquoi certains arrangements sonnent limpides — et d’autres confus</h4>
      <ul class="k-physics-list">
        <li><strong>La loi des harmoniques (Large en bas, serré en haut) :</strong> Sous <code>Do3 (C3)</code>, les tierces serrées brouillent le grave (<em>Low-Interval Limit</em>). Réserve le grave aux fondamentales, quintes et octaves, et place tierces, septièmes et extensions dans le médium et l’aigu.</li>
        <li><strong>Position serrée vs Position ouverte (Drop-2) :</strong> Baisser d’une octave la deuxième note depuis le haut d’un accord serré ouvre immédiatement l’espace sonore.</li>
        <li><strong>Complémentarité rythmique :</strong> Associe des valeurs longues (nappes) à des motifs courts et précis pour éviter le masquage.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Confus : Tierces serrées dans le grave</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Limpide : Voicing ouvert bien étagé</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Dynamique &amp; Dialogue</span>
        <span class="k-ratio-chip">Call &amp; Response • Drop</span>
      </div>
      <h4>Maintenir l’intérêt d’un bout à l’autre du morceau</h4>
      <ul class="article-steps-list">
        <li><strong>Call &amp; Response (Question / Réponse) :</strong> L’accompagnement répond dans les silences de la voix principale.</li>
        <li><strong>Mouvement contraire &amp; Contre-chant :</strong> Une seconde ligne mélodique descend quand la mélodie monte, ou bouge pendant une note tenue.</li>
        <li><strong>La force du retrait (Le « Drop ») :</strong> Retirer soudainement presque tous les instruments pendant une mesure crée souvent plus d’impact que d’en ajouter.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Call &amp; Response (question / réponse)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Contrepoint en mouvement contraire</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Réharmonisation &amp; Liste de contrôle</span>
        <span class="k-ratio-chip">Mêmes notes, autre couleur</span>
      </div>
      <h4>Changer toute l’émotion sans modifier une seule note de la mélodie</h4>
      <p>
        La <strong>réharmonisation</strong> conserve la mélodie intacte tout en remplaçant les accords sous-jacents (par ex. <code>Fmaj7 – Fm6 – Am9</code> au lieu d’un simple <code>Do – Sol – Do</code>).
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Mélodie sur accords simples (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ Même mélodie réharmonisée façon cinéma</button>
      </div>
      <div class="k-meta-box">
        <div><strong>5 questions clés pour tes arrangements :</strong></div>
        <div>1. <strong>Qui a la parole ?</strong> Un seul élément principal à la fois au premier plan.</div>
        <div>2. <strong>Où sont les respirations ?</strong> Place les réponses dans les pauses du chant.</div>
        <div>3. <strong>Le grave est-il aéré ?</strong> Pas de tierces serrées sous <code>Do3 (C3)</code>.</div>
        <div>4. <strong>Couplet et refrain contrastent-ils vraiment ?</strong> Joue sur l’étendue des octaves et la densité.</div>
        <div>5. <strong>Le test du bouton Mute :</strong> Si couper une piste ne retire rien au morceau, donne-lui un vrai rôle ou supprime-la !</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">Vers Orchestres &amp; Groupes →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">Vers Cadences &amp; Harmonie →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">Vers Physique &amp; Harmoniques →</button>
      </div>
    </article>
  `;
},
  es: function renderArrangingReferenceHTML_ES() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. ¿Qué es el arreglo?</span>
        <span class="k-ratio-chip">Boceto → obra completa</span>
      </div>
      <h4>El arte de transformar una idea musical en un universo sonoro vivo</h4>
      <p>
        Si la <strong>composición</strong> es el plano de una canción (melodía, acordes básicos y letra), el <strong>arreglo</strong> es toda su arquitectura, su iluminación y su paleta de colores: <em>¿Quién toca qué, en qué momento, en qué octava, con qué ritmo, qué dinámica y qué timbre?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Instrumentación &amp; timbres</strong>
          Elegir qué instrumentos o voces llevan la melodía, el bajo, la alfombra armónica y el ritmo, y cómo se combinan sus timbres.
        </div>
        <div class="physics-fact-item">
          <strong>Forma &amp; dramaturgia</strong>
          Construir el arco emocional desde una intro íntima hasta el estribillo, el puente y el final.
        </div>
        <div class="physics-fact-item">
          <strong>Registros &amp; voicings</strong>
          Repartir las notas desde el grave profundo hasta los agudos cristalinos para que cada instrumento respire sin emborronar el conjunto.
        </div>
        <div class="physics-fact-item">
          <strong>Diálogo, textura &amp; silencios</strong>
          Decidir cuándo toca todo el mundo (<em>tutti</em>), cuándo un instrumento responde en los silencios del canto y cuándo el vacío crea el escalofrío.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Función &amp; usos</span>
        <span class="k-ratio-chip">¿Por qué arreglar?</span>
      </div>
      <h4>¿Para qué sirve un arreglo y cuándo se utiliza?</h4>
      <p>
        Una misma canción con los mismos cuatro acordes puede convertirse en una <strong>balada íntima de piano</strong>, un <strong>tema funk contagioso</strong>, un <strong>coro a cappella a cuatro voces</strong> o un <strong>fresco orquestal de cine</strong>:
      </p>
      <ul class="article-steps-list">
        <li><strong>1. Guiar la atención del oído:</strong> El oído humano solo sigue de forma consciente <strong>2 o 3 planos sonoros simultáneos</strong>. Un buen arreglo despeja el registro medio para la voz o la melodía principal.</li>
        <li><strong>2. Traducir la emoción y el estilo:</strong> Los colchones de cuerda aportan calidez y amplitud, los metales breves dan impacto y una guitarra acústica crea cercanía.</li>
        <li><strong>3. Evitar la fatiga auditiva:</strong> Si todos los instrumentos tocan desde el primer compás, el oído se satura enseguida. Añadir y quitar capas mantiene cada estrofa y cada estribillo cautivadores.</li>
        <li><strong>4. Adaptar la música a un conjunto real:</strong> Grupo, cuarteto de cuerda, coro SATB, big band o piano solo: el arreglo ajusta la escritura a las tesituras y a los músicos presentes.</li>
        <li><strong>5. Cuidar las transiciones:</strong> Redobles de batería, bajadas de bajo, crescendos y pausas claras (<em>breaks</em>) enlazan las partes con fluidez.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Los 4 planos sonoros</span>
        <span class="k-ratio-chip">Reparto de funciones</span>
      </div>
      <h4>Las 4 capas fundamentales de un arreglo nítido</h4>
      <ul class="k-physics-list">
        <li><strong>1. Primer plano (lead / melodía):</strong> Voz o instrumento solista que cuenta la historia principal.</li>
        <li><strong>2. Base (bajo &amp; groove):</strong> El bajo pone la fundamental armónica mientras la batería y la percusión anclan el pulso.</li>
        <li><strong>3. Alfombra armónica (pad &amp; comping):</strong> Cuerdas tenidas, coros, órgano o acordes rítmicos de guitarra/piano en el centro del espectro.</li>
        <li><strong>4. Contracanto &amp; adornos (fills):</strong> Pequeñas respuestas melódicas colocadas justo cuando la melodía principal toma aire.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Boceto desnudo (melodía &amp; bajo)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. Arreglo completo de 4 capas</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Registros &amp; voicings</span>
        <span class="k-ratio-chip">Claridad vs. barro sonoro</span>
      </div>
      <h4>Por qué algunos arreglos suenan nítidos y otros confusos</h4>
      <ul class="k-physics-list">
        <li><strong>La ley de los armónicos (amplio abajo, cerrado arriba):</strong> Por debajo de <code>Do3 (C3)</code>, las terceras cerradas enturbian el grave (<em>Low-Interval Limit</em>). Reserva el grave para fundamentales, quintas y octavas, y coloca terceras, séptimas y extensiones en el registro medio y agudo.</li>
        <li><strong>Posición cerrada vs. posición abierta (drop-2):</strong> Bajar una octava la segunda nota desde arriba de un acorde cerrado abre al instante el espacio sonoro.</li>
        <li><strong>Complementariedad rítmica:</strong> Combina valores largos (colchones) con motivos cortos y precisos para evitar el enmascaramiento.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Confuso: terceras cerradas en el grave</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Nítido: voicing abierto bien escalonado</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Dinámica &amp; diálogo</span>
        <span class="k-ratio-chip">Call &amp; response • drop</span>
      </div>
      <h4>Mantener el interés de principio a fin</h4>
      <ul class="article-steps-list">
        <li><strong>Call &amp; response (pregunta / respuesta):</strong> El acompañamiento responde en los silencios de la voz principal.</li>
        <li><strong>Movimiento contrario &amp; contracanto:</strong> Una segunda línea melódica baja cuando la melodía sube, o se mueve durante una nota tenida.</li>
        <li><strong>La fuerza de retirarse (el «drop»):</strong> Quitar de repente casi todos los instrumentos durante un compás suele crear más impacto que añadir.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Call &amp; response (pregunta / respuesta)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Contrapunto en movimiento contrario</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Rearmonización &amp; lista de control</span>
        <span class="k-ratio-chip">Mismas notas, otro color</span>
      </div>
      <h4>Cambiar toda la emoción sin modificar ni una nota de la melodía</h4>
      <p>
        La <strong>rearmonización</strong> mantiene intacta la melodía mientras sustituye los acordes de debajo (p. ej., <code>Fmaj7 – Fm6 – Am9</code> en lugar de un simple <code>Do – Sol – Do</code>).
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Melodía sobre acordes sencillos (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ La misma melodía rearmonizada al estilo cine</button>
      </div>
      <div class="k-meta-box">
        <div><strong>5 preguntas clave para tus arreglos:</strong></div>
        <div>1. <strong>¿Quién tiene la palabra?</strong> Un solo elemento principal en primer plano cada vez.</div>
        <div>2. <strong>¿Dónde están las respiraciones?</strong> Coloca las respuestas en las pausas del canto.</div>
        <div>3. <strong>¿Está despejado el grave?</strong> Nada de terceras cerradas por debajo de <code>Do3 (C3)</code>.</div>
        <div>4. <strong>¿Contrastan de verdad estrofa y estribillo?</strong> Juega con la extensión de las octavas y la densidad.</div>
        <div>5. <strong>La prueba del botón de silencio:</strong> Si silenciar una pista no le quita nada a la canción, ¡dale un papel real o elimínala!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">A Orquestas &amp; grupos →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">A Cadencias &amp; armonía →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">A Física &amp; armónicos →</button>
      </div>
    </article>
  `;
},
  it: function renderArrangingReferenceHTML_IT() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Che cos’è l’arrangiamento?</span>
        <span class="k-ratio-chip">Bozza → brano completo</span>
      </div>
      <h4>L’arte di trasformare un’idea musicale in un universo sonoro vivo</h4>
      <p>
        Se la <strong>composizione</strong> è il progetto di una canzone (melodia, accordi base e testo), l’<strong>arrangiamento</strong> è tutta la sua architettura, l’illuminazione e la tavolozza dei colori: <em>Chi suona cosa, in quale momento, in quale ottava, con quale ritmo, quale dinamica e quale timbro?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Strumentazione &amp; timbri</strong>
          Scegliere quali strumenti o voci portano la melodia, il basso, il tappeto armonico e il ritmo, e come si fondono i loro timbri.
        </div>
        <div class="physics-fact-item">
          <strong>Forma &amp; drammaturgia</strong>
          Costruire l’arco emotivo da un’intro intima fino al ritornello, al bridge e al finale.
        </div>
        <div class="physics-fact-item">
          <strong>Registri &amp; voicing</strong>
          Distribuire le note dal grave profondo agli acuti cristallini così che ogni strumento respiri senza impastare l’insieme.
        </div>
        <div class="physics-fact-item">
          <strong>Dialogo, tessitura &amp; pause</strong>
          Decidere quando suonano tutti (<em>tutti</em>), quando uno strumento risponde nelle pause del canto e quando il vuoto crea il brivido.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Funzione &amp; impieghi</span>
        <span class="k-ratio-chip">Perché arrangiare?</span>
      </div>
      <h4>A cosa serve un arrangiamento e quando si usa?</h4>
      <p>
        La stessa canzone con gli stessi quattro accordi può diventare una <strong>ballad intima per pianoforte</strong>, un <strong>brano funk travolgente</strong>, un <strong>coro a cappella a quattro voci</strong> oppure un <strong>affresco orchestrale da cinema</strong>:
      </p>
      <ul class="article-steps-list">
        <li><strong>1. Guidare l’attenzione dell’orecchio:</strong> L’orecchio umano segue in modo cosciente solo <strong>2 o 3 piani sonori simultanei</strong>. Un buon arrangiamento lascia libero il registro medio per la voce o la melodia principale.</li>
        <li><strong>2. Tradurre l’emozione e lo stile:</strong> I tappeti d’archi portano calore e ampiezza, gli ottoni brevi danno impatto e una chitarra acustica crea intimità.</li>
        <li><strong>3. Evitare la fatica d’ascolto:</strong> Se tutti gli strumenti suonano fin dalla prima battuta, l’orecchio si satura subito. Aggiungere e togliere strati mantiene coinvolgenti ogni strofa e ogni ritornello.</li>
        <li><strong>4. Adattare la musica a un organico reale:</strong> Band, quartetto d’archi, coro SATB, big band o pianoforte solo: l’arrangiamento modella la scrittura sulle tessiture e sui musicisti presenti.</li>
        <li><strong>5. Curare le transizioni:</strong> Fill di batteria, discese di basso, crescendo e pause nette (<em>break</em>) collegano le sezioni con fluidità.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. I 4 piani sonori</span>
        <span class="k-ratio-chip">Ripartizione dei ruoli</span>
      </div>
      <h4>I 4 strati fondamentali di un arrangiamento nitido</h4>
      <ul class="k-physics-list">
        <li><strong>1. Primo piano (lead / melodia):</strong> Voce o strumento solista che racconta la storia principale.</li>
        <li><strong>2. Fondamenta (basso &amp; groove):</strong> Il basso posa la fondamentale armonica mentre batteria e percussioni ancorano la pulsazione.</li>
        <li><strong>3. Tappeto armonico (pad &amp; comping):</strong> Archi tenuti, cori, organo o accordi ritmici di chitarra/pianoforte al centro dello spettro.</li>
        <li><strong>4. Controcanto &amp; abbellimenti (fill):</strong> Piccole risposte melodiche inserite esattamente quando la melodia principale prende fiato.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Bozza nuda (melodia &amp; basso)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. Arrangiamento completo a 4 strati</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Registri &amp; voicing</span>
        <span class="k-ratio-chip">Chiarezza vs. impasto confuso</span>
      </div>
      <h4>Perché alcuni arrangiamenti suonano nitidi e altri fangosi</h4>
      <ul class="k-physics-list">
        <li><strong>La legge degli armonici (ampio in basso, stretto in alto):</strong> Sotto il <code>Do3 (C3)</code>, le terze strette sporcano il registro grave (<em>Low-Interval Limit</em>). Riserva i bassi a fondamentali, quinte e ottave, e colloca terze, settime ed estensioni nel registro medio e acuto.</li>
        <li><strong>Posizione stretta vs. posizione lata (drop-2):</strong> Abbassare di un’ottava la seconda nota dall’alto di un accordo stretto apre all’istante lo spazio sonoro.</li>
        <li><strong>Complementarità ritmica:</strong> Abbina valori lunghi (tappeti) a motivi brevi e precisi per evitare il mascheramento.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Confuso: terze strette nel grave</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Nitido: voicing aperto ben distribuito</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Dinamica &amp; dialogo</span>
        <span class="k-ratio-chip">Call &amp; response • drop</span>
      </div>
      <h4>Mantenere vivo l’interesse dall’inizio alla fine</h4>
      <ul class="article-steps-list">
        <li><strong>Call &amp; response (domanda / risposta):</strong> L’accompagnamento risponde nelle pause della voce principale.</li>
        <li><strong>Moto contrario &amp; controcanto:</strong> Una seconda linea melodica scende quando la melodia sale, oppure si muove durante una nota tenuta.</li>
        <li><strong>La forza del togliere (il «drop»):</strong> Togliere all’improvviso quasi tutti gli strumenti per una battuta crea spesso più impatto che aggiungere.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Call &amp; response (domanda / risposta)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Contrappunto per moto contrario</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Riarmonizzazione &amp; checklist</span>
        <span class="k-ratio-chip">Stesse note, altro colore</span>
      </div>
      <h4>Cambiare tutta l’emozione senza toccare una sola nota della melodia</h4>
      <p>
        La <strong>riarmonizzazione</strong> lascia intatta la melodia sostituendo gli accordi sottostanti (ad es. <code>Fmaj7 – Fm6 – Am9</code> al posto di un semplice <code>Do – Sol – Do</code>).
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Melodia su accordi semplici (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ La stessa melodia riarmonizzata in stile cinema</button>
      </div>
      <div class="k-meta-box">
        <div><strong>5 domande chiave per i tuoi arrangiamenti:</strong></div>
        <div>1. <strong>Chi ha la parola?</strong> Un solo elemento principale in primo piano alla volta.</div>
        <div>2. <strong>Dove sono i respiri?</strong> Colloca le risposte nelle pause del canto.</div>
        <div>3. <strong>Il grave è pulito?</strong> Niente terze strette sotto il <code>Do3 (C3)</code>.</div>
        <div>4. <strong>Strofa e ritornello contrastano davvero?</strong> Gioca con l’estensione delle ottave e la densità.</div>
        <div>5. <strong>La prova del tasto Mute:</strong> Se silenziare una traccia non toglie nulla al brano, dalle un ruolo vero oppure eliminala!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">Vai a Orchestre &amp; ensemble →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">Vai a Cadenze &amp; armonia →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">Vai a Fisica &amp; armonici →</button>
      </div>
    </article>
  `;
},
  pl: function renderArrangingReferenceHTML_PL() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Czym jest aranżacja?</span>
        <span class="k-ratio-chip">Szkic → Pełne brzmienie</span>
      </div>
      <h4>Sztuka zmieniania pomysłu muzycznego w żywą opowieść</h4>
      <p>
        Jeśli <strong>kompozycja</strong> to fundament i plan utworu (melodia, podstawowe akordy i tekst), to <strong>aranżacja</strong> jest całą architekturą wnętrza, oświetleniem i doborem barw: <em>Kto gra co, w którym momencie, w jakiej oktawie, z jakim rytmem, dynamiką i barwą?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Obsada i instrumentacja</strong>
          Wybór instrumentów lub głosów prowadzących melodię, bas, tło harmoniczne i puls rytmiczny oraz łączenie ich barw.
        </div>
        <div class="physics-fact-item">
          <strong>Forma i dramaturgia</strong>
          Budowanie napięcia od kameralnego wstępu przez zwrotkę aż po punkt kulminacyjny w refrenie i finał.
        </div>
        <div class="physics-fact-item">
          <strong>Rejestry i voicing</strong>
          Rozmieszczenie dźwięków od głębokiego basu po jasne góry tak, by każdy instrument miał własną przestrzeń.
        </div>
        <div class="physics-fact-item">
          <strong>Dialog, faktura i pauzy</strong>
          Decydowanie, kiedy grają wszyscy (<em>tutti</em>), kiedy pojedynczy instrument odpowiada w przerwach wokalu i kiedy cisza buduje emocje.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Cel i zastosowanie</span>
        <span class="k-ratio-chip">Po co aranżujemy?</span>
      </div>
      <h4>Do czego służy aranżacja i kiedy się ją stosuje?</h4>
      <p>
        Ta sama piosenka oparta na czterech akordach może zabrzmieć jako <strong>intymna ballada fortepianowa</strong>, <strong>energetyczny funk</strong>, <strong>czterogłosowy chór a cappella</strong> albo <strong>epicka muzyka filmowa</strong>:
      </p>
      <ul class="article-steps-list">
        <li><strong>1. Kierowanie uwagi słuchacza:</strong> Ludzkie ucho potrafi świadomie śledzić maksymalnie <strong>2–3 jednoczesne plany muzyczne</strong>. Dobra aranżacja robi miejsce w środkowym paśmie dla głównej melodii.</li>
        <li><strong>2. Przekładanie emocji i stylu:</strong> Smyczki dają ciepło i przestrzeń, krótkie akcenty dęte (<em>brass stabs</em>) dodają energii, a gitara akustyczna tworzy bliskość.</li>
        <li><strong>3. Chronienie ucha przed znużeniem:</strong> Gdy wszystkie instrumenty grają bez przerwy od pierwszego taktu, słuchacz szybko się męczy. Stopniowe dokładanie i odejmowanie warstw utrzymuje świeżość.</li>
        <li><strong>4. Dopasowanie do konkretnego składu:</strong> Zespół szkolny, kwartet smyczkowy, chór SATB, big-band czy solo na gitarze — aranżacja dostosowuje utwór do dostępnych wykonawców.</li>
        <li><strong>5. Klej muzyczny i przejścia:</strong> Przedtakty, przejścia perkusyjne, pochody basu, crescenda i zatrzymania (<em>breaks</em>) spajają części utworu w jedną całość.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Model 4 warstw</span>
        <span class="k-ratio-chip">Podział ról</span>
      </div>
      <h4>4 filary przejrzystej aranżacji</h4>
      <ul class="k-physics-list">
        <li><strong>1. Plan pierwszy (Lead / Melodia):</strong> Wokal lub instrument solowy niosący główny temat.</li>
        <li><strong>2. Fundament (Bas i Groove):</strong> Bas określa prymę harmonii, a perkusja buduje puls rytmiczny.</li>
        <li><strong>3. Poduszka harmoniczna (Pad i Comping):</strong> Długie nuty smyczków, chóru lub rytmiczny akompaniament gitary/pianina w średnicy.</li>
        <li><strong>4. Kontrapunkt i dopowiedzenia (Fills / Ear Candy):</strong> Krótkie motywy pojawiające się dokładnie tam, gdzie główna melodia bierze oddech.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Surowy szkic (melodia i bas)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. Pełna aranżacja 4-warstwowa</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Rejestry i voicing</span>
        <span class="k-ratio-chip">Przejrzystość zamiast mułu</span>
      </div>
      <h4>Dlaczego jedne aranżacje brzmią krystalicznie, a inne „muliście”?</h4>
      <ul class="k-physics-list">
        <li><strong>Zasada alikwotów (Na dole szeroko, u góry gęsto):</strong> Poniżej <code>C3</code> ciasne tercje brzmią ciężko i mętnie (<em>Low-Interval Limit</em>). W dole zostaw prymy, kwinty i oktawy, a tercje, septymy i rozszerzenia umieść wyżej.</li>
        <li><strong>Układ skupiony vs rozległy (Drop-2):</strong> Przeniesienie drugiego dźwięku od góry o oktawę w dół natychmiast otwiera przestrzeń akordu.</li>
        <li><strong>Podział rytmiczny:</strong> Instrumenty w podobnym rejestrze powinny grać różnymi wartościami rytmicznymi (np. długie tło smyczków + krótkie szesnastki gitary).</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Muliście: Ciasne tercje nisko w basie</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Przejrzyście: Otwarty voicing studyjny</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Napięcie i dialog</span>
        <span class="k-ratio-chip">Call &amp; Response • Drop</span>
      </div>
      <h4>Jak utrzymać uwagę słuchacza przez cały utwór</h4>
      <ul class="article-steps-list">
        <li><strong>Call &amp; Response (Zawołanie i odpowiedź):</strong> Instrument odpowiada w pauzach na końcu frazy wokalnej.</li>
        <li><strong>Ruch przeciwny i kontramelodia:</strong> Drugi głos opada, gdy główna melodia wznosi się, albo porusza się podczas długiej nuty wokalu.</li>
        <li><strong>Siła odejmowania („The Drop”):</strong> Nagłe wyciszenie większości ścieżek na jeden takt często daje większe wrażenie niż dodanie kolejnych instrumentów.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Call &amp; Response (dialog w pauzie)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Kontrapunkt w ruchu przeciwnym</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Reharmonizacja i lista kontrolna</span>
        <span class="k-ratio-chip">Te same nuty, nowy klimat</span>
      </div>
      <h4>Ta sama melodia w zupełnie nowej szacie harmonicznej</h4>
      <p>
        <strong>Reharmonizacja</strong> pozostawia melodię bez zmian, ale wymienia akordy pod spodem (np. <code>Fmaj7 – Fm6 – Am9</code> zamiast prostego <code>C – G – C</code>).
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Melodia na prostych trójdźwiękach (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ Ta sama melodia z filmową reharmonizacją</button>
      </div>
      <div class="k-meta-box">
        <div><strong>5 pytań kontrolnych do własnej aranżacji:</strong></div>
        <div>1. <strong>Kto ma teraz głos?</strong> W każdej chwili tylko jeden element powinien być na pierwszym planie.</div>
        <div>2. <strong>Gdzie są oddechy?</strong> Umieszczaj dopowiedzenia w pauzach głównej melodii.</div>
        <div>3. <strong>Czy dół pasma jest czysty?</strong> Unikaj ciasnych tercji poniżej <code>C3</code>.</div>
        <div>4. <strong>Czy zwrotka i refren wyraźnie się różnią?</strong> Różnicuj szerokość rejestrów i gęstość rytmu.</div>
        <div>5. <strong>Test wyciszenia (Mute Test):</strong> Jeśli po wyciszeniu ścieżki niczego nie brakuje, nadaj jej wyraźną funkcję lub odważnie ją usuń!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">Do Orkiestr i Zespołów →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">Do Kadencji i Harmonii →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">Do Fizyki i Alikwotów →</button>
      </div>
    </article>
  `;
},
  cs: function renderArrangingReferenceHTML_CS() {
  return `
    <!-- 1. What Is Arranging? -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Co je aranžování?</span> <span class="k-ratio-chip">Od náčrtu k celku</span>
      </div>
      <h4>Umění postavit z nápadu plnokrevný zvukový zážitek</h4>
      <p>
        Když je <strong>kompozice</strong> půdorys písně (tedy melodie, základní akordy a text na jednoduchém listu papíru), je <strong>aranžmá</strong> celá architektura, uspořádání prostoru, osvětlení a barvy: <em>Kdo hraje kdy a co, ve které oktávě, s jakým rytmem, dynamikou a barvou zvuku?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Obsazení a instrumentace</strong> Které nástroje nebo hlasy převezmou melodii, bas, harmonickou výplň a rytmus – a jak se jejich barvy zvuku (témbry) kombinují?
        </div>
        <div class="physics-fact-item">
          <strong>Forma a oblouk napětí</strong> Jak skladba roste od intimního úvodu přes sloku a pre-chorus až k velkému refrénu, bridgi a závěru?
        </div>
        <div class="physics-fact-item">
          <strong>Rejstřík a voicing</strong> Jak rozložit tóny od hlubokého basu po třpytivé výšky přes celé frekvenční spektrum, aby měl každý nástroj kde dýchat?
        </div>
        <div class="physics-fact-item">
          <strong>Dialog, textura a pauzy</strong> Kdy hrají všichni společně (<em>tutti</em>), kdy v pauzách zpěvu odpovídá jediný nástroj a kdy vyvolá husí kůži ticho?
        </div>
      </div>
    </article>

    <!-- 2. Purpose & Applications -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Účel a využití</span> <span class="k-ratio-chip">Proč se aranžuje</span>
      </div>
      <h4>K čemu aranžmá slouží – a kde se v hudbě používá?</h4>
      <p>
        Tatáž píseň s přesně stejnými čtyřmi akordy může zaznít jako <strong>křehká klavírní balada</strong>, <strong>ženoucí se funk</strong>, <strong>čtyřhlasá sborová úprava a cappella</strong> nebo jako <strong>epický filmový orchestr</strong>. O stylu, emoci a účinku rozhoduje teprve aranžmá:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Vést pozornost a udělat místo hlavnímu sdělení:</strong> Lidský sluch dokáže vědomě sledovat nanejvýš <strong>2 až 3 hudební vrstvy současně</strong>. Dobré aranžmá uvolní hlavní melodii (nebo zpěvu) místo uprostřed, místo aby ji pohřbilo pod deseti soupeřícími stopami.
        </li>
        <li>
          <strong>2. Přeložit emoce a charakter žánru:</strong> Teplé smyčcové plochy vytvářejí šíři a touhu, krátké vstupy dechů (<em>brass stabs</em>) dodají úder, vybrnkávaná akustická kytara intimní blízkost.
        </li>
        <li>
          <strong>3. Předejít únavě sluchu („princip cibule“):</strong> Kdyby všechny nástroje hrály nepřetržitě od první sekundy do konce, ucho by mělo po 30 sekundách dost. Aranžovat znamená cíleně vrstvy přidávat a zase ubírat, aby druhá sloka nebo poslední refrén mohly ještě překvapit.
        </li>
        <li>
          <strong>4. Ušít hudbu na míru konkrétnímu obsazení:</strong> Ať je to školní kapela, smyčcový kvartet, sbor (SATB), big band, orchestr nebo sólová kytara – při aranžování se píseň přenese přesně na dostupné nástroje, jejich rozsahy a silné stránky spoluhráčů.
        </li>
        <li>
          <strong>5. Utvářet přechody a hudební „lepidlo“:</strong> Předtaktí, bicí přechody, stoupající bas, gradace (<em>crescendo / swells</em>) nebo náhlá zastavení (<em>breaky</em>) spojují sloku a refrén tak organicky, že každá změna působí nevyhnutelně.
        </li>
      </ul>
    </article>

    <!-- 3. The 4 Musical Layers -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Model 4 vrstev</span> <span class="k-ratio-chip">Rozdělení rolí</span>
      </div>
      <h4>4 stavební kameny každého průzračného aranžmá</h4>
      <p>
        Ať je to popová produkce, jazzové combo nebo symfonický orchestr – skoro každé povedené aranžmá rozděluje nástroje do <strong>čtyř jasně oddělených oblastí</strong>:
      </p>
      <ul class="k-physics-list">
        <li><strong>1. Lead / hlavní linka (popředí):</strong> Zpěv nebo sólový nástroj. Nese melodii a citové vedení. Všechno ostatní slouží této lince.</li>
        <li><strong>2. Základ (bas a groove):</strong> Bas (baskytara, kontrabas, tuba, levá ruka klavíru) a bicí/perkuse splývají v rytmickou a harmonickou půdu. Bas přitom svým nejhlubším tónem určuje, jak vnímáme celý akord nad ním!</li>
        <li><strong>3. Harmonická výplň (pad a comping):</strong> Držené smyčce, sbory, varhany a syntezátorové plochy nebo rytmický doprovod kytary či klavíru vyplňují harmonickým teplem střední polohu.</li>
        <li><strong>4. Protimelodie, ozdoby a „ear candy“ (vyhrávky a kontrapunkt):</strong> Malé melodické odpovědi, vysoké lesklé body nebo krátké vstupy – skoro vždy přesně tam, kde se hlavní melodie právě nadechuje.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Holý náčrt (jen melodie a základní tón)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. Hotové aranžmá (groove + bas + výplň + vyhrávka)</button>
      </div>
    </article>

    <!-- 4. Register, Voicings & Frequency Separation -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Rejstříky a voicingy</span> <span class="k-ratio-chip">Jasno místo bláta</span>
      </div>
      <h4>Proč některá aranžmá znějí křišťálově čistě – a jiná „blátivě“</h4>
      <p>
        Nejčastější začátečnická chyba při aranžování: klavír, kytara i smyčce hrají současně plné akordy v přesně stejné střední oktávě (<code>C3–C4</code>). Vyšší harmonické tóny se překrývají a zakrývají hlas.
      </p>
      <ul class="k-physics-list">
        <li><strong>Pravidlo harmonických tónů (dole široce, nahoře těsně):</strong> V hlubokém rejstříku pod <code>C3</code> padají blízké tóny pro naše ucho do téže frekvenční skupiny (kritická šířka pásma). Těsné tercie nebo sekundy v base proto hned znějí kalně a duní (<em>low interval limit</em>). Do sklepa tedy patří jen <strong>základní tóny, oktávy a kvinty</strong> – zatímco tercie, septimy a tenze (<code>9, 11, 13</code>) září ve střední poloze a ve výškách!</li>
        <li><strong>Úzká harmonie (close voicing) vs. široká harmonie (open / drop 2 voicing):</strong> Když u septakordu v úzké harmonii posuneš druhý nejvyšší tón o oktávu níž (<em>drop 2</em>), akord se hned otevře do šířky a zní teple a průzračně pro dechovou, smyčcovou nebo sborovou sazbu.</li>
        <li><strong>Rytmická dělba práce:</strong> Když dva nástroje hrají v podobném rejstříku, měly by se rytmicky doplňovat – např. smyčcová plocha drží klidné celé noty, zatímco akustická kytara přidává krátké šestnáctinové akcenty.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Blátivě: těsné tercie hluboko v base</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Křišťálově: otevřený studiový voicing (dole široce, nahoře barevně)</button>
      </div>
    </article>

    <!-- 5. Tension Over Time: Call & Response, Counterpoint & Drops -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Napětí a dialog</span> <span class="k-ratio-chip">Call &amp; response • drop</span>
      </div>
      <h4>Jak udržet píseň živou po dobu 3–4 minut</h4>
      <ul class="article-steps-list">
        <li>
          <strong>Call &amp; response (otázka a odpověď):</strong> Když má zpěv na konci řádku dvě doby pauzu, odpoví přesně v této mezeře malý motiv dechů, kytary nebo klavíru. Nástroje nehrají proti sobě, ale vedou rozhovor.
        </li>
        <li>
          <strong>Protisměrné vedení hlasů (kontrapunkt / protimelodie):</strong> Dobrý vedlejší hlas neběží tvrdošíjně paralelně s hlavní melodií, ale pohybuje se <em>opačně</em> (když melodie stoupá, protihlas klesá) nebo drží klidné tóny, zatímco melodie skáče.
        </li>
        <li>
          <strong>Síla vynechání (princip „dropu“):</strong> Nejúčinnější okamžik aranžmá často nevznikne <em>větším</em> počtem nástrojů, ale náhlým <strong>prořídnutím</strong> – třeba když na začátku druhé sloky nebo před posledním refrénem zůstanou najednou jen bas a zpěv, než kapela znovu naplno nastoupí.
        </li>
        <li>
          <strong>Otevření rejstříku v refrénu:</strong> Když jde bas v refrénu o oktávu níž a současně přibude vysoký hlas v oktávě nebo jasné činely, zvukový obraz se rozšíří jako panorama.
        </li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Call &amp; response (melodie volá, doprovod odpovídá)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Protisměrný kontrapunkt (hlasy se otevírají)</button>
      </div>
    </article>

    <!-- 6. Reharmonization & 5-Point Checklist -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Reharmonizace a kontrola v praxi</span> <span class="k-ratio-chip">Nové světlo na stejných tónech</span>
      </div>
      <h4>Tatáž melodie v úplně novém harmonickém hávu</h4>
      <p>
        Jedním z nejmocnějších nástrojů aranžování je <strong>reharmonizace</strong>: melodie zůstává tón po tónu stejná, ale vymění se akordy pod ní – např. místo prostého <code>C dur (I)</code> zazní teplý <code>Fmaj7 (IVmaj7)</code>, teskný <code>Fm6 (iv6)</code> nebo <code>Am9 (vi9)</code>. Tatáž melodie hned vypráví jiný citový příběh.
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Melodie (E–D–C) nad prostým dur (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ Přesně stejná melodie filmově reharmonizovaná</button>
      </div>
      <div class="k-meta-box">
        <div><strong>Kontrolní seznam 5 otázek pro každé vlastní aranžmá:</strong></div>
        <div>1. <strong>Kdo má právě slovo?</strong> V plném světle by měl v každém okamžiku stát nanejvýš <em>jeden</em> prvek.</div>
        <div>2. <strong>Kde jsou místa na nádech?</strong> Vyhrávky a protimelodie umisťuj cíleně do pauz hlavní melodie.</div>
        <div>3. <strong>Je oblast hlubokých tónů čistá?</strong> Pod <code>C3</code> nevrstvi těsné tercie – tam vládnou základní tón, kvinta a oktáva.</div>
        <div>4. <strong>Je hned slyšet rozdíl mezi slokou a refrénem?</strong> Využij kontrasty ve výšce rejstříku, rytmu a počtu nástrojů.</div>
        <div>5. <strong>Zkouška ztlumením (mute test):</strong> Zkus jednu stopu ztlumit. Když písni nic nechybí, byla to jen vycpávka – dej jí jasný úkol, nebo ji odvážně vynech!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">Na orchestr a kapely →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">Na kadence a harmonii →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">Na fyziku a harmonické tóny →</button>
      </div>
    </article>
  `;
},
  tr: function renderArrangingReferenceHTML_TR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Düzenleme (aranjman) nedir?</span>
        <span class="k-ratio-chip">Taslak → tam parça</span>
      </div>
      <h4>Bir müzik fikrini yaşayan bir ses evrenine dönüştürme sanatı</h4>
      <p>
        <strong>Besteleme</strong> bir şarkının taslağıysa (melodi, temel akorlar ve sözler), <strong>düzenleme (aranjman)</strong> onun tüm mimarisi, ışıklandırması ve renk paletidir: <em>Kim, neyi, ne zaman, hangi oktavda, hangi ritimle, hangi dinamikle ve hangi tınıyla çalacak?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Çalgılama &amp; tınılar</strong>
          Melodiyi, bası, armonik halıyı ve ritmi hangi çalgıların veya seslerin taşıyacağını ve tınılarının nasıl kaynaşacağını seçmek.
        </div>
        <div class="physics-fact-item">
          <strong>Form &amp; dramatik akış</strong>
          Samimi bir girişten nakarata, köprüye ve finale kadar duygusal yayı kurmak.
        </div>
        <div class="physics-fact-item">
          <strong>Ses bölgeleri &amp; voicing</strong>
          Her çalgının birbirini boğmadan nefes alabilmesi için notaları derin pesten kristal tizlere dağıtmak.
        </div>
        <div class="physics-fact-item">
          <strong>Diyalog, doku &amp; suslar</strong>
          Herkesin ne zaman birlikte çalacağına (<em>tutti</em>), vokal boşluklarında hangi çalgının yanıt vereceğine ve sessizliğin nerede tüyleri ürperteceğine karar vermek.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. İşlev &amp; kullanım alanları</span>
        <span class="k-ratio-chip">Neden aranjman yapılır?</span>
      </div>
      <h4>Bir düzenleme ne işe yarar ve nerede kullanılır?</h4>
      <p>
        Aynı dört akorlu aynı şarkı, <strong>samimi bir piyano baladı</strong>, <strong>coşkulu bir funk parçası</strong>, <strong>dört sesli a cappella koro</strong> ya da <strong>sinematik bir orkestra tablosu</strong> haline gelebilir:
      </p>
      <ul class="article-steps-list">
        <li><strong>1. Kulağın dikkatini yönlendirmek:</strong> İnsan kulağı aynı anda bilinçli olarak yalnızca <strong>2 veya 3 ses katmanını</strong> takip edebilir. İyi bir düzenleme orta bölgeyi vokal veya ana melodi için açık bırakır.</li>
        <li><strong>2. Duyguyu ve stili yansıtmak:</strong> Yaylı halıları sıcaklık ve genişlik katar, kısa bakır vuruşları vuruculuk verir, akustik gitar ise samimiyet yaratır.</li>
        <li><strong>3. Dinleme yorgunluğunu önlemek:</strong> Tüm çalgılar ilk ölçüden itibaren çalarsa kulak çabucak doyar. Katman ekleyip çıkarmak her kıtayı ve nakaratı canlı tutar.</li>
        <li><strong>4. Müziği gerçek bir kadroya uyarlamak:</strong> Grup, yaylı dörtlüsü, SATB koro, big band veya solo piyano: düzenleme yazıyı eldeki çalgıların ve müzisyenlerin aralığına göre şekillendirir.</li>
        <li><strong>5. Geçişleri özenle işlemek:</strong> Davul geçişleri, bas inişleri, kreşendolar ve keskin duruşlar (<em>break</em>) bölümleri akıcıca birbirine bağlar.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. 4 ses katmanı</span>
        <span class="k-ratio-chip">Rol paylaşımı</span>
      </div>
      <h4>Berrak bir düzenlemenin 4 temel katmanı</h4>
      <ul class="k-physics-list">
        <li><strong>1. Ön plan (lead / melodi):</strong> Ana hikâyeyi anlatan vokal veya solo çalgı.</li>
        <li><strong>2. Temel (bas &amp; groove):</strong> Bas gitar/kontrbas armonik kökü kurarken bateri ve vurmalılar nabzı sabitler.</li>
        <li><strong>3. Armonik halı (pad &amp; eşlik):</strong> Spektrumun ortasında uzayan yaylılar, korolar, org veya ritmik gitar/piyano akorları.</li>
        <li><strong>4. Karşı ezgi &amp; süslemeler (fill):</strong> Tam ana melodi nefes aldığında araya giren küçük melodik yanıtlar.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Yalın taslak (melodi &amp; bas)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. 4 katmanlı tam düzenleme</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Ses bölgeleri &amp; voicing</span>
        <span class="k-ratio-chip">Berraklık vs. bulanık yığılma</span>
      </div>
      <h4>Bazı düzenlemeler neden berrak, bazıları çamurlu duyulur?</h4>
      <ul class="k-physics-list">
        <li><strong>Doğuşkanlar yasası (altta geniş, üstte sıkı):</strong> <code>Do3 (C3)</code> altında dar üçlüler pes bölgeyi bulandırır (<em>Low-Interval Limit</em>). Pesleri kök seslere, beşlilere ve oktavlara ayır; üçlüleri, yedilileri ve uzantıları orta ve tiz bölgeye yerleştir.</li>
        <li><strong>Kapalı konum vs. açık konum (drop-2):</strong> Sıkı bir akorun üstten ikinci notasını bir oktav aşağı indirmek ses alanını anında ferahlatır.</li>
        <li><strong>Ritmik tamamlayıcılık:</strong> Maskelemeyi önlemek için uzun değerleri (pad) kısa, net motiflerle eşleştir.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Bulanık: peste dar üçlüler</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Berrak: dengeli açık voicing</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Dinamik &amp; diyalog</span>
        <span class="k-ratio-chip">Çağrı-yanıt • drop</span>
      </div>
      <h4>İlgiyi baştan sona canlı tutmak</h4>
      <ul class="article-steps-list">
        <li><strong>Çağrı &amp; yanıt (Call &amp; response):</strong> Eşlik, ana sesin boşluklarında yanıt verir.</li>
        <li><strong>Ters hareket &amp; karşı ezgi:</strong> İkinci bir melodik çizgi ana melodi yükselirken iner ya da uzun tutulan bir nota sırasında hareket eder.</li>
        <li><strong>Eksiltmenin gücü («drop»):</strong> Bir ölçülüğüne neredeyse tüm çalgıları aniden çekmek çoğu zaman yeni bir şey eklemekten daha büyük etki yaratır.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Çağrı &amp; yanıt (soru / cevap)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Ters hareketli kontrpuan</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Yeniden armonize etme &amp; kontrol listesi</span>
        <span class="k-ratio-chip">Aynı notalar, başka renk</span>
      </div>
      <h4>Melodinin tek notasına dokunmadan tüm duyguyu değiştirmek</h4>
      <p>
        <strong>Yeniden armonize etme (reharmonizasyon)</strong>, alttaki akorları değiştirirken melodiyi aynen korur (ör. basit bir <code>Do – Sol – Do</code> yerine <code>Fmaj7 – Fm6 – Am9</code>).
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Basit akorlar üzerinde melodi (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ Sinematik yeniden armonize edilmiş aynı melodi</button>
      </div>
      <div class="k-meta-box">
        <div><strong>Düzenlemelerin için 5 kilit soru:</strong></div>
        <div>1. <strong>Söz kimde?</strong> Aynı anda ön planda yalnızca tek bir ana öğe olsun.</div>
        <div>2. <strong>Nefes boşlukları nerede?</strong> Yanıtları vokalin durduğu anlara yerleştir.</div>
        <div>3. <strong>Pes bölge temiz mi?</strong> <code>Do3 (C3)</code> altında dar üçlü olmasın.</div>
        <div>4. <strong>Kıta ile nakarat gerçekten ayrışıyor mu?</strong> Oktav genişliği ve yoğunlukla oyna.</div>
        <div>5. <strong>Mute (susturma) tuşu testi:</strong> Bir kanalı susturduğunda parça hiçbir şey kaybetmiyorsa ona gerçek bir rol ver ya da çıkar!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">Orkestralar &amp; Topluluklara git →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">Kadanslar &amp; Armoniye git →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">Fizik &amp; Doğuşkanlara git →</button>
      </div>
    </article>
  `;
},
  uk: function renderArrangingReferenceHTML_UK() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Що таке аранжування?</span>
        <span class="k-ratio-chip">Ескіз → Повне звучання</span>
      </div>
      <h4>Мистецтво перетворювати музичну ідею на живий звуковий простір</h4>
      <p>
        Якщо <strong>композиція</strong> — це креслення пісні (мелодія, базові акорди й текст), то <strong>аранжування</strong> — це вся архітектура, освітлення та палітра барв: <em>Хто, що й коли грає, у якій октаві, з яким ритмом, динамікою та тембром?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Інструментовка й тембри</strong>
          Вибір інструментів або голосів для мелодії, баса, гармонічної подушки й ритму та поєднання їхніх барв.
        </div>
        <div class="physics-fact-item">
          <strong>Форма і драматургія</strong>
          Побудова емоційної дуги від камерного вступу через куплет до кульмінації у приспіві та фіналу.
        </div>
        <div class="physics-fact-item">
          <strong>Регістри й войсинг</strong>
          Розподіл нот від глибокого баса до прозорих верхів, щоб кожен інструмент мав власний простір без гудіння.
        </div>
        <div class="physics-fact-item">
          <strong>Діалог, фактура і паузи</strong>
          Коли звучать усі разом (<em>tutti</em>), коли один інструмент відповідає в паузах вокалу, а коли тиша викликає мурашки.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Призначення та сфери застосування</span>
        <span class="k-ratio-chip">Навіщо аранжувати?</span>
      </div>
      <h4>Для чого потрібне аранжування і де воно використовується?</h4>
      <p>
        Одна й та сама пісня з тими самими чотирма акордами може прозвучати як <strong>ніжна фортепіанна балада</strong>, <strong>драйвовий фанк</strong>, <strong>чотириголосний хор a cappella</strong> або <strong>епічний саундтрек</strong>:
      </p>
      <ul class="article-steps-list">
        <li><strong>1. Керування увагою слухача:</strong> Вухо людини свідомо відстежує щонайбільше <strong>2–3 одночасні музичні плани</strong>. Гарне аранжування звільняє середній регістр для головної мелодії чи голосу.</li>
        <li><strong>2. Передача емоцій і стилю:</strong> Струнні педи дають тепло й простір, короткі духові акценти (<em>brass stabs</em>) — енергію, а акустична гітара — камерну близькість.</li>
        <li><strong>3. Захист від втоми вуха:</strong> Якщо всі інструменти грають без зупинки з першого такту, слух швидко втомлюється. Пошарове додавання і зняття партій тримає інтерес до останньої ноти.</li>
        <li><strong>4. Адаптація під реальний склад:</strong> Шкільний гурт, струнний квартет, хор SATB, біг-бенд чи соло-фортепіано — аранжування підлаштовує твір під конкретних виконавців та їхні діапазони.</li>
        <li><strong>5. Музичний «клей» і переходи:</strong> Затакти, барабанні брейки, басові ходи та наростання органічно з’єднують частини пісні.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Модель 4 шарів</span>
        <span class="k-ratio-chip">Розподіл ролей</span>
      </div>
      <h4>4 будівельні блоки прозорого аранжування</h4>
      <ul class="k-physics-list">
        <li><strong>1. Передній план (Lead / Мелодія):</strong> Вокал або сольний інструмент, що веде головну лінію.</li>
        <li><strong>2. Фундамент (Бас і Грув):</strong> Бас задає основний тон гармонії, а ударні тримають ритмічну пульсацію.</li>
        <li><strong>3. Гармонічна подушка (Pad &amp; Comping):</strong> Струнні, хор, орган або ритмічний акомпанемент гітари/клавішних у середині спектра.</li>
        <li><strong>4. Контрапункт і підголоски (Fills / Ear Candy):</strong> Короткі мелодійні відповіді саме там, де головна мелодія бере подих.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Простий ескіз (лише мелодія і бас)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. Повне 4-шарове аранжування</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Регістри та войсинг</span>
        <span class="k-ratio-chip">Прозорість замість каші</span>
      </div>
      <h4>Чому одні аранжування звучать кришталево чисто, а інші — «кашоподібно»</h4>
      <ul class="k-physics-list">
        <li><strong>Правило обертонів (Унизу широко, угорі щільно):</strong> Нижче <code>C3</code> тісні терції звучать глухо й важко (<em>Low-Interval Limit</em>). Залишайте в басу основні тони, квінти й октави, а терції, септими й надбудови розміщуйте вище.</li>
        <li><strong>Тісне vs широке розташування (Drop-2):</strong> Перенесення другого зверху звука акорду на октаву вниз миттєво відкриває широкий кінематографічний простір.</li>
        <li><strong>Ритмічний розподіл:</strong> Інструменти в сусідніх регістрах мають доповнювати один одного ритмічно (довгі педи + короткі шістнадцяті).</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Каша: Тісні терції низько в басу</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Чисто: Відкритий студійний войсинг</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Динаміка і діалог</span>
        <span class="k-ratio-chip">Call &amp; Response • Drop</span>
      </div>
      <h4>Як втримати увагу слухача протягом усього твору</h4>
      <ul class="article-steps-list">
        <li><strong>Call &amp; Response (Поклик і відповідь):</strong> Інструмент відповідає у паузі після вокальної фрази.</li>
        <li><strong>Протилежний рух і контрамелодія:</strong> Другий голос рухається назустріч мелодії або оживає, поки мелодія тримає довгу ноту.</li>
        <li><strong>Сила віднімання («The Drop»):</strong> Раптове розрідження фактури на один-два такти часто створює сильніший ефект, ніж додавання нових доріжок.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Call &amp; Response (діалог у паузі)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Контрапункт у протилежному русі</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Регармонізація та чек-лист</span>
        <span class="k-ratio-chip">Ті самі ноти, нове світло</span>
      </div>
      <h4>Та сама мелодія в абсолютно новому гармонічному вбранні</h4>
      <p>
        <strong>Регармонізація</strong> залишає мелодію незмінною, але оновлює акорди під нею (наприклад, <code>Fmaj7 – Fm6 – Am9</code> замість простого <code>C – G – C</code>).
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Мелодія на простих тризвуках (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ Та сама мелодія з кінематографічною гармонією</button>
      </div>
      <div class="k-meta-box">
        <div><strong>5 контрольних запитань для власного аранжування:</strong></div>
        <div>1. <strong>Хто зараз головний?</strong> У кожен момент часу лише один елемент має бути у центрі уваги.</div>
        <div>2. <strong>Де місця для подиху?</strong> Розміщуйте підголоски в паузах головної мелодії.</div>
        <div>3. <strong>Чи чистий низький регістр?</strong> Уникайте тісних терцій нижче <code>C3</code>.</div>
        <div>4. <strong>Чи відчувається контраст між куплетом і приспівом?</strong> Змінюйте ширину регістру та щільність ритму.</div>
        <div>5. <strong>Тест кнопки Mute:</strong> Якщо після вимкнення доріжки пісня нічого не втратила — дайте їй чітку роль або сміливо приберіть!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">До Оркестрів і Гуртів →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">До Каденцій і Гармонії →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">До Фізики й Обертонів →</button>
      </div>
    </article>
  `;
},
  ur: function renderArrangingReferenceHTML_UR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. ارینجنگ (ترتیبِ موسیقی) کیا ہے؟</span>
        <span class="k-ratio-chip">خاکہ ← مکمل شاہکار</span>
      </div>
      <h4>ایک سادہ دھن کو جاندار موسیقی کے منظرنامے میں بدلنے کا فن</h4>
      <p>
        اگر <strong>کمپوزیشن</strong> کسی گیت کا بنیادی نقشہ ہے (یعنی دھن، بنیادی کورڈز اور بول)، تو <strong>ارینجنگ (Arrangement)</strong> اس کی مکمل عمارت، روشنی اور رنگوں کی ترتیب ہے: <em>کون سا ساز کب، کس آکٹیو میں، کس ردھم، نرمی یا طاقت اور کس رنگ کے ساتھ بجے گا؟</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>سازوں کا انتخاب (Instrumentation)</strong>
          یہ طے کرنا کہ کون سے ساز یا آوازیں مرکزی دھن، باس، ہارمونی اور ردھم سنبھالیں گی۔
        </div>
        <div class="physics-fact-item">
          <strong>ساخت اور جذباتی سفر (Form &amp; Arc)</strong>
          پرسکون آغاز (Intro) سے لے کر مصرعے، کورس (Chorus) اور اختتام تک جوش و جذبے کا سفر بنانا۔
        </div>
        <div class="physics-fact-item">
          <strong>رجسٹر اور وائسنگ (Voicing)</strong>
          گہرے باس سے لے کر چمکتی ہوئی اونچی تانوں تک سُروں کو اس طرح پھیلانا کہ ہر ساز صاف سنائی دے۔
        </div>
        <div class="physics-fact-item">
          <strong>مکالمہ اور وقفے (Dialogue &amp; Space)</strong>
          کب سب ایک ساتھ بجیں (<em>Tutti</em>)، کب گلوکار کے وقفے میں کوئی ساز جواب دے اور کب خاموشی اثر پیدا کرے۔
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. مقصد اور استعمال</span>
        <span class="k-ratio-chip">ارینجنگ کیوں کی جاتی ہے؟</span>
      </div>
      <h4>ارینجنگ کس کام آتی ہے اور اسے موسیقی میں کہاں استعمال کیا جاتا ہے؟</h4>
      <p>
        ایک ہی گیت اپنے انہی چار کورڈز کے ساتھ <strong>پیانو بیلڈ</strong>، <strong>فنک گروو</strong>، <strong>چار آوازوں کا کوائر</strong> یا <strong>فلمی آرکسٹرا</strong> بن سکتا ہے:
      </p>
      <ul class="article-steps-list">
        <li><strong>1. سننے والے کی توجہ مرکوز رکھنا:</strong> انسانی کان بیک وقت صرف <strong>2 سے 3 موسیقی کی تہوں</strong> پر شعوری توجہ دے سکتا ہے۔ اچھی ارینجنگ مرکزی دھن کے لیے جگہ صاف رکھتی ہے۔</li>
        <li><strong>2. جذبات اور انداز کو اجاگر کرنا:</strong> اسٹرنگز کے لمبے سُر وسعت اور نرمی دیتے ہیں، براس (Brass) توانائی بھرتے ہیں اور اکیلا گٹار قربت کا احساس دیتا ہے۔</li>
        <li><strong>3. کانوں کی تھکن روکنا:</strong> اگر تمام ساز پہلے سیکنڈ سے آخر تک مسلسل بجتے رہیں تو کان جلد تھک جاتے ہیں۔ تہوں کو مرحلہ وار جوڑنا اور کم کرنا دلچسپی برقرار رکھتا ہے۔</li>
        <li><strong>4. دستیاب سازوں کے مطابق ڈھالنا:</strong> چاہے اسکول بینڈ ہو، اسٹرنگ کوارٹیٹ، کوائر (SATB) یا سولو پیانو — ارینجنگ موسیقی کو موجودہ سازوں کی رینج کے مطابق ڈھالتی ہے۔</li>
        <li><strong>5. حصوں کو جوڑنا (Transitions):</strong> ڈرم فلز، باس لائنز اور وقفے گیت کے حصوں کو فطری طور پر جوڑتے ہیں۔</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. چار تہوں کا ماڈل</span>
        <span class="k-ratio-chip">کرداروں کی تقسیم</span>
      </div>
      <h4>ہر شفاف ارینجنگ کے 4 بنیادی ستون</h4>
      <ul class="k-physics-list">
        <li><strong>1. مرکزی آواز (Lead / Focus):</strong> گلوکار یا سولو ساز جو اصل کہانی سناتا ہے۔</li>
        <li><strong>2. بنیاد (Bass &amp; Groove):</strong> باس ہارمونی کی جڑ فراہم کرتا ہے اور ڈرمز/پرکشن نبض سنبھالتے ہیں۔</li>
        <li><strong>3. ہارمونی کی تہہ (Pad &amp; Comping):</strong> اسٹرنگز، کوائر یا گٹار/پیانو کے کورڈز جو درمیانی حصے میں گرمائش بھرتے ہیں۔</li>
        <li><strong>4. جوابی نغمے اور سجاوٹ (Countermelody &amp; Fills):</strong> چھوٹے خوبصورت جملے جو اس وقت آتے ہیں جب مرکزی دھن سانس لیتی ہے۔</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. سادہ خاکہ (صرف دھن اور باس)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. مکمل 4 تہوں والی ارینجنگ</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. رجسٹر اور وائسنگ</span>
        <span class="k-ratio-chip">صفائی بمقابلہ گدلا پن</span>
      </div>
      <h4>کچھ ارینجمنٹس شیشے کی طرح صاف اور کچھ گدلی کیوں لگتی ہیں؟</h4>
      <ul class="k-physics-list">
        <li><strong>اوورٹونز کا اصول (نیچے کشادہ، اوپر قریب):</strong> <code>C3</code> سے نیچے تنگ تھرڈز (Thirds) آواز کو بھاری اور گدلا کر دیتے ہیں (<em>Low-Interval Limit</em>)۔ نچلے حصے میں صرف روٹ، ففتھ اور آکٹیو رکھیں اور رنگین سُروں کو اوپر رکھیں۔</li>
        <li><strong>تنگ بمقابلہ کھلی وائسنگ (Drop-2):</strong> اوپر سے دوسرے سُر کو ایک آکٹیو نیچے لانے سے کورڈ فوراً کشادہ اور خوبصورت ہو جاتا ہے۔</li>
        <li><strong>ردھم کا توازن:</strong> ایک ہی رجسٹر کے دو سازوں کو مختلف ردھم دیں (مثلاً لمبے اسٹرنگ نوٹس + گٹار کی مختصر ضربیں)۔</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ گدلی آواز: باس میں تنگ سُر</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ شفاف آواز: کھلی اسٹوڈیو وائسنگ</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. ڈائنامکس اور مکالمہ</span>
        <span class="k-ratio-chip">Call &amp; Response • Drop</span>
      </div>
      <h4>پورے گیت میں کشش کیسے برقرار رکھی جائے؟</h4>
      <ul class="article-steps-list">
        <li><strong>سوال و جواب (Call &amp; Response):</strong> جب مرکزی دھن رکتی ہے تو ساز اس خلا میں جواب دیتا ہے۔</li>
        <li><strong>مخالف سمت کی حرکت (Counterpoint):</strong> جب مرکزی دھن اوپر جائے تو ذیلی دھن نیچے آتی ہے تاکہ دونوں الگ سنائی دیں۔</li>
        <li><strong>خاموشی کی طاقت (“The Drop”):</strong> اچانک ایک بار کے لیے اکثر ساز ہٹا دینا پانچ نئے ساز جوڑنے سے زیادہ اثر چھوڑتا ہے۔</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Call &amp; Response (سوال و جواب)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ مخالف سمت کی کاؤنٹرپوائنٹ</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. ری ہارمونائزیشن اور چیک لسٹ</span>
        <span class="k-ratio-chip">وہی سُر، نیا رنگ</span>
      </div>
      <h4>دھن بدلے بغیر پورا جذباتی ماحول بدلنا</h4>
      <p>
        <strong>ری ہارمونائزیشن (Reharmonization)</strong> میں دھن وہی رہتی ہے مگر نیچے کے کورڈز بدل دیے جاتے ہیں (مثلاً سادہ <code>C – G – C</code> کی جگہ <code>Fmaj7 – Fm6 – Am9</code>)۔
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ سادہ کورڈز پر دھن (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ وہی دھن سنیمائی ہارمونی کے ساتھ</button>
      </div>
      <div class="k-meta-box">
        <div><strong>اپنی ارینجنگ کے لیے 5 سوالات کی چیک لسٹ:</strong></div>
        <div>1. <strong>اس وقت مرکزِ نگاہ کون ہے؟</strong> ہر لمحے صرف ایک عنصر نمایاں ہونا چاہیے۔</div>
        <div>2. <strong>سانس لینے کی جگہیں کہاں ہیں؟</strong> فلز (Fills) کو مرکزی دھن کے وقفوں میں رکھیں۔</div>
        <div>3. <strong>کیا نچلی فریکوئنسی صاف ہے؟</strong> <code>C3</code> سے نیچے تنگ تھرڈز سے بچیں۔</div>
        <div>4. <strong>کیا مصرعے اور کورس کا فرق فوراً محسوس ہوتا ہے؟</strong> آکٹیو اور کثافت میں فرق رکھیں۔</div>
        <div>5. <strong>میوٹ ٹیسٹ (Mute Test):</strong> کسی ٹریک کو بند کر کے دیکھیں؛ اگر کمی محسوس نہ ہو تو اسے واضح کردار دیں یا ہٹا دیں!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">آرکسٹرا اور بینڈز کی طرف →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">کیڈنسز اور ہارمونی کی طرف →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">فزکس اور اوورٹونز کی طرف →</button>
      </div>
    </article>
  `;
},
  ar: function renderArrangingReferenceHTML_AR() {
  return `
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. ما هو التوزيع الموسيقي (Arranging)؟</span>
        <span class="k-ratio-chip">من المسودة إلى القطعة الكاملة</span>
      </div>
      <h4>فن تحويل فكرة موسيقية إلى عالم صوتي حي</h4>
      <p>
        إذا كان <strong>التأليف</strong> هو المخطط الأولي للأغنية (اللحن، التآلفات الأساسية، والكلمات)، فإن <strong>التوزيع الموسيقي (Arranging)</strong> هو معمارها وإضاءتها ولوحة ألوانها بالكامل: <em>من يعزف ماذا، ومتى، وفي أي أوكتاف، وبأي إيقاع، وبأي ديناميكية، وبأي لون صوتي؟</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>الآلات والألوان الصوتية</strong>
          اختيار الآلات أو الأصوات التي ستحمل اللحن الرئيسي، والباص، والبساط الهارموني، والإيقاع، وكيف ستتمازج ألوانها معاً.
        </div>
        <div class="physics-fact-item">
          <strong>القالب والقوس الدرامي</strong>
          بناء الرحلة العاطفية من مقدمة حميمية إلى اللازمة والجسر والختام.
        </div>
        <div class="physics-fact-item">
          <strong>المناطق الصوتية وتوزيع التآلفات (Voicing)</strong>
          توزيع النغمات من الباص العميق إلى الترددات العليا البلورية كي تتنفس كل آلة دون أن تخنق غيرها.
        </div>
        <div class="physics-fact-item">
          <strong>الحوار والملمس والسكتات</strong>
          تحديد متى يعزف الجميع معاً (<em>Tutti</em>)، وأي آلة تجيب في فراغات الغناء، وأين يصنع الصمت لحظة قشعريرة.
        </div>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. الوظيفة ومجالات الاستخدام</span>
        <span class="k-ratio-chip">لماذا نوزّع؟</span>
      </div>
      <h4>ما فائدة التوزيع الموسيقي وأين يُستخدم؟</h4>
      <p>
        يمكن للأغنية نفسها بالتآلفات الأربعة نفسها أن تصبح <strong>بالاد بيانو حميمياً</strong>، أو <strong>مقطوعة فانك متقدة</strong>، أو <strong>كورال أكابيلا رباعي الأصوات</strong>، أو <strong>لوحة أوركسترالية سينمائية</strong>:
      </p>
      <ul class="article-steps-list">
        <li><strong>1. توجيه انتباه الأذن:</strong> لا تستطيع الأذن البشرية تتبع أكثر من <strong>طبقتين أو ثلاث طبقات صوتية</strong> بوعي في اللحظة نفسها. التوزيع الجيد يترك المنطقة الوسطى مفتوحة للغناء أو اللحن الرئيسي.</li>
        <li><strong>2. ترجمة الشعور والأسلوب:</strong> يمنح بساط الوتريات دفئاً واتساعاً، وتضخ ضربات النحاسيات القصيرة قوة، بينما يخلق الجيتار الأكوستيك حميمية قريبة.</li>
        <li><strong>3. تجنّب إجهاد الاستماع:</strong> إذا عزفت كل الآلات منذ المازورة الأولى، تتشبع الأذن سريعاً. إضافة الطبقات وسحبها يُبقي كل مقطع ولازمة متجددين.</li>
        <li><strong>4. تكييف الموسيقى مع فرقة حقيقية:</strong> فرقة روك، رباعي وتري، كورال SATB، بيغ باند أو بيانو منفرد: يشكّل التوزيع الكتابة وفق الآلات والمدى الصوتي المتاح.</li>
        <li><strong>5. صياغة الانتقالات بعناية:</strong> فواصل الدرامز، وممرات الباص، والكريشيندو، والتوقفات المفاجئة (<em>Breaks</em>) تربط المقاطع بسلاسة.</li>
      </ul>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. الطبقات الصوتية الأربع</span>
        <span class="k-ratio-chip">توزيع الأدوار</span>
      </div>
      <h4>الطبقات الأربع الأساسية لتوزيع واضح</h4>
      <ul class="k-physics-list">
        <li><strong>1. المقدمة الأمامية (اللحن الرئيسي / Lead):</strong> الصوت الغنائي أو الآلة المنفردة التي تروي القصة الرئيسية.</li>
        <li><strong>2. الأساس (الباص والإيقاع):</strong> يرسّخ الباص النغمة الأساسية الهارمونية بينما يثبّت الدرامز والإيقاع النبض.</li>
        <li><strong>3. البساط الهارموني (الباد والمرافقة):</strong> وتريات ممتدة، كورال، أورغن، أو تآلفات جيتار/بيانو إيقاعية في وسط الطيف.</li>
        <li><strong>4. اللحن المضاد والزخارف (Fills):</strong> ردود لحنية صغيرة تتدخل تحديداً حين يتنفس اللحن الرئيسي.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. مسودة بسيطة (لحن وباص)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. توزيع كامل بـ 4 طبقات</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. المناطق الصوتية وتوزيع التآلفات (Voicing)</span>
        <span class="k-ratio-chip">الوضوح مقابل التكدس</span>
      </div>
      <h4>لماذا تبدو بعض التوزيعات صافية وأخرى موحلة؟</h4>
      <ul class="k-physics-list">
        <li><strong>قانون التوافقيات (واسع في الأسفل، متقارب في الأعلى):</strong> أسفل <code>C3</code> تُربك الثالثات الضيقة المنطقة الجهيرة وتُغيمها (<em>حد المسافات المنخفضة / Low-Interval Limit</em>). خصّص الجهير للأساسات والخامسات والأوكتافات، وضع الثالثات والسابعات والامتدادات في الوسط والأعلى.</li>
        <li><strong>الوضع المغلق مقابل الوضع المفتوح (Drop-2):</strong> خفض ثاني أعلى نغمة في تآلف متقارب بمقدار أوكتاف يفتح المساحة الصوتية فوراً.</li>
        <li><strong>التكامل الإيقاعي:</strong> لتفادي التغطية الصوتية، اقرن النغمات الممتدة (الباد) بزخارف قصيرة وواضحة.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ غائم: ثالثات ضيقة في الباص</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ صافٍ: توزيع مفتوح متوازن</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. الديناميكية والحوار</span>
        <span class="k-ratio-chip">نداء واستجابة • دروب</span>
      </div>
      <h4>الحفاظ على التشويق من البداية حتى النهاية</h4>
      <ul class="article-steps-list">
        <li><strong>النداء والاستجابة (Call &amp; Response):</strong> تجيب المرافقة في فراغات الصوت الرئيسي.</li>
        <li><strong>الحركة العكسية واللحن المضاد:</strong> خط لحني ثانٍ يهبط بينما يصعد اللحن الرئيسي، أو يتحرك أثناء استقرار نغمة ممتدة.</li>
        <li><strong>قوة الحذف («الدروب / Drop»):</strong> سحب معظم الآلات فجأة لمازورة واحدة يخلق غالباً أثراً أعظم من إضافة آلات جديدة.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ نداء واستجابة (سؤال / جواب)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ كونترابنط بحركة عكسية</button>
      </div>
    </article>

    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. إعادة التآلف وقائمة المراجعة</span>
        <span class="k-ratio-chip">النغمات نفسها، لون آخر</span>
      </div>
      <h4>تغيير الشعور بالكامل دون المساس بنغمة واحدة من اللحن</h4>
      <p>
        تُبقي <strong>إعادة التآلف (Reharmonization)</strong> اللحن كما هو تماماً مع تبديل التآلفات أسفله (مثل استبدال <code>C – G – C</code> البسيطة بـ <code>Fmaj7 – Fm6 – Am9</code>).
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ اللحن فوق تآلفات بسيطة (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ اللحن نفسه بإعادة تآلف سينمائية</button>
      </div>
      <div class="k-meta-box">
        <div><strong>5 أسئلة جوهرية لمراجعة توزيعاتك:</strong></div>
        <div>1. <strong>من يتحدث الآن؟</strong> يجب أن يتصدر عنصر رئيسي واحد فقط المشهد في كل لحظة.</div>
        <div>2. <strong>أين فراغات التنفس؟</strong> ضع الردود اللحنية في لحظات توقف الغناء.</div>
        <div>3. <strong>هل المنطقة الجهيرة نظيفة؟</strong> لا ثالثات ضيقة أسفل <code>C3</code>.</div>
        <div>4. <strong>هل يختلف المقطع عن اللازمة بوضوح؟</strong> نوّع في اتساع الأوكتافات والكثافة.</div>
        <div>5. <strong>اختبار زر الكتم (Mute):</strong> إن كتمت مساراً ولم تفقد الأغنية شيئاً، فامنحه دوراً حقيقياً أو احذفه!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">إلى الأوركسترا والمجموعات →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">إلى القفلات والهارموني →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">إلى الفيزياء والتوافقيات →</button>
      </div>
    </article>
  `;
},
  sv: function renderArrangingReferenceHTML_SV() {

  return `
    <!-- 1. Was ist Arrangieren? -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Vad är arrangering?</span>
        <span class="k-ratio-chip">Skiss → helhet</span>
      </div>
      <h4>Konsten att bygga en klangrik upplevelse av en idé</h4>
      <p>
        Om <strong>kompositionen</strong> är ritningen till en låt (alltså melodi, grundackord och text på ett enkelt blad), så är <strong>arrangemanget</strong> hela arkitekturen, inredningen, ljussättningen och färgvalet: <em>Vem spelar vad och när, i vilken oktav, med vilken rytm, dynamik och klangfärg?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Besättning &amp; instrumentation</strong> Vilka instrument eller stämmor tar hand om melodi, bas, harmonimatta och rytm, och hur blandas deras klangfärger?
        </div>
        <div class="physics-fact-item">
          <strong>Form &amp; spänningsbåge</strong> Hur växer ett stycke från ett intimt intro via vers och pre-chorus till den stora refrängen, sticket och slutet?
        </div>
        <div class="physics-fact-item">
          <strong>Register &amp; voicing</strong> Hur fördelar man toner från den djupa basen till den glittrande höjden över frekvensområdet, så att varje instrument får luft?
        </div>
        <div class="physics-fact-item">
          <strong>Dialog, textur &amp; pauser</strong> När spelar alla tillsammans (<em>tutti</em>), när svarar ett enskilt instrument i sångens pauser, och när ger tystnaden gåshud?
        </div>
      </div>
    </article>

    <!-- 2. Wozu dient ein Arrangement – und wofür benutzt man es? -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Syfte &amp; användning</span>
        <span class="k-ratio-chip">Varför man arrangerar</span>
      </div>
      <h4>Vad är ett arrangemang bra för, och hur används det i musiken?</h4>
      <p>
        En och samma låt med exakt samma fyra ackord kan bli en <strong>skör pianoballad</strong>, ett <strong>drivande funkspår</strong>, en <strong>fyrstämmig a cappella-sats</strong> eller <strong>episk filmmusik för orkester</strong>. Det är arrangemanget som avgör stil, känsla och verkan:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Styra fokus &amp; ge plats åt det viktigaste:</strong> Örat kan medvetet följa högst <strong>2 till 3 musikaliska skikt samtidigt</strong>. Ett bra arrangemang lämnar mitten fri för huvudmelodin (eller sången) i stället för att begrava den under tio konkurrerande spår.
        </li>
        <li>
          <strong>2. Översätta känslor &amp; genrekaraktär:</strong> Varma stråkmattor skapar rymd och längtan, korta blåsinpass (<em>brass stabs</em>) ger tryck, plockad akustisk gitarr ger intim närhet.
        </li>
        <li>
          <strong>3. Motverka lyssningströtthet (”lökprincipen”):</strong> Om alla instrument spelade oavbrutet från första sekunden till slutet skulle örat vara mätt efter 30 sekunder. Att arrangera är att bygga upp och plocka bort lager med omtanke, så att vers 2 eller sista refrängen fortfarande kan överraska.
        </li>
        <li>
          <strong>4. Skräddarsy musik för en viss besättning:</strong> Oavsett om det gäller skolband, stråkkvartett, kör (SATB), storband, orkester eller sologitarr anpassar man låten exakt till instrumenten som finns, deras tonomfång och musikernas styrkor.
        </li>
        <li>
          <strong>5. Forma övergångar &amp; musikaliskt ”lim”:</strong> Upptakter, trumfill, basgångar uppåt, stegringar (<em>crescendo / swells</em>) eller plötsliga stopp (<em>breaks</em>) binder ihop vers och refräng så organiskt att varje byte känns självklart.
        </li>
      </ul>
    </article>

    <!-- 3. Die 4 musikalischen Rollen (Schichten-Modell) -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Modellen med 4 skikt</span>
        <span class="k-ratio-chip">Rollfördelning</span>
      </div>
      <h4>De 4 byggstenarna i varje genomskinligt arrangemang</h4>
      <p>
        Oavsett om det är popproduktion, jazzcombo eller symfoniorkester fördelar nästan alla lyckade arrangemang sina instrument på <strong>fyra tydligt skilda uppgifter</strong>:
      </p>
      <ul class="k-physics-list">
        <li><strong>1. Lead / fokus (förgrund):</strong> Sång eller soloinstrument. Bär melodin och leder känslomässigt. Allt annat tjänar den linjen.</li>
        <li><strong>2. Fundament (bas &amp; groove):</strong> Bas (elbas, kontrabas, tuba, pianots vänsterhand) och trummor/slagverk smälter ihop till den rytmiska och harmoniska grunden. Med den lägsta tonen bestämmer basen hur vi uppfattar hela ackordet ovanför!</li>
        <li><strong>3. Harmonimatta (pad &amp; komp):</strong> Liggande stråkar, körer, orgel/synthmattor eller rytmiskt gitarr- och pianokomp fyller mellanregistret med harmonisk värme.</li>
        <li><strong>4. Motmelodi, utsmyckning &amp; ”ear candy” (fill &amp; kontrapunkt):</strong> Små melodiska svar, höga glansiga detaljer eller inpass, nästan alltid placerade precis där huvudmelodin hämtar andan.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Naken skiss (bara melodi &amp; grundton)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. Färdigt arrangemang (groove + bas + matta + fill)</button>
      </div>
    </article>

    <!-- 4. Register, Voicing & Frequenz-Architektur -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Register &amp; voicings</span>
        <span class="k-ratio-chip">Klarhet i stället för gröt</span>
      </div>
      <h4>Varför vissa arrangemang låter kristallklara och andra ”grötiga”</h4>
      <p>
        Det vanligaste nybörjarfelet när man arrangerar: piano, gitarr och stråkar spelar alla fulla ackord samtidigt i exakt samma mellanoktav (<code>C3–C4</code>). Övertonerna lägger sig över varandra och täcker sången.
      </p>
      <ul class="k-physics-list">
        <li><strong>Övertonsregeln (glest nere, tätt uppe):</strong> I det djupa registret under <code>C3</code> hamnar toner som ligger nära varandra i samma frekvensgrupp för örat (kritisk bandbredd). Täta terser eller sekunder i basen låter genast grumliga och mullrande (<em>low interval limit</em>). Därför hör bara <strong>grundtoner, oktaver och kvinter</strong> hemma i källaren, medan terser, septimor och färgtoner (<code>9, 11, 13</code>) lyser i mellanläget och höjden!</li>
        <li><strong>Sammanträngt läge (close voicing) och spritt läge (open / drop 2):</strong> Om man flyttar den näst högsta tonen i en tät fyrklang en oktav ner (<em>drop 2</em>) öppnar sig ackordet direkt, brett, varmt och genomskinligt för blås-, stråk- eller körsatser.</li>
        <li><strong>Rytmisk arbetsfördelning:</strong> Om två instrument spelar i liknande register bör de komplettera varandra rytmiskt. Stråkmattan kan till exempel hålla lugna helnoter medan den akustiska gitarren lägger korta sextondelsaccenter.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Grötigt: täta terser djupt i basen</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Kristallklart: öppen studiovoicing (glest nere, färgrikt uppe)</button>
      </div>
    </article>

    <!-- 5. Dramaturgie, Dialog & Kontrapunkt -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Spänning &amp; dialog</span>
        <span class="k-ratio-chip">Call &amp; response • drop</span>
      </div>
      <h4>Så håller man en låt levande i 3–4 minuter</h4>
      <ul class="article-steps-list">
        <li>
          <strong>Call &amp; response (fråga &amp; svar):</strong> När sången har paus i två slag i slutet av en rad svarar ett litet blås-, gitarr- eller pianomotiv precis i den luckan. I stället för att spela mot varandra för instrumenten ett samtal.
        </li>
        <li>
          <strong>Motrörelse i stämföringen (kontrapunkt / countermelody):</strong> En bra bistämma går inte envist parallellt med huvudmelodin, utan rör sig <em>åt motsatt håll</em> (när melodin stiger sjunker motstämman) eller håller lugna toner medan melodin hoppar.
        </li>
        <li>
          <strong>Kraft genom att ta bort (”drop-principen”):</strong> Det mest verkningsfulla ögonblicket i ett arrangemang uppstår ofta inte genom <em>fler</em> instrument, utan genom att det plötsligt <strong>glesnar</strong>, till exempel när bara bas och sång blir kvar i början av vers 2 eller före sista refrängen, innan bandet kommer in med full kraft igen.
        </li>
        <li>
          <strong>Öppna registret i refrängen:</strong> När basen går ner en oktav i refrängen och en hög oktavstämma eller ljusa cymbaler tillkommer samtidigt, vidgas klangbilden som ett panorama.
        </li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Call &amp; response (melodin ropar, kompet svarar)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Kontrapunkt i motrörelse (stämmorna öppnar sig)</button>
      </div>
    </article>

    <!-- 6. Reharmonisation & 5-Punkte-Praxischeck -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Reharmonisering &amp; praktisk kontroll</span>
        <span class="k-ratio-chip">Nytt ljus på samma toner</span>
      </div>
      <h4>Samma melodi i en helt ny harmonisk dräkt</h4>
      <p>
        Ett av de mäktigaste verktygen när man arrangerar är <strong>reharmonisering</strong>: melodin är identisk ton för ton, men man byter ackorden under den. Ett enkelt <code>C-dur (I)</code> kan till exempel ersättas av ett varmt <code>Fmaj7 (IVmaj7)</code>, ett vemodigt <code>Fm6 (iv6)</code> eller <code>Am9 (vi9)</code>. Genast berättar samma melodi en annan historia.
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Melodi (E–D–C) över enkel dur (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ Exakt samma melodi i filmisk reharmonisering</button>
      </div>
      <div class="k-meta-box">
        <div><strong>Checklista med 5 frågor för varje eget arrangemang:</strong></div>
        <div>1. <strong>Vem har ordet just nu?</strong> I varje ögonblick bör högst <em>ett</em> element stå i strålkastarljuset.</div>
        <div>2. <strong>Var finns andningshålen?</strong> Placera fill och motmelodier medvetet i huvudmelodins pauser.</div>
        <div>3. <strong>Är basregistret rent?</strong> Stapla inga täta terser under <code>C3</code>. Där regerar grundton, kvint och oktav.</div>
        <div>4. <strong>Hör man genast skillnaden mellan vers och refräng?</strong> Använd kontraster i register, rytm och antal instrument.</div>
        <div>5. <strong>Mutetestet:</strong> Stäng av ett spår på prov. Om låten inte saknar något var det bara utfyllnad. Ge det en tydlig uppgift, eller våga ta bort det!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">Till orkester &amp; band →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">Till kadenser &amp; harmonik →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">Till fysik &amp; övertoner →</button>
      </div>
    </article>
  `;
},
  el: function renderArrangingReferenceHTML_EL() {
  return `
    <!-- 1. What Is Arranging? -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Τι είναι η ενορχήστρωση;</span>
        <span class="k-ratio-chip">Σκίτσο → παρτιτούρα</span>
      </div>
      <h4>Η τέχνη να γίνεται μια μουσική ιδέα ζωντανό ηχητικό τοπίο</h4>
      <p>
        Αν η <strong>σύνθεση</strong> είναι το σχέδιο ενός τραγουδιού (βασική μελωδία, απλές συγχορδίες, στίχοι), η <strong>ενορχήστρωση</strong> είναι όλη η αρχιτεκτονική, ο φωτισμός, η παλέτα των χρωμάτων και η σκηνοθεσία: <em>ποιος παίζει τι, πότε, σε ποια οκτάβα, με ποιον ρυθμό, ποια δυναμική και ποιο ηχόχρωμα;</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Επιλογή οργάνων και ηχόχρωμα</strong> Ποια όργανα ή ποιες φωνές κρατούν την κύρια μελωδία, τη γραμμή του μπάσου, το αρμονικό χαλί και τον ρυθμικό παλμό, και πώς δένουν τα χρώματά τους.
        </div>
        <div class="physics-fact-item">
          <strong>Μορφή και καμπύλη έντασης</strong> Το συναισθηματικό ταξίδι από μια οικεία εισαγωγή, μέσα από κουπλέ και προ-ρεφρέν, ως την κορύφωση, τη γέφυρα και το φινάλε.
        </div>
        <div class="physics-fact-item">
          <strong>Περιοχή και voicing</strong> Οι νότες μοιράζονται σε βαθιά μπάσα, ζεστή μέση και λαμπερά ψηλά, ώστε κάθε όργανο να έχει χώρο να ανασάνει χωρίς να θολώνει ο ήχος.
        </div>
        <div class="physics-fact-item">
          <strong>Υφή, διάλογος και χώρος</strong> Πότε παίζουν όλοι μαζί (<em>tutti</em>), πότε ένα μόνο όργανο απαντά στα κενά της φωνής και πότε η σιωπή φέρνει ανατριχίλα.
        </div>
      </div>
    </article>

    <!-- 2. Purpose & Applications -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Σκοπός και χρήση</span>
        <span class="k-ratio-chip">Γιατί ενορχηστρώνουμε</span>
      </div>
      <h4>Σε τι χρησιμεύει η ενορχήστρωση και γιατί μετρά τόσο πολύ;</h4>
      <p>
        Το ίδιο ακριβώς τραγούδι με τις ίδιες τέσσερις συγχορδίες μπορεί να ακουστεί σαν <strong>τρυφερή μπαλάντα στο πιάνο</strong>, σαν <strong>γκρουβ funk που σπρώχνει</strong>, σαν <strong>τετράφωνο a cappella για χορωδία</strong> ή σαν <strong>επική μουσική ταινίας για ορχήστρα</strong>. Η ενορχήστρωση καθορίζει το είδος, το συναισθηματικό βάρος και την καθαρότητα:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Οδηγεί την προσοχή:</strong> Το ανθρώπινο αυτί παρακολουθεί συνειδητά το πολύ <strong>2 έως 3 μουσικά στοιχεία μαζί</strong>. Μια καλή ενορχήστρωση ανοίγει χώρο στη μέση για τη φωνή ή τη σόλο μελωδία και δεν τη θάβει κάτω από άλλα κανάλια.
        </li>
        <li>
          <strong>2. Μεταφράζει συναίσθημα και ύφος:</strong> Τα κρατημένα έγχορδα δίνουν ζεστασιά και πλάτος, οι κοφτές συγχορδίες των χάλκινων ενέργεια και μια μοναχική κιθάρα με τα δάχτυλα εγγύτητα και ευαισθησία.
        </li>
        <li>
          <strong>3. Δεν κουράζει το αυτί (η αρχή των στρωμάτων):</strong> Αν όλα τα όργανα παίζουν ασταμάτητα από το μέτρο 1, το αυτί παύει να ακούει μετά από 30 δευτερόλεπτα. Όταν προσθέτεις και αφαιρείς στρώματα από μέρος σε μέρος, κάθε κουπλέ και κάθε ρεφρέν ακούγεται φρέσκο.
        </li>
        <li>
          <strong>4. Προσαρμόζει τη μουσική σε πραγματικά σύνολα:</strong> Είτε γράφεις για σχολική μπάντα, κουαρτέτο εγχόρδων, χορωδία SATB, big band ή σόλο πιάνο, η ενορχήστρωση φέρνει το κομμάτι ακριβώς στα όργανα, στις εκτάσεις και στους ανθρώπους που έχεις.
        </li>
        <li>
          <strong>5. Χτίζει μεταβάσεις και «μουσική κόλλα»:</strong> Άρσεις, γεμίσματα στα ντραμς, περάσματα του μπάσου, crescendi και ξαφνικά σταματήματα (<em>breaks</em>) ενώνουν τα μέρη, ώστε κάθε μετάβαση να μοιάζει αυτονόητη.
        </li>
      </ul>
    </article>

    <!-- 3. The 4 Musical Layers -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Το μοντέλο των 4 στρωμάτων</span>
        <span class="k-ratio-chip">Μουσικοί ρόλοι</span>
      </div>
      <h4>Οι 4 βασικοί ρόλοι σχεδόν σε κάθε ενορχήστρωση</h4>
      <p>
        Στην ποπ παραγωγή, στα σύνολα της τζαζ και στις παρτιτούρες για ορχήστρα, οι καθαρές ενορχηστρώσεις χωρίζουν τα όργανα σε <strong>τέσσερις διαφορετικούς ρόλους</strong>:
      </p>
      <ul class="k-physics-list">
        <li><strong>1. Κύρια φωνή (πρώτο πλάνο):</strong> Η φωνή ή το σόλο όργανο που κρατά τη βασική μελωδία και την ιστορία. Όλα τα άλλα στηρίζουν αυτή τη γραμμή.</li>
        <li><strong>2. Θεμέλιο (μπάσο και γκρουβ):</strong> Μπάσο (ηλεκτρικό, κοντραμπάσο, τούμπα, αριστερό χέρι στο πιάνο) και ντραμς/κρουστά κλειδώνουν μαζί και στεριώνουν τη θεμέλιο και τον ρυθμό.</li>
        <li><strong>3. Αρμονικό χαλί και συνοδεία (μεσαίο πλάνο):</strong> Έγχορδα, χορωδιακά pads, εκκλησιαστικό όργανο ή synth, ή ρυθμικές συγχορδίες σε κιθάρα και πιάνο δίνουν αρμονικό χρώμα και ζεστασιά.</li>
        <li><strong>4. Αντιμελωδία, γεμίσματα και «λιχουδιές για το αυτί»:</strong> Σύντομες μελωδικές απαντήσεις, δεύτερες γραμμές ή ψηλές λάμψεις, ακριβώς στα κενά όπου ανασαίνει η κύρια μελωδία.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Γυμνό σκίτσο (μόνο μελωδία και θεμέλιος)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. Πλήρης ενορχήστρωση 4 στρωμάτων (γκρουβ + χαλί + γέμισμα)</button>
      </div>
    </article>

    <!-- 4. Register, Voicings & Frequency Separation -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Περιοχή και voicings</span>
        <span class="k-ratio-chip">Καθαρότητα ή λάσπη</span>
      </div>
      <h4>Γιατί μερικές ενορχηστρώσεις ακούγονται πεντακάθαρες και άλλες θολές</h4>
      <p>
        Το πιο συχνό λάθος στην ενορχήστρωση είναι να παίζουν πιάνο, κιθάρα και έγχορδα πυκνές συγχορδίες στην ίδια ακριβώς μεσαία οκτάβα (<code>Ντο3–Ντο4</code>), να καλύπτουν το ένα το άλλο και να στριμώχνουν τη φωνή.
      </p>
      <ul class="k-physics-list">
        <li><strong>Ο κανόνας των αρμονικών (πλατιά κάτω, στενά πάνω):</strong> Κάτω από το <code>Ντο3</code> οι κοντινές νότες πέφτουν στην ίδια κρίσιμη ζώνη της ακοής μας. Στενές τρίτες ή δευτέρες στα μπάσα ακούγονται θολές και βουίζουν (<em>low-interval limit</em>). Κράτα κάτω <strong>θεμελίους, οκτάβες και πέμπτες</strong> και βάλε τρίτες, εβδόμες και νότες-χρώματα (<code>9, 11, 13</code>) στη μέση και στα ψηλά!</li>
        <li><strong>Κλειστή θέση και ανοιχτή / drop-2:</strong> Πάρε τη δεύτερη πιο ψηλή νότα μιας κλειστής τετράφωνης συγχορδίας και κατέβασέ τη μία οκτάβα (<em>drop-2</em>). Αμέσως ανοίγει ένας πλούσιος, πλατύς, κινηματογραφικός ήχος για έγχορδα, πνευστά ή χορωδία.</li>
        <li><strong>Ρυθμοί που συμπληρώνονται:</strong> Αν δύο όργανα μοιράζονται παρόμοια περιοχή, δώσε τους αντίθετους ρυθμούς, π.χ. κρατημένα ολόκληρα στα έγχορδα και κοφτά δέκατα έκτα στην ακουστική κιθάρα.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Θολό: στενές τρίτες στριμωγμένες στα μπάσα</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Καθαρό: ανοιχτό voicing του στούντιο (πλατιά κάτω, πολύχρωμα πάνω)</button>
      </div>
    </article>

    <!-- 5. Tension Over Time: Call & Response, Counterpoint & Drops -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Δυναμική και διάλογος</span>
        <span class="k-ratio-chip">Κάλεσμα και απάντηση • The drop</span>
      </div>
      <h4>Πώς μένει ένα κομμάτι 4 λεπτών συναρπαστικό από την αρχή ως το τέλος</h4>
      <ul class="article-steps-list">
        <li>
          <strong>Κάλεσμα και απάντηση:</strong> Όταν η φωνή τελειώνει μια φράση και σωπαίνει για δύο χτύπους, απαντά σε αυτό το κενό μια φράση των πνευστών, ένα μοτίβο της κιθάρας ή ένα γέμισμα του πιάνου. Η συνοδεία γίνεται συζήτηση.
        </li>
        <li>
          <strong>Αντίθετη κίνηση και αντιμελωδία:</strong> Μια δυνατή αντιμελωδία κινείται <em>αντίθετα</em> από την κύρια (ανεβαίνει όταν εκείνη κατεβαίνει) ή κινείται όταν η κύρια κρατά μια μακριά νότα.
        </li>
        <li>
          <strong>Δύναμη με αφαίρεση («the drop»):</strong> Συχνά η πιο δυνατή στιγμή δεν έρχεται με πέντε ακόμη κανάλια, αλλά όταν <strong>ξαφνικά φεύγουν</strong> σχεδόν όλα (μένει για ένα μέτρο μόνο η φωνή με το μπάσο ή το kick) και μετά επιστρέφουν όλοι μαζί.
        </li>
        <li>
          <strong>Άνοιγμα της οκτάβας στο ρεφρέν:</strong> Αν διπλασιάσεις τη μελωδία μία οκτάβα πιο ψηλά και κατεβάσεις το μπάσο μία οκτάβα, ανοίγει η κουρτίνα των συχνοτήτων προς τα πάνω και προς τα κάτω.
        </li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Κάλεσμα και απάντηση (καλεί η μελωδία, απαντά η συνοδεία)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Αντίθετη κίνηση (οι φωνές ανοίγουν προς τα έξω)</button>
      </div>
    </article>

    <!-- 6. Reharmonization & 5-Point Checklist -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Επανεναρμόνιση και λίστα ελέγχου</span>
        <span class="k-ratio-chip">Νέο φως στις ίδιες νότες</span>
      </div>
      <h4>Αλλάζεις το συναίσθημα χωρίς να αλλάξεις ούτε μία νότα της μελωδίας</h4>
      <p>
        Ένα από τα πιο εκφραστικά εργαλεία της ενορχήστρωσης είναι η <strong>επανεναρμόνιση</strong>: η μελωδία μένει 100 % ίδια και αλλάζουν οι συγχορδίες από κάτω. Για παράδειγμα, στη θέση μιας απλής <code>C (I)</code> μπαίνει μια ζεστή <code>Fmaj7 (IVmaj7)</code>, μια γλυκόπικρη <code>Fm6 (iv6)</code> ή μια πλούσια <code>Am9 (vi9)</code>.
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Μελωδία (μι–ρε–ντο) πάνω σε απλές τρίφωνες (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ Η ίδια μελωδία με κινηματογραφική επανεναρμόνιση</button>
      </div>
      <div class="k-meta-box">
        <div><strong>5 ερωτήσεις ελέγχου για τις δικές σου ενορχηστρώσεις:</strong></div>
        <div>1. <strong>Ποιος έχει τώρα τον προβολέα;</strong> Κάθε στιγμή μόνο ένα στοιχείο πρέπει να ζητά την προσοχή.</div>
        <div>2. <strong>Πού είναι τα κενά για ανάσα;</strong> Βάλε γεμίσματα και δεύτερες γραμμές στις παύσεις της κύριας μελωδίας.</div>
        <div>3. <strong>Είναι καθαρά τα χαμηλά;</strong> Απόφυγε στενές τρίτες κάτω από το <code>Ντο3</code>. Στήριξε το μπάσο με θεμελίους, πέμπτες και οκτάβες.</div>
        <div>4. <strong>Ακούς αμέσως τη διαφορά ανάμεσα σε κουπλέ και ρεφρέν;</strong> Κάνε αντίθεση στο πλάτος, στην πυκνότητα του ρυθμού και στον αριθμό των οργάνων.</div>
        <div>5. <strong>Το τεστ της σίγασης:</strong> Κλείσε για λίγο ένα κανάλι. Αν δεν λείπει από το τραγούδι, δώσε του έναν ξεκάθαρο ρόλο ή άφησέ το θαρραλέα έξω!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">Στα σύνολα και τις ορχήστρες →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">Στις πτώσεις και την αρμονία →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">Στη φυσική και τους αρμονικούς →</button>
      </div>
    </article>
  `;
},
  fi: function renderArrangingReferenceHTML_FI() {
  return `
    <!-- 1. What Is Arranging? -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Mitä sovittaminen on?</span>
        <span class="k-ratio-chip">Luonnos → koko partituuri</span>
      </div>
      <h4>Taito tehdä musiikillisesta ideasta elävä sointimaisema</h4>
      <p>
        Jos <strong>sävellys</strong> on kappaleen rakennuspiirustus (ydinmelodia, perussoinnut ja sanat), <strong>sovitus</strong> on koko arkkitehtuuri, valaistus, värimaailma ja ohjaus: <em>Kuka soittaa mitä, milloin, missä oktaavissa, millä rytmillä, dynamiikalla ja sointivärillä?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Soitinnus ja sointiväri</strong> Mitkä soittimet tai lauluäänet kantavat päämelodiaa, bassolinjaa, harmoniamattoa ja rytmistä sykettä – ja miten niiden sointivärit sulautuvat.
        </div>
        <div class="physics-fact-item">
          <strong>Muoto ja draaman kaari</strong> Tunteiden matka intiimistä introsta säkeistöjen ja esikertosäkeiden kautta huippukohtaan, väliosaan ja outroon.
        </div>
        <div class="physics-fact-item">
          <strong>Rekisteri ja hajotus</strong> Sävelten jakaminen matalaan bassoon, lämpimään keskialueeseen ja hohtavaan diskanttiin, jotta jokaisella soittimella on tilaa hengittää eikä sointi puuroudu.
        </div>
        <div class="physics-fact-item">
          <strong>Tekstuuri, vuoropuhelu ja tila</strong> Milloin kaikki soittavat yhdessä (<em>tutti</em>), milloin yksi soitin vastaa laulun tauoissa ja milloin hiljaisuus nostaa ihon kananlihalle.
        </div>
      </div>
    </article>

    <!-- 2. Purpose & Applications -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Tarkoitus ja käyttö</span>
        <span class="k-ratio-chip">Miksi sovitamme</span>
      </div>
      <h4>Mihin sovittamista tarvitaan – ja miksi se on niin tärkeää?</h4>
      <p>
        Täsmälleen sama kappale samoilla neljällä soinnulla voi kuulostaa <strong>intiimiltä pianoballadilta</strong>, <strong>eteenpäin rynnivältä funkgroovelta</strong>, <strong>neliääniseltä a cappella -kuoroteokselta</strong> tai <strong>eeppiseltä elokuvaorkesterilta</strong>. Sovitus ratkaisee tyylilajin, tunteen painon ja selkeyden:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Kuulijan huomion ohjaaminen:</strong> Ihmisen korva pystyy seuraamaan tietoisesti enintään <strong>2–3 musiikillista ainesta yhtä aikaa</strong>. Hyvä sovitus tekee keskialueelle tilaa päälaululle tai soolomelodialle eikä hautaa sitä kilpailevien raitojen alle.
        </li>
        <li>
          <strong>2. Tunteen ja tyylin tulkinta:</strong> Pitkät jousimatot luovat lämpöä ja avaruutta, tiukat vaskiosumat energiaa ja yksinäinen näppäilty kitara läheisyyttä ja haavoittuvuutta.
        </li>
        <li>
          <strong>3. Korvan väsymisen ehkäisy (kerrosten periaate):</strong> Jos kaikki soittimet soittavat tauotta ensimmäisestä tahdista alkaen, kuulija lakkaa kuuntelemasta 30 sekunnin jälkeen. Kun kerroksia lisätään ja riisutaan osa kerrallaan, jokainen kertosäe ja säkeistö tuntuu tuoreelta.
        </li>
        <li>
          <strong>4. Musiikin sovittaminen oikeille kokoonpanoille:</strong> Kirjoitatpa koulubändille, jousikvartetille, SATB-kuorolle, big bandille tai soolopianolle, sovitus räätälöi kappaleen juuri käytettävissä oleville soittimille, äänialoille ja soittajille.
        </li>
        <li>
          <strong>5. Siirtymät ja ”musiikillinen liima”:</strong> Kohotahdit, rumpufillit, basson kulut, crescendot ja äkilliset pysähdykset (<em>breakit</em>) yhdistävät osat niin, että jokainen siirtymä tuntuu väistämättömältä.
        </li>
      </ul>
    </article>

    <!-- 3. The 4 Musical Layers -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. Neljän kerroksen malli</span>
        <span class="k-ratio-chip">Musiikilliset roolit</span>
      </div>
      <h4>4 olennaista roolia lähes jokaisessa sovituksessa</h4>
      <p>
        Niin poptuotannoissa, jazzyhtyeissä kuin orkesteripartituureissakin selkeä sovitus jakaa soittimet <strong>neljään rooliin</strong>:
      </p>
      <ul class="k-physics-list">
        <li><strong>1. Pää-ääni / keskipiste (etuala):</strong> Päälaulu tai soolosoitin, joka kantaa päämelodiaa ja tarinaa. Kaikki muu tukee tätä linjaa.</li>
        <li><strong>2. Perusta (basso ja groove):</strong> Basso (sähköbasso, kontrabasso, tuuba, pianon vasen käsi) ja rummut tai lyömäsoittimet lukittuvat yhteen ja ankkuroivat harmonian pohjasävelen ja rytmin.</li>
        <li><strong>3. Harmoniamatto ja komppi (keskiala):</strong> Jouset, kuoromatot, urku- tai syntikkamatot tai rytmiset kitara- ja pianosoinnut tuovat harmonista väriä ja lämpöä.</li>
        <li><strong>4. Vastamelodia, fillit ja ”korvakarkit”:</strong> Lyhyitä melodisia vastauksia, vastalinjoja tai korkeaa kimallusta juuri niissä aukoissa, joissa päämelodia hengittää.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Paljas luonnos (vain melodia ja pohjasävel)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. Täysi neljän kerroksen sovitus (groove + matto + filli)</button>
      </div>
    </article>

    <!-- 4. Register, Voicings & Frequency Separation -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Rekisteri ja hajotukset</span>
        <span class="k-ratio-chip">Selkeyttä vai puuroa</span>
      </div>
      <h4>Miksi jotkut sovitukset kuulostavat kristallinkirkkailta – ja toiset puuroisilta</h4>
      <p>
        Yleisin sovitusvirhe on, että piano, kitara ja jouset soittavat tiheitä sointuja täsmälleen samassa keskioktaavissa (<code>C3–C4</code>), peittävät toisensa ja ahdistavat päälaulua.
      </p>
      <ul class="k-physics-list">
        <li><strong>Yläsävelsarjan sääntö (alhaalla väljää, ylhäällä tiheää):</strong> <code>C3</code>:n alapuolella lähekkäiset sävelet osuvat kuulomme samalle kriittiselle kaistalle. Tiheät terssit tai sekunnit bassossa kuulostavat mutaisilta ja jyriseviltä (<em>low interval limit</em>). Ankkuroi matala rekisteri <strong>pohjasäveliin, oktaaveihin ja kvintteihin</strong> ja sijoita terssit, septimit ja lisäsävelet (<code>9, 11, 13</code>) keski- ja ylärekisteriin!</li>
        <li><strong>Ahdas asettelu ja avoin / drop 2 -hajotus:</strong> Kun ahtaan neliäänisen soinnun toiseksi ylin sävel lasketaan oktaavia alemmas (<em>drop 2</em>), jousille, puhaltimille tai kuorolle avautuu heti täyteläinen, leveä, elokuvallinen sointi.</li>
        <li><strong>Toisiaan täydentävät rytmit:</strong> Jos kaksi soitinta soi samanlaisessa rekisterissä, anna niille erilaiset rytmit – esimerkiksi pitkät kokonuottimatot jousille ja napakat kuudestoistaosakompit akustiselle kitaralle.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Puuroista: tiheitä terssejä bassossa</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Selkeää: avoin studiohajotus (alhaalla väljä, ylhäällä värikäs)</button>
      </div>
    </article>

    <!-- 5. Tension Over Time: Call & Response, Counterpoint & Drops -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Dynamiikka ja vuoropuhelu</span>
        <span class="k-ratio-chip">Kutsu ja vastaus • Drop</span>
      </div>
      <h4>Miten 4 minuutin kappale pysyy kiinnostavana alusta loppuun</h4>
      <ul class="article-steps-list">
        <li>
          <strong>Kutsu ja vastaus:</strong> Kun päälaulu päättää fraasin ja on kaksi iskua hiljaa, puhallinriffi, kitara-aihe tai pianofilli vastaa juuri siinä avoimessa tilassa – säestyksestä tulee keskustelu.
        </li>
        <li>
          <strong>Vastaliike ja vastamelodia:</strong> Vahva vastamelodia liikkuu päämelodialle <em>vastakkaiseen suuntaan</em> (nousee, kun melodia laskee) tai liikkuu, kun melodia pitää pitkää säveltä.
        </li>
        <li>
          <strong>Voimaa vähentämällä (”drop”):</strong> Suurin tunnevaikutus ei usein synny viidestä lisäraidasta, vaan siitä, että lähes kaikki <strong>riisutaan yhtäkkiä pois</strong> (tahdin ajan jäljellä on vain laulu ja basso tai basari), ennen kuin koko kokoonpano palaa.
        </li>
        <li>
          <strong>Kertosäkeen laajennus oktaavein:</strong> Kun melodia kahdennetaan oktaavia korkeammalle ja basso laskee oktaavia alemmas, sointi avautuu sekä ylös että alas.
        </li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Kutsu ja vastaus (melodia kutsuu, säestys vastaa)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Vastaliike (äänet avautuvat ulospäin)</button>
      </div>
    </article>

    <!-- 6. Reharmonization & 5-Point Checklist -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Reharmonisointi ja muistilista</span>
        <span class="k-ratio-chip">Uusi valo samoille sävelille</span>
      </div>
      <h4>Tunteen merkitys muuttuu, vaikka yksikään melodian sävel ei muutu</h4>
      <p>
        Yksi sovittamisen ilmeikkäimmistä keinoista on <strong>reharmonisointi</strong>: melodia pysyy täysin samana, mutta soinnut sen alla vaihtuvat – esimerkiksi tavallisen <code>C-duurin (I)</code> tilalle tulee lämmin <code>Fmaj7 (IVmaj7)</code>, karvaan suloinen <code>Fm6 (iv6)</code> tai täyteläinen <code>Am9 (vi9)</code>.
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Melodia (E–D–C) pelkkien kolmisointujen päällä (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ Täsmälleen sama melodia elokuvallisesti reharmonisoituna</button>
      </div>
      <div class="k-meta-box">
        <div><strong>5 kysymyksen muistilista omiin sovituksiin:</strong></div>
        <div>1. <strong>Kuka on juuri nyt valokeilassa?</strong> Vain yhden aineksen pitäisi vaatia päähuomio kerrallaan.</div>
        <div>2. <strong>Missä ovat hengityspaikat?</strong> Sijoita fillit ja vastalinjat päämelodian taukoihin.</div>
        <div>3. <strong>Onko bassoalue puhdas?</strong> Vältä tiheitä terssejä <code>C3</code>:n alapuolella – ankkuroi basso pohjasäveliin, kvintteihin ja oktaaveihin.</div>
        <div>4. <strong>Kuuleeko säkeistön ja kertosäkeen eron heti?</strong> Luo kontrastia rekisterin leveydellä, rytmin tiheydellä ja soitinten määrällä.</div>
        <div>5. <strong>Mykistystesti:</strong> Mykistä yksi raita hetkeksi. Jos kappale ei jää kaipaamaan sitä, anna raidalle selvä rooli tai jätä se rohkeasti pois!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">Siirry yhtyeisiin ja orkestereihin →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">Siirry kadensseihin ja harmoniaan →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">Siirry akustiikkaan ja yläsäveliin →</button>
      </div>
    </article>
  `;
},
  pt: function renderArrangingReferenceHTML_PT() {
  return `
    <!-- 1. What Is Arranging? -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. O que é arranjo?</span>
        <span class="k-ratio-chip">Esboço → partitura completa</span>
      </div>
      <h4>A arte de transformar uma ideia musical em uma paisagem sonora viva</h4>
      <p>
        Se a <strong>composição</strong> é a planta de uma música (melodia, acordes básicos e letra), o <strong>arranjo</strong> é toda a arquitetura, a luz, a paleta de cores e a encenação: <em>quem toca o quê, quando, em qual oitava, com que ritmo, dinâmica e timbre?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Instrumentação &amp; timbre</strong> Escolher quais instrumentos ou vozes levam a melodia principal, a linha de baixo, o tapete harmônico e o pulso rítmico, e como seus timbres se misturam.
        </div>
        <div class="physics-fact-item">
          <strong>Forma &amp; arco dramático</strong> Moldar a viagem emocional, de uma introdução íntima, passando por estrofes e pré-refrões, até o clímax, a ponte e o final.
        </div>
        <div class="physics-fact-item">
          <strong>Registro &amp; voicing</strong> Distribuir as notas entre graves profundos, médios quentes e agudos cintilantes, para que cada instrumento respire sem embolar.
        </div>
        <div class="physics-fact-item">
          <strong>Textura, diálogo &amp; espaço</strong> Decidir quando todos tocam juntos (<em>tutti</em>), quando um único instrumento responde nas pausas da voz e quando o silêncio arrepia.
        </div>
      </div>
    </article>

    <!-- 2. Purpose & Applications -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Para que serve na prática</span>
        <span class="k-ratio-chip">Por que arranjar</span>
      </div>
      <h4>Para que serve um arranjo, e por que ele é tão importante?</h4>
      <p>
        A mesma música, com os mesmos quatro acordes, pode soar como <strong>balada íntima de piano</strong>, <strong>groove de funk envolvente</strong>, <strong>coro a cappella a quatro vozes</strong> ou <strong>trilha orquestral épica</strong>. O arranjo define o gênero, o peso emocional e a clareza:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Guiar o foco de quem ouve:</strong> o ouvido humano acompanha conscientemente no máximo <strong>2 a 3 elementos musicais ao mesmo tempo</strong>. Um bom arranjo abre espaço nos médios para a voz principal ou o solo, em vez de enterrá-los sob pistas concorrentes.
        </li>
        <li>
          <strong>2. Traduzir emoção &amp; estilo:</strong> cordas sustentadas criam calor e amplitude, ataques precisos de metais injetam energia, e um violão dedilhado sozinho cria proximidade e fragilidade.
        </li>
        <li>
          <strong>3. Evitar o cansaço do ouvido (o princípio das camadas):</strong> se todos os instrumentos tocam sem parar desde o compasso 1, quem ouve se desliga depois de 30 segundos. Ao acrescentar e retirar camadas de seção em seção, cada refrão e cada estrofe soam frescos.
        </li>
        <li>
          <strong>4. Adaptar a música a grupos reais:</strong> para banda escolar, quarteto de cordas, coro SATB, big band de jazz ou piano solo, o arranjo ajusta a obra exatamente aos instrumentos, às extensões e às pessoas disponíveis.
        </li>
        <li>
          <strong>5. Construir transições &amp; “cola” musical:</strong> anacruses, viradas de bateria, baixos que caminham, crescendos e paradas repentinas (<em>breaks</em>) ligam as seções de modo que cada passagem pareça inevitável.
        </li>
      </ul>
    </article>

    <!-- 3. The 4 Musical Layers -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. O modelo de 4 camadas</span>
        <span class="k-ratio-chip">Papéis musicais</span>
      </div>
      <h4>Os 4 papéis essenciais em quase todo arranjo</h4>
      <p>
        Na produção pop, no jazz ou na orquestra, arranjos claros dividem os instrumentos em <strong>quatro papéis funcionais distintos</strong>:
      </p>
      <ul class="k-physics-list">
        <li><strong>1. Principal / foco (primeiro plano):</strong> a voz ou o instrumento solista que leva a melodia e a história. Todo o resto apoia essa linha.</li>
        <li><strong>2. Fundação (baixo &amp; groove):</strong> o baixo (elétrico, contrabaixo, tuba, mão esquerda do piano) e a bateria/percussão se encaixam para ancorar a fundamental harmônica e o pocket rítmico.</li>
        <li><strong>3. Tapete harmônico &amp; acompanhamento (plano médio):</strong> cordas, coro, camas de órgão ou sintetizador ou acordes rítmicos de guitarra e piano dão cor harmônica e calor.</li>
        <li><strong>4. Contracanto, viradas &amp; “ear candy”:</strong> respostas melódicas curtas, contralinhas ou brilhos agudos, colocados bem nos espaços em que a melodia principal respira.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Esboço cru (só melodia &amp; fundamental)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. Arranjo completo em 4 camadas (groove + tapete + virada)</button>
      </div>
    </article>

    <!-- 4. Register, Voicings & Frequency Separation -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Registro &amp; voicings</span>
        <span class="k-ratio-chip">Clareza ou embolado</span>
      </div>
      <h4>Por que alguns arranjos soam cristalinos e outros embolados</h4>
      <p>
        O erro mais comum em arranjos: piano, guitarra e cordas tocam acordes densos exatamente na mesma oitava média (<code>C3–C4</code>), escondem uns aos outros e apertam a voz principal.
      </p>
      <ul class="k-physics-list">
        <li><strong>A regra dos harmônicos (amplo no grave, fechado no agudo):</strong> abaixo de <code>C3</code>, notas próximas caem na mesma banda crítica da audição. Terças ou segundas fechadas no baixo soam emboladas e roncam (<em>low-interval limit</em>). Mantenha o grave ancorado em <strong>fundamentais, oitavas e quintas</strong> e coloque terças, sétimas e tensões (<code>9, 11, 13</code>) nos registros médio e agudo!</li>
        <li><strong>Posição fechada e aberta / drop 2:</strong> descer uma oitava a segunda nota mais aguda de um acorde fechado de quatro notas (<em>drop 2</em>) abre na hora um som cheio, amplo e cinematográfico para cordas, sopros ou coro.</li>
        <li><strong>Ritmos complementares:</strong> se dois instrumentos usam um registro parecido, dê a eles ritmos contrastantes, por exemplo, semibreves sustentadas nas cordas com uma batida nítida de violão em semicolcheias.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Embolado: terças fechadas no grave</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Claro: voicing aberto de estúdio (amplo no grave, colorido no agudo)</button>
      </div>
    </article>

    <!-- 5. Tension Over Time: Call & Response, Counterpoint & Drops -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Dinâmica &amp; diálogo</span>
        <span class="k-ratio-chip">Pergunta e resposta • o drop</span>
      </div>
      <h4>Como manter uma música de 4 minutos interessante do começo ao fim</h4>
      <ul class="article-steps-list">
        <li>
          <strong>Pergunta e resposta (call &amp; response):</strong> quando a voz termina uma frase e descansa por dois tempos, um lick de metais, um motivo de guitarra ou uma virada de piano responde bem nesse espaço livre, e o acompanhamento vira conversa.
        </li>
        <li>
          <strong>Movimento contrário &amp; contracanto:</strong> um bom contracanto anda na <em>direção oposta</em> à melodia principal (sobe quando ela desce) ou se move quando ela sustenta uma nota longa.
        </li>
        <li>
          <strong>Força pela subtração (“o drop”):</strong> muitas vezes, o maior impacto emocional não vem de mais cinco pistas, mas de <strong>tirar de repente</strong> quase tudo (deixar só voz e baixo ou bumbo por um compasso) antes de trazer o conjunto inteiro de volta.
        </li>
        <li>
          <strong>Expansão de oitavas no refrão:</strong> dobrar a melodia uma oitava acima enquanto o baixo desce uma oitava abre a cortina das frequências para cima e para baixo.
        </li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Pergunta e resposta (melodia chama, acompanhamento responde)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Contraponto em movimento contrário (vozes se abrem)</button>
      </div>
    </article>

    <!-- 6. Reharmonization & 5-Point Checklist -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Rearmonização &amp; checklist</span>
        <span class="k-ratio-chip">Nova luz sobre as mesmas notas</span>
      </div>
      <h4>Mudar o sentido emocional sem mudar uma só nota da melodia</h4>
      <p>
        Uma das ferramentas mais expressivas do arranjo é a <strong>rearmonização</strong>: a melodia fica 100% idêntica, e os acordes por baixo mudam. Por exemplo, um simples <code>C (I)</code> dá lugar a um <code>Fmaj7 (IVmaj7)</code> quente, a um <code>Fm6 (iv6)</code> agridoce ou a um <code>Am9 (vi9)</code> cheio.
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Melodia (Mi–Ré–Dó) sobre tríades simples (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ Exatamente a mesma melodia, rearmonizada como no cinema</button>
      </div>
      <div class="k-meta-box">
        <div><strong>A checklist de 5 perguntas para os seus arranjos:</strong></div>
        <div>1. <strong>Quem está sob o holofote agora?</strong> A cada momento, só um elemento deve pedir o foco principal.</div>
        <div>2. <strong>Onde estão os espaços para respirar?</strong> Coloque viradas e contracantos nas pausas da melodia principal.</div>
        <div>3. <strong>O grave está limpo?</strong> Evite terças fechadas abaixo de <code>C3</code> e ancore o baixo com fundamentais, quintas e oitavas.</div>
        <div>4. <strong>Dá para ouvir na hora a diferença entre estrofe e refrão?</strong> Contraste a amplitude do registro, a densidade rítmica e o número de instrumentos.</div>
        <div>5. <strong>O teste do mudo:</strong> silencie uma pista por um momento. Se a música não sentir falta dela, dê a essa parte um papel claro ou deixe-a de fora com coragem!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">Para Conjuntos &amp; orquestras →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">Para Cadências &amp; harmonia →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">Para Física &amp; harmônicos →</button>
      </div>
    </article>
  `;
},
  ja: function renderArrangingReferenceHTML_JA() {
  return `
    <!-- 1. What Is Arranging? -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. 編曲とは？</span>
        <span class="k-ratio-chip">スケッチから総譜へ</span>
      </div>
      <h4>音楽のアイデアを、生き生きした音の風景に変える技</h4>
      <p>
        <strong>作曲</strong>が曲の設計図（中心のメロディ、基本のコード、歌詞）なら、<strong>編曲</strong>は、建物、照明、色、舞台演出のすべてです。<em>誰が、何を、いつ、どのオクターブで、どんなリズム、強弱、音色で演奏するのか？</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>楽器と音色</strong> 主旋律、ベースライン、和音のパッド、リズムを、どの楽器や声が受け持つか、そして音色がどう混ざるかを決めます。
        </div>
        <div class="physics-fact-item">
          <strong>構成と盛り上がり</strong> 静かなイントロから、AメロとBメロを経て、クライマックス、Cメロ、アウトロまでの、感情の流れを作ります。
        </div>
        <div class="physics-fact-item">
          <strong>音域とヴォイシング</strong> 低音、温かい中音、きらめく高音に音を分け、どの楽器も濁らずに聞こえるようにします。
        </div>
        <div class="physics-fact-item">
          <strong>テクスチュア、対話、間</strong> 全員で弾くところ（<em>トゥッティ</em>）、歌の合間に1つの楽器が答えるところ、静けさで鳥肌が立つところを決めます。
        </div>
      </div>
    </article>

    <!-- 2. Purpose & Applications -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. 目的と実際の使い道</span>
        <span class="k-ratio-chip">編曲する理由</span>
      </div>
      <h4>編曲は何のため？ なぜそんなに大切？</h4>
      <p>
        同じ4つのコードの同じ曲が、<strong>静かなピアノバラード</strong>にも、<strong>勢いのあるファンク</strong>にも、<strong>アカペラの四部合唱</strong>にも、<strong>壮大な映画音楽</strong>にもなります。ジャンル、感情の重み、聴きやすさを決めるのは、編曲です。
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. 耳を導く：</strong>人の耳が意識して追えるのは、せいぜい<strong>同時に2〜3つの要素</strong>です。良い編曲は、歌や主旋律をほかの音で埋もれさせず、中音域に場所を空けます。
        </li>
        <li>
          <strong>2. 感情とスタイルを伝える：</strong>持続する弦は温かさと広がりを、短い金管の一撃は勢いを、1本の指弾きギターは近さと繊細さを生みます。
        </li>
        <li>
          <strong>3. 耳を飽きさせない（重ねる工夫）：</strong>1小節目から全部の楽器が鳴り続けると、30秒ほどで耳が慣れてしまいます。場面ごとに音を足したり引いたりすると、サビもAメロも新鮮に聞こえます。
        </li>
        <li>
          <strong>4. 実際の編成に合わせる：</strong>学校のバンド、弦楽四重奏、混声合唱、ビッグバンド、ピアノ独奏。編曲は、曲を実際の楽器、音域、演奏者に合わせます。
        </li>
        <li>
          <strong>5. つなぎと「音楽の接着剤」：</strong>弱起、ドラムのフィル、ベースの動き、クレッシェンド、突然の休止（<em>ブレイク</em>）が場面をつなぎ、どの移り変わりも自然に感じられます。
        </li>
      </ul>
    </article>

    <!-- 3. The 4 Musical Layers -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. 4つの層で考える</span>
        <span class="k-ratio-chip">音楽の役割</span>
      </div>
      <h4>ほとんどの編曲にある、4つの大切な役割</h4>
      <p>
        ポップスでも、ジャズでも、オーケストラでも、わかりやすい編曲は、楽器を<strong>はっきりした4つの役割</strong>に分けています。
      </p>
      <ul class="k-physics-list">
        <li><strong>1. 主役（前景）：</strong>主旋律と物語を担う、歌やソロ楽器。ほかのすべてが、この線を支えます。</li>
        <li><strong>2. 土台（ベースとグルーヴ）：</strong>低音（エレキベース、コントラバス、テューバ、ピアノの左手）と、ドラムや打楽器がそろい、根音とリズムを支えます。</li>
        <li><strong>3. 和音のパッドと伴奏（中景）：</strong>弦、合唱、オルガンやシンセの持続音、リズミカルなギターやピアノのコードが、和音の色と温かさを加えます。</li>
        <li><strong>4. 対旋律、フィル、「耳のごほうび」：</strong>主旋律が息をつくすき間に置く、短い返事、対旋律、高いきらめきです。</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. 骨組みだけ（メロディと根音）</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. 4つの層の編曲（グルーヴ＋パッド＋フィル）</button>
      </div>
    </article>

    <!-- 4. Register, Voicings & Frequency Separation -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. 音域とヴォイシング</span>
        <span class="k-ratio-chip">すっきり？ 濁る？</span>
      </div>
      <h4>澄んで聞こえる編曲と、濁って聞こえる編曲の違い</h4>
      <p>
        いちばん多い落とし穴は、ピアノ、ギター、弦がみんな、まったく同じ真ん中のオクターブ（<code>C3〜C4</code>）で厚い和音を弾くことです。互いに隠し合い、歌の場所もなくなります。
      </p>
      <ul class="k-physics-list">
        <li><strong>倍音のルール（低音は広く、高音は狭く）：</strong><code>C3</code>より下では、近い音どうしが、聴覚の同じ臨界帯域に入ります。低音の狭い3度や2度は、濁ってごろごろ鳴ります（<em>低音域での音程の限界</em>）。低い音域は<strong>根音、オクターブ、5度</strong>で支え、3度、7度、テンション（<code>9、11、13</code>）は、中音域と高音域に置きましょう。</li>
        <li><strong>クローズとオープン／ドロップ2：</strong>密集した四和音の、上から2番目の音を1オクターブ下げる（<em>ドロップ2</em>）と、弦、管、合唱に、豊かで広い、映画のような響きがすぐに生まれます。</li>
        <li><strong>リズムで補い合う：</strong>2つの楽器の音域が近いときは、リズムを対照的にしましょう。たとえば、全音符で伸ばす弦に、歯切れのよい16分音符のアコースティックギターを合わせます。</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ 濁る：低音に集まった狭い3度</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ 澄む：広いヴォイシング（低音は広く、高音は彩り豊かに）</button>
      </div>
    </article>

    <!-- 5. Tension Over Time: Call & Response, Counterpoint & Drops -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. 強弱と対話</span>
        <span class="k-ratio-chip">コール＆レスポンス • ドロップ</span>
      </div>
      <h4>4分の曲を、最初から最後まで飽きさせない</h4>
      <ul class="article-steps-list">
        <li>
          <strong>コール＆レスポンス：</strong>歌がフレーズを終えて2拍休むと、そのすき間に、管楽器の合いの手、ギターの動機、ピアノのフィルが答えます。伴奏が会話になります。
        </li>
        <li>
          <strong>反進行と対旋律：</strong>良い対旋律は、主旋律と<em>反対の向き</em>に動く（主旋律が下がるときに上がる）か、主旋律が長く伸ばしている間に動きます。
        </li>
        <li>
          <strong>引き算の力（「ドロップ」）：</strong>いちばん心が動くのは、さらに5トラック足したときではなく、ほとんどの音を<strong>突然なくした</strong>とき、ということがよくあります。1小節だけ歌とベース（またはキック）にして、そのあと全員が戻ってきます。
        </li>
        <li>
          <strong>サビでオクターブを広げる：</strong>メロディを1オクターブ上で重ね、ベースを1オクターブ下げると、響きが上にも下にも一気に広がります。
        </li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ コール＆レスポンス（メロディが呼びかけ、伴奏が答える）</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ 反進行（声部が外へ開く）</button>
      </div>
    </article>

    <!-- 6. Reharmonization & 5-Point Checklist -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. リハーモナイズとチェックリスト</span>
        <span class="k-ratio-chip">同じ音に新しい光を</span>
      </div>
      <h4>メロディを1音も変えずに、感情の意味を変える</h4>
      <p>
        とくに表情豊かな手法が<strong>リハーモナイズ</strong>です。メロディは100%そのままで、下のコードだけを替えます。たとえば、素朴な<code>Cメジャー（I）</code>を、温かい<code>Fmaj7（IVmaj7）</code>、ほろ苦い<code>Fm6（iv6）</code>、豊かな<code>Am9（vi9）</code>に替えます。
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ メロディ（E–D–C）と素朴な三和音（I–V–I）</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ まったく同じメロディを、映画のようにリハーモナイズ</button>
      </div>
      <div class="k-meta-box">
        <div><strong>自分の編曲のための、5つのチェック：</strong></div>
        <div>1. <strong>今の主役は誰？</strong> 前に出る要素は、いつも1つだけにしましょう。</div>
        <div>2. <strong>息をつく場所はどこ？</strong> フィルや対旋律は、主旋律の休みに置きましょう。</div>
        <div>3. <strong>低音はすっきりしている？</strong> <code>C3</code>より下では狭い3度を避け、根音、5度、オクターブで支えましょう。</div>
        <div>4. <strong>Aメロとサビの違いが、すぐにわかる？</strong> 音域の広さ、リズムの細かさ、楽器の数に差をつけましょう。</div>
        <div>5. <strong>ミュートテスト：</strong>トラックを1つ、少しの間消してみましょう。なくても困らないなら、はっきりした役割を与えるか、思い切って外しましょう！</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">アンサンブルとオーケストラへ →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">カデンツと和声へ →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">物理と倍音へ →</button>
      </div>
    </article>
  `;
},
  ko: function renderArrangingReferenceHTML_KO() {
  return `
    <!-- 1. What Is Arranging? -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. 편곡이란?</span>
        <span class="k-ratio-chip">스케치에서 총보까지</span>
      </div>
      <h4>음악의 아이디어를 살아 있는 소리의 풍경으로 바꾸는 기술</h4>
      <p>
        <strong>작곡</strong>이 곡의 설계도(중심 멜로디, 기본 코드, 가사)라면, <strong>편곡</strong>은 건물, 조명, 색, 무대 연출 전부예요. <em>누가, 무엇을, 언제, 어느 옥타브에서, 어떤 리듬과 셈여림과 음색으로 연주할까요?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>악기와 음색</strong> 주선율, 베이스 라인, 화음의 바탕, 리듬을 어느 악기나 목소리가 맡을지, 음색이 어떻게 섞일지 정해요.
        </div>
        <div class="physics-fact-item">
          <strong>구성과 흐름</strong> 조용한 인트로에서 벌스를 지나 절정, 브리지, 아웃트로까지 감정의 흐름을 만들어요.
        </div>
        <div class="physics-fact-item">
          <strong>음역과 보이싱</strong> 저음, 따뜻한 중음, 반짝이는 고음으로 음을 나눠서 모든 악기가 뭉개지지 않고 들리게 해요.
        </div>
        <div class="physics-fact-item">
          <strong>짜임새, 대화, 빈자리</strong> 모두 함께 연주하는 곳(<em>투티</em>), 노래가 쉬는 틈에 악기 하나가 대답하는 곳, 고요함으로 소름이 돋는 곳을 정해요.
        </div>
      </div>
    </article>

    <!-- 2. Purpose & Applications -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. 목적과 실제 쓰임</span>
        <span class="k-ratio-chip">편곡하는 까닭</span>
      </div>
      <h4>편곡은 무엇을 위한 것이고, 왜 그렇게 중요할까요?</h4>
      <p>
        네 코드로 된 똑같은 노래가 <strong>조용한 피아노 발라드</strong>, <strong>신나는 펑크 곡</strong>, <strong>4성부 아카펠라 합창</strong>, <strong>웅장한 영화 음악</strong>이 될 수 있어요. 장르, 감정의 무게, 듣기 편한 정도를 정하는 것이 편곡이에요.
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. 귀를 이끌기:</strong> 사람의 귀가 또렷이 따라갈 수 있는 것은 많아야 <strong>한꺼번에 2~3가지</strong>예요. 좋은 편곡은 노래나 주선율이 다른 소리에 묻히지 않도록 중음에 자리를 비워 줘요.
        </li>
        <li>
          <strong>2. 감정과 양식 전하기:</strong> 길게 끄는 현악기는 따뜻함과 넓이를, 짧은 금관의 한 방은 힘을, 손가락으로 뜯는 기타 하나는 친밀함과 섬세함을 만들어요.
        </li>
        <li>
          <strong>3. 귀를 지루하지 않게 하기 (겹겹이 쌓기):</strong> 첫 마디부터 모든 악기가 계속 울리면 30초쯤 뒤 귀가 익숙해져 버려요. 단락마다 소리를 더하고 덜면 후렴도 벌스도 새롭게 들려요.
        </li>
        <li>
          <strong>4. 실제 편성에 맞추기:</strong> 학교 밴드, 현악 4중주, 혼성 합창, 빅 밴드, 피아노 독주. 편곡은 곡을 실제 악기와 음역과 연주자에게 맞춰요.
        </li>
        <li>
          <strong>5. 이음매와 ‘음악의 풀’:</strong> 여린내기, 드럼 필인, 베이스의 움직임, 크레셴도, 갑작스러운 쉼(<em>브레이크</em>)이 단락을 이어 줘서 모든 넘어감이 자연스럽게 느껴져요.
        </li>
      </ul>
    </article>

    <!-- 3. The 4 Musical Layers -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. 네 층으로 생각하기</span>
        <span class="k-ratio-chip">음악의 역할</span>
      </div>
      <h4>거의 모든 편곡에 있는 중요한 역할 4가지</h4>
      <p>
        팝이든 재즈든 오케스트라든, 알아듣기 쉬운 편곡은 악기를 <strong>또렷한 네 가지 역할</strong>로 나눠요.
      </p>
      <ul class="k-physics-list">
        <li><strong>1. 주인공 (전경):</strong> 주선율과 이야기를 맡는 노래나 솔로 악기예요. 다른 모든 것이 이 선율을 받쳐요.</li>
        <li><strong>2. 바탕 (베이스와 그루브):</strong> 저음(일렉트릭 베이스, 더블베이스, 튜바, 피아노의 왼손)이 드럼이나 타악기와 맞물려 근음과 리듬을 받쳐요.</li>
        <li><strong>3. 화음의 바탕과 반주 (중경):</strong> 현악기, 합창, 오르간이나 신시사이저의 긴 소리, 리듬 있는 기타나 피아노 코드가 화음의 색과 따뜻함을 더해요.</li>
        <li><strong>4. 대선율, 필인, ‘귀를 위한 간식’:</strong> 주선율이 숨 쉬는 틈에 넣는 짧은 대답, 대선율, 높은 반짝임이에요.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. 뼈대만 (멜로디와 근음)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. 네 층의 편곡 (그루브 + 패드 + 필인)</button>
      </div>
    </article>

    <!-- 4. Register, Voicings & Frequency Separation -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. 음역과 보이싱</span>
        <span class="k-ratio-chip">맑을까, 뭉개질까?</span>
      </div>
      <h4>맑게 들리는 편곡과 뭉개지는 편곡의 차이</h4>
      <p>
        가장 흔한 함정은 피아노, 기타, 현악기가 모두 똑같은 가운데 옥타브(<code>C3–C4</code>)에서 두꺼운 화음을 연주하는 거예요. 서로를 가리고 노래의 자리도 없어져요.
      </p>
      <ul class="k-physics-list">
        <li><strong>배음의 규칙 (저음은 넓게, 고음은 좁게):</strong> <code>C3</code> 아래에서는 가까운 음들이 청각의 같은 임계 대역에 들어가요. 저음의 좁은 3도나 2도는 뭉개져서 우르릉거려요(<em>저음역 음정 한계</em>). 낮은 음역은 <strong>근음, 옥타브, 5도</strong>로 받치고, 3음, 7음, 텐션(<code>9, 11, 13</code>)은 중음과 고음에 두세요.</li>
        <li><strong>밀집배치와 개리배치 / 드롭 2:</strong> 빽빽한 네 음 화음에서 위에서 두 번째 음을 한 옥타브 내리면(<em>드롭 2</em>) 현악기, 관악기, 합창에서 풍성하고 넓은 영화 같은 소리가 바로 생겨요.</li>
        <li><strong>리듬으로 서로 채우기:</strong> 두 악기의 음역이 비슷하면 리듬을 대조시키세요. 예를 들어 온음표로 길게 끄는 현악기에 톡톡 끊는 16분음표 어쿠스틱 기타를 맞춰요.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ 뭉개짐: 저음에 몰린 좁은 3도</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ 맑음: 넓은 보이싱 (저음은 넓게, 고음은 다채롭게)</button>
      </div>
    </article>

    <!-- 5. Tension Over Time: Call & Response, Counterpoint & Drops -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. 셈여림과 대화</span>
        <span class="k-ratio-chip">콜 앤드 리스폰스 • 드롭</span>
      </div>
      <h4>4분짜리 곡을 처음부터 끝까지 흥미롭게</h4>
      <ul class="article-steps-list">
        <li>
          <strong>콜 앤드 리스폰스:</strong> 노래가 프레이즈를 마치고 두 박을 쉬면 그 틈에 관악기의 추임새, 기타 동기, 피아노 필인이 대답해요. 반주가 대화가 돼요.
        </li>
        <li>
          <strong>반진행과 대선율:</strong> 좋은 대선율은 주선율과 <em>반대 방향</em>으로 움직이거나(주선율이 내려갈 때 올라가요), 주선율이 길게 머무는 동안 움직여요.
        </li>
        <li>
          <strong>덜어 내는 힘 (‘드롭’):</strong> 가장 큰 감동은 트랙 다섯 개를 더할 때가 아니라 거의 모든 것을 <strong>갑자기 뺄 때</strong> 오는 일이 많아요. 한 마디 동안 노래와 베이스(또는 킥)만 남긴 다음 모두가 돌아와요.
        </li>
        <li>
          <strong>후렴에서 옥타브 넓히기:</strong> 멜로디를 한 옥타브 위에서 겹치고 베이스를 한 옥타브 내리면 소리가 위아래로 단번에 넓어져요.
        </li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ 콜 앤드 리스폰스 (멜로디가 부르고 반주가 대답해요)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ 반진행 (성부가 바깥으로 벌어져요)</button>
      </div>
    </article>

    <!-- 6. Reharmonization & 5-Point Checklist -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. 리하모니제이션과 점검표</span>
        <span class="k-ratio-chip">같은 음에 새로운 빛을</span>
      </div>
      <h4>멜로디를 한 음도 바꾸지 않고 감정의 뜻을 바꾸기</h4>
      <p>
        특히 표정이 풍부한 기법이 <strong>리하모니제이션</strong>이에요. 멜로디는 100% 그대로 두고 아래의 코드만 바꿔요. 예를 들어 소박한 <code>C 메이저 (I)</code>를 따뜻한 <code>Fmaj7 (IVmaj7)</code>, 달콤 쌉싸름한 <code>Fm6 (iv6)</code>, 풍성한 <code>Am9 (vi9)</code>로 바꿔요.
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ 멜로디(E–D–C)와 소박한 3화음 (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ 똑같은 멜로디를 영화처럼 리하모니제이션</button>
      </div>
      <div class="k-meta-box">
        <div><strong>내 편곡을 위한 5가지 점검:</strong></div>
        <div>1. <strong>지금 주인공은 누구인가요?</strong> 맨 앞에 나오는 것은 언제나 하나만 두세요.</div>
        <div>2. <strong>숨 쉴 자리는 어디인가요?</strong> 필인과 대선율은 주선율이 쉬는 곳에 넣으세요.</div>
        <div>3. <strong>저음이 깔끔한가요?</strong> <code>C3</code> 아래에서는 좁은 3도를 피하고 근음, 5도, 옥타브로 받치세요.</div>
        <div>4. <strong>벌스와 후렴의 차이가 바로 들리나요?</strong> 음역의 넓이, 리듬의 촘촘함, 악기 수를 다르게 하세요.</div>
        <div>5. <strong>음소거 테스트:</strong> 트랙 하나를 잠깐 꺼 보세요. 없어도 아쉽지 않다면 또렷한 역할을 주거나 과감히 빼세요!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">앙상블과 오케스트라 보기 →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">화음 진행과 화성 보기 →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">물리와 배음 보기 →</button>
      </div>
    </article>
  `;
},
  hu: function renderArrangingReferenceHTML_HU() {

  return `
    <!-- 1. Was ist Arrangieren? -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">1. Mi a hangszerelés?</span>
        <span class="k-ratio-chip">Vázlat → teljes mű</span>
      </div>
      <h4>A művészet, amely egy ötletből teli hangzású élményt épít</h4>
      <p>
        Ha a <strong>kompozíció</strong> egy dal alaprajza (vagyis a dallam, az alapakkordok és a szöveg egyetlen egyszerű lapon), akkor a <strong>hangszerelés</strong> az egész építészet, a térrendezés, a világítás és a színek: <em>ki mikor mit játszik, melyik oktávban, milyen ritmussal, dinamikával és hangszínnel?</em>
      </p>
      <div class="physics-fact-grid">
        <div class="physics-fact-item">
          <strong>Összeállítás és hangszerelés</strong>
          Mely hangszerek vagy szólamok viszik a dallamot, a basszust, a harmóniaszőnyeget és a ritmust – és hogyan olvadnak össze a hangszíneik?
        </div>
        <div class="physics-fact-item">
          <strong>Forma és feszültségív</strong>
          Hogyan nő egy darab a bensőséges introtól a versszakon és a pre-choruson át a nagy refrénig, a bridge-ig és a befejezésig?
        </div>
        <div class="physics-fact-item">
          <strong>Regiszter és felrakás</strong>
          Hogyan osztod el a hangokat a mély basszustól a csillogó magasakig a frekvenciaspektrumban, hogy minden hangszernek legyen levegője?
        </div>
        <div class="physics-fact-item">
          <strong>Párbeszéd, szövet és szünetek</strong>
          Mikor játszik mindenki együtt (<em>tutti</em>), mikor felel egyetlen hangszer az énekszünetekben, és mikor kelt libabőrt a csend?
        </div>
      </div>
    </article>

    <!-- 2. Wozu dient ein Arrangement – und wofür benutzt man es? -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">2. Célja és felhasználása</span>
        <span class="k-ratio-chip">Miért hangszerelünk</span>
      </div>
      <h4>Mire való a hangszerelés – és mire használják a zenében?</h4>
      <p>
        Ugyanaz a dal, pontosan ugyanazzal a négy akkorddal megszólalhat <strong>törékeny zongoraballadaként</strong>, <strong>hajtós funkszámként</strong>, <strong>négyszólamú a cappella kórusletétként</strong> vagy <strong>epikus filmzenekari műként</strong>. A stílusról, az érzelemről és a hatásról a hangszerelés dönt:
      </p>
      <ul class="article-steps-list">
        <li>
          <strong>1. Irányítani a figyelmet, és helyet adni a fő mondanivalónak:</strong> az emberi hallás legfeljebb <strong>2–3 egyidejű zenei réteget</strong> tud tudatosan követni. A jó hangszerelés szabaddá teszi a középpontot a fődallamnak (vagy az éneknek), ahelyett hogy tíz versengő sáv alá temetné.
        </li>
        <li>
          <strong>2. Érzelmet és műfaji karaktert közvetíteni:</strong> a meleg vonósfelületek tágasságot és vágyódást, a rövid fúvósközbevetések (<em>brass stabs</em>) ütőerőt, a pengetett akusztikus gitár bensőséges közelséget ad.
        </li>
        <li>
          <strong>3. Megelőzni a hallás elfáradását (a „hagymaelv”):</strong> ha minden hangszer az első másodperctől a végéig szólna, a fül 30 másodperc után telítődne. Hangszerelni annyi, mint célzottan rétegeket felépíteni és lebontani, hogy a 2. versszak vagy az utolsó refrén még meglepetést okozhasson.
        </li>
        <li>
          <strong>4. Adott együttesre szabni a zenét:</strong> legyen az iskolai zenekar, vonósnégyes, kórus (SATB), big band, nagyzenekar vagy szólógitár – hangszereléskor pontosan a meglévő hangszerekre, a hangterjedelmükre és a játékosok erősségeire ülteted át a dalt.
        </li>
        <li>
          <strong>5. Átvezetéseket és zenei „ragasztót” formálni:</strong> felütések, dobfillek, basszusfutamok, fokozások (<em>crescendo / swell</em>) vagy hirtelen megállások (<em>break</em>) olyan természetesen kötik össze a versszakot és a refrént, hogy minden váltás magától értetődőnek hat.
        </li>
      </ul>
    </article>

    <!-- 3. Die 4 musikalischen Rollen (Schichten-Modell) -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">3. A 4 rétegű modell</span>
        <span class="k-ratio-chip">Szereposztás</span>
      </div>
      <h4>Minden áttetsző hangszerelés 4 építőköve</h4>
      <p>
        Popprodukció, jazzcombo vagy szimfonikus zenekar – szinte minden sikerült hangszerelés <strong>négy világosan elkülönülő feladatkörre</strong> osztja a hangszereit:
      </p>
      <ul class="k-physics-list">
        <li><strong>1. Vezető szólam / fókusz (előtér):</strong> ének vagy szólóhangszer. A dallamot és az érzelmi vezetést viszi. Minden más ezt a vonalat szolgálja.</li>
        <li><strong>2. Alap (basszus és groove):</strong> a basszus (basszusgitár, nagybőgő, tuba, a zongorista bal keze) és a dob, illetve az ütők ritmikai és harmóniai talajjá olvadnak össze. A basszus a legmélyebb hanggal dönt arról, hogyan halljuk az egész fölötte álló akkordot!</li>
        <li><strong>3. Harmóniaszőnyeg (pad és kíséret):</strong> kitartott vonósok, kórusok, orgona- vagy szintipadek, illetve ritmikus gitár- vagy zongorakíséret töltik ki harmóniai melegséggel a középfekvést.</li>
        <li><strong>4. Ellendallam, díszítés és „ear candy” (fillek és ellenpont):</strong> kis dallami feleletek, magas fénypontok vagy közbevetések – szinte mindig pontosan ott, ahol a fődallam éppen levegőt vesz.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-sketch">▶ 1. Csupasz vázlat (csak dallam és alaphang)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-full-layers">▶ 2. Kész hangszerelés (groove + basszus + szőnyeg + fill)</button>
      </div>
    </article>

    <!-- 4. Register, Voicing & Frequenz-Architektur -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-sage">4. Regiszter és felrakások</span>
        <span class="k-ratio-chip">Tisztaság sár helyett</span>
      </div>
      <h4>Miért kristálytiszta az egyik hangszerelés – és miért „sáros” a másik</h4>
      <p>
        A kezdők leggyakoribb hangszerelési hibája: a zongora, a gitár és a vonósok mind egyszerre teljes akkordokat játszanak, pontosan ugyanabban a középső oktávban (<code>C3–C4</code>). A felhangok egymásra rakódnak, és elfedik az éneket.
      </p>
      <ul class="k-physics-list">
        <li><strong>A felhangszabály (alul tágan, felül szűken):</strong> a mély regiszterben, <code>C3</code> alatt a szomszédos hangok a fülünk számára ugyanabba a frekvenciacsoportba esnek (kritikus sávszélesség). A szűk tercek vagy szekundok a basszusban azonnal zavarosak és dübörgők (<em>low interval limit</em>). Ezért a pincébe csak <strong>alaphangok, oktávok és kvintek</strong> valók – a tercek, a szeptimek és a színezőhangok (<code>9, 11, 13</code>) a közép- és magas fekvésben ragyognak!</li>
        <li><strong>Szűk fekvés (close voicing) és tág fekvés (open / drop 2):</strong> ha egy szűk négyeshangzat második legmagasabb hangját egy oktávval mélyebbre teszed (<em>drop 2</em>), az akkord azonnal szélesre, melegre és áttetszőre nyílik a fúvósok, a vonósok vagy a kórus számára.</li>
        <li><strong>Ritmikai munkamegosztás:</strong> ha két hangszer hasonló regiszterben játszik, ritmikailag egészítsék ki egymást – például a vonóspad nyugodt egészkottákat tart, miközben az akusztikus gitár rövid tizenhatod-hangsúlyokat tesz.</li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-muddy">▶ Sáros: szűk tercek mélyen a basszusban</button>
        <button type="button" class="btn-tool" data-play-custom="arr-voicing-open">▶ Kristálytiszta: nyitott stúdiófelrakás (alul tág, felül színes)</button>
      </div>
    </article>

    <!-- 5. Dramaturgie, Dialog & Kontrapunkt -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-peach">5. Feszültség és párbeszéd</span>
        <span class="k-ratio-chip">Kérdés-felelet • Drop</span>
      </div>
      <h4>Hogyan marad élő egy dal 3–4 percen át</h4>
      <ul class="article-steps-list">
        <li>
          <strong>Kérdés és felelet (call and response):</strong> ha az ének egy sor végén két ütést szünetel, pontosan ebben a résben felel egy kis fúvós-, gitár- vagy zongoramotívum. A hangszerek nem egymás ellen játszanak, hanem beszélgetnek.
        </li>
        <li>
          <strong>Ellenmozgás (ellenpont, ellendallam):</strong> a jó mellékszólam nem fut mereven párhuzamosan a fődallammal, hanem <em>ellentétesen</em> mozog (ha a dallam emelkedik, az ellenszólam ereszkedik), vagy nyugodt hangokat tart, amíg a dallam ugrik.
        </li>
        <li>
          <strong>Erő az elhagyásból (a „drop”-elv):</strong> egy hangszerelés leghatásosabb pillanata gyakran nem <em>több</em> hangszerből, hanem hirtelen <strong>ritkításból</strong> születik – például amikor a 2. versszak elején vagy az utolsó refrén előtt hirtelen csak a basszus és az ének marad, mielőtt az együttes újra teljesen belép.
        </li>
        <li>
          <strong>Regiszternyitás a refrénben:</strong> ha a refrénben a basszus egy oktávval lejjebb megy, és közben magas oktávszólam vagy világos cintányér is belép, a hangkép panorámaként tágul ki.
        </li>
      </ul>
      <div class="k-btn-row" style="margin-top:0.5rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-call-response">▶ Kérdés-felelet (a dallam hív, a kíséret felel)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-counterpoint">▶ Ellenmozgásos ellenpont (a szólamok szétnyílnak)</button>
      </div>
    </article>

    <!-- 6. Reharmonisation & 5-Punkte-Praxischeck -->
    <article class="knowledge-card">
      <div class="k-card-top-row">
        <span class="k-card-tag tag-lilac">6. Újraharmonizálás és gyakorlati ellenőrzés</span>
        <span class="k-ratio-chip">Új fény ugyanazokra a hangokra</span>
      </div>
      <h4>Ugyanaz a dallam teljesen új harmóniai köntösben</h4>
      <p>
        A hangszerelés egyik legerősebb eszköze az <strong>újraharmonizálás</strong> (reharmonizáció): a dallam hangról hangra ugyanaz marad, de alatta kicseréled az akkordokat – például az egyszerű <code>C-dúrt (I)</code> meleg <code>Fmaj7-re (IVmaj7)</code>, fájdalmas <code>f-moll6-ra (iv6)</code> vagy <code>a-moll9-re (vi9)</code>. Ugyanaz a dallam azonnal más érzelmi történetet mesél.
      </p>
      <div class="k-btn-row" style="margin-top:0.45rem;margin-bottom:0.65rem;">
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-plain">▶ Dallam (E–D–C) egyszerű dúr fölött (I–V–I)</button>
        <button type="button" class="btn-tool" data-play-custom="arr-reharm-cinema">▶ Pontosan ugyanaz a dallam, filmszerűen újraharmonizálva</button>
      </div>
      <div class="k-meta-box">
        <div><strong>5 kérdéses ellenőrzőlista minden saját hangszereléshez:</strong></div>
        <div>1. <strong>Kinél van éppen a szó?</strong> Egyszerre legfeljebb <em>egy</em> elem álljon teljes reflektorfényben.</div>
        <div>2. <strong>Hol vannak a lélegzetvételnyi rések?</strong> A filleket és az ellendallamokat célzottan a fődallam szüneteibe tedd.</div>
        <div>3. <strong>Tiszta a mély tartomány?</strong> <code>C3</code> alatt ne rakj egymásra szűk terceket – ott az alaphang, a kvint és az oktáv uralkodik.</div>
        <div>4. <strong>Azonnal hallani a versszak és a refrén különbségét?</strong> Használj ellentéteket a regiszterben, a ritmusban és a hangszerek számában.</div>
        <div>5. <strong>A némítási próba (mute-teszt):</strong> némíts le próbaképpen egy sávot. Ha semmi sem hiányzik a dalból, csak töltelék volt – adj neki világos feladatot, vagy bátran hagyd el!</div>
      </div>
      <div class="k-btn-row" style="margin-top:0.55rem;">
        <button type="button" class="btn-tool" data-jump-ref="ensembles">Zenekar és együttesek →</button>
        <button type="button" class="btn-tool" data-jump-ref="cadences">Kadenciák és harmóniák →</button>
        <button type="button" class="btn-tool" data-jump-ref="physics">Fizika és felhangok →</button>
      </div>
    </article>
  `;
}
});
